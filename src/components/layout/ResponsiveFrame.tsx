import React, { useState } from 'react';
import { Smartphone, Monitor, Sparkles, Heart } from 'lucide-react';

interface ResponsiveFrameProps {
  children: React.ReactNode;
}

export const ResponsiveFrame: React.FC<ResponsiveFrameProps> = ({ children }) => {
  const [deviceMode, setDeviceMode] = useState<'mobile' | 'full'>('mobile');

  return (
    <div className="min-h-screen bg-[#F0F2F5] flex flex-col items-center justify-center relative overflow-x-hidden font-sans">
      {/* Desktop Top Control Bar (Only shown on large screens) */}
      <div className="hidden lg:flex fixed top-4 right-6 z-40 bg-white/90 backdrop-blur-md px-4 py-2 rounded-2xl shadow-sm border border-gray-200/80 items-center gap-3">
        <span className="text-xs font-bold text-gray-500">View Mode:</span>
        <div className="flex bg-gray-100 p-1 rounded-xl">
          <button
            onClick={() => setDeviceMode('mobile')}
            className={`flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-bold transition-all ${
              deviceMode === 'mobile'
                ? 'bg-white text-rose-primary shadow-xs'
                : 'text-gray-500 hover:text-gray-800'
            }`}
          >
            <Smartphone className="w-3.5 h-3.5" />
            <span>Mobile App</span>
          </button>
          <button
            onClick={() => setDeviceMode('full')}
            className={`flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-bold transition-all ${
              deviceMode === 'full'
                ? 'bg-white text-rose-primary shadow-xs'
                : 'text-gray-500 hover:text-gray-800'
            }`}
          >
            <Monitor className="w-3.5 h-3.5" />
            <span>Responsive</span>
          </button>
        </div>
      </div>

      {/* Main Container */}
      <div
        className={`w-full transition-all duration-300 ${
          deviceMode === 'mobile'
            ? 'max-w-md my-0 sm:my-8 h-screen sm:h-[94vh] sm:rounded-[44px] shadow-2xl overflow-hidden border-0 sm:border-[8px] sm:border-slate-midnight relative flex flex-col bg-white'
            : 'max-w-4xl min-h-screen sm:min-h-[94vh] sm:my-8 rounded-3xl shadow-xl overflow-hidden bg-white border border-gray-200 flex flex-col relative'
        }`}
      >
        {children}
      </div>
    </div>
  );
};
