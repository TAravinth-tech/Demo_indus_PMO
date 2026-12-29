/* "Talk to the founder" section and booking calendar, shared by every page.
   Drawn in a shadow root so each page's own styles cannot change how it looks. */
{
  const host = document.getElementById("demo");
  const root = host.attachShadow({ mode: "open" });
  root.innerHTML = `<link rel="stylesheet" href="css/np-site.css"><link rel="stylesheet" href="css/np-demo.css">
<style>
#bok{text-align:center}
#bok[hidden]{display:none}
.tick{width:56px;height:56px;margin:0 auto;border-radius:50%;display:grid;place-items:center;background:#e3f6ea;color:#0a7a3d;font-size:28px;font-weight:800}
#okl{display:grid;grid-template-columns:110px minmax(0,1fr);gap:12px 16px;margin:8px 0 0;padding-top:18px;border-top:1px solid #dbe4f3;text-align:left}
#okl dt{font-weight:700}
#okl dd{margin:0;overflow-wrap:anywhere;white-space:pre-line}
.rq{color:#b3261e}
.gl{margin:0 0 8px;font-weight:700}
.tabs{display:inline-flex;gap:4px;padding:4px;border-radius:10px;background:#eef2fa;margin-bottom:10px}
.tabs button{border:0;border-radius:8px;padding:8px 14px;background:none;font:inherit;cursor:pointer}
.tabs button[aria-pressed="true"]{background:#fff;font-weight:700}
.gr{display:flex;gap:8px;margin-bottom:8px}
.gr input,#glist{flex:1;min-width:0;width:100%;box-sizing:border-box;border:1px solid #c5d0e6;border-radius:10px;padding:12px 14px;font:inherit}
.rm,.add{border:1px solid #c5d0e6;border-radius:10px;background:#fff;padding:8px 14px;font:inherit;cursor:pointer}
.add{border:0;padding:6px 0;font-weight:700}
.end{display:flex;justify-content:flex-end;align-items:center;gap:20px;margin-top:16px}
#one[hidden],#glist[hidden],.add[hidden]{display:none}
/* Compact form */
.cal:has(>#bf:not([hidden])){max-width:490px;margin-inline:auto}
#bf{padding:20px 24px;gap:12px;font-size:14px}
#bf>*{margin:0}
#bf label{display:grid;gap:4px;margin:0}
#bf input,#bf textarea,#glist{padding:8px 12px;min-height:0;font-size:14px;margin:0}
#bf textarea{height:64px}
#bf .pick{padding:8px 12px}
#bf .pick b{font-size:15px}
#bf .gl{margin:0 0 4px}
#bf .tabs{margin-bottom:6px;padding:3px}
#bf .tabs button{padding:5px 12px}
#bf .gr{margin-bottom:6px}
#bf .rm{padding:4px 12px}
#bf #err:empty{display:none}
#bf .end{margin:0}
#bf .btn{padding:9px 18px;min-height:0;margin:0;font-size:14px}
</style>
<section class="demo"><div class="w">
<h2>Talk to the founder</h2>
<p class="lead">Thirty minutes with the founder. See the dashboard on a project like yours and decide if Indus PMO is the right fit.</p>
<div class="bk">
<aside class="fc">
<div class="av" aria-hidden="true">GS</div>
<h3>Gnanaraj Sebastian</h3>
<p class="role">Founder &amp; Managing Director (Indus PMO)</p>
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
<p class="pick" id="pick"></p>
<label><span>Your name <span class="rq" aria-hidden="true">*</span></span><input id="b-name" name="name" autocomplete="name" required></label>
<label><span>Email address <span class="rq" aria-hidden="true">*</span></span><input id="b-email" name="email" type="email" autocomplete="email" required></label>
<label>Additional notes<textarea id="b-msg" name="message" rows="3" placeholder="Please share anything that will help prepare for our meeting."></textarea></label>
<div role="group" aria-labelledby="gl">
<p class="gl" id="gl">Add guests</p>
<div class="tabs"><button type="button" id="t1" aria-pressed="true">One at a time</button><button type="button" id="tl" aria-pressed="false">Add a list</button></div>
<div id="one"></div>
<button type="button" class="add" id="more">+ Add another</button>
<textarea id="glist" rows="3" aria-label="Guest emails, separated by commas" placeholder="Paste emails, separated by commas or new lines" hidden></textarea>
</div>
<input name="website" tabindex="-1" autocomplete="off" aria-hidden="true" style="position:absolute;left:-9999px;width:1px">
<p id="err" role="alert" style="color:#b3261e;font-weight:700"></p>
<div class="end"><button type="button" class="bkb" id="back">Back</button><button class="btn" type="submit" id="send">Confirm</button></div>
</form>
<div class="dn" id="bok" hidden>
<div class="tick" aria-hidden="true">✓</div>
<h3 id="okh" tabindex="-1">This meeting is scheduled</h3>
<p>We sent a calendar invitation with the details to your email.</p>
<dl id="okl"></dl>
</div>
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
  // Paste your Google Apps Script web app URL (it ends in /exec) between the quotes.
  // While it is empty, a booking opens the visitor's email app, as before.
  const BOOK_URL = "https://script.google.com/macros/s/AKfycbzMiJ_fxIr-1E7CsG4C1BbAE5dyFeFDHQm0wp0BA7Oq-p6hzWQ6oG3rFlwaM1c0LKw-Lw/exec";
  const HOME_OFFSET = 330, // India time is UTC+5:30, in minutes
    OPEN = [10, 18],
    DAYS = [1, 2, 3, 4, 5, 6],
    AHEAD = 28,
    LEAD = 12 * 36e5,
    STEP = 30,
    MAX_GUESTS = 5,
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
  let byDay = {},
    loading = !!BOOK_URL;
  const group = (list) => {
    byDay = {};
    list.forEach((t) => (byDay[key(new Date(t))] ??= []).push(t));
  };
  group(slots);
  let h12 = true,
    sel = new Date(slots[0]),
    view = new Date(sel.getFullYear(), sel.getMonth(), 1),
    slot = null;
  const last = new Date(slots[slots.length - 1]),
    today = new Date();
  const tm = (t) => new Date(t).toLocaleTimeString([], { hour: "numeric", minute: "2-digit", hour12: h12 });
  $("tzn").textContent = TZ.replace(/_/g, " ");

  // Guests
  let asList = false;
  const rows = () => [...$("one").querySelectorAll("input")];
  const limit = () => ($("more").hidden = asList || rows().length >= MAX_GUESTS);
  const addGuest = () => {
    const row = document.createElement("div");
    row.className = "gr";
    row.innerHTML = '<input type="email" placeholder="Email" aria-label="Guest email"><button type="button" class="rm" aria-label="Remove guest">✕</button>';
    row.querySelector("button").onclick = () => {
      if (rows().length > 1) row.remove();
      else row.querySelector("input").value = "";
      limit();
    };
    $("one").append(row);
    limit();
  };
  const mode = (list) => {
    asList = list;
    $("t1").setAttribute("aria-pressed", !list);
    $("tl").setAttribute("aria-pressed", list);
    $("one").hidden = list;
    $("glist").hidden = !list;
    rows().forEach((i) => (i.disabled = list)); // hidden boxes must not block Confirm
    limit();
  };
  $("t1").onclick = () => mode(false);
  $("tl").onclick = () => mode(true);
  $("more").onclick = () => {
    addGuest();
    rows().pop().focus();
  };
  const guestList = () =>
    [...new Set(
      (asList ? $("glist").value.split(/[\s,;]+/) : rows().map((i) => i.value))
        .map((s) => s.trim().toLowerCase())
        .filter(Boolean),
    )];
  addGuest();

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
    if (loading) {
      $("ts").innerHTML = "<p>Checking available times…</p>";
      return;
    }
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
    $("err").textContent = "";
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
  // Remove the times already taken in the founder's calendar
  const refresh = async () => {
    if (!BOOK_URL) return;
    try {
      const r = await (await fetch(BOOK_URL)).json();
      if (r.ok) group(slots.filter((t) => !r.busy.some(([a, b]) => t < b && t + STEP * 6e4 > a)));
    } catch (_) {
      // Keep all times: the server still refuses a taken one.
    }
    loading = false;
    if (!byDay[key(sel)]) {
      const first = slots.find((t) => byDay[key(new Date(t))]);
      if (first) {
        sel = new Date(first);
        view = new Date(sel.getFullYear(), sel.getMonth(), 1);
      }
    }
    month();
    times();
  };
  const scheduled = (g, meet, guests, invited) => {
    const info = [
      ["What", "Indus PMO demo with Gnanaraj Sebastian"],
      ["When", longLocal(slot) + "\n" + TZ.replace(/_/g, " ") + " · 30 minutes"],
      ["Who", g("name") + "\n" + g("email")],
      ["Where", meet || "The meeting link is in your invitation email"],
      ["Notes", g("message") || "-"],
    ];
    // The script returns the guests it invited. If it returns none, say so.
    if (guests.length)
      info.push([
        "Guests",
        invited && invited.length
          ? invited.join("\n")
          : guests.join("\n") + "\nNot invited yet. Please forward your invitation to them.",
      ]);
    $("okl").replaceChildren(
      ...info.flatMap(([k, v]) => {
        const dt = document.createElement("dt"),
          dd = document.createElement("dd");
        dt.textContent = k;
        if (k === "Where" && /^https:\/\/meet\.google\.com\//.test(v)) {
          const a = document.createElement("a");
          a.href = a.textContent = v;
          a.target = "_blank";
          a.rel = "noopener";
          dd.append(a);
        } else dd.textContent = v;
        return [dt, dd];
      }),
    );
    $("bf").hidden = true;
    $("bok").hidden = false;
    $("okh").focus();
  };
  $("bf").onsubmit = async (e) => {
    e.preventDefault();
    const f = new FormData($("bf")),
      g = (k) => (f.get(k) || "").toString().trim();
    const guests = guestList();
    if (guests.length > MAX_GUESTS || guests.some((m) => !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(m))) {
      $("err").textContent = "Enter up to " + MAX_GUESTS + " valid guest email addresses.";
      return;
    }
    const body = [
      "Demo request",
      "",
      "Time: " + longLocal(slot) + " (" + TZ + ")",
      "India time: " + longHome(slot) + " IST",
      "",
      "Name: " + g("name"),
      "Email: " + g("email"),
      "Notes: " + (g("message") || "-"),
      "Guests: " + (guests.join(", ") || "-"),
    ].join("\n");
    let unsure = false;
    if (BOOK_URL) {
      $("send").disabled = true;
      $("send").textContent = "Booking…";
      $("err").textContent = "";
      let r;
      try {
        // A plain-text body avoids a CORS preflight, which Apps Script cannot answer
        r = await (await fetch(BOOK_URL, {
          method: "POST",
          body: JSON.stringify({ start: slot, ...Object.fromEntries(f), guests }),
        })).json();
      } catch (_) {
        unsure = true;
      }
      $("send").disabled = false;
      $("send").textContent = "Confirm";
      if (r && r.ok) {
        scheduled(g, r.meet, guests, r.guests);
        refresh();
        return;
      }
      if (r && r.error !== "server") {
        $("err").textContent =
          r.error === "taken" ? "That time was just booked. Please choose another one."
          : r.error === "limit" ? "Booking limit reached. Please email " + EMAIL + "."
          : "Please check your details and the time, then try again.";
        refresh();
        return;
      }
      unsure = true;
    }
    if (unsure)
      $("bdone").querySelector("p").textContent =
        "We could not confirm your booking. Check your email for an invitation. If there is none, send these details to " + EMAIL + ".";
    const url =
      "mailto:" + EMAIL + "?subject=" + encodeURIComponent("Demo request: " + longLocal(slot)) +
      "&body=" + encodeURIComponent(body);
    $("dtx").textContent = body;
    $("dml").href = url;
    $("bf").hidden = true;
    $("bdone").hidden = false;
    if (!unsure)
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
  refresh();
}

}