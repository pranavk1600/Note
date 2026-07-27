import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { mockRaceEvents } from '../../data/eventsData';
import { 
  MapPin, Calendar, Clock, Trophy, Info, Map, ArrowLeft, AlertTriangle 
} from 'lucide-react';

export const EventDetailsPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  // Find the requested race event
  const raceEvent = mockRaceEvents.find(evt => evt.id === id);

  // Business Rules checking
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const isExpired = raceEvent ? new Date(raceEvent.date) < today : true;
  const isActiveAndApproved = raceEvent && raceEvent.status === 'Approved' && !isExpired;

  if (!raceEvent) {
    return (
      <div className="min-h-screen bg-white text-dark font-sans flex flex-col justify-center items-center p-6 text-center space-y-4">
        <AlertTriangle className="h-12 w-12 text-red-500" />
        <h1 className="text-xl font-black">शर्यत सापडली नाही</h1>
        <p className="text-sm text-gray-500 font-bold">दिलेला शर्यत आयडी सिस्टममध्ये सापडला नाही.</p>
        <button
          onClick={() => navigate('/events')}
          className="bg-primary text-white px-5 py-2.5 rounded-xl font-bold text-xs"
        >
          मागे जा
        </button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white text-dark font-sans flex flex-col justify-between">
      
      {/* Header */}
      <header className="sticky top-0 z-30 bg-white border-b border-gray-100 px-4 sm:px-6 py-4 flex items-center gap-3">
        <button
          onClick={() => navigate('/events')}
          className="p-2 rounded-xl text-gray-500 hover:bg-gray-50 hover:text-dark transition-colors cursor-pointer"
          title="मागे जा"
        >
          <ArrowLeft className="h-5 w-5" />
        </button>
        <h2 className="text-lg sm:text-xl font-black text-dark tracking-tight">
          शर्यत तपशील (Event Details)
        </h2>
      </header>

      {/* Main detail grid */}
      <main className="flex-grow max-w-4xl mx-auto w-full p-4 sm:p-6 lg:p-8 space-y-8">
        
        {/* Banner Card / Title block */}
        <div className="bg-green-50/50 border border-green-100/50 p-6 rounded-2xl space-y-4">
          <div className="space-y-1">
            <span className="text-[10px] font-black text-primary uppercase tracking-wider">
              Approved Race Ground
            </span>
            <h1 className="text-2xl sm:text-3xl font-black text-dark leading-tight">
               {raceEvent.name}
            </h1>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs sm:text-sm font-semibold text-gray-700">
            <div className="flex items-center gap-2">
              <MapPin className="h-4 w-4 text-gray-400 shrink-0" />
              <span>मैदान: <strong>{raceEvent.groundName}</strong></span>
            </div>
            <div className="flex items-center gap-2">
              <MapPin className="h-4 w-4 text-gray-400 shrink-0" />
              <span>पत्ता: {raceEvent.village}, ता: {raceEvent.taluka}, जि: {raceEvent.district}</span>
            </div>
            <div className="flex items-center gap-2">
              <Calendar className="h-4 w-4 text-gray-400 shrink-0" />
              <span>तारीख: <strong>{raceEvent.dateFormatted}</strong></span>
            </div>
            <div className="flex items-center gap-2">
              <Clock className="h-4 w-4 text-gray-400 shrink-0" />
              <span>वेळ: {raceEvent.time}</span>
            </div>
          </div>
        </div>

        {/* Business Rule Warning */}
        {!isActiveAndApproved && (
          <div className="bg-red-50 border border-red-100 text-red-800 p-4 rounded-xl flex items-start gap-3 text-xs font-semibold">
            <AlertTriangle className="h-5 w-5 shrink-0 text-red-500 mt-0.5" />
            <div>
              <p className="font-extrabold text-sm">नोंदणी बंद आहे!</p>
              <p className="mt-1 leading-normal">
                {isExpired 
                  ? 'या शर्यतीची तारीख निघून गेली आहे, त्यामुळे नवीन नाव नोंदणी करता येणार नाही.' 
                  : 'हा शर्यत अर्ज अद्याप प्रशासनाकडून प्रलंबित किंवा रद्द केलेला आहे.'}
              </p>
            </div>
          </div>
        )}

        {/* 2-Column Info Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          
          {/* Left Column: Fees, Prizes, Organizer Contact */}
          <div className="space-y-6">
            
            {/* Prizes Box */}
            <div className="bg-white border border-gray-100 rounded-2xl p-5 shadow-sm space-y-4">
              <h3 className="text-sm font-extrabold text-gray-400 uppercase tracking-wider flex items-center gap-1.5">
                <Trophy className="h-4.5 w-4.5 text-gold" /> बक्षीस रक्कम (Prize details)
              </h3>
              <div className="space-y-3 font-semibold text-sm">
                <div className="flex justify-between items-center py-1 border-b border-gray-50">
                  <span className="text-gray-500 flex items-center gap-1">🥇 प्रथम बक्षीस</span>
                  <span className="text-dark font-extrabold text-base">{raceEvent.prizeFirst}</span>
                </div>
                <div className="flex justify-between items-center py-1 border-b border-gray-50">
                  <span className="text-gray-500 flex items-center gap-1">🥈 द्वितीय बक्षीस</span>
                  <span className="text-dark font-extrabold">{raceEvent.prizeSecond}</span>
                </div>
                <div className="flex justify-between items-center py-1 border-b border-gray-50">
                  <span className="text-gray-500 flex items-center gap-1">🥉 तृतीय बक्षीस</span>
                  <span className="text-dark font-extrabold">{raceEvent.prizeThird}</span>
                </div>
                <div className="pt-2 text-xs text-gray-500 italic">
                  🎁 इतर बक्षिसे: {raceEvent.prizeOther}
                </div>
              </div>
            </div>

            {/* Entry Fee & Organizer info */}
            <div className="bg-white border border-gray-100 rounded-2xl p-5 shadow-sm space-y-4">
              <h3 className="text-sm font-extrabold text-gray-400 uppercase tracking-wider flex items-center gap-1.5">
                <Info className="h-4.5 w-4.5 text-primary" /> फी आणि संपर्क माहिती
              </h3>
              <div className="space-y-3 font-semibold text-sm">
                <div className="flex justify-between items-center py-1 border-b border-gray-50 text-primary font-bold">
                  <span>💰 प्रवेश शुल्क (Entry Fee)</span>
                  <span className="text-lg font-black">{raceEvent.entryFee}</span>
                </div>
                <div className="flex justify-between items-center py-1 border-b border-gray-50">
                  <span className="text-gray-500 flex items-center gap-1">👤 मुख्य आयोजक</span>
                  <span className="text-dark font-extrabold">{raceEvent.organizerName}</span>
                </div>
                <div className="flex justify-between items-center py-1">
                  <span className="text-gray-500 flex items-center gap-1">📞 संपर्क क्रमांक</span>
                  <span className="text-dark font-extrabold font-mono">{raceEvent.organizerPhone}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Google Maps & Rules */}
          <div className="space-y-6">
            
            {/* Simulated Google Maps Placeholder */}
            <div className="bg-white border border-gray-100 rounded-2xl p-5 shadow-sm space-y-3">
              <h3 className="text-sm font-extrabold text-gray-400 uppercase tracking-wider flex items-center gap-1.5">
                <Map className="h-4.5 w-4.5 text-blue-500" /> शर्यत मैदान नकाशा (Map Location)
              </h3>
              
              {/* Simulated Map Container */}
              <div className="h-40 bg-gray-50 border border-gray-100 rounded-xl flex flex-col justify-center items-center text-center p-4 space-y-2">
                <div className="p-3 bg-blue-50 text-blue-500 rounded-full border border-blue-100">
                  <MapPin className="h-6 w-6 animate-bounce" />
                </div>
                <div>
                  <span className="text-xs font-bold text-gray-700 block">{raceEvent.groundName}</span>
                  <span className="text-[10px] text-gray-400 block font-semibold">{raceEvent.village}, {raceEvent.district}</span>
                </div>
              </div>
            </div>

            {/* Rules & Conditions */}
            <div className="bg-white border border-gray-100 rounded-2xl p-5 shadow-sm space-y-4">
              <h3 className="text-sm font-extrabold text-gray-400 uppercase tracking-wider flex items-center gap-1.5">
                📋 शर्यत नियम व अटी
              </h3>
              <ul className="space-y-2.5 text-xs sm:text-sm font-semibold text-gray-600 list-disc pl-4 leading-relaxed">
                {raceEvent.rules.map((rule, idx) => (
                  <li key={idx}>{rule}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom Registration Trigger */}
        <div className="pt-4 flex justify-center">
          {isActiveAndApproved ? (
            <button
              onClick={() => navigate(`/events/${raceEvent.id}/register`)}
              className="w-full sm:w-2/3 bg-primary hover:bg-primary-hover text-white py-4 rounded-xl font-bold text-base shadow-md shadow-green-600/10 hover:shadow-lg transition-all text-center cursor-pointer"
            >
              नोंदणी करा
            </button>
          ) : (
            <button
              disabled
              className="w-full sm:w-2/3 bg-gray-100 text-gray-400 py-4 rounded-xl font-bold text-base text-center cursor-not-allowed"
            >
              नोंदणी उपलब्ध नाही
            </button>
          )}
        </div>
      </main>

    </div>
  );
};
export default EventDetailsPage;
