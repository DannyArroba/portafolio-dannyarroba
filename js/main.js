// Año actual en el footer
document.getElementById("year").textContent = new Date().getFullYear();

// Navbar: fondo al hacer scroll
const nav = document.getElementById("nav");
const onScroll = () => nav.classList.toggle("is-scrolled", window.scrollY > 20);
window.addEventListener("scroll", onScroll);
onScroll();

// Menú móvil
const toggle = document.getElementById("navToggle");
const menu = document.getElementById("navMenu");
toggle.addEventListener("click", () => {
  const open = menu.classList.toggle("is-open");
  toggle.classList.toggle("is-open", open);
  toggle.setAttribute("aria-expanded", open);
});
menu.querySelectorAll("a").forEach((link) =>
  link.addEventListener("click", () => {
    menu.classList.remove("is-open");
    toggle.classList.remove("is-open");
    toggle.setAttribute("aria-expanded", false);
  })
);

// Texto animado del banner
const roles = [
  "Desarrollador de Software",
  "Desarrollador Full Stack",
  "React · Node.js · PHP",
  "Amante de la tecnología",
];
const typed = document.getElementById("typed");
let roleIndex = 0;
let charIndex = roles[0].length;
let deleting = true;

function typeLoop() {
  const current = roles[roleIndex];
  typed.textContent = current.slice(0, charIndex);

  if (deleting) {
    charIndex--;
    if (charIndex < 0) {
      deleting = false;
      roleIndex = (roleIndex + 1) % roles.length;
      charIndex = 0;
    }
  } else {
    charIndex++;
    if (charIndex > roles[roleIndex].length) {
      deleting = true;
      return setTimeout(typeLoop, 1800);
    }
  }
  setTimeout(typeLoop, deleting ? 45 : 85);
}
setTimeout(typeLoop, 2200);

// Aparición de elementos al hacer scroll
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.15 }
);
document.querySelectorAll(".reveal").forEach((el) => revealObserver.observe(el));

// Contadores animados
const counterObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    const el = entry.target;
    const target = Number(el.dataset.count);
    let value = 0;
    const step = () => {
      value++;
      el.textContent = value + "+";
      if (value < target) setTimeout(step, 1200 / target);
    };
    step();
    counterObserver.unobserve(el);
  });
}, { threshold: 0.6 });
document.querySelectorAll("[data-count]").forEach((el) => counterObserver.observe(el));

// Link activo en el menú según la sección visible
const sections = document.querySelectorAll("main section[id]");
const navLinks = menu.querySelectorAll("a:not(.btn)");
const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      navLinks.forEach((link) =>
        link.classList.toggle("is-active", link.getAttribute("href") === "#" + entry.target.id)
      );
    }
  });
}, { rootMargin: "-50% 0px -50% 0px" });
sections.forEach((s) => sectionObserver.observe(s));

// Filtro de proyectos
const filters = document.querySelectorAll(".filter");
const projects = document.querySelectorAll(".project");
filters.forEach((btn) =>
  btn.addEventListener("click", () => {
    filters.forEach((b) => b.classList.remove("is-active"));
    btn.classList.add("is-active");
    const f = btn.dataset.filter;
    projects.forEach((p) => {
      const show = f === "all" || p.dataset.cat.split(" ").includes(f);
      p.classList.toggle("is-hidden", !show);
    });
  })
);

// Copiar correo
const copyBtn = document.getElementById("copyEmail");
copyBtn.addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText("danny.arrobaa@gmail.com");
    copyBtn.textContent = "¡Correo copiado!";
  } catch {
    copyBtn.textContent = "danny.arrobaa@gmail.com";
  }
  setTimeout(() => (copyBtn.textContent = "Copiar correo"), 2000);
});
