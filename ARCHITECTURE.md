# Architecture & Design Decisions

## Overview

This document explains the architectural choices and design decisions made for the Spur AI Live Chat Agent.

## System Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                         Frontend                             │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐      │
│  │ ChatWidget   │  │  API Client  │  │ LocalStorage │      │
│  │  Component   │──│   (chat.ts)  │──│  (Session)   │      │
│  └──────────────┘  └──────────────┘  └──────────────┘      │
│         React + TypeScript + Vite                            │
└─────────────────────────────────────────────────────────────┘
                            │
                    HTTP/JSON REST API
                            │
┌─────────────────────────────────────────────────────────────┐
│                         Backend                              │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐      │
│  │    Routes    │  │   Services   │  │   Database   │      │
│  │ chat.routes  │──│ chat.service │──│   (Prisma)   │      │
│  │              │  │ llm.service  │  │              │      │
│  └──────────────┘  └──────────────┘  └──────────────┘      │
│         Express + TypeScript + Node.js                       │
└─────────────────────────────────────────────────────────────┘
                            │
                    ┌───────┴───────┐
                    │               │
            ┌───────▼──────┐  ┌────▼──────┐
            │  PostgreSQL  │  │  OpenAI   │
            │   Database   │  │    API    │
            └──────────────┘  └───────────┘
```

## Technology Choices

### Backend: Node.js + TypeScript + Express

**Why Node.js?**

- Excellent for I/O-bound operations (API calls to LLM)
- Large ecosystem for web development
- Fast development iteration
- Good performance for this use case

**Why TypeScript?**

- Type safety prevents runtime errors
- Better IDE support and autocomplete
- Self-documenting code
- Easier refactoring

**Why Express?**

- Minimal and flexible
- Well-documented and battle-tested
- Easy to add middleware
- Perfect for REST APIs

### Frontend: React + TypeScript + Vite

**Why React?**

- Component-based architecture
- Large ecosystem and community
- Familiar to most developers
- Good performance with hooks

**Why Vite?**

- Extremely fast dev server
- Hot module replacement
- Modern build tool
- Better DX than Create React App

**Why Vanilla CSS?**

- Full control over styling
- No build-time overhead
- Modern CSS features (gradients, animations)
- No learning curve for new framework

### Database: PostgreSQL + Prisma

**Why PostgreSQL?**

- Robust and reliable
- ACID compliance
- Good for structured data
- Excellent JSON support (future extensibility)
- Free and open-source

**Why Prisma?**

- Type-safe database client
- Automatic migrations
- Great TypeScript integration
- Prevents SQL injection
- Excellent DX with Prisma Studio

### LLM: OpenAI GPT-3.5 Turbo

**Why OpenAI?**

- Industry-leading quality
- Well-documented API
- Reliable uptime
- Good pricing

**Why GPT-3.5 Turbo?**

- Fast response times
- Cost-effective
- Good enough for customer support
- Lower latency than GPT-4

## Design Patterns

### 1. Layered Architecture

```
Routes → Services → Database/External APIs
```

**Benefits:**

- Separation of concerns
- Easy to test each layer
- Can swap implementations
- Clear data flow

### 2. Service Pattern

All business logic is in services:

- `chat.service.ts`: Conversation management
- `llm.service.ts`: AI integration

**Benefits:**

- Reusable business logic
- Easy to mock for testing
- Single responsibility

### 3. Repository Pattern (via Prisma)

Prisma acts as our repository layer.

**Benefits:**

- Abstraction over database
- Type-safe queries
- Easy to switch databases

### 4. Error Boundary Pattern

Errors are caught at multiple levels:

- Service level (try-catch)
- Route level (error handlers)
- Frontend level (error states)

**Benefits:**

- Graceful degradation
- User-friendly error messages
- No crashes

## Data Flow

### Sending a Message

```
1. User types message in ChatWidget
2. ChatWidget calls chatAPI.sendMessage()
3. API client sends POST to /chat/message
4. Route validates input
5. ChatService.sendMessage():
   - Creates/retrieves conversation
   - Saves user message to DB
   - Gets conversation history
   - Calls LLMService.generateReply()
6. LLMService.generateReply():
   - Builds prompt with history
   - Calls OpenAI API
   - Returns AI response
