
document.addEventListener("DOMContentLoaded", () => {
  // Local backend address
  const API_BASE_URL = "https://responsive-internship-board-1-aj7d.onrender.com";

  const internshipList = document.getElementById("internshipList");
  const searchInput = document.getElementById("searchInput");
  const domainFilter = document.getElementById("domainFilter");
  const modeFilter = document.getElementById("modeFilter");
  const resultCount = document.getElementById("resultCount");
  const statusMessage = document.getElementById("statusMessage");

  const dialog = document.getElementById("applicationDialog");
  const applicationForm = document.getElementById("applicationForm");
  const internshipIdInput = document.getElementById("internshipId");
  const selectedInternship = document.getElementById("selectedInternship");
  const formMessage = document.getElementById("formMessage");

  const nameInput = document.getElementById("applicantName");
  const emailInput = document.getElementById("applicantEmail");
  const submitButton = applicationForm.querySelector(
    'button[type="submit"]'
  );

  let internships = [];

  const icons = {
    "Full Stack Development": "ðŸ’»",
    "UI/UX": "ðŸŽ¨",
    "Data Analytics": "ðŸ“Š",
    "Cyber Security": "ðŸ”"
  };

  // Load internships from backend API
  async function loadInternships() {
    statusMessage.textContent = "Loading internships...";
    resultCount.textContent = "Loading...";
    internshipList.replaceChildren();

    const retryButton = document.createElement("button");
    retryButton.type = "button";
    retryButton.className = "apply-button";
    retryButton.textContent = "Try again";
    retryButton.addEventListener("click", loadInternships);

    try {
      const response = await fetch(
        `${API_BASE_URL}/api/internships?page=1&limit=50`
      );

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || "Unable to load internships.");
      }

      if (!result.success || !Array.isArray(result.data)) {
        throw new Error("Invalid internship data received.");
      }

      internships = result.data;
      renderInternships();

    } catch (error) {
      console.error("Internship loading error:", error);

      resultCount.textContent = "Unavailable";
      statusMessage.replaceChildren();

      const message = document.createElement("p");
      message.textContent =
        "Unable to load internships. Check the server and try again.";

      statusMessage.append(message, retryButton);
    }
  }

  // Display filtered internships
  function renderInternships() {
    const search = searchInput.value.trim().toLowerCase();
    const domain = domainFilter.value.trim().toLowerCase();
    const mode = modeFilter.value.trim().toLowerCase();

    const filtered = internships.filter(internship => {
      const skills = Array.isArray(internship.skills)
        ? internship.skills
        : [];

      const searchableText = [
        internship.title,
        internship.company,
        internship.domain,
        internship.location,
        ...skills
      ].join(" ").toLowerCase();

      const matchesSearch = searchableText.includes(search);

      const matchesDomain =
        !domain ||
        String(internship.domain).trim().toLowerCase() === domain;

      const matchesMode =
        !mode ||
        String(internship.mode).trim().toLowerCase() === mode;

      return matchesSearch && matchesDomain && matchesMode;
    });

    internshipList.replaceChildren();

    resultCount.textContent =
      `${filtered.length} internship${filtered.length === 1 ? "" : "s"} found`;

    statusMessage.textContent = "";

    if (filtered.length === 0) {
      const empty = document.createElement("div");
      empty.className = "empty-state";

      const heading = document.createElement("h3");
      heading.textContent = "No internships found";

      const message = document.createElement("p");
      message.className = "muted";
      message.textContent =
        "Try changing your search or selecting another filter.";

      const clearButton = document.createElement("button");
      clearButton.type = "button";
      clearButton.className = "apply-button";
      clearButton.textContent = "Clear filters";

      clearButton.addEventListener("click", () => {
        searchInput.value = "";
        domainFilter.value = "";
        modeFilter.value = "";
        renderInternships();
      });

      empty.append(heading, message, clearButton);
      internshipList.appendChild(empty);
      return;
    }

    filtered.forEach(internship => {
      const card = document.createElement("article");
      card.className = "internship-card";

      const top = document.createElement("div");
      top.className = "card-top";

      const icon = document.createElement("div");
      icon.className = "card-icon";
      icon.textContent = icons[internship.domain] || "ðŸ’¼";
      icon.setAttribute("aria-hidden", "true");

      const modeTag = document.createElement("span");
      modeTag.className = "mode-tag";
      modeTag.textContent = internship.mode;

      top.append(icon, modeTag);

      const title = document.createElement("h3");
      title.textContent = internship.title;

      const company = document.createElement("p");
      company.className = "muted";
      company.textContent = internship.company;

      const domainText = document.createElement("p");
      domainText.className = "card-domain";
      domainText.textContent = internship.domain;

      const location = document.createElement("p");
      location.className = "card-location";
      location.textContent = `ðŸ“ ${internship.location}`;

      const skillsContainer = document.createElement("div");
      skillsContainer.className = "skills";

      (internship.skills || []).forEach(skill => {
        const skillTag = document.createElement("span");
        skillTag.className = "skill-tag";
        skillTag.textContent = skill;
        skillsContainer.appendChild(skillTag);
      });

      const bottom = document.createElement("div");
      bottom.className = "card-bottom";

      const openings = document.createElement("span");
      openings.className = "openings";
      openings.textContent =
        `${internship.openings} opening${internship.openings === 1 ? "" : "s"}`;

      const applyButton = document.createElement("button");
      applyButton.type = "button";
      applyButton.className = "apply-button";
      applyButton.textContent = "Apply now";
      applyButton.setAttribute(
        "aria-label",
        `Apply for ${internship.title}`
      );

      applyButton.addEventListener("click", () => {
        openApplication(internship);
      });

      bottom.append(openings, applyButton);

      card.append(
        top,
        title,
        company,
        domainText,
        location,
        skillsContainer,
        bottom
      );

      internshipList.appendChild(card);
    });
  }

  // Open application form
  function openApplication(internship) {
    applicationForm.reset();

    internshipIdInput.value = internship.id;

    selectedInternship.textContent =
      `${internship.title} â€¢ ${internship.domain}`;

    formMessage.textContent = "";

    dialog.showModal();
    nameInput.focus();
  }

  // Close application dialog
  document.getElementById("closeDialog").addEventListener("click", () => {
    dialog.close();
  });

  dialog.addEventListener("click", event => {
    if (event.target === dialog) {
      dialog.close();
    }
  });

  // Search and filters
  searchInput.addEventListener("input", renderInternships);
  domainFilter.addEventListener("change", renderInternships);
  modeFilter.addEventListener("change", renderInternships);

  // Submit application to backend
  applicationForm.addEventListener("submit", async event => {
    event.preventDefault();

    const applicantName = nameInput.value.trim();
    const applicantEmail = emailInput.value.trim();
    const internshipId = Number(internshipIdInput.value);

    // Client-side validation
    if (applicantName.length < 2 || applicantName.length > 80) {
      formMessage.textContent =
        "Name must contain between 2 and 80 characters.";
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(applicantEmail)) {
      formMessage.textContent = "Please enter a valid email address.";
      return;
    }

    if (!Number.isInteger(internshipId) || internshipId < 1) {
      formMessage.textContent = "Please select a valid internship.";
      return;
    }

    submitButton.disabled = true;
    submitButton.textContent = "Submitting...";
    formMessage.textContent = "";

    try {
      const response = await fetch(`${API_BASE_URL}/api/applications`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          internshipId,
          applicantName,
          applicantEmail
        })
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || "Application submission failed.");
      }

      formMessage.textContent =
        result.message || "Application submitted successfully!";

      applicationForm.reset();

    } catch (error) {
      console.error("Application error:", error);
      formMessage.textContent = error.message;

    } finally {
      submitButton.disabled = false;
      submitButton.textContent = "Submit application";
    }
  });

  // Initial API request
  loadInternships();
});

