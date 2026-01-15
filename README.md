# Full-Stack Character Management Application

A full-stack application for managing and browsing characters, built with Next.js (frontend) and NestJS (backend), using GraphQL end-to-end.

## Project Structure

```
full-stack-task/
├── backend/          # NestJS GraphQL API
├── frontend/         # Next.js React Application
└── task-description.md
```

## Quick Start

### Backend Setup

1. Navigate to the backend directory:
   ```bash
   cd backend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Set up the database:
   ```bash
   npm run prisma:migrate
   npm run prisma:generate
   ```

4. Seed the database:
   ```bash
   npm run prisma:seed
   ```

5. Start the backend server:
   ```bash
   npm run dev
   ```

The GraphQL API will be available at `http://localhost:4000/graphql`

### Frontend Setup

1. Navigate to the frontend directory:
   ```bash
   cd frontend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

4. Open your browser:
   Navigate to `http://localhost:3000`

## Features

### Backend
- ✅ NestJS with GraphQL
- ✅ Prisma ORM with SQLite
- ✅ Character model with enums (Status, Gender)
- ✅ GraphQL queries with filtering
- ✅ Server-side filtering by status, gender, and text search
- ✅ Database seeder with diverse character data

### Frontend
- ✅ Next.js with TypeScript
- ✅ GraphQL integration
- ✅ React Query for data fetching and caching
- ✅ nuqs for URL-based state management
- ✅ Modern, responsive UI with Tailwind CSS
- ✅ Character cards with images, status, and gender
- ✅ Filtering UI (Status, Gender, Search)
- ✅ URL-synced filters

## Technology Stack

### Backend
- NestJS
- GraphQL (@nestjs/graphql)
- Prisma ORM
- SQLite

### Frontend
- Next.js 14 (App Router)
- TypeScript
- React Query (@tanstack/react-query)
- GraphQL (graphql-request)
- nuqs (URL state management)
- Tailwind CSS

## API Endpoints

### GraphQL Playground
Visit `http://localhost:4000/graphql` to access the GraphQL Playground.

### Example Queries

**Get all characters:**
```graphql
query {
  characters {
    id
    name
    image
    status
    gender
    description
  }
}
```

**Get filtered characters:**
```graphql
query {
  characters(filters: {
    status: ALIVE
    gender: MALE
    search: "Rick"
  }) {
    id
    name
    image
    status
    gender
    description
  }
}
```

## Development

### Backend Development
- The backend uses NestJS with hot reload via `ts-node-dev`
- GraphQL schema is auto-generated from decorators
- Prisma migrations are managed through Prisma CLI

### Frontend Development
- Next.js provides hot module replacement
- React Query handles caching and refetching
- Filters automatically update the URL and trigger refetches

## Notes

- All filtering and searching is done server-side
- The database is seeded with 30+ diverse characters for testing
- The application is fully typed with TypeScript
- URL filters are shareable and bookmarkable

## Troubleshooting

### Backend Issues
- Ensure the database file exists: `backend/dev.db`
- Run `npm run prisma:generate` if Prisma Client is missing
- Check that port 4000 is not in use

### Frontend Issues
- Ensure the backend is running on port 4000
- Clear browser cache if filters aren't working
- Check browser console for GraphQL errors

## License

ISC
