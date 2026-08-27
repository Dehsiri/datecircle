import React, { createContext, useContext, useState, useEffect } from 'react';
import { UserProfile, UserPreferences } from '../types';
import { dbService, supabase, isSupabaseConfigured } from '../lib/supabase';

interface AuthContextType {
  user: UserProfile | null;
  preferences: UserPreferences;
  isAuthenticated: boolean;
  isLoading: boolean;
  signIn: (email: string) => Promise<void>;
  signUp: (email: string, fullName: string) => Promise<void>;
  signOut: () => Promise<void>;
  updateProfile: (profile: Partial<UserProfile>) => void;
  updatePreferences: (prefs: Partial<UserPreferences>) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<UserProfile | null>(null);
  const [preferences, setPreferences] = useState<UserPreferences>(dbService.getPreferences());
  const [isLoading, setIsLoading] = useState<boolean>(true);

  useEffect(() => {
    // Load session on startup
    const currentUser = dbService.getCurrentUser();
    setUser(currentUser);
    setPreferences(dbService.getPreferences());
    setIsLoading(false);
  }, []);

  const signIn = async (email: string) => {
    setIsLoading(true);
    try {
      if (isSupabaseConfigured) {
        await supabase.auth.signInWithOtp({ email });
      }
      const updated = dbService.updateCurrentUser({ email });
      setUser(updated);
    } finally {
      setIsLoading(false);
    }
  };

  const signUp = async (email: string, fullName: string) => {
    setIsLoading(true);
    try {
      if (isSupabaseConfigured) {
        await supabase.auth.signUp({
          email,
          password: 'Password123!',
          options: { data: { full_name: fullName } },
        });
      }
      const updated = dbService.updateCurrentUser({ email, fullName });
      setUser(updated);
    } finally {
      setIsLoading(false);
    }
  };

  const signOut = async () => {
    if (isSupabaseConfigured) {
      await supabase.auth.signOut();
    }
    // Set demo guest state
    setUser(null);
  };

  const updateProfile = (profileData: Partial<UserProfile>) => {
    const updated = dbService.updateCurrentUser(profileData);
    setUser(updated);
  };

  const updatePreferences = (prefsData: Partial<UserPreferences>) => {
    const updated = dbService.updatePreferences(prefsData);
    setPreferences(updated);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        preferences,
        isAuthenticated: !!user,
        isLoading,
        signIn,
        signUp,
        signOut,
        updateProfile,
        updatePreferences,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
