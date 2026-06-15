export interface User {
  id: string;
  email: string;
  username: string;
  created_at: string;
  last_login?: string;
}

export interface ChatMessage {
  role: 'user' | 'assistant';
  content: string;
  timestamp: string;
}

export interface ChatSession {
  id: string;
  user_id: string;
  messages: ChatMessage[];
  created_at: string;
  updated_at: string;
}

export interface MoodLog {
  id: string;
  user_id: string;
  mood_score: number;
  trigger?: string;
  notes?: string;
  logged_date: string;
  created_at: string;
}

export interface ForumPost {
  id: string;
  user_id: string;
  username?: string;
  content: string;
  status: 'pending' | 'approved' | 'rejected';
  is_anonymous: boolean;
  created_at: string;
  likes?: number;
  comments?: ForumComment[];
}

export interface ForumComment {
  id: string;
  post_id: string;
  user_id: string;
  username?: string;
  content: string;
  is_anonymous: boolean;
  created_at: string;
}

export interface Assessment {
  id: string;
  user_id: string;
  score: number;
  result_category: string;
  interpretation: string;
  recommendations: string[];
  created_at: string;
}

export interface AssessmentQuestion {
  id: number;
  question: string;
  options: { value: number; label: string }[];
}

export interface EbookChapter {
  id: number;
  title: string;
  content: string;
  readingTime: number;
}

export interface CrisisHotline {
  name: string;
  number: string;
  description: string;
}
