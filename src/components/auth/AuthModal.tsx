import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuth } from '../../context/AuthContext';
import { Button } from '../ui/Button';
import { Input } from '../ui/Input';
import { Mail, Phone, Lock, User, ArrowLeft } from 'lucide-react';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialMode?: 'signin' | 'signup';
}

export const AuthModal: React.FC<AuthModalProps> = ({
  isOpen,
  onClose,
  initialMode = 'signup',
}) => {
  const { signIn, signUp } = useAuth();
  const [mode, setMode] = useState<'options' | 'email_form' | 'phone_form'>(
    'options'
  );
  const [isSignUp, setIsSignUp] = useState<boolean>(initialMode === 'signup');
  const [email, setEmail] = useState<string>('');
  const [password, setPassword] = useState<string>('');
  const [fullName, setFullName] = useState<string>('');
  const [phone, setPhone] = useState<string>('');
  const [error, setError] = useState<string>('');
  const [isLoading, setIsLoading] = useState<boolean>(false);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    try {
      if (isSignUp) {
        if (!fullName.trim()) {
          setError('Please enter your full name');
          setIsLoading(false);
          return;
        }
        await signUp(email, fullName);
      } else {
        await signIn(email);
      }
      onClose();
    } catch (err: any) {
      setError(err?.message || 'Authentication failed. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleSocialClick = async (provider: string) => {
    setIsLoading(true);
    // Instant demo login with provider
    await signIn(`demo.${provider.toLowerCase()}@datecircle.com`);
    setIsLoading(false);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 20 }}
        className="bg-white w-full max-w-sm rounded-4xl p-7 shadow-modal relative overflow-hidden text-center"
      >
        {/* Back Button if in Subform */}
        {mode !== 'options' && (
          <button
            onClick={() => setMode('options')}
            className="absolute top-6 left-6 p-2 rounded-full hover:bg-gray-100 text-gray-500 transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
        )}

        {/* Brand Heart Emblem */}
        <div className="w-16 h-16 mx-auto mb-4 flex items-center justify-center">
          <img
            src="/assets/datecircle-logo.svg"
            alt="Date Circle"
            className="w-full h-full object-contain"
          />
        </div>

        {mode === 'options' ? (
          <div>
            <h2 className="text-xl font-bold text-slate-midnight mb-6">
              {isSignUp ? 'Sign up to continue' : 'Welcome back'}
            </h2>

            {/* Main Action Buttons */}
            <div className="space-y-3">
              <Button
                onClick={() => setMode('email_form')}
                fullWidth
                size="lg"
                className="bg-rose-primary hover:bg-rose-dark text-white rounded-2xl py-3.5 font-semibold text-sm shadow-sm"
              >
                Continue with email
              </Button>

              <Button
                onClick={() => setMode('phone_form')}
                variant="outline"
                fullWidth
                size="lg"
                className="border-gray-200 hover:bg-rose-50/50 text-rose-primary font-semibold rounded-2xl py-3.5 text-sm"
              >
                Use phone number
              </Button>
            </div>

            {/* Social Divider */}
            <div className="relative my-6">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-gray-100"></div>
              </div>
              <div className="relative flex justify-center text-xs">
                <span className="bg-white px-3 text-gray-400 font-medium">
                  or {isSignUp ? 'sign up with' : 'sign in with'}
                </span>
              </div>
            </div>

            {/* Social Buttons */}
            <div className="flex justify-center items-center gap-4 mb-8">
              {/* Facebook */}
              <button
                onClick={() => handleSocialClick('facebook')}
                className="w-12 h-12 rounded-2xl border border-gray-100 flex items-center justify-center text-rose-primary hover:bg-rose-50/50 hover:border-rose-100 transition-all active:scale-95 shadow-sm font-bold text-lg"
              >
                f
              </button>

              {/* Google */}
              <button
                onClick={() => handleSocialClick('google')}
                className="w-12 h-12 rounded-2xl border border-gray-100 flex items-center justify-center text-rose-primary hover:bg-rose-50/50 hover:border-rose-100 transition-all active:scale-95 shadow-sm font-bold text-lg"
              >
                G
              </button>

              {/* Apple */}
              <button
                onClick={() => handleSocialClick('apple')}
                className="w-12 h-12 rounded-2xl border border-gray-100 flex items-center justify-center text-rose-primary hover:bg-rose-50/50 hover:border-rose-100 transition-all active:scale-95 shadow-sm font-bold text-lg"
              >
                
              </button>
            </div>

            {/* Toggle Mode */}
            <p className="text-xs text-gray-500 mb-6">
              {isSignUp ? 'Already have an account? ' : "Don't have an account? "}
              <button
                onClick={() => setIsSignUp(!isSignUp)}
                className="text-rose-primary font-bold hover:underline"
              >
                {isSignUp ? 'Sign in' : 'Create account'}
              </button>
            </p>

            {/* Legal Footers */}
            <div className="flex justify-center items-center gap-4 text-[11px] text-gray-400">
              <a href="#terms" className="hover:text-rose-primary transition-colors">
                Terms of use
              </a>
              <span>•</span>
              <a href="#privacy" className="hover:text-rose-primary transition-colors">
                Privacy Policy
              </a>
            </div>
          </div>
        ) : mode === 'email_form' ? (
          <form onSubmit={handleSubmit} className="space-y-4 text-left">
            <h3 className="text-lg font-bold text-center text-slate-midnight mb-2">
              {isSignUp ? 'Create your Account' : 'Sign in with Email'}
            </h3>

            {isSignUp && (
              <Input
                label="Full Name"
                placeholder="e.g. Jake Adeleke"
                value={fullName}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) => setFullName(e.target.value)}
                icon={<User className="w-4 h-4" />}
                required
              />
            )}

            <Input
              label="Email Address"
              type="email"
              placeholder="you@example.com"
              value={email}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) => setEmail(e.target.value)}
              icon={<Mail className="w-4 h-4" />}
              required
            />

            <Input
              label="Password"
              type="password"
              placeholder="••••••••"
              value={password}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) => setPassword(e.target.value)}
              icon={<Lock className="w-4 h-4" />}
              required
            />

            {error && <p className="text-xs text-red-500 font-medium">{error}</p>}

            <Button
              type="submit"
              fullWidth
              size="lg"
              isLoading={isLoading}
              className="mt-4 bg-rose-primary text-white rounded-2xl py-3.5 font-semibold"
            >
              {isSignUp ? 'Get Started' : 'Sign In'}
            </Button>
          </form>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4 text-left">
            <h3 className="text-lg font-bold text-center text-slate-midnight mb-2">
              Phone Number Login
            </h3>

            <Input
              label="Mobile Number"
              type="tel"
              placeholder="+234 801 234 5678"
              value={phone}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) => setPhone(e.target.value)}
              icon={<Phone className="w-4 h-4" />}
              required
            />

            <p className="text-[11px] text-gray-500 text-center leading-normal">
              We will send a 4-digit SMS verification code to verify your phone number.
            </p>

            <Button
              type="submit"
              fullWidth
              size="lg"
              isLoading={isLoading}
              className="mt-4 bg-rose-primary text-white rounded-2xl py-3.5 font-semibold"
            >
              Send Security Code
            </Button>
          </form>
        )}
      </motion.div>
    </div>
  );
};
