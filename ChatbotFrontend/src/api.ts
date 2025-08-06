import { FaqItem, AiResponse, ChatResponse, ChatMessage } from './types';

const API_BASE_URL = '/api/faq';

export class ChatbotAPI {
  static async getFAQs(): Promise<FaqItem[]> {
    try {
      const response = await fetch(`${API_BASE_URL}`);
      const data: AiResponse<FaqItem[]> = await response.json();
      
      if (!data.status) {
        throw new Error(data.message);
      }
      
      return data.result || [];
    } catch (error) {
      console.error('Error fetching FAQs:', error);
      return [];
    }
  }

  static async startChat(message: string): Promise<ChatResponse | null> {
    try {
      const response = await fetch(`${API_BASE_URL}/chat/start`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ message }),
      });
      
      const data: AiResponse<ChatResponse> = await response.json();
      
      if (!data.status) {
        throw new Error(data.message);
      }
      
      return data.result || null;
    } catch (error) {
      console.error('Error starting chat:', error);
      return null;
    }
  }

  static async continueChat(sessionId: string, message: string): Promise<ChatResponse | null> {
    try {
      const response = await fetch(`${API_BASE_URL}/chat/${sessionId}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ message }),
      });
      
      const data: AiResponse<ChatResponse> = await response.json();
      
      if (!data.status) {
        throw new Error(data.message);
      }
      
      return data.result || null;
    } catch (error) {
      console.error('Error continuing chat:', error);
      return null;
    }
  }

  static async getChatHistory(sessionId: string): Promise<ChatMessage[] | null> {
    try {
      const response = await fetch(`${API_BASE_URL}/chat/${sessionId}`);
      const data: AiResponse<{ messages: ChatMessage[] }> = await response.json();
      
      if (!data.status) {
        throw new Error(data.message);
      }
      
      return data.result?.messages || null;
    } catch (error) {
      console.error('Error fetching chat history:', error);
      return null;
    }
  }
} 