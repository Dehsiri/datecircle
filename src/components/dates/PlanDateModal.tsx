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
            <div className="bg-rose-light border border-rose-100 rounded-2xl p-3.5 flex items-center gap-3">
              <img
                src={partner.avatarUrl}
                alt={partner.fullName}
                className="w-11 h-11 rounded-full object-cover border-2 border-white shadow-xs"
              />
              <div>
                <p className="text-[11px] text-gray-500 font-medium">
                  Planning a date with
                </p>
                <h3 className="text-sm font-bold text-slate-midnight">
                  {partner.fullName}, {partner.age}
                </h3>
              </div>
            </div>

            {/* Section: WHEN */}
            <div>
              <span className="text-[11px] font-extrabold text-slate-midnight tracking-wider uppercase block mb-2">
                WHEN
              </span>
              <div className="grid grid-cols-2 gap-3">
                {/* Date Box */}
                <div className="border border-gray-200 rounded-2xl p-3.5 bg-gray-50/50 hover:border-rose-primary/50 transition-colors">
                  <div className="flex items-center justify-between text-[10px] text-gray-400 font-bold tracking-wider mb-1">
                    <span>DATE</span>
                    <Calendar className="w-3.5 h-3.5 text-gray-400" />
                  </div>
                  <input
                    type="text"
                    value={dateFormatted}
                    onChange={(e) => setDateFormatted(e.target.value)}
                    className="w-full bg-transparent font-bold text-slate-midnight text-sm outline-none"
                  />
                </div>

                {/* Time Box */}
                <div className="border border-gray-200 rounded-2xl p-3.5 bg-gray-50/50 hover:border-rose-primary/50 transition-colors">
                  <div className="flex items-center justify-between text-[10px] text-gray-400 font-bold tracking-wider mb-1">
                    <span>TIME</span>
                    <Clock className="w-3.5 h-3.5 text-gray-400" />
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
              <span className="text-[11px] font-extrabold text-slate-midnight tracking-wider uppercase block mb-2">
                PICK A VIBE
              </span>
              <div className="grid grid-cols-3 gap-2.5">
                {vibes.map((v) => {
                  const isSelected = selectedVibe === v.id;
                  const Icon = v.icon;
                  return (
                    <button
                      key={v.id}
                      onClick={() => setSelectedVibe(v.id)}
                      className={`flex flex-col items-center justify-center p-3 rounded-2xl border transition-all active:scale-95 ${
                        isSelected
                          ? 'border-rose-primary bg-rose-light/70 shadow-xs'
                          : 'border-gray-200 bg-gray-50/60 hover:bg-gray-100/60'
                      }`}
                    >
                      <div
                        className={`w-10 h-10 rounded-full flex items-center justify-center mb-1.5 transition-colors ${
                          isSelected
                            ? 'bg-rose-primary text-white'
                            : 'bg-gray-200 text-gray-500'
                        }`}
                      >
                        <Icon className="w-5 h-5" />
                      </div>
                      <span
                        className={`text-xs font-semibold ${
                          isSelected ? 'text-rose-primary' : 'text-gray-600'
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
              <span className="text-[11px] font-extrabold text-slate-midnight tracking-wider uppercase block mb-2">
                NOTE (OPTIONAL)
              </span>
              <div className="border border-gray-200 rounded-2xl p-3.5 bg-gray-50/50 focus-within:border-rose-primary focus-within:bg-white transition-colors">
                <textarea
                  rows={2}
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  placeholder="Excited to finally meet- I know a great spot near Delta Mall..."
                  className="w-full bg-transparent text-xs text-slate-midnight outline-none resize-none leading-relaxed placeholder:text-gray-400 font-medium"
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
              className="bg-rose-primary hover:bg-rose-dark text-white rounded-2xl py-4 font-semibold text-sm shadow-md"
            >
              {isSent ? '✓ Invite Sent!' : 'Send Date Invite'}
            </Button>

            <p className="text-[11px] text-gray-500 font-medium">
              {partner.fullName} will confirm the time and place
            </p>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
