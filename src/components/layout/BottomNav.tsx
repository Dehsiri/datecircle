import React from 'react';
import { useDating } from '../../context/DatingContext';
import { ActiveTab } from '../../types';
import { Copy, Heart, Calendar, MessageSquare, User } from 'lucide-react';

export const BottomNav: React.FC = () => {
  const { activeTab, setActiveTab, matches, conversations } = useDating();

  const navItems: { id: ActiveTab; label: string; icon: React.FC<any>; badge?: number }[] = [
    { id: 'discover', label: 'Discover', icon: Copy },
    { id: 'matches', label: 'Matches', icon: Heart, badge: matches.length },
    { id: 'dates', label: 'Dates', icon: Calendar },
    { id: 'messages', label: 'Messages', icon: MessageSquare, badge: conversations.length },
    { id: 'profile', label: 'Profile', icon: User },
  ];

  return (
    <div className="bg-white/90 backdrop-blur-lg border-t border-gray-100 py-2.5 px-4 flex items-center justify-around sticky bottom-0 z-30 select-none shadow-sm">
      {navItems.map((item) => {
        const Icon = item.icon;
        const isActive = activeTab === item.id;
        return (
          <button
            key={item.id}
            onClick={() => setActiveTab(item.id)}
            className={`flex flex-col items-center justify-center relative p-1.5 transition-all duration-150 active:scale-95 ${
              isActive ? 'text-rose-primary scale-105' : 'text-gray-400 hover:text-gray-600'
            }`}
            aria-label={item.label}
          >
            <div className="relative">
              <Icon
                className={`w-5 h-5 ${
                  isActive && item.id === 'matches' ? 'fill-rose-primary' : ''
                }`}
                strokeWidth={isActive ? 2.5 : 2}
              />
              {item.badge !== undefined && item.badge > 0 && (
                <span className="absolute -top-1.5 -right-2 bg-rose-primary text-white text-[9px] font-extrabold w-4 h-4 rounded-full flex items-center justify-center border border-white">
                  {item.badge}
                </span>
              )}
            </div>
            <span
              className={`text-[10px] font-semibold mt-1 ${
                isActive ? 'text-rose-primary' : 'text-gray-400'
              }`}
            >
              {item.label}
            </span>
          </button>
        );
      })}
    </div>
  );
};
