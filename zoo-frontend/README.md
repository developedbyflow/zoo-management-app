# Zoo Management System Frontend

A modern React + TypeScript application for managing zoo operations, built with Vite and Tailwind CSS.

## Features

- 🔐 Role-based access control (Admin, Manager, Employee)
- 🦁 Animal management
- 🧬 Specimen tracking
- 👥 User management
- 📊 Data export (CSV, JSON, XML)
- 🌐 Internationalization support
- 🎨 Modern UI with Tailwind CSS
- 🚀 Fast development with Vite

## Prerequisites

Before you begin, ensure you have installed:

- Node.js 18+
- npm 9+
- Backend services running (see main project README)

## Quick Start

1. Get inside the zoo-fronted directory

```bash
cd zoo-frontend
```

2. Install dependencies:

```bash
npm install
```

3. Start the development server:

```bash
npm run dev
```

3. Build for production:

```bash
npm run build
```

4. Preview production build:

```bash
npm run preview
```

## Project Structure

```plaintext
src/
├── api/                   # API configuration and interceptors
├── assets/                # Static assets
├── components/            # Shared UI components
│   ├── ActionButtons/     # Action button components
│   ├── AddButton/        # Add button component
│   ├── Auth/             # Authentication components
│   ├── EmptyState/       # Empty state messages
│   ├── FormError/        # Form error messages
│   ├── FormModal/        # Modal forms
│   ├── Header/           # App header
│   ├── Layout/           # Layout components
│   ├── LoadingSpinner/   # Loading indicators
│   ├── SearchFilter/     # Search and filter components
│   └── Sidebar/          # Navigation sidebar
├── contexts/             # React contexts
│   ├── AuthContext/      # Authentication context
│   └── LanguageContext/  # i18n context
├── features/             # Feature modules
│   ├── animals/         # Animal management
│   ├── export/         # Export functionality
│   ├── login/          # Authentication
│   ├── specimens/      # Specimen management
│   └── users/          # User management
├── hooks/               # Custom React hooks
├── i18n/                # Internationalization config
├── styles/              # Global styles
├── types/               # TypeScript type definitions
└── utils/               # Utility functions
```

## Architecture Overview

### Frontend Architecture

- **Component Structure**: Feature-based organization with shared components
- **State Management**: React Context for global state (auth, language)
- **Routing**: React Router v7 with protected routes
- **Forms**: React Hook Form for form handling
- **UI Framework**: Tailwind CSS for styling
- **Development**: Vite for fast development and building

### Role-Based Access

- **Visitor**: Can see and search/sort/filter animal list
- **Admin**: Full access to all features
- **Manager**: Access to animal, specimen management, and exports
- **Employee**: Limited access to view animals and specimens

## Future Improvement Plan
- Add **dark mode**
- Use a component library (**Shadcn**) to eliminate the html class pollution from tailwind, improved accessibility and better DX
- Add **unit/integration/E2E tests**
- Instead of using native fetch for better server state management to use **React Query Library** which provides some extra features like caching, optimistic updates, boilerplate reduction and better devtools
- consider a client side state management like **Zustand** for a more declarative way of managing state becasue:
   - **context+useState** is a more imperative way of managing state, of course we can use the **useReducer** hook for a more declarative way of managing state but the downside is that we need to create/maintain that implementation and rules of using it
   - if a context is consumed in multiple components, and any part of the value prop passed to the Context Provider changes, then all of those components that consume that context will re-render and this can trigger re-renders of their children as well.
- if we need server side rendering and better performance (server components) we can switch also to **Nextjs**
- add **Docker** for faster project setup and better environment consistency 
- setup **github actions for CI/CD**
- try to reduce the amount of re-renders of the components using **memoization**.