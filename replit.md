# Overview

Sahayata is a comprehensive, confidential screening web application designed to help identify early signs of developmental and mental health challenges in young people. Built by Team GhostStack, the application provides a professional, empathetic platform for individuals, parents, and teachers to conduct preliminary screenings across multiple categories including attention, emotional, reading, and social development. The system emphasizes privacy and accessibility while providing detailed assessment results with appropriate disclaimers about professional consultation.

# User Preferences

Preferred communication style: Simple, everyday language.

# Recent Changes (January 2025)
- ✅ Implemented proper Replit authentication with multiple OAuth providers (Google, GitHub, X, Email)
- ✅ Replaced Firebase authentication with Replit Auth system
- ✅ Added comprehensive questions from questions.txt file (40+ research-based assessment questions)
- ✅ Fixed question filtering by age group (8-13) and user role (child/parent, student/teacher)
- ✅ Set up PostgreSQL database with proper schema for users, sessions, assessments, and questions
- ✅ Updated frontend to properly fetch and display questions with correct query parameters
- ✅ Enhanced auth page to clearly indicate multiple sign-in options available

# System Architecture

## Frontend Architecture
- **Framework**: React with TypeScript using Vite as the build tool
- **UI Framework**: shadcn/ui components built on Radix UI primitives
- **Styling**: Tailwind CSS with custom color scheme optimized for accessibility and trust
- **Routing**: Wouter for lightweight client-side routing
- **State Management**: TanStack Query for server state management and caching
- **Authentication**: Firebase Authentication for optional user accounts

## Backend Architecture
- **Runtime**: Node.js with Express.js framework
- **Language**: TypeScript with ES modules
- **API Design**: RESTful API with centralized route handling
- **Storage**: In-memory storage implementation with interface for future database integration
- **Session Management**: Express sessions with PostgreSQL session store (connect-pg-simple)

## Data Storage Solutions
- **Database**: PostgreSQL with Drizzle ORM for type-safe database operations
- **Schema Design**: Three main entities - users, assessments, and questions
- **Data Models**: 
  - Users support both authenticated and anonymous flows
  - Assessments store responses as JSONB with calculated results
  - Questions are categorized by user role, age group, and developmental area

## Authentication and Authorization
- **Primary**: Firebase Authentication with Google sign-in
- **Anonymous Support**: Full functionality available without authentication
- **User Management**: Firebase UID mapping to internal user records
- **Session Handling**: Server-side session management for authenticated users

## Assessment Flow Architecture
- **Multi-step Process**: Role selection → Optional authentication → Age selection → Questionnaire → Results
- **Dynamic Question Loading**: Questions filtered by user role and age group
- **Real-time Progress**: Progress tracking with local state management
- **Results Calculation**: Server-side scoring algorithm with category-based results
- **Data Persistence**: Local storage for anonymous sessions, database for authenticated users

# External Dependencies

## Database Services
- **Neon Database**: Serverless PostgreSQL hosting
- **Drizzle Kit**: Database migrations and schema management

## Authentication Services
- **Firebase**: Complete authentication solution with Google OAuth
- **Firebase Admin SDK**: Server-side user verification

## UI and Component Libraries
- **Radix UI**: Accessible component primitives for complex UI elements
- **Lucide React**: Consistent icon library
- **TailwindCSS**: Utility-first CSS framework
- **shadcn/ui**: Pre-built component system

## Development Tools
- **Vite**: Fast development server and build tool
- **TypeScript**: Type safety across frontend and backend
- **ESBuild**: Fast JavaScript bundler for production builds
- **Replit Integration**: Development environment optimization

## Validation and Forms
- **Zod**: Runtime type validation and schema definition
- **React Hook Form**: Form state management with validation
- **Drizzle Zod**: Database schema to Zod schema generation

## Utility Libraries
- **date-fns**: Date manipulation and formatting
- **class-variance-authority**: Component variant management
- **clsx**: Conditional CSS class management