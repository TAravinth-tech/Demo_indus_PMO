{
  const $ = (i) => document.getElementById(i);
  const T = [
    ["Industrial", ["Site development", "Foundations", "Steel structure", "Roofing and cladding", "Equipment foundations", "Utilities"]],
    ["Commercial", ["Basement and foundations", "Superstructure", "Façade", "MEP services", "Interiors", "External works"]],
    ["Residential", ["Foundations", "Superstructure", "Masonry and plaster", "Flooring and finishes", "Plumbing and electrical", "External works"]],
    ["Bridge", ["Piling", "Pile caps", "Piers", "Girders", "Deck slab", "Approaches"]],
    ["Road", ["Earthwork", "Sub-base", "Base course", "Bituminous layers", "Drainage", "Markings and safety"]],
    ["Railway", ["Earthwork and formation", "Bridges and culverts", "Ballast and sleepers", "Track laying", "Signalling and electrification", "Stations and platforms"]],
    ["Irrigation", ["Survey and earthwork", "Headworks", "Canal excavation", "Canal lining", "Cross-drainage structures", "Gates and distribution"]],
  ];
  $("tabs").innerHTML = T.map((t, i) => '<button type="button" data-i="' + i + '">' + t[0] + "</button>").join("");
  const kind = (i) => {
    [...$("tabs").children].forEach((b, j) => b.setAttribute("aria-pressed", i == j));
    $("tu").setAttribute("href", "#p" + i);
    $("th").textContent = T[i][0] + " project, level 1 Activity";
    $("to").innerHTML = T[i][1]
      .map((x, j) => '<li style="--i:' + j + '"><b>' + (j + 1) + ".0</b>" + x + "</li>")
      .join("");
  };
  $("tabs").onclick = (ev) => {
    const b = ev.target.closest("button");
    if (b) kind(+b.dataset.i);
  };
  kind(3);

  // Cards fade in as they scroll into view. Content stays visible without this.
  if ("IntersectionObserver" in window && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
    const io = new IntersectionObserver(
      (es) =>
        es.forEach((e) => {
          if (!e.isIntersecting) return;
          e.target.classList.remove("wait");
          io.unobserve(e.target);
        }),
      { threshold: 0.15 },
    );
    document.querySelectorAll(".rv").forEach((el) => {
      if (el.getBoundingClientRect().top > innerHeight) {
        el.classList.add("wait");
        io.observe(el);
      }
    });
  }
}