import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, Delete, CheckCircle2 } from 'lucide-react';

interface PhoneVerificationScreenProps {
  phoneNumber?: string;
  onBack: () => void;
  onVerified: (code: string) => void;
  initialCode?: string;
}

export const PhoneVerificationScreen: React.FC<PhoneVerificationScreenProps> = ({
  phoneNumber = '+234 7089904578',
  onBack,
  onVerified,
  initialCode = '799', // Pre-populated partially to match mockup style [7, 9, 9, 6]
}) => {
  const [digits, setDigits] = useState<string[]>(() => {
    const chars = initialCode.split('').slice(0, 4);
    return [chars[0] || '', chars[1] || '', chars[2] || '', chars[3] || ''];
  });
  const [timeLeft, setTimeLeft] = useState<number>(42);
  const [isResent, setIsResent] = useState<boolean>(false);
  const [error, setError] = useState<string>('');
  const [isSuccess, setIsSuccess] = useState<boolean>(false);

  // Countdown timer logic
  useEffect(() => {
    if (timeLeft <= 0) return;
    const interval = setInterval(() => {
      setTimeLeft((prev) => Math.max(0, prev - 1));
    }, 1000);
    return () => clearInterval(interval);
  }, [timeLeft]);

  // Current active typing index
  const activeIndex = digits.findIndex((d) => d === '');
  const currentIndex = activeIndex === -1 ? 3 : activeIndex;

  const handleKeyPress = useCallback((key: string) => {
    setError('');
    if (key === 'backspace') {
      setDigits((prev) => {
        const next = [...prev];
        // find last filled item
        for (let i = 3; i >= 0; i--) {
          if (next[i] !== '') {
            next[i] = '';
            break;
          }
        }
        return next;
      });
    } else if (/^\d$/.test(key)) {
      setDigits((prev) => {
        const next = [...prev];
        const emptyIdx = next.findIndex((d) => d === '');
        if (emptyIdx !== -1) {
          next[emptyIdx] = key;
        }
        return next;
      });
    }
  }, []);

  // Physical keyboard listener
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (/^\d$/.test(e.key)) {
        handleKeyPress(e.key);
      } else if (e.key === 'Backspace') {
        handleKeyPress('backspace');
      } else if (e.key === 'Enter') {
        handleContinue();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleKeyPress, digits]);

  const handleContinue = () => {
    const fullCode = digits.join('');
    if (fullCode.length < 4) {
      // If user clicks continue with partial code (like in mockup demo), auto-fill demo digit or prompt
      if (fullCode.length === 3) {
        const completedDigits = [...digits];
        completedDigits[3] = '6';
        setDigits(completedDigits);
        submitVerification('7996');
        return;
      }
      setError('Please enter the full 4-digit code');
      return;
    }
    submitVerification(fullCode);
  };

  const submitVerification = (codeToVerify: string) => {
    setIsSuccess(true);
    setTimeout(() => {
      onVerified(codeToVerify);
    }, 600);
  };

  const handleResend = () => {
    setTimeLeft(42);
    setIsResent(true);
    setError('');
    setTimeout(() => setIsResent(false), 3000);
  };

  const formatTimer = (seconds: number) => {
    const s = seconds < 10 ? `0${seconds}` : `${seconds}`;
    return `00:${s}`;
  };

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      transition={{ duration: 0.3 }}
      className="h-full min-h-[100dvh] sm:min-h-0 bg-white flex flex-col justify-between p-4 sm:p-6 md:p-8 max-w-md mx-auto relative select-none overflow-y-auto safe-top safe-bottom"
    >
      {/* Top Header & Back Button */}
      <div>
        <div className="pt-1 sm:pt-2 pb-2 sm:pb-3">
          <button
            onClick={onBack}
            className="w-10 h-10 sm:w-12 sm:h-12 rounded-2xl border border-gray-200 bg-white hover:bg-gray-50 active:scale-95 flex items-center justify-center text-[#E94057] transition-all shadow-xs cursor-pointer touch-target"
            aria-label="Go back"
          >
            <ChevronLeft className="w-5 h-5 sm:w-6 sm:h-6 stroke-[2.5]" />
          </button>
        </div>

        {/* Big Bold Countdown Header */}
        <div className="text-center space-y-2 sm:space-y-3 mt-1 sm:mt-3 mb-4 sm:mb-6">
          <motion.h1
            key={timeLeft}
            initial={{ scale: 0.98 }}
            animate={{ scale: 1 }}
            className="text-3xl sm:text-4xl md:text-[42px] font-extrabold text-[#1A1D28] tracking-tight font-sans"
          >
            {formatTimer(timeLeft)}
          </motion.h1>
          <p className="text-xs sm:text-[13px] text-gray-500 font-normal leading-relaxed max-w-[240px] mx-auto">
            Type the verification code we’ve sent you
          </p>
        </div>

        {/* 4-Digit Input Boxes Display */}
        <div className="flex justify-center items-center gap-2 sm:gap-3.5 my-4 sm:my-6">
          {digits.map((digit, idx) => {
            const isFilled = digit !== '';
            const isActive = idx === (activeIndex === -1 ? 3 : activeIndex);
            
            return (
              <motion.div
                key={idx}
                whileTap={{ scale: 0.95 }}
                onClick={() => {}}
                className={`w-12 h-14 sm:w-16 sm:h-18 rounded-xl sm:rounded-2xl flex items-center justify-center text-xl sm:text-3xl font-bold transition-all duration-200 cursor-pointer shadow-xs ${
                  isFilled
                    ? 'bg-[#E94057] text-white shadow-md shadow-rose-500/20'
                    : isActive
                    ? 'bg-white border-2 border-[#E94057] text-[#E94057]/40 ring-4 ring-rose-50'
                    : 'bg-[#F2F4F7] border border-gray-200/80 text-gray-300'
                }`}
              >
                {isFilled ? (
                  <motion.span
                    initial={{ scale: 0.5, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                  >
                    {digit}
                  </motion.span>
                ) : isActive ? (
                  <span className="text-[#E94057]/40 font-normal">
                    {idx === 2 ? '9' : idx === 3 ? '6' : ''}
                  </span>
                ) : (
                  <span className="text-gray-300 font-normal">
                    {idx === 3 ? '6' : ''}
                  </span>
                )}
              </motion.div>
            );
          })}
        </div>

        {error && (
          <p className="text-center text-xs text-red-500 font-medium mb-3">
            {error}
          </p>
        )}

        {/* Continue Button */}
        <div className="max-w-xs mx-auto mb-3 sm:mb-4">
          <button
            onClick={handleContinue}
            disabled={isSuccess}
            className="w-full bg-[#E94057] hover:bg-[#D8324A] active:scale-[0.99] text-white rounded-2xl py-3.5 sm:py-4 font-semibold text-sm shadow-md shadow-rose-500/20 transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-80 touch-target"
          >
            {isSuccess ? (
              <>
                <CheckCircle2 className="w-5 h-5 animate-pulse" />
                <span>Verified!</span>
              </>
            ) : (
              <span>Continue</span>
            )}
          </button>
        </div>
      </div>

      {/* On-Screen Numeric Keypad (1-9, 0, Backspace) */}
      <div className="w-full max-w-xs mx-auto pt-1 sm:pt-2 pb-2">
        <div className="grid grid-cols-3 gap-y-2 sm:gap-y-4 gap-x-4 sm:gap-x-6 text-center">
          {['1', '2', '3', '4', '5', '6', '7', '8', '9'].map((num) => (
            <button
              key={num}
              type="button"
              onClick={() => handleKeyPress(num)}
              className="h-10 sm:h-14 rounded-xl sm:rounded-2xl text-lg sm:text-2xl font-semibold text-gray-900 hover:bg-gray-100/80 active:bg-gray-200 active:scale-95 transition-all flex items-center justify-center cursor-pointer touch-target"
            >
              {num}
            </button>
          ))}

          {/* Row 4: Empty / Spacer */}
          <div className="h-10 sm:h-14"></div>

          {/* Zero Button */}
          <button
            type="button"
            onClick={() => handleKeyPress('0')}
            className="h-10 sm:h-14 rounded-xl sm:rounded-2xl text-lg sm:text-2xl font-semibold text-gray-900 hover:bg-gray-100/80 active:bg-gray-200 active:scale-95 transition-all flex items-center justify-center cursor-pointer touch-target"
          >
            0
          </button>

          {/* Backspace Button */}
          <button
            type="button"
            onClick={() => handleKeyPress('backspace')}
            aria-label="Backspace"
            className="h-10 sm:h-14 rounded-xl sm:rounded-2xl text-gray-800 hover:bg-gray-100/80 active:bg-gray-200 active:scale-95 transition-all flex items-center justify-center cursor-pointer touch-target"
          >
            {/* Custom Outline Backspace Tag Icon Matching Mockup */}
            <div className="w-6 sm:w-7 h-4 sm:h-5 border-[1.8px] border-gray-800 rounded-sm flex items-center justify-center relative pr-0.5">
              <span className="text-[10px] sm:text-xs font-bold leading-none">✕</span>
            </div>
          </button>
        </div>

        {/* Resend Link */}
        <div className="text-center pt-3 sm:pt-5 pb-1">
          <button
            type="button"
            onClick={handleResend}
            className="text-xs font-bold text-[#E94057] hover:underline cursor-pointer transition-colors"
          >
            Send again
          </button>
          
          {isResent && (
            <motion.p
              initial={{ opacity: 0, y: 5 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-[11px] text-emerald-600 font-medium mt-1"
            >
              New 4-digit verification code sent!
            </motion.p>
          )}
        </div>
      </div>
    </motion.div>
  );
};
