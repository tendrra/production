
export interface UserProfile {
  id: string;
  name: string;
  email: string;
  bio: string;
  avatarUrl: string;
}

export interface BillingInfo {
  plan: string;
  usage: number;
  quota: number;
}

export interface ChatStat {
  date: string;
  messages: number;
}

export interface Activity {
  id: string;
  activity: string;
  timestamp: string;
}
