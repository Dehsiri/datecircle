import React from 'react';
import { DateInvite } from '../../types';
import { Utensils, Coffee, Film, Calendar, Clock, Check, X } from 'lucide-react';
import { Button } from '../ui/Button';

interface DateInviteCardProps {
  invite: DateInvite;
  isSender: boolean;
  onAccept?: () => void;
  onDecline?: () => void;
}

export const DateInviteCard: React.FC<DateInviteCardProps> = ({
  invite,
  isSender,
  onAccept,
  onDecline,
}) => {
  const getIcon = () => {
    switch (invite.vibe) {
      case 'Restaurant':
        return <Utensils className="w-4 h-4 text-rose-primary" />;
      case 'Coffee':
        return <Coffee className="w-4 h-4 text-rose-primary" />;
      case 'Cinema':
        return <Film className="w-4 h-4 text-rose-primary" />;
      default:
        return <Utensils className="w-4 h-4 text-rose-primary" />;
    }
  };

  return (
    <div className="bg-white border-2 border-rose-primary/20 rounded-3xl p-4 shadow-sm my-3 max-w-sm mx-auto text-left">
      {/* Header */}
      <div className="flex items-center justify-between pb-3 border-b border-gray-100">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-full bg-rose-light flex items-center justify-center">
            {getIcon()}
          </div>
          <div>
            <h4 className="text-xs font-bold text-slate-midnight">
              {invite.vibe} Date Invitation
            </h4>
            <p className="text-[10px] text-gray-500">
              {isSender ? `Sent to ${invite.partnerName}` : `From ${invite.partnerName}`}
            </p>
          </div>
        </div>

        {/* Status Badge */}
        <span
          className={`text-[10px] font-bold px-2.5 py-1 rounded-full uppercase tracking-wider ${
            invite.status === 'accepted'
              ? 'bg-emerald-50 text-emerald-600 border border-emerald-200'
              : invite.status === 'declined'
              ? 'bg-red-50 text-red-600 border border-red-200'
              : 'bg-rose-light text-rose-primary border border-rose-100'
          }`}
        >
          {invite.status}
        </span>
      </div>

      {/* Date & Time Grid */}
      <div className="grid grid-cols-2 gap-2 my-3">
        <div className="bg-gray-50 rounded-xl p-2.5 flex items-center gap-2">
          <Calendar className="w-3.5 h-3.5 text-gray-400" />
          <span className="text-xs font-bold text-slate-midnight">
            {invite.dateFormatted}
          </span>
        </div>
        <div className="bg-gray-50 rounded-xl p-2.5 flex items-center gap-2">
          <Clock className="w-3.5 h-3.5 text-gray-400" />
          <span className="text-xs font-bold text-slate-midnight">
            {invite.timeFormatted}
          </span>
        </div>
      </div>

      {/* Note if available */}
      {invite.note && (
        <p className="text-xs text-gray-600 italic bg-rose-50/50 p-2.5 rounded-xl border border-rose-100/50 mb-3">
          "{invite.note}"
        </p>
      )}

      {/* Actions if Receiver & Pending */}
      {!isSender && invite.status === 'pending' && (
        <div className="flex gap-2 pt-1">
          <Button
            onClick={onAccept}
            size="sm"
            className="flex-1 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs py-2 gap-1"
          >
            <Check className="w-3.5 h-3.5" />
            <span>Accept Date</span>
          </Button>
          <Button
            onClick={onDecline}
            variant="outline"
            size="sm"
            className="flex-1 text-gray-600 hover:bg-gray-50 rounded-xl text-xs py-2 gap-1"
          >
            <X className="w-3.5 h-3.5" />
            <span>Decline</span>
          </Button>
        </div>
      )}

      {/* Confirmation & Calendar Sync */}
      {invite.status === 'accepted' && (
        <div className="space-y-2 pt-1">
          <div className="bg-emerald-50 text-emerald-800 text-[11px] font-semibold p-2.5 rounded-xl text-center flex items-center justify-center gap-1.5 border border-emerald-100">
            <span>🎉 Date confirmed! Looking forward to it.</span>
          </div>

          <a
            href={`https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(
              `${invite.vibe} Date with ${invite.partnerName}`
            )}&details=${encodeURIComponent(
              `Date Circle Meetup with ${invite.partnerName}.${invite.note ? ` Note: ${invite.note}` : ''}`
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full flex items-center justify-center gap-1.5 py-2 px-3 rounded-xl bg-gray-50 hover:bg-gray-100 text-slate-midnight text-xs font-bold border border-gray-200 transition-colors"
          >
            <Calendar className="w-3.5 h-3.5 text-rose-primary" />
            <span>Add to Google Calendar</span>
          </a>
        </div>
      )}
    </div>
  );
};
