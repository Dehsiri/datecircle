import React, { useState } from 'react';
import { useDating } from '../../context/DatingContext';
import { MessageSquare, Search, Heart, Sparkles } from 'lucide-react';
import { formatTime } from '../../lib/utils';

interface ConversationListProps {
  selectedConversationId?: string | null;
}

export const ConversationList: React.FC<ConversationListProps> = ({ selectedConversationId }) => {
  const { conversations, matches, openChat, setActiveTab } = useDating();
  const [searchTerm, setSearchTerm] = useState('');

  const filteredConversations = conversations.filter((c) =>
    c.otherUser.fullName.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="flex flex-col h-full bg-white overflow-y-auto text-left no-scrollbar">
      {/* Header */}
      <div className="p-3.5 sm:p-4 border-b border-gray-100 sticky top-0 bg-white/95 backdrop-blur-md z-10 shrink-0">
        <h1 className="text-xl sm:text-2xl font-extrabold text-slate-midnight tracking-tight mb-2.5 sm:mb-3">
          Messages
        </h1>

        {/* Search Bar */}
        <div className="relative">
          <Search className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search matches or chats..."
            className="w-full bg-gray-100/80 rounded-xl pl-10 pr-4 py-2 sm:py-2.5 text-xs text-slate-midnight outline-none focus:ring-2 focus:ring-rose-primary/20 placeholder:text-gray-400"
          />
        </div>
      </div>

      {/* Top New Matches Carousel */}
      {matches.length > 0 && (
        <div className="p-3 sm:p-4 border-b border-gray-100 shrink-0">
          <div className="flex items-center gap-1.5 mb-2.5 sm:mb-3">
            <Sparkles className="w-4 h-4 text-rose-primary" />
            <h3 className="text-xs font-bold text-slate-midnight uppercase tracking-wider">
              New Matches ({matches.length})
            </h3>
          </div>

          <div className="flex gap-3 sm:gap-4 overflow-x-auto no-scrollbar pb-1">
            {matches.map((match) => (
              <button
                key={match.id}
                onClick={() => openChat(`conv-${match.id}`)}
                className="flex flex-col items-center gap-1 sm:gap-1.5 shrink-0 group focus:outline-none cursor-pointer"
              >
                <div className="w-13 h-13 sm:w-15 sm:h-15 rounded-full p-0.5 border-2 border-rose-primary group-hover:scale-105 transition-all shadow-xs relative">
                  <img
                    src={match.otherUser.avatarUrl}
                    alt={match.otherUser.fullName}
                    className="w-full h-full rounded-full object-cover"
                  />
                  <div className="absolute bottom-0 right-0 w-3.5 h-3.5 rounded-full bg-rose-primary text-white flex items-center justify-center text-[8px] border border-white">
                    ❤️
                  </div>
                </div>
                <span className="text-[10px] sm:text-[11px] font-bold text-slate-midnight truncate max-w-[56px] sm:max-w-[60px]">
                  {match.otherUser.fullName.split(' ')[0]}
                </span>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Conversations Stream */}
      <div className="flex-1 overflow-y-auto divide-y divide-gray-50 no-scrollbar">
        {filteredConversations.length === 0 ? (
          <div className="p-6 sm:p-8 text-center my-auto">
            <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-rose-light text-rose-primary mx-auto mb-3 flex items-center justify-center">
              <MessageSquare className="w-7 h-7 sm:w-8 sm:h-8" />
            </div>
            <h4 className="text-sm font-bold text-slate-midnight mb-1">
              No conversations yet
            </h4>
            <p className="text-xs text-gray-500 max-w-xs mx-auto mb-4 leading-relaxed">
              When you match with someone, they will appear here so you can start chatting and plan your first date!
            </p>
            <button
              onClick={() => setActiveTab('discover')}
              className="text-xs font-bold text-rose-primary hover:underline cursor-pointer"
            >
              Go to Discover →
            </button>
          </div>
        ) : (
          filteredConversations.map((conv) => {
            const isSelected = selectedConversationId === conv.id;
            return (
              <div
                key={conv.id}
                onClick={() => openChat(conv.id)}
                className={`p-3 sm:p-4 flex items-center gap-2.5 sm:gap-3 cursor-pointer transition-colors ${
                  isSelected
                    ? 'bg-rose-50/70 border-l-4 border-rose-primary'
                    : 'hover:bg-gray-50/80'
                }`}
              >
                <div className="relative shrink-0">
                  <img
                    src={conv.otherUser.avatarUrl}
                    alt={conv.otherUser.fullName}
                    className="w-11 h-11 sm:w-13 sm:h-13 rounded-full object-cover border border-gray-100 shadow-xs"
                  />
                  <span className="absolute bottom-0 right-0 w-2.5 h-2.5 sm:w-3 sm:h-3 bg-emerald-500 border-2 border-white rounded-full"></span>
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between mb-0.5 sm:mb-1">
                    <h4 className="text-xs sm:text-sm font-bold text-slate-midnight truncate">
                      {conv.otherUser.fullName}
                    </h4>
                    <span className="text-[10px] text-gray-400 font-medium shrink-0 ml-2">
                      {conv.lastMessageAt ? formatTime(conv.lastMessageAt) : 'New'}
                    </span>
                  </div>
                  <p className="text-xs text-gray-500 truncate font-normal">
                    {conv.lastMessage || 'Say hello and plan a date!'}
                  </p>
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
};
