# CarCompass AI

A MERN stack application that helps confused car buyers find the best matching cars based on their preferences.

## Tech Stack

- **Frontend:** React, Vite, TailwindCSS, Axios, React Router
- **Backend:** Node.js, Express
- **Database:** MongoDB, Mongoose

## Features

- User preference form (budget, fuel type, family size, driving usage, safety & mileage priorities)
- Weighted recommendation engine scoring cars against a curated dataset
- Results page showing top 3 matches with match percentage and key reasons

## Project Structure

```
car-compass-ai/
├── Client/          # React frontend
└── Server/          # Express API + recommendation engine
```

## Prerequisites

- Node.js 18+
- MongoDB running locally (or a MongoDB Atlas connection string)

## Setup

### 1. Server

```bash
cd Server
cp .env.example .env
npm install
npm run seed
npm run dev
```

Server runs at `http://localhost:5000`

### 2. Client

```bash
cd Client
cp .env.example .env
npm install
npm run dev
```

Client runs at `http://localhost:5173`

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/health` | Health check |
| POST | `/api/recommendations` | Get top 3 car recommendations |

### Example Request

```json
{
  "budget": 1200000,
  "fuelType": "petrol",
  "familySize": 5,
  "drivingUsage": "city",
  "safetyPriority": 8,
  "mileagePriority": 6
}
```

## Environment Variables

**Server (.env)**

| Variable | Default |
|----------|---------|
| `PORT` | `5000` |
| `MONGODB_URI` | `mongodb://localhost:27017/carcompass` |
| `CLIENT_URL` | `http://localhost:5173` |

**Client (.env)**

| Variable | Default |
|----------|---------|
| `VITE_API_BASE_URL` | `http://localhost:5000/api` |

## Manual Test Checklist

1. Start MongoDB and run `npm run seed` in Server
2. Start both Server and Client dev servers
3. Open `http://localhost:5173`
4. Fill the preference form and submit
5. Verify top 3 cars appear on the results page with match % and reasons
6. Click "Adjust Preferences" to return to the form
7. Hit `GET http://localhost:5000/api/health` to confirm API is up
