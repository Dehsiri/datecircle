import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ChevronLeft,
  SlidersHorizontal,
  Utensils,
  Coffee,
  Film,
  Calendar as CalendarIcon,
  Clock,
  Check,
  Layers,
  Heart,
  MessageSquare,
  User,
} from 'lucide-react';
import { UserProfile, DateVibe } from '../../types';
import { SEED_PROFILES } from '../../lib/mockData';
import { assetUrl } from '../../lib/utils';
import confetti from 'canvas-confetti';

interface PlanDateScreenProps {
  partner?: UserProfile | null;
  conversationId?: string;
  onBack?: () => void;
  onSendInvite?: (inviteData: {
    conversationId: string;
    senderId: string;
    receiverId: string;
    partnerName: string;
    partnerAge: number;
    dateFormatted: string;
    timeFormatted: string;
    vibe: DateVibe;
    note?: string;
  }) => void;
  onNavigateTab?: (tab: 'discover' | 'matches' | 'messages' | 'profile') => void;
}

export const PlanDateScreen: React.FC<PlanDateScreenProps> = ({
  partner = SEED_PROFILES.find((p) => p.id === 'user-abimbola-001') || SEED_PROFILES[2],
  conversationId = 'conv-match-abimbola-001',
  onBack,
  onSendInvite,
  onNavigateTab,
}) => {
  const activePartner = partner || SEED_PROFILES[2];

  const [selectedVibe, setSelectedVibe] = useState<DateVibe>('Restaurant');
  const [dateFormatted, setDateFormatted] = useState<string>('Sat, Aug 26');
  const [timeFormatted, setTimeFormatted] = useState<string>('6:30 PM');
  const [note, setNote] = useState<string>(
    'Excited to finally meet — I know a great spot near Delta Mall!'
  );
  const [isSent, setIsSent] = useState(false);
  const [isFilterModalOpen, setIsFilterModalOpen] = useState(false);
  const [isDatePickerOpen, setIsDatePickerOpen] = useState(false);
  const [isTimePickerOpen, setIsTimePickerOpen] = useState(false);
  const [selectedAtmosphere, setSelectedAtmosphere] = useState<string>('Cozy & Intimate');
  const [selectedBudget, setSelectedBudget] = useState<string>('$$');

  // Quick Date Options
  const dateOptions = [
    'Sat, Aug 26',
    'Sun, Aug 27',
    'Fri, Sep 1',
    'Sat, Sep 2',
    'Sun, Sep 3',
    'Fri, Sep 8',
  ];

  // Quick Time Options
  const timeOptions = [
    '12:30 PM',
    '2:00 PM',
    '5:00 PM',
    '6:30 PM',
    '7:30 PM',
    '8:00 PM',
    '9:00 PM',
  ];

  const handleSend = () => {
    try {
      confetti({
        particleCount: 70,
        spread: 65,
        origin: { y: 0.7 },
        colors: ['#EA4358', '#FF6B8B', '#FEECEE', '#FBBF24'],
      });
    } catch {}

    if (onSendInvite) {
      onSendInvite({
        conversationId,
        senderId: 'current-user-001',
        receiverId: activePartner.id,
        partnerName: activePartner.fullName,
        partnerAge: activePartner.age,
        dateFormatted,
        timeFormatted,
        vibe: selectedVibe,
        note: note.replace(/^“|”$/g, '').trim() || undefined,
      });
    }

    setIsSent(true);
    setTimeout(() => {
      setIsSent(false);
      if (onBack) onBack();
    }, 1800);
  };

  const vibes = [
    {
      id: 'Restaurant' as DateVibe,
      label: 'Restaurant',
      icon: Utensils,
    },
    {
      id: 'Coffee' as DateVibe,
      label: 'Coffee',
      icon: Coffee,
    },
    {
      id: 'Cinema' as DateVibe,
      label: 'Cinema',
      icon: Film,
    },
  ];

  return (
    <div className="h-full min-h-full bg-white flex flex-col justify-between relative overflow-hidden select-none">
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
      <div className="px-4 sm:px-6 pt-2.5 sm:pt-3 pb-2 flex items-center justify-between shrink-0">
        {/* Back Button */}
        <button
          onClick={onBack}
          className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl border border-gray-200 bg-white flex items-center justify-center text-gray-800 hover:bg-gray-50 active:scale-95 transition-all cursor-pointer shadow-2xs shrink-0"
          aria-label="Back"
        >
          <ChevronLeft className="w-5 h-5 stroke-[2.5]" />
        </button>

        {/* Title */}
        <h1 className="text-lg sm:text-xl font-extrabold text-[#1A1D28] tracking-tight">
          Plan a Date
        </h1>

        {/* Right Sliders / Filter Action Button */}
        <button
          onClick={() => setIsFilterModalOpen(true)}
          className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl border border-gray-200 bg-white flex items-center justify-center text-[#EA4358] hover:bg-rose-50/50 active:scale-95 transition-all cursor-pointer shadow-2xs shrink-0"
          aria-label="Filter"
        >
          <SlidersHorizontal className="w-4 h-4 stroke-[2.2]" />
        </button>
      </div>

      {/* 3. Main Scrollable Screen Content */}
      <div className="flex-1 overflow-y-auto px-4 sm:px-6 py-2 space-y-3.5 sm:space-y-4 text-left no-scrollbar">
        {/* Match Partner Header Banner (Pink soft pill) */}
        <div className="bg-[#FDF2F4] rounded-2xl sm:rounded-3xl p-3.5 flex items-center gap-3.5 shadow-2xs">
          <img
            src={activePartner.avatarUrl || assetUrl('/assets/abimbola-ayo.jpg')}
            alt={activePartner.fullName}
            className="w-11 h-11 rounded-full object-cover shadow-2xs border border-white/80 shrink-0"
          />
          <div>
            <p className="text-[12px] text-gray-500 font-normal leading-tight">
              Planning a date with
            </p>
            <h3 className="text-sm sm:text-[15px] font-bold text-[#1A1D28] tracking-tight mt-0.5">
              {activePartner.fullName || 'Abimbola Ayo'}, {activePartner.age || 24}
            </h3>
          </div>
        </div>

        {/* Section: WHEN */}
        <div>
          <span className="text-xs font-bold text-[#1A1D28] tracking-wider uppercase block mb-2">
            WHEN
          </span>
          <div className="grid grid-cols-2 gap-3">
            {/* Date Box */}
            <div
              onClick={() => setIsDatePickerOpen(true)}
              className="border border-gray-200/90 rounded-2xl p-3.5 bg-[#F8F9FA] hover:bg-gray-100/80 transition-colors cursor-pointer"
            >
              <div className="text-[10px] text-[#6366F1] font-bold tracking-wider mb-1 uppercase">
                DATE
              </div>
              <div className="font-extrabold text-[#1A1D28] text-sm sm:text-base tracking-tight">
                {dateFormatted}
              </div>
            </div>

            {/* Time Box */}
            <div
              onClick={() => setIsTimePickerOpen(true)}
              className="border border-gray-200/90 rounded-2xl p-3.5 bg-[#F8F9FA] hover:bg-gray-100/80 transition-colors cursor-pointer"
            >
              <div className="text-[10px] text-[#6366F1] font-bold tracking-wider mb-1 uppercase">
                TIME
              </div>
              <div className="font-extrabold text-[#1A1D28] text-sm sm:text-base tracking-tight">
                {timeFormatted}
              </div>
            </div>
          </div>
        </div>

        {/* Section: PICK A VIBE */}
        <div>
          <span className="text-xs font-bold text-[#1A1D28] tracking-wider uppercase block mb-2">
            PICK A VIBE
          </span>
          <div className="grid grid-cols-3 gap-2.5 sm:gap-3">
            {vibes.map((v) => {
              const Icon = v.icon;
              const isSelected = selectedVibe === v.id;
              return (
                <button
                  key={v.id}
                  type="button"
                  onClick={() => setSelectedVibe(v.id)}
                  className={`flex flex-col items-center justify-center p-3 rounded-2xl transition-all cursor-pointer ${
                    isSelected
                      ? 'border-2 border-[#EA4358] bg-[#FFF5F6] shadow-xs'
                      : 'border border-gray-200/80 bg-[#F3F4F6] hover:bg-gray-200/60'
                  }`}
                >
                  {/* Icon Circle */}
                  <div
                    className={`w-12 h-12 rounded-full flex items-center justify-center mb-1.5 transition-all ${
                      isSelected
                        ? 'bg-[#EA4358] text-white shadow-xs'
                        : 'bg-[#C8CDD5] text-[#555E6C]'
                    }`}
                  >
                    <Icon className="w-5 h-5 stroke-[2.2]" />
                  </div>
                  {/* Label */}
                  <span
                    className={`text-xs font-bold transition-colors ${
                      isSelected ? 'text-[#EA4358]' : 'text-gray-600'
                    }`}
                  >
                    {v.label}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Section: NOTE (OPTIONAL) */}
        <div>
          <span className="text-xs font-bold text-[#1A1D28] tracking-wider uppercase block mb-2">
            NOTE (OPTIONAL)
          </span>
          <div className="border border-gray-200/90 rounded-2xl p-3.5 bg-[#F3F4F6] focus-within:bg-white focus-within:border-[#EA4358] focus-within:ring-2 focus-within:ring-rose-100 transition-all">
            <textarea
              rows={2}
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder="Excited to finally meet — I know a great spot near Delta Mall!"
              className="w-full bg-transparent text-xs sm:text-[13px] text-[#4B5563] outline-none resize-none leading-relaxed placeholder:text-gray-400 font-medium"
            />
          </div>
        </div>

        {/* Action Button Area */}
        <div className="pt-2 space-y-2 text-center">
          <button
            type="button"
            onClick={handleSend}
            disabled={isSent}
            className={`w-full py-4 rounded-2xl font-bold text-sm text-white transition-all shadow-md shadow-rose-500/25 active:scale-[0.99] cursor-pointer flex items-center justify-center gap-2 ${
              isSent
                ? 'bg-emerald-600 hover:bg-emerald-700'
                : 'bg-[#EA4358] hover:bg-[#D42A42]'
            }`}
          >
            {isSent ? (
              <>
                <Check className="w-5 h-5" />
                <span>Date Invite Sent!</span>
              </>
            ) : (
              <span>Send Date Invite</span>
            )}
          </button>

          <p className="text-[12px] text-gray-500 font-medium">
            {activePartner.fullName.split(' ')[0] || 'Abimbola'} will confirm the time and place
          </p>
        </div>
      </div>

      {/* 4. Bottom Tab Bar Navigation matching the mockup */}
      <div className="border-t border-gray-100 bg-white/95 backdrop-blur-md px-4 sm:px-6 pt-2 pb-1 flex items-center justify-around shrink-0">
        {/* Discover Cards */}
        <button
          onClick={() => onNavigateTab && onNavigateTab('discover')}
          className="p-2 text-gray-400 hover:text-gray-600 transition-colors cursor-pointer"
          aria-label="Discover"
        >
          <Layers className="w-5 h-5 stroke-[2]" />
        </button>

        {/* Matches Heart */}
        <button
          onClick={() => onNavigateTab && onNavigateTab('matches')}
          className="p-2 text-gray-400 hover:text-gray-600 relative transition-colors cursor-pointer"
          aria-label="Matches"
        >
          <Heart className="w-5 h-5 stroke-[2]" />
          <span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 bg-gray-400 rounded-full"></span>
        </button>

        {/* Messages / Chat (Active Red Tab in Mockup) */}
        <button
          onClick={() => onNavigateTab && onNavigateTab('messages')}
          className="p-2 relative text-[#EA4358] transition-colors cursor-pointer"
          aria-label="Messages"
        >
          <span className="absolute -top-2 inset-x-0 mx-auto w-6 h-0.5 bg-[#EA4358] rounded-full"></span>
          <div className="w-6 h-6 rounded-md bg-[#EA4358] flex items-center justify-center text-white shadow-2xs">
            <MessageSquare className="w-3.5 h-3.5 fill-white stroke-none" />
          </div>
        </button>

        {/* Profile */}
        <button
          onClick={() => onNavigateTab && onNavigateTab('profile')}
          className="p-2 text-gray-400 hover:text-gray-600 transition-colors cursor-pointer"
          aria-label="Profile"
        >
          <User className="w-5 h-5 stroke-[2]" />
        </button>
      </div>

      {/* 5. iOS Home Indicator Bar */}
      <div className="pb-2 pt-1 flex justify-center shrink-0 safe-bottom">
        <div className="w-28 sm:w-32 h-1 bg-black/80 rounded-full"></div>
      </div>

      {/* Date Picker Modal */}
      <AnimatePresence>
        {isDatePickerOpen && (
          <div className="fixed inset-0 z-50 bg-black/40 backdrop-blur-xs flex items-end sm:items-center justify-center p-0 sm:p-4">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 30 }}
              className="w-full max-w-[300px] sm:max-w-xs bg-white rounded-t-3xl sm:rounded-3xl p-4 sm:p-5 shadow-2xl space-y-3 sm:space-y-4 mx-auto"
            >
              <div className="flex items-center justify-between border-b border-gray-100 pb-2">
                <h3 className="font-bold text-sm text-gray-900 flex items-center gap-1.5">
                  <CalendarIcon className="w-4 h-4 text-[#6366F1]" />
                  <span>Select Date</span>
                </h3>
                <button
                  onClick={() => setIsDatePickerOpen(false)}
                  className="text-xs font-bold text-[#EA4358] px-2 py-1 cursor-pointer"
                >
                  Done
                </button>
              </div>

              <div className="grid grid-cols-2 gap-2">
                {dateOptions.map((opt) => (
                  <button
                    key={opt}
                    onClick={() => {
                      setDateFormatted(opt);
                      setIsDatePickerOpen(false);
                    }}
                    className={`py-2 px-2.5 rounded-xl text-xs font-bold text-center border transition-all cursor-pointer ${
                      dateFormatted === opt
                        ? 'border-[#6366F1] bg-[#6366F1]/10 text-[#6366F1]'
                        : 'border-gray-200 bg-gray-50 text-gray-700 hover:bg-gray-100'
                    }`}
                  >
                    {opt}
                  </button>
                ))}
              </div>

              <div className="pt-1">
                <input
                  type="text"
                  value={dateFormatted}
                  onChange={(e) => setDateFormatted(e.target.value)}
                  placeholder="Or enter custom date..."
                  className="w-full px-3 py-2 bg-gray-50 rounded-xl text-xs border border-gray-200 font-semibold text-gray-800 focus:outline-none focus:border-[#6366F1]"
                />
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Time Picker Modal */}
      <AnimatePresence>
        {isTimePickerOpen && (
          <div className="fixed inset-0 z-50 bg-black/40 backdrop-blur-xs flex items-end sm:items-center justify-center p-0 sm:p-4">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 30 }}
              className="w-full max-w-[300px] sm:max-w-xs bg-white rounded-t-3xl sm:rounded-3xl p-4 sm:p-5 shadow-2xl space-y-3 sm:space-y-4 mx-auto"
            >
              <div className="flex items-center justify-between border-b border-gray-100 pb-2">
                <h3 className="font-bold text-sm text-gray-900 flex items-center gap-1.5">
                  <Clock className="w-4 h-4 text-[#6366F1]" />
                  <span>Select Time</span>
                </h3>
                <button
                  onClick={() => setIsTimePickerOpen(false)}
                  className="text-xs font-bold text-[#EA4358] px-2 py-1 cursor-pointer"
                >
                  Done
                </button>
              </div>

              <div className="grid grid-cols-3 gap-1.5 sm:gap-2">
                {timeOptions.map((opt) => (
                  <button
                    key={opt}
                    onClick={() => {
                      setTimeFormatted(opt);
                      setIsTimePickerOpen(false);
                    }}
                    className={`py-2 px-1.5 sm:px-2 rounded-xl text-[11px] sm:text-xs font-bold text-center border transition-all cursor-pointer ${
                      timeFormatted === opt
                        ? 'border-[#6366F1] bg-[#6366F1]/10 text-[#6366F1]'
                        : 'border-gray-200 bg-gray-50 text-gray-700 hover:bg-gray-100'
                    }`}
                  >
                    {opt}
                  </button>
                ))}
              </div>

              <div className="pt-1">
                <input
                  type="text"
                  value={timeFormatted}
                  onChange={(e) => setTimeFormatted(e.target.value)}
                  placeholder="Or enter custom time..."
                  className="w-full px-3 py-2 bg-gray-50 rounded-xl text-xs border border-gray-200 font-semibold text-gray-800 focus:outline-none focus:border-[#6366F1]"
                />
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Date Filter & Preferences Modal */}
      <AnimatePresence>
        {isFilterModalOpen && (
          <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="w-full max-w-xs bg-white rounded-3xl p-5 shadow-2xl space-y-4 text-left"
            >
              <div className="flex items-center justify-between border-b border-gray-100 pb-3">
                <h3 className="font-bold text-sm text-gray-900 flex items-center gap-1.5">
                  <SlidersHorizontal className="w-4 h-4 text-[#EA4358]" />
                  <span>Date Preferences</span>
                </h3>
                <button
                  onClick={() => setIsFilterModalOpen(false)}
                  className="text-xs font-bold text-[#EA4358] px-2 py-1 hover:bg-rose-50 rounded-lg cursor-pointer"
                >
                  Done
                </button>
              </div>

              <div className="space-y-3 text-xs text-gray-600">
                <div>
                  <span className="font-bold text-gray-800 block mb-1.5">Date Atmosphere</span>
                  <div className="flex flex-wrap gap-1.5">
                    {['Cozy & Intimate', 'Lively & Upbeat', 'Outdoor Patio', 'Fine Dining'].map((tag) => (
                      <button
                        key={tag}
                        type="button"
                        onClick={() => setSelectedAtmosphere(tag)}
                        className={`px-2.5 py-1 rounded-lg font-semibold border cursor-pointer transition-colors ${
                          selectedAtmosphere === tag
                            ? 'border-[#EA4358] bg-rose-50 text-[#EA4358]'
                            : 'border-gray-200 bg-gray-50 text-gray-600 hover:bg-gray-100'
                        }`}
                      >
                        {tag}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <span className="font-bold text-gray-800 block mb-1.5">Budget Preference</span>
                  <div className="flex gap-2">
                    {['$', '$$', '$$$', '$$$$'].map((b) => (
                      <button
                        key={b}
                        type="button"
                        onClick={() => setSelectedBudget(b)}
                        className={`flex-1 py-1.5 text-center rounded-lg font-bold border cursor-pointer transition-colors ${
                          selectedBudget === b
                            ? 'border-[#EA4358] bg-rose-50 text-[#EA4358]'
                            : 'border-gray-200 bg-gray-50 text-gray-600 hover:bg-gray-100'
                        }`}
                      >
                        {b}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};
