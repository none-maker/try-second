# Overview

Property Master Pro is a comprehensive property management system built with a full-stack architecture. The application provides property managers with tools to manage their property portfolios, tenants, leases, maintenance requests, and financial tracking. It features a modern React frontend with TypeScript, an Express.js backend, and PostgreSQL database with Drizzle ORM for type-safe database operations.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
- **Framework**: React 18 with TypeScript using Vite as the build tool
- **UI Framework**: shadcn/ui components built on top of Radix UI primitives
- **Styling**: Tailwind CSS with CSS variables for theming support
- **Routing**: Wouter for client-side routing with a simple, lightweight approach
- **State Management**: TanStack Query (React Query) for server state management and API data fetching
- **Form Handling**: React Hook Form with Zod validation for type-safe form validation
- **Component Structure**: Modular component architecture with reusable UI components in `/components/ui/`

## Backend Architecture
- **Framework**: Express.js with TypeScript running in ESM mode
- **Database Layer**: Drizzle ORM providing type-safe database operations and migrations
- **API Design**: RESTful API endpoints organized in `/server/routes.ts`
- **Data Access**: Repository pattern implemented in `/server/storage.ts` for clean data layer abstraction
- **Development Setup**: Hot module replacement with Vite integration for seamless development experience

## Database Design
- **Database**: PostgreSQL with connection pooling via Neon serverless
- **Schema Management**: Drizzle Kit for database migrations and schema management
- **Core Entities**: 
  - Users (property managers)
  - Properties (buildings/units under management)
  - Tenants (renters and occupants)
  - Leases (rental agreements)
  - Maintenance Requests (property upkeep tracking)
- **Session Management**: PostgreSQL-backed session storage for user authentication
- **Data Validation**: Drizzle-Zod integration for runtime type validation matching database schema

## Authentication & Authorization
- **Session-based Authentication**: Using connect-pg-simple for PostgreSQL session storage
- **User Context**: Mock user system currently in place ("mock-user-id") ready for production authentication integration
- **Route Protection**: Designed for user-scoped data access with userId filtering on all operations

## Key Design Patterns
- **Type Safety**: End-to-end TypeScript with shared schema definitions between client and server
- **Monorepo Structure**: Organized into `/client/`, `/server/`, and `/shared/` directories for clear separation of concerns
- **Component Composition**: Heavily uses React component composition patterns with Radix UI primitives
- **Data Fetching**: Centralized API client with error handling and loading states
- **Responsive Design**: Mobile-first approach with collapsible sidebar and adaptive layouts

# External Dependencies

## Core Framework Dependencies
- **@neondatabase/serverless**: PostgreSQL serverless connection for scalable database access
- **drizzle-orm**: Type-safe database ORM with PostgreSQL adapter
- **@tanstack/react-query**: Server state management and data fetching
- **wouter**: Lightweight client-side routing
- **express**: Node.js web application framework

## UI & Styling Dependencies
- **@radix-ui/***: Comprehensive set of accessible UI primitives for complex components
- **tailwindcss**: Utility-first CSS framework
- **class-variance-authority**: Type-safe variant management for component styling
- **lucide-react**: Modern icon library with React components

## Development & Build Tools
- **vite**: Fast build tool with HMR support
- **tsx**: TypeScript execution environment for development
- **esbuild**: Fast JavaScript/TypeScript bundler for production builds
- **@replit/vite-plugin-runtime-error-modal**: Development error overlay for Replit environment

## Validation & Forms
- **zod**: TypeScript-first schema validation
- **react-hook-form**: Performant forms with easy validation
- **@hookform/resolvers**: Validation resolver for React Hook Form

## Date & Utility Libraries
- **date-fns**: Modern JavaScript date utility library
- **nanoid**: URL-safe unique string ID generator
- **clsx**: Conditional CSS class name utility