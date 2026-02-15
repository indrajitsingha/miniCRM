import { http, HttpResponse, delay } from "msw";
import { leads as initialLeads } from "./data";
import type { Lead, Note, Activity } from "../features/leads/types";


let leads: Lead[] = [...initialLeads as Lead[]];
let notes: Note[] = [];
let activities: Activity[] = [];


const generateActivity = (
  leadId: string,
  type: Activity['type'],
  content: string,
  author: string = "System",
): Activity => ({
  id: Math.random().toString(36).substring(7),
  leadId,
  type,
  content,
  author,
  createdAt: new Date().toISOString(),
});

export const handlers = [
  
  http.get("/api/leads", async ({ request }) => {
    await delay(500); 
    const url = new URL(request.url);
    const page = Number(url.searchParams.get("page") || 1);
    const limit = Number(url.searchParams.get("limit") || 10);
    const q = (url.searchParams.get("q") || "").toLowerCase();
    const status = url.searchParams.get("status");
    const sortBy = url.searchParams.get("sortBy") || "createdAt";
    const order = url.searchParams.get("order") || "desc";

    let filtered = leads.filter((l) => {
      const matchesSearch =
        l.name.toLowerCase().includes(q) || l.company.toLowerCase().includes(q);
      const matchesStatus = status
        ? status.split(",").includes(l.status)
        : true;
      return matchesSearch && matchesStatus;
    });

    filtered.sort((a, b) => {
      const valA = (a as unknown as Record<string, unknown>)[sortBy] || "";
      const valB = (b as unknown as Record<string, unknown>)[sortBy] || "";
      if (order === "asc") return valA > valB ? 1 : -1;
      return valA < valB ? 1 : -1;
    });

    const total = filtered.length;
    const start = (page - 1) * limit;
    const end = start + limit;

    return HttpResponse.json({
      data: filtered.slice(start, end),
      total,
      page,
      limit,
    });
  }),

  
  http.post("/api/leads", async ({ request }) => {
    await delay(500);
    const body = (await request.json()) as Partial<Lead>;

    if (!body.name || !body.company) {
      return new HttpResponse(null, { status: 400 });
    }

    const newLead: Lead = {
      id: Math.random().toString(36).substring(7),
      name: body.name!,
      company: body.company!,
      email: body.email,
      phone: body.phone,
      status: "New" as const,
      owner: "You",
      value: body.value,
      createdAt: new Date().toISOString(),
      lastActivity: new Date().toISOString(),
    };

    leads.unshift(newLead);

    return HttpResponse.json(newLead);
  }),

  
  http.patch("/api/leads/:id", async ({ params, request }) => {
    await delay(500);
    const body = (await request.json()) as Partial<Lead>;
    const leadIndex = leads.findIndex((l) => l.id === params.id);

    if (leadIndex === -1) return new HttpResponse(null, { status: 404 });

    leads[leadIndex] = { ...leads[leadIndex], ...body };
    return HttpResponse.json(leads[leadIndex]);
  }),

  
  http.get("/api/leads/:id", async ({ params }) => {
    await delay(300);
    const lead = leads.find((l) => l.id === params.id);
    if (!lead) return new HttpResponse(null, { status: 404 });
    return HttpResponse.json(lead);
  }),

  
  http.patch("/api/leads/:id", async ({ params, request }) => {
    await delay(500);
    const { status } = (await request.json()) as { status: string };
    const leadIndex = leads.findIndex((l) => l.id === params.id);

    if (leadIndex === -1) return new HttpResponse(null, { status: 404 });

    
    leads[leadIndex] = {
      ...leads[leadIndex],
      status: status as Lead['status'],
      lastActivity: new Date().toISOString(),
    };

    
    activities.push(
      generateActivity(
        String(params.id),
        "status_change",
        `Changed status to ${status}`,
        "User",
      ),
    );

    return HttpResponse.json(leads[leadIndex]);
  }),

  
  http.post("/api/leads/:id/notes", async ({ params, request }) => {
    await delay(500);
    const { content } = (await request.json()) as { content: string };

    const note = {
      id: Math.random().toString(36).substring(7),
      leadId: String(params.id),
      content,
      author: "User",
      createdAt: new Date().toISOString(),
    };

    notes.push(note);
    
    activities.push({
      ...note,
      type: "note",
    });

    
    const leadIndex = leads.findIndex((l) => l.id === params.id);
    if (leadIndex > -1) {
      leads[leadIndex] = {
        ...leads[leadIndex],
        lastActivity: new Date().toISOString(),
      };
    }

    return HttpResponse.json(note);
  }),

  
  http.get("/api/leads/stats", async () => {
    await delay(300);
    const stats = {
      total: leads.length,
      new: leads.filter((l) => l.status === "New").length,
      qualified: leads.filter((l) => l.status === "Qualified").length,
      won: leads.filter((l) => l.status === "Won").length,
      lost: leads.filter((l) => l.status === "Lost").length,
    };
    return HttpResponse.json(stats);
  }),

  
  http.get("/api/leads/:id/activities", async ({ params, request }) => {
    await delay(500);
    const url = new URL(request.url);
    const page = Number(url.searchParams.get("page") || 1);
    const limit = Number(url.searchParams.get("limit") || 10);

    const leadActivities = activities.filter((a) => a.leadId === params.id);
    
    if (leadActivities.length === 0) {
      leadActivities.push(
        generateActivity(
          String(params.id),
          "email",
          "Email sent to prospect",
          "System",
        ),
      );
      leadActivities.push(
        generateActivity(String(params.id), "call", "Call logged", "Sales Rep"),
      );
    }

    const sorted = leadActivities.sort(
      (a, b) =>
        new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
    );

    const start = (page - 1) * limit;
    const end = start + limit;
    const paginated = sorted.slice(start, end);

    return HttpResponse.json({
      data: paginated,
      total: sorted.length,
      page,
      limit,
    });
  }),

  
  http.delete("/api/notes/:id", async ({ params }) => {
    await delay(300);
    const noteIndex = notes.findIndex((n) => n.id === params.id);
    if (noteIndex > -1) {
      notes.splice(noteIndex, 1);
      
      const activityIndex = activities.findIndex((a) => a.id === params.id);
      if (activityIndex > -1) activities.splice(activityIndex, 1);
      return new HttpResponse(null, { status: 200 });
    }
    return new HttpResponse(null, { status: 404 });
  }),

  
  http.patch("/api/notes/:id", async ({ params, request }) => {
    await delay(300);
    const { content } = (await request.json()) as { content: string };
    const noteIndex = notes.findIndex((n) => n.id === params.id);

    if (noteIndex === -1) return new HttpResponse(null, { status: 404 });

    notes[noteIndex] = {
      ...notes[noteIndex],
      content,
    };

    
    const activityIndex = activities.findIndex((a) => a.id === params.id);
    if (activityIndex > -1) {
      activities[activityIndex] = { ...activities[activityIndex], content };
    }

    return HttpResponse.json(notes[noteIndex]);
  }),
];
