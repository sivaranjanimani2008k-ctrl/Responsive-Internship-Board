# Internship Management REST API

## Project Overview
This project is a REST API developed using Node.js and Express.js to manage internship records. It supports creating, viewing, updating and deleting internship information.

## Technologies Used
- Node.js
- Express.js
- SQLite
- better-sqlite3
- CORS
- dotenv

## Database
The project uses SQLite for persistent data storage.

### Internship Data Model
Each internship contains:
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
| GET | /api/internships | Get all internships |
| GET | /api/internships/:id | Get internship by ID |
| POST | /api/internships | Create an internship |
| PUT | /api/internships/:id | Update an internship |
| DELETE | /api/internships/:id | Delete an internship |

## Pagination
The API supports pagination using query parameters.

Example:
`GET /api/internships?page=1&limit=2`

The response includes:
- page
- limit
- total
- totalPages

## Validation and Error Handling
The API validates required fields such as title, company, domain, mode, location, skills and openings.

It returns appropriate HTTP status codes:
- 200 – Successful request
- 201 – Record created
- 400 – Invalid input
- 404 – Record not found

Example validation response:

```json
{
  "success": false,
  "error": "title is required"
}
```

## Sample API Response

```json
{
  "success": true,
  "data": [],
  "pagination": {
    "page": 1,
    "limit": 10,
    "total": 5,
    "totalPages": 1
  }
}
```

## How to Run the Project

1. Install Node.js.
2. Open the backend folder in the terminal.
3. Install dependencies:

`npm install`

4. Start the API:

`npm start`

5. Open:

`http://localhost:3000/api/internships`

## Testing
The following operations were tested successfully:
- Create internship
- View all internships
- View internship by ID
- Update internship
- Delete internship
- Pagination
- Input validation

## Conclusion
The Internship Management REST API provides CRUD operations, SQLite database persistence, pagination and input validation for managing internship records.