# Mobile CRM - React Native Application

## Overview

A comprehensive mobile Customer Relationship Management (CRM) application built with React Native and Expo. The app connects to a Hasura GraphQL backend to manage customers, leads, opportunities, and activities with real-time updates. Designed for sales teams with role-based access control supporting sales representatives, managers, and administrators.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Framework
- **React Native (Expo)**: Managed workflow using Expo SDK 54 for cross-platform mobile development (iOS, Android, Web)
- **TypeScript**: Strict type checking enabled for type safety across the application
- **React 19**: Latest React version with improved performance and concurrent features

### Navigation Architecture
- **React Navigation v7**: Dual navigation pattern combining:
  - **Bottom Tab Navigator**: Primary navigation with 6 tabs (Dashboard, Customers, Leads, Opportunities, Activities, Profile)
  - **Stack Navigator**: Nested navigation for detail screens and modals
- **Screen Structure**: Separation between list views, detail views, and form screens (Add/Edit)

### Data Layer (GraphQL)
- **Apollo Client v4**: Primary GraphQL client with:
  - **HTTP Link**: Standard queries and mutations
  - **WebSocket Link**: Real-time subscriptions using `graphql-ws`
  - **Link Splitting**: Automatic routing between HTTP and WebSocket based on operation type
  - **InMemoryCache**: Client-side caching with automatic cache updates
- **Query Patterns**: 
  - Pagination with limit/offset for list screens
  - Pull-to-refresh and infinite scroll support
  - Optimistic UI updates for mutations
  - Subscription-based real-time updates for dashboard and leads

### Authentication & Authorization
- **JWT-Based Authentication**: Primary authentication method (prepared for production)
- **Development Fallback**: Admin secret header (`x-hasura-admin-secret`) for development environments
- **Secure Storage**: AsyncStorage for token and user data persistence
- **Role-Based Access Control**: Three roles (sales_rep, manager, admin) with granular permissions:
  - Permission utilities in `src/utils/permissions.ts`
  - UI elements conditionally rendered based on user role
  - Backend authorization handled by Hasura role system

### State Management
- **React Context API**: Authentication state managed via `AuthProvider` context
- **Apollo Cache**: Application data state managed by Apollo Client's normalized cache
- **Local Component State**: Form state and UI state managed with React hooks

### UI/UX Architecture
- **React Native Paper**: Material Design component library for consistent UI
- **NativeWind/TailwindCSS**: Utility-first styling (configured but Paper components primarily used)
- **SafeAreaProvider**: Cross-platform safe area handling for notch/status bar
- **Form Management**: React Hook Form for form validation and state

### Backend Integration
- **Hasura GraphQL Engine**: Backend-as-a-Service providing:
  - Auto-generated GraphQL API from PostgreSQL database
  - Real-time subscriptions via WebSocket
  - Row-level security with role-based permissions
  - Database schema inferred from GraphQL operations in codebase
- **Environment Configuration**: 
  - `EXPO_PUBLIC_HASURA_URL`: GraphQL endpoint
  - `EXPO_PUBLIC_HASURA_ADMIN_SECRET`: Development authentication

### Data Models
Core entities managed through GraphQL:
- **Users**: Authentication and role assignment
- **Customers**: Contact information and company details
- **Leads**: Pipeline stages (New, Contacted, Qualified, Lost) with assignment
- **Opportunities**: Sales pipeline with monetary values and stages
- **Activities**: Task tracking (calls, meetings, emails) linked to customers/leads

### Real-Time Features
- **GraphQL Subscriptions**: Live data updates for:
  - Dashboard statistics
  - Lead stage changes
  - Recent activities
- **WebSocket Connection**: Persistent connection with automatic reconnection handling
- **Optimistic Updates**: Immediate UI feedback before server confirmation

### Code Organization
```
src/
├── components/      # Reusable UI components (minimal, Paper components used)
├── screens/         # Screen-level components (one per route)
├── navigation/      # Navigation configuration and type definitions
├── graphql/         # GraphQL queries, mutations, subscriptions by domain
├── hooks/           # Custom React hooks (useAuth)
├── services/        # External service integrations (Apollo, Auth)
├── utils/           # Helper functions (permissions)
└── types/           # TypeScript type definitions
```

### Development Workflow
- **Hot Reload**: Expo development server with fast refresh
- **Web Development**: Configured for browser-based development via port 5000
- **Type Safety**: Comprehensive TypeScript types for GraphQL operations and navigation

## External Dependencies

### GraphQL Backend
- **Hasura Cloud**: GraphQL engine hosted at configurable endpoint
  - Requires PostgreSQL database (not included in repository)
  - Uses admin secret for dev, JWT tokens for production
  - Provides subscriptions via WebSocket protocol

### Core Libraries
- **@apollo/client**: GraphQL client with caching and subscriptions
- **graphql-ws**: WebSocket client for GraphQL subscriptions
- **@react-navigation/***: Navigation framework (native, stack, bottom-tabs)
- **react-native-paper**: Material Design UI components
- **@react-native-async-storage/async-storage**: Persistent key-value storage
- **react-hook-form**: Form state management and validation

### Expo SDK Services
- **expo-notifications**: Push notification support (minimal setup included)
- **expo-status-bar**: Status bar styling
- **react-native-safe-area-context**: Safe area handling
- **react-native-screens**: Native navigation primitives

### Styling & UI
- **nativewind**: TailwindCSS for React Native (configured)
- **tailwindcss**: Utility-first CSS framework

### Development Tools
- **TypeScript**: Static type checking
- **Expo CLI**: Development tooling and build system

### Missing Integrations
- **Charts/Analytics**: Victory-native or similar charting library mentioned in requirements but not yet implemented
- **JWT Authentication Endpoint**: Login currently uses direct GraphQL query; production needs separate auth service
- **Database Schema**: Not included; must exist in connected Hasura instance with tables for users, customers, leads, opportunities, activities