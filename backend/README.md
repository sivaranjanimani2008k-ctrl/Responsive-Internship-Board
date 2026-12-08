# Internship Management REST API

## Project Overview
A REST API built using Node.js, Express.js and SQLite to manage internship records and applications.

## Technologies
- Node.js and Express.js
- SQLite and better-sqlite3
- Helmet and CORS
- express-rate-limit
- dotenv

## Features
- Complete internship CRUD operations
- SQLite persistent data storage
- Input validation
- Pagination
- Application submission
- Duplicate application prevention
- Security headers using Helmet
- API rate limiting
- Centralized error handling
- Health monitoring endpoint
- Timestamp-based server logging

## Database
SQLite is used for persistent storage.

Internship fields:
- id
- title
- company
- domain
- mode
- location
- skills
- openings
- description
- created_at

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | /api/health | Check API and database health |
| GET | /api/internships | List internships |
| GET | /api/internships/:id | Get internship |
| POST | /api/internships | Create internship |
| PUT | /api/internships/:id | Update internship |
| DELETE | /api/internships/:id | Delete internship |
| POST | /api/applications | Submit application |

## Pagination
Example:
`GET /api/internships?page=1&limit=5`

The response includes page, limit, total and totalPages.

## Security
- Helmet security headers
- JSON request size limited to 10 KB
- General API rate limit: 100 requests per 15 minutes
- Application rate limit: 5 requests per 15 minutes
- Parameterized SQL queries
- Server-side input validation
- Duplicate application protection

## Health Check
Open:
`http://localhost:3000/api/health`

A healthy response confirms that the API and database are running.

## Logging
The server logs startup information and health-check and application errors with timestamps.

## Run Locally

1. Install Node.js.
2. Open a terminal in the backend folder.
3. Install dependencies:

`npm install`

4. Start the server:

`npm start`

5. Open:

`http://localhost:3000/api/health`

## Verified Tests
The following checks were performed:
- Health endpoint returned success: true and status: healthy.
- Internship listing returned database records.
- Pagination returned page, limit, total and totalPages.
- Invalid route returned HTTP 404 with Route not found.
- Server startup logs displayed timestamps.

## Production Readiness Notes
- Configure HTTPS before production deployment.
- Configure the production frontend API URL.
- Review CORS allowed origins before deployment.
- Test rate limits and frontend failure/retry behavior.
- Perform accessibility, performance and regression testing.

## Project Status
Backend API and local health checks are working. Production deployment and remaining quality checks are pending.
