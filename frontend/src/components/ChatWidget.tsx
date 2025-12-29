import { useState, useEffect, useRef, useCallback } from 'react';
import { chatAPI, Message } from '../api/chat';
import './ChatWidget.css';

export function ChatWidget() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputValue, setInputValue] = useState('');
  const [sessionId, setSessionId] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // Auto-scroll to bottom
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  // Load conversation history if sessionId exists in localStorage
  useEffect(() => {
    const savedSessionId = localStorage.getItem('chatSessionId');
    if (savedSessionId) {
      loadHistory(savedSessionId);
    }
  }, []);

  const loadHistory = async (sid: string) => {
    try {
      const history = await chatAPI.getHistory(sid);
      setSessionId(history.conversationId);
      setMessages(history.messages);
    } catch (err) {
      console.error('Failed to load history:', err);
      // Clear invalid session
      localStorage.removeItem('chatSessionId');
    }
  };

  const sendMessage = useCallback(async () => {
    const trimmedMessage = inputValue.trim();
    
    if (!trimmedMessage || isLoading) {
      return;
    }

    // Clear input immediately
    setInputValue('');
    setError(null);

    // Add user message to UI
    const userMessage: Message = {
      id: `temp-${Date.now()}`,
      sender: 'user',
      text: trimmedMessage,
      timestamp: new Date().toISOString(),
    };
    setMessages((prev) => [...prev, userMessage]);
    setIsLoading(true);
    setIsTyping(true);

    try {
      const response = await chatAPI.sendMessage({
        message: trimmedMessage,
        sessionId: sessionId || undefined,
      });

      // Save session ID
      if (!sessionId) {
        setSessionId(response.sessionId);
        localStorage.setItem('chatSessionId', response.sessionId);
      }

      // Add AI message
      const aiMessage: Message = {
        id: `ai-${Date.now()}`,
        sender: 'ai',
        text: response.reply,
        timestamp: new Date().toISOString(),
      };

      setIsTyping(false);
      setMessages((prev) => [...prev, aiMessage]);
    } catch (err: any) {
      setIsTyping(false);
      setError(err.message || 'Failed to send message');
      
      // Remove the user message on error
      setMessages((prev) => prev.filter((msg) => msg.id !== userMessage.id));
      
      // Restore input value
      setInputValue(trimmedMessage);
    } finally {
      setIsLoading(false);
      inputRef.current?.focus();
    }
  }, [inputValue, isLoading, sessionId]);

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  const formatTime = (timestamp: string) => {
    const date = new Date(timestamp);
    return date.toLocaleTimeString('en-US', { 
      hour: '2-digit', 
      minute: '2-digit' 
    });
  };

  return (
    <div className="chat-widget">
      <div className="chat-header">
        <div className="header-content">
          <div className="bot-avatar">🤖</div>
          <div className="header-text">
            <h2>TechGear Support</h2>
            <p className="status">
              <span className="status-dot"></span>
              Online
            </p>
          </div>
        </div>
      </div>

      <div className="chat-messages">
        {messages.length === 0 && (
          <div className="welcome-message">
            <div className="welcome-icon">👋</div>
            <h3>Welcome to TechGear Support!</h3>
            <p>How can we help you today?</p>
            <div className="quick-questions">
              <button 
                onClick={() => setInputValue("What's your shipping policy?")}
                className="quick-question-btn"
              >
                Shipping Policy
              </button>
              <button 
                onClick={() => setInputValue("How do returns work?")}
                className="quick-question-btn"
              >
                Returns & Refunds
              </button>
              <button 
                onClick={() => setInputValue("What are your support hours?")}
                className="quick-question-btn"
              >
                Support Hours
              </button>
            </div>
          </div>
        )}

        {messages.map((message) => (
          <div
            key={message.id}
            className={`message ${message.sender === 'user' ? 'user-message' : 'ai-message'}`}
          >
            {message.sender === 'ai' && (
              <div className="message-avatar">🤖</div>
            )}
            <div className="message-content">
              <div className="message-text">{message.text}</div>
              <div className="message-time">{formatTime(message.timestamp)}</div>
            </div>
            {message.sender === 'user' && (
              <div className="message-avatar user-avatar">👤</div>
            )}
          </div>
        ))}

        {isTyping && (
          <div className="message ai-message">
            <div className="message-avatar">🤖</div>
            <div className="message-content">
              <div className="typing-indicator">
                <span></span>
                <span></span>
                <span></span>
              </div>
            </div>
          </div>
        )}

        {error && (
          <div className="error-message">
            <span className="error-icon">⚠️</span>
            {error}
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      <div className="chat-input-container">
        <input
          ref={inputRef}
          type="text"
          className="chat-input"
          placeholder="Type your message..."
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          onKeyPress={handleKeyPress}
          disabled={isLoading}
          maxLength={5000}
        />
        <button
          className="send-button"
          onClick={sendMessage}
          disabled={!inputValue.trim() || isLoading}
          aria-label="Send message"
        >
          {isLoading ? (
            <span className="loading-spinner">⏳</span>
          ) : (
            <span className="send-icon">➤</span>
          )}
        </button>
      </div>
    </div>
  );
}
