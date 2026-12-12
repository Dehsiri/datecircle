import React, { useState } from 'react';
import { Layers, ChevronDown, Sparkles } from 'lucide-react';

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
  const [isPreviewPickerOpen, setIsPreviewPickerOpen] = useState(false);

  const screens: { id: ScreenPreviewMode; label: string }[] = [
    { id: 'app', label: 'Main Application' },
    { id: 'landing', label: 'Sign Up Landing' },
    { id: 'phone_input', label: 'Phone Number Input' },
    { id: 'phone_verification', label: '00:42 OTP Verification' },
    { id: 'walkthrough', label: 'Onboarding Carousel' },
    { id: 'plan_date', label: 'Plan a Date Screen' },
    { id: 'flagged_chat', label: 'Safety & Flagged Chat' },
    { id: 'blocked_screen', label: 'Blocked User Screen' },
  ];

  const isMainApp = currentScreenPreview === 'app';

  return (
    <div
      className={`${
        isMainApp ? 'h-screen h-[100dvh] overflow-hidden' : 'min-h-screen min-h-[100dvh] overflow-x-hidden'
      } w-full bg-[#F8F9FA] flex flex-col relative font-sans selection:bg-[#E94057]/20 selection:text-[#E94057]`}
    >
      {/* Main Responsive Web Application Container */}
      <div className="flex-1 flex flex-col w-full min-h-0 overflow-hidden">
        {children}
      </div>

      {/* Floating Discreet Demo Navigation Pill (Fixed in Bottom-Right for Testing/Demo) */}
      {onSelectScreenPreview && (
        <div className="fixed bottom-4 right-4 z-50 hidden sm:flex flex-col items-end">
          {isPreviewPickerOpen && (
            <div className="mb-2 bg-white/95 backdrop-blur-xl border border-gray-200 shadow-2xl rounded-2xl p-2.5 w-64 text-left transition-all animate-in fade-in slide-in-from-bottom-2">
              <div className="flex items-center justify-between pb-2 mb-1.5 border-b border-gray-100 px-1">
                <span className="text-[11px] font-extrabold uppercase tracking-wider text-gray-400 flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5 text-[#E94057]" />
                  <span>Screen Preview</span>
                </span>
                {onReplaySplash && (
                  <button
                    onClick={onReplaySplash}
                    className="text-[10px] font-bold text-[#E94057] hover:underline cursor-pointer"
                  >
                    Splash
                  </button>
                )}
              </div>
              <div className="space-y-1 max-h-56 overflow-y-auto no-scrollbar">
                {screens.map((screen) => {
                  const isActive = currentScreenPreview === screen.id;
                  return (
                    <button
                      key={screen.id}
                      onClick={() => {
                        onSelectScreenPreview(screen.id);
                        setIsPreviewPickerOpen(false);
                      }}
                      className={`w-full text-left px-2.5 py-1.5 rounded-xl text-xs font-semibold transition-all cursor-pointer flex items-center justify-between ${
                        isActive
                          ? 'bg-[#E94057] text-white shadow-xs'
                          : 'text-gray-700 hover:bg-gray-100'
                      }`}
                    >
                      <span>{screen.label}</span>
                      {isActive && <span className="text-[10px]">●</span>}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          <button
            onClick={() => setIsPreviewPickerOpen(!isPreviewPickerOpen)}
            className="bg-slate-900/90 hover:bg-slate-900 text-white backdrop-blur-md px-3.5 py-2 rounded-full shadow-lg border border-slate-700/50 flex items-center gap-2 text-xs font-bold transition-all hover:scale-105 active:scale-95 cursor-pointer"
            aria-label="Toggle screen selector"
          >
            <Layers className="w-3.5 h-3.5 text-[#E94057]" />
            <span className="hidden md:inline">
              {screens.find((s) => s.id === currentScreenPreview)?.label || 'Screens'}
            </span>
            <ChevronDown
              className={`w-3.5 h-3.5 text-gray-400 transition-transform ${
                isPreviewPickerOpen ? 'rotate-180' : ''
              }`}
            />
          </button>
        </div>
      )}
    </div>
  );
};
