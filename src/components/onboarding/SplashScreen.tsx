import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { assetUrl } from '../../lib/utils';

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
        initial={{ scale: 0.85, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        className="flex flex-col items-center justify-center text-center"
      >
        {/* Intertwined Heart Logo */}
        <div className="w-24 h-24 sm:w-28 sm:h-28 relative flex items-center justify-center mb-6">
          <img
            src={assetUrl('/assets/datecircle-logo.svg')}
            alt="Date Circle Logo"
            className="w-full h-full object-contain filter drop-shadow-xs"
          />
        </div>

        {/* Date Circle Script Typography */}
        <motion.h1
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25, duration: 0.5 }}
          className="font-script text-4xl sm:text-5xl font-normal tracking-wide text-[#1A1D28]"
        >
          Date Circle
        </motion.h1>
      </motion.div>
    </div>
  );
};
