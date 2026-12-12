import React, { createContext, useContext, useState, useEffect, useCallback, useRef } from 'react';
import { UserProfile, Match, Conversation, Message, DateInvite, ActiveTab } from '../types';
import { dbService } from '../lib/supabase';
import { useAuth } from './AuthContext';
import confetti from 'canvas-confetti';

interface DatingContextType {
  activeTab: ActiveTab;
  setActiveTab: (tab: ActiveTab) => void;
  discoverProfiles: UserProfile[];
  currentProfile: UserProfile | null;
  swipeProfile: (isLike: boolean) => { isMatch: boolean; match?: Match } | undefined;
  rewindLastSwipe: () => void;
  canRewind: boolean;
  matches: Match[];
  conversations: Conversation[];
  activeConversation: Conversation | null;
  openChat: (conversationId: string) => void;
  closeChat: () => void;
  messages: Message[];
  sendMessage: (text: string) => void;
  dateInvites: DateInvite[];
  createDateInvite: (invite: Omit<DateInvite, 'id' | 'createdAt' | 'status'>) => void;
  updateDateInviteStatus: (inviteId: string, status: 'accepted' | 'declined') => void;
  newMatch: { match: Match; profile: UserProfile } | null;
  closeMatchCelebration: () => void;
  refreshData: () => void;
  resetAllData: () => void;
}

const DatingContext = createContext<DatingContextType | undefined>(undefined);

