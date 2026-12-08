# Responsive Internship Board

## Project Overview
InternHub is a responsive internship listing and application management platform developed using HTML, CSS, JavaScript, Node.js, Express.js and SQLite.

This project allows users to browse internship opportunities, filter listings and submit applications through a REST API.

## Features
- Browse and search internship opportunities
- Filter internships by domain and work mode
- Responsive frontend design
- Internship application form
- Client-side and server-side validation
- Duplicate application prevention
- Loading, error and empty states
- REST API with CRUD operations
- SQLite database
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
- SQLite database integration
- Input validation
- Pagination using `page` and `limit`
- Appropriate HTTP status codes
- Sample database schema and seed records

### Run the Backend Locally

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

## Task 5 – Production-Ready Capstone

### Live Deployment

- **Live Frontend:** https://responsive-internship-board-2.onrender.com
- **Backend API:** https://responsive-internship-board-1-aj7d.onrender.com
- **Health Check:** https://responsive-internship-board-1-aj7d.onrender.com/api/health
- **GitHub Repository:** https://github.com/sivaranjanimani2008k-ctrl/Responsive-Internship-Board

### Backend Improvements

- Added `/api/health` endpoint to check API and database availability.
- Added timestamped server startup logs.
- Added clear error handling and JSON responses.
- Connected the frontend to the deployed backend using HTTPS.

### Deployment

- Frontend deployed as a Render Static Site.
- Backend deployed as a Render Web Service.
- Live API connection configured in the frontend.
- Five sample internship records added for demonstration.

### Testing and Verification

- Health endpoint verified successfully.
- Live internship API verified successfully.
- Five internship records retrieved from the backend.
- Frontend and backend integration tested.
- Website functionality tested.

### Deployment Notes

- The backend currently uses SQLite on the Render free instance.
- SQLite data stored on the free instance may not persist across restarts or redeployments.
- Sample internship company names are demonstration data and do not represent verified employers.
- Accessibility, performance and additional production security checks should be reviewed separately.

### Project Status

Responsive Internship Board Tasks 02, 03 and 04 completed. Task 05 frontend and backend deployment completed, with live API and website functionality verified.

### Walkthrough Video

Add the project walkthrough video link here if required by the internship submission guidelines.