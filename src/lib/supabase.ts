import { createClient } from '@supabase/supabase-js';
import { UserProfile, UserPreferences, LikeAction, Match, Conversation, Message, DateInvite } from '../types';
import { INITIAL_USER_PROFILE, INITIAL_USER_PREFERENCES, SEED_PROFILES } from './mockData';

// Supabase Environment variables
const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || 'https://demo-placeholder.supabase.co';
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || 'demo-anon-key';

export const isSupabaseConfigured = Boolean(
  import.meta.env.VITE_SUPABASE_URL && import.meta.env.VITE_SUPABASE_ANON_KEY
);

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

// ==============================================================================
// LOCAL STORAGE PERSISTENCE ENGINE (Seamless Fallback & Offline Demo Store)
// ==============================================================================

const STORAGE_KEYS = {
  CURRENT_USER: 'datecircle_current_user',
  PREFERENCES: 'datecircle_user_preferences',
  SWIPED_IDS: 'datecircle_swiped_ids',
  LIKES: 'datecircle_likes',
  MATCHES: 'datecircle_matches',
  CONVERSATIONS: 'datecircle_conversations',
  MESSAGES: 'datecircle_messages',
  DATE_INVITES: 'datecircle_date_invites',
};

// Helper to get stored JSON
function getStored<T>(key: string, fallback: T): T {
  try {
    const item = localStorage.getItem(key);
    return item ? JSON.parse(item) : fallback;
  } catch {
    return fallback;
  }
}

// Helper to set stored JSON
function setStored<T>(key: string, value: T): void {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (e) {
    console.error('LocalStorage write error:', e);
  }
}

