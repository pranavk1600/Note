import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ActionCards } from '../components/ActionCards';
import { LoginModal, RegisterGroundModal } from '../components/Modals';

export const LandingPage: React.FC = () => {
  const navigate = useNavigate();
  const [isLoginOpen, setIsLoginOpen] = useState(false);
  const [isOrganizerRegisterOpen, setIsOrganizerRegisterOpen] = useState(false);

  return (
    <div className="relative min-h-screen bg-white text-dark flex flex-col justify-between overflow-x-hidden">
      {/* Main Content Area */}
      <main className="flex-grow flex flex-col items-center justify-center py-16">
        <div className="w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-12 md:space-y-16">
          
         
          {/* Action Cards Component */}
          <ActionCards
            onOpenOwnerRegister={() => navigate('/events')}
            onOpenOrganizerRegister={() => setIsOrganizerRegisterOpen(true)}
            onOpenLogin={() => setIsLoginOpen(true)}
          />
        </div>
      </main>

      {/* Interactive Overlays / Modals */}
      <LoginModal
        isOpen={isLoginOpen}
        onClose={() => setIsLoginOpen(false)}
      />

      <RegisterGroundModal
        isOpen={isOrganizerRegisterOpen}
        onClose={() => setIsOrganizerRegisterOpen(false)}
      />
    </div>
  );
};
export default LandingPage;
