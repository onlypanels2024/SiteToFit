// The client app your customers open from their link: their job, photos, payments and requests.
// ---------------------------------------------------------------------------------------------------
// Recovered source. The original was lost with a working machine; this was rebuilt from the shipped
// build and behaves identically, but the short names are the old minifier's, not ours. Rename and
// comment as you work on a part. The file name carries a hash other files import by — see build.sh
// before renaming it.
// ---------------------------------------------------------------------------------------------------
import "./chunk-FSRPMVAS.js";
async function Z(c, u = 1600, p = 0.8) {
  if (!c.type.startsWith("image/") || c.type === "image/svg+xml") return c;
  try {
    let e = await createImageBitmap(c),
      f = Math.min(1, u / Math.max(e.width, e.height)),
      m = document.createElement("canvas");
    (m.width = Math.round(e.width * f)), (m.height = Math.round(e.height * f));
    let y = m.getContext("2d");
    return (
      (y.fillStyle = "#fff"),
      y.fillRect(0, 0, m.width, m.height),
      y.drawImage(e, 0, 0, m.width, m.height),
      await new Promise((k) => m.toBlob((v) => k(v || c), "image/jpeg", p))
    );
  } catch {
    return c;
  }
}
var o = (c) => String(c ?? "").replace(/[&<>"']/g, (u) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[u]),
  q = () => new Date(Date.now() - new Date().getTimezoneOffset() * 6e4).toISOString().slice(0, 10),
  w = (c) => (c ? new Date(c + "T12:00:00").toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long" }) : "Date to be confirmed"),
  M = (c) => (c ? new Date(c).toLocaleDateString("en-GB", { day: "numeric", month: "short" }) : ""),
  $ = (c) =>
    c === "" || c == null ? "" : "\u20AC" + (Math.round(Number(c) * 100) / 100).toLocaleString("en-GB", { minimumFractionDigits: 0, maximumFractionDigits: 2 }),
  ee = (c) => String(c || "").replace(/[^\d+]/g, "");
var C = ["Not working at all", "Not working properly", "Damage", "Something else"],
  te = { fault: "Fault reported", extra: "Booking request", change: "Asked for another day", confirm: "Appointment confirmed", message: "Message" },
  R = { sent: ["Sent", "info"], new: ["Received", "info"], open: ["Being handled", "warn"], done: ["Done", "ok"] },
  ae = {
    home: '<path d="M3 11.5 12 4l9 7.5"/><path d="M5.5 10v9.5h13V10"/>',
    cal: '<rect x="3.5" y="5" width="17" height="15.5" rx="2.5"/><path d="M3.5 10h17M8 3v4M16 3v4"/>',
    req: '<path d="M4 5.5h16v11H9l-5 4z"/>',
    doc: '<path d="M6 3h8l4 4v14H6z"/><path d="M14 3v4h4M9 12h6M9 16h6"/>',
    fault: '<path d="M12 3 2.5 20h19z"/><path d="M12 10v4.5M12 17.5v.5"/>',
    plus: '<circle cx="12" cy="12" r="9"/><path d="M12 8v8M8 12h8"/>',
    msg: '<path d="M4 5.5h16v11H9l-5 4z"/><path d="M8 10h8M8 13h5"/>',
    phone: '<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a1.5 1.5 0 0 1-1.6 1.5A16.5 16.5 0 0 1 3.5 5.6 1.5 1.5 0 0 1 5 4z"/>',
    check: '<path d="m5 12.5 4.5 4.5L19 7.5"/>',
    back: '<path d="M15 5 8 12l7 7"/>',
    pay: '<rect x="2.5" y="5.5" width="19" height="13" rx="2.5"/><path d="M2.5 10h19M6 14.5h3"/>',
  },
  h = (c, u = 22) =>
    `<svg width="${u}" height="${u}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ae[c]}</svg>`;
async function ne(c) {
  let u = document.getElementById("root"),
    p = new URLSearchParams(location.search).get("t") || "",
    e = { d: null, err: "", tab: "home", sheet: null, form: {}, photos: [], busy: !1, sent: null, install: null, hideInstall: !1 };
  try {
    e.hideInstall = localStorage.getItem("ca-install-" + p.slice(0, 8)) === "1";
  } catch {}
  let f = () => (/^#[0-9a-f]{6}$/i.test(e.d?.co?.brand || "") ? e.d.co.brand : "#334155"),
    m = () => {
      let t = f(),
        [a, n, s] = [1, 3, 5].map((l) => parseInt(t.slice(l, l + 2), 16));
      return 0.299 * a + 0.587 * n + 0.114 * s > 150 ? "#14181d" : "#ffffff";
    },
    y = (t) => !!(e.d.confirms || {})[`${t.key}@${t.date}`],
    k = () => (e.d.appts || []).filter((t) => !t.done && (!t.date || t.date >= q())),
    v = () => {
      let t = new Map((e.d.reqs || []).map((n) => [n.id, n]));
      return [...(e.d.outbox || []).filter((n) => !t.has(n.id)).map((n) => ({ ...n, status: "sent" })), ...t.values()]
        .filter((n) => n.kind !== "confirm")
        .sort((n, s) => (s.at || 0) - (n.at || 0));
    },
    B = () => {
      let t = e.d.co || {};
      return `<header class="ca-top"><div class="ca-co">${
        t.logoUrl
          ? `<img src="${o(t.logoUrl)}" alt="">`
          : `<span class="ca-mark">${o(
              (t.name || "?")
                .split(/\s+/)
                .map((a) => a[0])
                .join("")
                .slice(0, 2)
                .toUpperCase(),
            )}</span>`
      }<b>${o(t.name)}</b></div>
      ${t.phone ? `<a class="ca-call" href="tel:${o(ee(t.phone))}" aria-label="Call ${o(t.name)}">${h("phone", 20)}</a>` : ""}</header>`;
    },
    A = (t, a) => {
      let n = y(t);
      return `<div class="ca-appt ${a ? "big" : ""}"><div class="ca-appt-d"><small>${t.kind === "visit" ? "Site visit" : "Appointment"}</small><b>${o(w(t.date))}</b><span>${o(t.title)}</span></div>
      ${t.date ? (n ? `<div class="ca-ok">${h("check", 18)} You confirmed this</div>` : `<div class="ca-row"><button class="ca-btn pri" data-confirm="${o(t.key)}">${h("check", 18)} Confirm</button><button class="ca-btn" data-sheet="change" data-key="${o(t.key)}">Ask for another day</button></div>`) : '<p class="ca-note">We\u2019ll let you know the date soon.</p>'}</div>`;
    },
    j = () => {
      let t = k(),
        a = (e.d.client?.name || "").split(" ")[0],
        n = v()
          .filter((s) => s.reply)
          .slice(0, 2);
      return `<section class="ca-page"><h1>Hi ${o(a || "there")}</h1>${e.d.welcome ? `<p class="ca-lead">${o(e.d.welcome)}</p>` : '<p class="ca-lead">Everything about your job with us, in one place.</p>'}
      ${_()}
      ${t.length ? `<h2>Next appointment</h2>${A(t[0], !0)}` : ""}
      ${(e.d.owed || []).length ? `<button class="ca-owe hot" data-nav="pays"><div><b>${o($((e.d.owed || []).reduce((s, l) => s + (l.left || 0), 0)))} still to pay</b><small>See your payments and receipts</small></div><em>${h("pay", 20)}</em></button>` : ""}
      <h2>What do you need?</h2>
      <div class="ca-actions">
        <button class="ca-act" data-sheet="fault">${h("fault")}<b>Report a fault</b><small>Tell us what\u2019s wrong, add photos</small></button>
        <button class="ca-act" data-sheet="extra">${h("plus")}<b>Book a service</b><small>${
          (e.d.extras || []).length
            ? o(
                e.d.extras
                  .slice(0, 2)
                  .map((s) => s.name)
                  .join(", "),
              ) + (e.d.extras.length > 2 ? "\u2026" : "")
            : "Ask us for anything extra"
        }</small></button>
        <button class="ca-act" data-sheet="message">${h("msg")}<b>Send a message</b><small>Ask us anything</small></button>
      </div>
      ${n.length ? `<h2>Latest replies</h2>${n.map(D).join("")}` : ""}</section>`;
    },
    U = () => {
      let t = k(),
        a = (e.d.appts || []).filter((n) => n.done || (n.date && n.date < q())).reverse();
      return `<section class="ca-page"><h1>Appointments</h1>${t.map((n) => A(n)).join("") || '<p class="ca-empty">No appointments coming up.</p>'}
      ${a.length ? `<h2>Done</h2>${a.map((n) => `<div class="ca-appt past"><div class="ca-appt-d"><b>${o(w(n.date))}</b><span>${o(n.title)}</span></div><span class="ca-pill ok">Done</span></div>`).join("")}` : ""}</section>`;
    },
    D = (t) => {
      let a = R[t.status] || R.new;
      return `<div class="ca-req"><div class="ca-req-h"><span>${o(te[t.kind] || "Request")} \xB7 ${o(M(t.at))}</span><span class="ca-pill ${a[1]}">${a[0]}</span></div><b>${o(t.title)}</b>
      ${t.reply ? `<div class="ca-reply"><small>${o(e.d.co.name)} replied${t.repliedAt ? " \xB7 " + o(M(t.repliedAt)) : ""}</small><p>${o(t.reply)}</p></div>` : ""}</div>`;
    },
    E = () =>
      `<section class="ca-page"><div class="ca-h1row"><h1>Requests</h1><button class="ca-btn small" data-sheet="message">New message</button></div>${v().map(D).join("") || '<p class="ca-empty">Faults you report and services you book show here, with our replies.</p>'}</section>`,
    N = () => {
      let t = e.d.docs || [],
        a = t.filter((l) => l.kind === "photo"),
        n = t.filter((l) => l.kind !== "photo"),
        s = { quote: "Quote", invoice: "Invoice", contract: "Contract" };
      return `<section class="ca-page"><h1>Documents</h1>
      ${n.map((l) => `<a class="ca-doc ${l.action ? "hot" : ""}" href="${o(l.url)}" target="_blank" rel="noopener">${h("doc")}<span><b>${o(l.name)}</b><small>${o(s[l.kind] || "")}${l.sub ? " \xB7 " + o(l.sub) : ""}</small></span>${l.action ? '<span class="ca-pill warn">Open to answer</span>' : ""}</a>`).join("") || '<p class="ca-empty">Your quotes, invoices and contracts will show here.</p>'}
      ${a.length ? `<h2>Photos of your finished job</h2><div class="ca-photos">${a.map((l) => `<a href="${o(l.url)}" target="_blank" rel="noopener"><img src="${o(l.url)}" alt="${o(l.name)}" loading="lazy"></a>`).join("")}</div>` : ""}</section>`;
    },
    O = { card: "Card", cash: "Cash", transfer: "Bank transfer" },
    W = () => {
      let t = e.d.pays || [],
        a = e.d.owed || [],
        n = t.reduce((s, l) => s + (l.amount || 0), 0);
      return `<section class="ca-page"><h1>Payments</h1>
      ${a.length ? `<h2>Still to pay</h2>${a.map((s) => `<div class="ca-owe"><div><b>${o(s.what)}</b><small>${o($(s.paid))} paid of ${o($(s.total))}</small></div><em>${o($(s.left))}</em></div>`).join("")}` : ""}
      ${
        t.length
          ? `<h2>What you have paid${n ? ` \xB7 ${o($(n))}` : ""}</h2>${t
              .map(
                (
                  s,
                ) => `<div class="ca-pay"><div><b>${o($(s.amount))}</b><small>${o(M(s.at))} \xB7 ${o(O[s.method] || "")}${s.what ? " \xB7 " + o(s.what) : ""}</small></div>
        ${s.url ? `<a class="ca-btn small" href="${o(s.url)}" target="_blank" rel="noopener">Receipt</a>` : `<span class="ca-pill ok">Receipt ${o(s.no)}</span>`}</div>`,
              )
              .join("")}`
          : '<p class="ca-empty">Payments you make will show here, each with its receipt.</p>'
      }
    </section>`;
    },
    P = () => {
      let t = v().filter((s) => s.reply && s.status !== "done").length,
        a = (s, l, i) =>
          `<button class="${e.tab === s ? "on" : ""}" data-nav="${s}" ${e.tab === s ? 'aria-current="page"' : ""}>${h(i)}<span>${l}</span>${s === "reqs" && t ? `<i>${t}</i>` : ""}</button>`,
        n = (e.d.pays || []).length || (e.d.owed || []).length;
      return `<nav class="ca-nav ${n ? "five" : ""}" aria-label="App menu">${a("home", "Home", "home")}${a("appts", "Appointments", "cal")}${a("reqs", "Requests", "req")}${n ? a("pays", "Payments", "pay") : ""}${a("docs", "Documents", "doc")}</nav>`;
    },
    H = /iphone|ipad|ipod/i.test(navigator.userAgent),
    z = window.matchMedia?.("(display-mode: standalone)").matches || navigator.standalone,
    _ = () =>
      z || e.hideInstall
        ? ""
        : `<div class="ca-install"><div><b>Add this app to your home screen</b><p>${e.install ? "One tap, and it opens like any other app." : H ? "Tap the Share button, then \u201CAdd to Home Screen\u201D." : "Open your browser menu (\u22EE), then \u201CAdd to Home screen\u201D or \u201CInstall app\u201D."}</p></div>
      <div class="ca-row">${e.install ? '<button class="ca-btn pri small" data-install>Install</button>' : ""}<button class="ca-btn small" data-hideinstall>Not now</button></div></div>`,
    F = () => {
      let t = e.sheet;
      if (!t) return "";
      let a = e.form,
        n = (e.d.appts || []).filter((l) => l.kind === "job"),
        s = "";
      if (
        (t === "fault" &&
          (s = `<h2>Report a fault</h2>
      <label class="ca-f"><span>What\u2019s the problem?</span><select id="ca-ftype">${(e.d.faultTypes?.length ? e.d.faultTypes : C).map((l) => `<option ${a.type === l ? "selected" : ""}>${o(l)}</option>`).join("")}</select></label>
      ${n.length > 1 ? `<label class="ca-f"><span>Which job is it about?</span><select id="ca-fjob">${n.map((l) => `<option value="${o(l.key)}" ${a.job === l.key ? "selected" : ""}>${o(l.title)}${l.date ? " \xB7 " + o(M(new Date(l.date + "T12:00").getTime())) : ""}</option>`).join("")}</select></label>` : ""}
      <label class="ca-f"><span>Tell us more</span><textarea id="ca-text" rows="4" maxlength="2000" placeholder="What happened, and since when?">${o(a.text || "")}</textarea></label>
      ${T()}`),
        t === "extra")
      ) {
        let l = e.d.extras || [];
        s = `<h2>Book a service</h2>${l.length ? `<div class="ca-extras" role="radiogroup" aria-label="Services">${l.map((i, r) => `<button type="button" role="radio" aria-checked="${a.extra === r}" class="ca-extra ${a.extra === r ? "on" : ""}" data-extra="${r}"><span><b>${o(i.name)}</b>${i.desc ? `<small>${o(i.desc)}</small>` : ""}</span>${i.price !== "" && i.price != null ? `<em>from ${o($(i.price))}</em>` : ""}</button>`).join("")}<button type="button" role="radio" aria-checked="${a.extra === -1}" class="ca-extra ${a.extra === -1 ? "on" : ""}" data-extra="-1"><span><b>Something else</b><small>Tell us below</small></span></button></div>` : ""}
        <label class="ca-f"><span>When would suit you?</span><input id="ca-pref" value="${o(a.pref || "")}" maxlength="120" placeholder="e.g. Any weekday morning next week"></label>
        <label class="ca-f"><span>Anything we should know? ${l.length ? "(optional)" : ""}</span><textarea id="ca-text" rows="3" maxlength="2000">${o(a.text || "")}</textarea></label>`;
      }
      if (t === "change") {
        let l = (e.d.appts || []).find((i) => i.key === a.key);
        s = `<h2>Ask for another day</h2>${l ? `<p class="ca-lead">${o(l.title)} \xB7 ${o(w(l.date))}</p>` : ""}
        <label class="ca-f"><span>Which days suit you better?</span><input id="ca-pref" value="${o(a.pref || "")}" maxlength="120" placeholder="e.g. Tuesday or Wednesday afternoon"></label>
        <label class="ca-f"><span>Anything else? (optional)</span><textarea id="ca-text" rows="3" maxlength="2000">${o(a.text || "")}</textarea></label>`;
      }
      return (
        t === "message" &&
          (s = `<h2>Send a message</h2><label class="ca-f"><span>Your message</span><textarea id="ca-text" rows="5" maxlength="2000">${o(a.text || "")}</textarea></label>${T()}`),
        `<div class="ca-sheet" role="dialog" aria-modal="true" aria-label="${o(t)}"><div class="ca-sheet-in"><button class="ca-back" data-close>${h("back", 20)} Back</button>${s}
      <button class="ca-btn pri wide" data-submit ${e.busy ? "disabled" : ""}>${e.busy ? "Sending\u2026" : "Send"}</button>
      <p class="ca-note">${o(e.d.co.name)} gets this straight away and replies here.</p></div></div>`
      );
    },
    T =
      () => `<div class="ca-f"><span>Photos (optional, up to 4)</span><div class="ca-pics">${e.photos.map((t, a) => `<div class="ca-pic"><img src="${t.preview}" alt="Photo ${a + 1}"><button type="button" data-unpic="${a}" aria-label="Remove photo ${a + 1}">\xD7</button></div>`).join("")}
    ${e.photos.length < 4 ? `<label class="ca-pic add">${h("plus")}<span>Add photo</span><input type="file" id="ca-files" accept="image/*" multiple hidden></label>` : ""}</div></div>`,
    Y = () =>
      `<div class="ca-sheet"><div class="ca-sheet-in ca-sent"><span class="ca-tick">${h("check", 34)}</span><h2>${o(e.sent)}</h2><p class="ca-lead">${o(e.d.co.name)} has it and will reply in the app.</p><button class="ca-btn pri wide" data-close>Done</button></div></div>`,
    G = () => {
      if (e.err) return `<div class="ca-err"><h1>${o(e.err)}</h1><p>Ask the company to send you a new link.</p></div>`;
      if (!e.d) return '<div class="ca-err"><p>Opening your app\u2026</p></div>';
      let t = e.sheet || e.sent ? "" : ({ home: j, appts: U, reqs: E, docs: N, pays: W }[e.tab] || j)(),
        a = `--brand:${f()};--brand-ink:${m()}`;
      return e.sent || e.sheet
        ? `<div class="ca solo" style="${a}">${e.sent ? Y() : F()}</div>`
        : `<div class="ca" style="${a}">${B()}<main>${t}</main>${P()}</div>`;
    },
    d = () => {
      let t = document.activeElement?.id,
        a = window.scrollY;
      (u.innerHTML = G()), t && document.getElementById(t)?.focus(), e.sheet || window.scrollTo(0, a);
    },
    x = () => {
      for (let [t, a] of [
        ["ca-ftype", "type"],
        ["ca-fjob", "job"],
        ["ca-text", "text"],
        ["ca-pref", "pref"],
      ]) {
        let n = document.getElementById(t);
        n && (e.form[a] = n.value);
      }
    },
    g = (t) => {
      let a = document.createElement("div");
      (a.className = "toast show bad"), (a.textContent = t), document.body.appendChild(a), setTimeout(() => a.remove(), 3500);
    };
  async function K() {
    x();
    let t = e.form,
      a = e.sheet,
      n = e.d,
      s = (t.text || "").trim(),
      l = "",
      i = null;
    if (a === "fault") {
      l = t.type || C[0];
      let r = (n.appts || []).find((b) => b.key === (t.job || (n.appts || []).find((S) => S.kind === "job")?.key));
      r && (l += ` \xB7 ${r.title}`);
    }
    if (a === "extra") {
      let r = n.extras || [];
      if (r.length && t.extra === void 0) return g("Choose a service first.");
      if (t.extra >= 0 && r[t.extra]) (i = { name: r[t.extra].name, price: r[t.extra].price ?? "" }), (l = i.name);
      else {
        if (!s) return g("Tell us what you\u2019d like to book.");
        l = "Something else";
      }
    }
    if (a === "change") {
      let r = (n.appts || []).find((b) => b.key === t.key);
      if (((l = r ? `${r.title} \xB7 ${w(r.date)}` : "Change of date"), !(t.pref || "").trim() && !s)) return g("Tell us which days suit you.");
    }
    if (a === "message") {
      if (!s && !e.photos.length) return g("Write your message first.");
      l =
        s
          .split(
            `
`,
          )[0]
          .slice(0, 80) || "Photo";
    }
    (e.busy = !0), d();
    try {
      let r = [];
      for (let Q of e.photos) {
        let X = `clientUploads/${p}/${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}.jpg`;
        r.push(await c.upload(X, Q.blob));
      }
      let b = {
          token: p,
          cid: n.cid,
          clientId: n.clientId,
          clientName: n.client?.name || "",
          kind: a,
          title: l.slice(0, 120),
          text: s.slice(0, 2e3),
          preferred: (t.pref || "").trim().slice(0, 120),
          photos: r,
          apptKey: t.key || t.job || "",
          extra: i,
          status: "new",
          createdAt: Date.now(),
        },
        S = await c.add("clientRequests", b),
        L = [...(n.outbox || []), { id: S, kind: a, title: b.title, at: b.createdAt }].slice(-50);
      await c.update(`clientLinks/${p}`, { outbox: L }).catch(() => {}),
        (e.d = { ...e.d, outbox: L }),
        (e.sent = { fault: "Fault reported", extra: "Booking request sent", change: "Request sent", message: "Message sent" }[a]),
        (e.sheet = null),
        (e.form = {}),
        (e.photos = []);
    } catch (r) {
      console.error(r), g("That didn\u2019t send. Check your internet connection and try again.");
    }
    (e.busy = !1), d();
  }
  async function V(t) {
    let a = (e.d.appts || []).find((s) => s.key === t);
    if (!a) return;
    let n = { ...(e.d.confirms || {}), [`${a.key}@${a.date}`]: Date.now() };
    try {
      await c.update(`clientLinks/${p}`, { confirms: n }),
        (e.d = { ...e.d, confirms: n }),
        d(),
        c
          .add("clientRequests", {
            token: p,
            cid: e.d.cid,
            clientId: e.d.clientId,
            clientName: e.d.client?.name || "",
            kind: "confirm",
            title: `${a.title} \xB7 ${w(a.date)}`,
            text: "",
            preferred: "",
            photos: [],
            apptKey: a.key,
            extra: null,
            status: "new",
            createdAt: Date.now(),
          })
          .catch(() => {});
    } catch (s) {
      console.error(s), g("That didn\u2019t save. Check your internet connection and try again.");
    }
  }
  if (
    (u.addEventListener("click", async (t) => {
      let a = t.target.closest("button");
      if (!a) return;
      let n = a.dataset;
      if (n.nav) {
        (e.tab = n.nav), d(), window.scrollTo(0, 0);
        return;
      }
      if (n.sheet) {
        (e.sheet = n.sheet), (e.form = n.key ? { key: n.key } : {}), (e.photos = []), d(), window.scrollTo(0, 0);
        return;
      }
      if ("close" in n) {
        (e.sheet = null), (e.sent = null), d();
        return;
      }
      if ("confirm" in n) return V(n.confirm);
      if ("extra" in n) {
        x(), (e.form.extra = Number(n.extra)), d();
        return;
      }
      if ("unpic" in n) {
        x(), e.photos.splice(Number(n.unpic), 1), d();
        return;
      }
      if ("submit" in n) return K();
      if ("install" in n && e.install) {
        e.install.prompt(), (e.install = null), d();
        return;
      }
      if ("hideinstall" in n) {
        e.hideInstall = !0;
        try {
          localStorage.setItem("ca-install-" + p.slice(0, 8), "1");
        } catch {}
        d();
      }
    }),
    u.addEventListener("change", async (t) => {
      if (t.target.id === "ca-files") {
        x();
        for (let a of [...t.target.files].slice(0, 4 - e.photos.length)) {
          let n = await Z(a, 1600, 0.8);
          e.photos.push({ blob: n, preview: URL.createObjectURL(n) });
        }
        d();
      }
    }),
    window.addEventListener("beforeinstallprompt", (t) => {
      t.preventDefault(), (e.install = t), e.d && d();
    }),
    d(),
    p.length < 32)
  ) {
    (e.err = "This link isn\u2019t valid"), d();
    return;
  }
  let I = !0;
  c.watchDoc(
    `clientLinks/${p}`,
    (t) => {
      if (!t || !t.active) {
        (e.err = t ? "This app has been turned off" : "This link isn\u2019t valid"), (e.d = null), d();
        return;
      }
      (e.d = t), I && ((I = !1), J(t), c.update(`clientLinks/${p}`, { seenAt: Date.now() }).catch(() => {})), e.sheet || d();
    },
    () => {
      (e.err = "This link isn\u2019t valid"), d();
    },
  );
  function J(t) {
    let a = t.co || {};
    document.title = a.name || "My app";
    let n = (s, l) => {
      let i = document.createElement("meta");
      (i.name = s), (i.content = l), document.head.appendChild(i);
    };
    if ((n("theme-color", f()), n("apple-mobile-web-app-capable", "yes"), n("apple-mobile-web-app-title", (a.name || "My app").slice(0, 20)), a.logoUrl)) {
      let s = document.createElement("link");
      (s.rel = "apple-touch-icon"), (s.href = a.logoUrl), document.head.appendChild(s);
    }
    try {
      let s = a.logoUrl ? [{ src: a.logoUrl, sizes: "512x512", type: "image/png", purpose: "any" }] : [],
        l = {
          name: a.name || "My app",
          short_name: (a.name || "My app").slice(0, 12),
          start_url: location.href,
          scope: location.origin + "/my/",
          display: "standalone",
          background_color: "#f4f5f7",
          theme_color: f(),
          icons: s,
        },
        i = document.createElement("link");
      (i.rel = "manifest"), (i.href = URL.createObjectURL(new Blob([JSON.stringify(l)], { type: "application/manifest+json" }))), document.head.appendChild(i);
    } catch {}
  }
}
export { ne as startClientApp };
