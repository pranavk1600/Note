import React from 'react';
import { Menu, User } from 'lucide-react';

interface NavbarProps {
  title: string;
  onMenuToggle: () => void;
  role: 'admin' | 'organizer';
}

export const Navbar: React.FC<NavbarProps> = ({ title, onMenuToggle, role }) => {
  return (
    <header className="sticky top-0 right-0 z-30 bg-white border-b border-gray-100 px-4 sm:px-6 py-4 flex items-center justify-between">
      {/* Left side: Hamburger Toggle & Title */}
      <div className="flex items-center gap-3">
        <button
          onClick={onMenuToggle}
          className="md:hidden p-2 rounded-xl text-gray-500 hover:bg-gray-50 hover:text-dark transition-colors cursor-pointer"
          aria-label="Toggle mobile menu"
        >
          <Menu className="h-5 w-5" />
        </button>
        <h2 className="text-xl sm:text-2xl font-black text-dark tracking-tight">
          {title}
        </h2>
      </div>

      {/* Right side: Profile avatar card */}
      <div className="flex items-center gap-4">
        {/* Profile Card */}
        <div className="flex items-center gap-2.5">
          <div className="hidden sm:block text-right">
            <span className="block text-sm font-extrabold text-dark leading-none">
              {role === 'admin' ? 'Super Admin' : 'Organizer'}
            </span>
            <span className="block text-[10px] font-semibold text-gray-400 mt-1">
              {role === 'admin' ? 'admin@sharyat.gov.in' : 'organizer@sharyat.org'}
            </span>
          </div>
          <div className="bg-primary/10 border border-primary/20 text-primary p-2.5 rounded-xl flex items-center justify-center font-bold text-sm shrink-0">
            <User className="h-5 w-5" />
          </div>
        </div>
      </div>
    </header>
  );
};
