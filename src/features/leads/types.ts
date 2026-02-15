export type LeadStatus = "New" | "Qualified" | "Won" | "Lost";

export interface Lead {
  id: string;
  name: string;
  company: string;
  status: LeadStatus;
  owner: string; 
  createdAt: string; 
  lastActivity: string; 
  email?: string;
  phone?: string;
  value?: number;
}

export interface Note {
  id: string;
  leadId: string;
  content: string;
  author: string;
  createdAt: string;
}

export interface ActivityMetadata {
  from?: LeadStatus;
  to?: LeadStatus;
  [key: string]: unknown;
}

export interface Activity {
  id: string;
  leadId: string;
  type: "note" | "status_change" | "call" | "email" | "meeting";
  content: string; 
  author: string;
  createdAt: string;
  metadata?: ActivityMetadata; 
}

export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  limit: number;
}

export interface LeadFilter {
  status?: LeadStatus[];
  owner?: string;
  search?: string;
  createdAtRange?: { start: string; end: string };
}

