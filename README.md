# BusHub SG

BusHub SG is a full-stack Singapore bus information dashboard built with React and Express. It loads bus stops and bus services from the LTA DataMall API, displays stop locations on an interactive Leaflet map, and provides searchable, paginated lists.

## Tech Stack

**Frontend**

- React 19
- TypeScript
- Vite
- React Leaflet and Leaflet
- Lucide React

**Backend**

- Node.js
- Express 5
- TypeScript
- Socket.IO
- LTA DataMall API

## Prerequisites

- Node.js 20 or later
- npm
- An LTA DataMall account key

Register for and obtain an account key at [LTA DataMall](https://datamall.lta.gov.sg/).

## Getting Started

### 1. Install dependencies

Install root, frontend, and backend dependencies:

```bash
npm install
npm install --prefix backend
npm install --prefix frontend
```

### 2. Configure the backend

Create the backend environment file:

```bash
cp backend/.env.example backend/.env
```

Update `backend/.env`:

```dotenv
PORT=3000
FRONTEND_ORIGIN=http://localhost:5173
LTA_API_KEY=your_lta_account_key
```

### 3. Start the application

Start the frontend and backend together from the project root:

```bash
npm run dev
```

- Frontend: http://localhost:5173
- Backend: http://localhost:3000
- API health check: http://localhost:3000/api/health

The Vite development server proxies `/api` requests to the backend on port `3000`.

## Individual Commands

Run the backend separately:

```bash
npm run dev --prefix backend
```

Run the frontend separately:

```bash
npm run dev --prefix frontend
```

Run linters:

```bash
npm run lint
```

Build the frontend and backend:

```bash
npm run build --prefix frontend
npm run build --prefix backend
```

Start the compiled backend:

```bash
npm start --prefix backend
```

## Production Notes

- Set `PORT` to the backend port required by your hosting environment.
- Set `FRONTEND_ORIGIN` to the deployed frontend origin.
- Configure `LTA_API_KEY` as a server-side environment variable.
- Build the frontend with `npm run build --prefix frontend`.
- Build the backend with `npm run build --prefix backend`.
- Serve the frontend and configure it to proxy `/api` traffic to the backend, or update the frontend hosting configuration accordingly.