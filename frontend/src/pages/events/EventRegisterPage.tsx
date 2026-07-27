import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { mockRaceEvents } from '../../data/eventsData';
import { 
  User, Phone, ArrowLeft, CheckCircle2, QrCode, UploadCloud, AlertCircle, Check, X 
} from 'lucide-react';

// Digit normalization helper: converts Marathi Devanagari numerals to English digits and removes non-numeric symbols
const normalizePhone = (phone: string): string => {
  const marathiToEnglishMap: { [key: string]: string } = {
    '०': '0', '१': '1', '२': '2', '३': '3', '४': '4',
    '५': '5', '६': '6', '७': '7', '८': '8', '९': '9'
  };
  let normalized = phone.split('').map(char => marathiToEnglishMap[char] || char).join('');
  return normalized.replace(/\D/g, ''); // keep only numbers
};

export const EventRegisterPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  // Find event and validate active status
  const raceEvent = mockRaceEvents.find(evt => evt.id === id);
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const isExpired = raceEvent ? new Date(raceEvent.date) < today : true;
  const isActiveAndApproved = raceEvent && raceEvent.status === 'Approved' && !isExpired;

  // Layout state: 'form' | 'success'
  const [viewState, setViewState] = useState<'form' | 'success'>('form');

  // Input states
  const [ownerName, setOwnerName] = useState('');
  const [mobile, setMobile] = useState('');
  const [screenshotPreview, setScreenshotPreview] = useState<string | null>(null);

  // Search states
  const [searchMobile, setSearchMobile] = useState('');
  const [searchResult, setSearchResult] = useState<{ status: 'Pending' | 'Approved' | 'not_found'; data?: any } | null>(null);

  if (!raceEvent || !isActiveAndApproved) {
    return (
      <div className="min-h-screen bg-white text-dark font-sans flex flex-col justify-center items-center p-6 text-center space-y-4">
        <AlertCircle className="h-12 w-12 text-red-500" />
        <h1 className="text-xl font-black">नोंदणी अनुपलब्ध</h1>
        <p className="text-sm text-gray-500 font-bold">ही शर्यत कालबाह्य झाली आहे किंवा उपलब्ध नाही.</p>
        <button
          onClick={() => navigate('/events')}
          className="bg-primary text-white px-5 py-2.5 rounded-xl font-bold text-xs"
        >
          मागे जा
        </button>
      </div>
    );
  }

  // Handle Form Submission
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (ownerName && mobile && screenshotPreview) {
      // Append to the localStorage shared participants database
      const newParticipant = {
        id: `REG-2026-${Math.floor(100 + Math.random() * 900)}`,
        ownerName,
        village: 'माहिती नाही',
        bullName: 'माहिती नाही',
        mobile,
        entryFee: raceEvent.entryFee,
        screenshotUrl: 'uploaded-screenshot',
        status: 'Pending'
      };

      const saved = localStorage.getItem('sharyat_participants');
      const participantsList = saved ? JSON.parse(saved) : [];
      participantsList.push(newParticipant);
      localStorage.setItem('sharyat_participants', JSON.stringify(participantsList));

      setViewState('success');
    } else {
      alert('कृपया सर्व माहिती भरा आणि पेमेंट स्क्रीनशॉट अपलोड करा.');
    }
  };

  // Convert files for preview
  const handleScreenshotUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setScreenshotPreview(URL.createObjectURL(file));
    }
  };

  // Handle Mobile Search
  const handleSearchReceipt = () => {
    if (!searchMobile) {
      alert('कृपया मोबाईल क्रमांक प्रविष्ट करा.');
      return;
    }

    const saved = localStorage.getItem('sharyat_participants');
    const participantsList = saved ? JSON.parse(saved) : [];
    const normSearch = normalizePhone(searchMobile);

    // Look for registration
    const found = participantsList.find((p: any) => {
      const normP = normalizePhone(p.mobile);
      return normP.includes(normSearch) || normSearch.includes(normP);
    });

    if (!found) {
      setSearchResult({ status: 'not_found' });
    } else {
      setSearchResult({ status: found.status, data: found });
    }
  };

  // Convert numbers to Marathi numerals for the receipt document
  const toMarathiNumber = (num: string | number): string => {
    const marathiDigits = ['०', '१', '२', '३', '४', '५', '६', '७', '८', '९'];
    return num.toString().split('').map(d => marathiDigits[parseInt(d, 10)] || d).join('');
  };

  // Generate printable text receipt
  const handleDownloadReceipt = (p: any) => {
    const numericPart = p.id.split('-')[2] || '1';
    
    let receipt = '';
    receipt += '============================================================\n';
    receipt += '                 बैलगाडा शर्यत नोंदणी पावती                   \n';
    receipt += '============================================================\n\n';
    receipt += `पावती क्रमांक : पावती क्रमांक : ${toMarathiNumber(numericPart)}\n`;
    receipt += `नोंदणी स्थिती : मंजूर (Approved)\n`;
    receipt += `शर्यत मैदान : ${raceEvent.name}\n`;
    receipt += `बैलगाडा मालक : ${p.ownerName}\n`;
    receipt += `मोबाईल क्रमांक : ${p.mobile}\n`;
    receipt += `प्रवेश शुल्क : ${p.entryFee}\n`;
    if (p.approvalDate) {
      receipt += `मंजुरी दिनांक : ${p.approvalDate}\n`;
    } else {
      receipt += `मंजुरी दिनांक : २३ जुलै २०२६\n`;
    }
    receipt += '\n------------------------------------------------------------\n';
    receipt += 'नोंदणी शुल्क आयोजकांकडून पडताळले असून यशस्वीरित्या प्राप्त झाले आहे.\n';
    receipt += '============================================================\n';

    const blob = new Blob([receipt], { type: 'text/plain;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.setAttribute('href', url);
    link.setAttribute('download', `sharyat_receipt_${p.id}.txt`);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    alert('तुमची अधिकृत प्रवेश पावती यशस्वीरित्या डाऊनलोड झाली!');
  };

  return (
    <div className="min-h-screen bg-white text-dark font-sans flex flex-col justify-between">
      
      {/* Header */}
      <header className="sticky top-0 z-30 bg-white border-b border-gray-100 px-4 sm:px-6 py-4 flex items-center gap-3">
        {viewState === 'form' && (
          <button
            onClick={() => navigate('/events')}
            className="p-2 rounded-xl text-gray-500 hover:bg-gray-50 hover:text-dark transition-colors cursor-pointer"
            title="मागे जा"
          >
            <ArrowLeft className="h-5 w-5" />
          </button>
        )}
        <h2 className="text-base sm:text-lg font-black text-dark tracking-tight">
          नाव नोंदणी (Register Entry)
        </h2>
      </header>

      {/* Main Form Body */}
      <main className="flex-grow max-w-md mx-auto w-full p-4 sm:p-6 flex flex-col justify-center">
        
        {/* VIEW 1: REGISTRATION FORM */}
        {viewState === 'form' && (
          <div className="space-y-6">
            
            {/* Selected Event Name */}
            <div className="text-center space-y-1">
              <span className="text-[10px] font-black text-primary bg-green-50 px-3 py-1 rounded-full border border-green-100/30 font-bold">निवडलेली शर्यत</span>
              <h1 className="text-xl sm:text-2xl font-black text-dark leading-tight pt-2">
                {raceEvent.name}
              </h1>
            </div>

            {/* Payment Details Box (QR Code / UPI ID) */}
            <div className="bg-gray-50 border border-gray-150 rounded-2xl p-5 text-center space-y-4">
              <div className="flex flex-col items-center gap-2">
                <span className="text-[10px] text-gray-400 font-bold block">UPI ID द्वारे प्रवेश शुल्क भरा</span>
                <span className="text-xs font-black text-dark font-mono bg-white px-3.5 py-1.5 border border-gray-200 rounded-xl">
                  {raceEvent.upiId}
                </span>
                
                {/* QR Code Graphic representation */}
                <div className="bg-white border border-gray-200 p-4 rounded-xl shadow-sm mt-1 inline-flex flex-col items-center gap-1.5 font-bold">
                  <QrCode className="h-24 w-24 text-dark" />
                  <span className="text-[9px] text-gray-400 font-bold uppercase">scan to pay ({raceEvent.entryFee})</span>
                </div>
              </div>

              {/* Marathi Payment instruction */}
              <p className="text-xs font-semibold text-gray-500 leading-relaxed max-w-xs mx-auto">
                👉 प्रथम QR Code स्कॅन करून प्रवेश शुल्क भरा. त्यानंतर पेमेंटचा स्क्रीनशॉट अपलोड करून नोंदणी सबमिट करा.
              </p>
            </div>

            {/* Registration Input Form */}
            <form onSubmit={handleSubmit} className="space-y-4 pt-2">
              
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-gray-700">बैलगाडा मालकाचे नाव *</label>
                <div className="relative">
                  <User className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                  <input
                    type="text"
                    required
                    placeholder="उदा. धनाजी मोहिते"
                    value={ownerName}
                    onChange={(e) => setOwnerName(e.target.value)}
                    className="w-full pl-10 pr-4 py-2.5 border border-gray-200 rounded-xl focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all text-sm font-medium"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-gray-700">मोबाईल क्रमांक *</label>
                <div className="relative">
                  <Phone className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                  <input
                    type="tel"
                    required
                    placeholder="उदा. ९८XXXXXXXX"
                    value={mobile}
                    onChange={(e) => setMobile(e.target.value)}
                    className="w-full pl-10 pr-4 py-2.5 border border-gray-200 rounded-xl focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all text-sm font-medium"
                  />
                </div>
              </div>

              {/* Upload screenshot block */}
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-gray-700">पेमेंटचा स्क्रीनशॉट अपलोड करा *</label>
                <div className="flex flex-col items-center">
                  <label className={`w-full h-36 rounded-2xl border-2 border-dashed border-gray-300 bg-gray-50/50 hover:bg-gray-50 flex flex-col justify-center items-center text-center p-4 cursor-pointer transition-all ${
                    screenshotPreview ? 'border-primary bg-green-50/10' : ''
                  }`}>
                    <input
                      type="file"
                      required
                      accept="image/*"
                      onChange={handleScreenshotUpload}
                      className="hidden"
                    />
                    
                    {screenshotPreview ? (
                      <div className="space-y-2">
                        <div className="bg-primary/10 border border-primary/20 text-primary p-2 rounded-full inline-flex items-center justify-center">
                          <Check className="h-4.5 w-4.5" />
                        </div>
                        <span className="block text-xs font-extrabold text-primary">स्क्रीनशॉट निवडला (बदला)</span>
                      </div>
                    ) : (
                      <div className="space-y-2">
                        <div className="bg-gray-100 border border-gray-200 text-gray-400 p-2.5 rounded-full inline-flex items-center justify-center">
                          <UploadCloud className="h-4.5 w-4.5" />
                        </div>
                        <div>
                          <span className="block text-xs font-extrabold text-dark">स्क्रीनशॉट अपलोड करण्यासाठी येथे क्लिक करा</span>
                          <span className="block text-[9px] text-gray-400 font-semibold mt-0.5">फक्त फोटो किंवा स्क्रीनशॉट</span>
                        </div>
                      </div>
                    )}
                  </label>

                  {screenshotPreview && (
                    <div className="mt-3 border border-gray-150 p-1.5 rounded-xl bg-white shadow-sm inline-flex items-center gap-1.5 relative">
                      <img 
                        src={screenshotPreview} 
                        alt="Receipt" 
                        className="max-h-16 rounded-lg object-contain"
                      />
                      <button
                        type="button"
                        onClick={() => setScreenshotPreview(null)}
                        className="p-1 rounded-full bg-red-50 text-red-500 hover:bg-red-100 transition-colors"
                      >
                        <X className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  )}
                </div>
              </div>

              <button
                type="submit"
                className="w-full bg-primary hover:bg-primary-hover text-white py-3.5 rounded-xl font-bold text-sm shadow-sm transition-all duration-200 cursor-pointer mt-4"
              >
                नोंदणी सबमिट करा
              </button>
            </form>

            {/* SEARCH RECEIPT SECTION */}
            <div className="bg-white border border-gray-150 rounded-2xl p-5 shadow-sm space-y-4 mt-6">
              <div className="space-y-1">
                <h3 className="text-sm font-black text-dark flex items-center gap-1.5">
                  📄 माझी पावती (My Receipt)
                </h3>
                <p className="text-[11px] text-gray-500 font-semibold leading-normal">
                  तुमची नोंदणी मंजूर झाली आहे का हे तपासण्यासाठी तुमचा मोबाईल नंबर टाका.
                </p>
              </div>

              <div className="space-y-3">
                <div className="relative">
                  <Phone className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                  <input
                    type="tel"
                    placeholder="उदा. ९८XXXXXXXX"
                    value={searchMobile}
                    onChange={(e) => setSearchMobile(e.target.value)}
                    className="w-full pl-10 pr-4 py-2.5 border border-gray-200 rounded-xl focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all text-sm font-medium"
                  />
                </div>

                <button
                  type="button"
                  onClick={handleSearchReceipt}
                  className="w-full bg-[#111827] hover:bg-gray-800 text-white py-2.5 rounded-xl font-bold text-xs cursor-pointer transition-colors"
                >
                  पावती शोधा
                </button>
              </div>

              {/* Feedback Block */}
              {searchResult && (
                <div className="pt-3 border-t border-gray-100 mt-2">
                  {searchResult.status === 'not_found' && (
                    <div className="bg-red-50 border border-red-100 text-red-800 p-3 rounded-xl text-xs font-semibold leading-normal">
                      ❌ या मोबाईल नंबरवर कोणतीही नोंदणी आढळली नाही.
                    </div>
                  )}
                  {searchResult.status === 'Pending' && (
                    <div className="bg-amber-50 border border-amber-100 text-amber-800 p-3.5 rounded-xl text-xs font-semibold leading-normal space-y-1">
                      <p className="font-extrabold">🟡 तुमची नोंदणी अजून आयोजकांच्या पडताळणीमध्ये आहे.</p>
                      <p className="text-gray-500 font-medium">पेमेंटची पडताळणी पूर्ण झाल्यानंतर तुमची पावती उपलब्ध होईल.</p>
                    </div>
                  )}
                  {searchResult.status === 'Approved' && searchResult.data && (
                    <div className="bg-green-50 border border-green-100 text-green-850 p-3.5 rounded-xl text-xs font-semibold leading-normal space-y-3">
                      <div className="space-y-0.5">
                        <p className="font-extrabold">🟢 तुमची नोंदणी मंजूर झाली आहे.</p>
                        <p className="text-gray-500 font-medium">खालील बटणावर क्लिक करून तुमची पावती डाउनलोड करा.</p>
                      </div>
                      <button
                        type="button"
                        onClick={() => handleDownloadReceipt(searchResult.data!)}
                        className="w-full bg-primary hover:bg-primary-hover text-white py-2.5 rounded-xl font-bold text-xs cursor-pointer transition-colors flex items-center justify-center gap-1.5"
                      >
                        📄 पावती डाउनलोड करा
                      </button>
                    </div>
                  )}
                </div>
              )}
            </div>

          </div>
        )}

        {/* VIEW 2: SUCCESS VIEW */}
        {viewState === 'success' && (
          <div className="text-center py-6 space-y-6">
            
            <div className="inline-flex p-4 bg-green-100 rounded-full text-primary animate-bounce">
              <CheckCircle2 className="h-14 w-14" />
            </div>

            <div className="space-y-3">
              <h1 className="text-xl sm:text-2xl font-black text-dark">✅ नोंदणी यशस्वीरित्या सादर झाली.</h1>
              
              <div className="bg-amber-50 border border-amber-100 p-3 rounded-xl inline-block text-left text-xs font-extrabold text-amber-800 leading-normal max-w-xs mx-auto">
                🟡 तुमची नोंदणी आयोजकांच्या पडताळणीसाठी पाठविण्यात आली आहे.
              </div>
            </div>

            <p className="text-xs sm:text-sm font-semibold text-gray-500 max-w-sm mx-auto leading-relaxed">
              पेमेंटची पडताळणी पूर्ण झाल्यानंतर तुमची पावती डाउनलोड करण्यासाठी उपलब्ध होईल.
            </p>

            <div className="pt-2">
              <button
                onClick={() => navigate('/')}
                className="w-full bg-[#111827] text-white py-3.5 rounded-xl font-bold text-sm shadow-sm transition-all duration-200 cursor-pointer"
              >
                मुख्यपृष्ठावर जा
              </button>
            </div>
          </div>
        )}

      </main>
      
    </div>
  );
};
export default EventRegisterPage;
