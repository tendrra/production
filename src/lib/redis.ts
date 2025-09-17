import { Redis } from '@upstash/redis';

// Initialize Redis client
const redis = new Redis({
  url: process.env.UPSTASH_REDIS_REST_URL!,
  token: process.env.UPSTASH_REDIS_REST_TOKEN!,
});

export interface Settings {
  // Define your settings properties here, for example:
  theme?: string;
  notificationsEnabled?: boolean;
  [key: string]: any; // Remove or refine this as needed for stricter typing
}

export interface ConversationData {
  id: string;
  messages: any[];
  settings: Settings;
  createdAt: string;
  updatedAt: string;
}
 

export class RedisService {
  private static instance: RedisService;
  private redis: Redis;

  private constructor() {
    this.redis = redis;
  }

  public static getInstance(): RedisService {
    if (!RedisService.instance) {
      RedisService.instance = new RedisService();
    }
    return RedisService.instance;
  }

  // Conversation management
  async saveConversation(conversationId: string, data: Partial<ConversationData>): Promise<void> {
    const key = `conversation:${conversationId}`;
    const existing = await this.getConversation(conversationId);
    
    const conversationData: ConversationData = {
      id: conversationId,
      messages: data.messages || existing?.messages || [],
      settings: data.settings || existing?.settings || {},
      createdAt: existing?.createdAt || new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    await this.redis.set(key, JSON.stringify(conversationData), { ex: 60 * 60 * 24 * 7 }); // 7 days
  }

  async getConversation(conversationId: string): Promise<ConversationData | null> {
    const key = `conversation:${conversationId}`;
    const data = await this.redis.get(key);
    
    if (!data) return null;
    try {
      const parsed = typeof data === 'string' ? JSON.parse(data) : data;
      // Ensure the parsed object has all ConversationData properties
      if (
        parsed &&
        typeof parsed.id === 'string' &&
        Array.isArray(parsed.messages) &&
        typeof parsed.settings === 'object' &&
        typeof parsed.createdAt === 'string' &&
        typeof parsed.updatedAt === 'string'
      ) {
        return parsed as ConversationData;
      } else {
        return null;
      }
    } catch (error) {
      console.error('Error parsing conversation data:', error);
      return null;
    }
  }

  async deleteConversation(conversationId: string): Promise<void> {
    const key = `conversation:${conversationId}`;
    await this.redis.del(key);
  }

  async listConversations(userId?: string): Promise<string[]> {
    const pattern = userId ? `conversation:${userId}:*` : 'conversation:*';
    return await this.redis.keys(pattern);
  }

  // Settings cache
  async saveUserSettings(userId: string, settings: any): Promise<void> {
    const key = `settings:${userId}`;
    await this.redis.set(key, JSON.stringify(settings), { ex: 60 * 60 * 24 * 30 }); // 30 days
  }

  async getUserSettings(userId: string): Promise<any | null> {
    const key = `settings:${userId}`;
    const data = await this.redis.get(key);
    
    if (!data) return null;
    
    try {
      return typeof data === 'string' ? JSON.parse(data) : data;
    } catch (error) {
      console.error('Error parsing user settings:', error);
      return null;
    }
  }

  // Session management
  async createSession(sessionId: string, data: any): Promise<void> {
    const key = `session:${sessionId}`;
    await this.redis.set(key, JSON.stringify(data), { ex: 60 * 60 * 24 }); // 24 hours
  }

  async getSession(sessionId: string): Promise<any | null> {
    const key = `session:${sessionId}`;
    const data = await this.redis.get(key);
    
    if (!data) return null;
    
    try {
      return typeof data === 'string' ? JSON.parse(data) : data;
    } catch (error) {
      console.error('Error parsing session data:', error);
      return null;
    }
  }

  async deleteSession(sessionId: string): Promise<void> {
    const key = `session:${sessionId}`;
    await this.redis.del(key);
  }

  // Rate limiting
  async checkRateLimit(identifier: string, limit: number, window: number): Promise<{ allowed: boolean; remaining: number }> {
    const key = `rate_limit:${identifier}`;
    const current = await this.redis.incr(key);
    
    if (current === 1) {
      await this.redis.expire(key, window);
    }
    
    const remaining = Math.max(0, limit - current);
    return {
      allowed: current <= limit,
      remaining,
    };
  }

  // Cache management
  async setCache(key: string, value: any, ttl: number = 3600): Promise<void> {
    await this.redis.set(`cache:${key}`, JSON.stringify(value), { ex: ttl });
  }

  async getCache(key: string): Promise<any | null> {
    const data = await this.redis.get(`cache:${key}`);
    
    if (!data) return null;
    
    try {
      return typeof data === 'string' ? JSON.parse(data) : data;
    } catch (error) {
      console.error('Error parsing cache data:', error);
      return null;
    }
  }

  async deleteCache(key: string): Promise<void> {
    await this.redis.del(`cache:${key}`);
  }

  // Health check
  async ping(): Promise<boolean> {
    try {
      const result = await this.redis.ping();
      return result === 'PONG';
    } catch (error) {
      console.error('Redis ping failed:', error);
      return false;
    }
  }
}

export const redisService = RedisService.getInstance();
