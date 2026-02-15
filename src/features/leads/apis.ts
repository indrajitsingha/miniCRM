import type { Lead, Note, Activity, PaginatedResponse } from "./types";


const BASE_URL = "/api";

export async function fetchLeads(params: URLSearchParams) {
  const res = await fetch(`${BASE_URL}/leads?${params.toString()}`);
  if (!res.ok) throw new Error("Failed to fetch leads");
  return res.json() as Promise<PaginatedResponse<Lead>>;
}

export async function createLead(data: Partial<Lead>) {
  const res = await fetch(`${BASE_URL}/leads`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  if (!res.ok) throw new Error("Failed to create lead");
  return res.json() as Promise<Lead>;
}

export async function updateLead(id: string, data: Partial<Lead>) {
  const res = await fetch(`${BASE_URL}/leads/${id}`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  if (!res.ok) throw new Error("Failed to update lead");
  return res.json() as Promise<Lead>;
}

export async function fetchLeadById(id: string) {
  const res = await fetch(`${BASE_URL}/leads/${id}`);
  if (!res.ok) throw new Error("Failed to fetch lead");
  return res.json() as Promise<Lead>;
}

export async function updateLeadStatus(id: string, status: string) {
  const res = await fetch(`${BASE_URL}/leads/${id}`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ status }),
  });
  if (!res.ok) throw new Error("Failed to update status");
  return res.json();
}

export async function addNote(leadId: string, content: string) {
  const res = await fetch(`${BASE_URL}/leads/${leadId}/notes`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ content }),
  });
  if (!res.ok) throw new Error("Failed to add note");
  return res.json() as Promise<Note>;
}

export async function fetchLeadActivities(leadId: string, page = 1, limit = 10) {
  const res = await fetch(`${BASE_URL}/leads/${leadId}/activities?page=${page}&limit=${limit}`);
  if (!res.ok) throw new Error("Failed to fetch lead activities");
  return res.json() as Promise<PaginatedResponse<Activity>>;
}

export async function deleteNote(noteId: string) {
  const res = await fetch(`${BASE_URL}/notes/${noteId}`, {
    method: "DELETE",
  });
  if (!res.ok) throw new Error("Failed to delete note");
}

export async function updateNote(noteId: string, content: string) {
  const res = await fetch(`${BASE_URL}/notes/${noteId}`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ content }),
  });
  if (!res.ok) throw new Error("Failed to update note");
  return res.json() as Promise<Note>;
}

export async function fetchLeadStats() {
  const res = await fetch(`${BASE_URL}/leads/stats`);
  if (!res.ok) throw new Error("Failed to fetch stats");
  return res.json() as Promise<{
    total: number;
    new: number;
    qualified: number;
    won: number;
    lost: number;
  }>;
}

export const api = {
  fetchLeads,
  createLead,
  updateLead,
  fetchLeadById,
  updateLeadStatus,
  addNote,
  fetchLeadActivities,
  deleteNote,
  updateNote,
  fetchLeadStats

}