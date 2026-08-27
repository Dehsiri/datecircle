import React, { useState } from 'react';
import { AuthProvider, useAuth } from './context/AuthContext';
import { DatingProvider, useDating } from './context/DatingContext';
import { ResponsiveFrame } from './components/layout/ResponsiveFrame';
import { AppHeader } from './components/layout/AppHeader';
import { BottomNav } from './components/layout/BottomNav';
import { SplashScreen } from './components/onboarding/SplashScreen';
import { WalkthroughCarousel } from './components/onboarding/WalkthroughCarousel';
import { AuthModal } from './components/auth/AuthModal';
import { SwipeCard } from './components/discovery/SwipeCard';
import { ActionControls } from './components/discovery/ActionControls';
import { ProfileDetailModal } from './components/discovery/ProfileDetailModal';
import { MatchCelebrationModal } from './components/matching/MatchCelebrationModal';
import { MatchesTab } from './components/matching/MatchesTab';
import { DatesTab } from './components/dates/DatesTab';
import { ConversationList } from './components/messages/ConversationList';
import { ChatThread } from './components/messages/ChatThread';
import { ProfileView } from './components/profile/ProfileView';
import { PreferencesModal } from './components/profile/PreferencesModal';
import { UserProfile } from './types';
import { Heart, RefreshCw } from 'lucide-react';
import { Button } from './components/ui/Button';

const MainAppContent: React.FC = () => {
  const { user, isAuthenticated } = useAuth();
  const {
    activeTab,
    discoverProfiles,
    currentProfile,
    swipeProfile,
    activeConversation,
    newMatch,
    closeMatchCelebration,
    openChat,
    refreshData,
    resetAllData,
  } = useDating();

  const [hasCompletedSplash, setHasCompletedSplash] = useState(false);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [authInitialMode, setAuthInitialMode] = useState<'signin' | 'signup'>('signup');
  const [selectedProfileForDetails, setSelectedProfileForDetails] = useState<UserProfile | null>(null);
  const [isPreferencesOpen, setIsPreferencesOpen] = useState(false);

  // 1. Splash Screen
  if (!hasCompletedSplash) {
    return <SplashScreen onComplete={() => setHasCompletedSplash(true)} />;
  }

  // 2. Onboarding / Auth Gate
  if (!isAuthenticated) {
    return (
      <ResponsiveFrame>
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
        <AuthModal
          isOpen={isAuthModalOpen}
          onClose={() => setIsAuthModalOpen(false)}
          initialMode={authInitialMode}
        />
      </ResponsiveFrame>
    );
  }

  // 3. Authenticated App Experience
  return (
    <ResponsiveFrame>
      {/* Header */}
      <AppHeader onOpenPreferences={() => setIsPreferencesOpen(true)} />

      {/* Main Tab Content Area */}
      <div className="flex-1 overflow-hidden relative flex flex-col">
        {/* DISCOVER TAB */}
        {activeTab === 'discover' && (
          <div className="flex-1 flex flex-col p-4 relative overflow-hidden justify-between">
            {/* Card Deck Area */}
            <div className="relative flex-1 w-full max-h-[74vh] sm:max-h-[68vh] min-h-[420px]">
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
                <div className="h-full w-full rounded-4xl bg-white border border-gray-100 shadow-sm flex flex-col items-center justify-center p-8 text-center my-auto">
                  <div className="w-20 h-20 rounded-full bg-rose-light text-rose-primary flex items-center justify-center mb-4 shadow-sm">
                    <Heart className="w-10 h-10 fill-rose-primary" />
                  </div>
                  <h3 className="text-xl font-bold text-slate-midnight mb-1">
                    You've Seen Everyone!
                  </h3>
                  <p className="text-xs text-gray-500 max-w-xs leading-relaxed mb-6">
                    You've explored all compatible singles in your area. Reset demo profiles or update your dating preferences to discover more.
                  </p>
                  <div className="flex gap-3">
                    <Button
                      onClick={resetAllData}
                      size="md"
                      className="bg-rose-primary text-white rounded-xl text-xs gap-1.5 shadow-sm"
                    >
                      <RefreshCw className="w-3.5 h-3.5" />
                      <span>Reset Profiles</span>
                    </Button>
                    <Button
                      onClick={() => setIsPreferencesOpen(true)}
                      variant="outline"
                      size="md"
                      className="rounded-xl text-xs text-gray-700"
                    >
                      Preferences
                    </Button>
                  </div>
                </div>
              )}
            </div>

            {/* Bottom Swiping Action Controls */}
            {discoverProfiles.length > 0 && (
              <ActionControls
                onPass={() => swipeProfile(false)}
                onLike={() => swipeProfile(true)}
                onSuperlike={() => swipeProfile(true)}
                onRewind={resetAllData}
              />
            )}
          </div>
        )}

        {/* MATCHES TAB */}
        {activeTab === 'matches' && <MatchesTab />}

        {/* DATES TAB */}
        {activeTab === 'dates' && <DatesTab />}

        {/* MESSAGES TAB */}
        {activeTab === 'messages' && (
          activeConversation ? <ChatThread /> : <ConversationList />
        )}

        {/* PROFILE TAB */}
        {activeTab === 'profile' && <ProfileView />}
      </div>

      {/* Persistent Bottom Navigation */}
      {!activeConversation && <BottomNav />}

      {/* Profile Detail Modal */}
      <ProfileDetailModal
        profile={selectedProfileForDetails}
        isOpen={!!selectedProfileForDetails}
        onClose={() => setSelectedProfileForDetails(null)}
        onLike={(p) => swipeProfile(true)}
        onPass={(p) => swipeProfile(false)}
        onDirectMessage={(p) => {
          swipeProfile(true);
          setSelectedProfileForDetails(null);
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
