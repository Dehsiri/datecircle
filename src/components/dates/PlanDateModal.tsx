import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { UserProfile, DateVibe } from '../../types';
import { ChevronLeft, SlidersHorizontal, Utensils, Coffee, Film, Check } from 'lucide-react';
import { Button } from '../ui/Button';
import { assetUrl } from '../../lib/utils';

interface PlanDateModalProps {
  partner: UserProfile | null;
  conversationId: string;
  isOpen: boolean;
  onClose: () => void;
  onSendInvite: (inviteData: {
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
  currentUserId: string;
}

export const PlanDateModal: React.FC<PlanDateModalProps> = ({
  partner,
  conversationId,
  isOpen,
  onClose,
  onSendInvite,
  currentUserId,
}) => {
  const [selectedVibe, setSelectedVibe] = useState<DateVibe>('Restaurant');
  const [dateFormatted, setDateFormatted] = useState<string>('Sat, Aug 26');
  const [timeFormatted, setTimeFormatted] = useState<string>('6:30 PM');
  const [note, setNote] = useState<string>(
    'Excited to finally meet — I know a great spot near Delta Mall!'
  );
  const [isSent, setIsSent] = useState(false);
  const [showQuickPicks, setShowQuickPicks] = useState(false);

  if (!isOpen || !partner) return null;

  const handleSend = () => {
    onSendInvite({
      conversationId,
      senderId: currentUserId,
      receiverId: partner.id,
      partnerName: partner.fullName,
      partnerAge: partner.age,
      dateFormatted,
      timeFormatted,
      vibe: selectedVibe,
      note: note.replace(/^“|”$/g, '').trim() || undefined,
    });
    setIsSent(true);
    setTimeout(() => {
      setIsSent(false);
      onClose();
    }, 1400);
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

  const quickDates = ['Sat, Aug 26', 'Sun, Aug 27', 'Fri, Sep 1', 'Sat, Sep 2'];
  const quickTimes = ['5:00 PM', '6:30 PM', '7:30 PM', '8:00 PM'];

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-3 sm:p-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          className="bg-white w-full max-w-sm rounded-3xl sm:rounded-4xl p-4 sm:p-6 shadow-modal relative overflow-hidden flex flex-col max-h-[90dvh]"
        >
          {/* Top Navigation Bar */}
          <div className="flex items-center justify-between pb-2.5 sm:pb-3 border-b border-gray-100 shrink-0">
            <button
              onClick={onClose}
              className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl border border-gray-200 bg-white flex items-center justify-center text-gray-800 hover:bg-gray-50 active:scale-95 transition-all cursor-pointer shadow-2xs shrink-0"
              aria-label="Back"
            >
              <ChevronLeft className="w-5 h-5 stroke-[2.5]" />
            </button>

            <h2 className="text-lg sm:text-xl font-extrabold text-[#1A1D28] tracking-tight">
              Plan a Date
            </h2>

            <button
              type="button"
              onClick={() => setShowQuickPicks((prev) => !prev)}
              className={`w-9 h-9 sm:w-10 sm:h-10 rounded-xl border flex items-center justify-center transition-all cursor-pointer shadow-2xs shrink-0 active:scale-95 ${
                showQuickPicks
                  ? 'border-[#EA4358] bg-rose-50 text-[#EA4358]'
                  : 'border-gray-200 bg-white text-[#EA4358] hover:bg-rose-50/50'
              }`}
              aria-label="Quick date options"
              title="Quick date & time picks"
            >
              <SlidersHorizontal className="w-4 h-4 stroke-[2.2]" />
            </button>
          </div>

          <div className="overflow-y-auto flex-1 py-3 space-y-3.5 sm:space-y-4 text-left no-scrollbar">
            {/* Partner Header Banner */}
            <div className="bg-[#FDF2F4] rounded-2xl p-3.5 flex items-center gap-3.5 shadow-2xs">
              <img
                src={partner.avatarUrl || assetUrl('/assets/abimbola-ayo.jpg')}
                alt={partner.fullName}
                className="w-11 h-11 rounded-full object-cover shadow-2xs border border-white/80 shrink-0"
              />
              <div>
                <p className="text-[12px] text-gray-500 font-normal leading-tight">
                  Planning a date with
                </p>
                <h3 className="text-sm font-bold text-[#1A1D28] tracking-tight mt-0.5">
                  {partner.fullName || 'Abimbola Ayo'}, {partner.age || 24}
                </h3>
              </div>
            </div>

            {showQuickPicks && (
              <div className="bg-gray-50 border border-gray-200/80 rounded-2xl p-3 space-y-2">
                <div className="text-[10px] font-bold text-gray-500 uppercase tracking-wider">Quick Picks</div>
                <div className="flex flex-wrap gap-1.5">
                  {quickDates.map((d) => (
                    <button
                      key={d}
                      type="button"
                      onClick={() => setDateFormatted(d)}
                      className={`px-2 py-1 rounded-lg text-[11px] font-semibold border cursor-pointer ${
                        dateFormatted === d
                          ? 'bg-[#EA4358] text-white border-[#EA4358]'
                          : 'bg-white text-gray-700 border-gray-200'
                      }`}
                    >
                      {d}
                    </button>
                  ))}
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {quickTimes.map((t) => (
                    <button
                      key={t}
                      type="button"
                      onClick={() => setTimeFormatted(t)}
                      className={`px-2 py-1 rounded-lg text-[11px] font-semibold border cursor-pointer ${
                        timeFormatted === t
                          ? 'bg-[#6366F1] text-white border-[#6366F1]'
                          : 'bg-white text-gray-700 border-gray-200'
                      }`}
                    >
                      {t}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Section: WHEN */}
            <div>
              <span className="text-xs font-bold text-[#1A1D28] tracking-wider uppercase block mb-2">
                WHEN
              </span>
              <div className="grid grid-cols-2 gap-3">
                {/* Date Box */}
                <div className="border border-gray-200/90 rounded-2xl p-3.5 bg-[#F8F9FA]">
                  <div className="text-[10px] text-[#6366F1] font-bold tracking-wider mb-1 uppercase">
                    DATE
                  </div>
                  <input
                    type="text"
                    value={dateFormatted}
                    onChange={(e) => setDateFormatted(e.target.value)}
                    className="w-full bg-transparent font-extrabold text-[#1A1D28] text-sm outline-none"
                  />
                </div>

                {/* Time Box */}
                <div className="border border-gray-200/90 rounded-2xl p-3.5 bg-[#F8F9FA]">
                  <div className="text-[10px] text-[#6366F1] font-bold tracking-wider mb-1 uppercase">
                    TIME
                  </div>
                  <input
                    type="text"
                    value={timeFormatted}
                    onChange={(e) => setTimeFormatted(e.target.value)}
                    className="w-full bg-transparent font-extrabold text-[#1A1D28] text-sm outline-none"
                  />
                </div>
              </div>
            </div>

            {/* Section: PICK A VIBE */}
            <div>
              <span className="text-xs font-bold text-[#1A1D28] tracking-wider uppercase block mb-2">
                PICK A VIBE
              </span>
              <div className="grid grid-cols-3 gap-2.5">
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
                      <div
                        className={`w-12 h-12 rounded-full flex items-center justify-center mb-1.5 transition-all ${
                          isSelected
                            ? 'bg-[#EA4358] text-white shadow-xs'
                            : 'bg-[#C8CDD5] text-[#555E6C]'
                        }`}
                      >
                        <Icon className="w-5 h-5 stroke-[2.2]" />
                      </div>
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
                  className="w-full bg-transparent text-xs text-[#4B5563] outline-none resize-none leading-relaxed placeholder:text-gray-400 font-medium"
                />
              </div>
            </div>
          </div>

          {/* Bottom Action Area */}
          <div className="pt-3 border-t border-gray-100 space-y-2 text-center">
            <Button
              onClick={handleSend}
              fullWidth
              size="lg"
              disabled={isSent}
              className={`rounded-2xl py-4 font-bold text-sm text-white shadow-md shadow-rose-500/25 transition-all ${
                isSent
                  ? 'bg-emerald-600 hover:bg-emerald-700'
                  : 'bg-[#EA4358] hover:bg-[#D42A42]'
              }`}
            >
              {isSent ? '✓ Date Invite Sent!' : 'Send Date Invite'}
            </Button>

            <p className="text-[12px] text-gray-500 font-medium">
              {partner.fullName.split(' ')[0] || 'Abimbola'} will confirm the time and place
            </p>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
