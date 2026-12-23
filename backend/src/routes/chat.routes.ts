import { Router, Request, Response } from 'express';
import { chatService } from '../services/chat.service';

const router = Router();

/**
 * POST /chat/message
 * Send a message and get AI reply
 */
router.post('/message', async (req: Request, res: Response) => {
  try {
    const { message, sessionId } = req.body;

    // Validate input
    if (!message) {
      return res.status(400).json({
        error: 'Message is required',
      });
    }

    if (typeof message !== 'string') {
      return res.status(400).json({
        error: 'Message must be a string',
      });
    }

    if (sessionId && typeof sessionId !== 'string') {
      return res.status(400).json({
        error: 'Session ID must be a string',
      });
    }

    // Process message
    const response = await chatService.sendMessage({
      message,
      sessionId,
    });

    return res.json(response);
  } catch (error: any) {
    console.error('Chat error:', error);

    // Handle known errors
    if (error.message.includes('empty') || error.message.includes('too long')) {
      return res.status(400).json({
        error: error.message,
      });
    }

    if (error.message.includes('Invalid session')) {
      return res.status(404).json({
        error: error.message,
      });
    }

    // Generic error
    return res.status(500).json({
      error: 'An error occurred processing your message. Please try again.',
    });
  }
});

/**
 * GET /chat/history/:sessionId
 * Get conversation history
 */
router.get('/history/:sessionId', async (req: Request, res: Response) => {
  try {
    const { sessionId } = req.params;

    if (!sessionId) {
      return res.status(400).json({
        error: 'Session ID is required',
      });
    }

    const history = await chatService.getHistory(sessionId);
    return res.json(history);
  } catch (error: any) {
    console.error('History error:', error);

    if (error.message.includes('not found')) {
      return res.status(404).json({
        error: 'Conversation not found',
      });
    }

    return res.status(500).json({
      error: 'An error occurred fetching conversation history.',
    });
  }
});

export default router;
