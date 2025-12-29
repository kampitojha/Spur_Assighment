# Spur AI Live Chat Agent

A full-stack AI-powered customer support chat application built for the Spur Founding Full-Stack Engineer take-home assignment.

## 🎯 Features

### Core Functionality

- ✅ Real-time AI chat interface with OpenAI GPT-3.5 Turbo
- ✅ Persistent conversation history across sessions
- ✅ Message validation and error handling
- ✅ Typing indicators and loading states
- ✅ Auto-scroll to latest messages
- ✅ Session management with localStorage

### Domain Knowledge

The AI agent is pre-loaded with knowledge about "TechGear Store":

- Shipping policies (free shipping over $50, international shipping)
- Return & refund policies (30-day returns)
- Support hours (Mon-Fri 9AM-6PM EST)
- Payment methods
- Warranty information

### Robustness

- Input validation (empty messages, length limits)
- Graceful error handling for LLM failures
- Network error handling
- Rate limiting awareness
- No hardcoded secrets (environment variables)
- Database transaction safety

## 🛠️ Tech Stack

### Backend

- **Runtime**: Node.js with TypeScript
- **Framework**: Express.js
- **Database**: PostgreSQL with Prisma ORM
- **LLM**: OpenAI GPT-3.5 Turbo
- **Validation**: Custom middleware

### Frontend

- **Framework**: React 18 with TypeScript
- **Build Tool**: Vite
- **Styling**: Vanilla CSS with modern gradients and animations
- **State Management**: React Hooks

## 📁 Project Structure

```
spur-ai-chat/
├── backend/
│   ├── src/
│   │   ├── db/
│   │   │   └── prisma.ts          # Prisma client
│   │   ├── routes/
│   │   │   └── chat.routes.ts     # Chat API endpoints
│   │   ├── services/
│   │   │   ├── chat.service.ts    # Business logic
│   │   │   └── llm.service.ts     # OpenAI integration
│   │   └── server.ts              # Express server
│   └── tsconfig.json
├── frontend/
│   ├── src/
│   │   ├── api/
│   │   │   └── chat.ts            # API client
│   │   ├── components/
│   │   │   ├── ChatWidget.tsx     # Main chat component
│   │   │   └── ChatWidget.css     # Styles
│   │   ├── App.tsx
│   │   └── App.css
│   └── .env
├── prisma/
│   └── schema.prisma              # Database schema
├── .env.example
├── package.json
└── README.md
```

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ and npm
- PostgreSQL database
- OpenAI API key

### Installation

1. **Clone and navigate to the project**

```bash
cd spur-ai-chat
```

2. **Install backend dependencies**

```bash
npm install express cors dotenv
npm install -D typescript @types/node @types/express @types/cors ts-node nodemon
npm install @prisma/client openai
npm install -D prisma
npm install concurrently
```

3. **Install frontend dependencies**

```bash
cd frontend
npm install
cd ..
```

4. **Set up environment variables**

```bash
# Copy the example file
cp .env.example .env

# Edit .env and add your credentials:
# - DATABASE_URL: Your PostgreSQL connection string
# - OPENAI_API_KEY: Your OpenAI API key
```

5. **Set up the database**

```bash
# Generate Prisma client
npx prisma generate

# Run migrations
npx prisma migrate dev --name init
```

### Running the Application

#### Development Mode (Recommended)

```bash
# From the root directory, run both backend and frontend:
npm run dev
```

This will start:

- Backend server on `http://localhost:3001`
- Frontend dev server on `http://localhost:5173`

#### Run Separately

**Backend only:**

```bash
npm run dev:backend
```

**Frontend only:**

```bash
npm run dev:frontend
```

### Building for Production

```bash
# Build both backend and frontend
npm run build

# Start production server
npm start
```

## 🔌 API Endpoints

### POST `/chat/message`

Send a message and receive AI reply.

**Request:**

```json
{
  "message": "What's your return policy?",
  "sessionId": "optional-session-id"
}
```

**Response:**

```json
{
  "reply": "Our return policy allows...",
  "sessionId": "uuid-v4"
}
```

**Error Response:**

```json
{
  "error": "Error message"
}
```

### GET `/chat/history/:sessionId`

Retrieve conversation history.

**Response:**

