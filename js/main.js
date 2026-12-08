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
  "Freelance · 100% remoto",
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
    // Cuenta los elementos reales de la página (proyectos, tecnologías) para que el número siempre coincida
    const target = document.querySelectorAll(el.dataset.countOf).length;
    let value = 0;
    const step = () => {
      value++;
      el.textContent = value;
      if (value < target) setTimeout(step, 1200 / target);
    };
    step();
    counterObserver.unobserve(el);
  });
}, { threshold: 0.6 });
document.querySelectorAll("[data-count-of]").forEach((el) => counterObserver.observe(el));

// Barras de habilidades: el porcentaje sube junto con la barra
const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const skillObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    entry.target.querySelectorAll(".skill__pct").forEach((el) => {
      const target = Number(el.dataset.pct);
      if (prefersReduced) return (el.textContent = target + "%");
      const duration = 1600;
      const t0 = performance.now();
      const tick = (now) => {
        const p = Math.min((now - t0) / duration, 1);
        const eased = 1 - Math.pow(1 - p, 3);
        el.textContent = Math.round(target * eased) + "%";
        if (p < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    });
    skillObserver.unobserve(entry.target);
  });
}, { threshold: 0.3 });
document.querySelectorAll(".skill-card").forEach((card) => skillObserver.observe(card));

// Burbujas que suben desde las olas de los separadores
if (!prefersReduced) {
  document.querySelectorAll(".divider").forEach((divider) => {
    const count = window.innerWidth < 600 ? 6 : 12;
    for (let i = 0; i < count; i++) {
      const b = document.createElement("span");
      const size = 6 + Math.random() * 16;
      b.className = "bubble";
      b.style.width = b.style.height = size + "px";
      b.style.left = Math.random() * 100 + "%";
      b.style.setProperty("--drift", (Math.random() * 40 - 20).toFixed(0) + "px");
      b.style.animationDuration = (5 + Math.random() * 6).toFixed(1) + "s";
      b.style.animationDelay = (-Math.random() * 10).toFixed(1) + "s";
      divider.appendChild(b);
    }
  });
}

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