export const dbService = {
  // 1. Current User Profile
  getCurrentUser(): UserProfile {
    const user = getStored<UserProfile>(STORAGE_KEYS.CURRENT_USER, INITIAL_USER_PROFILE);
    if (!user.avatarUrl || user.avatarUrl.includes('unsplash.com')) {
      user.avatarUrl = INITIAL_USER_PROFILE.avatarUrl;
      user.photos = INITIAL_USER_PROFILE.photos;
      setStored(STORAGE_KEYS.CURRENT_USER, user);
    }
    return user;
  },

  updateCurrentUser(profile: Partial<UserProfile>): UserProfile {
    const current = this.getCurrentUser();
    const updated = { ...current, ...profile, updatedAt: new Date().toISOString() };
    setStored(STORAGE_KEYS.CURRENT_USER, updated);
    return updated;
  },

  // 2. Preferences
  getPreferences(): UserPreferences {
    return getStored<UserPreferences>(STORAGE_KEYS.PREFERENCES, INITIAL_USER_PREFERENCES);
  },

  updatePreferences(prefs: Partial<UserPreferences>): UserPreferences {
    const current = this.getPreferences();
    const updated = { ...current, ...prefs };
    setStored(STORAGE_KEYS.PREFERENCES, updated);
    return updated;
  },

  // 3. Discovery Profiles
  getDiscoverableProfiles(): UserProfile[] {
    const swipedIds = getStored<string[]>(STORAGE_KEYS.SWIPED_IDS, []);
    const currentUser = this.getCurrentUser();
    const prefs = this.getPreferences();

    return SEED_PROFILES.filter((profile) => {
      // Exclude self and previously swiped profiles
      if (profile.id === currentUser.id) return false;
      if (swipedIds.includes(profile.id)) return false;

      // Filter by gender preference if not 'everyone'
      if (prefs.interestedIn === 'women' && profile.gender !== 'female') return false;
      if (prefs.interestedIn === 'men' && profile.gender !== 'male') return false;

      // Filter by age range
      if (profile.age < prefs.minAge || profile.age > prefs.maxAge) return false;

      return true;
    });
  },

  // 4. Swiping & Likes
  recordSwipe(targetUserId: string, isLike: boolean): { isMatch: boolean; match?: Match; matchedProfile?: UserProfile } {
    const swipedIds = getStored<string[]>(STORAGE_KEYS.SWIPED_IDS, []);
    if (!swipedIds.includes(targetUserId)) {
      swipedIds.push(targetUserId);
      setStored(STORAGE_KEYS.SWIPED_IDS, swipedIds);
    }

    const likes = getStored<LikeAction[]>(STORAGE_KEYS.LIKES, []);
    const currentUser = this.getCurrentUser();
    
    likes.push({
      id: `like-${Date.now()}`,
      userId: currentUser.id,
      targetUserId,
      isLike,
      createdAt: new Date().toISOString(),
    });
    setStored(STORAGE_KEYS.LIKES, likes);

    if (isLike) {
      // Check if target profile liked current user (all seed profiles have mutual like intent enabled!)
      const matchedProfile = SEED_PROFILES.find((p) => p.id === targetUserId);
      if (matchedProfile) {
        const matches = getStored<Match[]>(STORAGE_KEYS.MATCHES, []);
        const newMatch: Match = {
          id: `match-${Date.now()}`,
          user1Id: currentUser.id,
          user2Id: targetUserId,
          otherUser: matchedProfile,
          createdAt: new Date().toISOString(),
        };
        matches.unshift(newMatch);
        setStored(STORAGE_KEYS.MATCHES, matches);

        // Auto-create conversation
        const conversations = getStored<Conversation[]>(STORAGE_KEYS.CONVERSATIONS, []);
        const newConv: Conversation = {
          id: `conv-${newMatch.id}`,
          matchId: newMatch.id,
          user1Id: currentUser.id,
          user2Id: targetUserId,
          otherUser: matchedProfile,
          lastMessage: `You matched with ${matchedProfile.fullName}!`,
          lastMessageAt: new Date().toISOString(),
          unreadCount: 0,
          createdAt: new Date().toISOString(),
        };
        conversations.unshift(newConv);
        setStored(STORAGE_KEYS.CONVERSATIONS, conversations);

        return { isMatch: true, match: newMatch, matchedProfile };
      }
    }

    return { isMatch: false };
  },

  // 5. Matches
  getMatches(): Match[] {
    return getStored<Match[]>(STORAGE_KEYS.MATCHES, []);
  },

  // 6. Conversations
  getConversations(): Conversation[] {
    return getStored<Conversation[]>(STORAGE_KEYS.CONVERSATIONS, []);
  },

  getConversation(conversationId: string): Conversation | undefined {
    const convs = this.getConversations();
    return convs.find((c) => c.id === conversationId);
  },

  // 7. Messages
  getMessages(conversationId: string): Message[] {
    const all = getStored<Record<string, Message[]>>(STORAGE_KEYS.MESSAGES, {});
    return all[conversationId] || [];
  },

  sendMessage(conversationId: string, text: string, senderId?: string): Message {
    const all = getStored<Record<string, Message[]>>(STORAGE_KEYS.MESSAGES, {});
    const currentUser = this.getCurrentUser();
    const newMessage: Message = {
      id: `msg-${Date.now()}-${Math.random().toString(36).substring(2, 6)}`,
      conversationId,
      senderId: senderId || currentUser.id,
      text,
      isRead: true,
      createdAt: new Date().toISOString(),
    };

    if (!all[conversationId]) {
      all[conversationId] = [];
    }
    all[conversationId].push(newMessage);
    setStored(STORAGE_KEYS.MESSAGES, all);

    // Update conversation lastMessage
    const convs = this.getConversations();
    const conv = convs.find((c) => c.id === conversationId);
    if (conv) {
      conv.lastMessage = text;
      conv.lastMessageAt = newMessage.createdAt;
      setStored(STORAGE_KEYS.CONVERSATIONS, convs);
    }

    return newMessage;
  },

  // 8. Date Invites ("Plan a Date" Flow)
  getDateInvites(conversationId?: string): DateInvite[] {
    const invites = getStored<DateInvite[]>(STORAGE_KEYS.DATE_INVITES, []);
    if (conversationId) {
      return invites.filter((i) => i.conversationId === conversationId);
    }
    return invites;
  },

  createDateInvite(invite: Omit<DateInvite, 'id' | 'createdAt' | 'status'>): DateInvite {
    const invites = getStored<DateInvite[]>(STORAGE_KEYS.DATE_INVITES, []);
    const newInvite: DateInvite = {
      ...invite,
      id: `invite-${Date.now()}`,
      status: 'pending',
      createdAt: new Date().toISOString(),
    };
    invites.unshift(newInvite);
    setStored(STORAGE_KEYS.DATE_INVITES, invites);

    // Send a system message in the chat announcing the invite
    const inviteMessage = `📅 Date Invite Sent: ${invite.vibe} date on ${invite.dateFormatted} at ${invite.timeFormatted}${invite.note ? ` ("${invite.note}")` : ''}`;
    this.sendMessage(invite.conversationId, inviteMessage);

    return newInvite;
  },

  updateDateInviteStatus(inviteId: string, status: 'accepted' | 'declined'): DateInvite | undefined {
    const invites = getStored<DateInvite[]>(STORAGE_KEYS.DATE_INVITES, []);
    const target = invites.find((i) => i.id === inviteId);
    if (target) {
      target.status = status;
      setStored(STORAGE_KEYS.DATE_INVITES, invites);
      return target;
    }
    return undefined;
  },

  // Undo last swipe without wiping unrelated matches/chats
  getSwipedIdsCount(): number {
    return getStored<string[]>(STORAGE_KEYS.SWIPED_IDS, []).length;
  },

  rewindLastSwipe(): UserProfile | null {
    const swipedIds = getStored<string[]>(STORAGE_KEYS.SWIPED_IDS, []);
    if (swipedIds.length === 0) return null;

    const lastTargetId = swipedIds.pop()!;
    setStored(STORAGE_KEYS.SWIPED_IDS, swipedIds);

    // Remove the most recent like record for this target
    const likes = getStored<LikeAction[]>(STORAGE_KEYS.LIKES, []);
    const lastLikeIdx = [...likes].reverse().findIndex((l) => l.targetUserId === lastTargetId);
    if (lastLikeIdx !== -1) {
      const actualIdx = likes.length - 1 - lastLikeIdx;
      likes.splice(actualIdx, 1);
      setStored(STORAGE_KEYS.LIKES, likes);
    }

    // Remove any match & conversation created for this target to prevent duplicates on re-swipe
    const matches = getStored<Match[]>(STORAGE_KEYS.MATCHES, []);
    const removedMatchIds = matches
      .filter((m) => m.user2Id === lastTargetId)
      .map((m) => m.id);
    if (removedMatchIds.length > 0) {
      setStored(
        STORAGE_KEYS.MATCHES,
        matches.filter((m) => m.user2Id !== lastTargetId)
      );

      const conversations = getStored<Conversation[]>(STORAGE_KEYS.CONVERSATIONS, []);
      setStored(
        STORAGE_KEYS.CONVERSATIONS,
        conversations.filter((c) => !removedMatchIds.includes(c.matchId))
      );
    }

    return SEED_PROFILES.find((p) => p.id === lastTargetId) || null;
  },

  // Reset demo state
  resetDemoData(): void {
    Object.values(STORAGE_KEYS).forEach((k) => localStorage.removeItem(k));
  }
};
