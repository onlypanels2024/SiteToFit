// The public "Ask us" page: the company's own assistant that answers and books site visits.
// ---------------------------------------------------------------------------------------------------
// Recovered source. The original was lost with a working machine; this was rebuilt from the shipped
// build and behaves identically, but the short names are the old minifier's, not ours. Rename and
// comment as you work on a part. The file name carries a hash other files import by — see build.sh
// before renaming it.
// ---------------------------------------------------------------------------------------------------
import "./chunk-FSRPMVAS.js";
var a = (s) => String(s ?? "").replace(/[&<>"']/g, (n) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[n]),
  b = (s) => (s ? new Date(s + "T12:00:00").toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long" }) : ""),
  p = (s) => String(s || "").replace(/[^\d+]/g, ""),
  v = (s) => {
    let n = p(s).replace(/^\+/, "");
    return n.length === 8 && (n = "356" + n), `https://wa.me/${n}`;
  },
  f = {
    send: '<path d="M4 12 20 4l-6 16-2.5-6.5z"/>',
    phone: '<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a1.5 1.5 0 0 1-1.6 1.5A16.5 16.5 0 0 1 3.5 5.6 1.5 1.5 0 0 1 5 4z"/>',
    wa: '<path d="M12 3a9 9 0 0 0-7.7 13.6L3 21l4.5-1.2A9 9 0 1 0 12 3z"/><path d="M8.5 9.5c0 3 2.5 5.5 5.5 5.5"/>',
    check: '<path d="m5 12.5 4.5 4.5L19 7.5"/>',
    cal: '<rect x="3.5" y="5" width="17" height="15.5" rx="2.5"/><path d="M3.5 10h17M8 3v4M16 3v4"/>',
  },
  u = (s, n = 20) =>
    `<svg width="${n}" height="${n}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${f[s]}</svg>`,
  y = () => {
    let s = new Uint8Array(16);
    return crypto.getRandomValues(s), [...s].map((n) => n.toString(16).padStart(2, "0")).join("");
  };
async function $(s) {
  let n = document.getElementById("root"),
    d = new URLSearchParams(location.search).get("c") || "",
    t = { d: null, err: "", msgs: [], busy: !1, booked: null, chatId: "", sent: 0 };
  try {
    t.chatId = sessionStorage.getItem("stf-ask-" + d.slice(0, 8)) || "";
  } catch {}
  if (!t.chatId) {
    t.chatId = y();
    try {
      sessionStorage.setItem("stf-ask-" + d.slice(0, 8), t.chatId);
    } catch {}
  }
  let k = () => (/^#[0-9a-f]{6}$/i.test(t.d?.co?.brand || "") ? t.d.co.brand : "#334155"),
    g = () => {
      let e = k(),
        [o, i, l] = [1, 3, 5].map((h) => parseInt(e.slice(h, h + 2), 16));
      return 0.299 * o + 0.587 * i + 0.114 * l > 150 ? "#14181d" : "#ffffff";
    };
  function r() {
    if (t.err) {
      n.innerHTML = `<div class="ak-wrap"><div class="ak-card"><h1>${a(t.err)}</h1><p class="ak-sub">Check the link, or call the company directly.</p></div></div>`;
      return;
    }
    if (!t.d) {
      n.innerHTML = '<div class="ak-wrap"><p class="ak-sub">Loading\u2026</p></div>';
      return;
    }
    let e = t.d.co || {};
    document.documentElement.style.setProperty("--ak-brand", k()),
      document.documentElement.style.setProperty("--ak-ink", g()),
      (document.title = `${e.name || "Ask us"} \xB7 ask a question`);
    let o = t.msgs
        .map(
          (c) =>
            `<div class="ak-msg ${c.role}">${c.role === "assistant" && e.logoUrl ? `<img class="ak-av" src="${a(e.logoUrl)}" alt="">` : ""}<div class="ak-txt">${a(c.text).replace(/\n/g, "<br>")}</div></div>`,
        )
        .join(""),
      i = (t.d.bot?.starters || []).slice(0, 4);
    n.innerHTML = `<div class="ak-wrap">
      <header class="ak-top">
        ${e.logoUrl ? `<img class="ak-logo" src="${a(e.logoUrl)}" alt="">` : `<span class="ak-mark">${a((e.name || "?").slice(0, 2).toUpperCase())}</span>`}
        <div><b>${a(e.name || "")}</b><small>${a(t.d.bot?.tagline || "Ask us anything")}</small></div>
        <div class="ak-ways">
          ${e.whatsapp ? `<a class="ak-ic" href="${a(v(e.whatsapp))}" target="_blank" rel="noopener" aria-label="WhatsApp">${u("wa")}</a>` : ""}
          ${e.phone ? `<a class="ak-ic" href="tel:${a(p(e.phone))}" aria-label="Call">${u("phone")}</a>` : ""}
        </div>
      </header>

      <main class="ak-chat" id="ak-chat">
        ${o}
        ${t.busy ? '<div class="ak-msg assistant"><div class="ak-txt ak-dots"><i></i><i></i><i></i></div></div>' : ""}
        ${
          t.booked
            ? `<div class="ak-booked">${u("check", 26)}<div><b>${t.booked.visit ? "Your visit is booked" : "Thanks \u2014 we have your details"}</b>
          <small>${t.booked.visit ? a(b(t.booked.date)) + (t.booked.time ? ", " + a(t.booked.time) : "") : ""}${t.booked.visit ? "<br>" : ""}${a(e.name || "")} will be in touch${e.phone ? " on " + a(e.phone) : ""}.</small></div></div>`
            : ""
        }
      </main>

      ${i.length && t.msgs.length <= 1 ? `<div class="ak-starts">${i.map((c) => `<button class="ak-start" data-send="${a(c)}">${a(c)}</button>`).join("")}</div>` : ""}

      <form class="ak-bar" id="ak-form" autocomplete="off">
        <input id="ak-in" placeholder="Type your question\u2026" maxlength="500" ${t.busy ? "disabled" : ""} aria-label="Your message">
        <button type="submit" aria-label="Send" ${t.busy ? "disabled" : ""}>${u("send", 22)}</button>
      </form>
      <p class="ak-foot">You\u2019re chatting with ${a(e.name || "the company")}\u2019s assistant. It can book a visit for you; a person reads every message.</p>
    </div>`;
    let l = document.getElementById("ak-chat");
    l && (l.scrollTop = l.scrollHeight);
    let h = document.getElementById("ak-in");
    h && !t.busy && t.msgs.length && h.focus();
  }
  async function m(e) {
    let o = String(e || "").trim();
    if (!(!o || t.busy)) {
      if (t.sent > 40) {
        t.msgs.push({ role: "assistant", text: "We\u2019ve talked quite a bit here. Call or WhatsApp us and we\u2019ll carry on properly." }), r();
        return;
      }
      t.sent++, t.msgs.push({ role: "user", text: o }), (t.busy = !0), r();
      try {
        let i = await s.call("askChat", { token: d, chatId: t.chatId, messages: t.msgs.slice(-20).map((l) => ({ role: l.role, text: l.text })) });
        (t.busy = !1), i?.reply && t.msgs.push({ role: "assistant", text: i.reply }), i?.booked && (t.booked = i.booked);
      } catch {
        (t.busy = !1), t.msgs.push({ role: "assistant", text: "Sorry \u2014 that didn\u2019t go through. Try again, or call us." });
      }
      r();
    }
  }
  if (
    (document.addEventListener("submit", (e) => {
      if (e.target.id !== "ak-form") return;
      e.preventDefault();
      let o = document.getElementById("ak-in"),
        i = o.value;
      (o.value = ""), m(i);
    }),
    document.addEventListener("click", (e) => {
      let o = e.target.closest("[data-send]");
      o && m(o.dataset.send);
    }),
    !d)
  ) {
    (t.err = "This link is missing its code."), r();
    return;
  }
  r(),
    s.watchDoc(
      `askLinks/${d}`,
      (e) => {
        if (!e || e.active === !1) {
          (t.err = e ? "This assistant has been switched off." : "This link isn\u2019t working any more."), r();
          return;
        }
        let o = !t.d;
        (t.d = e),
          o && t.msgs.push({ role: "assistant", text: e.bot?.greeting || `Hello! You\u2019ve reached ${e.co?.name || "us"}. What can we help you with?` }),
          r();
      },
      () => {
        (t.err = "This link isn\u2019t working any more."), r();
      },
    );
}
export { $ as startAsk };
