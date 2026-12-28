/* Ubah detail kontak di bagian CONFIG sesuai informasi profesional yang ingin ditampilkan. */
const CONFIG = {
  email: "emailanda@example.com"
};

const projectGrid = document.querySelector("#project-grid");
const projectCount = document.querySelector("#project-count");
const filterButtons = [...document.querySelectorAll(".filter-button")];
let projects = [];
let activeFilter = "all";

const escapeHTML = (value = "") => String(value).replace(/[&<>"']/g, char => ({
  "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#039;"
}[char]));

function renderProjects() {
  if (!projectGrid) return;
  const visible = projects.filter(project => activeFilter === "all" || project.category === activeFilter);
  projectCount.textContent = `${visible.length} proyek`;
  if (!visible.length) {
    projectGrid.innerHTML = '<p class="empty-state">Belum ada proyek pada kategori ini.</p>';
    return;
  }
  projectGrid.innerHTML = visible.map(project => {
    const tags = (project.tags || []).map(tag => `<span>${escapeHTML(tag)}</span>`).join("");
    const detail = project.detailUrl
      ? `<a href="${escapeHTML(project.detailUrl)}" target="_blank" rel="noopener noreferrer">Detail ↗</a>`
      : '<a href="#kontak">Tanyakan ↗</a>';
    const repo = project.repoUrl
      ? `<a href="${escapeHTML(project.repoUrl)}" target="_blank" rel="noopener noreferrer">Repositori ↗</a>`
      : '<a aria-disabled="true" tabindex="-1">Repositori —</a>';
    return `<article class="project-card">
      <div class="project-visual" data-category="${escapeHTML(project.category)}" aria-hidden="true">${escapeHTML(project.icon || "✳")}</div>
      <div class="project-body">
        <div class="project-meta"><span class="project-category">${escapeHTML(project.categoryLabel || project.category)}</span><span class="project-status">${escapeHTML(project.status || "Dalam pengembangan")}</span></div>
        <h3>${escapeHTML(project.title)}</h3><p>${escapeHTML(project.description)}</p>
        <div class="project-tags">${tags}</div><div class="project-links">${detail}${repo}</div>
      </div>
    </article>`;
  }).join("");
}

async function loadProjects() {
  try {
    const response = await fetch("projects.json");
    if (!response.ok) throw new Error("Daftar proyek tidak dapat dimuat.");
    projects = await response.json();
    renderProjects();
  } catch (error) {
    projectGrid.innerHTML = '<p class="empty-state">Daftar proyek belum dapat ditampilkan. Periksa file projects.json.</p>';
    projectCount.textContent = "";
    console.error(error);
  }
}

filterButtons.forEach(button => button.addEventListener("click", () => {
  activeFilter = button.dataset.filter;
  filterButtons.forEach(item => {
    const selected = item === button;
    item.classList.toggle("active", selected);
    item.setAttribute("aria-pressed", String(selected));
  });
  renderProjects();
}));

const themeToggle = document.querySelector("#theme-toggle");
const savedTheme = localStorage.getItem("portfolio-theme");
if (savedTheme === "dark") document.documentElement.dataset.theme = "dark";
function updateThemeButton() {
  const dark = document.documentElement.dataset.theme === "dark";
  themeToggle?.setAttribute("aria-label", dark ? "Aktifkan mode terang" : "Aktifkan mode gelap");
  if (themeToggle) themeToggle.querySelector(".theme-icon").textContent = dark ? "☼" : "◐";
}
themeToggle?.addEventListener("click", () => {
  const dark = document.documentElement.dataset.theme === "dark";
  if (dark) delete document.documentElement.dataset.theme;
  else document.documentElement.dataset.theme = "dark";
  localStorage.setItem("portfolio-theme", dark ? "light" : "dark");
  updateThemeButton();
});
updateThemeButton();

const menuToggle = document.querySelector("#menu-toggle");
const navLinks = document.querySelector("#nav-links");
menuToggle?.addEventListener("click", () => {
  const open = navLinks.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(open));
  menuToggle.setAttribute("aria-label", open ? "Tutup navigasi" : "Buka navigasi");
});
navLinks?.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
  navLinks.classList.remove("open");
  menuToggle?.setAttribute("aria-expanded", "false");
}));

const emailLink = document.querySelector("#email-link");
if (emailLink && CONFIG.email && !CONFIG.email.includes("example.com")) {
  emailLink.href = `mailto:${CONFIG.email}`;
}
document.querySelector("#year").textContent = new Date().getFullYear();

if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  const observer = new IntersectionObserver(entries => entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      observer.unobserve(entry.target);
    }
  }), { threshold: .12 });
  document.querySelectorAll(".role-card,.service-card,.project-card,.update-item").forEach(element => {
    element.classList.add("reveal");
    observer.observe(element);
  });
}

loadProjects();
