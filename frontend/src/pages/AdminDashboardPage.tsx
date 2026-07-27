import React, { useState, useEffect, useCallback } from 'react';
import { Link } from 'react-router-dom';
import {
  Users, CheckCircle2, XCircle, Clock, Loader2, AlertCircle,
  Check, X, Eye, MapPin, Phone, Calendar, ExternalLink,
  TrendingUp, RefreshCw
} from 'lucide-react';
import { fetchOrganizerStats, fetchOrganizersByStatus, approveOrganizer, rejectOrganizer } from '../utils/adminApi';
import type { Organizer, OrganizerStats } from '../types';

// ── Organizer Detail Modal ────────────────────────────────────────────────────

interface DetailModalProps {
  organizer: Organizer | null;
  onClose: () => void;
  onApprove?: (id: string) => void;
  onReject?: (id: string) => void;
  actionLoading?: string | null;
}

const DetailModal: React.FC<DetailModalProps> = ({ organizer, onClose, onApprove, onReject, actionLoading }) => {
  if (!organizer) return null;
  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4" onClick={onClose}>
      <div className="bg-white rounded-3xl shadow-2xl w-full max-w-lg max-h-[90vh] overflow-y-auto" onClick={e => e.stopPropagation()}>
        <div className="p-6 border-b border-gray-100 flex items-center justify-between">
          <h2 className="font-black text-gray-900 text-lg">Organizer Details</h2>
          <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-xl transition-colors cursor-pointer">
            <X className="h-4 w-4 text-gray-500" />
          </button>
        </div>
        <div className="p-6 space-y-5">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-black text-xl text-gray-900">{organizer.mainName}</h3>
              <p className="text-xs font-mono text-gray-400 mt-0.5">{organizer.id}</p>
            </div>
            <StatusBadge status={organizer.status} />
          </div>

          <div className="grid grid-cols-2 gap-4 text-sm">
            <InfoRow icon={<Phone className="h-3.5 w-3.5" />} label="Mobile" value={organizer.mainPhone} />
            <InfoRow icon={<Calendar className="h-3.5 w-3.5" />} label="Registered" value={new Date(organizer.createdAt).toLocaleDateString('en-IN')} />
            <InfoRow icon={<MapPin className="h-3.5 w-3.5" />} label="Village" value={organizer.village} />
            <InfoRow icon={<MapPin className="h-3.5 w-3.5" />} label="Taluka" value={organizer.taluka} />
            <InfoRow icon={<MapPin className="h-3.5 w-3.5" />} label="District" value={organizer.district} />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <a href={organizer.qrImageUrl} target="_blank" rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 p-3 bg-gray-50 hover:bg-gray-100 rounded-2xl border border-gray-200 transition-all group text-sm font-semibold text-gray-700">
              <ExternalLink className="h-4 w-4 text-gray-400 group-hover:text-gray-600" />
              View QR Image
            </a>
            <a href={organizer.pamphletUrl} target="_blank" rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 p-3 bg-gray-50 hover:bg-gray-100 rounded-2xl border border-gray-200 transition-all group text-sm font-semibold text-gray-700">
              <ExternalLink className="h-4 w-4 text-gray-400 group-hover:text-gray-600" />
              View Pamphlet
            </a>
          </div>

          {organizer.status === 'Pending' && onApprove && onReject && (
            <div className="grid grid-cols-2 gap-3 pt-2">
              <button
                onClick={() => onApprove(organizer.id)}
                disabled={!!actionLoading}
                className="flex items-center justify-center gap-2 py-3 bg-green-600 hover:bg-green-700 disabled:opacity-60 text-white rounded-xl font-bold text-sm transition-all cursor-pointer"
              >
                {actionLoading === organizer.id + '-approve' ? <Loader2 className="h-4 w-4 animate-spin" /> : <Check className="h-4 w-4" />}
                Approve
              </button>
              <button
                onClick={() => onReject(organizer.id)}
                disabled={!!actionLoading}
                className="flex items-center justify-center gap-2 py-3 bg-red-50 hover:bg-red-500 disabled:opacity-60 text-red-600 hover:text-white border border-red-200 rounded-xl font-bold text-sm transition-all cursor-pointer"
              >
                {actionLoading === organizer.id + '-reject' ? <Loader2 className="h-4 w-4 animate-spin" /> : <X className="h-4 w-4" />}
                Reject
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

const InfoRow: React.FC<{ icon: React.ReactNode; label: string; value: string }> = ({ icon, label, value }) => (
  <div className="space-y-0.5">
    <p className="text-xs text-gray-400 font-semibold flex items-center gap-1">{icon}{label}</p>
    <p className="text-sm font-bold text-gray-800">{value}</p>
  </div>
);

const StatusBadge: React.FC<{ status: string }> = ({ status }) => {
  const map: Record<string, string> = {
    Pending: 'bg-amber-100 text-amber-700',
    Approved: 'bg-green-100 text-green-700',
    Rejected: 'bg-red-100 text-red-600'
  };
  return <span className={`px-3 py-1 rounded-full text-xs font-black ${map[status] || 'bg-gray-100 text-gray-600'}`}>{status}</span>;
};

// ── Admin Dashboard Page ──────────────────────────────────────────────────────

export const AdminDashboardPage: React.FC = () => {
  const [stats, setStats] = useState<OrganizerStats | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const loadStats = useCallback(async () => {
    setLoading(true); setError('');
    try { setStats(await fetchOrganizerStats()); }
    catch (e: any) { setError(e.message); }
    finally { setLoading(false); }
  }, []);

  useEffect(() => { loadStats(); }, [loadStats]);

  return (
    <div className="space-y-8 font-sans">
      <div className="bg-white border border-gray-100 p-6 sm:p-8 rounded-2xl shadow-sm">
        <h1 className="text-2xl font-black text-gray-900 mb-1">Welcome, Super Admin</h1>
        <p className="text-sm text-gray-500 font-medium">
          Review, approve, and manage Maharashtra Bullock Cart Race organizer applications.
        </p>
      </div>

      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[1,2,3].map(i => <div key={i} className="bg-white rounded-2xl border border-gray-100 p-6 h-28 animate-pulse" />)}
        </div>
      ) : error ? (
        <ErrorBanner message={error} onRetry={loadStats} />
      ) : stats && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <StatCard title="Pending Requests" value={stats.pending} icon={<Clock className="h-6 w-6 text-amber-500" />} color="amber" href="/system/admin/organizer-requests" />
          <StatCard title="Approved Organizers" value={stats.approved} icon={<CheckCircle2 className="h-6 w-6 text-green-600" />} color="green" href="/system/admin/approved-organizers" />
          <StatCard title="Rejected Applications" value={stats.rejected} icon={<XCircle className="h-6 w-6 text-red-500" />} color="red" href="/system/admin/rejected-organizers" />
        </div>
      )}

      <div className="bg-white border border-gray-100 rounded-2xl p-6 shadow-sm">
        <div className="flex items-center gap-2 mb-4">
          <TrendingUp className="h-5 w-5 text-gray-400" />
          <h2 className="font-black text-gray-800">Quick Actions</h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <Link to="/system/admin/organizer-requests" className="flex items-center gap-3 p-4 bg-amber-50 hover:bg-amber-100 border border-amber-100 rounded-2xl transition-all group">
            <Users className="h-5 w-5 text-amber-500 shrink-0" />
            <div><p className="font-bold text-sm text-gray-800">Pending Requests</p><p className="text-xs text-gray-500">Review applications</p></div>
          </Link>
          <Link to="/system/admin/approved-organizers" className="flex items-center gap-3 p-4 bg-green-50 hover:bg-green-100 border border-green-100 rounded-2xl transition-all group">
            <CheckCircle2 className="h-5 w-5 text-green-600 shrink-0" />
            <div><p className="font-bold text-sm text-gray-800">Approved Organizers</p><p className="text-xs text-gray-500">View active organizers</p></div>
          </Link>
          <Link to="/system/admin/rejected-organizers" className="flex items-center gap-3 p-4 bg-red-50 hover:bg-red-100 border border-red-100 rounded-2xl transition-all group">
            <XCircle className="h-5 w-5 text-red-500 shrink-0" />
            <div><p className="font-bold text-sm text-gray-800">Rejected Applications</p><p className="text-xs text-gray-500">View rejected records</p></div>
          </Link>
        </div>
      </div>
    </div>
  );
};

