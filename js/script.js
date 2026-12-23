document.documentElement.classList.add("js");
const menu = document.querySelector(".menu-toggle");
const nav = document.querySelector("#navigation");
function closeDropdowns() {
  document.querySelectorAll(".nav-item.open").forEach((item) => {
    item.classList.remove("open");
    item.querySelector(".nav-caret")?.setAttribute("aria-expanded", "false");
  });
}
function closeMenu() {
  if (!menu || !nav) return;
  menu.setAttribute("aria-expanded", "false");
  menu.setAttribute("aria-label", "Open navigation");
  nav.classList.remove("open");
  closeDropdowns();
}
menu?.addEventListener("click", () => {
  const open = menu.getAttribute("aria-expanded") !== "true";
  menu.setAttribute("aria-expanded", String(open));
  menu.setAttribute("aria-label", open ? "Close navigation" : "Open navigation");
  nav.classList.toggle("open", open);
});
nav?.querySelectorAll("a").forEach((a) => a.addEventListener("click", closeMenu));
document.querySelectorAll(".nav-item").forEach((item) => {
  const trigger = item.querySelector(".nav-caret");
  if (!trigger) return;
  trigger.addEventListener("click", (e) => {
    e.preventDefault();
    const wasOpen = item.classList.contains("open");
    closeDropdowns();
    item.classList.toggle("open", !wasOpen);
    trigger.setAttribute("aria-expanded", String(!wasOpen));
  });
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && nav?.classList.contains("open")) {
    closeMenu();
    menu.focus();
  } else if (e.key === "Escape") {
    closeDropdowns();
  }
});
document.addEventListener("click", (e) => {
  if (!e.target.closest(".header")) closeMenu();
  else if (!e.target.closest(".nav-item")) closeDropdowns();
});
window.matchMedia("(min-width:951px)").addEventListener("change", (e) => {
  if (e.matches) closeMenu();
});
document.querySelectorAll(".numbered-grid").forEach((grid) => {
  const clip = document.createElement("div");
  clip.className = "runner-clip";
  const track = document.createElement("div");
  track.className = "runner-track";
  grid.parentNode.insertBefore(clip, grid);
  clip.appendChild(track);
  track.appendChild(grid);
  const clone = grid.cloneNode(true);
  clone.classList.add("runner-clone", "visible");
  clone.setAttribute("aria-hidden", "true");
  clone.querySelectorAll("a, button, input, textarea, select").forEach((el) => {
    el.setAttribute("tabindex", "-1");
  });
  track.appendChild(clone);
});
if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.01, rootMargin: "200px 0px -5% 0px" },
  );
  document.querySelectorAll(".reveal").forEach((el) => {
    const r = el.getBoundingClientRect();
    if (r.top < window.innerHeight && r.bottom > 0) {
      el.classList.add("visible");
    } else {
      observer.observe(el);
    }
  });
  const links = [...(nav?.querySelectorAll("a:not(.button)") ?? [])];
  const sectionObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const match = links.find((a) => a.hash === "#" + entry.target.id);
          if (match) {
            links.forEach((a) => {
              a.classList.toggle("active", a === match);
              if (a === match) a.setAttribute("aria-current", "location");
              else a.removeAttribute("aria-current");
            });
          }
        }
      });
    },
    { rootMargin: "-20% 0px -55% 0px" },
  );
  document.querySelectorAll("main section[id]").forEach((el) => sectionObserver.observe(el));
} else document.querySelectorAll(".reveal").forEach((el) => el.classList.add("visible"));
const reports = {
  health:
    "A consolidated view of progress, priorities and issues, helping leadership understand where the project stands.",
  performance:
    "Schedule and cost indicators, planned versus earned value, and progress trends provide a consistent basis for management review.",
  risk: "Track key milestones, upcoming decisions, risks and issues so project teams can focus attention where it is needed.",
};
const tabs = [...document.querySelectorAll("[data-report]")];
function selectTab(tab) {
  tabs.forEach((t) => {
    t.setAttribute("aria-selected", String(t === tab));
    t.tabIndex = t === tab ? 0 : -1;
  });
  const panel = document.querySelector("#report-panel");
  panel.classList.add("fade-out");
  window.setTimeout(() => {
    panel.textContent = reports[tab.dataset.report];
    panel.setAttribute("aria-labelledby", tab.id);
    panel.classList.remove("fade-out");
  }, 150);
}
tabs.forEach((tab, index) => {
  tab.addEventListener("click", () => selectTab(tab));
  tab.addEventListener("keydown", (e) => {
    let next;
    if (e.key === "ArrowRight") next = (index + 1) % tabs.length;
    if (e.key === "ArrowLeft") next = (index - 1 + tabs.length) % tabs.length;
    if (e.key === "Home") next = 0;
    if (e.key === "End") next = tabs.length - 1;
    if (next !== undefined) {
      e.preventDefault();
      selectTab(tabs[next]);
      tabs[next].focus();
    }
  });
});
document.querySelectorAll(".multiselect").forEach((ms) => {
  const toggle = ms.querySelector(".multiselect-toggle");
  const valueEl = ms.querySelector(".multiselect-value");
  const placeholder = valueEl.textContent;
  const checkboxes = ms.querySelectorAll('input[type="checkbox"]');
  function updateValue() {
    const checked = Array.from(checkboxes)
      .filter((c) => c.checked)
      .map((c) => c.value);
    valueEl.classList.toggle("placeholder", checked.length === 0);
    valueEl.textContent = checked.length ? checked.join(", ") : placeholder;
  }
  toggle.addEventListener("click", () => {
    const open = !ms.classList.contains("open");
    document.querySelectorAll(".multiselect.open").forEach((other) => {
      if (other !== ms) {
        other.classList.remove("open");
        other.querySelector(".multiselect-toggle").setAttribute("aria-expanded", "false");
      }
    });
    ms.classList.toggle("open", open);
    toggle.setAttribute("aria-expanded", String(open));
  });
  checkboxes.forEach((c) => c.addEventListener("change", updateValue));
  document.addEventListener("click", (e) => {
    if (!ms.contains(e.target)) {
      ms.classList.remove("open");
      toggle.setAttribute("aria-expanded", "false");
    }
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && ms.classList.contains("open")) {
      ms.classList.remove("open");
      toggle.setAttribute("aria-expanded", "false");
      toggle.focus();
    }
  });
});
function submitContactForm(form) {
  const status = form.querySelector(".form-status");
  const submitBtn = form.querySelector('button[type="submit"]');
  const data = new FormData(form);
  if (status) status.textContent = "Sending your message…";
  if (submitBtn) submitBtn.disabled = true;
  fetch("/contact-handler.php", { method: "POST", body: data })
    .then((res) => res.json())
    .then((result) => {
      if (result.success) {
        if (status) status.textContent = "Thanks — your message has been sent. We'll be in touch soon.";
        form.reset();
        form.querySelectorAll(".multiselect-value").forEach((el) => {
          el.classList.add("placeholder");
          el.textContent = "Select services";
        });
      } else {
        if (status) status.textContent = "Something went wrong. Please email us directly at projects@induspmo.com.";
      }
    })
    .catch(() => {
      if (status) status.textContent = "Something went wrong. Please email us directly at projects@induspmo.com.";
    })
    .finally(() => {
      if (submitBtn) submitBtn.disabled = false;
    });
}
const contactForm = document.querySelector("#contact-form");
if (contactForm) {
  contactForm.addEventListener("submit", (e) => {
    e.preventDefault();
    submitContactForm(contactForm);
  });
}
const discussModal = document.querySelector("#discuss-modal");
if (discussModal) {
  const modalForm = discussModal.querySelector("form");
  const modalCard = discussModal.querySelector(".modal-card");
  let lastFocused = null;
  function openModal(trigger) {
    lastFocused = trigger || document.activeElement;
    discussModal.classList.add("open");
    discussModal.setAttribute("aria-hidden", "false");
    document.body.classList.add("modal-open");
    const firstField = modalForm.querySelector("input, textarea");
    if (firstField) firstField.focus();
  }
  function closeModal() {
    discussModal.classList.remove("open");
    discussModal.setAttribute("aria-hidden", "true");
    document.body.classList.remove("modal-open");
    if (lastFocused) lastFocused.focus();
  }
  document.querySelectorAll("[data-modal-trigger='discuss']").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.preventDefault();
      openModal(btn);
    });
  });
  discussModal.querySelector(".modal-close").addEventListener("click", closeModal);
  discussModal.addEventListener("click", (e) => {
    if (e.target === discussModal) closeModal();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && discussModal.classList.contains("open")) closeModal();
  });
  modalCard.addEventListener("click", (e) => e.stopPropagation());
  modalForm.addEventListener("submit", (e) => {
    e.preventDefault();
    submitContactForm(modalForm);
  });
}
function realignHash() {
  if (!location.hash) return;
  let target;
  try {
    target = document.querySelector(location.hash);
  } catch (e) {
    return;
  }
  if (target) target.scrollIntoView({ block: "start" });
}
window.addEventListener("load", () => {
  realignHash();
  window.setTimeout(realignHash, 300);
});
