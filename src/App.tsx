import React, { useState, useEffect } from 'react';
import { AuthProvider, useAuth } from './context/AuthContext';
import { DatingProvider, useDating } from './context/DatingContext';
import { ResponsiveFrame, ScreenPreviewMode } from './components/layout/ResponsiveFrame';
import { AppHeader } from './components/layout/AppHeader';
import { BottomNav } from './components/layout/BottomNav';
import { SplashScreen } from './components/onboarding/SplashScreen';
import { WalkthroughCarousel } from './components/onboarding/WalkthroughCarousel';
import { AuthModal } from './components/auth/AuthModal';
import { AuthLandingScreen } from './components/auth/AuthLandingScreen';
import { PhoneInputScreen } from './components/auth/PhoneInputScreen';
import { PhoneVerificationScreen } from './components/auth/PhoneVerificationScreen';
import { SwipeCard } from './components/discovery/SwipeCard';
import { ActionControls } from './components/discovery/ActionControls';
import { ProfileDetailModal } from './components/discovery/ProfileDetailModal';
import { MatchCelebrationModal } from './components/matching/MatchCelebrationModal';
import { MatchesTab } from './components/matching/MatchesTab';
import { DatesTab } from './components/dates/DatesTab';
import { PlanDateScreen } from './components/dates/PlanDateScreen';
import { FlaggedChatScreen } from './components/safety/FlaggedChatScreen';
import { BlockedScreen } from './components/safety/BlockedScreen';
import { MessagesTab } from './components/messages/MessagesTab';
import { ProfileView } from './components/profile/ProfileView';
import { PreferencesModal } from './components/profile/PreferencesModal';
import { UserProfile } from './types';
import { Heart, RefreshCw, Sparkles } from 'lucide-react';
import { Button } from './components/ui/Button';

