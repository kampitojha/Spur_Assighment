# Support Chat

A customer support chat that answers questions about a store using an LLM. It remembers the conversation, so you can reload the page and carry on.

![The chat window with three suggested questions](docs/screenshot.png)

The demo store is a made-up electronics shop called TechGear. Its shipping, returns, warranty and support-hours policies are given to the model with every request, along with the last 10 messages.

## How it works

- **Frontend:** a React chat widget with suggested questions, a typing indicator and error messages. If a message fails to send, your text goes back into the input box.
- **Backend:** an Express API that checks the message, saves it, asks OpenAI's `gpt-3.5-turbo` for a reply, and saves that too.
- **Database:** PostgreSQL through Prisma, with one table for conversations and one for messages.

| Route | What it does |
| --- | --- |
| `POST /chat/message` | Takes `message` and an optional `sessionId`, returns `reply` and `sessionId` |
| `GET /chat/history/:sessionId` | Returns the messages of a conversation |
| `GET /health` | Server status |

## Run it

You need Node.js 20.19+ or 22.12+, a PostgreSQL database and an OpenAI API key.

```sh
git clone https://github.com/kampitojha/Spur_Assighment.git
cd Spur_Assighment
npm install
npm install --prefix frontend
cp .env.example .env        # then fill in DATABASE_URL and OPENAI_API_KEY
npx prisma migrate dev --name init
npm run dev
```

Then open http://localhost:5173. The API runs on port 3001.

## Limits

- There is no login. Anyone who has a session ID can read that conversation.
- There is no rate limiting.

More detail is in [ARCHITECTURE.md](ARCHITECTURE.md).
