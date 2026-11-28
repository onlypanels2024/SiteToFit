// Quotes, invoices and receipts on paper: the printable layout, the numbers, and the PDF.
// ---------------------------------------------------------------------------------------------------
// Recovered source. The original was lost with a working machine; this was rebuilt from the shipped
// build and behaves identically, but the short names are the old minifier's, not ours. Rename and
// comment as you work on a part. The file name carries a hash other files import by — see build.sh
// before renaming it.
// ---------------------------------------------------------------------------------------------------
var l = (n) => String(n ?? "").replace(/[&<>"']/g, (t) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[t]),
  I = (n) => Math.round((Number(n) || 0) * 100) / 100,
  u = (n) => "\u20AC" + I(n).toLocaleString("en-GB", { minimumFractionDigits: 2, maximumFractionDigits: 2 }),
  M = (n) => (n ? new Date(n + "T12:00:00").toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" }) : ""),
  S = (n) => {
    let t = Number(n) || 0;
    return String(Math.round(t * 1e3) / 1e3);
  },
  P = (n) => I((Number(n.qty) || 0) * (Number(n.rate) || 0)),
  G = (n) => (n.lines || []).filter((t) => String(t.name || "").trim() || String(t.desc || "").trim() || P(t));
function W(n) {
  let t = I(G(n).reduce((e, x) => e + P(x), 0)),
    c = Number(n.discount) || 0,
    i = I(Math.min(t, Math.max(0, n.discType === "pct" ? (t * c) / 100 : c))),
    d = I(t - i),
    f = Number(n.vatRate) || 0,
    B = f > 0 ? I(d - d / (1 + f / 100)) : 0;
  return { sub: t, disc: i, total: d, vat: B, rate: f };
}
function _(n, t) {
  let c = n && n.deposit;
  if (!c || !c.want) return 0;
  let i = typeof t == "number" ? t : W(n).total,
    d = Number(c.value) || 0,
    f = c.type === "eur" ? d : (i * d) / 100;
  return Math.round(Math.min(i, Math.max(0, f)) * 100) / 100;
}
var q = (n) =>
    (n || "?")
      .split(/\s+/)
      .map((t) => t[0])
      .join("")
      .slice(0, 2)
      .toUpperCase(),
  E = (n) => l(n).replace(/\n/g, "<br>");
function it(n, t, c = {}) {
  let i = W(t),
    d = n.from || {},
    f = _(t, i.total),
    B = (t.fields || []).filter((p) => String(p.value ?? "").trim()),
    e = G(t),
    x = c.title || "Quote";
  return `<article class="qpaper" aria-label="${l(x)} ${l(t.no || "")}">
  <header class="qp-top">
    <div class="qp-from">${n.logoUrl ? `<img class="qp-logo" src="${l(n.logoUrl)}" alt="">` : `<span class="qp-logo txt" style="background:${l(n.brand || "#334155")}">${l(q(n.name))}</span>`}
      <b>${l(d.legalName || n.name)}</b>${[d.address, d.phone, d.email, d.vatNo ? "VAT No. " + d.vatNo : ""]
        .filter(Boolean)
        .map((p) => `<span>${l(p)}</span>`)
        .join("")}</div>
    <div class="qp-title"><h2>${l(x.toUpperCase())}</h2><span># ${l(t.no || "Not numbered yet")}</span>${c.ribbon ? `<span class="qp-ribbon ${l(c.ribbon[1] || "")}">${l(c.ribbon[0])}</span>` : ""}</div>
  </header>
  <div class="qp-meta">
    <div class="qp-to"><small>Bill to</small><b>${l(t.clientName || "\u2014")}</b>${[t.address, t.phone, t.clientEmail]
      .filter(Boolean)
      .map((p) => `<span>${l(p)}</span>`)
      .join("")}</div>
    <dl class="qp-dates"><div><dt>${l(x)} date</dt><dd>${l(M(t.date))}</dd></div>${t.validUntil ? `<div><dt>Valid until</dt><dd>${l(M(t.validUntil))}</dd></div>` : ""}${t.salesName ? `<div><dt>Prepared by</dt><dd>${l(t.salesName)}</dd></div>` : ""}</dl>
  </div>
  ${t.subject ? `<div class="qp-subject"><small>Subject</small><p>${E(t.subject)}</p></div>` : ""}
  ${B.length ? `<div class="qp-fields">${B.map((p) => `<div><small>${l(p.label)}</small><b>${l(p.value)}${p.unit ? " " + l(p.unit) : ""}</b></div>`).join("")}</div>` : ""}
  <table class="qp-lines"><thead><tr><th class="n">#</th><th>Item &amp; description</th><th class="r q">Qty</th><th class="r rt">Rate</th><th class="r">Amount</th></tr></thead>
    <tbody>${e.map((p, U) => `<tr><td class="n">${U + 1}</td><td><b>${l(p.name)}</b>${p.desc ? `<span>${E(p.desc)}</span>` : ""}<span class="qp-each">${l(S(p.qty))} \xD7 ${u(p.rate)}</span></td><td class="r q">${l(S(p.qty))}</td><td class="r rt">${u(p.rate)}</td><td class="r">${u(P(p))}</td></tr>`).join("") || '<tr><td></td><td class="qp-none">No items yet</td><td></td><td></td><td></td></tr>'}</tbody></table>
  <div class="qp-totals"><dl>
    <div><dt>Sub total</dt><dd>${u(i.sub)}</dd></div>
    ${i.disc ? `<div><dt>Discount${t.discType === "pct" ? ` (${l(S(t.discount))}%)` : ""}</dt><dd>\u2212 ${u(i.disc)}</dd></div>` : ""}
    <div class="tot"><dt>Total</dt><dd>${u(i.total)}</dd></div>
    ${i.rate > 0 ? `<div class="vat"><dt>Includes VAT ${l(S(i.rate))}%</dt><dd>${u(i.vat)}</dd></div>` : ""}
    ${f > 0 ? `<div class="dep"><dt>Deposit on order${t.deposit.type === "pct" ? ` (${l(S(t.deposit.value))}%)` : ""}</dt><dd>${u(f)}</dd></div><div class="dep"><dt>Balance on completion</dt><dd>${u(i.total - f)}</dd></div>` : ""}
  </dl></div>
  ${t.notes ? `<div class="qp-notes"><small>Notes</small><p>${E(t.notes)}</p></div>` : ""}
  ${t.terms ? `<div class="qp-notes"><small>Terms &amp; conditions</small><p>${E(t.terms)}</p></div>` : ""}
</article>`;
}
async function at(n) {
  try {
    let t = await fetch(n, { mode: "cors" });
    if (!t.ok) return null;
    let c = await createImageBitmap(await t.blob()),
      i = Math.min(1, 400 / Math.max(c.width, c.height)),
      d = document.createElement("canvas");
    (d.width = Math.round(c.width * i)), (d.height = Math.round(c.height * i));
    let f = d.getContext("2d");
    return (
      (f.fillStyle = "#fff"),
      f.fillRect(0, 0, d.width, d.height),
      f.drawImage(c, 0, 0, d.width, d.height),
      { data: d.toDataURL("image/jpeg", 0.92), w: d.width, h: d.height }
    );
  } catch {
    return null;
  }
}
var nt = (n) => {
    let t = /^#?([0-9a-f]{6})$/i.exec(n || "");
    return t ? [0, 2, 4].map((c) => parseInt(t[1].slice(c, c + 2), 16)) : [51, 65, 85];
  },
  st = (n) => n[0] * 0.299 + n[1] * 0.587 + n[2] * 0.114 > 150;
async function ot(n, t, c = "quote", i = null) {
  let [{ jsPDF: d }, f, B] = await Promise.all([
      import("./jspdf.es.min-3LJQGA74.js"),
      import("./DejaVuSans-I3ZWHLX3.js"),
      import("./DejaVuSans-Bold-5WS5GVTG.js"),
    ]),
    e = new d({ unit: "mm", format: "a4" });
  e.addFileToVFS("DV.ttf", f.default), e.addFont("DV.ttf", "DV", "normal"), e.addFileToVFS("DVB.ttf", B.default), e.addFont("DVB.ttf", "DV", "bold");
  let x = nt(n.brand),
    p = st(x) ? [20, 24, 29] : [255, 255, 255],
    U = [24, 33, 43],
    b = [96, 106, 118],
    w = n.from || {},
    T = W(t),
    z = _(t, T.total),
    v = c === "invoice",
    y = c === "receipt",
    L = v || y ? i.no : t.no,
    A = v || y ? i.date : t.date,
    r = 16,
    $ = 194,
    tt = 282,
    s = (o, m, h = U) => {
      e.setFont("DV", o ? "bold" : "normal"), e.setFontSize(m), e.setTextColor(...h);
    },
    a = 16,
    C = n.logoUrl ? await at(n.logoUrl) : null,
    D = a;
  if (C) {
    let m = Math.min(48, (C.w / C.h) * 16);
    e.addImage(C.data, "JPEG", r, a, m, 16), (D += 21);
  } else e.setFillColor(...x), e.roundedRect(r, a, 14, 14, 3, 3, "F"), s(!0, 10, p), e.text(q(n.name), r + 7, a + 9.1, { align: "center" }), (D += 19);
  s(!0, 11), e.text(w.legalName || n.name || "", r, D), (D += 5), s(!1, 9, b);
  for (let o of [w.address, w.phone, w.email, w.vatNo ? "VAT No. " + w.vatNo : ""].filter(Boolean)) {
    let m = e.splitTextToSize(String(o), 92);
    e.text(m, r, D), (D += m.length * 4.2);
  }
  s(!0, 24),
    e.text(v ? "INVOICE" : y ? "RECEIPT" : "QUOTE", $, a + 9, { align: "right" }),
    s(!1, 10.5, b),
    e.text(`# ${L}`, $, a + 15.5, { align: "right" }),
    v && (s(!1, 9, b), e.text("Balance due", $, a + 24, { align: "right" }), s(!0, 14), e.text(u(T.total), $, a + 30.5, { align: "right" })),
    (a = Math.max(D, a + (v ? 36 : 22)) + 4),
    e.setDrawColor(...x),
    e.setLineWidth(0.7),
    e.line(r, a, $, a),
    (a += 8),
    s(!0, 8.5, b),
    e.text("BILL TO", r, a);
  let V = a + 5.5;
  s(!0, 11), e.text(e.splitTextToSize(t.clientName || "", 95), r, V), (V += 5.2), s(!1, 9.5, b);
  for (let o of [t.address, t.phone, t.clientEmail].filter(Boolean)) {
    let m = e.splitTextToSize(String(o), 95);
    e.text(m, r, V), (V += m.length * 4.5);
  }
  let et = y
      ? [["Receipt date", M(A)], ["Paid by", i.method || ""], ...(i.ref ? [["For", i.ref]] : []), ...(i.fiscalNo ? [["Fiscal receipt no.", i.fiscalNo]] : [])]
      : v
        ? [["Invoice date", M(A)], ["Quote no.", t.no || ""], ...(t.salesName ? [["Salesperson", t.salesName]] : [])]
        : [["Quote date", M(A)], ...(t.validUntil ? [["Valid until", M(t.validUntil)]] : []), ...(t.salesName ? [["Prepared by", t.salesName]] : [])],
    R = a;
  for (let [o, m] of et) s(!1, 9.5, b), e.text(o, 158, R, { align: "right" }), s(!1, 9.5), e.text(String(m), $, R, { align: "right" }), (R += 5.6);
  if (((a = Math.max(V, R) + 5), t.subject)) {
    s(!0, 8.5, b), e.text("SUBJECT", r, a), (a += 5), s(!1, 10);
    let o = e.splitTextToSize(t.subject, $ - r);
    e.text(o, r, a), (a += o.length * 4.8 + 3);
  }
  let Q = (t.fields || []).filter((o) => String(o.value ?? "").trim());
  if (Q.length) {
    let m = ($ - r) / 3,
      h = Math.ceil(Q.length / 3),
      N = 12;
    e.setFillColor(245, 246, 248),
      e.roundedRect(r, a, $ - r, h * N + 3, 2, 2, "F"),
      Q.forEach((F, X) => {
        let Y = r + 4 + (X % 3) * m,
          Z = a + 6 + Math.floor(X / 3) * N;
        s(!1, 8, b),
          e.text(e.splitTextToSize(String(F.label), m - 6)[0], Y, Z),
          s(!0, 10),
          e.text(e.splitTextToSize(`${F.value}${F.unit ? " " + F.unit : ""}`, m - 6)[0], Y, Z + 5);
      }),
      (a += h * N + 9);
  }
  let g = { n: r + 3, item: r + 11, qty: 134, rate: 162, amt: $ - 3 },
    H = g.qty - 14 - g.item,
    J = () => {
      e.setFillColor(...x),
        e.rect(r, a, $ - r, 8, "F"),
        s(!0, 8.5, p),
        e.text("#", g.n, a + 5.3),
        e.text("Item & description", g.item, a + 5.3),
        e.text("Qty", g.qty, a + 5.3, { align: "right" }),
        e.text("Rate", g.rate, a + 5.3, { align: "right" }),
        e.text("Amount", g.amt, a + 5.3, { align: "right" }),
        (a += 13);
    },
    K = () => {
      s(!1, 8, [150, 150, 150]),
        e.text(`${w.legalName || n.name || ""} \xB7 ${v ? "Invoice" : y ? "Receipt" : "Quote"} ${L}`, r, 289),
        e.text(`Page ${e.getNumberOfPages()}`, $, 289, { align: "right" });
    },
    j = (o, m) => {
      a + o > tt && (K(), e.addPage(), (a = 18), m && J());
    };
  J(),
    G(t).forEach((o, m) => {
      s(!0, 10);
      let h = e.splitTextToSize(String(o.name || ""), H);
      s(!1, 8.8);
      let N = o.desc ? e.splitTextToSize(String(o.desc), H) : [],
        F = h.length * 4.8 + N.length * 4 + 4;
      j(F, !0),
        s(!1, 9.5, b),
        e.text(String(m + 1), g.n, a),
        s(!0, 10),
        e.text(h, g.item, a),
        N.length && (s(!1, 8.8, b), e.text(N, g.item, a + h.length * 4.8 - 0.4)),
        s(!1, 10),
        e.text(S(o.qty), g.qty, a, { align: "right" }),
        e.text(u(o.rate), g.rate, a, { align: "right" }),
        e.text(u(P(o)), g.amt, a, { align: "right" }),
        (a += F - 1),
        e.setDrawColor(226, 230, 234),
        e.setLineWidth(0.25),
        e.line(r, a - 3, $, a - 3),
        (a += 2);
    }),
    j(40, !1),
    (a += 2);
  let k = (o, m, h) => {
    s(h, h ? 11.5 : 10, h ? U : b), e.text(o, 158, a, { align: "right" }), s(h, h ? 11.5 : 10), e.text(m, g.amt, a, { align: "right" }), (a += h ? 8 : 6);
  };
  k("Sub total", u(T.sub)),
    T.disc && k(`Discount${t.discType === "pct" ? ` (${S(t.discount)}%)` : ""}`, "- " + u(T.disc)),
    e.setFillColor(...x),
    e.rect(112, a - 5.4, $ - 112, 9.5, "F"),
    s(!0, 11.5, p),
    e.text(v ? "Balance due" : y ? "Paid" : "Total", 116, a + 0.8),
    e.text(u(T.total), g.amt, a + 0.8, { align: "right" }),
    (a += 10),
    T.rate > 0 && (s(!1, 8.8, b), e.text(`Includes VAT ${S(T.rate)}%: ${u(T.vat)}`, g.amt, a, { align: "right" }), (a += 6)),
    !v &&
      !y &&
      z > 0 &&
      ((a += 1), k(`Deposit on order${t.deposit.type === "pct" ? ` (${S(t.deposit.value)}%)` : ""}`, u(z)), k("Balance on completion", u(T.total - z))),
    (a += 4);
  let O = (o, m) => {
    if (!m) return;
    s(!1, 9.5);
    let h = e.splitTextToSize(String(m), $ - r);
    j(10, !1), s(!0, 8.5, b), e.text(o.toUpperCase(), r, a), (a += 5), s(!1, 9.5);
    for (let N of h) j(5, !1), e.text(N, r, a), (a += 4.5);
    a += 4;
  };
  return (
    v &&
      n.bank &&
      n.bank.iban &&
      O(
        "How to pay",
        `Bank transfer to ${n.bank.signName || w.legalName || n.name}
${n.bank.bankName ? n.bank.bankName + " \xB7 " : ""}IBAN ${n.bank.iban}
Reference: ${L}`,
      ),
    O("Notes", y ? i.note || "" : v ? n.invoiceFooter || "" : t.notes),
    !v && !y && O("Terms & conditions", t.terms),
    K(),
    e.output("blob")
  );
}
export { u as a, M as b, P as c, W as d, _ as e, it as f, ot as g };
