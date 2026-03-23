# Resume Builder Backend

A Node.js backend for a resume builder website using Express.js and SQLite.

## Features
- Express.js server
- SQLite database for data storage
- Environment variables with dotenv
- CORS enabled
- JSON parsing
- Modular folder structure

## Folder Structure
```
- controllers/     # Business logic for handling requests
- models/          # Database models and connections
- routes/          # API route definitions
- middleware/      # Custom middleware (logging, auth, etc.)
- uploads/         # File upload directory
- index.js         # Main server file
- package.json     # Dependencies and scripts
- .env             # Environment variables
```

## Setup
1. Install dependencies: `npm install`
2. Start the server: `npm start` (or `npm run dev` for development)

## API Endpoints
- `GET /` - Welcome message
- `GET /api/health` - Health check

Server runs on port 3000 by default.