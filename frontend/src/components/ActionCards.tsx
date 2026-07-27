import React from 'react';
import { UserPlus, Landmark, ShieldCheck } from 'lucide-react';

interface ActionCardsProps {
  onOpenOwnerRegister: () => void;
  onOpenOrganizerRegister: () => void;
  onOpenLogin: () => void;
}

export const ActionCards: React.FC<ActionCardsProps> = ({
  onOpenOwnerRegister,
  onOpenOrganizerRegister,
  onOpenLogin
}) => {
  const cards = [
    {
      id: 'owner-register',
      emoji: '🐂',
      icon: <UserPlus className="h-6 w-6 text-primary" />,
      title: 'बैलगाडा मालक नोंदणी',
      description: 'नवीन स्पर्धक म्हणून नोंदणी करा.',
      btnText: 'नोंदणी करा',
      onClick: onOpenOwnerRegister,
      btnStyle: 'bg-primary hover:bg-primary-hover text-white shadow-green-700/5'
    },
    {
      id: 'organizer-register',
      emoji: '🏟',
      icon: <Landmark className="h-6 w-6 text-gold" />,
      title: 'आयोजक नोंदणी',
      description: 'नवीन आयोजक म्हणून नोंदणी करा.',
      btnText: 'नोंदणी करा',
      onClick: onOpenOrganizerRegister,
      btnStyle: 'bg-gold hover:bg-gold-hover text-white shadow-amber-700/5'
    },
    {
      id: 'organizer-login',
      emoji: '🔐',
      icon: <ShieldCheck className="h-6 w-6 text-primary" />,
      title: 'आयोजक लॉगिन',
      description: 'नोंदणीकृत आयोजकांसाठी.',
      btnText: 'लॉगिन',
      onClick: onOpenLogin,
      btnStyle: 'bg-dark hover:bg-gray-800 text-white shadow-gray-700/5'
    }
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 max-w-5xl mx-auto px-4 w-full">
      {cards.map((card) => (
        <div
          key={card.id}
          className="premium-card rounded-[16px] p-8 flex flex-col justify-between items-start text-left min-h-[250px]"
        >
          <div className="space-y-5 w-full">
            {/* Icon & Emoji Badge */}
            <div className="flex items-center justify-between w-full">
              <div className="p-3 bg-gray-50 rounded-2xl flex items-center justify-center">
                {card.icon}
              </div>
              <span className="text-3xl filter saturate-100">{card.emoji}</span>
            </div>
            
            {/* Text Information */}
            <div className="space-y-1.5">
              <h3 className="text-xl font-extrabold text-dark tracking-tight">
                {card.title}
              </h3>
              <p className="text-gray-500 text-sm font-medium">
                {card.description}
              </p>
            </div>
          </div>

          {/* Action Button */}
          <div className="w-full mt-6">
            <button
              onClick={card.onClick}
              className={`w-full py-3 px-5 rounded-xl font-bold text-sm shadow-sm transition-all duration-200 cursor-pointer text-center ${card.btnStyle}`}
            >
              {card.btnText}
            </button>
          </div>
        </div>
      ))}
    </div>
  );
};
