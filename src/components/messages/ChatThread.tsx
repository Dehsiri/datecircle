import React, { useState, useRef, useEffect } from 'react';
import { useDating } from '../../context/DatingContext';
import { useAuth } from '../../context/AuthContext';
import { ArrowLeft, Send, Calendar, Phone, Video, MoreVertical } from 'lucide-react';
import { DateInviteCard } from '../dates/DateInviteCard';
import { PlanDateModal } from '../dates/PlanDateModal';
import { formatTime } from '../../lib/utils';

export const ChatThread: React.FC = () => {
  const {
    activeConversation,
    closeChat,
    messages,
    sendMessage,
    dateInvites,
    createDateInvite,
    updateDateInviteStatus,
  } = useDating();
  const { user } = useAuth();

  const [inputMessage, setInputMessage] = useState('');
  const [isPlanDateOpen, setIsPlanDateOpen] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, dateInvites]);

  if (!activeConversation) return null;

  const partner = activeConversation.otherUser;

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputMessage.trim()) return;
    sendMessage(inputMessage);
    setInputMessage('');
  };

  return (
    <div className="flex flex-col h-full bg-white relative">
      {/* Chat Header */}
      <div className="flex items-center justify-between px-4 py-3 border-b border-gray-100 bg-white/90 backdrop-blur-md sticky top-0 z-20">
        <div className="flex items-center gap-3">
          <button
            onClick={closeChat}
            className="p-1.5 -ml-1.5 rounded-full hover:bg-gray-100 text-gray-600 transition-colors"
            aria-label="Back"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>

          <div className="relative">
            <img
              src={partner.avatarUrl}
              alt={partner.fullName}
              className="w-10 h-10 rounded-full object-cover border border-gray-100"
            />
            <span className="absolute bottom-0 right-0 w-3 h-3 bg-emerald-500 border-2 border-white rounded-full"></span>
          </div>

          <div className="text-left">
            <h3 className="text-sm font-bold text-slate-midnight flex items-center gap-1.5">
              {partner.fullName}
            </h3>
            <p className="text-[10px] text-gray-400 font-medium">Online</p>
          </div>
        </div>

        {/* Right Header Actions with Integrated "Plan Date" */}
        <div className="flex items-center gap-1.5">
          <button
            onClick={() => setIsPlanDateOpen(true)}
            className="flex items-center gap-1 bg-rose-light hover:bg-rose-blush text-rose-primary font-bold text-xs px-3 py-1.5 rounded-xl transition-all shadow-xs active:scale-95"
            aria-label="Plan a Date"
          >
            <Calendar className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Plan Date</span>
          </button>

          <button className="p-2 text-gray-400 hover:text-gray-600 rounded-full hover:bg-gray-50">
            <Phone className="w-4 h-4" />
          </button>

          <button className="p-2 text-gray-400 hover:text-gray-600 rounded-full hover:bg-gray-50">
            <MoreVertical className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Messages Stream */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-[#FAFAFA]">
        {/* Match Announcement Header Card */}
        <div className="bg-white border border-gray-100 rounded-3xl p-4 text-center max-w-xs mx-auto shadow-xs">
          <img
            src={partner.avatarUrl}
            alt={partner.fullName}
            className="w-16 h-16 rounded-full object-cover mx-auto mb-2 border-2 border-rose-primary/20"
          />
          <h4 className="text-sm font-bold text-slate-midnight">
            You matched with {partner.fullName}!
          </h4>
          <p className="text-[11px] text-gray-500 mt-1">
            {partner.occupation} • {partner.location}
          </p>
          <button
            onClick={() => setIsPlanDateOpen(true)}
            className="mt-3 text-xs font-bold text-rose-primary hover:underline block mx-auto"
          >
            ⚡ Tap here to Plan a Date
          </button>
        </div>

        {/* Messages & Date Invites */}
        {messages.map((msg) => {
          const isOwn = msg.senderId === user?.id;
          return (
            <div
              key={msg.id}
              className={`flex flex-col ${isOwn ? 'items-end' : 'items-start'}`}
            >
              <div
                className={`max-w-[78%] px-4 py-2.5 rounded-2xl text-xs sm:text-sm leading-relaxed ${
                  isOwn
                    ? 'bg-rose-primary text-white rounded-br-xs shadow-xs'
                    : 'bg-white border border-gray-200/80 text-slate-midnight rounded-bl-xs shadow-xs'
                }`}
              >
                {msg.text}
              </div>
              <span className="text-[10px] text-gray-400 mt-1 px-1">
                {formatTime(msg.createdAt)}
              </span>
            </div>
          );
        })}

        {/* Render Date Invites for this conversation */}
        {dateInvites.map((invite) => (
          <DateInviteCard
            key={invite.id}
            invite={invite}
            isSender={invite.senderId === user?.id}
            onAccept={() => updateDateInviteStatus(invite.id, 'accepted')}
            onDecline={() => updateDateInviteStatus(invite.id, 'declined')}
          />
        ))}

        <div ref={messagesEndRef} />
      </div>

      {/* Message Input Box */}
      <form
        onSubmit={handleSend}
        className="p-3 border-t border-gray-100 bg-white flex items-center gap-2"
      >
        <button
          type="button"
          onClick={() => setIsPlanDateOpen(true)}
          className="p-2.5 rounded-xl bg-rose-light text-rose-primary hover:bg-rose-blush transition-colors"
          title="Plan a Date"
        >
          <Calendar className="w-5 h-5" />
        </button>

        <input
          type="text"
          value={inputMessage}
          onChange={(e) => setInputMessage(e.target.value)}
          placeholder="Say something nice..."
          className="flex-1 bg-gray-100/80 border-none rounded-xl px-4 py-2.5 text-xs sm:text-sm text-slate-midnight placeholder:text-gray-400 outline-none focus:ring-2 focus:ring-rose-primary/20"
        />

        <button
          type="submit"
          disabled={!inputMessage.trim()}
          className="p-2.5 rounded-xl bg-rose-primary text-white hover:bg-rose-dark disabled:opacity-40 disabled:pointer-events-none transition-all shadow-xs active:scale-95"
          aria-label="Send message"
        >
          <Send className="w-5 h-5 -translate-x-0.5 translate-y-0.5" />
        </button>
      </form>

      {/* Plan Date Modal */}
      <PlanDateModal
        partner={partner}
        conversationId={activeConversation.id}
        isOpen={isPlanDateOpen}
        onClose={() => setIsPlanDateOpen(false)}
        onSendInvite={createDateInvite}
        currentUserId={user?.id || 'current-user-001'}
      />
    </div>
  );
};