7. ChatService saves AI message to DB
8. Response sent back to frontend
9. ChatWidget displays AI message
10. SessionId saved to localStorage
```

### Loading History

```
1. Page loads
2. ChatWidget checks localStorage for sessionId
3. If found, calls chatAPI.getHistory(sessionId)
4. API sends GET to /chat/history/:sessionId
5. ChatService.getHistory() queries database
6. Messages returned to frontend
7. ChatWidget displays history
```

## Security Considerations

### 1. Environment Variables

- All secrets in .env
- .env in .gitignore
- .env.example for documentation

### 2. Input Validation

- Empty message check
- Length limits (5000 chars)
- Type validation
- SQL injection prevention (Prisma)

### 3. Error Handling

- Never expose internal errors to users
- Log errors server-side
- Return generic error messages

### 4. CORS

- Configured to only allow frontend origin
- Prevents unauthorized access

### 5. Rate Limiting (Future)

- Could add express-rate-limit
- Prevent abuse of OpenAI API

## Performance Optimizations

### 1. Message Truncation

- Long messages truncated to 1000 chars
- Prevents excessive token usage

### 2. History Limiting

- Only last 10 messages sent to LLM
- Reduces token costs
- Faster responses

### 3. Token Limits

- Max 500 tokens per response
- Prevents runaway costs

### 4. Request Timeout

- 30-second timeout on LLM calls
- Prevents hanging requests

### 5. Auto-scroll Optimization

- Smooth scroll with CSS
- Only scrolls on new messages

## Scalability Considerations

### Current Limitations

- Single server instance
- No caching layer
- No load balancing
- No queue for LLM requests

### Future Improvements

**1. Add Redis for Caching**

```
- Cache frequent queries
- Session storage
- Rate limiting data
```

**2. Add Message Queue**

```
- Queue LLM requests
- Handle spikes in traffic
- Retry failed requests
```

**3. Horizontal Scaling**

```
- Multiple server instances
- Load balancer
- Shared session store (Redis)
```

**4. Database Optimization**

```
- Add indexes on frequently queried fields
- Connection pooling
- Read replicas for history queries
```

## Code Organization

```
spur-ai-chat/
├── backend/
│   └── src/
│       ├── db/           # Database clients
│       ├── routes/       # API endpoints
│       ├── services/     # Business logic
│       └── server.ts     # App entry point
├── frontend/
│   └── src/
│       ├── api/          # API clients
│       ├── components/   # React components
│       ├── App.tsx       # Main app
│       └── main.tsx      # Entry point
└── prisma/
    └── schema.prisma     # Database schema
```

**Benefits:**

- Clear separation of concerns
- Easy to find files
- Scalable structure
- Follows conventions

## Testing Strategy

### Unit Tests (Future)

- Service layer functions
- Input validation
- Error handling

### Integration Tests (Future)

- API endpoints
- Database operations
- LLM integration

### E2E Tests (Future)

- Full user flows
- Error scenarios
- Edge cases

## Monitoring & Observability (Future)

### Logging

- Request/response logging
- Error logging
- LLM call logging

### Metrics

- Response times
- Error rates
- LLM token usage
- Database query times

### Alerts

- High error rates
- Slow responses
- LLM failures

## Trade-offs & Decisions

### 1. REST vs WebSocket

**Chose:** REST
**Why:** Simpler, good enough for this use case
**Trade-off:** No real-time updates, but not needed

### 2. SQL vs NoSQL

**Chose:** PostgreSQL (SQL)
**Why:** Structured data, ACID compliance
**Trade-off:** Less flexible schema, but better for this use case

### 3. Server-side vs Client-side Rendering

**Chose:** Client-side (SPA)
**Why:** Better UX, easier development
**Trade-off:** Initial load time, but acceptable

### 4. Monorepo vs Separate Repos

**Chose:** Monorepo
**Why:** Easier to manage for small project
**Trade-off:** Could be harder to scale, but fine for now

### 5. Vanilla CSS vs CSS-in-JS

**Chose:** Vanilla CSS
**Why:** Full control, no runtime overhead
**Trade-off:** No scoping, but manageable with BEM-like naming

## Future Enhancements

### Phase 1 (MVP) - ✅ Complete

- Basic chat UI
- LLM integration
- Message persistence
- Error handling

### Phase 2 (Nice-to-have)

- User authentication
- Multiple conversations
- Conversation search
- Message editing/deletion
- File uploads
- Rich text formatting

### Phase 3 (Advanced)

- WebSocket for real-time
- Admin dashboard
- Analytics
- A/B testing
- Multi-language support
- Voice input

### Phase 4 (Enterprise)

- Multi-tenant support
- Custom AI models
- Integration with CRM
- Advanced analytics
- SLA monitoring

## Lessons Learned

### What Went Well

- Clean architecture made development smooth
- TypeScript caught many bugs early
- Prisma made database work easy
- Component-based UI was easy to build

### What Could Be Improved

- Could add more comprehensive error handling
- Could add unit tests from the start
- Could add more detailed logging
- Could optimize for mobile better

### What I'd Do Differently

- Add Redis from the start for caching
- Set up CI/CD pipeline
- Add monitoring/observability earlier
- Write tests alongside code

## Conclusion

This architecture balances:

- **Simplicity**: Easy to understand and maintain
- **Robustness**: Handles errors gracefully
- **Scalability**: Can grow with the product
- **Developer Experience**: Fast iteration and debugging

The choices made prioritize getting a working, reliable product quickly while maintaining code quality and leaving room for future growth.
