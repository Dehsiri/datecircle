import React from 'react';
import { Sparkles, SlidersHorizontal } from 'lucide-react';
import { useDating } from '../../context/DatingContext';

interface AppHeaderProps {
  onOpenPreferences?: () => void;
}

export const AppHeader: React.FC<AppHeaderProps> = ({ onOpenPreferences }) => {
  const { activeTab } = useDating();

  if (activeTab !== 'discover') return null;

  return (
    <div className="flex items-center justify-between px-4 sm:px-6 py-2.5 sm:py-3.5 bg-white/90 backdrop-blur-md sticky top-0 z-30 border-b border-gray-100 select-none safe-top shrink-0">
      {/* Brand Heart Logo & Text */}
      <div className="flex items-center gap-2">
        <div className="w-7 h-7 sm:w-8 sm:h-8 flex items-center justify-center shrink-0">
          <img
            src="/assets/datecircle-logo.svg"
            alt="Date Circle"
            className="w-full h-full object-contain"
          />
        </div>
        <span className="text-script text-lg sm:text-xl font-bold text-slate-midnight tracking-wide">
          Date Circle
        </span>
      </div>

      {/* Action shortcuts */}
      <div className="flex items-center gap-2">
        {onOpenPreferences && (
          <button
            onClick={onOpenPreferences}
            className="p-2 sm:p-2.5 rounded-full hover:bg-gray-100 text-gray-500 hover:text-gray-800 transition-colors touch-target flex items-center justify-center cursor-pointer"
            aria-label="Filter Preferences"
          >
            <SlidersHorizontal className="w-4 h-4" />
          </button>
        )}
      </div>
    </div>
  );
};
