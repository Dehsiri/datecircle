import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Button } from '../ui/Button';
import { assetUrl } from '../../lib/utils';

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
  const [legalDoc, setLegalDoc] = useState<'terms' | 'privacy' | null>(null);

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
      className="h-full min-h-screen min-h-[100dvh] sm:min-h-0 bg-white flex flex-col justify-between p-4 sm:p-8 max-w-md mx-auto select-none safe-top safe-bottom overflow-y-auto no-scrollbar relative"
    >
      {/* Top Section with Centered Brand Ribbon Heart Logo */}
      <div className="flex-1 flex flex-col items-center justify-center pt-4 sm:pt-8">
        {/* Ribbon Heart Logo Container */}
        <motion.div
          initial={{ scale: 0.85, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.1, duration: 0.4 }}
          className="w-20 h-20 sm:w-28 sm:h-28 mb-4 sm:mb-8 flex items-center justify-center shrink-0"
        >
          <img
            src={assetUrl('/assets/datecircle-logo.svg')}
            alt="Date Circle Logo"
            className="w-full h-full object-contain filter drop-shadow-md"
          />
        </motion.div>

        {/* Title */}
        <h1 className="text-lg sm:text-2xl font-bold text-[#1A1D28] tracking-tight mb-4 sm:mb-8 text-center">
          {isSignUp ? 'Sign up to continue' : 'Sign in to continue'}
        </h1>

        {/* Primary Action Buttons */}
        <div className="w-full space-y-2.5 sm:space-y-3.5 max-w-xs">
          {/* Continue with email */}
          <button
            onClick={onContinueWithEmail}
            className="w-full bg-[#E94057] hover:bg-[#D8324A] active:scale-[0.99] text-white rounded-2xl py-3.5 sm:py-4 font-semibold text-xs sm:text-sm shadow-md shadow-rose-500/20 transition-all flex items-center justify-center cursor-pointer"
          >
            Continue with email
          </button>

          {/* Use phone number */}
          <button
            onClick={onUsePhoneNumber}
            className="w-full bg-white hover:bg-rose-50/50 active:scale-[0.99] text-[#E94057] border border-gray-200/90 rounded-2xl py-3.5 sm:py-4 font-semibold text-xs sm:text-sm transition-all flex items-center justify-center cursor-pointer"
          >
            Use phone number
          </button>
        </div>

        {/* Divider: "or sign up with" */}
        <div className="w-full max-w-xs relative my-4 sm:my-7 flex items-center justify-center">
          <div className="w-full border-t border-gray-200"></div>
          <span className="absolute bg-white px-3 text-[10px] sm:text-[11px] text-gray-500 font-medium tracking-wide">
            or {isSignUp ? 'sign up with' : 'sign in with'}
          </span>
        </div>

        {/* Social Login 3-Box Row */}
        <div className="flex items-center justify-center gap-3 sm:gap-4 mb-2">
          {/* Facebook */}
          <button
            onClick={() => handleSocial('Facebook')}
            disabled={!!socialLoading}
            aria-label="Continue with Facebook"
            className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl border border-gray-200 bg-white hover:bg-rose-50/40 hover:border-rose-300 text-[#E94057] font-bold text-lg sm:text-xl flex items-center justify-center transition-all active:scale-95 shadow-xs cursor-pointer disabled:opacity-60"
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
            className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl border border-gray-200 bg-white hover:bg-rose-50/40 hover:border-rose-300 text-[#E94057] font-bold text-lg sm:text-xl flex items-center justify-center transition-all active:scale-95 shadow-xs cursor-pointer disabled:opacity-60"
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
            className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl border border-gray-200 bg-white hover:bg-rose-50/40 hover:border-rose-300 text-[#E94057] font-bold text-xl sm:text-2xl flex items-center justify-center transition-all active:scale-95 shadow-xs cursor-pointer pb-0.5 disabled:opacity-60"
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
      <div className="pt-4 sm:pt-6 pb-2 text-center space-y-2.5 sm:space-y-3 shrink-0">
        {onToggleMode && (
          <p className="text-xs text-gray-500">
            {isSignUp ? 'Already have an account?' : "Don't have an account?"}{' '}
            <button
              onClick={onToggleMode}
              className="text-[#E94057] font-bold hover:underline cursor-pointer"
            >
              {isSignUp ? 'Sign in' : 'Sign up'}
            </button>
          </p>
        )}

        <div className="flex justify-center items-center gap-5 sm:gap-6 text-xs text-[#E94057] font-medium">
          <button
            type="button"
            onClick={() => setLegalDoc('terms')}
            className="hover:underline cursor-pointer"
          >
            Terms of use
          </button>
          <button
            type="button"
            onClick={() => setLegalDoc('privacy')}
            className="hover:underline cursor-pointer"
          >
            Privacy Policy
          </button>
        </div>
      </div>

      {legalDoc && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl p-5 max-w-sm w-full shadow-2xl text-left space-y-3">
            <h3 className="text-base font-bold text-[#1A1D28]">
              {legalDoc === 'terms' ? 'Terms of Use' : 'Privacy Policy'}
            </h3>
            <p className="text-xs text-gray-600 leading-relaxed">
              {legalDoc === 'terms'
                ? 'Date Circle encourages respectful, intentional connections and safe in-person meetups at public venues. Harassment, spam, or impersonation is strictly prohibited.'
                : 'Your profile details, preferences, matches, and date plans are stored locally in your browser during demo mode and are never shared with third parties.'}
            </p>
            <button
              type="button"
              onClick={() => setLegalDoc(null)}
              className="w-full py-2.5 rounded-xl bg-[#E94057] text-white text-xs font-bold hover:bg-[#D8324A] transition-colors cursor-pointer"
            >
              Got it
            </button>
          </div>
        </div>
      )}
    </motion.div>
  );
};
