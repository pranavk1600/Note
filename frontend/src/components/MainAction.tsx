import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, Eye, FileText, CheckCircle2 } from 'lucide-react';

interface MainActionProps {
  onOpenActiveGrounds: () => void;
  onOpenRegister: () => void;
}

export const MainAction: React.FC<MainActionProps> = ({ onOpenActiveGrounds, onOpenRegister }) => {
  return (
    <section className="py-20 bg-white relative overflow-hidden">
      {/* Decorative background shapes */}
      <div className="absolute top-1/2 left-0 w-[400px] h-[400px] bg-green-50 rounded-full blur-3xl -translate-y-1/2 -translate-x-1/2 opacity-60 pointer-events-none" />
      <div className="absolute top-1/2 right-0 w-[400px] h-[400px] bg-amber-50 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 opacity-60 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-dark">
            तुम्ही काय करू इच्छिता?
          </h2>
          <div className="h-1.5 w-24 bg-primary mx-auto rounded-full" />
          <p className="text-gray-600 text-base sm:text-lg">
            स्पर्धक म्हणून शर्यतींमध्ये सहभागी व्हा किंवा आयोजक म्हणून स्वतःचे मैदान व्यवस्थापित करा.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
          
          {/* Card 1: Active Grounds - Green Theme */}
          <motion.div
            whileHover={{ y: -6, transition: { duration: 0.2 } }}
            className="group relative bg-[#F8FAFC] border border-gray-100 hover:border-green-200 rounded-[20px] p-8 lg:p-10 shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden flex flex-col justify-between"
          >
            {/* Card Background Accent Gradient */}
            <div className="absolute top-0 right-0 w-32 h-32 bg-green-500/5 rounded-bl-full group-hover:bg-green-500/10 transition-colors duration-300" />
            
            <div className="space-y-6 relative z-10">
              <div className="inline-flex p-4 bg-green-100/80 rounded-2xl text-primary group-hover:scale-110 transition-transform duration-300">
                <Calendar className="h-8 w-8" />
              </div>
              <div className="space-y-3">
                <h3 className="text-2xl font-extrabold text-dark flex items-center gap-2">
                  🏟️ चालू मैदाने
                </h3>
                <p className="text-gray-600 text-base leading-relaxed">
                  सध्या सुरू असलेल्या बैलगाडा शर्यती पाहा आणि सहभागी व्हा. धावपट्टीची माहिती, बक्षीस रक्कम आणि अंतिम तारखा तपासा.
                </p>
              </div>
              
              {/* Feature bullet list for styling */}
              <ul className="space-y-2.5 text-sm text-gray-500 font-medium">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-4.5 w-4.5 text-primary" /> थेट नोंदणी तपासा
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-4.5 w-4.5 text-primary" /> निकाल आणि बक्षीस रक्कम
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-4.5 w-4.5 text-primary" /> डिजिटल पास डाऊनलोड करा
                </li>
              </ul>
            </div>

            <div className="mt-8 pt-4 relative z-10">
              <button
                onClick={onOpenActiveGrounds}
                className="w-full bg-primary hover:bg-primary-hover text-white py-3.5 px-6 rounded-xl font-bold text-base flex items-center justify-center gap-2 shadow-sm transition-all duration-200 cursor-pointer"
              >
                <Eye className="h-5 w-5" />
                मैदाने पहा
              </button>
            </div>
          </motion.div>

          {/* Card 2: New Ground Registration - Gold Theme */}
          <motion.div
            whileHover={{ y: -6, transition: { duration: 0.2 } }}
            className="group relative bg-[#F8FAFC] border border-gray-100 hover:border-amber-200 rounded-[20px] p-8 lg:p-10 shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden flex flex-col justify-between"
          >
            {/* Card Background Accent Gradient */}
            <div className="absolute top-0 right-0 w-32 h-32 bg-amber-500/5 rounded-bl-full group-hover:bg-amber-500/10 transition-colors duration-300" />

            <div className="space-y-6 relative z-10">
              <div className="inline-flex p-4 bg-amber-100/80 rounded-2xl text-gold group-hover:scale-110 transition-transform duration-300">
                <FileText className="h-8 w-8" />
              </div>
              <div className="space-y-3">
                <h3 className="text-2xl font-extrabold text-dark flex items-center gap-2">
                  📝 नवीन मैदान नोंदणी
                </h3>
                <p className="text-gray-600 text-base leading-relaxed">
                  नवीन आयोजक म्हणून नोंदणी करा आणि तुमची शर्यत प्रकाशित करा. स्पर्धक प्रवेश शुल्क, नोंदणी मर्यादा आणि परवाने व्यवस्थापित करा.
                </p>
              </div>

              {/* Feature bullet list for styling */}
              <ul className="space-y-2.5 text-sm text-gray-500 font-medium">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-4.5 w-4.5 text-gold" /> शर्यत वेळापत्रक प्रकाशन
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-4.5 w-4.5 text-gold" /> सुलभ पेमेंट पडताळणी
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-4.5 w-4.5 text-gold" /> कस्टमाइज्ड प्रवेश अटी
                </li>
              </ul>
            </div>

            <div className="mt-8 pt-4 relative z-10">
              <button
                onClick={onOpenRegister}
                className="w-full bg-gold hover:bg-gold-hover text-white py-3.5 px-6 rounded-xl font-bold text-base flex items-center justify-center gap-2 shadow-sm transition-all duration-200 cursor-pointer"
              >
                <FileText className="h-5 w-5" />
                नोंदणी करा
              </button>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};
