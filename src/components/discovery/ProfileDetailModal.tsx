import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { UserProfile } from '../../types';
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
  const [isExpandedAbout, setIsExpandedAbout] = useState(false);

  if (!isOpen || !profile) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex justify-center items-end sm:items-center overflow-y-auto">
        <motion.div
          initial={{ y: '100%' }}
          animate={{ y: 0 }}
          exit={{ y: '100%' }}
          transition={{ type: 'spring', damping: 25, stiffness: 200 }}
          className="bg-white w-full max-w-md h-[92vh] sm:h-[85vh] sm:rounded-4xl rounded-t-4xl overflow-hidden flex flex-col relative shadow-2xl"
        >
          {/* Top Profile Photo with Back Button */}
          <div className="relative h-[48%] w-full shrink-0 bg-slate-midnight">
            <img
              src={profile.avatarUrl}
              alt={profile.fullName}
              className="w-full h-full object-cover"
            />

            {/* Back Button matching Date Circle design */}
            <button
              onClick={onClose}
              className="absolute top-5 left-5 w-10 h-10 rounded-xl bg-black/30 hover:bg-black/50 backdrop-blur-md flex items-center justify-center text-white transition-all active:scale-95 shadow-md z-10"
              aria-label="Back"
            >
              <ArrowLeft className="w-5 h-5" />
            </button>
          </div>

          {/* Floating Action Triad (Overlapping image and sheet) */}
          <div className="relative z-30 flex justify-center items-center gap-5 -mt-7 mb-2">
            {/* Pass ✕ */}
            <button
              onClick={() => {
                onPass(profile);
                onClose();
              }}
              className="w-14 h-14 rounded-full bg-white shadow-lg border border-gray-100 flex items-center justify-center text-[#E53950] hover:bg-rose-50 hover:scale-105 active:scale-95 transition-all"
              aria-label="Pass"
            >
              <X className="w-6 h-6 stroke-[3]" />
            </button>

            {/* Like ♥ */}
            <button
              onClick={() => {
                onLike(profile);
                onClose();
              }}
              className="w-16 h-16 rounded-full bg-[#E53950] text-white shadow-float flex items-center justify-center hover:bg-[#D42A42] hover:scale-105 active:scale-95 transition-all"
              aria-label="Like"
            >
              <Heart className="w-8 h-8 fill-white stroke-[2.5]" />
            </button>

            {/* Star ★ */}
            <button
              onClick={() => {
                onLike(profile);
                onClose();
              }}
              className="w-14 h-14 rounded-full bg-white shadow-lg border border-gray-100 flex items-center justify-center text-[#8B5CF6] hover:bg-purple-50 hover:scale-105 active:scale-95 transition-all"
              aria-label="Superlike"
            >
              <Star className="w-6 h-6 fill-[#8B5CF6]" />
            </button>
          </div>

          {/* Details Scrollable Body */}
          <div className="flex-1 overflow-y-auto px-7 pt-2 pb-8 space-y-5 text-left">
            {/* Header with Name & Direct Message Icon */}
            <div className="flex items-start justify-between">
              <div>
                <h2 className="text-2xl font-bold text-slate-midnight tracking-tight">
                  {profile.fullName}, {profile.age}
                </h2>
                <p className="text-xs text-gray-500 font-normal mt-0.5">
                  {profile.occupation || 'Professional dancer'}
                </p>
              </div>

              {/* Direct Message / Send Button */}
              <button
                onClick={() => {
                  if (onDirectMessage) onDirectMessage(profile);
                }}
                className="w-11 h-11 rounded-2xl bg-white border border-gray-200 hover:bg-gray-50 flex items-center justify-center text-[#E53950] transition-all active:scale-95 shadow-xs"
                aria-label="Send direct message"
              >
                <Send className="w-5 h-5 -translate-x-0.5 translate-y-0.5" />
              </button>
            </div>

            {/* Location Section with Distance Pill */}
            <div className="flex items-center justify-between pt-1">
              <div>
                <span className="text-sm font-bold text-slate-midnight block mb-0.5">
                  Location
                </span>
                <p className="text-xs text-gray-500">
                  {profile.location || 'Delta State, Nigeria'}
                </p>
              </div>

              {/* Distance Pill */}
              <div className="flex items-center gap-1 px-3 py-1.5 rounded-xl bg-rose-50 border border-rose-100 text-[#E53950] text-xs font-semibold">
                <MapPin className="w-3.5 h-3.5" />
                <span>1 km</span>
              </div>
            </div>

            {/* About Section */}
            <div className="pt-1">
              <span className="text-sm font-bold text-slate-midnight block mb-1">
                About
              </span>
              <p className="text-xs text-gray-600 leading-relaxed">
                {profile.bio ||
                  'My name is Abimbola Ayo, I am a professional dancer I enjoy going out, making new friends.'}
              </p>
              <button
                onClick={() => setIsExpandedAbout(!isExpandedAbout)}
                className="text-xs text-[#E53950] font-bold mt-1 hover:underline block"
              >
                Read more
              </button>
            </div>

            {/* Interests Section */}
            <div className="pt-1">
              <span className="text-sm font-bold text-slate-midnight block mb-2.5">
                Interests
              </span>
              <div className="flex flex-wrap gap-2.5">
                <div className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold border border-[#E53950] bg-rose-50/70 text-[#E53950]">
                  <CheckCheck className="w-3.5 h-3.5 text-[#E53950] stroke-[2.5]" />
                  <span>Travelling</span>
                </div>
                <div className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold border border-[#E53950] bg-rose-50/70 text-[#E53950]">
                  <CheckCheck className="w-3.5 h-3.5 text-[#E53950] stroke-[2.5]" />
                  <span>Books</span>
                </div>
                <div className="inline-flex items-center px-4 py-2 rounded-xl text-xs font-medium border border-gray-200 bg-white text-gray-700">
                  <span>Music</span>
                </div>
                <div className="inline-flex items-center px-4 py-2 rounded-xl text-xs font-medium border border-gray-200 bg-white text-gray-700">
                  <span>Dancing</span>
                </div>
                <div className="inline-flex items-center px-4 py-2 rounded-xl text-xs font-medium border border-gray-200 bg-white text-gray-700">
                  <span>Modeling</span>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