const StatCard: React.FC<{ title: string; value: number; icon: React.ReactNode; color: string; href: string }> = ({ title, value, icon, color, href }) => {
  const bg: Record<string, string> = { amber: 'border-amber-100 bg-amber-50/40', green: 'border-green-100 bg-green-50/40', red: 'border-red-100 bg-red-50/40' };
  return (
    <Link to={href} className={`bg-white border rounded-2xl p-6 shadow-sm hover:shadow-md transition-all flex items-center justify-between ${bg[color]}`}>
      <div className="space-y-1">
        <span className="text-xs font-extrabold text-gray-400 uppercase tracking-wider block">{title}</span>
        <span className="text-4xl font-black text-gray-900 block leading-none">{value}</span>
      </div>
      <div className="p-3 bg-white rounded-xl border border-gray-100 shadow-sm shrink-0">{icon}</div>
    </Link>
  );
};

// ── Organizer Requests Page ───────────────────────────────────────────────────

export const OrganizerRequestsPage: React.FC = () => {
  const [organizers, setOrganizers] = useState<Organizer[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [selected, setSelected] = useState<Organizer | null>(null);
  const [actionLoading, setActionLoading] = useState<string | null>(null);

  const loadData = useCallback(async () => {
    setLoading(true); setError('');
    try { setOrganizers(await fetchOrganizersByStatus('pending')); }
    catch (e: any) { setError(e.message); }
    finally { setLoading(false); }
  }, []);

  useEffect(() => { loadData(); }, [loadData]);

  const handleApprove = async (id: string) => {
    setActionLoading(id + '-approve');
    try {
      await approveOrganizer(id);
      setOrganizers(prev => prev.filter(o => o.id !== id));
      setSelected(null);
    } catch (e: any) { setError(e.message); }
    finally { setActionLoading(null); }
  };

  const handleReject = async (id: string) => {
    setActionLoading(id + '-reject');
    try {
      await rejectOrganizer(id);
      setOrganizers(prev => prev.filter(o => o.id !== id));
      setSelected(null);
    } catch (e: any) { setError(e.message); }
    finally { setActionLoading(null); }
  };

  return (
    <div className="space-y-6 font-sans">
      <PageHeader title="Pending Organizer Requests" icon="📋" onRefresh={loadData} loading={loading} />
      {error && <ErrorBanner message={error} onRetry={loadData} />}
      {loading ? <TableSkeleton /> : (
        <OrganizerTable
          organizers={organizers}
          emptyMessage="No pending organizer applications."
          onView={setSelected}
          actions={(org) => (
            <div className="flex items-center justify-center gap-2">
              <ActionBtn onClick={() => setSelected(org)} icon={<Eye className="h-4 w-4" />} title="View" color="gray" />
              <ActionBtn onClick={() => handleApprove(org.id)} icon={actionLoading === org.id + '-approve' ? <Loader2 className="h-4 w-4 animate-spin" /> : <Check className="h-4 w-4" />} title="Approve" color="green" disabled={!!actionLoading} />
              <ActionBtn onClick={() => handleReject(org.id)} icon={actionLoading === org.id + '-reject' ? <Loader2 className="h-4 w-4 animate-spin" /> : <X className="h-4 w-4" />} title="Reject" color="red" disabled={!!actionLoading} />
            </div>
          )}
        />
      )}
      <DetailModal organizer={selected} onClose={() => setSelected(null)} onApprove={handleApprove} onReject={handleReject} actionLoading={actionLoading} />
    </div>
  );
};

// ── Approved Organizers Page ──────────────────────────────────────────────────

export const ApprovedOrganizersPage: React.FC = () => {
  const [organizers, setOrganizers] = useState<Organizer[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [selected, setSelected] = useState<Organizer | null>(null);

  const loadData = useCallback(async () => {
    setLoading(true); setError('');
    try { setOrganizers(await fetchOrganizersByStatus('approved')); }
    catch (e: any) { setError(e.message); }
    finally { setLoading(false); }
  }, []);

  useEffect(() => { loadData(); }, [loadData]);

  return (
    <div className="space-y-6 font-sans">
      <PageHeader title="Approved Organizers" icon="✅" onRefresh={loadData} loading={loading} />
      {error && <ErrorBanner message={error} onRetry={loadData} />}
      {loading ? <TableSkeleton /> : (
        <OrganizerTable
          organizers={organizers}
          emptyMessage="No approved organizers yet."
          onView={setSelected}
          actions={(org) => <ActionBtn onClick={() => setSelected(org)} icon={<Eye className="h-4 w-4" />} title="View Details" color="gray" label="View Details" />}
        />
      )}
      <DetailModal organizer={selected} onClose={() => setSelected(null)} />
    </div>
  );
};

// ── Rejected Organizers Page ──────────────────────────────────────────────────

export const RejectedOrganizersPage: React.FC = () => {
  const [organizers, setOrganizers] = useState<Organizer[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [selected, setSelected] = useState<Organizer | null>(null);

  const loadData = useCallback(async () => {
    setLoading(true); setError('');
    try { setOrganizers(await fetchOrganizersByStatus('rejected')); }
    catch (e: any) { setError(e.message); }
    finally { setLoading(false); }
  }, []);

  useEffect(() => { loadData(); }, [loadData]);

  return (
    <div className="space-y-6 font-sans">
      <PageHeader title="Rejected Applications" icon="❌" onRefresh={loadData} loading={loading} />
      {error && <ErrorBanner message={error} onRetry={loadData} />}
      {loading ? <TableSkeleton /> : (
        <OrganizerTable
          organizers={organizers}
          emptyMessage="No rejected applications."
          onView={setSelected}
          actions={(org) => <ActionBtn onClick={() => setSelected(org)} icon={<Eye className="h-4 w-4" />} title="View Details" color="gray" label="View Details" />}
        />
      )}
      <DetailModal organizer={selected} onClose={() => setSelected(null)} />
    </div>
  );
};

// ── Shared UI Sub-components ──────────────────────────────────────────────────

const PageHeader: React.FC<{ title: string; icon: string; onRefresh: () => void; loading: boolean }> = ({ title, icon, onRefresh, loading }) => (
  <div className="flex items-center justify-between">
    <h1 className="text-xl font-black text-gray-900 flex items-center gap-2">{icon} {title}</h1>
    <button onClick={onRefresh} disabled={loading} className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 hover:bg-gray-50 rounded-xl text-sm font-semibold text-gray-600 transition-all shadow-sm disabled:opacity-50 cursor-pointer">
      <RefreshCw className={`h-4 w-4 ${loading ? 'animate-spin' : ''}`} /> Refresh
    </button>
  </div>
);

const ErrorBanner: React.FC<{ message: string; onRetry: () => void }> = ({ message, onRetry }) => (
  <div className="bg-red-50 border border-red-200 text-red-700 p-4 rounded-2xl flex items-center gap-3 text-sm font-medium">
    <AlertCircle className="h-5 w-5 shrink-0" />
    <span>{message}</span>
    <button onClick={onRetry} className="ml-auto text-xs font-bold underline hover:no-underline">Retry</button>
  </div>
);

const TableSkeleton: React.FC = () => (
  <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
    {[1,2,3,4].map(i => (
      <div key={i} className="flex items-center gap-4 px-6 py-4 border-b border-gray-50 animate-pulse">
        <div className="h-4 bg-gray-100 rounded w-48" />
        <div className="h-4 bg-gray-100 rounded w-32" />
        <div className="h-4 bg-gray-100 rounded w-24 ml-auto" />
      </div>
    ))}
  </div>
);

const ActionBtn: React.FC<{ onClick: () => void; icon: React.ReactNode; title: string; color: 'gray' | 'green' | 'red'; label?: string; disabled?: boolean }> = ({ onClick, icon, title, color, label, disabled }) => {
  const cls: Record<string, string> = {
    gray: 'bg-gray-100 hover:bg-gray-200 text-gray-600',
    green: 'bg-green-50 hover:bg-green-600 hover:text-white text-green-600 border border-green-100',
    red: 'bg-red-50 hover:bg-red-500 hover:text-white text-red-500 border border-red-100'
  };
  return (
    <button onClick={onClick} disabled={disabled} title={title}
      className={`p-1.5 rounded-lg transition-colors cursor-pointer disabled:opacity-50 inline-flex items-center gap-1 ${label ? 'px-2.5 text-xs font-bold' : ''} ${cls[color]}`}>
      {icon}{label}
    </button>
  );
};

interface OrganizerTableProps {
  organizers: Organizer[];
  emptyMessage: string;
  onView: (org: Organizer) => void;
  actions: (org: Organizer) => React.ReactNode;
}

const OrganizerTable: React.FC<OrganizerTableProps> = ({ organizers, emptyMessage, actions }) => {
  if (organizers.length === 0) {
    return (
      <div className="bg-white border border-gray-100 rounded-2xl p-12 text-center shadow-sm">
        <Users className="h-10 w-10 text-gray-200 mx-auto mb-3" />
        <p className="text-gray-400 font-semibold text-sm">{emptyMessage}</p>
      </div>
    );
  }
  return (
    <div className="bg-white border border-gray-100 rounded-2xl overflow-hidden shadow-sm">
      {/* Desktop */}
      <div className="hidden lg:block overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-gray-50 border-b border-gray-100 text-xs font-bold text-gray-400 uppercase tracking-wider">
              <th className="px-5 py-4">Organizer Name</th>
              <th className="px-5 py-4">Mobile</th>
              <th className="px-5 py-4">Village</th>
              <th className="px-5 py-4">Taluka</th>
              <th className="px-5 py-4">District</th>
              <th className="px-5 py-4">Status</th>
              <th className="px-5 py-4">Registered</th>
              <th className="px-5 py-4 text-center">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-50 text-sm font-medium text-gray-700">
            {organizers.map(org => (
              <tr key={org.id} className="hover:bg-gray-50/60 transition-colors">
                <td className="px-5 py-4 font-bold text-gray-900">{org.mainName}</td>
                <td className="px-5 py-4 font-mono text-xs text-gray-500">{org.mainPhone}</td>
                <td className="px-5 py-4 text-gray-500">{org.village}</td>
                <td className="px-5 py-4 text-gray-500">{org.taluka}</td>
                <td className="px-5 py-4 text-gray-500">{org.district}</td>
                <td className="px-5 py-4"><StatusBadge status={org.status} /></td>
                <td className="px-5 py-4 text-gray-400 text-xs">{new Date(org.createdAt).toLocaleDateString('en-IN')}</td>
                <td className="px-5 py-4 text-center">{actions(org)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {/* Mobile cards */}
      <div className="lg:hidden divide-y divide-gray-100">
        {organizers.map(org => (
          <div key={org.id} className="p-5 space-y-3">
            <div className="flex items-start justify-between gap-2">
              <div>
                <h4 className="font-black text-gray-900 text-sm">{org.mainName}</h4>
                <p className="text-xs font-mono text-gray-400">{org.mainPhone}</p>
              </div>
              <StatusBadge status={org.status} />
            </div>
            <div className="grid grid-cols-2 gap-2 text-xs text-gray-500 font-medium">
              <span className="flex items-center gap-1"><MapPin className="h-3 w-3" />{org.village}, {org.taluka}</span>
              <span className="flex items-center gap-1"><Calendar className="h-3 w-3" />{new Date(org.createdAt).toLocaleDateString('en-IN')}</span>
            </div>
            <div className="flex items-center gap-2">{actions(org)}</div>
          </div>
        ))}
      </div>
    </div>
  );
};
