
require("dotenv").config();

const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const rateLimit = require("express-rate-limit");
const db = require("./database");

const app = express();

// Security middleware
app.use(helmet());
app.use(cors());
app.use(express.json({ limit: "10kb" }));

// General API rate limit
const apiLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 100,
  standardHeaders: "draft-8",
  legacyHeaders: false,
  message: {
    success: false,
    error: "Too many requests. Please try again later."
  }
});

app.use("/api", apiLimiter);

// Stricter limit for applications
const applicationLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 5,
  standardHeaders: "draft-8",
  legacyHeaders: false,
  message: {
    success: false,
    error: "Too many applications. Please try again later."
  }
});

// Internship response formatter
function formatInternship(row) {
  return {
    ...row,
    skills: JSON.parse(row.skills)
  };
}

// Internship validation
function validateInternship(data) {
  if (!data || typeof data !== "object" || Array.isArray(data)) {
    return "Invalid request data";
  }

  const required = ["title", "company", "domain", "mode", "location"];

  for (const field of required) {
    if (typeof data[field] !== "string" || !data[field].trim()) {
      return `${field} is required`;
    }
  }

  if (data.skills !== undefined && !Array.isArray(data.skills)) {
    return "skills must be an array";
  }

  if (
    data.openings !== undefined &&
    (!Number.isInteger(data.openings) || data.openings < 1)
  ) {
    return "openings must be a positive integer";
  }

  return null;
}

// Health check endpoint
app.get("/api/health", (req, res) => {
  try {
    db.prepare("SELECT 1").get();

    res.status(200).json({
      success: true,
      status: "healthy",
      message: "Internship API and database are running",
      timestamp: new Date().toISOString()
    });
  } catch (error) {
    console.error(
      `[${new Date().toISOString()}] Health check failed:`,
      error.message
    );

    res.status(503).json({
      success: false,
      status: "unhealthy",
      message: "Database connection failed"
    });
  }
});

// GET all internships with pagination
app.get("/api/internships", (req, res) => {
  const page = Math.max(1, parseInt(req.query.page) || 1);
  const limit = Math.min(50, Math.max(1, parseInt(req.query.limit) || 10));

  const total = db.prepare(
    "SELECT COUNT(*) AS count FROM internships"
  ).get().count;

  const rows = db.prepare(
    "SELECT * FROM internships ORDER BY id DESC LIMIT ? OFFSET ?"
  ).all(limit, (page - 1) * limit);

  res.json({
    success: true,
    data: rows.map(formatInternship),
    pagination: {
      page,
      limit,
      total,
      totalPages: Math.ceil(total / limit)
    }
  });
});

// GET one internship
app.get("/api/internships/:id", (req, res) => {
  const row = db.prepare(
    "SELECT * FROM internships WHERE id = ?"
  ).get(req.params.id);

  if (!row) {
    return res.status(404).json({
      success: false,
      error: "Internship not found"
    });
  }

  res.json({
    success: true,
    data: formatInternship(row)
  });
});

// CREATE internship
app.post("/api/internships", (req, res) => {
  const error = validateInternship(req.body);

  if (error) {
    return res.status(400).json({
      success: false,
      error
    });
  }

  const data = req.body;

  const result = db.prepare(`
    INSERT INTO internships
    (title, company, domain, mode, location, skills, openings, description)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?)
  `).run(
    data.title.trim(),
    data.company.trim(),
    data.domain.trim(),
    data.mode.trim(),
    data.location.trim(),
    JSON.stringify(data.skills || []),
    data.openings || 1,
    typeof data.description === "string"
      ? data.description.trim()
      : ""
  );

  const row = db.prepare(
    "SELECT * FROM internships WHERE id = ?"
  ).get(result.lastInsertRowid);

  res.status(201).json({
    success: true,
    message: "Internship created",
    data: formatInternship(row)
  });
});

