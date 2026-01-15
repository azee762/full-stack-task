# Backend - NestJS GraphQL API

This is the backend service for the Character Management application, built with NestJS, GraphQL, and Prisma.

## Tech Stack

- **NestJS** - Progressive Node.js framework
- **GraphQL** - Query language for APIs
- **Prisma** - Next-generation ORM
- **SQLite** - Database (can be easily switched to PostgreSQL)

## Prerequisites

- Node.js (v18 or higher)
- npm or yarn

## Setup Instructions

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Set up the database:**
   The database URL is configured in `prisma.config.ts`. By default, it uses SQLite with the file `dev.db`.

3. **Run database migrations:**
   ```bash
   npm run prisma:migrate
   ```

4. **Generate Prisma Client:**
   ```bash
   npm run prisma:generate
   ```

5. **Seed the database:**
   ```bash
   npm run prisma:seed
   ```

6. **Start the development server:**
   ```bash
   npm run dev
   ```

The GraphQL API will be available at `http://localhost:4000/graphql`

## Available Scripts

- `npm run dev` - Start development server with hot reload
- `npm run build` - Build the application
- `npm start` - Start production server
- `npm run prisma:generate` - Generate Prisma Client
- `npm run prisma:migrate` - Run database migrations
- `npm run prisma:seed` - Seed the database with sample data

## GraphQL API

### Queries

#### Get All Characters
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

#### Get Characters with Filters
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

#### Get Single Character
```graphql
query {
  character(id: "character-id") {
    id
    name
    image
    status
    gender
    description
  }
}
```

## Project Structure

```
backend/
├── prisma/
│   ├── migrations/     # Database migrations
│   ├── schema.prisma   # Prisma schema
│   └── seed.ts         # Database seeder
├── src/
│   ├── characters/     # Character module
│   │   ├── dto/        # Data transfer objects
│   │   ├── character.model.ts
│   │   ├── characters.resolver.ts
│   │   ├── characters.service.ts
│   │   └── characters.module.ts
│   ├── prisma/         # Prisma service
│   ├── app.module.ts   # Root module
│   └── main.ts         # Application entry point
└── package.json
```

## Filtering

The API supports filtering characters by:
- **Status**: `ALIVE`, `DEAD`, or `UNKNOWN`
- **Gender**: `MALE`, `FEMALE`, or `UNKNOWN`
- **Search**: Text search on `name` and `description` fields

All filtering is done server-side for optimal performance.
