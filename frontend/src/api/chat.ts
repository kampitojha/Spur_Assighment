const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001';

export interface Message {
  id: string;
  sender: 'user' | 'ai';
  text: string;
  timestamp: string;
}

export interface SendMessageRequest {
  message: string;
  sessionId?: string;
}

export interface SendMessageResponse {
  reply: string;
  sessionId: string;
}

export interface ConversationHistory {
  conversationId: string;
  messages: Message[];
}

class ChatAPI {
  private async request<T>(endpoint: string, options?: RequestInit): Promise<T> {
    try {
      const response = await fetch(`${API_BASE_URL}${endpoint}`, {
        ...options,
        headers: {
          'Content-Type': 'application/json',
          ...options?.headers,
        },
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'An error occurred');
      }

      return data;
    } catch (error: any) {
      if (error.message) {
        throw error;
      }
      throw new Error('Unable to connect to server. Please try again later.');
    }
  }

  async sendMessage(request: SendMessageRequest): Promise<SendMessageResponse> {
    return this.request<SendMessageResponse>('/chat/message', {
      method: 'POST',
      body: JSON.stringify(request),
    });
  }

  async getHistory(sessionId: string): Promise<ConversationHistory> {
    return this.request<ConversationHistory>(`/chat/history/${sessionId}`);
  }
}

export const chatAPI = new ChatAPI();
