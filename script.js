const $ = (id) => document.getElementById(id);
const fields = ["fullName","jobTitle","email","phone","location","website","summary","skills","projects"];
let currentTemplate = "classic";
let toastTimer;

function showToast(message) {
  const toast = $("toast");
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 2400);
}
function escapeHTML(value) {
  return String(value ?? "").replace(/[&<>"']/g, char => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[char]));
}
function addRepeatItem(containerId, values = ["", "", ""]) {
  const container = $(containerId);
  const type = containerId === "educationFields" ? "education" : "experience";
  const labels = type === "education" ? ["Degree / qualification", "Institute", "Year"] : ["Job title", "Company", "Duration"];
  const item = document.createElement("div");
  item.className = "repeat-item";
  item.dataset.type = type;
  item.innerHTML = labels.map((label, i) => `<label>${label}<input type="text" data-part="${i}" placeholder="${label}" value="${escapeHTML(values[i] || "")}"></label>`).join("") + '<button class="remove-item" type="button" aria-label="Remove entry">×</button>';
  item.querySelector(".remove-item").addEventListener("click", () => { item.remove(); updatePreview(); });
  item.querySelectorAll("input").forEach(input => input.addEventListener("input", updatePreview));
  container.appendChild(item);
}
function readRepeats(id) {
  return [...$(id).querySelectorAll(".repeat-item")].map(item => [...item.querySelectorAll("input")].map(input => input.value.trim())).filter(row => row.some(Boolean));
}
function readData() {
  const data = {};
  fields.forEach(id => data[id] = $(id).value.trim());
  data.education = readRepeats("educationFields");
  data.experience = readRepeats("experienceFields");
  return data;
}
function renderEntries(rows, type) {
  if (!rows.length) return '<p class="empty-line">Add your details in the editor.</p>';
  return rows.map(row => `<div class="cv-entry"><strong>${escapeHTML(row[0] || (type === "education" ? "Qualification" : "Position"))}</strong><span>${escapeHTML(row[1] || "")}${row[1] && row[2] ? " · " : ""}${escapeHTML(row[2] || "")}</span></div>`).join("");
}
function updatePreview() {
  const d = readData();
  $("previewName").textContent = d.fullName || "Your Name";
  $("previewTitle").textContent = d.jobTitle || "Professional Title";
  $("previewSummary").textContent = d.summary || "Your professional summary will appear here.";
  $("previewProjects").textContent = d.projects || "Add your projects and achievements here.";
  const contact = [d.email, d.phone, d.location, d.website].filter(Boolean);
  $("previewContact").innerHTML = contact.length ? contact.map(escapeHTML).join("<br>") : "Email · Phone · Location";
  $("previewEducation").innerHTML = renderEntries(d.education, "education");
  $("previewExperience").innerHTML = renderEntries(d.experience, "experience");
  const skills = d.skills.split(",").map(s => s.trim()).filter(Boolean);
  $("previewSkills").innerHTML = skills.length ? skills.map(s => `<span class="skill-chip">${escapeHTML(s)}</span>`).join("") : '<p class="empty-line">Add your skills here.</p>';
}
function saveData(showMessage = true) {
  try {
    localStorage.setItem("resumeAtelierData", JSON.stringify(readData()));
    $("savedStatus").textContent = "● Saved in this browser";
    if (showMessage) showToast("Your CV details have been saved.");
  } catch (error) {
    showToast("Saving is unavailable in this browser.");
  }
}
function loadData() {
  try {
    const saved = JSON.parse(localStorage.getItem("resumeAtelierData") || "null");
    if (!saved) return;
    fields.forEach(id => { if (typeof saved[id] === "string") $(id).value = saved[id]; });
    $("educationFields").innerHTML = "";
    $("experienceFields").innerHTML = "";
    (saved.education || []).forEach(row => addRepeatItem("educationFields", row));
    (saved.experience || []).forEach(row => addRepeatItem("experienceFields", row));
  } catch (error) { console.warn("Saved CV data could not be loaded.", error); }
}
function chooseTemplate(name) {
  currentTemplate = name;
  $("cvPreview").className = `cv-preview ${name}`;
  document.querySelectorAll(".template-choice").forEach(btn => btn.classList.toggle("active", btn.dataset.template === name));
  document.querySelectorAll(".gallery-card").forEach(btn => btn.classList.toggle("selected", btn.dataset.pick === name));
  showToast(`${name.charAt(0).toUpperCase() + name.slice(1)} template selected.`);
}
fields.forEach(id => $(id).addEventListener("input", () => {
  updatePreview();
  $("savedStatus").textContent = "● Unsaved changes";
}));
$("addEducation").addEventListener("click", () => addRepeatItem("educationFields"));
$("addExperience").addEventListener("click", () => addRepeatItem("experienceFields"));
$("saveBtn").addEventListener("click", () => saveData(true));
$("downloadBtn").addEventListener("click", () => {
  updatePreview();
  window.print();
});
$("resetBtn").addEventListener("click", () => {
  if (!confirm("Reset all CV fields? This will also clear your saved details from this browser.")) return;
  localStorage.removeItem("resumeAtelierData");
  $("cvForm").reset();
  $("educationFields").innerHTML = "";
  $("experienceFields").innerHTML = "";
  addRepeatItem("educationFields", ["Bachelor's Degree", "University Name", "2022 – 2026"]);
  addRepeatItem("experienceFields", ["Creative Strategist", "Studio / Company", "2024 – Present"]);
  updatePreview();
  $("savedStatus").textContent = "● Ready";
  showToast("The form has been reset.");
});
document.querySelectorAll(".template-choice").forEach(btn => btn.addEventListener("click", () => chooseTemplate(btn.dataset.template)));
document.querySelectorAll(".gallery-card").forEach(btn => btn.addEventListener("click", () => {
  chooseTemplate(btn.dataset.pick);
  $("builder").scrollIntoView({behavior:"smooth"});
}));
$("menuToggle").addEventListener("click", () => $("mainNav")?.classList.toggle("open"));
document.querySelectorAll(".main-nav a").forEach(link => link.addEventListener("click", () => $("mainNav")?.classList.remove("open")));

// Give the navigation a stable ID for the mobile menu.
document.querySelector(".main-nav").id = "mainNav";
$("year").textContent = new Date().getFullYear();
addRepeatItem("educationFields", ["Bachelor's Degree", "University Name", "2022 – 2026"]);
addRepeatItem("experienceFields", ["Creative Strategist", "Studio / Company", "2024 – Present"]);
loadData();
updatePreview();
