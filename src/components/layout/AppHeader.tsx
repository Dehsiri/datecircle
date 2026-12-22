import React from 'react';
import { Copy, Heart, Calendar, MessageSquare, User, SlidersHorizontal } from 'lucide-react';
import { useDating } from '../../context/DatingContext';
import { useAuth } from '../../context/AuthContext';
import { ActiveTab } from '../../types';
import { assetUrl } from '../../lib/utils';

interface AppHeaderProps {
  onOpenPreferences?: () => void;
}

export const AppHeader: React.FC<AppHeaderProps> = ({ onOpenPreferences }) => {
  const { activeTab, setActiveTab, matches, conversations, dateInvites } = useDating();
  const { user } = useAuth();

  const navItems = [
    { id: 'discover' as ActiveTab, label: 'Discover', icon: Copy },
    { id: 'matches' as ActiveTab, label: 'Matches', icon: Heart, count: matches.length },
    { id: 'dates' as ActiveTab, label: 'Dates', icon: Calendar, count: dateInvites.filter((d) => d.status === 'pending' || d.status === 'accepted').length },
    { id: 'messages' as ActiveTab, label: 'Messages', icon: MessageSquare, count: conversations.length },
    { id: 'profile' as ActiveTab, label: 'Profile', icon: User },
  ];

  return (
    <header className="w-full bg-white/95 backdrop-blur-md border-b border-gray-100 sticky top-0 z-40 select-none safe-top shrink-0 transition-all">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-14 sm:h-16 flex items-center justify-between">
        {/* Left: Brand Heart Logo & Text */}
        <button
          onClick={() => setActiveTab('discover')}
          className="flex items-center gap-2 sm:gap-2.5 group cursor-pointer focus:outline-none"
        >
          <div className="w-8 h-8 sm:w-9 sm:h-9 flex items-center justify-center shrink-0 transition-transform group-hover:scale-105">
            <img
              src={assetUrl('/assets/datecircle-logo.svg')}
              alt="Date Circle"
              className="w-full h-full object-contain"
            />
          </div>
          <span className="text-script text-xl sm:text-2xl font-bold text-slate-midnight tracking-wide group-hover:text-rose-primary transition-colors">
            Date Circle
          </span>
        </button>

        {/* Center: Desktop Top Navigation Menu (Visible on tablet & desktop, hidden on mobile) */}
        <nav className="hidden md:flex items-center gap-1 lg:gap-2 bg-gray-50/80 p-1 rounded-2xl border border-gray-100/80">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`flex items-center gap-2 px-3.5 lg:px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer relative ${
                  isActive
                    ? 'bg-white text-rose-primary shadow-sm shadow-black/5 font-extrabold'
                    : 'text-gray-500 hover:text-slate-midnight hover:bg-white/50'
                }`}
                aria-label={item.label}
              >
                <Icon
                  className={`w-4 h-4 ${
                    isActive ? 'text-rose-primary stroke-[2.5]' : 'stroke-[2]'
                  }`}
                />
                <span>{item.label}</span>

                {typeof item.count === 'number' && item.count > 0 && (
                  <span
                    className={`text-[10px] font-extrabold px-1.5 py-0.2 rounded-full min-w-[18px] text-center leading-tight ${
                      isActive
                        ? 'bg-rose-primary text-white'
                        : 'bg-gray-200 text-gray-700'
                    }`}
                  >
                    {item.count}
                  </span>
                )}
              </button>
            );
          })}
        </nav>

        {/* Right: Actions (Preferences filter button & User Avatar shortcut) */}
        <div className="flex items-center gap-2 sm:gap-3">
          {onOpenPreferences && (
            <button
              onClick={onOpenPreferences}
              className="flex items-center gap-1.5 px-3 py-2 rounded-xl border border-gray-200/80 bg-white hover:bg-gray-50 text-gray-700 text-xs font-semibold transition-all cursor-pointer shadow-xs active:scale-95"
              aria-label="Filter Preferences"
              title="Dating Preferences"
            >
              <SlidersHorizontal className="w-3.5 h-3.5 text-rose-primary" />
              <span className="hidden sm:inline">Preferences</span>
            </button>
          )}

          {user && (
            <button
              onClick={() => setActiveTab('profile')}
              className="flex items-center gap-2 p-1 rounded-full hover:bg-gray-100 transition-all cursor-pointer focus:outline-none"
              title="My Profile"
            >
              <div className="relative w-8 h-8 sm:w-9 sm:h-9">
                <img
                  src={user.avatarUrl}
                  alt={user.fullName}
                  className="w-full h-full rounded-full object-cover border-2 border-rose-light shadow-xs"
                />
                <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-emerald-500 border-2 border-white rounded-full"></span>
              </div>
            </button>
          )}
        </div>
      </div>
    </header>
  );
};
