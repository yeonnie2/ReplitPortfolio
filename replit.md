# Overview

This is a full-stack React application for a freelance designer and illustrator portfolio website called "OBRN". The application showcases creative work with sections for experience, portfolio, skills, and client testimonials. It features modern design with GSAP animations, a responsive layout using Tailwind CSS and shadcn/ui components, and follows a clean separation between frontend and backend concerns.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
- **React + TypeScript**: Modern React application with TypeScript for type safety
- **Routing**: Wouter for lightweight client-side routing
- **State Management**: TanStack Query (React Query) for server state management
- **UI Framework**: shadcn/ui component library with Radix UI primitives
- **Styling**: Tailwind CSS with custom design tokens and CSS variables
- **Animations**: GSAP with ScrollTrigger for smooth animations and transitions
- **Build Tool**: Vite for fast development and optimized production builds

## Backend Architecture
- **Framework**: Express.js with TypeScript
- **Storage Interface**: Abstracted storage layer with in-memory implementation
- **Development Server**: Custom Vite integration for hot module replacement
- **API Structure**: RESTful API endpoints with `/api` prefix
- **Error Handling**: Centralized error handling middleware

## Data Layer
- **ORM**: Drizzle ORM with PostgreSQL dialect
- **Database**: Configured for Neon Database (serverless PostgreSQL)
- **Schema**: User management with username/password authentication
- **Migrations**: Drizzle Kit for database schema management
- **Type Safety**: Auto-generated TypeScript types from database schema

## Development Workflow
- **Monorepo Structure**: Shared types and utilities between client and server
- **Path Aliases**: Configured for clean imports (`@/`, `@shared/`)
- **Hot Reload**: Vite development server with backend proxy
- **Type Checking**: Strict TypeScript configuration across all packages

## External Dependencies
- **Database**: Neon Database (serverless PostgreSQL)
- **Fonts**: Google Fonts (Paperlogy, SUITE Variable)
- **CDN Assets**: GSAP animation library via CDN
- **UI Components**: Radix UI primitives for accessibility
- **Icons**: Lucide React for consistent iconography
- **Date Handling**: date-fns for date manipulation
- **Form Validation**: React Hook Form with Zod schemas

## Key Design Decisions
- **Component Architecture**: Atomic design with reusable UI components
- **Animation Strategy**: GSAP for complex animations with performance optimization
- **Type Safety**: End-to-end TypeScript from database to frontend
- **Storage Abstraction**: Interface-based storage for easy database swapping
- **Asset Management**: Static assets served through Vite with proper caching
- **Responsive Design**: Mobile-first approach with Tailwind breakpoints