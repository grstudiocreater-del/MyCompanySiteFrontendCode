/**
 * Type contracts and backend integration blueprint for the Private Client Portal (/client-portal).
 * Do not serve mock client data in production; connect to an authenticated Cloudflare D1 / R2 backend.
 */

export type PortalRole = "client_admin" | "client_member" | "studio_admin";

export type PortalSession = {
  userId: string;
  clientId: string;
  role: PortalRole;
  email: string;
};

export type PortalProject = {
  id: string;
  clientId: string;
  name: string;
  status: "active" | "completed" | "on-hold";
  progressPercent: number;
};

export type PortalMilestone = {
  id: string;
  projectId: string;
  title: string;
  dueDate: string;
  status: "pending_approval" | "in_progress" | "approved";
};

export type PortalDocument = {
  id: string;
  projectId: string;
  title: string;
  signedDownloadUrl: string;
  uploadedAt: string;
};

export type PortalInvoice = {
  id: string;
  projectId: string;
  reference: string;
  status: "draft" | "issued" | "paid";
  issuedAt: string;
};

export const PORTAL_INTEGRATION_REQUIREMENTS = [
  "Authentication: Server-verified session cookies or JWT (e.g. Cloudflare Access or Auth.js with HTTP-only cookies).",
  "Authorization: Server-side RBAC enforcing clientId === session.clientId on every query (zero cross-client data access).",
  "Database: Cloudflare D1 (SQLite) for projects, milestones, tasks, approvals, meeting notes, and invoice records.",
  "Documents: Cloudflare R2 private bucket with short-lived server-signed download URLs.",
] as const;
