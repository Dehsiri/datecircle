import React, { useState } from 'react';
import { motion, useMotionValue, useTransform, PanInfo } from 'framer-motion';
import { UserProfile } from '../../types';
import { BadgeCheck, MapPin, Briefcase, Sparkles, Info } from 'lucide-react';

interface SwipeCardProps {
  profile: UserProfile;
  onSwipe: (isLike: boolean) => void;
  onOpenDetails: (profile: UserProfile) => void;
}

export const SwipeCard: React.FC<SwipeCardProps> = ({
  profile,
  onSwipe,
  onOpenDetails,
}) => {
  const [photoIndex, setPhotoIndex] = useState(0);
  const x = useMotionValue(0);
  const rotate = useTransform(x, [-200, 200], [-18, 18]);
  const opacityLike = useTransform(x, [20, 120], [0, 1]);
  const opacityPass = useTransform(x, [-20, -120], [0, 1]);

  const handleDragEnd = (_: any, info: PanInfo) => {
    if (info.offset.x > 100) {
      onSwipe(true);
    } else if (info.offset.x < -100) {
      onSwipe(false);
    }
  };

  const nextPhoto = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (profile.photos && profile.photos.length > 1) {
      setPhotoIndex((prev) => (prev + 1) % profile.photos.length);
    }
  };

  const currentPhoto =
    profile.photos && profile.photos.length > 0
      ? profile.photos[photoIndex]
      : profile.avatarUrl;

  return (
    <motion.div
      style={{ x, rotate }}
      drag="x"
      dragConstraints={{ left: 0, right: 0 }}
      onDragEnd={handleDragEnd}
      className="absolute inset-0 cursor-grab active:cursor-grabbing select-none rounded-3xl sm:rounded-4xl overflow-hidden shadow-card bg-slate-midnight touch-none"
    >
      {/* Background Profile Photo */}
      <img
        src={currentPhoto}
        alt={profile.fullName}
        className="w-full h-full object-cover pointer-events-none"
      />

      {/* Swipe Feedback Stamp Overlays */}
      <motion.div
        style={{ opacity: opacityLike }}
        className="absolute top-4 sm:top-8 left-4 sm:left-8 border-3 sm:border-4 border-emerald-500 text-emerald-500 font-extrabold text-lg sm:text-2xl px-3 sm:px-4 py-1 sm:py-1.5 rounded-xl sm:rounded-2xl transform -rotate-12 pointer-events-none tracking-wider bg-black/20 backdrop-blur-xs z-30"
      >
        LIKE ❤️
      </motion.div>

      <motion.div
        style={{ opacity: opacityPass }}
        className="absolute top-4 sm:top-8 right-4 sm:right-8 border-3 sm:border-4 border-rose-primary text-rose-primary font-extrabold text-lg sm:text-2xl px-3 sm:px-4 py-1 sm:py-1.5 rounded-xl sm:rounded-2xl transform rotate-12 pointer-events-none tracking-wider bg-black/20 backdrop-blur-xs z-30"
      >
        PASS ✕
      </motion.div>

      {/* Multi-photo Story Indicators */}
      {profile.photos && profile.photos.length > 1 && (
        <div className="absolute top-3 left-4 right-4 flex gap-1.5 z-20">
          {profile.photos.map((_, idx) => (
            <div
              key={idx}
              className={`h-1 flex-1 rounded-full transition-all duration-200 ${
                idx === photoIndex ? 'bg-white' : 'bg-white/40'
              }`}
            />
          ))}
        </div>
      )}

      {/* Click zones for switching photos */}
      <div className="absolute inset-0 z-10 grid grid-cols-2">
        <div
          onClick={(e) => {
            e.stopPropagation();
            if (profile.photos && profile.photos.length > 1) {
              setPhotoIndex((prev) =>
                prev === 0 ? profile.photos.length - 1 : prev - 1
              );
            }
          }}
          className="h-full"
        />
        <div onClick={nextPhoto} className="h-full" />
      </div>

      {/* Bottom Gradient Scrim & Profile Info */}
      <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/95 via-black/60 to-transparent pt-20 sm:pt-32 pb-4 sm:pb-7 px-4 sm:px-6 text-white z-20 pointer-events-auto">
        <div className="flex items-end justify-between gap-2">
          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-1.5 sm:gap-2">
              <h2 className="text-xl sm:text-2xl md:text-3xl font-bold tracking-tight text-white truncate">
                {profile.fullName}, {profile.age}
              </h2>
              {profile.isVerified && (
                <BadgeCheck className="w-5 h-5 sm:w-6 sm:h-6 text-rose-primary fill-rose-primary text-white shrink-0" />
              )}
            </div>

            {/* Career & Location */}
            <div className="mt-1 sm:mt-2 flex flex-col gap-0.5 sm:gap-1 text-xs sm:text-sm text-gray-200 font-medium">
              {profile.occupation && (
                <div className="flex items-center gap-1.5 truncate">
                  <Briefcase className="w-3.5 h-3.5 text-rose-light shrink-0" />
                  <span className="truncate">{profile.occupation}</span>
                </div>
              )}
              {profile.location && (
                <div className="flex items-center gap-1.5 text-gray-300 truncate">
                  <MapPin className="w-3.5 h-3.5 text-rose-light shrink-0" />
                  <span className="truncate">{profile.location}</span>
                </div>
              )}
            </div>
          </div>

          {/* Info Button to Open Full Bio Modal */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              onOpenDetails(profile);
            }}
            className="p-2.5 sm:p-3 rounded-full bg-white/20 hover:bg-white/30 backdrop-blur-md text-white transition-all transform hover:scale-105 active:scale-95 shadow-md shrink-0 cursor-pointer"
            aria-label="View profile details"
          >
            <Info className="w-4 h-4 sm:w-5 sm:h-5" />
          </button>
        </div>

        {/* Interest & Intent Tags */}
        {profile.tags && profile.tags.length > 0 && (
          <div className="mt-2.5 sm:mt-4 flex flex-wrap gap-1.5 sm:gap-2">
            {profile.tags.slice(0, 3).map((tag, idx) => (
              <span
                key={idx}
                className="px-2.5 sm:px-3 py-0.5 sm:py-1 rounded-full bg-white/15 backdrop-blur-md border border-white/10 text-[10px] sm:text-[11px] font-medium text-white/90"
              >
                {tag}
              </span>
            ))}
          </div>
        )}
      </div>
    </motion.div>
  );
};