// ===== Banner dinámico: lluvia de código y tecnologías =====
// Al pasar el mouse, los símbolos del fondo y las letras del título se apartan
// alrededor de un círculo invisible.
(() => {
  const hero = document.getElementById("inicio");
  const canvas = document.getElementById("heroCanvas");
  if (!hero || !canvas) return;

  const ctx = canvas.getContext("2d");
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const DIGITS = "01{}<>/=;$#*+".split("");
  const TECHS = ["React", "Node.js", "PHP", "JavaScript", "HTML5", "CSS3", "Docker", "Git", "GitHub", "Tailwind", "API REST", "Shopify", "npm", "</>", "{ }", "SQL"];
  const COLORS = ["56,189,248", "167,139,250"]; // primary / secondary

  let w = 0, h = 0, scale = 1, radius = 90;
  let streams = [];
  let logos = [];
  const mouse = { x: -9999, y: -9999, tx: -9999, ty: -9999, active: false };

  const rand = (a, b) => a + Math.random() * (b - a);
  const pick = (arr) => arr[(Math.random() * arr.length) | 0];

  // --- Columnas de números que caen ---
  function makeStream(x, randomY = true) {
    const size = rand(12, 16) * scale;
    const len = rand(6, 16) | 0;
    return {
      x,
      y: randomY ? rand(-h * 0.5, h) : rand(-300, -40),
      speed: rand(0.6, 1.8) * scale,
      size,
      chars: Array.from({ length: len }, () => pick(DIGITS)),
      color: pick(COLORS),
      alpha: rand(0.12, 0.3),
    };
  }

  // --- Nombres de tecnologías que caen (repartidos por franjas para cubrir todo el ancho) ---
  function makeLogo(slot, total, randomY = true) {
    const band = w / total;
    return {
      slot,
      x: band * slot + rand(band * 0.15, band * 0.85),
      y: randomY ? rand(-h * 0.3, h) : rand(-200, -40),
      speed: rand(0.3, 0.8) * scale,
      size: rand(13, 18) * scale,
      text: pick(TECHS),
      color: pick(COLORS),
      alpha: rand(0.18, 0.35),
      rot: rand(-0.25, 0.25),
      spin: rand(-0.003, 0.003),
    };
  }

  function resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    w = hero.clientWidth;
    h = hero.clientHeight;
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    // Escala según la pantalla: más pequeño y más denso en celulares
    scale = w < 480 ? 0.8 : w < 900 ? 0.9 : 1;
    radius = w < 480 ? 60 : 90;

    // Columnas repartidas de borde a borde
    const cols = Math.max(10, Math.round(w / (30 * scale)));
    const gap = w / cols;
    streams = [];
    for (let i = 0; i < cols; i++) if (Math.random() < 0.6) streams.push(makeStream(gap * (i + 0.5)));

    const total = Math.max(5, Math.round(w / 150));
    logos = Array.from({ length: total }, (_, i) => makeLogo(i, total));
  }

  // Empuja un punto hacia afuera del círculo invisible del mouse
  function displace(x, y) {
    const dx = x - mouse.x, dy = y - mouse.y;
    const dist = Math.hypot(dx, dy);
    const reach = radius * 1.6;
    if (dist >= reach || dist === 0) return [x, y, 0];
    const force = Math.pow(1 - dist / reach, 2);
    const push = force * radius * 0.9;
    return [x + (dx / dist) * push, y + (dy / dist) * push, force];
  }

  function drawStreams() {
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    for (const s of streams) {
      ctx.font = `500 ${s.size}px "Space Grotesk", monospace`;
      for (let i = 0; i < s.chars.length; i++) {
        const cy = s.y - i * s.size * 1.15;
        if (cy < -20 || cy > h + 20) continue;
        const [px, py, f] = displace(s.x, cy);
        const fade = 1 - i / s.chars.length;
        const a = (i === 0 ? s.alpha * 2.2 : s.alpha * fade) + f * 0.3;
        ctx.fillStyle = `rgba(${i === 0 ? "230,233,242" : s.color},${Math.min(a, 0.75)})`;
        ctx.fillText(s.chars[i], px, py);
      }
      if (!reduceMotion) {
        s.y += s.speed;
        if (Math.random() < 0.04) s.chars[(Math.random() * s.chars.length) | 0] = pick(DIGITS);
        if (s.y - s.chars.length * s.size > h) Object.assign(s, makeStream(s.x, false));
      }
    }
  }

  function drawLogos() {
    for (const l of logos) {
      const [px, py, f] = displace(l.x, l.y);
      ctx.save();
      ctx.translate(px, py);
      ctx.rotate(l.rot + f * 0.6);
      ctx.font = `700 ${l.size}px "Space Grotesk", sans-serif`;
      const tw = ctx.measureText(l.text).width;
      const bw = tw + 22 * scale, bh = l.size + 14 * scale;
      const a = Math.min(l.alpha + f * 0.3, 0.7);
      ctx.strokeStyle = `rgba(${l.color},${a})`;
      ctx.fillStyle = `rgba(${l.color},${a * 0.12})`;
      ctx.lineWidth = 1;
      ctx.beginPath();
      if (ctx.roundRect) ctx.roundRect(-bw / 2, -bh / 2, bw, bh, 8);
      else ctx.rect(-bw / 2, -bh / 2, bw, bh);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = `rgba(${l.color},${Math.min(a + 0.1, 0.8)})`;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(l.text, 0, 1);
      ctx.restore();
      if (!reduceMotion) {
        l.y += l.speed;
        l.rot += l.spin;
        if (l.y > h + 40) Object.assign(l, makeLogo(l.slot, logos.length, false));
      }
    }
  }

  // --- Letras del título que se apartan alrededor del círculo ---
  const title = document.getElementById("heroTitle");
  let chars = [];

  function splitTitle(node) {
    [...node.childNodes].forEach((child) => {
      if (child.nodeType === Node.TEXT_NODE) {
        const frag = document.createDocumentFragment();
        child.textContent.split(/(\s+)/).forEach((part) => {
          if (!part) return;
          if (/^\s+$/.test(part)) return frag.appendChild(document.createTextNode(part));
          const word = document.createElement("span");
          word.className = "word";
          [...part].forEach((c) => {
            const span = document.createElement("span");
            span.className = "char";
            span.textContent = c;
            word.appendChild(span);
          });
          frag.appendChild(word);
        });
        child.replaceWith(frag);
      } else if (child.nodeType === Node.ELEMENT_NODE) {
        splitTitle(child);
      }
    });
  }

  function lerpColor(a, b, t) {
    const ha = a.match(/\w\w/g).map((x) => parseInt(x, 16));
    const hb = b.match(/\w\w/g).map((x) => parseInt(x, 16));
    return `rgb(${ha.map((v, i) => Math.round(v + (hb[i] - v) * t)).join(",")})`;
  }

  if (title && !reduceMotion) {
    title.setAttribute("aria-label", title.textContent.replace(/\s+/g, " ").trim());
    splitTitle(title);
    [...title.children].forEach((el) => el.setAttribute("aria-hidden", "true"));
    // Mantiene el degradado del nombre coloreando cada letra
    const gradChars = title.querySelectorAll(".gradient .char");
    gradChars.forEach((c, i) => (c.style.color = lerpColor("38bdf8", "a78bfa", i / Math.max(gradChars.length - 1, 1))));
    chars = [...title.querySelectorAll(".char")].map((el) => ({ el, cx: 0, cy: 0, ox: 0, oy: 0, r: 0 }));
  }

  // Posición de cada letra (sin transformaciones) relativa al banner
  function measureChars() {
    const hr = hero.getBoundingClientRect();
    chars.forEach((c) => {
      c.el.style.transform = "";
      c.ox = c.oy = c.r = 0;
      const r = c.el.getBoundingClientRect();
      c.cx = r.left - hr.left + r.width / 2;
      c.cy = r.top - hr.top + r.height / 2;
    });
  }

  function updateChars() {
    for (const c of chars) {
      let tx = 0, ty = 0, tr = 0;
      if (mouse.active) {
        const [px, py, f] = displace(c.cx, c.cy);
        tx = px - c.cx;
        ty = py - c.cy;
        tr = f * (c.cx < mouse.x ? -25 : 25);
      }
      c.ox += (tx - c.ox) * 0.18;
      c.oy += (ty - c.oy) * 0.18;
      c.r += (tr - c.r) * 0.18;
      if (!mouse.active && Math.abs(c.ox) < 0.05 && Math.abs(c.oy) < 0.05) {
        if (c.el.style.transform) { c.el.style.transform = ""; c.ox = c.oy = c.r = 0; }
        continue;
      }
      c.el.style.transform = `translate(${c.ox.toFixed(2)}px, ${c.oy.toFixed(2)}px) rotate(${c.r.toFixed(2)}deg)`;
    }
  }

  // --- Mouse (solo dispositivos con puntero; en táctil no hay efecto) ---
  hero.addEventListener("pointermove", (e) => {
    if (e.pointerType !== "mouse") return;
    const r = hero.getBoundingClientRect();
    mouse.tx = e.clientX - r.left;
    mouse.ty = e.clientY - r.top;
    if (!mouse.active) { mouse.x = mouse.tx; mouse.y = mouse.ty; }
    mouse.active = true;
  });
  hero.addEventListener("pointerleave", () => { mouse.active = false; });

  // --- Bucle de animación (se pausa si el banner no se ve) ---
  let visible = true, rafId = null;
  function frame() {
    if (mouse.active) {
      mouse.x += (mouse.tx - mouse.x) * 0.2;
      mouse.y += (mouse.ty - mouse.y) * 0.2;
    } else {
      mouse.x = mouse.y = -9999;
    }
    ctx.clearRect(0, 0, w, h);
    drawStreams();
    drawLogos();
    updateChars();
    rafId = visible && !document.hidden ? requestAnimationFrame(frame) : null;
  }
  const start = () => { if (!rafId && visible && !document.hidden) rafId = requestAnimationFrame(frame); };

  new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; start(); }).observe(hero);
  document.addEventListener("visibilitychange", start);

  // Se recalcula cuando cambia el tamaño del banner (rotar el celular, barra del navegador, etc.)
  let resizeTimer, lastW = 0, lastH = 0;
  new ResizeObserver(() => {
    if (hero.clientWidth === lastW && Math.abs(hero.clientHeight - lastH) < 80) return;
    lastW = hero.clientWidth; lastH = hero.clientHeight;
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => { resize(); measureChars(); }, 120);
  }).observe(hero);
  // Vuelve a medir las letras cuando cargan las fuentes (cambian de tamaño)
  if (document.fonts) document.fonts.ready.then(measureChars);

  resize();
  measureChars();
  start();
})();
