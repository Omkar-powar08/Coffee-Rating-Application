# Coffee Rating Application

An interactive coffee voting app built with Node.js, Express, HTML, CSS and JavaScript.

## Features
- Displays 12 sample coffee blends.
- Users can vote for a coffee.
- Vote counts are saved on the server in `data/coffees.json`, so they remain after a page refresh or server restart.
- The UI updates without a full page reload.
- A top-five leaderboard is displayed and recalculated from the saved vote counts.

## Requirements
- Node.js 18 or later
- npm

## Run locally
1. Extract the ZIP and open the project folder in a terminal.
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the server:
   ```bash
   npm start
   ```
4. Open `http://localhost:3000`.

For development with automatic server restart, use `npm run dev`.

## API endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/coffees` | Returns all coffee blends and vote counts |
| POST | `/api/coffees/:id/vote` | Increments the selected coffee's vote count |
| GET | `/api/leaderboard` | Returns coffees sorted by vote count |
| GET | `/api/health` | Basic server health check |

Example vote request:
```bash
curl -X POST http://localhost:3000/api/coffees/1/vote
```

## Data persistence
The application stores the coffee list and vote counts in `data/coffees.json`. The server reads this file for API requests and writes updated counts after each successful vote. To reset the votes, stop the server and set each `votes` value to `0` in that file.

## Deployment
Deploy the project to a Node.js hosting provider such as Render:
- Build command: `npm install`
- Start command: `npm start`
- The app uses `process.env.PORT` when provided by the host.

**Note:** The JSON file is suitable for this learning task and a single app instance. For multi-instance production deployment, use a shared database.
