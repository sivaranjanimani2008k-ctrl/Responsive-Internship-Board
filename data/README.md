

# Responsive Internship Board

## Project Overview
InternHub is a responsive internship listing and application platform developed using HTML, CSS, JavaScript, Node.js and Express.js.

## Features
- View available internships.
- Search internships by title or keywords.
- Filter internships by domain.
- Filter internships by work mode.
- Responsive design for desktop, tablet and mobile.
- Apply for internships using a form.
- Validate applicant name and email.
- Prevent duplicate applications.
- Display loading, error and empty states.

## Technologies Used
- HTML5
- CSS3
- JavaScript
- Node.js
- Express.js
- JSON

## Project Structure
```text
Responsive-Internship-Board/
├── public/
│   ├── index.html
│   ├── style.css
│   └── script.js
├── data/
│   ├── internships.json
│   └── applications.json
├── server.js
├── package.json
└── README.md
```

## How to Run the Project

1. Install Node.js.
2. Open the project folder in VS Code.
3. Open the terminal.
4. Run:

```bash
npm.cmd install
```

5. Start the server:

```bash
npm.cmd start
```

6. Open your browser and visit:

```text
http://localhost:3000
```

## API Endpoints

- GET `/api/internships` – Retrieves internship listings.
- POST `/api/applications` – Submits internship applications.

## Testing
- Search functionality.
- Domain and work mode filters.
- Application form validation.
- Successful application submission.
- Duplicate application prevention.
- Responsive layout testing.

## Project Status
Completed – Internship Board Task 02.
