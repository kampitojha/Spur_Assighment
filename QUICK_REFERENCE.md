# Quick Reference Guide

## 🚀 Essential Commands

### Setup

```bash
# Install all dependencies
npm install
cd frontend && npm install && cd ..

# Set up environment
copy .env.example .env
# Edit .env with your credentials

# Initialize database
npx prisma generate
npx prisma migrate dev --name init
```

### Development

```bash
# Run both frontend and backend
npm run dev

# Run backend only
npm run dev:backend

# Run frontend only
npm run dev:frontend

# View database
npx prisma studio
```

### Build

```bash
# Build everything
npm run build

# Build backend only
npm run build:backend

# Build frontend only
npm run build:frontend
```

### Database

```bash
# Generate Prisma client
npx prisma generate

# Create migration
npx prisma migrate dev

# Reset database
npx prisma migrate reset

# Open Prisma Studio
npx prisma studio
```

## 📋 Environment Variables

### Backend (.env)

```env
DATABASE_URL="postgresql://user:pass@localhost:5432/spur_chat"
OPENAI_API_KEY="sk-..."
PORT=3001
NODE_ENV=development
FRONTEND_URL=http://localhost:5173
```

### Frontend (frontend/.env)

```env
VITE_API_URL=http://localhost:3001
```

## 🌐 API Endpoints

### POST /chat/message

Send a message and get AI reply.

**Request:**

```json
{
  "message": "What's your return policy?",
  "sessionId": "optional-uuid"
}
```

**Response:**

```json
{
  "reply": "Our return policy...",
  "sessionId": "uuid-v4"
}
```

### GET /chat/history/:sessionId

Get conversation history.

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

### GET /health

Health check endpoint.

**Response:**

```json
{
  "status": "ok",
  "timestamp": "2025-12-29T14:30:00.000Z"
}
```

## 📁 Key Files

### Backend

- `backend/src/server.ts` - Express server
- `backend/src/routes/chat.routes.ts` - API routes
- `backend/src/services/chat.service.ts` - Business logic
- `backend/src/services/llm.service.ts` - OpenAI integration
- `backend/src/db/prisma.ts` - Database client

### Frontend

- `frontend/src/App.tsx` - Main app component
- `frontend/src/components/ChatWidget.tsx` - Chat UI
- `frontend/src/api/chat.ts` - API client

### Database

- `prisma/schema.prisma` - Database schema

### Configuration

- `.env.example` - Environment template
- `package.json` - Dependencies and scripts
- `backend/tsconfig.json` - TypeScript config

## 🎯 Common Tasks

### Add a new FAQ

Edit `backend/src/services/llm.service.ts`:

```typescript
const STORE_KNOWLEDGE = `
  // Add your new FAQ here
`;
```

### Change AI model

Edit `backend/src/services/llm.service.ts`:

```typescript
model: 'gpt-4', // Change from gpt-3.5-turbo
```

### Adjust token limits

Edit `backend/src/services/llm.service.ts`:

```typescript
max_tokens: 1000, // Change from 500
```

### Change UI colors

Edit `frontend/src/components/ChatWidget.css`:

```css
background: linear-gradient(135deg, #YOUR_COLOR_1, #YOUR_COLOR_2);
```

### Add a new API endpoint

1. Add route in `backend/src/routes/chat.routes.ts`
2. Add service method in `backend/src/services/chat.service.ts`
3. Add API client method in `frontend/src/api/chat.ts`

## 🐛 Troubleshooting

### "Cannot connect to database"

```bash
# Check PostgreSQL is running
# Verify DATABASE_URL in .env
npx prisma studio  # Test connection
```

### "OpenAI API error"

```bash
# Verify OPENAI_API_KEY is correct
# Check you have credits
# Visit: https://platform.openai.com/account/usage
```

### "Port already in use"

```bash
# Change PORT in .env
# Or kill process:
# Windows: netstat -ano | findstr :3001
#          taskkill /PID <PID> /F
```

### "Module not found"

```bash
# Reinstall dependencies
rm -rf node_modules frontend/node_modules
npm install
cd frontend && npm install && cd ..
```

### "Prisma client not generated"

```bash
npx prisma generate
```

### "Migration failed"

```bash
# Reset and try again
npx prisma migrate reset
npx prisma migrate dev --name init
```

## 📊 Project Stats

- **Backend Files**: 5 TypeScript files
- **Frontend Files**: 4 TypeScript/TSX files
- **Total Lines**: ~3000 lines
- **Dependencies**: 11 production, 8 dev
- **Documentation**: 7 markdown files

## 🔗 URLs

- **Frontend**: http://localhost:5173
- **Backend**: http://localhost:3001
- **Health Check**: http://localhost:3001/health
- **Prisma Studio**: http://localhost:5555

## 📚 Documentation

- `README.md` - Main documentation
- `SETUP.md` - Setup guide
- `ARCHITECTURE.md` - Design decisions
- `TESTING.md` - Testing checklist
- `PROJECT_SUMMARY.md` - Completion summary
- `PROJECT_OVERVIEW.md` - Project overview
- `CHECKLIST.md` - Pre-submission checklist

## 🎨 UI Components

### ChatWidget

- Welcome screen
- Message list
- Typing indicator
- Input field
- Send button
- Error display

### Message Types

- User message (right, purple gradient)
- AI message (left, light gray)
- Typing indicator (animated dots)
- Error message (red border)

## 🔒 Security Checklist

- ✅ No API keys in code
- ✅ .env in .gitignore
- ✅ Input validation
- ✅ CORS configured
- ✅ SQL injection prevented
- ✅ Error messages sanitized

## 📈 Performance Tips

- Limit conversation history (currently 10 messages)
- Set max tokens (currently 500)
- Use message truncation (currently 1000 chars)
- Add timeout (currently 30 seconds)
- Consider Redis for caching

## 🧪 Testing Checklist

- [ ] Send a message
- [ ] AI responds correctly
- [ ] Session persists on reload
- [ ] Empty messages blocked
- [ ] Long messages handled
- [ ] Network errors handled
- [ ] Mobile view works
- [ ] Animations smooth

## 💡 Quick Tips

1. **Development**: Use `npm run dev` for hot reload
2. **Database**: Use `npx prisma studio` to view data
3. **Logs**: Check terminal for backend logs
4. **Errors**: Check browser console for frontend errors
5. **API**: Test with `curl` or Postman

## 🚀 Deployment

### Environment Variables Needed

- `DATABASE_URL` - PostgreSQL connection string
- `OPENAI_API_KEY` - OpenAI API key
- `PORT` - Server port (default: 3001)
- `NODE_ENV` - Environment (production)
- `FRONTEND_URL` - Frontend URL for CORS

### Build Steps

```bash
npm run build
npm start
```

### Recommended Platforms

- **Backend**: Railway, Render, Heroku
- **Frontend**: Vercel, Netlify
- **Database**: Neon, Supabase, Railway

## 📞 Support

For issues or questions:

1. Check documentation files
2. Review error messages
3. Check logs
4. Verify environment variables
5. Try fresh install

---

**Happy Coding!** 🎉
