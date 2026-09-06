import React, { useState } from 'react';
import { useDating } from '../../context/DatingContext';
import { DateInviteCard } from './DateInviteCard';
import { Calendar, Heart, PlusCircle, Sparkles, X, ChevronRight } from 'lucide-react';
import { Button } from '../ui/Button';
import { Match } from '../../types';

interface DatesTabProps {
  onPlanNewDate?: () => void;
}

export const DatesTab: React.FC<DatesTabProps> = () => {
  const { dateInvites, updateDateInviteStatus, matches, openChat, setActiveTab } = useDating();
  const [isSelectMatchOpen, setIsSelectMatchOpen] = useState(false);

  const confirmedDates = dateInvites.filter((i) => i.status === 'accepted');
  const pendingDates = dateInvites.filter((i) => i.status === 'pending');

  const handlePlanWithMatch = (match: Match) => {
    setIsSelectMatchOpen(false);
    openChat(`conv-${match.id}`);
  };

  return (
    <div className="flex flex-col h-full bg-[#F8F9FA] overflow-y-auto px-3 sm:px-4 py-4 sm:py-6 text-left relative no-scrollbar">
      {/* Header */}
      <div className="flex items-center justify-between mb-4 sm:mb-6 px-1">
        <div>
          <h1 className="text-xl sm:text-2xl font-extrabold text-slate-midnight tracking-tight">
            Dates
          </h1>
          <p className="text-xs text-gray-500 font-medium">
            Your planned and upcoming meetups
          </p>
        </div>

        {matches.length > 0 && (
          <Button
            onClick={() => {
              if (matches.length === 1 && matches[0]) {
                handlePlanWithMatch(matches[0]);
              } else {
                setIsSelectMatchOpen(true);
              }
            }}
            size="sm"
            className="bg-rose-primary hover:bg-rose-dark text-white rounded-xl text-xs gap-1.5 shadow-sm py-2 px-3 cursor-pointer shrink-0"
          >
            <PlusCircle className="w-3.5 h-3.5" />
            <span>Plan Date</span>
          </Button>
        )}
      </div>

      {dateInvites.length === 0 ? (
        <div className="flex-1 flex flex-col items-center justify-center text-center p-5 sm:p-6 my-auto">
          <div className="w-16 h-16 rounded-full bg-rose-light flex items-center justify-center text-rose-primary mb-3 shadow-sm">
            <Calendar className="w-8 h-8" />
          </div>
          <h3 className="text-base sm:text-lg font-bold text-slate-midnight mb-1">
            No Dates Planned Yet
          </h3>
          <p className="text-xs text-gray-500 max-w-xs leading-relaxed mb-5">
            Date Circle makes turning matches into real dates effortless.
          </p>

          {matches.length > 0 ? (
            <div className="w-full max-w-xs bg-white rounded-3xl p-4 border border-gray-100 shadow-sm text-left">
              <div className="flex items-center gap-1.5 mb-3 text-xs font-bold text-slate-midnight">
                <Sparkles className="w-3.5 h-3.5 text-rose-primary" />
                <span>Ready to plan with a match?</span>
              </div>
              <div className="space-y-2">
                {matches.map((m) => (
                  <button
                    key={m.id}
                    onClick={() => handlePlanWithMatch(m)}
                    className="w-full flex items-center justify-between p-2 rounded-2xl hover:bg-rose-light/40 border border-gray-100 transition-all text-left group cursor-pointer"
                  >
                    <div className="flex items-center gap-2.5">
                      <img
                        src={m.otherUser.avatarUrl}
                        alt={m.otherUser.fullName}
                        className="w-9 h-9 rounded-full object-cover border border-rose-primary/20"
                      />
                      <div>
                        <h4 className="text-xs font-bold text-slate-midnight">
                          {m.otherUser.fullName}
                        </h4>
                        <p className="text-[10px] text-gray-400">
                          {m.otherUser.occupation}
                        </p>
                      </div>
                    </div>
                    <span className="text-[11px] font-bold text-rose-primary group-hover:translate-x-0.5 transition-transform flex items-center gap-0.5">
                      <span>Plan</span>
                      <ChevronRight className="w-3 h-3" />
                    </span>
                  </button>
                ))}
              </div>
            </div>
          ) : (
            <Button
              onClick={() => setActiveTab('discover')}
              size="md"
              className="bg-rose-primary hover:bg-rose-dark text-white rounded-xl text-xs gap-1.5 shadow-sm py-2.5 px-4 cursor-pointer"
            >
              <Heart className="w-3.5 h-3.5 fill-white" />
              <span>Discover Matches</span>
            </Button>
          )}
        </div>
      ) : (
        <div className="space-y-5 sm:space-y-6">
          {/* Confirmed Dates Section */}
          {confirmedDates.length > 0 && (
            <div>
              <div className="flex items-center gap-2 mb-2.5 px-1">
                <span className="text-xs font-extrabold text-slate-midnight tracking-wider uppercase">
                  Confirmed Dates ({confirmedDates.length})
                </span>
              </div>
              <div className="space-y-3">
                {confirmedDates.map((invite) => (
                  <DateInviteCard
                    key={invite.id}
                    invite={invite}
                    isSender={true}
                  />
                ))}
              </div>
            </div>
          )}

          {/* Pending Invites Section */}
          {pendingDates.length > 0 && (
            <div>
              <div className="flex items-center gap-2 mb-2.5 px-1">
                <span className="text-xs font-extrabold text-slate-midnight tracking-wider uppercase">
                  Pending Invites ({pendingDates.length})
                </span>
              </div>
              <div className="space-y-3">
                {pendingDates.map((invite) => (
                  <DateInviteCard
                    key={invite.id}
                    invite={invite}
                    isSender={false}
                    onAccept={() => updateDateInviteStatus(invite.id, 'accepted')}
                    onDecline={() => updateDateInviteStatus(invite.id, 'declined')}
                  />
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {/* Select Match Modal */}
      {isSelectMatchOpen && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white w-full max-w-sm rounded-3xl sm:rounded-4xl p-5 sm:p-6 shadow-modal relative overflow-hidden flex flex-col text-left">
            <div className="flex items-center justify-between pb-3 border-b border-gray-100">
              <h3 className="text-sm sm:text-base font-bold text-slate-midnight">
                Select a Match to Plan a Date
              </h3>
              <button
                onClick={() => setIsSelectMatchOpen(false)}
                className="p-1.5 rounded-full hover:bg-gray-100 text-gray-500 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="py-3 space-y-2 max-h-64 overflow-y-auto no-scrollbar">
              {matches.map((m) => (
                <button
                  key={m.id}
                  onClick={() => handlePlanWithMatch(m)}
                  className="w-full flex items-center justify-between p-2.5 sm:p-3 rounded-2xl hover:bg-rose-light/50 border border-gray-100 transition-all text-left group cursor-pointer"
                >
                  <div className="flex items-center gap-2.5 sm:gap-3 min-w-0">
                    <img
                      src={m.otherUser.avatarUrl}
                      alt={m.otherUser.fullName}
                      className="w-10 h-10 sm:w-11 sm:h-11 rounded-full object-cover border-2 border-white shadow-xs shrink-0"
                    />
                    <div className="min-w-0">
                      <h4 className="text-xs font-bold text-slate-midnight truncate">
                        {m.otherUser.fullName}, {m.otherUser.age}
                      </h4>
                      <p className="text-[10px] text-gray-400 truncate">
                        {m.otherUser.occupation}
                      </p>
                    </div>
                  </div>
                  <span className="text-xs font-bold text-rose-primary shrink-0">
                    Plan Date ›
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
