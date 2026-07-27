import React from 'react';
import { Check, Eye, X, Phone, Landmark, ShieldCheck, Calendar } from 'lucide-react';
import type { Participant } from '../../types';

// ----------------------------------------------------
// 1. PENDING REQUESTS TABLE COMPONENT (MOBILE-FIRST)
// ----------------------------------------------------
interface PendingRequestsTableProps {
  participants: Participant[];
  onApprove: (id: string) => void;
  onViewScreenshot: (p: Participant) => void;
}

export const PendingRequestsTable: React.FC<PendingRequestsTableProps> = ({
  participants,
  onApprove,
  onViewScreenshot
}) => {
  const pendingItems = participants.filter(p => p.status === 'Pending');

  if (pendingItems.length === 0) {
    return (
      <div className="bg-white border border-gray-100 rounded-2xl p-10 text-center text-gray-500 font-medium shadow-sm w-full">
        No pending participant registrations awaiting payment approval.
      </div>
    );
  }

  return (
    <div className="bg-white border border-gray-100 rounded-2xl overflow-hidden shadow-sm w-full font-sans">
      <div className="px-6 py-5 border-b border-gray-100 bg-gray-50/50">
        <h3 className="text-lg font-black text-dark">
          📋 Pending Payment Requests
        </h3>
      </div>

      {/* Desktop View (lg and above) */}
      <div className="hidden lg:block overflow-x-auto w-full">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-gray-50 border-b border-gray-100 text-xs font-bold text-gray-400 uppercase tracking-wider">
              <th className="px-5 py-4">Registration ID</th>
              <th className="px-5 py-4">Owner Name</th>
              <th className="px-5 py-4">Village</th>
              <th className="px-5 py-4">Bull Name</th>
              <th className="px-5 py-4">Mobile Number</th>
              <th className="px-5 py-4">Entry Fee</th>
              <th className="px-5 py-4 text-center">Payment Screenshot</th>
              <th className="px-5 py-4">Status</th>
              <th className="px-5 py-4 text-center">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100 text-sm font-semibold text-gray-700">
            {pendingItems.map((p) => (
              <tr key={p.id} className="hover:bg-gray-50/40 transition-colors">
                <td className="px-5 py-4 font-mono text-xs text-gray-500">{p.id}</td>
                <td className="px-5 py-4 font-extrabold text-dark">{p.ownerName}</td>
                <td className="px-5 py-4 text-gray-600">{p.village}</td>
                <td className="px-5 py-4 text-gray-500">{p.bullName}</td>
                <td className="px-5 py-4 text-gray-500 font-mono text-xs">{p.mobile}</td>
                <td className="px-5 py-4 text-gray-600">{p.entryFee}</td>
                <td className="px-5 py-4 text-center">
                  <button
                    onClick={() => onViewScreenshot(p)}
                    className="p-1.5 px-3 bg-gray-100 hover:bg-gray-200 text-gray-600 rounded-lg transition-colors cursor-pointer inline-flex items-center gap-1 text-xs font-bold"
                  >
                    <Eye className="h-3.5 w-3.5" /> View Screenshot
                  </button>
                </td>
                <td className="px-5 py-4">
                  <span className="inline-flex px-2.5 py-0.5 rounded-full text-xs font-bold bg-amber-100 text-gold-hover">
                    Pending
                  </span>
                </td>
                <td className="px-5 py-4 text-center">
                  <button
                    onClick={() => onApprove(p.id)}
                    className="p-1.5 px-3.5 bg-green-50 hover:bg-primary text-primary hover:text-white rounded-lg border border-green-100/20 transition-colors cursor-pointer inline-flex items-center gap-1.5 text-xs font-bold"
                    title="Approve Payment"
                  >
                    <Check className="h-4 w-4" /> Approve
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Mobile Card List View (Mobile-First Focus) */}
      <div className="lg:hidden divide-y divide-gray-100">
        {pendingItems.map((p) => (
          <div key={p.id} className="p-5 space-y-4 hover:bg-gray-50/20">
            {/* Header info */}
            <div className="flex justify-between items-start gap-2">
              <div>
                <span className="text-[10px] font-mono text-gray-400 block">{p.id}</span>
                <h4 className="font-extrabold text-dark text-sm">{p.ownerName}</h4>
                <p className="text-xs text-primary font-bold">{p.bullName}</p>
              </div>
              <span className="inline-flex px-2 py-0.5 rounded-full text-[10px] font-bold bg-amber-100 text-gold-hover shrink-0">
                Pending
              </span>
            </div>

            {/* Content Details Grid */}
            <div className="grid grid-cols-2 gap-3 text-xs text-gray-600 font-semibold">
              <div className="flex items-center gap-1.5">
                <Landmark className="h-3.5 w-3.5 text-gray-400 shrink-0" />
                <span className="truncate">{p.village}</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Phone className="h-3.5 w-3.5 text-gray-400 shrink-0" />
                <span className="font-mono">{p.mobile}</span>
              </div>
              <div className="flex items-center gap-1.5 col-span-2">
                <span className="text-gray-400 font-bold">Entry Fee:</span>
                <span className="ml-1 text-dark font-extrabold">{p.entryFee}</span>
              </div>
            </div>

            {/* Actions Panel */}
            <div className="flex items-center gap-2 pt-2">
              <button
                onClick={() => onViewScreenshot(p)}
                className="flex-1 flex items-center justify-center gap-1 bg-gray-100 hover:bg-gray-200 text-gray-700 py-2.5 rounded-xl font-bold text-xs cursor-pointer"
              >
                <Eye className="h-3.5 w-3.5" /> Screenshot
              </button>
              <button
                onClick={() => onApprove(p.id)}
                className="flex-1 flex items-center justify-center gap-1 bg-primary text-white py-2.5 rounded-xl font-bold text-xs shadow-sm cursor-pointer"
              >
                <Check className="h-3.5 w-3.5" /> Approve
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

// ----------------------------------------------------
// 2. APPROVED ENTRIES TABLE COMPONENT (READ ONLY)
// ----------------------------------------------------
interface ApprovedEntriesTableProps {
  participants: Participant[];
}

export const ApprovedEntriesTable: React.FC<ApprovedEntriesTableProps> = ({ participants }) => {
  const approvedItems = participants.filter(p => p.status === 'Approved');

  if (approvedItems.length === 0) {
    return (
      <div className="bg-white border border-gray-100 rounded-2xl p-10 text-center text-gray-500 font-medium shadow-sm w-full">
        No approved registrations found.
      </div>
    );
  }

  return (
    <div className="bg-white border border-gray-100 rounded-2xl overflow-hidden shadow-sm w-full font-sans">
      <div className="px-6 py-5 border-b border-gray-100 bg-gray-50/50">
        <h3 className="text-lg font-black text-dark flex items-center gap-2">
          ✅ Approved Entries
        </h3>
      </div>

      {/* Desktop view */}
      <div className="hidden lg:block overflow-x-auto w-full">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-gray-50 border-b border-gray-100 text-xs font-bold text-gray-400 uppercase tracking-wider">
              <th className="px-5 py-4">Registration ID</th>
              <th className="px-5 py-4">Owner Name</th>
              <th className="px-5 py-4">Village</th>
              <th className="px-5 py-4">Bull Name</th>
              <th className="px-5 py-4">Mobile Number</th>
              <th className="px-5 py-4">Approval Date</th>
              <th className="px-5 py-4">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100 text-sm font-semibold text-gray-700">
            {approvedItems.map((p) => (
              <tr key={p.id} className="hover:bg-gray-50/40 transition-colors">
                <td className="px-5 py-4 font-mono text-xs text-gray-500">{p.id}</td>
                <td className="px-5 py-4 font-extrabold text-dark">{p.ownerName}</td>
                <td className="px-5 py-4 text-gray-600">{p.village}</td>
                <td className="px-5 py-4 text-gray-500">{p.bullName}</td>
                <td className="px-5 py-4 text-gray-500 font-mono text-xs">{p.mobile}</td>
                <td className="px-5 py-4 text-gray-500">{p.approvalDate}</td>
                <td className="px-5 py-4">
                  <span className="inline-flex px-2.5 py-0.5 rounded-full text-xs font-bold bg-green-100 text-primary">
                    Approved
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Mobile Card List View */}
      <div className="lg:hidden divide-y divide-gray-100">
        {approvedItems.map((p) => (
          <div key={p.id} className="p-5 space-y-3 hover:bg-gray-50/20">
            <div className="flex justify-between items-start gap-2">
              <div>
                <span className="text-[10px] font-mono text-gray-400 block">{p.id}</span>
                <h4 className="font-extrabold text-dark text-sm">{p.ownerName}</h4>
                <p className="text-xs text-primary font-bold">{p.bullName}</p>
              </div>
              <span className="inline-flex px-2 py-0.5 rounded-full text-[10px] font-bold bg-green-100 text-primary shrink-0">
                Approved
              </span>
            </div>

            <div className="grid grid-cols-2 gap-3 text-xs text-gray-600 font-semibold">
              <div className="flex items-center gap-1.5">
                <Landmark className="h-3.5 w-3.5 text-gray-400 shrink-0" />
                <span className="truncate">{p.village}</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Phone className="h-3.5 w-3.5 text-gray-400 shrink-0" />
                <span className="font-mono">{p.mobile}</span>
              </div>
              <div className="flex items-center gap-1.5 col-span-2 text-gray-400">
                <Calendar className="h-3.5 w-3.5 shrink-0" />
                <span>Approved: <strong className="text-dark font-bold">{p.approvalDate}</strong></span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

// ----------------------------------------------------
// 3. SCREENSHOT VIEW MODAL (GPAY / PHONEPE SIMULATED)
// ----------------------------------------------------
interface ScreenshotViewModalProps {
  participant: Participant | null;
  isOpen: boolean;
  onClose: () => void;
}

export const ScreenshotViewModal: React.FC<ScreenshotViewModalProps> = ({
  participant,
  isOpen,
  onClose
}) => {
  if (!isOpen || !participant) return null;

  const isGPay = participant.screenshotUrl === 'gpay-simulated';
  const txnRef = `UPI-REF-${Math.floor(100000000000 + Math.random() * 900000000000)}`;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div 
        onClick={onClose}
        className="absolute inset-0 bg-dark/60 backdrop-blur-sm transition-opacity"
      />

      {/* simulated GPay/PhonePe Receipt Modal Box */}
      <div className="bg-white rounded-2xl w-full max-w-sm relative z-10 shadow-2xl overflow-hidden border border-gray-100 flex flex-col">
        {/* Modal Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-1.5 rounded-lg text-gray-400 hover:bg-gray-100 hover:text-dark transition-colors cursor-pointer z-20"
        >
          <X className="h-5 w-5" />
        </button>

        {/* Brand Theme Header */}
        <div className={`p-5 pt-8 text-center text-white ${isGPay ? 'bg-[#1a73e8]' : 'bg-[#5f259f]'}`}>
          <span className="text-xs font-black tracking-wider uppercase opacity-75">
            {isGPay ? 'Google Pay Receipt' : 'PhonePe Transaction'}
          </span>
          <h4 className="text-3xl font-black mt-2 tracking-tight">{participant.entryFee}.00</h4>
          
          <div className="inline-flex items-center gap-1.5 bg-white/20 px-3 py-1 rounded-full text-xs font-bold mt-3">
            <ShieldCheck className="h-4 w-4" /> payment verified
          </div>
        </div>

        {/* Transaction Parameters */}
        <div className="p-6 space-y-5 flex-grow text-xs font-semibold text-gray-600 bg-gray-50/50">
          <div className="space-y-1">
            <span className="text-gray-400 block font-bold">Paid To</span>
            <span className="text-sm font-extrabold text-dark block">महाराष्ट्र बैलगाडा शर्यत व्यवस्थापन</span>
          </div>

          <div className="space-y-1">
            <span className="text-gray-400 block font-bold">Competitor Name</span>
            <span className="text-sm font-extrabold text-dark block">{participant.ownerName}</span>
          </div>

          <div className="space-y-1">
            <span className="text-gray-400 block font-bold">Bull Entry Details</span>
            <span className="text-dark block font-bold">{participant.bullName}</span>
          </div>

          <div className="border-t border-dashed border-gray-200 pt-4 space-y-2.5">
            <div className="flex justify-between">
              <span className="text-gray-400">Transaction ID</span>
              <span className="font-mono text-dark font-bold">TXN-2026-{participant.id.split('-')[2]}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-400">UPI Ref Number</span>
              <span className="font-mono text-dark font-bold">{txnRef}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-400">Status</span>
              <span className="text-green-600 font-extrabold">Completed</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-400">Account Debited</span>
              <span className="font-mono text-dark">SBI - XXXXXX9481</span>
            </div>
          </div>
        </div>

        {/* Action button */}
        <div className="p-4 border-t border-gray-100 text-center bg-white">
          <button
            onClick={onClose}
            className="w-full bg-[#111827] text-white py-2.5 rounded-xl font-bold text-xs cursor-pointer hover:bg-gray-800 transition-colors"
          >
            Close Receipt View
          </button>
        </div>
      </div>
    </div>
  );
};
