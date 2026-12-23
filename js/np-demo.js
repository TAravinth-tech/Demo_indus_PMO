/* "Talk to the founder" section and booking calendar, shared by every page.
   Drawn in a shadow root so each page's own styles cannot change how it looks. */
{
  const host = document.getElementById("demo");
  const root = host.attachShadow({ mode: "open" });
  root.innerHTML = `<link rel="stylesheet" href="css/np-site.css"><link rel="stylesheet" href="css/np-demo.css">
<section class="demo"><div class="w">
<h2>Talk to the founder</h2>
<p class="lead">Thirty minutes with the founder. See the dashboard on a project like yours and decide if Indus PMO is the right fit.</p>
<div class="bk">
<aside class="fc">
<div class="av" aria-hidden="true">GS</div>
<h3>Gnanaraj Sebastian</h3>
<p class="role">Founder, Indus PMO</p>
<p>36+ years on industrial, commercial, residential, bridge and road projects. PMI member since 2008 and PMP certified. He oversees every project personally.</p>
<ul><li>He’ll ask about your project and how you report today</li><li>You’ll see the dashboard set up for a project like yours</li><li>You leave with a clear next step</li></ul>
<a class="li" href="https://www.linkedin.com/company/indus-pmo/" target="_blank" rel="noopener">Indus PMO on LinkedIn</a>
<p class="pe">Prefer email? <a href="mailto:projects@induspmo.com?subject=Demo%20request">projects@induspmo.com</a></p>
</aside>
<div class="cw2">
<p class="tzl">Pick a time that suits you. Times are shown in your time zone: <b id="tzn"></b></p>
<div class="cal">
<div class="cb" id="cb">
<div class="mo"><div class="mh"><b id="mt"></b><div><button type="button" id="pm" aria-label="Previous month">‹</button><button type="button" id="nm" aria-label="Next month">›</button></div></div>
<div class="dw" aria-hidden="true"><span>Sun</span><span>Mon</span><span>Tue</span><span>Wed</span><span>Thu</span><span>Fri</span><span>Sat</span></div>
<div class="dg" id="dg" role="group" aria-label="Choose a date"></div></div>
<div class="sl"><div class="sh"><b id="sd"></b><div class="fmt" role="group" aria-label="Time format"><button type="button" id="f12" aria-pressed="true">12h</button><button type="button" id="f24" aria-pressed="false">24h</button></div></div><div class="ts" id="ts"></div></div>
</div>
<form class="bf" id="bf" hidden>
<button type="button" class="bkb" id="back">‹ Change time</button>
<p class="pick" id="pick"></p>
<div class="fr"><label>Your name<input id="b-name" name="name" autocomplete="name" required></label><label>Company<input id="b-co" name="company" autocomplete="organization"></label></div>
<div class="fr"><label>Email<input id="b-email" name="email" type="email" autocomplete="email" required></label><label>Phone, with country code<input id="b-phone" name="phone" type="tel" autocomplete="tel" placeholder="+44 20 7946 0000"></label></div>
<label>About your project<textarea id="b-msg" name="message" rows="3" placeholder="Type of project, location, stage"></textarea></label>
<button class="btn" type="submit">Request this time</button>
</form>
<div class="dn" id="bdone" hidden>
<h3>Almost done</h3>
<p>Your email app should open with this request. Send it, and we’ll confirm the meeting by email. If it didn’t open, copy the details and email them to <b>projects@induspmo.com</b>.</p>
<pre id="dtx"></pre>
<div class="act"><a class="btn" id="dml" href="#">Open email</a><button type="button" class="cp" id="dcp">Copy details</button></div>
</div>
</div>
<p class="nt">Meetings are held online. Slots are Monday to Saturday, 10 am to 6 pm India time, shown here in your own time zone.</p>
</div>
</div>
</div>
<svg viewBox="0 0 1440 330" preserveAspectRatio="none" aria-hidden="true"><path fill="#5c9bff" d="M0 330V250h120v-40h90v50h110v-70h90v80h120v-40h100v60h120v-90h90v130z"/><path fill="#fff" d="M960 290V170l70-30v150zM1060 290V100l80-34v224zM1170 290V30l90-30v290z"/><path fill="#c3d9ff" d="M1030 290V140l14 6v144zM1140 290V66l16 7v217zM1260 290V0l18 8v282z"/><path fill="#06309a" d="M0 290q180-26 360 0t360 0 360 0 360 0v40H0z"/><path fill="none" stroke="#6ea8ff" stroke-width="4" stroke-linecap="round" d="M900 306q110-16 220 0t220 0"/></svg>
</section>`;
  // Re-align a #demo link once the styles have given the section its real height
  addEventListener("load", () => { if (location.hash === "#demo") host.scrollIntoView(); });

/* ===== Demo booking calendar =====
   Change hours here: India time, Monday to Saturday, 10 am to 6 pm, 30-minute slots. */
{
  const HOME_OFFSET = 330, // India time is UTC+5:30, in minutes
    OPEN = [10, 18],
    DAYS = [1, 2, 3, 4, 5, 6],
    AHEAD = 28,
    LEAD = 12 * 36e5,
    STEP = 30,
    EMAIL = "projects@induspmo.com";
  const $ = (i) => root.getElementById(i);
  const TZ = Intl.DateTimeFormat().resolvedOptions().timeZone || "your time zone";
  const now = Date.now(),
    slots = [],
    t0 = new Date(now + HOME_OFFSET * 6e4);
  for (let i = 0; i <= AHEAD; i++) {
    const d = Date.UTC(t0.getUTCFullYear(), t0.getUTCMonth(), t0.getUTCDate() + i);
    if (!DAYS.includes(new Date(d).getUTCDay())) continue;
    for (let m = OPEN[0] * 60; m < OPEN[1] * 60; m += STEP) {
      const t = d + (m - HOME_OFFSET) * 6e4;
      if (t - now >= LEAD) slots.push(t);
    }
  }
  const key = (d) => d.getFullYear() + "-" + d.getMonth() + "-" + d.getDate();
  const byDay = {};
  slots.forEach((t) => (byDay[key(new Date(t))] ??= []).push(t));
  let h12 = true,
    sel = new Date(slots[0]),
    view = new Date(sel.getFullYear(), sel.getMonth(), 1),
    slot = null;
  const last = new Date(slots[slots.length - 1]),
    today = new Date();
  const tm = (t) => new Date(t).toLocaleTimeString([], { hour: "numeric", minute: "2-digit", hour12: h12 });
  $("tzn").textContent = TZ.replace(/_/g, " ");
  const month = () => {
    const y = view.getFullYear(),
      m = view.getMonth(),
      first = new Date(y, m, 1).getDay(),
      n = new Date(y, m + 1, 0).getDate();
    $("mt").textContent = view.toLocaleDateString([], { month: "long", year: "numeric" });
    let h = "<span></span>".repeat(first);
    for (let d = 1; d <= n; d++) {
      const dt = new Date(y, m, d),
        k = key(dt),
        on = !!byDay[k];
      h +=
        '<button type="button" data-k="' + k + '"' + (on ? "" : " disabled") +
        (k == key(today) ? ' class="td"' : "") +
        ' aria-pressed="' + (k == key(sel)) + '" aria-label="' +
        dt.toLocaleDateString([], { weekday: "long", day: "numeric", month: "long" }) +
        (on ? "" : ", not available") + '">' + d + "</button>";
    }
    $("dg").innerHTML = h;
    $("pm").disabled = y * 12 + m <= today.getFullYear() * 12 + today.getMonth();
    $("nm").disabled = y * 12 + m >= last.getFullYear() * 12 + last.getMonth();
  };
  const times = () => {
    $("sd").textContent = sel.toLocaleDateString([], { weekday: "short", day: "numeric", month: "short" });
    const list = byDay[key(sel)] || [];
    $("ts").innerHTML = list.length
      ? list.map((t) => '<button type="button" data-t="' + t + '">' + tm(t) + "</button>").join("")
      : "<p>No times on this day.</p>";
  };
  $("dg").onclick = (e) => {
    const b = e.target.closest("button");
    if (!b || b.disabled) return;
    const [y, m, d] = b.dataset.k.split("-").map(Number);
    sel = new Date(y, m, d);
    month();
    times();
  };
  $("pm").onclick = () => {
    view = new Date(view.getFullYear(), view.getMonth() - 1, 1);
    month();
  };
  $("nm").onclick = () => {
    view = new Date(view.getFullYear(), view.getMonth() + 1, 1);
    month();
  };
  const fmt = (b) => {
    h12 = b;
    $("f12").setAttribute("aria-pressed", b);
    $("f24").setAttribute("aria-pressed", !b);
    times();
  };
  $("f12").onclick = () => fmt(true);
  $("f24").onclick = () => fmt(false);
  const longLocal = (t) =>
    new Date(t).toLocaleString([], { weekday: "long", day: "numeric", month: "long", year: "numeric", hour: "numeric", minute: "2-digit", hour12: h12 });
  const longHome = (t) =>
    new Date(t).toLocaleString("en-GB", { timeZone: "Asia/Kolkata", weekday: "short", day: "numeric", month: "short", hour: "numeric", minute: "2-digit", hour12: true });
  $("ts").onclick = (e) => {
    const b = e.target.closest("button");
    if (!b) return;
    slot = +b.dataset.t;
    $("pick").innerHTML = "<b></b><span></span>";
    $("pick").firstChild.textContent = longLocal(slot);
    $("pick").lastChild.textContent = TZ.replace(/_/g, " ") + " · 30 minutes, online";
    $("cb").hidden = true;
    $("bf").hidden = false;
    $("b-name").focus();
  };
  $("back").onclick = () => {
    $("bf").hidden = true;
    $("cb").hidden = false;
  };
  $("bf").onsubmit = (e) => {
    e.preventDefault();
    const f = new FormData($("bf")),
      g = (k) => (f.get(k) || "").toString().trim();
    const body = [
      "Demo request",
      "",
      "Time: " + longLocal(slot) + " (" + TZ + ")",
      "India time: " + longHome(slot) + " IST",
      "",
      "Name: " + g("name"),
      "Company: " + (g("company") || "-"),
      "Email: " + g("email"),
      "Phone: " + (g("phone") || "-"),
      "Project: " + (g("message") || "-"),
    ].join("\n");
    const url =
      "mailto:" + EMAIL + "?subject=" + encodeURIComponent("Demo request: " + longLocal(slot)) +
      "&body=" + encodeURIComponent(body);
    $("dtx").textContent = body;
    $("dml").href = url;
    $("bf").hidden = true;
    $("bdone").hidden = false;
    try {
      location.href = url;
    } catch (_) {}
  };
  $("dcp").onclick = async () => {
    try {
      await navigator.clipboard.writeText($("dtx").textContent);
      $("dcp").textContent = "Copied";
    } catch (_) {
      $("dcp").textContent = "Select the text above to copy";
    }
  };
  month();
  times();
}

}