const MainAppContent: React.FC = () => {
  const { user, isAuthenticated, signIn } = useAuth();
  const {
    activeTab,
    setActiveTab,
    discoverProfiles,
    currentProfile,
    swipeProfile,
    rewindLastSwipe,
    canRewind,
    activeConversation,
    newMatch,
    closeMatchCelebration,
    openChat,
    createDateInvite,
    resetAllData,
  } = useDating();

  const [hasCompletedSplash, setHasCompletedSplash] = useState(false);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [authInitialMode, setAuthInitialMode] = useState<'signin' | 'signup'>('signup');
  const [selectedProfileForDetails, setSelectedProfileForDetails] = useState<UserProfile | null>(null);
  const [isPreferencesOpen, setIsPreferencesOpen] = useState(false);
  
  // Screen Preview selector state (allows direct jumping to any attached screen)
  const [screenPreviewOverride, setScreenPreviewOverride] = useState<ScreenPreviewMode | null>(null);
  const [previewPhone, setPreviewPhone] = useState('+234 7089904578');
  const prevAuthRef = React.useRef(isAuthenticated);

  useEffect(() => {
    if (prevAuthRef.current && !isAuthenticated) {
      setScreenPreviewOverride(null);
    }
    prevAuthRef.current = isAuthenticated;
  }, [isAuthenticated]);

  const handleSelectScreenPreview = (mode: ScreenPreviewMode) => {
    if (mode === 'app' && isAuthenticated) {
      setScreenPreviewOverride(null);
    } else {
      setScreenPreviewOverride(mode);
    }
  };

  // Desktop keyboard swiping navigation listener
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (activeTab !== 'discover' || selectedProfileForDetails || isPreferencesOpen || isAuthModalOpen) return;
      if (e.key === 'ArrowLeft') {
        swipeProfile(false);
      } else if (e.key === 'ArrowRight') {
        swipeProfile(true);
      } else if (e.key === 'ArrowUp') {
        swipeProfile(true);
      } else if (e.key === ' ' && currentProfile) {
        setSelectedProfileForDetails(currentProfile);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeTab, currentProfile, selectedProfileForDetails, isPreferencesOpen, isAuthModalOpen, swipeProfile]);

  // 1. Splash Screen
  if (!hasCompletedSplash) {
    return <SplashScreen onComplete={() => setHasCompletedSplash(true)} />;
  }

  // Direct Screen Previews (when selected via top bar or deep linked)
  if (screenPreviewOverride === 'landing') {
    return (
      <ResponsiveFrame
        currentScreenPreview="landing"
        onSelectScreenPreview={handleSelectScreenPreview}
        onReplaySplash={() => setHasCompletedSplash(false)}
      >
        <div className="flex-1 flex items-center justify-center p-4 sm:p-8 bg-[#F8F9FA]">
          <div className="w-full max-w-md bg-white rounded-3xl sm:rounded-4xl shadow-xl border border-gray-100 overflow-hidden">
            <AuthLandingScreen
              isSignUp={true}
              onContinueWithEmail={() => {
                setAuthInitialMode('signup');
                setIsAuthModalOpen(true);
              }}
              onUsePhoneNumber={() => setScreenPreviewOverride('phone_input')}
              onSocialLogin={async (p) => {
                await signIn(`demo.${p.toLowerCase()}@datecircle.com`);
                setScreenPreviewOverride(null);
              }}
              onToggleMode={() => {}}
            />
          </div>
        </div>
        <AuthModal
          isOpen={isAuthModalOpen}
          onClose={() => setIsAuthModalOpen(false)}
          initialMode={authInitialMode}
          initialStep="email_form"
        />
      </ResponsiveFrame>
    );
  }

  if (screenPreviewOverride === 'phone_input') {
    return (
      <ResponsiveFrame
        currentScreenPreview="phone_input"
        onSelectScreenPreview={handleSelectScreenPreview}
        onReplaySplash={() => setHasCompletedSplash(false)}
      >
        <div className="flex-1 flex items-center justify-center p-4 sm:p-8 bg-[#F8F9FA]">
          <div className="w-full max-w-md bg-white rounded-3xl sm:rounded-4xl shadow-xl border border-gray-100 overflow-hidden">
            <PhoneInputScreen
              initialPhone="7089904578"
              onBack={() => setScreenPreviewOverride('landing')}
              onContinue={(enteredPhone) => {
                setPreviewPhone(enteredPhone);
                setScreenPreviewOverride('phone_verification');
              }}
            />
          </div>
        </div>
      </ResponsiveFrame>
    );
  }

  if (screenPreviewOverride === 'phone_verification') {
    return (
      <ResponsiveFrame
        currentScreenPreview="phone_verification"
        onSelectScreenPreview={handleSelectScreenPreview}
        onReplaySplash={() => setHasCompletedSplash(false)}
      >
        <div className="flex-1 flex items-center justify-center p-4 sm:p-8 bg-[#F8F9FA]">
          <div className="w-full max-w-md bg-white rounded-3xl sm:rounded-4xl shadow-xl border border-gray-100 overflow-hidden">
            <PhoneVerificationScreen
              phoneNumber={previewPhone}
              initialCode="799"
              onBack={() => setScreenPreviewOverride('phone_input')}
              onVerified={async () => {
                await signIn('demo.phone@datecircle.com');
                setScreenPreviewOverride(null);
              }}
            />
          </div>
        </div>
      </ResponsiveFrame>
    );
  }

  if (screenPreviewOverride === 'plan_date') {
    return (
      <ResponsiveFrame
        currentScreenPreview="plan_date"
        onSelectScreenPreview={handleSelectScreenPreview}
        onReplaySplash={() => setHasCompletedSplash(false)}
      >
        <div className="flex-1 flex items-center justify-center p-4 sm:p-8 bg-[#F8F9FA]">
          <div className="w-full max-w-md bg-white rounded-3xl sm:rounded-4xl shadow-xl border border-gray-100 overflow-hidden">
            <PlanDateScreen
              onBack={() => handleSelectScreenPreview('app')}
              onSendInvite={(data) => {
                createDateInvite(data);
              }}
              onNavigateTab={(tab) => {
                setActiveTab(tab);
                handleSelectScreenPreview('app');
              }}
            />
          </div>
        </div>
      </ResponsiveFrame>
    );
  }

  if (screenPreviewOverride === 'flagged_chat') {
    return (
      <ResponsiveFrame
        currentScreenPreview="flagged_chat"
        onSelectScreenPreview={handleSelectScreenPreview}
        onReplaySplash={() => setHasCompletedSplash(false)}
      >
        <div className="flex-1 flex items-center justify-center p-4 sm:p-8 bg-[#F8F9FA]">
          <div className="w-full max-w-md bg-white rounded-3xl sm:rounded-4xl shadow-xl border border-gray-100 overflow-hidden">
            <FlaggedChatScreen
              onBack={() => handleSelectScreenPreview('app')}
              onBlock={() => setScreenPreviewOverride('blocked_screen')}
              onDismiss={() => handleSelectScreenPreview('app')}
              onOpenSettings={() => setIsPreferencesOpen(true)}
            />
          </div>
        </div>
      </ResponsiveFrame>
    );
  }

  if (screenPreviewOverride === 'blocked_screen') {
    return (
      <ResponsiveFrame
        currentScreenPreview="blocked_screen"
        onSelectScreenPreview={handleSelectScreenPreview}
        onReplaySplash={() => setHasCompletedSplash(false)}
      >
        <div className="flex-1 flex items-center justify-center p-4 sm:p-8 bg-[#F8F9FA]">
          <div className="w-full max-w-md bg-white rounded-3xl sm:rounded-4xl shadow-xl border border-gray-100 overflow-hidden">
            <BlockedScreen
              onDone={() => {
                setActiveTab('messages');
                handleSelectScreenPreview('app');
              }}
              onOpenSettings={() => setIsPreferencesOpen(true)}
            />
          </div>
        </div>
      </ResponsiveFrame>
    );
  }

  // 2. Onboarding / Auth Gate (when not logged in and not in direct override)
  if (!isAuthenticated && screenPreviewOverride !== 'app') {
    return (
      <ResponsiveFrame
        currentScreenPreview="walkthrough"
        onSelectScreenPreview={handleSelectScreenPreview}
        onReplaySplash={() => setHasCompletedSplash(false)}
      >
        <div className="flex-1 flex items-center justify-center p-4 sm:p-8 bg-[#F8F9FA]">
          <div className="w-full max-w-md bg-white rounded-3xl sm:rounded-4xl shadow-xl border border-gray-100 overflow-hidden">
            <WalkthroughCarousel
              onGetStarted={() => {
                setAuthInitialMode('signup');
                setIsAuthModalOpen(true);
              }}
              onSignIn={() => {
                setAuthInitialMode('signin');
                setIsAuthModalOpen(true);
              }}
            />
          </div>
        </div>
        <AuthModal
          isOpen={isAuthModalOpen}
          onClose={() => setIsAuthModalOpen(false)}
          initialMode={authInitialMode}
          initialStep="landing"
        />
      </ResponsiveFrame>
    );
  }

  // 3. Authenticated App Experience
  return (
    <ResponsiveFrame
      currentScreenPreview={screenPreviewOverride || 'app'}
      onSelectScreenPreview={handleSelectScreenPreview}
      onReplaySplash={() => setHasCompletedSplash(false)}
    >
      {/* Top Navigation Header */}
      <AppHeader onOpenPreferences={() => setIsPreferencesOpen(true)} />

      {/* Main Tab Content Area */}
      <div className="flex-1 overflow-hidden relative flex flex-col min-h-0 bg-[#F8F9FA]">
        {/* DISCOVER TAB */}
        {activeTab === 'discover' && (
          <div className="flex-1 flex flex-col items-center justify-between p-3 sm:p-6 w-full max-w-md lg:max-w-lg xl:max-w-xl mx-auto min-h-0 overflow-hidden">
            {/* Card Deck Area */}
            <div className="relative flex-1 w-full min-h-0 flex flex-col">
              {discoverProfiles.length > 0 ? (
                discoverProfiles.slice(0, 2).reverse().map((profile) => (
                  <SwipeCard
                    key={profile.id}
                    profile={profile}
                    onSwipe={(isLike) => swipeProfile(isLike)}
                    onOpenDetails={(p) => setSelectedProfileForDetails(p)}
                  />
                ))
              ) : (
                /* Empty Discovery State */
                <div className="h-full w-full rounded-3xl sm:rounded-4xl bg-white border border-gray-100 shadow-sm flex flex-col items-center justify-center p-6 sm:p-8 text-center my-auto">
                  <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-rose-light text-rose-primary flex items-center justify-center mb-3 sm:mb-4 shadow-sm">
                    <Heart className="w-8 h-8 sm:w-10 sm:h-10 fill-rose-primary" />
                  </div>
                  <h3 className="text-lg sm:text-xl font-bold text-slate-midnight mb-1">
                    You've Seen Everyone!
                  </h3>
                  <p className="text-xs sm:text-sm text-gray-500 max-w-xs leading-relaxed mb-6">
                    You've explored all compatible singles in your area. Reset demo profiles or update your dating preferences to discover more.
                  </p>
                  <div className="flex flex-wrap justify-center gap-2.5 sm:gap-3">
                    <Button
                      onClick={resetAllData}
                      size="md"
                      className="bg-rose-primary text-white rounded-xl text-xs sm:text-sm gap-1.5 shadow-sm"
                    >
                      <RefreshCw className="w-3.5 h-3.5" />
                      <span>Reset Profiles</span>
                    </Button>
                    <Button
                      onClick={() => setIsPreferencesOpen(true)}
                      variant="outline"
                      size="md"
                      className="rounded-xl text-xs sm:text-sm text-gray-700"
                    >
                      Preferences
                    </Button>
                  </div>
                </div>
              )}
            </div>

            {/* Bottom Swiping Action Controls */}
            {discoverProfiles.length > 0 && (
              <div className="w-full flex flex-col items-center gap-1 mt-2">
                <ActionControls
                  onPass={() => swipeProfile(false)}
                  onLike={() => swipeProfile(true)}
                  onSuperlike={() => swipeProfile(true)}
                  onRewind={rewindLastSwipe}
                  canRewind={canRewind}
                />
                {/* Desktop keyboard hint */}
                <div className="hidden md:flex items-center gap-3 text-[11px] text-gray-400 font-medium mt-1">
                  <span>← Pass</span>
                  <span>•</span>
                  <span>↑ Superlike</span>
                  <span>•</span>
                  <span>→ Like</span>
                  <span>•</span>
                  <span>Space Details</span>
                </div>
              </div>
            )}
          </div>
        )}

        {/* MATCHES TAB */}
        {activeTab === 'matches' && <MatchesTab />}

        {/* DATES TAB */}
        {activeTab === 'dates' && <DatesTab />}

        {/* MESSAGES TAB */}
        {activeTab === 'messages' && <MessagesTab />}

        {/* PROFILE TAB */}
        {activeTab === 'profile' && <ProfileView />}
      </div>

      {/* Persistent Bottom Navigation (mobile only) */}
      {!activeConversation && <BottomNav />}

      {/* Profile Detail Modal */}
      <ProfileDetailModal
        profile={selectedProfileForDetails}
        isOpen={!!selectedProfileForDetails}
        onClose={() => setSelectedProfileForDetails(null)}
        onLike={() => swipeProfile(true)}
        onPass={() => swipeProfile(false)}
        onDirectMessage={() => {
          const result = swipeProfile(true);
          setSelectedProfileForDetails(null);
          if (result?.isMatch && result.match) {
            closeMatchCelebration();
            openChat(`conv-${result.match.id}`);
          }
        }}
      />

      {/* Match Celebration Modal */}
      <MatchCelebrationModal
        matchedProfile={newMatch?.profile || null}
        isOpen={!!newMatch}
        onClose={closeMatchCelebration}
        onSayHello={() => {
          if (newMatch) {
            openChat(`conv-${newMatch.match.id}`);
            closeMatchCelebration();
          }
        }}
      />

      {/* Preferences Modal */}
      <PreferencesModal
        isOpen={isPreferencesOpen}
        onClose={() => setIsPreferencesOpen(false)}
      />

      {/* Auth Modal for switching accounts */}
      <AuthModal
        isOpen={isAuthModalOpen}
        onClose={() => setIsAuthModalOpen(false)}
        initialMode={authInitialMode}
      />
    </ResponsiveFrame>
  );
};

export function App() {
  return (
    <AuthProvider>
      <DatingProvider>
        <MainAppContent />
      </DatingProvider>
    </AuthProvider>
  );
}

export default App;
