/* INDUS PMO - Deliverables tower (ported from owner reference) */
(function () {
  if (!document.getElementById("dlv-bld")) return;

  const F = [
    [
      "Scope",
      "Start with a scope everyone agrees on",
      "The full list of work in your contract, checked and locked before anything is measured against it.",
      [
        ["Scope Statement", "Project scope and deliverables."],
        ["BOQ", "Original Bill of Quantities."],
        ["Activity", "Work Breakdown Structure."],
        ["Activity Dictionary", "Details of every activity."],
        ["Verified BOQ", "Activity-linked verified quantities."],
        ["Validation", "Verification and approval records."],
        ["Scope Baseline", "Approved scope reference."],
        ["Performance Report", "Planned versus actual scope."],
      ],
    ],
    [
      "Schedule",
      "A schedule built on your approved scope",
      "What gets built, in what order and by when.",
      [
        ["Activity Register & Sequencing", "Activity-based activities and their logical relationships."],
        ["Resource Requirements", "Manpower, equipment, materials and other resources required."],
        ["Resource Availability", "Available resources versus planned requirements."],
        ["Duration Estimates", "Activity duration based on quantity, productivity and working calendar."],
        ["Project Schedule", "Integrated schedule, Gantt chart, milestones and look-ahead."],
        ["Validation", "Review and validate schedule inputs, logic, resources and durations."],
        ["Schedule Baseline", "Approved schedule dates, durations and sequencing."],
        ["Performance Report", "Planned versus actual progress, variances and forecasts."],
      ],
    ],
    [
      "Cost",
      "A cost budget locked before the money moves",
      "What the work should cost, and what it is actually costing.",
      [
        ["Cost Estimate", "Activity activity-wise estimated quantities, resource requirements, rates and estimated cost."],
        ["Resource Cost & Rate Register", "Labour, materials, equipment, subcontractor and transportation rates."],
        ["Cost Budget", "Activity-wise internal budget and overall project budget allocation."],
        ["Cost Validation", "Verification of quantities, rates, calculations and budget readiness."],
        ["Cost Baseline", "Locked, approved time-phased cost budget for each Activity activity."],
        [
          "Cost Commitment & Actual Expenditure",
          "Purchase orders, work orders, commitments, invoices and actual spend.",
        ],
        ["Cash Flow", "Actual client receipts, project payments and cash transaction records."],
        ["Cost Performance Report", "CPI, CV, ETC, EAC, cost variance, forecast final cost and profitability."],
      ],
    ],
    [
      "Quality",
      "Quality checked before work is covered up",
      "Whether the work meets the specification, with the proof kept in one place.",
      [
        ["Quality Plan", "Quality standards, acceptance criteria, roles and responsibilities."],
        ["Inspection & Test Plan (ITP)", "Activity activity-wise inspections, tests, hold points and witness points."],
        ["Material Approval Register", "Material submittals, samples, test certificates and approval status."],
        ["Inspection Request Register", "Inspection requests, results and client or consultant sign-off."],
        ["Test Records", "Site and laboratory test results against the specification."],
        ["NCR & Corrective Action Register", "Non-conformances, root causes, corrective actions and closure."],
        ["Quality Validation", "Verify inspections, tests and approvals before work is covered or billed."],
        ["Quality Performance Report", "ITP compliance, open NCRs, pending approvals and quality trends."],
      ],
    ],
    [
      "Safety",
      "Safety checked before risky work starts",
      "How the site keeps people from getting hurt, checked before high-risk work begins.",
      [
        [
          "Safety Plan & Policy",
          "Project safety plan, policy, roles, responsibilities and applicable site safety rules.",
        ],
        ["Hazard Identification & Risk Assessment", "Activity activity-wise hazards, risk ratings and control measures."],
        [
          "Method Statement & Permit to Work",
          "Safe work methods and permits for excavation, working at height, hot work and lifting.",
        ],
        ["Safety Induction & Training Register", "Worker inductions, toolbox talks, training records and competency."],
        [
          "Site Safety Inspection & Audit",
          "Inspections, PPE and equipment checks, audit findings, non-conformances and closure.",
        ],
        [
          "Incident, Near-miss & Corrective Action Register",
          "Incident reports, investigations, near-misses, root causes and corrective actions.",
        ],
        [
          "Safety Validation",
          "Verify permits, training, PPE and controls are in place before high-risk activities start.",
        ],
        ["Safety Performance Report", "Incident rates, man-hours without LTI, inspection closure and safety trends."],
      ],
    ],
    [
      "Billing",
      "Every bill built on approved quantities",
      "How you get paid by the client (cards 1 to 4) and how you pay your subcontractors (cards 5 to 7).",
      [
        ["Client JMR", "Activity-wise joint measurements, client verification, signatures and approval status."],
        [
          "Client RA Bill Preparation & Validation",
          "Bill preparation using approved JMR quantities and BOQ rates from Scope.",
        ],
        ["Bill Submission & Certification", "Client submission, certification, deductions and approval status."],
        ["Client Payment & Receivables", "Payments received, retention and outstanding receivables."],
        ["Internal Work Orders & Rates", "Subcontract agreements, work orders, agreed rates and payment terms."],
        [
          "Internal Bill Preparation & Validation",
          "Subcontractor bills based on client-approved JMR quantities and agreed rates.",
        ],
        [
          "Internal Bill Certification & Payment",
          "Internal approvals, certified payables, payments and outstanding liabilities.",
        ],
        [
          "Billing Performance Report",
          "Integrated external and internal billing, certification, collections, payments, receivables and payables.",
        ],
      ],
    ],
    [
      "Procurement",
      "Check every order before it is placed",
      "What the project needs to buy, what is ordered and what has reached site.",
      [
        [
          "Procurement Plan",
          "Procurement strategy, procurement schedule, lead times, priorities and delivery milestones.",
        ],
        [
          "Vendor & Supplier Register",
          "Supplier details, approved vendors, quotations, technical specifications and commercial terms.",
        ],
        [
          "Material Requirement Request",
          "Execution team’s Activity-wise material requests, quantities, specifications, locations and required-at-site dates.",
        ],
        [
          "Purchase Requisition & Approval",
          "Consolidated purchase requirements, budget confirmation and authorized purchasing requests.",
        ],
        [
          "Validation",
          "Verify quantities, specifications, Activity requirements, stock availability, existing commitments and approved budget before ordering.",
        ],
        [
          "Purchase Order / Work Order",
          "Approved suppliers, order quantities, rates, delivery schedules, terms and commitments.",
        ],
        [
          "Material Receipt Records",
          "Delivery challans, goods receipt notes, received quantities, delivery dates, shortages and supporting documents.",
        ],
        [
          "Procurement Performance Report",
          "Requirement versus ordered and received quantities, delivery performance, pending orders, lead-time variance and material readiness.",
        ],
      ],
    ],
    [
      "Resource",
      "The right people and equipment, on site when needed",
      "Who and what the project needs, compared with what is actually on site.",
      [
        ["Resource Calendar", "Working days, shifts, holidays and availability windows for manpower and equipment."],
        ["RACI Matrix", "Responsible, Accountable, Consulted and Informed roles for each Activity activity."],
        ["Team Charter", "Team roles, ground rules, decision-making, communication norms and conflict resolution."],
        [
          "Resource Requirements & Availability",
          "Activity-wise resources required versus resources available, with shortfalls.",
        ],
        [
          "Resource Register",
          "Manpower, equipment and machinery, and subcontractor and gang records with trade, strength and status.",
        ],
        [
          "Resource Deployment & Utilisation",
          "Daily actual deployment to Activity activities, attendance, idle time and utilisation.",
        ],
        [
          "Resource Validation",
          "Verify resources deployed against requirement, calendar, productivity norms and budget.",
        ],
        [
          "Resource Performance Report",
          "Required versus deployed resources, productivity, utilisation and shortfalls.",
        ],
      ],
    ],
    [
      "Risk",
      "See problems coming before they hit the project",
      "What could go wrong, who owns it and what is being done about it.",
      [
        ["Risk Register", "Risk ID, description, Activity reference, category, cause, impact and owner."],
        ["Risk Identification & Assessment", "Identify threats and opportunities and assess their potential effects."],
        ["Risk Analysis & Prioritization", "Evaluate risk exposure and establish priority."],
        [
          "Probability & Impact Matrix",
          "Assess probability and impact levels, calculate risk scores and classify risks.",
        ],
        ["Risk Response Register", "Response strategies, preventive actions, contingency actions and owners."],
        ["Risk Monitoring & Review", "Track risk status, triggers, residual risks and emerging risks."],
        ["Issue & Escalation Register", "Record materialized risks and track issue resolution and escalation."],
        ["Risk Performance Report", "Risk exposure, priority distribution, response effectiveness and trends."],
      ],
    ],
    [
      "Communication",
      "Every letter, query and decision on record",
      "Who needs to know what, and what has been said.",
      [
        ["Stakeholder Register", "Stakeholder details, Power, Interest, Current and Desired Engagement Levels."],
        ["Communication Channel", "Approved communication methods, platforms and channels for each stakeholder."],
        ["RACI Matrix", "Responsible, Accountable, Consulted and Informed roles."],
        ["Correspondence & Document Register", "Incoming/outgoing letters, emails and document submissions."],
        ["RFI & Technical Query Register", "Technical queries, responses, status and closure."],
        ["Meeting & MOM Register", "Meeting schedules, minutes, decisions and action points."],
        ["Communication Follow-up Register", "Pending responses, commitments, due dates and escalation."],
        [
          "Communication Performance Report",
          "Response times, overdue communications, pending RFIs and action closure.",
        ],
      ],
    ],
    [
      "Change Control",
      "Change the plan only with approval",
      "How extra or new work gets into the project, with its effect on time and cost known first.",
      [
        [
          "Internal / Site Change Request",
          "Initiation of changes identified by the site or contractor execution team.",
        ],
        ["Client Change / Variation Request", "Formal client-initiated change or contractual variation request."],
        ["Change Impact Assessment", "Assess impacts on Scope, Schedule, Cost, Quality, Resources and Risk."],
        ["Change Evaluation & Validation", "Technical, contractual and commercial evaluation and validation."],
        ["CCB Review", "Review and final decision: Approved or Rejected."],
        ["Change Register & Documentation", "Maintain change records, decisions and supporting documentation."],
        ["Baseline Revision Register", "Record approved revisions to Scope, Schedule and Cost baselines."],
        ["Change Performance Report", "Monitor change status, approvals, rejections and cumulative project impacts."],
      ],
    ],
    [
      "Reports",
      "One place for every project report",
      "The daily site entries, turned into the updates people ask for.",
      [
        ["Daily Progress Report (DPR)", "Activity-wise daily progress records, validated quantities and consolidated DPR."],
        ["Weekly Progress Report", "Weekly planned versus actual progress, achievements and execution status."],
        [
          "Monthly Progress & Forecast Report",
          "Monthly performance, progress trends and forecast to project completion.",
        ],
        [
          "Project Performance Report",
          "Integrated project KPIs, schedule, cost, productivity and performance indicators.",
        ],
        [
          "Look-Ahead Report",
          "One-month upcoming activities, planned resources, material readiness and anticipated constraints.",
        ],
        [
          "Exception & Alert Report",
          "Schedule delays, cost overruns, quality issues, procurement slippages and overdue actions.",
        ],
        [
          "Project Completion Report",
          "Final scope achievement, schedule and cost performance, quality acceptance and closure status.",
        ],
        [
          "Management Summary Report",
          "Management-level project status, critical concerns, decisions required and recommendations.",
        ],
      ],
    ],
    [
      "Closure",
      "Close the project cleanly",
      "Everything that must be finished before the job is handed over.",
      [
        [
          "Execution Completion Report",
          "Activity-wise work completion, final quantities, outstanding activities and execution clearance.",
        ],
        [
          "Quality Completion & Punch List Register",
          "Final inspections, test records, NCR closure, punch-list clearance and quality acceptance.",
        ],
        [
          "Procurement Closure Register",
          "Purchase orders, work orders, material receipts, supplier balances and outstanding commitments.",
        ],
        [
          "Client Handover & Acceptance Register",
          "Handover documents, as-built drawings, operation manuals, client inspections and final acceptance.",
        ],
        [
          "Contractual Closure Register",
          "Contract obligations, variation status, claims, warranties and outstanding contractual matters.",
        ],
        [
          "Final Account & Financial Reconciliation",
          "Final client billing, receivables, subcontractor payments, supplier liabilities and project cost reconciliation.",
        ],
        [
          "Lessons Learned Register",
          "Project challenges, successful practices, improvement opportunities and recommendations for future projects.",
        ],
        [
          "Project Closure Report & Authorization",
          "Consolidated departmental clearances, final project status and Management’s formal closure authorization.",
        ],
      ],
    ],
  ];
  F.push([
    "Site office",
    "Where the project is run",
    "Three more items in your dashboard menu.",
    [
      ["Daily Progress Report", "Your site team enters the day’s work by Activity Code. You get the report daily."],
      ["Contractor ledger", "Every contractor and job, each with its own job number."],
      ["PMIS documents", "All project documents, kept in one place."],
    ],
  ]);
  const P = {
    lock: "M6 11h12v9H6zM8.500 11V8a3.500 3.500 0 017 0v3",
    ok: "M12 3l8 3v6c0 5-4 8-8 9-4-1-8-4-8-9V6zM8.500 12l2.500 2.500 4.500-5",
    chart: "M4 20h16M7 16v-5M12 16V6M17 16V9",
    cal: "M4 6h16v14H4zM4 10h16M8 3v4M16 3v4",
    rs: "M7 5h10M7 9h10M7 5h3a4 4 0 010 8H7l7 7",
    grid: "M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z",
    ask: "M4 5h16v11H9l-5 4zM8 10h8",
    ppl: "M9 11a3 3 0 100-6 3 3 0 000 6zM3 20c0-4 3-6 6-6s6 2 6 6M16 5a3 3 0 010 6M17 14c3 .5 4 3 4 6",
    list: "M9 6h11M9 12h11M9 18h11M4 6h.01M4 12h.01M4 18h.01",
    tree: "M9 3h6v5H9zM3 16h6v5H3zM15 16h6v5h-6zM12 8v4M6 16v-4h12v4",
    doc: "M6 3h8l4 4v14H6zM14 3v4h4M9 12h6M9 16h6",
  };
  const K = [
    ["Baseline", "lock"],
    ["Validation|Approval|Certification|Acceptance|Audit", "ok"],
    ["Report|Cash Flow|Monitoring", "chart"],
    ["Matrix", "grid"],
    ["Payment|Rate|Budget|Account|Expenditure|Estimate$", "rs"],
    ["Schedule|Calendar|Duration", "cal"],
    ["Request|RFI|Channel|Meeting|Correspondence|Review", "ask"],
    ["Team|Stakeholder|Deployment|Training|Availability|Vendor", "ppl"],
    ["Activity|Sequencing", "tree"],
    ["Register|Records|BOQ|ledger", "list"],
    ["", "doc"],
  ];
  const ic = (t) =>
    '<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="' +
    P[K.find((k) => new RegExp(k[0]).test(t))[1]] +
    '"/></svg>';
  const $ = (i) => document.getElementById(i),
    e = (s) => s.replace(/&/g, "&amp;");
  let f = 0,
    c = 0;
  const order = [12, 11, 10, 9, 8, 7, 6, 5, 4, 3, 2, 1, 0, 13];
  $("dlv-bld").innerHTML = order
    .map(
      (n, i) =>
        '<button class="fl' +
        (n == 13 ? " lob" : "") +
        '" data-n="' +
        n +
        '" style="animation-delay:' +
        (13 - i) * 70 +
        'ms"><b>' +
        (n < 13 ? n + 1 + ". " : "") +
        F[n][0] +
        "</b>" +
        (n < 13 ? "<span>" + "<i></i>".repeat(8) + "</span>" : "") +
        "</button>",
    )
    .join("");
  const card = (n) => {
    c = n;
    const x = F[f][3][n];
    $("dlv-cn").textContent = x[0];
    $("dlv-cd").textContent = x[1];
    const say = document.querySelector("#dlv .say");
    say.classList.remove("dl-pop");
    void say.offsetWidth;
    say.classList.add("dl-pop");
    [...$("dlv-win").children].forEach((b, i) => b.setAttribute("aria-pressed", i == n));
  };
  /* hooks filled in by the enhancement block below */
  let desk = false,
    onFloor = null,
    goTo = () => $("dlv-inside").scrollIntoView({ block: "start" });
  const floor = (n, go) => {
    if (go && desk) return goTo(n, go); /* pinned tour: scrolling drives the floor */
    f = n;
    const x = F[n];
    $("dlv-no").textContent = n < 13 ? "Floor " + (n + 1) + ": " + x[0] : x[0];
    $("dlv-hd").textContent = x[1];
    $("dlv-ln").textContent = x[2];
    $("dlv-win").innerHTML = x[3]
      .map((k, i) => '<button data-i="' + i + '">' + ic(k[0]) + "<span>" + e(k[0]) + "</span></button>")
      .join("");
    document.querySelectorAll("#dlv-bld .fl").forEach((b) => b.setAttribute("aria-pressed", b.dataset.n == n));
    card(0);
    if (go === 1) goTo(n, go);
    if (onFloor) onFloor(n);
  };
  $("dlv-bld").onclick = (ev) => {
    const b = ev.target.closest(".fl");
    if (b) floor(+b.dataset.n, 1);
  };
  $("dlv-win").onclick = (ev) => {
    const b = ev.target.closest("button");
    if (b) card(+b.dataset.i);
  };
  $("dlv-win").onpointerover = (ev) => {
    const b = ev.target.closest("button");
    if (b && ev.pointerType == "mouse") card(+b.dataset.i);
  };
  $("dlv-up").onclick = () => floor(f == 13 ? 0 : (f + 1) % 13, 2);
  $("dlv-dn").onclick = () => floor(f == 13 ? 12 : (f + 12) % 13, 2);
  $("dlv-enter").onclick = () => floor(0, 1);
  floor(0);

  /* =====================================================================
     Enhancements: scroll-driven floors, guided (gated) tour,
     reveal animations. No text is added to the page.
     ===================================================================== */
  const dlv = $("dlv"),
    stage = dlv.querySelector(".stage"),
    pw = $("dlv-inside"),
    pn = pw.querySelector(".pn"),
    bld = $("dlv-bld");
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const mq = matchMedia("(min-width: 821px) and (min-height: 620px)");
  let toured = false;
  try {
    toured = sessionStorage.getItem("dlvToured") === "1";
  } catch (_) {}
  let gate = !reduce && !toured && location.hash !== "#demo"; /* the tour is skipped for reduced-motion and returning visitors */
  const seen = new Set();
  let start = 0,
    seg = 1,
    stageEnd = 0,
    timer = 0,
    nudgeT = 0,
    wantLobby = false,
    panelOn = false;
  dlv.classList.add("dl-js");
  const abs = (el) => el.getBoundingClientRect().top + scrollY;
  const done = () => seen.size >= 13;
  const prefix = () => {
    let k = 0;
    while (k < 13 && seen.has(k)) k++;
    return k;
  };
  /* Demo Request must reach the form even before the tour is finished */
  addEventListener("click", (ev) => {
    if (ev.target.closest('a[href="#demo"]')) gate = false;
  }, true);
  const limit = () => {
    if (!gate || done()) return Infinity;
    return desk ? start + Math.min(13, prefix() + 1) * seg - 1 : stageEnd;
  };
  const measure = () => {
    desk = mq.matches;
    dlv.classList.toggle("dl-scroll", desk);
    const hdr = parseFloat(getComputedStyle(dlv).getPropertyValue("--hdr")) || 72;
    stageEnd = abs(stage) + stage.offsetHeight - innerHeight;
    if (desk) {
      start = abs(pw) - hdr;
      seg = (pw.offsetHeight - (innerHeight - hdr)) / 13;
    }
  };

  /* screen-reader live region (no visible output) */
  const sr = document.createElement("p");
  sr.className = "dl-sr";
  sr.setAttribute("aria-live", "polite");
  dlv.appendChild(sr);

  const paint = () => {
    bld.querySelectorAll(".fl").forEach((b) => b.classList.toggle("seen", seen.has(+b.dataset.n)));
    dlv.classList.toggle("dl-done", done());
  };
  const nudge = () => {
    bld.classList.add("dl-nudge");
    clearTimeout(nudgeT);
    nudgeT = setTimeout(() => bld.classList.remove("dl-nudge"), 650);
  };
  const finish = () => {
    try {
      sessionStorage.setItem("dlvToured", "1");
    } catch (_) {}
    paint();
  };
  const active = () => (desk ? scrollY >= start - 2 : panelOn);
  const consider = () => {
    clearTimeout(timer);
    if (f > 12 || seen.has(f) || !active()) return;
    const n = f;
    timer = setTimeout(
      () => {
        if (f === n && active()) {
          seen.add(n);
          paint();
          if (done()) finish();
        }
      },
      desk ? 650 : 700,
    );
  };

  /* slow, eased scroll (easeInOutCubic). Stops when the visitor touches the page or uses other keys. */
  let raf = 0;
  const glide = (to, dur) => {
    cancelAnimationFrame(raf);
    const from = scrollY,
      d = to - from;
    if (reduce || Math.abs(d) < 2) return scrollTo({ top: to, behavior: "instant" });
    const ms = dur || Math.min(1100, Math.max(500, 350 + Math.abs(d) * 0.3));
    const t0 = performance.now();
    const ease = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
    const step = (now) => {
      const t = Math.min(1, (now - t0) / ms);
      scrollTo({ top: from + d * ease(t), behavior: "instant" });
      if (t < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
  };
  addEventListener("touchstart", () => cancelAnimationFrame(raf), { passive: true });
  addEventListener(
    "keydown",
    (ev) => {
      if (ev.key !== "ArrowDown" && ev.key !== "ArrowUp") cancelAnimationFrame(raf);
    },
    { passive: true },
  );

  goTo = (n, kind) => {
    if (!desk) {
      if (kind !== 2) pw.scrollIntoView({ block: "start", behavior: reduce ? "auto" : "smooth" });
      return;
    }
    if (n > 12) {
      if (limit() !== Infinity) return nudge();
      wantLobby = true;
      glide(start + 13 * seg - 2);
      return;
    }
    glide(start + n * seg + seg * 0.5);
  };
  let lastSwap = 0;
  onFloor = (n) => {
    const now = performance.now();
    if (now - lastSwap > 260) {
      pn.classList.remove("dl-swap");
      void pn.offsetWidth;
      pn.classList.add("dl-swap");
    }
    lastSwap = now;
    paint();
    consider();
    sr.textContent = n < 13 ? "Floor " + (n + 1) + " of 13: " + F[n][0] + ". " + seen.size + " of 13 viewed." : F[n][0];
  };

  /* ONE FLOOR PER SCROLL: inside the tower tour each mouse-wheel gesture (or arrow key press)
     moves exactly one floor with a smooth glide. Extra wheel ticks / trackpad inertia are ignored
     until the move has finished. Outside the tour (and on the first / last floor) the page scrolls normally. */
  let lockUntil = 0,
    lastWheel = 0;
  const inTour = () => desk && scrollY >= start - 2 && scrollY <= start + 13 * seg + 2;
  const modalOpen = () => {
    const m = document.getElementById("discuss-modal");
    return !!m && m.getAttribute("aria-hidden") === "false";
  };
  const canStep = (dir) => inTour() && !modalOpen() && (dir > 0 ? f < 13 : f > 0);
  const step = (dir) => {
    const now = performance.now();
    if (now < lockUntil) return;
    const to = dir > 0 ? f + 1 : f === 13 ? 12 : f - 1;
    if (dir > 0 && limit() !== Infinity && (to > 12 || start + to * seg > limit())) {
      lockUntil = now + 450;
      return nudge();
    }
    lockUntil = now + (gate && !done() ? 1150 : 900);
    if (to > 12) {
      wantLobby = true;
      glide(start + 13 * seg - 2, 800);
    } else glide(start + to * seg + seg * 0.5, 800);
  };
  addEventListener(
    "wheel",
    (ev) => {
      if (!desk || ev.ctrlKey || Math.abs(ev.deltaY) < 2) return;
      const now = performance.now(),
        gap = now - lastWheel;
      lastWheel = now;
      const dir = ev.deltaY > 0 ? 1 : -1;
      if (!canStep(dir)) {
        cancelAnimationFrame(raf);
        return; /* normal page scrolling */
      }
      ev.preventDefault();
      if (gap < 70) return; /* same gesture / trackpad inertia: wait for it to finish */
      step(dir);
    },
    { passive: false },
  );
  addEventListener("keydown", (ev) => {
    if (ev.defaultPrevented || ev.altKey || ev.ctrlKey || ev.metaKey || ev.shiftKey) return;
    if (ev.key !== "ArrowDown" && ev.key !== "ArrowUp") return;
    const t = ev.target;
    if (t && t.closest && t.closest("input, textarea, select, [contenteditable]")) return;
    const dir = ev.key === "ArrowDown" ? 1 : -1;
    if (!canStep(dir)) return;
    ev.preventDefault();
    if (!ev.repeat) step(dir);
  });

  let tick = false;
  const run = () => {
    tick = false;
    dlv.classList.toggle("dl-scrolled", scrollY > 40);
    const lim = limit();
    if (scrollY > lim + 1) {
      scrollTo({ top: lim, behavior: "instant" });
      nudge();
    }
    if (desk) {
      const y = Math.min(scrollY, lim);
      if (y >= start) {
        const end = start + 13 * seg;
        if (wantLobby && y >= end - 4) {
          wantLobby = false;
          if (f !== 13) floor(13);
        } else if (!(f === 13 && y >= end - 4)) {
          const idx = Math.min(12, Math.floor((y - start) / seg));
          if (f !== idx) floor(idx);
        }
      }
    }
    consider();
  };
  const req = () => {
    if (!tick) {
      tick = true;
      requestAnimationFrame(run);
    }
  };
  addEventListener("scroll", req, { passive: true });
  let rt = 0;
  const remeasure = () => {
    measure();
    run();
  };
  addEventListener("resize", () => {
    clearTimeout(rt);
    rt = setTimeout(remeasure, 120);
  });
  addEventListener("load", remeasure);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(remeasure);
  if (mq.addEventListener) mq.addEventListener("change", remeasure);
  if ("ResizeObserver" in window) new ResizeObserver(() => (clearTimeout(rt), (rt = setTimeout(remeasure, 120)))).observe(pw);
  if ("IntersectionObserver" in window)
    new IntersectionObserver(
      (es) => {
        panelOn = es[0].intersectionRatio >= 0.35;
        consider();
      },
      { threshold: [0, 0.35, 0.6] },
    ).observe(pn);

  /* scroll cue in the hero (icons only) */
  const cue = document.createElement("div");
  cue.className = "dl-cue";
  cue.setAttribute("aria-hidden", "true");
  cue.innerHTML = '<span class="dl-mouse"><i></i></span><svg class="ic" viewBox="0 0 24 24"><path d="M6 9l6 6 6-6"/></svg>';
  dlv.querySelector(".dl-hero").appendChild(cue);

  /* reveal on scroll */
  const rv = [
    ...dlv.querySelectorAll(".dash h2, .dash .w > p, .dash .mon, .day h2, .day small"),
    ...dlv.querySelectorAll(".tri figure"),
  ];
  rv.forEach((el, i) => {
    el.classList.add("dl-rv");
    if (el.matches(".tri figure")) el.style.transitionDelay = [...el.parentNode.children].indexOf(el) * 140 + "ms";
  });
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(
      (es) =>
        es.forEach((x) => {
          if (x.isIntersecting) {
            x.target.classList.add("dl-in");
            io.unobserve(x.target);
          }
        }),
      { threshold: 0.15, rootMargin: "0px 0px -6% 0px" },
    );
    rv.forEach((el) => io.observe(el));
  } else rv.forEach((el) => el.classList.add("dl-in"));

  measure();
  paint();
  run();
})();