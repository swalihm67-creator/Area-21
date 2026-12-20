const form = document.getElementById("portfolioForm");

const fields = {
  name: document.getElementById("name"),
  role: document.getElementById("role"),
  bio: document.getElementById("bio"),
  skills: document.getElementById("skills"),
  project: document.getElementById("project"),
  email: document.getElementById("email")
};

const byId = (id) => document.getElementById(id);

function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, (character) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  })[character]);
}

function getValues() {
  return Object.fromEntries(
    Object.entries(fields).map(([key, field]) => [key, field.value.trim()])
  );
}

function renderSkills(container, skills) {
  container.replaceChildren();
  skills.split(",").map((skill) => skill.trim()).filter(Boolean).forEach((skill) => {
    const tag = document.createElement("span");
    tag.textContent = skill;
    container.appendChild(tag);
  });
}

function updatePreview() {
  const values = getValues();
  byId("previewName").textContent = values.name || "Your Name";
  byId("previewRole").textContent = values.role || "Your Role";
  byId("previewBio").textContent = values.bio || "Add a short introduction about yourself.";
  byId("previewProject").textContent = values.project || "Your Featured Project";

  const emailLink = byId("previewEmail");
  const validEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email);
  emailLink.href = validEmail ? "mailto:" + values.email : "#";
  emailLink.setAttribute("aria-disabled", String(!validEmail));

  renderSkills(byId("previewSkills"), values.skills);
}

function generatePortfolio() {
  const values = getValues();
  const safeEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email) ? values.email : "";
  const skills = values.skills.split(",").map((skill) => skill.trim()).filter(Boolean)
    .map((skill) => "<span>" + escapeHTML(skill) + "</span>").join("");

  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="description" content="Personal portfolio of ${escapeHTML(values.name || "Portfolio owner")}">
<title>${escapeHTML(values.name || "My Portfolio")} | Portfolio</title>
<style>
*{box-sizing:border-box}body{margin:0;background:#080a12;color:#f5f7ff;font-family:Arial,sans-serif;min-height:100vh;display:grid;place-items:center;padding:30px}
main{max-width:720px;width:100%;padding:clamp(25px,6vw,50px);background:#111522;border:1px solid #a78bfa66;border-radius:14px}
h1{font-size:clamp(35px,8vw,65px);margin:12px 0}h2{color:#a78bfa}p{color:#aab1c5;line-height:1.8}
.orb{width:75px;height:75px;border-radius:50%;background:linear-gradient(135deg,#a78bfa,#50e3ff);display:grid;place-items:center;font-weight:bold;font-size:25px}
.skills{display:flex;flex-wrap:wrap;gap:10px;margin:30px 0}.skills span{padding:9px 15px;border-radius:20px;background:#a78bfa22;color:#c7b5ff}
.project{padding:20px;background:#080a12;border-radius:8px}a{color:#50e3ff;text-decoration:none}
</style>
</head>
<body>
<main>
<div class="orb">PX</div>
<p>WELCOME TO MY WORLD</p>
<h1>${escapeHTML(values.name || "Your Name")}</h1>
<h2>${escapeHTML(values.role || "Your Role")}</h2>
<p>${escapeHTML(values.bio)}</p>
<div class="skills">${skills}</div>
<div class="project"><small>FEATURED PROJECT</small><h2>${escapeHTML(values.project || "My Project")}</h2></div>
<p>${safeEmail ? '<a href="mailto:' + escapeHTML(safeEmail) + '">CONTACT ME ↗</a>' : "Contact details not provided."}</p>
</main>
</body>
</html>`;
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  updatePreview();
  byId("formStatus").textContent = "Preview updated successfully.";
});

Object.values(fields).forEach((field) => field.addEventListener("input", () => {
  updatePreview();
  byId("formStatus").textContent = "";
}));

byId("downloadButton").addEventListener("click", () => {
  const blob = new Blob([generatePortfolio()], { type: "text/html;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = "my-portfolio.html";
  document.body.appendChild(link);
  link.click();
  link.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
  byId("formStatus").textContent = "Your portfolio download has started.";
});

byId("year").textContent = new Date().getFullYear();
updatePreview();