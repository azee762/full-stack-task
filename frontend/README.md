# Frontend - Next.js Character Management

This is the frontend application for the Character Management system, built with Next.js, React Query, and GraphQL.

## Tech Stack

- **Next.js** - React framework with App Router
- **TypeScript** - Type safety
- **GraphQL** - Data fetching
- **React Query** - Data fetching, caching, and state management
- **nuqs** - URL-based state management
- **Tailwind CSS** - Styling

## Prerequisites

- Node.js (v18 or higher)
- npm or yarn
- Backend server running on `http://localhost:4000`

## Setup Instructions

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Start the development server:**
   ```bash
   npm run dev
   ```

3. **Open your browser:**
   Navigate to `http://localhost:3000`

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm start` - Start production server
- `npm run lint` - Run ESLint
- `npm run codegen` - Generate GraphQL types (requires backend to be running)

## Features

- **Character Grid**: Display characters in a responsive grid layout
- **Filtering**: Filter by status and gender
- **Search**: Search characters by name or description
- **URL State**: All filters are synced with URL query parameters
- **Real-time Updates**: Filters trigger automatic refetch via React Query

## Project Structure

```
frontend/
├── src/
│   ├── app/              # Next.js App Router
│   │   ├── layout.tsx    # Root layout
│   │   ├── page.tsx      # Home page
│   │   ├── providers.tsx # React Query & nuqs providers
│   │   └── globals.css   # Global styles
│   ├── components/       # React components
│   │   ├── CharacterCard.tsx
│   │   └── CharacterFilters.tsx
│   ├── lib/              # Utilities
│   │   ├── graphql-client.ts
│   │   └── queries.ts
│   └── generated/        # Generated GraphQL types (after codegen)
└── package.json
```

## Filtering

The application supports:
- **Status Filter**: Filter by Alive, Dead, or Unknown
- **Gender Filter**: Filter by Male, Female, or Unknown
- **Search**: Search across character names and descriptions

All filters are:
- Synced with URL query parameters
- Applied server-side via GraphQL
- Automatically trigger data refetch

## Development Notes

- The GraphQL endpoint is configured in `src/lib/graphql-client.ts`
- To generate GraphQL types, ensure the backend is running and execute `npm run codegen`
- The application uses React Query for efficient data fetching and caching
- URL state management is handled by `nuqs` for shareable filter states
