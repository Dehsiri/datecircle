import React from 'react';
import { X, Heart, Star, RotateCcw, Zap } from 'lucide-react';

interface ActionControlsProps {
  onPass: () => void;
  onLike: () => void;
  onSuperlike?: () => void;
  onRewind?: () => void;
  canRewind?: boolean;
  disabled?: boolean;
}

export const ActionControls: React.FC<ActionControlsProps> = ({
  onPass,
  onLike,
  onSuperlike,
  onRewind,
  canRewind = true,
  disabled = false,
}) => {
  return (
    <div className="flex items-center justify-center gap-2 sm:gap-4 md:gap-5 py-2 sm:py-3 shrink-0 select-none">
      {/* Rewind */}
      <button
        onClick={onRewind}
        disabled={disabled || !canRewind}
        className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-white border border-gray-100 shadow-sm flex items-center justify-center text-amber-500 hover:bg-amber-50 hover:scale-105 active:scale-95 transition-all disabled:opacity-40 disabled:pointer-events-none cursor-pointer shrink-0"
        aria-label="Rewind"
        title="Undo last swipe"
      >
        <RotateCcw className="w-4 h-4 sm:w-5 sm:h-5" />
      </button>

      {/* Pass (Cross ✕) */}
      <button
        onClick={onPass}
        disabled={disabled}
        className="w-13 h-13 sm:w-15 sm:h-15 rounded-full bg-white border border-gray-100 shadow-md flex items-center justify-center text-gray-500 hover:text-rose-dark hover:bg-rose-50 hover:scale-105 active:scale-95 transition-all disabled:opacity-40 cursor-pointer shrink-0"
        aria-label="Pass profile"
      >
        <X className="w-6 h-6 sm:w-7 sm:h-7 stroke-[2.5]" />
      </button>

      {/* Superlike (Star ★) */}
      <button
        onClick={onSuperlike || onLike}
        disabled={disabled}
        className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-white border border-gray-100 shadow-sm flex items-center justify-center text-blue-500 hover:bg-blue-50 hover:scale-105 active:scale-95 transition-all disabled:opacity-40 cursor-pointer shrink-0"
        aria-label="Superlike profile"
      >
        <Star className="w-4 h-4 sm:w-5 sm:h-5 fill-blue-500" />
      </button>

      {/* Like (Heart ♥) */}
      <button
        onClick={onLike}
        disabled={disabled}
        className="w-13 h-13 sm:w-15 sm:h-15 rounded-full bg-rose-primary text-white shadow-float flex items-center justify-center hover:bg-rose-dark hover:scale-105 active:scale-95 transition-all disabled:opacity-40 cursor-pointer shrink-0"
        aria-label="Like profile"
      >
        <Heart className="w-6 h-6 sm:w-7 sm:h-7 fill-white stroke-[2.5]" />
      </button>

      {/* Boost / Sparkle */}
      <button
        onClick={onSuperlike || onLike}
        disabled={disabled}
        className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-white border border-gray-100 shadow-sm flex items-center justify-center text-purple-500 hover:bg-purple-50 hover:scale-105 active:scale-95 transition-all disabled:opacity-40 cursor-pointer shrink-0"
        aria-label="Boost profile"
      >
        <Zap className="w-4 h-4 sm:w-5 sm:h-5 fill-purple-500" />
      </button>
    </div>
  );
};
