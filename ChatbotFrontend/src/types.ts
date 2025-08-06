export interface FaqItem {
  id?: string;
  question: string;
  answer: string;
  followUps: FaqOption[];
}

export interface FaqOption {
  id?: string;
  question: string;
  answer: string;
  followUps?: FaqOption[];
}

export interface ChatMessage {
  sender: 'user' | 'bot';
  text: string;
  timestamp: Date;
  suggestedQuestions?: string[];
}

export interface ChatSession {
  id?: string;
  sessionId: string;
  messages: ChatMessage[];
  createdAt: Date;
}

export interface ChatRequest {
  message: string;
}

export interface AiResponse<T> {
  message: string;
  status: boolean;
  result?: T;
}

export interface ChatResponse {
  sessionId: string;
  reply: string;
  options: string[];
} 