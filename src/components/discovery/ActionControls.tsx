import React from 'react';
import { X, Heart, Star, RotateCcw, Zap } from 'lucide-react';

interface ActionControlsProps {
  onPass: () => void;
  onLike: () => void;
  onSuperlike?: () => void;
  onRewind?: () => void;
  disabled?: boolean;
}

export const ActionControls: React.FC<ActionControlsProps> = ({
  onPass,
  onLike,
  onSuperlike,
  onRewind,
  disabled = false,
}) => {
  return (
    <div className="flex items-center justify-center gap-4 sm:gap-6 py-4">
      {/* Rewind */}
      <button
        onClick={onRewind}
        disabled={disabled}
        className="w-12 h-12 rounded-full bg-white border border-gray-100 shadow-sm flex items-center justify-center text-amber-500 hover:bg-amber-50 hover:scale-110 active:scale-95 transition-all disabled:opacity-40"
        aria-label="Rewind"
      >
        <RotateCcw className="w-5 h-5" />
      </button>

      {/* Pass (Cross ✕) */}
      <button
        onClick={onPass}
        disabled={disabled}
        className="w-16 h-16 rounded-full bg-white border border-gray-100 shadow-md flex items-center justify-center text-gray-500 hover:text-rose-dark hover:bg-rose-50 hover:scale-110 active:scale-95 transition-all disabled:opacity-40"
        aria-label="Pass profile"
      >
        <X className="w-8 h-8 stroke-[2.5]" />
      </button>

      {/* Superlike (Star ★) */}
      <button
        onClick={onSuperlike || onLike}
        disabled={disabled}
        className="w-12 h-12 rounded-full bg-white border border-gray-100 shadow-sm flex items-center justify-center text-blue-500 hover:bg-blue-50 hover:scale-110 active:scale-95 transition-all disabled:opacity-40"
        aria-label="Superlike profile"
      >
        <Star className="w-5 h-5 fill-blue-500" />
      </button>

      {/* Like (Heart ♥) */}
      <button
        onClick={onLike}
        disabled={disabled}
        className="w-16 h-16 rounded-full bg-rose-primary text-white shadow-float flex items-center justify-center hover:bg-rose-dark hover:scale-110 active:scale-95 transition-all disabled:opacity-40"
        aria-label="Like profile"
      >
        <Heart className="w-8 h-8 fill-white stroke-[2.5]" />
      </button>

      {/* Boost / Sparkle */}
      <button
        onClick={onSuperlike || onLike}
        disabled={disabled}
        className="w-12 h-12 rounded-full bg-white border border-gray-100 shadow-sm flex items-center justify-center text-purple-500 hover:bg-purple-50 hover:scale-110 active:scale-95 transition-all disabled:opacity-40"
        aria-label="Boost profile"
      >
        <Zap className="w-5 h-5 fill-purple-500" />
      </button>
    </div>
  );
};
