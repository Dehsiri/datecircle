import React from 'react';
import { useDating } from '../../context/DatingContext';
import { ActiveTab } from '../../types';
import { Copy, Heart, Calendar, MessageSquare, User } from 'lucide-react';

export const BottomNav: React.FC = () => {
  const { activeTab, setActiveTab, matches, conversations, dateInvites } = useDating();

  const activeDatesCount = dateInvites.filter(
    (d) => d.status === 'pending' || d.status === 'accepted'
  ).length;

  const navItems = [
    { id: 'discover' as ActiveTab, label: 'Discover', icon: Copy },
    { id: 'matches' as ActiveTab, label: 'Matches', icon: Heart, badge: matches.length > 0 },
    { id: 'dates' as ActiveTab, label: 'Dates', icon: Calendar, badge: activeDatesCount > 0 },
    { id: 'messages' as ActiveTab, label: 'Messages', icon: MessageSquare, badge: conversations.length > 0 },
    { id: 'profile' as ActiveTab, label: 'Profile', icon: User },
  ];

  return (
    <div className="md:hidden bg-white/95 backdrop-blur-lg border-t border-gray-100 py-2 sm:py-3 px-2 sm:px-6 flex items-center justify-around sticky bottom-0 z-30 select-none safe-bottom shrink-0">
      {navItems.map((item) => {
        const Icon = item.icon;
        const isActive = activeTab === item.id;
        return (
          <button
            key={item.id}
            onClick={() => setActiveTab(item.id)}
            className="flex flex-col items-center justify-center relative p-2 min-w-[44px] min-h-[44px] transition-all active:scale-95 group focus:outline-none cursor-pointer"
            aria-label={item.label}
          >
            <div className="relative">
              <Icon
                className={`w-5 h-5 sm:w-6 sm:h-6 transition-colors ${
                  isActive
                    ? 'text-[#E53950] stroke-[2.5]'
                    : 'text-gray-400 group-hover:text-gray-600 stroke-[1.8]'
                }`}
              />
              {item.badge && !isActive && (
                <span className="absolute -top-1 -right-1.5 w-2.5 h-2.5 bg-[#E53950] rounded-full border-2 border-white"></span>
              )}
            </div>

            {/* Active Red Indicator Bar */}
            {isActive && (
              <span className="absolute -top-2 sm:-top-3 w-6 sm:w-8 h-0.5 bg-[#E53950] rounded-full" />
            )}
          </button>
        );
      })}
    </div>
  );
};
