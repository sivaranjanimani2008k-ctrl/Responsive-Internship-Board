
document.addEventListener("DOMContentLoaded", () => {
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

  let internships = [];

  const icons = {
    "Full Stack Development": "💻",
    "UI/UX": "🎨",
    "Data Analytics": "📊",
    "Cyber Security": "🔐"
  };

  async function loadInternships() {
    statusMessage.textContent = "Loading internships...";
    resultCount.textContent = "Loading...";
    internshipList.replaceChildren();

    try {
      const response = await fetch("/api/internships");

      if (!response.ok) {
        throw new Error("Server error. Please try again.");
      }

      const data = await response.json();

      if (!data || !Array.isArray(data.internships)) {
        throw new Error("Invalid internship data.");
      }

      internships = data.internships;
      renderInternships();

    } catch (error) {
      console.error("Internship loading error:", error);

      resultCount.textContent = "Unavailable";
      statusMessage.textContent =
        "Unable to load internships. Please try again.";

      const retryButton = document.createElement("button");
      retryButton.type = "button";
      retryButton.className = "apply-button";
      retryButton.textContent = "Try again";
      retryButton.addEventListener("click", loadInternships);

      statusMessage.appendChild(document.createTextNode(" "));
      statusMessage.appendChild(retryButton);
    }
  }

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
      icon.textContent = icons[internship.domain] || "💼";
      icon.setAttribute("aria-hidden", "true");

      const modeTag = document.createElement("span");
      modeTag.className = "mode-tag";
      modeTag.textContent = internship.mode;

      top.append(icon, modeTag);

      const title = document.createElement("h3");
      title.textContent = internship.title;

      const domainText = document.createElement("p");
      domainText.className = "card-domain";
      domainText.textContent = internship.domain;

      const location = document.createElement("p");
      location.className = "card-location";
      location.textContent = `📍 ${internship.location}`;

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
        domainText,
        location,
        skillsContainer,
        bottom
      );

      internshipList.appendChild(card);
    });
  }

  function openApplication(internship) {
    applicationForm.reset();

    internshipIdInput.value = internship.id;

    selectedInternship.textContent =
      `${internship.title} • ${internship.domain}`;

    formMessage.textContent = "";

    dialog.showModal();

    document.getElementById("applicantName").focus();
  }

  document.getElementById("closeDialog").addEventListener("click", () => {
    dialog.close();
  });

  dialog.addEventListener("click", event => {
    if (event.target === dialog) {
      dialog.close();
    }
  });

  searchInput.addEventListener("input", renderInternships);
  domainFilter.addEventListener("change", renderInternships);
  modeFilter.addEventListener("change", renderInternships);

  applicationForm.addEventListener("submit", async event => {
    event.preventDefault();

    const name = document
      .getElementById("applicantName")
      .value.trim();

    const email = document
      .getElementById("applicantEmail")
      .value.trim();

    const internshipId = internshipIdInput.value;

    if (!name || !email || !internshipId) {
      formMessage.textContent = "Please complete all fields.";
      return;
    }

    const submitButton = applicationForm.querySelector(
      'button[type="submit"]'
    );

    submitButton.disabled = true;
    submitButton.textContent = "Submitting...";
    formMessage.textContent = "";

    try {
      const response = await fetch("/api/applications", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          name,
          email,
          internshipId
        })
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "Application failed.");
      }

      formMessage.textContent = result.message;
      applicationForm.reset();

    } catch (error) {
      formMessage.textContent = error.message;

    } finally {
      submitButton.disabled = false;
      submitButton.textContent = "Submit application";
    }
  });

  loadInternships();
});
