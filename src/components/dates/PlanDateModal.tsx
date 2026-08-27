import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { UserProfile, DateVibe } from '../../types';
import { ArrowLeft, SlidersHorizontal, Utensils, Coffee, Film, Calendar, Clock } from 'lucide-react';
import { Button } from '../ui/Button';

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
    'Excited to finally meet- I know a great spot near Delta Mall...'
  );
  const [isSent, setIsSent] = useState(false);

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
      note: note.trim() || undefined,
    });
    setIsSent(true);
    setTimeout(() => {
      setIsSent(false);
      onClose();
    }, 1200);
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
    <AnimatePresence>
      <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          className="bg-white w-full max-w-sm rounded-4xl p-6 shadow-modal relative overflow-hidden flex flex-col max-h-[92vh]"
        >
          {/* Top Navigation Bar */}
          <div className="flex items-center justify-between pb-4 border-b border-gray-50">
            <button
              onClick={onClose}
              className="w-10 h-10 rounded-xl border border-gray-200 flex items-center justify-center text-gray-700 hover:bg-gray-50 active:scale-95 transition-all"
              aria-label="Back"
            >
              <ArrowLeft className="w-5 h-5" />
            </button>

            <h2 className="text-xl font-bold text-slate-midnight tracking-tight">
              Plan a Date
            </h2>

            <button
              className="w-10 h-10 rounded-xl border border-gray-200 flex items-center justify-center text-rose-primary hover:bg-rose-50 active:scale-95 transition-all"
              aria-label="Filter"
            >
              <SlidersHorizontal className="w-4 h-4" />
            </button>
          </div>

          <div className="overflow-y-auto flex-1 py-4 space-y-5 text-left no-scrollbar">
            {/* Partner Header Banner */}
            <div className="bg-[#FDF2F4] rounded-2xl p-3.5 flex items-center gap-3">
              <img
                src={partner.avatarUrl || '/assets/abimbola-ayo.jpg'}
                alt={partner.fullName}
                className="w-10 h-10 rounded-full object-cover"
              />
              <div>
                <p className="text-[12px] text-gray-500 font-normal">
                  Planing a date with
                </p>
                <h3 className="text-sm font-bold text-slate-midnight">
                  {partner.fullName || 'Abimbola Ayo'}, {partner.age || 24}
                </h3>
              </div>
            </div>

            {/* Section: WHEN */}
            <div>
              <span className="text-xs font-bold text-slate-midnight tracking-wider uppercase block mb-2">
                WHEN
              </span>
              <div className="grid grid-cols-2 gap-3">
                {/* Date Box */}
                <div className="border border-gray-200 rounded-2xl p-3.5 bg-[#F8F9FA]">
                  <div className="text-[10px] text-[#6366F1] font-bold tracking-wider mb-1">
                    DATE
                  </div>
                  <input
                    type="text"
                    value={dateFormatted}
                    onChange={(e) => setDateFormatted(e.target.value)}
                    className="w-full bg-transparent font-bold text-slate-midnight text-sm outline-none"
                  />
                </div>

                {/* Time Box */}
                <div className="border border-gray-200 rounded-2xl p-3.5 bg-[#F8F9FA]">
                  <div className="text-[10px] text-[#6366F1] font-bold tracking-wider mb-1">
                    TIME
                  </div>
                  <input
                    type="text"
                    value={timeFormatted}
                    onChange={(e) => setTimeFormatted(e.target.value)}
                    className="w-full bg-transparent font-bold text-slate-midnight text-sm outline-none"
                  />
                </div>
              </div>
            </div>

            {/* Section: PICK A VIBE */}
            <div>
              <span className="text-xs font-bold text-slate-midnight tracking-wider uppercase block mb-2">
                PICK A VIBE
              </span>
              <div className="grid grid-cols-3 gap-2.5">
                {/* Restaurant */}
                <button
                  onClick={() => setSelectedVibe('Restaurant')}
                  className={`flex flex-col items-center justify-center p-3 rounded-2xl border transition-all ${
                    selectedVibe === 'Restaurant'
                      ? 'border-2 border-[#E53950] bg-rose-50/70 shadow-xs'
                      : 'border border-gray-200 bg-[#F3F4F6]'
                  }`}
                >
                  <div
                    className={`w-12 h-12 rounded-full flex items-center justify-center mb-1.5 ${
                      selectedVibe === 'Restaurant'
                        ? 'bg-[#E53950] text-white'
                        : 'bg-gray-300 text-gray-500'
                    }`}
                  >
                    <Utensils className="w-5 h-5" />
                  </div>
                  <span
                    className={`text-xs font-bold ${
                      selectedVibe === 'Restaurant' ? 'text-[#E53950]' : 'text-gray-600'
                    }`}
                  >
                    Resraurant
                  </span>
                </button>

                {/* Coffee */}
                <button
                  onClick={() => setSelectedVibe('Coffee')}
                  className={`flex flex-col items-center justify-center p-3 rounded-2xl border transition-all ${
                    selectedVibe === 'Coffee'
                      ? 'border-2 border-[#E53950] bg-rose-50/70 shadow-xs'
                      : 'border border-gray-200 bg-[#F3F4F6]'
                  }`}
                >
                  <div
                    className={`w-12 h-12 rounded-full flex items-center justify-center mb-1.5 ${
                      selectedVibe === 'Coffee'
                        ? 'bg-[#E53950] text-white'
                        : 'bg-gray-300 text-gray-500'
                    }`}
                  >
                    <Coffee className="w-5 h-5" />
                  </div>
                  <span
                    className={`text-xs font-bold ${
                      selectedVibe === 'Coffee' ? 'text-[#E53950]' : 'text-gray-600'
                    }`}
                  >
                    Cofee
                  </span>
                </button>

                {/* Cinema */}
                <button
                  onClick={() => setSelectedVibe('Cinema')}
                  className={`flex flex-col items-center justify-center p-3 rounded-2xl border transition-all ${
                    selectedVibe === 'Cinema'
                      ? 'border-2 border-[#E53950] bg-rose-50/70 shadow-xs'
                      : 'border border-gray-200 bg-[#F3F4F6]'
                  }`}
                >
                  <div
                    className={`w-12 h-12 rounded-full flex items-center justify-center mb-1.5 ${
                      selectedVibe === 'Cinema'
                        ? 'bg-[#E53950] text-white'
                        : 'bg-gray-300 text-gray-500'
                    }`}
                  >
                    <Film className="w-5 h-5" />
                  </div>
                  <span
                    className={`text-xs font-bold ${
                      selectedVibe === 'Cinema' ? 'text-[#E53950]' : 'text-gray-600'
                    }`}
                  >
                    Cinema
                  </span>
                </button>
              </div>
            </div>

            {/* Section: NOTE (OPTTIONAL) */}
            <div>
              <span className="text-xs font-bold text-slate-midnight tracking-wider uppercase block mb-2">
                NOTE (OPTTIONAL)
              </span>
              <div className="border border-gray-200 rounded-2xl p-3.5 bg-[#F3F4F6]">
                <textarea
                  rows={2}
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  placeholder="“Excited to fianlly meet- I know a great spot near Delta Mall....”"
                  className="w-full bg-transparent text-xs text-[#4B5563] outline-none resize-none leading-relaxed placeholder:text-gray-500 font-medium"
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
              className="bg-[#E53950] hover:bg-[#D42A42] text-white rounded-2xl py-4 font-semibold text-sm shadow-md"
            >
              {isSent ? '✓ Invite Sent!' : 'Send Date Invite'}
            </Button>

            <p className="text-xs text-gray-500 font-medium">
              {partner.fullName || 'Abimbola'} will confirm the time and place
            </p>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
