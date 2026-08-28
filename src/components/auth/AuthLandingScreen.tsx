import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Button } from '../ui/Button';

interface AuthLandingScreenProps {
  onContinueWithEmail: () => void;
  onUsePhoneNumber: () => void;
  onSocialLogin: (provider: string) => void;
  isSignUp?: boolean;
  onToggleMode?: () => void;
}

export const AuthLandingScreen: React.FC<AuthLandingScreenProps> = ({
  onContinueWithEmail,
  onUsePhoneNumber,
  onSocialLogin,
  isSignUp = true,
  onToggleMode,
}) => {
  const [socialLoading, setSocialLoading] = useState<string | null>(null);

  const handleSocial = (provider: string) => {
    setSocialLoading(provider);
    onSocialLogin(provider);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -15 }}
      transition={{ duration: 0.3 }}
      className="h-full min-h-[92vh] sm:min-h-0 bg-white flex flex-col justify-between p-6 sm:p-8 max-w-md mx-auto select-none"
    >
      {/* Top Section with Centered Brand Ribbon Heart Logo */}
      <div className="flex-1 flex flex-col items-center justify-center pt-8 sm:pt-12">
        {/* Ribbon Heart Logo Container */}
        <motion.div
          initial={{ scale: 0.85, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.1, duration: 0.4 }}
          className="w-28 h-28 sm:w-32 sm:h-32 mb-8 flex items-center justify-center"
        >
          <img
            src="/assets/datecircle-logo.svg"
            alt="Date Circle Logo"
            className="w-full h-full object-contain filter drop-shadow-md"
          />
        </motion.div>

        {/* Title */}
        <h1 className="text-xl sm:text-2xl font-bold text-[#1A1D28] tracking-tight mb-8">
          {isSignUp ? 'Sign up to continue' : 'Sign in to continue'}
        </h1>

        {/* Primary Action Buttons */}
        <div className="w-full space-y-3.5 max-w-xs">
          {/* Continue with email */}
          <button
            onClick={onContinueWithEmail}
            className="w-full bg-[#E94057] hover:bg-[#D8324A] active:scale-[0.99] text-white rounded-2xl py-4 font-semibold text-sm shadow-md shadow-rose-500/20 transition-all flex items-center justify-center cursor-pointer"
          >
            Continue with email
          </button>

          {/* Use phone number */}
          <button
            onClick={onUsePhoneNumber}
            className="w-full bg-white hover:bg-rose-50/50 active:scale-[0.99] text-[#E94057] border border-gray-200/90 rounded-2xl py-4 font-semibold text-sm transition-all flex items-center justify-center cursor-pointer"
          >
            Use phone number
          </button>
        </div>

        {/* Divider: "or sign up with" */}
        <div className="w-full max-w-xs relative my-7 flex items-center justify-center">
          <div className="w-full border-t border-gray-200"></div>
          <span className="absolute bg-white px-3 text-[11px] text-gray-500 font-medium tracking-wide">
            or {isSignUp ? 'sign up with' : 'sign in with'}
          </span>
        </div>

        {/* Social Login 3-Box Row */}
        <div className="flex items-center justify-center gap-4 mb-2">
          {/* Facebook */}
          <button
            onClick={() => handleSocial('Facebook')}
            disabled={!!socialLoading}
            aria-label="Continue with Facebook"
            className="w-14 h-14 rounded-2xl border border-gray-200 bg-white hover:bg-rose-50/40 hover:border-rose-300 text-[#E94057] font-bold text-xl flex items-center justify-center transition-all active:scale-95 shadow-xs cursor-pointer disabled:opacity-60"
          >
            {socialLoading === 'Facebook' ? (
              <span className="w-4 h-4 border-2 border-[#E94057] border-t-transparent rounded-full animate-spin"></span>
            ) : (
              <span>f</span>
            )}
          </button>

          {/* Google */}
          <button
            onClick={() => handleSocial('Google')}
            disabled={!!socialLoading}
            aria-label="Continue with Google"
            className="w-14 h-14 rounded-2xl border border-gray-200 bg-white hover:bg-rose-50/40 hover:border-rose-300 text-[#E94057] font-bold text-xl flex items-center justify-center transition-all active:scale-95 shadow-xs cursor-pointer disabled:opacity-60"
          >
            {socialLoading === 'Google' ? (
              <span className="w-4 h-4 border-2 border-[#E94057] border-t-transparent rounded-full animate-spin"></span>
            ) : (
              <span>G</span>
            )}
          </button>

          {/* Apple */}
          <button
            onClick={() => handleSocial('Apple')}
            disabled={!!socialLoading}
            aria-label="Continue with Apple"
            className="w-14 h-14 rounded-2xl border border-gray-200 bg-white hover:bg-rose-50/40 hover:border-rose-300 text-[#E94057] font-bold text-2xl flex items-center justify-center transition-all active:scale-95 shadow-xs cursor-pointer pb-0.5 disabled:opacity-60"
          >
            {socialLoading === 'Apple' ? (
              <span className="w-4 h-4 border-2 border-[#E94057] border-t-transparent rounded-full animate-spin"></span>
            ) : (
              <span></span>
            )}
          </button>
        </div>
      </div>

      {/* Footer Links & Mode Toggle */}
      <div className="pt-6 pb-2 text-center space-y-3">
        {onToggleMode && (
          <p className="text-xs text-gray-500">
            {isSignUp ? 'Already have an account?' : "Don't have an account?"}{' '}
            <button
              onClick={onToggleMode}
              className="text-[#E94057] font-bold hover:underline"
            >
              {isSignUp ? 'Sign in' : 'Sign up'}
            </button>
          </p>
        )}

        <div className="flex justify-center items-center gap-6 text-xs text-[#E94057] font-medium">
          <a href="#terms" className="hover:underline">
            Terms of use
          </a>
          <a href="#privacy" className="hover:underline">
            Privacy Policy
          </a>
        </div>
      </div>
    </motion.div>
  );
};
