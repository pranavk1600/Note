/**
 * Shared API helper for the Super Admin dashboard.
 * Automatically attaches the JWT Bearer token from localStorage.
 */

const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:5000';

const getAuthHeaders = (): HeadersInit => ({
  'Content-Type': 'application/json',
  Authorization: `Bearer ${localStorage.getItem('admin_token') || ''}`
});

const handleResponse = async <T>(res: Response): Promise<T> => {
  const data = await res.json();
  if (!res.ok) {
    const err = new Error(data.message || 'Request failed');
    (err as any).statusCode = res.status;
    throw err;
  }
  return data.data as T;
};

import type { Organizer, OrganizerStats } from '../types';

// ── Organizer queries ─────────────────────────────────────────────────────────

export const fetchOrganizerStats = (): Promise<OrganizerStats> =>
  fetch(`${API_BASE}/api/admin/organizers/stats`, { headers: getAuthHeaders() })
    .then((r) => handleResponse<OrganizerStats>(r));

export const fetchOrganizersByStatus = (status: 'pending' | 'approved' | 'rejected'): Promise<Organizer[]> =>
  fetch(`${API_BASE}/api/admin/organizers/${status}`, { headers: getAuthHeaders() })
    .then((r) => handleResponse<Organizer[]>(r));

export const approveOrganizer = (id: string): Promise<Organizer> =>
  fetch(`${API_BASE}/api/admin/organizers/${id}/approve`, {
    method: 'PATCH',
    headers: getAuthHeaders()
  }).then((r) => handleResponse<Organizer>(r));

export const rejectOrganizer = (id: string): Promise<Organizer> =>
  fetch(`${API_BASE}/api/admin/organizers/${id}/reject`, {
    method: 'PATCH',
    headers: getAuthHeaders()
  }).then((r) => handleResponse<Organizer>(r));
