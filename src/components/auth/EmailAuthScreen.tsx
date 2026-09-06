import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ChevronLeft, Mail, Lock, User, Sparkles } from 'lucide-react';
import { Button } from '../ui/Button';
import { Input } from '../ui/Input';

interface EmailAuthScreenProps {
  isSignUp: boolean;
  onBack: () => void;
  onSubmit: (data: { email: string; fullName?: string; password?: string }) => Promise<void>;
  onToggleMode: () => void;
}

export const EmailAuthScreen: React.FC<EmailAuthScreenProps> = ({
  isSignUp,
  onBack,
  onSubmit,
  onToggleMode,
}) => {
  const [email, setEmail] = useState('demo.user@datecircle.com');
  const [fullName, setFullName] = useState(isSignUp ? 'Jake Adeleke' : '');
  const [password, setPassword] = useState('••••••••');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) {
      setError('Please enter your email address');
      return;
    }
    if (isSignUp && !fullName.trim()) {
      setError('Please enter your full name');
      return;
    }
    setError('');
    setIsLoading(true);
    try {
      await onSubmit({ email, fullName, password });
    } catch (err: any) {
      setError(err?.message || 'Authentication failed. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      transition={{ duration: 0.3 }}
      className="h-full min-h-[100dvh] sm:min-h-0 bg-white flex flex-col justify-between p-4 sm:p-6 md:p-8 max-w-md mx-auto select-none overflow-y-auto safe-top safe-bottom"
    >
      <div>
        {/* Top Back Button */}
        <div className="pt-1 sm:pt-2 pb-3 sm:pb-4">
          <button
            onClick={onBack}
            className="w-10 h-10 sm:w-12 sm:h-12 rounded-2xl border border-gray-200 bg-white hover:bg-gray-50 active:scale-95 flex items-center justify-center text-[#E94057] transition-all shadow-xs cursor-pointer touch-target"
            aria-label="Go back"
          >
            <ChevronLeft className="w-5 h-5 sm:w-6 sm:h-6 stroke-[2.5]" />
          </button>
        </div>

        {/* Heading */}
        <div className="space-y-2 mt-2 mb-6">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-[#1A1D28] tracking-tight">
            {isSignUp ? 'Create your Account' : 'Welcome back'}
          </h1>
          <p className="text-xs sm:text-[13px] text-gray-500 font-normal leading-relaxed">
            {isSignUp
              ? 'Join Date Circle to find genuine connections and plan memorable dates.'
              : 'Enter your credentials to access your matches and date plans.'}
          </p>
        </div>

        {/* Form Fields */}
        <form onSubmit={handleSubmit} className="space-y-4">
          {isSignUp && (
            <Input
              label="Full Name"
              placeholder="e.g. Jake Adeleke"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              icon={<User className="w-4 h-4 text-gray-400" />}
              required
            />
          )}

          <Input
            label="Email Address"
            type="email"
            placeholder="you@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            icon={<Mail className="w-4 h-4 text-gray-400" />}
            required
          />

          <Input
            label="Password"
            type="password"
            placeholder="••••••••"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            icon={<Lock className="w-4 h-4 text-gray-400" />}
            required
          />

          {error && <p className="text-xs text-red-500 font-medium">{error}</p>}

          <div className="pt-2">
            <button
              type="submit"
              disabled={isLoading}
              className="w-full bg-[#E94057] hover:bg-[#D8324A] active:scale-[0.99] text-white rounded-2xl py-4 font-semibold text-sm shadow-md shadow-rose-500/20 transition-all flex items-center justify-center cursor-pointer disabled:opacity-80"
            >
              {isLoading ? (
                <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
              ) : isSignUp ? (
                'Create Account'
              ) : (
                'Sign In'
              )}
            </button>
          </div>
        </form>
      </div>

      {/* Footer Toggle */}
      <div className="pt-6 pb-2 text-center">
        <p className="text-xs text-gray-500">
          {isSignUp ? 'Already have an account?' : "Don't have an account?"}{' '}
          <button
            onClick={onToggleMode}
            className="text-[#E94057] font-bold hover:underline"
          >
            {isSignUp ? 'Sign in' : 'Sign up'}
          </button>
        </p>
      </div>
    </motion.div>
  );
};
