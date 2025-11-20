# Overview

DATAQUOTIENT SOLUTION is an AI ethics solutions platform that provides comprehensive compliance, transparency, and governance tools for responsible AI development. The application is built as a full-stack web platform featuring a React frontend with a Node.js/Express backend, designed to help organizations implement ethical AI practices and maintain regulatory compliance.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
- **Framework**: React with TypeScript, using Vite as the build tool
- **UI Framework**: shadcn/ui component library with Radix UI primitives
- **Styling**: Tailwind CSS with custom design tokens and CSS variables
- **Routing**: Wouter for client-side routing
- **State Management**: TanStack Query (React Query) for server state management
- **Forms**: React Hook Form with Zod validation schemas

## Backend Architecture
- **Runtime**: Node.js with Express.js framework
- **Database ORM**: Drizzle ORM with PostgreSQL dialect
- **Schema Validation**: Zod for runtime type checking and validation
- **API Structure**: RESTful API design with structured error handling
- **Session Storage**: In-memory storage with interface for future database integration

## Data Storage Solutions
- **Database**: PostgreSQL (configured via Drizzle)
- **Schema Management**: Drizzle Kit for migrations and schema management
- **Current Implementation**: Memory-based storage with database interface abstraction
- **Schema**: Users table and contact submissions table with proper relationships

## Authentication and Authorization
- **Current State**: Basic user schema defined but authentication not implemented
- **Session Management**: Prepared for cookie-based sessions with connect-pg-simple
- **Security**: Structured for future implementation with proper session handling

## Development and Build Process
- **Build System**: Vite for frontend, esbuild for backend bundling
- **TypeScript**: Full TypeScript implementation across frontend, backend, and shared schemas
- **Development Server**: Hot reload with Vite middleware integration
- **Path Aliases**: Configured for clean imports (@/ for client, @shared for shared schemas)

# External Dependencies

## Database and ORM
- **@neondatabase/serverless**: Neon PostgreSQL serverless driver
- **drizzle-orm**: Type-safe ORM with PostgreSQL support
- **drizzle-kit**: Database migration and schema management tools

## UI and Styling
- **@radix-ui/***: Comprehensive collection of accessible UI primitives
- **tailwindcss**: Utility-first CSS framework
- **class-variance-authority**: Type-safe variant API for component styling
- **lucide-react**: Icon library for consistent iconography

## Forms and Validation
- **react-hook-form**: Performant forms with minimal re-renders
- **@hookform/resolvers**: Integration between React Hook Form and validation libraries
- **zod**: TypeScript-first schema validation

## State Management and Data Fetching
- **@tanstack/react-query**: Server state management and caching
- **wouter**: Lightweight client-side routing

## Development Tools
- **vite**: Fast build tool and development server
- **@replit/vite-plugin-***: Replit-specific development plugins
- **tsx**: TypeScript execution for development scripts

## Production Dependencies
- **express**: Web application framework
- **connect-pg-simple**: PostgreSQL session store (prepared for future use)
- **date-fns**: Date utility library