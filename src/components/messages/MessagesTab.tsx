import React from 'react';
import { useDating } from '../../context/DatingContext';
import { ConversationList } from './ConversationList';
import { ChatThread } from './ChatThread';
import { MessageSquare, Heart, Calendar, Sparkles } from 'lucide-react';
import { Button } from '../ui/Button';

export const MessagesTab: React.FC = () => {
  const { activeConversation, conversations, matches, openChat, setActiveTab } = useDating();

  return (
    <div className="flex-1 flex flex-col h-full bg-[#F8F9FA] overflow-hidden">
      {/* Mobile View (< md): Drill down */}
      <div className="md:hidden flex-1 flex flex-col h-full overflow-hidden">
        {activeConversation ? <ChatThread /> : <ConversationList />}
      </div>

      {/* Tablet / Laptop / Desktop View (>= md): Split-Screen Master-Detail Layout */}
      <div className="hidden md:flex flex-1 max-w-7xl mx-auto w-full p-4 lg:p-6 min-h-0">
        <div className="flex-1 flex w-full bg-white rounded-3xl border border-gray-200/80 shadow-sm overflow-hidden min-h-0">
          {/* Left Sidebar: Conversations & Matches */}
          <div className="w-80 lg:w-96 border-r border-gray-100 flex flex-col h-full shrink-0">
            <ConversationList selectedConversationId={activeConversation?.id} />
          </div>

          {/* Right Pane: Active Chat or Empty Desktop Selection State */}
          <div className="flex-1 flex flex-col h-full min-w-0 bg-[#FAFAFA]">
            {activeConversation ? (
              <ChatThread />
            ) : (
              <div className="flex-1 flex flex-col items-center justify-center p-8 text-center my-auto">
                <div className="w-20 h-20 rounded-full bg-rose-light text-rose-primary flex items-center justify-center mb-4 shadow-sm">
                  <MessageSquare className="w-10 h-10 stroke-[2]" />
                </div>
                <h3 className="text-xl font-bold text-slate-midnight mb-2">
                  Select a Conversation
                </h3>
                <p className="text-sm text-gray-500 max-w-sm leading-relaxed mb-6">
                  Choose a match from the left to view messages, send replies, or plan your next date!
                </p>

                {matches.length > 0 ? (
                  <div className="w-full max-w-sm bg-white rounded-2xl p-4 border border-gray-100 shadow-xs text-left">
                    <div className="flex items-center gap-2 mb-3 text-xs font-bold text-slate-midnight">
                      <Sparkles className="w-4 h-4 text-rose-primary" />
                      <span>Start a new chat with a match:</span>
                    </div>
                    <div className="flex gap-2 overflow-x-auto no-scrollbar pb-1">
                      {matches.map((m) => (
                        <button
                          key={m.id}
                          onClick={() => openChat(`conv-${m.id}`)}
                          className="flex flex-col items-center gap-1.5 p-2 rounded-xl hover:bg-rose-50 transition-all group cursor-pointer shrink-0"
                        >
                          <img
                            src={m.otherUser.avatarUrl}
                            alt={m.otherUser.fullName}
                            className="w-12 h-12 rounded-full object-cover border-2 border-rose-primary/20 group-hover:scale-105 transition-transform"
                          />
                          <span className="text-[11px] font-bold text-slate-midnight truncate max-w-[56px]">
                            {m.otherUser.fullName.split(' ')[0]}
                          </span>
                        </button>
                      ))}
                    </div>
                  </div>
                ) : (
                  <Button
                    onClick={() => setActiveTab('discover')}
                    size="md"
                    className="bg-rose-primary hover:bg-rose-dark text-white rounded-xl text-xs sm:text-sm gap-2 shadow-sm py-2.5 px-5 cursor-pointer"
                  >
                    <Heart className="w-4 h-4 fill-white" />
                    <span>Discover Matches</span>
                  </Button>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
