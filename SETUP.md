# Quick Setup Guide

## Step 1: Install Dependencies

Dependencies are already installed! ✅

## Step 2: Set Up Environment Variables

1. Copy the example environment file:

```bash
copy .env.example .env
```

2. Edit `.env` and add your credentials:
   - **DATABASE_URL**: Your PostgreSQL connection string
   - **OPENAI_API_KEY**: Your OpenAI API key

### Getting an OpenAI API Key

1. Go to https://platform.openai.com/
2. Sign up or log in
3. Navigate to API Keys section
4. Create a new secret key
5. Copy it to your `.env` file

### Setting Up PostgreSQL

**Option 1: Local PostgreSQL**

1. Install PostgreSQL from https://www.postgresql.org/download/
2. Create a database:

```sql
CREATE DATABASE spur_chat;
```

3. Update DATABASE_URL in .env:

```
DATABASE_URL="postgresql://postgres:yourpassword@localhost:5432/spur_chat?schema=public"
```

**Option 2: Use a Cloud Database (Recommended for quick start)**

- **Neon** (Free tier): https://neon.tech/
- **Supabase** (Free tier): https://supabase.com/
- **Railway** (Free tier): https://railway.app/

They provide a connection string you can directly paste into .env

## Step 3: Initialize the Database

```bash
# Generate Prisma Client
npx prisma generate

# Run database migrations
npx prisma migrate dev --name init
```

## Step 4: Run the Application

```bash
# Start both backend and frontend
npm run dev
```

The application will be available at:

- Frontend: http://localhost:5173
- Backend API: http://localhost:3001

## Step 5: Test the Application

1. Open http://localhost:5173 in your browser
2. Try the quick question buttons or type a message
3. The AI should respond based on the TechGear Store knowledge base

## Troubleshooting

### "Cannot connect to database"

- Check PostgreSQL is running
- Verify DATABASE_URL is correct
- Try: `npx prisma studio` to test connection

### "OpenAI API error"

- Verify OPENAI_API_KEY is correct
- Check you have credits in your OpenAI account
- Test key: https://platform.openai.com/account/usage

### "Port already in use"

- Change PORT in .env (backend)
- Or kill the process using the port

### Frontend can't connect to backend

- Make sure backend is running on port 3001
- Check CORS settings in backend/src/server.ts
- Verify VITE_API_URL in frontend/.env

## Alternative: Run Separately

**Backend only:**

```bash
npm run dev:backend
```

**Frontend only:**

```bash
npm run dev:frontend
```

## Database Management

**View database in browser:**

```bash
npx prisma studio
```

**Reset database:**

```bash
npx prisma migrate reset
```

**See database schema:**

```bash
npx prisma db pull
```

## Next Steps

Once everything is running:

1. Test different questions about shipping, returns, support hours
2. Try edge cases (empty messages, very long messages)
3. Reload the page to see conversation history persist
4. Check error handling by disconnecting internet
5. Review the code structure and implementation

Enjoy! 🚀
