import prisma from '../db/prisma';
import { generateReply, ChatMessage } from './llm.service';

export interface SendMessageRequest {
  message: string;
  sessionId?: string;
}

export interface SendMessageResponse {
  reply: string;
  sessionId: string;
}

/**
 * Chat service handling conversation logic
 */
export class ChatService {
  /**
   * Process a user message and generate AI reply
   */
  async sendMessage(request: SendMessageRequest): Promise<SendMessageResponse> {
    const { message, sessionId } = request;

    // Validate message
    if (!message || message.trim().length === 0) {
      throw new Error('Message cannot be empty');
    }

    if (message.length > 5000) {
      throw new Error('Message is too long. Please keep it under 5000 characters.');
    }

    // Get or create conversation
    let conversationId = sessionId;
    if (!conversationId) {
      const conversation = await prisma.conversation.create({
        data: {},
      });
      conversationId = conversation.id;
    } else {
      // Verify conversation exists
      const exists = await prisma.conversation.findUnique({
        where: { id: conversationId },
      });
      if (!exists) {
        throw new Error('Invalid session ID');
      }
    }

    // Save user message
    await prisma.message.create({
      data: {
        conversationId,
        sender: 'user',
        text: message.trim(),
      },
    });

    // Get conversation history
    const messages = await prisma.message.findMany({
      where: { conversationId },
      orderBy: { timestamp: 'asc' },
    });

    const history: ChatMessage[] = messages.map((msg) => ({
      sender: msg.sender as 'user' | 'ai',
      text: msg.text,
    }));

    // Generate AI reply
    const aiReply = await generateReply(history, message);

    // Save AI reply
    await prisma.message.create({
      data: {
        conversationId,
        sender: 'ai',
        text: aiReply,
      },
    });

    return {
      reply: aiReply,
      sessionId: conversationId,
    };
  }

  /**
   * Get conversation history
   */
  async getHistory(sessionId: string) {
    const conversation = await prisma.conversation.findUnique({
      where: { id: sessionId },
      include: {
        messages: {
          orderBy: { timestamp: 'asc' },
        },
      },
    });

    if (!conversation) {
      throw new Error('Conversation not found');
    }

    return {
      conversationId: conversation.id,
      messages: conversation.messages.map((msg) => ({
        id: msg.id,
        sender: msg.sender,
        text: msg.text,
        timestamp: msg.timestamp.toISOString(),
      })),
    };
  }
}

export const chatService = new ChatService();
