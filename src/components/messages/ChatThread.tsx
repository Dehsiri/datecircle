import React, { useState, useRef, useEffect } from 'react';
import { useDating } from '../../context/DatingContext';
import { useAuth } from '../../context/AuthContext';
import { ArrowLeft, Send, Calendar, Phone, MoreVertical, ShieldAlert, Ban, Flag } from 'lucide-react';
import { DateInviteCard } from '../dates/DateInviteCard';
import { PlanDateModal } from '../dates/PlanDateModal';
import { FlaggedChatScreen } from '../safety/FlaggedChatScreen';
import { BlockedScreen } from '../safety/BlockedScreen';
import { ReportModal } from '../safety/ReportModal';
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
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isReportModalOpen, setIsReportModalOpen] = useState(false);
  const [isSafetyViewActive, setIsSafetyViewActive] = useState(false);
  const [isBlockedState, setIsBlockedState] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, dateInvites]);

  if (!activeConversation) return null;

  const partner = activeConversation.otherUser;

  // 1. If conversation is blocked, show BlockedScreen
  if (isBlockedState) {
    return (
      <BlockedScreen
        partner={partner}
        onDone={() => {
          setIsBlockedState(false);
          closeChat();
        }}
        onReport={() => setIsReportModalOpen(true)}
      />
    );
  }

  // 2. If safety review is triggered, show FlaggedChatScreen
  if (isSafetyViewActive) {
    return (
      <FlaggedChatScreen
        partner={partner}
        onBack={() => setIsSafetyViewActive(false)}
        onBlock={() => setIsBlockedState(true)}
        onDismiss={() => setIsSafetyViewActive(false)}
        onReport={() => setIsReportModalOpen(true)}
      />
    );
  }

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

        {/* Right Header Actions with Integrated "Plan Date" and Safety Menu */}
        <div className="flex items-center gap-1.5 relative">
          <button
            onClick={() => setIsPlanDateOpen(true)}
            className="flex items-center gap-1 bg-rose-light hover:bg-rose-blush text-rose-primary font-bold text-xs px-3 py-1.5 rounded-xl transition-all shadow-xs active:scale-95"
            aria-label="Plan a Date"
          >
            <Calendar className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Plan Date</span>
          </button>

          <button
            onClick={() => setIsSafetyViewActive(true)}
            className="p-2 text-rose-primary hover:bg-rose-50 rounded-full transition-colors"
            title="Safety & Review"
          >
            <ShieldAlert className="w-4 h-4" />
          </button>

          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="p-2 text-gray-400 hover:text-gray-600 rounded-full hover:bg-gray-50"
            aria-label="More options"
          >
            <MoreVertical className="w-4 h-4" />
          </button>

          {/* More Options Dropdown */}
          {isMenuOpen && (
            <div className="absolute right-0 top-11 w-48 bg-white rounded-2xl shadow-xl border border-gray-100 py-1.5 z-30 text-left">
              <button
                onClick={() => {
                  setIsMenuOpen(false);
                  setIsSafetyViewActive(true);
                }}
                className="w-full px-4 py-2.5 text-xs text-amber-700 hover:bg-amber-50/80 font-medium flex items-center gap-2.5"
              >
                <ShieldAlert className="w-3.5 h-3.5" />
                <span>Flagged Message Review</span>
              </button>
              <button
                onClick={() => {
                  setIsMenuOpen(false);
                  setIsReportModalOpen(true);
                }}
                className="w-full px-4 py-2.5 text-xs text-gray-700 hover:bg-gray-50 font-medium flex items-center gap-2.5"
              >
                <Flag className="w-3.5 h-3.5 text-[#EA4358]" />
                <span>Report Conversation</span>
              </button>
              <button
                onClick={() => {
                  setIsMenuOpen(false);
                  setIsBlockedState(true);
                }}
                className="w-full px-4 py-2.5 text-xs text-rose-primary hover:bg-rose-50 font-medium flex items-center gap-2.5 border-t border-gray-100"
              >
                <Ban className="w-3.5 h-3.5" />
                <span>Block {partner.fullName.split(' ')[0]}</span>
              </button>
            </div>
          )}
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

      {/* Report Modal */}
      <ReportModal
        isOpen={isReportModalOpen}
        onClose={() => setIsReportModalOpen(false)}
        targetName={partner.fullName}
      />
    </div>
  );
};
