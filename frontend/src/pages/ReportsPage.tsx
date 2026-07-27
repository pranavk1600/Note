import React, { useState, useEffect, useCallback } from 'react';
import { FileText, Users, CheckCircle2, XCircle, Loader2, RefreshCw } from 'lucide-react';
import { fetchOrganizerStats } from '../utils/adminApi';
import type { OrganizerStats } from '../types';

export const ReportsPage: React.FC = () => {
  const [stats, setStats] = useState<OrganizerStats | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const loadData = useCallback(async () => {
    setLoading(true); setError('');
    try { setStats(await fetchOrganizerStats()); }
    catch (e: any) { setError(e.message); }
    finally { setLoading(false); }
  }, []);

  useEffect(() => { loadData(); }, [loadData]);

  const total = stats ? stats.pending + stats.approved + stats.rejected : 0;

  const metrics = stats ? [
    { title: 'Total Applications', value: total, bgColor: 'bg-blue-50/80 border-blue-100/50', icon: <FileText className="h-6 w-6 text-blue-600" /> },
    { title: 'Pending Requests', value: stats.pending, bgColor: 'bg-amber-50/80 border-amber-100/50', icon: <Users className="h-6 w-6 text-amber-500" /> },
    { title: 'Approved Organizers', value: stats.approved, bgColor: 'bg-green-50/80 border-green-100/50', icon: <CheckCircle2 className="h-6 w-6 text-green-600" /> },
    { title: 'Rejected Organizers', value: stats.rejected, bgColor: 'bg-red-50/80 border-red-100/50', icon: <XCircle className="h-6 w-6 text-red-500" /> }
  ] : [];

  return (
    <div className="space-y-8 w-full font-sans">
      <div className="bg-white border border-gray-100 p-6 sm:p-8 rounded-2xl shadow-sm flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-black text-gray-900 mb-1">Reports & Metrics</h1>
          <p className="text-sm text-gray-500 font-medium">
            Summary metrics of organizer applications processed by the system.
          </p>
        </div>
        <button onClick={loadData} disabled={loading}
          className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 hover:bg-gray-50 rounded-xl text-sm font-semibold text-gray-600 transition-all shadow-sm disabled:opacity-50 cursor-pointer">
          <RefreshCw className={`h-4 w-4 ${loading ? 'animate-spin' : ''}`} /> Refresh
        </button>
      </div>

      {loading ? (
        <div className="flex items-center justify-center py-16">
          <Loader2 className="h-8 w-8 animate-spin text-gray-300" />
        </div>
      ) : error ? (
        <div className="bg-red-50 border border-red-200 text-red-700 p-4 rounded-2xl text-sm font-medium">
          {error} — <button onClick={loadData} className="underline">Retry</button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {metrics.map((m, idx) => (
            <div key={idx} className={`bg-white border rounded-2xl p-6 shadow-sm flex items-center justify-between hover:shadow-md transition-all ${m.bgColor}`}>
              <div className="space-y-1">
                <span className="text-xs font-extrabold text-gray-400 block uppercase tracking-wider">{m.title}</span>
                <span className="text-3xl font-black text-gray-900 block leading-none">{m.value}</span>
              </div>
              <div className="p-3 bg-white rounded-xl border border-gray-100/60 shadow-sm shrink-0">{m.icon}</div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
export default ReportsPage;
