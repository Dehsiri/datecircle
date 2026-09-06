import React from 'react';
import { useDating } from '../../context/DatingContext';
import { Heart, MessageCircle, Calendar, Sparkles } from 'lucide-react';
import { Button } from '../ui/Button';

export const MatchesTab: React.FC = () => {
  const { matches, openChat, setActiveTab } = useDating();

  return (
    <div className="flex-1 flex flex-col h-full bg-[#F8F9FA] overflow-y-auto text-left no-scrollbar">
      <div className="max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-4 sm:py-6 flex-1 flex flex-col">
        {/* Header */}
        <div className="mb-4 sm:mb-6">
          <div className="flex items-center gap-2 mb-1">
            <h1 className="text-xl sm:text-2xl font-extrabold text-slate-midnight tracking-tight">
              Your Matches
            </h1>
            <span className="bg-rose-primary text-white text-xs font-extrabold px-2.5 py-0.5 rounded-full">
              {matches.length}
            </span>
          </div>
          <p className="text-xs sm:text-sm text-gray-500 font-medium">
            People you've mutually liked. Start a conversation or plan a memorable date!
          </p>
        </div>

        {matches.length === 0 ? (
          <div className="flex-1 flex flex-col items-center justify-center text-center p-6 sm:p-12 my-auto">
            <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-rose-light flex items-center justify-center text-rose-primary mb-3 sm:mb-4 shadow-sm">
              <Heart className="w-8 h-8 sm:w-10 sm:h-10 fill-rose-primary" />
            </div>
            <h3 className="text-lg sm:text-xl font-bold text-slate-midnight mb-1">
              No Matches Yet
            </h3>
            <p className="text-xs sm:text-sm text-gray-500 max-w-sm leading-relaxed mb-6">
              Keep discovering singles in your area to connect and plan your next date!
            </p>
            <Button
              onClick={() => setActiveTab('discover')}
              size="lg"
              className="bg-rose-primary hover:bg-rose-dark text-white rounded-2xl py-3 px-8 text-xs sm:text-sm font-semibold shadow-md cursor-pointer"
            >
              Start Discovering
            </Button>
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-3 sm:gap-4 pb-8">
            {matches.map((match) => (
              <div
                key={match.id}
                onClick={() => openChat(`conv-${match.id}`)}
                className="bg-white rounded-2xl sm:rounded-3xl overflow-hidden border border-gray-100 shadow-sm hover:shadow-md transition-all cursor-pointer group text-left flex flex-col transform hover:-translate-y-1 duration-200"
              >
                {/* Photo */}
                <div className="relative aspect-[3/4] w-full overflow-hidden bg-slate-midnight">
                  <img
                    src={match.otherUser.avatarUrl}
                    alt={match.otherUser.fullName}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                  
                  {/* Details on photo */}
                  <div className="absolute bottom-2.5 sm:bottom-3 left-2.5 sm:left-3 right-2.5 sm:right-3 text-white">
                    <h3 className="text-xs sm:text-sm font-bold truncate">
                      {match.otherUser.fullName}, {match.otherUser.age}
                    </h3>
                    <p className="text-[10px] text-gray-200 truncate">
                      {match.otherUser.occupation}
                    </p>
                  </div>
                </div>

                {/* Action bar */}
                <div className="p-2 sm:p-2.5 bg-white flex items-center justify-between border-t border-gray-50">
                  <span className="text-[10px] font-bold text-rose-primary flex items-center gap-1">
                    <Sparkles className="w-3 h-3" />
                    <span>Matched</span>
                  </span>

                  <div className="flex items-center gap-1">
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        openChat(`conv-${match.id}`);
                      }}
                      className="p-1.5 sm:p-2 rounded-xl bg-rose-light hover:bg-rose-blush text-rose-primary transition-all active:scale-95 shadow-xs flex items-center gap-1 text-[10px] font-bold cursor-pointer"
                      title="Plan Date"
                    >
                      <Calendar className="w-3.5 h-3.5" />
                      <span className="hidden sm:inline">Plan</span>
                    </button>

                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        openChat(`conv-${match.id}`);
                      }}
                      className="p-1.5 sm:p-2 rounded-xl bg-gray-100 hover:bg-gray-200 text-gray-700 transition-all active:scale-95 cursor-pointer"
                      title="Open Chat"
                    >
                      <MessageCircle className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
