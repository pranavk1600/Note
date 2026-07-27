import React, { useState } from 'react';
import { Outlet } from 'react-router-dom';
import { Sidebar } from '../components/dashboard/Sidebar';
import { Navbar } from '../components/dashboard/Navbar';
import { mockParticipants } from '../data/participantsData';
import type { Participant } from '../types';

export const OrganizerLayout: React.FC = () => {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [participants, setParticipants] = React.useState<Participant[]>(() => {
    const saved = localStorage.getItem('sharyat_participants');
    if (saved) return JSON.parse(saved);
    localStorage.setItem('sharyat_participants', JSON.stringify(mockParticipants));
    return mockParticipants;
  });

  React.useEffect(() => {
    localStorage.setItem('sharyat_participants', JSON.stringify(participants));
  }, [participants]);

  return (
    <div className="min-h-screen bg-[#F8FAFC]">
      {/* Sidebar Component */}
      <Sidebar
        isCollapsed={isCollapsed}
        setIsCollapsed={setIsCollapsed}
        isMobileOpen={isMobileOpen}
        setIsMobileOpen={setIsMobileOpen}
        role="organizer"
      />

      {/* Main Content Pane */}
      <div 
        className={`flex flex-col min-h-screen transition-all duration-300 ${
          isCollapsed ? 'md:pl-20' : 'md:pl-64'
        }`}
      >
        {/* Top Navbar */}
        <Navbar 
          title="Organizer Dashboard" 
          onMenuToggle={() => setIsMobileOpen(!isMobileOpen)} 
          role="organizer"
        />

        {/* Dynamic Nested Route Content */}
        <main className="flex-grow p-4 sm:p-6 lg:p-8 max-w-7xl mx-auto w-full">
          <Outlet context={{ participants, setParticipants }} />
        </main>
      </div>
    </div>
  );
};
export default OrganizerLayout;
