// The sales pitch page we show prospective companies.
// ---------------------------------------------------------------------------------------------------
// Recovered source. The original was lost with a working machine; this was rebuilt from the shipped
// build and behaves identically, but the short names are the old minifier's, not ours. Rename and
// comment as you work on a part. The file name carries a hash other files import by — see build.sh
// before renaming it.
// ---------------------------------------------------------------------------------------------------
import "./chunk-FSRPMVAS.js";
var m = "test1234",
  f = {
    office: { email: "owner@test.mt", label: "Office", phone: !1 },
    sales: { email: "sales@test.mt", label: "Salesperson", phone: !0 },
    team: { email: "teama@test.mt", label: "Installer", phone: !0 },
    store: { email: "store@test.mt", label: "Store", phone: !0 },
  },
  b = [
    {
      as: "office",
      route: "dashboard",
      title: "Your company at a glance",
      points: [
        "Their own page with their logo and colours: siteto.fit/c/their-name.",
        "The dashboard shows what needs attention today: jobs to check, visits to book, money to collect.",
        "Works on any computer or phone. Nothing to install.",
      ],
    },
    {
      as: "office",
      route: "leads",
      title: "No enquiry gets lost",
      points: [
        "Every call, WhatsApp or Facebook message becomes an enquiry with a next step and a date.",
        "The calendar shows the week\u2019s visits and installations.",
        "Ask them: \u201CHow do you keep track of enquiries today?\u201D",
      ],
    },
    {
      as: "sales",
      route: "sales",
      title: "The salesperson\u2019s phone",
      points: [
        "Log a sale on the spot, with as many photos as needed.",
        "The office sees it straight away.",
        "With the contracts pack, the client signs on the phone or by email link.",
      ],
    },
    {
      as: "office",
      route: "contracts",
      title: "Digital contracts (optional pack)",
      points: [
        "They write their contract here, or upload their PDF and the AI converts it.",
        "Client name, ID card, order no. and price fill in by themselves.",
        "The signed PDF goes to the client and the office and is saved on the client\u2019s file.",
      ],
    },
    {
      as: "office",
      route: "visits",
      title: "Site visits",
      points: ["Book the visit, take measurements and notes, add photos or drawings.", "One tap turns a visit into a job for a team."],
    },
    {
      as: "office",
      route: "jobs",
      title: "Installations",
      points: [
        "Pick the team, the date and the materials. Store items are kept aside for the job.",
        "The job appears on the team\u2019s phone at once.",
        "When the team finishes, the office checks the photos and closes the job.",
      ],
    },
    {
      as: "team",
      route: "myjobs",
      title: "The installer\u2019s phone",
      points: [
        "Each team sees only its own jobs: address with directions, work to do, materials, notes.",
        "Photo boxes for every stage. A job can\u2019t be finished without photos.",
        "Payment on the day: cash, cheque, transfer or card, with a numbered PDF invoice by WhatsApp.",
      ],
    },
    {
      as: "office",
      route: "money",
      title: "Money to collect",
      points: [
        "Every balance still owed, in one list.",
        "One tap sends a polite WhatsApp reminder with the bank details.",
        "Payments taken by the teams wait here for the office to confirm.",
      ],
    },
    {
      as: "store",
      route: "store",
      title: "The store (optional)",
      points: [
        "Scan stock in and out with a barcode scanner or the phone camera.",
        "Every serial number is linked to the client it went to.",
        "\u201CTo order\u201D shows what to buy so every booked job is covered.",
      ],
    },
    {
      as: "office",
      route: "rota",
      title: "Rota & payroll (optional pack)",
      points: [
        "A rota drafted for them, clock in and out on the phone.",
        "Full Maltese payroll, with payslips emailed as PDFs.",
        "Leave and sick leave tracked automatically.",
      ],
    },
    {
      as: "office",
      route: "dashboard",
      help: !0,
      title: "Help, any time",
      points: [
        "The Help button answers questions about the app, day or night.",
        "If it can\u2019t solve something, it goes straight to our support team.",
        "Local support, in Malta.",
      ],
    },
    {
      as: "office",
      route: "dashboard",
      close: !0,
      title: "Free month + Micro Invest",
      points: [
        "Try it free for a month: their own page, logo, job types and photo boxes set up for them.",
        "If their company qualifies, up to 65% of the setup and first year can come back as a tax credit through Malta Enterprise\u2019s Micro Invest. Their accountant claims it.",
        "Always say \u201Cif your company qualifies\u201D. Never promise it.",
      ],
    },
  ],
  w = [
    {
      as: "office",
      route: "dashboard",
      title: "Your company at a glance",
      points: [
        "This is a sample company. Yours gets its own page with your logo and colours.",
        "The dashboard shows what needs you today: jobs to check, visits to book and money to collect.",
        "Works in any browser, on a computer or a phone. Nothing to install.",
      ],
    },
    {
      as: "office",
      route: "leads",
      title: "No enquiry gets lost",
      points: [
        "Every call, message or Facebook lead becomes an enquiry with a next step and a date.",
        "Your salespeople get the same list on their phone, with reminders.",
        "Try it: open an enquiry, or add one of your own.",
      ],
    },
    {
      as: "sales",
      route: "sales",
      title: "The salesperson\u2019s phone",
      points: [
        "Log a sale on the spot, with as many photos as you need.",
        "The office sees it straight away.",
        "With the contracts pack, the client signs on the phone or through an emailed link.",
      ],
    },
    {
      as: "office",
      route: "contracts",
      title: "Digital contracts (optional)",
      points: [
        "Write your contract here, or upload your own and the app converts it.",
        "The client\u2019s details and the price fill in by themselves.",
        "The signed PDF goes to the client and the office, and is saved on the client\u2019s file.",
      ],
    },
    {
      as: "office",
      route: "visits",
      title: "Site visits",
      points: ["Book the visit, take measurements and notes, and add photos.", "One tap turns a visit into a job for a team."],
    },
    {
      as: "office",
      route: "jobs",
      title: "Jobs for your team",
      points: [
        "Pick the team, the date and the materials. Stock is kept aside for the job.",
        "The job appears on the team\u2019s phone at once.",
        "When the job is done, the office checks the photos and closes it.",
      ],
    },
    {
      as: "team",
      route: "myjobs",
      title: "Your team\u2019s phone",
      points: [
        "Each team sees only its own jobs: the address with directions, the work, the materials and notes.",
        "Photo boxes for every stage. A job can\u2019t be finished without photos.",
        "Take payment on the day and send a numbered PDF invoice by WhatsApp.",
      ],
    },
    {
      as: "office",
      route: "money",
      title: "Money to collect",
      points: [
        "Every balance still owed, in one list.",
        "One tap sends a polite WhatsApp reminder with your bank details.",
        "Payments your teams take wait here for the office to confirm.",
      ],
    },
    {
      as: "store",
      route: "store",
      title: "Stock (optional)",
      points: [
        "Scan stock in and out with a barcode scanner or the phone camera.",
        "Every serial number is linked to the client it went to.",
        "\u201CTo order\u201D shows what to buy so every booked job is covered.",
      ],
    },
    {
      as: "office",
      route: "rota",
      title: "Rota, leave and payroll (optional)",
      points: [
        "Staff tick when they can work and the rota is drafted for you.",
        "They clock in and out on their phone.",
        "Leave and sick leave are tracked for you. Payroll and PDF payslips follow Maltese rules.",
      ],
    },
    {
      as: "office",
      route: "dashboard",
      help: !0,
      title: "Help, any time",
      points: [
        "The Help button answers questions about the app, day or night.",
        "If it can\u2019t solve something, it passes it straight to our support team.",
      ],
    },
    {
      as: "office",
      route: "dashboard",
      close: !0,
      title: "Try it with your own company",
      points: [
        "Free for a month, set up for you with your logo, job types and photo boxes.",
        "Switch on only the parts you need.",
        "One of our salespeople will call you back with a quote.",
      ],
    },
  ],
  h = {
    pitch: {
      key: "stf-pitch-v4",
      path: "/pitch/",
      steps: b,
      name: "Sales demo",
      sub: "Sample company \xB7 nothing is real",
      head: "What to show and say",
      aria: "Talking points",
      topic: "pitch",
      cta: "Take their details for a quote",
      note: "Their details go to Quote requests, with the usual email and phone alert.",
      mi: "of setup + first year back as a tax credit, if their company qualifies",
    },
    tour: {
      key: "stf-tour-v4",
      path: "/tour/",
      steps: w,
      name: "Live demo",
      sub: "Sample company \xB7 try anything, nothing is real",
      head: "Live demo",
      aria: "About this screen",
      topic: "demo",
      cta: "Request a call back",
      note: "Free one-month trial. No card needed.",
      mi: "In Malta: up to 65% of setup + first year back through Micro Invest, if your company qualifies",
    },
  },
  e = h.pitch,
  o = { i: 0, open: !0 },
  d = null,
  l = (r) => String(r ?? "").replace(/[&<>"']/g, (a) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[a]),
  c = () => innerWidth >= 900,
  g = () => {
    try {
      return JSON.parse(sessionStorage.getItem(e.key + "-user") || "null");
    } catch {
      return null;
    }
  };
async function k(r, a, s) {
  if (((d = r), (e = h[s] || h.pitch), a)) {
    document.body.classList.add("pitch-frame");
    let n = (() => {
      try {
        return JSON.parse(sessionStorage.getItem(e.key + "-user-" + a) || "null");
      } catch {
        return null;
      }
    })();
    (!n || n.email !== a) && (await d.signIn(a, m));
    return;
  }
  document.body.classList.add("pitch"), s === "tour" && document.body.classList.add("tour");
  try {
    o.i = Math.min(e.steps.length - 1, Number(sessionStorage.getItem(e.key + "-step")) || 0);
  } catch {}
  let t = document.createElement("div");
  (t.id = "pitchbox"),
    document.body.appendChild(t),
    (t.innerHTML =
      '<div id="pbarw"></div><div id="ppanelw"></div><div class="pphone"><div class="pframe"><iframe id="pitchframe" title="The app on a phone"></iframe></div><p id="pphonecap"></p></div>');
  let i = c();
  addEventListener("resize", () => {
    c() !== i && ((i = c()), p(o.i));
  }),
    t.addEventListener("click", v),
    await p(o.i);
}
async function p(r, a) {
  o.i = Math.max(0, Math.min(e.steps.length - 1, r));
  try {
    sessionStorage.setItem(e.key + "-step", String(o.i));
  } catch {}
  let s = e.steps[o.i],
    t = f[s.as],
    i = t.phone && c();
  if ((document.body.classList.toggle("pitch-phone", i), y(), !a)) {
    if (((document.getElementById("pphonecap").textContent = `The ${t.label.toLowerCase()}\u2019s phone`), i)) {
      let n = document.getElementById("pitchframe");
      n && (n.src = `${e.path}?as=${encodeURIComponent(t.email)}&n=${Date.now()}#/${s.route}`);
    } else (location.hash = "#/" + s.route), g()?.email !== t.email && (await d.signIn(t.email, m));
    if (s.help) {
      let n = await import("./help-N6Z7N77P.js");
      setTimeout(() => n.openHelp(), 400);
    } else (await import("./help-N6Z7N77P.js")).closeHelp();
  }
}
function y() {
  let r = e.steps[o.i],
    a = e.steps.length,
    s = Object.entries(f)
      .map(([t, i]) => `<button type="button" class="pchip ${r.as === t ? "on" : ""}" data-p="role" data-k="${t}">${l(i.label)}</button>`)
      .join("");
  (document.getElementById("pbarw").innerHTML = `<div class="pbar"><div class="pbrand"><i>S</i><span>${l(e.name)}</span><small>${l(e.sub)}</small></div>
    <div class="pchips" role="group" aria-label="Show the app as">${s}</div>
    <div class="pnav"><button type="button" class="pbtn" data-p="back" ${o.i ? "" : "disabled"} aria-label="Previous step">\u2039</button><span>${o.i + 1} / ${a}</span><button type="button" class="pbtn pri" data-p="next" ${o.i < a - 1 ? "" : "disabled"}>Next \u203A</button></div></div>`),
    (document.getElementById("ppanelw").innerHTML = `<aside class="ppanel ${o.open ? "open" : ""}" aria-label="${l(e.aria)}">
    <button type="button" class="phead" data-p="toggle" aria-expanded="${o.open}"><span><small>Step ${o.i + 1} of ${a}${e === h.pitch ? " \xB7 " + l(e.head) : ""}</small><b>${l(r.title)}</b></span><i aria-hidden="true">${o.open ? "\u25BE" : "\u25B4"}</i></button>
    <div class="pbody"><ul>${r.points.map((t) => `<li>${l(t)}</li>`).join("")}</ul>
      ${r.close ? `<button type="button" class="pbtn pri wide" data-quote data-topic="${e.topic}">${l(e.cta)}</button><p class="pnote">${l(e.note)}</p><div class="pmi"><b>65%</b><span>${l(e.mi)}</span></div>` : ""}
      <div class="psteps">${e.steps.map((t, i) => `<button type="button" class="pdot ${i === o.i ? "on" : ""}" data-p="step" data-k="${i}" title="${l(t.title)}">${i + 1}</button>`).join("")}</div>
      <button type="button" class="plink" data-p="reset">Start over with fresh sample data</button></div>
  </aside>`);
}
async function v(r) {
  let a = r.target.closest("[data-p]");
  if (!a) return;
  let s = a.dataset.p;
  if (s === "next") p(o.i + 1);
  else if (s === "back") p(o.i - 1);
  else if (s === "step") p(Number(a.dataset.k));
  else if (s === "toggle") (o.open = !o.open), y();
  else if (s === "role") {
    let t = a.dataset.k,
      i = e.steps.findIndex((n, u) => n.as === t && u >= o.i);
    p(i >= 0 ? i : e.steps.findIndex((n) => n.as === t));
  } else if (s === "reset") {
    d.reset();
    try {
      sessionStorage.removeItem(e.key + "-step");
    } catch {}
    p(0);
  }
}
export { k as startPitch };