export const DatingProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { preferences } = useAuth();
  const [activeTab, setActiveTab] = useState<ActiveTab>('discover');
  const [discoverProfiles, setDiscoverProfiles] = useState<UserProfile[]>([]);
  const [matches, setMatches] = useState<Match[]>([]);
  const [conversations, setConversations] = useState<Conversation[]>([]);
  const [activeConversation, setActiveConversation] = useState<Conversation | null>(null);
  const [messages, setMessages] = useState<Message[]>([]);
  const [dateInvites, setDateInvites] = useState<DateInvite[]>([]);
  const [newMatch, setNewMatch] = useState<{ match: Match; profile: UserProfile } | null>(null);
  const [canRewind, setCanRewind] = useState<boolean>(false);

  const activeConversationIdRef = useRef<string | null>(null);
  useEffect(() => {
    activeConversationIdRef.current = activeConversation?.id || null;
  }, [activeConversation]);

  const refreshData = useCallback(() => {
    setDiscoverProfiles(dbService.getDiscoverableProfiles());
    setMatches(dbService.getMatches());
    setConversations(dbService.getConversations());
    setDateInvites(
      activeConversationIdRef.current
        ? dbService.getDateInvites(activeConversationIdRef.current)
        : dbService.getDateInvites()
    );
    setCanRewind(dbService.getSwipedIdsCount() > 0);
  }, []);

  useEffect(() => {
    refreshData();
  }, [refreshData, preferences]);

  // Load messages when active conversation changes
  useEffect(() => {
    if (activeConversation) {
      setMessages(dbService.getMessages(activeConversation.id));
      setDateInvites(dbService.getDateInvites(activeConversation.id));
    } else {
      setMessages([]);
      setDateInvites(dbService.getDateInvites());
    }
  }, [activeConversation]);

  const currentProfile = discoverProfiles.length > 0 ? discoverProfiles[0] : null;

  const swipeProfile = (isLike: boolean) => {
    if (!currentProfile) return undefined;

    const result = dbService.recordSwipe(currentProfile.id, isLike);

    // Remove swiped profile from feed immediately
    setDiscoverProfiles((prev) => prev.filter((p) => p.id !== currentProfile.id));
    setCanRewind(dbService.getSwipedIdsCount() > 0);

    if (result.isMatch && result.match && result.matchedProfile) {
      setNewMatch({ match: result.match, profile: result.matchedProfile });
      setMatches(dbService.getMatches());
      setConversations(dbService.getConversations());

      // Trigger festive confetti celebration!
      try {
        confetti({
          particleCount: 80,
          spread: 70,
          origin: { y: 0.6 },
          colors: ['#E53950', '#FF6B8B', '#FEECEE', '#FBC02D'],
        });
      } catch (e) {
        console.log('Confetti triggered', e);
      }
      return { isMatch: true, match: result.match };
    }
    return { isMatch: false };
  };

  const rewindLastSwipe = () => {
    const restored = dbService.rewindLastSwipe();
    if (restored) {
      if (activeConversation && activeConversation.otherUser.id === restored.id) {
        setActiveConversation(null);
      }
      refreshData();
      setDiscoverProfiles(() => {
        const available = dbService.getDiscoverableProfiles();
        const withoutRestored = available.filter((p) => p.id !== restored.id);
        return available.some((p) => p.id === restored.id)
          ? [restored, ...withoutRestored]
          : available;
      });
    }
  };

  const closeMatchCelebration = () => {
    setNewMatch(null);
  };

  const openChat = (conversationId: string) => {
    const conv = dbService.getConversation(conversationId);
    if (conv) {
      setActiveConversation(conv);
      setActiveTab('messages');
    }
  };

  const closeChat = () => {
    setActiveConversation(null);
  };

  const sendMessage = (text: string) => {
    if (!activeConversation || !text.trim()) return;

    const targetConvId = activeConversation.id;
    const partner = activeConversation.otherUser;
    const isFirstUserMessage = messages.filter((m) => m.senderId !== partner.id).length === 0;

    const msg = dbService.sendMessage(targetConvId, text.trim());
    setMessages((prev) => [...prev, msg]);
    setConversations(dbService.getConversations());

    // Simulate friendly realistic response after 1.5 seconds if it's the first message or a follow-up
    setTimeout(() => {
      let replyText = `Hey there! So great connecting with you 😊 Loved your profile!`;
      if (isFirstUserMessage) {
        replyText = `Hey! Thanks for saying hi 😊 I was hoping we'd match! Have you checked out any good spots in town recently?`;
      } else if (text.toLowerCase().includes('date') || text.toLowerCase().includes('meet') || text.toLowerCase().includes('coffee')) {
        replyText = `I'd love to meet up in person! Send over a Date Invite when you're ready ☕✨`;
      } else {
        const replies = [
          `Haha completely agree with you! That's so true.`,
          `That sounds amazing! I love that about you.`,
          `I'm really enjoying chatting with you. We definitely have great chemistry!`,
        ];
        replyText = replies[Math.floor(Math.random() * replies.length)];
      }

      const autoReply = dbService.sendMessage(targetConvId, replyText, partner.id);
      if (activeConversationIdRef.current === targetConvId) {
        setMessages((prev) => [...prev, autoReply]);
      }
      setConversations(dbService.getConversations());
    }, 1500);
  };

  const createDateInvite = (invite: Omit<DateInvite, 'id' | 'createdAt' | 'status'>) => {
    const newInv = dbService.createDateInvite(invite);
    setDateInvites((prev) => [newInv, ...prev]);
    if (activeConversationIdRef.current === invite.conversationId) {
      setMessages(dbService.getMessages(invite.conversationId));
    }
    refreshData();

    // Trigger confetti when sending invite!
    try {
      confetti({
        particleCount: 50,
        spread: 60,
        origin: { y: 0.7 },
        colors: ['#E53950', '#FF6B8B', '#FEECEE'],
      });
    } catch {}

    // Simulate partner eagerly accepting the invite after 2.5 seconds
    setTimeout(() => {
      const acceptedInvite = dbService.updateDateInviteStatus(newInv.id, 'accepted');
      if (acceptedInvite) {
        const acceptReply = `I would love to! Looking forward to our ${invite.vibe.toLowerCase()} date on ${invite.dateFormatted} at ${invite.timeFormatted} 🎉`;
        dbService.sendMessage(invite.conversationId, acceptReply, invite.receiverId);

        refreshData();
        if (activeConversationIdRef.current === invite.conversationId) {
          setMessages(dbService.getMessages(invite.conversationId));
          setDateInvites(dbService.getDateInvites(invite.conversationId));
        }
      }
    }, 2500);
  };

  const updateDateInviteStatus = (inviteId: string, status: 'accepted' | 'declined') => {
    const updated = dbService.updateDateInviteStatus(inviteId, status);
    if (updated) {
      setDateInvites((prev) => prev.map((i) => (i.id === inviteId ? updated : i)));
      refreshData();
    }
  };

  const resetAllData = () => {
    dbService.resetDemoData();
    setActiveConversation(null);
    setNewMatch(null);
    activeConversationIdRef.current = null;
    refreshData();
  };

  return (
    <DatingContext.Provider
      value={{
        activeTab,
        setActiveTab,
        discoverProfiles,
        currentProfile,
        swipeProfile,
        rewindLastSwipe,
        canRewind,
        matches,
        conversations,
        activeConversation,
        openChat,
        closeChat,
        messages,
        sendMessage,
        dateInvites,
        createDateInvite,
        updateDateInviteStatus,
        newMatch,
        closeMatchCelebration,
        refreshData,
        resetAllData,
      }}
    >
      {children}
    </DatingContext.Provider>
  );
};

export const useDating = () => {
  const context = useContext(DatingContext);
  if (!context) {
    throw new Error('useDating must be used within a DatingProvider');
  }
  return context;
};
