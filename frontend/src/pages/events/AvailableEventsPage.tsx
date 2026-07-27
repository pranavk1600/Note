import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { mockRaceEvents, type RaceEvent } from '../../data/eventsData';
import { MapPin, Calendar, Clock, Landmark, User, Phone, ArrowLeft, X, FileImage, ShieldAlert } from 'lucide-react';

export const AvailableEventsPage: React.FC = () => {
  const navigate = useNavigate();
  const [selectedPamphletEvent, setSelectedPamphletEvent] = useState<RaceEvent | null>(null);

  // Get current date, resetting time for robust date comparison
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  // Filter events: status must be 'Approved' AND event date must be today or in the future
  const activeEvents = mockRaceEvents.filter(evt => {
    const eventDate = new Date(evt.date);
    return evt.status === 'Approved' && eventDate >= today;
  });

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-dark font-sans flex flex-col justify-between">
      
      {/* Header */}
      <header className="sticky top-0 z-30 bg-white border-b border-gray-150 px-4 sm:px-6 py-4 flex items-center gap-3 shadow-sm">
        <button
          onClick={() => navigate('/')}
          className="p-2 rounded-xl text-gray-500 hover:bg-gray-50 hover:text-dark transition-colors cursor-pointer"
          title="मागे जा"
        >
          <ArrowLeft className="h-5 w-5" />
        </button>
        <h2 className="text-lg sm:text-xl font-black text-dark tracking-tight">
          उपलब्ध बैलगाडा शर्यती 
        </h2>
      </header>

      {/* Main Browse Section */}
      <main className="flex-grow max-w-2xl mx-auto w-full p-4 sm:p-6 lg:p-8 space-y-6">
        
        {/* Intro */}
        <div className="text-center space-y-1">
          <h1 className="text-2xl sm:text-3xl font-black text-dark leading-tight">
            शर्यतीची पत्रिका पहा व नोंदणी करा
          </h1>
          <p className="text-xs sm:text-sm text-gray-500 font-bold">
            खालील सक्रिय मैदानांसाठी पत्रिका पाहून ऑनलाइन नोंदणी करू शकता.
          </p>
        </div>

        {/* Minimal Event Cards Grid */}
        <div className="grid grid-cols-1 gap-4 pt-2">
          {activeEvents.map((evt) => (
            <div
              key={evt.id}
              className="bg-white rounded-2xl p-5 border border-gray-100 shadow-[0_4px_15px_rgba(241,245,249,0.5)] flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 hover:shadow-[0_8px_25px_rgba(203,213,225,0.3)] transition-all duration-300"
            >
              {/* Event Name Left */}
              <div className="space-y-1">
                <span className="text-[10px] font-black text-primary uppercase tracking-wider block">
                  Approved Race
                </span>
                <h3 className="text-base sm:text-lg font-black text-dark leading-snug">
                  {evt.name}
                </h3>
              </div>

              {/* Action Buttons Right */}
              <div className="flex items-center gap-2 shrink-0">
                <button
                  onClick={() => setSelectedPamphletEvent(evt)}
                  className="px-4 py-3 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-xl font-bold text-xs sm:text-sm transition-colors cursor-pointer flex items-center gap-1.5"
                >
                  <FileImage className="h-4 w-4 text-gray-500" /> पत्रिका पहा
                </button>
                
                <button
                  onClick={() => navigate(`/events/${evt.id}/register`)}
                  className="px-5 py-3 bg-primary hover:bg-primary-hover text-white rounded-xl font-bold text-xs sm:text-sm shadow-sm transition-colors cursor-pointer"
                >
                  नोंदणी करा
                </button>
              </div>
            </div>
          ))}

          {activeEvents.length === 0 && (
            <div className="bg-gray-50 border border-gray-150 rounded-2xl p-12 text-center text-gray-500 font-bold">
              सध्या नोंदणीसाठी कोणतीही बैलगाडा शर्यत उपलब्ध नाही.
            </div>
          )}
        </div>
      </main>

      {/* FULL-SCREEN SIMULATED PAMPHLET MODAL */}
      {selectedPamphletEvent && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          {/* Backdrop */}
          <div 
            onClick={() => setSelectedPamphletEvent(null)}
            className="absolute inset-0 bg-dark/70 backdrop-blur-sm transition-opacity"
          />

          {/* Invitation pamphlet layout */}
          <div className="bg-white rounded-2xl w-full max-w-lg relative z-10 shadow-2xl overflow-hidden border border-gray-100 flex flex-col max-h-[90vh]">
            
            {/* Modal Header */}
            <div className="px-5 py-4 border-b border-gray-150 flex items-center justify-between bg-white shrink-0">
              <span className="text-sm font-black text-dark flex items-center gap-1.5">
                <FileImage className="h-4.5 w-4.5 text-primary" /> शर्यत निमंत्रण पत्रिका
              </span>
              <button
                onClick={() => setSelectedPamphletEvent(null)}
                className="p-1.5 rounded-lg text-gray-400 hover:bg-gray-100 hover:text-dark transition-colors cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Poster body */}
            <div className="p-6 overflow-y-auto space-y-6 bg-gradient-to-b from-amber-50/10 via-white to-amber-50/15 text-center font-sans select-none">
              
              {/* Gold Border Poster Box */}
              <div className="border-4 border-double border-gold/60 p-5 rounded-xl space-y-5 bg-white relative">
                
                {/* Traditional Devanagari Auspicious Header */}
                <div className="text-xs font-black text-gold tracking-widest uppercase">
                  ।। श्री गणेशाय नमः ।।
                </div>

                <div className="space-y-1.5">
                  <span className="text-xs font-black text-primary bg-green-50 px-3 py-1 rounded-full border border-green-100/30">भव्य बैलगाडा शर्यत</span>
                  <h2 className="text-xl sm:text-2xl font-black text-dark leading-tight pt-1">
                    {selectedPamphletEvent.name}
                  </h2>
                  <p className="text-xs font-bold text-gray-400">
                    मैदान: {selectedPamphletEvent.groundName}
                  </p>
                </div>

                {/* Grid details */}
                <div className="grid grid-cols-2 gap-3.5 border-t border-b border-gray-100 py-4 text-xs font-bold text-gray-600 text-left">
                  <div className="flex items-center gap-1.5">
                    <Calendar className="h-4 w-4 text-primary shrink-0" />
                    <span>तारीख: <strong className="text-dark">{selectedPamphletEvent.dateFormatted}</strong></span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Clock className="h-4 w-4 text-primary shrink-0" />
                    <span>वेळ: {selectedPamphletEvent.time}</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <MapPin className="h-4 w-4 text-primary shrink-0" />
                    <span className="truncate">पत्ता: {selectedPamphletEvent.village}, {selectedPamphletEvent.taluka}</span>
                  </div>
                  <div className="flex items-center gap-1.5 text-primary">
                    <Landmark className="h-4 w-4 text-primary shrink-0" />
                    <span>शुल्क: <strong className="text-dark">{selectedPamphletEvent.entryFee}</strong></span>
                  </div>
                </div>

                {/* Prize details banner */}
                <div className="bg-amber-50/50 border border-amber-100 rounded-xl p-4 space-y-2.5 text-left">
                  <span className="text-[10px] font-black text-gold uppercase tracking-wider block text-center">🏆 बक्षीस वितरण 🏆</span>
                  <div className="space-y-1.5 text-xs font-bold text-gray-700">
                    <div className="flex justify-between items-center">
                      <span>🥇 प्रथम बक्षीस:</span>
                      <span className="text-dark font-extrabold text-sm">{selectedPamphletEvent.prizeFirst}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span>🥈 द्वितीय बक्षीस:</span>
                      <span className="text-dark">{selectedPamphletEvent.prizeSecond}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span>🥉 तृतीय बक्षीस:</span>
                      <span className="text-dark">{selectedPamphletEvent.prizeThird}</span>
                    </div>
                    <div className="text-[10px] text-gray-500 italic pt-1 border-t border-amber-200/30">
                      🎁 इतर बक्षिसे: {selectedPamphletEvent.prizeOther}
                    </div>
                  </div>
                </div>

                {/* Rules */}
                <div className="space-y-2 text-left">
                  <span className="text-[10px] font-black text-gray-400 uppercase tracking-wider block">📋 शर्यत नियम व अटी</span>
                  <ul className="text-[11px] font-semibold text-gray-500 list-disc pl-4 space-y-1.5 leading-relaxed">
                    {selectedPamphletEvent.rules.map((rule, idx) => (
                      <li key={idx}>{rule}</li>
                    ))}
                  </ul>
                </div>

                {/* Organizer detail */}
                <div className="border-t border-gray-100 pt-4 text-xs font-semibold text-gray-600 flex flex-col items-center gap-1">
                  <div className="flex items-center gap-1 text-dark font-bold">
                    <User className="h-3.5 w-3.5 text-gray-400" />
                    <span>आयोजक: {selectedPamphletEvent.organizerName}</span>
                  </div>
                  <div className="flex items-center gap-1 font-mono">
                    <Phone className="h-3.5 w-3.5 text-gray-400" />
                    <span>मोबाईल: {selectedPamphletEvent.organizerPhone}</span>
                  </div>
                </div>

              </div>

              {/* Regulatory association notice */}
              <div className="flex items-start gap-1.5 bg-amber-50/40 border border-amber-100/30 rounded-lg p-2.5 text-[10px] text-amber-800 text-left font-medium leading-normal">
                <ShieldAlert className="h-3.5 w-3.5 shrink-0 mt-0.5" />
                <span>अखिल भारतीय बैलगाडा संघटनेच्या आदेशानुसार धावपट्टीवर बैलांना इजा करण्यास सक्त मनाई आहे.</span>
              </div>
            </div>

            {/* Register trigger at the bottom of pamphlet */}
            <div className="p-4 border-t border-gray-150 bg-white shrink-0 flex gap-3">
              <button
                onClick={() => setSelectedPamphletEvent(null)}
                className="flex-1 bg-gray-100 hover:bg-gray-200 text-gray-700 py-3.5 rounded-xl font-bold text-xs cursor-pointer transition-colors"
              >
                पत्रिका बंद करा
              </button>
              <button
                onClick={() => {
                  const targetId = selectedPamphletEvent.id;
                  setSelectedPamphletEvent(null);
                  navigate(`/events/${targetId}/register`);
                }}
                className="flex-1 bg-primary hover:bg-primary-hover text-white py-3.5 rounded-xl font-bold text-xs shadow-sm transition-colors cursor-pointer"
              >
                नोंदणी करा
              </button>
            </div>
          </div>
        </div>
      )}
      
    </div>
  );
};
export default AvailableEventsPage;
