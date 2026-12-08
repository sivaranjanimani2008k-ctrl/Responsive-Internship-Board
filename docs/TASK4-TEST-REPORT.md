# Task 4 - Integration Test Report


## Project
Responsive Internship Board

## Testing Environment
- Frontend: http://localhost:5500
- Backend API: http://localhost:3000
- Database: SQLite
- Browser: Google Chrome

## Test Results

| Test | Expected Result | Status |
|---|---|---|
| Load internship API | Internship data displayed | PASS |
| Submit application | Application submitted | PASS |
| Duplicate application | Duplicate rejected with HTTP 409 | PASS |
| Invalid email - frontend | Invalid email rejected | PASS |
| Invalid email - backend | Invalid email rejected with HTTP 400 | PASS |
| Mobile responsiveness | Layout fits 360px screen | PASS |
| Security headers | Helmet headers present | PASS |

## Additional Security Checks
- Parameterized SQL queries used.
- Application rate limit configured to 5 requests per 15 minutes.
- General API rate limit configured to 100 requests per 15 minutes.
- JSON request body limited to 10 KB.
- Duplicate applications prevented using a database unique constraint.

## Notes
- Tests were performed locally.
- Rate-limit threshold testing and frontend failure/retry testing remain to be completed.
- The backend has not yet been deployed publicly.

## Conclusion
The main frontend and backend integration tests passed successfully.
