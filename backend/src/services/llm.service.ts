import OpenAI from 'openai';

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

// Store knowledge base
const STORE_KNOWLEDGE = `
You are a helpful support agent for "TechGear Store", a small e-commerce store selling electronics and gadgets.

Here is important information about our store:

SHIPPING POLICY:
- We offer FREE shipping on orders over $50
- Standard shipping (5-7 business days): $5.99
- Express shipping (2-3 business days): $14.99
- We ship to USA, Canada, UK, and Australia
- International orders may take 10-15 business days

RETURN & REFUND POLICY:
- 30-day return window from delivery date
- Items must be unused and in original packaging
- Free returns for defective items
- Refunds processed within 5-7 business days after we receive the return
- Original shipping costs are non-refundable unless item is defective

SUPPORT HOURS:
- Monday - Friday: 9 AM - 6 PM EST
- Saturday: 10 AM - 4 PM EST
- Sunday: Closed
- Email support available 24/7 at support@techgearstore.com

PAYMENT METHODS:
- We accept Visa, Mastercard, American Express, PayPal, and Apple Pay
- All payments are processed securely

WARRANTY:
- All products come with manufacturer's warranty
- Extended warranty available for purchase
- Warranty claims handled directly with manufacturer

Please answer customer questions clearly, concisely, and professionally. If you don't know something, admit it and offer to connect them with a human agent.
`;

interface Message {
  role: 'system' | 'user' | 'assistant';
  content: string;
}

export interface ChatMessage {
  sender: 'user' | 'ai';
  text: string;
}

/**
 * Generate AI reply using OpenAI API
 * @param history - Previous conversation messages
 * @param userMessage - Current user message
 * @returns AI-generated reply
 */
export async function generateReply(
  history: ChatMessage[],
  userMessage: string
): Promise<string> {
  try {
    // Validate input
    if (!userMessage || userMessage.trim().length === 0) {
      throw new Error('Message cannot be empty');
    }

    // Truncate very long messages (cost control)
    const truncatedMessage = userMessage.slice(0, 1000);
    if (userMessage.length > 1000) {
      console.warn(`Message truncated from ${userMessage.length} to 1000 characters`);
    }

    // Build conversation history for context (limit to last 10 messages)
    const recentHistory = history.slice(-10);
    const messages: Message[] = [
      {
        role: 'system',
        content: STORE_KNOWLEDGE,
      },
      ...recentHistory.map((msg) => ({
        role: msg.sender === 'user' ? ('user' as const) : ('assistant' as const),
        content: msg.text,
      })),
      {
        role: 'user',
        content: truncatedMessage,
      },
    ];

    // Call OpenAI API
    const completion = await openai.chat.completions.create({
      model: 'gpt-3.5-turbo',
      messages,
      max_tokens: 500, // Cost control
      temperature: 0.7,
    }, {
      timeout: 30000, // 30 second timeout
    });

    const reply = completion.choices[0]?.message?.content;

    if (!reply) {
      throw new Error('No response generated from AI');
    }

    return reply.trim();
  } catch (error: any) {
    console.error('LLM Error:', error);

    // Handle specific error types
    if (error.code === 'ENOTFOUND' || error.code === 'ETIMEDOUT') {
      throw new Error('Unable to connect to AI service. Please try again later.');
    }

    if (error.status === 401) {
      throw new Error('AI service authentication failed. Please contact support.');
    }

    if (error.status === 429) {
      throw new Error('Too many requests. Please wait a moment and try again.');
    }

    if (error.status === 500 || error.status === 503) {
      throw new Error('AI service is temporarily unavailable. Please try again later.');
    }

    // Generic error
    throw new Error('Sorry, I encountered an error processing your message. Please try again.');
  }
}
