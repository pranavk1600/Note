import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Lock, Phone, User, Landmark, CheckCircle, HelpCircle } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
}

// ----------------------------------------------------
// ORGANIZER LOGIN MODAL
// ----------------------------------------------------
export const LoginModal: React.FC<ModalProps> = ({ isOpen, onClose }) => {
  const navigate = useNavigate();
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [success, setSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (phone && password) {
      setSuccess(true);
      setTimeout(() => {
        setSuccess(false);
        onClose();
        setPhone('');
        setPassword('');
        navigate('/admin/dashboard');
      }, 1500);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-dark/50 backdrop-blur-sm"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="bg-white rounded-2xl p-8 max-w-md w-full relative z-10 shadow-2xl border border-gray-100 overflow-hidden"
          >
            <button
              onClick={onClose}
              className="absolute top-4 right-4 p-1.5 rounded-lg text-gray-400 hover:bg-gray-100 hover:text-dark transition-colors cursor-pointer"
            >
              <X className="h-5 w-5" />
            </button>

            {success ? (
              <div className="text-center py-10 space-y-4">
                <div className="inline-flex p-4 bg-green-100 rounded-full text-primary animate-bounce">
                  <CheckCircle className="h-12 w-12" />
                </div>
                <h3 className="text-2xl font-extrabold text-dark">लॉगिन यशस्वी!</h3>
                <p className="text-gray-500 text-sm">आयोजक डॅशबोर्डवर नेले जात आहे...</p>
              </div>
            ) : (
              <div className="space-y-6">
                <div className="text-center space-y-2">
                  <h3 className="text-2xl font-extrabold text-dark">🔐 आयोजक लॉगिन</h3>
                  <p className="text-gray-500 text-sm">तुमचे मैदान व्यवस्थापित करण्यासाठी लॉगिन करा</p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="space-y-1.5">
                    <label className="text-sm font-semibold text-gray-700">मोबाईल नंबर</label>
                    <div className="relative">
                      <Phone className="absolute left-3.5 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
                      <input
                        type="tel"
                        required
                        placeholder="उदा. ९८XXXXXXXX"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        className="w-full pl-11 pr-4 py-3 border border-gray-200 rounded-xl focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all text-sm font-medium"
                      />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <div className="flex justify-between items-center">
                      <label className="text-sm font-semibold text-gray-700">पासवर्ड</label>
                      <a href="#" className="text-xs text-primary font-semibold hover:underline">पासवर्ड विसरलात?</a>
                    </div>
                    <div className="relative">
                      <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
                      <input
                        type="password"
                        required
                        placeholder="तुमचा पासवर्ड प्रविष्ट करा"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        className="w-full pl-11 pr-4 py-3 border border-gray-200 rounded-xl focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all text-sm font-medium"
                      />
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-primary hover:bg-primary-hover text-white py-3.5 rounded-xl font-bold text-base shadow-sm hover:shadow-md transition-all duration-200 cursor-pointer mt-2"
                  >
                    लॉगिन करा
                  </button>
                </form>
              </div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

// ----------------------------------------------------
// ORGANIZER REGISTER GROUND MODAL
// ----------------------------------------------------
export const RegisterGroundModal: React.FC<ModalProps> = ({ isOpen, onClose }) => {
  const navigate = useNavigate();
  
  // Section 1: Main Organizer
  const [mainOrgName, setMainOrgName] = useState('');
  const [mainOrgPhone, setMainOrgPhone] = useState('');
  
  // Section 2: Co-Organizer 1
  const [coOrg1Name, setCoOrg1Name] = useState('');
  const [coOrg1Phone, setCoOrg1Phone] = useState('');
  
  // Section 3: Co-Organizer 2
  const [coOrg2Name, setCoOrg2Name] = useState('');
  const [coOrg2Phone, setCoOrg2Phone] = useState('');

  // Location Details
  const [village, setVillage] = useState('');
  const [taluka, setTaluka] = useState('');
  const [district, setDistrict] = useState('');

  // Event details
  const [groundName, setGroundName] = useState('');
  const [date, setDate] = useState('');
  const [success, setSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (
      mainOrgName && mainOrgPhone &&
      coOrg1Name && coOrg1Phone &&
      coOrg2Name && coOrg2Phone &&
      groundName && village && taluka && district &&
      date
    ) {
      setSuccess(true);
      setTimeout(() => {
        setSuccess(false);
        onClose();
        setMainOrgName('');
        setMainOrgPhone('');
        setCoOrg1Name('');
        setCoOrg1Phone('');
        setCoOrg2Name('');
        setCoOrg2Phone('');
        setGroundName('');
        setVillage('');
        setTaluka('');
        setDistrict('');
        setDate('');
        navigate('/organizer/dashboard');
      }, 1500);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-dark/50 backdrop-blur-sm"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="bg-white rounded-2xl p-6 md:p-8 max-w-xl w-full relative z-10 shadow-2xl border border-gray-100 overflow-hidden"
          >
            <button
              onClick={onClose}
              className="absolute top-4 right-4 p-1.5 rounded-lg text-gray-400 hover:bg-gray-100 hover:text-dark transition-colors cursor-pointer"
            >
              <X className="h-5 w-5" />
            </button>

            {success ? (
              <div className="text-center py-12 space-y-5">
                <div className="inline-flex p-4 bg-amber-100 rounded-full text-gold animate-bounce">
                  <CheckCircle className="h-12 w-12" />
                </div>
                <h3 className="text-2xl font-extrabold text-dark">मैदान नोंदणी अर्ज यशस्वीरीत्या सादर केला!</h3>
                <p className="text-gray-500 text-sm max-w-md mx-auto">
                  तुमचा अर्ज पडताळणीसाठी पाठवण्यात आला आहे. अखिल भारतीय बैलगाडा संघटनेच्या नियमांनुसार पडताळणी केली जाईल.
                </p>
              </div>
            ) : (
              <div className="space-y-6">
                <div className="space-y-1">
                  <h3 className="text-2xl font-extrabold text-dark flex items-center gap-2">
                    🏟️ आयोजक नोंदणी
                  </h3>
                  <p className="text-gray-500 text-sm">
                    नवीन मैदान शर्यत व्यवस्थापित करण्यासाठी खालील माहिती भरा.
                  </p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-5 max-h-[420px] overflow-y-auto pr-1.5 no-scrollbar">
                  
                  {/* Section 1: Main Organizer */}
                  <div className="space-y-2">
                    <h4 className="text-xs font-semibold text-gray-700">मुख्य आयोजक</h4>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div className="space-y-1.5">
                        <label className="text-xs font-semibold text-gray-700">नाव *</label>
                        <input
                          type="text"
                          required
                          placeholder="उदा. रामदास पाटील"
                          value={mainOrgName}
                          onChange={(e) => setMainOrgName(e.target.value)}
                          className="w-full px-4 py-2.5 border border-gray-200 rounded-xl focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all text-sm font-medium"
                        />
                      </div>
                      <div className="space-y-1.5">
                        <label className="text-xs font-semibold text-gray-700">मोबाईल क्रमांक *</label>
                        <input
                          type="tel"
                          required
                          placeholder="उदा. ९८XXXXXXXX"
                          value={mainOrgPhone}
                          onChange={(e) => setMainOrgPhone(e.target.value)}
                          className="w-full px-4 py-2.5 border border-gray-200 rounded-xl focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all text-sm font-medium"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Section 2: Co-Organizer 1 */}
                  <div className="space-y-2">
                    <h4 className="text-xs font-semibold text-gray-700">सह-आयोजक १</h4>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div className="space-y-1.5">
                        <label className="text-xs font-semibold text-gray-700">नाव *</label>
                        <input
                          type="text"
                          required
                          placeholder="उदा. सचिन कदम"
                          value={coOrg1Name}
                          onChange={(e) => setCoOrg1Name(e.target.value)}
                          className="w-full px-4 py-2.5 border border-gray-200 rounded-xl focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all text-sm font-medium"
                        />
                      </div>
                      <div className="space-y-1.5">
                        <label className="text-xs font-semibold text-gray-700">मोबाईल क्रमांक *</label>
                        <input
                          type="tel"
                          required
                          placeholder="उदा. ९९XXXXXXXX"
                          value={coOrg1Phone}
                          onChange={(e) => setCoOrg1Phone(e.target.value)}
                          className="w-full px-4 py-2.5 border border-gray-200 rounded-xl focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all text-sm font-medium"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Section 3: Co-Organizer 2 */}
                  <div className="space-y-2">
                    <h4 className="text-xs font-semibold text-gray-700">सह-आयोजक २</h4>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div className="space-y-1.5">
                        <label className="text-xs font-semibold text-gray-700">नाव *</label>
                        <input
                          type="text"
                          required
                          placeholder="उदा. संजय शेळके"
                          value={coOrg2Name}
                          onChange={(e) => setCoOrg2Name(e.target.value)}
                          className="w-full px-4 py-2.5 border border-gray-200 rounded-xl focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all text-sm font-medium"
                        />
                      </div>
                      <div className="space-y-1.5">
                        <label className="text-xs font-semibold text-gray-700">मोबाईल क्रमांक *</label>
                        <input
                          type="tel"
                          required
                          placeholder="उदा. ९१XXXXXXXX"
                          value={coOrg2Phone}
                          onChange={(e) => setCoOrg2Phone(e.target.value)}
                          className="w-full px-4 py-2.5 border border-gray-200 rounded-xl focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all text-sm font-medium"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Ground details */}
                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-gray-700 flex items-center gap-1">
                      <Landmark className="h-3.5 w-3.5 text-gray-400" /> मैदानाचे/शर्यतीचे नाव *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="उदा. पुणे केसरी भव्य बैलगाडा शर्यत"
                      value={groundName}
                      onChange={(e) => setGroundName(e.target.value)}
                      className="w-full px-4 py-2.5 border border-gray-200 rounded-xl focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all text-sm font-medium"
                    />
                  </div>

                  {/* Split Location Fields */}
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <div className="space-y-1.5">
                      <label className="text-xs font-semibold text-gray-700">गाव *</label>
                      <input
                        type="text"
                        required
                        placeholder="उदा. मंचर"
                        value={village}
                        onChange={(e) => setVillage(e.target.value)}
                        className="w-full px-4 py-2 border border-gray-200 rounded-xl focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all text-sm font-medium"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-xs font-semibold text-gray-700">तालुका *</label>
                      <input
                        type="text"
                        required
                        placeholder="उदा. आंबेगाव"
                        value={taluka}
                        onChange={(e) => setTaluka(e.target.value)}
                        className="w-full px-4 py-2 border border-gray-200 rounded-xl focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all text-sm font-medium"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-xs font-semibold text-gray-700">जिल्हा *</label>
                      <input
                        type="text"
                        required
                        placeholder="उदा. पुणे"
                        value={district}
                        onChange={(e) => setDistrict(e.target.value)}
                        className="w-full px-4 py-2 border border-gray-200 rounded-xl focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all text-sm font-medium"
                      />
                    </div>
                  </div>

                  {/* Date */}
                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-gray-700">शर्यत तारीख *</label>
                    <input
                      type="date"
                      required
                      value={date}
                      onChange={(e) => setDate(e.target.value)}
                      className="w-full px-4 py-2.5 border border-gray-200 rounded-xl focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all text-sm font-medium text-gray-500"
                    />
                  </div>

                  {/* Updated Info Notice */}
                  <div className="flex items-start gap-2 bg-amber-50 border border-amber-100 rounded-xl p-3 text-xs text-amber-800 leading-normal font-medium">
                    <HelpCircle className="h-4 w-4 shrink-0 mt-0.5" />
                    <span>नोंदणी अर्ज सादर केल्यानंतर अखिल भारतीय बैलगाडा संघटनेच्या नियम व अटींनुसार प्रशासनाच्या पडताळणीनंतर मैदान शर्यत ॲपवर प्रकाशित केले जाईल.</span>
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-gold hover:bg-gold-hover text-white py-3.5 rounded-xl font-bold text-base shadow-sm hover:shadow-md transition-all duration-200 cursor-pointer mt-2"
                  >
                    नोंदणी सबमिट करा
                  </button>
                </form>
              </div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

// ----------------------------------------------------
// BULLOCK OWNER REGISTRATION MODAL
// ----------------------------------------------------
export const OwnerRegisterModal: React.FC<ModalProps> = ({ isOpen, onClose }) => {
  const [ownerName, setOwnerName] = useState('');
  const [phone, setPhone] = useState('');
  const [location, setLocation] = useState('');
  const [bull1, setBull1] = useState('');
  const [bull2, setBull2] = useState('');
  const [success, setSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (ownerName && phone && location && bull1 && bull2) {
      setSuccess(true);
      setTimeout(() => {
        setSuccess(false);
        onClose();
        setOwnerName('');
        setPhone('');
        setLocation('');
        setBull1('');
        setBull2('');
      }, 3000);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-dark/50 backdrop-blur-sm"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="bg-white rounded-2xl p-6 md:p-8 max-w-xl w-full relative z-10 shadow-2xl border border-gray-100 overflow-hidden"
          >
            <button
              onClick={onClose}
              className="absolute top-4 right-4 p-1.5 rounded-lg text-gray-400 hover:bg-gray-100 hover:text-dark transition-colors cursor-pointer"
            >
              <X className="h-5 w-5" />
            </button>

            {success ? (
              <div className="text-center py-12 space-y-5">
                <div className="inline-flex p-4 bg-green-100 rounded-full text-primary animate-bounce">
                  <CheckCircle className="h-12 w-12" />
                </div>
                <h3 className="text-2xl font-extrabold text-dark">स्पर्धक नोंदणी यशस्वी!</h3>
                <p className="text-gray-500 text-sm max-w-md mx-auto">
                  तुमची बैलगाडा मालक म्हणून यशस्वी नोंदणी झाली आहे. तुम्हाला युनिक आयडी पासवर्ड मोबाईल संदेशाद्वारे लवकरच पाठवला जाईल.
                </p>
              </div>
            ) : (
              <div className="space-y-6">
                <div className="space-y-1">
                  <h3 className="text-2xl font-extrabold text-dark flex items-center gap-2">
                    🐂 बैलगाडा मालक नोंदणी
                  </h3>
                  <p className="text-gray-500 text-sm">
                    नवीन स्पर्धक म्हणून नोंदणी करण्यासाठी खालील फॉर्म भरा.
                  </p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-xs font-semibold text-gray-700 flex items-center gap-1">
                        <User className="h-3.5 w-3.5 text-gray-400" /> मालकाचे नाव (Owner Name)
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="उदा. धनाजी मोहिते"
                        value={ownerName}
                        onChange={(e) => setOwnerName(e.target.value)}
                        className="w-full px-4 py-2.5 border border-gray-200 rounded-xl focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all text-sm font-medium"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs font-semibold text-gray-700 flex items-center gap-1">
                        <Phone className="h-3.5 w-3.5 text-gray-400" /> मोबाईल क्रमांक
                      </label>
                      <input
                        type="tel"
                        required
                        placeholder="उदा. ९८XXXXXXXX"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        className="w-full px-4 py-2.5 border border-gray-200 rounded-xl focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all text-sm font-medium"
                      />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-gray-700">पत्ता (गाव व जिल्हा)</label>
                    <input
                      type="text"
                      required
                      placeholder="उदा. आंबेगाव, पुणे"
                      value={location}
                      onChange={(e) => setLocation(e.target.value)}
                      className="w-full px-4 py-2.5 border border-gray-200 rounded-xl focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all text-sm font-medium"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-xs font-semibold text-gray-700">बैल १ चे नाव (उदा. सुंदर)</label>
                      <input
                        type="text"
                        required
                        placeholder="बैल १ चे नाव प्रविष्ट करा"
                        value={bull1}
                        onChange={(e) => setBull1(e.target.value)}
                        className="w-full px-4 py-2.5 border border-gray-200 rounded-xl focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all text-sm font-medium"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs font-semibold text-gray-700">बैल २ चे नाव (उदा. बादल)</label>
                      <input
                        type="text"
                        required
                        placeholder="बैल २ चे नाव प्रविष्ट करा"
                        value={bull2}
                        onChange={(e) => setBull2(e.target.value)}
                        className="w-full px-4 py-2.5 border border-gray-200 rounded-xl focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all text-sm font-medium"
                      />
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-primary hover:bg-primary-hover text-white py-3.5 rounded-xl font-bold text-base shadow-sm hover:shadow-md transition-all duration-200 cursor-pointer mt-4"
                  >
                    नोंदणी करा
                  </button>
                </form>
              </div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
