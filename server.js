const express = require("express");
const fs = require("fs");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3000;

const dataPath = path.join(__dirname, "data", "internships.json");
const applicationsPath = path.join(__dirname, "data", "applications.json");

app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

app.get("/api/internships", (req, res) => {
  try {
    const data = JSON.parse(fs.readFileSync(dataPath, "utf8"));
    res.json(data);
  } catch (error) {
    res.status(500).json({ message: "Unable to load internships." });
  }
});

app.post("/api/applications", (req, res) => {
  const { name, email, internshipId } = req.body;

  if (
    typeof name !== "string" ||
    typeof email !== "string" ||
    typeof internshipId !== "string" ||
    !name.trim() ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())
  ) {
    return res.status(400).json({
      message: "Please enter a valid name and email."
    });
  }

  try {
    const internships = JSON.parse(fs.readFileSync(dataPath, "utf8"));
    const internship = internships.internships.find(
      item => item.id === internshipId
    );

    if (!internship) {
      return res.status(404).json({
        message: "Internship not found."
      });
    }

    let applications = [];

    if (fs.existsSync(applicationsPath)) {
      applications = JSON.parse(
        fs.readFileSync(applicationsPath, "utf8")
      );
    }

    const duplicate = applications.some(
      item =>
        item.email.toLowerCase() === email.trim().toLowerCase() &&
        item.internshipId === internshipId
    );

    if (duplicate) {
      return res.status(409).json({
        message: "You have already applied for this internship."
      });
    }

    applications.push({
      name: name.trim(),
      email: email.trim().toLowerCase(),
      internshipId,
      appliedAt: new Date().toISOString()
    });

    fs.writeFileSync(
      applicationsPath,
      JSON.stringify(applications, null, 2)
    );

    res.status(201).json({
      message: "Application submitted successfully!"
    });
  } catch (error) {
    res.status(500).json({
      message: "Unable to submit application."
    });
  }
});

app.listen(PORT, () => {
  console.log(`Internship Board running at http://localhost:${PORT}`);
});