```json
{
  "conversationId": "uuid-v4",
  "messages": [
    {
      "id": "uuid-v4",
      "sender": "user",
      "text": "Hello",
      "timestamp": "2025-12-29T14:30:00.000Z"
    }
  ]
}
```

## 🎨 UI Features

- **Modern Design**: Gradient backgrounds, smooth animations, glassmorphism
- **Responsive**: Works on desktop and mobile
- **Accessibility**: Proper ARIA labels, keyboard navigation
- **UX Niceties**:
  - Quick question buttons for common queries
  - Typing indicator while AI is thinking
  - Error messages with retry capability
  - Auto-scroll to latest message
  - Message timestamps
  - Disabled send button during loading

## 🔒 Security & Robustness

### Input Validation

- Empty message prevention
- Message length limits (5000 characters)
- Type checking on all inputs
- SQL injection protection via Prisma

### Error Handling

- LLM API failures (timeout, auth, rate limit)
- Network errors
- Invalid session IDs
- Database errors
- Graceful degradation

### Cost Control

- Max tokens limit (500)
- Conversation history limit (last 10 messages)
- Message truncation for very long inputs
- Request timeouts (30 seconds)

## 🧪 Testing the Application

### Manual Testing Scenarios

1. **Happy Path**

   - Send a message
   - Verify AI responds
   - Check message appears in UI
   - Reload page and verify history persists

2. **Error Scenarios**

   - Try sending empty message (should be blocked)
   - Try sending very long message (should be truncated/warned)
   - Disconnect internet and send message (should show error)
   - Use invalid API key (should show friendly error)

3. **Edge Cases**
   - Send multiple messages rapidly
   - Send special characters and emojis
   - Test on mobile viewport
   - Test keyboard navigation (Enter to send)

## 📝 Database Schema

```prisma
model Conversation {
  id        String    @id @default(uuid())
  createdAt DateTime  @default(now())
  updatedAt DateTime  @updatedAt
  messages  Message[]
}

model Message {
  id             String       @id @default(uuid())
  conversationId String
  conversation   Conversation @relation(...)
  sender         String       // "user" or "ai"
  text           String       @db.Text
  timestamp      DateTime     @default(now())
}
```

## 🎯 Requirements Checklist

### Functional Requirements

- ✅ Chat UI with scrollable messages
- ✅ User/AI message distinction
- ✅ Input box + send button (Enter works)
- ✅ Auto-scroll to latest message
- ✅ Disabled send button while loading
- ✅ "Agent is typing" indicator
- ✅ POST /chat/message endpoint
- ✅ Real LLM integration (OpenAI)
- ✅ Conversation history persistence
- ✅ Session management
- ✅ FAQ/domain knowledge seeded
- ✅ Data model with conversations and messages
- ✅ History reload on page refresh
- ✅ Input validation
- ✅ Error handling for LLM failures
- ✅ No hardcoded secrets

### Non-Requirements (Intentionally Skipped)

- ❌ No Shopify/Facebook/Instagram/WhatsApp integrations
- ❌ No authentication/login
- ❌ No Docker/Kubernetes setup

## 🚧 Known Limitations & Future Improvements

### Current Limitations

- No user authentication (anyone can access any conversation with sessionId)
- No Redis caching (would improve performance)
- No rate limiting per user
- No message editing/deletion
- No file/image upload support

### Future Improvements

- Add Redis for caching frequent queries
- Implement user authentication
- Add conversation search
- Support for multiple AI models
- Admin dashboard for monitoring
- Analytics and metrics
- WebSocket for real-time updates
- Message reactions and feedback
- Export conversation history

## 🐛 Troubleshooting

### Database Connection Issues

```bash
# Check PostgreSQL is running
# Verify DATABASE_URL in .env
# Try running migrations again
npx prisma migrate reset
```

### OpenAI API Errors

```bash
# Verify OPENAI_API_KEY is set correctly
# Check API key has credits
# Test with: curl https://api.openai.com/v1/models -H "Authorization: Bearer YOUR_KEY"
```

### Port Already in Use

```bash
# Change PORT in .env (backend)
# Change port in vite.config.ts (frontend)
```

## 📄 License

This project is created for the Spur take-home assignment.

## 👤 Author

Built with ❤️ for Spur's Founding Full-Stack Engineer position.

---

**Time Spent**: ~10 hours

- Planning & setup: 1 hour
- Backend development: 3 hours
- Frontend development: 4 hours
- Testing & polish: 2 hours
