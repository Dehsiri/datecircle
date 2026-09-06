import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { UserProfile } from '../../types';
import { useAuth } from '../../context/AuthContext';
import { Button } from '../ui/Button';
import { Sparkles, MessageCircle, Heart } from 'lucide-react';

interface MatchCelebrationModalProps {
  matchedProfile: UserProfile | null;
  isOpen: boolean;
  onClose: () => void;
  onSayHello: () => void;
}

export const MatchCelebrationModal: React.FC<MatchCelebrationModalProps> = ({
  matchedProfile,
  isOpen,
  onClose,
  onSayHello,
}) => {
  const { user } = useAuth();

  if (!isOpen || !matchedProfile) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.85, y: 30 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.85, y: 30 }}
          transition={{ type: 'spring', damping: 20, stiffness: 180 }}
          className="bg-white w-full max-w-sm rounded-3xl sm:rounded-4xl p-6 sm:p-8 text-center relative overflow-hidden shadow-2xl"
        >
          {/* Top Heart Badge */}
          <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-rose-light mx-auto mb-3 sm:mb-4 flex items-center justify-center text-rose-primary">
            <Heart className="w-7 h-7 sm:w-8 sm:h-8 fill-rose-primary text-rose-primary" />
          </div>

          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-midnight tracking-tight">
            It's a Match!
          </h2>

          <p className="text-xs text-gray-500 mt-2">
            You and <span className="font-bold text-rose-primary">{matchedProfile.fullName}</span> liked each other.
          </p>

          {/* Overlapping Profile Avatars */}
          <div className="my-6 sm:my-8 flex justify-center items-center relative h-24 sm:h-28">
            {/* Current User Avatar */}
            <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-full overflow-hidden border-4 border-white shadow-lg absolute left-10 sm:left-14 z-10">
              <img
                src={user?.avatarUrl || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80'}
                alt="You"
                className="w-full h-full object-cover"
              />
            </div>

            {/* Matched User Avatar */}
            <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-full overflow-hidden border-4 border-white shadow-lg absolute right-10 sm:right-14 z-20">
              <img
                src={matchedProfile.avatarUrl}
                alt={matchedProfile.fullName}
                className="w-full h-full object-cover"
              />
            </div>

            {/* Floating Sparkle Pill */}
            <div className="absolute z-30 bg-rose-primary text-white p-1.5 sm:p-2 rounded-full shadow-md">
              <Sparkles className="w-3.5 h-3.5 sm:w-4 sm:h-4 fill-white" />
            </div>
          </div>

          {/* Actions */}
          <div className="space-y-2.5 sm:space-y-3">
            <Button
              onClick={onSayHello}
              fullWidth
              size="lg"
              className="bg-rose-primary hover:bg-rose-dark text-white rounded-2xl py-3.5 font-semibold text-xs sm:text-sm shadow-md flex items-center justify-center gap-2 cursor-pointer"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Say hello</span>
            </Button>

            <Button
              onClick={onClose}
              variant="outline"
              fullWidth
              size="lg"
              className="border-gray-200 hover:bg-gray-50 text-gray-600 font-semibold rounded-2xl py-3.5 text-xs sm:text-sm cursor-pointer"
            >
              Keep swiping
            </Button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
