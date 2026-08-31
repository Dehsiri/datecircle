import React, { useState } from 'react';
import { Smartphone, Monitor, Eye, Layers } from 'lucide-react';

export type ScreenPreviewMode = 'app' | 'landing' | 'phone_input' | 'phone_verification' | 'walkthrough' | 'plan_date' | 'flagged_chat' | 'blocked_screen';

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
    <div className="min-h-screen bg-[#EAEFF5] flex flex-col items-center justify-center relative overflow-x-hidden font-sans py-2 sm:py-6 selection:bg-[#E94057]/20 selection:text-[#E94057]">
      {/* Top Desktop Controls Bar */}
      <div className="hidden lg:flex fixed top-4 inset-x-6 z-40 justify-between items-center pointer-events-none">
        {/* Brand & Screen Quick Switcher */}
        <div className="bg-white/90 backdrop-blur-md px-4 py-2 rounded-2xl shadow-sm border border-gray-200/80 flex items-center gap-3 pointer-events-auto">
          <div className="flex items-center gap-2 pr-2 border-r border-gray-200">
            <div className="w-5 h-5">
              <img src="/assets/datecircle-logo.svg" alt="Date Circle" className="w-full h-full object-contain" />
            </div>
            <span className="font-bold text-xs text-gray-900">Date Circle</span>
          </div>

          {onSelectScreenPreview && (
            <div className="flex items-center gap-1">
              <span className="text-[11px] font-bold text-gray-500 mr-1 flex items-center gap-1">
                <Layers className="w-3 h-3 text-[#E94057]" />
                Screens:
              </span>
              <button
                onClick={() => onSelectScreenPreview('landing')}
                className={`px-2.5 py-1 rounded-lg text-xs font-semibold transition-all ${
                  currentScreenPreview === 'landing'
                    ? 'bg-[#E94057] text-white shadow-xs'
                    : 'text-gray-600 hover:bg-gray-100'
                }`}
              >
                Sign Up
              </button>
              <button
                onClick={() => onSelectScreenPreview('phone_input')}
                className={`px-2.5 py-1 rounded-lg text-xs font-semibold transition-all ${
                  currentScreenPreview === 'phone_input'
                    ? 'bg-[#E94057] text-white shadow-xs'
                    : 'text-gray-600 hover:bg-gray-100'
                }`}
              >
                My Mobile
              </button>
              <button
                onClick={() => onSelectScreenPreview('phone_verification')}
                className={`px-2.5 py-1 rounded-lg text-xs font-semibold transition-all ${
                  currentScreenPreview === 'phone_verification'
                    ? 'bg-[#E94057] text-white shadow-xs'
                    : 'text-gray-600 hover:bg-gray-100'
                }`}
              >
                00:42 Code
              </button>
              <button
                onClick={() => onSelectScreenPreview('walkthrough')}
                className={`px-2.5 py-1 rounded-lg text-xs font-semibold transition-all ${
                  currentScreenPreview === 'walkthrough'
                    ? 'bg-[#E94057] text-white shadow-xs'
                    : 'text-gray-600 hover:bg-gray-100'
                }`}
              >
                Walkthrough
              </button>
              <button
                onClick={() => onSelectScreenPreview('plan_date')}
                className={`px-2.5 py-1 rounded-lg text-xs font-semibold transition-all ${
                  currentScreenPreview === 'plan_date'
                    ? 'bg-[#E94057] text-white shadow-xs'
                    : 'text-gray-600 hover:bg-gray-100'
                }`}
              >
                Plan a Date
              </button>
              <button
                onClick={() => onSelectScreenPreview('flagged_chat')}
                className={`px-2.5 py-1 rounded-lg text-xs font-semibold transition-all ${
                  currentScreenPreview === 'flagged_chat'
                    ? 'bg-[#E94057] text-white shadow-xs'
                    : 'text-gray-600 hover:bg-gray-100'
                }`}
              >
                Flagged Chat
              </button>
              <button
                onClick={() => onSelectScreenPreview('blocked_screen')}
                className={`px-2.5 py-1 rounded-lg text-xs font-semibold transition-all ${
                  currentScreenPreview === 'blocked_screen'
                    ? 'bg-[#E94057] text-white shadow-xs'
                    : 'text-gray-600 hover:bg-gray-100'
                }`}
              >
                Blocked Screen
              </button>
              <button
                onClick={() => onSelectScreenPreview('app')}
                className={`px-2.5 py-1 rounded-lg text-xs font-semibold transition-all ${
                  currentScreenPreview === 'app'
                    ? 'bg-gray-900 text-white shadow-xs'
                    : 'text-gray-600 hover:bg-gray-100'
                }`}
              >
                Main App
              </button>
            </div>
          )}
        </div>

        {/* View Mode & Replay */}
        <div className="flex items-center gap-3 pointer-events-auto">
          {onReplaySplash && (
            <button
              onClick={onReplaySplash}
              className="bg-white/90 backdrop-blur-md px-3 py-2 rounded-2xl shadow-sm border border-gray-200/80 text-xs font-semibold text-gray-700 hover:text-[#E94057] transition-colors"
            >
              Replay Splash
            </button>
          )}

          <div className="bg-white/90 backdrop-blur-md px-3 py-1.5 rounded-2xl shadow-sm border border-gray-200/80 flex items-center gap-2">
            <span className="text-[11px] font-bold text-gray-400">Frame:</span>
            <div className="flex bg-gray-100 p-0.5 rounded-xl">
              <button
                onClick={() => setDeviceMode('mobile')}
                className={`flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-bold transition-all ${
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
                className={`flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-bold transition-all ${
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

      {/* Main Container - Exact Mobile Frame Mockup Styling */}
      <div
        className={`w-full transition-all duration-300 ${
          deviceMode === 'mobile'
            ? 'max-w-[390px] my-0 sm:my-6 h-screen sm:h-[844px] sm:max-h-[92vh] sm:rounded-[48px] shadow-2xl overflow-hidden border-0 sm:border-[10px] sm:border-[#1A1D28] relative flex flex-col bg-white ring-1 ring-black/10'
            : 'max-w-4xl min-h-screen sm:min-h-[88vh] sm:my-6 rounded-3xl shadow-xl overflow-hidden bg-white border border-gray-200 flex flex-col relative'
        }`}
      >
        {/* Mobile Notch Bar on Desktop Frame */}
        {deviceMode === 'mobile' && (
          <div className="hidden sm:block absolute top-0 inset-x-0 h-6 z-40 pointer-events-none">
            <div className="w-36 h-4 bg-[#1A1D28] rounded-b-xl mx-auto flex items-center justify-center">
              <div className="w-10 h-1 bg-black/40 rounded-full"></div>
            </div>
          </div>
        )}

        {children}
      </div>
    </div>
  );
};
