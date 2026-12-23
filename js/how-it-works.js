/* INDUS PMO - How It Works page (ported from owner sample website) + enhancements */
(function () {
  const hw = document.getElementById("hw");
  const bld = document.getElementById("bld2");
  if (!hw || !bld) return;

  /* Floor names: same 13 menus as the Deliverables tower, plus the lobby */
  const NAMES = [
    "Scope", "Schedule", "Cost", "Quality", "Safety", "Billing", "Procurement",
    "Resource", "Risk", "Communication", "Change Control", "Reports", "Closure", "Site office",
  ];
  const order = [12, 11, 10, 9, 8, 7, 6, 5, 4, 3, 2, 1, 0, 13];
  const tick = '<em><svg viewBox="0 0 24 24"><path d="M5 13l5 5 9-11"/></svg></em>';

  bld.innerHTML = order
    .map(
      (n) =>
        '<div class="fl' + (n == 13 ? " lob" : "") + (n > 4 && n < 13 ? " up" : "") +
        '" style="--d:' + (n < 13 ? n * 90 : 0) + 'ms"><b>' +
        (n < 13 ? n + 1 + ". " : "") + NAMES[n] + "</b>" +
        (n < 13 ? "<span>" + "<i></i>".repeat(8) + "</span>" + tick : "") +
        "</div>",
    )
    .join("");

  /* Scroll spy: the step in the middle of the screen sets data-s on the section,
     and the CSS changes the tower (floors appear, evening sky, three roofs, signal) */
  if ("IntersectionObserver" in window) {
    const spy = new IntersectionObserver(
      (es) => es.forEach((x) => { if (x.isIntersecting) hw.dataset.s = x.target.dataset.k; }),
      { rootMargin: "-55% 0px -44% 0px" },
    );
    hw.querySelectorAll("[data-k]").forEach((x) => spy.observe(x));
  }

  const steps = document.getElementById("steps");
  const s1 = document.getElementById("s1");
  if (steps && s1) steps.onclick = () => s1.scrollIntoView({ behavior: "smooth", block: "start" });

  /* ================= ENHANCEMENTS (visual only) ================= */
  const root = document.getElementById("hiw");
  if (!root) return;
  const reduce = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
  root.classList.add("hiw-js");

  /* let SVG strokes draw themselves */
  root.querySelectorAll(".chn path, .shs path[stroke]").forEach((p) => p.setAttribute("pathLength", "1"));

  /* stagger index for the "Indus PMO does the rest" list and left block */
  const duo = root.querySelector(".duo");
  if (duo) {
    duo.querySelectorAll(".l > *, li").forEach((el, i) => el.style.setProperty("--i", i));
  }

  const stepEls = Array.from(hw.querySelectorAll(".st"));
  if ("IntersectionObserver" in window) {
    /* "seen": play the panel's entrance animation once, just before it arrives */
    const seen = new IntersectionObserver(
      (es) => es.forEach((x) => {
        if (x.isIntersecting) { x.target.classList.add("seen"); seen.unobserve(x.target); }
      }),
      { rootMargin: "0px 0px -20% 0px" },
    );
    /* "is-active": the step in the middle of the screen gets full emphasis */
    const act = new IntersectionObserver(
      (es) => es.forEach((x) => x.target.classList.toggle("is-active", x.isIntersecting)),
      { rootMargin: "-35% 0px -35% 0px" },
    );
    stepEls.forEach((s) => { seen.observe(s); act.observe(s); });

    if (duo) {
      const d = new IntersectionObserver(
        (es) => es.forEach((x) => { if (x.isIntersecting) { duo.classList.add("in"); d.disconnect(); } }),
        { threshold: 0.2 },
      );
      d.observe(duo);
    }
  } else {
    stepEls.forEach((s) => s.classList.add("seen", "is-active"));
    if (duo) duo.classList.add("in");
  }

  /* scroll progress -> --p (0..1) drives skyline parallax and the yellow progress line */
  if (!reduce) {
    let ticking = false;
    const update = () => {
      const r = hw.getBoundingClientRect();
      const span = Math.max(1, r.height - window.innerHeight);
      const p = Math.min(1, Math.max(0, -r.top / span));
      hw.style.setProperty("--p", p.toFixed(4));
      ticking = false;
    };
    window.addEventListener("scroll", () => {
      if (!ticking) { ticking = true; requestAnimationFrame(update); }
    }, { passive: true });
    window.addEventListener("resize", update);
    update();

    /* evening life: a random window dims now and then, like someone switching a light */
    const windows = Array.from(bld.querySelectorAll(".fl:not(.lob) i"));
    setInterval(() => {
      const evening = Number(hw.dataset.s) >= 3;
      if (!evening || document.hidden || !windows.length) return;
      const w = windows[Math.floor(Math.random() * windows.length)];
      w.classList.add("off");
      setTimeout(() => w.classList.remove("off"), 1900);
    }, 700);
  }
})();