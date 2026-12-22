import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ChevronLeft, SlidersHorizontal, AlertTriangle } from 'lucide-react';
import { UserProfile } from '../../types';
import { SEED_PROFILES } from '../../lib/mockData';
import { ReportModal } from './ReportModal';
import { assetUrl } from '../../lib/utils';

interface FlaggedChatScreenProps {
  partner?: UserProfile | null;
  onBack?: () => void;
  onBlock?: (partner: UserProfile) => void;
  onReport?: (partner: UserProfile) => void;
  onDismiss?: () => void;
  onOpenSettings?: () => void;
}

export const FlaggedChatScreen: React.FC<FlaggedChatScreenProps> = ({
  partner = SEED_PROFILES.find((p) => p.id === 'user-abimbola-001') || SEED_PROFILES[2],
  onBack,
  onBlock,
  onReport,
  onDismiss,
  onOpenSettings,
}) => {
  const activePartner = partner || SEED_PROFILES[2];
  const [isReportModalOpen, setIsReportModalOpen] = useState(false);

  const partnerFirstName = activePartner.fullName.split(' ')[0] || 'Abimbola';

  return (
    <div className="h-full min-h-full bg-white flex flex-col justify-between relative overflow-hidden select-none text-left">
      {/* 1. iOS Status Bar */}
      <div className="pt-2 sm:pt-3 px-5 sm:px-7 flex items-center justify-between text-black font-semibold text-xs shrink-0 select-none safe-top">
        <span className="tracking-tight font-bold text-xs sm:text-sm">4:20</span>
        <div className="flex items-center gap-1.5 text-black">
          {/* Signal bars */}
          <div className="flex items-end gap-[1.5px] h-3">
            <div className="w-[3px] h-1 bg-black rounded-xs"></div>
            <div className="w-[3px] h-1.5 bg-black rounded-xs"></div>
            <div className="w-[3px] h-2.5 bg-black rounded-xs"></div>
            <div className="w-[3px] h-3 bg-black rounded-xs"></div>
          </div>
          {/* Wifi icon */}
          <svg className="w-3.5 h-3.5 fill-black" viewBox="0 0 24 24">
            <path d="M12 4C7.31 4 3.07 5.9 0 8.98L12 21 24 8.98C20.93 5.9 16.69 4 12 4zm0 3.3c3.7 0 7.07 1.45 9.57 3.84L12 19.46 2.43 11.14C4.93 8.75 8.3 7.3 12 7.3z" />
          </svg>
          {/* Battery icon */}
          <div className="w-5 h-2.5 border border-black rounded-[4px] p-[1px] flex items-center">
            <div className="w-3 h-1.5 bg-black rounded-[2px]"></div>
          </div>
        </div>
      </div>

      {/* 2. Top Header Navigation Bar */}
      <div className="px-4 sm:px-5 pt-2.5 sm:pt-3 pb-2.5 flex items-center justify-between shrink-0">
        <div className="flex items-center gap-2.5 sm:gap-3 min-w-0">
          {/* Back Button */}
          <button
            onClick={onBack || onDismiss}
            className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl border border-gray-200 bg-white flex items-center justify-center text-gray-800 hover:bg-gray-50 active:scale-95 transition-all cursor-pointer shadow-2xs shrink-0"
            aria-label="Back"
          >
            <ChevronLeft className="w-5 h-5 stroke-[2.5]" />
          </button>

          {/* Profile Avatar & Info */}
          <div className="flex items-center gap-2 sm:gap-2.5 min-w-0">
            <img
              src={activePartner.avatarUrl || assetUrl('/assets/abimbola-ayo.jpg')}
              alt={activePartner.fullName}
              className="w-10 h-10 sm:w-12 sm:h-12 rounded-full object-cover shadow-2xs border border-white/80 shrink-0"
            />
            <div className="min-w-0">
              <h2 className="text-sm sm:text-[15px] font-extrabold text-[#1A1D28] tracking-tight leading-tight truncate">
                {activePartner.fullName || 'Abimbola Ayo'}, {activePartner.age || 24}
              </h2>
              <div className="flex items-center gap-1.5 mt-0.5">
                <span className="w-2 h-2 rounded-full bg-[#22C55E]"></span>
                <span className="text-xs sm:text-[13px] font-bold text-[#16A34A] leading-none">
                  Online
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Right Sliders / Filter Action Button in Soft Pink */}
        <button
          onClick={onOpenSettings}
          className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl border border-rose-100 bg-rose-50/50 flex items-center justify-center text-[#EA4358] hover:bg-rose-100/60 active:scale-95 transition-all cursor-pointer shadow-2xs shrink-0"
          aria-label="Settings"
        >
          <SlidersHorizontal className="w-4 h-4 stroke-[2.2]" />
        </button>
      </div>

      {/* 3. Main Message Area */}
      <div className="flex-1 px-4 sm:px-5 pt-4 sm:pt-8 pb-4 flex flex-col justify-start space-y-4 sm:space-y-5 overflow-y-auto no-scrollbar">
        {/* Suspicious Incoming Message Bubble */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="self-start max-w-[88%] sm:max-w-[85%] bg-[#F0EFF1] rounded-[22px] px-4 py-3 sm:px-4.5 sm:py-3.5 shadow-2xs"
        >
          <p className="text-xs sm:text-sm font-semibold text-[#5A5774] leading-relaxed">
            Hey, you free tonight?
          </p>
          <p className="text-xs sm:text-sm font-semibold text-[#5A5774] leading-relaxed">
            My Place?
          </p>
        </motion.div>

        {/* Flagged for Review Warning Card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.1 }}
          className="bg-[#FDF0F0] border border-[#FCA5A5]/80 rounded-[22px] sm:rounded-[24px] p-4 sm:p-5 shadow-2xs"
        >
          <div className="flex items-center gap-2 mb-2">
            <span className="text-lg sm:text-xl leading-none">⚠️</span>
            <h3 className="text-sm sm:text-[16px] font-extrabold text-[#EA4358] tracking-tight">
              Flagged for review
            </h3>
          </div>
          <p className="text-xs sm:text-[13px] font-medium text-[#6D6987] leading-relaxed">
            This message may not match Date Circle's values. We've paused this conversation to keep you safe.
          </p>
        </motion.div>
      </div>

      {/* 4. Bottom Action Buttons */}
      <div className="px-4 sm:px-5 pb-2 sm:pb-3 pt-2 space-y-2 sm:space-y-2.5 shrink-0 safe-bottom">
        {/* Block Button */}
        <motion.button
          whileTap={{ scale: 0.98 }}
          onClick={() => onBlock ? onBlock(activePartner) : null}
          className="w-full py-3.5 sm:py-4 rounded-2xl bg-[#EA4358] hover:bg-[#D42A42] text-white font-extrabold text-xs sm:text-[15px] shadow-sm transition-all cursor-pointer flex items-center justify-center"
        >
          Block {partnerFirstName}
        </motion.button>

        {/* Report Conversation Button */}
        <motion.button
          whileTap={{ scale: 0.98 }}
          onClick={() => {
            setIsReportModalOpen(true);
            if (onReport) onReport(activePartner);
          }}
          className="w-full py-3.5 sm:py-4 rounded-2xl bg-[#FDF2F2] hover:bg-[#FEECEE] border border-[#EA4358] text-[#EA4358] font-extrabold text-xs sm:text-[15px] transition-all cursor-pointer flex items-center justify-center"
        >
          Report conversation
        </motion.button>

        {/* Not now */}
        <button
          onClick={onDismiss || onBack}
          className="w-full py-2 text-center text-xs sm:text-sm font-bold text-[#5A5774] hover:text-[#1A1D28] transition-colors cursor-pointer block"
        >
          Not now
        </button>

        {/* iOS Home Indicator Bar */}
        <div className="w-28 sm:w-32 h-1 bg-black/90 rounded-full mx-auto mt-1"></div>
      </div>

      {/* Report Modal */}
      <ReportModal
        isOpen={isReportModalOpen}
        onClose={() => setIsReportModalOpen(false)}
        targetName={activePartner.fullName}
        onReportSubmitted={(reason) => {
          console.log(`Report submitted for ${activePartner.fullName}: ${reason}`);
        }}
      />
    </div>
  );
};
