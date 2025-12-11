# ExcuseAI - Intelligent Excuse Generator

## Overview

ExcuseAI is an AI-powered excuse generation platform that creates contextually appropriate excuses for various scenarios (work, school, social, family, emergency). The application uses OpenAI's GPT to generate believable excuses with customizable tones and believability levels, while tracking user history and enabling favorites. It also includes a proof document generator for creating supporting evidence like doctor's notes, screenshots, receipts, and appointment confirmations.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework**: React with TypeScript, using Vite as the build tool and development server.

**UI Component System**: Built on shadcn/ui components (Radix UI primitives) with Tailwind CSS for styling. The design follows a modern, AI-inspired purple/blue gradient theme with careful attention to spacing, typography, and accessibility.

**Routing**: Client-side routing using wouter for lightweight navigation between pages (Generate, History, Favorites, Proof Docs).

**State Management**: TanStack Query (React Query) for server state management, handling data fetching, caching, and synchronization with the backend. Local component state managed with React hooks.

**Animation**: Framer Motion for page transitions, interactive elements, and micro-interactions to enhance user experience.

**Layout Pattern**: Fixed sidebar navigation with main content area. Responsive design that adapts to mobile viewports using Tailwind breakpoints.

**Key Design Decisions**:
- Component-based architecture for reusability (ExcuseGenerator, HistoryCard, ExcuseDetailModal)
- Separation of concerns with dedicated pages for each major feature
- Real-time UI updates using optimistic updates and query invalidation

### Backend Architecture

**Framework**: Express.js running on Node.js with TypeScript support via tsx.

**API Design**: RESTful API with route handlers organized in a central `routes.ts` file. All API endpoints prefixed with `/api/`.

**Authentication**: Replit Auth (OpenID Connect) with Passport.js strategy for user authentication. Session management using express-session with PostgreSQL session store (connect-pg-simple).

**Key API Endpoints**:
- `GET /api/auth/user` - Fetch authenticated user with excuse count
- `GET /api/excuses` - Retrieve user's excuse history
- `POST /api/excuses/generate` - Generate new excuse with AI
- `POST /api/excuses/:id/favorite` - Toggle favorite status
- `DELETE /api/excuses/:id` - Delete excuse

**Middleware Stack**: 
- JSON body parsing with raw body preservation (for webhooks if needed)
- CORS handling for development
- Request logging with timestamps
- Authentication guards using Replit Auth

### Data Layer

**Database**: PostgreSQL accessed through Drizzle ORM for type-safe database queries.

**Schema Design**:
- `users` table - Stores user profile from Replit Auth (id, email, name, profile image)
- `excuses` table - Stores generated excuses with metadata (category, tone, believability, context, favorite status)
- `sessions` table - PostgreSQL-backed session storage (required for Replit Auth)

**ORM Choice**: Drizzle ORM provides:
- Type-safe query building
- Schema-driven migrations
- Zod integration for runtime validation
- Lightweight compared to alternatives like Prisma

**Data Access Pattern**: Repository pattern implemented in `storage.ts` with IStorage interface for abstraction and testability.

### AI Integration

**Provider**: OpenAI API (GPT-5 model as of August 2025).

**Excuse Generation Flow**:
1. User provides category, context, tone, and believability level
2. Backend constructs prompt with parameters
3. OpenAI generates excuse text
4. Fallback mechanism provides pre-written excuses if API unavailable
5. Response stored in database and returned to frontend

**Variation Generation**: Separate endpoint to generate variations of existing excuses to avoid repetition.

**Future Consideration**: Proof document generation currently uses mock data but could be enhanced with AI-generated PDFs or images.

### Build and Deployment

**Development**: Vite dev server with HMR (Hot Module Replacement) proxied through Express for unified development experience.

**Production Build**:
- Frontend: Vite builds optimized React bundle to `dist/public`
- Backend: esbuild bundles server code with selective dependency bundling to reduce cold start times
- Static serving: Express serves built frontend files in production

**Code Organization**:
- `/client` - Frontend React application
- `/server` - Backend Express application
- `/shared` - Shared TypeScript types and schemas (Drizzle schema, Zod validators)
- `/script` - Build scripts

## External Dependencies

### Authentication & Session Management
- **Replit Auth (OpenID Connect)**: Primary authentication provider using `openid-client` and `passport` with custom strategy
- **connect-pg-simple**: PostgreSQL session store for persistent sessions
- **express-session**: Session middleware for maintaining user state

### Database & ORM
- **PostgreSQL**: Primary relational database (connection via DATABASE_URL environment variable)
- **Drizzle ORM**: Type-safe database queries and schema management
- **drizzle-zod**: Integration between Drizzle schema and Zod validation
- **pg**: PostgreSQL client driver

### AI Services
- **OpenAI API**: GPT-5 model for excuse generation (requires OPENAI_API_KEY)
- Fallback excuse templates used when API unavailable

### UI Component Libraries
- **Radix UI**: Headless component primitives (dialogs, dropdowns, tooltips, etc.)
- **Tailwind CSS**: Utility-first CSS framework
- **shadcn/ui**: Pre-built component library built on Radix UI
- **Framer Motion**: Animation library for transitions and interactions

### Development Tools
- **Vite**: Frontend build tool and dev server
- **esbuild**: Backend bundler for production builds
- **TypeScript**: Type safety across full stack
- **tsx**: TypeScript execution for development

### Utilities
- **TanStack Query**: Server state management and data fetching
- **wouter**: Lightweight routing library
- **zod**: Runtime type validation
- **date-fns**: Date formatting and manipulation
- **nanoid**: Unique ID generation

### Environment Variables Required
- `DATABASE_URL` - PostgreSQL connection string
- `OPENAI_API_KEY` - OpenAI API key (optional, falls back to templates)
- `SESSION_SECRET` - Secret for session encryption
- `ISSUER_URL` - Replit OIDC issuer URL (defaults to https://replit.com/oidc)
- `REPL_ID` - Replit environment identifier