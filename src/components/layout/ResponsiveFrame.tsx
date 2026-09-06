import React, { useState } from 'react';
import { Smartphone, Monitor, Layers, RotateCcw } from 'lucide-react';

export type ScreenPreviewMode =
  | 'app'
  | 'landing'
  | 'phone_input'
  | 'phone_verification'
  | 'walkthrough'
  | 'plan_date'
  | 'flagged_chat'
  | 'blocked_screen';

interface ResponsiveFrameProps {
  children: React.ReactNode;
  currentScreenPreview?: ScreenPreviewMode;
  onSelectScreenPreview?: (mode: ScreenPreviewMode) => void;
  onReplaySplash?: () => void;
}

export const ResponsiveFrame: React.FC<ResponsiveFrameProps> = ({
  children,
  currentScreenPreview = 'app',
  onSelectScreenPreview,
  onReplaySplash,
}) => {
  const [deviceMode, setDeviceMode] = useState<'mobile' | 'full'>('mobile');

  return (
    <div className="min-h-screen min-h-[100dvh] w-full bg-[#EAEFF5] sm:bg-[#EAEFF5] flex flex-col items-center justify-start sm:justify-center relative overflow-x-hidden font-sans selection:bg-[#E94057]/20 selection:text-[#E94057]">
      {/* Top Desktop Controls Bar (for screens >= 1024px) */}
      <div className="hidden lg:flex fixed top-3 inset-x-4 xl:inset-x-8 z-40 justify-between items-center pointer-events-none">
        {/* Brand & Screen Quick Switcher */}
        <div className="bg-white/95 backdrop-blur-md px-3.5 py-1.5 rounded-2xl shadow-sm border border-gray-200/80 flex items-center gap-2 xl:gap-3 pointer-events-auto max-w-[70vw] overflow-x-auto no-scrollbar">
          <div className="flex items-center gap-2 pr-2 border-r border-gray-200 shrink-0">
            <div className="w-5 h-5">
              <img
                src="/assets/datecircle-logo.svg"
                alt="Date Circle"
                className="w-full h-full object-contain"
              />
            </div>
            <span className="font-bold text-xs text-gray-900 tracking-tight">
              Date Circle
            </span>
          </div>

          {onSelectScreenPreview && (
            <div className="flex items-center gap-1 shrink-0">
              <span className="text-[11px] font-bold text-gray-400 mr-1 flex items-center gap-1 shrink-0">
                <Layers className="w-3 h-3 text-[#E94057]" />
                Screens:
              </span>
              {(
                [
                  { id: 'landing', label: 'Sign Up' },
                  { id: 'phone_input', label: 'My Mobile' },
                  { id: 'phone_verification', label: '00:42 Code' },
                  { id: 'walkthrough', label: 'Walkthrough' },
                  { id: 'plan_date', label: 'Plan Date' },
                  { id: 'flagged_chat', label: 'Flagged Chat' },
                  { id: 'blocked_screen', label: 'Blocked' },
                  { id: 'app', label: 'Main App' },
                ] as const
              ).map((screen) => {
                const isActive = currentScreenPreview === screen.id;
                return (
                  <button
                    key={screen.id}
                    onClick={() => onSelectScreenPreview(screen.id)}
                    className={`px-2.5 py-1 rounded-lg text-xs font-semibold transition-all cursor-pointer whitespace-nowrap ${
                      isActive
                        ? screen.id === 'app'
                          ? 'bg-gray-900 text-white shadow-xs'
                          : 'bg-[#E94057] text-white shadow-xs'
                        : 'text-gray-600 hover:bg-gray-100 hover:text-gray-900'
                    }`}
                  >
                    {screen.label}
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {/* View Mode & Replay Splash */}
        <div className="flex items-center gap-2 xl:gap-3 pointer-events-auto shrink-0">
          {onReplaySplash && (
            <button
              onClick={onReplaySplash}
              className="bg-white/95 backdrop-blur-md px-3 py-1.5 rounded-2xl shadow-sm border border-gray-200/80 text-xs font-semibold text-gray-700 hover:text-[#E94057] transition-colors flex items-center gap-1.5 cursor-pointer"
            >
              <RotateCcw className="w-3 h-3" />
              <span>Splash</span>
            </button>
          )}

          <div className="bg-white/95 backdrop-blur-md px-2.5 py-1 rounded-2xl shadow-sm border border-gray-200/80 flex items-center gap-1.5">
            <span className="text-[11px] font-bold text-gray-400">View:</span>
            <div className="flex bg-gray-100 p-0.5 rounded-xl">
              <button
                onClick={() => setDeviceMode('mobile')}
                className={`flex items-center gap-1 px-2 py-1 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                  deviceMode === 'mobile'
                    ? 'bg-white text-[#E94057] shadow-xs'
                    : 'text-gray-500 hover:text-gray-800'
                }`}
              >
                <Smartphone className="w-3 h-3" />
                <span>Mobile</span>
              </button>
              <button
                onClick={() => setDeviceMode('full')}
                className={`flex items-center gap-1 px-2 py-1 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                  deviceMode === 'full'
                    ? 'bg-white text-[#E94057] shadow-xs'
                    : 'text-gray-500 hover:text-gray-800'
                }`}
              >
                <Monitor className="w-3 h-3" />
                <span>Full</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Container: Full screen edge-to-edge on mobile, centered card on tablet/desktop */}
      <div
        className={`w-full transition-all duration-300 flex flex-col relative bg-white ${
          deviceMode === 'mobile'
            ? 'h-full min-h-screen min-h-[100dvh] sm:min-h-0 sm:max-w-[410px] sm:my-8 lg:my-12 sm:h-[844px] sm:max-h-[90vh] sm:rounded-[36px] sm:shadow-2xl sm:border sm:border-gray-200/80 overflow-hidden'
            : 'h-full min-h-screen min-h-[100dvh] sm:min-h-0 sm:max-w-4xl lg:max-w-5xl sm:my-8 lg:my-12 sm:min-h-[85vh] sm:max-h-[92vh] sm:rounded-3xl sm:shadow-2xl sm:border sm:border-gray-200/80 overflow-hidden'
        }`}
      >
        {children}
      </div>
    </div>
  );
};
