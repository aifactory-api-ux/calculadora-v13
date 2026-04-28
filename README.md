# Calculator App

A React-based calculator application with authentication and calculation services.

## Prerequisites

- Docker 24.x
- Docker Compose 2.x

## Quick Start

```bash
./run.sh
```

The application will be available at http://localhost:3000

## Manual Start

```bash
docker compose build
docker compose up -d
```

## Project Structure

```
frontend/
├── src/
│   ├── components/      # React components
│   ├── hooks/           # Custom React hooks
│   ├── types/           # TypeScript interfaces
│   ├── utils/           # Utility functions
│   ├── config/          # Constants and configuration
│   ├── styles/          # CSS styles
│   ├── App.tsx          # Root component
│   └── main.tsx         # Entry point
├── public/              # Static assets
├── index.html           # HTML entry point
├── vite.config.ts       # Vite configuration
└── tsconfig.json        # TypeScript configuration
```

## Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| VITE_API_BASE_URL | Base URL for API requests | http://localhost:8002 |

## Features

- Basic arithmetic operations (sum, subtract)
- Decimal precision handling
- User authentication
- Responsive design for desktop and mobile
- Docker deployment

## Development

```bash
cd frontend
npm install
npm run dev
```

## Testing

```bash
cd frontend
npm test
```
