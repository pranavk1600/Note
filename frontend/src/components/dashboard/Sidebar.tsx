import React from 'react';
import { NavLink } from 'react-router-dom';
import { 
  Home, Users, BarChart3, Settings, LogOut, ChevronLeft, ChevronRight, Flag, CheckCircle2, XCircle
} from 'lucide-react';

interface SidebarProps {
  isCollapsed: boolean;
  setIsCollapsed: (collapsed: boolean) => void;
  isMobileOpen: boolean;
  setIsMobileOpen: (open: boolean) => void;
  role: 'admin' | 'organizer';
}

export const Sidebar: React.FC<SidebarProps> = ({
  isCollapsed,
  setIsCollapsed,
  isMobileOpen,
  setIsMobileOpen,
  role
}) => {
  const adminMenuItems = [
    { name: 'Dashboard', path: '/system/admin/dashboard', icon: <Home className="h-5 w-5" /> },
    { name: 'Organizer Requests', path: '/system/admin/organizer-requests', icon: <Users className="h-5 w-5" /> },
    { name: 'Approved Organizers', path: '/system/admin/approved-organizers', icon: <CheckCircle2 className="h-5 w-5" /> },
    { name: 'Rejected Organizers', path: '/system/admin/rejected-organizers', icon: <XCircle className="h-5 w-5" /> },
    { name: 'Reports', path: '/system/admin/reports', icon: <BarChart3 className="h-5 w-5" /> },
    { name: 'Settings', path: '/system/admin/settings', icon: <Settings className="h-5 w-5" /> },
  ];

  const organizerMenuItems = [
    { name: 'Pending Requests', path: '/organizer/dashboard', icon: <Users className="h-5 w-5" /> },
    { name: 'Approved Entries', path: '/organizer/approved', icon: <CheckCircle2 className="h-5 w-5" /> },
  ];

  const menuItems = role === 'admin' ? adminMenuItems : organizerMenuItems;

  const handleLogoutClick = (e: React.MouseEvent) => {
    if (role === 'admin') {
      e.preventDefault();
      localStorage.removeItem('admin_token');
      localStorage.removeItem('admin_email');
      window.location.href = '/system/admin/login';
    }
  };

  const sidebarClasses = `
    fixed inset-y-0 left-0 z-40 bg-[#111827] text-gray-100 flex flex-col justify-between
    transition-all duration-300 ease-in-out border-r border-gray-800
    ${isCollapsed ? 'w-20' : 'w-64'}
    ${isMobileOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'}
  `;

  return (
    <>
      {isMobileOpen && (
        <div 
          onClick={() => setIsMobileOpen(false)}
          className="fixed inset-0 z-30 bg-black/50 md:hidden transition-opacity"
        />
      )}

      <aside className={sidebarClasses}>
        <div>
          <div className="flex items-center justify-between px-5 py-6 border-b border-gray-800/60 min-h-[77px]">
            <div className="flex items-center gap-3 overflow-hidden">
              <div className="bg-primary/20 p-2 rounded-xl border border-primary/30 flex items-center justify-center shrink-0">
                <Flag className="h-5 w-5 text-primary" />
              </div>
              {!isCollapsed && (
                <span className="font-sans text-lg font-black tracking-tight text-white whitespace-nowrap">
                  Maharashtra Sharyat
                </span>
              )}
            </div>
            <button
              onClick={() => setIsCollapsed(!isCollapsed)}
              className="hidden md:flex p-1 rounded-lg hover:bg-gray-800 text-gray-400 hover:text-white cursor-pointer"
            >
              {isCollapsed ? <ChevronRight className="h-4 w-4" /> : <ChevronLeft className="h-4 w-4" />}
            </button>
          </div>

          <nav className="px-3 py-6 space-y-1.5 overflow-y-auto max-h-[calc(100vh-180px)] no-scrollbar">
            {menuItems.map((item, index) => (
              <NavLink
                key={index}
                to={item.path}
                onClick={() => setIsMobileOpen(false)}
                className={({ isActive }) => `
                  flex items-center gap-3.5 px-4 py-3 rounded-xl font-bold text-sm transition-all duration-150
                  ${isActive 
                    ? 'bg-primary text-white shadow-md shadow-green-700/10' 
                    : 'text-gray-400 hover:bg-gray-800/50 hover:text-white'}
                  ${isCollapsed ? 'justify-center px-2' : ''}
                `}
                title={item.name}
              >
                <div className="shrink-0">{item.icon}</div>
                {!isCollapsed && <span className="truncate">{item.name}</span>}
              </NavLink>
            ))}
          </nav>
        </div>

        <div className="p-3 border-t border-gray-800/60">
          <NavLink
            to="/"
            onClick={handleLogoutClick}
            className={`
              flex items-center gap-3.5 px-4 py-3 rounded-xl font-bold text-sm text-red-400 hover:bg-red-500/10 transition-all duration-150
              ${isCollapsed ? 'justify-center px-2' : ''}
            `}
            title="Logout"
          >
            <LogOut className="h-5 w-5 shrink-0" />
            {!isCollapsed && <span>Logout</span>}
          </NavLink>
        </div>
      </aside>
    </>
  );
};
