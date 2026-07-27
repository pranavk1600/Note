import React, { useState } from 'react';
import { useOutletContext } from 'react-router-dom';
import { PendingRequestsTable, ScreenshotViewModal } from '../components/dashboard/ParticipantWidgets';
import type { Participant } from '../types';

export const OrganizerDashboardPage: React.FC = () => {
  const { participants, setParticipants } = useOutletContext<{
    participants: Participant[];
    setParticipants: React.Dispatch<React.SetStateAction<Participant[]>>;
  }>();

  const [selectedParticipant, setSelectedParticipant] = useState<Participant | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Approve Payment
  const handleApprove = (id: string) => {
    setParticipants(prev => prev.map(p => {
      if (p.id === id) {
        return { 
          ...p, 
          status: 'Approved',
          approvalDate: '२३ जुलै २०२६' // Mocking Marathi approval timestamp
        };
      }
      return p;
    }));
    alert('Payment successfully verified. Registration approved!');
  };

  // View Payment Screenshot receipt modal
  const handleViewScreenshot = (p: Participant) => {
    setSelectedParticipant(p);
    setIsModalOpen(true);
  };

  return (
    <div className="w-full font-sans space-y-6">
      <div className="bg-white border border-gray-100 p-6 rounded-2xl shadow-sm">
        <h1 className="text-xl sm:text-2xl font-black text-dark mb-1">Verify Payments</h1>
        <p className="text-xs sm:text-sm text-gray-500 font-medium">
          Confirm transactions on your GPay/PhonePe accounts and approve participant entries below.
        </p>
      </div>

      <div className="w-full">
        <PendingRequestsTable
          participants={participants}
          onApprove={handleApprove}
          onViewScreenshot={handleViewScreenshot}
        />
      </div>

      <ScreenshotViewModal
        participant={selectedParticipant}
        isOpen={isModalOpen}
        onClose={() => {
          setIsModalOpen(false);
          setSelectedParticipant(null);
        }}
      />
    </div>
  );
};
export default OrganizerDashboardPage;
