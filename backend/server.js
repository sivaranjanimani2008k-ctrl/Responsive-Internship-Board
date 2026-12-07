
require("dotenv").config();

const express = require("express");
const cors = require("cors");
const db = require("./database");

const app = express();

app.use(cors());
app.use(express.json());

function formatInternship(row) {
  return {
    ...row,
    skills: JSON.parse(row.skills)
  };
}

function validateInternship(data) {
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

  res.json({ success: true, data: formatInternship(row) });
});

// CREATE internship
app.post("/api/internships", (req, res) => {
  const error = validateInternship(req.body);

  if (error) {
    return res.status(400).json({ success: false, error });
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
    data.description || ""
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
    return res.status(400).json({ success: false, error });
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
    data.description || "",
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

// Handle invalid routes
app.use((req, res) => {
  res.status(404).json({
    success: false,
    error: "Route not found"
  });
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Internship API running at http://localhost:${PORT}`);
});
