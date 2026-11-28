// The page a customer opens to read and accept a quote.
// ---------------------------------------------------------------------------------------------------
// Recovered source. The original was lost with a working machine; this was rebuilt from the shipped
// build and behaves identically, but the short names are the old minifier's, not ours. Rename and
// comment as you work on a part. The file name carries a hash other files import by — see build.sh
// before renaming it.
// ---------------------------------------------------------------------------------------------------
import { a as b, b as p, f as h, g as v } from "./chunk-AABZKZ2S.js";
import "./chunk-FSRPMVAS.js";
var n = (s) => String(s ?? "").replace(/[&<>"']/g, (i) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[i]),
  $ = (s) => new Date(s).toLocaleString("en-GB", { day: "numeric", month: "long", year: "numeric", hour: "2-digit", minute: "2-digit" });
async function k(s) {
  let i = document.getElementById("root"),
    l = new URLSearchParams(location.search).get("t") || "",
    t = { doc: null, err: "", mode: "", name: "", agree: !1, reason: "", busy: !1 },
    u = () => (/^#[0-9a-f]{6}$/i.test(t.doc?.co?.brand || "") ? t.doc.co.brand : "#334155"),
    g = () => {
      let e = u(),
        [a, d, c] = [1, 3, 5].map((o) => parseInt(e.slice(o, o + 2), 16));
      return 0.299 * a + 0.587 * d + 0.114 * c > 150 ? "#14181d" : "#ffffff";
    },
    f = (e) => {
      let a = e.co || {};
      return `<header class="qpub-head"><div class="qpub-co">${
        a.logoUrl
          ? `<img class="logo" src="${n(a.logoUrl)}" alt="">`
          : `<span class="logo txt" style="background:${n(u())}">${n(
              (a.name || "?")
                .split(/\s+/)
                .map((d) => d[0])
                .join("")
                .slice(0, 2)
                .toUpperCase(),
            )}</span>`
      }<div><b>${n(a.name)}</b><small>Quote ${n(e.q.no)} for ${n(e.q.clientName)}</small></div></div>
      <button class="btn" type="button" data-pdf>Download PDF</button></header>`;
    },
    q = (e) => {
      let a = e.status === "sent" && e.expiresAt < Date.now();
      return e.status === "accepted"
        ? `<div class="qpub-done ok"><span class="tick" aria-hidden="true">\u2713</span><div><h1>Quote accepted</h1><p>${e.acceptedAt ? `Accepted${e.acceptName ? " by " + n(e.acceptName) : ""} on ${n($(e.acceptedAt))}. ` : ""}${n(e.co.name)} has been told and will be in touch about the next step.</p></div></div>`
        : e.status === "declined"
          ? `<div class="qpub-done"><div><h1>Quote declined</h1><p>${n(e.co.name)} has been told. If you change your mind or would like a different price, contact them${e.co.from?.phone ? " on " + n(e.co.from.phone) : ""}.</p></div></div>`
          : a
            ? `<div class="qpub-done"><div><h1>This quote has expired</h1><p>It was valid until ${n(p(e.q.validUntil))}. Contact ${n(e.co.name)}${e.co.from?.phone ? " on " + n(e.co.from.phone) : ""} for an updated quote.</p></div></div>`
            : t.mode === "decline"
              ? `<div class="qpub-act card stack"><h2>Decline this quote</h2>
      <label class="field" for="qp-reason"><span>Would you like to tell ${n(e.co.name)} why? (optional)</span><textarea id="qp-reason" rows="3" maxlength="600" placeholder="e.g. The price is above my budget">${n(t.reason)}</textarea></label>
      <div class="row"><button class="btn danger" type="button" data-decline ${t.busy ? "disabled" : ""}>Decline the quote</button><button class="linkbtn" type="button" data-mode="">Back</button></div></div>`
              : `<div class="qpub-act card stack"><div class="between"><div><h2>Happy with this quote?</h2><p class="sub">Total <b>${b(e.q.total)}</b>${e.q.validUntil ? ` \xB7 valid until ${n(p(e.q.validUntil))}` : ""}</p></div></div>
      <label class="field" for="qp-name"><span>Your full name</span><input id="qp-name" value="${n(t.name)}" autocomplete="name" maxlength="80"></label>
      <label class="check ctop"><input type="checkbox" id="qp-agree" ${t.agree ? "checked" : ""}> I accept this quote${e.q.terms ? " and its terms &amp; conditions" : ""}</label>
      <button class="btn pri wide big" type="button" data-accept ${t.agree && t.name.trim().length >= 2 && !t.busy ? "" : "disabled"}>Accept the quote</button>
      <button class="linkbtn" type="button" data-mode="decline">I want to decline this quote</button></div>`;
    },
    y = () => {
      if (t.err)
        return `<div class="login"><div class="login-box"><h1 style="font-size:22px">${n(t.err)}</h1><p class="muted">Ask the company to send you the quote again.</p></div></div>`;
      let e = t.doc;
      return e
        ? `<div class="qpub" style="--brand:${u()};--brand-ink:${g()}">${f(e)}${q(e)}<div class="qpaperwrap">${h(e.co, e.q)}</div>
      <p class="note qpub-foot">Sent securely with SiteToFit</p></div>`
        : '<div class="center"><p class="muted">Loading your quote\u2026</p></div>';
    },
    r = () => {
      let e = document.activeElement?.id;
      (i.innerHTML = y()), e && document.getElementById(e)?.focus();
    },
    m = (e) => {
      let a = document.createElement("div");
      (a.className = "toast show bad"), (a.textContent = e), document.body.appendChild(a), setTimeout(() => a.remove(), 3500);
    };
  i.addEventListener("input", (e) => {
    if (e.target.id === "qp-name") {
      t.name = e.target.value;
      let a = i.querySelector("[data-accept]");
      a && (a.disabled = !(t.agree && t.name.trim().length >= 2));
    }
    e.target.id === "qp-reason" && (t.reason = e.target.value);
  }),
    i.addEventListener("change", (e) => {
      e.target.id === "qp-agree" && ((t.agree = e.target.checked), r());
    }),
    i.addEventListener("click", async (e) => {
      let a = e.target.closest("button");
      if (!a) return;
      if ("mode" in a.dataset) {
        (t.mode = a.dataset.mode), r();
        return;
      }
      if ("pdf" in a.dataset) {
        (a.disabled = !0), (a.textContent = "Preparing\u2026");
        try {
          let c = await v(t.doc.co, t.doc.q),
            o = document.createElement("a");
          (o.href = URL.createObjectURL(c)),
            (o.download = `Quote ${t.doc.q.no}.pdf`),
            document.body.appendChild(o),
            o.click(),
            o.remove(),
            setTimeout(() => URL.revokeObjectURL(o.href), 4e3);
        } catch (c) {
          console.error(c), m("The PDF couldn\u2019t be made. Try again.");
        }
        (a.disabled = !1), (a.textContent = "Download PDF");
        return;
      }
      let d = async (c) => {
        (t.busy = !0), r();
        try {
          await s.update(`quoteLinks/${l}`, c), (t.doc = { ...t.doc, ...c });
        } catch (o) {
          console.error(o), m("That didn\u2019t save. Check your internet connection and try again.");
        }
        (t.busy = !1), r(), window.scrollTo(0, 0);
      };
      if ("accept" in a.dataset)
        return d({ status: "accepted", acceptName: t.name.trim().slice(0, 80), acceptedAt: Date.now(), clientDevice: navigator.userAgent.slice(0, 180) });
      if ("decline" in a.dataset)
        return d({ status: "declined", declineReason: t.reason.trim().slice(0, 600), declinedAt: Date.now(), clientDevice: navigator.userAgent.slice(0, 180) });
    }),
    r();
  try {
    let e = l.length >= 32 ? await s.get(`quoteLinks/${l}`) : null;
    !e || !e.q
      ? (t.err = "This quote link isn\u2019t valid any more")
      : ((t.doc = e),
        (t.name = e.q.clientName || ""),
        (document.title = `Quote ${e.q.no} \xB7 ${e.co?.name || ""}`),
        e.status === "sent" && !e.openedAt && e.expiresAt > Date.now() && s.update(`quoteLinks/${l}`, { openedAt: Date.now() }).catch(() => {}));
  } catch {
    t.err = "This quote link isn\u2019t valid any more";
  }
  r();
}
export { k as startQuote };
