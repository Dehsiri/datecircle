import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { UserProfile } from '../../types';
import { useAuth } from '../../context/AuthContext';
import { ArrowLeft, Send, MapPin, X, Heart, Star, CheckCheck } from 'lucide-react';

interface ProfileDetailModalProps {
  profile: UserProfile | null;
  isOpen: boolean;
  onClose: () => void;
  onLike: (profile: UserProfile) => void;
  onPass: (profile: UserProfile) => void;
  onDirectMessage?: (profile: UserProfile) => void;
}

export const ProfileDetailModal: React.FC<ProfileDetailModalProps> = ({
  profile,
  isOpen,
  onClose,
  onLike,
  onPass,
  onDirectMessage,
}) => {
  const { preferences } = useAuth();
  const [isExpandedAbout, setIsExpandedAbout] = useState(false);

  useEffect(() => {
    setIsExpandedAbout(false);
  }, [profile?.id, isOpen]);

  if (!isOpen || !profile) return null;

  const profileTags = profile.tags && profile.tags.length > 0
    ? profile.tags
    : ['Intentional Dating', 'Music', 'Coffee'];

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex justify-center items-end sm:items-center overflow-y-auto">
        <motion.div
          initial={{ y: '100%' }}
          animate={{ y: 0 }}
          exit={{ y: '100%' }}
          transition={{ type: 'spring', damping: 25, stiffness: 200 }}
          className="bg-white w-full max-w-md h-[92dvh] sm:h-[85vh] sm:rounded-4xl rounded-t-3xl overflow-hidden flex flex-col relative shadow-2xl"
        >
          {/* Top Profile Photo with Back Button */}
          <div className="relative h-[42%] sm:h-[48%] w-full shrink-0 bg-slate-midnight">
            <img
              src={profile.avatarUrl}
              alt={profile.fullName}
              className="w-full h-full object-cover"
            />

            {/* Back Button matching Date Circle design */}
            <button
              onClick={onClose}
              className="absolute top-4 left-4 w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-black/40 hover:bg-black/60 backdrop-blur-md flex items-center justify-center text-white transition-all active:scale-95 shadow-md z-10 cursor-pointer"
              aria-label="Back"
            >
              <ArrowLeft className="w-5 h-5" />
            </button>
          </div>

          {/* Floating Action Triad (Overlapping image and sheet) */}
          <div className="relative z-30 flex justify-center items-center gap-3.5 sm:gap-5 -mt-6 sm:-mt-7 mb-1.5 shrink-0">
            {/* Pass ✕ */}
            <button
              onClick={() => {
                onPass(profile);
                onClose();
              }}
              className="w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-white shadow-lg border border-gray-100 flex items-center justify-center text-[#E53950] hover:bg-rose-50 hover:scale-105 active:scale-95 transition-all cursor-pointer"
              aria-label="Pass"
            >
              <X className="w-5 h-5 sm:w-6 sm:h-6 stroke-[3]" />
            </button>

            {/* Like ♥ */}
            <button
              onClick={() => {
                onLike(profile);
                onClose();
              }}
              className="w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-[#E53950] text-white shadow-float flex items-center justify-center hover:bg-[#D42A42] hover:scale-105 active:scale-95 transition-all cursor-pointer"
              aria-label="Like"
            >
              <Heart className="w-7 h-7 sm:w-8 sm:h-8 fill-white stroke-[2.5]" />
            </button>

            {/* Star ★ */}
            <button
              onClick={() => {
                onLike(profile);
                onClose();
              }}
              className="w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-white shadow-lg border border-gray-100 flex items-center justify-center text-[#8B5CF6] hover:bg-purple-50 hover:scale-105 active:scale-95 transition-all cursor-pointer"
              aria-label="Superlike"
            >
              <Star className="w-5 h-5 sm:w-6 sm:h-6 fill-[#8B5CF6]" />
            </button>
          </div>

          {/* Details Scrollable Body */}
          <div className="flex-1 overflow-y-auto px-5 sm:px-7 pt-1 pb-6 sm:pb-8 space-y-4 sm:space-y-5 text-left no-scrollbar">
            {/* Header with Name & Direct Message Icon */}
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0 flex-1">
                <h2 className="text-xl sm:text-2xl font-bold text-slate-midnight tracking-tight truncate">
                  {profile.fullName}, {profile.age}
                </h2>
                <p className="text-xs text-gray-500 font-normal mt-0.5 truncate">
                  {profile.occupation || 'Date Circle Member'}
                </p>
              </div>

              {/* Direct Message / Send Button */}
              <button
                onClick={() => {
                  if (onDirectMessage) onDirectMessage(profile);
                }}
                className="w-10 h-10 sm:w-11 sm:h-11 rounded-2xl bg-white border border-gray-200 hover:bg-gray-50 flex items-center justify-center text-[#E53950] transition-all active:scale-95 shadow-xs shrink-0 cursor-pointer"
                aria-label="Send direct message"
              >
                <Send className="w-4 h-4 sm:w-5 sm:h-5 -translate-x-0.5 translate-y-0.5" />
              </button>
            </div>

            {/* Location Section with Distance Pill */}
            <div className="flex items-center justify-between pt-1">
              <div>
                <span className="text-xs sm:text-sm font-bold text-slate-midnight block mb-0.5">
                  Location
                </span>
                <p className="text-xs text-gray-500">
                  {profile.location || 'Lagos, Nigeria'}
                </p>
              </div>

              {/* Distance Pill */}
              <div className="flex items-center gap-1 px-2.5 sm:px-3 py-1 sm:py-1.5 rounded-xl bg-rose-50 border border-rose-100 text-[#E53950] text-[11px] sm:text-xs font-semibold">
                <MapPin className="w-3.5 h-3.5" />
                <span>3 km</span>
              </div>
            </div>

            {/* About Section */}
            <div className="pt-1">
              <span className="text-xs sm:text-sm font-bold text-slate-midnight block mb-1">
                About
              </span>
              <p className="text-xs text-gray-600 leading-relaxed">
                {profile.bio ||
                  'Looking for genuine connection and thoughtful real-world dates.'}
              </p>
              {isExpandedAbout && profile.lifestyle && (
                <p className="text-xs text-gray-500 leading-relaxed mt-2 bg-gray-50 p-2.5 rounded-xl border border-gray-100">
                  <span className="font-semibold text-slate-midnight">Lifestyle: </span>
                  {profile.lifestyle}
                </p>
              )}
              {profile.lifestyle && (
                <button
                  onClick={() => setIsExpandedAbout(!isExpandedAbout)}
                  className="text-xs text-[#E53950] font-bold mt-1.5 hover:underline block cursor-pointer"
                >
                  {isExpandedAbout ? 'Read less' : 'Read more'}
                </button>
              )}
            </div>

            {/* Interests Section */}
            <div className="pt-1">
              <span className="text-xs sm:text-sm font-bold text-slate-midnight block mb-2">
                Interests
              </span>
              <div className="flex flex-wrap gap-2">
                {profileTags.map((tag, idx) => {
                  const isShared =
                    preferences.vibeTags.some(
                      (v) => v.toLowerCase() === tag.toLowerCase()
                    ) || idx < 2;
                  return (
                    <div
                      key={tag}
                      className={`inline-flex items-center gap-1.5 px-3 sm:px-4 py-1.5 sm:py-2 rounded-xl text-xs font-semibold border ${
                        isShared
                          ? 'border-[#E53950] bg-rose-50/70 text-[#E53950]'
                          : 'border-gray-200 bg-white text-gray-700 font-medium'
                      }`}
                    >
                      {isShared && (
                        <CheckCheck className="w-3.5 h-3.5 text-[#E53950] stroke-[2.5]" />
                      )}
                      <span>{tag}</span>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
