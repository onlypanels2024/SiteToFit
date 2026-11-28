// The shared core: app state, signing in, roles and permissions, the page shell and menu, the
// small form helpers (field, inp, area, sel, tabs), modals, toasts and the render loop.
// ---------------------------------------------------------------------------------------------------
// Recovered source. The original was lost with a working machine; this was rebuilt from the shipped
// build and behaves identically, but the short names are the old minifier's, not ours. Rename and
// comment as you work on a part. The file name carries a hash other files import by — see build.sh
// before renaming it.
// ---------------------------------------------------------------------------------------------------
import { c as N } from "./chunk-FSRPMVAS.js";
var ee = {};
N(ee, { actions: () => Z, buttonLabel: () => A, closeHelp: () => $, fmt: () => x, openHelp: () => j, unread: () => m, watchMine: () => U });
var r = {
    api: null,
    ready: !1,
    user: null,
    profile: null,
    isAdmin: !1,
    slugInfo: null,
    cid: null,
    company: null,
    data: {
      clients: [],
      leads: [],
      visits: [],
      jobs: [],
      items: [],
      sales: [],
      users: [],
      staff: [],
      pay: [],
      rota: [],
      avail: [],
      clock: [],
      hours: [],
      payruns: [],
      payslips: [],
      mail: [],
      leave: [],
      contracts: [],
      signing: [],
      contractSettings: null,
      quotes: [],
      quoteLinks: [],
      quoteSettings: null,
      clientLinks: [],
      clientRequests: [],
      clientAppSettings: null,
      tills: [],
      posSettings: null,
    },
    loaded: {},
    route: "",
    params: [],
    ui: {},
    unsubs: [],
    busy: !1,
  },
  l = (e) => String(e ?? "").replace(/[&<>"']/g, (t) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[t]);
var te = () => T(new Date()),
  T = (e) => {
    let t = new Date(e);
    return t.setMinutes(t.getMinutes() - t.getTimezoneOffset()), t.toISOString().slice(0, 10);
  },
  oe = (e, t) => {
    let o = new Date(e + "T12:00:00");
    return o.setDate(o.getDate() + t), T(o);
  },
  ne = (e) => (e ? new Date(e + "T12:00:00").toLocaleDateString("en-GB", { weekday: "short", day: "numeric", month: "short" }) : ""),
  se = (e) => (e ? new Date(e + "T12:00:00").toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" }) : ""),
  ae = (e) => (e ? new Date(e).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" }) : ""),
  re = (e) => "\u20AC" + Math.round(Number(e) || 0).toLocaleString("en-GB"),
  ie = (e) => {
    let t = parseFloat(String(e ?? "").replace(/[^0-9.\-]/g, ""));
    return Number.isFinite(t) ? t : 0;
  },
  C = (e) => {
    let t = String(e || "").replace(/\D/g, "");
    return t.startsWith("00") && (t = t.slice(2)), t.length === 8 && (t = "356" + t), t;
  },
  le = (e) => "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(e + ", Malta"),
  ce = (e, t) => "https://wa.me/" + C(e) + "?text=" + encodeURIComponent(t),
  de = (e) =>
    String(e || "")
      .toLowerCase()
      .normalize("NFD")
      .replace(/[̀-ͯ]/g, "")
      .replace(/ħ/g, "h")
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "")
      .slice(0, 40),
  ue = (e) => `companies/${r.cid}/${e}`,
  E = { owner: "Owner / manager", office: "Office", sales: "Salesperson", store: "Store keeper", team: "Installer team", staff: "Staff" },
  pe = () => r.isAdmin || ["owner", "office"].includes(r.profile?.role),
  w = () => (r.isAdmin ? "owner" : r.profile?.role),
  q = (e) => !!r.company?.features?.[e],
  me = (e) => r.data.users.find((t) => t.id === e)?.name || "",
  H = () => "";
function he(e) {
  H = e;
}
function fe() {
  let e = document.getElementById("root"),
    t = window.scrollY,
    o = document.activeElement,
    n = o && o.id && e.contains(o) ? o.id : null,
    a = n && "selectionStart" in o ? o.selectionStart : null;
  if (((e.innerHTML = H()), n)) {
    let i = document.getElementById(n);
    if (i) {
      i.focus();
      try {
        a != null && i.setSelectionRange(a, a);
      } catch {}
    }
  }
  window.scrollTo(0, t), G();
}
function G() {
  let e = r.company?.brand || r.slugInfo?.brand || "#334155";
  document.documentElement.style.setProperty("--brand", e),
    document.documentElement.style.setProperty("--brand-soft", S(e, 0.9)),
    document.documentElement.style.setProperty("--brand-ink", I(e));
  let [t, o, n] = v(e);
  document.documentElement.style.setProperty("--side", `rgb(${Math.round(t * 0.14 + 11)},${Math.round(o * 0.14 + 14)},${Math.round(n * 0.14 + 28)})`);
  let a = 0.299 * t + 0.587 * o + 0.114 * n,
    i = a >= 150 ? e : S(e, Math.min(0.85, (165 - a) / (255 - a)));
  document.documentElement.style.setProperty("--side-hi", i), document.documentElement.style.setProperty("--side-hi-ink", I(i));
}
function v(e) {
  let t = /^#?([0-9a-f]{6})$/i.exec(e || "");
  return t ? [0, 2, 4].map((o) => parseInt(t[1].slice(o, o + 2), 16)) : [51, 65, 85];
}
function S(e, t) {
  let [o, n, a] = v(e),
    i = (c) => Math.round(c + (255 - c) * t);
  return `rgb(${i(o)},${i(n)},${i(a)})`;
}
function I(e) {
  let [t, o, n] = v(e);
  return 0.299 * t + 0.587 * o + 0.114 * n > 150 ? "#14181d" : "#ffffff";
}
var k = null;
function p(e, t) {
  let o = document.getElementById("toast");
  (o.textContent = e),
    (o.className = "toast show" + (t ? " bad" : "")),
    clearTimeout(k),
    (k = setTimeout(() => {
      o.className = "toast";
    }, 3200));
}
function ye(e, t, o = {}) {
  let n = document.getElementById("modal");
  (n.querySelector(".m-title").textContent = e),
    (n.querySelector(".m-body").innerHTML = t),
    (n.querySelector(".m-box").className = "m-box" + (o.wide ? " wide" : "")),
    (n.hidden = !1),
    document.body.classList.add("noscroll");
  let a = n.querySelector(".m-body input:not([type=hidden]):not([type=file]), .m-body select, .m-body textarea");
  a && !o.noFocus && setTimeout(() => a.focus(), 30);
}
function ge(e) {
  document.querySelector("#modal .m-body").innerHTML = e;
}
function be() {
  (document.getElementById("modal").hidden = !0), document.body.classList.remove("noscroll"), (r.ui.modal = null);
}
var we = () => !document.getElementById("modal").hidden;
async function ve(e, t) {
  if (!r.busy) {
    (r.busy = !0), document.body.classList.add("busy");
    try {
      let o = await e();
      return t && p(t), o;
    } catch (o) {
      console.error(o), p(f(o), !0);
    } finally {
      (r.busy = !1), document.body.classList.remove("busy");
    }
  }
}
function f(e) {
  let t = e?.code || "";
  return t.includes("invalid-credential") || t.includes("wrong-password") || t.includes("user-not-found")
    ? "Wrong email or password."
    : t.includes("too-many-requests")
      ? "Too many tries. Wait a few minutes, then try again."
      : t.includes("email-already-in-use")
        ? "That email already has a login."
        : t.includes("weak-password")
          ? "The password needs at least 6 characters."
          : t.includes("invalid-email")
            ? "That email address is not valid."
            : t.includes("permission-denied") || t.includes("unauthorized")
              ? "You don\u2019t have access to do that."
              : t.includes("network") || t.includes("unavailable")
                ? "No connection. Check the internet and try again."
                : t.includes("failed-precondition") && e?.message
                  ? String(e.message).slice(0, 300)
                  : e?.message && e.message.length < 200
                    ? e.message
                    : `Something went wrong${t ? ` (${t})` : ""}. Try again.`;
}
var xe = (e, t = "") => `<span class="pill ${t}">${l(e)}</span>`,
  $e = (e, t, o) => `<label class="field" for="${e}"><span>${l(t)}</span>${o}</label>`,
  Se = (e, t = "", o = "") => `<input id="${e}" value="${l(t)}" ${o}>`,
  Ie = (e, t = "", o = 3, n = "") => `<textarea id="${e}" rows="${o}" ${n}>${l(t)}</textarea>`,
  ke = (e, t, o, n = "") =>
    `<select id="${e}" ${n}>${t
      .map((a) => {
        let [i, c] = Array.isArray(a) ? a : [a, a];
        return `<option value="${l(i)}" ${String(i) === String(o) ? "selected" : ""}>${l(c)}</option>`;
      })
      .join("")}</select>`,
  Te = (e) => {
    let t = document.getElementById(e);
    return t ? t.value.trim() : "";
  },
  Ee = (e) => !!document.getElementById(e)?.checked,
  qe = (e) => `<p class="empty">${l(e)}</p>`,
  He = (e, t, o) =>
    `<div class="tabs" role="group">${t.map(([n, a]) => `<button type="button" data-tab="${e}|${n}" aria-pressed="${o === n}">${l(a)}</button>`).join("")}</div>`;
async function Me(e, t = 1600, o = 0.82) {
  if (!e.type.startsWith("image/") || e.type === "image/svg+xml") return e;
  try {
    let n = await createImageBitmap(e),
      a = Math.min(1, t / Math.max(n.width, n.height)),
      i = document.createElement("canvas");
    (i.width = Math.round(n.width * a)), (i.height = Math.round(n.height * a));
    let c = i.getContext("2d");
    return (
      (c.fillStyle = "#fff"),
      c.fillRect(0, 0, i.width, i.height),
      c.drawImage(n, 0, 0, i.width, i.height),
      await new Promise((d) => i.toBlob((h) => d(h || e), "image/jpeg", o))
    );
  } catch {
    return e;
  }
}
var Be = () => Math.random().toString(36).slice(2, 8),
  O = () => r.data.jobs.filter((e) => !e.delivered && e.status !== "closed" && (e.stock || []).length);
function R() {
  let e = {};
  for (let t of r.data.items) e[t.id] = { inStore: t.kind === "unit" ? (t.serials || []).length : t.onHand || 0, forJobs: 0 };
  for (let t of O()) for (let o of t.stock) e[o.id] && (e[o.id].forJobs += o.q);
  for (let t of r.data.items) {
    let o = e[t.id];
    (o.available = o.inStore - o.forJobs), (o.low = t.warn != null && t.warn !== "" && o.available >= 0 && o.available <= Number(t.warn));
  }
  return e;
}
var Le = () => {
    let e = R();
    return r.data.items.filter((t) => e[t.id].forJobs > e[t.id].inStore);
  },
  Fe = (e) => (e < 0 ? `short ${-e}` : `${e} available`),
  Ae = (e) => Math.max(0, (Number(e.price) || 0) - (Number(e.paid) || 0)),
  De = (e) => Object.values(e.photos || {}).reduce((t, o) => t + (o || []).length, 0);
var y = () => document.body.classList.contains("tour"),
  W = () => (y() ? "our support team" : "Gary"),
  s = { open: !1, view: "chat", msgs: [], busy: !1, sendForm: !1, thread: null, mine: [] },
  L = {
    dashboard: "Dashboard",
    leads: "Leads & calendar",
    sales: "Sales",
    visits: "Site visits",
    jobs: "Installations",
    store: "Store",
    clients: "Clients",
    money: "Money to collect",
    report: "Targets & report",
    rota: "Staff rota",
    leave: "Leave",
    hours: "Hours",
    payroll: "Payroll",
    mine: "My rota",
    contracts: "Contracts",
    contract: "A contract",
    quotes: "Quotes",
    quote: "A quote",
    "quote-edit": "Writing a quote",
    requests: "Client requests",
    pos: "Take payment",
    settings: "Settings",
    myjobs: "My jobs",
  },
  M = {
    owner: ["How do I create a job for a team?", "How do I send a payment reminder?", "How do I add a new login?"],
    office: ["How do I create a job for a team?", "How do I confirm a payment from a team?", "How do I download all photos of a job?"],
    sales: ["How do I book a site visit?", "sales|How do I log a sale?", "contracts|How do I resend a signing link?", "How do I add a new enquiry?"],
    store: ["How do I scan stock out for a job?", "How do I do a stock take?", "How do I see what to order?"],
    team: ["How do I finish a job?", "How do I record a payment?", "payroll|How do I clock in?", "How do I get directions to the job?"],
    staff: ["How do I ask for leave?", "How do I report sick?", "Where are my payslips?"],
  },
  P = () =>
    (M[w()] || M.owner)
      .map((e) => e.split("|"))
      .filter((e) => e.length === 1 || q(e[0]))
      .map((e) => e[e.length - 1])
      .slice(0, 3),
  F = (e) => (e ? new Date(e).toLocaleString("en-GB", { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" }) : "");
function x(e) {
  let t = "",
    o = null;
  for (let n of l(e).replace(/\*\*(.+?)\*\*/g, "<b>$1</b>").split(`
`)) {
    let a = /^\s*(?:[-*•]|\d+[.)])\s+(.*)$/.exec(n);
    a
      ? (o || ((o = /^\s*\d/.test(n) ? "ol" : "ul"), (t += `<${o}>`)), (t += `<li>${a[1]}</li>`))
      : (o && ((t += `</${o}>`), (o = null)), n.trim() && (t += `<p>${n}</p>`));
  }
  return t + (o ? `</${o}>` : "");
}
var m = () => s.mine.filter((e) => e.userUnread).length,
  b = { open: ["Waiting for SiteToFit", "warn"], answered: ["SiteToFit replied", "ok"], solved: ["Solved", ""] };
function U() {
  return r.isAdmin || !r.user
    ? () => {}
    : r.api.watch(
        "support",
        [["uid", "==", r.user.uid]],
        (e) => {
          (s.mine = e.sort((t, o) => (o.updatedAt || 0) - (t.updatedAt || 0))), u(), Y();
        },
        (e) => console.warn("support", e),
      );
}
function Y() {
  let e = document.querySelector('[data-act="help-open"]');
  e && (e.innerHTML = A());
}
var A = () => `Help${m() ? ` <span class="count red">${m()}</span>` : ""}`;
function J() {
  let e = document.getElementById("helpbox");
  return e || ((e = document.createElement("div")), (e.id = "helpbox"), document.body.appendChild(e)), e;
}
function u() {
  let e = J();
  if (!s.open) {
    (e.innerHTML = ""), (e.hidden = !0);
    return;
  }
  e.hidden = !1;
  let t = document.getElementById("hp-text")?.value || "",
    o = document.getElementById("hp-note")?.value || "",
    n = document.getElementById("hp-reply")?.value || "",
    a = s.mine.length;
  e.innerHTML = `<div class="hp-shade" data-hp="close"></div>
  <section class="hp" role="dialog" aria-label="Help">
    <header class="hp-head"><div><b>Help</b><small>SiteToFit assistant</small></div><button class="hp-x" data-hp="close" aria-label="Close help">\xD7</button></header>
    <div class="tabs hp-tabs" role="group"><button type="button" data-hp="tab-chat" aria-pressed="${s.view === "chat"}">Ask the assistant</button><button type="button" data-hp="tab-req" aria-pressed="${s.view !== "chat"}">My requests${m() ? ` <span class="count red">${m()}</span>` : a ? ` (${a})` : ""}</button></div>
    <div class="hp-body" id="hp-body">${s.view === "chat" ? z() : s.view === "thread" ? V() : Q()}</div>
    ${s.view === "chat" && !s.sendForm ? `<form class="hp-input" data-hp-form="ask"><textarea id="hp-text" rows="1" placeholder="Type your question\u2026" aria-label="Your question" maxlength="1500"></textarea><button class="btn pri" type="submit" ${s.busy ? "disabled" : ""}>Send</button></form>` : ""}
    ${s.view === "thread" && s.thread && g()?.status !== "solved" ? '<form class="hp-input" data-hp-form="reply"><textarea id="hp-reply" rows="1" placeholder="Write to SiteToFit\u2026" aria-label="Your message" maxlength="2000"></textarea><button class="btn pri" type="submit">Send</button></form>' : ""}
  </section>`;
  let i = document.getElementById("hp-text");
  i && (i.value = t);
  let c = document.getElementById("hp-note");
  c && (c.value = o);
  let d = document.getElementById("hp-reply");
  d && (d.value = n);
  let h = document.getElementById("hp-body");
  h && s.view !== "req" && (h.scrollTop = h.scrollHeight);
}
function z() {
  let e = w() === "team" ? "" : (r.profile?.name || "").split(" ")[0],
    t = `<div class="hp-msg bot"><p>Hi${e ? " " + l(e) : ""}, I\u2019m the SiteToFit assistant. Ask me how to do anything in the app.</p><p>If I can\u2019t sort it out, I\u2019ll pass it to SiteToFit and ${W()} will reply here.</p></div>`,
    o = s.msgs.length
      ? ""
      : `<div class="hp-sugg">${P()
          .map((d) => `<button type="button" class="hp-chip" data-hp="ask" data-q="${l(d)}">${l(d)}</button>`)
          .join("")}</div>`,
    n = s.msgs
      .map(
        (d) =>
          `<div class="hp-msg ${d.role === "user" ? "me" : "bot"}">${d.role === "user" ? `<p>${l(d.text)}</p>` : x(d.text)}</div>${d.handoff && !s.sendForm ? `<div class="hp-hand"><p>${y() ? "Our support team" : "Gary from SiteToFit"} can help with this.</p><button class="btn pri small" data-hp="send-open">Send to SiteToFit support</button></div>` : ""}`,
      )
      .join(""),
    a = s.busy ? '<div class="hp-msg bot typing" aria-label="The assistant is typing"><span></span><span></span><span></span></div>' : "",
    i = s.sendForm
      ? `<div class="hp-send card"><b>Send to SiteToFit support</b><p class="note">${y() ? "Our support team gets this chat and your note, and replies here in Help. You\u2019ll see a red number on Help and get an email when they answer." : "Gary gets this chat and your note, and replies here in Help. You\u2019ll see a red number on Help and get an email when he answers."}</p><label class="field" for="hp-note"><span>Anything to add? (optional)</span><textarea id="hp-note" rows="3" maxlength="2000" placeholder="e.g. what you were trying to do, the client or job"></textarea></label><div class="row"><button class="btn pri" data-hp="send">Send</button><button class="btn" data-hp="send-cancel">Cancel</button></div></div>`
      : "",
    c = s.sendForm ? "" : '<p class="hp-person"><button type="button" class="linkbtn" data-hp="send-open">Talk to a person instead</button></p>';
  return t + o + n + a + i + c;
}
function Q() {
  return s.mine.length
    ? `<div class="list">${s.mine
        .map((e) => {
          let [t, o] = b[e.status] || b.open,
            n = (e.messages || []).filter((a) => a.from !== "bot").slice(-1)[0];
          return `<button type="button" class="item clickable hp-req ${e.userUnread ? "hl" : ""}" data-hp="open" data-id="${e.id}"><div class="between"><b>${l(e.subject || "Help request")}</b><span class="pill ${o}">${t}</span></div><div class="meta">${l(F(e.updatedAt))}${n ? " \xB7 " + l(n.text.slice(0, 70)) : ""}</div></button>`;
        })
        .join("")}</div>`
    : '<p class="empty">No requests yet. When the assistant can\u2019t help, you can send your question to SiteToFit and the replies appear here.</p>';
}
var g = () => s.mine.find((e) => e.id === s.thread);
function V() {
  let e = g();
  if (!e) return '<p class="empty">Loading\u2026</p>';
  let [t, o] = b[e.status] || b.open,
    n = { user: "You", bot: "Assistant", support: y() ? "SiteToFit support" : "Gary \xB7 SiteToFit" };
  return `<button type="button" class="linkbtn" data-hp="tab-req">\u2039 All requests</button>
    <div class="between hp-th"><b>${l(e.subject || "Help request")}</b><span class="pill ${o}">${t}</span></div>
    ${(e.messages || []).map((a) => `<div class="hp-msg ${a.from === "user" ? "me" : a.from === "support" ? "sup" : "bot"}"><small>${n[a.from] || ""} \xB7 ${l(F(a.at))}</small>${a.from === "user" ? `<p>${l(a.text)}</p>` : x(a.text)}</div>`).join("")}
    ${e.status === "solved" ? '<p class="note">Marked as solved. <button type="button" class="linkbtn" data-hp="reopen">Reopen it</button></p>' : `<p class="note">${e.status === "open" ? "SiteToFit has your request and will reply here." : ""} <button type="button" class="linkbtn" data-hp="solved">Mark as solved</button></p>`}`;
}
async function D(e) {
  if (((e = String(e || "").trim()), !(!e || s.busy))) {
    s.msgs.push({ role: "user", text: e }), (s.busy = !0), u();
    try {
      let t = await r.api.call("helpChat", { messages: s.msgs.map((o) => ({ role: o.role, text: o.text })), page: L[r.route] || r.route || "" });
      s.msgs.push({ role: "assistant", text: t.text, handoff: !!t.handoff });
    } catch (t) {
      console.error(t),
        s.msgs.push({
          role: "assistant",
          text:
            t?.message && !/internal/i.test(t.message)
              ? t.message
              : "Sorry, the assistant isn\u2019t available right now. You can still send your question to SiteToFit.",
          handoff: !0,
        });
    }
    (s.busy = !1), u();
  }
}
async function _() {
  let e = (document.getElementById("hp-note")?.value || "").trim();
  if (!s.msgs.length && !e) {
    p("Write what you need help with first.", !0);
    return;
  }
  let t = Date.now(),
    o = s.msgs.map((i) => ({ from: i.role === "user" ? "user" : "bot", text: i.text.slice(0, 4e3), at: t }));
  e && o.push({ from: "user", text: e, at: t });
  let a = ([...s.msgs].reverse().find((i) => i.role === "user")?.text || e).replace(/\s+/g, " ").slice(0, 80);
  try {
    let i = await r.api.add("support", {
      uid: r.user.uid,
      cid: r.cid,
      companyName: r.company?.name || "",
      name: r.profile?.name || "",
      email: r.user.email || "",
      role: r.profile?.role || "",
      roleName: E[r.profile?.role] || "",
      page: L[r.route] || r.route || "",
      subject: a,
      status: "open",
      lastFrom: "user",
      userUnread: !1,
      messages: o,
      createdAt: t,
      updatedAt: t,
    });
    (s.msgs = []), (s.sendForm = !1), (s.view = "thread"), (s.thread = i), u(), p(`Sent to SiteToFit. ${y() ? "Our support team" : "Gary"} will reply here.`);
  } catch (i) {
    console.error(i), p(f(i), !0);
  }
}
async function K(e) {
  let t = g();
  if (((e = String(e || "").trim()), !t || !e)) return;
  let o = Date.now();
  try {
    await r.api.update(`support/${t.id}`, {
      messages: [...(t.messages || []), { from: "user", text: e.slice(0, 2e3), at: o }],
      lastFrom: "user",
      status: "open",
      updatedAt: o,
    }),
      (document.getElementById("hp-reply").value = "");
  } catch (n) {
    console.error(n), p(f(n), !0);
  }
}
async function B(e) {
  let t = g();
  if (t)
    try {
      await r.api.update(`support/${t.id}`, { status: e, updatedAt: Date.now() });
    } catch (o) {
      p(f(o), !0);
    }
}
function X(e) {
  (s.view = "thread"), (s.thread = e), u(), g()?.userUnread && r.api.update(`support/${e}`, { userUnread: !1 }).catch(() => {});
}
function j() {
  (s.open = !0), m() && (s.view = "req"), u(), setTimeout(() => document.getElementById("hp-text")?.focus(), 50);
}
function $() {
  (s.open = !1), u();
}
var Z = { "help-open": () => j() };
document.addEventListener("click", (e) => {
  let t = e.target.closest("[data-hp]");
  if (!t || !t.closest("#helpbox")) return;
  e.preventDefault();
  let o = t.dataset.hp;
  o === "close"
    ? $()
    : o === "tab-chat"
      ? ((s.view = "chat"), u())
      : o === "tab-req"
        ? ((s.view = "req"), (s.thread = null), u())
        : o === "ask"
          ? D(t.dataset.q)
          : o === "send-open"
            ? ((s.sendForm = !0), u(), document.getElementById("hp-note")?.focus())
            : o === "send-cancel"
              ? ((s.sendForm = !1), u())
              : o === "send"
                ? _()
                : o === "open"
                  ? X(t.dataset.id)
                  : o === "solved"
                    ? B("solved")
                    : o === "reopen" && B("open");
});
document.addEventListener(
  "submit",
  (e) => {
    let t = e.target.closest("[data-hp-form]");
    if (t)
      if ((e.preventDefault(), e.stopImmediatePropagation(), t.dataset.hpForm === "ask")) {
        let o = document.getElementById("hp-text"),
          n = o.value;
        (o.value = ""), D(n);
      } else K(document.getElementById("hp-reply").value);
  },
  !0,
);
document.addEventListener("keydown", (e) => {
  if (s.open) {
    if (e.key === "Escape") {
      $();
      return;
    }
    e.key === "Enter" &&
      !e.shiftKey &&
      (e.target.id === "hp-text" || e.target.id === "hp-reply") &&
      (e.preventDefault(), e.target.closest("form").requestSubmit());
  }
});
export {
  r as a,
  l as b,
  te as c,
  oe as d,
  ne as e,
  se as f,
  ae as g,
  re as h,
  ie as i,
  le as j,
  ce as k,
  de as l,
  ue as m,
  E as n,
  pe as o,
  w as p,
  q,
  me as r,
  he as s,
  fe as t,
  G as u,
  p as v,
  ye as w,
  ge as x,
  be as y,
  we as z,
  ve as A,
  xe as B,
  $e as C,
  Se as D,
  Ie as E,
  ke as F,
  Te as G,
  Ee as H,
  qe as I,
  He as J,
  Me as K,
  Be as L,
  O as M,
  R as N,
  Le as O,
  Fe as P,
  Ae as Q,
  De as R,
  x as S,
  m as T,
  U,
  A as V,
  j as W,
  $ as X,
  Z as Y,
  ee as Z,
};
