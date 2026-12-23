{
  const $ = (i) => document.getElementById(i);
  const T = [
    [
      "Industrial",
      [
        "Site development",
        "Foundations",
        "Steel structure",
        "Roofing and cladding",
        "Equipment foundations",
        "Utilities",
      ],
    ],
    [
      "Commercial",
      ["Basement and foundations", "Superstructure", "Façade", "MEP services", "Interiors", "External works"],
    ],
    [
      "Residential",
      [
        "Foundations",
        "Superstructure",
        "Masonry and plaster",
        "Flooring and finishes",
        "Plumbing and electrical",
        "External works",
      ],
    ],
    ["Bridge", ["Piling", "Pile caps", "Piers", "Girders", "Deck slab", "Approaches"]],
    ["Road", ["Earthwork", "Sub-base", "Base course", "Bituminous layers", "Drainage", "Markings and safety"]],
  ];
  $("tabs").innerHTML = T.map((t, i) => '<button data-i="' + i + '">' + t[0] + "</button>").join("");
  const kind = (i) => {
    [...$("tabs").children].forEach((b, j) => b.setAttribute("aria-pressed", i == j));
    $("tu").setAttribute("href", "#p" + i);
    $("th").textContent = T[i][0] + " project, level 1 WBS";
    $("to").innerHTML = T[i][1].map((x, j) => "<li><b>" + (j + 1) + ".0</b>" + x + "</li>").join("");
  };
  $("tabs").onclick = (ev) => {
    const b = ev.target.closest("button");
    if (b) kind(+b.dataset.i);
  };
  kind(3);
}
