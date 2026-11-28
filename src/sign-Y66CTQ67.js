// The page a customer opens to sign a contract.
// ---------------------------------------------------------------------------------------------------
// Recovered source. The original was lost with a working machine; this was rebuilt from the shipped
// build and behaves identically, but the short names are the old minifier's, not ours. Rename and
// comment as you work on a part. The file name carries a hash other files import by — see build.sh
// before renaming it.
// ---------------------------------------------------------------------------------------------------
import "./chunk-FSRPMVAS.js";
var i = (s) => String(s ?? "").replace(/[&<>"']/g, (o) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[o]),
  h = (s) => (s ? new Date(s + "T12:00:00").toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" }) : ""),
  m = (s) => new Date(s).toLocaleString("en-GB", { day: "numeric", month: "long", year: "numeric", hour: "2-digit", minute: "2-digit" }),
  y = (s) =>
    i(s)
      .split(/\n{2,}/)
      .map((o) => `<p>${o.replace(/\n/g, "<br>")}</p>`)
      .join("");
async function $(s) {
  let o = document.getElementById("root"),
    d = new URLSearchParams(location.search).get("t") || "",
    n = { tab: "contract", agree: {}, strokes: [], doc: null, err: "" },
    b = () => {
      let t = n.doc;
      if (n.err)
        return `<div class="login"><div class="login-box"><h1 style="font-size:22px">${i(n.err)}</h1><p class="muted">If you still need to sign, ask the company to send you a new link.</p></div></div>`;
      if (!t) return '<div class="center"><p class="muted">Loading your contract\u2026</p></div>';
      let e = t.logoUrl
        ? `<img class="logo" src="${i(t.logoUrl)}" alt="">`
        : `<span class="logo txt" style="background:${i(t.brand)}">${i(
            (t.companyName || "?")
              .split(/\s+/)
              .map((c) => c[0])
              .join("")
              .slice(0, 2)
              .toUpperCase(),
          )}</span>`;
      if (t.status === "client_signed")
        return `<div class="signpage"><div class="clogo">${e}<div><b>${i(t.companyName)}</b></div></div><div class="cdone"><span class="tick" aria-hidden="true">\u2713</span><h1>Thank you, you\u2019ve signed</h1><p class="sub">Signed ${i(m(t.clientSignedAt))}. ${i(t.companyName)} will countersign and email you the signed contract as a PDF.</p></div></div>`;
      let a = t.policy;
      return `<div class="signpage">
      <div class="clogo">${e}<div><b>${i(t.companyName)}</b><small>Please read before signing</small></div></div>
      <div class="ctabs"><button type="button" data-t="contract" aria-pressed="${n.tab !== "policy"}">Contract</button><button type="button" data-t="policy" aria-pressed="${n.tab === "policy"}">Company policy</button></div>
      <div class="cdoc tall">${n.tab === "policy" ? `<div class="cdoc-title">Company policy</div><p class="meta">Version ${i(a.version)} \xB7 ${i(h(a.date))}</p>${y(a.text)}` : `<div class="cdoc-title">Contract</div>${y(t.contractText)}`}</div>
      <label class="check ctop"><input type="checkbox" data-a="contract" ${n.agree.contract ? "checked" : ""}> I have read and agree to the contract</label>
      <label class="check ctop"><input type="checkbox" data-a="policy" ${n.agree.policy ? "checked" : ""}> I have read and accept the company policy (version ${i(a.version)}, ${i(h(a.date))})</label>
      <div class="card stack" style="gap:10px"><div class="between"><b>Your signature</b><button class="btn small" type="button" data-clear>Clear</button></div>
        <canvas class="sigpad" id="spad" width="680" height="300" aria-label="Your signature box"></canvas>
        <div class="grid2 signer"><div><small>Full name &amp; surname</small><b>${i(t.clientName)}</b></div><div><small>ID card no.</small><b>${i(t.idCard)}</b></div></div></div>
      <p class="note">By signing you agree to the contract and company policy above. The date and time are recorded on the signed contract.</p>
      <button class="btn pri wide big" data-sign ${n.agree.contract && n.agree.policy ? "" : "disabled"}>Sign the contract</button>
      <p class="note" style="text-align:center">This link works until ${i(m(t.expiresAt))}.</p></div>`;
    },
    g = () => {
      let t = document.getElementById("spad");
      if (!t) return;
      let e = t.getContext("2d");
      (e.lineWidth = 4.5), (e.lineCap = "round"), (e.lineJoin = "round"), (e.strokeStyle = "#1a1530"), e.clearRect(0, 0, t.width, t.height);
      for (let a of n.strokes)
        e.beginPath(), a.forEach(([c, v], f) => (f ? e.lineTo(c, v) : e.moveTo(c, v))), a.length === 1 && e.lineTo(a[0][0] + 0.1, a[0][1]), e.stroke();
    },
    r = () => {
      (o.innerHTML = b()), g();
    },
    l = null,
    p = (t, e) => {
      let a = t.getBoundingClientRect();
      return [((e.clientX - a.left) / a.width) * t.width, ((e.clientY - a.top) / a.height) * t.height];
    };
  o.addEventListener("pointerdown", (t) => {
    let e = t.target.closest("#spad");
    e && (t.preventDefault(), e.setPointerCapture?.(t.pointerId), (l = [p(e, t)]), n.strokes.push(l), g());
  }),
    o.addEventListener(
      "pointermove",
      (t) => {
        l && (t.preventDefault(), l.push(p(document.getElementById("spad"), t)), g());
      },
      { passive: !1 },
    ),
    addEventListener("pointerup", () => {
      l = null;
    }),
    o.addEventListener("change", (t) => {
      t.target.dataset.a && ((n.agree[t.target.dataset.a] = t.target.checked), r());
    }),
    o.addEventListener("click", async (t) => {
      let e = t.target.closest("button");
      if (e) {
        if (e.dataset.t) {
          (n.tab = e.dataset.t), r();
          return;
        }
        if ("clear" in e.dataset) {
          (n.strokes = []), g();
          return;
        }
        if ("sign" in e.dataset) {
          if (n.strokes.reduce((a, c) => a + c.length, 0) < 8) {
            u("Please sign inside the box first.");
            return;
          }
          (e.disabled = !0), (e.textContent = "Saving\u2026");
          try {
            let a = document.getElementById("spad").toDataURL("image/png"),
              c = Date.now();
            await s.update(`signing/${d}`, {
              status: "client_signed",
              clientSig: a,
              clientSignedAt: c,
              agreeContract: !0,
              agreePolicy: !0,
              clientDevice: navigator.userAgent.slice(0, 180),
            }),
              (n.doc = { ...n.doc, status: "client_signed", clientSignedAt: c }),
              r();
          } catch (a) {
            console.error(a),
              (e.disabled = !1),
              (e.textContent = "Sign the contract"),
              u("That didn\u2019t save. Check your internet connection and try again.");
          }
        }
      }
    });
  let u = (t) => {
    let e = document.createElement("div");
    (e.className = "toast show bad"), (e.textContent = t), document.body.appendChild(e), setTimeout(() => e.remove(), 3500);
  };
  r();
  try {
    let t = d.length >= 32 ? await s.get(`signing/${d}`) : null;
    t
      ? t.status === "sent" && t.expiresAt < Date.now()
        ? (n.err = "This signing link has expired")
        : ((n.doc = t), t.status === "sent" && !t.openedAt && s.update(`signing/${d}`, { openedAt: Date.now() }).catch(() => {}))
      : (n.err = "This signing link isn\u2019t valid any more");
  } catch {
    n.err = "This signing link isn\u2019t valid any more";
  }
  r();
}
export { $ as startSign };
