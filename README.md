# Rick & Morty - Humans
Fullstack technical assessment built with NestJS and Next.js. The backend acts as a BFF consuming the Rick & Morty API, filtering only human characters and exposing them to the frontend through its own endpoint.

## Project Structure
```
/backend   → NestJS API (port 3000)
/frontend  → Next.js UI (port 3001)
```

## How to Run

### Backend
```bash
cd backend
npm install
npm run start:dev
```

### Frontend
```bash
cd frontend
npm install
npm run dev
```

## Available Endpoint
```
GET http://localhost:3000/humanos
```
Accepts an optional `?page=1` query parameter for pagination. Returns human characters from the specified page along with a `hasMore` flag indicating whether additional pages are available.

Example response:
```json
{
  "characters": [
    {
      "id": 1,
      "name": "Rick Sanchez",
      "origin": "Earth (C-137)",
      "image": "https://rickandmortyapi.com/api/character/avatar/1.jpeg",
      "status": "Alive"
    }
  ],
  "hasMore": true
}
```

## Technical Decisions
- The frontend never calls the Rick & Morty API directly — all requests go through the backend
- Character loading is paginated to avoid rate limiting issues
- The initial load is handled with SSR from `page.tsx`
- The search bar filters in real time over already loaded characters
- Error handling is implemented on both the backend and frontend