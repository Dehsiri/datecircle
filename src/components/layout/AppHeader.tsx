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
    <div className="flex items-center justify-between px-6 py-3 bg-white/80 backdrop-blur-md sticky top-0 z-30 border-b border-gray-100 select-none">
      {/* Brand Heart Logo & Text */}
      <div className="flex items-center gap-2">
        <div className="w-8 h-8 flex items-center justify-center">
          <img
            src="/assets/datecircle-logo.svg"
            alt="Date Circle"
            className="w-full h-full object-contain"
          />
        </div>
        <span className="text-script text-xl font-bold text-slate-midnight tracking-wide">
          Date Circle
        </span>
      </div>

      {/* Action shortcuts */}
      <div className="flex items-center gap-2">
        {onOpenPreferences && (
          <button
            onClick={onOpenPreferences}
            className="p-2 rounded-full hover:bg-gray-100 text-gray-500 transition-colors"
            aria-label="Filter Preferences"
          >
            <SlidersHorizontal className="w-4 h-4" />
          </button>
        )}
      </div>
    </div>
  );
};
