import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Check, SlidersHorizontal } from 'lucide-react';
import { UserProfile } from '../../types';
import { SEED_PROFILES } from '../../lib/mockData';
import { ReportModal } from './ReportModal';

interface BlockedScreenProps {
  partner?: UserProfile | null;
  onDone?: () => void;
  onReport?: (partner: UserProfile) => void;
  onOpenSettings?: () => void;
}

export const BlockedScreen: React.FC<BlockedScreenProps> = ({
  partner = SEED_PROFILES.find((p) => p.id === 'user-abimbola-001') || SEED_PROFILES[2],
  onDone,
  onReport,
  onOpenSettings,
}) => {
  const activePartner = partner || SEED_PROFILES[2];
  const [isReportModalOpen, setIsReportModalOpen] = useState(false);

  const partnerFirstName = activePartner.fullName.split(' ')[0] || 'Abimbola';

  return (
    <div className="h-full min-h-full bg-white flex flex-col justify-between relative overflow-hidden select-none text-center">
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

      {/* 2. Top Header with Right Action Button */}
      <div className="px-4 sm:px-6 pt-2.5 sm:pt-3 pb-2 flex items-center justify-end shrink-0">
        <button
          onClick={onOpenSettings}
          className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl border border-rose-100 bg-rose-50/50 flex items-center justify-center text-[#EA4358] hover:bg-rose-100/60 active:scale-95 transition-all cursor-pointer shadow-2xs shrink-0"
          aria-label="Settings"
        >
          <SlidersHorizontal className="w-4 h-4 stroke-[2.2]" />
        </button>
      </div>

      {/* 3. Main Centered Illustration & Headline */}
      <div className="flex-1 px-5 sm:px-8 flex flex-col items-center justify-center -mt-4 sm:-mt-6">
        {/* Large Sage Green Checkmark Circle */}
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: 'spring', stiffness: 300, damping: 20 }}
          className="w-24 h-24 sm:w-32 sm:h-32 rounded-full bg-[#9AA89B] flex items-center justify-center shadow-md mb-4 sm:mb-6"
        >
          <Check className="w-12 h-12 sm:w-16 sm:h-16 text-white stroke-[3.5]" />
        </motion.div>

        {/* Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="text-xl sm:text-2xl font-black text-[#1A1D28] tracking-tight leading-tight mb-2 sm:mb-3"
        >
          {partnerFirstName} has been<br />blocked
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 }}
          className="text-xs sm:text-[13px] font-medium text-[#6D6987] leading-relaxed max-w-[270px] mx-auto"
        >
          This message may not match Date Circle's values. We've paused this conversation to keep you safe.
        </motion.p>
      </div>

      {/* 4. Bottom Action Buttons */}
      <div className="px-4 sm:px-5 pb-3 sm:pb-4 pt-2 space-y-2.5 sm:space-y-3 shrink-0 safe-bottom">
        {/* Done Button */}
        <motion.button
          whileTap={{ scale: 0.98 }}
          onClick={onDone}
          className="w-full py-3.5 sm:py-4 rounded-2xl bg-[#EA4358] hover:bg-[#D42A42] text-white font-extrabold text-xs sm:text-[15px] shadow-sm transition-all cursor-pointer flex items-center justify-center"
        >
          Done
        </motion.button>

        {/* Report this account too */}
        <motion.button
          whileTap={{ scale: 0.98 }}
          onClick={() => {
            setIsReportModalOpen(true);
            if (onReport) onReport(activePartner);
          }}
          className="w-full py-3.5 sm:py-4 rounded-2xl bg-[#FDF2F2] hover:bg-[#FEECEE] border border-[#EA4358] text-[#EA4358] font-extrabold text-xs sm:text-[15px] transition-all cursor-pointer flex items-center justify-center"
        >
          Report this account too
        </motion.button>

        {/* iOS Home Indicator Bar */}
        <div className="w-28 sm:w-32 h-1 bg-black/90 rounded-full mx-auto mt-2"></div>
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
