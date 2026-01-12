
import React from 'react';
import { Role } from '../types';

interface SidebarProps {
  currentView: string;
  setView: (view: string) => void;
  userRole: Role;
  logout: () => void;
  isOpen: boolean;
  onClose: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({ currentView, setView, userRole, logout, isOpen, onClose }) => {
  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: '📊', roles: ['ADMIN', 'TEACHER', 'ACCOUNTANT', 'HEAD_TEACHER'] },
    { id: 'students', label: 'Students', icon: '👥', roles: ['ADMIN', 'TEACHER', 'HEAD_TEACHER'] },
    { id: 'academics', label: 'Academics', icon: '📝', roles: ['ADMIN', 'TEACHER', 'HEAD_TEACHER'] },
    { id: 'calendar', label: 'Calendar', icon: '📅', roles: ['ADMIN', 'TEACHER', 'ACCOUNTANT', 'HEAD_TEACHER'] },
    { id: 'finance', label: 'Finance', icon: '💰', roles: ['ADMIN', 'ACCOUNTANT'] },
    { id: 'reports', label: 'Report Cards', icon: '📜', roles: ['ADMIN', 'TEACHER', 'HEAD_TEACHER'] },
    { id: 'settings', label: 'Settings', icon: '⚙️', roles: ['ADMIN'] },
  ];

  return (
    <>
      {/* Mobile Overlay */}
      <div 
        className={`fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-40 transition-opacity duration-300 lg:hidden ${isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
        onClick={onClose}
      />

      {/* Sidebar Container */}
      <div className={`fixed inset-y-0 left-0 w-64 bg-emerald-900 text-white z-50 transform transition-transform duration-300 ease-in-out lg:relative lg:translate-x-0 no-print flex flex-col ${isOpen ? 'translate-x-0' : '-translate-x-full'}`}>
        <div className="p-6 flex justify-between items-center border-b border-emerald-800">
          <div className="text-2xl font-bold">
            Elimu<span className="text-emerald-400">Smart</span>
          </div>
          <button onClick={onClose} className="lg:hidden text-emerald-400 hover:text-white">
            <span className="text-2xl">✕</span>
          </button>
        </div>
        
        <div className="flex-1 py-4 overflow-y-auto">
          {menuItems
            .filter(item => item.roles.includes(userRole))
            .map(item => (
              <button
                key={item.id}
                onClick={() => {
                  setView(item.id);
                  if (window.innerWidth < 1024) onClose();
                }}
                className={`w-full text-left px-6 py-3 flex items-center space-x-3 transition-colors ${
                  currentView === item.id ? 'bg-emerald-800 text-emerald-300' : 'hover:bg-emerald-800'
                }`}
              >
                <span className="text-xl">{item.icon}</span>
                <span className="font-medium">{item.label}</span>
              </button>
            ))}
        </div>

        <div className="p-4 border-t border-emerald-800">
          <div className="text-xs uppercase text-emerald-400 mb-2 px-2">Signed in as</div>
          <div className="px-2 font-semibold mb-4 capitalize">{userRole.replace('_', ' ').toLowerCase()}</div>
          <button
            onClick={logout}
            className="w-full text-left px-2 py-2 text-emerald-200 hover:text-white flex items-center space-x-2"
          >
            <span>🚪</span>
            <span>Logout</span>
          </button>
        </div>
      </div>
    </>
  );
};

export default Sidebar;
