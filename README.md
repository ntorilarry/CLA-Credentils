# CLA Credentials

A modern Next.js application for managing user credentials and university information with secure authentication and a responsive dashboard interface.

## Table of Contents

- [Overview](#overview)
- [Features](#features)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Getting Started](#getting-started)
- [Configuration](#configuration)
- [Architecture](#architecture)
- [Key Components](#key-components)
- [State Management](#state-management)
- [Authentication Flow](#authentication-flow)
- [API Integration](#api-integration)
- [Development Guidelines](#development-guidelines)
- [Deployment](#deployment)

## Overview

CLA Credentials is a credential management system built with Next.js 16, React 19, and TypeScript. It provides a secure platform for users to access their personal information, university details, and manage their credentials through an intuitive dashboard interface.

## Features

- **User Authentication**: Secure login/logout functionality with JWT token management
- **Protected Routes**: Route protection to ensure only authenticated users can access the dashboard
- **User Dashboard**: Display of personal information and university details
- **Responsive Design**: Mobile-first design with Tailwind CSS
- **State Management**: Redux Toolkit for global state management
- **API Integration**: RTK Query for efficient API calls with automatic caching
- **Session Management**: Token-based authentication with session storage
- **Error Handling**: Comprehensive error handling with toast notifications
- **Image Optimization**: Next.js Image component with S3 bucket integration

## Tech Stack

### Core Technologies
- **Next.js 16.0.1**: React framework with App Router
- **React 19.2.0**: UI library
- **TypeScript 5**: Type-safe JavaScript
- **Tailwind CSS 4**: Utility-first CSS framework

### State Management & API
- **Redux Toolkit 2.10.1**: State management
- **RTK Query**: Data fetching and caching
- **React Redux 9.2.0**: React bindings for Redux

### UI Libraries
- **Headless UI 2.2.9**: Unstyled, accessible UI components
- **React Icons 5.5.0**: Icon library
- **React Hot Toast 2.6.0**: Toast notifications

### Utilities
- **Query String 9.3.1**: URL query string parsing

## Project Structure

```
cla-credentials/
├── public/                 # Static assets
│   ├── file.svg
│   ├── globe.svg
│   ├── next.svg
│   ├── vercel.svg
│   └── window.svg
├── src/
│   ├── app/               # Next.js App Router pages
│   │   ├── auth/
│   │   │   └── login/
│   │   │       └── page.tsx      # Login page
│   │   ├── dashboard/
│   │   │   └── page.tsx          # Dashboard page
│   │   ├── favicon.ico
│   │   ├── globals.css           # Global styles
│   │   ├── layout.tsx            # Root layout
│   │   ├── page.tsx              # Home page (redirects)
│   │   └── providers.tsx         # App providers (Redux, Auth)
│   ├── components/        # Reusable UI components
│   │   ├── header.tsx            # App header component
│   │   ├── loader.tsx            # Loading spinner
│   │   └── sidebar.tsx           # Navigation sidebar
│   ├── core/              # Core application logic
│   │   ├── app-constants.ts      # Application constants
│   │   ├── auth-interceptor.ts   # API interceptor with reauth
│   │   ├── authSlice.ts          # Redux auth slice
│   │   ├── hook.ts               # Typed Redux hooks
│   │   └── store.ts              # Redux store configuration
│   ├── models/            # TypeScript interfaces
│   │   ├── request/
│   │   │   └── auth-request.ts   # Login request interface
│   │   └── response/
│   │       └── auth-response.ts  # Auth response interfaces
│   ├── services/          # API services
│   │   └── auth-service.ts       # Authentication API service
│   ├── shared/            # Shared components
│   │   └── mainLayout.tsx        # Main layout wrapper
│   └── utils/             # Utility functions and contexts
│       ├── auth-context.tsx      # Auth context provider
│       └── protectedRoute.tsx   # Protected route wrapper
├── eslint.config.mjs      # ESLint configuration
├── next.config.ts         # Next.js configuration
├── package.json           # Dependencies and scripts
├── postcss.config.mjs     # PostCSS configuration
└── tsconfig.json          # TypeScript configuration
```

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm, yarn, pnpm, or bun

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd cla-credentials
```

2. Install dependencies:
```bash
npm install
# or
yarn install
# or
pnpm install
# or
bun install
```

3. Create a `.env.local` file in the root directory:
```env
NEXT_PUBLIC_API_URL=https://your-api-url.com
```

4. Run the development server:
```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

5. Open [http://localhost:3000](http://localhost:3000) in your browser.

### Available Scripts

- `npm run dev`: Start development server
- `npm run build`: Build for production
- `npm run start`: Start production server
- `npm run lint`: Run ESLint

## Configuration

### Environment Variables

Create a `.env.local` file with the following variables:

```env
NEXT_PUBLIC_API_URL=https://your-api-url.com
```

This URL is used as the base URL for all API requests. The full API endpoint is constructed as `${NEXT_PUBLIC_API_URL}/api/v1`.

### Next.js Configuration

The `next.config.ts` file configures:
- **Image Optimization**: Allows images from the S3 bucket (`cla-credentials.s3.us-east-1.amazonaws.com`)

### TypeScript Configuration

The project uses TypeScript with:
- Strict mode enabled
- Path aliases (`@/*` maps to `./src/*`)
- React JSX support
- ES2017 target

## Architecture

### Application Flow

1. **Initial Load**: Home page (`/`) checks authentication status
2. **Unauthenticated**: Redirects to `/auth/login`
3. **Login**: User submits credentials → API call → Token stored → Redirect to dashboard
4. **Authenticated**: Access to protected routes (dashboard)
5. **Logout**: Clears session → Redirects to login

### Authentication Architecture

The application uses a dual-layer authentication system:

1. **Redux Store**: Manages authentication state globally
2. **React Context**: Provides user data and auth methods to components
3. **Session Storage**: Persists token and user data across page refreshes

### API Architecture

- **Base Query**: Configured with automatic token injection
- **Reauth Interceptor**: Handles 401 errors and redirects to login
- **RTK Query**: Provides caching, invalidation, and optimistic updates

## Key Components

### Pages

#### Home Page (`src/app/page.tsx`)
- Entry point that redirects based on authentication status
- Shows loading spinner during authentication check

#### Login Page (`src/app/auth/login/page.tsx`)
- Email and password input fields
- Password visibility toggle
- Form validation
- Error handling with toast notifications
- Loading state during authentication

#### Dashboard Page (`src/app/dashboard/page.tsx`)
- Displays user personal information
- Shows university details with image
- Responsive grid layout
- Protected route (requires authentication)

### Components

#### Header (`src/components/header.tsx`)
- Sticky header with user information
- Mobile menu toggle button
- User profile display

#### Sidebar (`src/components/sidebar.tsx`)
- Navigation menu
- User information card
- Logout button
- Responsive mobile overlay

#### Loader (`src/components/loader.tsx`)
- Reusable loading spinner component
- Used throughout the application

#### MainLayout (`src/shared/mainLayout.tsx`)
- Wraps protected pages
- Integrates Header and Sidebar
- Manages sidebar state

### Core Modules

#### Auth Context (`src/utils/auth-context.tsx`)
- Provides `useAuth()` hook
- Manages user state and token
- Handles login/logout operations
- Syncs with session storage

#### Protected Route (`src/utils/protectedRoute.tsx`)
- Higher-order component for route protection
- Redirects unauthenticated users to login
- Shows loader during authentication check

#### Auth Service (`src/services/auth-service.ts`)
- RTK Query API service
- Login mutation
- Logout mutation
- Automatic tag invalidation

#### Auth Interceptor (`src/core/auth-interceptor.ts`)
- Base query configuration
- Automatic token injection in headers
- 401 error handling with automatic logout

#### Auth Slice (`src/core/authSlice.ts`)
- Redux slice for authentication state
- Actions: `setCredentials`, `logout`, `rehydrateAuth`
- Manages token and authentication status

## State Management

### Redux Store Structure

```typescript
{
  auth: {
    token: string | null,
    isAuthenticated: boolean
  },
  authService: {
    // RTK Query cache
  }
}
```

### State Flow

1. **Login**: 
   - API call via RTK Query mutation
   - Response stored in Context and Redux
   - Token saved to session storage

2. **Logout**:
   - Clears Redux state
   - Clears Context state
   - Removes session storage items

3. **Rehydration**:
   - On app load, checks session storage
   - Restores authentication state if token exists

## Authentication Flow

### Login Process

1. User submits login form
2. `useLoginMutation` hook called with credentials
3. Request sent to `/api/v1/login` with email and password
4. On success:
   - User data and token extracted from response
   - Token stored in session storage
   - User data stored in Context and session storage
   - Redux state updated
   - Redirect to dashboard
5. On error:
   - Error message displayed via toast
   - User remains on login page

### Session Management

- **Storage**: Uses `sessionStorage` (cleared on browser close)
- **Token**: Stored as `token` in session storage
- **User Data**: Stored as JSON string in `user` key
- **Automatic Injection**: Token automatically added to API request headers

### Logout Process

1. User clicks logout button
2. `logout()` function called from Context
3. Session storage cleared
4. Redux state reset
5. Context state reset
6. Redirect to login page

### Token Refresh

Currently, the application handles 401 errors by:
1. Detecting 401 response in interceptor
2. Clearing session storage
3. Redirecting to login page

## API Integration

### Base Configuration

- **Base URL**: `${NEXT_PUBLIC_API_URL}/api/v1`
- **Authentication**: Bearer token in Authorization header
- **Error Handling**: Automatic 401 handling with logout

### Endpoints

#### POST `/login`
- **Request**: `{ email: string, password: string }`
- **Response**: 
  ```typescript
  {
    data: {
      id: number,
      first_name: string,
      last_name: string,
      email: string,
      access_token: string,
      university: University,
      user_type: string,
      completed_onboarding: boolean
    }
  }
  ```

#### DELETE `/logout`
- **Request**: None (uses Bearer token)
- **Response**: Varies

### Data Models

#### User
```typescript
interface User {
  id: number;
  first_name: string;
  last_name: string;
  email: string;
  university: University;
  user_type: string;
  completed_onboarding: boolean;
}
```

#### University
```typescript
interface University {
  id: number;
  name: string;
  address: string;
  city: string;
  state: string;
  zipcode: string | null;
  country: string;
  phone: string;
  avatar: string;
  website: string;
}
```

## Development Guidelines

### Code Style

- **TypeScript**: Strict mode enabled, prefer explicit types
- **ESLint**: Next.js recommended rules with custom overrides
- **Components**: Use functional components with hooks
- **File Naming**: kebab-case for files, PascalCase for components

### Best Practices

1. **Type Safety**: Always define interfaces for API requests/responses
2. **Error Handling**: Use try-catch blocks and display user-friendly messages
3. **Loading States**: Show loaders during async operations
4. **Protected Routes**: Wrap sensitive pages with `ProtectedRoute`
5. **State Management**: Use Redux for global state, Context for auth, local state for UI

### Adding New Features

1. **New API Endpoint**:
   - Add endpoint to appropriate service file
   - Define request/response types in `models/`
   - Use RTK Query mutations/queries

2. **New Page**:
   - Create page in `src/app/`
   - Use `MainLayout` for protected pages
   - Add route protection if needed

3. **New Component**:
   - Create in `src/components/`
   - Export as default
   - Use TypeScript interfaces for props

## Deployment

### Build for Production

```bash
npm run build
```

### Environment Setup

Ensure the following environment variable is set in your production environment:
- `NEXT_PUBLIC_API_URL`: Your production API URL

### Deployment Options

#### Vercel (Recommended)
1. Push code to GitHub
2. Import project in Vercel
3. Add environment variables
4. Deploy

#### Other Platforms
The application can be deployed to any platform that supports Next.js:
- Netlify
- AWS Amplify
- Docker container
- Traditional Node.js hosting

### Image Optimization

The application is configured to load images from:
- `cla-credentials.s3.us-east-1.amazonaws.com`

Ensure your S3 bucket CORS settings allow requests from your domain.

## Additional Notes

- **Session Storage**: Authentication uses session storage (not localStorage) for security
- **Responsive Design**: Fully responsive with mobile-first approach
- **Accessibility**: Uses semantic HTML and ARIA attributes where appropriate
- **Performance**: Leverages Next.js optimizations (Image, Font, etc.)

## License

[Add your license information here]

## Support

For issues and questions, please [create an issue](link-to-issues) or contact the development team.
