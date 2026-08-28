import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { AuthFlow, AuthScreenStep } from './AuthFlow';
import { X } from 'lucide-react';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialMode?: 'signin' | 'signup';
  initialStep?: AuthScreenStep;
}

export const AuthModal: React.FC<AuthModalProps> = ({
  isOpen,
  onClose,
  initialMode = 'signup',
  initialStep = 'landing',
}) => {
  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-0 sm:p-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ duration: 0.25 }}
          className="bg-white w-full max-w-md h-full sm:h-[88vh] sm:max-h-[720px] rounded-none sm:rounded-4xl shadow-2xl relative overflow-hidden flex flex-col"
        >
          {/* Close button for modal dismiss */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 z-20 w-8 h-8 rounded-full bg-gray-100 hover:bg-gray-200 text-gray-500 flex items-center justify-center transition-colors active:scale-95 cursor-pointer"
            aria-label="Close modal"
          >
            <X className="w-4 h-4" />
          </button>

          {/* Render Full Flow */}
          <div className="flex-1 overflow-y-auto no-scrollbar">
            <AuthFlow
              initialStep={initialStep}
              initialMode={initialMode}
              onSuccess={onClose}
              onClose={onClose}
            />
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
