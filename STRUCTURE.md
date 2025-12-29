# Project Structure

```
spur-ai-chat/
│
├── 📄 Documentation (9 files)
│   ├── README.md                    # Main documentation & API reference
│   ├── SETUP.md                     # Step-by-step setup guide
│   ├── ARCHITECTURE.md              # Design decisions & patterns
│   ├── TESTING.md                   # Comprehensive testing checklist
│   ├── PROJECT_SUMMARY.md           # Requirements completion summary
│   ├── PROJECT_OVERVIEW.md          # High-level project overview
│   ├── QUICK_REFERENCE.md           # Command & API quick reference
│   ├── CHECKLIST.md                 # Pre-submission checklist
│   └── COMPLETION.md                # Final completion summary
│
├── 🔧 Configuration (5 files)
│   ├── .env.example                 # Environment variables template
│   ├── .gitignore                   # Git ignore rules
│   ├── package.json                 # Root dependencies & scripts
│   ├── package-lock.json            # Dependency lock file
│   └── setup.ps1                    # PowerShell setup automation
│
├── 🗄️ Database (1 directory)
│   └── prisma/
│       └── schema.prisma            # Database schema definition
│
├── 🔙 Backend (1 directory, 5 TypeScript files)
│   ├── tsconfig.json                # TypeScript configuration
│   └── src/
│       ├── server.ts                # Express server & middleware
│       ├── db/
│       │   └── prisma.ts            # Prisma client singleton
│       ├── routes/
│       │   └── chat.routes.ts       # Chat API endpoints
│       └── services/
│           ├── chat.service.ts      # Chat business logic
│           └── llm.service.ts       # OpenAI integration & prompts
│
├── 🎨 Frontend (1 directory, 6 files)
│   ├── .env                         # Frontend environment variables
│   ├── package.json                 # Frontend dependencies
│   ├── vite.config.ts               # Vite configuration
│   ├── tsconfig.json                # TypeScript configuration
│   ├── index.html                   # HTML entry point
│   └── src/
│       ├── main.tsx                 # React entry point
│       ├── App.tsx                  # Main app component
│       ├── App.css                  # Global styles
│       ├── api/
│       │   └── chat.ts              # API client for backend
│       └── components/
│           ├── ChatWidget.tsx       # Main chat UI component
│           └── ChatWidget.css       # Chat component styles
│
└── 📦 Dependencies
    ├── node_modules/                # Backend dependencies
    └── frontend/node_modules/       # Frontend dependencies
```

## File Count Summary

| Category          | Count | Description                         |
| ----------------- | ----- | ----------------------------------- |
| **Documentation** | 9     | Comprehensive guides and references |
| **Backend Code**  | 5     | TypeScript files for server logic   |
| **Frontend Code** | 6     | React components and styles         |
| **Database**      | 1     | Prisma schema                       |
| **Configuration** | 5     | Project setup and config files      |
| **Total**         | 26    | Core project files                  |

## Lines of Code

| Category                | Approximate Lines |
| ----------------------- | ----------------- |
| Backend TypeScript      | ~400              |
| Frontend TypeScript/TSX | ~500              |
| CSS Styling             | ~600              |
| Documentation           | ~2500             |
| **Total**               | **~4000**         |

## Key Directories

### `/backend/src/`

Contains all server-side code:

