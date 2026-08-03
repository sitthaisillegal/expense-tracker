# Expense Tracker

A full-stack expense tracking app built as a learning project to practice React, Node.js/Express, MongoDB, and Docker.

📄 [Full Project Report](docs/Expense_Tracker_Project_Report.docx)

## Tech Stack

**Frontend:** React (Vite), Axios, custom Material 3–inspired CSS
**Backend:** Node.js, Express.js, Mongoose (MVC pattern)
**Database:** MongoDB
**Infrastructure:** Docker, Docker Compose, Nginx (reverse proxy)

## Architecture
Browser --HTTPS--> Nginx --> React (static build)
|
+--/api--> Node.js/Express --> MongoDB

Each layer runs in its own Docker container, orchestrated via Docker Compose. Nginx serves the compiled React app and reverse-proxies `/api/*` requests to the backend container.

## Features

- Full CRUD (Create, Read, Update, Delete) for expense records
- Input validation (required fields, non-negative amounts, category enum) with proper HTTP status codes (200/201/400/404/500)
- Persistent storage via Docker named volumes
- Reverse-proxied REST API through Nginx

## Running locally (Docker)

```bash
docker compose up --build
```
Then open `http://localhost`

## Running locally (development mode, hot reload)

Requires Node.js and a local MongoDB instance.

```bash
# Terminal 1
cd server
npm install
npm run dev

# Terminal 2
cd client
npm install
npm run dev
```
Then open `http://localhost:5173`

## API Endpoints

| Method | Endpoint             | Description         |
|--------|-----------------------|----------------------|
| GET    | /api/expenses         | Get all expenses     |
| GET    | /api/expenses/:id     | Get one expense      |
| POST   | /api/expenses         | Create an expense    |
| PUT    | /api/expenses/:id     | Update an expense    |
| DELETE | /api/expenses/:id     | Delete an expense    |

## What I learned

- MVC architecture in a Node/Express backend
- REST API design and proper HTTP status code usage
- Docker multi-stage builds and Docker Compose orchestration
- Nginx as a reverse proxy
- Docker internal networking/DNS (service name resolution between containers)
