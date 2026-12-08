# Responsive Internship Board

## Project Overview
InternHub is a responsive internship listing and application management platform developed using HTML, CSS, JavaScript, Node.js, Express.js and SQLite.

This repository includes the frontend application, REST API backend, persistent database storage and secure application submission features.

## Features
- Browse and search internship opportunities
- Filter internships by domain and work mode
- Responsive frontend design
- Internship application form
- Client-side and server-side validation
- Duplicate application prevention
- Loading, error and empty states
- REST API with complete CRUD operations
- SQLite database persistence
- Pagination for internship records
- Secure HTTP headers and rate limiting
- Consistent API error responses

## Technologies Used
- HTML5, CSS3 and JavaScript
- Node.js and Express.js
- SQLite and better-sqlite3
- Helmet, CORS and dotenv

## Project Structure
- `public/` – Frontend files
- `backend/` – REST API and SQLite database
- `starter-material/` – Sample seed records and SQL schema
- `docs/` – Testing report and security checklist
- `data/` – Frontend sample data

## Task 3 – REST API and Persistent Data
The backend provides:
- GET `/api/internships`
- GET `/api/internships/:id`
- POST `/api/internships`
- PUT `/api/internships/:id`
- DELETE `/api/internships/:id`

Additional features:
- SQLite persistent storage
- Input validation
- Pagination using `page` and `limit`
- Appropriate HTTP status codes
- Sample database schema and seed records

### Run the Backend
1. Install Node.js.
2. Open a terminal inside the `backend` folder.
3. Install dependencies:

```bash
npm install
```

4. Start the API:

```bash
npm start
```

5. API URL: `http://localhost:3000/api/internships`

## Task 4 – Secure Application Integration
- Frontend integration with the REST API
- Application submission endpoint
- Client-side and server-side validation
- Duplicate application protection
- Loading and failure states
- Retry support in the frontend
- Helmet security headers
- API rate limiting
- Parameterized database queries

See `docs/TASK4-TEST-REPORT.md` and `docs/SECURITY-CHECKLIST.md` for testing and security documentation.

## Task 3 Supporting Materials
See the `starter-material/` folder for sample internship records, SQL schema and setup notes.

## Project Status
Completed: Responsive Internship Board Task 02, REST API and Persistent Data Task 03, and Secure Application Integration Task 04.

## Important Note
The backend is configured for local development. Production deployment and HTTPS configuration must be completed separately.s