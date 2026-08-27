import React, { useEffect } from 'react';
import { motion } from 'framer-motion';

interface SplashScreenProps {
  onComplete: () => void;
}

export const SplashScreen: React.FC<SplashScreenProps> = ({ onComplete }) => {
  useEffect(() => {
    const timer = setTimeout(() => {
      onComplete();
    }, 2200);
    return () => clearTimeout(timer);
  }, [onComplete]);

  return (
    <div className="fixed inset-0 z-50 bg-white flex flex-col items-center justify-center p-6 select-none">
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="flex flex-col items-center justify-center text-center"
      >
        {/* Intertwined Heart Logo */}
        <div className="w-28 h-28 relative flex items-center justify-center mb-6">
          <img
            src="/assets/datecircle-logo.svg"
            alt="Date Circle Logo"
            className="w-full h-full object-contain filter drop-shadow-sm"
          />
        </div>

        {/* Date Circle Script Typography */}
        <motion.h1
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.6 }}
          className="text-script text-4xl sm:text-5xl font-semibold tracking-wide text-slate-midnight"
        >
          Date Circle
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6, duration: 0.5 }}
          className="mt-3 text-xs tracking-[0.25em] text-gray-400 uppercase font-medium"
        >
          Turn Matches Into Real Dates
        </motion.p>
      </motion.div>
    </div>
  );
};
