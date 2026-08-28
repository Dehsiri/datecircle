import React, { useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import { useAuth } from '../../context/AuthContext';
import { AuthLandingScreen } from './AuthLandingScreen';
import { PhoneInputScreen } from './PhoneInputScreen';
import { PhoneVerificationScreen } from './PhoneVerificationScreen';
import { EmailAuthScreen } from './EmailAuthScreen';

export type AuthScreenStep = 'landing' | 'phone_input' | 'phone_verification' | 'email_form';

interface AuthFlowProps {
  initialStep?: AuthScreenStep;
  initialMode?: 'signin' | 'signup';
  onSuccess?: () => void;
  onClose?: () => void;
}

export const AuthFlow: React.FC<AuthFlowProps> = ({
  initialStep = 'landing',
  initialMode = 'signup',
  onSuccess,
  onClose,
}) => {
  const { signIn, signUp } = useAuth();
  const [currentStep, setCurrentStep] = useState<AuthScreenStep>(initialStep);
  const [isSignUp, setIsSignUp] = useState<boolean>(initialMode === 'signup');
  const [phone, setPhone] = useState<string>('+234 7089904578');

  // Handle phone continuation -> verification screen
  const handlePhoneContinue = (enteredPhone: string) => {
    setPhone(enteredPhone);
    setCurrentStep('phone_verification');
  };

  // Handle successful OTP verification -> log in
  const handleOtpVerified = async (code: string) => {
    // Authenticate user with phone session
    const cleanedDigits = phone.replace(/[^\d]/g, '');
    const demoEmail = `user.${cleanedDigits || 'phone'}@datecircle.com`;
    await signIn(demoEmail);
    if (onSuccess) onSuccess();
    if (onClose) onClose();
  };

  // Handle Email submission
  const handleEmailSubmit = async (data: { email: string; fullName?: string; password?: string }) => {
    if (isSignUp) {
      await signUp(data.email, data.fullName || 'Date Circle Member');
    } else {
      await signIn(data.email);
    }
    if (onSuccess) onSuccess();
    if (onClose) onClose();
  };

  // Handle 1-tap social login
  const handleSocialLogin = async (provider: string) => {
    const providerSlug = provider.toLowerCase();
    await signIn(`demo.${providerSlug}@datecircle.com`);
    if (onSuccess) onSuccess();
    if (onClose) onClose();
  };

  return (
    <div className="w-full h-full relative overflow-hidden bg-white">
      <AnimatePresence mode="wait">
        {currentStep === 'landing' && (
          <AuthLandingScreen
            key="landing"
            isSignUp={isSignUp}
            onContinueWithEmail={() => setCurrentStep('email_form')}
            onUsePhoneNumber={() => setCurrentStep('phone_input')}
            onSocialLogin={handleSocialLogin}
            onToggleMode={() => setIsSignUp(!isSignUp)}
          />
        )}

        {currentStep === 'phone_input' && (
          <PhoneInputScreen
            key="phone_input"
            onBack={() => setCurrentStep('landing')}
            onContinue={handlePhoneContinue}
            initialPhone="7089904578"
          />
        )}

        {currentStep === 'phone_verification' && (
          <PhoneVerificationScreen
            key="phone_verification"
            phoneNumber={phone}
            onBack={() => setCurrentStep('phone_input')}
            onVerified={handleOtpVerified}
            initialCode="799"
          />
        )}

        {currentStep === 'email_form' && (
          <EmailAuthScreen
            key="email_form"
            isSignUp={isSignUp}
            onBack={() => setCurrentStep('landing')}
            onSubmit={handleEmailSubmit}
            onToggleMode={() => setIsSignUp(!isSignUp)}
          />
        )}
      </AnimatePresence>
    </div>
  );
};
