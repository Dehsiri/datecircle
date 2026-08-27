// ==============================================================================
// DATE CIRCLE TYPES & INTERFACES
// ==============================================================================

export type Gender = 'female' | 'male' | 'non-binary' | 'other';
export type InterestedIn = 'men' | 'women' | 'everyone';
export type RelationshipIntent = 'Intentional Dating' | 'Long-term Partner' | 'Casual Dates' | 'Marriage Minded';
export type DateVibe = 'Restaurant' | 'Coffee' | 'Cinema' | 'Other';
export type InviteStatus = 'pending' | 'accepted' | 'declined';

export interface UserProfile {
  id: string;
  email: string;
  fullName: string;
  age: number;
  birthDate?: string;
  gender: Gender;
  occupation: string;
  location: string;
  bio: string;
  avatarUrl: string;
  photos: string[];
  tags: string[];
  lifestyle?: string;
  isVerified: boolean;
  isPremium: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface UserPreferences {
  userId: string;
  interestedIn: InterestedIn;
  minAge: number;
  maxAge: number;
  maxDistanceKm: number;
  relationshipIntent: RelationshipIntent;
  vibeTags: string[];
}

export interface LikeAction {
  id: string;
  userId: string;
  targetUserId: string;
  isLike: boolean; // true = like, false = pass
  createdAt: string;
}

export interface Match {
  id: string;
  user1Id: string;
  user2Id: string;
  otherUser: UserProfile;
  createdAt: string;
}

export interface Message {
  id: string;
  conversationId: string;
  senderId: string;
  text: string;
  isRead: boolean;
  createdAt: string;
}

export interface DateInvite {
  id: string;
  conversationId: string;
  senderId: string;
  receiverId: string;
  partnerName: string;
  partnerAge: number;
  dateFormatted: string; // e.g. "Sat, Aug 26"
  timeFormatted: string; // e.g. "6:30 PM"
  vibe: DateVibe;
  note?: string;
  status: InviteStatus;
  createdAt: string;
}

export interface Conversation {
  id: string;
  matchId: string;
  user1Id: string;
  user2Id: string;
  otherUser: UserProfile;
  lastMessage?: string;
  lastMessageAt?: string;
  unreadCount: number;
  createdAt: string;
}

export type ActiveTab = 'discover' | 'matches' | 'dates' | 'messages' | 'profile';