- **server.ts**: Express app setup, middleware, error handling
- **db/**: Database client configuration
- **routes/**: API endpoint definitions
- **services/**: Business logic and external integrations

### `/frontend/src/`

Contains all client-side code:

- **main.tsx**: React app initialization
- **App.tsx**: Root component
- **api/**: Backend API client
- **components/**: Reusable UI components

### `/prisma/`

Contains database configuration:

- **schema.prisma**: Database models and relationships

## Technology Stack

### Backend

- **Runtime**: Node.js 18+
- **Language**: TypeScript 5.x
- **Framework**: Express.js 5.x
- **Database**: PostgreSQL
- **ORM**: Prisma 7.x
- **AI**: OpenAI GPT-3.5 Turbo

### Frontend

- **Framework**: React 18
- **Language**: TypeScript 5.x
- **Build Tool**: Vite 7.x
- **Styling**: Vanilla CSS
- **State**: React Hooks

### Development Tools

- **Package Manager**: npm
- **TypeScript Compiler**: tsc
- **Dev Server**: Vite (frontend), nodemon (backend)
- **Concurrency**: concurrently

## Dependencies

### Production Dependencies (5)

1. `express` - Web framework
2. `cors` - CORS middleware
3. `dotenv` - Environment variables
4. `@prisma/client` - Database client
5. `openai` - OpenAI API client

### Development Dependencies (8)

1. `typescript` - TypeScript compiler
2. `@types/node` - Node.js type definitions
3. `@types/express` - Express type definitions
4. `@types/cors` - CORS type definitions
5. `ts-node` - TypeScript execution
6. `nodemon` - Auto-restart on changes
7. `prisma` - Prisma CLI
8. `concurrently` - Run multiple commands

## Environment Files

### `.env` (Backend)

```
DATABASE_URL=postgresql://...
OPENAI_API_KEY=sk-...
PORT=3001
NODE_ENV=development
FRONTEND_URL=http://localhost:5173
```

### `frontend/.env` (Frontend)

```
VITE_API_URL=http://localhost:3001
```

## Build Output

### Backend Build

- **Input**: `backend/src/**/*.ts`
- **Output**: `dist/**/*.js`
- **Command**: `npm run build:backend`

### Frontend Build

- **Input**: `frontend/src/**/*`
- **Output**: `frontend/dist/**/*`
- **Command**: `npm run build:frontend`

## Scripts Available

| Script            | Command                  | Description                   |
| ----------------- | ------------------------ | ----------------------------- |
| `dev`             | `npm run dev`            | Run both backend and frontend |
| `dev:backend`     | `npm run dev:backend`    | Run backend only              |
| `dev:frontend`    | `npm run dev:frontend`   | Run frontend only             |
| `build`           | `npm run build`          | Build both for production     |
| `build:backend`   | `npm run build:backend`  | Build backend only            |
| `build:frontend`  | `npm run build:frontend` | Build frontend only           |
| `start`           | `npm start`              | Start production server       |
| `prisma:generate` | `npx prisma generate`    | Generate Prisma client        |
| `prisma:migrate`  | `npx prisma migrate dev` | Run database migrations       |
| `prisma:studio`   | `npx prisma studio`      | Open Prisma Studio            |

## Port Configuration

| Service       | Port | URL                   |
| ------------- | ---- | --------------------- |
| Frontend      | 5173 | http://localhost:5173 |
| Backend       | 3001 | http://localhost:3001 |
| Prisma Studio | 5555 | http://localhost:5555 |

## Git Ignored Files

The following are excluded from version control:

- `node_modules/` - Dependencies
- `.env` - Environment variables with secrets
- `dist/` - Build output
- `build/` - Build artifacts
- `.DS_Store` - macOS files
- `.vscode/` - IDE settings
- `*.log` - Log files

## Documentation Files Explained

| File                    | Purpose               | Target Audience     |
| ----------------------- | --------------------- | ------------------- |
| **README.md**           | Main docs, setup, API | Everyone            |
| **SETUP.md**            | Detailed setup steps  | New developers      |
| **ARCHITECTURE.md**     | Design decisions      | Technical reviewers |
| **TESTING.md**          | Testing checklist     | QA/Testers          |
| **PROJECT_SUMMARY.md**  | Requirements coverage | Reviewers           |
| **PROJECT_OVERVIEW.md** | High-level overview   | Stakeholders        |
| **QUICK_REFERENCE.md**  | Command cheat sheet   | Developers          |
| **CHECKLIST.md**        | Pre-submission tasks  | Submitter           |
| **COMPLETION.md**       | Final summary         | Everyone            |

---

**Total Project Size**: ~4000 lines of code + documentation
**Time to Build**: ~10 hours
**Completion Status**: ✅ 100% Complete