// UPDATE internship
app.put("/api/internships/:id", (req, res) => {
  const existing = db.prepare(
    "SELECT * FROM internships WHERE id = ?"
  ).get(req.params.id);

  if (!existing) {
    return res.status(404).json({
      success: false,
      error: "Internship not found"
    });
  }

  const data = { ...existing, ...req.body };

  if (typeof data.skills === "string") {
    try {
      data.skills = JSON.parse(data.skills);
    } catch {
      return res.status(400).json({
        success: false,
        error: "skills must be an array"
      });
    }
  }

  const error = validateInternship(data);

  if (error) {
    return res.status(400).json({
      success: false,
      error
    });
  }

  db.prepare(`
    UPDATE internships
    SET title = ?, company = ?, domain = ?, mode = ?, location = ?,
        skills = ?, openings = ?, description = ?
    WHERE id = ?
  `).run(
    data.title.trim(),
    data.company.trim(),
    data.domain.trim(),
    data.mode.trim(),
    data.location.trim(),
    JSON.stringify(data.skills || []),
    data.openings || 1,
    typeof data.description === "string"
      ? data.description.trim()
      : "",
    req.params.id
  );

  const updated = db.prepare(
    "SELECT * FROM internships WHERE id = ?"
  ).get(req.params.id);

  res.json({
    success: true,
    message: "Internship updated",
    data: formatInternship(updated)
  });
});

// DELETE internship
app.delete("/api/internships/:id", (req, res) => {
  const result = db.prepare(
    "DELETE FROM internships WHERE id = ?"
  ).run(req.params.id);

  if (result.changes === 0) {
    return res.status(404).json({
      success: false,
      error: "Internship not found"
    });
  }

  res.json({
    success: true,
    message: "Internship deleted"
  });
});

// SUBMIT internship application
app.post("/api/applications", applicationLimiter, (req, res) => {
  const { internshipId, applicantName, applicantEmail } = req.body || {};

  if (!Number.isInteger(internshipId) || internshipId < 1) {
    return res.status(400).json({
      success: false,
      error: "A valid internship ID is required"
    });
  }

  if (
    typeof applicantName !== "string" ||
    applicantName.trim().length < 2 ||
    applicantName.trim().length > 80
  ) {
    return res.status(400).json({
      success: false,
      error: "Name must contain between 2 and 80 characters"
    });
  }

  if (
    typeof applicantEmail !== "string" ||
    applicantEmail.length > 254 ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(applicantEmail.trim())
  ) {
    return res.status(400).json({
      success: false,
      error: "Please enter a valid email address"
    });
  }

  const internship = db.prepare(
    "SELECT id FROM internships WHERE id = ?"
  ).get(internshipId);

  if (!internship) {
    return res.status(404).json({
      success: false,
      error: "Internship not found"
    });
  }

  try {
    const result = db.prepare(`
      INSERT INTO applications
      (internship_id, applicant_name, applicant_email)
      VALUES (?, ?, ?)
    `).run(
      internshipId,
      applicantName.trim(),
      applicantEmail.trim().toLowerCase()
    );

    res.status(201).json({
      success: true,
      message: "Application submitted successfully",
      applicationId: result.lastInsertRowid
    });
  } catch (error) {
    if (error.code === "SQLITE_CONSTRAINT_UNIQUE") {
      return res.status(409).json({
        success: false,
        error: "You have already applied for this internship"
      });
    }

    console.error(
      `[${new Date().toISOString()}] Application error:`,
      error.message
    );

    res.status(500).json({
      success: false,
      error: "Unable to submit application"
    });
  }
});

// Handle invalid routes
app.use((req, res) => {
  res.status(404).json({
    success: false,
    error: "Route not found"
  });
});

// Handle invalid JSON and other errors
app.use((err, req, res, next) => {
  if (err instanceof SyntaxError && err.status === 400 && "body" in err) {
    return res.status(400).json({
      success: false,
      error: "Invalid JSON format"
    });
  }

  console.error(
    `[${new Date().toISOString()}] Server error:`,
    err.message
  );

  res.status(500).json({
    success: false,
    error: "Internal server error"
  });
});

// Start server
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`[${new Date().toISOString()}] Server starting...`);
  console.log(
    `[${new Date().toISOString()}] Health endpoint: http://localhost:${PORT}/api/health`
  );
  console.log(`Internship API running at http://localhost:${PORT}`);
});
