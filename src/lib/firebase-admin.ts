import { auth } from '@/lib/firebase';
import { doc, getDoc, updateDoc, addDoc, collection, serverTimestamp } from 'firebase/firestore';
import { db } from '@/lib/firebase';

export interface UserProfile {
  uid: string;
  email: string;
  name: string;
  role: string;
  credits: number;
  dailyLimit: number;
  usedToday: number;
  lastReset: Date | null;
  createdAt: Date;
  updatedAt: Date;
}

export interface ChatMessage {
  id?: string;
  chatId: string;
  userId: string;
  role: 'user' | 'assistant' | 'system';
  content: string;
  model?: string;
  tokens?: {
    input: number;
    output: number;
    total: number;
  };
  createdAt: Date;
}

export async function getUserProfile(uid: string): Promise<UserProfile | null> {
  try {
    const userDocRef = doc(db, 'users', uid);
    const userDoc = await getDoc(userDocRef);
    
    if (!userDoc.exists()) {
      return null;
    }
    
    const data = userDoc.data();
    return {
      uid,
      email: data.email || '',
      name: data.name || '',
      role: data.role || 'user',
      credits: data.credits || 100,
      dailyLimit: data.dailyLimit || 50,
      usedToday: data.usedToday || 0,
      lastReset: data.lastReset ? data.lastReset.toDate() : null,
      createdAt: data.createdAt ? data.createdAt.toDate() : new Date(),
      updatedAt: data.updatedAt ? data.updatedAt.toDate() : new Date(),
    };
  } catch (error) {
    console.error('Error getting user profile:', error);
    return null;
  }
}

export async function checkAndUpdateDailyLimit(uid: string): Promise<{ canProceed: boolean; userProfile: UserProfile | null }> {
  try {
    const userProfile = await getUserProfile(uid);
    if (!userProfile) {
      return { canProceed: false, userProfile: null };
    }

    const now = new Date();
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    const lastReset = userProfile.lastReset ? new Date(userProfile.lastReset) : null;
    
    // Check if we need to reset daily usage
    if (!lastReset || lastReset < today) {
      // Reset daily usage
      const userDocRef = doc(db, 'users', uid);
      await updateDoc(userDocRef, {
        usedToday: 0,
        lastReset: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
      userProfile.usedToday = 0;
      userProfile.lastReset = now;
    }

    // Check if user has reached daily limit (only for free users)
    if (userProfile.role === 'user' && userProfile.usedToday >= userProfile.dailyLimit) {
      return { canProceed: false, userProfile };
    }

    // Check if user has credits
    if (userProfile.credits <= 0) {
      return { canProceed: false, userProfile };
    }

    return { canProceed: true, userProfile };
  } catch (error) {
    console.error('Error checking daily limit:', error);
    return { canProceed: false, userProfile: null };
  }
}

export async function incrementUsage(uid: string, tokensUsed: number = 1): Promise<void> {
  try {
    const userDocRef = doc(db, 'users', uid);
    const userProfile = await getUserProfile(uid);
    
    if (!userProfile) return;

    // Update usage and potentially deduct credits
    const updates: any = {
      usedToday: userProfile.usedToday + 1,
      updatedAt: serverTimestamp(),
    };

    // For premium users or high token usage, deduct credits
    if (userProfile.role !== 'user' || tokensUsed > 1000) {
      updates.credits = Math.max(0, userProfile.credits - Math.ceil(tokensUsed / 1000));
    }

    await updateDoc(userDocRef, updates);
  } catch (error) {
    console.error('Error incrementing usage:', error);
  }
}

export async function saveChatMessage(message: Omit<ChatMessage, 'id' | 'createdAt'>): Promise<string | null> {
  try {
    const docRef = await addDoc(collection(db, 'chatMessages'), {
      ...message,
      
      createdAt: serverTimestamp(),
    });
    console.log(docRef)
    return docRef.id;
  } catch (error) {
    console.error('Error saving chat message:', error);
    return null;
  }
}

export async function createChatSession(userId: string): Promise<string | null> {
  try {
    const docRef = await addDoc(collection(db, 'chatSessions'), {
      userId,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
    return docRef.id;
  } catch (error) {
    console.error('Error creating chat session:', error);
    return null;
  }
}
