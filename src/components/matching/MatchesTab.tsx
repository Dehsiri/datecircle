import React from 'react';
import { useDating } from '../../context/DatingContext';
import { Heart, MessageCircle, Calendar, Sparkles } from 'lucide-react';
import { Button } from '../ui/Button';

export const MatchesTab: React.FC = () => {
  const { matches, openChat, setActiveTab } = useDating();

  return (
    <div className="flex flex-col h-full bg-[#F8F9FA] overflow-y-auto px-4 py-6 text-left">
      {/* Header */}
      <div className="mb-6 px-1">
        <div className="flex items-center gap-2 mb-1">
          <h1 className="text-2xl font-extrabold text-slate-midnight tracking-tight">
            Your Matches
          </h1>
          <span className="bg-rose-primary text-white text-xs font-extrabold px-2.5 py-0.5 rounded-full">
            {matches.length}
          </span>
        </div>
        <p className="text-xs text-gray-500 font-medium">
          People you've mutually liked. Connect and plan your next date!
        </p>
      </div>

      {matches.length === 0 ? (
        <div className="flex-1 flex flex-col items-center justify-center text-center p-8 my-auto">
          <div className="w-20 h-20 rounded-full bg-rose-light flex items-center justify-center text-rose-primary mb-4 shadow-sm">
            <Heart className="w-10 h-10 fill-rose-primary" />
          </div>
          <h3 className="text-lg font-bold text-slate-midnight mb-1">
            No Matches Yet
          </h3>
          <p className="text-xs text-gray-500 max-w-xs leading-relaxed mb-6">
            Keep swiping in Discover to meet genuine singles looking for intentional dates!
          </p>
          <Button
            onClick={() => setActiveTab('discover')}
            size="lg"
            className="bg-rose-primary hover:bg-rose-dark text-white rounded-2xl py-3 px-6 text-sm font-semibold shadow-md"
          >
            Start Discovering
          </Button>
        </div>
      ) : (
        <div className="grid grid-cols-2 gap-3.5 pb-6">
          {matches.map((match) => (
            <div
              key={match.id}
              onClick={() => openChat(`conv-${match.id}`)}
              className="bg-white rounded-3xl overflow-hidden border border-gray-100 shadow-sm hover:shadow-md transition-all cursor-pointer group text-left flex flex-col"
            >
              {/* Photo */}
              <div className="relative aspect-[3/4] w-full overflow-hidden bg-slate-midnight">
                <img
                  src={match.otherUser.avatarUrl}
                  alt={match.otherUser.fullName}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                
                {/* Details on photo */}
                <div className="absolute bottom-3 left-3 right-3 text-white">
                  <h3 className="text-sm font-bold truncate">
                    {match.otherUser.fullName}, {match.otherUser.age}
                  </h3>
                  <p className="text-[10px] text-gray-200 truncate">
                    {match.otherUser.occupation}
                  </p>
                </div>
              </div>

              {/* Action bar */}
              <div className="p-2.5 bg-white flex items-center justify-between border-t border-gray-50">
                <span className="text-[10px] font-bold text-rose-primary flex items-center gap-1">
                  <Sparkles className="w-3 h-3" />
                  <span>Matched</span>
                </span>

                <div className="flex items-center gap-1.5">
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      openChat(`conv-${match.id}`);
                    }}
                    className="p-2 rounded-xl bg-rose-light hover:bg-rose-blush text-rose-primary transition-all active:scale-95 shadow-xs flex items-center gap-1 text-[10px] font-bold"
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
                    className="p-2 rounded-xl bg-gray-100 hover:bg-gray-200 text-gray-700 transition-all active:scale-95"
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
  );
};
