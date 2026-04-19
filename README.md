# SakayLink

SakayLink is a full-stack live crowd tracking platform built for Metro Manila commuters. It helps users check route conditions before leaving, submit live crowd reports, monitor nearby stations, and make smarter travel decisions across jeepney, LRT, MRT, and bus lines.

## Project Description

Urban commuting in Metro Manila is often unpredictable. SakayLink addresses this by combining community-powered check-ins with a real-time web interface that shows crowd levels, station activity, route summaries, and hotspot trends in one place.

This project was built as a responsive, modern transport intelligence dashboard with a focus on speed, clarity, and usability across desktop and mobile devices.

## Core Features

- Live crowd monitoring for routes and stations
- Community check-in flow with wait time and vehicle sightings
- Interactive route browser and station detail views
- Real-time activity feed for recent commuter reports
- Dashboard analytics for crowd trends and hotspots
- Responsive interface optimized for phone, tablet, and desktop
- WebSocket-based updates for a live experience
- Mock fallback data for demo mode when backend data is unavailable

## Tech Stack

| Layer | Technology |
|------|------------|
| Frontend | Vue 3, Vite, Tailwind CSS, Pinia, Vue Router, Socket.io Client |
| Backend | NestJS, Socket.io, Swagger, Class Validator |
| Data Store | Upstash Redis |
| CI | GitHub Actions |

## System Architecture

### Frontend
The frontend is a Vue 3 single-page application with a mobile-first layout, reusable UI components, route-based navigation, and live state management through Pinia.

### Backend
The backend is a NestJS API that exposes crowd, check-in, route, station, report, and realtime endpoints. It also includes Swagger documentation and WebSocket support.

### Data Layer
Upstash Redis is used as the fast temporary store for route activity, crowd reports, and feed updates.

## Main Pages

- Home page with live overview and recent activity
- Routes page with search and route filtering
- Route detail page with station-by-station crowd insight
- Map page with interactive station visualization
- Dashboard page with summary analytics and hotspots
- Activity page for real-time commuter updates
- Check-in page for submitting new reports

## Repository Structure

```text
backend/
  src/
    checkins/
    crowd/
    data/
    realtime/
    redis/
    reports/
    routes/
    stations/
    types/

frontend/
  src/
    assets/
    components/
    composables/
    data/
    pages/
    router/
    services/
    stores/

.github/workflows/
```

## Local Setup

### Requirements

- Node.js 20 or later
- npm
- Optional Upstash Redis instance for live persistence

### 1. Clone the repository

```bash
git clone https://github.com/supremovb/SakayLink-JeepneyLRT-Live-Crowd-Tracker-.git
cd SakayLink-JeepneyLRT-Live-Crowd-Tracker-
```

### 2. Start the backend

```bash
cd backend
npm install
npm run build
node dist/main.js
```

The API will run on:

```text
http://localhost:3000
```

Swagger documentation is available at:

```text
http://localhost:3000/api
```

### 3. Start the frontend

Open a second terminal and run:

```bash
cd frontend
npm install
npm run dev
```

The client will run on:

```text
http://localhost:5173
```

## Environment Variables

Create a .env file inside the backend folder and configure the following values:

| Variable | Description |
|---------|-------------|
| UPSTASH_REDIS_REST_URL | Upstash Redis REST endpoint |
| UPSTASH_REDIS_REST_TOKEN | Upstash Redis token |
| PORT | Backend server port, defaults to 3000 |

A starter template is already provided in the backend environment example file.

## API Modules

The backend includes these main functional areas:

- Routes module for transport lines and search
- Stations module for station data and nearby lookup
- Check-ins module for commuter reports and sightings
- Crowd module for summaries and route crowd metrics
- Reports module for dashboard analytics and hotspots
- Realtime gateway for socket-based subscriptions and updates

## CI Workflow

The repository includes a GitHub Actions workflow that:

- installs backend and frontend dependencies
- runs type checks
- builds both applications
- validates the project on push and pull request events

## Notes

- The frontend can still demonstrate the UI using mock data even if the backend is not connected to Redis.
- The backend has been verified to build successfully using the TypeScript compiler.
- The frontend has been verified to build successfully with Vite.

## Future Improvements

- User authentication and report trust scoring
- Historical crowd charts per route and station
- Geolocation-based nearest station detection
- Push notifications for heavy congestion alerts
- Public deployment with production Redis credentials

## License

MIT
