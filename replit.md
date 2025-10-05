# Overview

This is a 3D model viewer application for C21/Cosmic Break robot parts, built with React, Three.js, and Express. The application allows users to load, view, and manipulate 3D GLB models of robot parts (Iron Buster series) with interactive controls for camera, lighting, and material properties.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Technology Stack:**
- **React 18** with TypeScript for UI components
- **Vite** as the build tool and development server
- **Three.js + React Three Fiber** for 3D rendering
- **React Three Drei** for helper components (OrbitControls, Environment, Grid, GLTF loader)
- **Radix UI** components for the UI framework
- **Tailwind CSS** with custom design tokens for styling
- **Zustand** for state management (game phase, audio controls)
- **TanStack Query** for server state management

**Architecture Pattern:**
- Component-based architecture with separation between UI components (`/components/ui`) and feature components (`ModelViewer`, `ModelSelector`)
- Custom hooks for reusable logic (`use-toast`, `use-is-mobile`, `useModelLoader`)
- State management using Zustand stores for game state and audio
- Path aliases (`@/*` for client source, `@shared/*` for shared code)

**Key Design Decisions:**
- 3D rendering handled entirely client-side using WebGL through React Three Fiber
- Model loading uses GLB format for optimized delivery (geometry + textures + materials in single file)
- Responsive design with mobile support (touch controls, viewport constraints)
- Custom shader support via vite-plugin-glsl for advanced visual effects
- Fullscreen canvas experience with overlay UI controls

### Backend Architecture

**Technology Stack:**
- **Node.js + Express** for the HTTP server
- **TypeScript** with ESNext modules
- **Drizzle ORM** for database operations
- **Vite** in middleware mode for development HMR

**Architecture Pattern:**
- Simple Express server with modular route registration
- Storage abstraction layer (`IStorage` interface) with in-memory implementation (`MemStorage`)
- Development/production environment separation (Vite middleware only in dev)
- Request logging middleware for API monitoring
- Error handling middleware for consistent error responses

**Key Design Decisions:**
- Storage interface allows swapping between in-memory and database implementations without changing business logic
- API routes are prefixed with `/api` for clear separation from frontend routes
- Vite serves frontend assets in development; static files in production
- Server logs include request duration and response data for debugging

### Database & Data Layer

**Database Technology:**
- **PostgreSQL** via Neon serverless driver (`@neondatabase/serverless`)
- **Drizzle ORM** for type-safe database queries and schema management

**Schema Design:**
- Users table with username/password authentication (basic structure provided)
- Schema defined in TypeScript with type inference for compile-time safety
- Zod validation schemas generated from Drizzle schemas for runtime validation

**Key Design Decisions:**
- Database schema lives in `/shared` for use by both client and server
- Drizzle Kit handles migrations with schema push capability
- Environment variable required for database URL to ensure proper provisioning
- Type safety maintained from database → API → client through shared types

### State Management

**Client State:**
- **Game Phase State** (Zustand): Manages ready/playing/ended states with controlled transitions
- **Audio State** (Zustand): Controls background music, sound effects, and mute state
- **Local State** (React hooks): Component-level state for UI controls (rotation, lighting, materials)

**Server State:**
- **TanStack Query**: Configured for API data fetching with custom query functions
- Credential-based requests for session management
- Configurable 401 handling (return null vs throw error)

**Key Design Decisions:**
- Zustand with selectors middleware for fine-grained subscriptions
- Centralized audio control to prevent memory leaks from multiple audio instances
- Query client configured to prevent automatic refetching (stale time: Infinity)

## External Dependencies

### Third-Party Services

**Database:**
- **Neon PostgreSQL** - Serverless PostgreSQL database
  - Accessed via `@neondatabase/serverless` driver
  - Connection string via `DATABASE_URL` environment variable

### Key Libraries & Frameworks

**3D Rendering:**
- **Three.js** - Core 3D rendering engine
- **React Three Fiber** - React renderer for Three.js
- **React Three Drei** - Helper components and abstractions
- **React Three Postprocessing** - Visual effects pipeline

**UI Components:**
- **Radix UI** - Headless component primitives (dialogs, dropdowns, sliders, etc.)
- **Tailwind CSS** - Utility-first CSS framework
- **class-variance-authority** - Type-safe component variants
- **Lucide React** - Icon library

**Forms & Validation:**
- **Zod** - TypeScript-first schema validation
- **Drizzle Zod** - Zod schema generation from database schemas

**Development Tools:**
- **Vite** - Build tool and dev server with HMR
- **TypeScript** - Type safety across stack
- **ESBuild** - Production bundling for server code
- **TSX** - TypeScript execution for development

**Audio:**
- Audio elements managed via native HTML5 Audio API
- Sound files supported: MP3, OGG, WAV

### Asset Management

**3D Models:**
- GLB/GLTF format for robot parts
- Models stored in `/client/public/models`
- Lazy loading via React Suspense + useGLTF hook

**Fonts:**
- Inter font family via `@fontsource/inter`
- Custom font JSON for text rendering in 3D space

**Build Configuration:**
- Custom asset handling for large files (models, audio)
- GLSL shader support for custom materials
- Source maps for debugging