import React, { useState } from 'react';
import { useClub } from '../context/ClubContext';
import { Menu, X, ShieldCheck, LogIn, LogOut, LayoutDashboard, HeartHandshake } from 'lucide-react';
import { Logo } from './Logo';

interface HeaderProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

export const Header: React.FC<HeaderProps> = ({ activeTab, setActiveTab }) => {
  const { currentUser, isAdmin, loginWithGoogle, logout } = useClub();
  const [isOpen, setIsOpen] = useState(false);

  const navigation = [
    { name: 'Home', id: 'home' },
    { name: 'About Us', id: 'about' },
    { name: 'Members', id: 'members' },
    { name: 'Projects', id: 'projects' },
    { name: 'Events', id: 'events' },
    { name: 'Gallery', id: 'gallery' },
    { name: 'Achievements', id: 'achievements' },
    { name: 'Contact', id: 'contact' },
  ];

  const handleTabChange = (tabId: string) => {
    setActiveTab(tabId);
    setIsOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 bg-[#001B3A] border-b border-[#D4AF37]/30 backdrop-blur-md bg-opacity-95 shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo & Brand */}
          <div className="flex items-center space-x-3 cursor-pointer" onClick={() => handleTabChange('home')}>
            <div className="relative transition-all duration-300 hover:scale-105">
              <Logo className="h-12 w-12 drop-shadow-[0_2px_8px_rgba(212,175,55,0.2)]" />
            </div>
            <div>
              <h1 className="text-lg md:text-xl font-bold text-white tracking-tight leading-tight">
                ROTARACT <span className="text-[#D4AF37]">ELITE</span>
              </h1>
              <p className="text-[10px] text-gray-400 font-mono tracking-widest uppercase">
                Nanganallur • Chennai
              </p>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex space-x-1">
            {navigation.map((item) => (
              <button
                key={item.id}
                onClick={() => handleTabChange(item.id)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-300 ${
                  activeTab === item.id
                    ? 'bg-[#D4AF37]/10 text-[#D4AF37] border-b-2 border-[#D4AF37]'
                    : 'text-gray-300 hover:text-white hover:bg-white/5'
                }`}
                id={`nav-${item.id}`}
              >
                {item.name}
              </button>
            ))}
            {isAdmin && (
              <button
                onClick={() => handleTabChange('admin')}
                className={`px-4 py-2 rounded-lg text-sm font-medium flex items-center gap-1.5 transition-all duration-300 ${
                  activeTab === 'admin'
                    ? 'bg-[#D4AF37] text-[#001B3A] font-bold shadow-md shadow-[#D4AF37]/20'
                    : 'bg-[#D4AF37]/10 text-[#D4AF37] border border-[#D4AF37]/30 hover:bg-[#D4AF37]/20'
                }`}
                id="nav-admin"
              >
                <LayoutDashboard className="h-4 w-4" />
                Admin Dashboard
              </button>
            )}
          </nav>

          {/* User Auth Buttons (Desktop) */}
          <div className="hidden md:flex items-center space-x-3">
            {currentUser ? (
              <div className="flex items-center space-x-3 border-l border-gray-700 pl-4">
                <div className="text-right">
                  <p className="text-xs text-white font-medium max-w-[120px] truncate">
                    {currentUser.displayName}
                  </p>
                  <p className="text-[10px] font-mono text-[#D4AF37] flex items-center justify-end gap-1">
                    {isAdmin && <ShieldCheck className="h-3 w-3 inline" />}
                    {isAdmin ? 'Club Admin' : 'Elite Guest'}
                  </p>
                </div>
                {currentUser.photoURL ? (
                  <img
                    src={currentUser.photoURL}
                    referrerPolicy="no-referrer"
                    alt={currentUser.displayName || 'Avatar'}
                    className="h-9 w-9 rounded-full border border-[#D4AF37]"
                  />
                ) : (
                  <div className="h-9 w-9 rounded-full bg-[#D4AF37] text-[#001B3A] font-bold flex items-center justify-center text-sm">
                    {currentUser.displayName?.[0] || 'U'}
                  </div>
                )}
                <button
                  onClick={logout}
                  className="p-2 text-gray-400 hover:text-red-400 rounded-lg hover:bg-red-500/10 transition-colors"
                  title="Logout"
                >
                  <LogOut className="h-5 w-5" />
                </button>
              </div>
            ) : (
              <button
                onClick={loginWithGoogle}
                className="px-4 py-2 rounded-lg text-sm font-medium bg-gradient-to-r from-[#D4AF37] to-[#AA7C11] text-[#001B3A] font-bold shadow-lg hover:brightness-110 active:scale-95 transition-all flex items-center gap-1.5"
              >
                <LogIn className="h-4 w-4" />
                Google Login
              </button>
            )}
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center space-x-2">
            {currentUser && currentUser.photoURL && (
              <img
                src={currentUser.photoURL}
                referrerPolicy="no-referrer"
                alt="Profile"
                className="h-8 w-8 rounded-full border border-[#D4AF37]"
                onClick={() => handleTabChange('admin')}
              />
            )}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 text-gray-400 hover:text-white hover:bg-white/5 rounded-lg focus:outline-none"
            >
              {isOpen ? <X className="h-6 w-6 text-white" /> : <Menu className="h-6 w-6 text-white" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-[#00142B] border-t border-[#D4AF37]/10 py-4 px-2 space-y-1">
          {navigation.map((item) => (
            <button
              key={item.id}
              onClick={() => handleTabChange(item.id)}
              className={`block w-full text-left px-4 py-3 rounded-lg text-base font-medium transition-colors ${
                activeTab === item.id
                  ? 'bg-[#D4AF37]/10 text-[#D4AF37] border-l-4 border-[#D4AF37]'
                  : 'text-gray-300 hover:text-white hover:bg-white/5'
              }`}
            >
              {item.name}
            </button>
          ))}
          {isAdmin && (
            <button
              onClick={() => handleTabChange('admin')}
              className={`block w-full text-left px-4 py-3 rounded-lg text-base font-medium flex items-center gap-2 transition-colors ${
                activeTab === 'admin'
                  ? 'bg-[#D4AF37] text-[#001B3A] font-bold'
                  : 'bg-[#D4AF37]/10 text-[#D4AF37] border border-[#D4AF37]/20'
              }`}
            >
              <LayoutDashboard className="h-5 w-5" />
              Admin Dashboard
            </button>
          )}

          <div className="pt-4 border-t border-gray-800 px-4 flex items-center justify-between">
            {currentUser ? (
              <div className="flex items-center justify-between w-full">
                <div className="flex items-center space-x-3">
                  <div className="text-left">
                    <p className="text-sm font-medium text-white">{currentUser.displayName}</p>
                    <p className="text-xs font-mono text-[#D4AF37]">
                      {isAdmin ? 'Club Admin' : 'Elite Guest'}
                    </p>
                  </div>
                </div>
                <button
                  onClick={logout}
                  className="px-3 py-1.5 bg-red-500/10 text-red-400 rounded-lg border border-red-500/20 text-xs font-semibold flex items-center gap-1"
                >
                  <LogOut className="h-3.5 w-3.5" />
                  Logout
                </button>
              </div>
            ) : (
              <button
                onClick={loginWithGoogle}
                className="w-full py-2.5 bg-gradient-to-r from-[#D4AF37] to-[#AA7C11] text-[#001B3A] font-bold rounded-lg text-center shadow-lg flex items-center justify-center gap-1.5"
              >
                <LogIn className="h-4 w-4" />
                Google Login
              </button>
            )}
          </div>
        </div>
      )}
    </header>
  );
};
