// The whole office app in one file: every screen (dashboard, leads, quotes, jobs, store, payroll,
// rota, POS, deposits, Ask us, Missed calls, Answered calls, admin) plus the test-mode data. Start here.
// ---------------------------------------------------------------------------------------------------
// Recovered source. The original was lost with a working machine; this was rebuilt from the shipped
// build and behaves identically, but the short names are the old minifier's, not ours. Rename and
// comment as you work on a part. The file name carries a hash other files import by — see build.sh
// before renaming it.
// ---------------------------------------------------------------------------------------------------
import { a as vt, b as Us, c as Xa, d as sa, e as Yi, f as Ki, g as Le } from "./chunk-AABZKZ2S.js";
import {
  A as K,
  B as lt,
  C as q,
  D as R,
  E as Tt,
  F as Dt,
  G as P,
  H as Ft,
  I as bt,
  J as Rt,
  K as ae,
  L as Ut,
  M as Qa,
  N as Ta,
  O as Pe,
  P as zi,
  Q as Ot,
  R as oe,
  S as Wi,
  U as Hi,
  V as Rs,
  X as Vi,
  Z as Gi,
  a as n,
  b as l,
  c as ht,
  d as Et,
  e as Ct,
  f as zt,
  g as ea,
  h as xt,
  i as kt,
  j as aa,
  k as Kt,
  l as Ps,
  m as W,
  n as _a,
  o as St,
  p as Bt,
  q as At,
  r as Ja,
  s as Ri,
  t as st,
  u as Ui,
  v as _t,
  w as rt,
  x as qt,
  y as ut,
  z as Ls,
} from "./chunk-JW7JQAEM.js";
import { a as Aa, b as Li, c as Gt, d as Os } from "./chunk-FSRPMVAS.js";
var go = Li((yo, un) => {
  (function (t) {
    typeof yo == "object" && typeof un < "u"
      ? (un.exports = t())
      : typeof define == "function" && define.amd
        ? define([], t)
        : ((typeof window < "u" ? window : typeof global < "u" ? global : typeof self < "u" ? self : this).JSZip = t());
  })(function () {
    return (function t(e, a, s) {
      function i(u, d) {
        if (!a[u]) {
          if (!e[u]) {
            var p = typeof Aa == "function" && Aa;
            if (!d && p) return p(u, !0);
            if (o) return o(u, !0);
            var m = new Error("Cannot find module '" + u + "'");
            throw ((m.code = "MODULE_NOT_FOUND"), m);
          }
          var c = (a[u] = { exports: {} });
          e[u][0].call(
            c.exports,
            function (y) {
              var f = e[u][1][y];
              return i(f || y);
            },
            c,
            c.exports,
            t,
            e,
            a,
            s,
          );
        }
        return a[u].exports;
      }
      for (var o = typeof Aa == "function" && Aa, r = 0; r < s.length; r++) i(s[r]);
      return i;
    })(
      {
        1: [
          function (t, e, a) {
            "use strict";
            var s = t("./utils"),
              i = t("./support"),
              o = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=";
            (a.encode = function (r) {
              for (var u, d, p, m, c, y, f, v = [], g = 0, C = r.length, j = C, w = s.getTypeOf(r) !== "string"; g < r.length; )
                (j = C - g),
                  (p = w
                    ? ((u = r[g++]), (d = g < C ? r[g++] : 0), g < C ? r[g++] : 0)
                    : ((u = r.charCodeAt(g++)), (d = g < C ? r.charCodeAt(g++) : 0), g < C ? r.charCodeAt(g++) : 0)),
                  (m = u >> 2),
                  (c = ((3 & u) << 4) | (d >> 4)),
                  (y = 1 < j ? ((15 & d) << 2) | (p >> 6) : 64),
                  (f = 2 < j ? 63 & p : 64),
                  v.push(o.charAt(m) + o.charAt(c) + o.charAt(y) + o.charAt(f));
              return v.join("");
            }),
              (a.decode = function (r) {
                var u,
                  d,
                  p,
                  m,
                  c,
                  y,
                  f = 0,
                  v = 0,
                  g = "data:";
                if (r.substr(0, g.length) === g) throw new Error("Invalid base64 input, it looks like a data url.");
                var C,
                  j = (3 * (r = r.replace(/[^A-Za-z0-9+/=]/g, "")).length) / 4;
                if ((r.charAt(r.length - 1) === o.charAt(64) && j--, r.charAt(r.length - 2) === o.charAt(64) && j--, j % 1 != 0))
                  throw new Error("Invalid base64 input, bad content length.");
                for (C = i.uint8array ? new Uint8Array(0 | j) : new Array(0 | j); f < r.length; )
                  (u = (o.indexOf(r.charAt(f++)) << 2) | ((m = o.indexOf(r.charAt(f++))) >> 4)),
                    (d = ((15 & m) << 4) | ((c = o.indexOf(r.charAt(f++))) >> 2)),
                    (p = ((3 & c) << 6) | (y = o.indexOf(r.charAt(f++)))),
                    (C[v++] = u),
                    c !== 64 && (C[v++] = d),
                    y !== 64 && (C[v++] = p);
                return C;
              });
          },
          { "./support": 30, "./utils": 32 },
        ],
        2: [
          function (t, e, a) {
            "use strict";
            var s = t("./external"),
              i = t("./stream/DataWorker"),
              o = t("./stream/Crc32Probe"),
              r = t("./stream/DataLengthProbe");
            function u(d, p, m, c, y) {
              (this.compressedSize = d), (this.uncompressedSize = p), (this.crc32 = m), (this.compression = c), (this.compressedContent = y);
            }
            (u.prototype = {
              getContentWorker: function () {
                var d = new i(s.Promise.resolve(this.compressedContent)).pipe(this.compression.uncompressWorker()).pipe(new r("data_length")),
                  p = this;
                return (
                  d.on("end", function () {
                    if (this.streamInfo.data_length !== p.uncompressedSize) throw new Error("Bug : uncompressed data size mismatch");
                  }),
                  d
                );
              },
              getCompressedWorker: function () {
                return new i(s.Promise.resolve(this.compressedContent))
                  .withStreamInfo("compressedSize", this.compressedSize)
                  .withStreamInfo("uncompressedSize", this.uncompressedSize)
                  .withStreamInfo("crc32", this.crc32)
                  .withStreamInfo("compression", this.compression);
              },
            }),
              (u.createWorkerFrom = function (d, p, m) {
                return d.pipe(new o()).pipe(new r("uncompressedSize")).pipe(p.compressWorker(m)).pipe(new r("compressedSize")).withStreamInfo("compression", p);
              }),
              (e.exports = u);
          },
          { "./external": 6, "./stream/Crc32Probe": 25, "./stream/DataLengthProbe": 26, "./stream/DataWorker": 27 },
        ],
        3: [
          function (t, e, a) {
            "use strict";
            var s = t("./stream/GenericWorker");
            (a.STORE = {
              magic: "\0\0",
              compressWorker: function () {
                return new s("STORE compression");
              },
              uncompressWorker: function () {
                return new s("STORE decompression");
              },
            }),
              (a.DEFLATE = t("./flate"));
          },
          { "./flate": 7, "./stream/GenericWorker": 28 },
        ],
        4: [
          function (t, e, a) {
            "use strict";
            var s = t("./utils"),
              i = (function () {
                for (var o, r = [], u = 0; u < 256; u++) {
                  o = u;
                  for (var d = 0; d < 8; d++) o = 1 & o ? 3988292384 ^ (o >>> 1) : o >>> 1;
                  r[u] = o;
                }
                return r;
              })();
            e.exports = function (o, r) {
              return o !== void 0 && o.length
                ? s.getTypeOf(o) !== "string"
                  ? (function (u, d, p, m) {
                      var c = i,
                        y = m + p;
                      u ^= -1;
                      for (var f = m; f < y; f++) u = (u >>> 8) ^ c[255 & (u ^ d[f])];
                      return -1 ^ u;
                    })(0 | r, o, o.length, 0)
                  : (function (u, d, p, m) {
                      var c = i,
                        y = m + p;
                      u ^= -1;
                      for (var f = m; f < y; f++) u = (u >>> 8) ^ c[255 & (u ^ d.charCodeAt(f))];
                      return -1 ^ u;
                    })(0 | r, o, o.length, 0)
                : 0;
            };
          },
          { "./utils": 32 },
        ],
        5: [
          function (t, e, a) {
            "use strict";
            (a.base64 = !1),
              (a.binary = !1),
              (a.dir = !1),
              (a.createFolders = !0),
              (a.date = null),
              (a.compression = null),
              (a.compressionOptions = null),
              (a.comment = null),
              (a.unixPermissions = null),
              (a.dosPermissions = null);
          },
          {},
        ],
        6: [
          function (t, e, a) {
            "use strict";
            var s = null;
            (s = typeof Promise < "u" ? Promise : t("lie")), (e.exports = { Promise: s });
          },
          { lie: 37 },
        ],
        7: [
          function (t, e, a) {
            "use strict";
            var s = typeof Uint8Array < "u" && typeof Uint16Array < "u" && typeof Uint32Array < "u",
              i = t("pako"),
              o = t("./utils"),
              r = t("./stream/GenericWorker"),
              u = s ? "uint8array" : "array";
            function d(p, m) {
              r.call(this, "FlateWorker/" + p), (this._pako = null), (this._pakoAction = p), (this._pakoOptions = m), (this.meta = {});
            }
            (a.magic = "\b\0"),
              o.inherits(d, r),
              (d.prototype.processChunk = function (p) {
                (this.meta = p.meta), this._pako === null && this._createPako(), this._pako.push(o.transformTo(u, p.data), !1);
              }),
              (d.prototype.flush = function () {
                r.prototype.flush.call(this), this._pako === null && this._createPako(), this._pako.push([], !0);
              }),
              (d.prototype.cleanUp = function () {
                r.prototype.cleanUp.call(this), (this._pako = null);
              }),
              (d.prototype._createPako = function () {
                this._pako = new i[this._pakoAction]({ raw: !0, level: this._pakoOptions.level || -1 });
                var p = this;
                this._pako.onData = function (m) {
                  p.push({ data: m, meta: p.meta });
                };
              }),
              (a.compressWorker = function (p) {
                return new d("Deflate", p);
              }),
              (a.uncompressWorker = function () {
                return new d("Inflate", {});
              });
          },
          { "./stream/GenericWorker": 28, "./utils": 32, pako: 38 },
        ],
        8: [
          function (t, e, a) {
            "use strict";
            function s(c, y) {
              var f,
                v = "";
              for (f = 0; f < y; f++) (v += String.fromCharCode(255 & c)), (c >>>= 8);
              return v;
            }
            function i(c, y, f, v, g, C) {
              var j,
                w,
                k = c.file,
                $ = c.compression,
                A = C !== u.utf8encode,
                N = o.transformTo("string", C(k.name)),
                I = o.transformTo("string", u.utf8encode(k.name)),
                T = k.comment,
                D = o.transformTo("string", C(T)),
                x = o.transformTo("string", u.utf8encode(T)),
                E = I.length !== k.name.length,
                b = x.length !== T.length,
                V = "",
                O = "",
                M = "",
                J = k.dir,
                U = k.date,
                ct = { crc32: 0, compressedSize: 0, uncompressedSize: 0 };
              (y && !f) || ((ct.crc32 = c.crc32), (ct.compressedSize = c.compressedSize), (ct.uncompressedSize = c.uncompressedSize));
              var F = 0;
              y && (F |= 8), A || (!E && !b) || (F |= 2048);
              var L = 0,
                yt = 0;
              J && (L |= 16),
                g === "UNIX"
                  ? ((yt = 798),
                    (L |= (function (ot, jt) {
                      var Q = ot;
                      return ot || (Q = jt ? 16893 : 33204), (65535 & Q) << 16;
                    })(k.unixPermissions, J)))
                  : ((yt = 20),
                    (L |= (function (ot) {
                      return 63 & (ot || 0);
                    })(k.dosPermissions))),
                (j = U.getUTCHours()),
                (j <<= 6),
                (j |= U.getUTCMinutes()),
                (j <<= 5),
                (j |= U.getUTCSeconds() / 2),
                (w = U.getUTCFullYear() - 1980),
                (w <<= 4),
                (w |= U.getUTCMonth() + 1),
                (w <<= 5),
                (w |= U.getUTCDate()),
                E && ((O = s(1, 1) + s(d(N), 4) + I), (V += "up" + s(O.length, 2) + O)),
                b && ((M = s(1, 1) + s(d(D), 4) + x), (V += "uc" + s(M.length, 2) + M));
              var ft = "";
              return (
                (ft += `
\0`),
                (ft += s(F, 2)),
                (ft += $.magic),
                (ft += s(j, 2)),
                (ft += s(w, 2)),
                (ft += s(ct.crc32, 4)),
                (ft += s(ct.compressedSize, 4)),
                (ft += s(ct.uncompressedSize, 4)),
                (ft += s(N.length, 2)),
                (ft += s(V.length, 2)),
                {
                  fileRecord: p.LOCAL_FILE_HEADER + ft + N + V,
                  dirRecord: p.CENTRAL_FILE_HEADER + s(yt, 2) + ft + s(D.length, 2) + "\0\0\0\0" + s(L, 4) + s(v, 4) + N + V + D,
                }
              );
            }
            var o = t("../utils"),
              r = t("../stream/GenericWorker"),
              u = t("../utf8"),
              d = t("../crc32"),
              p = t("../signature");
            function m(c, y, f, v) {
              r.call(this, "ZipFileWorker"),
                (this.bytesWritten = 0),
                (this.zipComment = y),
                (this.zipPlatform = f),
                (this.encodeFileName = v),
                (this.streamFiles = c),
                (this.accumulate = !1),
                (this.contentBuffer = []),
                (this.dirRecords = []),
                (this.currentSourceOffset = 0),
                (this.entriesCount = 0),
                (this.currentFile = null),
                (this._sources = []);
            }
            o.inherits(m, r),
              (m.prototype.push = function (c) {
                var y = c.meta.percent || 0,
                  f = this.entriesCount,
                  v = this._sources.length;
                this.accumulate
                  ? this.contentBuffer.push(c)
                  : ((this.bytesWritten += c.data.length),
                    r.prototype.push.call(this, { data: c.data, meta: { currentFile: this.currentFile, percent: f ? (y + 100 * (f - v - 1)) / f : 100 } }));
              }),
              (m.prototype.openedSource = function (c) {
                (this.currentSourceOffset = this.bytesWritten), (this.currentFile = c.file.name);
                var y = this.streamFiles && !c.file.dir;
                if (y) {
                  var f = i(c, y, !1, this.currentSourceOffset, this.zipPlatform, this.encodeFileName);
                  this.push({ data: f.fileRecord, meta: { percent: 0 } });
                } else this.accumulate = !0;
              }),
              (m.prototype.closedSource = function (c) {
                this.accumulate = !1;
                var y = this.streamFiles && !c.file.dir,
                  f = i(c, y, !0, this.currentSourceOffset, this.zipPlatform, this.encodeFileName);
                if ((this.dirRecords.push(f.dirRecord), y))
                  this.push({
                    data: (function (v) {
                      return p.DATA_DESCRIPTOR + s(v.crc32, 4) + s(v.compressedSize, 4) + s(v.uncompressedSize, 4);
                    })(c),
                    meta: { percent: 100 },
                  });
                else for (this.push({ data: f.fileRecord, meta: { percent: 0 } }); this.contentBuffer.length; ) this.push(this.contentBuffer.shift());
                this.currentFile = null;
              }),
              (m.prototype.flush = function () {
                for (var c = this.bytesWritten, y = 0; y < this.dirRecords.length; y++) this.push({ data: this.dirRecords[y], meta: { percent: 100 } });
                var f = this.bytesWritten - c,
                  v = (function (g, C, j, w, k) {
                    var $ = o.transformTo("string", k(w));
                    return p.CENTRAL_DIRECTORY_END + "\0\0\0\0" + s(g, 2) + s(g, 2) + s(C, 4) + s(j, 4) + s($.length, 2) + $;
                  })(this.dirRecords.length, f, c, this.zipComment, this.encodeFileName);
                this.push({ data: v, meta: { percent: 100 } });
              }),
              (m.prototype.prepareNextSource = function () {
                (this.previous = this._sources.shift()),
                  this.openedSource(this.previous.streamInfo),
                  this.isPaused ? this.previous.pause() : this.previous.resume();
              }),
              (m.prototype.registerPrevious = function (c) {
                this._sources.push(c);
                var y = this;
                return (
                  c.on("data", function (f) {
                    y.processChunk(f);
                  }),
                  c.on("end", function () {
                    y.closedSource(y.previous.streamInfo), y._sources.length ? y.prepareNextSource() : y.end();
                  }),
                  c.on("error", function (f) {
                    y.error(f);
                  }),
                  this
                );
              }),
              (m.prototype.resume = function () {
                return (
                  !!r.prototype.resume.call(this) &&
                  (!this.previous && this._sources.length
                    ? (this.prepareNextSource(), !0)
                    : this.previous || this._sources.length || this.generatedError
                      ? void 0
                      : (this.end(), !0))
                );
              }),
              (m.prototype.error = function (c) {
                var y = this._sources;
                if (!r.prototype.error.call(this, c)) return !1;
                for (var f = 0; f < y.length; f++)
                  try {
                    y[f].error(c);
                  } catch {}
                return !0;
              }),
              (m.prototype.lock = function () {
                r.prototype.lock.call(this);
                for (var c = this._sources, y = 0; y < c.length; y++) c[y].lock();
              }),
              (e.exports = m);
          },
          { "../crc32": 4, "../signature": 23, "../stream/GenericWorker": 28, "../utf8": 31, "../utils": 32 },
        ],
        9: [
          function (t, e, a) {
            "use strict";
            var s = t("../compressions"),
              i = t("./ZipFileWorker");
            a.generateWorker = function (o, r, u) {
              var d = new i(r.streamFiles, u, r.platform, r.encodeFileName),
                p = 0;
              try {
                o.forEach(function (m, c) {
                  p++;
                  var y = (function (C, j) {
                      var w = C || j,
                        k = s[w];
                      if (!k) throw new Error(w + " is not a valid compression method !");
                      return k;
                    })(c.options.compression, r.compression),
                    f = c.options.compressionOptions || r.compressionOptions || {},
                    v = c.dir,
                    g = c.date;
                  c._compressWorker(y, f)
                    .withStreamInfo("file", {
                      name: m,
                      dir: v,
                      date: g,
                      comment: c.comment || "",
                      unixPermissions: c.unixPermissions,
                      dosPermissions: c.dosPermissions,
                    })
                    .pipe(d);
                }),
                  (d.entriesCount = p);
              } catch (m) {
                d.error(m);
              }
              return d;
            };
          },
          { "../compressions": 3, "./ZipFileWorker": 8 },
        ],
        10: [
          function (t, e, a) {
            "use strict";
            function s() {
              if (!(this instanceof s)) return new s();
              if (arguments.length) throw new Error("The constructor with parameters has been removed in JSZip 3.0, please check the upgrade guide.");
              (this.files = Object.create(null)),
                (this.comment = null),
                (this.root = ""),
                (this.clone = function () {
                  var i = new s();
                  for (var o in this) typeof this[o] != "function" && (i[o] = this[o]);
                  return i;
                });
            }
            ((s.prototype = t("./object")).loadAsync = t("./load")),
              (s.support = t("./support")),
              (s.defaults = t("./defaults")),
              (s.version = "3.10.1"),
              (s.loadAsync = function (i, o) {
                return new s().loadAsync(i, o);
              }),
              (s.external = t("./external")),
              (e.exports = s);
          },
          { "./defaults": 5, "./external": 6, "./load": 11, "./object": 15, "./support": 30 },
        ],
        11: [
          function (t, e, a) {
            "use strict";
            var s = t("./utils"),
              i = t("./external"),
              o = t("./utf8"),
              r = t("./zipEntries"),
              u = t("./stream/Crc32Probe"),
              d = t("./nodejsUtils");
            function p(m) {
              return new i.Promise(function (c, y) {
                var f = m.decompressed.getContentWorker().pipe(new u());
                f.on("error", function (v) {
                  y(v);
                })
                  .on("end", function () {
                    f.streamInfo.crc32 !== m.decompressed.crc32 ? y(new Error("Corrupted zip : CRC32 mismatch")) : c();
                  })
                  .resume();
              });
            }
            e.exports = function (m, c) {
              var y = this;
              return (
                (c = s.extend(c || {}, { base64: !1, checkCRC32: !1, optimizedBinaryString: !1, createFolders: !1, decodeFileName: o.utf8decode })),
                d.isNode && d.isStream(m)
                  ? i.Promise.reject(new Error("JSZip can't accept a stream when loading a zip file."))
                  : s
                      .prepareContent("the loaded zip file", m, !0, c.optimizedBinaryString, c.base64)
                      .then(function (f) {
                        var v = new r(c);
                        return v.load(f), v;
                      })
                      .then(function (f) {
                        var v = [i.Promise.resolve(f)],
                          g = f.files;
                        if (c.checkCRC32) for (var C = 0; C < g.length; C++) v.push(p(g[C]));
                        return i.Promise.all(v);
                      })
                      .then(function (f) {
                        for (var v = f.shift(), g = v.files, C = 0; C < g.length; C++) {
                          var j = g[C],
                            w = j.fileNameStr,
                            k = s.resolve(j.fileNameStr);
                          y.file(k, j.decompressed, {
                            binary: !0,
                            optimizedBinaryString: !0,
                            date: j.date,
                            dir: j.dir,
                            comment: j.fileCommentStr.length ? j.fileCommentStr : null,
                            unixPermissions: j.unixPermissions,
                            dosPermissions: j.dosPermissions,
                            createFolders: c.createFolders,
                          }),
                            j.dir || (y.file(k).unsafeOriginalName = w);
                        }
                        return v.zipComment.length && (y.comment = v.zipComment), y;
                      })
              );
            };
          },
          { "./external": 6, "./nodejsUtils": 14, "./stream/Crc32Probe": 25, "./utf8": 31, "./utils": 32, "./zipEntries": 33 },
        ],
        12: [
          function (t, e, a) {
            "use strict";
            var s = t("../utils"),
              i = t("../stream/GenericWorker");
            function o(r, u) {
              i.call(this, "Nodejs stream input adapter for " + r), (this._upstreamEnded = !1), this._bindStream(u);
            }
            s.inherits(o, i),
              (o.prototype._bindStream = function (r) {
                var u = this;
                (this._stream = r).pause(),
                  r
                    .on("data", function (d) {
                      u.push({ data: d, meta: { percent: 0 } });
                    })
                    .on("error", function (d) {
                      u.isPaused ? (this.generatedError = d) : u.error(d);
                    })
                    .on("end", function () {
                      u.isPaused ? (u._upstreamEnded = !0) : u.end();
                    });
              }),
              (o.prototype.pause = function () {
                return !!i.prototype.pause.call(this) && (this._stream.pause(), !0);
              }),
              (o.prototype.resume = function () {
                return !!i.prototype.resume.call(this) && (this._upstreamEnded ? this.end() : this._stream.resume(), !0);
              }),
              (e.exports = o);
          },
          { "../stream/GenericWorker": 28, "../utils": 32 },
        ],
        13: [
          function (t, e, a) {
            "use strict";
            var s = t("readable-stream").Readable;
            function i(o, r, u) {
              s.call(this, r), (this._helper = o);
              var d = this;
              o.on("data", function (p, m) {
                d.push(p) || d._helper.pause(), u && u(m);
              })
                .on("error", function (p) {
                  d.emit("error", p);
                })
                .on("end", function () {
                  d.push(null);
                });
            }
            t("../utils").inherits(i, s),
              (i.prototype._read = function () {
                this._helper.resume();
              }),
              (e.exports = i);
          },
          { "../utils": 32, "readable-stream": 16 },
        ],
        14: [
          function (t, e, a) {
            "use strict";
            e.exports = {
              isNode: typeof Buffer < "u",
              newBufferFrom: function (s, i) {
                if (Buffer.from && Buffer.from !== Uint8Array.from) return Buffer.from(s, i);
                if (typeof s == "number") throw new Error('The "data" argument must not be a number');
                return new Buffer(s, i);
              },
              allocBuffer: function (s) {
                if (Buffer.alloc) return Buffer.alloc(s);
                var i = new Buffer(s);
                return i.fill(0), i;
              },
              isBuffer: function (s) {
                return Buffer.isBuffer(s);
              },
              isStream: function (s) {
                return s && typeof s.on == "function" && typeof s.pause == "function" && typeof s.resume == "function";
              },
            };
          },
          {},
        ],
        15: [
          function (t, e, a) {
            "use strict";
            function s(k, $, A) {
              var N,
                I = o.getTypeOf($),
                T = o.extend(A || {}, d);
              (T.date = T.date || new Date()),
                T.compression !== null && (T.compression = T.compression.toUpperCase()),
                typeof T.unixPermissions == "string" && (T.unixPermissions = parseInt(T.unixPermissions, 8)),
                T.unixPermissions && 16384 & T.unixPermissions && (T.dir = !0),
                T.dosPermissions && 16 & T.dosPermissions && (T.dir = !0),
                T.dir && (k = g(k)),
                T.createFolders && (N = v(k)) && C.call(this, N, !0);
              var D = I === "string" && T.binary === !1 && T.base64 === !1;
              (A && A.binary !== void 0) || (T.binary = !D),
                (($ instanceof p && $.uncompressedSize === 0) || T.dir || !$ || $.length === 0) &&
                  ((T.base64 = !1), (T.binary = !0), ($ = ""), (T.compression = "STORE"), (I = "string"));
              var x = null;
              x =
                $ instanceof p || $ instanceof r
                  ? $
                  : y.isNode && y.isStream($)
                    ? new f(k, $)
                    : o.prepareContent(k, $, T.binary, T.optimizedBinaryString, T.base64);
              var E = new m(k, x, T);
              this.files[k] = E;
            }
            var i = t("./utf8"),
              o = t("./utils"),
              r = t("./stream/GenericWorker"),
              u = t("./stream/StreamHelper"),
              d = t("./defaults"),
              p = t("./compressedObject"),
              m = t("./zipObject"),
              c = t("./generate"),
              y = t("./nodejsUtils"),
              f = t("./nodejs/NodejsStreamInputAdapter"),
              v = function (k) {
                k.slice(-1) === "/" && (k = k.substring(0, k.length - 1));
                var $ = k.lastIndexOf("/");
                return 0 < $ ? k.substring(0, $) : "";
              },
              g = function (k) {
                return k.slice(-1) !== "/" && (k += "/"), k;
              },
              C = function (k, $) {
                return (
                  ($ = $ !== void 0 ? $ : d.createFolders), (k = g(k)), this.files[k] || s.call(this, k, null, { dir: !0, createFolders: $ }), this.files[k]
                );
              };
            function j(k) {
              return Object.prototype.toString.call(k) === "[object RegExp]";
            }
            var w = {
              load: function () {
                throw new Error("This method has been removed in JSZip 3.0, please check the upgrade guide.");
              },
              forEach: function (k) {
                var $, A, N;
                for ($ in this.files) (N = this.files[$]), (A = $.slice(this.root.length, $.length)) && $.slice(0, this.root.length) === this.root && k(A, N);
              },
              filter: function (k) {
                var $ = [];
                return (
                  this.forEach(function (A, N) {
                    k(A, N) && $.push(N);
                  }),
                  $
                );
              },
              file: function (k, $, A) {
                if (arguments.length !== 1) return (k = this.root + k), s.call(this, k, $, A), this;
                if (j(k)) {
                  var N = k;
                  return this.filter(function (T, D) {
                    return !D.dir && N.test(T);
                  });
                }
                var I = this.files[this.root + k];
                return I && !I.dir ? I : null;
              },
              folder: function (k) {
                if (!k) return this;
                if (j(k))
                  return this.filter(function (I, T) {
                    return T.dir && k.test(I);
                  });
                var $ = this.root + k,
                  A = C.call(this, $),
                  N = this.clone();
                return (N.root = A.name), N;
              },
              remove: function (k) {
                k = this.root + k;
                var $ = this.files[k];
                if (($ || (k.slice(-1) !== "/" && (k += "/"), ($ = this.files[k])), $ && !$.dir)) delete this.files[k];
                else
                  for (
                    var A = this.filter(function (I, T) {
                        return T.name.slice(0, k.length) === k;
                      }),
                      N = 0;
                    N < A.length;
                    N++
                  )
                    delete this.files[A[N].name];
                return this;
              },
              generate: function () {
                throw new Error("This method has been removed in JSZip 3.0, please check the upgrade guide.");
              },
              generateInternalStream: function (k) {
                var $,
                  A = {};
                try {
                  if (
                    (((A = o.extend(k || {}, {
                      streamFiles: !1,
                      compression: "STORE",
                      compressionOptions: null,
                      type: "",
                      platform: "DOS",
                      comment: null,
                      mimeType: "application/zip",
                      encodeFileName: i.utf8encode,
                    })).type = A.type.toLowerCase()),
                    (A.compression = A.compression.toUpperCase()),
                    A.type === "binarystring" && (A.type = "string"),
                    !A.type)
                  )
                    throw new Error("No output type specified.");
                  o.checkSupport(A.type),
                    (A.platform !== "darwin" && A.platform !== "freebsd" && A.platform !== "linux" && A.platform !== "sunos") || (A.platform = "UNIX"),
                    A.platform === "win32" && (A.platform = "DOS");
                  var N = A.comment || this.comment || "";
                  $ = c.generateWorker(this, A, N);
                } catch (I) {
                  ($ = new r("error")).error(I);
                }
                return new u($, A.type || "string", A.mimeType);
              },
              generateAsync: function (k, $) {
                return this.generateInternalStream(k).accumulate($);
              },
              generateNodeStream: function (k, $) {
                return (k = k || {}).type || (k.type = "nodebuffer"), this.generateInternalStream(k).toNodejsStream($);
              },
            };
            e.exports = w;
          },
          {
            "./compressedObject": 2,
            "./defaults": 5,
            "./generate": 9,
            "./nodejs/NodejsStreamInputAdapter": 12,
            "./nodejsUtils": 14,
            "./stream/GenericWorker": 28,
            "./stream/StreamHelper": 29,
            "./utf8": 31,
            "./utils": 32,
            "./zipObject": 35,
          },
        ],
        16: [
          function (t, e, a) {
            "use strict";
            e.exports = t("stream");
          },
          { stream: void 0 },
        ],
        17: [
          function (t, e, a) {
            "use strict";
            var s = t("./DataReader");
            function i(o) {
              s.call(this, o);
              for (var r = 0; r < this.data.length; r++) o[r] = 255 & o[r];
            }
            t("../utils").inherits(i, s),
              (i.prototype.byteAt = function (o) {
                return this.data[this.zero + o];
              }),
              (i.prototype.lastIndexOfSignature = function (o) {
                for (var r = o.charCodeAt(0), u = o.charCodeAt(1), d = o.charCodeAt(2), p = o.charCodeAt(3), m = this.length - 4; 0 <= m; --m)
                  if (this.data[m] === r && this.data[m + 1] === u && this.data[m + 2] === d && this.data[m + 3] === p) return m - this.zero;
                return -1;
              }),
              (i.prototype.readAndCheckSignature = function (o) {
                var r = o.charCodeAt(0),
                  u = o.charCodeAt(1),
                  d = o.charCodeAt(2),
                  p = o.charCodeAt(3),
                  m = this.readData(4);
                return r === m[0] && u === m[1] && d === m[2] && p === m[3];
              }),
              (i.prototype.readData = function (o) {
                if ((this.checkOffset(o), o === 0)) return [];
                var r = this.data.slice(this.zero + this.index, this.zero + this.index + o);
                return (this.index += o), r;
              }),
              (e.exports = i);
          },
          { "../utils": 32, "./DataReader": 18 },
        ],
        18: [
          function (t, e, a) {
            "use strict";
            var s = t("../utils");
            function i(o) {
              (this.data = o), (this.length = o.length), (this.index = 0), (this.zero = 0);
            }
            (i.prototype = {
              checkOffset: function (o) {
                this.checkIndex(this.index + o);
              },
              checkIndex: function (o) {
                if (this.length < this.zero + o || o < 0)
                  throw new Error("End of data reached (data length = " + this.length + ", asked index = " + o + "). Corrupted zip ?");
              },
              setIndex: function (o) {
                this.checkIndex(o), (this.index = o);
              },
              skip: function (o) {
                this.setIndex(this.index + o);
              },
              byteAt: function () {},
              readInt: function (o) {
                var r,
                  u = 0;
                for (this.checkOffset(o), r = this.index + o - 1; r >= this.index; r--) u = (u << 8) + this.byteAt(r);
                return (this.index += o), u;
              },
              readString: function (o) {
                return s.transformTo("string", this.readData(o));
              },
              readData: function () {},
              lastIndexOfSignature: function () {},
              readAndCheckSignature: function () {},
              readDate: function () {
                var o = this.readInt(4);
                return new Date(Date.UTC(1980 + ((o >> 25) & 127), ((o >> 21) & 15) - 1, (o >> 16) & 31, (o >> 11) & 31, (o >> 5) & 63, (31 & o) << 1));
              },
            }),
              (e.exports = i);
          },
          { "../utils": 32 },
        ],
        19: [
          function (t, e, a) {
            "use strict";
            var s = t("./Uint8ArrayReader");
            function i(o) {
              s.call(this, o);
            }
            t("../utils").inherits(i, s),
              (i.prototype.readData = function (o) {
                this.checkOffset(o);
                var r = this.data.slice(this.zero + this.index, this.zero + this.index + o);
                return (this.index += o), r;
              }),
              (e.exports = i);
          },
          { "../utils": 32, "./Uint8ArrayReader": 21 },
        ],
        20: [
          function (t, e, a) {
            "use strict";
            var s = t("./DataReader");
            function i(o) {
              s.call(this, o);
            }
            t("../utils").inherits(i, s),
              (i.prototype.byteAt = function (o) {
                return this.data.charCodeAt(this.zero + o);
              }),
              (i.prototype.lastIndexOfSignature = function (o) {
                return this.data.lastIndexOf(o) - this.zero;
              }),
              (i.prototype.readAndCheckSignature = function (o) {
                return o === this.readData(4);
              }),
              (i.prototype.readData = function (o) {
                this.checkOffset(o);
                var r = this.data.slice(this.zero + this.index, this.zero + this.index + o);
                return (this.index += o), r;
              }),
              (e.exports = i);
          },
          { "../utils": 32, "./DataReader": 18 },
        ],
        21: [
          function (t, e, a) {
            "use strict";
            var s = t("./ArrayReader");
            function i(o) {
              s.call(this, o);
            }
            t("../utils").inherits(i, s),
              (i.prototype.readData = function (o) {
                if ((this.checkOffset(o), o === 0)) return new Uint8Array(0);
                var r = this.data.subarray(this.zero + this.index, this.zero + this.index + o);
                return (this.index += o), r;
              }),
              (e.exports = i);
          },
          { "../utils": 32, "./ArrayReader": 17 },
        ],
        22: [
          function (t, e, a) {
            "use strict";
            var s = t("../utils"),
              i = t("../support"),
              o = t("./ArrayReader"),
              r = t("./StringReader"),
              u = t("./NodeBufferReader"),
              d = t("./Uint8ArrayReader");
            e.exports = function (p) {
              var m = s.getTypeOf(p);
              return (
                s.checkSupport(m),
                m !== "string" || i.uint8array
                  ? m === "nodebuffer"
                    ? new u(p)
                    : i.uint8array
                      ? new d(s.transformTo("uint8array", p))
                      : new o(s.transformTo("array", p))
                  : new r(p)
              );
            };
          },
          { "../support": 30, "../utils": 32, "./ArrayReader": 17, "./NodeBufferReader": 19, "./StringReader": 20, "./Uint8ArrayReader": 21 },
        ],
        23: [
          function (t, e, a) {
            "use strict";
            (a.LOCAL_FILE_HEADER = "PK"),
              (a.CENTRAL_FILE_HEADER = "PK"),
              (a.CENTRAL_DIRECTORY_END = "PK"),
              (a.ZIP64_CENTRAL_DIRECTORY_LOCATOR = "PK\x07"),
              (a.ZIP64_CENTRAL_DIRECTORY_END = "PK"),
              (a.DATA_DESCRIPTOR = "PK\x07\b");
          },
          {},
        ],
        24: [
          function (t, e, a) {
            "use strict";
            var s = t("./GenericWorker"),
              i = t("../utils");
            function o(r) {
              s.call(this, "ConvertWorker to " + r), (this.destType = r);
            }
            i.inherits(o, s),
              (o.prototype.processChunk = function (r) {
                this.push({ data: i.transformTo(this.destType, r.data), meta: r.meta });
              }),
              (e.exports = o);
          },
          { "../utils": 32, "./GenericWorker": 28 },
        ],
        25: [
          function (t, e, a) {
            "use strict";
            var s = t("./GenericWorker"),
              i = t("../crc32");
            function o() {
              s.call(this, "Crc32Probe"), this.withStreamInfo("crc32", 0);
            }
            t("../utils").inherits(o, s),
              (o.prototype.processChunk = function (r) {
                (this.streamInfo.crc32 = i(r.data, this.streamInfo.crc32 || 0)), this.push(r);
              }),
              (e.exports = o);
          },
          { "../crc32": 4, "../utils": 32, "./GenericWorker": 28 },
        ],
        26: [
          function (t, e, a) {
            "use strict";
            var s = t("../utils"),
              i = t("./GenericWorker");
            function o(r) {
              i.call(this, "DataLengthProbe for " + r), (this.propName = r), this.withStreamInfo(r, 0);
            }
            s.inherits(o, i),
              (o.prototype.processChunk = function (r) {
                if (r) {
                  var u = this.streamInfo[this.propName] || 0;
                  this.streamInfo[this.propName] = u + r.data.length;
                }
                i.prototype.processChunk.call(this, r);
              }),
              (e.exports = o);
          },
          { "../utils": 32, "./GenericWorker": 28 },
        ],
        27: [
          function (t, e, a) {
            "use strict";
            var s = t("../utils"),
              i = t("./GenericWorker");
            function o(r) {
              i.call(this, "DataWorker");
              var u = this;
              (this.dataIsReady = !1),
                (this.index = 0),
                (this.max = 0),
                (this.data = null),
                (this.type = ""),
                (this._tickScheduled = !1),
                r.then(
                  function (d) {
                    (u.dataIsReady = !0), (u.data = d), (u.max = (d && d.length) || 0), (u.type = s.getTypeOf(d)), u.isPaused || u._tickAndRepeat();
                  },
                  function (d) {
                    u.error(d);
                  },
                );
            }
            s.inherits(o, i),
              (o.prototype.cleanUp = function () {
                i.prototype.cleanUp.call(this), (this.data = null);
              }),
              (o.prototype.resume = function () {
                return (
                  !!i.prototype.resume.call(this) &&
                  (!this._tickScheduled && this.dataIsReady && ((this._tickScheduled = !0), s.delay(this._tickAndRepeat, [], this)), !0)
                );
              }),
              (o.prototype._tickAndRepeat = function () {
                (this._tickScheduled = !1),
                  this.isPaused || this.isFinished || (this._tick(), this.isFinished || (s.delay(this._tickAndRepeat, [], this), (this._tickScheduled = !0)));
              }),
              (o.prototype._tick = function () {
                if (this.isPaused || this.isFinished) return !1;
                var r = null,
                  u = Math.min(this.max, this.index + 16384);
                if (this.index >= this.max) return this.end();
                switch (this.type) {
                  case "string":
                    r = this.data.substring(this.index, u);
                    break;
                  case "uint8array":
                    r = this.data.subarray(this.index, u);
                    break;
                  case "array":
                  case "nodebuffer":
                    r = this.data.slice(this.index, u);
                }
                return (this.index = u), this.push({ data: r, meta: { percent: this.max ? (this.index / this.max) * 100 : 0 } });
              }),
              (e.exports = o);
          },
          { "../utils": 32, "./GenericWorker": 28 },
        ],
        28: [
          function (t, e, a) {
            "use strict";
            function s(i) {
              (this.name = i || "default"),
                (this.streamInfo = {}),
                (this.generatedError = null),
                (this.extraStreamInfo = {}),
                (this.isPaused = !0),
                (this.isFinished = !1),
                (this.isLocked = !1),
                (this._listeners = { data: [], end: [], error: [] }),
                (this.previous = null);
            }
            (s.prototype = {
              push: function (i) {
                this.emit("data", i);
              },
              end: function () {
                if (this.isFinished) return !1;
                this.flush();
                try {
                  this.emit("end"), this.cleanUp(), (this.isFinished = !0);
                } catch (i) {
                  this.emit("error", i);
                }
                return !0;
              },
              error: function (i) {
                return (
                  !this.isFinished &&
                  (this.isPaused
                    ? (this.generatedError = i)
                    : ((this.isFinished = !0), this.emit("error", i), this.previous && this.previous.error(i), this.cleanUp()),
                  !0)
                );
              },
              on: function (i, o) {
                return this._listeners[i].push(o), this;
              },
              cleanUp: function () {
                (this.streamInfo = this.generatedError = this.extraStreamInfo = null), (this._listeners = []);
              },
              emit: function (i, o) {
                if (this._listeners[i]) for (var r = 0; r < this._listeners[i].length; r++) this._listeners[i][r].call(this, o);
              },
              pipe: function (i) {
                return i.registerPrevious(this);
              },
              registerPrevious: function (i) {
                if (this.isLocked) throw new Error("The stream '" + this + "' has already been used.");
                (this.streamInfo = i.streamInfo), this.mergeStreamInfo(), (this.previous = i);
                var o = this;
                return (
                  i.on("data", function (r) {
                    o.processChunk(r);
                  }),
                  i.on("end", function () {
                    o.end();
                  }),
                  i.on("error", function (r) {
                    o.error(r);
                  }),
                  this
                );
              },
              pause: function () {
                return !this.isPaused && !this.isFinished && ((this.isPaused = !0), this.previous && this.previous.pause(), !0);
              },
              resume: function () {
                if (!this.isPaused || this.isFinished) return !1;
                var i = (this.isPaused = !1);
                return this.generatedError && (this.error(this.generatedError), (i = !0)), this.previous && this.previous.resume(), !i;
              },
              flush: function () {},
              processChunk: function (i) {
                this.push(i);
              },
              withStreamInfo: function (i, o) {
                return (this.extraStreamInfo[i] = o), this.mergeStreamInfo(), this;
              },
              mergeStreamInfo: function () {
                for (var i in this.extraStreamInfo)
                  Object.prototype.hasOwnProperty.call(this.extraStreamInfo, i) && (this.streamInfo[i] = this.extraStreamInfo[i]);
              },
              lock: function () {
                if (this.isLocked) throw new Error("The stream '" + this + "' has already been used.");
                (this.isLocked = !0), this.previous && this.previous.lock();
              },
              toString: function () {
                var i = "Worker " + this.name;
                return this.previous ? this.previous + " -> " + i : i;
              },
            }),
              (e.exports = s);
          },
          {},
        ],
        29: [
          function (t, e, a) {
            "use strict";
            var s = t("../utils"),
              i = t("./ConvertWorker"),
              o = t("./GenericWorker"),
              r = t("../base64"),
              u = t("../support"),
              d = t("../external"),
              p = null;
            if (u.nodestream)
              try {
                p = t("../nodejs/NodejsStreamOutputAdapter");
              } catch {}
            function m(y, f) {
              return new d.Promise(function (v, g) {
                var C = [],
                  j = y._internalType,
                  w = y._outputType,
                  k = y._mimeType;
                y.on("data", function ($, A) {
                  C.push($), f && f(A);
                })
                  .on("error", function ($) {
                    (C = []), g($);
                  })
                  .on("end", function () {
                    try {
                      var $ = (function (A, N, I) {
                        switch (A) {
                          case "blob":
                            return s.newBlob(s.transformTo("arraybuffer", N), I);
                          case "base64":
                            return r.encode(N);
                          default:
                            return s.transformTo(A, N);
                        }
                      })(
                        w,
                        (function (A, N) {
                          var I,
                            T = 0,
                            D = null,
                            x = 0;
                          for (I = 0; I < N.length; I++) x += N[I].length;
                          switch (A) {
                            case "string":
                              return N.join("");
                            case "array":
                              return Array.prototype.concat.apply([], N);
                            case "uint8array":
                              for (D = new Uint8Array(x), I = 0; I < N.length; I++) D.set(N[I], T), (T += N[I].length);
                              return D;
                            case "nodebuffer":
                              return Buffer.concat(N);
                            default:
                              throw new Error("concat : unsupported type '" + A + "'");
                          }
                        })(j, C),
                        k,
                      );
                      v($);
                    } catch (A) {
                      g(A);
                    }
                    C = [];
                  })
                  .resume();
              });
            }
            function c(y, f, v) {
              var g = f;
              switch (f) {
                case "blob":
                case "arraybuffer":
                  g = "uint8array";
                  break;
                case "base64":
                  g = "string";
              }
              try {
                (this._internalType = g), (this._outputType = f), (this._mimeType = v), s.checkSupport(g), (this._worker = y.pipe(new i(g))), y.lock();
              } catch (C) {
                (this._worker = new o("error")), this._worker.error(C);
              }
            }
            (c.prototype = {
              accumulate: function (y) {
                return m(this, y);
              },
              on: function (y, f) {
                var v = this;
                return (
                  y === "data"
                    ? this._worker.on(y, function (g) {
                        f.call(v, g.data, g.meta);
                      })
                    : this._worker.on(y, function () {
                        s.delay(f, arguments, v);
                      }),
                  this
                );
              },
              resume: function () {
                return s.delay(this._worker.resume, [], this._worker), this;
              },
              pause: function () {
                return this._worker.pause(), this;
              },
              toNodejsStream: function (y) {
                if ((s.checkSupport("nodestream"), this._outputType !== "nodebuffer")) throw new Error(this._outputType + " is not supported by this method");
                return new p(this, { objectMode: this._outputType !== "nodebuffer" }, y);
              },
            }),
              (e.exports = c);
          },
          {
            "../base64": 1,
            "../external": 6,
            "../nodejs/NodejsStreamOutputAdapter": 13,
            "../support": 30,
            "../utils": 32,
            "./ConvertWorker": 24,
            "./GenericWorker": 28,
          },
        ],
        30: [
          function (t, e, a) {
            "use strict";
            if (
              ((a.base64 = !0),
              (a.array = !0),
              (a.string = !0),
              (a.arraybuffer = typeof ArrayBuffer < "u" && typeof Uint8Array < "u"),
              (a.nodebuffer = typeof Buffer < "u"),
              (a.uint8array = typeof Uint8Array < "u"),
              typeof ArrayBuffer > "u")
            )
              a.blob = !1;
            else {
              var s = new ArrayBuffer(0);
              try {
                a.blob = new Blob([s], { type: "application/zip" }).size === 0;
              } catch {
                try {
                  var i = new (self.BlobBuilder || self.WebKitBlobBuilder || self.MozBlobBuilder || self.MSBlobBuilder)();
                  i.append(s), (a.blob = i.getBlob("application/zip").size === 0);
                } catch {
                  a.blob = !1;
                }
              }
            }
            try {
              a.nodestream = !!t("readable-stream").Readable;
            } catch {
              a.nodestream = !1;
            }
          },
          { "readable-stream": 16 },
        ],
        31: [
          function (t, e, a) {
            "use strict";
            for (var s = t("./utils"), i = t("./support"), o = t("./nodejsUtils"), r = t("./stream/GenericWorker"), u = new Array(256), d = 0; d < 256; d++)
              u[d] = 252 <= d ? 6 : 248 <= d ? 5 : 240 <= d ? 4 : 224 <= d ? 3 : 192 <= d ? 2 : 1;
            u[254] = u[254] = 1;
            function p() {
              r.call(this, "utf-8 decode"), (this.leftOver = null);
            }
            function m() {
              r.call(this, "utf-8 encode");
            }
            (a.utf8encode = function (c) {
              return i.nodebuffer
                ? o.newBufferFrom(c, "utf-8")
                : (function (y) {
                    var f,
                      v,
                      g,
                      C,
                      j,
                      w = y.length,
                      k = 0;
                    for (C = 0; C < w; C++)
                      (64512 & (v = y.charCodeAt(C))) == 55296 &&
                        C + 1 < w &&
                        (64512 & (g = y.charCodeAt(C + 1))) == 56320 &&
                        ((v = 65536 + ((v - 55296) << 10) + (g - 56320)), C++),
                        (k += v < 128 ? 1 : v < 2048 ? 2 : v < 65536 ? 3 : 4);
                    for (f = i.uint8array ? new Uint8Array(k) : new Array(k), C = j = 0; j < k; C++)
                      (64512 & (v = y.charCodeAt(C))) == 55296 &&
                        C + 1 < w &&
                        (64512 & (g = y.charCodeAt(C + 1))) == 56320 &&
                        ((v = 65536 + ((v - 55296) << 10) + (g - 56320)), C++),
                        v < 128
                          ? (f[j++] = v)
                          : (v < 2048
                              ? (f[j++] = 192 | (v >>> 6))
                              : (v < 65536 ? (f[j++] = 224 | (v >>> 12)) : ((f[j++] = 240 | (v >>> 18)), (f[j++] = 128 | ((v >>> 12) & 63))),
                                (f[j++] = 128 | ((v >>> 6) & 63))),
                            (f[j++] = 128 | (63 & v)));
                    return f;
                  })(c);
            }),
              (a.utf8decode = function (c) {
                return i.nodebuffer
                  ? s.transformTo("nodebuffer", c).toString("utf-8")
                  : (function (y) {
                      var f,
                        v,
                        g,
                        C,
                        j = y.length,
                        w = new Array(2 * j);
                      for (f = v = 0; f < j; )
                        if ((g = y[f++]) < 128) w[v++] = g;
                        else if (4 < (C = u[g])) (w[v++] = 65533), (f += C - 1);
                        else {
                          for (g &= C === 2 ? 31 : C === 3 ? 15 : 7; 1 < C && f < j; ) (g = (g << 6) | (63 & y[f++])), C--;
                          1 < C
                            ? (w[v++] = 65533)
                            : g < 65536
                              ? (w[v++] = g)
                              : ((g -= 65536), (w[v++] = 55296 | ((g >> 10) & 1023)), (w[v++] = 56320 | (1023 & g)));
                        }
                      return w.length !== v && (w.subarray ? (w = w.subarray(0, v)) : (w.length = v)), s.applyFromCharCode(w);
                    })((c = s.transformTo(i.uint8array ? "uint8array" : "array", c)));
              }),
              s.inherits(p, r),
              (p.prototype.processChunk = function (c) {
                var y = s.transformTo(i.uint8array ? "uint8array" : "array", c.data);
                if (this.leftOver && this.leftOver.length) {
                  if (i.uint8array) {
                    var f = y;
                    (y = new Uint8Array(f.length + this.leftOver.length)).set(this.leftOver, 0), y.set(f, this.leftOver.length);
                  } else y = this.leftOver.concat(y);
                  this.leftOver = null;
                }
                var v = (function (C, j) {
                    var w;
                    for ((j = j || C.length) > C.length && (j = C.length), w = j - 1; 0 <= w && (192 & C[w]) == 128; ) w--;
                    return w < 0 || w === 0 ? j : w + u[C[w]] > j ? w : j;
                  })(y),
                  g = y;
                v !== y.length &&
                  (i.uint8array
                    ? ((g = y.subarray(0, v)), (this.leftOver = y.subarray(v, y.length)))
                    : ((g = y.slice(0, v)), (this.leftOver = y.slice(v, y.length)))),
                  this.push({ data: a.utf8decode(g), meta: c.meta });
              }),
              (p.prototype.flush = function () {
                this.leftOver && this.leftOver.length && (this.push({ data: a.utf8decode(this.leftOver), meta: {} }), (this.leftOver = null));
              }),
              (a.Utf8DecodeWorker = p),
              s.inherits(m, r),
              (m.prototype.processChunk = function (c) {
                this.push({ data: a.utf8encode(c.data), meta: c.meta });
              }),
              (a.Utf8EncodeWorker = m);
          },
          { "./nodejsUtils": 14, "./stream/GenericWorker": 28, "./support": 30, "./utils": 32 },
        ],
        32: [
          function (t, e, a) {
            "use strict";
            var s = t("./support"),
              i = t("./base64"),
              o = t("./nodejsUtils"),
              r = t("./external");
            function u(f) {
              return f;
            }
            function d(f, v) {
              for (var g = 0; g < f.length; ++g) v[g] = 255 & f.charCodeAt(g);
              return v;
            }
            t("setimmediate"),
              (a.newBlob = function (f, v) {
                a.checkSupport("blob");
                try {
                  return new Blob([f], { type: v });
                } catch {
                  try {
                    var g = new (self.BlobBuilder || self.WebKitBlobBuilder || self.MozBlobBuilder || self.MSBlobBuilder)();
                    return g.append(f), g.getBlob(v);
                  } catch {
                    throw new Error("Bug : can't construct the Blob.");
                  }
                }
              });
            var p = {
              stringifyByChunk: function (f, v, g) {
                var C = [],
                  j = 0,
                  w = f.length;
                if (w <= g) return String.fromCharCode.apply(null, f);
                for (; j < w; )
                  v === "array" || v === "nodebuffer"
                    ? C.push(String.fromCharCode.apply(null, f.slice(j, Math.min(j + g, w))))
                    : C.push(String.fromCharCode.apply(null, f.subarray(j, Math.min(j + g, w)))),
                    (j += g);
                return C.join("");
              },
              stringifyByChar: function (f) {
                for (var v = "", g = 0; g < f.length; g++) v += String.fromCharCode(f[g]);
                return v;
              },
              applyCanBeUsed: {
                uint8array: (function () {
                  try {
                    return s.uint8array && String.fromCharCode.apply(null, new Uint8Array(1)).length === 1;
                  } catch {
                    return !1;
                  }
                })(),
                nodebuffer: (function () {
                  try {
                    return s.nodebuffer && String.fromCharCode.apply(null, o.allocBuffer(1)).length === 1;
                  } catch {
                    return !1;
                  }
                })(),
              },
            };
            function m(f) {
              var v = 65536,
                g = a.getTypeOf(f),
                C = !0;
              if ((g === "uint8array" ? (C = p.applyCanBeUsed.uint8array) : g === "nodebuffer" && (C = p.applyCanBeUsed.nodebuffer), C))
                for (; 1 < v; )
                  try {
                    return p.stringifyByChunk(f, g, v);
                  } catch {
                    v = Math.floor(v / 2);
                  }
              return p.stringifyByChar(f);
            }
            function c(f, v) {
              for (var g = 0; g < f.length; g++) v[g] = f[g];
              return v;
            }
            a.applyFromCharCode = m;
            var y = {};
            (y.string = {
              string: u,
              array: function (f) {
                return d(f, new Array(f.length));
              },
              arraybuffer: function (f) {
                return y.string.uint8array(f).buffer;
              },
              uint8array: function (f) {
                return d(f, new Uint8Array(f.length));
              },
              nodebuffer: function (f) {
                return d(f, o.allocBuffer(f.length));
              },
            }),
              (y.array = {
                string: m,
                array: u,
                arraybuffer: function (f) {
                  return new Uint8Array(f).buffer;
                },
                uint8array: function (f) {
                  return new Uint8Array(f);
                },
                nodebuffer: function (f) {
                  return o.newBufferFrom(f);
                },
              }),
              (y.arraybuffer = {
                string: function (f) {
                  return m(new Uint8Array(f));
                },
                array: function (f) {
                  return c(new Uint8Array(f), new Array(f.byteLength));
                },
                arraybuffer: u,
                uint8array: function (f) {
                  return new Uint8Array(f);
                },
                nodebuffer: function (f) {
                  return o.newBufferFrom(new Uint8Array(f));
                },
              }),
              (y.uint8array = {
                string: m,
                array: function (f) {
                  return c(f, new Array(f.length));
                },
                arraybuffer: function (f) {
                  return f.buffer;
                },
                uint8array: u,
                nodebuffer: function (f) {
                  return o.newBufferFrom(f);
                },
              }),
              (y.nodebuffer = {
                string: m,
                array: function (f) {
                  return c(f, new Array(f.length));
                },
                arraybuffer: function (f) {
                  return y.nodebuffer.uint8array(f).buffer;
                },
                uint8array: function (f) {
                  return c(f, new Uint8Array(f.length));
                },
                nodebuffer: u,
              }),
              (a.transformTo = function (f, v) {
                if (((v = v || ""), !f)) return v;
                a.checkSupport(f);
                var g = a.getTypeOf(v);
                return y[g][f](v);
              }),
              (a.resolve = function (f) {
                for (var v = f.split("/"), g = [], C = 0; C < v.length; C++) {
                  var j = v[C];
                  j === "." || (j === "" && C !== 0 && C !== v.length - 1) || (j === ".." ? g.pop() : g.push(j));
                }
                return g.join("/");
              }),
              (a.getTypeOf = function (f) {
                return typeof f == "string"
                  ? "string"
                  : Object.prototype.toString.call(f) === "[object Array]"
                    ? "array"
                    : s.nodebuffer && o.isBuffer(f)
                      ? "nodebuffer"
                      : s.uint8array && f instanceof Uint8Array
                        ? "uint8array"
                        : s.arraybuffer && f instanceof ArrayBuffer
                          ? "arraybuffer"
                          : void 0;
              }),
              (a.checkSupport = function (f) {
                if (!s[f.toLowerCase()]) throw new Error(f + " is not supported by this platform");
              }),
              (a.MAX_VALUE_16BITS = 65535),
              (a.MAX_VALUE_32BITS = -1),
              (a.pretty = function (f) {
                var v,
                  g,
                  C = "";
                for (g = 0; g < (f || "").length; g++) C += "\\x" + ((v = f.charCodeAt(g)) < 16 ? "0" : "") + v.toString(16).toUpperCase();
                return C;
              }),
              (a.delay = function (f, v, g) {
                setImmediate(function () {
                  f.apply(g || null, v || []);
                });
              }),
              (a.inherits = function (f, v) {
                function g() {}
                (g.prototype = v.prototype), (f.prototype = new g());
              }),
              (a.extend = function () {
                var f,
                  v,
                  g = {};
                for (f = 0; f < arguments.length; f++)
                  for (v in arguments[f]) Object.prototype.hasOwnProperty.call(arguments[f], v) && g[v] === void 0 && (g[v] = arguments[f][v]);
                return g;
              }),
              (a.prepareContent = function (f, v, g, C, j) {
                return r.Promise.resolve(v)
                  .then(function (w) {
                    return s.blob &&
                      (w instanceof Blob || ["[object File]", "[object Blob]"].indexOf(Object.prototype.toString.call(w)) !== -1) &&
                      typeof FileReader < "u"
                      ? new r.Promise(function (k, $) {
                          var A = new FileReader();
                          (A.onload = function (N) {
                            k(N.target.result);
                          }),
                            (A.onerror = function (N) {
                              $(N.target.error);
                            }),
                            A.readAsArrayBuffer(w);
                        })
                      : w;
                  })
                  .then(function (w) {
                    var k = a.getTypeOf(w);
                    return k
                      ? (k === "arraybuffer"
                          ? (w = a.transformTo("uint8array", w))
                          : k === "string" &&
                            (j
                              ? (w = i.decode(w))
                              : g &&
                                C !== !0 &&
                                (w = (function ($) {
                                  return d($, s.uint8array ? new Uint8Array($.length) : new Array($.length));
                                })(w))),
                        w)
                      : r.Promise.reject(
                          new Error("Can't read the data of '" + f + "'. Is it in a supported JavaScript type (String, Blob, ArrayBuffer, etc) ?"),
                        );
                  });
              });
          },
          { "./base64": 1, "./external": 6, "./nodejsUtils": 14, "./support": 30, setimmediate: 54 },
        ],
        33: [
          function (t, e, a) {
            "use strict";
            var s = t("./reader/readerFor"),
              i = t("./utils"),
              o = t("./signature"),
              r = t("./zipEntry"),
              u = t("./support");
            function d(p) {
              (this.files = []), (this.loadOptions = p);
            }
            (d.prototype = {
              checkSignature: function (p) {
                if (!this.reader.readAndCheckSignature(p)) {
                  this.reader.index -= 4;
                  var m = this.reader.readString(4);
                  throw new Error("Corrupted zip or bug: unexpected signature (" + i.pretty(m) + ", expected " + i.pretty(p) + ")");
                }
              },
              isSignature: function (p, m) {
                var c = this.reader.index;
                this.reader.setIndex(p);
                var y = this.reader.readString(4) === m;
                return this.reader.setIndex(c), y;
              },
              readBlockEndOfCentral: function () {
                (this.diskNumber = this.reader.readInt(2)),
                  (this.diskWithCentralDirStart = this.reader.readInt(2)),
                  (this.centralDirRecordsOnThisDisk = this.reader.readInt(2)),
                  (this.centralDirRecords = this.reader.readInt(2)),
                  (this.centralDirSize = this.reader.readInt(4)),
                  (this.centralDirOffset = this.reader.readInt(4)),
                  (this.zipCommentLength = this.reader.readInt(2));
                var p = this.reader.readData(this.zipCommentLength),
                  m = u.uint8array ? "uint8array" : "array",
                  c = i.transformTo(m, p);
                this.zipComment = this.loadOptions.decodeFileName(c);
              },
              readBlockZip64EndOfCentral: function () {
                (this.zip64EndOfCentralSize = this.reader.readInt(8)),
                  this.reader.skip(4),
                  (this.diskNumber = this.reader.readInt(4)),
                  (this.diskWithCentralDirStart = this.reader.readInt(4)),
                  (this.centralDirRecordsOnThisDisk = this.reader.readInt(8)),
                  (this.centralDirRecords = this.reader.readInt(8)),
                  (this.centralDirSize = this.reader.readInt(8)),
                  (this.centralDirOffset = this.reader.readInt(8)),
                  (this.zip64ExtensibleData = {});
                for (var p, m, c, y = this.zip64EndOfCentralSize - 44; 0 < y; )
                  (p = this.reader.readInt(2)),
                    (m = this.reader.readInt(4)),
                    (c = this.reader.readData(m)),
                    (this.zip64ExtensibleData[p] = { id: p, length: m, value: c });
              },
              readBlockZip64EndOfCentralLocator: function () {
                if (
                  ((this.diskWithZip64CentralDirStart = this.reader.readInt(4)),
                  (this.relativeOffsetEndOfZip64CentralDir = this.reader.readInt(8)),
                  (this.disksCount = this.reader.readInt(4)),
                  1 < this.disksCount)
                )
                  throw new Error("Multi-volumes zip are not supported");
              },
              readLocalFiles: function () {
                var p, m;
                for (p = 0; p < this.files.length; p++)
                  (m = this.files[p]),
                    this.reader.setIndex(m.localHeaderOffset),
                    this.checkSignature(o.LOCAL_FILE_HEADER),
                    m.readLocalPart(this.reader),
                    m.handleUTF8(),
                    m.processAttributes();
              },
              readCentralDir: function () {
                var p;
                for (this.reader.setIndex(this.centralDirOffset); this.reader.readAndCheckSignature(o.CENTRAL_FILE_HEADER); )
                  (p = new r({ zip64: this.zip64 }, this.loadOptions)).readCentralPart(this.reader), this.files.push(p);
                if (this.centralDirRecords !== this.files.length && this.centralDirRecords !== 0 && this.files.length === 0)
                  throw new Error("Corrupted zip or bug: expected " + this.centralDirRecords + " records in central dir, got " + this.files.length);
              },
              readEndOfCentral: function () {
                var p = this.reader.lastIndexOfSignature(o.CENTRAL_DIRECTORY_END);
                if (p < 0)
                  throw this.isSignature(0, o.LOCAL_FILE_HEADER)
                    ? new Error("Corrupted zip: can't find end of central directory")
                    : new Error(
                        "Can't find end of central directory : is this a zip file ? If it is, see https://stuk.github.io/jszip/documentation/howto/read_zip.html",
                      );
                this.reader.setIndex(p);
                var m = p;
                if (
                  (this.checkSignature(o.CENTRAL_DIRECTORY_END),
                  this.readBlockEndOfCentral(),
                  this.diskNumber === i.MAX_VALUE_16BITS ||
                    this.diskWithCentralDirStart === i.MAX_VALUE_16BITS ||
                    this.centralDirRecordsOnThisDisk === i.MAX_VALUE_16BITS ||
                    this.centralDirRecords === i.MAX_VALUE_16BITS ||
                    this.centralDirSize === i.MAX_VALUE_32BITS ||
                    this.centralDirOffset === i.MAX_VALUE_32BITS)
                ) {
                  if (((this.zip64 = !0), (p = this.reader.lastIndexOfSignature(o.ZIP64_CENTRAL_DIRECTORY_LOCATOR)) < 0))
                    throw new Error("Corrupted zip: can't find the ZIP64 end of central directory locator");
                  if (
                    (this.reader.setIndex(p),
                    this.checkSignature(o.ZIP64_CENTRAL_DIRECTORY_LOCATOR),
                    this.readBlockZip64EndOfCentralLocator(),
                    !this.isSignature(this.relativeOffsetEndOfZip64CentralDir, o.ZIP64_CENTRAL_DIRECTORY_END) &&
                      ((this.relativeOffsetEndOfZip64CentralDir = this.reader.lastIndexOfSignature(o.ZIP64_CENTRAL_DIRECTORY_END)),
                      this.relativeOffsetEndOfZip64CentralDir < 0))
                  )
                    throw new Error("Corrupted zip: can't find the ZIP64 end of central directory");
                  this.reader.setIndex(this.relativeOffsetEndOfZip64CentralDir),
                    this.checkSignature(o.ZIP64_CENTRAL_DIRECTORY_END),
                    this.readBlockZip64EndOfCentral();
                }
                var c = this.centralDirOffset + this.centralDirSize;
                this.zip64 && ((c += 20), (c += 12 + this.zip64EndOfCentralSize));
                var y = m - c;
                if (0 < y) this.isSignature(m, o.CENTRAL_FILE_HEADER) || (this.reader.zero = y);
                else if (y < 0) throw new Error("Corrupted zip: missing " + Math.abs(y) + " bytes.");
              },
              prepareReader: function (p) {
                this.reader = s(p);
              },
              load: function (p) {
                this.prepareReader(p), this.readEndOfCentral(), this.readCentralDir(), this.readLocalFiles();
              },
            }),
              (e.exports = d);
          },
          { "./reader/readerFor": 22, "./signature": 23, "./support": 30, "./utils": 32, "./zipEntry": 34 },
        ],
        34: [
          function (t, e, a) {
            "use strict";
            var s = t("./reader/readerFor"),
              i = t("./utils"),
              o = t("./compressedObject"),
              r = t("./crc32"),
              u = t("./utf8"),
              d = t("./compressions"),
              p = t("./support");
            function m(c, y) {
              (this.options = c), (this.loadOptions = y);
            }
            (m.prototype = {
              isEncrypted: function () {
                return (1 & this.bitFlag) == 1;
              },
              useUTF8: function () {
                return (2048 & this.bitFlag) == 2048;
              },
              readLocalPart: function (c) {
                var y, f;
                if (
                  (c.skip(22),
                  (this.fileNameLength = c.readInt(2)),
                  (f = c.readInt(2)),
                  (this.fileName = c.readData(this.fileNameLength)),
                  c.skip(f),
                  this.compressedSize === -1 || this.uncompressedSize === -1)
                )
                  throw new Error(
                    "Bug or corrupted zip : didn't get enough information from the central directory (compressedSize === -1 || uncompressedSize === -1)",
                  );
                if (
                  (y = (function (v) {
                    for (var g in d) if (Object.prototype.hasOwnProperty.call(d, g) && d[g].magic === v) return d[g];
                    return null;
                  })(this.compressionMethod)) === null
                )
                  throw new Error(
                    "Corrupted zip : compression " +
                      i.pretty(this.compressionMethod) +
                      " unknown (inner file : " +
                      i.transformTo("string", this.fileName) +
                      ")",
                  );
                this.decompressed = new o(this.compressedSize, this.uncompressedSize, this.crc32, y, c.readData(this.compressedSize));
              },
              readCentralPart: function (c) {
                (this.versionMadeBy = c.readInt(2)),
                  c.skip(2),
                  (this.bitFlag = c.readInt(2)),
                  (this.compressionMethod = c.readString(2)),
                  (this.date = c.readDate()),
                  (this.crc32 = c.readInt(4)),
                  (this.compressedSize = c.readInt(4)),
                  (this.uncompressedSize = c.readInt(4));
                var y = c.readInt(2);
                if (
                  ((this.extraFieldsLength = c.readInt(2)),
                  (this.fileCommentLength = c.readInt(2)),
                  (this.diskNumberStart = c.readInt(2)),
                  (this.internalFileAttributes = c.readInt(2)),
                  (this.externalFileAttributes = c.readInt(4)),
                  (this.localHeaderOffset = c.readInt(4)),
                  this.isEncrypted())
                )
                  throw new Error("Encrypted zip are not supported");
                c.skip(y), this.readExtraFields(c), this.parseZIP64ExtraField(c), (this.fileComment = c.readData(this.fileCommentLength));
              },
              processAttributes: function () {
                (this.unixPermissions = null), (this.dosPermissions = null);
                var c = this.versionMadeBy >> 8;
                (this.dir = !!(16 & this.externalFileAttributes)),
                  c == 0 && (this.dosPermissions = 63 & this.externalFileAttributes),
                  c == 3 && (this.unixPermissions = (this.externalFileAttributes >> 16) & 65535),
                  this.dir || this.fileNameStr.slice(-1) !== "/" || (this.dir = !0);
              },
              parseZIP64ExtraField: function () {
                if (this.extraFields[1]) {
                  var c = s(this.extraFields[1].value);
                  this.uncompressedSize === i.MAX_VALUE_32BITS && (this.uncompressedSize = c.readInt(8)),
                    this.compressedSize === i.MAX_VALUE_32BITS && (this.compressedSize = c.readInt(8)),
                    this.localHeaderOffset === i.MAX_VALUE_32BITS && (this.localHeaderOffset = c.readInt(8)),
                    this.diskNumberStart === i.MAX_VALUE_32BITS && (this.diskNumberStart = c.readInt(4));
                }
              },
              readExtraFields: function (c) {
                var y,
                  f,
                  v,
                  g = c.index + this.extraFieldsLength;
                for (this.extraFields || (this.extraFields = {}); c.index + 4 < g; )
                  (y = c.readInt(2)), (f = c.readInt(2)), (v = c.readData(f)), (this.extraFields[y] = { id: y, length: f, value: v });
                c.setIndex(g);
              },
              handleUTF8: function () {
                var c = p.uint8array ? "uint8array" : "array";
                if (this.useUTF8()) (this.fileNameStr = u.utf8decode(this.fileName)), (this.fileCommentStr = u.utf8decode(this.fileComment));
                else {
                  var y = this.findExtraFieldUnicodePath();
                  if (y !== null) this.fileNameStr = y;
                  else {
                    var f = i.transformTo(c, this.fileName);
                    this.fileNameStr = this.loadOptions.decodeFileName(f);
                  }
                  var v = this.findExtraFieldUnicodeComment();
                  if (v !== null) this.fileCommentStr = v;
                  else {
                    var g = i.transformTo(c, this.fileComment);
                    this.fileCommentStr = this.loadOptions.decodeFileName(g);
                  }
                }
              },
              findExtraFieldUnicodePath: function () {
                var c = this.extraFields[28789];
                if (c) {
                  var y = s(c.value);
                  return y.readInt(1) !== 1 || r(this.fileName) !== y.readInt(4) ? null : u.utf8decode(y.readData(c.length - 5));
                }
                return null;
              },
              findExtraFieldUnicodeComment: function () {
                var c = this.extraFields[25461];
                if (c) {
                  var y = s(c.value);
                  return y.readInt(1) !== 1 || r(this.fileComment) !== y.readInt(4) ? null : u.utf8decode(y.readData(c.length - 5));
                }
                return null;
              },
            }),
              (e.exports = m);
          },
          { "./compressedObject": 2, "./compressions": 3, "./crc32": 4, "./reader/readerFor": 22, "./support": 30, "./utf8": 31, "./utils": 32 },
        ],
        35: [
          function (t, e, a) {
            "use strict";
            function s(y, f, v) {
              (this.name = y),
                (this.dir = v.dir),
                (this.date = v.date),
                (this.comment = v.comment),
                (this.unixPermissions = v.unixPermissions),
                (this.dosPermissions = v.dosPermissions),
                (this._data = f),
                (this._dataBinary = v.binary),
                (this.options = { compression: v.compression, compressionOptions: v.compressionOptions });
            }
            var i = t("./stream/StreamHelper"),
              o = t("./stream/DataWorker"),
              r = t("./utf8"),
              u = t("./compressedObject"),
              d = t("./stream/GenericWorker");
            s.prototype = {
              internalStream: function (y) {
                var f = null,
                  v = "string";
                try {
                  if (!y) throw new Error("No output type specified.");
                  var g = (v = y.toLowerCase()) === "string" || v === "text";
                  (v !== "binarystring" && v !== "text") || (v = "string"), (f = this._decompressWorker());
                  var C = !this._dataBinary;
                  C && !g && (f = f.pipe(new r.Utf8EncodeWorker())), !C && g && (f = f.pipe(new r.Utf8DecodeWorker()));
                } catch (j) {
                  (f = new d("error")).error(j);
                }
                return new i(f, v, "");
              },
              async: function (y, f) {
                return this.internalStream(y).accumulate(f);
              },
              nodeStream: function (y, f) {
                return this.internalStream(y || "nodebuffer").toNodejsStream(f);
              },
              _compressWorker: function (y, f) {
                if (this._data instanceof u && this._data.compression.magic === y.magic) return this._data.getCompressedWorker();
                var v = this._decompressWorker();
                return this._dataBinary || (v = v.pipe(new r.Utf8EncodeWorker())), u.createWorkerFrom(v, y, f);
              },
              _decompressWorker: function () {
                return this._data instanceof u ? this._data.getContentWorker() : this._data instanceof d ? this._data : new o(this._data);
              },
            };
            for (
              var p = ["asText", "asBinary", "asNodeBuffer", "asUint8Array", "asArrayBuffer"],
                m = function () {
                  throw new Error("This method has been removed in JSZip 3.0, please check the upgrade guide.");
                },
                c = 0;
              c < p.length;
              c++
            )
              s.prototype[p[c]] = m;
            e.exports = s;
          },
          { "./compressedObject": 2, "./stream/DataWorker": 27, "./stream/GenericWorker": 28, "./stream/StreamHelper": 29, "./utf8": 31 },
        ],
        36: [
          function (t, e, a) {
            (function (s) {
              "use strict";
              var i,
                o,
                r = s.MutationObserver || s.WebKitMutationObserver;
              if (r) {
                var u = 0,
                  d = new r(y),
                  p = s.document.createTextNode("");
                d.observe(p, { characterData: !0 }),
                  (i = function () {
                    p.data = u = ++u % 2;
                  });
              } else if (s.setImmediate || s.MessageChannel === void 0)
                i =
                  "document" in s && "onreadystatechange" in s.document.createElement("script")
                    ? function () {
                        var f = s.document.createElement("script");
                        (f.onreadystatechange = function () {
                          y(), (f.onreadystatechange = null), f.parentNode.removeChild(f), (f = null);
                        }),
                          s.document.documentElement.appendChild(f);
                      }
                    : function () {
                        setTimeout(y, 0);
                      };
              else {
                var m = new s.MessageChannel();
                (m.port1.onmessage = y),
                  (i = function () {
                    m.port2.postMessage(0);
                  });
              }
              var c = [];
              function y() {
                var f, v;
                o = !0;
                for (var g = c.length; g; ) {
                  for (v = c, c = [], f = -1; ++f < g; ) v[f]();
                  g = c.length;
                }
                o = !1;
              }
              e.exports = function (f) {
                c.push(f) !== 1 || o || i();
              };
            }).call(this, typeof global < "u" ? global : typeof self < "u" ? self : typeof window < "u" ? window : {});
          },
          {},
        ],
        37: [
          function (t, e, a) {
            "use strict";
            var s = t("immediate");
            function i() {}
            var o = {},
              r = ["REJECTED"],
              u = ["FULFILLED"],
              d = ["PENDING"];
            function p(g) {
              if (typeof g != "function") throw new TypeError("resolver must be a function");
              (this.state = d), (this.queue = []), (this.outcome = void 0), g !== i && f(this, g);
            }
            function m(g, C, j) {
              (this.promise = g),
                typeof C == "function" && ((this.onFulfilled = C), (this.callFulfilled = this.otherCallFulfilled)),
                typeof j == "function" && ((this.onRejected = j), (this.callRejected = this.otherCallRejected));
            }
            function c(g, C, j) {
              s(function () {
                var w;
                try {
                  w = C(j);
                } catch (k) {
                  return o.reject(g, k);
                }
                w === g ? o.reject(g, new TypeError("Cannot resolve promise with itself")) : o.resolve(g, w);
              });
            }
            function y(g) {
              var C = g && g.then;
              if (g && (typeof g == "object" || typeof g == "function") && typeof C == "function")
                return function () {
                  C.apply(g, arguments);
                };
            }
            function f(g, C) {
              var j = !1;
              function w(A) {
                j || ((j = !0), o.reject(g, A));
              }
              function k(A) {
                j || ((j = !0), o.resolve(g, A));
              }
              var $ = v(function () {
                C(k, w);
              });
              $.status === "error" && w($.value);
            }
            function v(g, C) {
              var j = {};
              try {
                (j.value = g(C)), (j.status = "success");
              } catch (w) {
                (j.status = "error"), (j.value = w);
              }
              return j;
            }
            ((e.exports = p).prototype.finally = function (g) {
              if (typeof g != "function") return this;
              var C = this.constructor;
              return this.then(
                function (j) {
                  return C.resolve(g()).then(function () {
                    return j;
                  });
                },
                function (j) {
                  return C.resolve(g()).then(function () {
                    throw j;
                  });
                },
              );
            }),
              (p.prototype.catch = function (g) {
                return this.then(null, g);
              }),
              (p.prototype.then = function (g, C) {
                if ((typeof g != "function" && this.state === u) || (typeof C != "function" && this.state === r)) return this;
                var j = new this.constructor(i);
                return this.state !== d ? c(j, this.state === u ? g : C, this.outcome) : this.queue.push(new m(j, g, C)), j;
              }),
              (m.prototype.callFulfilled = function (g) {
                o.resolve(this.promise, g);
              }),
              (m.prototype.otherCallFulfilled = function (g) {
                c(this.promise, this.onFulfilled, g);
              }),
              (m.prototype.callRejected = function (g) {
                o.reject(this.promise, g);
              }),
              (m.prototype.otherCallRejected = function (g) {
                c(this.promise, this.onRejected, g);
              }),
              (o.resolve = function (g, C) {
                var j = v(y, C);
                if (j.status === "error") return o.reject(g, j.value);
                var w = j.value;
                if (w) f(g, w);
                else {
                  (g.state = u), (g.outcome = C);
                  for (var k = -1, $ = g.queue.length; ++k < $; ) g.queue[k].callFulfilled(C);
                }
                return g;
              }),
              (o.reject = function (g, C) {
                (g.state = r), (g.outcome = C);
                for (var j = -1, w = g.queue.length; ++j < w; ) g.queue[j].callRejected(C);
                return g;
              }),
              (p.resolve = function (g) {
                return g instanceof this ? g : o.resolve(new this(i), g);
              }),
              (p.reject = function (g) {
                var C = new this(i);
                return o.reject(C, g);
              }),
              (p.all = function (g) {
                var C = this;
                if (Object.prototype.toString.call(g) !== "[object Array]") return this.reject(new TypeError("must be an array"));
                var j = g.length,
                  w = !1;
                if (!j) return this.resolve([]);
                for (var k = new Array(j), $ = 0, A = -1, N = new this(i); ++A < j; ) I(g[A], A);
                return N;
                function I(T, D) {
                  C.resolve(T).then(
                    function (x) {
                      (k[D] = x), ++$ !== j || w || ((w = !0), o.resolve(N, k));
                    },
                    function (x) {
                      w || ((w = !0), o.reject(N, x));
                    },
                  );
                }
              }),
              (p.race = function (g) {
                var C = this;
                if (Object.prototype.toString.call(g) !== "[object Array]") return this.reject(new TypeError("must be an array"));
                var j = g.length,
                  w = !1;
                if (!j) return this.resolve([]);
                for (var k = -1, $ = new this(i); ++k < j; )
                  (A = g[k]),
                    C.resolve(A).then(
                      function (N) {
                        w || ((w = !0), o.resolve($, N));
                      },
                      function (N) {
                        w || ((w = !0), o.reject($, N));
                      },
                    );
                var A;
                return $;
              });
          },
          { immediate: 36 },
        ],
        38: [
          function (t, e, a) {
            "use strict";
            var s = {};
            (0, t("./lib/utils/common").assign)(s, t("./lib/deflate"), t("./lib/inflate"), t("./lib/zlib/constants")), (e.exports = s);
          },
          { "./lib/deflate": 39, "./lib/inflate": 40, "./lib/utils/common": 41, "./lib/zlib/constants": 44 },
        ],
        39: [
          function (t, e, a) {
            "use strict";
            var s = t("./zlib/deflate"),
              i = t("./utils/common"),
              o = t("./utils/strings"),
              r = t("./zlib/messages"),
              u = t("./zlib/zstream"),
              d = Object.prototype.toString,
              p = 0,
              m = -1,
              c = 0,
              y = 8;
            function f(g) {
              if (!(this instanceof f)) return new f(g);
              this.options = i.assign({ level: m, method: y, chunkSize: 16384, windowBits: 15, memLevel: 8, strategy: c, to: "" }, g || {});
              var C = this.options;
              C.raw && 0 < C.windowBits ? (C.windowBits = -C.windowBits) : C.gzip && 0 < C.windowBits && C.windowBits < 16 && (C.windowBits += 16),
                (this.err = 0),
                (this.msg = ""),
                (this.ended = !1),
                (this.chunks = []),
                (this.strm = new u()),
                (this.strm.avail_out = 0);
              var j = s.deflateInit2(this.strm, C.level, C.method, C.windowBits, C.memLevel, C.strategy);
              if (j !== p) throw new Error(r[j]);
              if ((C.header && s.deflateSetHeader(this.strm, C.header), C.dictionary)) {
                var w;
                if (
                  ((w =
                    typeof C.dictionary == "string"
                      ? o.string2buf(C.dictionary)
                      : d.call(C.dictionary) === "[object ArrayBuffer]"
                        ? new Uint8Array(C.dictionary)
                        : C.dictionary),
                  (j = s.deflateSetDictionary(this.strm, w)) !== p)
                )
                  throw new Error(r[j]);
                this._dict_set = !0;
              }
            }
            function v(g, C) {
              var j = new f(C);
              if ((j.push(g, !0), j.err)) throw j.msg || r[j.err];
              return j.result;
            }
            (f.prototype.push = function (g, C) {
              var j,
                w,
                k = this.strm,
                $ = this.options.chunkSize;
              if (this.ended) return !1;
              (w = C === ~~C ? C : C === !0 ? 4 : 0),
                typeof g == "string" ? (k.input = o.string2buf(g)) : d.call(g) === "[object ArrayBuffer]" ? (k.input = new Uint8Array(g)) : (k.input = g),
                (k.next_in = 0),
                (k.avail_in = k.input.length);
              do {
                if ((k.avail_out === 0 && ((k.output = new i.Buf8($)), (k.next_out = 0), (k.avail_out = $)), (j = s.deflate(k, w)) !== 1 && j !== p))
                  return this.onEnd(j), !(this.ended = !0);
                (k.avail_out !== 0 && (k.avail_in !== 0 || (w !== 4 && w !== 2))) ||
                  (this.options.to === "string"
                    ? this.onData(o.buf2binstring(i.shrinkBuf(k.output, k.next_out)))
                    : this.onData(i.shrinkBuf(k.output, k.next_out)));
              } while ((0 < k.avail_in || k.avail_out === 0) && j !== 1);
              return w === 4 ? ((j = s.deflateEnd(this.strm)), this.onEnd(j), (this.ended = !0), j === p) : w !== 2 || (this.onEnd(p), !(k.avail_out = 0));
            }),
              (f.prototype.onData = function (g) {
                this.chunks.push(g);
              }),
              (f.prototype.onEnd = function (g) {
                g === p && (this.options.to === "string" ? (this.result = this.chunks.join("")) : (this.result = i.flattenChunks(this.chunks))),
                  (this.chunks = []),
                  (this.err = g),
                  (this.msg = this.strm.msg);
              }),
              (a.Deflate = f),
              (a.deflate = v),
              (a.deflateRaw = function (g, C) {
                return ((C = C || {}).raw = !0), v(g, C);
              }),
              (a.gzip = function (g, C) {
                return ((C = C || {}).gzip = !0), v(g, C);
              });
          },
          { "./utils/common": 41, "./utils/strings": 42, "./zlib/deflate": 46, "./zlib/messages": 51, "./zlib/zstream": 53 },
        ],
        40: [
          function (t, e, a) {
            "use strict";
            var s = t("./zlib/inflate"),
              i = t("./utils/common"),
              o = t("./utils/strings"),
              r = t("./zlib/constants"),
              u = t("./zlib/messages"),
              d = t("./zlib/zstream"),
              p = t("./zlib/gzheader"),
              m = Object.prototype.toString;
            function c(f) {
              if (!(this instanceof c)) return new c(f);
              this.options = i.assign({ chunkSize: 16384, windowBits: 0, to: "" }, f || {});
              var v = this.options;
              v.raw && 0 <= v.windowBits && v.windowBits < 16 && ((v.windowBits = -v.windowBits), v.windowBits === 0 && (v.windowBits = -15)),
                !(0 <= v.windowBits && v.windowBits < 16) || (f && f.windowBits) || (v.windowBits += 32),
                15 < v.windowBits && v.windowBits < 48 && !(15 & v.windowBits) && (v.windowBits |= 15),
                (this.err = 0),
                (this.msg = ""),
                (this.ended = !1),
                (this.chunks = []),
                (this.strm = new d()),
                (this.strm.avail_out = 0);
              var g = s.inflateInit2(this.strm, v.windowBits);
              if (g !== r.Z_OK) throw new Error(u[g]);
              (this.header = new p()), s.inflateGetHeader(this.strm, this.header);
            }
            function y(f, v) {
              var g = new c(v);
              if ((g.push(f, !0), g.err)) throw g.msg || u[g.err];
              return g.result;
            }
            (c.prototype.push = function (f, v) {
              var g,
                C,
                j,
                w,
                k,
                $,
                A = this.strm,
                N = this.options.chunkSize,
                I = this.options.dictionary,
                T = !1;
              if (this.ended) return !1;
              (C = v === ~~v ? v : v === !0 ? r.Z_FINISH : r.Z_NO_FLUSH),
                typeof f == "string" ? (A.input = o.binstring2buf(f)) : m.call(f) === "[object ArrayBuffer]" ? (A.input = new Uint8Array(f)) : (A.input = f),
                (A.next_in = 0),
                (A.avail_in = A.input.length);
              do {
                if (
                  (A.avail_out === 0 && ((A.output = new i.Buf8(N)), (A.next_out = 0), (A.avail_out = N)),
                  (g = s.inflate(A, r.Z_NO_FLUSH)) === r.Z_NEED_DICT &&
                    I &&
                    (($ = typeof I == "string" ? o.string2buf(I) : m.call(I) === "[object ArrayBuffer]" ? new Uint8Array(I) : I),
                    (g = s.inflateSetDictionary(this.strm, $))),
                  g === r.Z_BUF_ERROR && T === !0 && ((g = r.Z_OK), (T = !1)),
                  g !== r.Z_STREAM_END && g !== r.Z_OK)
                )
                  return this.onEnd(g), !(this.ended = !0);
                A.next_out &&
                  ((A.avail_out !== 0 && g !== r.Z_STREAM_END && (A.avail_in !== 0 || (C !== r.Z_FINISH && C !== r.Z_SYNC_FLUSH))) ||
                    (this.options.to === "string"
                      ? ((j = o.utf8border(A.output, A.next_out)),
                        (w = A.next_out - j),
                        (k = o.buf2string(A.output, j)),
                        (A.next_out = w),
                        (A.avail_out = N - w),
                        w && i.arraySet(A.output, A.output, j, w, 0),
                        this.onData(k))
                      : this.onData(i.shrinkBuf(A.output, A.next_out)))),
                  A.avail_in === 0 && A.avail_out === 0 && (T = !0);
              } while ((0 < A.avail_in || A.avail_out === 0) && g !== r.Z_STREAM_END);
              return (
                g === r.Z_STREAM_END && (C = r.Z_FINISH),
                C === r.Z_FINISH
                  ? ((g = s.inflateEnd(this.strm)), this.onEnd(g), (this.ended = !0), g === r.Z_OK)
                  : C !== r.Z_SYNC_FLUSH || (this.onEnd(r.Z_OK), !(A.avail_out = 0))
              );
            }),
              (c.prototype.onData = function (f) {
                this.chunks.push(f);
              }),
              (c.prototype.onEnd = function (f) {
                f === r.Z_OK && (this.options.to === "string" ? (this.result = this.chunks.join("")) : (this.result = i.flattenChunks(this.chunks))),
                  (this.chunks = []),
                  (this.err = f),
                  (this.msg = this.strm.msg);
              }),
              (a.Inflate = c),
              (a.inflate = y),
              (a.inflateRaw = function (f, v) {
                return ((v = v || {}).raw = !0), y(f, v);
              }),
              (a.ungzip = y);
          },
          {
            "./utils/common": 41,
            "./utils/strings": 42,
            "./zlib/constants": 44,
            "./zlib/gzheader": 47,
            "./zlib/inflate": 49,
            "./zlib/messages": 51,
            "./zlib/zstream": 53,
          },
        ],
        41: [
          function (t, e, a) {
            "use strict";
            var s = typeof Uint8Array < "u" && typeof Uint16Array < "u" && typeof Int32Array < "u";
            (a.assign = function (r) {
              for (var u = Array.prototype.slice.call(arguments, 1); u.length; ) {
                var d = u.shift();
                if (d) {
                  if (typeof d != "object") throw new TypeError(d + "must be non-object");
                  for (var p in d) d.hasOwnProperty(p) && (r[p] = d[p]);
                }
              }
              return r;
            }),
              (a.shrinkBuf = function (r, u) {
                return r.length === u ? r : r.subarray ? r.subarray(0, u) : ((r.length = u), r);
              });
            var i = {
                arraySet: function (r, u, d, p, m) {
                  if (u.subarray && r.subarray) r.set(u.subarray(d, d + p), m);
                  else for (var c = 0; c < p; c++) r[m + c] = u[d + c];
                },
                flattenChunks: function (r) {
                  var u, d, p, m, c, y;
                  for (u = p = 0, d = r.length; u < d; u++) p += r[u].length;
                  for (y = new Uint8Array(p), u = m = 0, d = r.length; u < d; u++) (c = r[u]), y.set(c, m), (m += c.length);
                  return y;
                },
              },
              o = {
                arraySet: function (r, u, d, p, m) {
                  for (var c = 0; c < p; c++) r[m + c] = u[d + c];
                },
                flattenChunks: function (r) {
                  return [].concat.apply([], r);
                },
              };
            (a.setTyped = function (r) {
              r
                ? ((a.Buf8 = Uint8Array), (a.Buf16 = Uint16Array), (a.Buf32 = Int32Array), a.assign(a, i))
                : ((a.Buf8 = Array), (a.Buf16 = Array), (a.Buf32 = Array), a.assign(a, o));
            }),
              a.setTyped(s);
          },
          {},
        ],
        42: [
          function (t, e, a) {
            "use strict";
            var s = t("./common"),
              i = !0,
              o = !0;
            try {
              String.fromCharCode.apply(null, [0]);
            } catch {
              i = !1;
            }
            try {
              String.fromCharCode.apply(null, new Uint8Array(1));
            } catch {
              o = !1;
            }
            for (var r = new s.Buf8(256), u = 0; u < 256; u++) r[u] = 252 <= u ? 6 : 248 <= u ? 5 : 240 <= u ? 4 : 224 <= u ? 3 : 192 <= u ? 2 : 1;
            function d(p, m) {
              if (m < 65537 && ((p.subarray && o) || (!p.subarray && i))) return String.fromCharCode.apply(null, s.shrinkBuf(p, m));
              for (var c = "", y = 0; y < m; y++) c += String.fromCharCode(p[y]);
              return c;
            }
            (r[254] = r[254] = 1),
              (a.string2buf = function (p) {
                var m,
                  c,
                  y,
                  f,
                  v,
                  g = p.length,
                  C = 0;
                for (f = 0; f < g; f++)
                  (64512 & (c = p.charCodeAt(f))) == 55296 &&
                    f + 1 < g &&
                    (64512 & (y = p.charCodeAt(f + 1))) == 56320 &&
                    ((c = 65536 + ((c - 55296) << 10) + (y - 56320)), f++),
                    (C += c < 128 ? 1 : c < 2048 ? 2 : c < 65536 ? 3 : 4);
                for (m = new s.Buf8(C), f = v = 0; v < C; f++)
                  (64512 & (c = p.charCodeAt(f))) == 55296 &&
                    f + 1 < g &&
                    (64512 & (y = p.charCodeAt(f + 1))) == 56320 &&
                    ((c = 65536 + ((c - 55296) << 10) + (y - 56320)), f++),
                    c < 128
                      ? (m[v++] = c)
                      : (c < 2048
                          ? (m[v++] = 192 | (c >>> 6))
                          : (c < 65536 ? (m[v++] = 224 | (c >>> 12)) : ((m[v++] = 240 | (c >>> 18)), (m[v++] = 128 | ((c >>> 12) & 63))),
                            (m[v++] = 128 | ((c >>> 6) & 63))),
                        (m[v++] = 128 | (63 & c)));
                return m;
              }),
              (a.buf2binstring = function (p) {
                return d(p, p.length);
              }),
              (a.binstring2buf = function (p) {
                for (var m = new s.Buf8(p.length), c = 0, y = m.length; c < y; c++) m[c] = p.charCodeAt(c);
                return m;
              }),
              (a.buf2string = function (p, m) {
                var c,
                  y,
                  f,
                  v,
                  g = m || p.length,
                  C = new Array(2 * g);
                for (c = y = 0; c < g; )
                  if ((f = p[c++]) < 128) C[y++] = f;
                  else if (4 < (v = r[f])) (C[y++] = 65533), (c += v - 1);
                  else {
                    for (f &= v === 2 ? 31 : v === 3 ? 15 : 7; 1 < v && c < g; ) (f = (f << 6) | (63 & p[c++])), v--;
                    1 < v ? (C[y++] = 65533) : f < 65536 ? (C[y++] = f) : ((f -= 65536), (C[y++] = 55296 | ((f >> 10) & 1023)), (C[y++] = 56320 | (1023 & f)));
                  }
                return d(C, y);
              }),
              (a.utf8border = function (p, m) {
                var c;
                for ((m = m || p.length) > p.length && (m = p.length), c = m - 1; 0 <= c && (192 & p[c]) == 128; ) c--;
                return c < 0 || c === 0 ? m : c + r[p[c]] > m ? c : m;
              });
          },
          { "./common": 41 },
        ],
        43: [
          function (t, e, a) {
            "use strict";
            e.exports = function (s, i, o, r) {
              for (var u = (65535 & s) | 0, d = ((s >>> 16) & 65535) | 0, p = 0; o !== 0; ) {
                for (o -= p = 2e3 < o ? 2e3 : o; (d = (d + (u = (u + i[r++]) | 0)) | 0), --p; );
                (u %= 65521), (d %= 65521);
              }
              return u | (d << 16) | 0;
            };
          },
          {},
        ],
        44: [
          function (t, e, a) {
            "use strict";
            e.exports = {
              Z_NO_FLUSH: 0,
              Z_PARTIAL_FLUSH: 1,
              Z_SYNC_FLUSH: 2,
              Z_FULL_FLUSH: 3,
              Z_FINISH: 4,
              Z_BLOCK: 5,
              Z_TREES: 6,
              Z_OK: 0,
              Z_STREAM_END: 1,
              Z_NEED_DICT: 2,
              Z_ERRNO: -1,
              Z_STREAM_ERROR: -2,
              Z_DATA_ERROR: -3,
              Z_BUF_ERROR: -5,
              Z_NO_COMPRESSION: 0,
              Z_BEST_SPEED: 1,
              Z_BEST_COMPRESSION: 9,
              Z_DEFAULT_COMPRESSION: -1,
              Z_FILTERED: 1,
              Z_HUFFMAN_ONLY: 2,
              Z_RLE: 3,
              Z_FIXED: 4,
              Z_DEFAULT_STRATEGY: 0,
              Z_BINARY: 0,
              Z_TEXT: 1,
              Z_UNKNOWN: 2,
              Z_DEFLATED: 8,
            };
          },
          {},
        ],
        45: [
          function (t, e, a) {
            "use strict";
            var s = (function () {
              for (var i, o = [], r = 0; r < 256; r++) {
                i = r;
                for (var u = 0; u < 8; u++) i = 1 & i ? 3988292384 ^ (i >>> 1) : i >>> 1;
                o[r] = i;
              }
              return o;
            })();
            e.exports = function (i, o, r, u) {
              var d = s,
                p = u + r;
              i ^= -1;
              for (var m = u; m < p; m++) i = (i >>> 8) ^ d[255 & (i ^ o[m])];
              return -1 ^ i;
            };
          },
          {},
        ],
        46: [
          function (t, e, a) {
            "use strict";
            var s,
              i = t("../utils/common"),
              o = t("./trees"),
              r = t("./adler32"),
              u = t("./crc32"),
              d = t("./messages"),
              p = 0,
              m = 4,
              c = 0,
              y = -2,
              f = -1,
              v = 4,
              g = 2,
              C = 8,
              j = 9,
              w = 286,
              k = 30,
              $ = 19,
              A = 2 * w + 1,
              N = 15,
              I = 3,
              T = 258,
              D = T + I + 1,
              x = 42,
              E = 113,
              b = 1,
              V = 2,
              O = 3,
              M = 4;
            function J(h, Z) {
              return (h.msg = d[Z]), Z;
            }
            function U(h) {
              return (h << 1) - (4 < h ? 9 : 0);
            }
            function ct(h) {
              for (var Z = h.length; 0 <= --Z; ) h[Z] = 0;
            }
            function F(h) {
              var Z = h.state,
                G = Z.pending;
              G > h.avail_out && (G = h.avail_out),
                G !== 0 &&
                  (i.arraySet(h.output, Z.pending_buf, Z.pending_out, G, h.next_out),
                  (h.next_out += G),
                  (Z.pending_out += G),
                  (h.total_out += G),
                  (h.avail_out -= G),
                  (Z.pending -= G),
                  Z.pending === 0 && (Z.pending_out = 0));
            }
            function L(h, Z) {
              o._tr_flush_block(h, 0 <= h.block_start ? h.block_start : -1, h.strstart - h.block_start, Z), (h.block_start = h.strstart), F(h.strm);
            }
            function yt(h, Z) {
              h.pending_buf[h.pending++] = Z;
            }
            function ft(h, Z) {
              (h.pending_buf[h.pending++] = (Z >>> 8) & 255), (h.pending_buf[h.pending++] = 255 & Z);
            }
            function ot(h, Z) {
              var G,
                S,
                _ = h.max_chain_length,
                B = h.strstart,
                et = h.prev_length,
                at = h.nice_match,
                H = h.strstart > h.w_size - D ? h.strstart - (h.w_size - D) : 0,
                nt = h.window,
                mt = h.w_mask,
                dt = h.prev,
                $t = h.strstart + T,
                Pt = nt[B + et - 1],
                Nt = nt[B + et];
              h.prev_length >= h.good_match && (_ >>= 2), at > h.lookahead && (at = h.lookahead);
              do
                if (nt[(G = Z) + et] === Nt && nt[G + et - 1] === Pt && nt[G] === nt[B] && nt[++G] === nt[B + 1]) {
                  (B += 2), G++;
                  do;
                  while (
                    nt[++B] === nt[++G] &&
                    nt[++B] === nt[++G] &&
                    nt[++B] === nt[++G] &&
                    nt[++B] === nt[++G] &&
                    nt[++B] === nt[++G] &&
                    nt[++B] === nt[++G] &&
                    nt[++B] === nt[++G] &&
                    nt[++B] === nt[++G] &&
                    B < $t
                  );
                  if (((S = T - ($t - B)), (B = $t - T), et < S)) {
                    if (((h.match_start = Z), at <= (et = S))) break;
                    (Pt = nt[B + et - 1]), (Nt = nt[B + et]);
                  }
                }
              while ((Z = dt[Z & mt]) > H && --_ != 0);
              return et <= h.lookahead ? et : h.lookahead;
            }
            function jt(h) {
              var Z,
                G,
                S,
                _,
                B,
                et,
                at,
                H,
                nt,
                mt,
                dt = h.w_size;
              do {
                if (((_ = h.window_size - h.lookahead - h.strstart), h.strstart >= dt + (dt - D))) {
                  for (
                    i.arraySet(h.window, h.window, dt, dt, 0), h.match_start -= dt, h.strstart -= dt, h.block_start -= dt, Z = G = h.hash_size;
                    (S = h.head[--Z]), (h.head[Z] = dt <= S ? S - dt : 0), --G;

                  );
                  for (Z = G = dt; (S = h.prev[--Z]), (h.prev[Z] = dt <= S ? S - dt : 0), --G; );
                  _ += dt;
                }
                if (h.strm.avail_in === 0) break;
                if (
                  ((et = h.strm),
                  (at = h.window),
                  (H = h.strstart + h.lookahead),
                  (nt = _),
                  (mt = void 0),
                  (mt = et.avail_in),
                  nt < mt && (mt = nt),
                  (G =
                    mt === 0
                      ? 0
                      : ((et.avail_in -= mt),
                        i.arraySet(at, et.input, et.next_in, mt, H),
                        et.state.wrap === 1 ? (et.adler = r(et.adler, at, mt, H)) : et.state.wrap === 2 && (et.adler = u(et.adler, at, mt, H)),
                        (et.next_in += mt),
                        (et.total_in += mt),
                        mt)),
                  (h.lookahead += G),
                  h.lookahead + h.insert >= I)
                )
                  for (
                    B = h.strstart - h.insert, h.ins_h = h.window[B], h.ins_h = ((h.ins_h << h.hash_shift) ^ h.window[B + 1]) & h.hash_mask;
                    h.insert &&
                    ((h.ins_h = ((h.ins_h << h.hash_shift) ^ h.window[B + I - 1]) & h.hash_mask),
                    (h.prev[B & h.w_mask] = h.head[h.ins_h]),
                    (h.head[h.ins_h] = B),
                    B++,
                    h.insert--,
                    !(h.lookahead + h.insert < I));

                  );
              } while (h.lookahead < D && h.strm.avail_in !== 0);
            }
            function Q(h, Z) {
              for (var G, S; ; ) {
                if (h.lookahead < D) {
                  if ((jt(h), h.lookahead < D && Z === p)) return b;
                  if (h.lookahead === 0) break;
                }
                if (
                  ((G = 0),
                  h.lookahead >= I &&
                    ((h.ins_h = ((h.ins_h << h.hash_shift) ^ h.window[h.strstart + I - 1]) & h.hash_mask),
                    (G = h.prev[h.strstart & h.w_mask] = h.head[h.ins_h]),
                    (h.head[h.ins_h] = h.strstart)),
                  G !== 0 && h.strstart - G <= h.w_size - D && (h.match_length = ot(h, G)),
                  h.match_length >= I)
                )
                  if (
                    ((S = o._tr_tally(h, h.strstart - h.match_start, h.match_length - I)),
                    (h.lookahead -= h.match_length),
                    h.match_length <= h.max_lazy_match && h.lookahead >= I)
                  ) {
                    for (
                      h.match_length--;
                      h.strstart++,
                        (h.ins_h = ((h.ins_h << h.hash_shift) ^ h.window[h.strstart + I - 1]) & h.hash_mask),
                        (G = h.prev[h.strstart & h.w_mask] = h.head[h.ins_h]),
                        (h.head[h.ins_h] = h.strstart),
                        --h.match_length != 0;

                    );
                    h.strstart++;
                  } else
                    (h.strstart += h.match_length),
                      (h.match_length = 0),
                      (h.ins_h = h.window[h.strstart]),
                      (h.ins_h = ((h.ins_h << h.hash_shift) ^ h.window[h.strstart + 1]) & h.hash_mask);
                else (S = o._tr_tally(h, 0, h.window[h.strstart])), h.lookahead--, h.strstart++;
                if (S && (L(h, !1), h.strm.avail_out === 0)) return b;
              }
              return (
                (h.insert = h.strstart < I - 1 ? h.strstart : I - 1),
                Z === m ? (L(h, !0), h.strm.avail_out === 0 ? O : M) : h.last_lit && (L(h, !1), h.strm.avail_out === 0) ? b : V
              );
            }
            function Y(h, Z) {
              for (var G, S, _; ; ) {
                if (h.lookahead < D) {
                  if ((jt(h), h.lookahead < D && Z === p)) return b;
                  if (h.lookahead === 0) break;
                }
                if (
                  ((G = 0),
                  h.lookahead >= I &&
                    ((h.ins_h = ((h.ins_h << h.hash_shift) ^ h.window[h.strstart + I - 1]) & h.hash_mask),
                    (G = h.prev[h.strstart & h.w_mask] = h.head[h.ins_h]),
                    (h.head[h.ins_h] = h.strstart)),
                  (h.prev_length = h.match_length),
                  (h.prev_match = h.match_start),
                  (h.match_length = I - 1),
                  G !== 0 &&
                    h.prev_length < h.max_lazy_match &&
                    h.strstart - G <= h.w_size - D &&
                    ((h.match_length = ot(h, G)),
                    h.match_length <= 5 && (h.strategy === 1 || (h.match_length === I && 4096 < h.strstart - h.match_start)) && (h.match_length = I - 1)),
                  h.prev_length >= I && h.match_length <= h.prev_length)
                ) {
                  for (
                    _ = h.strstart + h.lookahead - I,
                      S = o._tr_tally(h, h.strstart - 1 - h.prev_match, h.prev_length - I),
                      h.lookahead -= h.prev_length - 1,
                      h.prev_length -= 2;
                    ++h.strstart <= _ &&
                      ((h.ins_h = ((h.ins_h << h.hash_shift) ^ h.window[h.strstart + I - 1]) & h.hash_mask),
                      (G = h.prev[h.strstart & h.w_mask] = h.head[h.ins_h]),
                      (h.head[h.ins_h] = h.strstart)),
                      --h.prev_length != 0;

                  );
                  if (((h.match_available = 0), (h.match_length = I - 1), h.strstart++, S && (L(h, !1), h.strm.avail_out === 0))) return b;
                } else if (h.match_available) {
                  if (((S = o._tr_tally(h, 0, h.window[h.strstart - 1])) && L(h, !1), h.strstart++, h.lookahead--, h.strm.avail_out === 0)) return b;
                } else (h.match_available = 1), h.strstart++, h.lookahead--;
              }
              return (
                h.match_available && ((S = o._tr_tally(h, 0, h.window[h.strstart - 1])), (h.match_available = 0)),
                (h.insert = h.strstart < I - 1 ? h.strstart : I - 1),
                Z === m ? (L(h, !0), h.strm.avail_out === 0 ? O : M) : h.last_lit && (L(h, !1), h.strm.avail_out === 0) ? b : V
              );
            }
            function z(h, Z, G, S, _) {
              (this.good_length = h), (this.max_lazy = Z), (this.nice_length = G), (this.max_chain = S), (this.func = _);
            }
            function X() {
              (this.strm = null),
                (this.status = 0),
                (this.pending_buf = null),
                (this.pending_buf_size = 0),
                (this.pending_out = 0),
                (this.pending = 0),
                (this.wrap = 0),
                (this.gzhead = null),
                (this.gzindex = 0),
                (this.method = C),
                (this.last_flush = -1),
                (this.w_size = 0),
                (this.w_bits = 0),
                (this.w_mask = 0),
                (this.window = null),
                (this.window_size = 0),
                (this.prev = null),
                (this.head = null),
                (this.ins_h = 0),
                (this.hash_size = 0),
                (this.hash_bits = 0),
                (this.hash_mask = 0),
                (this.hash_shift = 0),
                (this.block_start = 0),
                (this.match_length = 0),
                (this.prev_match = 0),
                (this.match_available = 0),
                (this.strstart = 0),
                (this.match_start = 0),
                (this.lookahead = 0),
                (this.prev_length = 0),
                (this.max_chain_length = 0),
                (this.max_lazy_match = 0),
                (this.level = 0),
                (this.strategy = 0),
                (this.good_match = 0),
                (this.nice_match = 0),
                (this.dyn_ltree = new i.Buf16(2 * A)),
                (this.dyn_dtree = new i.Buf16(2 * (2 * k + 1))),
                (this.bl_tree = new i.Buf16(2 * (2 * $ + 1))),
                ct(this.dyn_ltree),
                ct(this.dyn_dtree),
                ct(this.bl_tree),
                (this.l_desc = null),
                (this.d_desc = null),
                (this.bl_desc = null),
                (this.bl_count = new i.Buf16(N + 1)),
                (this.heap = new i.Buf16(2 * w + 1)),
                ct(this.heap),
                (this.heap_len = 0),
                (this.heap_max = 0),
                (this.depth = new i.Buf16(2 * w + 1)),
                ct(this.depth),
                (this.l_buf = 0),
                (this.lit_bufsize = 0),
                (this.last_lit = 0),
                (this.d_buf = 0),
                (this.opt_len = 0),
                (this.static_len = 0),
                (this.matches = 0),
                (this.insert = 0),
                (this.bi_buf = 0),
                (this.bi_valid = 0);
            }
            function tt(h) {
              var Z;
              return h && h.state
                ? ((h.total_in = h.total_out = 0),
                  (h.data_type = g),
                  ((Z = h.state).pending = 0),
                  (Z.pending_out = 0),
                  Z.wrap < 0 && (Z.wrap = -Z.wrap),
                  (Z.status = Z.wrap ? x : E),
                  (h.adler = Z.wrap === 2 ? 0 : 1),
                  (Z.last_flush = p),
                  o._tr_init(Z),
                  c)
                : J(h, y);
            }
            function pt(h) {
              var Z = tt(h);
              return (
                Z === c &&
                  (function (G) {
                    (G.window_size = 2 * G.w_size),
                      ct(G.head),
                      (G.max_lazy_match = s[G.level].max_lazy),
                      (G.good_match = s[G.level].good_length),
                      (G.nice_match = s[G.level].nice_length),
                      (G.max_chain_length = s[G.level].max_chain),
                      (G.strstart = 0),
                      (G.block_start = 0),
                      (G.lookahead = 0),
                      (G.insert = 0),
                      (G.match_length = G.prev_length = I - 1),
                      (G.match_available = 0),
                      (G.ins_h = 0);
                  })(h.state),
                Z
              );
            }
            function wt(h, Z, G, S, _, B) {
              if (!h) return y;
              var et = 1;
              if (
                (Z === f && (Z = 6),
                S < 0 ? ((et = 0), (S = -S)) : 15 < S && ((et = 2), (S -= 16)),
                _ < 1 || j < _ || G !== C || S < 8 || 15 < S || Z < 0 || 9 < Z || B < 0 || v < B)
              )
                return J(h, y);
              S === 8 && (S = 9);
              var at = new X();
              return (
                ((h.state = at).strm = h),
                (at.wrap = et),
                (at.gzhead = null),
                (at.w_bits = S),
                (at.w_size = 1 << at.w_bits),
                (at.w_mask = at.w_size - 1),
                (at.hash_bits = _ + 7),
                (at.hash_size = 1 << at.hash_bits),
                (at.hash_mask = at.hash_size - 1),
                (at.hash_shift = ~~((at.hash_bits + I - 1) / I)),
                (at.window = new i.Buf8(2 * at.w_size)),
                (at.head = new i.Buf16(at.hash_size)),
                (at.prev = new i.Buf16(at.w_size)),
                (at.lit_bufsize = 1 << (_ + 6)),
                (at.pending_buf_size = 4 * at.lit_bufsize),
                (at.pending_buf = new i.Buf8(at.pending_buf_size)),
                (at.d_buf = 1 * at.lit_bufsize),
                (at.l_buf = 3 * at.lit_bufsize),
                (at.level = Z),
                (at.strategy = B),
                (at.method = G),
                pt(h)
              );
            }
            (s = [
              new z(0, 0, 0, 0, function (h, Z) {
                var G = 65535;
                for (G > h.pending_buf_size - 5 && (G = h.pending_buf_size - 5); ; ) {
                  if (h.lookahead <= 1) {
                    if ((jt(h), h.lookahead === 0 && Z === p)) return b;
                    if (h.lookahead === 0) break;
                  }
                  (h.strstart += h.lookahead), (h.lookahead = 0);
                  var S = h.block_start + G;
                  if (
                    ((h.strstart === 0 || h.strstart >= S) && ((h.lookahead = h.strstart - S), (h.strstart = S), L(h, !1), h.strm.avail_out === 0)) ||
                    (h.strstart - h.block_start >= h.w_size - D && (L(h, !1), h.strm.avail_out === 0))
                  )
                    return b;
                }
                return (h.insert = 0), Z === m ? (L(h, !0), h.strm.avail_out === 0 ? O : M) : (h.strstart > h.block_start && (L(h, !1), h.strm.avail_out), b);
              }),
              new z(4, 4, 8, 4, Q),
              new z(4, 5, 16, 8, Q),
              new z(4, 6, 32, 32, Q),
              new z(4, 4, 16, 16, Y),
              new z(8, 16, 32, 32, Y),
              new z(8, 16, 128, 128, Y),
              new z(8, 32, 128, 256, Y),
              new z(32, 128, 258, 1024, Y),
              new z(32, 258, 258, 4096, Y),
            ]),
              (a.deflateInit = function (h, Z) {
                return wt(h, Z, C, 15, 8, 0);
              }),
              (a.deflateInit2 = wt),
              (a.deflateReset = pt),
              (a.deflateResetKeep = tt),
              (a.deflateSetHeader = function (h, Z) {
                return h && h.state ? (h.state.wrap !== 2 ? y : ((h.state.gzhead = Z), c)) : y;
              }),
              (a.deflate = function (h, Z) {
                var G, S, _, B;
                if (!h || !h.state || 5 < Z || Z < 0) return h ? J(h, y) : y;
                if (((S = h.state), !h.output || (!h.input && h.avail_in !== 0) || (S.status === 666 && Z !== m))) return J(h, h.avail_out === 0 ? -5 : y);
                if (((S.strm = h), (G = S.last_flush), (S.last_flush = Z), S.status === x))
                  if (S.wrap === 2)
                    (h.adler = 0),
                      yt(S, 31),
                      yt(S, 139),
                      yt(S, 8),
                      S.gzhead
                        ? (yt(
                            S,
                            (S.gzhead.text ? 1 : 0) +
                              (S.gzhead.hcrc ? 2 : 0) +
                              (S.gzhead.extra ? 4 : 0) +
                              (S.gzhead.name ? 8 : 0) +
                              (S.gzhead.comment ? 16 : 0),
                          ),
                          yt(S, 255 & S.gzhead.time),
                          yt(S, (S.gzhead.time >> 8) & 255),
                          yt(S, (S.gzhead.time >> 16) & 255),
                          yt(S, (S.gzhead.time >> 24) & 255),
                          yt(S, S.level === 9 ? 2 : 2 <= S.strategy || S.level < 2 ? 4 : 0),
                          yt(S, 255 & S.gzhead.os),
                          S.gzhead.extra && S.gzhead.extra.length && (yt(S, 255 & S.gzhead.extra.length), yt(S, (S.gzhead.extra.length >> 8) & 255)),
                          S.gzhead.hcrc && (h.adler = u(h.adler, S.pending_buf, S.pending, 0)),
                          (S.gzindex = 0),
                          (S.status = 69))
                        : (yt(S, 0),
                          yt(S, 0),
                          yt(S, 0),
                          yt(S, 0),
                          yt(S, 0),
                          yt(S, S.level === 9 ? 2 : 2 <= S.strategy || S.level < 2 ? 4 : 0),
                          yt(S, 3),
                          (S.status = E));
                  else {
                    var et = (C + ((S.w_bits - 8) << 4)) << 8;
                    (et |= (2 <= S.strategy || S.level < 2 ? 0 : S.level < 6 ? 1 : S.level === 6 ? 2 : 3) << 6),
                      S.strstart !== 0 && (et |= 32),
                      (et += 31 - (et % 31)),
                      (S.status = E),
                      ft(S, et),
                      S.strstart !== 0 && (ft(S, h.adler >>> 16), ft(S, 65535 & h.adler)),
                      (h.adler = 1);
                  }
                if (S.status === 69)
                  if (S.gzhead.extra) {
                    for (
                      _ = S.pending;
                      S.gzindex < (65535 & S.gzhead.extra.length) &&
                      (S.pending !== S.pending_buf_size ||
                        (S.gzhead.hcrc && S.pending > _ && (h.adler = u(h.adler, S.pending_buf, S.pending - _, _)),
                        F(h),
                        (_ = S.pending),
                        S.pending !== S.pending_buf_size));

                    )
                      yt(S, 255 & S.gzhead.extra[S.gzindex]), S.gzindex++;
                    S.gzhead.hcrc && S.pending > _ && (h.adler = u(h.adler, S.pending_buf, S.pending - _, _)),
                      S.gzindex === S.gzhead.extra.length && ((S.gzindex = 0), (S.status = 73));
                  } else S.status = 73;
                if (S.status === 73)
                  if (S.gzhead.name) {
                    _ = S.pending;
                    do {
                      if (
                        S.pending === S.pending_buf_size &&
                        (S.gzhead.hcrc && S.pending > _ && (h.adler = u(h.adler, S.pending_buf, S.pending - _, _)),
                        F(h),
                        (_ = S.pending),
                        S.pending === S.pending_buf_size)
                      ) {
                        B = 1;
                        break;
                      }
                      (B = S.gzindex < S.gzhead.name.length ? 255 & S.gzhead.name.charCodeAt(S.gzindex++) : 0), yt(S, B);
                    } while (B !== 0);
                    S.gzhead.hcrc && S.pending > _ && (h.adler = u(h.adler, S.pending_buf, S.pending - _, _)), B === 0 && ((S.gzindex = 0), (S.status = 91));
                  } else S.status = 91;
                if (S.status === 91)
                  if (S.gzhead.comment) {
                    _ = S.pending;
                    do {
                      if (
                        S.pending === S.pending_buf_size &&
                        (S.gzhead.hcrc && S.pending > _ && (h.adler = u(h.adler, S.pending_buf, S.pending - _, _)),
                        F(h),
                        (_ = S.pending),
                        S.pending === S.pending_buf_size)
                      ) {
                        B = 1;
                        break;
                      }
                      (B = S.gzindex < S.gzhead.comment.length ? 255 & S.gzhead.comment.charCodeAt(S.gzindex++) : 0), yt(S, B);
                    } while (B !== 0);
                    S.gzhead.hcrc && S.pending > _ && (h.adler = u(h.adler, S.pending_buf, S.pending - _, _)), B === 0 && (S.status = 103);
                  } else S.status = 103;
                if (
                  (S.status === 103 &&
                    (S.gzhead.hcrc
                      ? (S.pending + 2 > S.pending_buf_size && F(h),
                        S.pending + 2 <= S.pending_buf_size && (yt(S, 255 & h.adler), yt(S, (h.adler >> 8) & 255), (h.adler = 0), (S.status = E)))
                      : (S.status = E)),
                  S.pending !== 0)
                ) {
                  if ((F(h), h.avail_out === 0)) return (S.last_flush = -1), c;
                } else if (h.avail_in === 0 && U(Z) <= U(G) && Z !== m) return J(h, -5);
                if (S.status === 666 && h.avail_in !== 0) return J(h, -5);
                if (h.avail_in !== 0 || S.lookahead !== 0 || (Z !== p && S.status !== 666)) {
                  var at =
                    S.strategy === 2
                      ? (function (H, nt) {
                          for (var mt; ; ) {
                            if (H.lookahead === 0 && (jt(H), H.lookahead === 0)) {
                              if (nt === p) return b;
                              break;
                            }
                            if (
                              ((H.match_length = 0),
                              (mt = o._tr_tally(H, 0, H.window[H.strstart])),
                              H.lookahead--,
                              H.strstart++,
                              mt && (L(H, !1), H.strm.avail_out === 0))
                            )
                              return b;
                          }
                          return (
                            (H.insert = 0), nt === m ? (L(H, !0), H.strm.avail_out === 0 ? O : M) : H.last_lit && (L(H, !1), H.strm.avail_out === 0) ? b : V
                          );
                        })(S, Z)
                      : S.strategy === 3
                        ? (function (H, nt) {
                            for (var mt, dt, $t, Pt, Nt = H.window; ; ) {
                              if (H.lookahead <= T) {
                                if ((jt(H), H.lookahead <= T && nt === p)) return b;
                                if (H.lookahead === 0) break;
                              }
                              if (
                                ((H.match_length = 0),
                                H.lookahead >= I && 0 < H.strstart && (dt = Nt[($t = H.strstart - 1)]) === Nt[++$t] && dt === Nt[++$t] && dt === Nt[++$t])
                              ) {
                                Pt = H.strstart + T;
                                do;
                                while (
                                  dt === Nt[++$t] &&
                                  dt === Nt[++$t] &&
                                  dt === Nt[++$t] &&
                                  dt === Nt[++$t] &&
                                  dt === Nt[++$t] &&
                                  dt === Nt[++$t] &&
                                  dt === Nt[++$t] &&
                                  dt === Nt[++$t] &&
                                  $t < Pt
                                );
                                (H.match_length = T - (Pt - $t)), H.match_length > H.lookahead && (H.match_length = H.lookahead);
                              }
                              if (
                                (H.match_length >= I
                                  ? ((mt = o._tr_tally(H, 1, H.match_length - I)),
                                    (H.lookahead -= H.match_length),
                                    (H.strstart += H.match_length),
                                    (H.match_length = 0))
                                  : ((mt = o._tr_tally(H, 0, H.window[H.strstart])), H.lookahead--, H.strstart++),
                                mt && (L(H, !1), H.strm.avail_out === 0))
                              )
                                return b;
                            }
                            return (
                              (H.insert = 0), nt === m ? (L(H, !0), H.strm.avail_out === 0 ? O : M) : H.last_lit && (L(H, !1), H.strm.avail_out === 0) ? b : V
                            );
                          })(S, Z)
                        : s[S.level].func(S, Z);
                  if (((at !== O && at !== M) || (S.status = 666), at === b || at === O)) return h.avail_out === 0 && (S.last_flush = -1), c;
                  if (
                    at === V &&
                    (Z === 1
                      ? o._tr_align(S)
                      : Z !== 5 &&
                        (o._tr_stored_block(S, 0, 0, !1),
                        Z === 3 && (ct(S.head), S.lookahead === 0 && ((S.strstart = 0), (S.block_start = 0), (S.insert = 0)))),
                    F(h),
                    h.avail_out === 0)
                  )
                    return (S.last_flush = -1), c;
                }
                return Z !== m
                  ? c
                  : S.wrap <= 0
                    ? 1
                    : (S.wrap === 2
                        ? (yt(S, 255 & h.adler),
                          yt(S, (h.adler >> 8) & 255),
                          yt(S, (h.adler >> 16) & 255),
                          yt(S, (h.adler >> 24) & 255),
                          yt(S, 255 & h.total_in),
                          yt(S, (h.total_in >> 8) & 255),
                          yt(S, (h.total_in >> 16) & 255),
                          yt(S, (h.total_in >> 24) & 255))
                        : (ft(S, h.adler >>> 16), ft(S, 65535 & h.adler)),
                      F(h),
                      0 < S.wrap && (S.wrap = -S.wrap),
                      S.pending !== 0 ? c : 1);
              }),
              (a.deflateEnd = function (h) {
                var Z;
                return h && h.state
                  ? (Z = h.state.status) !== x && Z !== 69 && Z !== 73 && Z !== 91 && Z !== 103 && Z !== E && Z !== 666
                    ? J(h, y)
                    : ((h.state = null), Z === E ? J(h, -3) : c)
                  : y;
              }),
              (a.deflateSetDictionary = function (h, Z) {
                var G,
                  S,
                  _,
                  B,
                  et,
                  at,
                  H,
                  nt,
                  mt = Z.length;
                if (!h || !h.state || (B = (G = h.state).wrap) === 2 || (B === 1 && G.status !== x) || G.lookahead) return y;
                for (
                  B === 1 && (h.adler = r(h.adler, Z, mt, 0)),
                    G.wrap = 0,
                    mt >= G.w_size &&
                      (B === 0 && (ct(G.head), (G.strstart = 0), (G.block_start = 0), (G.insert = 0)),
                      (nt = new i.Buf8(G.w_size)),
                      i.arraySet(nt, Z, mt - G.w_size, G.w_size, 0),
                      (Z = nt),
                      (mt = G.w_size)),
                    et = h.avail_in,
                    at = h.next_in,
                    H = h.input,
                    h.avail_in = mt,
                    h.next_in = 0,
                    h.input = Z,
                    jt(G);
                  G.lookahead >= I;

                ) {
                  for (
                    S = G.strstart, _ = G.lookahead - (I - 1);
                    (G.ins_h = ((G.ins_h << G.hash_shift) ^ G.window[S + I - 1]) & G.hash_mask),
                      (G.prev[S & G.w_mask] = G.head[G.ins_h]),
                      (G.head[G.ins_h] = S),
                      S++,
                      --_;

                  );
                  (G.strstart = S), (G.lookahead = I - 1), jt(G);
                }
                return (
                  (G.strstart += G.lookahead),
                  (G.block_start = G.strstart),
                  (G.insert = G.lookahead),
                  (G.lookahead = 0),
                  (G.match_length = G.prev_length = I - 1),
                  (G.match_available = 0),
                  (h.next_in = at),
                  (h.input = H),
                  (h.avail_in = et),
                  (G.wrap = B),
                  c
                );
              }),
              (a.deflateInfo = "pako deflate (from Nodeca project)");
          },
          { "../utils/common": 41, "./adler32": 43, "./crc32": 45, "./messages": 51, "./trees": 52 },
        ],
        47: [
          function (t, e, a) {
            "use strict";
            e.exports = function () {
              (this.text = 0),
                (this.time = 0),
                (this.xflags = 0),
                (this.os = 0),
                (this.extra = null),
                (this.extra_len = 0),
                (this.name = ""),
                (this.comment = ""),
                (this.hcrc = 0),
                (this.done = !1);
            };
          },
          {},
        ],
        48: [
          function (t, e, a) {
            "use strict";
            e.exports = function (s, i) {
              var o, r, u, d, p, m, c, y, f, v, g, C, j, w, k, $, A, N, I, T, D, x, E, b, V;
              (o = s.state),
                (r = s.next_in),
                (b = s.input),
                (u = r + (s.avail_in - 5)),
                (d = s.next_out),
                (V = s.output),
                (p = d - (i - s.avail_out)),
                (m = d + (s.avail_out - 257)),
                (c = o.dmax),
                (y = o.wsize),
                (f = o.whave),
                (v = o.wnext),
                (g = o.window),
                (C = o.hold),
                (j = o.bits),
                (w = o.lencode),
                (k = o.distcode),
                ($ = (1 << o.lenbits) - 1),
                (A = (1 << o.distbits) - 1);
              t: do {
                j < 15 && ((C += b[r++] << j), (j += 8), (C += b[r++] << j), (j += 8)), (N = w[C & $]);
                e: for (;;) {
                  if (((C >>>= I = N >>> 24), (j -= I), (I = (N >>> 16) & 255) === 0)) V[d++] = 65535 & N;
                  else {
                    if (!(16 & I)) {
                      if (!(64 & I)) {
                        N = w[(65535 & N) + (C & ((1 << I) - 1))];
                        continue e;
                      }
                      if (32 & I) {
                        o.mode = 12;
                        break t;
                      }
                      (s.msg = "invalid literal/length code"), (o.mode = 30);
                      break t;
                    }
                    (T = 65535 & N),
                      (I &= 15) && (j < I && ((C += b[r++] << j), (j += 8)), (T += C & ((1 << I) - 1)), (C >>>= I), (j -= I)),
                      j < 15 && ((C += b[r++] << j), (j += 8), (C += b[r++] << j), (j += 8)),
                      (N = k[C & A]);
                    a: for (;;) {
                      if (((C >>>= I = N >>> 24), (j -= I), !(16 & (I = (N >>> 16) & 255)))) {
                        if (!(64 & I)) {
                          N = k[(65535 & N) + (C & ((1 << I) - 1))];
                          continue a;
                        }
                        (s.msg = "invalid distance code"), (o.mode = 30);
                        break t;
                      }
                      if (
                        ((D = 65535 & N), j < (I &= 15) && ((C += b[r++] << j), (j += 8) < I && ((C += b[r++] << j), (j += 8))), c < (D += C & ((1 << I) - 1)))
                      ) {
                        (s.msg = "invalid distance too far back"), (o.mode = 30);
                        break t;
                      }
                      if (((C >>>= I), (j -= I), (I = d - p) < D)) {
                        if (f < (I = D - I) && o.sane) {
                          (s.msg = "invalid distance too far back"), (o.mode = 30);
                          break t;
                        }
                        if (((E = g), (x = 0) === v)) {
                          if (((x += y - I), I < T)) {
                            for (T -= I; (V[d++] = g[x++]), --I; );
                            (x = d - D), (E = V);
                          }
                        } else if (v < I) {
                          if (((x += y + v - I), (I -= v) < T)) {
                            for (T -= I; (V[d++] = g[x++]), --I; );
                            if (((x = 0), v < T)) {
                              for (T -= I = v; (V[d++] = g[x++]), --I; );
                              (x = d - D), (E = V);
                            }
                          }
                        } else if (((x += v - I), I < T)) {
                          for (T -= I; (V[d++] = g[x++]), --I; );
                          (x = d - D), (E = V);
                        }
                        for (; 2 < T; ) (V[d++] = E[x++]), (V[d++] = E[x++]), (V[d++] = E[x++]), (T -= 3);
                        T && ((V[d++] = E[x++]), 1 < T && (V[d++] = E[x++]));
                      } else {
                        for (x = d - D; (V[d++] = V[x++]), (V[d++] = V[x++]), (V[d++] = V[x++]), 2 < (T -= 3); );
                        T && ((V[d++] = V[x++]), 1 < T && (V[d++] = V[x++]));
                      }
                      break;
                    }
                  }
                  break;
                }
              } while (r < u && d < m);
              (r -= T = j >> 3),
                (C &= (1 << (j -= T << 3)) - 1),
                (s.next_in = r),
                (s.next_out = d),
                (s.avail_in = r < u ? u - r + 5 : 5 - (r - u)),
                (s.avail_out = d < m ? m - d + 257 : 257 - (d - m)),
                (o.hold = C),
                (o.bits = j);
            };
          },
          {},
        ],
        49: [
          function (t, e, a) {
            "use strict";
            var s = t("../utils/common"),
              i = t("./adler32"),
              o = t("./crc32"),
              r = t("./inffast"),
              u = t("./inftrees"),
              d = 1,
              p = 2,
              m = 0,
              c = -2,
              y = 1,
              f = 852,
              v = 592;
            function g(x) {
              return ((x >>> 24) & 255) + ((x >>> 8) & 65280) + ((65280 & x) << 8) + ((255 & x) << 24);
            }
            function C() {
              (this.mode = 0),
                (this.last = !1),
                (this.wrap = 0),
                (this.havedict = !1),
                (this.flags = 0),
                (this.dmax = 0),
                (this.check = 0),
                (this.total = 0),
                (this.head = null),
                (this.wbits = 0),
                (this.wsize = 0),
                (this.whave = 0),
                (this.wnext = 0),
                (this.window = null),
                (this.hold = 0),
                (this.bits = 0),
                (this.length = 0),
                (this.offset = 0),
                (this.extra = 0),
                (this.lencode = null),
                (this.distcode = null),
                (this.lenbits = 0),
                (this.distbits = 0),
                (this.ncode = 0),
                (this.nlen = 0),
                (this.ndist = 0),
                (this.have = 0),
                (this.next = null),
                (this.lens = new s.Buf16(320)),
                (this.work = new s.Buf16(288)),
                (this.lendyn = null),
                (this.distdyn = null),
                (this.sane = 0),
                (this.back = 0),
                (this.was = 0);
            }
            function j(x) {
              var E;
              return x && x.state
                ? ((E = x.state),
                  (x.total_in = x.total_out = E.total = 0),
                  (x.msg = ""),
                  E.wrap && (x.adler = 1 & E.wrap),
                  (E.mode = y),
                  (E.last = 0),
                  (E.havedict = 0),
                  (E.dmax = 32768),
                  (E.head = null),
                  (E.hold = 0),
                  (E.bits = 0),
                  (E.lencode = E.lendyn = new s.Buf32(f)),
                  (E.distcode = E.distdyn = new s.Buf32(v)),
                  (E.sane = 1),
                  (E.back = -1),
                  m)
                : c;
            }
            function w(x) {
              var E;
              return x && x.state ? (((E = x.state).wsize = 0), (E.whave = 0), (E.wnext = 0), j(x)) : c;
            }
            function k(x, E) {
              var b, V;
              return x && x.state
                ? ((V = x.state),
                  E < 0 ? ((b = 0), (E = -E)) : ((b = 1 + (E >> 4)), E < 48 && (E &= 15)),
                  E && (E < 8 || 15 < E) ? c : (V.window !== null && V.wbits !== E && (V.window = null), (V.wrap = b), (V.wbits = E), w(x)))
                : c;
            }
            function $(x, E) {
              var b, V;
              return x ? ((V = new C()), ((x.state = V).window = null), (b = k(x, E)) !== m && (x.state = null), b) : c;
            }
            var A,
              N,
              I = !0;
            function T(x) {
              if (I) {
                var E;
                for (A = new s.Buf32(512), N = new s.Buf32(32), E = 0; E < 144; ) x.lens[E++] = 8;
                for (; E < 256; ) x.lens[E++] = 9;
                for (; E < 280; ) x.lens[E++] = 7;
                for (; E < 288; ) x.lens[E++] = 8;
                for (u(d, x.lens, 0, 288, A, 0, x.work, { bits: 9 }), E = 0; E < 32; ) x.lens[E++] = 5;
                u(p, x.lens, 0, 32, N, 0, x.work, { bits: 5 }), (I = !1);
              }
              (x.lencode = A), (x.lenbits = 9), (x.distcode = N), (x.distbits = 5);
            }
            function D(x, E, b, V) {
              var O,
                M = x.state;
              return (
                M.window === null && ((M.wsize = 1 << M.wbits), (M.wnext = 0), (M.whave = 0), (M.window = new s.Buf8(M.wsize))),
                V >= M.wsize
                  ? (s.arraySet(M.window, E, b - M.wsize, M.wsize, 0), (M.wnext = 0), (M.whave = M.wsize))
                  : (V < (O = M.wsize - M.wnext) && (O = V),
                    s.arraySet(M.window, E, b - V, O, M.wnext),
                    (V -= O)
                      ? (s.arraySet(M.window, E, b - V, V, 0), (M.wnext = V), (M.whave = M.wsize))
                      : ((M.wnext += O), M.wnext === M.wsize && (M.wnext = 0), M.whave < M.wsize && (M.whave += O))),
                0
              );
            }
            (a.inflateReset = w),
              (a.inflateReset2 = k),
              (a.inflateResetKeep = j),
              (a.inflateInit = function (x) {
                return $(x, 15);
              }),
              (a.inflateInit2 = $),
              (a.inflate = function (x, E) {
                var b,
                  V,
                  O,
                  M,
                  J,
                  U,
                  ct,
                  F,
                  L,
                  yt,
                  ft,
                  ot,
                  jt,
                  Q,
                  Y,
                  z,
                  X,
                  tt,
                  pt,
                  wt,
                  h,
                  Z,
                  G,
                  S,
                  _ = 0,
                  B = new s.Buf8(4),
                  et = [16, 17, 18, 0, 8, 7, 9, 6, 10, 5, 11, 4, 12, 3, 13, 2, 14, 1, 15];
                if (!x || !x.state || !x.output || (!x.input && x.avail_in !== 0)) return c;
                (b = x.state).mode === 12 && (b.mode = 13),
                  (J = x.next_out),
                  (O = x.output),
                  (ct = x.avail_out),
                  (M = x.next_in),
                  (V = x.input),
                  (U = x.avail_in),
                  (F = b.hold),
                  (L = b.bits),
                  (yt = U),
                  (ft = ct),
                  (Z = m);
                t: for (;;)
                  switch (b.mode) {
                    case y:
                      if (b.wrap === 0) {
                        b.mode = 13;
                        break;
                      }
                      for (; L < 16; ) {
                        if (U === 0) break t;
                        U--, (F += V[M++] << L), (L += 8);
                      }
                      if (2 & b.wrap && F === 35615) {
                        (B[(b.check = 0)] = 255 & F), (B[1] = (F >>> 8) & 255), (b.check = o(b.check, B, 2, 0)), (L = F = 0), (b.mode = 2);
                        break;
                      }
                      if (((b.flags = 0), b.head && (b.head.done = !1), !(1 & b.wrap) || (((255 & F) << 8) + (F >> 8)) % 31)) {
                        (x.msg = "incorrect header check"), (b.mode = 30);
                        break;
                      }
                      if ((15 & F) != 8) {
                        (x.msg = "unknown compression method"), (b.mode = 30);
                        break;
                      }
                      if (((L -= 4), (h = 8 + (15 & (F >>>= 4))), b.wbits === 0)) b.wbits = h;
                      else if (h > b.wbits) {
                        (x.msg = "invalid window size"), (b.mode = 30);
                        break;
                      }
                      (b.dmax = 1 << h), (x.adler = b.check = 1), (b.mode = 512 & F ? 10 : 12), (L = F = 0);
                      break;
                    case 2:
                      for (; L < 16; ) {
                        if (U === 0) break t;
                        U--, (F += V[M++] << L), (L += 8);
                      }
                      if (((b.flags = F), (255 & b.flags) != 8)) {
                        (x.msg = "unknown compression method"), (b.mode = 30);
                        break;
                      }
                      if (57344 & b.flags) {
                        (x.msg = "unknown header flags set"), (b.mode = 30);
                        break;
                      }
                      b.head && (b.head.text = (F >> 8) & 1),
                        512 & b.flags && ((B[0] = 255 & F), (B[1] = (F >>> 8) & 255), (b.check = o(b.check, B, 2, 0))),
                        (L = F = 0),
                        (b.mode = 3);
                    case 3:
                      for (; L < 32; ) {
                        if (U === 0) break t;
                        U--, (F += V[M++] << L), (L += 8);
                      }
                      b.head && (b.head.time = F),
                        512 & b.flags &&
                          ((B[0] = 255 & F), (B[1] = (F >>> 8) & 255), (B[2] = (F >>> 16) & 255), (B[3] = (F >>> 24) & 255), (b.check = o(b.check, B, 4, 0))),
                        (L = F = 0),
                        (b.mode = 4);
                    case 4:
                      for (; L < 16; ) {
                        if (U === 0) break t;
                        U--, (F += V[M++] << L), (L += 8);
                      }
                      b.head && ((b.head.xflags = 255 & F), (b.head.os = F >> 8)),
                        512 & b.flags && ((B[0] = 255 & F), (B[1] = (F >>> 8) & 255), (b.check = o(b.check, B, 2, 0))),
                        (L = F = 0),
                        (b.mode = 5);
                    case 5:
                      if (1024 & b.flags) {
                        for (; L < 16; ) {
                          if (U === 0) break t;
                          U--, (F += V[M++] << L), (L += 8);
                        }
                        (b.length = F),
                          b.head && (b.head.extra_len = F),
                          512 & b.flags && ((B[0] = 255 & F), (B[1] = (F >>> 8) & 255), (b.check = o(b.check, B, 2, 0))),
                          (L = F = 0);
                      } else b.head && (b.head.extra = null);
                      b.mode = 6;
                    case 6:
                      if (
                        1024 & b.flags &&
                        (U < (ot = b.length) && (ot = U),
                        ot &&
                          (b.head &&
                            ((h = b.head.extra_len - b.length),
                            b.head.extra || (b.head.extra = new Array(b.head.extra_len)),
                            s.arraySet(b.head.extra, V, M, ot, h)),
                          512 & b.flags && (b.check = o(b.check, V, ot, M)),
                          (U -= ot),
                          (M += ot),
                          (b.length -= ot)),
                        b.length)
                      )
                        break t;
                      (b.length = 0), (b.mode = 7);
                    case 7:
                      if (2048 & b.flags) {
                        if (U === 0) break t;
                        for (ot = 0; (h = V[M + ot++]), b.head && h && b.length < 65536 && (b.head.name += String.fromCharCode(h)), h && ot < U; );
                        if ((512 & b.flags && (b.check = o(b.check, V, ot, M)), (U -= ot), (M += ot), h)) break t;
                      } else b.head && (b.head.name = null);
                      (b.length = 0), (b.mode = 8);
                    case 8:
                      if (4096 & b.flags) {
                        if (U === 0) break t;
                        for (ot = 0; (h = V[M + ot++]), b.head && h && b.length < 65536 && (b.head.comment += String.fromCharCode(h)), h && ot < U; );
                        if ((512 & b.flags && (b.check = o(b.check, V, ot, M)), (U -= ot), (M += ot), h)) break t;
                      } else b.head && (b.head.comment = null);
                      b.mode = 9;
                    case 9:
                      if (512 & b.flags) {
                        for (; L < 16; ) {
                          if (U === 0) break t;
                          U--, (F += V[M++] << L), (L += 8);
                        }
                        if (F !== (65535 & b.check)) {
                          (x.msg = "header crc mismatch"), (b.mode = 30);
                          break;
                        }
                        L = F = 0;
                      }
                      b.head && ((b.head.hcrc = (b.flags >> 9) & 1), (b.head.done = !0)), (x.adler = b.check = 0), (b.mode = 12);
                      break;
                    case 10:
                      for (; L < 32; ) {
                        if (U === 0) break t;
                        U--, (F += V[M++] << L), (L += 8);
                      }
                      (x.adler = b.check = g(F)), (L = F = 0), (b.mode = 11);
                    case 11:
                      if (b.havedict === 0) return (x.next_out = J), (x.avail_out = ct), (x.next_in = M), (x.avail_in = U), (b.hold = F), (b.bits = L), 2;
                      (x.adler = b.check = 1), (b.mode = 12);
                    case 12:
                      if (E === 5 || E === 6) break t;
                    case 13:
                      if (b.last) {
                        (F >>>= 7 & L), (L -= 7 & L), (b.mode = 27);
                        break;
                      }
                      for (; L < 3; ) {
                        if (U === 0) break t;
                        U--, (F += V[M++] << L), (L += 8);
                      }
                      switch (((b.last = 1 & F), (L -= 1), 3 & (F >>>= 1))) {
                        case 0:
                          b.mode = 14;
                          break;
                        case 1:
                          if ((T(b), (b.mode = 20), E !== 6)) break;
                          (F >>>= 2), (L -= 2);
                          break t;
                        case 2:
                          b.mode = 17;
                          break;
                        case 3:
                          (x.msg = "invalid block type"), (b.mode = 30);
                      }
                      (F >>>= 2), (L -= 2);
                      break;
                    case 14:
                      for (F >>>= 7 & L, L -= 7 & L; L < 32; ) {
                        if (U === 0) break t;
                        U--, (F += V[M++] << L), (L += 8);
                      }
                      if ((65535 & F) != ((F >>> 16) ^ 65535)) {
                        (x.msg = "invalid stored block lengths"), (b.mode = 30);
                        break;
                      }
                      if (((b.length = 65535 & F), (L = F = 0), (b.mode = 15), E === 6)) break t;
                    case 15:
                      b.mode = 16;
                    case 16:
                      if ((ot = b.length)) {
                        if ((U < ot && (ot = U), ct < ot && (ot = ct), ot === 0)) break t;
                        s.arraySet(O, V, M, ot, J), (U -= ot), (M += ot), (ct -= ot), (J += ot), (b.length -= ot);
                        break;
                      }
                      b.mode = 12;
                      break;
                    case 17:
                      for (; L < 14; ) {
                        if (U === 0) break t;
                        U--, (F += V[M++] << L), (L += 8);
                      }
                      if (
                        ((b.nlen = 257 + (31 & F)),
                        (F >>>= 5),
                        (L -= 5),
                        (b.ndist = 1 + (31 & F)),
                        (F >>>= 5),
                        (L -= 5),
                        (b.ncode = 4 + (15 & F)),
                        (F >>>= 4),
                        (L -= 4),
                        286 < b.nlen || 30 < b.ndist)
                      ) {
                        (x.msg = "too many length or distance symbols"), (b.mode = 30);
                        break;
                      }
                      (b.have = 0), (b.mode = 18);
                    case 18:
                      for (; b.have < b.ncode; ) {
                        for (; L < 3; ) {
                          if (U === 0) break t;
                          U--, (F += V[M++] << L), (L += 8);
                        }
                        (b.lens[et[b.have++]] = 7 & F), (F >>>= 3), (L -= 3);
                      }
                      for (; b.have < 19; ) b.lens[et[b.have++]] = 0;
                      if (
                        ((b.lencode = b.lendyn),
                        (b.lenbits = 7),
                        (G = { bits: b.lenbits }),
                        (Z = u(0, b.lens, 0, 19, b.lencode, 0, b.work, G)),
                        (b.lenbits = G.bits),
                        Z)
                      ) {
                        (x.msg = "invalid code lengths set"), (b.mode = 30);
                        break;
                      }
                      (b.have = 0), (b.mode = 19);
                    case 19:
                      for (; b.have < b.nlen + b.ndist; ) {
                        for (; (z = ((_ = b.lencode[F & ((1 << b.lenbits) - 1)]) >>> 16) & 255), (X = 65535 & _), !((Y = _ >>> 24) <= L); ) {
                          if (U === 0) break t;
                          U--, (F += V[M++] << L), (L += 8);
                        }
                        if (X < 16) (F >>>= Y), (L -= Y), (b.lens[b.have++] = X);
                        else {
                          if (X === 16) {
                            for (S = Y + 2; L < S; ) {
                              if (U === 0) break t;
                              U--, (F += V[M++] << L), (L += 8);
                            }
                            if (((F >>>= Y), (L -= Y), b.have === 0)) {
                              (x.msg = "invalid bit length repeat"), (b.mode = 30);
                              break;
                            }
                            (h = b.lens[b.have - 1]), (ot = 3 + (3 & F)), (F >>>= 2), (L -= 2);
                          } else if (X === 17) {
                            for (S = Y + 3; L < S; ) {
                              if (U === 0) break t;
                              U--, (F += V[M++] << L), (L += 8);
                            }
                            (L -= Y), (h = 0), (ot = 3 + (7 & (F >>>= Y))), (F >>>= 3), (L -= 3);
                          } else {
                            for (S = Y + 7; L < S; ) {
                              if (U === 0) break t;
                              U--, (F += V[M++] << L), (L += 8);
                            }
                            (L -= Y), (h = 0), (ot = 11 + (127 & (F >>>= Y))), (F >>>= 7), (L -= 7);
                          }
                          if (b.have + ot > b.nlen + b.ndist) {
                            (x.msg = "invalid bit length repeat"), (b.mode = 30);
                            break;
                          }
                          for (; ot--; ) b.lens[b.have++] = h;
                        }
                      }
                      if (b.mode === 30) break;
                      if (b.lens[256] === 0) {
                        (x.msg = "invalid code -- missing end-of-block"), (b.mode = 30);
                        break;
                      }
                      if (((b.lenbits = 9), (G = { bits: b.lenbits }), (Z = u(d, b.lens, 0, b.nlen, b.lencode, 0, b.work, G)), (b.lenbits = G.bits), Z)) {
                        (x.msg = "invalid literal/lengths set"), (b.mode = 30);
                        break;
                      }
                      if (
                        ((b.distbits = 6),
                        (b.distcode = b.distdyn),
                        (G = { bits: b.distbits }),
                        (Z = u(p, b.lens, b.nlen, b.ndist, b.distcode, 0, b.work, G)),
                        (b.distbits = G.bits),
                        Z)
                      ) {
                        (x.msg = "invalid distances set"), (b.mode = 30);
                        break;
                      }
                      if (((b.mode = 20), E === 6)) break t;
                    case 20:
                      b.mode = 21;
                    case 21:
                      if (6 <= U && 258 <= ct) {
                        (x.next_out = J),
                          (x.avail_out = ct),
                          (x.next_in = M),
                          (x.avail_in = U),
                          (b.hold = F),
                          (b.bits = L),
                          r(x, ft),
                          (J = x.next_out),
                          (O = x.output),
                          (ct = x.avail_out),
                          (M = x.next_in),
                          (V = x.input),
                          (U = x.avail_in),
                          (F = b.hold),
                          (L = b.bits),
                          b.mode === 12 && (b.back = -1);
                        break;
                      }
                      for (b.back = 0; (z = ((_ = b.lencode[F & ((1 << b.lenbits) - 1)]) >>> 16) & 255), (X = 65535 & _), !((Y = _ >>> 24) <= L); ) {
                        if (U === 0) break t;
                        U--, (F += V[M++] << L), (L += 8);
                      }
                      if (z && !(240 & z)) {
                        for (
                          tt = Y, pt = z, wt = X;
                          (z = ((_ = b.lencode[wt + ((F & ((1 << (tt + pt)) - 1)) >> tt)]) >>> 16) & 255), (X = 65535 & _), !(tt + (Y = _ >>> 24) <= L);

                        ) {
                          if (U === 0) break t;
                          U--, (F += V[M++] << L), (L += 8);
                        }
                        (F >>>= tt), (L -= tt), (b.back += tt);
                      }
                      if (((F >>>= Y), (L -= Y), (b.back += Y), (b.length = X), z === 0)) {
                        b.mode = 26;
                        break;
                      }
                      if (32 & z) {
                        (b.back = -1), (b.mode = 12);
                        break;
                      }
                      if (64 & z) {
                        (x.msg = "invalid literal/length code"), (b.mode = 30);
                        break;
                      }
                      (b.extra = 15 & z), (b.mode = 22);
                    case 22:
                      if (b.extra) {
                        for (S = b.extra; L < S; ) {
                          if (U === 0) break t;
                          U--, (F += V[M++] << L), (L += 8);
                        }
                        (b.length += F & ((1 << b.extra) - 1)), (F >>>= b.extra), (L -= b.extra), (b.back += b.extra);
                      }
                      (b.was = b.length), (b.mode = 23);
                    case 23:
                      for (; (z = ((_ = b.distcode[F & ((1 << b.distbits) - 1)]) >>> 16) & 255), (X = 65535 & _), !((Y = _ >>> 24) <= L); ) {
                        if (U === 0) break t;
                        U--, (F += V[M++] << L), (L += 8);
                      }
                      if (!(240 & z)) {
                        for (
                          tt = Y, pt = z, wt = X;
                          (z = ((_ = b.distcode[wt + ((F & ((1 << (tt + pt)) - 1)) >> tt)]) >>> 16) & 255), (X = 65535 & _), !(tt + (Y = _ >>> 24) <= L);

                        ) {
                          if (U === 0) break t;
                          U--, (F += V[M++] << L), (L += 8);
                        }
                        (F >>>= tt), (L -= tt), (b.back += tt);
                      }
                      if (((F >>>= Y), (L -= Y), (b.back += Y), 64 & z)) {
                        (x.msg = "invalid distance code"), (b.mode = 30);
                        break;
                      }
                      (b.offset = X), (b.extra = 15 & z), (b.mode = 24);
                    case 24:
                      if (b.extra) {
                        for (S = b.extra; L < S; ) {
                          if (U === 0) break t;
                          U--, (F += V[M++] << L), (L += 8);
                        }
                        (b.offset += F & ((1 << b.extra) - 1)), (F >>>= b.extra), (L -= b.extra), (b.back += b.extra);
                      }
                      if (b.offset > b.dmax) {
                        (x.msg = "invalid distance too far back"), (b.mode = 30);
                        break;
                      }
                      b.mode = 25;
                    case 25:
                      if (ct === 0) break t;
                      if (((ot = ft - ct), b.offset > ot)) {
                        if ((ot = b.offset - ot) > b.whave && b.sane) {
                          (x.msg = "invalid distance too far back"), (b.mode = 30);
                          break;
                        }
                        (jt = ot > b.wnext ? ((ot -= b.wnext), b.wsize - ot) : b.wnext - ot), ot > b.length && (ot = b.length), (Q = b.window);
                      } else (Q = O), (jt = J - b.offset), (ot = b.length);
                      for (ct < ot && (ot = ct), ct -= ot, b.length -= ot; (O[J++] = Q[jt++]), --ot; );
                      b.length === 0 && (b.mode = 21);
                      break;
                    case 26:
                      if (ct === 0) break t;
                      (O[J++] = b.length), ct--, (b.mode = 21);
                      break;
                    case 27:
                      if (b.wrap) {
                        for (; L < 32; ) {
                          if (U === 0) break t;
                          U--, (F |= V[M++] << L), (L += 8);
                        }
                        if (
                          ((ft -= ct),
                          (x.total_out += ft),
                          (b.total += ft),
                          ft && (x.adler = b.check = b.flags ? o(b.check, O, ft, J - ft) : i(b.check, O, ft, J - ft)),
                          (ft = ct),
                          (b.flags ? F : g(F)) !== b.check)
                        ) {
                          (x.msg = "incorrect data check"), (b.mode = 30);
                          break;
                        }
                        L = F = 0;
                      }
                      b.mode = 28;
                    case 28:
                      if (b.wrap && b.flags) {
                        for (; L < 32; ) {
                          if (U === 0) break t;
                          U--, (F += V[M++] << L), (L += 8);
                        }
                        if (F !== (4294967295 & b.total)) {
                          (x.msg = "incorrect length check"), (b.mode = 30);
                          break;
                        }
                        L = F = 0;
                      }
                      b.mode = 29;
                    case 29:
                      Z = 1;
                      break t;
                    case 30:
                      Z = -3;
                      break t;
                    case 31:
                      return -4;
                    case 32:
                    default:
                      return c;
                  }
                return (
                  (x.next_out = J),
                  (x.avail_out = ct),
                  (x.next_in = M),
                  (x.avail_in = U),
                  (b.hold = F),
                  (b.bits = L),
                  (b.wsize || (ft !== x.avail_out && b.mode < 30 && (b.mode < 27 || E !== 4))) && D(x, x.output, x.next_out, ft - x.avail_out)
                    ? ((b.mode = 31), -4)
                    : ((yt -= x.avail_in),
                      (ft -= x.avail_out),
                      (x.total_in += yt),
                      (x.total_out += ft),
                      (b.total += ft),
                      b.wrap && ft && (x.adler = b.check = b.flags ? o(b.check, O, ft, x.next_out - ft) : i(b.check, O, ft, x.next_out - ft)),
                      (x.data_type = b.bits + (b.last ? 64 : 0) + (b.mode === 12 ? 128 : 0) + (b.mode === 20 || b.mode === 15 ? 256 : 0)),
                      ((yt == 0 && ft === 0) || E === 4) && Z === m && (Z = -5),
                      Z)
                );
              }),
              (a.inflateEnd = function (x) {
                if (!x || !x.state) return c;
                var E = x.state;
                return E.window && (E.window = null), (x.state = null), m;
              }),
              (a.inflateGetHeader = function (x, E) {
                var b;
                return x && x.state && 2 & (b = x.state).wrap ? (((b.head = E).done = !1), m) : c;
              }),
              (a.inflateSetDictionary = function (x, E) {
                var b,
                  V = E.length;
                return x && x.state
                  ? (b = x.state).wrap !== 0 && b.mode !== 11
                    ? c
                    : b.mode === 11 && i(1, E, V, 0) !== b.check
                      ? -3
                      : D(x, E, V, V)
                        ? ((b.mode = 31), -4)
                        : ((b.havedict = 1), m)
                  : c;
              }),
              (a.inflateInfo = "pako inflate (from Nodeca project)");
          },
          { "../utils/common": 41, "./adler32": 43, "./crc32": 45, "./inffast": 48, "./inftrees": 50 },
        ],
        50: [
          function (t, e, a) {
            "use strict";
            var s = t("../utils/common"),
              i = [3, 4, 5, 6, 7, 8, 9, 10, 11, 13, 15, 17, 19, 23, 27, 31, 35, 43, 51, 59, 67, 83, 99, 115, 131, 163, 195, 227, 258, 0, 0],
              o = [16, 16, 16, 16, 16, 16, 16, 16, 17, 17, 17, 17, 18, 18, 18, 18, 19, 19, 19, 19, 20, 20, 20, 20, 21, 21, 21, 21, 16, 72, 78],
              r = [
                1, 2, 3, 4, 5, 7, 9, 13, 17, 25, 33, 49, 65, 97, 129, 193, 257, 385, 513, 769, 1025, 1537, 2049, 3073, 4097, 6145, 8193, 12289, 16385, 24577, 0,
                0,
              ],
              u = [16, 16, 16, 16, 17, 17, 18, 18, 19, 19, 20, 20, 21, 21, 22, 22, 23, 23, 24, 24, 25, 25, 26, 26, 27, 27, 28, 28, 29, 29, 64, 64];
            e.exports = function (d, p, m, c, y, f, v, g) {
              var C,
                j,
                w,
                k,
                $,
                A,
                N,
                I,
                T,
                D = g.bits,
                x = 0,
                E = 0,
                b = 0,
                V = 0,
                O = 0,
                M = 0,
                J = 0,
                U = 0,
                ct = 0,
                F = 0,
                L = null,
                yt = 0,
                ft = new s.Buf16(16),
                ot = new s.Buf16(16),
                jt = null,
                Q = 0;
              for (x = 0; x <= 15; x++) ft[x] = 0;
              for (E = 0; E < c; E++) ft[p[m + E]]++;
              for (O = D, V = 15; 1 <= V && ft[V] === 0; V--);
              if ((V < O && (O = V), V === 0)) return (y[f++] = 20971520), (y[f++] = 20971520), (g.bits = 1), 0;
              for (b = 1; b < V && ft[b] === 0; b++);
              for (O < b && (O = b), x = U = 1; x <= 15; x++) if (((U <<= 1), (U -= ft[x]) < 0)) return -1;
              if (0 < U && (d === 0 || V !== 1)) return -1;
              for (ot[1] = 0, x = 1; x < 15; x++) ot[x + 1] = ot[x] + ft[x];
              for (E = 0; E < c; E++) p[m + E] !== 0 && (v[ot[p[m + E]]++] = E);
              if (
                ((A = d === 0 ? ((L = jt = v), 19) : d === 1 ? ((L = i), (yt -= 257), (jt = o), (Q -= 257), 256) : ((L = r), (jt = u), -1)),
                (x = b),
                ($ = f),
                (J = E = F = 0),
                (w = -1),
                (k = (ct = 1 << (M = O)) - 1),
                (d === 1 && 852 < ct) || (d === 2 && 592 < ct))
              )
                return 1;
              for (;;) {
                for (
                  N = x - J, T = v[E] < A ? ((I = 0), v[E]) : v[E] > A ? ((I = jt[Q + v[E]]), L[yt + v[E]]) : ((I = 96), 0), C = 1 << (x - J), b = j = 1 << M;
                  (y[$ + (F >> J) + (j -= C)] = (N << 24) | (I << 16) | T | 0), j !== 0;

                );
                for (C = 1 << (x - 1); F & C; ) C >>= 1;
                if ((C !== 0 ? ((F &= C - 1), (F += C)) : (F = 0), E++, --ft[x] == 0)) {
                  if (x === V) break;
                  x = p[m + v[E]];
                }
                if (O < x && (F & k) !== w) {
                  for (J === 0 && (J = O), $ += b, U = 1 << (M = x - J); M + J < V && !((U -= ft[M + J]) <= 0); ) M++, (U <<= 1);
                  if (((ct += 1 << M), (d === 1 && 852 < ct) || (d === 2 && 592 < ct))) return 1;
                  y[(w = F & k)] = (O << 24) | (M << 16) | ($ - f) | 0;
                }
              }
              return F !== 0 && (y[$ + F] = ((x - J) << 24) | (64 << 16) | 0), (g.bits = O), 0;
            };
          },
          { "../utils/common": 41 },
        ],
        51: [
          function (t, e, a) {
            "use strict";
            e.exports = {
              2: "need dictionary",
              1: "stream end",
              0: "",
              "-1": "file error",
              "-2": "stream error",
              "-3": "data error",
              "-4": "insufficient memory",
              "-5": "buffer error",
              "-6": "incompatible version",
            };
          },
          {},
        ],
        52: [
          function (t, e, a) {
            "use strict";
            var s = t("../utils/common"),
              i = 0,
              o = 1;
            function r(_) {
              for (var B = _.length; 0 <= --B; ) _[B] = 0;
            }
            var u = 0,
              d = 29,
              p = 256,
              m = p + 1 + d,
              c = 30,
              y = 19,
              f = 2 * m + 1,
              v = 15,
              g = 16,
              C = 7,
              j = 256,
              w = 16,
              k = 17,
              $ = 18,
              A = [0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 2, 2, 2, 2, 3, 3, 3, 3, 4, 4, 4, 4, 5, 5, 5, 5, 0],
              N = [0, 0, 0, 0, 1, 1, 2, 2, 3, 3, 4, 4, 5, 5, 6, 6, 7, 7, 8, 8, 9, 9, 10, 10, 11, 11, 12, 12, 13, 13],
              I = [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 2, 3, 7],
              T = [16, 17, 18, 0, 8, 7, 9, 6, 10, 5, 11, 4, 12, 3, 13, 2, 14, 1, 15],
              D = new Array(2 * (m + 2));
            r(D);
            var x = new Array(2 * c);
            r(x);
            var E = new Array(512);
            r(E);
            var b = new Array(256);
            r(b);
            var V = new Array(d);
            r(V);
            var O,
              M,
              J,
              U = new Array(c);
            function ct(_, B, et, at, H) {
              (this.static_tree = _), (this.extra_bits = B), (this.extra_base = et), (this.elems = at), (this.max_length = H), (this.has_stree = _ && _.length);
            }
            function F(_, B) {
              (this.dyn_tree = _), (this.max_code = 0), (this.stat_desc = B);
            }
            function L(_) {
              return _ < 256 ? E[_] : E[256 + (_ >>> 7)];
            }
            function yt(_, B) {
              (_.pending_buf[_.pending++] = 255 & B), (_.pending_buf[_.pending++] = (B >>> 8) & 255);
            }
            function ft(_, B, et) {
              _.bi_valid > g - et
                ? ((_.bi_buf |= (B << _.bi_valid) & 65535), yt(_, _.bi_buf), (_.bi_buf = B >> (g - _.bi_valid)), (_.bi_valid += et - g))
                : ((_.bi_buf |= (B << _.bi_valid) & 65535), (_.bi_valid += et));
            }
            function ot(_, B, et) {
              ft(_, et[2 * B], et[2 * B + 1]);
            }
            function jt(_, B) {
              for (var et = 0; (et |= 1 & _), (_ >>>= 1), (et <<= 1), 0 < --B; );
              return et >>> 1;
            }
            function Q(_, B, et) {
              var at,
                H,
                nt = new Array(v + 1),
                mt = 0;
              for (at = 1; at <= v; at++) nt[at] = mt = (mt + et[at - 1]) << 1;
              for (H = 0; H <= B; H++) {
                var dt = _[2 * H + 1];
                dt !== 0 && (_[2 * H] = jt(nt[dt]++, dt));
              }
            }
            function Y(_) {
              var B;
              for (B = 0; B < m; B++) _.dyn_ltree[2 * B] = 0;
              for (B = 0; B < c; B++) _.dyn_dtree[2 * B] = 0;
              for (B = 0; B < y; B++) _.bl_tree[2 * B] = 0;
              (_.dyn_ltree[2 * j] = 1), (_.opt_len = _.static_len = 0), (_.last_lit = _.matches = 0);
            }
            function z(_) {
              8 < _.bi_valid ? yt(_, _.bi_buf) : 0 < _.bi_valid && (_.pending_buf[_.pending++] = _.bi_buf), (_.bi_buf = 0), (_.bi_valid = 0);
            }
            function X(_, B, et, at) {
              var H = 2 * B,
                nt = 2 * et;
              return _[H] < _[nt] || (_[H] === _[nt] && at[B] <= at[et]);
            }
            function tt(_, B, et) {
              for (
                var at = _.heap[et], H = et << 1;
                H <= _.heap_len && (H < _.heap_len && X(B, _.heap[H + 1], _.heap[H], _.depth) && H++, !X(B, at, _.heap[H], _.depth));

              )
                (_.heap[et] = _.heap[H]), (et = H), (H <<= 1);
              _.heap[et] = at;
            }
            function pt(_, B, et) {
              var at,
                H,
                nt,
                mt,
                dt = 0;
              if (_.last_lit !== 0)
                for (
                  ;
                  (at = (_.pending_buf[_.d_buf + 2 * dt] << 8) | _.pending_buf[_.d_buf + 2 * dt + 1]),
                    (H = _.pending_buf[_.l_buf + dt]),
                    dt++,
                    at === 0
                      ? ot(_, H, B)
                      : (ot(_, (nt = b[H]) + p + 1, B),
                        (mt = A[nt]) !== 0 && ft(_, (H -= V[nt]), mt),
                        ot(_, (nt = L(--at)), et),
                        (mt = N[nt]) !== 0 && ft(_, (at -= U[nt]), mt)),
                    dt < _.last_lit;

                );
              ot(_, j, B);
            }
            function wt(_, B) {
              var et,
                at,
                H,
                nt = B.dyn_tree,
                mt = B.stat_desc.static_tree,
                dt = B.stat_desc.has_stree,
                $t = B.stat_desc.elems,
                Pt = -1;
              for (_.heap_len = 0, _.heap_max = f, et = 0; et < $t; et++)
                nt[2 * et] !== 0 ? ((_.heap[++_.heap_len] = Pt = et), (_.depth[et] = 0)) : (nt[2 * et + 1] = 0);
              for (; _.heap_len < 2; )
                (nt[2 * (H = _.heap[++_.heap_len] = Pt < 2 ? ++Pt : 0)] = 1), (_.depth[H] = 0), _.opt_len--, dt && (_.static_len -= mt[2 * H + 1]);
              for (B.max_code = Pt, et = _.heap_len >> 1; 1 <= et; et--) tt(_, nt, et);
              for (
                H = $t;
                (et = _.heap[1]),
                  (_.heap[1] = _.heap[_.heap_len--]),
                  tt(_, nt, 1),
                  (at = _.heap[1]),
                  (_.heap[--_.heap_max] = et),
                  (_.heap[--_.heap_max] = at),
                  (nt[2 * H] = nt[2 * et] + nt[2 * at]),
                  (_.depth[H] = (_.depth[et] >= _.depth[at] ? _.depth[et] : _.depth[at]) + 1),
                  (nt[2 * et + 1] = nt[2 * at + 1] = H),
                  (_.heap[1] = H++),
                  tt(_, nt, 1),
                  2 <= _.heap_len;

              );
              (_.heap[--_.heap_max] = _.heap[1]),
                (function (Nt, ee) {
                  var ka,
                    ue,
                    xa,
                    Wt,
                    Ka,
                    Fs,
                    be = ee.dyn_tree,
                    Oi = ee.max_code,
                    Or = ee.stat_desc.static_tree,
                    Pr = ee.stat_desc.has_stree,
                    Lr = ee.stat_desc.extra_bits,
                    Pi = ee.stat_desc.extra_base,
                    Sa = ee.stat_desc.max_length,
                    Za = 0;
                  for (Wt = 0; Wt <= v; Wt++) Nt.bl_count[Wt] = 0;
                  for (be[2 * Nt.heap[Nt.heap_max] + 1] = 0, ka = Nt.heap_max + 1; ka < f; ka++)
                    Sa < (Wt = be[2 * be[2 * (ue = Nt.heap[ka]) + 1] + 1] + 1) && ((Wt = Sa), Za++),
                      (be[2 * ue + 1] = Wt),
                      Oi < ue ||
                        (Nt.bl_count[Wt]++,
                        (Ka = 0),
                        Pi <= ue && (Ka = Lr[ue - Pi]),
                        (Fs = be[2 * ue]),
                        (Nt.opt_len += Fs * (Wt + Ka)),
                        Pr && (Nt.static_len += Fs * (Or[2 * ue + 1] + Ka)));
                  if (Za !== 0) {
                    do {
                      for (Wt = Sa - 1; Nt.bl_count[Wt] === 0; ) Wt--;
                      Nt.bl_count[Wt]--, (Nt.bl_count[Wt + 1] += 2), Nt.bl_count[Sa]--, (Za -= 2);
                    } while (0 < Za);
                    for (Wt = Sa; Wt !== 0; Wt--)
                      for (ue = Nt.bl_count[Wt]; ue !== 0; )
                        Oi < (xa = Nt.heap[--ka]) ||
                          (be[2 * xa + 1] !== Wt && ((Nt.opt_len += (Wt - be[2 * xa + 1]) * be[2 * xa]), (be[2 * xa + 1] = Wt)), ue--);
                  }
                })(_, B),
                Q(nt, Pt, _.bl_count);
            }
            function h(_, B, et) {
              var at,
                H,
                nt = -1,
                mt = B[1],
                dt = 0,
                $t = 7,
                Pt = 4;
              for (mt === 0 && (($t = 138), (Pt = 3)), B[2 * (et + 1) + 1] = 65535, at = 0; at <= et; at++)
                (H = mt),
                  (mt = B[2 * (at + 1) + 1]),
                  (++dt < $t && H === mt) ||
                    (dt < Pt
                      ? (_.bl_tree[2 * H] += dt)
                      : H !== 0
                        ? (H !== nt && _.bl_tree[2 * H]++, _.bl_tree[2 * w]++)
                        : dt <= 10
                          ? _.bl_tree[2 * k]++
                          : _.bl_tree[2 * $]++,
                    (nt = H),
                    (Pt = (dt = 0) === mt ? (($t = 138), 3) : H === mt ? (($t = 6), 3) : (($t = 7), 4)));
            }
            function Z(_, B, et) {
              var at,
                H,
                nt = -1,
                mt = B[1],
                dt = 0,
                $t = 7,
                Pt = 4;
              for (mt === 0 && (($t = 138), (Pt = 3)), at = 0; at <= et; at++)
                if (((H = mt), (mt = B[2 * (at + 1) + 1]), !(++dt < $t && H === mt))) {
                  if (dt < Pt) for (; ot(_, H, _.bl_tree), --dt != 0; );
                  else
                    H !== 0
                      ? (H !== nt && (ot(_, H, _.bl_tree), dt--), ot(_, w, _.bl_tree), ft(_, dt - 3, 2))
                      : dt <= 10
                        ? (ot(_, k, _.bl_tree), ft(_, dt - 3, 3))
                        : (ot(_, $, _.bl_tree), ft(_, dt - 11, 7));
                  (nt = H), (Pt = (dt = 0) === mt ? (($t = 138), 3) : H === mt ? (($t = 6), 3) : (($t = 7), 4));
                }
            }
            r(U);
            var G = !1;
            function S(_, B, et, at) {
              ft(_, (u << 1) + (at ? 1 : 0), 3),
                (function (H, nt, mt, dt) {
                  z(H), dt && (yt(H, mt), yt(H, ~mt)), s.arraySet(H.pending_buf, H.window, nt, mt, H.pending), (H.pending += mt);
                })(_, B, et, !0);
            }
            (a._tr_init = function (_) {
              G ||
                ((function () {
                  var B,
                    et,
                    at,
                    H,
                    nt,
                    mt = new Array(v + 1);
                  for (H = at = 0; H < d - 1; H++) for (V[H] = at, B = 0; B < 1 << A[H]; B++) b[at++] = H;
                  for (b[at - 1] = H, H = nt = 0; H < 16; H++) for (U[H] = nt, B = 0; B < 1 << N[H]; B++) E[nt++] = H;
                  for (nt >>= 7; H < c; H++) for (U[H] = nt << 7, B = 0; B < 1 << (N[H] - 7); B++) E[256 + nt++] = H;
                  for (et = 0; et <= v; et++) mt[et] = 0;
                  for (B = 0; B <= 143; ) (D[2 * B + 1] = 8), B++, mt[8]++;
                  for (; B <= 255; ) (D[2 * B + 1] = 9), B++, mt[9]++;
                  for (; B <= 279; ) (D[2 * B + 1] = 7), B++, mt[7]++;
                  for (; B <= 287; ) (D[2 * B + 1] = 8), B++, mt[8]++;
                  for (Q(D, m + 1, mt), B = 0; B < c; B++) (x[2 * B + 1] = 5), (x[2 * B] = jt(B, 5));
                  (O = new ct(D, A, p + 1, m, v)), (M = new ct(x, N, 0, c, v)), (J = new ct(new Array(0), I, 0, y, C));
                })(),
                (G = !0)),
                (_.l_desc = new F(_.dyn_ltree, O)),
                (_.d_desc = new F(_.dyn_dtree, M)),
                (_.bl_desc = new F(_.bl_tree, J)),
                (_.bi_buf = 0),
                (_.bi_valid = 0),
                Y(_);
            }),
              (a._tr_stored_block = S),
              (a._tr_flush_block = function (_, B, et, at) {
                var H,
                  nt,
                  mt = 0;
                0 < _.level
                  ? (_.strm.data_type === 2 &&
                      (_.strm.data_type = (function (dt) {
                        var $t,
                          Pt = 4093624447;
                        for ($t = 0; $t <= 31; $t++, Pt >>>= 1) if (1 & Pt && dt.dyn_ltree[2 * $t] !== 0) return i;
                        if (dt.dyn_ltree[18] !== 0 || dt.dyn_ltree[20] !== 0 || dt.dyn_ltree[26] !== 0) return o;
                        for ($t = 32; $t < p; $t++) if (dt.dyn_ltree[2 * $t] !== 0) return o;
                        return i;
                      })(_)),
                    wt(_, _.l_desc),
                    wt(_, _.d_desc),
                    (mt = (function (dt) {
                      var $t;
                      for (
                        h(dt, dt.dyn_ltree, dt.l_desc.max_code), h(dt, dt.dyn_dtree, dt.d_desc.max_code), wt(dt, dt.bl_desc), $t = y - 1;
                        3 <= $t && dt.bl_tree[2 * T[$t] + 1] === 0;
                        $t--
                      );
                      return (dt.opt_len += 3 * ($t + 1) + 5 + 5 + 4), $t;
                    })(_)),
                    (H = (_.opt_len + 3 + 7) >>> 3),
                    (nt = (_.static_len + 3 + 7) >>> 3) <= H && (H = nt))
                  : (H = nt = et + 5),
                  et + 4 <= H && B !== -1
                    ? S(_, B, et, at)
                    : _.strategy === 4 || nt === H
                      ? (ft(_, 2 + (at ? 1 : 0), 3), pt(_, D, x))
                      : (ft(_, 4 + (at ? 1 : 0), 3),
                        (function (dt, $t, Pt, Nt) {
                          var ee;
                          for (ft(dt, $t - 257, 5), ft(dt, Pt - 1, 5), ft(dt, Nt - 4, 4), ee = 0; ee < Nt; ee++) ft(dt, dt.bl_tree[2 * T[ee] + 1], 3);
                          Z(dt, dt.dyn_ltree, $t - 1), Z(dt, dt.dyn_dtree, Pt - 1);
                        })(_, _.l_desc.max_code + 1, _.d_desc.max_code + 1, mt + 1),
                        pt(_, _.dyn_ltree, _.dyn_dtree)),
                  Y(_),
                  at && z(_);
              }),
              (a._tr_tally = function (_, B, et) {
                return (
                  (_.pending_buf[_.d_buf + 2 * _.last_lit] = (B >>> 8) & 255),
                  (_.pending_buf[_.d_buf + 2 * _.last_lit + 1] = 255 & B),
                  (_.pending_buf[_.l_buf + _.last_lit] = 255 & et),
                  _.last_lit++,
                  B === 0 ? _.dyn_ltree[2 * et]++ : (_.matches++, B--, _.dyn_ltree[2 * (b[et] + p + 1)]++, _.dyn_dtree[2 * L(B)]++),
                  _.last_lit === _.lit_bufsize - 1
                );
              }),
              (a._tr_align = function (_) {
                ft(_, 2, 3),
                  ot(_, j, D),
                  (function (B) {
                    B.bi_valid === 16
                      ? (yt(B, B.bi_buf), (B.bi_buf = 0), (B.bi_valid = 0))
                      : 8 <= B.bi_valid && ((B.pending_buf[B.pending++] = 255 & B.bi_buf), (B.bi_buf >>= 8), (B.bi_valid -= 8));
                  })(_);
              });
          },
          { "../utils/common": 41 },
        ],
        53: [
          function (t, e, a) {
            "use strict";
            e.exports = function () {
              (this.input = null),
                (this.next_in = 0),
                (this.avail_in = 0),
                (this.total_in = 0),
                (this.output = null),
                (this.next_out = 0),
                (this.avail_out = 0),
                (this.total_out = 0),
                (this.msg = ""),
                (this.state = null),
                (this.data_type = 2),
                (this.adler = 0);
            };
          },
          {},
        ],
        54: [
          function (t, e, a) {
            (function (s) {
              (function (i, o) {
                "use strict";
                if (!i.setImmediate) {
                  var r,
                    u,
                    d,
                    p,
                    m = 1,
                    c = {},
                    y = !1,
                    f = i.document,
                    v = Object.getPrototypeOf && Object.getPrototypeOf(i);
                  (v = v && v.setTimeout ? v : i),
                    (r =
                      {}.toString.call(i.process) === "[object process]"
                        ? function (w) {
                            process.nextTick(function () {
                              C(w);
                            });
                          }
                        : (function () {
                              if (i.postMessage && !i.importScripts) {
                                var w = !0,
                                  k = i.onmessage;
                                return (
                                  (i.onmessage = function () {
                                    w = !1;
                                  }),
                                  i.postMessage("", "*"),
                                  (i.onmessage = k),
                                  w
                                );
                              }
                            })()
                          ? ((p = "setImmediate$" + Math.random() + "$"),
                            i.addEventListener ? i.addEventListener("message", j, !1) : i.attachEvent("onmessage", j),
                            function (w) {
                              i.postMessage(p + w, "*");
                            })
                          : i.MessageChannel
                            ? (((d = new MessageChannel()).port1.onmessage = function (w) {
                                C(w.data);
                              }),
                              function (w) {
                                d.port2.postMessage(w);
                              })
                            : f && "onreadystatechange" in f.createElement("script")
                              ? ((u = f.documentElement),
                                function (w) {
                                  var k = f.createElement("script");
                                  (k.onreadystatechange = function () {
                                    C(w), (k.onreadystatechange = null), u.removeChild(k), (k = null);
                                  }),
                                    u.appendChild(k);
                                })
                              : function (w) {
                                  setTimeout(C, 0, w);
                                }),
                    (v.setImmediate = function (w) {
                      typeof w != "function" && (w = new Function("" + w));
                      for (var k = new Array(arguments.length - 1), $ = 0; $ < k.length; $++) k[$] = arguments[$ + 1];
                      var A = { callback: w, args: k };
                      return (c[m] = A), r(m), m++;
                    }),
                    (v.clearImmediate = g);
                }
                function g(w) {
                  delete c[w];
                }
                function C(w) {
                  if (y) setTimeout(C, 0, w);
                  else {
                    var k = c[w];
                    if (k) {
                      y = !0;
                      try {
                        (function ($) {
                          var A = $.callback,
                            N = $.args;
                          switch (N.length) {
                            case 0:
                              A();
                              break;
                            case 1:
                              A(N[0]);
                              break;
                            case 2:
                              A(N[0], N[1]);
                              break;
                            case 3:
                              A(N[0], N[1], N[2]);
                              break;
                            default:
                              A.apply(o, N);
                          }
                        })(k);
                      } finally {
                        g(w), (y = !1);
                      }
                    }
                  }
                }
                function j(w) {
                  w.source === i && typeof w.data == "string" && w.data.indexOf(p) === 0 && C(+w.data.slice(p.length));
                }
              })(typeof self > "u" ? (s === void 0 ? this : s) : self);
            }).call(this, typeof global < "u" ? global : typeof self < "u" ? self : typeof window < "u" ? window : {});
          },
          {},
        ],
      },
      {},
      [10],
    )(10);
  });
});
var Xn = Li((sr, nr) => {
  var ar = (function () {
    var t = function (w, k) {
      var $ = 236,
        A = 17,
        N = w,
        I = a[k],
        T = null,
        D = 0,
        x = null,
        E = [],
        b = {},
        V = function (Q, Y) {
          (D = N * 4 + 17),
            (T = (function (z) {
              for (var X = new Array(z), tt = 0; tt < z; tt += 1) {
                X[tt] = new Array(z);
                for (var pt = 0; pt < z; pt += 1) X[tt][pt] = null;
              }
              return X;
            })(D)),
            O(0, 0),
            O(D - 7, 0),
            O(0, D - 7),
            U(),
            J(),
            F(Q, Y),
            N >= 7 && ct(Q),
            x == null && (x = ft(N, I, E)),
            L(x, Y);
        },
        O = function (Q, Y) {
          for (var z = -1; z <= 7; z += 1)
            if (!(Q + z <= -1 || D <= Q + z))
              for (var X = -1; X <= 7; X += 1)
                Y + X <= -1 ||
                  D <= Y + X ||
                  ((0 <= z && z <= 6 && (X == 0 || X == 6)) || (0 <= X && X <= 6 && (z == 0 || z == 6)) || (2 <= z && z <= 4 && 2 <= X && X <= 4)
                    ? (T[Q + z][Y + X] = !0)
                    : (T[Q + z][Y + X] = !1));
        },
        M = function () {
          for (var Q = 0, Y = 0, z = 0; z < 8; z += 1) {
            V(!0, z);
            var X = i.getLostPoint(b);
            (z == 0 || Q > X) && ((Q = X), (Y = z));
          }
          return Y;
        },
        J = function () {
          for (var Q = 8; Q < D - 8; Q += 1) T[Q][6] == null && (T[Q][6] = Q % 2 == 0);
          for (var Y = 8; Y < D - 8; Y += 1) T[6][Y] == null && (T[6][Y] = Y % 2 == 0);
        },
        U = function () {
          for (var Q = i.getPatternPosition(N), Y = 0; Y < Q.length; Y += 1)
            for (var z = 0; z < Q.length; z += 1) {
              var X = Q[Y],
                tt = Q[z];
              if (T[X][tt] == null)
                for (var pt = -2; pt <= 2; pt += 1)
                  for (var wt = -2; wt <= 2; wt += 1)
                    pt == -2 || pt == 2 || wt == -2 || wt == 2 || (pt == 0 && wt == 0) ? (T[X + pt][tt + wt] = !0) : (T[X + pt][tt + wt] = !1);
            }
        },
        ct = function (Q) {
          for (var Y = i.getBCHTypeNumber(N), z = 0; z < 18; z += 1) {
            var X = !Q && ((Y >> z) & 1) == 1;
            T[Math.floor(z / 3)][(z % 3) + D - 8 - 3] = X;
          }
          for (var z = 0; z < 18; z += 1) {
            var X = !Q && ((Y >> z) & 1) == 1;
            T[(z % 3) + D - 8 - 3][Math.floor(z / 3)] = X;
          }
        },
        F = function (Q, Y) {
          for (var z = (I << 3) | Y, X = i.getBCHTypeInfo(z), tt = 0; tt < 15; tt += 1) {
            var pt = !Q && ((X >> tt) & 1) == 1;
            tt < 6 ? (T[tt][8] = pt) : tt < 8 ? (T[tt + 1][8] = pt) : (T[D - 15 + tt][8] = pt);
          }
          for (var tt = 0; tt < 15; tt += 1) {
            var pt = !Q && ((X >> tt) & 1) == 1;
            tt < 8 ? (T[8][D - tt - 1] = pt) : tt < 9 ? (T[8][15 - tt - 1 + 1] = pt) : (T[8][15 - tt - 1] = pt);
          }
          T[D - 8][8] = !Q;
        },
        L = function (Q, Y) {
          for (var z = -1, X = D - 1, tt = 7, pt = 0, wt = i.getMaskFunction(Y), h = D - 1; h > 0; h -= 2)
            for (h == 6 && (h -= 1); ; ) {
              for (var Z = 0; Z < 2; Z += 1)
                if (T[X][h - Z] == null) {
                  var G = !1;
                  pt < Q.length && (G = ((Q[pt] >>> tt) & 1) == 1);
                  var S = wt(X, h - Z);
                  S && (G = !G), (T[X][h - Z] = G), (tt -= 1), tt == -1 && ((pt += 1), (tt = 7));
                }
              if (((X += z), X < 0 || D <= X)) {
                (X -= z), (z = -z);
                break;
              }
            }
        },
        yt = function (Q, Y) {
          for (var z = 0, X = 0, tt = 0, pt = new Array(Y.length), wt = new Array(Y.length), h = 0; h < Y.length; h += 1) {
            var Z = Y[h].dataCount,
              G = Y[h].totalCount - Z;
            (X = Math.max(X, Z)), (tt = Math.max(tt, G)), (pt[h] = new Array(Z));
            for (var S = 0; S < pt[h].length; S += 1) pt[h][S] = 255 & Q.getBuffer()[S + z];
            z += Z;
            var _ = i.getErrorCorrectPolynomial(G),
              B = r(pt[h], _.getLength() - 1),
              et = B.mod(_);
            wt[h] = new Array(_.getLength() - 1);
            for (var S = 0; S < wt[h].length; S += 1) {
              var at = S + et.getLength() - wt[h].length;
              wt[h][S] = at >= 0 ? et.getAt(at) : 0;
            }
          }
          for (var H = 0, S = 0; S < Y.length; S += 1) H += Y[S].totalCount;
          for (var nt = new Array(H), mt = 0, S = 0; S < X; S += 1) for (var h = 0; h < Y.length; h += 1) S < pt[h].length && ((nt[mt] = pt[h][S]), (mt += 1));
          for (var S = 0; S < tt; S += 1) for (var h = 0; h < Y.length; h += 1) S < wt[h].length && ((nt[mt] = wt[h][S]), (mt += 1));
          return nt;
        },
        ft = function (Q, Y, z) {
          for (var X = u.getRSBlocks(Q, Y), tt = d(), pt = 0; pt < z.length; pt += 1) {
            var wt = z[pt];
            tt.put(wt.getMode(), 4), tt.put(wt.getLength(), i.getLengthInBits(wt.getMode(), Q)), wt.write(tt);
          }
          for (var h = 0, pt = 0; pt < X.length; pt += 1) h += X[pt].dataCount;
          if (tt.getLengthInBits() > h * 8) throw "code length overflow. (" + tt.getLengthInBits() + ">" + h * 8 + ")";
          for (tt.getLengthInBits() + 4 <= h * 8 && tt.put(0, 4); tt.getLengthInBits() % 8 != 0; ) tt.putBit(!1);
          for (; !(tt.getLengthInBits() >= h * 8 || (tt.put($, 8), tt.getLengthInBits() >= h * 8)); ) tt.put(A, 8);
          return yt(tt, X);
        };
      (b.addData = function (Q, Y) {
        Y = Y || "Byte";
        var z = null;
        switch (Y) {
          case "Numeric":
            z = p(Q);
            break;
          case "Alphanumeric":
            z = m(Q);
            break;
          case "Byte":
            z = c(Q);
            break;
          case "Kanji":
            z = y(Q);
            break;
          default:
            throw "mode:" + Y;
        }
        E.push(z), (x = null);
      }),
        (b.isDark = function (Q, Y) {
          if (Q < 0 || D <= Q || Y < 0 || D <= Y) throw Q + "," + Y;
          return T[Q][Y];
        }),
        (b.getModuleCount = function () {
          return D;
        }),
        (b.make = function () {
          if (N < 1) {
            for (var Q = 1; Q < 40; Q++) {
              for (var Y = u.getRSBlocks(Q, I), z = d(), X = 0; X < E.length; X++) {
                var tt = E[X];
                z.put(tt.getMode(), 4), z.put(tt.getLength(), i.getLengthInBits(tt.getMode(), Q)), tt.write(z);
              }
              for (var pt = 0, X = 0; X < Y.length; X++) pt += Y[X].dataCount;
              if (z.getLengthInBits() <= pt * 8) break;
            }
            N = Q;
          }
          V(!1, M());
        }),
        (b.createTableTag = function (Q, Y) {
          (Q = Q || 2), (Y = typeof Y > "u" ? Q * 4 : Y);
          var z = "";
          (z += '<table style="'),
            (z += " border-width: 0px; border-style: none;"),
            (z += " border-collapse: collapse;"),
            (z += " padding: 0px; margin: " + Y + "px;"),
            (z += '">'),
            (z += "<tbody>");
          for (var X = 0; X < b.getModuleCount(); X += 1) {
            z += "<tr>";
            for (var tt = 0; tt < b.getModuleCount(); tt += 1)
              (z += '<td style="'),
                (z += " border-width: 0px; border-style: none;"),
                (z += " border-collapse: collapse;"),
                (z += " padding: 0px; margin: 0px;"),
                (z += " width: " + Q + "px;"),
                (z += " height: " + Q + "px;"),
                (z += " background-color: "),
                (z += b.isDark(X, tt) ? "#000000" : "#ffffff"),
                (z += ";"),
                (z += '"/>');
            z += "</tr>";
          }
          return (z += "</tbody>"), (z += "</table>"), z;
        }),
        (b.createSvgTag = function (Q, Y, z, X) {
          var tt = {};
          typeof arguments[0] == "object" && ((tt = arguments[0]), (Q = tt.cellSize), (Y = tt.margin), (z = tt.alt), (X = tt.title)),
            (Q = Q || 2),
            (Y = typeof Y > "u" ? Q * 4 : Y),
            (z = typeof z == "string" ? { text: z } : z || {}),
            (z.text = z.text || null),
            (z.id = z.text ? z.id || "qrcode-description" : null),
            (X = typeof X == "string" ? { text: X } : X || {}),
            (X.text = X.text || null),
            (X.id = X.text ? X.id || "qrcode-title" : null);
          var pt = b.getModuleCount() * Q + Y * 2,
            wt,
            h,
            Z,
            G,
            S = "",
            _;
          for (
            _ = "l" + Q + ",0 0," + Q + " -" + Q + ",0 0,-" + Q + "z ",
              S += '<svg version="1.1" xmlns="http://www.w3.org/2000/svg"',
              S += tt.scalable ? "" : ' width="' + pt + 'px" height="' + pt + 'px"',
              S += ' viewBox="0 0 ' + pt + " " + pt + '" ',
              S += ' preserveAspectRatio="xMinYMin meet"',
              S += X.text || z.text ? ' role="img" aria-labelledby="' + ot([X.id, z.id].join(" ").trim()) + '"' : "",
              S += ">",
              S += X.text ? '<title id="' + ot(X.id) + '">' + ot(X.text) + "</title>" : "",
              S += z.text ? '<description id="' + ot(z.id) + '">' + ot(z.text) + "</description>" : "",
              S += '<rect width="100%" height="100%" fill="white" cx="0" cy="0"/>',
              S += '<path d="',
              Z = 0;
            Z < b.getModuleCount();
            Z += 1
          )
            for (G = Z * Q + Y, wt = 0; wt < b.getModuleCount(); wt += 1) b.isDark(Z, wt) && ((h = wt * Q + Y), (S += "M" + h + "," + G + _));
          return (S += '" stroke="transparent" fill="black"/>'), (S += "</svg>"), S;
        }),
        (b.createDataURL = function (Q, Y) {
          (Q = Q || 2), (Y = typeof Y > "u" ? Q * 4 : Y);
          var z = b.getModuleCount() * Q + Y * 2,
            X = Y,
            tt = z - Y;
          return j(z, z, function (pt, wt) {
            if (X <= pt && pt < tt && X <= wt && wt < tt) {
              var h = Math.floor((pt - X) / Q),
                Z = Math.floor((wt - X) / Q);
              return b.isDark(Z, h) ? 0 : 1;
            } else return 1;
          });
        }),
        (b.createImgTag = function (Q, Y, z) {
          (Q = Q || 2), (Y = typeof Y > "u" ? Q * 4 : Y);
          var X = b.getModuleCount() * Q + Y * 2,
            tt = "";
          return (
            (tt += "<img"),
            (tt += ' src="'),
            (tt += b.createDataURL(Q, Y)),
            (tt += '"'),
            (tt += ' width="'),
            (tt += X),
            (tt += '"'),
            (tt += ' height="'),
            (tt += X),
            (tt += '"'),
            z && ((tt += ' alt="'), (tt += ot(z)), (tt += '"')),
            (tt += "/>"),
            tt
          );
        });
      var ot = function (Q) {
          for (var Y = "", z = 0; z < Q.length; z += 1) {
            var X = Q.charAt(z);
            switch (X) {
              case "<":
                Y += "&lt;";
                break;
              case ">":
                Y += "&gt;";
                break;
              case "&":
                Y += "&amp;";
                break;
              case '"':
                Y += "&quot;";
                break;
              default:
                Y += X;
                break;
            }
          }
          return Y;
        },
        jt = function (Q) {
          var Y = 1;
          Q = typeof Q > "u" ? Y * 2 : Q;
          var z = b.getModuleCount() * Y + Q * 2,
            X = Q,
            tt = z - Q,
            pt,
            wt,
            h,
            Z,
            G,
            S = { "\u2588\u2588": "\u2588", "\u2588 ": "\u2580", " \u2588": "\u2584", "  ": " " },
            _ = { "\u2588\u2588": "\u2580", "\u2588 ": "\u2580", " \u2588": " ", "  ": " " },
            B = "";
          for (pt = 0; pt < z; pt += 2) {
            for (h = Math.floor((pt - X) / Y), Z = Math.floor((pt + 1 - X) / Y), wt = 0; wt < z; wt += 1)
              (G = "\u2588"),
                X <= wt && wt < tt && X <= pt && pt < tt && b.isDark(h, Math.floor((wt - X) / Y)) && (G = " "),
                X <= wt && wt < tt && X <= pt + 1 && pt + 1 < tt && b.isDark(Z, Math.floor((wt - X) / Y)) ? (G += " ") : (G += "\u2588"),
                (B += Q < 1 && pt + 1 >= tt ? _[G] : S[G]);
            B += `
`;
          }
          return z % 2 && Q > 0 ? B.substring(0, B.length - z - 1) + Array(z + 1).join("\u2580") : B.substring(0, B.length - 1);
        };
      return (
        (b.createASCII = function (Q, Y) {
          if (((Q = Q || 1), Q < 2)) return jt(Y);
          (Q -= 1), (Y = typeof Y > "u" ? Q * 2 : Y);
          var z = b.getModuleCount() * Q + Y * 2,
            X = Y,
            tt = z - Y,
            pt,
            wt,
            h,
            Z,
            G = Array(Q + 1).join("\u2588\u2588"),
            S = Array(Q + 1).join("  "),
            _ = "",
            B = "";
          for (pt = 0; pt < z; pt += 1) {
            for (h = Math.floor((pt - X) / Q), B = "", wt = 0; wt < z; wt += 1)
              (Z = 1), X <= wt && wt < tt && X <= pt && pt < tt && b.isDark(h, Math.floor((wt - X) / Q)) && (Z = 0), (B += Z ? G : S);
            for (h = 0; h < Q; h += 1)
              _ +=
                B +
                `
`;
          }
          return _.substring(0, _.length - 1);
        }),
        (b.renderTo2dContext = function (Q, Y) {
          Y = Y || 2;
          for (var z = b.getModuleCount(), X = 0; X < z; X++)
            for (var tt = 0; tt < z; tt++) (Q.fillStyle = b.isDark(X, tt) ? "black" : "white"), Q.fillRect(X * Y, tt * Y, Y, Y);
        }),
        b
      );
    };
    (t.stringToBytesFuncs = {
      default: function (w) {
        for (var k = [], $ = 0; $ < w.length; $ += 1) {
          var A = w.charCodeAt($);
          k.push(A & 255);
        }
        return k;
      },
    }),
      (t.stringToBytes = t.stringToBytesFuncs.default),
      (t.createStringToBytes = function (w, k) {
        var $ = (function () {
            for (
              var N = g(w),
                I = function () {
                  var J = N.read();
                  if (J == -1) throw "eof";
                  return J;
                },
                T = 0,
                D = {};
              ;

            ) {
              var x = N.read();
              if (x == -1) break;
              var E = I(),
                b = I(),
                V = I(),
                O = String.fromCharCode((x << 8) | E),
                M = (b << 8) | V;
              (D[O] = M), (T += 1);
            }
            if (T != k) throw T + " != " + k;
            return D;
          })(),
          A = 63;
        return function (N) {
          for (var I = [], T = 0; T < N.length; T += 1) {
            var D = N.charCodeAt(T);
            if (D < 128) I.push(D);
            else {
              var x = $[N.charAt(T)];
              typeof x == "number" ? ((x & 255) == x ? I.push(x) : (I.push(x >>> 8), I.push(x & 255))) : I.push(A);
            }
          }
          return I;
        };
      });
    var e = { MODE_NUMBER: 1, MODE_ALPHA_NUM: 2, MODE_8BIT_BYTE: 4, MODE_KANJI: 8 },
      a = { L: 1, M: 0, Q: 3, H: 2 },
      s = { PATTERN000: 0, PATTERN001: 1, PATTERN010: 2, PATTERN011: 3, PATTERN100: 4, PATTERN101: 5, PATTERN110: 6, PATTERN111: 7 },
      i = (function () {
        var w = [
            [],
            [6, 18],
            [6, 22],
            [6, 26],
            [6, 30],
            [6, 34],
            [6, 22, 38],
            [6, 24, 42],
            [6, 26, 46],
            [6, 28, 50],
            [6, 30, 54],
            [6, 32, 58],
            [6, 34, 62],
            [6, 26, 46, 66],
            [6, 26, 48, 70],
            [6, 26, 50, 74],
            [6, 30, 54, 78],
            [6, 30, 56, 82],
            [6, 30, 58, 86],
            [6, 34, 62, 90],
            [6, 28, 50, 72, 94],
            [6, 26, 50, 74, 98],
            [6, 30, 54, 78, 102],
            [6, 28, 54, 80, 106],
            [6, 32, 58, 84, 110],
            [6, 30, 58, 86, 114],
            [6, 34, 62, 90, 118],
            [6, 26, 50, 74, 98, 122],
            [6, 30, 54, 78, 102, 126],
            [6, 26, 52, 78, 104, 130],
            [6, 30, 56, 82, 108, 134],
            [6, 34, 60, 86, 112, 138],
            [6, 30, 58, 86, 114, 142],
            [6, 34, 62, 90, 118, 146],
            [6, 30, 54, 78, 102, 126, 150],
            [6, 24, 50, 76, 102, 128, 154],
            [6, 28, 54, 80, 106, 132, 158],
            [6, 32, 58, 84, 110, 136, 162],
            [6, 26, 54, 82, 110, 138, 166],
            [6, 30, 58, 86, 114, 142, 170],
          ],
          k = 1335,
          $ = 7973,
          A = 21522,
          N = {},
          I = function (T) {
            for (var D = 0; T != 0; ) (D += 1), (T >>>= 1);
            return D;
          };
        return (
          (N.getBCHTypeInfo = function (T) {
            for (var D = T << 10; I(D) - I(k) >= 0; ) D ^= k << (I(D) - I(k));
            return ((T << 10) | D) ^ A;
          }),
          (N.getBCHTypeNumber = function (T) {
            for (var D = T << 12; I(D) - I($) >= 0; ) D ^= $ << (I(D) - I($));
            return (T << 12) | D;
          }),
          (N.getPatternPosition = function (T) {
            return w[T - 1];
          }),
          (N.getMaskFunction = function (T) {
            switch (T) {
              case s.PATTERN000:
                return function (D, x) {
                  return (D + x) % 2 == 0;
                };
              case s.PATTERN001:
                return function (D, x) {
                  return D % 2 == 0;
                };
              case s.PATTERN010:
                return function (D, x) {
                  return x % 3 == 0;
                };
              case s.PATTERN011:
                return function (D, x) {
                  return (D + x) % 3 == 0;
                };
              case s.PATTERN100:
                return function (D, x) {
                  return (Math.floor(D / 2) + Math.floor(x / 3)) % 2 == 0;
                };
              case s.PATTERN101:
                return function (D, x) {
                  return ((D * x) % 2) + ((D * x) % 3) == 0;
                };
              case s.PATTERN110:
                return function (D, x) {
                  return (((D * x) % 2) + ((D * x) % 3)) % 2 == 0;
                };
              case s.PATTERN111:
                return function (D, x) {
                  return (((D * x) % 3) + ((D + x) % 2)) % 2 == 0;
                };
              default:
                throw "bad maskPattern:" + T;
            }
          }),
          (N.getErrorCorrectPolynomial = function (T) {
            for (var D = r([1], 0), x = 0; x < T; x += 1) D = D.multiply(r([1, o.gexp(x)], 0));
            return D;
          }),
          (N.getLengthInBits = function (T, D) {
            if (1 <= D && D < 10)
              switch (T) {
                case e.MODE_NUMBER:
                  return 10;
                case e.MODE_ALPHA_NUM:
                  return 9;
                case e.MODE_8BIT_BYTE:
                  return 8;
                case e.MODE_KANJI:
                  return 8;
                default:
                  throw "mode:" + T;
              }
            else if (D < 27)
              switch (T) {
                case e.MODE_NUMBER:
                  return 12;
                case e.MODE_ALPHA_NUM:
                  return 11;
                case e.MODE_8BIT_BYTE:
                  return 16;
                case e.MODE_KANJI:
                  return 10;
                default:
                  throw "mode:" + T;
              }
            else if (D < 41)
              switch (T) {
                case e.MODE_NUMBER:
                  return 14;
                case e.MODE_ALPHA_NUM:
                  return 13;
                case e.MODE_8BIT_BYTE:
                  return 16;
                case e.MODE_KANJI:
                  return 12;
                default:
                  throw "mode:" + T;
              }
            else throw "type:" + D;
          }),
          (N.getLostPoint = function (T) {
            for (var D = T.getModuleCount(), x = 0, E = 0; E < D; E += 1)
              for (var b = 0; b < D; b += 1) {
                for (var V = 0, O = T.isDark(E, b), M = -1; M <= 1; M += 1)
                  if (!(E + M < 0 || D <= E + M))
                    for (var J = -1; J <= 1; J += 1) b + J < 0 || D <= b + J || (M == 0 && J == 0) || (O == T.isDark(E + M, b + J) && (V += 1));
                V > 5 && (x += 3 + V - 5);
              }
            for (var E = 0; E < D - 1; E += 1)
              for (var b = 0; b < D - 1; b += 1) {
                var U = 0;
                T.isDark(E, b) && (U += 1),
                  T.isDark(E + 1, b) && (U += 1),
                  T.isDark(E, b + 1) && (U += 1),
                  T.isDark(E + 1, b + 1) && (U += 1),
                  (U == 0 || U == 4) && (x += 3);
              }
            for (var E = 0; E < D; E += 1)
              for (var b = 0; b < D - 6; b += 1)
                T.isDark(E, b) &&
                  !T.isDark(E, b + 1) &&
                  T.isDark(E, b + 2) &&
                  T.isDark(E, b + 3) &&
                  T.isDark(E, b + 4) &&
                  !T.isDark(E, b + 5) &&
                  T.isDark(E, b + 6) &&
                  (x += 40);
            for (var b = 0; b < D; b += 1)
              for (var E = 0; E < D - 6; E += 1)
                T.isDark(E, b) &&
                  !T.isDark(E + 1, b) &&
                  T.isDark(E + 2, b) &&
                  T.isDark(E + 3, b) &&
                  T.isDark(E + 4, b) &&
                  !T.isDark(E + 5, b) &&
                  T.isDark(E + 6, b) &&
                  (x += 40);
            for (var ct = 0, b = 0; b < D; b += 1) for (var E = 0; E < D; E += 1) T.isDark(E, b) && (ct += 1);
            var F = Math.abs((100 * ct) / D / D - 50) / 5;
            return (x += F * 10), x;
          }),
          N
        );
      })(),
      o = (function () {
        for (var w = new Array(256), k = new Array(256), $ = 0; $ < 8; $ += 1) w[$] = 1 << $;
        for (var $ = 8; $ < 256; $ += 1) w[$] = w[$ - 4] ^ w[$ - 5] ^ w[$ - 6] ^ w[$ - 8];
        for (var $ = 0; $ < 255; $ += 1) k[w[$]] = $;
        var A = {};
        return (
          (A.glog = function (N) {
            if (N < 1) throw "glog(" + N + ")";
            return k[N];
          }),
          (A.gexp = function (N) {
            for (; N < 0; ) N += 255;
            for (; N >= 256; ) N -= 255;
            return w[N];
          }),
          A
        );
      })();
    function r(w, k) {
      if (typeof w.length > "u") throw w.length + "/" + k;
      var $ = (function () {
          for (var N = 0; N < w.length && w[N] == 0; ) N += 1;
          for (var I = new Array(w.length - N + k), T = 0; T < w.length - N; T += 1) I[T] = w[T + N];
          return I;
        })(),
        A = {};
      return (
        (A.getAt = function (N) {
          return $[N];
        }),
        (A.getLength = function () {
          return $.length;
        }),
        (A.multiply = function (N) {
          for (var I = new Array(A.getLength() + N.getLength() - 1), T = 0; T < A.getLength(); T += 1)
            for (var D = 0; D < N.getLength(); D += 1) I[T + D] ^= o.gexp(o.glog(A.getAt(T)) + o.glog(N.getAt(D)));
          return r(I, 0);
        }),
        (A.mod = function (N) {
          if (A.getLength() - N.getLength() < 0) return A;
          for (var I = o.glog(A.getAt(0)) - o.glog(N.getAt(0)), T = new Array(A.getLength()), D = 0; D < A.getLength(); D += 1) T[D] = A.getAt(D);
          for (var D = 0; D < N.getLength(); D += 1) T[D] ^= o.gexp(o.glog(N.getAt(D)) + I);
          return r(T, 0).mod(N);
        }),
        A
      );
    }
    var u = (function () {
        var w = [
            [1, 26, 19],
            [1, 26, 16],
            [1, 26, 13],
            [1, 26, 9],
            [1, 44, 34],
            [1, 44, 28],
            [1, 44, 22],
            [1, 44, 16],
            [1, 70, 55],
            [1, 70, 44],
            [2, 35, 17],
            [2, 35, 13],
            [1, 100, 80],
            [2, 50, 32],
            [2, 50, 24],
            [4, 25, 9],
            [1, 134, 108],
            [2, 67, 43],
            [2, 33, 15, 2, 34, 16],
            [2, 33, 11, 2, 34, 12],
            [2, 86, 68],
            [4, 43, 27],
            [4, 43, 19],
            [4, 43, 15],
            [2, 98, 78],
            [4, 49, 31],
            [2, 32, 14, 4, 33, 15],
            [4, 39, 13, 1, 40, 14],
            [2, 121, 97],
            [2, 60, 38, 2, 61, 39],
            [4, 40, 18, 2, 41, 19],
            [4, 40, 14, 2, 41, 15],
            [2, 146, 116],
            [3, 58, 36, 2, 59, 37],
            [4, 36, 16, 4, 37, 17],
            [4, 36, 12, 4, 37, 13],
            [2, 86, 68, 2, 87, 69],
            [4, 69, 43, 1, 70, 44],
            [6, 43, 19, 2, 44, 20],
            [6, 43, 15, 2, 44, 16],
            [4, 101, 81],
            [1, 80, 50, 4, 81, 51],
            [4, 50, 22, 4, 51, 23],
            [3, 36, 12, 8, 37, 13],
            [2, 116, 92, 2, 117, 93],
            [6, 58, 36, 2, 59, 37],
            [4, 46, 20, 6, 47, 21],
            [7, 42, 14, 4, 43, 15],
            [4, 133, 107],
            [8, 59, 37, 1, 60, 38],
            [8, 44, 20, 4, 45, 21],
            [12, 33, 11, 4, 34, 12],
            [3, 145, 115, 1, 146, 116],
            [4, 64, 40, 5, 65, 41],
            [11, 36, 16, 5, 37, 17],
            [11, 36, 12, 5, 37, 13],
            [5, 109, 87, 1, 110, 88],
            [5, 65, 41, 5, 66, 42],
            [5, 54, 24, 7, 55, 25],
            [11, 36, 12, 7, 37, 13],
            [5, 122, 98, 1, 123, 99],
            [7, 73, 45, 3, 74, 46],
            [15, 43, 19, 2, 44, 20],
            [3, 45, 15, 13, 46, 16],
            [1, 135, 107, 5, 136, 108],
            [10, 74, 46, 1, 75, 47],
            [1, 50, 22, 15, 51, 23],
            [2, 42, 14, 17, 43, 15],
            [5, 150, 120, 1, 151, 121],
            [9, 69, 43, 4, 70, 44],
            [17, 50, 22, 1, 51, 23],
            [2, 42, 14, 19, 43, 15],
            [3, 141, 113, 4, 142, 114],
            [3, 70, 44, 11, 71, 45],
            [17, 47, 21, 4, 48, 22],
            [9, 39, 13, 16, 40, 14],
            [3, 135, 107, 5, 136, 108],
            [3, 67, 41, 13, 68, 42],
            [15, 54, 24, 5, 55, 25],
            [15, 43, 15, 10, 44, 16],
            [4, 144, 116, 4, 145, 117],
            [17, 68, 42],
            [17, 50, 22, 6, 51, 23],
            [19, 46, 16, 6, 47, 17],
            [2, 139, 111, 7, 140, 112],
            [17, 74, 46],
            [7, 54, 24, 16, 55, 25],
            [34, 37, 13],
            [4, 151, 121, 5, 152, 122],
            [4, 75, 47, 14, 76, 48],
            [11, 54, 24, 14, 55, 25],
            [16, 45, 15, 14, 46, 16],
            [6, 147, 117, 4, 148, 118],
            [6, 73, 45, 14, 74, 46],
            [11, 54, 24, 16, 55, 25],
            [30, 46, 16, 2, 47, 17],
            [8, 132, 106, 4, 133, 107],
            [8, 75, 47, 13, 76, 48],
            [7, 54, 24, 22, 55, 25],
            [22, 45, 15, 13, 46, 16],
            [10, 142, 114, 2, 143, 115],
            [19, 74, 46, 4, 75, 47],
            [28, 50, 22, 6, 51, 23],
            [33, 46, 16, 4, 47, 17],
            [8, 152, 122, 4, 153, 123],
            [22, 73, 45, 3, 74, 46],
            [8, 53, 23, 26, 54, 24],
            [12, 45, 15, 28, 46, 16],
            [3, 147, 117, 10, 148, 118],
            [3, 73, 45, 23, 74, 46],
            [4, 54, 24, 31, 55, 25],
            [11, 45, 15, 31, 46, 16],
            [7, 146, 116, 7, 147, 117],
            [21, 73, 45, 7, 74, 46],
            [1, 53, 23, 37, 54, 24],
            [19, 45, 15, 26, 46, 16],
            [5, 145, 115, 10, 146, 116],
            [19, 75, 47, 10, 76, 48],
            [15, 54, 24, 25, 55, 25],
            [23, 45, 15, 25, 46, 16],
            [13, 145, 115, 3, 146, 116],
            [2, 74, 46, 29, 75, 47],
            [42, 54, 24, 1, 55, 25],
            [23, 45, 15, 28, 46, 16],
            [17, 145, 115],
            [10, 74, 46, 23, 75, 47],
            [10, 54, 24, 35, 55, 25],
            [19, 45, 15, 35, 46, 16],
            [17, 145, 115, 1, 146, 116],
            [14, 74, 46, 21, 75, 47],
            [29, 54, 24, 19, 55, 25],
            [11, 45, 15, 46, 46, 16],
            [13, 145, 115, 6, 146, 116],
            [14, 74, 46, 23, 75, 47],
            [44, 54, 24, 7, 55, 25],
            [59, 46, 16, 1, 47, 17],
            [12, 151, 121, 7, 152, 122],
            [12, 75, 47, 26, 76, 48],
            [39, 54, 24, 14, 55, 25],
            [22, 45, 15, 41, 46, 16],
            [6, 151, 121, 14, 152, 122],
            [6, 75, 47, 34, 76, 48],
            [46, 54, 24, 10, 55, 25],
            [2, 45, 15, 64, 46, 16],
            [17, 152, 122, 4, 153, 123],
            [29, 74, 46, 14, 75, 47],
            [49, 54, 24, 10, 55, 25],
            [24, 45, 15, 46, 46, 16],
            [4, 152, 122, 18, 153, 123],
            [13, 74, 46, 32, 75, 47],
            [48, 54, 24, 14, 55, 25],
            [42, 45, 15, 32, 46, 16],
            [20, 147, 117, 4, 148, 118],
            [40, 75, 47, 7, 76, 48],
            [43, 54, 24, 22, 55, 25],
            [10, 45, 15, 67, 46, 16],
            [19, 148, 118, 6, 149, 119],
            [18, 75, 47, 31, 76, 48],
            [34, 54, 24, 34, 55, 25],
            [20, 45, 15, 61, 46, 16],
          ],
          k = function (N, I) {
            var T = {};
            return (T.totalCount = N), (T.dataCount = I), T;
          },
          $ = {},
          A = function (N, I) {
            switch (I) {
              case a.L:
                return w[(N - 1) * 4 + 0];
              case a.M:
                return w[(N - 1) * 4 + 1];
              case a.Q:
                return w[(N - 1) * 4 + 2];
              case a.H:
                return w[(N - 1) * 4 + 3];
              default:
                return;
            }
          };
        return (
          ($.getRSBlocks = function (N, I) {
            var T = A(N, I);
            if (typeof T > "u") throw "bad rs block @ typeNumber:" + N + "/errorCorrectionLevel:" + I;
            for (var D = T.length / 3, x = [], E = 0; E < D; E += 1)
              for (var b = T[E * 3 + 0], V = T[E * 3 + 1], O = T[E * 3 + 2], M = 0; M < b; M += 1) x.push(k(V, O));
            return x;
          }),
          $
        );
      })(),
      d = function () {
        var w = [],
          k = 0,
          $ = {};
        return (
          ($.getBuffer = function () {
            return w;
          }),
          ($.getAt = function (A) {
            var N = Math.floor(A / 8);
            return ((w[N] >>> (7 - (A % 8))) & 1) == 1;
          }),
          ($.put = function (A, N) {
            for (var I = 0; I < N; I += 1) $.putBit(((A >>> (N - I - 1)) & 1) == 1);
          }),
          ($.getLengthInBits = function () {
            return k;
          }),
          ($.putBit = function (A) {
            var N = Math.floor(k / 8);
            w.length <= N && w.push(0), A && (w[N] |= 128 >>> k % 8), (k += 1);
          }),
          $
        );
      },
      p = function (w) {
        var k = e.MODE_NUMBER,
          $ = w,
          A = {};
        (A.getMode = function () {
          return k;
        }),
          (A.getLength = function (T) {
            return $.length;
          }),
          (A.write = function (T) {
            for (var D = $, x = 0; x + 2 < D.length; ) T.put(N(D.substring(x, x + 3)), 10), (x += 3);
            x < D.length && (D.length - x == 1 ? T.put(N(D.substring(x, x + 1)), 4) : D.length - x == 2 && T.put(N(D.substring(x, x + 2)), 7));
          });
        var N = function (T) {
            for (var D = 0, x = 0; x < T.length; x += 1) D = D * 10 + I(T.charAt(x));
            return D;
          },
          I = function (T) {
            if ("0" <= T && T <= "9") return T.charCodeAt(0) - 48;
            throw "illegal char :" + T;
          };
        return A;
      },
      m = function (w) {
        var k = e.MODE_ALPHA_NUM,
          $ = w,
          A = {};
        (A.getMode = function () {
          return k;
        }),
          (A.getLength = function (I) {
            return $.length;
          }),
          (A.write = function (I) {
            for (var T = $, D = 0; D + 1 < T.length; ) I.put(N(T.charAt(D)) * 45 + N(T.charAt(D + 1)), 11), (D += 2);
            D < T.length && I.put(N(T.charAt(D)), 6);
          });
        var N = function (I) {
          if ("0" <= I && I <= "9") return I.charCodeAt(0) - 48;
          if ("A" <= I && I <= "Z") return I.charCodeAt(0) - 65 + 10;
          switch (I) {
            case " ":
              return 36;
            case "$":
              return 37;
            case "%":
              return 38;
            case "*":
              return 39;
            case "+":
              return 40;
            case "-":
              return 41;
            case ".":
              return 42;
            case "/":
              return 43;
            case ":":
              return 44;
            default:
              throw "illegal char :" + I;
          }
        };
        return A;
      },
      c = function (w) {
        var k = e.MODE_8BIT_BYTE,
          $ = w,
          A = t.stringToBytes(w),
          N = {};
        return (
          (N.getMode = function () {
            return k;
          }),
          (N.getLength = function (I) {
            return A.length;
          }),
          (N.write = function (I) {
            for (var T = 0; T < A.length; T += 1) I.put(A[T], 8);
          }),
          N
        );
      },
      y = function (w) {
        var k = e.MODE_KANJI,
          $ = w,
          A = t.stringToBytesFuncs.SJIS;
        if (!A) throw "sjis not supported.";
        (function (T, D) {
          var x = A(T);
          if (x.length != 2 || ((x[0] << 8) | x[1]) != D) throw "sjis not supported.";
        })("\u53CB", 38726);
        var N = A(w),
          I = {};
        return (
          (I.getMode = function () {
            return k;
          }),
          (I.getLength = function (T) {
            return ~~(N.length / 2);
          }),
          (I.write = function (T) {
            for (var D = N, x = 0; x + 1 < D.length; ) {
              var E = ((255 & D[x]) << 8) | (255 & D[x + 1]);
              if (33088 <= E && E <= 40956) E -= 33088;
              else if (57408 <= E && E <= 60351) E -= 49472;
              else throw "illegal char at " + (x + 1) + "/" + E;
              (E = ((E >>> 8) & 255) * 192 + (E & 255)), T.put(E, 13), (x += 2);
            }
            if (x < D.length) throw "illegal char at " + (x + 1);
          }),
          I
        );
      },
      f = function () {
        var w = [],
          k = {};
        return (
          (k.writeByte = function ($) {
            w.push($ & 255);
          }),
          (k.writeShort = function ($) {
            k.writeByte($), k.writeByte($ >>> 8);
          }),
          (k.writeBytes = function ($, A, N) {
            (A = A || 0), (N = N || $.length);
            for (var I = 0; I < N; I += 1) k.writeByte($[I + A]);
          }),
          (k.writeString = function ($) {
            for (var A = 0; A < $.length; A += 1) k.writeByte($.charCodeAt(A));
          }),
          (k.toByteArray = function () {
            return w;
          }),
          (k.toString = function () {
            var $ = "";
            $ += "[";
            for (var A = 0; A < w.length; A += 1) A > 0 && ($ += ","), ($ += w[A]);
            return ($ += "]"), $;
          }),
          k
        );
      },
      v = function () {
        var w = 0,
          k = 0,
          $ = 0,
          A = "",
          N = {},
          I = function (D) {
            A += String.fromCharCode(T(D & 63));
          },
          T = function (D) {
            if (!(D < 0)) {
              if (D < 26) return 65 + D;
              if (D < 52) return 97 + (D - 26);
              if (D < 62) return 48 + (D - 52);
              if (D == 62) return 43;
              if (D == 63) return 47;
            }
            throw "n:" + D;
          };
        return (
          (N.writeByte = function (D) {
            for (w = (w << 8) | (D & 255), k += 8, $ += 1; k >= 6; ) I(w >>> (k - 6)), (k -= 6);
          }),
          (N.flush = function () {
            if ((k > 0 && (I(w << (6 - k)), (w = 0), (k = 0)), $ % 3 != 0)) for (var D = 3 - ($ % 3), x = 0; x < D; x += 1) A += "=";
          }),
          (N.toString = function () {
            return A;
          }),
          N
        );
      },
      g = function (w) {
        var k = w,
          $ = 0,
          A = 0,
          N = 0,
          I = {};
        I.read = function () {
          for (; N < 8; ) {
            if ($ >= k.length) {
              if (N == 0) return -1;
              throw "unexpected end of file./" + N;
            }
            var D = k.charAt($);
            if ((($ += 1), D == "=")) return (N = 0), -1;
            if (D.match(/^\s$/)) continue;
            (A = (A << 6) | T(D.charCodeAt(0))), (N += 6);
          }
          var x = (A >>> (N - 8)) & 255;
          return (N -= 8), x;
        };
        var T = function (D) {
          if (65 <= D && D <= 90) return D - 65;
          if (97 <= D && D <= 122) return D - 97 + 26;
          if (48 <= D && D <= 57) return D - 48 + 52;
          if (D == 43) return 62;
          if (D == 47) return 63;
          throw "c:" + D;
        };
        return I;
      },
      C = function (w, k) {
        var $ = w,
          A = k,
          N = new Array(w * k),
          I = {};
        (I.setPixel = function (E, b, V) {
          N[b * $ + E] = V;
        }),
          (I.write = function (E) {
            E.writeString("GIF87a"),
              E.writeShort($),
              E.writeShort(A),
              E.writeByte(128),
              E.writeByte(0),
              E.writeByte(0),
              E.writeByte(0),
              E.writeByte(0),
              E.writeByte(0),
              E.writeByte(255),
              E.writeByte(255),
              E.writeByte(255),
              E.writeString(","),
              E.writeShort(0),
              E.writeShort(0),
              E.writeShort($),
              E.writeShort(A),
              E.writeByte(0);
            var b = 2,
              V = D(b);
            E.writeByte(b);
            for (var O = 0; V.length - O > 255; ) E.writeByte(255), E.writeBytes(V, O, 255), (O += 255);
            E.writeByte(V.length - O), E.writeBytes(V, O, V.length - O), E.writeByte(0), E.writeString(";");
          });
        var T = function (E) {
            var b = E,
              V = 0,
              O = 0,
              M = {};
            return (
              (M.write = function (J, U) {
                if (J >>> U) throw "length over";
                for (; V + U >= 8; ) b.writeByte(255 & ((J << V) | O)), (U -= 8 - V), (J >>>= 8 - V), (O = 0), (V = 0);
                (O = (J << V) | O), (V = V + U);
              }),
              (M.flush = function () {
                V > 0 && b.writeByte(O);
              }),
              M
            );
          },
          D = function (E) {
            for (var b = 1 << E, V = (1 << E) + 1, O = E + 1, M = x(), J = 0; J < b; J += 1) M.add(String.fromCharCode(J));
            M.add(String.fromCharCode(b)), M.add(String.fromCharCode(V));
            var U = f(),
              ct = T(U);
            ct.write(b, O);
            var F = 0,
              L = String.fromCharCode(N[F]);
            for (F += 1; F < N.length; ) {
              var yt = String.fromCharCode(N[F]);
              (F += 1),
                M.contains(L + yt) ? (L = L + yt) : (ct.write(M.indexOf(L), O), M.size() < 4095 && (M.size() == 1 << O && (O += 1), M.add(L + yt)), (L = yt));
            }
            return ct.write(M.indexOf(L), O), ct.write(V, O), ct.flush(), U.toByteArray();
          },
          x = function () {
            var E = {},
              b = 0,
              V = {};
            return (
              (V.add = function (O) {
                if (V.contains(O)) throw "dup key:" + O;
                (E[O] = b), (b += 1);
              }),
              (V.size = function () {
                return b;
              }),
              (V.indexOf = function (O) {
                return E[O];
              }),
              (V.contains = function (O) {
                return typeof E[O] < "u";
              }),
              V
            );
          };
        return I;
      },
      j = function (w, k, $) {
        for (var A = C(w, k), N = 0; N < k; N += 1) for (var I = 0; I < w; I += 1) A.setPixel(I, N, $(I, N));
        var T = f();
        A.write(T);
        for (var D = v(), x = T.toByteArray(), E = 0; E < x.length; E += 1) D.writeByte(x[E]);
        return D.flush(), "data:image/gif;base64," + D;
      };
    return t;
  })();
  (function () {
    ar.stringToBytesFuncs["UTF-8"] = function (t) {
      function e(a) {
        for (var s = [], i = 0; i < a.length; i++) {
          var o = a.charCodeAt(i);
          o < 128
            ? s.push(o)
            : o < 2048
              ? s.push(192 | (o >> 6), 128 | (o & 63))
              : o < 55296 || o >= 57344
                ? s.push(224 | (o >> 12), 128 | ((o >> 6) & 63), 128 | (o & 63))
                : (i++,
                  (o = 65536 + (((o & 1023) << 10) | (a.charCodeAt(i) & 1023))),
                  s.push(240 | (o >> 18), 128 | ((o >> 12) & 63), 128 | ((o >> 6) & 63), 128 | (o & 63)));
        }
        return s;
      }
      return e(t);
    };
  })();
  (function (t) {
    typeof define == "function" && define.amd ? define([], t) : typeof sr == "object" && (nr.exports = t());
  })(function () {
    return ar;
  });
});
var re = {
  apiKey: "AIzaSyCj4tTRbCljsDlaVixbBc1UWUg_gzGo7HY",
  authDomain: "sitetofit.firebaseapp.com",
  projectId: "sitetofit",
  storageBucket: "sitetofit.firebasestorage.app",
  messagingSenderId: "550981635120",
  appId: "1:550981635120:web:b0da61bf409b27041571f5",
};
var Rr = (t) => {
    let e = new Date();
    return e.setHours(9, 0, 0, 0), e.setDate(Math.max(1, e.getDate() + t)), e.toISOString().slice(0, 10);
  },
  Lt = (t) => {
    let e = new Date();
    return e.setHours(9, 0, 0, 0), e.setDate(e.getDate() + t), e.toISOString().slice(0, 10);
  },
  it = (t) => Date.now() - t * 864e5;
function ts(t, e) {
  let a = `<svg xmlns="http://www.w3.org/2000/svg" width="800" height="600"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="hsl(${t},35%,72%)"/><stop offset="1" stop-color="hsl(${t},30%,45%)"/></linearGradient></defs><rect width="800" height="600" fill="url(#g)"/><text x="40" y="560" font-family="Arial" font-size="40" fill="#fff">${e}</text></svg>`;
  return "data:image/svg+xml;charset=utf-8," + encodeURIComponent(a);
}
function Zi() {
  let t = {},
    e = (O, M) => {
      t[O] = M;
    };
  e("superadmins/u-admin", { name: "Gary Falzon" }),
    e("quotes/q1", {
      to: "gary.falzon2104@gmail.com",
      replyTo: "mario@borgalu.mt",
      name: "Mario Borg",
      company: "Borg Aluminium",
      trade: "Aluminium & windows",
      size: "6\u201310",
      phone: "7911 2233",
      email: "mario@borgalu.mt",
      text: "We have 2 installer teams and a small warehouse. Interested in the store part.",
      status: "new",
      createdAt: it(0),
      delivery: { state: "SUCCESS" },
    });
  let a = "c-borg";
  e(`companies/${a}`, {
    name: "Borg Kitchens",
    slug: "borg-kitchens",
    trade: "Kitchens & wardrobes",
    brand: "#334155",
    logoUrl: "",
    features: { store: !0, sales: !0, targets: !0, payroll: !0, contracts: !0, quotes: !0, clientApp: !0, pos: !0, aiask: !0, aicall: !0, aivoice: !0 },
    callNumber: "+35620101234",
    status: "trial",
    shiftTypes: [
      { id: "m", name: "Morning", times: "08:00-13:30", days: [1, 2, 3, 4, 5, 6], need: 1 },
      { id: "e", name: "Evening", times: "13:30-19:00", days: [1, 2, 3, 4, 5], need: 1 },
      { id: "s", name: "Split", times: "08:00-12:00+15:00-19:00", days: [2, 4], need: 0 },
      { id: "d", name: "Store", times: "08:00-16:30", days: [1, 2, 3, 4, 5], need: 1 },
      { id: "sat", name: "Store Saturday", times: "08:00-12:00", days: [6], need: 1 },
    ],
    jobHours: "07:30-16:30",
    clockLocation: !1,
    trialStart: Lt(-10),
    trialEnd: Lt(20),
    contact: { person: "Joseph Borg", phone: "7900 1122", email: "joseph@borgkitchens.mt", address: "Triq il-Kbira, Mosta" },
    bank: { bankName: "Example Bank", iban: "MT00 EXAM 0000 0000 0000 0000 0000 000", signName: "Borg Kitchens" },
    invoice: {
      legalName: "Borg Kitchens Ltd",
      address: "Triq il-Kbira, Mosta MST 1010",
      phone: "7900 1122",
      email: "joseph@borgkitchens.mt",
      vatNo: "MT12345678",
      vatRate: 18,
      prefix: "BK-",
      footer: "Thank you for choosing Borg Kitchens. Warranty details are on your order form.",
    },
    teams: ["Team A", "Team B"],
    jobTypes: [
      { name: "Full kitchen", boxes: ["Before (empty room)", "Units fitted", "Worktop & sink", "Finished kitchen"] },
      { name: "Wardrobe", boxes: ["Before", "Carcasses fitted", "Finished wardrobe"] },
      { name: "Worktop replacement", boxes: ["Before", "Finished worktop"] },
    ],
    createdAt: it(10),
  }),
    e("slugs/borg-kitchens", { companyId: a, name: "Borg Kitchens", logoUrl: "", brand: "#334155" });
  let s = [
      ["u-owner", "owner@test.mt", "Joseph Borg", "owner", ""],
      ["u-office", "office@test.mt", "Maria Vella", "office", ""],
      ["u-sales1", "sales@test.mt", "Kevin Camilleri", "sales", "", 2e4],
      ["u-sales2", "sales2@test.mt", "Sarah Grech", "sales", "", 15e3],
      ["u-store", "store@test.mt", "Paul Zammit", "store", ""],
      ["u-teamA", "teama@test.mt", "Team A", "team", "Team A"],
      ["u-teamB", "teamb@test.mt", "Team B", "team", "Team B"],
      ["u-staff", "staff@test.mt", "Claire Attard", "staff", ""],
    ],
    i = { "gary@siteto.fit": { uid: "u-admin", pw: "test1234" } };
  for (let [O, M, J, U, ct, F] of s)
    e(`users/${O}`, { companyId: a, email: M, name: J, role: U, team: ct, active: !0, target: F || 0, createdAt: it(10) }), (i[M] = { uid: O, pw: "test1234" });
  let o = (O) => `companies/${a}/${O}`,
    r = [
      ["cl1", "Joe Grech", "7912 3456", "Triq il-Kbira, Mosta"],
      ["cl2", "Kevin Borg", "9945 1120", "Triq San Pawl, Naxxar"],
      ["cl3", "Rita Spiteri", "7701 8834", "3, Triq San \u0120u\u017Cepp, Rabat"],
      ["cl4", "Mark Vella", "7933 2210", "14, Triq il-Kappillan, Birkirkara"],
      ["cl5", "Paul Zammit", "7955 2211", "Triq il-\u0126olqien, Swieqi"],
      ["cl6", "Maria Bonello", "9912 7788", "Triq Santa Lucija, G\u0127arg\u0127ur"],
      ["cl7", "Sarah Camilleri", "7988 4410", "Triq ix-Xatt, Sliema"],
    ];
  for (let [O, M, J, U] of r) e(o(`clients/${O}`), { name: M, phone: J, email: "", address: U, createdAt: it(20) });
  e(o("leads/l1"), {
    clientId: "cl1",
    name: "Joe Grech",
    phone: "7912 3456",
    address: "Mosta",
    what: "Full kitchen",
    source: "Phone",
    nextStep: "Call back about the quote",
    nextDate: Lt(0),
    status: "open",
    salesUid: "u-sales1",
    createdAt: it(3),
  }),
    e(o("leads/l2"), {
      clientId: "cl7",
      name: "Sarah Camilleri",
      phone: "7988 4410",
      address: "Sliema",
      what: "Wardrobe",
      source: "Facebook",
      nextStep: "Send prices",
      nextDate: Lt(1),
      status: "open",
      salesUid: "u-sales2",
      createdAt: it(1),
    }),
    e(o("visits/v1"), {
      clientId: "cl1",
      clientName: "Joe Grech",
      phone: "7912 3456",
      address: "Triq il-Kbira, Mosta",
      what: "Full kitchen",
      date: "",
      status: "pending",
      note: "",
      files: [],
      createdAt: it(2),
    }),
    e(o("visits/v2"), {
      clientId: "cl2",
      clientName: "Kevin Borg",
      phone: "9945 1120",
      address: "Triq San Pawl, Naxxar",
      what: "Worktop replacement",
      date: Lt(2),
      status: "booked",
      note: "",
      files: [],
      createdAt: it(4),
    }),
    e(o("visits/v3"), {
      clientId: "cl3",
      clientName: "Rita Spiteri",
      phone: "7701 8834",
      address: "3, Triq San \u0120u\u017Cepp, Rabat",
      what: "Wardrobe",
      date: Lt(-3),
      status: "done",
      note: "Wall 3.2 m, window on the left",
      files: [],
      jobId: "j2",
      createdAt: it(6),
    }),
    e(o("items/oven"), {
      name: "Built-in oven",
      kind: "unit",
      unit: "",
      desc: "60 cm, stainless steel",
      warn: 1,
      serials: ["OV-2201", "OV-2202"],
      out: [],
      createdAt: it(30),
    }),
    e(o("items/hob"), { name: "Induction hob", kind: "unit", unit: "", desc: "4 zones, 60 cm", warn: 1, serials: ["HB-3301"], out: [], createdAt: it(30) }),
    e(o("items/sink"), {
      name: "Sink + mixer set",
      kind: "unit",
      unit: "",
      desc: "1.5 bowl, black mixer",
      warn: 1,
      serials: ["SK-0410", "SK-0411", "SK-0412"],
      out: [{ serial: "SK-0409", jobId: "j0", client: "Paul Zammit", at: it(12) }],
      createdAt: it(30),
    }),
    e(o("items/hinge"), {
      name: "Soft-close hinges",
      kind: "bulk",
      unit: "pcs",
      desc: "Box of 50, shelf B2",
      warn: 40,
      onHand: 60,
      serials: [],
      out: [],
      createdAt: it(30),
    }),
    e(o("items/handle"), {
      name: "Bar handles 160 mm",
      kind: "bulk",
      unit: "pcs",
      desc: "Brushed steel",
      warn: 20,
      onHand: 24,
      serials: [],
      out: [],
      createdAt: it(30),
    });
  let u = ["Before (empty room)", "Units fitted", "Worktop & sink", "Finished kitchen"];
  e(o("jobs/j1"), {
    clientId: "cl4",
    clientName: "Mark Vella",
    phone: "7933 2210",
    address: "14, Triq il-Kappillan, Birkirkara",
    what: "Full kitchen, L-shape with island",
    jobType: "Full kitchen",
    boxes: u,
    team: "Team A",
    date: Lt(0),
    materials: `9 base units, 6 wall units, 1 tall
Quartz worktop 3.6 m`,
    note: "Parking in the side street",
    stock: [
      { id: "oven", name: "Built-in oven", q: 1 },
      { id: "hob", name: "Induction hob", q: 1 },
      { id: "sink", name: "Sink + mixer set", q: 1 },
      { id: "hinge", name: "Soft-close hinges", q: 30 },
      { id: "handle", name: "Bar handles 160 mm", q: 20 },
    ],
    status: "todo",
    photos: {},
    price: 9800,
    paid: 4e3,
    payments: [{ amount: 4e3, at: it(20), note: "Deposit" }],
    createdAt: it(8),
  }),
    e(o("jobs/j2"), {
      clientId: "cl3",
      clientName: "Rita Spiteri",
      phone: "7701 8834",
      address: "3, Triq San \u0120u\u017Cepp, Rabat",
      what: "Wardrobe, sliding doors",
      jobType: "Wardrobe",
      boxes: ["Before", "Carcasses fitted", "Finished wardrobe"],
      team: "Team B",
      date: Lt(1),
      materials: `2 carcasses 2.4 m
3 sliding doors`,
      note: "Site visit: wall 3.2 m, window on the left",
      stock: [{ id: "handle", name: "Bar handles 160 mm", q: 6 }],
      status: "todo",
      photos: {},
      price: 2600,
      paid: 1e3,
      payments: [{ amount: 1e3, at: it(5), note: "Deposit" }],
      createdAt: it(3),
    }),
    e(o("jobs/j0"), {
      clientId: "cl5",
      clientName: "Paul Zammit",
      phone: "7955 2211",
      address: "Triq il-\u0126olqien, Swieqi",
      what: "Full kitchen",
      jobType: "Full kitchen",
      boxes: u,
      team: "Team A",
      date: Lt(-12),
      materials: "",
      note: "",
      stock: [],
      status: "closed",
      closedAt: it(11),
      doneAt: it(12),
      photos: { 0: [{ url: ts(28, "Before"), path: "" }], 3: [{ url: ts(260, "Finished"), path: "" }] },
      delivered: { at: it(12), serials: ["SK-0409"] },
      price: 8400,
      paid: 7200,
      payments: [{ amount: 7200, at: it(30), note: "Deposit" }],
      createdAt: it(40),
    }),
    e(o("jobs/j9"), {
      clientId: "cl6",
      clientName: "Maria Bonello",
      phone: "9912 7788",
      address: "Triq Santa Lucija, G\u0127arg\u0127ur",
      what: "Wardrobe",
      jobType: "Wardrobe",
      boxes: ["Before", "Carcasses fitted", "Finished wardrobe"],
      team: "Team B",
      date: Lt(-6),
      materials: "",
      note: "",
      stock: [],
      status: "closed",
      closedAt: it(5),
      doneAt: it(6),
      photos: { 2: [{ url: ts(140, "Finished"), path: "" }] },
      price: 2450,
      paid: 2e3,
      payments: [{ amount: 2e3, at: it(25), note: "Deposit" }],
      createdAt: it(30),
    }),
    e(o("sales/s1"), {
      clientId: "cl4",
      clientName: "Mark Vella",
      phone: "7933 2210",
      what: "Full kitchen",
      amount: 9800,
      date: Rr(-8),
      salesUid: "u-sales1",
      salesName: "Kevin Camilleri",
      docs: [],
      note: "",
      createdAt: it(8),
    }),
    e(o("sales/s2"), {
      clientId: "cl3",
      clientName: "Rita Spiteri",
      phone: "7701 8834",
      what: "Wardrobe",
      amount: 2600,
      date: Lt(-3),
      salesUid: "u-sales2",
      salesName: "Sarah Grech",
      docs: [],
      note: "",
      createdAt: it(3),
    });
  let d = [
    [
      "st-maria",
      "Maria Vella",
      "Office",
      "",
      "u-office",
      "maria@borgkitchens.mt",
      ["m", "e"],
      5,
      { payBy: "month", rate: 1650, taxStatus: "single", born: 1988 },
    ],
    ["st-paul", "Paul Zammit", "Store", "", "u-store", "paul@borgkitchens.mt", ["d", "sat"], 6, { payBy: "hour", rate: 9.2, taxStatus: "parent1", born: 1992 }],
    [
      "st-claire",
      "Claire Attard",
      "Showroom, part-time",
      "",
      "u-staff",
      "claire.attard@example.com",
      ["m", "e", "s"],
      3,
      { payBy: "hour", rate: 8.5, weekHours: 20, otAfter: 40, taxStatus: "single", born: 2001, catB10: !0 },
    ],
    ["st-joe", "Joe Vella", "Installer", "Team A", "", "joe.vella@example.com", [], 5, { payBy: "hour", rate: 9.8, taxStatus: "married", born: 1979 }],
    ["st-mark", "Mark Farrugia", "Installer", "Team A", "", "mark.f@example.com", [], 5, { payBy: "hour", rate: 9.4, taxStatus: "single", born: 1996 }],
    ["st-ryan", "Ryan Grech", "Installer", "Team B", "", "", [], 5, { payBy: "hour", rate: 9.4, taxStatus: "married1", born: 1990 }],
  ];
  for (let [O, M, J, U, ct, F, L, yt, ft] of d)
    e(o(`staff/${O}`), {
      name: M,
      title: J,
      team: U,
      uid: ct,
      email: F,
      phone: "",
      can: L,
      maxDays: yt,
      start: "2024-02-01",
      active: !0,
      createdAt: it(60),
      leaveSet: { weekHours: ft.weekHours || 40, vacHours: "", vacCarried: 0, sickHours: "" },
    }),
      e(o(`pay/${O}`), {
        weekHours: 40,
        otRate: 1.5,
        sunRate: 2,
        phRate: 2,
        idCard: String(1e5 + O.length * 7919).slice(0, 6) + "M",
        iban: "MT84 EXAM 0000 0000 0000 0000 " + (1e3 + O.length * 37),
        catB10: !1,
        under18: !1,
        student: !1,
        ...ft,
      });
  let p = (O) => Lt(O),
    m = (O) => new Date(p(O) + "T12:00:00").getDay(),
    c = -((new Date(p(0) + "T12:00:00").getDay() + 6) % 7),
    y = (O, M, J, U, ct, F, L, yt = 8) => {
      let ft = d.find((jt) => jt[0] === M),
        ot = {};
      for (let jt = U; jt <= ct; jt++) {
        let Q = m(jt);
        Q === 0 || Q === 6 || (ot[p(jt)] = yt);
      }
      return (
        e(o(`leave/${O}`), {
          staffId: M,
          uid: ft[4],
          team: ft[3],
          type: J,
          days: ot,
          note: L,
          status: F,
          cert: J === "sick" && F === "approved" ? { url: ts(200, "Medical certificate"), path: "" } : null,
          by: ft[4] || "u-office",
          at: it(-U + 2),
          ...(F === "approved" ? { decidedBy: "u-office", decidedAt: it(-U + 1) } : {}),
        }),
        ot
      );
    },
    f = y("lv1", "st-joe", "sick", c - 14, c - 10, "approved", "Flu"),
    v = y("lv2", "st-paul", "vac", c - 4, c - 3, "approved", "");
  y("lv3", "st-claire", "vac", c + 15, c + 16, "requested", "Family wedding", 4),
    y("lv4", "st-mark", "sick", c + (7 % 7), c + (7 % 7), "reported", "Back pain");
  let g = y("lv5", "st-maria", "vac", c - 21, c - 21, "approved", ""),
    C = { "st-joe": f, "st-paul": v, "st-maria": g },
    j = 0,
    w = (O, M, J, U, ct = {}) => {
      if (C[O] && C[O][p(M)] != null) return;
      let F = d.find((L) => L[0] === O);
      e(o(`clock/k${j++}`), {
        staffId: O,
        uid: F[4],
        team: F[3],
        by: F[4] || "u-team",
        date: p(M),
        in: J,
        out: U,
        inLoc: null,
        outLoc: null,
        at: it(-M),
        ...ct,
      });
    };
  for (let O = c - 35; O < 0; O++) {
    let M = m(O);
    if (M === 0) continue;
    let J = Math.abs(O) % 2;
    M <= 5
      ? (w("st-maria", O, J ? "08:00" : "13:28", J ? "13:34" : "19:05"),
        w("st-paul", O, "07:56", M === 5 ? "17:40" : "16:32", { breakMin: 30 }),
        w("st-joe", O, "07:29", M === 4 ? "18:10" : "16:41", { breakMin: 30 }),
        w("st-mark", O, O === c - 7 ? "07:52" : "07:31", "16:33", { breakMin: 30 }),
        M !== 3 && w("st-ryan", O, "07:30", "16:30", { breakMin: 30 }))
      : (w("st-claire", O, "08:01", "13:30"), w("st-paul", O, "08:00", "12:00")),
      (M === 2 || M === 4) && (w("st-claire", O, "08:02", O === c - 4 ? "" : "12:00"), O !== c - 4 && w("st-claire", O, "15:00", "19:01"));
  }
  w("st-joe", 0, "07:26", "");
  for (let O = c - 35; O < c - 7; O += 7) e(o(`hours/${p(O)}`), { approved: !0, by: "u-office", at: it(3) });
  let k = p(c);
  for (let O = c - 35; O <= c; O += 7) {
    let M = {};
    for (let [J] of d) M[J] = {};
    for (let J = 0; J < 6; J++) {
      let U = O + J,
        ct = p(U),
        F = J + 1;
      F <= 5 &&
        ((M["st-maria"][ct] = Math.abs(U) % 2 ? "m" : "e"),
        (M["st-paul"][ct] = "d"),
        (M["st-joe"][ct] = "jobs"),
        (M["st-mark"][ct] = "jobs"),
        F !== 3 && (M["st-ryan"][ct] = "jobs")),
        (F === 2 || F === 4) && (M["st-claire"][ct] = "s"),
        F === 6 && ((M["st-claire"][ct] = "m"), (M["st-paul"][ct] = "sat"));
    }
    e(o(`rota/${p(O)}`), {
      week: p(O),
      status: "approved",
      cells: M,
      gaps: [],
      why: ["Every shift is covered by people who said they can do it."],
      madeAt: it(5),
      approvedAt: it(4),
    });
  }
  let $ = p(c + 7),
    A = (O, M, J = "") => {
      let U = d.find((F) => F[0] === O),
        ct = {};
      for (let F = 0; F < 7; F++) {
        let L = p(c + 7 + F);
        ct[L] = M(F + 1 === 7 ? 0 : F + 1);
      }
      e(o(`avail/${$}_${O}`), { week: $, staffId: O, uid: U[4], team: U[3], days: ct, note: J, at: it(1), by: U[4] || "u-teamA" });
    };
  A("st-maria", (O) => (O === 0 ? {} : O === 6 ? { m: "n" } : { m: "y", e: O === 5 ? "n" : "y" }), "Dentist on Friday afternoon."),
    A("st-paul", (O) => (O === 0 ? {} : O === 6 ? { sat: "p" } : { d: "y" })),
    A(
      "st-claire",
      (O) =>
        O === 0
          ? {}
          : O === 6
            ? { m: "y" }
            : [1, 3, 5].includes(O)
              ? { m: "n", e: "p", ...(O === 2 || O === 4 ? { s: "y" } : {}) }
              : { m: "y", e: "y", s: "y" },
      "College on Mon, Wed and Fri mornings.",
    ),
    A("st-joe", (O) => (O === 0 ? {} : { jobs: O === 5 ? "n" : "y" }), "Wedding on Friday."),
    e(o("jobs/j3"), {
      clientId: "cl2",
      clientName: "Kevin Borg",
      phone: "9945 1120",
      address: "Triq San Pawl, Naxxar",
      what: "Worktop replacement",
      jobType: "Worktop replacement",
      boxes: ["Before", "Finished worktop"],
      team: "Team A",
      date: p(c + 8),
      materials: "",
      note: "",
      stock: [],
      status: "todo",
      photos: {},
      price: 1400,
      paid: 0,
      payments: [],
      createdAt: it(1),
    }),
    e(o("jobs/j4"), {
      clientId: "cl7",
      clientName: "Sarah Camilleri",
      phone: "7988 4410",
      address: "Triq ix-Xatt, Sliema",
      what: "Wardrobe",
      jobType: "Wardrobe",
      boxes: ["Before", "Carcasses fitted", "Finished wardrobe"],
      team: "Team B",
      date: p(c + 9),
      materials: "",
      note: "",
      stock: [],
      status: "todo",
      photos: {},
      price: 2100,
      paid: 500,
      payments: [],
      createdAt: it(1),
    }),
    e(o("jobs/j5"), {
      clientId: "cl1",
      clientName: "Joe Grech",
      phone: "7912 3456",
      address: "Triq il-Kbira, Mosta",
      what: "Full kitchen",
      jobType: "Full kitchen",
      boxes: u,
      team: "Team A",
      date: p(c + 11),
      materials: "",
      note: "",
      stock: [],
      status: "todo",
      photos: {},
      price: 7600,
      paid: 2e3,
      payments: [],
      createdAt: it(1),
    }),
    e(o("contractSettings/main"), {
      copyEmail: "office@borgkitchens.mt",
      source: "app",
      policy: {
        version: 2,
        date: Lt(-15),
        text: `Deposits: a 40% deposit is due when the contract is signed. It is not refundable once materials are ordered.

Cancellations: you may cancel within 14 days of signing, in writing, and get your deposit back unless materials were made to measure.

Warranty: 2 years on workmanship. Appliances carry the manufacturer\u2019s warranty.

Your data: we use your details only to carry out this contract and keep them for 6 years for tax purposes.`,
      },
      policyHistory: [
        {
          version: 1,
          date: Lt(-200),
          text: `Deposits: a 30% deposit is due when the contract is signed.

Warranty: 1 year on workmanship.`,
        },
      ],
    });
  let N = {
      name: "Borg Kitchens",
      logoUrl: "",
      brand: "#334155",
      from: {
        legalName: "Borg Kitchens Ltd",
        address: "Triq il-Kbira, Mosta MST 1010",
        phone: "7900 1122",
        email: "joseph@borgkitchens.mt",
        vatNo: "MT12345678",
      },
      bank: null,
      invoiceFooter: "",
    },
    I = `40% deposit when you accept, balance on installation.
Prices include VAT and installation. Measurements are confirmed at the site visit.`;
  e(o("quoteSettings/main"), {
    prefix: "QT-",
    validDays: 30,
    depositPct: 30,
    fields: [
      { label: "Worktop", unit: "" },
      { label: "Finish / colour", unit: "" },
      { label: "Lead time", unit: "weeks" },
    ],
    notes: "Thank you for considering Borg Kitchens.",
    terms: I,
  }),
    e(o("meta/quotes"), { quote: 4 });
  let T = (O, M, J) => [
      { label: "Worktop", unit: "", value: O },
      { label: "Finish / colour", unit: "", value: M },
      { label: "Lead time", unit: "weeks", value: J },
    ],
    D = (O) => {
      let M = O.lines.reduce((J, U) => J + U.qty * U.rate, 0);
      return {
        vatRate: 18,
        discType: "eur",
        discount: 0,
        notes: "Thank you for considering Borg Kitchens.",
        terms: I,
        createdBy: "u-office",
        ...O,
        total: M - (O.discount || 0),
      };
    },
    x = {
      q1: D({
        no: "QT-0004",
        status: "draft",
        clientId: "cl3",
        clientName: "Rita Spiteri",
        clientEmail: "rita.spiteri@example.com",
        phone: "7701 8834",
        address: "3, Triq San \u0120u\u017Cepp, Rabat",
        date: Lt(0),
        validUntil: Lt(30),
        subject: "Wardrobe, main bedroom",
        salesUid: "u-sales2",
        salesName: "Sarah Grech",
        fields: T("", "White gloss", "4"),
        lines: [
          { name: "Sliding wardrobe, 3 doors", desc: "2.7 m wide, full height, soft-close", qty: 1, rate: 2650 },
          { name: "Internal drawers", desc: "Set of 3, soft-close", qty: 2, rate: 185 },
        ],
        createdAt: it(0),
      }),
      q2: D({
        no: "QT-0003",
        status: "sent",
        token: "f3a9c1d27b5e4a8c9d0e1f2a3b4c5d6e7f8091a2b3c4d5e6",
        sentAt: it(2),
        sentHow: "email",
        clientId: "cl6",
        clientName: "Maria Bonello",
        clientEmail: "maria.bonello@example.com",
        phone: "9912 7788",
        address: "Triq Santa Lucija, G\u0127arg\u0127ur",
        date: Lt(-2),
        validUntil: Lt(28),
        subject: "Full kitchen, L-shape with island",
        salesUid: "u-sales1",
        salesName: "Kevin Camilleri",
        fields: T("Quartz, 20 mm", "Matt sage green", "6"),
        discount: 400,
        lines: [
          { name: "Base units", desc: "Matt sage green, soft-close hinges", qty: 8, rate: 420 },
          { name: "Wall units", desc: "With LED strip lighting", qty: 6, rate: 310 },
          { name: "Quartz worktop", desc: "20 mm, per metre, cut-outs included", qty: 6.5, rate: 380 },
          { name: "Island unit", desc: "2.4 m with breakfast bar overhang", qty: 1, rate: 2150 },
          { name: "Installation", desc: "Fitting, plumbing and electrical connections", qty: 1, rate: 950 },
        ],
        createdAt: it(2),
      }),
      q3: D({
        no: "QT-0002",
        status: "accepted",
        token: "0b7e2d4c6a8f1e3d5c7b9a0f2e4d6c8b0a1f3e5d7c9b1a2c",
        sentAt: it(6),
        sentHow: "WhatsApp",
        acceptedAt: it(1),
        acceptName: "Joe Grech",
        answeredOnline: !0,
        clientId: "cl1",
        clientName: "Joe Grech",
        clientEmail: "joe.grech@example.com",
        phone: "7912 3456",
        address: "Triq il-Kbira, Mosta",
        date: Lt(-6),
        validUntil: Lt(24),
        subject: "Full kitchen, straight run",
        salesUid: "u-sales1",
        salesName: "Kevin Camilleri",
        fields: T("Laminate, oak effect", "Light grey", "5"),
        lines: [
          { name: "Base units", desc: "Light grey, soft-close", qty: 6, rate: 390 },
          { name: "Wall units", desc: "", qty: 5, rate: 290 },
          { name: "Laminate worktop", desc: "Oak effect, per metre", qty: 4.2, rate: 160 },
          { name: "Installation", desc: "", qty: 1, rate: 700 },
        ],
        createdAt: it(6),
      }),
      q4: D({
        no: "QT-0001",
        status: "declined",
        token: "9d8c7b6a5f4e3d2c1b0a9f8e7d6c5b4a3f2e1d0c9b8a7f6e",
        sentAt: it(12),
        sentHow: "email",
        declinedAt: it(9),
        declineReason: "Went with a cheaper option for now.",
        answeredOnline: !0,
        clientId: "cl7",
        clientName: "Sarah Camilleri",
        clientEmail: "sarah.c@example.com",
        phone: "7988 4410",
        address: "Triq ix-Xatt, Sliema",
        date: Lt(-12),
        validUntil: Lt(18),
        subject: "Worktop replacement",
        salesUid: "u-sales2",
        salesName: "Sarah Grech",
        fields: T("Granite, 30 mm", "Black", "3"),
        lines: [
          { name: "Granite worktop", desc: "30 mm, per metre", qty: 3.6, rate: 520 },
          { name: "Removal of old worktop", desc: "", qty: 1, rate: 150 },
        ],
        createdAt: it(12),
      }),
    };
  for (let [O, M] of Object.entries(x))
    if ((e(o(`quotes/${O}`), M), M.token)) {
      let J = Object.fromEntries(
        [
          "no",
          "date",
          "validUntil",
          "subject",
          "clientName",
          "clientEmail",
          "phone",
          "address",
          "salesName",
          "fields",
          "lines",
          "discType",
          "discount",
          "notes",
          "terms",
          "total",
          "vatRate",
        ].map((U) => [U, M[U] ?? ""]),
      );
      e(`quoteLinks/${M.token}`, {
        cid: a,
        quoteId: O,
        status: M.status,
        co: N,
        q: J,
        expiresAt: new Date(M.validUntil + "T23:59:59").getTime(),
        openedAt: O === "q2" ? it(1) : M.sentAt + 36e5,
        createdAt: M.sentAt,
        by: "u-office",
        ...(M.acceptedAt ? { acceptedAt: M.acceptedAt, acceptName: M.acceptName } : {}),
        ...(M.declinedAt ? { declinedAt: M.declinedAt, declineReason: M.declineReason } : {}),
      });
    }
  e(o("askSettings/main"), {
    tagline: "Kitchens and wardrobes \xB7 Malta and Gozo",
    greeting: "Hello! You\u2019ve reached Borg Kitchens. What can we help you with?",
    about:
      "We design and fit kitchens and wardrobes. Measuring is free. A fitted kitchen is usually 4 to 6 weeks from order. We work in solid wood, laminate and acrylic.",
    areas: "All of Malta and Gozo",
    hours: "Monday to Friday, 8am to 5pm. Saturday mornings by appointment.",
    phone: "7900 1122",
    whatsapp: "",
    bookVisits: !0,
    slotDays: "1,2,3,4,5",
    slotTimes: "Morning, Afternoon",
    perDay: 3,
    starters: ["How much is a kitchen?", "Do you come to my area?", "Can someone come and measure?"],
  }),
    e(o("callSettings/main"), {
      active: !0,
      forwardTo: "7900 1122",
      ringSeconds: 20,
      text: "Sorry we missed your call \u2014 we were on a job. Tell us what you need here and we\u2019ll sort it:",
      afterHoursText: "Sorry we missed your call, we\u2019re closed right now. Tell us what you need here and we\u2019ll come back to you first thing:",
      byWhatsApp: !1,
      officeAlert: !0,
    }),
    e("callChats/mc1", {
      cid: a,
      phone: "+35679451120",
      name: "Kevin Borg",
      what: "Worktop replacement, wants a price",
      at: it(0) - 54e5,
      textedAt: it(0) - 54e5,
      replied: !0,
      status: "new",
      visitId: "v2",
      leadId: "l1",
      messages: [
        {
          role: "assistant",
          text: "Sorry we missed your call \u2014 we were on a job. Tell us what you need here and we\u2019ll sort it: https://siteto.fit/ask/?c=2170f5ce603b1332",
          at: it(0) - 54e5,
        },
        { role: "user", text: "Hi, I need my kitchen worktop changed. How much more or less?", at: it(0) - 534e4 },
        {
          role: "assistant",
          text: "We\u2019d need to measure first \u2014 it\u2019s free and takes about twenty minutes. Can I take your name?",
          at: it(0) - 533e4,
        },
        { role: "user", text: "Kevin Borg", at: it(0) - 528e4 },
        { role: "assistant", text: "Thanks Kevin. I can do Tuesday or Wednesday, morning or afternoon. Which suits?", at: it(0) - 527e4 },
        { role: "user", text: "Wednesday morning", at: it(0) - 52e5 },
        { role: "assistant", text: "Done \u2014 Wednesday morning, and you\u2019ll get a call to confirm. Anything else?", at: it(0) - 519e4 },
      ],
    }),
    e("callChats/mc2", {
      cid: a,
      phone: "+35677220914",
      name: "",
      what: "",
      at: it(0) - 9e5,
      textedAt: it(0) - 9e5,
      replied: !1,
      status: "new",
      messages: [
        {
          role: "assistant",
          text: "Sorry we missed your call \u2014 we were on a job. Tell us what you need here and we\u2019ll sort it: https://siteto.fit/ask/?c=2170f5ce603b1332",
          at: it(0) - 9e5,
        },
      ],
    }),
    e(o("voiceSettings/main"), {
      active: !0,
      ringFirst: !0,
      ringSeconds: 20,
      voice: "Polly.Amy",
      greeting: "Hello, thanks for calling Borg Kitchens. Everyone is out on a job at the moment, but I can help. What can I do for you?",
      bookVisits: !0,
      maxTurns: 12,
      officeAlert: !0,
    }),
    e("callChats/vc1", {
      cid: a,
      via: "voice",
      phone: "+35679885512",
      name: "Marisa Camilleri",
      what: "Wardrobe for a box room, wants someone to measure",
      at: it(0) - 27e5,
      seconds: 96,
      status: "new",
      visitId: "v2",
      leadId: "l1",
      messages: [
        {
          role: "assistant",
          text: "Hello, thanks for calling Borg Kitchens. Everyone is out on a job at the moment, but I can help. What can I do for you?",
          at: it(0) - 27e5,
        },
        { role: "user", text: "Hi, I wanted to ask about a wardrobe for a small room.", at: it(0) - 269e4 },
        {
          role: "assistant",
          text: "Of course. We do fitted wardrobes in solid wood, laminate and acrylic. Would you like someone to come and measure? It is free.",
          at: it(0) - 268e4,
        },
        { role: "user", text: "Yes please, that would be good.", at: it(0) - 267e4 },
        { role: "assistant", text: "Lovely. Can I take your name?", at: it(0) - 266e4 },
        { role: "user", text: "Marisa Camilleri.", at: it(0) - 265e4 },
        { role: "assistant", text: "Thank you Marisa. I can do Tuesday or Wednesday, morning or afternoon. Which suits you better?", at: it(0) - 264e4 },
        { role: "user", text: "Tuesday morning if you can.", at: it(0) - 263e4 },
        { role: "assistant", text: "Tuesday morning it is. Someone will ring you to confirm the time. Thanks for calling.", at: it(0) - 262e4 },
      ],
    }),
    e("callChats/vc2", {
      cid: a,
      via: "voice",
      phone: "",
      name: "",
      what: "",
      at: it(0) - 6e5,
      seconds: 14,
      status: "new",
      messages: [
        {
          role: "assistant",
          text: "Hello, thanks for calling Borg Kitchens. Everyone is out on a job at the moment, but I can help. What can I do for you?",
          at: it(0) - 6e5,
        },
        { role: "user", text: "Oh. No, it is fine, I will call later.", at: it(0) - 594e3 },
        { role: "assistant", text: "No problem at all. Do ring back any time. Goodbye.", at: it(0) - 59e4 },
      ],
    }),
    e(o("clientAppSettings/main"), {
      welcome: "Thank you for choosing Borg Kitchens. Anything you need after your kitchen is fitted, tell us here.",
      phone: "7900 1122",
      whatsapp: "",
      faultTypes: ["Door or drawer not closing", "Appliance not working", "Water leak", "Damage", "Something else"],
      extras: [
        { name: "Yearly kitchen check-up", price: 60, desc: "Hinges, drawers and seals adjusted" },
        { name: "Worktop re-seal", price: 90, desc: "For wood and stone worktops" },
        { name: "Extra wall unit", price: 280, desc: "Matched to your kitchen" },
      ],
    });
  let E = { name: "Borg Kitchens", logoUrl: "", brand: "#334155", phone: "7900 1122", whatsapp: "7900 1122", email: "joseph@borgkitchens.mt" },
    b = "c1a2b3c4d5e6f708192a3b4c5d6e7f8091a2b3c4d5e6f7a8",
    V = "d4e5f60718293a4b5c6d7e8f9a0b1c2d3e4f5a6b7c8d9e0f";
  return (
    e(`clientLinks/${b}`, {
      cid: a,
      clientId: "cl3",
      active: !0,
      co: E,
      client: { name: "Rita Spiteri", address: "3, Triq San \u0120u\u017Cepp, Rabat" },
      welcome: "",
      appts: [],
      docs: [],
      reqs: [],
      extras: [],
      faultTypes: [],
      confirms: {},
      outbox: [],
      seenAt: it(0) - 36e5,
      createdAt: it(3),
      by: "u-office",
    }),
    e(`clientLinks/${V}`, {
      cid: a,
      clientId: "cl4",
      active: !0,
      co: E,
      client: { name: "Mark Vella", address: "14, Triq il-Kappillan, Birkirkara" },
      welcome: "",
      appts: [],
      docs: [],
      reqs: [],
      extras: [],
      faultTypes: [],
      confirms: {},
      outbox: [],
      seenAt: it(0) - 72e5,
      createdAt: it(8),
      by: "u-office",
    }),
    e("clientRequests/cr1", {
      token: V,
      cid: a,
      clientId: "cl4",
      clientName: "Mark Vella",
      kind: "fault",
      title: "Door or drawer not closing \xB7 Full kitchen, L-shape with island",
      text: "The corner cupboard door next to the oven doesn\u2019t close all the way since yesterday. It stays open about 2 cm.",
      preferred: "",
      photos: [],
      apptKey: "j_j1",
      extra: null,
      status: "new",
      createdAt: it(0) - 54e5,
    }),
    e("clientRequests/cr2", {
      token: b,
      cid: a,
      clientId: "cl3",
      clientName: "Rita Spiteri",
      kind: "extra",
      title: "Yearly kitchen check-up",
      text: "For the kitchen you fitted in 2024.",
      preferred: "Any weekday morning next week",
      photos: [],
      apptKey: "",
      extra: { name: "Yearly kitchen check-up", price: 60 },
      status: "open",
      reply: "Thanks Rita! We can come on Tuesday at 9:30. Is that OK?",
      repliedAt: it(0) - 18e5,
      createdAt: it(1),
    }),
    e("clientRequests/cr3", {
      token: b,
      cid: a,
      clientId: "cl3",
      clientName: "Rita Spiteri",
      kind: "confirm",
      title: "Wardrobe, sliding doors \xB7 tomorrow",
      text: "",
      preferred: "",
      photos: [],
      apptKey: "j_j2",
      extra: null,
      status: "new",
      createdAt: it(0) - 3e6,
    }),
    e(`clientLinks/${b}`, { ...t[`clientLinks/${b}`], confirms: { [`j_j2@${Lt(1)}`]: it(0) - 3e6 } }),
    e(o("posSettings/main"), {
      products: [
        { name: "Cleaning kit", price: 15 },
        { name: "Soft-close hinge", price: 4.5 },
        { name: "Bar handle 160 mm", price: 9 },
        { name: "Call-out charge", price: 45 },
      ],
    }),
    e(o("meta/tills"), { receipt: 2 }),
    e(o("tills/t1"), {
      no: "R-00001",
      date: Lt(0),
      clientId: "cl3",
      clientName: "Rita Spiteri",
      phone: "7701 8834",
      email: "",
      address: "3, Triq San \u0120u\u017Cepp, Rabat",
      ref: { kind: "quick", id: "", label: "Quick sale" },
      lines: [
        { name: "Cleaning kit", qty: 1, rate: 15 },
        { name: "Bar handle 160 mm", qty: 2, rate: 9 },
      ],
      total: 33,
      vatRate: 18,
      method: "card",
      status: "paid",
      paidAt: it(0) - 72e5,
      fiscalNo: "004512",
      createdAt: it(0) - 73e5,
      by: "u-office",
    }),
    e(o("tills/t2"), {
      no: "R-00002",
      date: Lt(0),
      clientId: "",
      clientName: "",
      phone: "",
      email: "",
      address: "",
      ref: { kind: "quick", id: "", label: "Quick sale" },
      lines: [{ name: "Soft-close hinge", qty: 4, rate: 4.5 }],
      total: 18,
      vatRate: 18,
      method: "cash",
      status: "paid",
      paidAt: it(0) - 36e5,
      fiscalNo: "",
      createdAt: it(0) - 36e5,
      by: "u-office",
    }),
    { docs: t, auth: i }
  );
}
function Re(t = {}) {
  let e = t.key || "stf-test-data-v11",
    a = t.userKey || e + "-user",
    s;
  try {
    s = JSON.parse(localStorage.getItem(e) || "null");
  } catch {
    s = null;
  }
  (!s || !s.docs) && (s = Zi());
  let i = {},
    o = () => {
      try {
        localStorage.setItem(e, JSON.stringify(s));
      } catch {}
    },
    r = null;
  try {
    r = JSON.parse(sessionStorage.getItem(a) || "null");
  } catch {
    r = null;
  }
  let u = new Set(),
    d = new Set(),
    p = (w) => JSON.parse(JSON.stringify(w)),
    m = (w) => new Promise((k) => setTimeout(() => k(w), 30)),
    c = (w, k) => w.startsWith(k + "/") && !w.slice(k.length + 1).includes("/"),
    y = (w, k = []) =>
      k.every(([$, A, N]) => {
        let I = $.split(".").reduce((T, D) => (T == null ? T : T[D]), w);
        return A === "=="
          ? I === N
          : A === "!="
            ? I !== N
            : A === "in"
              ? N.includes(I)
              : A === "array-contains"
                ? Array.isArray(I) && I.includes(N)
                : A === ">="
                  ? I >= N
                  : A === "<="
                    ? I <= N
                    : !0;
      }),
    f = (w, k) =>
      Object.keys(s.docs)
        .filter(($) => c($, w))
        .map(($) => ({ id: $.split("/").pop(), ...p(s.docs[$]) }))
        .filter(($) => y($, k)),
    v = () => {
      o();
      for (let w of d) w();
    };
  t.key &&
    addEventListener("storage", (w) => {
      if (w.key === e && w.newValue)
        try {
          s = JSON.parse(w.newValue);
          for (let k of d) k();
        } catch {}
    });
  let g = (w, k) => {
      let $ = { ...(w || {}) };
      for (let A of Object.keys(k))
        if (A.includes(".")) {
          let N = A.split("."),
            I = $;
          N.slice(0, -1).forEach((T) => {
            (I[T] = { ...(I[T] || {}) }), (I = I[T]);
          }),
            (I[N.at(-1)] = k[A]);
        } else $[A] = k[A];
      return $;
    },
    C = 0;
  return {
    kind: "test",
    reset() {
      (s = Zi()), o(), v();
    },
    onAuth(w) {
      return u.add(w), setTimeout(() => w(r), 0), () => u.delete(w);
    },
    async signIn(w, k) {
      let $ = s.auth[(w || "").trim().toLowerCase()];
      if (!$ || $.pw !== k) {
        let A = new Error("wrong");
        throw ((A.code = "auth/invalid-credential"), A);
      }
      r = { uid: $.uid, email: w.trim().toLowerCase() };
      try {
        sessionStorage.setItem(a, JSON.stringify(r));
      } catch {}
      u.forEach((A) => A(r));
    },
    async signOut() {
      r = null;
      try {
        sessionStorage.removeItem(a);
      } catch {}
      u.forEach((w) => w(null));
    },
    async resetPassword() {
      return m(!0);
    },
    async createLogin(w, k) {
      let $ = w.trim().toLowerCase();
      if (s.auth[$]) {
        let N = new Error("exists");
        throw ((N.code = "auth/email-already-in-use"), N);
      }
      let A = "u-" + Date.now().toString(36);
      return (s.auth[$] = { uid: A, pw: k }), o(), A;
    },
    async get(w) {
      let k = s.docs[w];
      return m(k ? { id: w.split("/").pop(), ...p(k) } : null);
    },
    async set(w, k, $ = !0) {
      (s.docs[w] = $ ? g(s.docs[w], p(k)) : p(k)), v();
    },
    async add(w, k) {
      let $ = "x" + Date.now().toString(36) + C++;
      return (s.docs[`${w}/${$}`] = p(k)), v(), $;
    },
    newId() {
      return "x" + Date.now().toString(36) + C++;
    },
    async update(w, k) {
      if (!s.docs[w]) throw new Error("missing " + w);
      (s.docs[w] = g(s.docs[w], p(k))), v();
    },
    async del(w) {
      delete s.docs[w], v();
    },
    async batch(w) {
      for (let k of w)
        k.type === "delete"
          ? delete s.docs[k.path]
          : k.type === "update" || k.merge !== !1
            ? (s.docs[k.path] = g(s.docs[k.path], p(k.data)))
            : (s.docs[k.path] = p(k.data));
      v();
    },
    async nextNumber(w, k) {
      let $ = s.docs[w] || {},
        A = ($[k] || 0) + 1;
      return (s.docs[w] = { ...$, [k]: A }), v(), A;
    },
    async list(w, k) {
      return m(f(w, k));
    },
    watch(w, k, $) {
      let A = () => $(f(w, k));
      return d.add(A), setTimeout(A, 0), () => d.delete(A);
    },
    watchDoc(w, k) {
      let $ = () => {
        let A = s.docs[w];
        k(A ? { id: w.split("/").pop(), ...p(A) } : null);
      };
      return d.add($), setTimeout($, 0), () => d.delete($);
    },
    async upload(w, k) {
      let $ = await new Promise((A) => {
        let N = new FileReader();
        (N.onload = () => A(N.result)), N.readAsDataURL(k);
      });
      return (i[w] = k), { path: w, url: $ };
    },
    async removeFile(w) {
      delete i[w];
    },
    async call(w, k) {
      if (w === "helpChat") {
        await new Promise((A) => setTimeout(A, 700));
        let $ = String(k?.messages?.slice(-1)[0]?.text || "").toLowerCase();
        return /login|logo|colour|bill|invoice number wrong|missing|error|person|human/.test($)
          ? {
              text:
                "Adding or removing a login is done by SiteToFit, so our support team will need to help with this. Tap **Send to SiteToFit support** and they\u2019ll reply here." +
                (t.demo
                  ? ""
                  : `
(Test answer: the real assistant runs on the live app.)`),
              handoff: !0,
            }
          : {
              text:
                `To create a job for a team:
1. Open **Installations** and tap \u201CNew job\u201D.
2. Pick the client, the team, the date and the job type.
3. Add the price and the materials, then save.
The job appears on the team\u2019s phone straight away.` +
                (t.demo
                  ? ""
                  : `
(Test answer: the real assistant runs on the live app.)`),
              handoff: !1,
            };
      }
      if (w === "askChat") {
        await new Promise((I) => setTimeout(I, 650));
        let $ = (k?.messages || []).filter((I) => I.role === "user").length,
          A = String((k?.messages || []).filter((I) => I.role === "user").slice(-1)[0]?.text || ""),
          N = new Date(Date.now() + 2 * 864e5).toISOString().slice(0, 10);
        return $ <= 1
          ? {
              reply: `We fit kitchens and wardrobes anywhere in Malta and Gozo, and measuring is free. A fitted kitchen is usually 4 to 6 weeks from the day you order.

What are you looking at \u2014 a full kitchen, or something smaller?`,
            }
          : $ === 2
            ? {
                reply: `Lovely. The easiest thing is for us to come and measure, free of charge.

Can I take your name and a number to reach you on?`,
              }
            : $ === 3
              ? {
                  reply: `Thank you. I can offer ${new Date(N + "T12:00:00").toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long" })}, morning or afternoon. Which suits you better?`,
                }
              : {
                  reply: "Done \u2014 that\u2019s booked, and you\u2019ll get a call to confirm. Anything else I can help with?",
                  booked: { visit: !0, date: N, time: /after/i.test(A) ? "Afternoon" : "Morning" },
                };
      }
      if (w === "terminalIntent")
        return (
          await new Promise(($) => setTimeout($, 400)), { clientSecret: "pi_test_secret_sample", intentId: "pi_test_sample", locationId: "tml_test_sample" }
        );
      if (w === "terminalToken") return { secret: "pst_test_sample" };
      if (w === "posCheckout")
        return await new Promise(($) => setTimeout($, 500)), { url: "https://checkout.stripe.com/c/pay/cs_test_sitetofit_sample", sessionId: "cs_test_sample" };
      if (w === "stripeConnect" || w === "stripeStatus") throw new Error("Connecting Stripe only works on the live app.");
      if (w !== "convertContract") throw new Error("Not available in test mode.");
      return (
        await new Promise(($) => setTimeout($, 1200)),
        {
          contract: `SALES CONTRACT

This contract is made on {{Date}} between {{Company}} and {{Client name}}, holder of ID card {{ID card}}, residing at {{Address}} ("the Client").

1. Order. The Company will supply and install {{System}} as described in quote no. {{Quote no.}} for the total price of {{Total price}}, VAT included.

2. Payment. A deposit of 40% is due on signing. The balance is due on completion of the installation.

3. Installation. Installation dates are agreed with the Client and confirmed by the office.

Sales representative: {{Salesperson}}`,
          policy: `GENERAL TERMS AND CONDITIONS

1. Cancellations made more than 14 days after signing lose the deposit.

2. Warranty: 2 years on workmanship, manufacturer warranty on appliances.

3. Personal data is used only to carry out this contract, as described in our privacy notice.`,
          fields: ["Date", "Company", "Client name", "ID card", "Address", "System", "Quote no.", "Total price", "Salesperson"],
          contractPages: "Pages 1\u20132",
          policyPages: "Page 3",
          pages: 3,
          notes: "Test mode: this is a made-up example, not your PDF.",
        }
      );
    },
    async getBlob(w) {
      if (i[w]) return i[w];
      throw new Error("not found");
    },
  };
}
var wn = {};
Gt(wn, {
  actions: () => Fd,
  delBtn: () => ls,
  deleteSale: () => ds,
  ensureClient: () => De,
  leadForm: () => mn,
  openJob: () => gn,
  parseTypes: () => cs,
  screens: () => Md,
  uploadFiles: () => us,
  visitForm: () => bn,
  week: () => rs,
});
var en = {};
Gt(en, {
  DEFAULT_TEMPLATE: () => ze,
  FIELDS: () => Gs,
  actions: () => dd,
  buildSignedPdf: () => oo,
  clientContracts: () => Xs,
  fieldValues: () => Da,
  fillText: () => Ys,
  policyOf: () => ye,
  readSaleExtra: () => Zs,
  refOf: () => na,
  role: () => Bt,
  saleContractLine: () => tn,
  saleFormExtra: () => Ks,
  screens: () => od,
  settings: () => Jt,
  startContract: () => Js,
  waitingCountersign: () => Qs,
});
var Gs = [
    "Date",
    "Company",
    "Client name",
    "ID card",
    "Address",
    "Order / quote no.",
    "Sales order no.",
    "Quote no.",
    "System",
    "Total price",
    "Salesperson",
    "Contract reference",
  ],
  ze = `This agreement is made on {{Date}} between {{Company}} and {{Client name}}, ID card {{ID card}}, of {{Address}}, sales order / quote no. {{Order / quote no.}}.

1. {{Company}} will supply and install {{System}} for a total price of {{Total price}}.

2. [Write the rest of your contract here: payments, delivery, installation, warranty, cancellation\u2026]

Salesperson: {{Salesperson}}`,
  Xi = 7,
  Ur = 864e5,
  Jt = () => n.data.contractSettings || {},
  ye = (t = Jt()) => t.policy || null,
  to = (t) => "\u20AC" + (Number(t) || 0).toLocaleString("en-GB", { minimumFractionDigits: 2, maximumFractionDigits: 2 }),
  Zt = (t) => (t ? new Date(t).toLocaleString("en-GB", { day: "numeric", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit" }) : ""),
  na = (t) => t.ref || t.orderNo || t.quoteNo || "";
function Da(t) {
  return {
    Date: zt(t.date || ht()),
    Company: n.company?.invoice?.legalName || n.company?.name || "",
    "Client name": t.clientName || "",
    "ID card": t.idCard || "",
    Address: t.address || "",
    "Order / quote no.": [t.orderNo, t.quoteNo].filter(Boolean).join(" / "),
    "Sales order no.": t.orderNo || "",
    "Quote no.": t.quoteNo || "",
    System: t.system || "",
    "Total price": to(t.total),
    Salesperson: t.salesName || "",
    "Contract reference": na(t),
  };
}
var Ys = (t, e) => String(t || "").replace(/\{\{([^}]+)\}\}/g, (a, s) => (s.trim() in e ? e[s.trim()] || "" : a));
function Hs(t, e) {
  return l(t || "")
    .replace(/\{\{([^}]+)\}\}/g, (a, s) => {
      let i = s.trim();
      return e ? `<mark class="fval">${l(e[i] || "\u2014")}</mark>` : `<span class="fchip">${l(i)}</span>`;
    })
    .split(/\n{2,}/)
    .map((a) => `<p>${a.replace(/\n/g, "<br>")}</p>`)
    .join("");
}
var Ji = () => !!(Jt().template || ze) && !!ye()?.text;
function Ks() {
  return At("contracts")
    ? `<div class="grid2">${q("sl-email", "Client email (for the contract)", R("sl-email", "", 'type="email" required'))}${q("sl-idcard", "Client ID card no.", R("sl-idcard", "", 'required autocomplete="off"'))}</div>
    <div class="grid2">${q("sl-order", "Sales order no.", R("sl-order", ""))}${q("sl-quote", "Quote no.", R("sl-quote", ""))}</div>
    ${q("sl-ref", "Contract reference (optional)", R("sl-ref", "", 'autocomplete="off" placeholder="Leave empty to use the order or quote no."'))}
    <p class="note">A sales order or quote number and the client\u2019s ID card number are needed for the contract.</p>`
    : "";
}
function Zs() {
  if (!At("contracts")) return null;
  let t = {
    clientEmail: P("sl-email").toLowerCase(),
    idCard: P("sl-idcard").toUpperCase(),
    orderNo: P("sl-order"),
    quoteNo: P("sl-quote"),
    ref: P("sl-ref").slice(0, 40),
    contractId: n.api.newId(W("contracts")),
  };
  if (!t.orderNo && !t.quoteNo) throw new Error("Add the sales order number or the quote number.");
  if (!t.idCard) throw new Error("Add the client\u2019s ID card number.");
  if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(t.clientEmail)) throw new Error("Add the client\u2019s email address.");
  return t;
}
async function Js(t, e, a) {
  let s = n.data.users.find((o) => o.id === n.user.uid),
    i = a.contractId;
  await n.api.set(
    `${W("contracts")}/${i}`,
    {
      saleId: t,
      clientId: e.clientId,
      clientName: e.clientName,
      clientEmail: a.clientEmail,
      phone: e.phone || "",
      address: e.address || "",
      idCard: a.idCard,
      orderNo: a.orderNo,
      quoteNo: a.quoteNo,
      ref: a.ref || "",
      system: e.what || "",
      total: e.amount || 0,
      date: e.date || ht(),
      salesUid: n.user.uid,
      salesName: s?.name || n.profile?.name || "",
      status: "new",
      createdAt: Date.now(),
    },
    !1,
  ),
    (n.ui.cstep = null),
    (location.hash = `#/contract/${i}`);
}
var ve = (t) => n.data.contracts.find((e) => e.id === t),
  Ca = (t) => (t?.token ? n.data.signing.find((e) => e.id === t.token) : null),
  Qs = () => n.data.contracts.filter((t) => t.status === "sent" && Ca(t)?.status === "client_signed" && (St() || t.salesUid === n.user.uid)).length;
function es(t, e, a = "lime") {
  return `<div class="chead"><a class="cback" href="#/sales" aria-label="Back to sales">\u2039</a><div><b>Client \xB7 ${l(t.clientName)}</b><div class="row"><span class="cbadge ${a}">${l(e)}</span><small>${l(zt(t.date))} \xB7 by ${l(t.salesName)}</small></div></div></div>`;
}
var zr = (t) => t.status !== "signed" || St(),
  as = (t, e = "Client email") =>
    `<div class="kv"><span>${l(e)}</span><b class="cemail">${l(t.clientEmail || "\u2014")}${zr(t) ? ` <button type="button" class="linkbtn" data-act="c-email" data-id="${t.id}">Change</button>` : ""}</b></div>`,
  eo = (t) => t.status === "signed" || (t.status === "sent" && /\{\{\s*Contract reference\s*\}\}/.test(Jt().template || "")),
  ao = (t) =>
    `<div class="kv"><span>Contract reference</span><b class="cemail">${l(na(t) || "\u2014")}${t.ref ? "" : ' <small class="meta">(order / quote no.)</small>'}${eo(t) ? "" : ` <button type="button" class="linkbtn" data-act="c-ref" data-id="${t.id}">Change</button>`}</b></div>`;
function Wr(t) {
  return `<div class="card stack" style="gap:8px">${ao(t)}${as(t)}<div class="kv"><span>System</span><b>${l(t.system)}</b></div><div class="kv"><span>Address</span><b>${l(t.address || "\u2014")}</b></div><div class="kv"><span>Order / quote no.</span><b>${l([t.orderNo, t.quoteNo].filter(Boolean).join(" / "))}</b></div><div class="kv"><span>Total</span><b>${to(t.total)}</b></div></div>`;
}
function Hr() {
  let t = ve(n.params[0]);
  if (!t) return n.loaded.contracts ? `<p><a href="#/sales">\u2039 Sales</a></p>${bt("Contract not found.")}` : '<p class="muted">Loading\u2026</p>';
  let e = Ca(t);
  if (t.status === "cancelled")
    return `<div class="cwrap">${es(t, "Cancelled", "amber")}<div class="card"><b>This contract was cancelled</b><p class="sub">Its sale was deleted${t.cancelledAt ? " on " + l(Zt(t.cancelledAt)) : ""}, so it can no longer be signed.</p></div><a class="btn wide" href="#/sales">Back to sales</a></div>`;
  if (t.status === "signed") return Qr(t);
  if (t.status === "sent" && e?.status === "client_signed") return Jr(t, e);
  if (t.status === "sent") return Zr(t, e);
  let a = n.ui.cstep && n.ui.cstep.id === t.id ? n.ui.cstep.step : "choose";
  if (a === "read") return Yr(t, !1);
  if (a === "sign") return Kr(t);
  let s = n.ui.chow || "device";
  return `<div class="cwrap">${es(t, "Sale won")}
    ${Wr(t)}
    <div><h2 style="margin:0">Contract &amp; policy</h2><p class="sub">The contract is filled in with this sale\u2019s details. How will the client sign?</p></div>
    ${Ji() ? "" : `<div class="alert soft"><span><b>The company policy isn\u2019t set up yet.</b> ${St() ? '<a href="#/contracts">Set it up in Contracts</a> first.' : "Ask the office to set it up in Contracts, then come back to this sale."}</span></div>`}
    <label class="chooser ${s === "device" ? "on" : ""}"><input type="radio" name="chow" data-on="chow" value="device" ${s === "device" ? "checked" : ""}><span><b>Sign here now</b><small>Hand the phone or tablet to the client. They read, tick and sign with their finger.</small></span></label>
    <label class="chooser ${s === "email" ? "on" : ""}"><input type="radio" name="chow" data-on="chow" value="email" ${s === "email" ? "checked" : ""}><span><b>Email a signing link</b><small>Client signs at home from the email sent to ${l(t.clientEmail)}. The link works for ${Xi} days.</small></span></label>
    <button class="btn pri wide big" data-act="c-continue" data-id="${t.id}" ${Ji() ? "" : "disabled"}>Continue</button></div>`;
}
function Vr(t, e, a, s) {
  return `<div class="ctabs"><button type="button" data-tab="ctab|contract" aria-pressed="${s !== "policy"}">Contract</button><button type="button" data-tab="ctab|policy" aria-pressed="${s === "policy"}">Company policy</button></div>
  <div class="cdoc">${s === "policy" ? `<div class="cdoc-title">Company policy</div><p class="meta">Version ${l(e.version)} \xB7 ${l(zt(e.date))}</p>${Hs(e.text)}` : `<div class="cdoc-title">Contract</div>${Hs(t, a)}`}</div>`;
}
function Gr(t, e) {
  return `<div class="clogo">${
    e
      ? `<img class="logo" src="${l(e)}" alt="">`
      : `<span class="logo txt">${l(
          (t || "?")
            .split(/\s+/)
            .map((a) => a[0])
            .join("")
            .slice(0, 2)
            .toUpperCase(),
        )}</span>`
  }<div><b>${l(t)}</b><small>Please read before signing</small></div></div>`;
}
function Yr(t) {
  let e = Jt(),
    a = ye(e),
    s = n.ui.cagree || {};
  return `<div class="cwrap white">${Gr(n.company.name, n.company.logoUrl)}
    ${Vr(e.template || ze, a, Da(t), n.ui.ctab)}
    <label class="check ctop"><input type="checkbox" data-on="c-agree" data-k="contract" ${s.contract ? "checked" : ""}> I have read and agree to the contract</label>
    <label class="check ctop"><input type="checkbox" data-on="c-agree" data-k="policy" ${s.policy ? "checked" : ""}> I have read and accept the company policy (version ${l(a.version)}, ${l(zt(a.date))})</label>
    <button class="btn pri wide big" data-act="c-tosign" ${s.contract && s.policy ? "" : "disabled"}>Continue to sign</button>
    <button class="linkbtn" data-act="c-back">Back</button></div>`;
}
function Vs(t, e, a = "") {
  return `<div class="padwrap"><div class="between"><b>${l(e)}</b><button class="btn small" type="button" data-act="pad-clear" data-pad="${t}">Clear</button></div><canvas class="sigpad" data-pad="${t}" width="680" height="300" aria-label="${l(e)} signature box"></canvas>${a}</div>`;
}
function Kr(t) {
  return `<div class="cwrap"><div><h1 style="margin:0">Signatures</h1><p class="sub">Sign inside the box with your finger</p></div>
    <div class="card stack" style="gap:10px">${Vs("client", "Client \xB7 " + t.clientName, `<div class="grid2 signer"><div><small>Full name &amp; surname</small><b>${l(t.clientName)}</b></div><div><small>ID card no.</small><b>${l(t.idCard)}</b></div></div>`)}</div>
    <div class="card stack" style="gap:10px">${Vs("sales", "Salesperson \xB7 " + t.salesName)}</div>
    <p class="note">By signing, both parties agree to the contract and company policy shown. The date, time and method are recorded on the signed PDF.</p>
    <button class="btn pri wide big" data-act="c-sign-send" data-id="${t.id}">Sign &amp; send</button>
    <button class="linkbtn" data-act="c-toread">Back to the contract</button></div>`;
}
function Zr(t, e) {
  return `<div class="cwrap">${es(t, "Waiting for client signature", "amber")}
    <div class="card stack" style="gap:8px"><small class="eyebrow">Signing link</small>
      ${ao(t)}${as(t, "Sent to")}
      <div class="kv"><span>Sent</span><b>${l(Zt(t.sentAt))}${so(t, "contract-link")}</b></div>
      <div class="kv"><span>Opened</span><b>${e?.openedAt ? l(Zt(e.openedAt)) : "Not yet"}</b></div>
      <div class="kv"><span>Link expires</span><b class="${e && e.expiresAt < Date.now() ? "bad-t" : ""}">${e ? l(Zt(e.expiresAt)) + (e.expiresAt < Date.now() ? " (expired)" : "") : "\u2014"}</b></div></div>
    <div class="card"><b>What happens next</b><p class="sub">The client opens the link, reads the contract and policy, ticks to agree and signs. You see it here and on the Sales page, then countersign. The signed PDF is saved and emailed to both sides.</p></div>
    <button class="btn pri wide big" data-act="c-resend" data-id="${t.id}">Resend link</button>
    <button class="btn wide" data-act="c-here" data-id="${t.id}">Sign here instead</button></div>`;
}
function Jr(t, e) {
  return `<div class="cwrap">${es(t, "Client signed \xB7 countersign now")}
    <div class="card stack" style="gap:10px"><b>Client \xB7 ${l(t.clientName)}</b><img class="sigimg" src="${l(e.clientSig)}" alt="Client signature"><div class="grid2 signer"><div><small>Full name &amp; surname</small><b>${l(t.clientName)}</b></div><div><small>ID card no.</small><b>${l(t.idCard)}</b></div></div><p class="meta">Signed by email link \xB7 ${l(Zt(e.clientSignedAt))}</p></div>
    <div class="card stack" style="gap:10px">${Vs("sales", "Salesperson \xB7 " + t.salesName)}</div>
    <div class="card">${as(t, "Signed copy goes to")}</div>
    <button class="btn pri wide big" data-act="c-sign-send" data-id="${t.id}">Sign &amp; send</button></div>`;
}
function so(t, e) {
  let a = n.data.mail.filter((s) => s.contractId === t.id && s.kind === e).sort((s, i) => i.at - s.at)[0];
  return !a || !St()
    ? ""
    : a.status === "sent"
      ? " \xB7 emailed"
      : a.status === "error"
        ? ' \xB7 <span class="bad-t">email failed</span>'
        : " \xB7 waiting to email";
}
function Qr(t) {
  let e = t.record || {};
  return `<div class="cwrap"><div class="cdone"><span class="tick" aria-hidden="true">\u2713</span><h1>Contract signed</h1><p class="sub">${l(t.clientName)} \xB7 ${l(Zt(t.signedAt))}</p></div>
    <div class="card stack" style="gap:10px"><div class="okline">Signed PDF saved on the client\u2019s file</div><div class="okline">Emailed to the client${so(t, "contract-signed")}</div>${as(t, "Client email")}<div class="okline">${Jt().copyEmail ? "Copy emailed to " + l(Jt().copyEmail) : "No company copy email set (Contracts settings)"}</div></div>
    <div class="card stack" style="gap:6px"><small class="eyebrow">Signing record (on the PDF)</small>
      <div class="kv"><span>Signed by</span><b>${l(t.clientName)}, ${l(t.salesName)}</b></div>
      <div class="kv"><span>Date &amp; time</span><b>${l(Zt(t.signedAt))}</b></div>
      <div class="kv"><span>Method</span><b>${e.method === "email" ? "Email link" : "Signed on salesperson\u2019s device"}</b></div>
      <div class="kv"><span>Policy version</span><b>${l(e.policyVersion)} (${l(zt(e.policyDate))})</b></div></div>
    ${t.pdf ? `<a class="btn pri wide big" href="${l(t.pdf.url)}" target="_blank" rel="noopener">View signed PDF</a>` : ""}
    <a class="btn wide" href="#/sales">Back to sales</a></div>`;
}
var se = {},
  no = {};
function Xr(t) {
  let e = t.getContext("2d");
  return (e.lineWidth = 4.5), (e.lineCap = "round"), (e.lineJoin = "round"), (e.strokeStyle = "#1a1530"), e;
}
function ss(t) {
  let e = se[t.dataset.pad] || [],
    a = Xr(t);
  a.clearRect(0, 0, t.width, t.height);
  for (let s of e)
    a.beginPath(), s.forEach(([i, o], r) => (r ? a.lineTo(i, o) : a.moveTo(i, o))), s.length === 1 && a.lineTo(s[0][0] + 0.1, s[0][1]), a.stroke();
}
var Ue = null,
  io = (t, e) => {
    let a = t.getBoundingClientRect();
    return [((e.clientX - a.left) / a.width) * t.width, ((e.clientY - a.top) / a.height) * t.height];
  };
document.addEventListener("pointerdown", (t) => {
  let e = t.target.closest && t.target.closest("canvas.sigpad");
  e &&
    (t.preventDefault(),
    e.setPointerCapture?.(t.pointerId),
    (Ue = { cv: e, s: [io(e, t)] }),
    (se[e.dataset.pad] = se[e.dataset.pad] || []).push(Ue.s),
    (no[e.dataset.pad] = Date.now()),
    ss(e));
});
document.addEventListener(
  "pointermove",
  (t) => {
    Ue && (t.preventDefault(), Ue.s.push(io(Ue.cv, t)), ss(Ue.cv));
  },
  { passive: !1 },
);
document.addEventListener("pointerup", () => {
  Ue = null;
});
new MutationObserver(() => document.querySelectorAll("canvas.sigpad").forEach(ss)).observe(document.documentElement, { childList: !0, subtree: !0 });
var zs = (t) => {
    let e = document.querySelector(`canvas.sigpad[data-pad="${t}"]`);
    return !e || !(se[t] || []).length ? null : e.toDataURL("image/png");
  },
  Qi = (t) => (se[t] || []).reduce((e, a) => e + a.length, 0);
async function td(t) {
  try {
    let e = await (await fetch(t, { mode: "cors" })).blob(),
      a = await createImageBitmap(e),
      s = Math.min(1, 300 / Math.max(a.width, a.height)),
      i = document.createElement("canvas");
    (i.width = Math.round(a.width * s)), (i.height = Math.round(a.height * s));
    let o = i.getContext("2d");
    return (
      (o.fillStyle = "#fff"),
      o.fillRect(0, 0, i.width, i.height),
      o.drawImage(a, 0, 0, i.width, i.height),
      { data: i.toDataURL("image/jpeg", 0.92), w: i.width, h: i.height }
    );
  } catch {
    return null;
  }
}
var ed = (t) => {
  let e = /^#?([0-9a-f]{6})$/i.exec(t || "");
  return e ? [0, 2, 4].map((a) => parseInt(e[1].slice(a, a + 2), 16)) : [51, 65, 85];
};
async function oo(t, e, a, s) {
  let [{ jsPDF: i }, o, r] = await Promise.all([
      import("./jspdf.es.min-3LJQGA74.js"),
      import("./DejaVuSans-I3ZWHLX3.js"),
      import("./DejaVuSans-Bold-5WS5GVTG.js"),
    ]),
    u = n.company,
    d = ed(u.brand),
    p = new i({ unit: "mm", format: "a4" });
  p.addFileToVFS("DV.ttf", o.default), p.addFont("DV.ttf", "DV", "normal"), p.addFileToVFS("DVB.ttf", r.default), p.addFont("DVB.ttf", "DV", "bold");
  let m = 18,
    c = 192,
    y = c - m,
    f = 280,
    v = 18,
    g = () => {
      p.setFont("DV", "normal"),
        p.setFontSize(8),
        p.setTextColor(120),
        p.text(`${u.name} \xB7 Contract ${na(t)} \xB7 ${t.clientName}`, m, 290),
        p.text(`Page ${p.getNumberOfPages()}`, c, 290, { align: "right" });
    },
    C = (A) => {
      v + A > f && (g(), p.addPage(), (v = 18));
    },
    j = u.logoUrl ? await td(u.logoUrl) : null;
  if (j) {
    let N = Math.min(50, (j.w / j.h) * 16);
    p.addImage(j.data, "JPEG", m, v, N, 16);
  } else
    p.setFillColor(...d),
      p.roundedRect(m, v, 15, 15, 3, 3, "F"),
      p.setTextColor(255),
      p.setFont("DV", "bold"),
      p.setFontSize(10),
      p.text(
        (u.name || "")
          .split(/\s+/)
          .map((A) => A[0])
          .join("")
          .slice(0, 2)
          .toUpperCase(),
        m + 7.5,
        v + 9.6,
        { align: "center" },
      );
  p.setTextColor(24, 33, 43),
    p.setFont("DV", "bold"),
    p.setFontSize(18),
    p.text("Contract", c, v + 7, { align: "right" }),
    p.setFont("DV", "normal"),
    p.setFontSize(9.5),
    p.setTextColor(86, 98, 112),
    p.text([u.invoice?.legalName || u.name, u.invoice?.address || u.contact?.address || ""].filter(Boolean), c, v + 12.5, { align: "right" }),
    (v += 24),
    p.setDrawColor(...d),
    p.setLineWidth(0.8),
    p.line(m, v, c, v),
    (v += 8);
  let w = (A, N = 10.5, I = !1) => {
    p.setFont("DV", I ? "bold" : "normal"), p.setFontSize(N), p.setTextColor(24, 33, 43);
    for (let T of String(A).split(/\n{2,}/)) {
      let D = p.splitTextToSize(T.replace(/\n/g, " "), y);
      for (let x of D) C(5.6), p.text(x, m, v), (v += N * 0.5);
      v += 2.5;
    }
  };
  w(e),
    C(20),
    (v += 4),
    p.setFont("DV", "bold"),
    p.setFontSize(13),
    p.text("Company policy", m, v),
    (v += 5),
    p.setFont("DV", "normal"),
    p.setFontSize(9),
    p.setTextColor(86, 98, 112),
    p.text(`Version ${a.version} \xB7 ${zt(a.date)}`, m, v),
    (v += 7),
    w(a.text, 9.5),
    C(95),
    (v += 4),
    p.setFont("DV", "bold"),
    p.setFontSize(13),
    p.setTextColor(24, 33, 43),
    p.text("Signatures", m, v),
    (v += 6);
  let k = (A, N, I, T) => {
    p.setDrawColor(210),
      p.setLineWidth(0.3),
      p.roundedRect(A, v, 84, 38, 2, 2),
      I && p.addImage(I, "PNG", A + 4, v + 2, 76, 33.5),
      p.setFont("DV", "bold"),
      p.setFontSize(10),
      p.setTextColor(24, 33, 43),
      p.text(N, A, v + 44),
      p.setFont("DV", "normal"),
      p.setFontSize(9.5),
      p.setTextColor(60),
      p.text(T, A, v + 49.5);
  };
  k(m, "Client", s.client, [`${t.clientName}`, `ID card no. ${t.idCard}`, Zt(s.clientAt)]),
    k(m + 90, "For " + (u.invoice?.legalName || u.name), s.sales, [`${t.salesName} (salesperson)`, Zt(s.salesAt)]),
    (v += 66),
    C(62),
    p.setFont("DV", "bold"),
    p.setFontSize(11),
    p.setTextColor(24, 33, 43),
    p.text("Signing record", m, v),
    (v += 3);
  let $ = [
    ["Signed by", `${t.clientName} (client, ID ${t.idCard}); ${t.salesName} (salesperson)`],
    ["Client signed", Zt(s.clientAt)],
    ["Salesperson signed", Zt(s.salesAt)],
    [
      "Method",
      s.method === "email" ? `Email link sent to ${t.clientEmail}${s.openedAt ? `, opened ${Zt(s.openedAt)}` : ""}` : "Signed on the salesperson\u2019s device",
    ],
    ["Agreed", "Client ticked \u201CI have read and agree to the contract\u201D and \u201CI have read and accept the company policy\u201D"],
    ["Policy version", `${a.version} (${zt(a.date)})`],
    ["Sales order / quote no.", [t.orderNo, t.quoteNo].filter(Boolean).join(" / ")],
    ["Contract reference", na(t)],
  ];
  p.setFontSize(9);
  for (let [A, N] of $) {
    let I = p.splitTextToSize(N, y - 46);
    C(I.length * 4.4 + 3),
      p.setDrawColor(225),
      p.line(m, v + 1.5, c, v + 1.5),
      (v += 5.5),
      p.setFont("DV", "bold"),
      p.setTextColor(86, 98, 112),
      p.text(A, m, v),
      p.setFont("DV", "normal"),
      p.setTextColor(24, 33, 43),
      p.text(I, m + 46, v),
      (v += (I.length - 1) * 4.4);
  }
  return g(), p.output("blob");
}
async function ad(t, e) {
  let a = Jt(),
    s = ye(a),
    i = Ys(a.template || ze, Da(t)),
    o = await oo(t, i, s, e),
    r = await n.api.upload(`companies/${n.cid}/contracts/${t.id}/signed-${Date.now()}.pdf`, o),
    u = { url: r.url, path: r.path, name: `Contract ${na(t)} - ${t.clientName}.pdf` },
    d = {
      method: e.method,
      clientSignedAt: e.clientAt,
      salesSignedAt: e.salesAt,
      openedAt: e.openedAt || null,
      policyVersion: s.version,
      policyDate: s.date,
      agreeContract: !0,
      agreePolicy: !0,
    };
  await n.api.update(`${W("contracts")}/${t.id}`, {
    status: "signed",
    signedAt: e.salesAt,
    contractText: i,
    policy: { version: s.version, date: s.date, text: s.text },
    record: d,
    pdf: u,
    clientSig: e.client,
    salesSig: e.sales,
  });
  let p = t.clientId && n.data.clients.find((c) => c.id === t.clientId),
    m = { id: t.id, name: u.name, url: u.url, at: e.salesAt };
  if (t.clientId) {
    let c = p ? p.contracts || [] : (await n.api.get(`${W("clients")}/${t.clientId}`).catch(() => null))?.contracts || [];
    await n.api
      .update(`${W("clients")}/${t.clientId}`, {
        contracts: [...c.filter((y) => y.id !== t.id), m],
        ...(t.clientEmail && !(p && p.email) ? { email: t.clientEmail } : {}),
      })
      .catch(() => {});
  }
  St() &&
    (await n.api
      .update(`${W("sales")}/${t.saleId}`, {
        contractSigned: !0,
        docs: [...((n.data.sales.find((c) => c.id === t.saleId) || {}).docs || []), { name: u.name, url: u.url, path: u.path }],
      })
      .catch(() => {})),
    await n.api.add(W("mail"), {
      kind: "contract-signed",
      contractId: t.id,
      to: t.clientEmail,
      copyTo: a.copyEmail || "",
      status: "queued",
      at: Date.now(),
      by: n.user.uid,
    }),
    t.token && (await n.api.del(`signing/${t.token}`).catch(() => {}));
}
function sd() {
  let t = Jt(),
    e = ye(t),
    a = n.ui.cmode || (t.source === "pdf" ? "pdf" : "app"),
    s = t.draft;
  return s && n.ui.cview === "review"
    ? id(s)
    : `<div class="cset stack"><div class="head"><div><h1>Digital contracts</h1><p class="sub">The contract and company policy your clients read and sign</p></div><span class="cbadge lime">Pack on</span></div>
  ${s ? `<div class="alert"><div><b>A converted contract is waiting for your check.</b><div class="meta">From ${l(s.fileName)} \xB7 nothing is used until you approve it.</div></div><button class="btn pri" data-act="c-review">Review</button></div>` : ""}
  <form id="cset-form" class="stack">
  <div class="card stack"><h2 style="margin:0">Contract</h2>
    <div class="ctabs"><button type="button" data-act="c-mode" data-m="app" aria-pressed="${a === "app"}">Write in app</button><button type="button" data-act="c-mode" data-m="pdf" aria-pressed="${a === "pdf"}">Upload PDF (AI converts)</button></div>
    ${
      a === "pdf"
        ? `<p class="sub">Upload your existing contract as a PDF. The AI splits it into the contract and the company policy and turns the blanks into fields that fill themselves in. You check everything before it\u2019s used.</p>
      ${q("cs-pdf", "Your contract (PDF, up to 15 MB)", '<input id="cs-pdf" type="file" accept="application/pdf">')}
      <button class="btn pri" type="button" data-act="c-convert">Upload and convert</button>${t.source === "pdf" && t.pdfName ? `<p class="note">Now using the contract converted from ${l(t.pdfName)}. You can still edit it under \u201CWrite in app\u201D.</p>` : ""}`
        : `${q("cs-tpl", "Contract wording", Tt("cs-tpl", t.template || ze, 10, 'data-on="cs-tpl"'))}
      <div class="row"><span class="meta" style="width:100%">Tap to insert a field where the cursor is:</span>${Gs.map((i) => `<button type="button" class="btn small fbtn" data-act="c-insert" data-f="${l(i)}">${l(i)}</button>`).join("")}</div>
      <details><summary class="linkbtn">Preview with a sample client</summary><div class="cdoc">${Hs(n.ui.ctplDraft ?? (t.template || ze), Da({ clientName: "Maria Borg", idCard: "123456M", address: "12, Triq il-Kbira, Mosta", orderNo: "SO-1042", system: "Full kitchen, L-shape", total: 9800, salesName: "Kevin Camilleri" }))}</div></details>`
    }
  </div>
  <div class="card stack"><div class="between"><div><h2 style="margin:0">Company policy</h2><p class="meta">${e ? `Version ${l(e.version)} \xB7 updated ${l(zt(e.date))}` : "Not set up yet. Clients can\u2019t sign until it is."}</p></div><button class="btn" type="button" data-act="c-policy">${e ? "Edit" : "Write it"}</button></div>
    ${
      (t.policyHistory || []).length
        ? `<details><summary class="linkbtn">Earlier versions (${t.policyHistory.length})</summary><div class="list">${t.policyHistory
            .slice()
            .reverse()
            .map(
              (i) =>
                `<div class="item"><b>Version ${l(i.version)}</b><span class="meta">${l(zt(i.date))} \xB7 ${l((i.text || "").slice(0, 90))}\u2026</span></div>`,
            )
            .join("")}</div><p class="note">Each signed contract keeps the exact version the client accepted.</p></details>`
        : ""
    }</div>
  <div class="card stack">${q("cs-copy", "Send signed copies to", R("cs-copy", t.copyEmail || n.company.invoice?.email || n.company.contact?.email || "", 'type="email" placeholder="e.g. office@yourcompany.mt"'))}</div>
  <button class="btn pri" type="submit">Save</button></form></div>`;
}
function nd(t) {
  return `<form id="cpol-form" class="stack"><p class="sub">${t ? `Saving makes this <b>version ${Number(t.version) + 1}</b>, dated today. Contracts already signed keep the version their client accepted.` : "This will be version 1."}</p>
    ${q("cp-text", "Company policy", Tt("cp-text", t?.text || "", 14))}
    <button class="btn pri" type="submit">${t ? `Save as version ${Number(t.version) + 1}` : "Save version 1"}</button></form>`;
}
function id(t) {
  return `<div class="cset stack"><p><button class="linkbtn" data-act="c-review-close">\u2039 Back to contracts</button></p>
  <h1>Check your converted contract</h1>
  <div class="card between"><div><b>${l(t.fileName)}</b><div class="meta">Converted ${l(Zt(t.at))}${t.pages ? ` \xB7 ${l(t.pages)} pages` : ""}</div></div><span class="cbadge lime">Done</span></div>
  <div class="card stack" style="gap:6px"><b>Split into</b><div class="kv"><span>Contract</span><span class="meta">${l(t.contractPages || "")}</span></div><div class="kv"><span>Company policy</span><span class="meta">${l(t.policyPages || (t.policy ? "" : "No policy found in the PDF"))}</span></div></div>
  <div class="card stack" style="gap:8px"><b>Blanks turned into auto-fill fields</b><div class="row">${(t.fields || []).map((e) => `<span class="fchip">${l(e)}</span>`).join("") || '<span class="meta">None found</span>'}</div>${t.notes ? `<p class="note">${l(t.notes)}</p>` : ""}${t.truncated ? '<p class="note bad">The PDF was very long, so the end may be missing. Check the last clauses carefully.</p>' : ""}</div>
  <div class="alert" style="border-color:#d97706;background:#fef3c7"><span>Please read both documents before saving. Nothing goes to clients until you approve it.</span></div>
  <form id="cdraft-form" class="stack">
    ${q("cd-contract", "Contract (edit anything that\u2019s wrong)", Tt("cd-contract", t.contract || "", 12))}
    <div class="row"><span class="meta" style="width:100%">Insert a field into the contract:</span>${Gs.map((e) => `<button type="button" class="btn small fbtn" data-act="c-insert" data-t="cd-contract" data-f="${l(e)}">${l(e)}</button>`).join("")}</div>
    ${q("cd-policy", "Company policy", Tt("cd-policy", t.policy || "", 10))}
    <div class="row"><button class="btn pri" type="submit">Approve &amp; use</button><button class="btn danger" type="button" data-act="c-discard">Discard</button></div></form></div>`;
}
function Xs(t) {
  return At("contracts")
    ? `<h2>Signed contracts</h2><div class="list">${
        (t.contracts || [])
          .slice()
          .sort((a, s) => s.at - a.at)
          .map(
            (a) =>
              `<div class="item"><div class="between"><div><div class="name">${l(a.name)}</div><div class="meta">Signed ${l(Zt(a.at))}</div></div><a class="btn small" href="${l(a.url)}" target="_blank" rel="noopener">Open PDF</a></div></div>`,
          )
          .join("") || bt("No signed contracts yet.")
      }</div>`
    : "";
}
function tn(t) {
  if (!At("contracts") || !t.contractId) return "";
  let e = ve(t.contractId);
  if (!e) return "";
  let a = Ca(e);
  return `<div class="row">${e.status === "signed" ? lt("Contract signed", "ok") : e.status === "sent" ? (a?.status === "client_signed" ? lt("Client signed \xB7 countersign", "bad") : lt("Waiting for client signature", "warn")) : lt("Contract not signed yet", "warn")}<a class="btn small" href="#/contract/${e.id}">${e.status === "signed" ? "View contract" : "Open contract"}</a></div>`;
}
var od = { contract: { render: Hr, alsoFor: ["owner", "office", "sales"] }, contracts: { render: sd } };
function rd() {
  let t = new Uint8Array(24);
  return crypto.getRandomValues(t), [...t].map((e) => e.toString(16).padStart(2, "0")).join("");
}
async function Ws(t, e) {
  let a = Jt(),
    s = ye(a),
    i = e || !t.token ? rd() : t.token,
    o = Da(t);
  await n.api.set(
    `signing/${i}`,
    {
      cid: n.cid,
      contractId: t.id,
      salesUid: t.salesUid,
      status: "sent",
      companyName: n.company.name,
      logoUrl: n.company.logoUrl || "",
      brand: n.company.brand || "#334155",
      clientName: t.clientName,
      idCard: t.idCard,
      contractText: Ys(a.template || ze, o),
      policy: { version: s.version, date: s.date, text: s.text },
      sentAt: Date.now(),
      expiresAt: Date.now() + Xi * Ur,
      openedAt: null,
    },
    !1,
  ),
    t.token && t.token !== i && (await n.api.del(`signing/${t.token}`).catch(() => {})),
    await n.api.update(`${W("contracts")}/${t.id}`, { status: "sent", method: "email", token: i, sentAt: Date.now() }),
    await n.api.add(W("mail"), { kind: "contract-link", contractId: t.id, token: i, to: t.clientEmail, status: "queued", at: Date.now(), by: n.user.uid });
}
var dd = {
  "change:chow": (t) => {
    (n.ui.chow = t.value), st();
  },
  "c-continue": (t) => {
    let e = ve(t.dataset.id);
    if ((n.ui.chow || "device") === "email") return K(() => Ws(e, !0), `Signing link emailed to ${e.clientEmail}.`);
    (n.ui.cstep = { id: e.id, step: "read" }), (n.ui.cagree = {}), (n.ui.ctab = "contract"), (se.client = []), (se.sales = []), st(), window.scrollTo(0, 0);
  },
  "change:c-agree": (t) => {
    (n.ui.cagree = { ...(n.ui.cagree || {}), [t.dataset.k]: t.checked }), st();
  },
  "c-back": () => {
    (n.ui.cstep = null), st();
  },
  "c-tosign": () => {
    (n.ui.cstep = { id: n.params[0], step: "sign" }), st(), window.scrollTo(0, 0);
  },
  "c-toread": () => {
    (n.ui.cstep = { id: n.params[0], step: "read" }), st();
  },
  "pad-clear": (t) => {
    (se[t.dataset.pad] = []), document.querySelectorAll(`canvas.sigpad[data-pad="${t.dataset.pad}"]`).forEach(ss);
  },
  "c-sign-send": (t) => {
    let e = ve(t.dataset.id),
      a = Ca(e),
      s = e.status === "sent" && a?.status === "client_signed";
    if (!s && Qi("client") < 8) return _t("The client needs to sign in their box first.", !0);
    if (Qi("sales") < 8) return _t("The salesperson needs to sign too.", !0);
    let i = s
      ? { client: a.clientSig, clientAt: a.clientSignedAt, sales: zs("sales"), salesAt: Date.now(), method: "email", openedAt: a.openedAt }
      : { client: zs("client"), clientAt: no.client || Date.now(), sales: zs("sales"), salesAt: Date.now(), method: "device" };
    K(async () => {
      await ad(e, i), (se.client = []), (se.sales = []), (n.ui.cstep = null);
    }, "Contract signed and saved.");
  },
  "c-email": (t) => {
    let e = ve(t.dataset.id);
    if (!e) return;
    let a = Ca(e),
      s =
        e.status === "signed"
          ? "Email the signed contract to the new address now"
          : e.status === "sent" && a?.status !== "client_signed"
            ? "Send the signing link to the new address now"
            : "";
    rt(
      "Change the client\u2019s email",
      `<form id="c-email-form" class="stack" data-id="${e.id}">${q("ce-email", "Client email", R("ce-email", e.clientEmail || "", 'type="email" required autocomplete="off"'))}
      ${s ? `<label class="check"><input type="checkbox" id="ce-send" checked> ${l(s)}</label>` : ""}
      <p class="note">This also updates the email on ${l(e.clientName)}\u2019s client record.</p>
      <button class="btn pri" type="submit">Save</button></form>`,
    );
  },
  "submit:c-email-form": (t) =>
    K(async () => {
      let e = ve(t.dataset.id);
      if (!e) return;
      let a = P("ce-email").toLowerCase();
      if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(a)) throw new Error("Check the email address.");
      let s = Ft("ce-send");
      await n.api.update(`${W("contracts")}/${e.id}`, { clientEmail: a }),
        e.clientId && (await n.api.update(`${W("clients")}/${e.clientId}`, { email: a }).catch(() => {})),
        St() && e.saleId && (await n.api.update(`${W("sales")}/${e.saleId}`, { clientEmail: a }).catch(() => {}));
      let i = { ...e, clientEmail: a };
      s && e.status === "sent" && (await Ws(i, !1)),
        s &&
          e.status === "signed" &&
          (await n.api.add(W("mail"), {
            kind: "contract-signed",
            contractId: e.id,
            to: a,
            copyTo: Jt().copyEmail || "",
            status: "queued",
            at: Date.now(),
            by: n.user.uid,
          })),
        ut(),
        _t(
          s
            ? e.status === "signed"
              ? "Email changed. The signed contract is on its way."
              : "Email changed. The signing link is on its way."
            : "Email changed.",
        );
    }),
  "c-ref": (t) => {
    let e = ve(t.dataset.id);
    !e ||
      eo(e) ||
      rt(
        "Contract reference",
        `<form id="c-ref-form" class="stack" data-id="${e.id}">${q("cr-ref", "Contract reference", R("cr-ref", e.ref || "", `autocomplete="off" maxlength="40" placeholder="${l(e.orderNo || e.quoteNo || "")}"`))}
      <p class="note">Leave it empty to use the ${e.orderNo ? "sales order no." : "quote no."} (${l(e.orderNo || e.quoteNo || "")}). The reference is printed on the signed PDF.</p>
      <button class="btn pri" type="submit">Save</button></form>`,
      );
  },
  "submit:c-ref-form": (t) =>
    K(async () => {
      await n.api.update(`${W("contracts")}/${t.dataset.id}`, { ref: P("cr-ref").slice(0, 40) }), ut();
    }, "Reference saved."),
  "c-resend": (t) => K(() => Ws(ve(t.dataset.id), !1), "Link sent again. It now works for another 7 days."),
  "c-here": (t) => {
    let e = ve(t.dataset.id);
    K(async () => {
      e.token && (await n.api.del(`signing/${e.token}`).catch(() => {})),
        await n.api.update(`${W("contracts")}/${e.id}`, { status: "new", method: "device", token: "" }),
        (n.ui.cstep = { id: e.id, step: "read" }),
        (n.ui.cagree = {}),
        (se.client = []),
        (se.sales = []);
    }, "The emailed link no longer works. Sign here instead.");
  },
  "c-mode": (t) => {
    (n.ui.cmode = t.dataset.m), st();
  },
  "input:cs-tpl": (t) => {
    n.ui.ctplDraft = t.value;
  },
  "c-insert": (t) => {
    let e = document.getElementById(t.dataset.t || "cs-tpl");
    if (!e) return;
    let a = `{{${t.dataset.f}}}`,
      s = e.selectionStart ?? e.value.length,
      i = e.selectionEnd ?? s;
    (e.value = e.value.slice(0, s) + a + e.value.slice(i)),
      e.focus(),
      e.setSelectionRange(s + a.length, s + a.length),
      e.id === "cs-tpl" && (n.ui.ctplDraft = e.value);
  },
  "submit:cset-form": () =>
    K(async () => {
      let t = Jt(),
        e = { copyEmail: P("cs-copy").toLowerCase() };
      if (e.copyEmail && !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(e.copyEmail)) throw new Error("Check the email for signed copies.");
      let a = document.getElementById("cs-tpl");
      if (a) {
        if (!a.value.trim()) throw new Error("The contract can\u2019t be empty.");
        (e.template = a.value), t.source === "pdf" && a.value !== t.template && (e.source = "app");
      }
      await n.api.set(`${W("contractSettings")}/main`, { ...e, updatedAt: Date.now(), updatedBy: n.user.uid }), (n.ui.ctplDraft = null);
    }, "Contract settings saved."),
  "c-policy": () => rt("Company policy", nd(ye()), { wide: !0 }),
  "submit:cpol-form": () =>
    K(async () => {
      let t = document.getElementById("cp-text").value.trim();
      if (!t) throw new Error("Write the policy first.");
      let e = Jt(),
        a = ye(e);
      if (a && a.text === t) {
        ut();
        return;
      }
      let s = { version: a ? Number(a.version) + 1 : 1, date: ht(), text: t };
      await n.api.set(`${W("contractSettings")}/main`, {
        policy: s,
        policyHistory: a ? [...(e.policyHistory || []), a] : e.policyHistory || [],
        updatedAt: Date.now(),
      }),
        ut();
    }, "Policy saved as a new version."),
  "c-convert": () => {
    let t = document.getElementById("cs-pdf")?.files?.[0];
    if (!t) return _t("Choose your contract PDF first.", !0);
    if (t.type !== "application/pdf") return _t("That file isn\u2019t a PDF.", !0);
    if (t.size > 15 * 1024 * 1024) return _t("That PDF is over 15 MB. Try a smaller copy.", !0);
    rt(
      "Converting your contract",
      '<p class="sub">Reading the PDF, splitting it into contract and company policy, and finding the blanks. This usually takes under a minute. Keep this page open.</p><div class="spinner" aria-hidden="true"></div>',
      { noFocus: !0 },
    ),
      K(async () => {
        let e = await n.api.upload(`companies/${n.cid}/contract-uploads/${Date.now()}-${Ut()}.pdf`, t),
          a = await n.api.call("convertContract", { cid: n.cid, path: e.path });
        await n.api.set(`${W("contractSettings")}/main`, { draft: { ...a, fileName: t.name, path: e.path, at: Date.now(), by: n.user.uid } }),
          (n.ui.cview = "review"),
          ut(),
          st();
      }).finally(() => {
        document.querySelector("#modal .spinner") && ut();
      });
  },
  "c-review": () => {
    (n.ui.cview = "review"), st();
  },
  "c-review-close": () => {
    (n.ui.cview = null), st();
  },
  "c-discard": () =>
    K(async () => {
      await n.api.set(`${W("contractSettings")}/main`, { draft: null }), (n.ui.cview = null);
    }, "Converted contract discarded."),
  "submit:cdraft-form": () =>
    K(async () => {
      let t = Jt(),
        e = t.draft,
        a = P("cd-contract"),
        s = document.getElementById("cd-policy").value.trim();
      if (!a) throw new Error("The contract can\u2019t be empty.");
      let i = { template: a, source: "pdf", pdfName: e.fileName, draft: null, updatedAt: Date.now() },
        o = ye(t);
      s &&
        (!o || o.text !== s) &&
        ((i.policy = { version: o ? Number(o.version) + 1 : 1, date: ht(), text: s }),
        (i.policyHistory = o ? [...(t.policyHistory || []), o] : t.policyHistory || [])),
        await n.api.set(`${W("contractSettings")}/main`, i),
        (n.ui.cview = null),
        (n.ui.cmode = "app"),
        st();
    }, "Approved. New sales will use this contract."),
};
var cn = {};
Gt(cn, { actions: () => vd, appUrl: () => on, clientAppCard: () => ln, dataChanged: () => _e, newRequests: () => dn, screens: () => bd });
var ho = "https://siteto.fit",
  fo = 864e5,
  on = (t) => `${ho}/my/?t=${t}`,
  nn = (t) => (t ? new Date(t).toLocaleString("en-GB", { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" }) : ""),
  ld = (t) => (t ? new Date(t + "T12:00:00").toLocaleDateString("en-GB", { weekday: "short", day: "numeric", month: "short" }) : "Date to be set"),
  rn = () => n.data.clientAppSettings || {},
  ns = (t) => n.data.clientLinks.find((e) => e.clientId === t && e.active),
  ro = { fault: ["Fault", "bad"], extra: ["Booking", "info"], change: ["Change of date", "warn"], confirm: ["Confirmed", "ok"], message: ["Message", "info"] },
  lo = { new: ["New", "bad"], open: ["In progress", "warn"], done: ["Done", "ok"] },
  dn = () => n.data.clientRequests.filter((t) => t.status === "new" && t.kind !== "confirm").length;
function cd() {
  let t = new Uint8Array(24);
  return crypto.getRandomValues(t), [...t].map((e) => e.toString(16).padStart(2, "0")).join("");
}
function ud() {
  let t = n.company || {},
    e = t.contact || {},
    a = rn();
  return {
    name: t.name || "",
    logoUrl: t.logoUrl || "",
    brand: t.brand || "#334155",
    phone: a.phone || e.phone || "",
    whatsapp: a.whatsapp || a.phone || e.phone || "",
    email: e.email || (t.invoice || {}).email || "",
  };
}
function mo(t) {
  let e = n.data.clients.find((m) => m.id === t.clientId) || {},
    a = rn(),
    s = ht(),
    i = new Date(Date.now() - 60 * fo).toISOString().slice(0, 10),
    o = [
      ...n.data.visits
        .filter((m) => m.clientId === t.clientId && (m.status !== "done" || (m.date || "") >= i))
        .map((m) => ({
          key: "v_" + m.id,
          kind: "visit",
          title: m.what ? `Site visit \xB7 ${m.what}` : "Site visit",
          date: m.date || "",
          done: m.status === "done",
        })),
      ...n.data.jobs
        .filter((m) => m.clientId === t.clientId && (m.status === "todo" || (m.date || "") >= i))
        .map((m) => ({ key: "j_" + m.id, kind: "job", title: m.what || m.jobType || "Job", date: m.date || "", done: m.status !== "todo" })),
    ].sort((m, c) => (m.date || "9999").localeCompare(c.date || "9999")),
    r = [];
  for (let m of n.data.quotes.filter((c) => c.clientId === t.clientId && c.status !== "draft"))
    m.token && m.status === "sent" && (!m.validUntil || m.validUntil >= s)
      ? r.push({
          kind: "quote",
          name: `Quote ${m.no}`,
          sub: `${xt(m.total)} \xB7 waiting for your answer`,
          url: `${ho}/quote/?t=${m.token}`,
          at: m.sentAt || m.createdAt || 0,
          action: !0,
        })
      : m.pdf?.url &&
        r.push({
          kind: "quote",
          name: `Quote ${m.no}`,
          sub: `${xt(m.total)}${m.status === "accepted" ? " \xB7 accepted" : ""}`,
          url: m.pdf.url,
          at: m.createdAt || 0,
        }),
      m.invoice?.url && r.push({ kind: "invoice", name: `Invoice ${m.invoice.no}`, sub: xt(m.invoice.total), url: m.invoice.url, at: m.invoice.at || 0 });
  for (let m of n.data.jobs.filter((c) => c.clientId === t.clientId)) {
    m.invoice?.url &&
      r.push({ kind: "invoice", name: `Invoice ${m.invoice.no || ""}`.trim(), sub: xt(m.invoice.total ?? m.price), url: m.invoice.url, at: m.invoice.at || 0 });
    let c = (m.boxes || [])[(m.boxes || []).length - 1];
    if (m.status !== "todo" && c)
      for (let y of (m.photos?.[c] || []).slice(0, 6))
        y.url && r.push({ kind: "photo", name: m.what || "Finished job", sub: c, url: y.url, at: m.doneAt || m.closedAt || 0 });
  }
  for (let m of e.contracts || []) m.url && r.push({ kind: "contract", name: m.name || "Contract", sub: "Signed", url: m.url, at: m.at || 0 });
  r.sort((m, c) => c.at - m.at);
  let u = (n.data.tills || [])
      .filter((m) => m.clientId === t.clientId && m.status === "paid")
      .sort((m, c) => (c.paidAt || 0) - (m.paidAt || 0))
      .slice(0, 40)
      .map((m) => ({ no: m.no, at: m.paidAt || 0, amount: m.total || 0, method: m.method, what: m.ref?.label || "", url: m.receipt?.url || "" })),
    d = [];
  for (let m of n.data.quotes.filter((c) => c.clientId === t.clientId && c.depositPaid && !c.saleId && !c.invoice)) {
    let c = (n.data.tills || []).filter((f) => f.ref?.kind === "quote" && f.ref.id === m.id && f.status === "paid").reduce((f, v) => f + (v.total || 0), 0),
      y = Math.round(((m.total || 0) - c) * 100) / 100;
    y > 0.009 && d.push({ what: m.subject || `Quote ${m.no}`, total: m.total || 0, paid: Math.round(c * 100) / 100, left: y });
  }
  for (let m of n.data.jobs.filter((c) => c.clientId === t.clientId && (Number(c.price) || 0) > 0)) {
    let c = Math.round(Ot(m) * 100) / 100;
    c > 0.009 && d.push({ what: m.what || m.jobType || "Job", total: Number(m.price) || 0, paid: Math.round((Number(m.paid) || 0) * 100) / 100, left: c });
  }
  let p = n.data.clientRequests
    .filter((m) => m.token === t.id)
    .sort((m, c) => c.createdAt - m.createdAt)
    .slice(0, 40)
    .map((m) => ({ id: m.id, kind: m.kind, title: m.title || "", status: m.status, reply: m.reply || "", at: m.createdAt, repliedAt: m.repliedAt || 0 }));
  return {
    co: ud(),
    client: { name: e.name || "", address: e.address || "" },
    welcome: a.welcome || "",
    appts: o.slice(0, 20),
    docs: r.slice(0, 40),
    reqs: p,
    pays: u,
    owed: d.slice(0, 10),
    extras: (a.extras || []).filter((m) => m.name),
    faultTypes: (a.faultTypes || []).filter(Boolean),
  };
}
var bo = (t) => {
    let e = 5381;
    for (let a = 0; a < t.length; a++) e = ((e << 5) + e + t.charCodeAt(a)) | 0;
    return String(e >>> 0);
  },
  co = null,
  an = !1;
function _e() {
  !At("clientApp") || !St() || !n.loaded.clientLinks || (clearTimeout(co), (co = setTimeout(pd, 1500)));
}
async function pd() {
  if (an) return _e();
  an = !0;
  try {
    for (let t of n.data.clientLinks.filter((e) => e.active)) {
      let e = mo(t),
        a = bo(JSON.stringify(e));
      a !== t.snapHash &&
        (await n.api.update(`clientLinks/${t.id}`, { ...e, snapHash: a, updatedAt: Date.now() }).catch((s) => console.warn("client app sync", s)));
    }
  } finally {
    an = !1;
  }
}
function ln(t) {
  if (!At("clientApp") || !St()) return "";
  let e = ns(t.id),
    a = n.data.clientRequests.filter((s) => s.clientId === t.id && s.status !== "done" && s.kind !== "confirm").length;
  return `<h2>Client app</h2><div class="card stack capp-card">
    ${
      e
        ? `<div class="between"><div><b>${l(t.name)} has the app</b><div class="meta">${e.seenAt ? "Last opened " + l(nn(e.seenAt)) : "Not opened yet"}${a ? ` \xB7 ${a} open request${a === 1 ? "" : "s"}` : ""}</div></div>${lt("On", "ok")}</div>
      <div class="row"><button class="btn small pri" data-act="ca-send" data-id="${t.id}">Send the app link</button><button class="btn small" data-act="ca-copy" data-id="${t.id}">Copy link</button>${a ? '<a class="btn small" href="#/requests">See requests</a>' : ""}<button class="btn small" data-act="ca-off" data-id="${t.id}">Turn off</button></div>`
        : `<p class="meta">Give ${l(t.name)} their own app to see appointments and documents, confirm visits, report a fault and book extras.</p><div><button class="btn small pri" data-act="ca-on" data-id="${t.id}">Give ${l(t.name.split(" ")[0])} the app</button></div>`
    }
  </div>`;
}
function uo(t, e) {
  let a = (t.name || "").split(" ")[0],
    s = n.company?.name || "",
    i = `Hello ${a}, this is your ${s} app. Open it to see your appointments and documents, confirm visits, report a fault or book a service:
${on(e.id)}

Tip: add it to your home screen so it's always one tap away.`;
  return (
    (n.ui.caText = i),
    `<p>Send ${l(t.name)} their personal link. It opens their app straight away, with no password.</p>
  <div class="stack">${t.phone ? `<a class="btn pri" href="${l(Kt(t.phone, i))}" target="_blank" rel="noopener">Send by WhatsApp</a>` : ""}
    ${t.email ? `<a class="btn" href="mailto:${l(t.email)}?subject=${encodeURIComponent("Your " + s + " app")}&body=${encodeURIComponent(i)}">Send by email</a>` : ""}
    <button class="btn" data-act="ca-copy" data-id="${t.id}">Copy the link</button></div>
  <p class="note">Keep the link private: anyone with it can see this client\u2019s appointments and documents. You can turn it off at any time and send a new one.</p>`
  );
}
async function hd(t) {
  try {
    return await navigator.clipboard.writeText(t), !0;
  } catch {
    return window.prompt("Copy this link:", t), !1;
  }
}
function fd() {
  let t = n.ui.crf || "new",
    e = n.data.clientRequests.slice().sort((r, u) => u.createdAt - r.createdAt),
    a = e.filter((r) => (t === "confirm" ? r.kind === "confirm" : r.kind !== "confirm" && (t === "all" || r.status === t))),
    s = (r) => e.filter((u) => u.kind !== "confirm" && u.status === r).length,
    i = n.data.clientLinks.filter((r) => r.active).length,
    o = n.data.clientLinks
      .filter((r) => r.active)
      .flatMap((r) =>
        (r.appts || [])
          .filter((u) => !u.done && u.date && u.date >= ht())
          .map((u) => ({ ...u, client: r.client?.name, ok: (r.confirms || {})[`${u.key}@${u.date}`] })),
      )
      .sort((r, u) => r.date.localeCompare(u.date))
      .slice(0, 8);
  return `<div class="head"><div><h1>Client requests</h1><p class="sub">Faults, bookings and messages from your clients\u2019 app \xB7 ${i} client${i === 1 ? "" : "s"} using it</p></div>
    <div class="row"><button class="btn" data-act="ca-settings">Client app settings</button><a class="btn" href="#/clients">Give a client the app</a></div></div>
  ${Rt(
    "crf",
    [
      ["new", `New (${s("new")})`],
      ["open", `In progress (${s("open")})`],
      ["done", "Done"],
      ["confirm", "Confirmations"],
      ["all", "All"],
    ],
    t,
  )}
  <div class="capp-layout"><div class="list">${n.loaded.clientRequests ? a.map(md).join("") || bt(t === "new" ? "Nothing new. When a client reports a fault or books something, it appears here." : "Nothing here.") : '<p class="muted">Loading\u2026</p>'}</div>
  <aside class="card stack capp-side"><small class="eyebrow">Coming up</small>${o.map((r) => `<div class="capp-up"><div><b>${l(r.client || "")}</b><span>${l(ld(r.date))} \xB7 ${l(r.title)}</span></div>${r.ok ? lt("Confirmed", "ok") : lt("Not confirmed", "")}</div>`).join("") || '<p class="note">Appointments of clients who have the app show here, with whether they confirmed.</p>'}</aside></div>`;
}
function md(t) {
  let e = ro[t.kind] || ro.message,
    a = lo[t.status] || lo.new,
    s = n.data.clients.find((i) => i.id === t.clientId);
  return `<div class="item capp-req ${t.status === "new" && t.kind !== "confirm" ? "hot" : ""}">
    <div class="between"><div><div class="row" style="gap:6px">${lt(e[0], e[1])}${t.kind !== "confirm" ? lt(a[0], a[1]) : ""}<span class="meta">${l(nn(t.createdAt))}</span></div>
      <div class="name" style="margin-top:6px">${l(t.title || e[0])}</div><div class="meta">${s ? `<a href="#/clients/${l(s.id)}">${l(s.name)}</a>` : l(t.clientName || "")}${s?.address ? " \xB7 " + l(s.address) : ""}${t.preferred ? " \xB7 prefers " + l(t.preferred) : ""}</div></div></div>
    ${t.text ? `<p class="note-text">${l(t.text)}</p>` : ""}
    ${(t.photos || []).length ? `<div class="capp-photos">${t.photos.map((i) => `<a href="${l(i.url)}" target="_blank" rel="noopener"><img src="${l(i.url)}" alt="Photo from ${l(s?.name || "the client")}" loading="lazy"></a>`).join("")}</div>` : ""}
    ${t.reply ? `<div class="capp-reply"><small>Your reply \xB7 ${l(nn(t.repliedAt))}</small><p>${l(t.reply)}</p></div>` : ""}
    ${
      t.kind !== "confirm"
        ? `<div class="row"><button class="btn small pri" data-act="ca-reply" data-id="${t.id}">${t.reply ? "Reply again" : "Reply"}</button>
      ${t.status !== "open" && t.status !== "done" ? `<button class="btn small" data-act="ca-st" data-id="${t.id}" data-s="open">In progress</button>` : ""}
      ${t.status !== "done" ? `<button class="btn small" data-act="ca-st" data-id="${t.id}" data-s="done">Done</button>` : `<button class="btn small" data-act="ca-st" data-id="${t.id}" data-s="open">Reopen</button>`}
      ${s?.phone ? `<a class="btn small" href="tel:${l(String(s.phone).replace(/\s/g, ""))}">Call</a><a class="btn small" href="${l(Kt(s.phone, ""))}" target="_blank" rel="noopener">WhatsApp</a>` : ""}
      ${t.kind === "extra" && At("quotes") ? `<button class="btn small" data-act="ca-quote" data-id="${t.id}">Make a quote</button>` : ""}</div>`
        : ""
    }
  </div>`;
}
function sn(t, e, a) {
  let s = n.company?.contact || {};
  return `<form id="caset-form" class="stack">
    ${q("cs-welcome", "Welcome message in the app (optional)", Tt("cs-welcome", t.welcome || "", 2, 'placeholder="e.g. Thank you for choosing us. Anything you need, tell us here."'))}
    <div class="grid2">${q("cs-phone", "Phone the client can call", R("cs-phone", t.phone ?? s.phone ?? "", 'inputmode="tel"'))}${q("cs-wa", "WhatsApp number (if different)", R("cs-wa", t.whatsapp || "", 'inputmode="tel"'))}</div>
    <div class="stack" style="gap:8px"><b>Extras clients can book</b><p class="note">Services you offer after the job, e.g. Panel cleaning from \u20AC60, Yearly service from \u20AC90, Extra unit. Clients send a booking request; you confirm it.</p>
      ${e.map((i, o) => `<div class="capp-ex"><input id="cx-n-${o}" value="${l(i.name)}" placeholder="Service, e.g. Panel cleaning" aria-label="Extra ${o + 1} name"><input id="cx-p-${o}" value="${l(i.price ?? "")}" placeholder="From \u20AC" inputmode="decimal" aria-label="Extra ${o + 1} price from"><input id="cx-d-${o}" value="${l(i.desc || "")}" placeholder="Short description (optional)" aria-label="Extra ${o + 1} description"><button type="button" class="qlx" data-act="cx-del" data-i="${o}" aria-label="Remove extra ${o + 1}">\xD7</button></div>`).join("") || '<p class="empty">No extras yet.</p>'}
      <div><button type="button" class="btn small" data-act="cx-add">+ Add an extra</button></div></div>
    ${q(
      "cs-faults",
      "Types of fault the client can pick (one per line)",
      Tt(
        "cs-faults",
        a.join(`
`),
        4,
        `placeholder="e.g. Not working at all
Error on the display
Damage
Something else"`,
      ),
    )}
    <button class="btn pri" type="submit">Save</button></form>`;
}
var vo = () =>
  (n.ui.cax || []).map((t, e) => ({
    name: (document.getElementById("cx-n-" + e)?.value || "").trim(),
    price: (document.getElementById("cx-p-" + e)?.value || "").trim(),
    desc: (document.getElementById("cx-d-" + e)?.value || "").trim(),
  }));
function po() {
  (n.ui.cax = vo()),
    (n.ui.caDraft = {
      welcome: document.getElementById("cs-welcome")?.value || "",
      phone: document.getElementById("cs-phone")?.value || "",
      whatsapp: document.getElementById("cs-wa")?.value || "",
    }),
    (n.ui.caFaults = (document.getElementById("cs-faults")?.value || "").split(`
`));
}
var bd = { requests: { render: fd } },
  vd = {
    "ca-on": (t) =>
      K(async () => {
        let e = n.data.clients.find((r) => r.id === t.dataset.id);
        if (!e) return;
        let a = cd(),
          s = { cid: n.cid, clientId: e.id, active: !0, confirms: {}, outbox: [], seenAt: null, createdAt: Date.now(), by: n.user.uid },
          i = { id: a, ...s },
          o = mo(i);
        await n.api.set(`clientLinks/${a}`, { ...s, ...o, snapHash: bo(JSON.stringify(o)), updatedAt: Date.now() }, !1),
          rt(`${e.name}\u2019s app is ready`, uo(e, i), { noFocus: !0 });
      }),
    "ca-send": (t) => {
      let e = n.data.clients.find((s) => s.id === t.dataset.id),
        a = e && ns(e.id);
      a && rt(`Send ${e.name} the app`, uo(e, a), { noFocus: !0 });
    },
    "ca-copy": async (t) => {
      let e = ns(t.dataset.id);
      e && (await hd(on(e.id))) && _t("Link copied.");
    },
    "ca-off": (t) => {
      let e = n.data.clients.find((a) => a.id === t.dataset.id);
      e &&
        rt(
          "Turn off the client app?",
          `<p>${l(e.name)}\u2019s link will stop working straight away. Their requests stay here. You can give them a new link later.</p><div class="row"><button class="btn danger" data-act="ca-off-yes" data-id="${e.id}">Turn off</button><button class="btn" data-act="modal-close">Keep it on</button></div>`,
          { noFocus: !0 },
        );
    },
    "ca-off-yes": (t) =>
      K(async () => {
        let e = ns(t.dataset.id);
        e && (await n.api.update(`clientLinks/${e.id}`, { active: !1, offAt: Date.now() })), ut();
      }, "Client app turned off for this client."),
    "ca-st": (t) => K(() => n.api.update(`clientRequests/${t.dataset.id}`, { status: t.dataset.s, [`${t.dataset.s}At`]: Date.now() })),
    "ca-reply": (t) => {
      let e = n.data.clientRequests.find((a) => a.id === t.dataset.id);
      e &&
        rt(
          "Reply in the client\u2019s app",
          `<form id="careply-form" class="stack" data-id="${e.id}"><p class="sub">${l(e.title || "")}</p>${q("cr-text", "Your reply (the client sees it in their app)", Tt("cr-text", "", 4, 'required placeholder="e.g. Thanks, our technician will come on Thursday morning."'))}
      <label class="check"><input type="checkbox" id="cr-done"> Mark as done</label><button class="btn pri" type="submit">Send reply</button></form>`,
        );
    },
    "submit:careply-form": (t) =>
      K(async () => {
        let e = document.getElementById("cr-text").value.trim();
        if (!e) throw new Error("Write a reply first.");
        let a = document.getElementById("cr-done").checked;
        await n.api.update(`clientRequests/${t.dataset.id}`, {
          reply: e.slice(0, 1500),
          repliedAt: Date.now(),
          repliedBy: n.user.uid,
          status: a ? "done" : "open",
        }),
          ut();
      }, "Reply sent. The client sees it in their app."),
    "ca-quote": (t) => {
      let e = n.data.clientRequests.find((i) => i.id === t.dataset.id),
        a = e && n.data.clients.find((i) => i.id === e.clientId);
      if (!e) return;
      let s = ht();
      (n.ui.qe = {
        key: "new",
        clientId: a?.id || "",
        clientName: a?.name || e.clientName || "",
        clientEmail: a?.email || "",
        phone: a?.phone || "",
        address: a?.address || "",
        date: s,
        validUntil: new Date(Date.now() + (Number(n.data.quoteSettings?.validDays) || 30) * fo).toISOString().slice(0, 10),
        subject: e.title || "",
        salesUid: "",
        fields: (n.data.quoteSettings?.fields || []).map((i) => ({ label: i.label, unit: i.unit || "", value: "" })),
        lines: [{ name: e.extra?.name || e.title || "", desc: e.text || "", qty: 1, rate: e.extra?.price || "" }],
        discType: "eur",
        discount: "",
        notes: n.data.quoteSettings?.notes || "",
        terms: n.data.quoteSettings?.terms || "",
      }),
        n.api.update(`clientRequests/${e.id}`, { status: "open", openAt: Date.now() }).catch(() => {}),
        (location.hash = "#/quote-edit/new");
    },
    "ca-settings": () => {
      let t = rn();
      (n.ui.cax = (t.extras || []).map((e) => ({ ...e }))),
        (n.ui.caDraft = null),
        (n.ui.caFaults = t.faultTypes || []),
        rt("Client app settings", sn(t, n.ui.cax, n.ui.caFaults), { wide: !0 });
    },
    "cx-add": () => {
      po(),
        n.ui.cax.push({ name: "", price: "", desc: "" }),
        qt(sn(n.ui.caDraft, n.ui.cax, n.ui.caFaults)),
        document.getElementById("cx-n-" + (n.ui.cax.length - 1))?.focus();
    },
    "cx-del": (t) => {
      po(), n.ui.cax.splice(Number(t.dataset.i), 1), qt(sn(n.ui.caDraft, n.ui.cax, n.ui.caFaults));
    },
    "submit:caset-form": () =>
      K(async () => {
        let t = vo()
            .filter((a) => a.name)
            .map((a) => ({ name: a.name.slice(0, 60), price: a.price ? kt(a.price) : "", desc: a.desc.slice(0, 140) })),
          e = document
            .getElementById("cs-faults")
            .value.split(
              `
`,
            )
            .map((a) => a.trim().slice(0, 60))
            .filter(Boolean)
            .slice(0, 12);
        await n.api.set(
          `companies/${n.cid}/clientAppSettings/main`,
          {
            welcome: document.getElementById("cs-welcome").value.trim().slice(0, 300),
            phone: document.getElementById("cs-phone").value.trim(),
            whatsapp: document.getElementById("cs-wa").value.trim(),
            extras: t,
            faultTypes: e,
            updatedAt: Date.now(),
          },
          !1,
        ),
          ut();
      }, "Client app settings saved. Clients see the changes in a few seconds."),
  };
var _o = Os(go());
var fn = {};
Gt(fn, {
  METHODS: () => Te,
  actions: () => xd,
  allPending: () => ra,
  dueNow: () => oa,
  invoiceFields: () => Ia,
  openInvoice: () => pn,
  paymentBlock: () => is,
  pendingHtml: () => hn,
  pendingSum: () => Ce,
  readInvoiceFields: () => Na,
});
var Te = { cash: "Cash", cheque: "Cheque", transfer: "Bank transfer / Revolut", card: "Card" },
  Ce = (t) => (t.pendingPayments || []).reduce((e, a) => e + (Number(a.amount) || 0), 0),
  oa = (t) => Math.max(0, Ot(t) - Ce(t));
function Ia(t, e) {
  let a = e.invoice || {},
    s = e.contact || {};
  return `<div class="grid2">${q(t + "-legal", "Company name on invoices", R(t + "-legal", a.legalName || e.name || ""))}${q(t + "-vatno", "VAT number (leave empty if not VAT registered)", R(t + "-vatno", a.vatNo || ""))}</div>
    ${q(t + "-iaddr", "Address on invoices", R(t + "-iaddr", a.address || s.address || ""))}
    <div class="grid2">${q(t + "-iphone", "Phone on invoices", R(t + "-iphone", a.phone || s.phone || ""))}${q(t + "-iemail", "Email on invoices", R(t + "-iemail", a.email || s.email || "", 'type="email"'))}</div>
    <div class="grid2">${q(t + "-vatrate", "VAT included in prices (%)", R(t + "-vatrate", a.vatRate ?? 18, 'inputmode="decimal"'))}${q(t + "-prefix", "Invoice number starts with", R(t + "-prefix", a.prefix ?? "INV-"))}</div>
    ${q(t + "-ifoot", "Note at the bottom of invoices (optional)", R(t + "-ifoot", a.footer || "", 'placeholder="e.g. Thank you for your business"'))}`;
}
function Na(t) {
  return {
    legalName: P(t + "-legal"),
    vatNo: P(t + "-vatno"),
    address: P(t + "-iaddr"),
    phone: P(t + "-iphone"),
    email: P(t + "-iemail"),
    vatRate: kt(P(t + "-vatrate")),
    prefix: P(t + "-prefix"),
    footer: P(t + "-ifoot"),
  };
}
async function yd(t) {
  try {
    let e = await fetch(t, { mode: "cors" });
    if (!e.ok) return null;
    let a = await e.blob(),
      s = await createImageBitmap(a),
      i = Math.min(1, 400 / Math.max(s.width, s.height)),
      o = document.createElement("canvas");
    (o.width = Math.round(s.width * i)), (o.height = Math.round(s.height * i));
    let r = o.getContext("2d");
    return (
      (r.fillStyle = "#fff"),
      r.fillRect(0, 0, o.width, o.height),
      r.drawImage(s, 0, 0, o.width, o.height),
      { data: o.toDataURL("image/jpeg", 0.92), w: o.width, h: o.height }
    );
  } catch {
    return null;
  }
}
var gd = (t) => {
    let e = /^#?([0-9a-f]{6})$/i.exec(t || "");
    return e ? [0, 2, 4].map((a) => parseInt(e[1].slice(a, a + 2), 16)) : [51, 65, 85];
  },
  ia = (t) => "\u20AC" + (Math.round((Number(t) || 0) * 100) / 100).toLocaleString("en-GB", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
async function wd(t, e) {
  let [{ jsPDF: a }, s, i] = await Promise.all([
      import("./jspdf.es.min-3LJQGA74.js"),
      import("./DejaVuSans-I3ZWHLX3.js"),
      import("./DejaVuSans-Bold-5WS5GVTG.js"),
    ]),
    o = n.company,
    r = o.invoice || {},
    u = o.bank || {},
    d = new a({ unit: "mm", format: "a4" });
  d.addFileToVFS("DV.ttf", s.default), d.addFont("DV.ttf", "DV", "normal"), d.addFileToVFS("DVB.ttf", i.default), d.addFont("DVB.ttf", "DV", "bold");
  let p = gd(o.brand),
    m = 210,
    c = 18,
    y = m - 18,
    f = 18,
    v = o.logoUrl ? await yd(o.logoUrl) : null;
  if (v) {
    let x = Math.min(55, (v.w / v.h) * 18);
    d.addImage(v.data, "JPEG", c, f, x, 18);
  } else
    d.setFillColor(...p),
      d.roundedRect(c, f, 16, 16, 3, 3, "F"),
      d.setTextColor(255),
      d.setFont("DV", "bold"),
      d.setFontSize(11),
      d.text(
        (o.name || "")
          .split(/\s+/)
          .map((D) => D[0])
          .join("")
          .slice(0, 2)
          .toUpperCase(),
        c + 8,
        f + 10.3,
        { align: "center" },
      );
  d.setTextColor(24, 33, 43),
    d.setFont("DV", "bold"),
    d.setFontSize(22),
    d.text("INVOICE", y, f + 7, { align: "right" }),
    d.setFont("DV", "normal"),
    d.setFontSize(10),
    d.setTextColor(86, 98, 112),
    d.text(`No. ${e.no}`, y, f + 13, { align: "right" }),
    d.text(`Date: ${zt(e.date)}`, y, f + 18, { align: "right" }),
    (f += 28),
    d.setDrawColor(...p),
    d.setLineWidth(0.8),
    d.line(c, f, y, f),
    (f += 8);
  let g = [r.legalName || o.name, r.address, r.phone, r.email, r.vatNo ? "VAT No. " + r.vatNo : ""].filter(Boolean),
    C = [t.clientName, t.address, t.phone].filter(Boolean);
  d.setFont("DV", "bold"),
    d.setFontSize(9),
    d.setTextColor(86, 98, 112),
    d.text("FROM", c, f),
    d.text("BILL TO", 110, f),
    (f += 5),
    d.setFont("DV", "normal"),
    d.setFontSize(10.5),
    d.setTextColor(24, 33, 43);
  let j = g.flatMap((D) => d.splitTextToSize(String(D), 85)),
    w = C.flatMap((D) => d.splitTextToSize(String(D), 82));
  d.text(j, c, f),
    d.text(w, 110, f),
    (f += Math.max(j.length, w.length) * 5 + 8),
    d.setFillColor(245, 246, 248),
    d.rect(c, f, y - c, 8, "F"),
    d.setFont("DV", "bold"),
    d.setFontSize(9.5),
    d.setTextColor(86, 98, 112),
    d.text("DESCRIPTION", c + 3, f + 5.4),
    d.text("AMOUNT", y - 3, f + 5.4, { align: "right" }),
    (f += 13),
    d.setFont("DV", "normal"),
    d.setFontSize(10.5),
    d.setTextColor(24, 33, 43);
  let k = d.splitTextToSize(
    `Supply and installation: ${t.what}${t.jobType && !String(t.what).toLowerCase().includes(String(t.jobType).toLowerCase()) ? " (" + t.jobType + ")" : ""}`,
    125,
  );
  d.text(k, c + 3, f),
    d.text(ia(t.price), y - 3, f, { align: "right" }),
    (f += k.length * 5 + 1),
    t.address && (d.setFontSize(9), d.setTextColor(86, 98, 112), d.text(`Installed at ${t.address} on ${zt(t.date)}`, c + 3, f), (f += 6)),
    d.setDrawColor(221, 226, 231),
    d.setLineWidth(0.3),
    d.line(c, f, y, f),
    (f += 7);
  let $ = (D, x, E) => {
      d.setFont("DV", E ? "bold" : "normal"),
        d.setFontSize(E ? 12 : 10.5),
        d.setTextColor(24, 33, 43),
        d.text(D, 128, f, { align: "right" }),
        d.text(x, y - 3, f, { align: "right" }),
        (f += E ? 8 : 6);
    },
    A = Number(t.price) || 0,
    N = Number(r.vatRate) || 0;
  if (N > 0) {
    let D = A / (1 + N / 100);
    $("Total excluding VAT", ia(D)), $(`VAT ${N}%`, ia(A - D));
  }
  $("Total", ia(A), !0);
  let I = [...(t.payments || []).map((D) => ({ ...D })), ...(t.pendingPayments || []).map((D) => ({ ...D, note: D.note || Te[D.method] }))];
  for (let D of I)
    $(
      `Paid ${D.at ? new Date(D.at).toLocaleDateString("en-GB") : ""}${D.method ? " \xB7 " + (Te[D.method] || D.method) : D.note ? " \xB7 " + D.note : ""}`,
      "- " + ia(D.amount),
    );
  let T = Math.max(0, A - I.reduce((D, x) => D + (Number(x.amount) || 0), 0));
  return (
    (f += 1),
    d.setFillColor(...p),
    d.rect(110, f - 5.5, y - 110, 10, "F"),
    d.setTextColor(...(p[0] * 0.299 + p[1] * 0.587 + p[2] * 0.114 > 150 ? [20, 24, 29] : [255, 255, 255])),
    d.setFont("DV", "bold"),
    d.setFontSize(12.5),
    d.text(T > 0 ? "Balance due" : "Paid in full", 113, f + 1.3),
    d.text(ia(T), y - 3, f + 1.3, { align: "right" }),
    (f += 16),
    T > 0 &&
      u.iban &&
      (d.setTextColor(86, 98, 112),
      d.setFont("DV", "bold"),
      d.setFontSize(9),
      d.text("HOW TO PAY", c, f),
      (f += 5),
      d.setFont("DV", "normal"),
      d.setFontSize(10.5),
      d.setTextColor(24, 33, 43),
      d.text(
        [`Bank transfer to ${u.signName || r.legalName || o.name}`, `${u.bankName ? u.bankName + " \xB7 " : ""}IBAN ${u.iban}`, `Reference: ${e.no}`],
        c,
        f,
      ),
      (f += 18)),
    r.footer && (d.setFont("DV", "normal"), d.setFontSize(10), d.setTextColor(86, 98, 112), d.text(d.splitTextToSize(r.footer, y - c), c, f)),
    d.setFontSize(8),
    d.setTextColor(150),
    d.text("Made with SiteToFit", m / 2, 287, { align: "center" }),
    { blob: d.output("blob"), balance: T }
  );
}
async function $d(t) {
  let a = n.company.invoice || {};
  if (!(Number(t.price) > 0)) throw new Error("This job has no price yet. Ask the office to add it.");
  let s = t.invoice?.no;
  if (!s) {
    let p = await n.api.nextNumber(`${W("meta")}/counters`, "invoice");
    s = `${a.prefix ?? "INV-"}${String(p).padStart(4, "0")}`;
  }
  let i = { no: s, date: ht() },
    { blob: o, balance: r } = await wd(t, i),
    u = await n.api.upload(`companies/${n.cid}/invoices/${s.replace(/[^A-Za-z0-9-]/g, "_")}-${Ut()}.pdf`, o);
  t.invoice?.path && n.api.removeFile(t.invoice.path);
  let d = { ...i, url: u.url, path: u.path, balance: r, total: Number(t.price) || 0, at: Date.now(), by: n.user.uid };
  return await n.api.update(`${W("jobs")}/${t.id}`, { invoice: d }), { record: d, blob: o };
}
function wo(t, e, a) {
  let s = n.company,
    o =
      `Hello ${(t.clientName || "").split(" ")[0]}, here is your invoice ${e.no} from ${(s.invoice || {}).legalName || s.name}` +
      (e.balance > 0 ? ` for ${xt(e.balance)}` : " (paid in full)") +
      `:
${e.url}

Thank you!`;
  n.ui.invBlob = a ? { blob: a, name: `Invoice ${e.no}.pdf` } : null;
  let r = a && navigator.canShare && navigator.canShare({ files: [new File([a], "x.pdf", { type: "application/pdf" })] });
  return `<p>Invoice <b>${l(e.no)}</b> \xB7 ${e.balance > 0 ? "balance " + xt(e.balance) : "paid in full"}</p>
    <div class="stack">
      ${t.phone ? `<a class="btn pri" href="${l(Kt(t.phone, o))}" target="_blank" rel="noopener">Send by WhatsApp</a>` : ""}
      ${r ? '<button class="btn" data-act="inv-share">Share the PDF (WhatsApp, Gmail\u2026)</button>' : ""}
      <a class="btn" href="mailto:?subject=${encodeURIComponent("Invoice " + e.no)}&body=${encodeURIComponent(o)}">Send by email</a>
      <a class="btn" href="${l(e.url)}" target="_blank" rel="noopener">Open the PDF</a>
    </div>
    <p class="note">The client gets a link to the PDF. The office can see this invoice on the job.</p>`;
}
async function pn(t) {
  let e = n.data.jobs.find((a) => a.id === t);
  if (e) {
    if (e.invoice && !n.ui.invRedo) {
      rt(
        "Invoice for " + e.clientName,
        wo(e, e.invoice) + `<button class="linkbtn" data-act="inv-redo" data-id="${e.id}">Make it again with the latest payments</button>`,
        { noFocus: !0 },
      );
      return;
    }
    (n.ui.invRedo = !1), rt("Invoice for " + e.clientName, '<p class="muted">Making the invoice\u2026</p>', { noFocus: !0 });
    try {
      let { record: a, blob: s } = await $d(e);
      qt(wo({ ...e, invoice: a }, a, s));
    } catch (a) {
      console.error(a), qt(`<p class="msg-bad">${l(a.message || "The invoice couldn\u2019t be made. Check the connection and try again.")}</p>`);
    }
  }
}
function kd(t) {
  return `<form id="tpay-form" class="stack" data-id="${t.id}">
    <p class="meta">Still to pay: <b>${xt(oa(t))}</b></p>
    ${q("tp-amt", "Amount received (\u20AC)", R("tp-amt", oa(t) || "", 'inputmode="decimal" required'))}
    ${q("tp-method", "How they paid", Dt("tp-method", Object.entries(Te), "cash"))}
    ${q("tp-photo", "Photo of the cheque or receipt (optional)", '<input id="tp-photo" type="file" accept="image/*" capture="environment">')}
    ${q("tp-note", "Note (optional)", R("tp-note", "", 'placeholder="e.g. cheque no. 004512"'))}
    <button class="btn pri" type="submit">Save payment</button>
    <p class="note">${St() ? "This counts straight away." : "The office confirms it when the money reaches them."}</p></form>`;
}
function is(t) {
  if (!(Number(t.price) > 0)) return '<div class="blk"><b>Payment</b><p class="meta">No price on this job yet.</p></div>';
  let e = t.pendingPayments || [];
  return `<div class="payblk">
    <div class="between"><b>Payment</b>${oa(t) > 0 ? lt("To collect " + xt(oa(t)), "warn") : lt("Nothing to collect", "ok")}</div>
    <p class="meta">Price ${xt(t.price)} \xB7 paid ${xt(t.paid)}${e.length ? " \xB7 collected today " + xt(Ce(t)) : ""}</p>
    ${e.map((a) => `<div class="meta">\u2713 ${xt(a.amount)} \xB7 ${l(Te[a.method] || a.method)}${a.note ? " \xB7 " + l(a.note) : ""} \xB7 waiting for the office</div>`).join("")}
    <div class="row">${oa(t) > 0 ? `<button class="btn small pri" data-act="tpay-new" data-id="${t.id}">Record a payment</button>` : ""}<button class="btn small" data-act="inv-open" data-id="${t.id}">${t.invoice ? "Invoice " + l(t.invoice.no) : "Send the invoice"}</button></div>
  </div>`;
}
var ra = () => n.data.jobs.flatMap((t) => (t.pendingPayments || []).map((e) => ({ ...e, job: t })));
function hn() {
  let t = ra();
  return t.length
    ? `<h2>Waiting for your confirmation (${t.length})</h2>
  <p class="sub">Payments the installers took on the day. Confirm each one when the money reaches you.</p>
  <div class="list">${t
    .map(
      (
        e,
      ) => `<div class="item hl"><div class="between"><div><div class="name">${l(e.job.clientName)}</div><div class="meta">${l(Te[e.method] || e.method)} \xB7 collected by ${l(e.team || "the team")} on ${l(new Date(e.at).toLocaleDateString("en-GB"))}${e.note ? " \xB7 " + l(e.note) : ""}</div>${e.photo ? `<a href="${l(e.photo.url)}" target="_blank" rel="noopener"><img class="thumb" src="${l(e.photo.url)}" alt="Photo of the payment"></a>` : ""}</div><span class="money">${xt(e.amount)}</span></div>
    <div class="row"><button class="btn pri" data-act="pend-ok" data-job="${e.job.id}" data-pid="${e.id}">Confirm, money received</button><button class="btn" data-act="pend-no" data-job="${e.job.id}" data-pid="${e.id}">Not received</button></div></div>`,
    )
    .join("")}</div>`
    : "";
}
var xd = {
  "inv-open": (t) => pn(t.dataset.id),
  "inv-redo": (t) => {
    (n.ui.invRedo = !0), pn(t.dataset.id);
  },
  "inv-share": async () => {
    let t = n.ui.invBlob;
    if (t)
      try {
        await navigator.share({ files: [new File([t.blob], t.name, { type: "application/pdf" })], title: t.name });
      } catch (e) {
        e.name !== "AbortError" && _t("Sharing didn\u2019t work. Use WhatsApp or email instead.", !0);
      }
  },
  "tpay-new": (t) => {
    let e = n.data.jobs.find((a) => a.id === t.dataset.id);
    rt("Payment from " + e.clientName, kd(e));
  },
  "submit:tpay-form": (t) =>
    K(async () => {
      let e = n.data.jobs.find((r) => r.id === t.dataset.id),
        a = kt(P("tp-amt"));
      if (a <= 0) throw new Error("Enter the amount received.");
      let s = document.getElementById("tp-photo").files?.[0],
        i = null;
      if (s) {
        let r = await n.api.upload(`companies/${n.cid}/payments/${e.id}-${Date.now()}-${Ut()}.jpg`, await ae(s));
        i = { url: r.url, path: r.path };
      }
      let o = {
        id: Ut() + Date.now().toString(36),
        amount: a,
        method: P("tp-method"),
        note: P("tp-note"),
        photo: i,
        at: Date.now(),
        by: n.user.uid,
        team: n.profile?.team || n.profile?.name || "",
      };
      St()
        ? await n.api.update(`${W("jobs")}/${e.id}`, {
            paid: (Number(e.paid) || 0) + a,
            payments: [...(e.payments || []), { amount: a, at: o.at, note: Te[o.method] + (o.note ? " \xB7 " + o.note : ""), method: o.method, photo: i }],
          })
        : await n.api.update(`${W("jobs")}/${e.id}`, { pendingPayments: [...(e.pendingPayments || []), o] }),
        ut();
    }, "Payment saved."),
  "pend-ok": (t) =>
    K(async () => {
      let e = n.data.jobs.find((s) => s.id === t.dataset.job),
        a = (e.pendingPayments || []).find((s) => s.id === t.dataset.pid);
      a &&
        (await n.api.update(`${W("jobs")}/${e.id}`, {
          pendingPayments: e.pendingPayments.filter((s) => s.id !== a.id),
          paid: (Number(e.paid) || 0) + Number(a.amount),
          payments: [
            ...(e.payments || []),
            {
              amount: Number(a.amount),
              at: a.at,
              method: a.method,
              note: `${Te[a.method] || a.method}, collected by ${a.team}${a.note ? " \xB7 " + a.note : ""}`,
              photo: a.photo || null,
              confirmedAt: Date.now(),
              confirmedBy: n.user.uid,
            },
          ],
        }));
    }, "Payment confirmed."),
  "pend-no": (t) =>
    K(async () => {
      let e = n.data.jobs.find((s) => s.id === t.dataset.job),
        a = (e.pendingPayments || []).find((s) => s.id === t.dataset.pid);
      a &&
        (await n.api.update(`${W("jobs")}/${e.id}`, {
          pendingPayments: e.pendingPayments.filter((s) => s.id !== a.id),
          rejectedPayments: [...(e.rejectedPayments || []), { ...a, rejectedAt: Date.now(), rejectedBy: n.user.uid }],
        }));
    }, "Marked as not received. It no longer counts."),
};
var We = (t) => n.data.jobs.filter((e) => e.status === t),
  os = (t, e) => [...t].sort((a, s) => (e(a) || "").localeCompare(e(s) || "")),
  vn = (t) => (t.status === "closed" ? lt("Installed", "ok") : t.status === "done" ? lt("Job done \xB7 check photos", "info") : lt("To do", "warn"));
function rs(t) {
  let e = Et(ht(), t * 7),
    a = [...Array(7)].map((i, o) => Et(e, o)),
    s = (i) =>
      [
        ...n.data.jobs
          .filter((o) => o.date === i && o.status !== "closed")
          .map((o) => `<a class="ev job" href="#/jobs/${o.id}" title="${l(o.clientName)}">${l(o.team)} \xB7 ${l((o.clientName || "").split(" ")[0])}</a>`),
        ...n.data.visits
          .filter((o) => o.date === i && o.status !== "done")
          .map((o) => `<a class="ev visit" href="#/visits" title="${l(o.clientName)}">Visit \xB7 ${l((o.clientName || "").split(" ")[0])}</a>`),
        ...n.data.leads
          .filter((o) => o.nextDate === i && o.status === "open")
          .map((o) => `<a class="ev lead" href="#/leads" title="${l(o.nextStep)}">Call \xB7 ${l((o.name || "").split(" ")[0])}</a>`),
      ].join("");
  return `<div class="weekhead"><button class="btn small" data-act="week" data-d="-1" aria-label="Previous week">\u2039</button><b>${l(Ct(a[0]))} \u2013 ${l(Ct(a[6]))}</b><button class="btn small" data-act="week" data-d="1" aria-label="Next week">\u203A</button>${t ? '<button class="linkbtn" data-act="week" data-d="0">This week</button>' : ""}</div>
  <div class="week">${a.map((i) => `<div class="day ${i === ht() ? "today" : ""}"><b>${l(Ct(i))}</b>${s(i)}</div>`).join("")}</div>
  <p class="legend"><span class="ev job">Installation</span><span class="ev visit">Site visit</span><span class="ev lead">Call back</span></p>`;
}
var Sd = {
    clients:
      '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c.5-3.6 3.2-5.5 6.5-5.5s6 1.9 6.5 5.5"/><path d="M16 4.6a3.5 3.5 0 0 1 0 6.8M18.5 14.8c1.7.7 2.8 2.4 3 5.2"/>',
    cal: '<rect x="3.5" y="5" width="17" height="15.5" rx="2"/><path d="M3.5 10h17M8 3v4M16 3v4"/>',
    jobs: '<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M3 13h18"/>',
    pay: '<rect x="2.5" y="5" width="19" height="14" rx="2"/><path d="M2.5 10h19M6.5 15h4"/>',
    box: '<path d="M21 8 12 3 3 8v8l9 5 9-5z"/><path d="M3 8l9 5 9-5M12 13v8"/>',
    chev: '<path d="m9 6 6 6-6 6"/>',
    ok: '<path d="m5 12.5 4.5 4.5L19 7.5"/>',
  },
  da = (t, e = 22) =>
    `<svg width="${e}" height="${e}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${Sd[t]}</svg>`,
  $o = (t, e) => (e ? Math.round((t / e) * 100) : 0);
function Ad(t) {
  let e = t.reduce((o, r) => o + r.n, 0),
    a = 0,
    s = 15.9155,
    i = e
      ? t
          .filter((o) => o.n)
          .map((o) => {
            let r = (o.n / e) * 100,
              u = `<circle r="${s}" cx="21" cy="21" fill="none" stroke="${o.c}" stroke-width="5.5" stroke-dasharray="${r.toFixed(2)} ${(100 - r).toFixed(2)}" stroke-dashoffset="${(25 - a).toFixed(2)}"/>`;
            return (a += r), u;
          })
          .join("")
      : "";
  return `<svg class="donut" viewBox="0 0 42 42" role="img" aria-label="${t.map((o) => `${o.l} ${o.n}`).join(", ")}"><circle r="${s}" cx="21" cy="21" fill="none" stroke="var(--line)" stroke-width="5.5"/>${i}</svg>`;
}
function _d() {
  let t = n.data,
    e = ht(),
    a = Et(e, 6),
    s = e.slice(0, 7),
    i = We("done"),
    o = t.jobs.filter(($) => $.status === "closed").reduce(($, A) => $ + Ot(A), 0),
    r = At("store") ? Pe() : [],
    u = new Date().getHours(),
    d = (n.profile?.name || "").split(" ")[0],
    p = t.clients.filter(($) => !$.archived && $.createdAt && new Date($.createdAt).toISOString().slice(0, 7) === s).length,
    m = [
      ...t.visits.filter(($) => $.date && $.status !== "done" && $.date >= e && $.date <= a),
      ...t.jobs.filter(($) => $.date && $.status === "todo" && $.date >= e && $.date <= a),
    ],
    c = t.visits.filter(($) => $.status === "pending" && !$.date).length,
    y = t.jobs.filter(($) => $.status !== "closed"),
    f = t.jobs
      .flatMap(($) => ($.payments || []).map((A) => ({ ...A, client: $.clientName, jobId: $.id })))
      .filter(($) => $.amount > 0 && $.at)
      .sort(($, A) => A.at - $.at),
    v = f.filter(($) => new Date($.at).toISOString().slice(0, 7) === s).reduce(($, A) => $ + Number(A.amount), 0),
    g = t.jobs.filter(($) => ($.date || "").slice(0, 7) === s),
    C = [
      { l: "Finished", n: g.filter(($) => $.status === "closed").length, c: "var(--ok-mid)" },
      { l: "Waiting for your check", n: g.filter(($) => $.status === "done").length, c: "#3b82f6" },
      { l: "To do", n: g.filter(($) => $.status === "todo").length, c: "var(--warn-mid)" },
    ],
    j = g.length,
    w = [
      ...t.jobs
        .filter(($) => $.date === e && $.status === "todo")
        .map(($) => ({ k: "Job", t: $.what || $.jobType || "Job", who: $.clientName, sub: $.team, href: `#/jobs/${$.id}`, c: "job" })),
      ...t.visits
        .filter(($) => $.date === e && $.status !== "done")
        .map(($) => ({
          k: "Site visit",
          t: $.what || "Site visit",
          who: $.clientName,
          sub: ($.address || "").split(",").pop().trim(),
          href: "#/visits",
          c: "visit",
        })),
      ...t.leads
        .filter(($) => $.status === "open" && $.nextDate && $.nextDate <= e)
        .map(($) => ({
          k: $.nextDate < e ? "Call \xB7 late" : "Call",
          t: $.nextStep || "Call back",
          who: $.name,
          sub: $.phone || "",
          href: "#/leads",
          c: "lead",
        })),
    ],
    k = ($, A, N, I, T) => `<a class="dcard" href="${$}"><span class="dic">${da(A)}</span><span class="dl">${N}</span><b>${I}</b><small>${T}</small></a>`;
  return `<div class="dhead"><h1>${u < 12 ? "Good morning" : u < 18 ? "Good afternoon" : "Good evening"}${d ? ", " + l(d) : ""}</h1><p class="sub">Here\u2019s your business today.</p></div>
  ${i.map(($) => `<div class="alert"><div><b>Job done: ${l($.clientName)}</b><div class="meta">${l($.team)} sent ${oe($)} photo${oe($) === 1 ? "" : "s"}. Check them and close the job.</div></div><button class="btn pri" data-act="job-open" data-id="${$.id}">Check photos</button></div>`).join("")}
  ${ra().length ? `<div class="alert"><div><b>${ra().length} payment${ra().length === 1 ? "" : "s"} taken by the teams to confirm</b><div class="meta">Confirm them when the money reaches you.</div></div><a class="btn pri" href="#/money">Confirm payments</a></div>` : ""}
  <div class="dcards">
    ${k("#/clients", "clients", "Clients", t.clients.filter(($) => !$.archived).length.toLocaleString("en-GB"), p ? `+${p} this month` : "All your clients")}
    ${k("#/jobs", "cal", "Appointments", m.length, `Next 7 days${c ? ` \xB7 ${c} visit${c === 1 ? "" : "s"} to book` : ""}`)}
    ${k("#/jobs", "jobs", "Active jobs", y.length, i.length ? `${i.length} waiting for your check` : `${t.jobs.filter(($) => $.date === e && $.status === "todo").length} today`)}
    ${k("#/money", "pay", "Payments", xt(v), `This month${o ? ` \xB7 ${xt(o)} to collect` : ""}`)}
  </div>
  <div class="dgrid">
    <section class="dbox" aria-labelledby="d-jobs"><div class="dbox-h"><h2 id="d-jobs">Jobs this month</h2><a href="#/jobs">See all</a></div>
      <div class="djobs">${j ? `<div class="donutwrap">${Ad(C)}<div class="donut-c"><b>${$o(C[0].n, j)}%</b><small>finished</small></div></div>` : '<p class="muted">No jobs dated this month yet.</p>'}
      ${j ? `<ul class="dleg">${C.map(($) => `<li><i style="background:${$.c}"></i><span>${$.l}</span><b>${$.n}</b><small>${$o($.n, j)}%</small></li>`).join("")}</ul>` : ""}</div></section>
    <section class="dbox" aria-labelledby="d-today"><div class="dbox-h"><h2 id="d-today">Today</h2><a href="#/leads">Calendar</a></div>
      ${
        w.length
          ? `<ul class="dtoday">${w
              .slice(0, 6)
              .map(
                ($) =>
                  `<li><a href="${$.href}"><span class="dk ${$.c}">${l($.k)}</span><span class="dt"><b>${l($.who || "")}</b><small>${l([$.t, $.sub].filter(Boolean).join(" \xB7 "))}</small></span></a></li>`,
              )
              .join("")}</ul>${w.length > 6 ? `<p class="meta">and ${w.length - 6} more</p>` : ""}`
          : '<p class="muted">Nothing booked for today.</p>'
      }</section>
    ${
      At("store")
        ? `<a class="dbox dmini ${r.length ? "warn" : ""}" href="#/store"><span class="dic">${da("box")}</span><span class="dt"><b>Stock</b>${
            r.length
              ? `<span class="pill bad">${r.length} item${r.length === 1 ? "" : "s"} to order</span><small>${l(
                  r
                    .slice(0, 3)
                    .map(($) => $.name)
                    .join(", "),
                )}${r.length > 3 ? "\u2026" : ""}</small>`
              : "<small>Every booked job is covered</small>"
          }</span><span class="chev">${da("chev", 18)}</span></a>`
        : ""
    }
    <a class="dbox dmini" href="#/money"><span class="dic">${da("pay")}</span><span class="dt"><b>Recent payments</b>${f[0] ? `<span class="pill ok">${da("ok", 13)} ${xt(f[0].amount)} received</span><small>${l(f[0].client || "")} \xB7 ${l(ea(f[0].at))}</small>` : "<small>No payments recorded yet</small>"}</span><span class="chev">${da("chev", 18)}</span></a>
  </div>
  <h2>This week</h2>${rs(n.ui.weekOff || 0)}`;
}
function Td() {
  let t = Bt() === "sales",
    e = n.ui.leadTab || "open",
    a = n.data.leads.filter((i) => (e === "open" ? i.status === "open" : i.status !== "open"));
  t && n.ui.leadMine !== "all" && (a = a.filter((i) => i.salesUid === n.user.uid)), (a = os(a, (i) => i.nextDate || "9999"));
  let s = ht();
  return `<div class="head"><h1>${t ? "My leads" : "Leads & calendar"}</h1><button class="btn pri" data-act="lead-new">New enquiry</button></div>
  <p class="sub">Every enquiry with its next step. ${t ? "The office sees the same list." : "Salespeople see the same list on their phone."}</p>
  ${t ? "" : `<h2>Calendar</h2>${rs(n.ui.weekOff || 0)}`}
  <div class="row">${Rt(
    "leadTab",
    [
      ["open", `Open (${n.data.leads.filter((i) => i.status === "open").length})`],
      ["closed", "Won / lost"],
    ],
    e,
  )}
  ${
    t
      ? Rt(
          "leadMine",
          [
            ["mine", "Mine"],
            ["all", "Everyone"],
          ],
          n.ui.leadMine || "mine",
        )
      : ""
  }</div>
  <div class="list">${
    a
      .map(
        (i) => `<div class="item">
    <div class="between"><div><div class="name">${l(i.name)}</div><div class="meta">${l([i.address, i.what, i.phone].filter(Boolean).join(" \xB7 "))}${i.source ? " \xB7 from " + l(i.source) : ""}</div></div>
    ${i.status === "open" ? lt((i.nextStep || "Next step not set") + (i.nextDate ? " \xB7 " + Ct(i.nextDate) : ""), i.nextDate && i.nextDate <= s ? "warn" : "info") : lt(i.status === "won" ? "Won" : i.status === "visit" ? "Site visit booked" : "Lost", i.status === "lost" ? "bad" : "ok")}</div>
    ${i.salesUid ? `<div class="meta">Salesperson: ${l(Ja(i.salesUid) || "")}</div>` : ""}
    ${i.status === "open" ? `<div class="row"><button class="btn small" data-act="lead-edit" data-id="${i.id}">Next step</button><button class="btn small pri" data-act="lead-visit" data-id="${i.id}">Book site visit</button><button class="btn small" data-act="lead-status" data-id="${i.id}" data-s="lost">Lost</button>${yn(i.phone)}</div>` : ""}
  </div>`,
      )
      .join("") || bt(e === "open" ? "No open enquiries. Add one with New enquiry." : "Nothing here yet.")
  }</div>`;
}
var yn = (t) =>
  t
    ? `<a class="btn small" href="tel:${l(String(t).replace(/\s/g, ""))}">Call</a><a class="btn small" href="${Kt(t, "")}" target="_blank" rel="noopener">WhatsApp</a>`
    : "";
function mn(t = {}) {
  let e = n.data.users.filter((a) => a.role === "sales" || a.role === "owner" || a.role === "office");
  return `<form id="lead-form" class="stack" data-id="${l(t.id || "")}">
    <div class="grid2">${q("ld-name", "Client name", R("ld-name", t.name, "required"))}${q("ld-phone", "Phone", R("ld-phone", t.phone, 'inputmode="tel"'))}</div>
    <div class="grid2">${q("ld-address", "Locality or address", R("ld-address", t.address))}${q("ld-what", "What they want", R("ld-what", t.what, 'placeholder="e.g. Full kitchen"'))}</div>
    <div class="grid2">${q("ld-source", "Where they found you", Dt("ld-source", ["", "Phone", "Facebook", "Instagram", "Website", "Showroom", "Recommended", "Other"], t.source || ""))}
    ${q("ld-sales", "Salesperson", Dt("ld-sales", [["", "\u2014"], ...e.map((a) => [a.id, a.name])], t.salesUid || (Bt() === "sales" ? n.user.uid : "")))}</div>
    <div class="grid2">${q("ld-next", "Next step", R("ld-next", t.nextStep, 'placeholder="e.g. Call back with the quote"'))}${q("ld-date", "When", R("ld-date", t.nextDate || ht(), 'type="date"'))}</div>
    <button class="btn pri" type="submit">${t.id ? "Save" : "Add enquiry"}</button></form>`;
}
async function De({ clientId: t, name: e, phone: a, address: s }) {
  if (t) return t;
  let i = (a || "").replace(/\D/g, ""),
    o = i && n.data.clients.find((r) => (r.phone || "").replace(/\D/g, "") === i);
  return o
    ? (o.archived && (await n.api.update(`${W("clients")}/${o.id}`, { archived: !1 })), o.id)
    : n.api.add(W("clients"), { name: e, phone: a || "", email: "", address: s || "", createdAt: Date.now() });
}
async function ds(t) {
  let e = n.data.contracts.find((a) => a.saleId === t.id);
  e &&
    e.status !== "signed" &&
    e.status !== "cancelled" &&
    (e.token && (await n.api.del(`signing/${e.token}`).catch(() => {})),
    await n.api.update(`${W("contracts")}/${e.id}`, { status: "cancelled", cancelledAt: Date.now(), token: "" }).catch(() => {})),
    await n.api.del(`${W("sales")}/${t.id}`);
  for (let a of t.docs || []) a.path && a.path.startsWith(`companies/${n.cid}/sales/`) && (await n.api.removeFile(a.path));
}
async function ko(t) {
  await n.api.del(`${W("visits")}/${t.id}`);
  for (let e of t.files || []) e.path && e.path.startsWith(`companies/${n.cid}/visits/`) && (await n.api.removeFile(e.path));
}
var ls = (t, e, a) => (St() ? `<div class="delrow"><button type="button" class="linkbtn del" data-act="${t}" data-id="${e}">${a}</button></div>` : "");
function Cd() {
  let t = os(
      n.data.visits.filter((s) => s.status !== "done"),
      (s) => s.date || "0",
    ),
    e = [...n.data.visits.filter((s) => s.status === "done")].sort((s, i) => (i.date || "").localeCompare(s.date || "")).slice(0, n.ui.visitMore ? 999 : 10),
    a = (s) => {
      let i = s.status === "done" ? lt("Visit done", "ok") : s.date ? lt("Booked " + Ct(s.date), "info") : lt("To book", "warn"),
        o = (s.files || [])
          .map((u) =>
            (u.type && u.type.startsWith("image/")) || /\.(jpe?g|png|webp|gif|svg)/i.test(u.name || "") || (u.url || "").startsWith("data:image")
              ? `<a href="${l(u.url)}" target="_blank" rel="noopener"><img class="thumb" src="${l(u.url)}" alt="${l(u.name || "Visit photo")}"></a>`
              : `<a class="filechip" href="${l(u.url)}" target="_blank" rel="noopener">${l(u.name || "File")}</a>`,
          )
          .join(""),
        r;
      if (s.status !== "done")
        r = `<div class="row"><label class="field inline" for="vd-${s.id}"><span>Visit date</span><input type="date" id="vd-${s.id}" data-on="visit-date" data-id="${s.id}" value="${l(s.date || "")}"></label>
        <button class="btn pri" data-act="visit-done" data-id="${s.id}" ${s.date ? "" : "disabled"}>Mark visit done</button>${yn(s.phone)}<a class="btn small" href="${aa(s.address)}" target="_blank" rel="noopener">Directions</a></div>`;
      else {
        let u = n.data.jobs.find((d) => d.id === s.jobId);
        r =
          (s.note ? `<div class="note-text">\u201C${l(s.note)}\u201D</div>` : "") +
          (u
            ? `<a class="pill ok" href="#/jobs/${u.id}">Job created \xB7 ${l(u.team)} \xB7 ${l(Ct(u.date))}</a>`
            : St()
              ? `<div class="row"><button class="btn pri" data-act="job-new" data-visit="${s.id}">Create job for a team</button><button class="btn small" data-act="visit-edit" data-id="${s.id}">Edit notes</button></div>`
              : "");
      }
      return `<div class="item"><div class="between"><div><div class="name">${l(s.clientName)}</div><div class="meta">${l([s.what, s.address, s.phone].filter(Boolean).join(" \xB7 "))}</div></div>${i}</div>
      ${o ? `<div class="thumbs">${o}</div>` : ""}${r}${ls("visit-del", s.id, "Delete visit")}</div>`;
    };
  return `<div class="head"><h1>Site visits</h1><button class="btn pri" data-act="visit-new">New site visit</button></div>
  <p class="sub">Book the visit, take notes and photos, mark it done. Then send a team.</p>
  <h2>Pending (${t.length})</h2><div class="list">${t.map(a).join("") || bt("Nothing pending.")}</div>
  <h2>Done (${n.data.visits.filter((s) => s.status === "done").length})</h2><div class="list">${e.map(a).join("") || bt("No visits done yet.")}</div>
  ${!n.ui.visitMore && n.data.visits.filter((s) => s.status === "done").length > 10 ? '<button class="linkbtn" data-act="visit-more">Show all done visits</button>' : ""}`;
}
function bn(t = {}) {
  return `<form id="visit-form" class="stack" data-id="${l(t.id || "")}" data-lead="${l(t.leadId || "")}">
    <div class="grid2">${q("vs-name", "Client name", R("vs-name", t.clientName, "required"))}${q("vs-phone", "Phone", R("vs-phone", t.phone, 'inputmode="tel"'))}</div>
    ${q("vs-address", "Address", R("vs-address", t.address))}
    <div class="grid2">${q("vs-what", "What it\u2019s for", R("vs-what", t.what, 'placeholder="e.g. Full kitchen"'))}${q("vs-date", "Visit date (if booked)", R("vs-date", t.date || "", 'type="date"'))}</div>
    <button class="btn pri" type="submit">${t.id ? "Save" : "Add site visit"}</button></form>`;
}
function xo(t) {
  return `<form id="visitdone-form" class="stack" data-id="${t.id}">
    ${q("vn-note", "Visit notes (measurements, access, anything the team should know)", Tt("vn-note", t.note, 4))}
    ${q("vn-files", "Photos or drawings (optional)", '<input id="vn-files" type="file" accept="image/*,application/pdf" multiple>')}
    <button class="btn pri" type="submit">Save visit as done</button></form>`;
}
function So(t, e = {}) {
  let a = n.company,
    s = a.jobTypes || [],
    i = At("store") ? Ta() : {},
    o = e.stock || [],
    r =
      At("store") && n.data.items.length
        ? `<div class="field"><span>From the store (kept aside as soon as the job is saved)</span>
    <div class="slines">${n.data.items
      .map((u) => {
        let d = o.find((m) => m.id === u.id)?.q || 0,
          p = i[u.id].available + d;
        return `<div class="sline"><span>${l(u.name)}<small class="meta">${l(u.desc || "")}</small></span><input class="qty" type="number" min="0" step="1" id="jq-${u.id}" value="${d || ""}" placeholder="0" aria-label="How many ${l(u.name)}"><span class="meta ${p < 0 ? "bad-t" : ""}">${l(zi(p))}</span></div>`;
      })
      .join("")}</div></div>`
        : "";
  return `<form id="job-form" class="stack" data-visit="${l(t?.id || "")}" data-id="${l(e.id || "")}">
    ${!t && !e.id ? `<div class="grid2">${q("jb-name", "Client name", R("jb-name", "", "required"))}${q("jb-phone", "Phone", R("jb-phone", "", 'inputmode="tel"'))}</div>${q("jb-address", "Address", R("jb-address", "", "required"))}` : ""}
    <div class="grid2">${q("jb-team", "Team", Dt("jb-team", (a.teams || []).length ? a.teams : ["Team A"], e.team))}${q("jb-date", "Date", R("jb-date", e.date || Et(ht(), 1), 'type="date" required'))}</div>
    <div class="grid2">${q("jb-type", "Type of job (sets the photo boxes)", Dt("jb-type", s.map((u) => u.name).concat(["Other"]), e.jobType || (s[0] || {}).name))}${q("jb-what", "Work to do", R("jb-what", e.what || t?.what || "", "required"))}</div>
    ${q("jb-mat", "Materials (anything not from the store)", Tt("jb-mat", e.materials || "", 3))}
    ${q("jb-note", "Note for the team", Tt("jb-note", e.note ?? (t?.note ? "Site visit: " + t.note : ""), 2))}
    ${r}
    <div class="grid2">${q("jb-price", "Total price (\u20AC)", R("jb-price", e.price || "", 'inputmode="decimal"'))}${q("jb-paid", "Already paid (\u20AC)", R("jb-paid", (e.id && e.paid) || "", `inputmode="decimal" ${e.id ? "disabled" : ""}`))}</div>
    ${e.id ? '<p class="note">Payments are recorded in Money to collect.</p>' : ""}
    <button class="btn pri" type="submit">${e.id ? "Save changes" : "Create job"}</button></form>`;
}
function Dd() {
  n.params[0] && !n.ui._opened && ((n.ui._opened = n.params[0]), setTimeout(() => gn(n.params[0]), 0));
  let t = n.ui.jobTab || "calendar",
    e =
      t === "calendar"
        ? os(We("todo"), (a) => a.date)
        : t === "done"
          ? We("done")
          : [...We("closed")].sort((a, s) => (s.closedAt || 0) - (a.closedAt || 0)).slice(0, n.ui.jobMore ? 9999 : 20);
  return `<div class="head"><h1>Installations</h1><button class="btn pri" data-act="job-new">New job</button></div>
  ${Rt(
    "jobTab",
    [
      ["calendar", "Calendar"],
      ["done", `Done - check photos (${We("done").length})`],
      ["closed", `Installed (${We("closed").length})`],
    ],
    t,
  )}
  ${t === "calendar" ? rs(n.ui.weekOff || 0) : ""}
  <div class="list">${e.map((a) => `<div class="item clickable" data-act="job-open" data-id="${a.id}"><div class="between"><div><div class="name">${l(a.clientName)}</div><div class="meta">${l(Ct(a.date))} \xB7 ${l(a.team)} \xB7 ${l(a.address)}</div><div class="meta">${l(a.what)}</div></div>${vn(a)}</div>${a.status === "done" ? '<span class="btn pri small">Check photos</span>' : ""}</div>`).join("") || bt(t === "calendar" ? "No jobs booked. Create one from a done site visit, or with New job." : t === "done" ? "Nothing waiting to be checked." : "No installed jobs yet.")}</div>
  ${t === "closed" && !n.ui.jobMore && We("closed").length > 20 ? '<button class="linkbtn" data-act="job-more">Show all installed jobs</button>' : ""}`;
}
function Id(t) {
  return (t.boxes && t.boxes.length ? t.boxes : ["Photos"])
    .map((a, s) => {
      let i = (t.photos || {})[s] || [];
      return i.length
        ? `<div class="pbox"><b>${l(a)}</b><div class="thumbs">${i.map((o) => `<a href="${l(o.url)}" target="_blank" rel="noopener"><img class="thumb big" src="${l(o.url)}" alt="${l(a)}"></a>`).join("")}</div></div>`
        : `<div class="pbox"><b>${l(a)}</b><p class="meta">No photo</p></div>`;
    })
    .join("");
}
function gn(t) {
  let e = n.data.jobs.find((s) => s.id === t);
  if (!e) return;
  let a = (e.stock || [])
    .map((s) => {
      let i = n.data.items.find((o) => o.id === s.id);
      return `${s.q} \xD7 ${l(i ? i.name : "item")}`;
    })
    .join(", ");
  rt(
    e.status === "done" ? "Job done: " + e.clientName : e.clientName,
    `
    <div class="between"><div class="meta">${l(Ct(e.date))} \xB7 ${l(e.team)} \xB7 ${l(e.address)}</div>${vn(e)}</div>
    <div class="blk"><b>Work</b><p>${l(e.what)}${e.jobType ? " (" + l(e.jobType) + ")" : ""}</p></div>
    ${e.materials ? `<div class="blk"><b>Materials</b><p>${l(e.materials)}</p></div>` : ""}
    ${a ? `<div class="blk"><b>From the store</b><p>${a}${e.delivered ? " \xB7 delivered" + ((e.delivered.serials || []).length ? ": " + e.delivered.serials.map(l).join(", ") : "") : " \xB7 not delivered yet"}</p></div>` : ""}
    ${e.note ? `<div class="blk"><b>Note for the team</b><p>${l(e.note)}</p></div>` : ""}
    <div class="blk"><b>Price</b><p>${xt(e.price)} \xB7 paid ${xt(e.paid)} \xB7 balance ${xt(Ot(e))}${Ce(e) ? " \xB7 " + xt(Ce(e)) + " collected by the team, waiting for your confirmation" : ""}</p></div>
    ${
      (e.payments || []).length
        ? `<div class="blk"><b>Payments</b><p>${e.payments.map(
            (s) => `${xt(s.amount)} \xB7 ${new Date(s.at).toLocaleDateString("en-GB")}${s.note ? " \xB7 " + l(s.note) : ""}`,
          ).join(`
`)}</p></div>`
        : ""
    }
    ${e.invoice ? `<div class="blk"><b>Invoice</b><p><a href="${l(e.invoice.url)}" target="_blank" rel="noopener">${l(e.invoice.no)}</a> \xB7 ${l(new Date(e.invoice.at).toLocaleDateString("en-GB"))}</p></div>` : ""}
    <h3>Photos (${oe(e)})</h3>${Id(e)}
    <div class="row">
      ${e.status === "done" ? `<button class="btn pri" data-act="job-installed" data-id="${e.id}">Installed - close the job</button>` : ""}
      ${Number(e.price) > 0 ? `<button class="btn" data-act="inv-open" data-id="${e.id}">${e.invoice ? "Invoice " + l(e.invoice.no) : "Make the invoice"}</button>` : ""}
      ${oe(e) ? `<button class="btn" data-act="job-zip" data-id="${e.id}">Download all photos</button>` : ""}
      ${e.status !== "closed" ? `<button class="btn" data-act="job-edit" data-id="${e.id}">Edit job</button>` : ""}
      ${e.status === "done" ? `<button class="btn" data-act="job-reopen" data-id="${e.id}">Send back to the team</button>` : ""}
      <a class="btn" href="${aa(e.address)}" target="_blank" rel="noopener">Directions</a>
    </div>`,
    { wide: !0, noFocus: !0 },
  );
}
function Nd() {
  if (n.params[0]) return Ed(n.params[0]);
  let t = (n.ui.clientQ || "").toLowerCase(),
    e = n.ui.clientTab === "archived",
    a = n.data.clients.filter((i) => i.archived).length,
    s = os(
      n.data.clients.filter((i) => !!i.archived === e && (!t || [i.name, i.phone, i.address, i.email].join(" ").toLowerCase().includes(t))),
      (i) => i.name,
    );
  return `<div class="head"><h1>Clients</h1><button class="btn pri" data-act="client-new">New client</button></div>
  ${
    a || e
      ? Rt(
          "clientTab",
          [
            ["active", `Clients (${n.data.clients.length - a})`],
            ["archived", `Archived (${a})`],
          ],
          e ? "archived" : "active",
        )
      : ""
  }
  <label class="field" for="cl-q"><span>Search by name, phone or address</span><input id="cl-q" data-on="client-q" value="${l(n.ui.clientQ || "")}" placeholder="Start typing\u2026" autocomplete="off"></label>
  <div class="list">${
    s
      .slice(0, 200)
      .map((i) => {
        let o = n.data.jobs.filter((u) => u.clientId === i.id),
          r = o.filter((u) => u.status === "closed").reduce((u, d) => u + Ot(d), 0);
        return `<a class="item clickable" href="#/clients/${i.id}"><div class="between"><div><div class="name">${l(i.name)}</div><div class="meta">${l([i.phone, i.address].filter(Boolean).join(" \xB7 "))}</div></div><span class="meta">${o.length} job${o.length === 1 ? "" : "s"}${r ? " \xB7 owes " + xt(r) : ""}</span></div></a>`;
      })
      .join("") || bt(t ? "No client matches that search." : "No clients yet. They\u2019re added automatically from enquiries, visits and jobs.")
  }</div>`;
}
function Ed(t) {
  let e = n.data.clients.find((o) => o.id === t);
  if (!e) return `<p><a href="#/clients">\u2039 Clients</a></p>${bt("Client not found.")}`;
  let a = n.data.visits.filter((o) => o.clientId === t),
    s = n.data.jobs.filter((o) => o.clientId === t),
    i = n.data.leads.filter((o) => o.clientId === t);
  return `<p><a href="#/clients">\u2039 Clients</a></p>
  <div class="head"><h1>${l(e.name)}${e.archived ? " " + lt("Archived") : ""}</h1><div class="row"><button class="btn" data-act="client-edit" data-id="${e.id}">Edit</button><button class="btn" data-act="client-archive" data-id="${e.id}">${e.archived ? "Restore" : "Archive"}</button><button class="btn danger" data-act="client-del" data-id="${e.id}">Delete</button></div></div>
  <div class="card"><p>${l(e.phone || "No phone")}${e.email ? " \xB7 " + l(e.email) : ""}</p><p class="meta">${l(e.address || "")}</p>${e.note ? `<p class="note-text">${l(e.note)}</p>` : ""}<div class="row">${yn(e.phone)}${e.address ? `<a class="btn small" href="${aa(e.address)}" target="_blank" rel="noopener">Directions</a>` : ""}</div></div>
  <h2>Jobs</h2><div class="list">${s.map((o) => `<div class="item clickable" data-act="job-open" data-id="${o.id}"><div class="between"><div><div class="name">${l(o.what)}</div><div class="meta">${l(Ct(o.date))} \xB7 ${l(o.team)} \xB7 ${oe(o)} photos \xB7 ${xt(o.price)}${Ot(o) && o.status === "closed" ? " \xB7 owes " + xt(Ot(o)) : ""}</div></div>${vn(o)}</div></div>`).join("") || bt("No jobs yet.")}</div>
  <h2>Site visits</h2><div class="list">${a.map((o) => `<div class="item"><div class="between"><div><div class="name">${l(o.what || "Site visit")}</div><div class="meta">${l(Ct(o.date))}${o.note ? " \xB7 \u201C" + l(o.note) + "\u201D" : ""}</div></div>${o.status === "done" ? lt("Done", "ok") : lt("Pending", "warn")}</div></div>`).join("") || bt("No site visits.")}</div>
  ${ln(e)}
  ${Xs(e)}
  ${i.length ? `<h2>Enquiries</h2><div class="list">${i.map((o) => `<div class="item"><div class="name">${l(o.what || "Enquiry")}</div><div class="meta">${l(ea(o.createdAt))}${o.source ? " \xB7 from " + l(o.source) : ""} \xB7 ${l(o.status)}</div></div>`).join("")}</div>` : ""}`;
}
function Ao(t = {}) {
  return `<form id="client-form" class="stack" data-id="${l(t.id || "")}">
    <div class="grid2">${q("cf-name", "Name", R("cf-name", t.name, "required"))}${q("cf-phone", "Phone", R("cf-phone", t.phone, 'inputmode="tel"'))}</div>
    <div class="grid2">${q("cf-email", "Email", R("cf-email", t.email, 'type="email"'))}${q("cf-address", "Address", R("cf-address", t.address))}</div>
    ${q("cf-note", "Notes", Tt("cf-note", t.note || "", 2))}
    <button class="btn pri" type="submit">Save</button></form>`;
}
function qd() {
  let t = n.data.jobs.filter((s) => s.status === "closed" && Ot(s) > 0).sort((s, i) => (s.closedAt || 0) - (i.closedAt || 0)),
    e = t.reduce((s, i) => s + Ot(i), 0),
    a = n.company.bank || {};
  return `<h1>Money to collect</h1>
  <p class="sub">Installed jobs with a balance still owed. One tap opens WhatsApp with a polite reminder and your bank details, ready to send.</p>
  ${hn()}
  <div class="stats one"><div class="stat"><span>Total still owed</span><b>${xt(e)}</b></div></div>
  ${a.iban ? "" : `<p class="note">Add your bank details in ${Bt() === "owner" ? '<a href="#/settings">Settings</a>' : "Settings (ask the owner)"} so reminders include them.</p>`}
  <div class="list">${
    t
      .map((s) => {
        let i = Math.floor((Date.now() - (s.closedAt || Date.now())) / 864e5);
        return `<div class="item"><div class="between"><div><div class="name">${l(s.clientName)}</div><div class="meta">${l(s.what)} \xB7 installed ${i === 0 ? "today" : i + " day" + (i === 1 ? "" : "s") + " ago"}${s.lastReminder ? " \xB7 last reminder " + l(ea(s.lastReminder)) : ""}</div></div><span class="money">${xt(Ot(s))}</span></div>
    ${Ce(s) ? `<div class="meta">${xt(Ce(s))} collected by the team, waiting for your confirmation</div>` : ""}
    <div class="row">${s.phone ? `<a class="btn" href="${l(jd(s))}" target="_blank" rel="noopener" data-act="remind-log" data-id="${s.id}">WhatsApp reminder</a>` : '<span class="meta">No phone number for this client.</span>'}<button class="btn pri" data-act="pay-new" data-id="${s.id}">Record a payment</button><button class="btn" data-act="inv-open" data-id="${s.id}">${s.invoice ? "Invoice " + l(s.invoice.no) : "Send the invoice"}</button></div></div>`;
      })
      .join("") || bt("Nobody owes you anything right now.")
  }</div>`;
}
function jd(t) {
  let e = n.company.bank || {},
    s =
      `Hello ${(t.clientName || "").split(" ")[0]}, this is ${e.signName || n.company.name}. Thank you for choosing us. A balance of ${xt(Ot(t))} is still due for your ${String(t.what || "job").toLowerCase()}.` +
      (e.iban
        ? `

Bank: ${e.bankName || ""}
IBAN: ${e.iban}
Account name: ${e.signName || n.company.name}`
        : "") +
      `

Thank you!`;
  return Kt(t.phone, s);
}
function Bd() {
  let t = n.company,
    e = t.bank || {};
  return `<h1>Settings</h1>
  <form id="settings-form" class="stack card">
    <h2>Invoices</h2>
    ${Ia("si", t)}
    <h2>Payment reminders and bank details</h2>
    <div class="grid2">${q("st-bank", "Bank name", R("st-bank", e.bankName))}${q("st-iban", "IBAN", R("st-iban", e.iban))}</div>
    ${q("st-sign", "Name on the reminder and account name", R("st-sign", e.signName || t.name))}
    <h2>Teams</h2>
    ${q(
      "st-teams",
      "Installer teams, one per line",
      Tt(
        "st-teams",
        (t.teams || []).join(`
`),
        3,
      ),
    )}
    <h2>Job types and photo boxes</h2>
    <p class="note">One job type per line: the name, a colon, then the photo boxes the team fills in, separated by commas.</p>
    ${Tt(
      "st-types",
      (t.jobTypes || []).map((a) => `${a.name}: ${(a.boxes || []).join(", ")}`).join(`
`),
      5,
      'aria-label="Job types and photo boxes"',
    )}
    <button class="btn pri" type="submit">Save settings</button>
  </form>
  <h2>People with a login</h2>
  <div class="list">${n.data.users.map((a) => `<div class="item"><div class="between"><div><div class="name">${l(a.name)}</div><div class="meta">${l(a.email)}${a.team ? " \xB7 " + l(a.team) : ""}</div></div>${lt((a.active === !1 ? "Off \xB7 " : "") + ({ owner: "Owner", office: "Office", sales: "Salesperson", store: "Store keeper", team: "Installer team", staff: "Staff" }[a.role] || a.role), a.active === !1 ? "bad" : "")}</div></div>`).join("")}</div>
  <p class="note">To add or remove a login, contact SiteToFit: ${l("gary.falzon2104@gmail.com")} \xB7 7932 3756.</p>`;
}
var cs = (t) =>
    t
      .split(
        `
`,
      )
      .map((e) => e.trim())
      .filter(Boolean)
      .map((e) => {
        let [a, ...s] = e.split(":");
        return {
          name: a.trim(),
          boxes: s
            .join(":")
            .split(",")
            .map((i) => i.trim())
            .filter(Boolean),
        };
      })
      .filter((e) => e.name),
  Md = {
    dashboard: { render: _d },
    leads: { render: Td },
    visits: { render: Cd },
    jobs: { render: Dd },
    clients: { render: Nd },
    money: { render: qd },
    settings: { render: Bd },
  };
async function us(t, e) {
  let a = [];
  for (let s of t) {
    let i = s.type.startsWith("image/") ? await ae(s) : s,
      o = s.name || "photo.jpg",
      r = await n.api.upload(`${e}/${Date.now()}-${Ut()}.${i === s ? o.split(".").pop() || "bin" : "jpg"}`, i);
    a.push({ ...r, name: o, type: i.type || s.type });
  }
  return a;
}
var Fd = {
  week: (t) => {
    let e = Number(t.dataset.d);
    (n.ui.weekOff = e === 0 ? 0 : (n.ui.weekOff || 0) + e), st();
  },
  "lead-new": () => rt("New enquiry", mn()),
  "lead-edit": (t) => rt("Next step", mn(n.data.leads.find((e) => e.id === t.dataset.id))),
  "lead-status": (t) => K(() => n.api.update(`${W("leads")}/${t.dataset.id}`, { status: t.dataset.s, closedAt: Date.now() }), "Marked as lost."),
  "lead-visit": (t) => {
    let e = n.data.leads.find((a) => a.id === t.dataset.id);
    rt("Book a site visit", bn({ clientName: e.name, phone: e.phone, address: e.address, what: e.what, leadId: e.id }));
  },
  "submit:lead-form": (t) =>
    K(async () => {
      let e = {
        name: P("ld-name"),
        phone: P("ld-phone"),
        address: P("ld-address"),
        what: P("ld-what"),
        source: P("ld-source"),
        salesUid: P("ld-sales"),
        nextStep: P("ld-next"),
        nextDate: P("ld-date"),
      };
      t.dataset.id
        ? await n.api.update(`${W("leads")}/${t.dataset.id}`, e)
        : ((e.clientId = await De(e)), await n.api.add(W("leads"), { ...e, status: "open", createdAt: Date.now(), createdBy: n.user.uid })),
        ut();
    }, "Saved."),
  "visit-new": () => rt("New site visit", bn()),
  "visit-more": () => {
    (n.ui.visitMore = !0), st();
  },
  "change:visit-date": (t) => K(() => n.api.update(`${W("visits")}/${t.dataset.id}`, { date: t.value, status: t.value ? "booked" : "pending" })),
  "submit:visit-form": (t) =>
    K(async () => {
      let e = { clientName: P("vs-name"), phone: P("vs-phone"), address: P("vs-address"), what: P("vs-what"), date: P("vs-date") };
      (e.status = e.date ? "booked" : "pending"),
        t.dataset.id
          ? await n.api.update(`${W("visits")}/${t.dataset.id}`, e)
          : ((e.clientId = await De({ name: e.clientName, phone: e.phone, address: e.address })),
            await n.api.add(W("visits"), { ...e, note: "", files: [], createdAt: Date.now(), createdBy: n.user.uid, leadId: t.dataset.lead || "" }),
            t.dataset.lead && (await n.api.update(`${W("leads")}/${t.dataset.lead}`, { status: "visit", clientId: e.clientId }))),
        ut();
    }, "Site visit saved."),
  "visit-done": (t) =>
    rt("Visit done: " + (n.data.visits.find((e) => e.id === t.dataset.id)?.clientName || ""), xo(n.data.visits.find((e) => e.id === t.dataset.id))),
  "visit-edit": (t) => rt("Visit notes", xo(n.data.visits.find((e) => e.id === t.dataset.id))),
  "submit:visitdone-form": (t) =>
    K(async () => {
      let e = t.dataset.id,
        a = n.data.visits.find((o) => o.id === e),
        s = [...(document.getElementById("vn-files").files || [])],
        i = s.length ? await us(s, `companies/${n.cid}/visits/${e}`) : [];
      await n.api.update(`${W("visits")}/${e}`, {
        note: P("vn-note"),
        status: "done",
        doneAt: a.doneAt || Date.now(),
        date: a.date || ht(),
        files: [...(a.files || []), ...i],
      }),
        ut();
    }, "Visit saved as done."),
  "job-new": (t) => {
    let e = t.dataset.visit ? n.data.visits.find((a) => a.id === t.dataset.visit) : null;
    rt(e ? "New job for " + e.clientName : "New job", So(e), { wide: !0 });
  },
  "job-edit": (t) => {
    let e = n.data.jobs.find((a) => a.id === t.dataset.id);
    rt("Edit job: " + e.clientName, So(null, e), { wide: !0 });
  },
  "job-open": (t) => gn(t.dataset.id),
  "job-more": () => {
    (n.ui.jobMore = !0), st();
  },
  "submit:job-form": (t) =>
    K(async () => {
      let a = (n.company.jobTypes || []).find((p) => p.name === P("jb-type")),
        s = At("store")
          ? n.data.items
              .map((p) => ({ id: p.id, name: p.name, q: Math.max(0, Math.round(kt(document.getElementById("jq-" + p.id)?.value))) }))
              .filter((p) => p.q > 0)
          : [],
        i = {
          team: P("jb-team"),
          date: P("jb-date"),
          jobType: P("jb-type"),
          what: P("jb-what"),
          materials: P("jb-mat"),
          note: P("jb-note"),
          stock: s,
          price: kt(P("jb-price")),
        };
      if (t.dataset.id) {
        n.data.jobs.find((m) => m.id === t.dataset.id).jobType !== i.jobType && a && (i.boxes = a.boxes),
          await n.api.update(`${W("jobs")}/${t.dataset.id}`, i),
          ut();
        return;
      }
      let o = t.dataset.visit ? n.data.visits.find((p) => p.id === t.dataset.visit) : null,
        r = o
          ? { clientName: o.clientName, phone: o.phone, address: o.address, clientId: o.clientId }
          : { clientName: P("jb-name"), phone: P("jb-phone"), address: P("jb-address") };
      r.clientId || (r.clientId = await De({ name: r.clientName, phone: r.phone, address: r.address }));
      let u = kt(P("jb-paid")),
        d = await n.api.add(W("jobs"), {
          ...r,
          ...i,
          boxes: a ? a.boxes : ["Before", "During", "Finished"],
          status: "todo",
          photos: {},
          paid: u,
          payments: u ? [{ amount: u, at: Date.now(), note: "Paid before the job" }] : [],
          createdAt: Date.now(),
          createdBy: n.user.uid,
          visitId: o?.id || "",
        });
      o && (await n.api.update(`${W("visits")}/${o.id}`, { jobId: d })), ut(), (n.ui.jobTab = "calendar"), (location.hash = "#/jobs");
    }, "Job created. It\u2019s on the team\u2019s phone."),
  "job-installed": (t) =>
    K(async () => {
      await n.api.update(`${W("jobs")}/${t.dataset.id}`, { status: "closed", closedAt: Date.now() }), ut();
    }, "Job closed. Any balance is now in Money to collect."),
  "job-reopen": (t) =>
    K(async () => {
      await n.api.update(`${W("jobs")}/${t.dataset.id}`, { status: "todo" }), ut();
    }, "Sent back to the team."),
  "job-zip": (t) =>
    K(async () => {
      let e = n.data.jobs.find((u) => u.id === t.dataset.id),
        a = new _o.default(),
        s = 0,
        i = e.boxes && e.boxes.length ? e.boxes : ["Photos"];
      for (let [u, d] of Object.entries(e.photos || {}))
        for (let [p, m] of (d || []).entries()) {
          let c;
          try {
            c = m.path ? await n.api.getBlob(m.path) : await (await fetch(m.url)).blob();
          } catch {
            continue;
          }
          let y = (c.type || "").includes("svg") ? "svg" : "jpg";
          a.file(`${String(Number(u) + 1).padStart(2, "0")} ${(i[u] || "Photo").replace(/[\\/:*?"<>|]/g, "-")} ${p + 1}.${y}`, c), s++;
        }
      if (!s) throw new Error("The photos couldn\u2019t be downloaded. Try again in a moment.");
      let o = await a.generateAsync({ type: "blob" }),
        r = document.createElement("a");
      (r.href = URL.createObjectURL(o)), (r.download = `${e.clientName} - ${e.date} photos.zip`), r.click(), setTimeout(() => URL.revokeObjectURL(r.href), 4e3);
    }, "Photos downloaded."),
  "client-new": () => rt("New client", Ao()),
  "client-edit": (t) => rt("Edit client", Ao(n.data.clients.find((e) => e.id === t.dataset.id))),
  "input:client-q": (t) => {
    (n.ui.clientQ = t.value), st();
  },
  "client-archive": (t) => {
    let e = n.data.clients.find((a) => a.id === t.dataset.id);
    e &&
      K(
        async () => {
          await n.api.update(`${W("clients")}/${e.id}`, { archived: !e.archived, archivedAt: e.archived ? null : Date.now() }), ut();
        },
        e.archived ? "Client restored." : "Client archived. Find them under Archived on the Clients page.",
      );
  },
  "client-del": (t) => {
    let e = n.data.clients.find((d) => d.id === t.dataset.id);
    if (!e) return;
    let a = n.data.jobs.filter((d) => d.clientId === e.id),
      s = a.filter((d) => d.status !== "closed").length,
      i = a.filter((d) => d.status === "closed").reduce((d, p) => d + Ot(p), 0);
    if (s || i) {
      rt(
        "This client can\u2019t be deleted yet",
        `<p>${l(e.name)} ${s ? `has ${s} job${s === 1 ? "" : "s"} not finished` : ""}${s && i ? " and " : ""}${i ? `still owes ${xt(i)}` : ""}.</p><p class="sub">You can archive them instead: they disappear from your client list but nothing is lost.</p><div class="row">${e.archived ? "" : `<button class="btn pri" data-act="client-archive" data-id="${e.id}">Archive instead</button>`}<button class="btn" data-act="modal-close">Close</button></div>`,
        { noFocus: !0 },
      );
      return;
    }
    let o = n.data.sales.filter((d) => d.clientId === e.id).length,
      r = n.data.visits.filter((d) => d.clientId === e.id).length,
      u = [o ? `${o} sale${o === 1 ? "" : "s"}` : "", r ? `${r} site visit${r === 1 ? "" : "s"}` : ""].filter(Boolean).join(" and ");
    rt(
      "Delete this client?",
      `<p><b>${l(e.name)}</b> will be removed from your clients for good${u ? `, together with their <b>${u}</b>` : ""}.</p><p class="sub">Their past jobs, invoices and signed contracts are kept as records, with the client\u2019s name on them. If you might need them again, archive instead.</p><div class="row"><button class="btn danger" data-act="client-del-yes" data-id="${e.id}">Delete for good</button>${e.archived ? "" : `<button class="btn" data-act="client-archive" data-id="${e.id}">Archive instead</button>`}<button class="btn" data-act="modal-close">Keep</button></div>`,
      { noFocus: !0 },
    );
  },
  "client-del-yes": (t) =>
    K(async () => {
      let e = t.dataset.id;
      for (let a of n.data.sales.filter((s) => s.clientId === e)) await ds(a);
      for (let a of n.data.visits.filter((s) => s.clientId === e)) await ko(a);
      await n.api.del(`${W("clients")}/${e}`), ut(), (location.hash = "#/clients");
    }, "Client deleted."),
  "visit-del": (t) => {
    let e = n.data.visits.find((s) => s.id === t.dataset.id);
    if (!e) return;
    let a = e.jobId && n.data.jobs.find((s) => s.id === e.jobId);
    rt(
      "Delete this site visit?",
      `<p>The site visit for <b>${l(e.clientName)}</b>${e.what ? ` (${l(e.what)})` : ""} will be removed for good${(e.files || []).length ? ", with its photos and files" : ""}.</p>${a ? '<p class="sub">The job created from it stays.</p>' : ""}<div class="row"><button class="btn danger" data-act="visit-del-yes" data-id="${e.id}">Delete for good</button><button class="btn" data-act="modal-close">Keep</button></div>`,
      { noFocus: !0 },
    );
  },
  "visit-del-yes": (t) =>
    K(async () => {
      let e = n.data.visits.find((a) => a.id === t.dataset.id);
      e && (await ko(e)), ut();
    }, "Site visit deleted."),
  "submit:client-form": (t) =>
    K(async () => {
      let e = { name: P("cf-name"), phone: P("cf-phone"), email: P("cf-email"), address: P("cf-address"), note: P("cf-note") };
      if (t.dataset.id) {
        await n.api.update(`${W("clients")}/${t.dataset.id}`, e);
        for (let a of n.data.jobs.filter((s) => s.clientId === t.dataset.id))
          (a.clientName !== e.name || a.phone !== e.phone) && (await n.api.update(`${W("jobs")}/${a.id}`, { clientName: e.name, phone: e.phone }));
      } else await n.api.add(W("clients"), { ...e, createdAt: Date.now() });
      ut();
    }, "Client saved."),
  "remind-log": (t) => {
    n.api.update(`${W("jobs")}/${t.dataset.id}`, { lastReminder: Date.now() }).catch(() => {}), window.open(t.getAttribute("href"), "_blank", "noopener");
  },
  "pay-new": (t) => {
    let e = n.data.jobs.find((a) => a.id === t.dataset.id);
    rt(
      "Payment from " + e.clientName,
      `<form id="pay-form" class="stack" data-id="${e.id}"><p class="meta">Balance: ${xt(Ot(e))}</p>${q("py-amt", "Amount received (\u20AC)", R("py-amt", Ot(e), 'inputmode="decimal" required'))}${q("py-note", "Note (optional)", R("py-note", "", 'placeholder="e.g. Bank transfer"'))}<button class="btn pri" type="submit">Save payment</button></form>`,
    );
  },
  "submit:pay-form": (t) =>
    K(async () => {
      let e = n.data.jobs.find((s) => s.id === t.dataset.id),
        a = kt(P("py-amt"));
      if (a <= 0) throw new Error("Enter the amount received.");
      await n.api.update(`${W("jobs")}/${e.id}`, {
        paid: (Number(e.paid) || 0) + a,
        payments: [...(e.payments || []), { amount: a, at: Date.now(), note: P("py-note") }],
      }),
        ut();
    }, "Payment saved."),
  "submit:settings-form": () =>
    K(async () => {
      await n.api.update(`companies/${n.cid}`, {
        invoice: Na("si"),
        bank: { bankName: P("st-bank"), iban: P("st-iban"), signName: P("st-sign") },
        teams: P("st-teams")
          .split(
            `
`,
          )
          .map((t) => t.trim())
          .filter(Boolean),
        jobTypes: cs(document.getElementById("st-types").value),
      });
    }, "Settings saved."),
};
var xn = {};
Gt(xn, { actions: () => kn, screens: () => Gd });
var le = (t) => n.data.items.find((e) => e.id === t),
  ge = (t) => (t && t.kind === "bulk" ? " " + (t.unit || "pcs") : ""),
  de = (t) =>
    String(t || "")
      .trim()
      .toUpperCase();
function Od() {
  let t = n.ui.storeTab || "out",
    e = Qa(),
    a = Pe(),
    s = [
      ["out", `Stock out (${e.length})`],
      ["in", "Stock in"],
      ["stock", "Stock"],
      ["order", `To order (${a.length})`],
      ["take", "Stock take"],
      ["products", "Products"],
    ];
  return `<h1>Store</h1>
  <p class="sub">${n.profile?.role === "store" ? "Scan items in when they arrive and out when they leave for a job." : "What\u2019s in stock, what\u2019s kept for jobs and what to order. The store keeper has this as their own app."}</p>
  ${Rt("storeTab", s, t)}
  ${{ out: Pd, in: Ld, stock: Rd, order: Ud, take: zd, products: Wd }[t]()}`;
}
function Pd() {
  let t = Qa().sort((s, i) => (s.date || "").localeCompare(i.date || "")),
    e = n.data.jobs
      .filter((s) => s.delivered)
      .sort((s, i) => (i.delivered.at || 0) - (s.delivered.at || 0))
      .slice(0, 8),
    a = ht();
  return `<p class="sub">Each job\u2019s materials are kept aside from the moment the job is created. On the day, scan every item out: each serial number is linked to the client.</p>
  <div class="list">${t.map((s) => `<div class="item ${s.date <= a ? "hl" : ""}"><div class="between"><div><div class="name">${l(s.clientName)}</div><div class="meta">${s.date === a ? "Today \xB7 " : ""}${l(Ct(s.date))} \xB7 ${l(s.team)} \xB7 ${l(s.address)}</div><div class="meta">${s.stock.map((i) => `${i.q} \xD7 ${l(le(i.id)?.name || "item")}`).join(", ")}</div></div><button class="btn pri" data-act="scanout" data-id="${s.id}">Scan out</button></div></div>`).join("") || bt("No deliveries waiting.")}</div>
  ${e.length ? `<h2>Recently delivered</h2><div class="list">${e.map((s) => `<div class="item"><div class="between"><div><div class="name">${l(s.clientName)}</div><div class="meta">${(s.delivered.serials || []).map((i) => `<span class="chip">${l(i)}</span>`).join("") || "No serial numbers"}</div></div>${lt("Delivered", "ok")}</div></div>`).join("")}</div>` : ""}`;
}
function Ld() {
  let t = le(n.ui.inItem) || n.data.items[0];
  return t
    ? ((n.ui.inItem = t.id),
      `<p class="sub">Appliances are scanned one by one, each by its own serial barcode. For fixings like hinges, scan or pick the product and type how many.</p>
  ${q(
    "in-item",
    "Product",
    Dt(
      "in-item",
      n.data.items.map((e) => [e.id, e.name]),
      t.id,
    ),
  )}
  ${t.kind === "unit" ? `<div class="field"><span>Scan each unit\u2019s barcode</span><div class="scanrow"><input id="in-code" placeholder="Scan or type, then Enter" autocomplete="off" data-enter="in-add"><button class="btn pri" data-act="in-add">Add</button>${ps("in-code", "in-add")}</div></div>` : `<div class="field"><span>How many ${l(t.unit || "pcs")} arrived</span><div class="scanrow"><input id="in-qty" type="number" min="1" inputmode="numeric" placeholder="e.g. 50" data-enter="in-bulk"><button class="btn pri" data-act="in-bulk">Add to stock</button></div></div>`}
  ${(n.ui.storeLog || []).length ? `<div class="item">${n.ui.storeLog.map((e) => `<p class="${e.bad ? "msg-bad" : "msg-ok"}">${e.bad ? "\u2715" : "\u2713"} ${l(e.t)}</p>`).join("")}</div>` : ""}
  <p class="meta">${l(t.name)}: ${t.kind === "unit" ? (t.serials || []).length : t.onHand || 0}${ge(t)} in the store now.</p>`)
    : bt("Add your products first in the Products tab.");
}
function Rd() {
  let t = Ta(),
    e = n.ui.stockFilter || "all",
    a = (i) => t[i.id].available > 0,
    s = n.data.items.filter((i) => e === "all" || (e === "yes" ? a(i) : !a(i))).sort((i, o) => i.name.localeCompare(o.name));
  return `<label class="field" for="st-q"><span>Type or scan a serial number to see where it went</span><div class="scanrow"><input id="st-q" data-on="serial-q" value="${l(n.ui.serialQ || "")}" placeholder="e.g. SK-0409" autocomplete="off">${ps("st-q", "serial-find")}</div></label>
  <p class="sub" role="status">${Do(n.ui.serialQ)}</p>
  ${Rt(
    "stockFilter",
    [
      ["all", `All (${n.data.items.length})`],
      ["yes", `Available (${n.data.items.filter(a).length})`],
      ["no", `Not available (${n.data.items.filter((i) => !a(i)).length})`],
    ],
    e,
  )}
  <div class="tblwrap"><table class="tbl"><thead><tr><th>Product</th><th>In store</th><th class="hide-sm">For jobs</th><th>Available</th></tr></thead><tbody>${
    s
      .map((i) => {
        let o = t[i.id].available;
        return `<tr><td><b>${l(i.name)}</b><div class="meta">${l(i.desc || "")}${i.kind === "unit" ? " \xB7 serial numbers" : ""}</div></td><td>${t[i.id].inStore}${ge(i)}</td><td class="hide-sm">${t[i.id].forJobs || ""}</td><td>${lt(o < 0 ? "Short " + -o : String(o), o <= 0 ? "bad" : t[i.id].low ? "warn" : "ok")}</td></tr>`;
      })
      .join("") || '<tr><td colspan="4" class="meta">Nothing here.</td></tr>'
  }</tbody></table></div>`;
}
function Do(t) {
  if (((t = de(t)), !t)) return "";
  let e = n.data.items.find((a) => (a.serials || []).map(de).includes(t));
  if (e) return `${l(t)} \xB7 ${l(e.name)} \xB7 in the store`;
  for (let a of n.data.items) {
    let s = (a.out || []).find((i) => de(i.serial) === t);
    if (s) return `${l(t)} \xB7 ${l(a.name)} \xB7 went to ${l(s.client)} on ${l(new Date(s.at).toLocaleDateString("en-GB"))}`;
  }
  return t.length >= 3 ? `${l(t)} isn\u2019t in the store and hasn\u2019t gone out.` : "";
}
function Ud() {
  let t = Ta(),
    e = Qa().sort((o, r) => (o.date || "").localeCompare(r.date || "")),
    a = Pe(),
    s = a
      .map((o) => {
        let r = t[o.id].inStore,
          u = e
            .filter((d) => d.stock.some((p) => p.id === o.id))
            .map((d) => {
              let p = d.stock.filter((c) => c.id === o.id).reduce((c, y) => c + y.q, 0),
                m = Math.max(0, Math.min(p, r));
              return (r -= m), { j: d, q: p, short: p - m };
            });
        return `<div class="item"><div class="between"><div class="name">${l(o.name)}</div>${lt("Order " + (t[o.id].forJobs - t[o.id].inStore) + ge(o), "bad")}</div><div class="meta">Needed for jobs ${t[o.id].forJobs}${ge(o)} \xB7 in the store ${t[o.id].inStore}${ge(o)}</div>${u.map((d) => `<div class="between subrow"><span>${l(Ct(d.j.date))} \xB7 <b>${l(d.j.clientName)}</b> <span class="meta">needs ${d.q}</span></span>${d.short ? lt("Short " + d.short, "warn") : lt("Covered", "ok")}</div>`).join("")}</div>`;
      })
      .join(""),
    i = n.data.items.filter((o) => t[o.id].low && !a.includes(o));
  return (
    (a.length
      ? '<div class="alert"><b>Order these to cover every job booked.</b></div>'
      : '<p class="sub">Nothing to order: the store has everything the booked jobs need.</p>') +
    `<div class="list">${s}</div>` +
    (i.length
      ? `<div class="item"><div class="name">Also running low</div><div class="meta">Enough for the jobs booked, but at or below the warning level.</div>${i.map((o) => `<div class="between subrow"><span>${l(o.name)}</span>${lt(t[o.id].available + ge(o) + " available \xB7 warn at " + o.warn, "warn")}</div>`).join("")}</div>`
      : "")
  );
}
function zd() {
  let t = le(n.ui.takeItem) || n.data.items[0];
  if (!t) return bt("Add your products first in the Products tab.");
  n.ui.takeItem = t.id;
  let e = n.ui.takeSeen || [];
  if (t.kind === "bulk")
    return `<p class="sub">Count what\u2019s on the shelf and type the number. The store\u2019s figure is corrected to match.</p>
    ${q(
      "take-item",
      "Product",
      Dt(
        "take-item",
        n.data.items.map((o) => [o.id, o.name]),
        t.id,
      ),
    )}
    <p class="meta">The app says: ${t.onHand || 0}${ge(t)}</p>
    <div class="scanrow"><input id="take-qty" type="number" min="0" inputmode="numeric" placeholder="Counted on the shelf"><button class="btn pri" data-act="take-bulk">Save count</button></div>`;
  let a = (t.serials || []).map(de),
    s = a.filter((o) => !e.includes(o)),
    i = e.filter((o) => !a.includes(o));
  return `<p class="sub">Scan every unit of this product on the shelf. Then you\u2019ll see what\u2019s missing and what\u2019s on the shelf but not in the app.</p>
  ${q(
    "take-item",
    "Product",
    Dt(
      "take-item",
      n.data.items.map((o) => [o.id, o.name]),
      t.id,
    ),
  )}
  <div class="scanrow"><input id="take-code" placeholder="Scan or type, then Enter" autocomplete="off" data-enter="take-add"><button class="btn" data-act="take-add">Add</button>${ps("take-code", "take-add")}</div>
  <p class="meta">Scanned ${e.length} of ${a.length} expected.</p>
  <div class="grid2"><div class="item"><b>Missing (${s.length})</b><div>${s.map((o) => `<span class="chip bad">${l(o)}</span>`).join("") || '<span class="meta">None</span>'}</div></div>
  <div class="item"><b>On the shelf, not in the app (${i.length})</b><div>${i.map((o) => `<span class="chip">${l(o)}</span>`).join("") || '<span class="meta">None</span>'}</div></div></div>
  <div class="row"><button class="btn pri" data-act="take-apply" ${e.length ? "" : "disabled"}>Correct the store to match what I scanned</button><button class="btn" data-act="take-clear">Start again</button></div>`;
}
function Wd() {
  return St()
    ? `<div class="head"><p class="sub">Products the store keeps. Items with serial numbers are scanned one by one; bulk items are counted.</p><button class="btn pri" data-act="item-new">New product</button></div>
  <div class="list">${
    [...n.data.items]
      .sort((t, e) => t.name.localeCompare(e.name))
      .map(
        (t) =>
          `<div class="item"><div class="between"><div><div class="name">${l(t.name)}</div><div class="meta">${l(t.desc || "")} \xB7 ${t.kind === "unit" ? "serial numbers" : "counted in " + l(t.unit || "pcs")}${t.warn !== "" && t.warn != null ? " \xB7 warn at " + l(t.warn) : ""}</div></div><button class="btn small" data-act="item-edit" data-id="${t.id}">Edit</button></div></div>`,
      )
      .join("") || bt("No products yet.")
  }</div>`
    : `<div class="list">${n.data.items.map((t) => `<div class="item"><div class="name">${l(t.name)}</div><div class="meta">${l(t.desc || "")} \xB7 ${t.kind === "unit" ? "serial numbers" : "counted in " + l(t.unit || "pcs")}</div></div>`).join("")}</div>`;
}
function To(t = {}) {
  return `<form id="item-form" class="stack" data-id="${l(t.id || "")}">
    ${q("it-name", "Product name", R("it-name", t.name, "required"))}
    ${q("it-desc", "Details (size, colour, shelf)", R("it-desc", t.desc))}
    <div class="grid2">${q(
      "it-kind",
      "How it\u2019s tracked",
      Dt(
        "it-kind",
        [
          ["unit", "One by one, by serial number"],
          ["bulk", "Counted (screws, hinges\u2026)"],
        ],
        t.kind || "unit",
        t.id ? "disabled" : "",
      ),
    )}${q("it-unit", "Counted in (bulk only)", R("it-unit", t.unit || "pcs"))}</div>
    ${q("it-warn", "Warn me when available stock drops to", R("it-warn", t.warn ?? "", 'type="number" min="0" inputmode="numeric"'))}
    <button class="btn pri" type="submit">Save product</button></form>`;
}
var Hd = () => "BarcodeDetector" in window && navigator.mediaDevices?.getUserMedia,
  ps = (t, e) => (Hd() ? `<button class="btn" type="button" data-act="cam" data-target="${t}" data-then="${e}">Camera</button>` : ""),
  la = null;
async function Vd(t, e) {
  rt(
    "Point the camera at the barcode",
    '<video id="cam-v" playsinline muted style="width:100%;border-radius:12px;background:#000"></video><p class="note">It fills in the code as soon as it reads it.</p>',
    { noFocus: !0 },
  );
  try {
    la = await navigator.mediaDevices.getUserMedia({ video: { facingMode: "environment" } });
    let a = document.getElementById("cam-v");
    (a.srcObject = la), await a.play();
    let s = new window.BarcodeDetector(),
      i = async () => {
        if (!la || document.getElementById("modal").hidden) return $n();
        try {
          let o = await s.detect(a);
          if (o.length) {
            let r = o[0].rawValue;
            $n(), ut();
            let u = document.getElementById(t);
            u && ((u.value = r), u.dispatchEvent(new Event("input", { bubbles: !0 }))), kn[e] && kn[e]();
            return;
          }
        } catch {}
        requestAnimationFrame(i);
      };
    i();
  } catch {
    $n(), qt("<p>The camera couldn\u2019t start. Allow camera access in your browser, or type the code instead.</p>");
  }
}
function $n() {
  la && (la.getTracks().forEach((t) => t.stop()), (la = null));
}
function Co() {
  let t = n.ui.scan,
    e = n.data.jobs.find((i) => i.id === t.jobId),
    a = e.stock
      .map((i) => {
        let o = le(i.id);
        if (!o) return "";
        if (o.kind === "bulk") return `<div class="between scanline"><span>${l(o.name)}</span>${lt(i.q + ge(o) + " going out", "ok")}</div>`;
        let r = t.picked.filter((u) => u.id === i.id);
        return `<div class="scanline"><div class="between"><span>${l(o.name)}</span>${lt(r.length + " of " + i.q + " scanned", r.length >= i.q ? "ok" : "warn")}</div>${r.map((u) => `<span class="chip">${l(u.serial)}</span>`).join("")}</div>`;
      })
      .join(""),
    s = e.stock.every((i) => le(i.id)?.kind !== "unit" || t.picked.filter((o) => o.id === i.id).length >= i.q);
  qt(`<p class="sub">${l(e.team)} \xB7 ${l(e.address)}</p>
    <div class="scanrow"><input id="sc-code" placeholder="Scan or type, then Enter" autocomplete="off" data-enter="sc-add" aria-label="Barcode"><button class="btn" data-act="sc-add">Add</button>${ps("sc-code", "sc-add")}</div>
    ${t.msg ? `<p class="${t.bad ? "msg-bad" : "msg-ok"}">${l(t.msg)}</p>` : ""}${a}
    <button class="btn pri" data-act="sc-done" ${s ? "" : "disabled"}>Delivered</button>${s ? "" : '<p class="note">Scan every unit to finish.</p>'}`),
    setTimeout(() => document.getElementById("sc-code")?.focus(), 20);
}
var Gd = { store: { render: Od } },
  kn = {
    scanout: (t) => {
      (n.ui.scan = { jobId: t.dataset.id, picked: [], msg: "" }),
        rt("Stock out: " + n.data.jobs.find((e) => e.id === t.dataset.id).clientName, "", { noFocus: !0 }),
        Co();
    },
    "sc-add": () => {
      let t = n.ui.scan,
        e = n.data.jobs.find((r) => r.id === t.jobId),
        a = de(document.getElementById("sc-code")?.value);
      if (!a) return;
      let s = (r, u) => {
          (t.msg = r), (t.bad = u), Co();
        },
        i = n.data.items.find((r) => r.kind === "unit" && (r.serials || []).map(de).includes(a));
      if (!i) {
        let r = n.data.items.flatMap((u) => (u.out || []).map((d) => ({ ...d, x: u }))).find((u) => de(u.serial) === a);
        return s(r ? `${a} already went to ${r.client}.` : `${a} isn\u2019t in the store.`, !0);
      }
      if (t.picked.some((r) => r.serial === a)) return s(`${a} is already scanned.`, !0);
      let o = e.stock.find((r) => r.id === i.id);
      if (!o) return s(`${a} is a ${i.name}, which isn\u2019t on this job.`, !0);
      if (t.picked.filter((r) => r.id === i.id).length >= o.q) return s(`All the ${i.name} for this job are scanned.`, !0);
      t.picked.push({ id: i.id, serial: a }), s(`${a} added.`);
    },
    "sc-done": () =>
      K(async () => {
        let t = n.ui.scan,
          e = n.data.jobs.find((s) => s.id === t.jobId),
          a = [];
        for (let s of e.stock) {
          let i = le(s.id);
          if (i)
            if (i.kind === "unit") {
              let o = t.picked.filter((r) => r.id === i.id).map((r) => r.serial);
              a.push({
                type: "update",
                path: `${W("items")}/${i.id}`,
                data: {
                  serials: (i.serials || []).filter((r) => !o.includes(de(r))),
                  out: [...(i.out || []), ...o.map((r) => ({ serial: r, jobId: e.id, client: e.clientName, at: Date.now() }))],
                },
              });
            } else a.push({ type: "update", path: `${W("items")}/${i.id}`, data: { onHand: (i.onHand || 0) - s.q } });
        }
        a.push({
          type: "update",
          path: `${W("jobs")}/${e.id}`,
          data: { delivered: { at: Date.now(), by: n.user.uid, serials: t.picked.map((s) => s.serial) } },
        }),
          await n.api.batch(a),
          (n.ui.scan = null),
          ut();
      }, "Delivered. The store is updated."),
    "change:in-item": (t) => {
      (n.ui.inItem = t.value), (n.ui.storeLog = []), st();
    },
    "in-add": () => {
      let t = le(n.ui.inItem),
        e = de(document.getElementById("in-code")?.value);
      if (e) {
        if (((n.ui.storeLog = n.ui.storeLog || []), n.data.items.some((a) => (a.serials || []).map(de).includes(e)))) {
          n.ui.storeLog.unshift({ t: `${e} is already in the store.`, bad: !0 }), st();
          return;
        }
        K(async () => {
          await n.api.update(`${W("items")}/${t.id}`, { serials: [...(t.serials || []), e] }), n.ui.storeLog.unshift({ t: `${e} \xB7 ${t.name} added` });
        });
      }
    },
    "in-bulk": () => {
      let t = le(n.ui.inItem),
        e = Math.round(kt(document.getElementById("in-qty")?.value));
      if (e <= 0) return _t("Type how many arrived.", !0);
      (n.ui.storeLog = n.ui.storeLog || []),
        K(async () => {
          await n.api.update(`${W("items")}/${t.id}`, { onHand: (t.onHand || 0) + e }), n.ui.storeLog.unshift({ t: `${e}${ge(t)} \xB7 ${t.name} added` });
        });
    },
    "input:serial-q": (t) => {
      n.ui.serialQ = t.value;
      let e = t.closest(".screen")?.querySelector("[role=status]");
      e && (e.innerHTML = Do(t.value));
    },
    "serial-find": () => st(),
    cam: (t) => Vd(t.dataset.target, t.dataset.then),
    "change:take-item": (t) => {
      (n.ui.takeItem = t.value), (n.ui.takeSeen = []), st();
    },
    "take-add": () => {
      let t = de(document.getElementById("take-code")?.value);
      t && ((n.ui.takeSeen = [...new Set([...(n.ui.takeSeen || []), t])]), st());
    },
    "take-clear": () => {
      (n.ui.takeSeen = []), st();
    },
    "take-apply": () =>
      K(async () => {
        let t = le(n.ui.takeItem);
        await n.api.update(`${W("items")}/${t.id}`, { serials: n.ui.takeSeen, lastTake: Date.now() }), (n.ui.takeSeen = []);
      }, "Stock corrected to match the shelf."),
    "take-bulk": () => {
      let t = le(n.ui.takeItem),
        e = Math.round(kt(document.getElementById("take-qty")?.value));
      if (document.getElementById("take-qty")?.value === "") return _t("Type the number counted.", !0);
      K(() => n.api.update(`${W("items")}/${t.id}`, { onHand: e, lastTake: Date.now() }), "Count saved.");
    },
    "item-new": () => rt("New product", To()),
    "item-edit": (t) => rt("Edit product", To(le(t.dataset.id))),
    "submit:item-form": (t) =>
      K(async () => {
        let e = { name: P("it-name"), desc: P("it-desc"), unit: P("it-unit") || "pcs", warn: P("it-warn") === "" ? "" : Math.round(kt(P("it-warn"))) };
        t.dataset.id
          ? await n.api.update(`${W("items")}/${t.dataset.id}`, e)
          : await n.api.add(W("items"), { ...e, kind: P("it-kind"), serials: [], out: [], onHand: 0, createdAt: Date.now() }),
          ut();
      }, "Product saved."),
  };
var Sn = {};
Gt(Sn, { actions: () => Qd, screens: () => Jd });
function Yd(t) {
  let e = ht();
  return t === e ? "Today" : t === Et(e, 1) ? "Tomorrow" : t < e ? "Overdue" : "";
}
function Kd(t) {
  let e = t.boxes && t.boxes.length ? t.boxes : ["Photos"],
    a = oe(t),
    s = [t.materials, ...(t.stock || []).map((o) => `${o.q} \xD7 ${o.name || "item from the store"}`)].filter(Boolean).join(`
`),
    i = Yd(t.date);
  return `<article class="jobcard ${t.date <= ht() ? "today" : ""}">
    <div class="between"><b class="brand-t">${i ? l(i) + " \xB7 " : ""}${l(Ct(t.date))}</b>${lt("To do", "warn")}</div>
    <div class="name big">${l(t.clientName)}</div>
    <div class="addr"><span>${l(t.address)}</span><a class="btn pri small" href="${aa(t.address)}" target="_blank" rel="noopener">Directions</a></div>
    ${t.phone ? `<div class="row"><a class="btn small" href="tel:${l(String(t.phone).replace(/\s/g, ""))}">Call the client</a></div>` : ""}
    <div class="blk"><b>Work to do</b><p>${l(t.what)}</p></div>
    ${s ? `<div class="blk"><b>Materials</b><p>${l(s)}</p></div>` : ""}
    ${t.note ? `<div class="blk"><b>Note from the office</b><p>${l(t.note)}</p></div>` : ""}
    ${e
      .map((o, r) => {
        let u = (t.photos || {})[r] || [];
        return `<div class="box"><div class="box-head"><span>${l(o)}${u.length ? ` (${u.length})` : ""}</span><label class="btn small" for="ph-${t.id}-${r}">Take photo</label><input id="ph-${t.id}-${r}" type="file" accept="image/*" capture="environment" multiple hidden data-on="team-photo" data-job="${t.id}" data-box="${r}"></div>${u.length ? `<div class="thumbs">${u.map((d, p) => `<span class="thumbwrap"><img class="thumb" src="${l(d.url)}" alt="${l(o)} photo ${p + 1}"><button class="x" data-act="team-photo-del" data-job="${t.id}" data-box="${r}" data-k="${p}" aria-label="Remove photo">\xD7</button></span>`).join("")}</div>` : ""}</div>`;
      })
      .join("")}
    ${is(t)}
    <button class="btn pri wide" data-act="team-done" data-id="${t.id}" ${a ? "" : "disabled"}>Job done (${a} photo${a === 1 ? "" : "s"})</button>
    ${a ? "" : '<p class="note">Add at least one photo to finish.</p>'}
  </article>`;
}
function Zd() {
  let t = n.ui.teamTab || "todo",
    e = n.data.jobs.filter((s) => s.status === "todo").sort((s, i) => (s.date || "").localeCompare(i.date || "")),
    a = n.data.jobs
      .filter((s) => s.status !== "todo")
      .sort((s, i) => (i.doneAt || 0) - (s.doneAt || 0))
      .slice(0, 15);
  return `<h1>${l(n.profile?.team || "My jobs")}</h1>
  ${Rt(
    "teamTab",
    [
      ["todo", `My jobs (${e.length})`],
      ["done", `Done (${a.length})`],
    ],
    t,
  )}
  ${t === "todo" ? e.map(Kd).join("") || bt("No jobs for your team right now.") : `<div class="list">${a.map((s) => `<div class="item"><div class="between"><div><div class="name">${l(s.clientName)}</div><div class="meta">${l(Ct(s.date))} \xB7 ${oe(s)} photos sent</div></div>${s.status === "closed" ? lt("Checked by the office", "ok") : lt("Sent to the office", "info")}</div>${s.status === "done" ? is(s) : ""}</div>`).join("") || bt("Nothing finished yet.")}</div>`}`;
}
var Jd = { myjobs: { render: Zd } },
  Qd = {
    "change:team-photo": (t) => {
      let e = [...(t.files || [])];
      if (!e.length) return;
      let a = n.data.jobs.find((i) => i.id === t.dataset.job),
        s = t.dataset.box;
      K(
        async () => {
          let i = [];
          for (let r of e) {
            let u = await ae(r),
              d = await n.api.upload(`companies/${n.cid}/jobs/${a.id}/${s}-${Date.now()}-${Ut()}.jpg`, u);
            i.push({ url: d.url, path: d.path, at: Date.now() });
          }
          let o = { ...(a.photos || {}) };
          (o[s] = [...(o[s] || []), ...i]), await n.api.update(`${W("jobs")}/${a.id}`, { photos: o });
        },
        e.length === 1 ? "Photo added." : e.length + " photos added.",
      );
    },
    "team-photo-del": (t) => {
      let e = n.data.jobs.find((u) => u.id === t.dataset.job),
        a = t.dataset.box,
        s = Number(t.dataset.k),
        i = { ...(e.photos || {}) },
        o = [...(i[a] || [])],
        [r] = o.splice(s, 1);
      (i[a] = o),
        K(async () => {
          await n.api.update(`${W("jobs")}/${e.id}`, { photos: i }), r?.path && n.api.removeFile(r.path);
        }, "Photo removed.");
    },
    "team-done": (t) => {
      let e = n.data.jobs.find((a) => a.id === t.dataset.id);
      rt(
        "Job done?",
        `<p class="sub">The ${oe(e)} photo${oe(e) === 1 ? "" : "s"} for ${l(e.clientName)} go to the office, and the office gets an alert.</p><div class="row"><button class="btn pri" data-act="team-done-yes" data-id="${e.id}">Yes, job done</button><button class="btn" data-act="modal-close">Not yet</button></div>`,
        { noFocus: !0 },
      );
    },
    "team-done-yes": (t) =>
      K(async () => {
        await n.api.update(`${W("jobs")}/${t.dataset.id}`, { status: "done", doneAt: Date.now() }), ut();
      }, "Sent to the office. Well done!"),
  };
var _n = {};
Gt(_n, { actions: () => sl, screens: () => al });
var hs = (t) => (t || "").slice(0, 7),
  pe = [],
  Xd =
    '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.5"/></svg>';
function No() {
  let t = pe.length;
  return `${t ? `<div class="sl-pics">${pe.map((e, a) => `<div class="sl-pic">${e.url ? `<img src="${e.url}" alt="Photo ${a + 1}">` : `<span class="sl-doc">${l((e.file.name.split(".").pop() || "file").toUpperCase())}<small>${l(e.file.name)}</small></span>`}<button type="button" class="sl-del" data-act="sl-pic-del" data-i="${a}" aria-label="Remove ${l(e.file.name)}">\xD7</button></div>`).join("")}</div>` : ""}
    <p class="note">${t ? `${t} added. Keep adding as many as you need.` : "Take as many photos as you need, one after another, or add files from the phone."}</p>`;
}
function An(t) {
  for (let a of t) {
    let s = a.type.startsWith("image/"),
      i = s && /^image\.\w+$/i.test(a.name || "image.jpg") ? new File([a], `Photo ${pe.filter((o) => o.url).length + 1}.jpg`, { type: a.type }) : a;
    pe.push({ file: i, url: s ? URL.createObjectURL(i) : "" });
  }
  let e = document.getElementById("sl-strip");
  e && (e.innerHTML = No());
}
var Io = (t) => new Date(t + "-15T12:00").toLocaleDateString("en-GB", { month: "long", year: "numeric" });
function tl() {
  let t = Bt() === "sales",
    e = n.ui.salesMonth || hs(ht()),
    a = n.data.sales.filter((u) => hs(u.date) === e);
  t && (a = a.filter((u) => u.salesUid === n.user.uid)), a.sort((u, d) => (d.date || "").localeCompare(u.date || ""));
  let s = [...new Set([hs(ht()), ...n.data.sales.map((u) => hs(u.date))])].filter(Boolean).sort().reverse().slice(0, 12),
    i = a.reduce((u, d) => u + (Number(d.amount) || 0), 0),
    o = n.data.users.find((u) => u.id === n.user.uid),
    r = (t && Number(n.company?.targets?.[n.user.uid] ?? o?.target)) || 0;
  return `<div class="head"><h1>${t ? "My sales" : "Sales"}</h1><button class="btn pri" data-act="sale-new">Log a sale</button></div>
  <p class="sub">${t ? "Log each sale with its documents. The office sees it straight away." : "Sales logged by your salespeople, with their documents."}</p>
  ${Rt(
    "salesMonth",
    s.map((u) => [u, Io(u)]),
    e,
  )}
  <div class="stats ${r ? "" : "one"}"><div class="stat"><span>Sold in ${l(Io(e))}</span><b>${xt(i)}</b></div>${r ? `<div class="stat"><span>Target</span><b>${xt(r)}</b><div class="bar"><i style="width:${Math.min(100, Math.round((i / r) * 100))}%"></i></div><small class="meta">${Math.round((i / r) * 100)}% of target</small></div>` : ""}</div>
  <div class="list">${a.map((u) => `<div class="item"><div class="between"><div><div class="name">${l(u.clientName)}</div><div class="meta">${l(Ct(u.date))} \xB7 ${l(u.what || "")}${t ? "" : " \xB7 " + l(u.salesName || Ja(u.salesUid))}</div>${u.note ? `<div class="meta">${l(u.note)}</div>` : ""}</div><span class="money">${xt(u.amount)}</span></div>${tn(u)}${(u.docs || []).length ? `<div class="row">${u.docs.map((d) => `<a class="filechip" href="${l(d.url)}" target="_blank" rel="noopener">${l(d.name)}</a>`).join("")}</div>` : ""}${ls("sale-del", u.id, "Delete sale")}</div>`).join("") || bt("No sales logged for this month.")}</div>`;
}
function el() {
  return `<form id="sale-form" class="stack">
    <div class="grid2">${q("sl-name", "Client name", R("sl-name", "", "required"))}${q("sl-phone", "Phone", R("sl-phone", "", 'inputmode="tel"'))}</div>
    ${q("sl-address", "Address", R("sl-address"))}
    <div class="grid2">${q("sl-what", "What was sold", R("sl-what", "", 'required placeholder="e.g. Full kitchen"'))}${q("sl-amount", "Sale amount (\u20AC)", R("sl-amount", "", 'inputmode="decimal" required'))}</div>
    ${Ks()}
    ${q("sl-date", "Date of sale", R("sl-date", ht(), 'type="date" required'))}
    <div class="field"><span>Photos and documents (contract, quote, drawings, ID copy\u2026)</span>
      <div class="row"><label class="btn sl-cam">${Xd} Take a photo<input id="sl-cam" type="file" accept="image/*" capture="environment" hidden></label><label class="btn">Add photos or files<input id="sl-docs" type="file" multiple accept="image/*,application/pdf,.doc,.docx,.xls,.xlsx" hidden></label></div>
      <div id="sl-strip">${No()}</div></div>
    ${q("sl-note", "Notes for the office", Tt("sl-note", "", 2))}
    <label class="check"><input type="checkbox" id="sl-visit" checked> Add a site visit for this client</label>
    <button class="btn pri" type="submit">Save sale</button></form>`;
}
var al = { sales: { render: tl } },
  sl = {
    "sale-new": () => {
      pe.forEach((t) => t.url && URL.revokeObjectURL(t.url)), (pe = []), rt("Log a sale", el());
    },
    "sale-del": (t) => {
      let e = n.data.sales.find((i) => i.id === t.dataset.id);
      if (!e) return;
      let a = n.data.contracts.find((i) => i.saleId === e.id),
        s = a
          ? a.status === "signed"
            ? '<p class="sub">The signed contract stays on the client\u2019s record as a legal record.</p>'
            : a.status === "cancelled"
              ? ""
              : '<p class="sub">Its contract isn\u2019t signed yet, so it will be cancelled and any signing link will stop working.</p>'
          : "";
      rt(
        "Delete this sale?",
        `<p>The sale for <b>${l(e.clientName)}</b> (${l(e.what || "")}, ${xt(e.amount)}) will be removed for good${(e.docs || []).length ? ", with its photos and documents" : ""}.</p>${s}<div class="row"><button class="btn danger" data-act="sale-del-yes" data-id="${e.id}">Delete for good</button><button class="btn" data-act="modal-close">Keep</button></div>`,
        { noFocus: !0 },
      );
    },
    "sale-del-yes": (t) =>
      K(async () => {
        let e = n.data.sales.find((a) => a.id === t.dataset.id);
        e && (await ds(e)), ut();
      }, "Sale deleted."),
    "sl-pic-del": (t) => {
      let e = pe.splice(Number(t.dataset.i), 1)[0];
      e?.url && URL.revokeObjectURL(e.url), An([]);
    },
    "change:sl-cam": (t) => {
      An([...(t.files || [])]), (t.value = "");
    },
    "change:sl-docs": (t) => {
      An([...(t.files || [])]), (t.value = "");
    },
    "submit:sale-form": () =>
      K(async () => {
        let t = {
          clientName: P("sl-name"),
          phone: P("sl-phone"),
          address: P("sl-address"),
          what: P("sl-what"),
          amount: kt(P("sl-amount")),
          date: P("sl-date"),
          note: P("sl-note"),
        };
        if (t.amount <= 0) throw new Error("Enter the sale amount.");
        let e = Zs();
        t.clientId = await De({ name: t.clientName, phone: t.phone, address: t.address });
        let a = n.api.newId(W("sales")),
          s = pe.map((u) => u.file),
          i = document.querySelector("#sale-form button[type=submit]"),
          o = [];
        try {
          for (let u = 0; u < s.length; u++)
            i && (i.textContent = `Saving photos and files ${u + 1} of ${s.length}\u2026`), o.push(...(await us([s[u]], `companies/${n.cid}/sales/${a}`)));
        } finally {
          i && (i.textContent = "Save sale");
        }
        let r = n.data.users.find((u) => u.id === n.user.uid);
        await n.api.set(
          `${W("sales")}/${a}`,
          { ...t, ...(e || {}), docs: o, salesUid: n.user.uid, salesName: r?.name || n.profile?.name || "", createdAt: Date.now() },
          !1,
        ),
          Ft("sl-visit") &&
            (await n.api.add(W("visits"), {
              clientId: t.clientId,
              clientName: t.clientName,
              phone: t.phone,
              address: t.address,
              what: t.what,
              date: "",
              status: "pending",
              note: "",
              files: [],
              saleId: a,
              createdAt: Date.now(),
              createdBy: n.user.uid,
            })),
          pe.forEach((u) => u.url && URL.revokeObjectURL(u.url)),
          (pe = []),
          ut(),
          e && (await Js(a, t, e));
      }, "Sale saved. The office can see it now."),
  };
var Cn = {};
Gt(Cn, { actions: () => ol, screens: () => il, targetOf: () => Tn });
var Ie = (t) => (typeof t == "number" ? new Date(t).toISOString() : t || "").slice(0, 7),
  Eo = (t) => new Date(t + "-15T12:00").toLocaleDateString("en-GB", { month: "long", year: "numeric" }),
  Tn = (t) => Number(n.company?.targets?.[t] ?? n.data.users.find((e) => e.id === t)?.target ?? 0) || 0;
function nl() {
  let t = n.ui.repMonth || Ie(ht()),
    e = [...new Set([Ie(ht()), ...n.data.sales.map((c) => Ie(c.date)), ...n.data.jobs.map((c) => Ie(c.date))])].filter(Boolean).sort().reverse().slice(0, 12),
    a = n.data.sales.filter((c) => Ie(c.date) === t),
    i = n.data.users
      .filter((c) => c.role === "sales" || a.some((y) => y.salesUid === c.id))
      .map((c) => {
        let y = a.filter((v) => v.salesUid === c.id).reduce((v, g) => v + (Number(g.amount) || 0), 0),
          f = Tn(c.id);
        return { u: c, sold: y, t: f, pct: f ? Math.round((y / f) * 100) : null, count: a.filter((v) => v.salesUid === c.id).length };
      })
      .sort((c, y) => y.sold - c.sold),
    o = a.reduce((c, y) => c + (Number(y.amount) || 0), 0),
    r = n.data.jobs.filter((c) => c.status === "closed" && Ie(c.closedAt) === t),
    u = n.data.visits.filter((c) => c.status === "done" && Ie(c.date) === t).length,
    d = n.data.jobs
      .flatMap((c) => c.payments || [])
      .filter((c) => Ie(c.at) === t)
      .reduce((c, y) => c + (Number(y.amount) || 0), 0),
    p = n.data.jobs.filter((c) => c.status === "closed").reduce((c, y) => c + Ot(y), 0),
    m = [...new Set(r.map((c) => c.team))].map((c) => [c, r.filter((y) => y.team === c).length]);
  return `<div class="head noprint"><h1>Targets & report</h1><div class="row"><button class="btn pri" data-act="print">Print or save as PDF</button>${Bt() === "owner" ? '<button class="btn" data-act="targets-edit">Set targets</button>' : ""}</div></div>
  <div class="noprint">${Rt(
    "repMonth",
    e.map((c) => [c, Eo(c)]),
    t,
  )}</div>
  <section class="report">
    <div class="rep-head"><div><b>${l(n.company.name)}</b><h2>Monthly report \xB7 ${l(Eo(t))}</h2></div><small class="meta">Made with SiteToFit on ${l(new Date().toLocaleDateString("en-GB"))}</small></div>
    <div class="stats four">
      <div class="stat"><span>Sold</span><b>${xt(o)}</b></div>
      <div class="stat"><span>Jobs installed</span><b>${r.length}</b></div>
      <div class="stat"><span>Site visits done</span><b>${u}</b></div>
      <div class="stat"><span>Money collected</span><b>${xt(d)}</b></div>
    </div>
    <h3>Sales against target</h3>
    ${i.length ? `<div class="tblwrap"><table class="tbl"><thead><tr><th>Salesperson</th><th>Sales</th><th>Sold</th><th>Target</th><th>Progress</th></tr></thead><tbody>${i.map((c) => `<tr><td><b>${l(c.u.name)}</b></td><td>${c.count}</td><td>${xt(c.sold)}</td><td>${c.t ? xt(c.t) : '<span class="meta">Not set</span>'}</td><td>${c.pct == null ? "" : `<div class="bar"><i style="width:${Math.min(100, c.pct)}%"></i></div><small class="meta">${c.pct}%</small>`}</td></tr>`).join("")}</tbody></table></div>` : bt("No salespeople or sales for this month.")}
    <h3>Installations by team</h3>
    ${m.length ? `<div class="tblwrap"><table class="tbl"><thead><tr><th>Team</th><th>Jobs installed</th></tr></thead><tbody>${m.map(([c, y]) => `<tr><td>${l(c)}</td><td>${y}</td></tr>`).join("")}</tbody></table></div>` : bt("No jobs installed this month.")}
    <p class="meta">Still owed by clients today: <b>${xt(p)}</b></p>
  </section>`;
}
var il = { report: { render: nl } },
  ol = {
    print: () => window.print(),
    "targets-edit": () => {
      let t = n.data.users.filter((e) => e.role === "sales");
      rt(
        "Monthly sales targets",
        t.length
          ? `<form id="targets-form" class="stack">${t.map((e) => q("tg-" + e.id, e.name + " (\u20AC per month)", R("tg-" + e.id, Tn(e.id) || "", 'inputmode="decimal"'))).join("")}<button class="btn pri" type="submit">Save targets</button></form>`
          : "<p>No salespeople have a login yet.</p>",
      );
    },
    "submit:targets-form": () =>
      K(async () => {
        let t = {};
        for (let e of n.data.users.filter((a) => a.role === "sales")) t[e.id] = kt(document.getElementById("tg-" + e.id)?.value);
        await n.api.update(`companies/${n.cid}`, { targets: t }), ut();
      }, "Targets saved."),
  };
var In = {};
Gt(In, { actions: () => yl, screens: () => vl, startAdmin: () => Dn });
var It = { companies: [], users: [], quotes: [], support: [], loaded: !1 },
  ca = [];
function Dn() {
  ca.forEach((t) => t()),
    (ca = []),
    ca.push(
      n.api.watch(
        "companies",
        [],
        (t) => {
          (It.companies = t), (It.loaded = !0), n.route.startsWith("admin") && st();
        },
        (t) => console.warn(t),
      ),
    ),
    ca.push(
      n.api.watch(
        "users",
        [],
        (t) => {
          (It.users = t), n.route.startsWith("admin") && st();
        },
        (t) => console.warn(t),
      ),
    ),
    ca.push(
      n.api.watch(
        "quotes",
        [],
        (t) => {
          (It.quotes = t), n.route.startsWith("admin") && st();
        },
        (t) => console.warn(t),
      ),
    ),
    ca.push(
      n.api.watch(
        "support",
        [],
        (t) => {
          (It.support = t), n.route.startsWith("admin") && st();
        },
        (t) => console.warn(t),
      ),
    );
}
var bs = { open: ["Waiting for you", "warn"], answered: ["You replied", "ok"], solved: ["Solved", ""] },
  jo = (t) => (t ? new Date(t).toLocaleString("en-GB", { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" }) : "");
function rl() {
  let t = n.ui.helpOpen && It.support.find((s) => s.id === n.ui.helpOpen);
  if (t) return dl(t);
  let e = { open: 0, answered: 1, solved: 2 };
  return `<div class="list">${
    [...It.support]
      .sort((s, i) => (e[s.status] ?? 0) - (e[i.status] ?? 0) || (i.updatedAt || 0) - (s.updatedAt || 0))
      .map((s) => {
        let [i, o] = bs[s.status] || bs.open;
        return `<a class="item clickable ${s.status === "open" ? "hl" : ""}" href="#/admin/help/${s.id}"><div class="between"><div><div class="name">${l(s.subject || "Help request")}</div><div class="meta">${l(s.companyName)} \xB7 ${l(s.name)} (${l(s.roleName || s.role)}) \xB7 ${l(jo(s.updatedAt))}</div></div>${lt(i, o)}</div></a>`;
      })
      .join("") || bt("No help requests yet. They appear here when someone sends a question from Help in the app, and your phone gets an alert.")
  }</div>`;
}
function dl(t) {
  let [e, a] = bs[t.status] || bs.open,
    s = { user: l(t.name || "Customer"), bot: "Assistant", support: "You" },
    o = (It.companies.find((r) => r.id === t.cid) || {}).contact?.phone || "";
  return `<a class="linkbtn" href="#/admin/help">\u2039 All help requests</a>
  <div class="card stack">
    <div class="between"><div><h2 style="margin:0">${l(t.subject || "Help request")}</h2><div class="meta">${l(t.companyName)} \xB7 ${l(t.name)} (${l(t.roleName || t.role)}) \xB7 ${l(t.email)} \xB7 was on: ${l(t.page || "-")}</div></div>${lt(e, a)}</div>
    <div class="row"><a class="btn small" href="#/admin/view/${l(t.cid)}/dashboard">Open their company</a>${t.email ? `<a class="btn small" href="mailto:${l(t.email)}?subject=${encodeURIComponent("SiteToFit help: " + (t.subject || ""))}">Email</a>` : ""}${
      o
        ? `<a class="btn small" href="https://wa.me/${l(
            String(o)
              .replace(/\D/g, "")
              .replace(/^(\d{8})$/, "356$1"),
          )}" target="_blank" rel="noopener">WhatsApp the company</a>`
        : ""
    }</div>
    <div class="ad-chat">${(t.messages || []).map((r) => `<div class="hp-msg ${r.from === "support" ? "me" : r.from === "bot" ? "" : "sup"}"><small>${s[r.from] || ""} \xB7 ${l(jo(r.at))}</small>${r.from === "bot" ? Wi(r.text) : `<p>${l(r.text).replace(/\n/g, "<br>")}</p>`}</div>`).join("")}</div>
    <form id="help-reply-form" class="stack" data-id="${t.id}">${q("hr-text", "Your reply (they see it in Help and get it by email)", Tt("hr-text", "", 4, 'required maxlength="4000"'))}
      <div class="row"><button class="btn pri" type="submit">Send reply</button>${t.status !== "solved" ? `<button class="btn" type="button" data-act="help-solved" data-id="${t.id}">Mark as solved</button>` : `<button class="btn" type="button" data-act="help-reopen" data-id="${t.id}">Reopen</button>`}</div></form>
  </div>`;
}
var ms = (t) => t.status === "active" && (!t.paidUntil || t.paidUntil <= Et(ht(), 7)),
  Bo = (t) =>
    t.status === "paused"
      ? lt("Paused", "bad")
      : t.status === "active"
        ? t.paidUntil
          ? t.paidUntil < ht()
            ? lt("Payment overdue since " + zt(t.paidUntil), "bad")
            : ms(t)
              ? lt("Payment due " + zt(t.paidUntil), "warn")
              : lt("Paid until " + zt(t.paidUntil), "ok")
          : lt("Paying \xB7 set paid until", "warn")
        : lt(
            t.trialEnd && t.trialEnd < ht() ? "Trial ended " + zt(t.trialEnd) : "Trial until " + zt(t.trialEnd),
            t.trialEnd && t.trialEnd < ht() ? "warn" : "info",
          ),
  ll = [
    ["new", "New"],
    ["contacted", "Contacted"],
    ["won", "Became a customer"],
    ["lost", "Not interested"],
  ],
  fs = (t) => (t.createdAt?.toMillis ? t.createdAt.toMillis() : t.createdAt?.seconds ? t.createdAt.seconds * 1e3 : Number(t.createdAt) || 0),
  cl = (t) => (t.delivery?.state === "SUCCESS" ? lt("Emailed to you", "ok") : (t.status || "new") === "new" ? lt("New", "warn") : "");
function ul() {
  return `<div class="list">${
    [...It.quotes]
      .sort((e, a) => fs(a) - fs(e))
      .map(
        (e) => `<div class="item ${e.status === "new" ? "hl" : ""}">
    <div class="between"><div><div class="name">${l(e.name)} \xB7 ${l(e.company)}</div><div class="meta">${l(e.trade)} \xB7 ${l(e.size)} people \xB7 ${l(fs(e) ? new Date(fs(e)).toLocaleString("en-GB", { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" }) : "")}</div></div>${cl(e)}</div>
    <div class="meta">${l(e.phone)} \xB7 ${l(e.email)}</div>
    ${e.text ? `<p class="note-text">${l(e.text)}</p>` : ""}
    <div class="row"><a class="btn small" href="tel:${l(String(e.phone).replace(/\s/g, ""))}">Call</a><a class="btn small" href="https://wa.me/${l(
      String(e.phone)
        .replace(/\D/g, "")
        .replace(/^(\d{8})$/, "356$1"),
    )}" target="_blank" rel="noopener">WhatsApp</a><a class="btn small" href="mailto:${l(e.email)}?subject=${encodeURIComponent("Your SiteToFit quote")}">Email</a>
    <label class="field inline" for="qs-${e.id}"><span>Status</span>${Dt("qs-" + e.id, ll, e.status || "new", `data-on="quote-status" data-id="${e.id}"`)}</label><button class="btn small danger" data-act="quote-del" data-id="${e.id}">Delete</button></div>
  </div>`,
      )
      .join("") || bt("No quote requests yet. They appear here when someone uses \u201CAsk for a quote\u201D on siteto.fit.")
  }</div>`;
}
function pl() {
  let t = n.ui.adminTab || "companies",
    e = It.quotes.filter((r) => (r.status || "new") === "new").length,
    a = It.support.filter((r) => (r.status || "open") === "open").length,
    s = `<div class="tabs" role="group"><button type="button" data-tab="adminTab|companies" aria-pressed="${t === "companies"}">Companies (${It.companies.length})</button><button type="button" data-tab="adminTab|quotes" aria-pressed="${t === "quotes"}">Quote requests${e ? ` <span class="count red">${e} new</span>` : ` (${It.quotes.length})`}</button><button type="button" data-act="help-tab" aria-pressed="${t === "help"}">Help requests${a ? ` <span class="count red">${a} waiting</span>` : ` (${It.support.length})`}</button></div>`;
  if (t === "quotes") return `<div class="head"><h1>Quote requests</h1></div>${s}${ul()}`;
  if (t === "help") return `<div class="head"><h1>Help requests</h1></div>${s}${rl()}`;
  let i = [...It.companies].sort((r, u) => (r.name || "").localeCompare(u.name || "")),
    o = (r) => It.companies.filter((u) => (u.status || "trial") === r).length;
  return `<div class="head"><h1>Companies</h1><a class="btn pri" href="#/admin/new">Add a company</a></div>
  ${s}
  ${a ? `<div class="alert"><div><b>${a} help request${a === 1 ? "" : "s"} waiting for you</b><div class="meta">From people using the app.</div></div><a class="btn pri" href="#/admin/help">See requests</a></div>` : ""}
  ${e ? `<div class="alert"><div><b>${e} new quote request${e === 1 ? "" : "s"}</b><div class="meta">From the website.</div></div><button class="btn pri" data-tab="adminTab|quotes">See requests</button></div>` : ""}
  <div class="stats four"><div class="stat"><span>Companies</span><b>${It.companies.length}</b></div><div class="stat"><span>On trial</span><b>${o("trial")}</b></div><div class="stat"><span>Paying</span><b>${o("active")}</b></div><div class="stat"><span>Payments due</span><b>${It.companies.filter(ms).length}</b></div></div>
  ${
    It.companies.filter(ms).length
      ? `<div class="alert"><div><b>Payment due soon or overdue</b><div class="meta">${It.companies
          .filter(ms)
          .map((r) => l(r.name))
          .join(", ")}</div></div></div>`
      : ""
  }
  <div class="list">${i.map((r) => `<a class="item clickable" href="#/admin/c/${r.id}"><div class="between"><div class="brandrow">${r.logoUrl ? `<img class="logo" src="${l(r.logoUrl)}" alt="">` : `<span class="logo txt" style="background:${l(r.brand || "#334155")}">${l((r.name || "?").slice(0, 2).toUpperCase())}</span>`}<div><div class="name">${l(r.name)}</div><div class="meta">${l(r.trade || "")} \xB7 siteto.fit/c/${l(r.slug)} \xB7 ${It.users.filter((u) => u.companyId === r.id).length} logins</div></div></div>${Bo(r)}</div></a>`).join("") || (It.loaded ? bt("No companies yet. Add your first one with \u201CAdd a company\u201D.") : '<p class="muted">Loading\u2026</p>')}</div>`;
}
function Mo(t = {}) {
  let e = t.bank || {},
    a = t.contact || {},
    s = t.features || { store: !0, sales: !0, targets: !0 };
  return `
  <div class="card stack"><h2>1. Company details</h2>
    <div class="grid2">${q("ac-name", "Company name", R("ac-name", t.name, 'required data-on="ac-name"'))}${q("ac-slug", "Page address: siteto.fit/c/\u2026", R("ac-slug", t.slug, "required"))}</div>
    <div class="grid2">${q("ac-trade", "Trade", R("ac-trade", t.trade, 'placeholder="e.g. Aluminium & windows"'))}${q("ac-person", "Contact person", R("ac-person", a.person))}</div>
    <div class="grid2">${q("ac-phone", "Phone / WhatsApp", R("ac-phone", a.phone, 'inputmode="tel"'))}${q("ac-email", "Email", R("ac-email", a.email, 'type="email"'))}</div>
    ${q("ac-address", "Address", R("ac-address", a.address))}
    <div class="grid2">${q("ac-brand", "Brand colour", `<input id="ac-brand" type="color" value="${l(t.brand || "#334155")}">`)}${q("ac-logo", t.logoUrl ? "Replace the logo" : "Logo (PNG or JPG)", '<input id="ac-logo" type="file" accept="image/*">')}</div>
    ${t.logoUrl ? `<img class="logo big" src="${l(t.logoUrl)}" alt="Current logo">` : ""}
  </div>
  <div class="card stack"><h2>2. How they work</h2>
    ${q(
      "ac-teams",
      "Installer teams, one per line",
      Tt(
        "ac-teams",
        (t.teams || ["Team A"]).join(`
`),
        3,
      ),
    )}
    <p class="note">Job types, one per line: the name, a colon, then the photo boxes separated by commas.</p>
    ${Tt(
      "ac-types",
      (t.jobTypes || [{ name: "Installation", boxes: ["Before", "During", "Finished"] }]).map((i) => `${i.name}: ${(i.boxes || []).join(", ")}`).join(`
`),
      4,
      'aria-label="Job types and photo boxes"',
    )}
  </div>
  <div class="card stack"><h2>3. Invoices and payments</h2>
    ${Ia("ai", t)}
    <div class="grid2">${q("ac-bank", "Bank name", R("ac-bank", e.bankName))}${q("ac-iban", "IBAN", R("ac-iban", e.iban))}</div>
    ${q("ac-sign", "Name on reminders", R("ac-sign", e.signName))}
  </div>
  <div class="card stack"><h2>4. Features and trial</h2>
    <label class="check"><input type="checkbox" id="ac-f-store" ${s.store ? "checked" : ""}> Store (stock in, stock out, stock, to order, stock take)</label>
    <label class="check"><input type="checkbox" id="ac-f-sales" ${s.sales ? "checked" : ""}> Sales app for salespeople</label>
    <label class="check"><input type="checkbox" id="ac-f-targets" ${s.targets ? "checked" : ""}> Targets and monthly report</label>
    <label class="check"><input type="checkbox" id="ac-f-payroll" ${s.payroll ? "checked" : ""}> Rota &amp; payroll (staff rota, clock in/out, hours, payroll and payslips)</label>
    <label class="check"><input type="checkbox" id="ac-f-contracts" ${s.contracts ? "checked" : ""}> Digital contracts (client signs the contract and company policy at the sale; needs the Sales app)</label>
    <label class="check"><input type="checkbox" id="ac-f-quotes" ${s.quotes ? "checked" : ""}> Quotes (itemised quotes with the company\u2019s own fields; the client accepts online; turn into a sale or invoice)</label>
    <label class="check"><input type="checkbox" id="ac-f-pos" ${s.pos ? "checked" : ""}> Take payment (POS: card by Stripe, cash or transfer, receipts, takings; fiscal receipt number from the company\u2019s register)</label>
    <label class="check"><input type="checkbox" id="ac-f-clientApp" ${s.clientApp ? "checked" : ""}> Client app (each client gets their own app: appointments, documents, confirm visits, report faults, book extras)</label>
    <label class="check"><input type="checkbox" id="ac-f-aiask" ${s.aiask ? "checked" : ""}> Ask us (their own assistant page to share: answers questions day and night and books site visits)</label>
    <label class="check"><input type="checkbox" id="ac-f-aicall" ${s.aicall ? "checked" : ""}> Missed calls (a SiteToFit number that rings their phone first; if nobody answers, the caller is texted and the assistant takes over)</label>
    <label class="check"><input type="checkbox" id="ac-f-aivoice" ${s.aivoice ? "checked" : ""}> Answered calls (the assistant picks up the phone and talks when nobody can get to it)</label>
    ${q("ac-callnum", "Their SiteToFit number (missed calls and answered calls)", R("ac-callnum", t.callNumber || "", 'inputmode="tel" placeholder="+356 2010 1234"'))}
    <div class="grid2">${q("ac-tstart", "Trial starts", R("ac-tstart", t.trialStart || ht(), 'type="date"'))}${q("ac-tend", "Trial ends", R("ac-tend", t.trialEnd || Et(ht(), 30), 'type="date"'))}</div>
    ${
      t.id
        ? `<div class="grid2">${q(
            "ac-status",
            "Status",
            Dt(
              "ac-status",
              [
                ["trial", "Free trial"],
                ["active", "Paying"],
                ["paused", "Paused (they can\u2019t sign in)"],
              ],
              t.status || "trial",
            ),
          )}${q("ac-paid", "Paid until (for paying companies)", R("ac-paid", t.paidUntil || "", 'type="date"'))}</div>`
        : ""
    }
    ${q("ac-notes", "Your private notes about this company", Tt("ac-notes", t.notes || "", 3))}
  </div>`;
}
function hl() {
  return `<p><a href="#/admin">\u2039 Companies</a></p><h1>Add a company</h1>
  <p class="sub">Fill this in from the new-company checklist. You can change everything later.</p>
  <form id="company-form" class="stack">${Mo()}<button class="btn pri" type="submit">Create the company</button></form>`;
}
function fl() {
  let t = It.companies.find((a) => a.id === n.params[0]);
  if (!t) return It.loaded ? `<p><a href="#/admin">\u2039 Companies</a></p>${bt("Company not found.")}` : '<p class="muted">Loading\u2026</p>';
  let e = It.users.filter((a) => a.companyId === t.id).sort((a, s) => (a.role || "").localeCompare(s.role || ""));
  return `<p><a href="#/admin">\u2039 Companies</a></p>
  <div class="head"><h1>${l(t.name)}</h1><div class="row">${Bo(t)}${t.status === "active" ? `<button class="btn" data-act="ad-paid-month" data-id="${t.id}">Paid \xB7 add 1 month</button>` : ""}<a class="btn" href="#/admin/view/${t.id}/dashboard">Open their app</a><button class="btn" data-act="ad-export" data-id="${t.id}">Export their data</button></div></div>
  <p class="sub">Their sign-in page: <b>siteto.fit/c/${l(t.slug)}</b> \xB7 added ${l(ea(t.createdAt))}</p>
  <h2>Logins (${e.length})</h2>
  <div class="list">${
    e
      .map(
        (
          a,
        ) => `<div class="item"><div class="between"><div><div class="name">${l(a.name)}${a.active === !1 ? " " + lt("Switched off", "bad") : ""}</div><div class="meta">${l(a.email)} \xB7 ${l(_a[a.role] || a.role)}${a.team ? " \xB7 " + l(a.team) : ""}</div></div>
    <div class="row"><button class="btn small" data-act="ad-user-edit" data-id="${a.id}">Change</button><button class="btn small" data-act="ad-user-reset" data-email="${l(a.email)}">Send password reset</button><button class="btn small" data-act="ad-user-toggle" data-id="${a.id}">${a.active === !1 ? "Switch on" : "Switch off"}</button></div></div></div>`,
      )
      .join("") || bt("No logins yet. Add the owner first.")
  }</div>
  <button class="btn pri" data-act="ad-user-new" data-cid="${t.id}">Add a login</button>
  <h2>Company settings</h2>
  <form id="company-form" class="stack" data-id="${t.id}">${Mo(t)}<button class="btn pri" type="submit">Save changes</button></form>`;
}
function qo(t, e = {}) {
  let a = t.teams || [];
  return `<form id="user-form" class="stack" data-cid="${t.id}" data-id="${l(e.id || "")}">
    ${q("au-name", "Name (for a team, the team name)", R("au-name", e.name, "required"))}
    ${e.id ? `<p class="meta">Email: ${l(e.email)}</p>` : q("au-email", "Email they\u2019ll sign in with", R("au-email", "", 'type="email" required'))}
    <div class="grid2">${q("au-role", "Role", Dt("au-role", Object.entries(_a), e.role || "owner"))}${q("au-team", "Team (installer teams only)", Dt("au-team", [["", "\u2014"], ...a.map((s) => [s, s])], e.team || ""))}</div>
    ${
      e.id
        ? ""
        : `${q("au-pw", "Starting password (they can change it)", R("au-pw", "Fit-" + Ut() + Ut().slice(0, 2), 'required minlength="6"'))}
    <label class="check"><input type="checkbox" id="au-mail" checked> Also email them a link to choose their own password</label>`
    }
    <button class="btn pri" type="submit">${e.id ? "Save" : "Create login"}</button></form>`;
}
async function ml(t) {
  let e = document.getElementById("ac-logo")?.files?.[0];
  if (!e) return null;
  let a = await ae(e, 600, 0.9),
    s = a === e ? e.name.split(".").pop() || "png" : "jpg";
  return (await n.api.upload(`logos/${t}/logo-${Date.now()}.${s}`, a)).url;
}
function bl() {
  return {
    name: P("ac-name"),
    slug: Ps(P("ac-slug")),
    trade: P("ac-trade"),
    brand: P("ac-brand") || "#334155",
    contact: { person: P("ac-person"), phone: P("ac-phone"), email: P("ac-email"), address: P("ac-address") },
    teams: P("ac-teams")
      .split(
        `
`,
      )
      .map((t) => t.trim())
      .filter(Boolean),
    jobTypes: cs(document.getElementById("ac-types").value),
    bank: { bankName: P("ac-bank"), iban: P("ac-iban"), signName: P("ac-sign") || P("ac-name") },
    invoice: Na("ai"),
    features: {
      store: Ft("ac-f-store"),
      sales: Ft("ac-f-sales"),
      targets: Ft("ac-f-targets"),
      payroll: Ft("ac-f-payroll"),
      contracts: Ft("ac-f-contracts"),
      quotes: Ft("ac-f-quotes"),
      clientApp: Ft("ac-f-clientApp"),
      pos: Ft("ac-f-pos"),
      aiask: Ft("ac-f-aiask"),
      aicall: Ft("ac-f-aicall"),
      aivoice: Ft("ac-f-aivoice"),
    },
    callNumber: P("ac-callnum"),
    trialStart: P("ac-tstart"),
    trialEnd: P("ac-tend"),
    notes: P("ac-notes"),
    ...(document.getElementById("ac-paid") ? { paidUntil: P("ac-paid") } : {}),
  };
}
var vl = { admin: { render: pl }, "admin-new": { render: hl }, "admin-company": { render: fl } },
  yl = {
    "help-tab": () => {
      location.hash === "#/admin/help" ? ((n.ui.adminTab = "help"), (n.ui.helpOpen = null), st()) : (location.hash = "#/admin/help");
    },
    "help-solved": (t) => K(() => n.api.update(`support/${t.dataset.id}`, { status: "solved", updatedAt: Date.now() }), "Marked as solved."),
    "help-reopen": (t) => K(() => n.api.update(`support/${t.dataset.id}`, { status: "open", updatedAt: Date.now() })),
    "submit:help-reply-form": (t) =>
      K(async () => {
        let e = It.support.find((i) => i.id === t.dataset.id),
          a = P("hr-text");
        if (!e || !a) return;
        let s = Date.now();
        await n.api.update(`support/${e.id}`, {
          messages: [...(e.messages || []), { from: "support", text: a.slice(0, 4e3), at: s }],
          status: "answered",
          lastFrom: "support",
          userUnread: !0,
          updatedAt: s,
        }),
          (document.getElementById("hr-text").value = "");
      }, "Reply sent. They\u2019ll see it in Help and by email."),
    "quote-del": (t) => {
      let e = It.quotes.find((a) => a.id === t.dataset.id);
      rt(
        "Delete this request?",
        `<p>The request from <b>${l(e?.name || "")}</b> (${l(e?.company || "")}) will be removed for good.</p><div class="row"><button class="btn danger" data-act="quote-del-yes" data-id="${l(t.dataset.id)}">Delete</button><button class="btn" data-act="modal-close">Keep it</button></div>`,
        { noFocus: !0 },
      );
    },
    "quote-del-yes": (t) =>
      K(async () => {
        await n.api.del(`quotes/${t.dataset.id}`), ut();
      }, "Request deleted."),
    "change:quote-status": (t) => K(() => n.api.update(`quotes/${t.dataset.id}`, { status: t.value }), "Status saved."),
    "input:ac-name": (t) => {
      let e = document.getElementById("ac-slug");
      e && !document.getElementById("company-form").dataset.id && !e.dataset.touched && (e.value = Ps(t.value));
    },
    "input:ac-slug": (t) => {
      t.dataset.touched = "1";
    },
    "submit:company-form": (t) =>
      K(async () => {
        let e = bl();
        if (!e.slug) throw new Error("Choose a page address (letters, numbers and dashes).");
        let a = t.dataset.id || n.api.newId("companies"),
          s = It.companies.find((r) => r.id === a);
        if (!s || s.slug !== e.slug) {
          let r = await n.api.get(`slugs/${e.slug}`);
          if (r && r.companyId !== a) throw new Error(`siteto.fit/c/${e.slug} is already used by another company.`);
        }
        let i = await ml(a);
        i && (e.logoUrl = i), s ? (e.status = P("ac-status") || s.status) : ((e.status = "trial"), (e.createdAt = Date.now()), (e.logoUrl = e.logoUrl || ""));
        let o = [
          { type: "set", path: `companies/${a}`, data: e },
          { type: "set", path: `slugs/${e.slug}`, data: { companyId: a, name: e.name, logoUrl: e.logoUrl ?? s?.logoUrl ?? "", brand: e.brand } },
        ];
        s && s.slug && s.slug !== e.slug && o.push({ type: "delete", path: `slugs/${s.slug}` }), await n.api.batch(o), s || (location.hash = `#/admin/c/${a}`);
      }, "Saved."),
    "ad-user-new": (t) => {
      let e = It.companies.find((a) => a.id === t.dataset.cid);
      rt("Add a login for " + e.name, qo(e));
    },
    "ad-user-edit": (t) => {
      let e = It.users.find((s) => s.id === t.dataset.id),
        a = It.companies.find((s) => s.id === e.companyId);
      rt("Change " + e.name, qo(a, e));
    },
    "ad-user-reset": (t) => K(() => n.api.resetPassword(t.dataset.email), "Password reset email sent."),
    "ad-user-toggle": (t) => {
      let e = It.users.find((a) => a.id === t.dataset.id);
      K(
        () => n.api.update(`users/${e.id}`, { active: e.active === !1 }),
        e.active === !1 ? "Login switched on." : "Login switched off. They can\u2019t get in any more.",
      );
    },
    "submit:user-form": (t) =>
      K(async () => {
        let e = { name: P("au-name"), role: P("au-role"), team: P("au-role") === "team" ? P("au-team") : "" };
        if (e.role === "team" && !e.team) throw new Error("Choose which team this login is for.");
        if (t.dataset.id) {
          await n.api.update(`users/${t.dataset.id}`, e), ut();
          return;
        }
        let a = P("au-email").toLowerCase(),
          s = document.getElementById("au-pw").value,
          i = await n.api.createLogin(a, s);
        await n.api.set(`users/${i}`, { ...e, email: a, companyId: t.dataset.cid, active: !0, createdAt: Date.now() }, !1),
          Ft("au-mail") && (await n.api.resetPassword(a).catch(() => {}));
        let o = It.companies.find((r) => r.id === t.dataset.cid);
        rt(
          "Login created",
          `<p>Send these to <b>${l(e.name)}</b>:</p><div class="card"><p>Page: <b>siteto.fit/c/${l(o.slug)}</b></p><p>Email: <b>${l(a)}</b></p><p>Starting password: <b>${l(s)}</b></p></div><p class="note">${Ft("au-mail") ? "They also got an email to choose their own password." : ""}</p><button class="btn pri" data-act="modal-close">Done</button>`,
          { noFocus: !0 },
        );
      }, "Login created."),
    "ad-paid-month": (t) => {
      let e = It.companies.find((o) => o.id === t.dataset.id),
        a = e.paidUntil && e.paidUntil > ht() ? e.paidUntil : ht(),
        s = new Date(a + "T12:00");
      s.setMonth(s.getMonth() + 1);
      let i = s.toISOString().slice(0, 10);
      K(
        () =>
          n.api.update(`companies/${e.id}`, {
            paidUntil: i,
            notes: (
              (e.notes || "") +
              `
${ht()}: payment received, paid until ${i}`
            ).trim(),
          }),
        "Paid until " + zt(i) + ".",
      );
    },
    "ad-export": (t) =>
      K(async () => {
        let e = t.dataset.id,
          a = { company: It.companies.find((o) => o.id === e), users: It.users.filter((o) => o.companyId === e) };
        for (let o of ["clients", "leads", "visits", "jobs", "items", "sales"]) a[o] = await n.api.list(`companies/${e}/${o}`);
        let s = new Blob([JSON.stringify(a, null, 2)], { type: "application/json" }),
          i = document.createElement("a");
        (i.href = URL.createObjectURL(s)),
          (i.download = `${a.company.slug}-export-${ht()}.json`),
          i.click(),
          setTimeout(() => URL.revokeObjectURL(i.href), 4e3);
      }, "Export downloaded."),
  };
var Gn = {};
Gt(Gn, {
  actions: () => Wn,
  activeStaff: () => Xt,
  draftWeek: () => Zo,
  isManager: () => St,
  jobHours: () => Hn,
  meStaff: () => Ee,
  parseShifts: () => Yo,
  rotaMenu: () => Yl,
  screens: () => Gl,
  setPayslipsScreen: () => Vn,
  shiftById: () => Yt,
  shiftTypes: () => $e,
  shiftsToText: () => Go,
  weekDays: () => je,
});
var He = (t) => t.map(([e, a, s]) => ({ top: e, rate: a, sub: s })),
  pa = {
    2026: {
      provisional: !1,
      source: "MTCA / PwC Malta payroll updates 2026",
      tax: {
        single: He([
          [12e3, 0, 0],
          [16e3, 0.15, 1800],
          [6e4, 0.25, 3400],
          [1 / 0, 0.35, 9400],
        ]),
        married: He([
          [15e3, 0, 0],
          [23e3, 0.15, 2250],
          [6e4, 0.25, 4550],
          [1 / 0, 0.35, 10550],
        ]),
        married1: He([
          [17500, 0, 0],
          [26500, 0.15, 2625],
          [6e4, 0.25, 5275],
          [1 / 0, 0.35, 11275],
        ]),
        married2: He([
          [22500, 0, 0],
          [32e3, 0.15, 3375],
          [6e4, 0.25, 6575],
          [1 / 0, 0.35, 12575],
        ]),
        parent: He([
          [13e3, 0, 0],
          [17500, 0.15, 1950],
          [6e4, 0.25, 3700],
          [1 / 0, 0.35, 9700],
        ]),
        parent1: He([
          [14500, 0, 0],
          [21e3, 0.15, 2175],
          [6e4, 0.25, 4275],
          [1 / 0, 0.35, 10275],
        ]),
        parent2: He([
          [18500, 0, 0],
          [25500, 0.15, 2775],
          [6e4, 0.25, 5325],
          [1 / 0, 0.35, 11325],
        ]),
      },
      partTimeRate: 0.1,
      partTimeCap: 1e4,
      ssc: {
        minBand: 229.44,
        catA: 6.62,
        catB: 22.94,
        matA: 0.2,
        matB: 0.69,
        rate: 0.1,
        mat: 0.003,
        old: { cap: 490.38, max: 49.04, mat: 1.47 },
        young: { cap: 559.3, max: 55.93, mat: 1.68 },
        studentU18: { max: 4.38, mat: 0.13 },
        student18: { max: 7.94, mat: 0.24 },
      },
      bonus: 135.1,
      allowance: 121.16,
      cola: 4.66,
      fullWeek: 40,
      vacHours: 216,
      sickHours: 80,
      sickBenefit: { std: 17.21, higher: 25.81 },
    },
  };
pa[2027] = { ...pa[2026], provisional: !0, source: "Provisional: 2026 tables + Budget 2027 COLA (\u20AC6.41)", cola: 6.41 };
var ha = (t) =>
    pa[t] ||
    pa[
      Math.max(
        ...Object.keys(pa)
          .map(Number)
          .filter((e) => e <= t),
      )
    ] ||
    pa[2026],
  En = {
    single: "Single",
    married: "Married",
    married1: "Married, 1 child",
    married2: "Married, 2+ children",
    parent: "Parent",
    parent1: "Parent, 1 child",
    parent2: "Parent, 2+ children",
    parttime: "Part-time rate (10%)",
  },
  gl = ["01-01", "02-10", "03-19", "03-31", "05-01", "06-07", "06-29", "08-15", "09-08", "09-21", "12-08", "12-13", "12-25"],
  wl = { 2026: "2026-04-03", 2027: "2027-03-26", 2028: "2028-04-14" },
  Ve = (t) => gl.includes(t.slice(5)) || wl[t.slice(0, 4)] === t,
  gt = (t) => Math.round((Number(t) || 0) * 100) / 100,
  Fo = (t) => new Date(t + "T12:00:00").getDay(),
  qn = (t) => {
    let e = new Date(t + "T12:00:00"),
      a = (e.getDay() + 6) % 7;
    return e.setDate(e.getDate() - a), e.toISOString().slice(0, 10);
  };
var Oo = (t) => {
    let [e, a] = t.split("-").map(Number),
      s = new Date(e, a, 0).getDate();
    return Array.from({ length: s }, (i, o) => `${t}-${String(o + 1).padStart(2, "0")}`);
  },
  $l = (t) => Oo(t).filter((e) => Fo(e) === 1).length,
  Ne = (t) => {
    let e = /^(\d{1,2}):(\d{2})$/.exec(t || "");
    return e ? Number(e[1]) * 60 + Number(e[2]) : null;
  };
function Ea(t) {
  let e = Ne(t.in),
    a = Ne(t.out);
  return e == null || a == null || a <= e ? 0 : a - e - (Number(t.breakMin) || 0);
}
var we = (t) => `${Math.floor(t / 60)}h ${String(Math.round(t % 60)).padStart(2, "0")}m`;
function vs(t, e = 40) {
  let a = {};
  for (let u of t) a[u.date] = (a[u.date] || 0) + Ea(u);
  let s = Object.keys(a).sort(),
    i = {},
    o = {},
    r = e * 60;
  for (let u of s) {
    let d = a[u],
      p = qn(u),
      m = { normal: 0, ot: 0, sun: 0, ph: 0 };
    if (Ve(u)) m.ph = d;
    else if (Fo(u) === 0) m.sun = d;
    else {
      let c = o[p] || 0,
        y = Math.max(0, r - c);
      (m.normal = Math.min(d, y)), (m.ot = d - m.normal), (o[p] = c + d);
    }
    i[u] = m;
  }
  return i;
}
function Nn(t, e, a) {
  let s = a.tax[e] || a.tax.single;
  for (let i of s) if (t <= i.top) return Math.max(0, t * i.rate - i.sub);
  return 0;
}
function kl(t, e, a) {
  let s = a.ssc;
  if (e.student) {
    let o = e.under18 ? s.studentU18 : s.student18;
    return { ee: gt(Math.min(t * s.rate, o.max)), mat: gt(Math.min(t * s.mat, o.mat)), cat: e.under18 ? "E" : "F" };
  }
  if (t <= s.minBand)
    return e.under18
      ? { ee: s.catA, mat: s.matA, cat: "A" }
      : e.catB10
        ? { ee: gt(t * s.rate), mat: gt(t * s.mat), cat: "B (10%)" }
        : { ee: s.catB, mat: s.matB, cat: "B" };
  let i = Number(e.born) && Number(e.born) <= 1961 ? s.old : s.young;
  return t > i.cap ? { ee: i.max, mat: i.mat, cat: "D" } : { ee: gt(t * s.rate), mat: gt(t * s.mat), cat: "C" };
}
function xl(t, e, a) {
  let [s, i] = t.split("-").map(Number),
    o = Math.min(1, (Number(e.weekHours) || a.fullWeek) / a.fullWeek),
    r = (d, p) => {
      if (!e.start || e.start <= d) return 1;
      if (e.start > p) return 0;
      let m = (new Date(p) - new Date(d)) / 864e5 + 1;
      return ((new Date(p) - new Date(e.start)) / 864e5 + 1) / m;
    },
    u = [];
  return (
    i === 3 && u.push(["Weekly allowance (March)", gt(a.allowance * o * r(`${s - 1}-10-01`, `${s}-03-31`))]),
    i === 9 && u.push(["Weekly allowance (September)", gt(a.allowance * o * r(`${s}-04-01`, `${s}-09-30`))]),
    i === 6 && u.push(["Statutory bonus (June)", gt(a.bonus * o * r(`${s - 1}-12-01`, `${s}-05-31`))]),
    i === 12 && u.push(["Statutory bonus (December)", gt(a.bonus * o * r(`${s}-06-01`, `${s}-11-30`))]),
    u.filter((d) => d[1] > 0)
  );
}
function Po(t, e, a, s = [], i = [], o = {}) {
  let r = ha(Number(t.slice(0, 4))),
    u = Oo(t),
    d = (J) => u.reduce((U, ct) => U + ((a[ct] || {})[J] || 0), 0) / 60,
    p = { normal: d("normal"), ot: d("ot"), sun: d("sun"), ph: d("ph") },
    m = Number(e.weekHours) || 40,
    c = Number(e.rate) || 0,
    y = e.payBy === "month" ? (c * 12) / 52 / m : c,
    f = [],
    v;
  e.payBy === "month" ? (v = gt(c)) : (v = gt(p.normal * y)),
    f.push([e.payBy === "month" ? "Basic salary" : `Basic, ${ua(p.normal)} \xD7 \u20AC${y.toFixed(2)}`, v]);
  let g = {};
  for (let J of i) {
    let U = (J.paid ? "p:" : "u:") + J.name;
    (g[U] = g[U] || { name: J.name, paid: J.paid, h: 0 }), (g[U].h += J.hours);
  }
  p.leave = i.filter((J) => J.paid).reduce((J, U) => J + U.hours, 0);
  for (let J of Object.values(g)) {
    if (J.paid && e.payBy !== "month") {
      let U = gt(J.h * y);
      f.push([`${J.name}, ${ua(J.h)} \xD7 \u20AC${y.toFixed(2)}`, U]), (v = gt(v + U));
    }
    if (!J.paid && e.payBy === "month") {
      let U = gt(-J.h * y);
      f.push([`${J.name}, ${ua(J.h)} not paid`, U]), (v = gt(v + U));
    }
  }
  if (o.sickTopUp !== !1) {
    let J = [...new Set(i.filter((U) => U.type === "sick" && U.paid && U.sickDay >= 4).map((U) => U.date))].length;
    if (J) {
      let U = e.sickHigher ? r.sickBenefit.higher : r.sickBenefit.std,
        ct = gt(-J * U);
      f.push([`Less sickness benefit from Social Security, ${J} day${J === 1 ? "" : "s"} \xD7 \u20AC${U.toFixed(2)}`, ct]), (v = gt(v + ct));
    }
  }
  let C = Number(e.otRate) || 1.5,
    j = Number(e.sunRate) || 2,
    w = Number(e.phRate) || 2;
  p.ot && f.push([`Overtime, ${ua(p.ot)} \xD7 \u20AC${(y * C).toFixed(2)}`, gt(p.ot * y * C)]);
  let k = e.payBy === "month" ? j - 1 : j,
    $ = e.payBy === "month" ? w - 1 : w;
  p.sun && k > 0 && f.push([`Sunday, ${ua(p.sun)} \xD7 \u20AC${(y * k).toFixed(2)}`, gt(p.sun * y * k)]),
    p.ph && $ > 0 && f.push([`Public holiday, ${ua(p.ph)} \xD7 \u20AC${(y * $).toFixed(2)}`, gt(p.ph * y * $)]);
  for (let [J, U] of xl(t, e, r)) f.push([J, U]);
  for (let J of s) Number(J.amount) > 0 && f.push([J.label || "Extra", gt(J.amount)]);
  let A = gt(f.reduce((J, U) => J + U[1], 0)),
    N = gt(A - v),
    I;
  if (e.taxStatus === "parttime") I = gt(A * r.partTimeRate);
  else {
    let J = v * 12;
    I = gt(Nn(J, e.taxStatus, r) / 12 + (Nn(J + N, e.taxStatus, r) - Nn(J, e.taxStatus, r)));
  }
  let T = $l(t),
    D = gt((Math.max(0, v) * 12) / 52),
    x = D > 0 ? kl(D, e, r) : { ee: 0, mat: 0, cat: "\u2013" },
    E = gt(x.ee * T),
    b = E,
    V = gt(x.mat * T),
    O = [
      ["Tax (FSS)", I],
      [`Social security, ${T} weeks (cat. ${x.cat})`, E],
    ];
  for (let J of s) Number(J.amount) < 0 && O.push([J.label || "Deduction", gt(-J.amount)]);
  let M = gt(O.reduce((J, U) => J + U[1], 0));
  return {
    ym: t,
    hrs: p,
    earn: f,
    ded: O,
    gross: A,
    basic: v,
    tax: I,
    sscEe: E,
    sscEr: b,
    mat: V,
    cat: x.cat,
    weeks: T,
    basicWeekly: D,
    net: gt(A - M),
    cost: gt(A + b + V),
    provisional: r.provisional,
  };
}
var ua = (t) => (Math.round(t * 100) / 100).toString().replace(/\.0+$/, "") + " h";
function jn(t) {
  let [e, a] = t.split("-").map(Number),
    s = new Date(e, a + 1, 0, 12);
  for (; s.getDay() === 0 || s.getDay() === 6 || Ve(s.toISOString().slice(0, 10)); ) s.setDate(s.getDate() - 1);
  return s.toISOString().slice(0, 10);
}
var Un = {};
Gt(Un, {
  LEAVE_TYPES: () => he,
  actions: () => Nl,
  balances: () => gs,
  entitlement: () => On,
  leaveDays: () => Fn,
  leaveForPay: () => Ln,
  leaveOn: () => qa,
  meStaff: () => Ee,
  myLeave: () => Rn,
  role: () => Bt,
  screens: () => Il,
  used: () => Pn,
});
var he = {
    vac: { name: "Vacation leave", paid: !0 },
    sick: { name: "Sick leave", paid: !0 },
    urgent: { name: "Urgent family leave", paid: !0, fromVac: !0, note: "15 hours a year, taken from vacation leave" },
    birth: { name: "Birth leave", paid: !0, note: "10 working days" },
    marriage: { name: "Marriage leave", paid: !0, note: "2 working days" },
    bereave: { name: "Bereavement leave", paid: !0, note: "1 working day" },
    carers: { name: "Carers\u2019 leave (unpaid)", paid: !1, note: "Up to 5 working days a year" },
    unpaid: { name: "Unpaid leave", paid: !1 },
    other: { name: "Other paid leave", paid: !0 },
  },
  Sl = {
    requested: ["Waiting for approval", "warn"],
    reported: ["Reported sick", "warn"],
    approved: ["Approved", "ok"],
    declined: ["Declined", "bad"],
    cancelled: ["Cancelled", ""],
  },
  zo = (t) => n.data.pay.find((e) => e.id === t) || n.data.staff.find((e) => e.id === t)?.leaveSet || {},
  Lo = (t) => gt((Number(zo(t).weekHours) || 40) / 5),
  Wo = (t) => new Date(t + "T12:00:00").getDay();
function Fn(t, e, a, s) {
  let i = {};
  if (!t || !e || e < t) return i;
  for (let o = t; o <= e; o = Et(o, 1)) {
    let r = Wo(o);
    if (!(r === 0 || (r === 6 && !s) || Ve(o)) && ((i[o] = a), Object.keys(i).length > 400)) break;
  }
  return i;
}
var Al = (t) => gt(Object.values(t.days || {}).reduce((e, a) => e + Number(a || 0), 0)),
  _l = (t) => t.status === "approved" || t.status === "reported";
function On(t, e) {
  let a = zo(t.id),
    s = ha(e),
    i = Math.min(1, (Number(a.weekHours) || 40) / 40),
    o = 1;
  t.start && t.start.slice(0, 4) === String(e) && (o = (new Date(`${e}-12-31`) - new Date(t.start)) / 864e5 / 365);
  let r = a.vacHours != null && a.vacHours !== "" ? Number(a.vacHours) : gt(s.vacHours * i * o),
    u = a.sickHours != null && a.sickHours !== "" ? Number(a.sickHours) : gt(s.sickHours * i);
  return { vac: gt(r + (Number(a.vacCarried) || 0)), sick: u };
}
function Pn(t, e, a) {
  let s = { vac: 0, sick: 0 };
  for (let i of n.data.leave.filter((o) => o.staffId === t && _l(o)))
    for (let [o, r] of Object.entries(i.days || {}))
      o.slice(0, 4) !== String(e) ||
        (a && o >= a) ||
        (i.type === "vac" || he[i.type]?.fromVac ? (s.vac += Number(r)) : i.type === "sick" && (s.sick += Number(r)));
  return { vac: gt(s.vac), sick: gt(s.sick) };
}
function gs(t, e = Number(ht().slice(0, 4))) {
  let a = On(t, e),
    s = Pn(t.id, e);
  return { vacE: a.vac, vacU: s.vac, vacL: gt(a.vac - s.vac), sickE: a.sick, sickU: s.sick, sickL: gt(a.sick - s.sick) };
}
function qa(t, e) {
  return n.data.leave.find((a) => a.staffId === t && a.days && a.days[e] != null && ["approved", "reported", "requested"].includes(a.status));
}
function Ln(t, e) {
  let a = [],
    s = Number(e.slice(0, 4)),
    i = On(t, s),
    o = Pn(t.id, s, e + "-01").sick,
    r = n.data.leave
      .filter((u) => u.staffId === t.id && u.status === "approved")
      .sort((u, d) => Object.keys(u.days)[0]?.localeCompare(Object.keys(d.days)[0] || "") || 0);
  for (let u of r)
    Object.keys(u.days || {})
      .sort()
      .forEach((p, m) => {
        if (!p.startsWith(e)) return;
        let c = Number(u.days[p]) || 0,
          y = he[u.type] || he.other;
        if (u.type === "sick") {
          let f = gt(Math.max(0, Math.min(c, i.sick - o)));
          (o = gt(o + c)),
            f > 0 && a.push({ date: p, type: "sick", name: y.name, hours: f, paid: !0, sickDay: m + 1 }),
            c - f > 0 && a.push({ date: p, type: "sick", name: "Sick leave (over the year\u2019s entitlement)", hours: gt(c - f), paid: !1, sickDay: m + 1 });
        } else a.push({ date: p, type: u.type, name: y.name, hours: c, paid: y.paid });
      });
  return a;
}
function Rn(t) {
  let e = (t.length > 1 && t.find((i) => i.id === n.ui.member)) || t[0],
    a = gs(e),
    s = n.data.leave.filter((i) => i.staffId === e.id).sort((i, o) => (Object.keys(o.days || {})[0] || "").localeCompare(Object.keys(i.days || {})[0] || ""));
  return `${t.length > 1 ? `<div class="row">${t.map((i) => `<button class="btn small ${i.id === e.id ? "pri" : ""}" data-act="pick-member" data-id="${i.id}">${l(i.name)}</button>`).join("")}</div>` : ""}
  <div class="stats" style="grid-template-columns:repeat(2,minmax(0,1fr))"><div class="stat"><span>Vacation left</span><b>${ce(a.vacL)}</b><small class="meta">of ${ce(a.vacE)} this year</small></div><div class="stat"><span>Sick leave left</span><b>${ce(a.sickL)}</b><small class="meta">of ${ce(a.sickE)} this year</small></div></div>
  <div class="row"><button class="btn pri" data-act="leave-new" data-id="${e.id}">Ask for leave</button><button class="btn" data-act="leave-new" data-id="${e.id}" data-sick="1">Report sick</button></div>
  <h2>My leave</h2>
  <div class="list">${s.map((i) => ys(i, !0)).join("") || bt("No leave yet this year.")}</div>`;
}
var ce = (t) => `${gt(t)} h`,
  Tl = (t) => {
    let e = Object.keys(t.days || {}).sort();
    return e.length ? (e.length === 1 ? Ct(e[0]) : `${Ct(e[0])} \u2013 ${Ct(e.at(-1))}`) : "";
  };
function ys(t, e) {
  let [a, s] = Sl[t.status] || [t.status, ""],
    i = n.data.staff.find((o) => o.id === t.staffId);
  return `<div class="item"><div class="between"><div>${e ? "" : `<div class="name">${l(i?.name || "")}</div>`}<div class="${e ? "name" : "meta"}">${l(he[t.type]?.name || t.type)} \xB7 ${l(Tl(t))}</div><div class="meta">${Object.keys(t.days || {}).length} working day${Object.keys(t.days || {}).length === 1 ? "" : "s"} \xB7 ${ce(Al(t))}${t.note ? " \xB7 " + l(t.note) : ""}</div>
    ${t.cert ? `<a class="filechip" href="${l(t.cert.url)}" target="_blank" rel="noopener">Medical certificate</a>` : t.type === "sick" ? '<div class="meta bad-t">No medical certificate yet</div>' : ""}</div>${lt(a, s)}</div>
    <div class="row">${e && ["requested", "reported"].includes(t.status) && !t.cert && t.type === "sick" ? `<label class="btn small" for="cert-${t.id}">Add certificate</label><input id="cert-${t.id}" type="file" accept="image/*,application/pdf" hidden data-on="leave-cert" data-id="${t.id}">` : ""}
    ${e && t.status === "requested" ? `<button class="btn small" data-act="leave-cancel" data-id="${t.id}">Cancel request</button>` : ""}
    ${!e && St() && ["requested", "reported"].includes(t.status) ? `<button class="btn small pri" data-act="leave-decide" data-id="${t.id}" data-s="approved">${t.status === "reported" ? "Confirm" : "Approve"}</button><button class="btn small" data-act="leave-decide" data-id="${t.id}" data-s="declined">Decline</button>` : ""}
    ${!e && St() ? `<button class="btn small" data-act="leave-edit" data-id="${t.id}">Change</button>${!t.cert && t.type === "sick" ? `<label class="btn small" for="cert-${t.id}">Add certificate</label><input id="cert-${t.id}" type="file" accept="image/*,application/pdf" hidden data-on="leave-cert" data-id="${t.id}">` : ""}` : ""}</div></div>`;
}
function Cl() {
  let t = n.ui.leaveTab || "requests",
    e = Number(ht().slice(0, 4)),
    a = n.data.leave.filter((o) => ["requested", "reported"].includes(o.status)),
    s = n.data.leave
      .filter((o) => o.status === "approved" && Object.keys(o.days || {}).some((r) => r >= ht()))
      .sort((o, r) => Object.keys(o.days)[0].localeCompare(Object.keys(r.days)[0])),
    i = n.data.leave
      .filter((o) => !a.includes(o) && !s.includes(o))
      .sort((o, r) => (Object.keys(r.days || {})[0] || "").localeCompare(Object.keys(o.days || {})[0] || ""))
      .slice(0, 30);
  return `<div class="head"><div><h1>Leave</h1><p class="sub">Requests, sick leave and what everyone has left for ${e}</p></div><button class="btn pri" data-act="leave-new">Add leave for someone</button></div>
  <div class="tabs" role="group"><button type="button" data-tab="leaveTab|requests" aria-pressed="${t === "requests"}">Requests${a.length ? ` <span class="count red">${a.length}</span>` : ""}</button><button type="button" data-tab="leaveTab|balances" aria-pressed="${t === "balances"}">Balances</button><button type="button" data-tab="leaveTab|all" aria-pressed="${t === "all"}">Past leave</button></div>
  ${
    t === "balances"
      ? Dl(e)
      : t === "all"
        ? `<div class="list">${i.map((o) => ys(o)).join("") || bt("Nothing yet.")}</div>`
        : `<h2>Waiting for you (${a.length})</h2><div class="list">${a.map((o) => ys(o)).join("") || bt("No requests waiting.")}</div>
     <h2>Coming up</h2><div class="list">${s.map((o) => ys(o)).join("") || bt("No approved leave coming up.")}</div>`
  }`;
}
function Dl(t) {
  let e = Xt()
      .map((s) => {
        let i = gs(s, t);
        return `<tr><td><b>${l(s.name)}</b><br><span class="meta">${l(s.title || s.team || "")}</span></td><td class="num">${ce(i.vacE)}</td><td class="num">${ce(i.vacU)}</td><td class="num"><b class="${i.vacL < 0 ? "bad-t" : ""}">${ce(i.vacL)}</b></td><td class="num">${ce(i.sickE)}</td><td class="num">${ce(i.sickU)}</td><td class="num"><b class="${i.sickL < 0 ? "bad-t" : ""}">${ce(i.sickL)}</b></td></tr>`;
      })
      .join(""),
    a = ha(t);
  return `<div class="tblwrap"><table class="tbl"><thead><tr><th>Person</th><th class="num">Vacation</th><th class="num">Taken</th><th class="num">Left</th><th class="num">Sick leave</th><th class="num">Taken</th><th class="num">Left</th></tr></thead><tbody>${e}</tbody></table></div>
  <p class="note">Full-time (40 hours a week) in ${t}: ${a.vacHours} hours of vacation leave${a.provisional ? " (provisional)" : ""} and ${a.sickHours} hours of sick leave, less for part-timers and people who started this year. Change any person\u2019s figures, or add hours carried over from last year, in Payroll \u203A Pay settings. Urgent family leave comes off vacation leave.</p>`;
}
function Ro(t, e, a) {
  let s = St() && !n.ui.leaveFromPhone,
    i = s ? Xt() : [n.data.staff.find((p) => p.id === e)],
    o = t?.staffId || e || i[0]?.id,
    r = Object.keys(t?.days || {}).sort(),
    u = t?.type || (a ? "sick" : "vac"),
    d = t ? (Object.values(t.days)[0] ?? Lo(o)) : Lo(o);
  return `<form id="leave-form" class="stack" data-id="${l(t?.id || "")}">
    ${
      s
        ? q(
            "lv-p",
            "Person",
            Dt(
              "lv-p",
              i.map((p) => [p.id, p.name]),
              o,
            ),
          )
        : `<input type="hidden" id="lv-p" value="${l(o)}">`
    }
    ${q(
      "lv-type",
      "Type of leave",
      Dt(
        "lv-type",
        Object.entries(he)
          .filter(([p]) => s || p !== "other" || u === "other")
          .map(([p, m]) => [p, m.name + (m.note ? ` (${m.note})` : "")]),
        u,
        'data-on="lv-recalc"',
      ),
    )}
    <div class="grid2">${q("lv-from", "From", R("lv-from", r[0] || ht(), 'type="date" required data-on="lv-recalc"'))}${q("lv-to", "To (last day off)", R("lv-to", r.at(-1) || ht(), 'type="date" required data-on="lv-recalc"'))}</div>
    <div class="grid2">${q("lv-h", "Hours each day", R("lv-h", d, 'inputmode="decimal" data-on="lv-recalc"'))}${q(
      "lv-sat",
      "Saturdays",
      Dt(
        "lv-sat",
        [
          ["0", "Not a working day"],
          ["1", "Counts as a working day"],
        ],
        t && r.some((p) => Wo(p) === 6) ? "1" : "0",
        'data-on="lv-recalc"',
      ),
    )}</div>
    <p class="meta" id="lv-sum">${Mn(Fn(r[0] || ht(), r.at(-1) || ht(), d, !1))}</p>
    ${q("lv-note", u === "sick" ? "Note (optional)" : "Note for the office (optional)", R("lv-note", t?.note || ""))}
    ${t?.cert ? "" : `<div id="lv-certbox" ${u === "sick" ? "" : "hidden"}>${q("lv-cert", "Medical certificate (photo or PDF, you can add it later)", '<input id="lv-cert" type="file" accept="image/*,application/pdf">')}</div>`}
    <p class="note">Weekends and public holidays aren\u2019t counted. For half a day, change the hours.${u === "sick" ? " The first 3 days of each sickness are paid in full. From day 4 you also claim sickness benefit from Social Security, and your employer pays the difference." : ""}</p>
    <button class="btn pri" type="submit">${t ? "Save" : s ? "Add the leave" : u === "sick" ? "Report sick" : "Send the request"}</button></form>`;
}
var Mn = (t) => {
  let e = Object.keys(t).length,
    a = gt(Object.values(t).reduce((s, i) => s + Number(i), 0));
  return e ? `${e} working day${e === 1 ? "" : "s"} \xB7 ${a} hours` : "No working days in those dates.";
};
function Bn() {
  return Fn(P("lv-from"), P("lv-to"), Number(P("lv-h").replace(",", ".")) || 0, P("lv-sat") === "1");
}
async function Uo(t, e) {
  let a = await ae(t, 1800, 0.85),
    s = a === t ? (t.name.split(".").pop() || "pdf").toLowerCase() : "jpg",
    i = await n.api.upload(`companies/${n.cid}/medical/${n.user.uid}/${e}-${Date.now()}-${Ut()}.${s}`, a);
  return { url: i.url, path: i.path, at: Date.now() };
}
var Il = { leave: { render: Cl } },
  Nl = {
    "leave-new": (t) => {
      (n.ui.leaveFromPhone = !!t.dataset.id && n.route === "mine"),
        rt(t.dataset.sick ? "Report sick" : St() && !n.ui.leaveFromPhone ? "Add leave" : "Ask for leave", Ro(null, t.dataset.id, t.dataset.sick), { wide: !0 });
    },
    "leave-edit": (t) => {
      n.ui.leaveFromPhone = !1;
      let e = n.data.leave.find((a) => a.id === t.dataset.id);
      rt("Change leave", Ro(e, e.staffId), { wide: !0 });
    },
    "change:lv-recalc": () => {
      let t = document.getElementById("lv-sum");
      t && (t.textContent = Mn(Bn()));
      let e = document.getElementById("lv-certbox");
      e && (e.hidden = P("lv-type") !== "sick");
    },
    "input:lv-recalc": () => {
      let t = document.getElementById("lv-sum");
      t && (t.textContent = Mn(Bn()));
    },
    "submit:leave-form": (t) =>
      K(
        async () => {
          let e = n.data.staff.find((d) => d.id === P("lv-p")),
            a = Bn();
          if (!Object.keys(a).length) throw new Error("Those dates have no working days. Check the From and To dates.");
          let s = P("lv-type"),
            i = St() && !n.ui.leaveFromPhone,
            o = document.getElementById("lv-cert")?.files?.[0],
            r = o ? await Uo(o, e.id) : null,
            u = { staffId: e.id, uid: e.uid || "", team: e.team || "", type: s, days: a, note: P("lv-note") };
          if (t.dataset.id)
            await n.api.update(`${W("leave")}/${t.dataset.id}`, { ...u, ...(r ? { cert: r } : {}), editedBy: n.user.uid, editedAt: Date.now() });
          else {
            let d = gs(e),
              p = Object.values(a).reduce((m, c) => m + c, 0);
            !i && (s === "vac" || he[s]?.fromVac) && p > d.vacL && _t(`That\u2019s more than the ${d.vacL} vacation hours left. The office will decide.`, !0),
              await n.api.add(W("leave"), {
                ...u,
                cert: r,
                status: i ? "approved" : s === "sick" ? "reported" : "requested",
                by: n.user.uid,
                at: Date.now(),
                ...(i ? { decidedBy: n.user.uid, decidedAt: Date.now() } : {}),
              });
          }
          ut();
        },
        St() && !n.ui.leaveFromPhone ? "Leave saved." : "Sent to the office.",
      ),
    "leave-decide": (t) =>
      K(
        () => n.api.update(`${W("leave")}/${t.dataset.id}`, { status: t.dataset.s, decidedBy: n.user.uid, decidedAt: Date.now() }),
        t.dataset.s === "approved" ? "Approved. It\u2019s on the rota and in payroll." : "Declined.",
      ),
    "leave-cancel": (t) => K(() => n.api.update(`${W("leave")}/${t.dataset.id}`, { status: "cancelled" }), "Request cancelled."),
    "change:leave-cert": (t) => {
      let e = t.files?.[0];
      if (!e) return;
      let a = n.data.leave.find((s) => s.id === t.dataset.id);
      K(async () => {
        let s = await Uo(e, a.staffId);
        await n.api.update(`${W("leave")}/${a.id}`, { cert: s });
      }, "Certificate added.");
    },
  };
var ws = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"],
  Ba = [1, 2, 3, 4, 5, 6, 0],
  je = (t) => Array.from({ length: 7 }, (e, a) => Et(t, a)),
  Fa = (t) => new Date(t + "T12:00:00").getDay(),
  ja = () => {
    let t = new Date();
    return `${String(t.getHours()).padStart(2, "0")}:${String(t.getMinutes()).padStart(2, "0")}`;
  },
  El = [
    { id: "m", name: "Morning", times: "08:00-13:30", days: [1, 2, 3, 4, 5, 6], need: 1 },
    { id: "e", name: "Evening", times: "13:30-19:00", days: [1, 2, 3, 4, 5], need: 1 },
  ],
  $e = () => (n.company?.shiftTypes?.length ? n.company.shiftTypes : El),
  Hn = () => n.company?.jobHours || "07:30-16:30";
function Yt(t) {
  return t === "jobs" ? { id: "jobs", name: "Jobs", times: Hn() } : $e().find((e) => e.id === t);
}
var Ye = (t) => (t || "").replace(/-/g, "\u2013").replace(/\s*\+\s*/g, " + "),
  ql = (t) => Ne((Yt(t)?.times || "").split(/[-+]/)[0].trim()),
  zn = (t) =>
    (Yt(t)?.times || "").split("+").reduce((e, a) => {
      let [s, i] = a.split("-").map((o) => Ne(o.trim()));
      return e + (s != null && i != null && i > s ? i - s : 0);
    }, 0);
function Go(t) {
  return t.map((e) => `${e.name} | ${e.times.replace(/\+/g, " + ")} | ${jl(e.days)} | ${e.need}`).join(`
`);
}
function jl(t) {
  let e = Ba.filter((i) => t.includes(i));
  if (!e.length) return "";
  let a = e.map((i) => Ba.indexOf(i));
  return a.every((i, o) => o === 0 || i === a[o - 1] + 1) && e.length > 2 ? `${ws[e[0]]}-${ws[e.at(-1)]}` : e.map((i) => ws[i]).join(",");
}
function Yo(t) {
  let e = [];
  for (let a of t
    .split(
      `
`,
    )
    .map((s) => s.trim())
    .filter(Boolean)) {
    let [s, i, o, r] = a.split("|").map((d) => (d || "").trim());
    if (!s || !i) throw new Error(`Check this shift line: \u201C${a}\u201D. It needs a name and times, e.g. Morning | 08:00-13:30 | Mon-Sat | 1`);
    let u = i.replace(/\s+/g, "").replace(/–/g, "-");
    if (!/^\d{1,2}:\d{2}-\d{1,2}:\d{2}(\+\d{1,2}:\d{2}-\d{1,2}:\d{2})?$/.test(u))
      throw new Error(`The times for \u201C${s}\u201D should look like 08:00-13:30 (or 08:00-12:00 + 15:00-19:00 for a split).`);
    e.push({
      id:
        "s" +
        e.length +
        s
          .toLowerCase()
          .replace(/[^a-z]/g, "")
          .slice(0, 6),
      name: s,
      times: u,
      days: Bl(o || "Mon-Sat"),
      need: Math.max(0, parseInt(r, 10) || 0),
    });
  }
  return e;
}
function Bl(t) {
  let e = new Set();
  for (let a of t
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean)) {
    let [s, i] = a.split("-").map((u) => ws.findIndex((d) => d.toLowerCase() === u.trim().slice(0, 3).toLowerCase()));
    if (s < 0) continue;
    if (i == null || i < 0) {
      e.add(s);
      continue;
    }
    let o = Ba.indexOf(s),
      r = Ba.indexOf(i);
    for (; o <= r; ) e.add(Ba[o]), o++;
  }
  return [...e];
}
var Xt = () => n.data.staff.filter((t) => t.active !== !1).sort((t, e) => (t.team ? 1 : 0) - (e.team ? 1 : 0) || (t.name || "").localeCompare(e.name || "")),
  Ee = () => n.data.staff.find((t) => t.uid && t.uid === n.user?.uid),
  Ma = (t) => (t.team ? ["jobs"] : t.can && t.can.length ? t.can : $e().map((e) => e.id)),
  Ko = (t) => $e().filter((e) => e.days.includes(Fa(t))),
  Ge = (t, e) => n.data.avail.find((a) => a.week === t && a.staffId === e),
  qe = (t) => n.data.rota.find((e) => e.id === t),
  $s = (t, e, a) => t?.cells?.[e]?.[a] || "",
  Ho = (t, e) => n.data.jobs.some((a) => a.team === t && a.date === e && a.status !== "cancelled"),
  Ht = () => qn(ht());
function Zo(t) {
  let e = je(t),
    a = Xt(),
    s = {},
    i = {},
    o = {},
    r = [],
    u = [];
  a.forEach((f) => {
    (s[f.id] = {}), (i[f.id] = 0), (o[f.id] = 0);
  });
  let d = (f, v, g) => {
    if (qa(f.id, v)) return "n";
    let C = Ge(t, f.id);
    return (C && C.days?.[v]?.[g]) || "u";
  };
  for (let f of a.filter((v) => v.team)) {
    for (let g of e) Ho(f.team, g) && d(f, g, "jobs") !== "n" && ((s[f.id][g] = "jobs"), (i[f.id] += zn("jobs")), o[f.id]++);
    let v = e.filter((g) => d(f, g, "jobs") === "n" && Ho(f.team, g));
    v.length &&
      u.push(`${f.name} said they can't work ${v.map((g) => Ct(g)).join(", ")}, but ${f.team} has jobs booked then. Check the installations calendar.`);
  }
  let p = a.filter((f) => !f.team),
    m = [];
  for (let f of e) for (let v of Ko(f)) for (let g = 0; g < v.need; g++) m.push({ iso: f, t: v, who: null });
  let c = (f, v) => p.filter((g) => !s[g.id][f.iso] && Ma(g).includes(f.t.id) && v.includes(d(g, f.iso, f.t.id)) && o[g.id] < (Number(g.maxDays) || 6));
  for (let f of [
    ["y", "u"],
    ["y", "u", "p"],
  ])
    for (;;) {
      let v = m
        .filter((w) => !w.who)
        .map((w) => ({ sl: w, c: c(w, f) }))
        .filter((w) => w.c.length);
      if (!v.length) break;
      v.sort((w, k) => w.c.length - k.c.length);
      let { sl: g, c: C } = v[0];
      C.sort((w, k) => ({ y: 0, u: 1, p: 2 })[d(w, g.iso, g.t.id)] - { y: 0, u: 1, p: 2 }[d(k, g.iso, g.t.id)] || i[w.id] - i[k.id]);
      let j = C[0];
      (g.who = j.id),
        (s[j.id][g.iso] = g.t.id),
        (i[j.id] += zn(g.t.id)),
        o[j.id]++,
        d(j, g.iso, g.t.id) === "p" && u.push(`${j.name} is on ${g.t.name} ${Ct(g.iso)} although they said \u201CPrefer not\u201D: nobody else was free.`);
    }
  for (let f of m.filter((v) => !v.who)) {
    let v = r.find((g) => g.date === f.iso && g.shift === f.t.id);
    v ? v.short++ : r.push({ date: f.iso, shift: f.t.id, short: 1 });
  }
  let y = a.filter((f) => !Ge(t, f.id));
  y.length && u.unshift(`No availability from ${y.map((f) => f.name).join(", ")}, so they were treated as free.`);
  for (let f of r)
    u.push(`${Ct(f.date)}: ${Yt(f.shift)?.name} still needs ${f.short} more ${f.short === 1 ? "person" : "people"}. Nobody free said they can do it.`);
  return u.length || u.push("Every shift is covered by people who said they can do it."), { cells: s, gaps: r, why: u };
}
function Ml() {
  let t = n.ui.rotaTab || "week";
  return `<div class="head"><div><h1>Staff rota</h1><p class="sub">Availability, the week's shifts and the people on the rota</p></div></div>
  ${Rt(
    "rotaTab",
    [
      ["week", "Rota"],
      ["people", `People (${Xt().length})`],
      ["shifts", "Shift types"],
    ],
    t,
  )}
  ${t === "people" ? Ol() : t === "shifts" ? Pl() : Fl()}`;
}
function Fl() {
  let t = n.ui.rotaWeek || Et(Ht(), 7),
    e = je(t),
    a = qe(t),
    s = Xt(),
    i = s.filter((c) => Ge(t, c.id)).length,
    o = Et(t, -4),
    r = `<div class="weekhead"><button class="btn small" data-act="rota-week" data-d="-7" aria-label="Previous week">\u2039</button><b>Week of ${l(Ct(t))}</b><button class="btn small" data-act="rota-week" data-d="7" aria-label="Next week">\u203A</button>
    ${a?.status === "approved" ? lt("Approved and sent", "ok") : a ? lt("Draft", "warn") : lt("Not drafted yet")}</div>`;
  if (!s.length) return r + bt("Add the people on your rota first, in the People tab.");
  let u = `<p class="meta">Availability in from ${i} of ${s.length} people \xB7 asked by ${l(Ct(o))}${
      i < s.length
        ? ` \xB7 waiting for ${l(
            s
              .filter((c) => !Ge(t, c.id))
              .map((c) => c.name)
              .join(", "),
          )}`
        : ""
    }</p>`,
    d = `<div class="row">${a ? '<button class="btn" data-act="rota-draft">Redo the draft</button>' : '<button class="btn pri" data-act="rota-draft">Make the draft</button>'}${a && a.status !== "approved" ? '<button class="btn pri" data-act="rota-approve">Approve &amp; send to staff</button>' : ""}${a?.status === "approved" ? '<button class="btn" data-act="rota-unapprove">Change it</button>' : ""}</div>`,
    p = a ? (a.gaps || []).reduce((c, y) => c + y.short, 0) : 0,
    m = `<div class="tblwrap rota-wrap"><table class="rota"><thead><tr><th></th>${e.map((c) => `<th${c === ht() ? ' class="today"' : ""}>${l(Ct(c))}${Ve(c) ? "<small>Public holiday</small>" : ""}</th>`).join("")}</tr></thead><tbody>
    ${s
      .map(
        (c) =>
          `<tr><td class="who">${l(c.name)}<small>${l(c.team || c.title || "")}</small></td>${e
            .map((y) => {
              let f = $s(a, c.id, y),
                v = Ge(t, c.id),
                g = qa(c.id, y);
              if (g)
                return `<td><span class="sh leave">${l(he[g.type]?.name || "Leave")}<small>${g.status === "approved" ? "approved" : g.status === "reported" ? "reported" : "waiting for approval"}</small></span></td>`;
              let C = v
                ? Object.entries(v.days?.[y] || {})
                    .filter(([, j]) => j === "n")
                    .map(([j]) => Yt(j)?.name)
                    .filter(Boolean)
                : [];
              return `<td>${a ? `<button class="sh ${f ? "k-" + l(f === "jobs" ? "j" : $e().findIndex((j) => j.id === f) % 4) : "off"}" data-act="rota-cell" data-p="${c.id}" data-d="${y}" ${a.status === "approved" ? "disabled" : ""}>${f ? `${l(Yt(f)?.name || "?")}<small>${l(Ye(Yt(f)?.times))}</small>` : "Day off"}</button>` : `<span class="sh off">${C.length ? `Can't: ${l(C.join(", "))}` : "\u2013"}</span>`}</td>`;
            })
            .join("")}</tr>`,
      )
      .join("")}
    ${
      a && (a.gaps || []).length
        ? `<tr><td class="who">Still needed</td>${e
            .map(
              (c) =>
                `<td>${
                  (a.gaps || [])
                    .filter((f) => f.date === c)
                    .map((f) => `<span class="sh gap">${l(Yt(f.shift)?.name || "")}<small>needs ${f.short} more</small></span>`)
                    .join("") || ""
                }</td>`,
            )
            .join("")}</tr>`
        : ""
    }
  </tbody></table></div>`;
  return `${r}${u}${a && a.status !== "approved" ? `<div class="alert"><div><b>Draft ready to check.</b> <span class="meta">It follows everyone's availability and the jobs booked for each team. Tap a shift to change it.</span></div>${p ? lt(p + (p === 1 ? " gap" : " gaps"), "warn") : lt("All covered", "ok")}</div>` : ""}
  ${d}${m}
  ${a?.why?.length ? `<div class="item"><b>How the draft was made</b><ul class="why">${a.why.map((c) => `<li>${l(c)}</li>`).join("")}</ul></div>` : ""}`;
}
function Ol() {
  return `<div class="row"><button class="btn pri" data-act="staff-edit">Add a person</button></div>
  <p class="note">Everyone on the rota or on payroll. Link a person to their login so they can send availability, see their shifts, clock in and get payslips. Installers are linked to their team, and they clock in on the team phone.</p>
  <div class="list">${
    n.data.staff
      .slice()
      .sort((e, a) => (e.name || "").localeCompare(a.name || ""))
      .map((e) => {
        let a = n.data.users.find((s) => s.id === e.uid);
        return `<div class="item"><div class="between"><div><div class="name">${l(e.name)}${e.active === !1 ? " " + lt("Left", "bad") : ""}</div><div class="meta">${l(e.title || "")}${e.team ? " \xB7 " + l(e.team) : ""} \xB7 ${a ? "login: " + l(a.email) : e.team ? "uses the " + l(e.team) + " phone" : "no login"}${e.email ? " \xB7 payslips to " + l(e.email) : ""}</div></div><button class="btn small" data-act="staff-edit" data-id="${e.id}">Change</button></div></div>`;
      })
      .join("") || bt("Nobody added yet.")
  }</div>`;
}
function Pl() {
  return `<form id="shifts-form" class="stack card">
    <p class="note">One shift per line: <b>name | times | days | people needed</b>. For a split shift write both parts, e.g. <code>Split | 08:00-12:00 + 15:00-19:00 | Tue,Thu | 1</code>. Use 0 people for a shift that's only used when someone asks for it.</p>
    ${q("sh-text", "Shift types", Tt("sh-text", Go($e()), 6))}
    <div class="grid2">${q("sh-jobs", "Installers\u2019 working day (on days with jobs)", R("sh-jobs", Hn()))}${q(
      "sh-loc",
      "Save location when people clock in or out",
      Dt(
        "sh-loc",
        [
          ["no", "No"],
          ["yes", "Yes (staff must agree to this)"],
        ],
        n.company.clockLocation ? "yes" : "no",
      ),
    )}</div>
    <button class="btn pri" type="submit">Save shift types</button></form>`;
}
function Ll(t = {}) {
  let e = n.data.users.filter((i) => i.role !== "team"),
    a = $e(),
    s = t.can && t.can.length ? t.can : a.map((i) => i.id);
  return `<form id="staff-form" class="stack" data-id="${l(t.id || "")}">
    <div class="grid2">${q("sf-name", "Full name", R("sf-name", t.name, "required"))}${q("sf-title", "Job title", R("sf-title", t.title, 'placeholder="e.g. Showroom, Store, Installer"'))}</div>
    <div class="grid2">${q("sf-team", "Installer team (installers only)", Dt("sf-team", [["", "\u2014 not an installer \u2014"], ...(n.company.teams || []).map((i) => [i, i])], t.team || ""))}${q("sf-uid", "Their login (if they have one)", Dt("sf-uid", [["", "\u2014 no login \u2014"], ...e.map((i) => [i.id, `${i.name} \xB7 ${i.email}`])], t.uid || ""))}</div>
    <div class="grid2">${q("sf-email", "Email for payslips", R("sf-email", t.email, 'type="email"'))}${q("sf-phone", "Mobile", R("sf-phone", t.phone, 'inputmode="tel"'))}</div>
    <div class="grid2">${q("sf-max", "Most days a week", Dt("sf-max", ["1", "2", "3", "4", "5", "6", "7"], String(t.maxDays || 5)))}${q("sf-start", "Started on", R("sf-start", t.start || "", 'type="date"'))}</div>
    <fieldset class="stack" style="border:0;padding:0;margin:0;gap:6px"><legend class="meta" style="font-weight:600;margin-bottom:6px">Shifts they can do (not for installers)</legend>
      ${a.map((i) => `<label class="check"><input type="checkbox" class="sf-can" value="${l(i.id)}" ${s.includes(i.id) ? "checked" : ""}> ${l(i.name)} <span class="meta">${l(Ye(i.times))}</span></label>`).join("")}</fieldset>
    ${t.id ? `<label class="check"><input type="checkbox" id="sf-left" ${t.active === !1 ? "checked" : ""}> Has left the company (kept for payroll history)</label>` : ""}
    <button class="btn pri" type="submit">${t.id ? "Save" : "Add the person"}</button></form>`;
}
function Rl() {
  let t = Bt() === "team",
    e = t ? Xt().filter((o) => o.team === n.profile.team) : [],
    a = t ? null : Ee();
  if (!t && !a) return `<h1>My rota</h1>${bt("Your login isn\u2019t linked to the rota yet. Ask the office to link you in Staff rota \u203A People.")}`;
  if (t && !e.length)
    return `<h1>${l(n.profile.team)}</h1>${bt("Nobody is linked to this team on the rota yet. Ask the office to add the installers in Staff rota \u203A People.")}`;
  let s = n.ui.myTab || "clock",
    i = [
      ["clock", "Clock"],
      ["shifts", "Shifts"],
      ["avail", "Availability"],
      ["leave", "Leave"],
    ];
  return (
    t || i.push(["slips", "Payslips"]),
    `<h1>${t ? l(n.profile.team) : "My rota"}</h1>${Rt("myTab", i, s)}
  ${s === "leave" ? Rn(t ? e : [a]) : s === "avail" ? zl(t ? Ul(e) : a, t ? e : null) : s === "shifts" ? Wl(t ? e : [a]) : s === "slips" ? Qo() : Hl(t ? e : [a])};`.replace(
      /;$/,
      "",
    )
  );
}
function Ul(t) {
  return t.find((e) => e.id === n.ui.member) || t[0];
}
function zl(t, e) {
  let a = n.ui.availWeek || Et(Ht(), 7),
    s = je(a),
    i = Ge(a, t.id),
    o =
      n.ui.availDraft && n.ui.availDraft.key === a + t.id
        ? n.ui.availDraft
        : { key: a + t.id, days: JSON.parse(JSON.stringify(i?.days || {})), note: i?.note || "" };
  n.ui.availDraft = o;
  let r = Ma(t),
    d = qe(a)?.status === "approved",
    p = { y: "Can", p: "Prefer not", n: "Can\u2019t" },
    m = r.map((c) => Yt(c)).filter(Boolean);
  return `${e ? `<div class="row">${e.map((c) => `<button class="btn small ${c.id === t.id ? "pri" : ""}" data-act="pick-member" data-id="${c.id}">${l(c.name)}</button>`).join("")}</div>` : ""}
  <div class="weekhead"><button class="btn small" data-act="avail-week" data-d="-7" aria-label="Previous week">\u2039</button><b>Week of ${l(Ct(a))}</b><button class="btn small" data-act="avail-week" data-d="7" aria-label="Next week">\u203A</button></div>
  <p class="sub">${d ? "The rota for this week is already approved. Ask the office to change it." : `Send by ${l(Ct(Et(a, -4)))}. Tap to change: Can \u203A Prefer not \u203A Can\u2019t.`}${i ? " \xB7 Sent " + l(new Date(i.at).toLocaleDateString("en-GB", { day: "numeric", month: "short" })) : ""}</p>
  <div class="avail" style="grid-template-columns:58px repeat(${m.length},minmax(0,1fr))"><span></span>${m.map((c) => `<b>${l(c.name)}<small>${l(Ye(c.times))}</small></b>`).join("")}
  ${s
    .map(
      (c) =>
        `<b>${l(Ct(c).split(" ").slice(0, 2).join(" "))}</b>${m
          .map((y) => {
            if (!(y.id === "jobs" ? Fa(c) !== 0 : y.days.includes(Fa(c)))) return '<span class="ab x">Closed</span>';
            let v = o.days[c]?.[y.id] || "y";
            return `<button type="button" class="ab ${v}" data-act="avail-tap" data-d="${c}" data-s="${y.id}" ${d ? "disabled" : ""}>${p[v]}</button>`;
          })
          .join("")}`,
    )
    .join("")}</div>
  ${q("av-note", "Note for the office (optional)", Tt("av-note", o.note, 2, `data-on="av-note" ${d ? "disabled" : ""}`))}
  ${d ? "" : `<button class="btn pri wide" data-act="avail-send" data-id="${t.id}">${i ? "Send the changes" : "Send my availability"}</button>`}`;
}
function Wl(t) {
  return [Ht(), Et(Ht(), 7)]
    .map((a) => {
      let s = qe(a),
        i = a === Ht() ? "This week" : "Next week";
      return !s || s.status !== "approved"
        ? `<h2>${i}</h2><p class="muted">The office hasn\u2019t sent this week\u2019s rota yet.</p>`
        : `<h2>${i}</h2><div class="list">${t
            .map((o) => {
              let r = je(a)
                  .map((d) => [d, $s(s, o.id, d)])
                  .filter(([, d]) => d),
                u = r.reduce((d, [, p]) => d + zn(p), 0);
              return `<div class="item">${t.length > 1 ? `<b>${l(o.name)}</b>` : ""}${r.map(([d, p]) => `<div class="kv"><span>${l(Ct(d))}${d === ht() ? " \xB7 today" : ""}</span><b>${l(Yt(p)?.name || "")} \xB7 ${l(Ye(Yt(p)?.times))}</b></div>`).join("") || '<p class="muted">No shifts this week.</p>'}${r.length ? `<div class="kv"><span>Total</span><b>${we(u)}</b></div>` : ""}</div>`;
            })
            .join("")}</div>`;
    })
    .join("");
}
function Jo(t) {
  return n.data.clock.find((e) => e.staffId === t && e.date === ht() && !e.out);
}
function Hl(t) {
  let e = ht(),
    a = qe(Ht()),
    s = je(Ht());
  return `<p class="sub">${l(Ct(e))}${n.company.clockLocation ? " \xB7 your location is saved only when you tap the button" : ""}</p>
  ${t
    .map((i) => {
      let o = Jo(i.id),
        r = $s(a?.status === "approved" ? a : null, i.id, e),
        u = n.data.clock.filter((p) => p.staffId === i.id && s.includes(p.date)).sort((p, m) => (p.date + p.in).localeCompare(m.date + m.in)),
        d = u.reduce((p, m) => p + Ea(m), 0);
      return `<div class="card stack" style="gap:10px">
      <div class="between"><div><div class="name">${l(i.name)}</div><div class="meta">${r ? `Today: ${l(Yt(r)?.name)} \xB7 ${l(Ye(Yt(r)?.times))}` : "Not on the rota today"}</div></div>${o ? lt("Clocked in " + o.in, "ok") : ""}</div>
      <button class="clockbtn ${o ? "out" : ""}" data-act="${o ? "clock-out" : "clock-in"}" data-id="${i.id}">${o ? "Clock out" : "Clock in"}<small>${o ? "since " + l(o.in) : "now " + ja()}</small></button>
      <div>${u.map((p) => `<div class="kv"><span>${l(Ct(p.date))}</span><b>${l(p.in)} \u2013 ${l(p.out || "\u2026")}${p.out ? " \xB7 " + we(Ea(p)) : ""}</b></div>`).join("") || '<p class="muted small">No times this week yet.</p>'}
      ${u.length ? `<div class="kv"><span>This week</span><b>${we(d)}</b></div>` : ""}</div>
    </div>`;
    })
    .join("")}`;
}
var Qo = () => "";
function Vn(t) {
  Qo = t;
}
function Vl() {
  let t = n.ui.hoursWeek || Ht(),
    e = je(t),
    a = qe(t),
    s = n.data.hours.find((d) => d.id === t),
    i = Xt(),
    o = [],
    r = 0;
  for (let d of i)
    for (let p of e) {
      let m = n.data.clock.filter((g) => g.staffId === d.id && g.date === p).sort((g, C) => g.in.localeCompare(C.in)),
        c = a?.status === "approved" ? $s(a, d.id, p) : "";
      if (!m.length && !c) continue;
      let y = [],
        f = qa(d.id, p);
      if (
        (f && f.status === "approved" ? y.push([he[f.type]?.name || "Leave", "info"]) : c && !m.length && p < ht() && y.push(["No clock in", "bad"]),
        m.some((g) => !g.out) && p < ht() && y.push(["No clock out", "bad"]),
        c && m.length)
      ) {
        let g = Ne(m[0].in) - ql(c);
        g > 10 && y.push([`${g} min late`, "warn"]);
      }
      !c && m.length && a?.status === "approved" && y.push(["Not on the rota", "info"]), y.some((g) => g[1] !== "info") && r++;
      let v = m.reduce((g, C) => g + Ea(C), 0);
      o.push(
        `<tr><td><b>${l(d.name)}</b></td><td>${l(Ct(p))}${Ve(p) ? " " + lt("PH", "info") : ""}</td><td>${c ? l(Yt(c)?.name + " " + Ye(Yt(c)?.times)) : "\u2013"}</td><td>${m.map((g) => `${l(g.in)} \u2013 ${l(g.out || "?")}${g.breakMin ? ` <span class="meta">(${g.breakMin} min break)</span>` : ""}${g.edited ? ' <span class="meta">edited</span>' : ""}`).join("<br>") || "\u2013"}</td><td class="num">${v ? we(v) : "\u2013"}</td><td>${y.map(([g, C]) => lt(g, C)).join(" ") || lt("OK", "ok")}</td><td>${s ? "" : `<button class="btn small" data-act="hours-fix" data-p="${d.id}" data-d="${p}">${m.length ? "Fix" : "Add"}</button>`}</td></tr>`,
      );
    }
  let u = i
    .map((d) => {
      let p = n.data.clock.filter((f) => f.staffId === d.id && e.includes(f.date));
      if (!p.length) return "";
      let m = n.data.pay.find((f) => f.id === d.id) || {},
        c = vs(p, Number(m.otAfter) || Number(m.weekHours) || 40),
        y = Object.values(c).reduce((f, v) => ({ normal: f.normal + v.normal, ot: f.ot + v.ot, sun: f.sun + v.sun, ph: f.ph + v.ph }), {
          normal: 0,
          ot: 0,
          sun: 0,
          ph: 0,
        });
      return `<tr><td><b>${l(d.name)}</b></td><td class="num">${we(y.normal)}</td><td class="num">${y.ot ? we(y.ot) : "\u2013"}</td><td class="num">${y.sun ? we(y.sun) : "\u2013"}</td><td class="num">${y.ph ? we(y.ph) : "\u2013"}</td></tr>`;
    })
    .join("");
  return `<div class="head"><div><h1>Hours</h1><p class="sub">Clock in and out next to the approved rota</p></div>${s ? lt("Approved", "ok") : `<button class="btn pri" data-act="hours-approve" ${r ? 'data-flags="' + r + '"' : ""}>Approve the week\u2019s hours</button>`}</div>
  <div class="weekhead"><button class="btn small" data-act="hours-week" data-d="-7" aria-label="Previous week">\u2039</button><b>Week of ${l(Ct(t))}</b><button class="btn small" data-act="hours-week" data-d="7" aria-label="Next week">\u203A</button>${s ? '<button class="linkbtn" data-act="hours-unapprove">Undo approval</button>' : ""}</div>
  ${a?.status === "approved" ? "" : '<div class="alert soft"><span>There\u2019s no approved rota for this week, so times can\u2019t be compared with shifts.</span></div>'}
  ${r ? `<div class="alert soft"><span><b>${r} to check</b> before approving. Overtime starts after each person\u2019s weekly hours set in Payroll \u203A Pay settings.</span></div>` : ""}
  ${o.length ? `<div class="tblwrap"><table class="tbl"><thead><tr><th>Person</th><th>Day</th><th>Rota</th><th>Clocked</th><th class="num">Hours</th><th></th><th></th></tr></thead><tbody>${o.join("")}</tbody></table></div>` : bt("No shifts or clock times this week.")}
  ${u ? `<h2>Week totals</h2><div class="tblwrap"><table class="tbl"><thead><tr><th>Person</th><th class="num">Normal</th><th class="num">Overtime</th><th class="num">Sunday</th><th class="num">Public holiday</th></tr></thead><tbody>${u}</tbody></table></div>` : ""}
  ${s ? "" : '<div class="row"><button class="btn" data-act="hours-fix">Add missing times</button></div>'}`;
}
var Gl = { rota: { render: Ml }, hours: { render: Vl }, mine: { render: Rl } };
async function Vo() {
  return !n.company.clockLocation || !navigator.geolocation
    ? null
    : new Promise((t) =>
        navigator.geolocation.getCurrentPosition(
          (e) => t({ lat: Math.round(e.coords.latitude * 1e5) / 1e5, lng: Math.round(e.coords.longitude * 1e5) / 1e5 }),
          () => t(null),
          { timeout: 8e3, maximumAge: 6e4 },
        ),
      );
}
var Wn = {
    "rota-week": (t) => {
      (n.ui.rotaWeek = Et(n.ui.rotaWeek || Et(Ht(), 7), Number(t.dataset.d))), st();
    },
    "hours-week": (t) => {
      (n.ui.hoursWeek = Et(n.ui.hoursWeek || Ht(), Number(t.dataset.d))), st();
    },
    "avail-week": (t) => {
      (n.ui.availWeek = Et(n.ui.availWeek || Et(Ht(), 7), Number(t.dataset.d))), (n.ui.availDraft = null), st();
    },
    "pick-member": (t) => {
      (n.ui.member = t.dataset.id), (n.ui.availDraft = null), st();
    },
    "rota-draft": () => {
      let t = n.ui.rotaWeek || Et(Ht(), 7),
        e = () =>
          K(async () => {
            let a = Zo(t);
            await n.api.set(`${W("rota")}/${t}`, { week: t, status: "draft", cells: a.cells, gaps: a.gaps, why: a.why, madeAt: Date.now() }, !1), ut();
          }, "Draft ready. Check it, then approve.");
      qe(t)
        ? rt(
            "Redo the draft?",
            '<p class="sub">Any changes you made by hand to this week will be replaced.</p><div class="row"><button class="btn pri" data-act="rota-draft-yes">Yes, redo it</button><button class="btn" data-act="modal-close">Keep my changes</button></div>',
            { noFocus: !0 },
          )
        : e(),
        (Wn["rota-draft-yes"] = e);
    },
    "rota-cell": (t) => {
      let e = n.ui.rotaWeek || Et(Ht(), 7),
        a = n.data.staff.find((u) => u.id === t.dataset.p),
        s = t.dataset.d,
        i = Ge(e, a.id),
        o = [
          ...Ma(a)
            .map((u) => Yt(u))
            .filter(Boolean),
          ...(a.team ? [] : $e().filter((u) => !Ma(a).includes(u.id))),
        ],
        r = { y: "can", p: "prefers not", n: "can\u2019t", u: "didn\u2019t say" };
      rt(
        `${a.name} \xB7 ${Ct(s)}`,
        `<div class="list">${o
          .map((u) => {
            let d = i?.days?.[s]?.[u.id] || (i ? "y" : "u");
            return `<button class="item clickable" data-act="rota-set" data-p="${a.id}" data-d="${s}" data-s="${u.id}"><div class="between"><b>${l(u.name)} <span class="meta">${l(Ye(u.times))}</span></b>${lt(r[d], d === "n" ? "bad" : d === "p" ? "warn" : d === "y" ? "ok" : "")}</div></button>`;
          })
          .join("")}
      <button class="item clickable" data-act="rota-set" data-p="${a.id}" data-d="${s}" data-s=""><b>Day off</b></button></div>`,
        { noFocus: !0 },
      );
    },
    "rota-set": (t) => {
      let e = n.ui.rotaWeek || Et(Ht(), 7),
        a = qe(e),
        s = JSON.parse(JSON.stringify(a.cells || {}));
      s[t.dataset.p] = { ...(s[t.dataset.p] || {}), [t.dataset.d]: t.dataset.s };
      let i = t.dataset.d,
        o = (a.gaps || []).filter((r) => r.date !== i);
      for (let r of Ko(i)) {
        let u = Object.values(s).filter((d) => d[i] === r.id).length;
        u < r.need && o.push({ date: i, shift: r.id, short: r.need - u });
      }
      K(async () => {
        await n.api.update(`${W("rota")}/${e}`, { cells: s, gaps: o }), ut();
      });
    },
    "rota-approve": () => {
      let t = n.ui.rotaWeek || Et(Ht(), 7),
        a = (qe(t).gaps || []).reduce((s, i) => s + i.short, 0);
      rt(
        "Approve and send?",
        `<p class="sub">Everyone on the rota will see their shifts for the week of ${l(Ct(t))} in the app.${a ? ` <b>${a} shift${a === 1 ? " is" : "s are"} still not covered.</b>` : ""}</p><div class="row"><button class="btn pri" data-act="rota-approve-yes">Approve &amp; send</button><button class="btn" data-act="modal-close">Not yet</button></div>`,
        { noFocus: !0 },
      );
    },
    "rota-approve-yes": () => {
      let t = n.ui.rotaWeek || Et(Ht(), 7);
      K(async () => {
        await n.api.update(`${W("rota")}/${t}`, { status: "approved", approvedAt: Date.now(), approvedBy: n.user.uid }), ut();
      }, "Rota approved. Staff can see their shifts.");
    },
    "rota-unapprove": () => {
      let t = n.ui.rotaWeek || Et(Ht(), 7);
      K(() => n.api.update(`${W("rota")}/${t}`, { status: "draft" }), "Back to draft. Approve again when you\u2019re done.");
    },
    "staff-edit": (t) => {
      let e = n.data.staff.find((a) => a.id === t.dataset.id) || {};
      rt(e.id ? `Change ${e.name}` : "Add a person", Ll(e), { wide: !0 });
    },
    "submit:staff-form": (t) =>
      K(async () => {
        let e = {
          name: P("sf-name"),
          title: P("sf-title"),
          team: P("sf-team"),
          uid: P("sf-uid"),
          email: P("sf-email"),
          phone: P("sf-phone"),
          maxDays: Number(P("sf-max")) || 5,
          start: P("sf-start"),
          can: [...document.querySelectorAll(".sf-can:checked")].map((a) => a.value),
        };
        if (!e.name) throw new Error("Add their name.");
        if (e.uid && n.data.staff.some((a) => a.uid === e.uid && a.id !== t.dataset.id))
          throw new Error("That login is already linked to someone else on the rota.");
        t.dataset.id
          ? ((e.active = !Ft("sf-left")), await n.api.update(`${W("staff")}/${t.dataset.id}`, e))
          : await n.api.add(W("staff"), { ...e, active: !0, createdAt: Date.now() }),
          ut();
      }, "Saved."),
    "submit:shifts-form": () =>
      K(async () => {
        let t = Yo(document.getElementById("sh-text").value);
        if (!t.length) throw new Error("Add at least one shift type.");
        for (let a of t) {
          let s = $e().find((i) => i.name.toLowerCase() === a.name.toLowerCase());
          s && (a.id = s.id);
        }
        let e = P("sh-jobs").replace(/\s+/g, "").replace(/–/g, "-");
        if (!/^\d{1,2}:\d{2}-\d{1,2}:\d{2}$/.test(e)) throw new Error("The installers\u2019 working day should look like 07:30-16:30.");
        await n.api.update(`companies/${n.cid}`, { shiftTypes: t, jobHours: e, clockLocation: P("sh-loc") === "yes" });
      }, "Shift types saved."),
    "avail-tap": (t) => {
      let e = n.ui.availDraft,
        a = t.dataset.d,
        s = t.dataset.s,
        i = e.days[a]?.[s] || "y",
        o = { y: "p", p: "n", n: "y" }[i];
      (e.days[a] = { ...(e.days[a] || {}), [s]: o }), st();
    },
    "input:av-note": (t) => {
      n.ui.availDraft && (n.ui.availDraft.note = t.value);
    },
    "avail-send": (t) => {
      let e = n.data.staff.find((o) => o.id === t.dataset.id),
        a = n.ui.availWeek || Et(Ht(), 7),
        s = n.ui.availDraft,
        i = {};
      for (let o of je(a)) {
        i[o] = {};
        for (let r of Ma(e)) {
          let u = Yt(r);
          (r === "jobs" ? Fa(o) !== 0 : u?.days?.includes(Fa(o))) && (i[o][r] = s.days[o]?.[r] || "y");
        }
      }
      K(async () => {
        await n.api.set(
          `${W("avail")}/${a}_${e.id}`,
          { week: a, staffId: e.id, uid: e.uid || "", team: e.team || "", days: i, note: P("av-note"), at: Date.now(), by: n.user.uid },
          !1,
        ),
          (n.ui.availDraft = null);
      }, "Availability sent to the office.");
    },
    "clock-in": (t) => {
      let e = n.data.staff.find((a) => a.id === t.dataset.id);
      K(async () => {
        let a = await Vo();
        await n.api.add(W("clock"), {
          staffId: e.id,
          uid: e.uid || "",
          team: e.team || "",
          by: n.user.uid,
          date: ht(),
          in: ja(),
          out: "",
          inLoc: a,
          outLoc: null,
          at: Date.now(),
        });
      }, `${e.name}: clocked in at ${ja()}.`);
    },
    "clock-out": (t) => {
      let e = Jo(t.dataset.id);
      K(async () => {
        let a = await Vo();
        await n.api.update(`${W("clock")}/${e.id}`, { out: ja(), outLoc: a });
      }, `Clocked out at ${ja()}.`);
    },
    "hours-fix": (t) => {
      let e = t.dataset.p,
        a = t.dataset.d || ht(),
        s = e ? n.data.clock.filter((o) => o.staffId === e && o.date === a) : [],
        i = s[0] || {};
      rt(
        s.length ? "Fix the times" : "Add times",
        `<form id="fix-form" class="stack" data-id="${l(i.id || "")}">
      <div class="grid2">${q(
        "fx-p",
        "Person",
        Dt(
          "fx-p",
          Xt().map((o) => [o.id, o.name]),
          e || "",
        ),
      )}${q("fx-d", "Day", R("fx-d", a, 'type="date"'))}</div>
      <div class="grid2">${q("fx-in", "Clock in", R("fx-in", i.in || "", 'type="time" required'))}${q("fx-out", "Clock out", R("fx-out", i.out || "", 'type="time" required'))}</div>
      ${q("fx-break", "Unpaid break (minutes)", R("fx-break", i.breakMin || 0, 'inputmode="numeric"'))}
      ${s.length > 1 ? `<p class="note">${s.length} times saved for this day. This changes the first one.</p>` : ""}
      <div class="row"><button class="btn pri" type="submit">Save</button>${i.id ? `<button class="btn danger" type="button" data-act="hours-del" data-id="${i.id}">Delete these times</button>` : ""}</div></form>`,
      );
    },
    "submit:fix-form": (t) =>
      K(async () => {
        let e = n.data.staff.find((s) => s.id === P("fx-p")),
          a = {
            staffId: e.id,
            uid: e.uid || "",
            team: e.team || "",
            date: P("fx-d"),
            in: P("fx-in"),
            out: P("fx-out"),
            breakMin: Number(P("fx-break")) || 0,
            edited: !0,
            editedBy: n.user.uid,
          };
        if (Ne(a.out) <= Ne(a.in)) throw new Error("Clock out must be after clock in.");
        t.dataset.id
          ? await n.api.update(`${W("clock")}/${t.dataset.id}`, a)
          : await n.api.add(W("clock"), { ...a, by: n.user.uid, inLoc: null, outLoc: null, at: Date.now() }),
          ut();
      }, "Times saved."),
    "hours-del": (t) =>
      K(async () => {
        await n.api.del(`${W("clock")}/${t.dataset.id}`), ut();
      }, "Times deleted."),
    "hours-approve": (t) => {
      let e = () =>
        K(async () => {
          let a = n.ui.hoursWeek || Ht();
          await n.api.set(`${W("hours")}/${a}`, { approved: !0, by: n.user.uid, at: Date.now() }), ut();
        }, "Hours approved for payroll.");
      t.dataset.flags
        ? ((Wn["hours-approve-yes"] = e),
          rt(
            "Approve with things to check?",
            `<p class="sub">${t.dataset.flags} line${t.dataset.flags === "1" ? "" : "s"} still show a problem, like a missing clock-out. Those hours may be wrong on the payslip.</p><div class="row"><button class="btn" data-act="modal-close">Check them first</button><button class="btn pri" data-act="hours-approve-yes">Approve anyway</button></div>`,
            { noFocus: !0 },
          ))
        : e();
    },
    "hours-unapprove": () => K(() => n.api.del(`${W("hours")}/${n.ui.hoursWeek || Ht()}`), "Approval removed."),
  },
  Yl = () => At("payroll");
var Qn = {};
Gt(Qn, { actions: () => ec, isManager: () => St, meStaff: () => Ee, payLines: () => fa, screens: () => tc });
var Mt = (t) => "\u20AC" + (Number(t) || 0).toLocaleString("en-GB", { minimumFractionDigits: 2, maximumFractionDigits: 2 }),
  ne = () => ht().slice(0, 7),
  Kl = (t, e) => {
    let [a, s] = t.split("-").map(Number),
      i = new Date(a, s - 1 + e, 1);
    return `${i.getFullYear()}-${String(i.getMonth() + 1).padStart(2, "0")}`;
  },
  Qt = (t) => new Date(t + "-15T12:00").toLocaleDateString("en-GB", { month: "long", year: "numeric" }),
  Be = (t) => n.data.payruns.find((e) => e.id === t),
  Me = (t) => n.data.pay.find((e) => e.id === t);
function Zl(t) {
  return n.data.staff
    .filter((e) => Me(e.id) && (e.active !== !1 || (e.leftOn && e.leftOn.slice(0, 7) >= t)) && (!e.start || e.start.slice(0, 7) <= t))
    .sort((e, a) => (e.name || "").localeCompare(a.name || ""));
}
function fa(t) {
  let e = Be(t);
  if (e && e.status !== "draft" && e.lines) return e.lines;
  let a = e?.adj || {};
  return Zl(t).map((s) => {
    let i = { ...Me(s.id), start: s.start },
      o = n.data.clock.filter((d) => d.staffId === s.id),
      r = vs(o, Number(i.otAfter) || Number(i.weekHours) || 40),
      u = Po(t, i, r, a[s.id] || [], Ln(s, t), { sickTopUp: n.company.sickTopUp !== !1 });
    return {
      staffId: s.id,
      name: s.name,
      title: s.title || s.team || "",
      email: s.email || "",
      uid: s.uid || "",
      idCard: i.idCard || "",
      iban: i.iban || "",
      taxStatus: i.taxStatus || "single",
      payBy: i.payBy || "hour",
      ...u,
    };
  });
}
function Kn(t) {
  let e = { gross: 0, net: 0, tax: 0, sscEe: 0, sscEr: 0, mat: 0, cost: 0 };
  for (let a of t) for (let s of Object.keys(e)) e[s] = gt(e[s] + (a[s] || 0));
  return (e.fs5 = gt(e.tax + e.sscEe + e.sscEr + e.mat)), e;
}
var er = (t) =>
  [
    ...new Set(
      n.data.clock
        .filter((a) => a.date.startsWith(t))
        .map((a) => {
          let s = new Date(a.date + "T12:00:00");
          return s.setDate(s.getDate() - ((s.getDay() + 6) % 7)), s.toISOString().slice(0, 10);
        }),
    ),
  ]
    .filter((a) => !n.data.hours.some((s) => s.id === a))
    .sort();
function Jl() {
  let t = n.ui.payYm || ne(),
    a = Be(t)?.status || "draft",
    s = fa(t),
    i = Kn(s),
    o = ha(Number(t.slice(0, 4))),
    r = Bt() === "owner" || n.isAdmin,
    u = Xt().filter((v) => !Me(v.id)),
    d = er(t),
    p = s.filter((v) => v.net < 0),
    m = n.data.mail.filter((v) => v.ym === t),
    c = (v) => m.filter((g) => g.staffId === v).sort((g, C) => C.at - g.at)[0],
    y = a === "approved" ? lt("Approved", "ok") : a === "final" ? lt("Finalised, waiting for approval", "warn") : lt("Draft"),
    f =
      a === "draft"
        ? `<button class="btn pri" data-act="pay-final" ${s.length ? "" : "disabled"}>Finalise</button>`
        : a === "final"
          ? r
            ? '<button class="btn" data-act="pay-reopen">Back to draft</button><button class="btn" data-act="pay-approve" data-send="0">Approve only</button><button class="btn pri" data-act="pay-approve" data-send="1">Approve &amp; send all</button>'
            : '<button class="btn" data-act="pay-reopen">Back to draft</button>'
          : '<button class="btn pri" data-act="pay-send-all">Send all payslips</button>';
  return `<div class="head"><div><h1>Payroll \xB7 ${l(Qt(t))}</h1><p class="sub">${s.length} ${s.length === 1 ? "person" : "people"} on payroll \xB7 ${s[0]?.weeks || 0} Mondays this month for social security</p></div><div class="row">${y}</div></div>
  <div class="weekhead"><button class="btn small" data-act="pay-month" data-d="-1" aria-label="Previous month">\u2039</button><b>${l(Qt(t))}</b><button class="btn small" data-act="pay-month" data-d="1" aria-label="Next month">\u203A</button></div>
  ${o.provisional ? `<div class="alert soft"><span><b>${t.slice(0, 4)} rates are provisional.</b> ${l(o.source)}. The official tax and NI tables will be loaded as soon as they\u2019re published.</span></div>` : ""}
  ${a === "draft" && d.length ? `<div class="alert soft"><span><b>Hours not approved yet</b> for the week${d.length === 1 ? "" : "s"} of ${d.map((v) => l(new Date(v + "T12:00").toLocaleDateString("en-GB", { day: "numeric", month: "short" }))).join(", ")}. <a href="#/hours">Check them in Hours</a> before finalising.</span></div>` : ""}
  ${u.length ? `<div class="alert soft"><span><b>No pay settings yet:</b> ${u.map((v) => l(v.name)).join(", ")}. They\u2019re left out until you add them.</span></div>` : ""}
  ${p.length ? `<div class="alert" style="border-color:var(--bad);background:var(--bad-soft)"><span><b>Net pay below zero for ${p.map((v) => l(v.name)).join(", ")}.</b> Usually this is a part-timer with very few hours paying the fixed weekly social security. Tick \u201C10% option\u201D in their pay settings, or check the hours.</span></div>` : ""}
  <div class="stats"><div class="stat"><span>Gross pay</span><b>${Mt(i.gross)}</b></div><div class="stat"><span>Net to staff</span><b>${Mt(i.net)}</b></div><div class="stat"><span>Due on the FS5</span><b>${Mt(i.fs5)}</b></div><div class="stat"><span>Total cost</span><b>${Mt(i.cost)}</b></div></div>
  <div class="row">${f}</div>
  ${
    s.length
      ? `<div class="tblwrap"><table class="tbl"><thead><tr><th>Person</th><th class="num">Hours</th><th class="num">Gross</th><th class="num">NI</th><th class="num">Tax</th><th class="num">Net pay</th><th class="num">Your NI + maternity</th><th></th></tr></thead><tbody>
    ${s
      .map((v) => {
        let g = c(v.staffId);
        return `<tr><td><b>${l(v.name)}</b><br><span class="meta">${l(v.title)}</span></td><td class="num">${v.payBy === "month" ? "salary" : Math.round((v.hrs.normal + v.hrs.ot + v.hrs.sun + v.hrs.ph) * 10) / 10 + " h"}${v.hrs.leave ? `<br><span class="meta">+ ${Math.round(v.hrs.leave * 10) / 10} h leave</span>` : ""}</td><td class="num"><b>${Mt(v.gross)}</b></td><td class="num">${Mt(v.sscEe)}</td><td class="num">${Mt(v.tax)}</td><td class="num"><b>${Mt(v.net)}</b></td><td class="num">${Mt(v.sscEr + v.mat)}</td>
      <td><div class="row" style="flex-wrap:nowrap">${a === "draft" ? `<button class="btn small" data-act="pay-adj" data-id="${v.staffId}">Extras</button><button class="btn small" data-act="pay-settings" data-id="${v.staffId}">Settings</button>` : `<button class="btn small" data-act="slip-view" data-ym="${t}" data-id="${v.staffId}">Payslip</button>`}${a === "approved" ? `<button class="btn small" data-act="slip-send" data-id="${v.staffId}">${g ? "Send again" : "Send"}</button>` : ""}</div>
      ${g ? `<div class="meta small">${g.status === "sent" ? "Emailed " : g.status === "error" ? '<span class="bad-t">Email failed</span> ' : "Waiting to email "}${l(new Date(g.at).toLocaleDateString("en-GB", { day: "numeric", month: "short" }))}</div>` : ""}</td></tr>`;
      })
      .join("")}
    </tbody><tfoot><tr><td>Total</td><td></td><td class="num">${Mt(i.gross)}</td><td class="num">${Mt(i.sscEe)}</td><td class="num">${Mt(i.tax)}</td><td class="num">${Mt(i.net)}</td><td class="num">${Mt(i.sscEr + i.mat)}</td><td></td></tr></tfoot></table></div>`
      : bt("Nobody on payroll yet. Add people in Staff rota \u203A People, then their pay settings here.")
  }
  <div class="row"><button class="btn small" data-act="pay-settings-list">Pay settings for everyone</button></div>
  <div class="grid2">
    <div class="card stack" style="gap:6px"><h3>FS5 for ${l(Qt(t))}</h3>
      <div class="kv"><span>Tax deducted (FSS)</span><b>${Mt(i.tax)}</b></div>
      <div class="kv"><span>Social security, employees</span><b>${Mt(i.sscEe)}</b></div>
      <div class="kv"><span>Social security, employer</span><b>${Mt(i.sscEr)}</b></div>
      <div class="kv"><span>Maternity fund</span><b>${Mt(i.mat)}</b></div>
      <div class="kv"><span>Pay by ${l(zt(jn(t)))}</span><b>${Mt(i.fs5)}</b></div>
      <button class="btn small" style="align-self:flex-start" data-act="pay-fs5">Download FS5 figures</button></div>
    <div class="card stack" style="gap:6px"><h3>Year totals for FS3s \xB7 ${t.slice(0, 4)}</h3>
      <p class="note">Gross, tax and social security per person from all approved months this year. FS3s and the FS7 are due by 15 February.</p>
      <button class="btn small" style="align-self:flex-start" data-act="pay-fs3" data-y="${t.slice(0, 4)}">Download year totals</button>
      <p class="note">Rates used: ${l(o.source)}. Statutory bonus \u20AC${o.bonus.toFixed(2)} (June, December), weekly allowance \u20AC${o.allowance.toFixed(2)} (March, September), pro rata for part-timers.</p></div>
  </div>`;
}
function Ql(t) {
  let e = Me(t.id) || { payBy: "hour", weekHours: 40, otRate: 1.5, sunRate: 2, phRate: 2, taxStatus: "single" };
  return `<form id="pay-form" class="stack" data-id="${t.id}">
    <div class="grid2">${q(
      "pf-by",
      "Paid by",
      Dt(
        "pf-by",
        [
          ["hour", "The hour"],
          ["month", "Monthly salary"],
        ],
        e.payBy,
      ),
    )}${q("pf-rate", e.payBy === "month" ? "Monthly salary (\u20AC)" : "Rate (\u20AC an hour, or the monthly salary)", R("pf-rate", e.rate ?? "", 'inputmode="decimal" required'))}</div>
    <div class="grid2">${q("pf-week", "Contract hours a week (for bonuses and part-time pro rata)", R("pf-week", e.weekHours ?? 40, 'inputmode="decimal"'))}${q("pf-otafter", "Overtime after (hours a week)", R("pf-otafter", e.otAfter ?? e.weekHours ?? 40, 'inputmode="decimal"'))}</div>
    ${q(
      "pf-ot",
      "Overtime pay",
      Dt(
        "pf-ot",
        [
          ["1.5", "Time and a half (\xD71.5)"],
          ["1.75", "\xD71.75"],
          ["2", "Double (\xD72)"],
          ["1", "Normal rate (\xD71)"],
        ],
        String(e.otRate ?? 1.5),
      ),
    )}
    <div class="grid2">${q(
      "pf-sun",
      "Sunday / rest day",
      Dt(
        "pf-sun",
        [
          ["2", "Double (\xD72)"],
          ["1.5", "\xD71.5"],
          ["1", "Normal rate"],
        ],
        String(e.sunRate ?? 2),
      ),
    )}${q(
      "pf-ph",
      "Public holiday worked",
      Dt(
        "pf-ph",
        [
          ["2", "Double (\xD72)"],
          ["2.5", "\xD72.5"],
          ["1.5", "\xD71.5"],
        ],
        String(e.phRate ?? 2),
      ),
    )}</div>
    <div class="grid2">${q("pf-tax", "Tax status (from their FS4)", Dt("pf-tax", Object.entries(En), e.taxStatus || "single"))}${q("pf-born", "Year of birth (for social security)", R("pf-born", e.born ?? "", 'inputmode="numeric" placeholder="e.g. 1990"'))}</div>
    <div class="grid2">${q("pf-id", "ID card number", R("pf-id", e.idCard ?? ""))}${q("pf-iban", "IBAN for wages", R("pf-iban", e.iban ?? ""))}</div>
    <h3 style="margin-top:6px">Leave</h3>
    <div class="grid2">${q("pf-vac", "Vacation hours this year (empty = worked out for you)", R("pf-vac", e.vacHours ?? "", 'inputmode="decimal"'))}${q("pf-carry", "Vacation hours carried over from last year", R("pf-carry", e.vacCarried ?? "", 'inputmode="decimal"'))}</div>
    <div class="grid2">${q("pf-sick", "Sick leave hours this year (empty = worked out for you)", R("pf-sick", e.sickHours ?? "", 'inputmode="decimal"'))}<label class="check" style="align-self:end"><input type="checkbox" id="pf-sickhi" ${e.sickHigher ? "checked" : ""}> Gets the higher sickness benefit (married and supporting their spouse, or a single parent)</label></div>
    <label class="check"><input type="checkbox" id="pf-catb" ${e.catB10 ? "checked" : ""}> 10% option for social security (pay under the minimum wage, e.g. few part-time hours)</label>
    <label class="check"><input type="checkbox" id="pf-u18" ${e.under18 ? "checked" : ""}> Under 18</label>
    <label class="check"><input type="checkbox" id="pf-student" ${e.student ? "checked" : ""}> Full-time student (category E / F)</label>
    <p class="note">The part-time tax rate (10%) is for people who have declared part-time work on their FS4. Pay, ID card and IBAN are only seen by the owner and office.</p>
    <button class="btn pri" type="submit">Save pay settings</button></form>`;
}
var Xo = (t) => {
  let e = /^#?([0-9a-f]{6})$/i.exec(t || "");
  return e ? [0, 2, 4].map((a) => parseInt(e[1].slice(a, a + 2), 16)) : [51, 65, 85];
};
async function Zn(t, e, a) {
  let [{ jsPDF: s }, i, o] = await Promise.all([
      import("./jspdf.es.min-3LJQGA74.js"),
      import("./DejaVuSans-I3ZWHLX3.js"),
      import("./DejaVuSans-Bold-5WS5GVTG.js"),
    ]),
    r = n.company,
    u = r.invoice || {},
    d = new s({ unit: "mm", format: "a4" });
  d.addFileToVFS("DV.ttf", i.default), d.addFont("DV.ttf", "DV", "normal"), d.addFileToVFS("DVB.ttf", o.default), d.addFont("DVB.ttf", "DV", "bold");
  let p = Xo(r.brand),
    m = 18,
    c = 192,
    y = 20;
  d.setFillColor(...p),
    d.roundedRect(m, y - 2, 14, 14, 3, 3, "F"),
    d.setTextColor(255),
    d.setFont("DV", "bold"),
    d.setFontSize(10),
    d.text(
      (r.name || "")
        .split(/\s+/)
        .map((w) => w[0])
        .join("")
        .slice(0, 2)
        .toUpperCase(),
      m + 7,
      y + 7,
      { align: "center" },
    ),
    d.setTextColor(24, 33, 43),
    d.setFontSize(13),
    d.text(u.legalName || r.name || "", m + 18, y + 3),
    d.setFont("DV", "normal"),
    d.setFontSize(9),
    d.setTextColor(86, 98, 112),
    d.text([u.address, u.phone].filter(Boolean).join(" \xB7 "), m + 18, y + 8.5),
    d.setFont("DV", "bold"),
    d.setFontSize(20),
    d.setTextColor(24, 33, 43),
    d.text("Payslip", c, y + 3, { align: "right" }),
    d.setFont("DV", "normal"),
    d.setFontSize(9.5),
    d.setTextColor(86, 98, 112),
    d.text(Qt(e), c, y + 9, { align: "right" }),
    (y += 17),
    d.setDrawColor(...p),
    d.setLineWidth(0.8),
    d.line(m, y, c, y),
    (y += 8),
    d.setTextColor(24, 33, 43),
    d.setFont("DV", "bold"),
    d.setFontSize(11),
    d.text(t.name, m, y),
    d.setFont("DV", "normal"),
    d.setFontSize(9.5),
    d.setTextColor(86, 98, 112),
    d.text(
      [
        [t.idCard ? "ID " + t.idCard : "", t.title].filter(Boolean).join(" \xB7 "),
        `Tax: ${En[t.taxStatus] || t.taxStatus} \xB7 Social security category ${t.cat}`,
      ],
      m,
      y + 5,
    );
  let f =
    t.payBy === "month"
      ? "Monthly salary"
      : `Hours: ${gt(t.hrs.normal)} normal${t.hrs.ot ? ` + ${gt(t.hrs.ot)} overtime` : ""}${t.hrs.sun ? ` + ${gt(t.hrs.sun)} Sunday` : ""}${t.hrs.ph ? ` + ${gt(t.hrs.ph)} public holiday` : ""}${t.hrs.leave ? ` + ${gt(t.hrs.leave)} leave` : ""}`;
  d.text([t.iban ? "IBAN " + t.iban : "", f].filter(Boolean), c, y, { align: "right" }), (y += 16);
  let v = (w, k, $, A, N, I) => {
      let T = y;
      d.setFont("DV", "bold"),
        d.setFontSize(9),
        d.setTextColor(86, 98, 112),
        d.text($, w, T),
        d.text("\u20AC", w + k, T, { align: "right" }),
        (T += 2),
        d.setDrawColor(221, 226, 231),
        d.setLineWidth(0.3),
        d.line(w, T, w + k, T),
        (T += 6),
        d.setFont("DV", "normal"),
        d.setFontSize(9.5),
        d.setTextColor(24, 33, 43);
      for (let [D, x] of A) {
        let E = d.splitTextToSize(D, k - 24);
        d.text(E, w, T), d.text(x.toLocaleString("en-GB", { minimumFractionDigits: 2 }), w + k, T, { align: "right" }), (T += 5 * E.length + 2);
      }
      return (
        d.line(w, T - 3, w + k, T - 3),
        (T += 2),
        d.setFont("DV", "bold"),
        d.text(N, w, T),
        d.text(I.toLocaleString("en-GB", { minimumFractionDigits: 2 }), w + k, T, { align: "right" }),
        T
      );
    },
    g = gt(t.ded.reduce((w, k) => w + k[1], 0)),
    C = v(m, 82, "EARNINGS", t.earn, "Gross", t.gross),
    j = v(110, 82, "DEDUCTIONS", t.ded, "Total deductions", g);
  return (
    (y = Math.max(C, j) + 10),
    d.setFillColor(...Xo("#eef1f5")),
    d.setDrawColor(...p),
    d.roundedRect(m, y, c - m, 16, 3, 3, "FD"),
    d.setTextColor(24, 33, 43),
    d.setFont("DV", "bold"),
    d.setFontSize(12),
    d.text("Net pay", m + 6, y + 10),
    d.setFontSize(17),
    d.text(Mt(t.net), c - 6, y + 10.5, { align: "right" }),
    (y += 26),
    d.setFontSize(9),
    d.setTextColor(86, 98, 112),
    d.text(`YEAR TO DATE (JAN \u2013 ${Qt(e).split(" ")[0].toUpperCase()} ${e.slice(0, 4)})`, m, y),
    (y += 6),
    d.setFont("DV", "normal"),
    d.setTextColor(24, 33, 43),
    d.setFontSize(9.5),
    d.text(`Gross ${Mt(a.gross)}   \xB7   Tax ${Mt(a.tax)}   \xB7   Social security ${Mt(a.sscEe)}`, m, y),
    (y += 10),
    d.setTextColor(86, 98, 112),
    d.setFontSize(8.5),
    d.text(
      d.splitTextToSize(
        `Your employer also pays social security of ${Mt(t.sscEr)} and maternity fund of ${Mt(t.mat)} for you. These are not taken from your pay.${t.provisional ? " Worked out with provisional rates for the year." : ""}`,
        c - m,
      ),
      m,
      y,
    ),
    d.text(`Made with SiteToFit for ${r.name}`, m, 285),
    d.output("blob")
  );
}
function Jn(t, e) {
  let a = e.slice(0, 4),
    s = { gross: 0, tax: 0, sscEe: 0 },
    i = fa(e).find((o) => o.staffId === t);
  for (let o of n.data.payruns.filter((r) => r.id.startsWith(a) && r.id < e && r.status === "approved")) {
    let r = (o.lines || []).find((u) => u.staffId === t);
    r && ((s.gross += r.gross), (s.tax += r.tax), (s.sscEe += r.sscEe));
  }
  return i && ((s.gross += i.gross), (s.tax += i.tax), (s.sscEe += i.sscEe)), { gross: gt(s.gross), tax: gt(s.tax), sscEe: gt(s.sscEe) };
}
async function Yn(t, e) {
  if (!t.email) return !1;
  let a = await Zn(t, e, t.ytd || Jn(t.staffId, e)),
    s = `companies/${n.cid}/payslips/${e}/${t.staffId}.pdf`;
  await n.api.upload(s, a);
  let i = n.company;
  return (
    await n.api.add(W("mail"), {
      kind: "payslip",
      ym: e,
      staffId: t.staffId,
      to: t.email,
      replyTo: i.invoice?.email || i.contact?.email || "",
      fromName: i.name,
      subject: `Your payslip for ${Qt(e)} \xB7 ${i.name}`,
      text: `Hi ${t.name.split(" ")[0]},

Your payslip for ${Qt(e)} is attached. Net pay: ${Mt(t.net)}.

If anything looks wrong, reply to this email.

${i.name}`,
      pdfPath: s,
      fileName: `Payslip ${Qt(e)} - ${t.name}.pdf`,
      status: "queued",
      at: Date.now(),
      by: n.user.uid,
    }),
    !0
  );
}
function ks(t, e) {
  let a = document.createElement("a");
  (a.href = URL.createObjectURL(t)),
    (a.download = e),
    document.body.appendChild(a),
    a.click(),
    setTimeout(() => {
      URL.revokeObjectURL(a.href), a.remove();
    }, 1e3);
}
var tr = (t) =>
  t.map((e) =>
    e
      .map((a) => {
        let s = String(a ?? "");
        return /[",\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
      })
      .join(","),
  ).join(`
`);
function Xl() {
  return `<p class="sub">Payslips appear here once the month is approved.</p><div class="list">${
    n.data.payslips
      .slice()
      .sort((e, a) => a.ym.localeCompare(e.ym))
      .map(
        (e) =>
          `<div class="item"><div class="between"><div><div class="name">${l(Qt(e.ym))}</div><div class="meta">Net pay ${Mt(e.line.net)} \xB7 gross ${Mt(e.line.gross)}</div></div><button class="btn small" data-act="my-slip" data-id="${e.id}">Open PDF</button></div></div>`,
      )
      .join("") || bt("No payslips yet.")
  }</div>`;
}
Vn(Xl);
var tc = { payroll: { render: Jl } },
  ec = {
    "pay-month": (t) => {
      (n.ui.payYm = Kl(n.ui.payYm || ne(), Number(t.dataset.d))), st();
    },
    "pay-settings": (t) => {
      let e = n.data.staff.find((a) => a.id === t.dataset.id);
      rt(`Pay settings \xB7 ${e.name}`, Ql(e), { wide: !0 });
    },
    "pay-settings-list": () =>
      rt(
        "Pay settings",
        `<div class="list">${
          Xt()
            .map(
              (t) =>
                `<button class="item clickable" data-act="pay-settings" data-id="${t.id}"><div class="between"><b>${l(t.name)}</b>${Me(t.id) ? lt(Me(t.id).payBy === "month" ? Mt(Me(t.id).rate) + " a month" : Mt(Me(t.id).rate) + " an hour", "ok") : lt("Not set", "warn")}</div></button>`,
            )
            .join("") || bt("Add people in Staff rota \u203A People first.")
        }</div>`,
        { noFocus: !0 },
      ),
    "change:pf-by": () => {},
    "submit:pay-form": (t) =>
      K(async () => {
        let e = {
          payBy: P("pf-by"),
          rate: Number(P("pf-rate").replace(",", ".")),
          weekHours: Number(P("pf-week")) || 40,
          otAfter: Number(P("pf-otafter")) || Number(P("pf-week")) || 40,
          otRate: Number(P("pf-ot")),
          sunRate: Number(P("pf-sun")),
          phRate: Number(P("pf-ph")),
          taxStatus: P("pf-tax"),
          born: Number(P("pf-born")) || "",
          idCard: P("pf-id").toUpperCase(),
          iban: P("pf-iban").toUpperCase(),
          catB10: Ft("pf-catb"),
          vacHours: P("pf-vac") === "" ? "" : Number(P("pf-vac")),
          vacCarried: Number(P("pf-carry")) || 0,
          sickHours: P("pf-sick") === "" ? "" : Number(P("pf-sick")),
          sickHigher: Ft("pf-sickhi"),
          under18: Ft("pf-u18"),
          student: Ft("pf-student"),
          updatedAt: Date.now(),
        };
        if (!(e.rate > 0)) throw new Error("Add the pay rate or salary.");
        if (e.born && (e.born < 1930 || e.born > 2015)) throw new Error("Check the year of birth.");
        await n.api.set(`${W("pay")}/${t.dataset.id}`, e, !1),
          await n.api.update(`${W("staff")}/${t.dataset.id}`, {
            leaveSet: { weekHours: e.weekHours, vacHours: e.vacHours, vacCarried: e.vacCarried, sickHours: e.sickHours },
          }),
          ut();
      }, "Pay settings saved."),
    "pay-adj": (t) => {
      let e = n.ui.payYm || ne(),
        a = n.data.staff.find((i) => i.id === t.dataset.id),
        s = Be(e)?.adj?.[a.id] || [];
      rt(
        `Extras \xB7 ${a.name}`,
        `<form id="adj-form" class="stack" data-id="${a.id}"><p class="note">Add anything not from the clock: a commission or bonus (positive), or an advance to take back (negative, e.g. -100). One per line: description, amount.</p>
      <textarea id="adj-text" rows="4">${l(
        s.map((i) => `${i.label}, ${i.amount}`).join(`
`),
      )}</textarea><button class="btn pri" type="submit">Save extras</button></form>`,
      );
    },
    "submit:adj-form": (t) =>
      K(async () => {
        let e = n.ui.payYm || ne(),
          a = document
            .getElementById("adj-text")
            .value.split(
              `
`,
            )
            .map((s) => s.trim())
            .filter(Boolean)
            .map((s) => {
              let i = s.lastIndexOf(","),
                o = Number(s.slice(i + 1).replace(/[€\s]/g, ""));
              if (i < 0 || !Number.isFinite(o)) throw new Error(`Check this line: \u201C${s}\u201D. Write it like: Commission, 150`);
              return { label: s.slice(0, i).trim(), amount: o };
            });
        await n.api.set(`${W("payruns")}/${e}`, { status: "draft", adj: { ...(Be(e)?.adj || {}), [t.dataset.id]: a } }), ut();
      }, "Extras saved."),
    "pay-final": () => {
      let t = n.ui.payYm || ne(),
        e = er(t);
      rt(
        "Finalise this payroll?",
        `<p class="sub">The figures are fixed for ${l(Qt(t))}, and the owner is asked to approve them.${e.length ? ` <b>${e.length} week${e.length === 1 ? "" : "s"} of hours ${e.length === 1 ? "isn\u2019t" : "aren\u2019t"} approved yet.</b>` : ""}</p><div class="row"><button class="btn pri" data-act="pay-final-yes">Finalise</button><button class="btn" data-act="modal-close">Not yet</button></div>`,
        { noFocus: !0 },
      );
    },
    "pay-final-yes": () =>
      K(async () => {
        let t = n.ui.payYm || ne(),
          e = fa(t).map((a) => ({ ...a, ytd: Jn(a.staffId, t) }));
        await n.api.set(`${W("payruns")}/${t}`, { status: "final", lines: e, totals: Kn(e), finalAt: Date.now(), finalBy: n.user.uid }), ut();
      }, "Finalised. The owner can now approve it."),
    "pay-reopen": () => K(() => n.api.update(`${W("payruns")}/${n.ui.payYm || ne()}`, { status: "draft", lines: null, totals: null }), "Back to draft."),
    "pay-approve": (t) => {
      let e = n.ui.payYm || ne(),
        a = Be(e).lines,
        s = a.filter((o) => !o.email),
        i = t.dataset.send === "1";
      rt(
        i ? "Approve and email all payslips?" : "Approve this payroll?",
        `<p class="sub">${a.length} payslip${a.length === 1 ? "" : "s"} for ${l(Qt(e))}. Everyone with a login sees theirs in the app straight away.${i ? ` Each person gets their payslip PDF by email.${s.length ? ` <b>No email address for ${s.map((o) => l(o.name)).join(", ")}</b>, so they won\u2019t get one.` : ""}` : " You can email them later."}</p><div class="row"><button class="btn pri" data-act="pay-approve-yes" data-send="${i ? 1 : 0}">${i ? "Approve &amp; send all" : "Approve"}</button><button class="btn" data-act="modal-close">Not yet</button></div>`,
        { noFocus: !0 },
      );
    },
    "pay-approve-yes": (t) =>
      K(async () => {
        let e = n.ui.payYm || ne(),
          a = Be(e),
          s = [{ type: "update", path: `${W("payruns")}/${e}`, data: { status: "approved", approvedAt: Date.now(), approvedBy: n.user.uid } }];
        for (let o of a.lines)
          o.uid &&
            s.push({
              type: "set",
              path: `${W("payslips")}/${e}_${o.staffId}`,
              data: { ym: e, staffId: o.staffId, uid: o.uid, line: o, company: n.company.name, at: Date.now() },
              merge: !1,
            });
        await n.api.batch(s);
        let i = 0;
        if (t.dataset.send === "1") for (let o of a.lines) (await Yn(o, e)) && i++;
        ut(),
          _t(t.dataset.send === "1" ? `Approved. ${i} payslip${i === 1 ? "" : "s"} on the way by email.` : "Approved. Payslips are in everyone\u2019s app.");
      }),
    "pay-send-all": () =>
      K(async () => {
        let t = n.ui.payYm || ne(),
          e = 0;
        for (let a of Be(t).lines) (await Yn(a, t)) && e++;
        return e;
      }).then((t) => t != null && _t(`${t} payslip${t === 1 ? "" : "s"} on the way by email.`)),
    "slip-send": (t) =>
      K(async () => {
        let e = n.ui.payYm || ne(),
          a = Be(e).lines.find((s) => s.staffId === t.dataset.id);
        if (!a.email) throw new Error(`Add an email for ${a.name} in Staff rota \u203A People, then send again.`);
        await Yn(a, e);
      }, "Payslip on the way by email."),
    "slip-view": (t) =>
      K(async () => {
        let e = t.dataset.ym,
          a = fa(e).find((i) => i.staffId === t.dataset.id),
          s = await Zn(a, e, a.ytd || Jn(a.staffId, e));
        ks(s, `Payslip ${Qt(e)} - ${a.name}.pdf`);
      }),
    "my-slip": (t) =>
      K(async () => {
        let e = n.data.payslips.find((s) => s.id === t.dataset.id),
          a = await Zn(e.line, e.ym, e.line.ytd || { gross: e.line.gross, tax: e.line.tax, sscEe: e.line.sscEe });
        ks(a, `Payslip ${Qt(e.ym)}.pdf`);
      }),
    "pay-fs5": () => {
      let t = n.ui.payYm || ne(),
        e = fa(t),
        a = Kn(e);
      ks(
        new Blob(
          [
            tr([
              ["FS5 figures", Qt(t)],
              ["Company", n.company.invoice?.legalName || n.company.name],
              ["Payees", e.length],
              ["Gross emoluments", a.gross],
              ["Tax deducted (FSS main)", a.tax],
              ["Social security - employees", a.sscEe],
              ["Social security - employer", a.sscEr],
              ["Maternity fund", a.mat],
              ["Total due", a.fs5],
              ["Due by", jn(t)],
              [],
              ["Person", "ID card", "Gross", "Tax", "SSC employee", "SSC employer", "Maternity", "Net"],
              ...e.map((s) => [s.name, s.idCard, s.gross, s.tax, s.sscEe, s.sscEr, s.mat, s.net]),
            ]),
          ],
          { type: "text/csv" },
        ),
        `FS5 figures ${t}.csv`,
      );
    },
    "pay-fs3": (t) => {
      let e = t.dataset.y,
        a = {};
      for (let i of n.data.payruns.filter((o) => o.id.startsWith(e) && o.status === "approved"))
        for (let o of i.lines || []) {
          let r = a[o.staffId] || (a[o.staffId] = { name: o.name, idCard: o.idCard, gross: 0, tax: 0, sscEe: 0, sscEr: 0, mat: 0, months: 0 });
          for (let u of ["gross", "tax", "sscEe", "sscEr", "mat"]) r[u] = gt(r[u] + o[u]);
          r.months++;
        }
      let s = Object.values(a);
      if (!s.length) return _t(`No approved months in ${e} yet.`, !0);
      ks(
        new Blob(
          [
            tr([
              ["Year totals for FS3s", e],
              ["Person", "ID card", "Months", "Gross emoluments", "Tax deducted", "SSC employee", "SSC employer", "Maternity fund"],
              ...s.map((i) => [i.name, i.idCard, i.months, i.gross, i.tax, i.sscEe, i.sscEr, i.mat]),
            ]),
          ],
          { type: "text/csv" },
        ),
        `FS3 year totals ${e}.csv`,
      );
    },
  };
var wi = {};
Gt(wi, { actions: () => Oc, coSnap: () => xe, qSettings: () => Xe, screens: () => Fc, statusOf: () => Fe, syncAnswers: () => yi, waitingConvert: () => Is });
var ui = {};
Gt(ui, {
  actions: () => wc,
  depositBox: () => ci,
  depositOf: () => ke,
  depositPaid: () => bc,
  leftOn: () => ie,
  paidOn: () => Je,
  paymentEvents: () => li,
  syncPayments: () => La,
  takeDeposit: () => rr,
});
var ii = {};
Gt(ii, {
  actions: () => hc,
  applyToJob: () => xs,
  emailReceipt: () => Ts,
  newTill: () => As,
  receiptBlob: () => Pa,
  receiptFile: () => va,
  screens: () => pc,
  startCardPayment: () => _s,
  unpaidCount: () => ni,
});
var ir = Os(Xn()),
  Ze = { card: "Card", cash: "Cash", transfer: "Bank transfer" },
  ac = (t) => (t ? new Date(t).toLocaleString("en-GB", { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" }) : ""),
  sc = (t) => new Date(t).toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit" }),
  ba = () => n.data.posSettings || {},
  Ss = () => !!n.company?.stripe?.chargesEnabled,
  Oa = () => Number(n.company?.invoice?.vatRate ?? 18) || 0,
  si = () => typeof window < "u" && window.StfNative && typeof window.StfNative.tapToPay == "function",
  Ke = (t) => n.data.tills.find((e) => e.id === t),
  ni = () => n.data.tills.filter((t) => t.status === "paid" && !t.fiscalNo && t.method !== "transfer" && t.date === ht()).length;
function nc() {
  let t = n.company || {},
    e = t.invoice || {},
    a = t.contact || {};
  return {
    name: t.name || "",
    logoUrl: t.logoUrl || "",
    brand: t.brand || "#334155",
    from: {
      legalName: e.legalName || t.name || "",
      address: e.address || a.address || "",
      phone: e.phone || a.phone || "",
      email: e.email || a.email || "",
      vatNo: e.vatNo || "",
    },
  };
}
var ic = (t) => {
    let e = (0, ir.default)(0, "M");
    return e.addData(t), e.make(), e.createSvgTag({ cellSize: 6, margin: 2, scalable: !0 });
  },
  or = () =>
    n.data.jobs
      .filter((t) => (Number(t.price) || 0) > 0 && Ot(t) > 0.009)
      .sort((t, e) => (t.status === "closed" ? 0 : 1) - (e.status === "closed" ? 0 : 1) || (t.clientName || "").localeCompare(e.clientName || ""));
function oc() {
  return {
    kind: or().length ? "job" : "quick",
    jobId: "",
    amount: "",
    clientId: "",
    clientName: "",
    phone: "",
    email: "",
    lines: [{ name: "", qty: 1, rate: "" }],
    method: Ss() || n.api.kind === "test" ? "card" : "cash",
  };
}
var fe = () => {
  var t;
  return (t = n.ui).pos || (t.pos = oc());
};
function ma(t) {
  return t.kind === "job" ? Math.round(kt(t.amount) * 100) / 100 : sa({ lines: t.lines, vatRate: Oa() }).total;
}
function rc() {
  let t = fe(),
    e = or(),
    a = n.data.jobs.find((r) => r.id === t.jobId);
  t.kind === "job" && a && t.amount === "" && (t.amount = String(Ot(a)));
  let s = ma(t),
    i = (ba().products || []).filter((r) => r.name),
    o = Ss() || n.api.kind === "test";
  return `<div class="pos">
  <section class="card stack"><h2 class="qsec">What is it for?</h2>
    <div class="seg" role="radiogroup" aria-label="What the payment is for">
      <button type="button" role="radio" aria-checked="${t.kind === "job"}" class="${t.kind === "job" ? "on" : ""}" data-act="pos-kind" data-k="job">A job\u2019s balance</button>
      <button type="button" role="radio" aria-checked="${t.kind === "quick"}" class="${t.kind === "quick" ? "on" : ""}" data-act="pos-kind" data-k="quick">Quick sale</button>
    </div>
    ${
      t.kind === "job"
        ? `${
            e.length
              ? `<div class="pos-jobs">${e
                  .slice(0, 30)
                  .map(
                    (r) =>
                      `<button type="button" class="pos-job ${t.jobId === r.id ? "on" : ""}" data-act="pos-job" data-id="${r.id}"><span><b>${l(r.clientName)}</b><small>${l(r.what || r.jobType || "Job")}${r.status === "closed" ? " \xB7 finished" : ""}</small></span><em>${vt(Ot(r))} to pay</em></button>`,
                  )
                  .join("")}</div>`
              : bt("No job has a balance to pay.")
          }
      ${a ? `<div class="grid2">${q("pos-amount", `Amount to take (balance ${vt(Ot(a))})`, R("pos-amount", t.amount, 'inputmode="decimal" data-on="pos-f" data-k="amount"'))}<div></div></div>` : ""}`
        : `<div class="grid3">${q("pos-cname", "Client (optional)", R("pos-cname", t.clientName, 'list="pos-clients" autocomplete="off" data-on="pos-f" data-k="clientName" placeholder="Walk-in client"'))}${q("pos-phone", "Phone (optional)", R("pos-phone", t.phone, 'inputmode="tel" data-on="pos-f" data-k="phone"'))}${q("pos-email", "Email for the receipt (optional)", R("pos-email", t.email, 'type="email" data-on="pos-f" data-k="email"'))}</div>
      <datalist id="pos-clients">${n.data.clients
        .filter((r) => !r.archived)
        .map((r) => `<option value="${l(r.name)}">`)
        .join("")}</datalist>
      ${i.length ? `<div class="pos-keys" aria-label="Quick products">${i.map((r, u) => `<button type="button" class="pos-key" data-act="pos-key" data-i="${u}"><b>${l(r.name)}</b><small>${vt(r.price)}</small></button>`).join("")}</div>` : ""}
      <div class="qlines">${t.lines
        .map(
          (r, u) => `<div class="ql pos-l">
        <div class="qlname">${R(`pl-${u}-name`, r.name, `data-on="pos-l" data-i="${u}" data-k="name" placeholder="Item or service" aria-label="Item ${u + 1}" autocomplete="off"`)}</div>
        <label class="qlnum"><span>Qty</span>${R(`pl-${u}-qty`, r.qty, `data-on="pos-l" data-i="${u}" data-k="qty" inputmode="decimal" aria-label="Item ${u + 1} quantity"`)}</label>
        <label class="qlnum"><span>Price \u20AC</span>${R(`pl-${u}-rate`, r.rate, `data-on="pos-l" data-i="${u}" data-k="rate" inputmode="decimal" placeholder="0.00" aria-label="Item ${u + 1} price"`)}</label>
        <div class="qlamt" id="pl-${u}-amt">${vt((kt(r.qty) || 0) * (kt(r.rate) || 0))}</div>
        <button type="button" class="qlx" data-act="pos-ldel" data-i="${u}" aria-label="Remove item ${u + 1}" ${t.lines.length < 2 ? "disabled" : ""}>\xD7</button></div>`,
        )
        .join("")}</div>
      <div><button type="button" class="btn small" data-act="pos-ladd">+ Add a line</button></div>`
    }
  </section>
  <section class="card stack"><h2 class="qsec">How is the client paying?</h2>
    <div class="pos-methods" role="radiogroup" aria-label="Payment method">
      ${["card", "cash", "transfer"].map((r) => `<button type="button" role="radio" aria-checked="${t.method === r}" class="pos-m ${t.method === r ? "on" : ""}" data-act="pos-method" data-m="${r}" ${r === "card" && !o ? "disabled" : ""}><b>${Ze[r]}</b><small>${r === "card" ? (o ? "QR code or link, the client pays on their phone" : "Connect Stripe in POS settings first") : r === "cash" ? "Paid now, at the counter" : "Already in your bank"}</small></button>`).join("")}
    </div>
  </section>
  <div class="pos-bar"><div><small>Total${Oa() ? ` \xB7 incl. VAT ${Oa()}%` : ""}</small><b id="pos-total">${vt(s)}</b></div><button class="btn pri big" data-act="pos-take" ${s > 0 ? "" : "disabled"}>${t.method === "card" ? "Create card payment" : `Record ${Ze[t.method].toLowerCase()} payment`}</button></div>
  </div>`;
}
function dc(t) {
  let e = n.ui.tap && n.ui.tap.id === t.id ? n.ui.tap : {};
  return `<div class="pos-tap card">
    <div class="pos-tap-ic" aria-hidden="true"><svg viewBox="0 0 24 24" width="30" height="30" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M8.5 8.5a5 5 0 0 1 0 7"/><path d="M12 6a8.5 8.5 0 0 1 0 12"/><path d="M15.5 3.5a12 12 0 0 1 0 17"/></svg></div>
    <div class="stack" style="gap:8px"><h2 style="margin:0">Tap to Pay on this phone</h2>
      ${e.busy ? `<p class="note" role="status"><span class="spin-dot" aria-hidden="true"></span> ${l(e.msg || "Getting this phone ready\u2026")}</p>` : `<p class="sub">The client holds their card, phone or watch against the back of this phone to pay ${vt(t.total)}.</p>`}
      ${e.error ? `<p class="msg-bad" role="alert">${l(e.error)}</p>` : ""}
      ${e.busy ? "" : `<div><button class="btn pri big" data-act="pos-tap" data-id="${t.id}">${e.error ? "Try again" : `Take ${vt(t.total)} with Tap to Pay`}</button></div>`}
    </div></div>
    ${e.busy ? "" : '<p class="pos-or">or let the client pay on their own phone</p>'}`;
}
typeof window < "u" &&
  ((window.stfTapToken = async () => {
    try {
      let t = await n.api.call("terminalToken", { cid: n.cid });
      window.StfNative.tapToken(t.secret || "", "");
    } catch (t) {
      window.StfNative.tapToken("", t.message || "Couldn\u2019t reach Stripe.");
    }
  }),
  (window.stfTapStatus = (t) => {
    n.ui.tap?.busy && ((n.ui.tap.msg = String(t || "")), st());
  }),
  (window.stfTapResult = async (t) => {
    let e = n.ui.tap?.id;
    if (e) {
      if (!t || !t.ok) {
        (n.ui.tap = { id: e, error: (t && t.error) || "The payment didn\u2019t go through. Nothing was charged." }), st();
        return;
      }
      (n.ui.tap = { id: e, busy: !0, msg: "Card accepted. Confirming with Stripe\u2026" }), st();
      try {
        if (n.api.kind === "test") {
          let a = Ke(e);
          await n.api.update(`${W("tills")}/${e}`, { status: "paid", paidAt: Date.now() }), await xs({ ...a, status: "paid" });
        } else if (!(await n.api.call("terminalConfirm", { cid: n.cid, tillId: e }))?.paid)
          throw new Error("Stripe hasn\u2019t confirmed the payment yet. Check your Stripe account before taking it again.");
        (n.ui.tap = null), _t("Payment received."), st();
      } catch (a) {
        (n.ui.tap = { id: e, error: a.message || "Couldn\u2019t confirm the payment. Check your Stripe account before taking it again." }), st();
      }
    }
  }));
function lc(t) {
  let e = t.status === "paid",
    a = t.status === "cancelled",
    s = t.stripe?.url;
  return `<div class="pos">
  <p class="crumb"><a href="#/pos">\u2039 Take payment</a></p>
  <div class="head"><div><h1>${l(t.no)} \xB7 ${vt(t.total)}</h1><div class="row" style="margin-top:6px">${e ? lt("Paid", "ok") : a ? lt("Cancelled", "bad") : lt("Waiting for the client to pay", "warn")}<span class="meta">${l(Ze[t.method])} \xB7 ${l(t.clientName || "Walk-in client")} \xB7 ${l(t.ref?.label || "")}</span></div></div></div>
  ${!e && !a && t.method === "card" && si() ? dc(t) : ""}
  ${
    !e && !a && t.method === "card" && !(si() && n.ui.tap?.id === t.id && n.ui.tap.busy)
      ? `<div class="pos-pay card">
      ${
        s
          ? `<div class="pos-qr" aria-label="QR code for the card payment">${ic(s)}</div>
      <div class="stack"><h2 style="margin:0">Ask the client to scan this with their phone camera</h2><p class="sub">They pay ${vt(t.total)} by card, Apple Pay or Google Pay on a secure Stripe page. This screen turns green by itself when the money is paid.</p>
        <div class="row">${
          t.phone
            ? `<a class="btn" href="${l(
                Kt(
                  t.phone,
                  `Hello, here is the link to pay ${vt(t.total)} to ${n.company?.name || ""}:
${s}`,
                ),
              )}" target="_blank" rel="noopener">Send by WhatsApp</a>`
            : ""
        }<button class="btn" data-act="pos-copy" data-id="${t.id}">Copy the link</button>${n.api.kind === "test" ? `<button class="btn pri" data-act="pos-sim" data-id="${t.id}">Simulate the client paying (test mode)</button>` : ""}</div>
        <p class="note"><span class="spin-dot" aria-hidden="true"></span> Waiting for the payment\u2026</p></div>`
          : '<p class="muted">Preparing the card payment\u2026</p>'
      }
      ${t.stripe?.error ? `<p class="msg-bad">${l(t.stripe.error)}</p>` : ""}
    </div>
    <div><button class="linkbtn" data-act="pos-cancel" data-id="${t.id}">Cancel this payment</button></div>`
      : ""
  }
  ${
    e
      ? `<div class="pos-done card">
      <div class="pos-tick" aria-hidden="true">\u2713</div>
      <div class="stack" style="gap:6px"><h2 style="margin:0">${vt(t.total)} received ${t.paidAt ? "\xB7 " + l(ac(t.paidAt)) : ""}</h2><p class="sub">${l(Ze[t.method])}${t.ref?.kind === "job" ? " \xB7 added to the job\u2019s payments" : ""}</p>
        <div class="row"><button class="btn pri" data-act="pos-receipt" data-id="${t.id}">Receipt PDF</button>${t.phone ? `<button class="btn" data-act="pos-wa" data-id="${t.id}">Send receipt by WhatsApp</button>` : ""}</div></div>
    </div>
    ${
      Bt() === "sales"
        ? `<p class="note">The office issues the fiscal receipt for this payment on the company's fiscal cash register.</p>`
        : `
    <section class="card stack pos-fiscal ${t.fiscalNo ? "ok" : ""}"><h2 class="qsec">Fiscal receipt</h2>
      ${
        t.fiscalNo
          ? `<p>Fiscal receipt no. <b>${l(t.fiscalNo)}</b> saved with this payment.</p><div><button class="linkbtn" data-act="pos-fiscal-edit" data-id="${t.id}">Change it</button></div>`
          : `<p>${t.method === "transfer" ? "For a bank transfer, your VAT invoice is usually the right document." : `Issue a fiscal receipt for <b>${vt(t.total)}</b> on your fiscal cash register, then type its number here so it\u2019s kept with this payment.`}</p>
      <form id="pos-fiscal-form" class="row" data-id="${t.id}">${R("pos-fno", "", 'placeholder="Fiscal receipt no." aria-label="Fiscal receipt number" maxlength="30"')}<button class="btn" type="submit">Save</button></form>`
      }
      <p class="note">SiteToFit\u2019s receipt confirms the payment. In Malta the fiscal receipt itself must come from a fiscal cash register approved by the tax office.</p>
    </section>`
    }`
      : ""
  }
  ${t.lines?.length ? `<section class="card stack"><h2 class="qsec">Items</h2>${t.lines.map((i) => `<div class="kv"><span>${l(i.qty)} \xD7 ${l(i.name)}</span><b>${vt(i.qty * i.rate)}</b></div>`).join("")}</section>` : ""}
  </div>`;
}
function cc() {
  let t = n.ui.posDay || ht(),
    e = n.data.tills.filter((o) => o.date === t && o.status !== "cancelled").sort((o, r) => (r.createdAt || 0) - (o.createdAt || 0)),
    a = e.filter((o) => o.status === "paid"),
    s = (o) => a.filter((r) => r.method === o).reduce((r, u) => r + (u.total || 0), 0),
    i = a.filter((o) => !o.fiscalNo && o.method !== "transfer").length;
  return `<div class="row between"><label class="field" for="pos-day" style="max-width:220px"><span>Day</span><input id="pos-day" type="date" value="${l(t)}" data-on="pos-day"></label></div>
  <div class="qstats pos-sum">
    <div><small>Card</small><b>${vt(s("card"))}</b><span>${a.filter((o) => o.method === "card").length} payments</span></div>
    <div><small>Cash</small><b>${vt(s("cash"))}</b><span>${a.filter((o) => o.method === "cash").length} payments</span></div>
    <div><small>Bank transfer</small><b>${vt(s("transfer"))}</b><span>${a.filter((o) => o.method === "transfer").length} payments</span></div>
    <div class="${i ? "hot" : ""}"><small>Total</small><b>${vt(s("card") + s("cash") + s("transfer"))}</b><span>${i ? `${i} without a fiscal receipt no.` : "Compare with your register\u2019s Z report"}</span></div>
  </div>
  <div class="list">${e.map((o) => `<a class="item clickable pos-row" href="#/pos/${o.id}"><div class="between"><div><div class="name">${l(o.no)} \xB7 ${l(o.clientName || "Walk-in client")}</div><div class="meta">${l(sc(o.createdAt))} \xB7 ${l(Ze[o.method])} \xB7 ${l(o.ref?.label || "")}${o.fiscalNo ? " \xB7 fiscal no. " + l(o.fiscalNo) : ""}</div></div><div class="row">${o.status === "paid" ? (o.fiscalNo || o.method === "transfer" ? lt("Paid", "ok") : lt("Fiscal no. missing", "warn")) : lt("Waiting", "info")}<b>${vt(o.total)}</b></div></div></a>`).join("") || bt("No payments on this day.")}</div>`;
}
function uc() {
  if (!n.params[0] && Bt() === "sales") return `<p><a href="#/quotes">\u2039 My quotes</a></p>${bt("Take a deposit from the quote it belongs to.")}`;
  if (n.params[0]) {
    let a = Ke(n.params[0]);
    return a ? lc(a) : n.loaded.tills ? `<p><a href="#/pos">\u2039 Take payment</a></p>${bt("Payment not found.")}` : '<p class="muted">Loading\u2026</p>';
  }
  let t = n.company?.stripe;
  t?.accountId &&
    !t.chargesEnabled &&
    !n.ui.posChecked &&
    n.api.kind !== "test" &&
    ((n.ui.posChecked = !0), n.api.call("stripeStatus", { cid: n.cid }).catch(() => {}));
  let e = n.ui.posTab || "new";
  return `<div class="head"><div><h1>Take payment</h1><p class="sub">Card, cash or bank transfer, with a receipt and the payment added to the job</p></div><div class="row"><button class="btn" data-act="pos-settings">POS settings</button></div></div>
  ${!Ss() && n.api.kind !== "test" ? `<div class="alert soft"><span><b>Card payments aren\u2019t switched on yet.</b> ${Bt() === "owner" ? "Connect your Stripe account in POS settings." : "Ask the owner to connect Stripe in POS settings."} Cash and bank transfer work already.</span></div>` : ""}
  ${Rt(
    "posTab",
    [
      ["new", "New payment"],
      ["day", "Takings"],
    ],
    e,
  )}
  ${e === "new" ? rc() : cc()}`;
}
function ti(t) {
  let e = n.ui.pt || ba().tap || {},
    a = n.company?.stripe || {},
    s = Bt() === "owner" || n.isAdmin;
  return `<div class="stack">
    <section class="stack" style="gap:8px"><b>Card payments (Stripe)</b>
      ${
        Ss()
          ? `<p>${lt("Connected", "ok")} Card payments go straight to your Stripe account and then to your bank.</p>`
          : a.accountId
            ? `<p>${lt("Not finished", "warn")} Your Stripe account is created but Stripe still needs some details from you.</p>${s ? '<div class="row"><button class="btn pri" data-act="pos-connect">Finish setting up Stripe</button><button class="btn" data-act="pos-check">I\u2019ve finished, check again</button></div>' : ""}`
            : s
              ? `<p class="note">Stripe holds the money and pays it into your bank. You open your own Stripe account (free); fees are per payment, e.g. 1.5% + \u20AC0.25 for European cards.</p>
        <div class="row">${q("pos-country", "Your company is registered in", '<select id="pos-country"><option value="MT">Malta</option><option value="IE">Ireland</option><option value="GB">United Kingdom</option></select>')}</div><div><button class="btn pri" data-act="pos-connect">Connect Stripe</button></div>`
              : '<p class="note">The owner connects the company\u2019s Stripe account here.</p>'
      }
    </section>
    <form id="posset-form" class="stack" style="gap:8px"><b>Tap to Pay (Android app)</b><p class="note">Only needed if you take contactless payments on a phone with the SiteToFit Android app. Stripe needs the address where you take payments.</p>
      <div class="grid2">${q("pt-line1", "Street address", R("pt-line1", e.line1 || "", 'maxlength="100"'))}${q("pt-city", "Town", R("pt-city", e.city || "", 'maxlength="60"'))}</div>
      <div class="grid2">${q("pt-post", "Postcode", R("pt-post", e.postcode || "", 'maxlength="20"'))}<span></span></div>
      <b>Quick products</b><p class="note">Things you sell often, shown as buttons on a quick sale. Prices include VAT.</p>
      ${t.map((i, o) => `<div class="qsf"><input id="pp-n-${o}" value="${l(i.name)}" placeholder="Product, e.g. Cleaning kit" aria-label="Product ${o + 1} name"><input id="pp-p-${o}" value="${l(i.price ?? "")}" placeholder="\u20AC" inputmode="decimal" aria-label="Product ${o + 1} price"><button type="button" class="qlx" data-act="pp-del" data-i="${o}" aria-label="Remove product ${o + 1}">\xD7</button></div>`).join("") || '<p class="empty">No quick products yet.</p>'}
      <div><button type="button" class="btn small" data-act="pp-add">+ Add a product</button></div>
      <button class="btn pri" type="submit">Save</button></form>
  </div>`;
}
var ei = () => ({
    line1: (document.getElementById("pt-line1")?.value || "").trim(),
    city: (document.getElementById("pt-city")?.value || "").trim(),
    postcode: (document.getElementById("pt-post")?.value || "").trim(),
  }),
  ai = () =>
    (n.ui.pp || []).map((t, e) => ({
      name: (document.getElementById("pp-n-" + e)?.value || "").trim(),
      price: (document.getElementById("pp-p-" + e)?.value || "").trim(),
    }));
async function As({ ref: t, lines: e, who: a, total: s, method: i, paid: o }) {
  let r = await n.api.nextNumber(`${W("meta")}/tills`, "receipt"),
    u = `${ba().prefix ?? "R-"}${String(r).padStart(5, "0")}`,
    d = n.api.newId(W("tills")),
    p = Date.now(),
    m = {
      no: u,
      date: ht(),
      ...a,
      ref: t,
      lines: e,
      total: Math.round(s * 100) / 100,
      vatRate: Oa(),
      method: i,
      status: o ? "paid" : "pending",
      paidAt: o ? p : null,
      fiscalNo: "",
      createdAt: p,
      by: n.user.uid,
    };
  return await n.api.set(`${W("tills")}/${d}`, m, !1), { id: d, t: { id: d, ...m } };
}
async function _s(t) {
  try {
    let e = await n.api.call("posCheckout", { cid: n.cid, tillId: t });
    e?.url && n.api.kind === "test" && (await n.api.update(`${W("tills")}/${t}`, { stripe: { url: e.url, sessionId: e.sessionId || "" } }));
  } catch (e) {
    await n.api.update(`${W("tills")}/${t}`, { stripe: { error: e.message || "The card payment couldn\u2019t be created." } });
  }
}
async function va(t) {
  if (t.receipt?.url) return t.receipt;
  let e = await n.api.upload(`companies/${n.cid}/receipts/${t.no.replace(/[^A-Za-z0-9-]/g, "_")}-${Ut()}.pdf`, await Pa(t)),
    a = { url: e.url, path: e.path };
  return await n.api.update(`${W("tills")}/${t.id}`, { receipt: a }), a;
}
async function Ts(t) {
  return t.email
    ? (await va(t), await n.api.add(W("mail"), { kind: "receipt", tillId: t.id, to: t.email, status: "queued", at: Date.now(), by: n.user.uid }), t.email)
    : null;
}
async function xs(t) {
  if (t.ref?.kind !== "job") return;
  let e = await n.api.get(`${W("jobs")}/${t.ref.id}`).catch(() => null);
  e &&
    ((e.payments || []).some((a) => a.tillId === t.id) ||
      (await n.api.update(`${W("jobs")}/${t.ref.id}`, {
        paid: (Number(e.paid) || 0) + t.total,
        payments: [...(e.payments || []), { amount: t.total, at: Date.now(), method: t.method, note: `${Ze[t.method]} \xB7 receipt ${t.no}`, tillId: t.id }],
      })));
}
async function Pa(t) {
  return Le(
    nc(),
    {
      clientName: t.clientName || "Walk-in client",
      address: t.address || "",
      phone: t.phone || "",
      clientEmail: t.email || "",
      lines: t.lines,
      vatRate: t.vatRate ?? Oa(),
    },
    "receipt",
    {
      no: t.no,
      date: t.date,
      method: Ze[t.method],
      ref: t.ref?.kind === "job" ? t.ref.label : "",
      fiscalNo: t.fiscalNo || "",
      note: "Thank you for your payment.",
    },
  );
}
var pc = { pos: { render: uc, alsoFor: ["sales"] } },
  hc = {
    "pos-kind": (t) => {
      let e = fe();
      (e.kind = t.dataset.k), st();
    },
    "pos-job": (t) => {
      let e = fe();
      (e.jobId = t.dataset.id), (e.amount = ""), st();
    },
    "input:pos-f": (t) => {
      let e = fe();
      if (((e[t.dataset.k] = t.value), t.dataset.k === "amount")) {
        let a = document.getElementById("pos-total");
        a && (a.textContent = vt(ma(e))), document.querySelector("[data-act=pos-take]")?.toggleAttribute("disabled", !(ma(e) > 0));
      }
    },
    "input:pos-l": (t) => {
      let e = fe();
      e.lines[Number(t.dataset.i)][t.dataset.k] = t.value;
      let a = Number(t.dataset.i),
        s = e.lines[a],
        i = document.getElementById(`pl-${a}-amt`);
      i && (i.textContent = vt((kt(s.qty) || 0) * (kt(s.rate) || 0)));
      let o = document.getElementById("pos-total");
      o && (o.textContent = vt(ma(e))), document.querySelector("[data-act=pos-take]")?.toggleAttribute("disabled", !(ma(e) > 0));
    },
    "pos-ladd": () => {
      fe().lines.push({ name: "", qty: 1, rate: "" }), st();
    },
    "pos-ldel": (t) => {
      let e = fe();
      e.lines.length > 1 && e.lines.splice(Number(t.dataset.i), 1), st();
    },
    "pos-key": (t) => {
      let e = fe(),
        a = (ba().products || [])[Number(t.dataset.i)];
      if (!a) return;
      let s = e.lines.find((i) => i.name === a.name && kt(i.rate) === kt(a.price));
      if (s) s.qty = (kt(s.qty) || 0) + 1;
      else {
        let i = e.lines.find((o) => !o.name && !kt(o.rate));
        i ? Object.assign(i, { name: a.name, qty: 1, rate: a.price }) : e.lines.push({ name: a.name, qty: 1, rate: a.price });
      }
      st();
    },
    "pos-method": (t) => {
      (fe().method = t.dataset.m), st();
    },
    "input:pos-day": (t) => {
      (n.ui.posDay = t.value), st();
    },
    "pos-take": () =>
      K(async () => {
        let t = fe(),
          e = ma(t);
        if (!(e > 0)) throw new Error("Add an amount first.");
        let a, s, i;
        if (t.kind === "job") {
          let d = n.data.jobs.find((m) => m.id === t.jobId);
          if (!d) throw new Error("Pick the job first.");
          if (e > Ot(d) + 0.009) throw new Error(`That\u2019s more than the balance of ${vt(Ot(d))}.`);
          (a = { kind: "job", id: d.id, label: d.what || d.jobType || "Job" }),
            (s = [{ name: `${e < Ot(d) - 0.009 ? "Part payment" : "Payment"}: ${d.what || d.jobType || "job"}`, qty: 1, rate: e }]);
          let p = n.data.clients.find((m) => m.id === d.clientId) || {};
          i = { clientId: d.clientId || "", clientName: d.clientName || "", phone: d.phone || p.phone || "", email: p.email || "", address: d.address || "" };
        } else {
          if (
            ((s = t.lines
              .filter((p) => String(p.name).trim() && kt(p.rate))
              .map((p) => ({ name: String(p.name).trim().slice(0, 80), qty: kt(p.qty) || 1, rate: kt(p.rate) }))),
            !s.length)
          )
            throw new Error("Add at least one item with a price.");
          a = { kind: "quick", id: "", label: "Quick sale" };
          let d = n.data.clients.find((p) => !p.archived && p.name.toLowerCase() === t.clientName.trim().toLowerCase());
          i = {
            clientId: d?.id || "",
            clientName: t.clientName.trim(),
            phone: t.phone.trim() || d?.phone || "",
            email: t.email.trim() || d?.email || "",
            address: d?.address || "",
          };
        }
        let o = t.method !== "card",
          { id: r, t: u } = await As({ ref: a, lines: s, who: i, total: e, method: t.method, paid: o });
        o && (await xs(u)), (n.ui.pos = null), (location.hash = `#/pos/${r}`), o || (await _s(r));
      }),
    "pos-tap": async (t) => {
      let e = Ke(t.dataset.id);
      if (!(!e || !si() || n.ui.tap?.busy)) {
        (n.ui.tap = { id: e.id, busy: !0, msg: "Getting this phone ready\u2026" }), st();
        try {
          let a = await n.api.call("terminalIntent", { cid: n.cid, tillId: e.id });
          (n.ui.tap = { id: e.id, busy: !0, msg: "Starting the card reader on this phone\u2026" }),
            st(),
            window.StfNative.tapToPay(JSON.stringify({ clientSecret: a.clientSecret, locationId: a.locationId, tillId: e.id }));
        } catch (a) {
          (n.ui.tap = { id: e.id, error: a.message || "Tap to Pay couldn\u2019t start." }), st();
        }
      }
    },
    "pos-copy": async (t) => {
      let e = Ke(t.dataset.id);
      if (e?.stripe?.url)
        try {
          await navigator.clipboard.writeText(e.stripe.url), _t("Link copied.");
        } catch {
          window.prompt("Copy this link:", e.stripe.url);
        }
    },
    "pos-sim": (t) =>
      K(async () => {
        let e = Ke(t.dataset.id);
        e && (await n.api.update(`${W("tills")}/${e.id}`, { status: "paid", paidAt: Date.now() }), await xs({ ...e, status: "paid" }));
      }, "Test payment received."),
    "pos-cancel": (t) =>
      K(async () => {
        await n.api.update(`${W("tills")}/${t.dataset.id}`, { status: "cancelled", cancelledAt: Date.now() }), (location.hash = "#/pos");
      }, "Payment cancelled."),
    "submit:pos-fiscal-form": (t) =>
      K(async () => {
        let e = document.getElementById("pos-fno").value.trim();
        if (!e) throw new Error("Type the fiscal receipt number.");
        await n.api.update(`${W("tills")}/${t.dataset.id}`, { fiscalNo: e.slice(0, 30), fiscalAt: Date.now() });
      }, "Fiscal receipt number saved."),
    "pos-fiscal-edit": (t) => K(() => n.api.update(`${W("tills")}/${t.dataset.id}`, { fiscalNo: "" })),
    "pos-receipt": (t) =>
      K(async () => {
        let e = Ke(t.dataset.id);
        if (!e) return;
        let a = await Pa(e),
          s = document.createElement("a");
        (s.href = URL.createObjectURL(a)),
          (s.download = `Receipt ${e.no}.pdf`),
          document.body.appendChild(s),
          s.click(),
          s.remove(),
          setTimeout(() => URL.revokeObjectURL(s.href), 4e3);
      }),
    "pos-wa": (t) =>
      K(async () => {
        let e = Ke(t.dataset.id);
        if (!e) return;
        let { url: a } = await va(e);
        window.open(
          Kt(
            e.phone,
            `Hello ${(e.clientName || "").split(" ")[0]}, thank you for your payment of ${vt(e.total)} to ${n.company?.name || ""}. Your receipt ${e.no}:
${a}`,
          ),
          "_blank",
          "noopener",
        );
      }),
    "pos-settings": () => {
      (n.ui.pt = null), (n.ui.pp = (ba().products || []).map((t) => ({ ...t }))), rt("POS settings", ti(n.ui.pp), { wide: !0 });
    },
    "pp-add": () => {
      (n.ui.pt = ei()),
        (n.ui.pp = ai()),
        n.ui.pp.push({ name: "", price: "" }),
        qt(ti(n.ui.pp)),
        document.getElementById("pp-n-" + (n.ui.pp.length - 1))?.focus();
    },
    "pp-del": (t) => {
      (n.ui.pt = ei()), (n.ui.pp = ai()), n.ui.pp.splice(Number(t.dataset.i), 1), qt(ti(n.ui.pp));
    },
    "submit:posset-form": () =>
      K(async () => {
        let t = ai()
          .filter((e) => e.name)
          .map((e) => ({ name: e.name.slice(0, 40), price: kt(e.price) }));
        await n.api.set(`${W("posSettings")}/main`, { ...ba(), products: t, tap: ei(), updatedAt: Date.now() }, !1), ut();
      }, "POS settings saved."),
    "pos-connect": () =>
      K(async () => {
        let t = document.getElementById("pos-country")?.value || n.company?.stripe?.country || "MT",
          e = await n.api.call("stripeConnect", { cid: n.cid, country: t });
        e?.url && (location.href = e.url);
      }),
    "pos-check": () =>
      K(async () => {
        let t = await n.api.call("stripeStatus", { cid: n.cid });
        ut(),
          _t(
            t?.chargesEnabled ? "Stripe is connected. Card payments are on." : "Stripe still needs some details. Open \u201CFinish setting up Stripe\u201D.",
            !t?.chargesEnabled,
          );
      }),
  };
var ri = { card: "Card", cash: "Cash", transfer: "Bank transfer" },
  fc = (t) => (t ? new Date(t).toLocaleString("en-GB", { day: "numeric", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit" }) : ""),
  Ds = () => !!n.company?.stripe?.chargesEnabled || n.api.kind === "test",
  ya = (t) => n.data.tills.filter((e) => e.ref?.kind === "quote" && e.ref.id === t.id && e.status !== "cancelled"),
  mc = (t) => ya(t).find((e) => e.status === "pending") || ya(t)[0],
  Je = (t) =>
    Math.round(
      ya(t)
        .filter((e) => e.status === "paid")
        .reduce((e, a) => e + (a.total || 0), 0) * 100,
    ) / 100,
  ie = (t) => Math.round(((t.total || 0) - Je(t)) * 100) / 100,
  ke = (t) => Yi(t, t.total),
  li = (t) =>
    ya(t)
      .filter((e) => e.status === "paid")
      .map((e, a) => [
        `${a === 0 ? "Deposit" : "Payment"} of ${vt(e.total)} by ${{ card: "card", cash: "cash", transfer: "bank transfer" }[e.method] || e.method} \xB7 receipt ${e.no}`,
        e.paidAt || e.createdAt || 0,
      ]),
  bc = (t) => !!t.depositPaid,
  oi = !1;
async function La() {
  if (oi || !n.data.tills?.length) return;
  let t = (n.data.quotes || [])
      .filter((s) => s.deposit?.want && !s.depositPaid)
      .map((s) => [s, mc(s)])
      .filter(([, s]) => s && s.status === "paid"),
    e = n.data.tills.filter((s) => s.status === "paid" && !s.receipt?.url).slice(0, 3),
    a = n.data.tills.filter((s) => s.status === "paid" && s.email && !s.receiptMailed).slice(0, 3);
  if (!(!t.length && !e.length && !a.length)) {
    oi = !0;
    try {
      for (let [s, i] of t)
        await n.api.update(`${W("quotes")}/${s.id}`, {
          depositPaid: { at: i.paidAt || Date.now(), amount: i.total, method: i.method, tillId: i.id, no: i.no },
        });
      for (let s of e) await va(s).catch(() => {});
      for (let s of a) await Ts(s).catch(() => {}), await n.api.update(`${W("tills")}/${s.id}`, { receiptMailed: !0 }).catch(() => {});
    } finally {
      oi = !1;
    }
  }
}
function ci(t) {
  let e = ke(t),
    a = Je(t),
    s = ya(t).find((r) => r.status === "pending"),
    i = !!t.deposit?.want && e > 0;
  if (!i && !a && !s && !(St() && At("pos") && (t.total || 0) > 0)) return "";
  let o = [];
  return (
    a > 0 && o.push(vc(t, a)),
    s
      ? o.push(
          `<div class="alert dep-alert"><span><b>${vt(s.total)} is waiting for the client to pay by card.</b> Open it to show the QR code again.</span><a class="btn pri" href="#/pos/${l(s.id)}">Open the card payment</a></div>`,
        )
      : At("pos")
        ? !a && i
          ? o.push(
              `<div class="alert dep-alert"><span><b>Deposit of ${vt(e)} on this quote.</b> Take it by card, or record cash or a bank transfer with a photo of the proof.</span><button class="btn pri" data-act="dep-take" data-id="${l(t.id)}">Take the deposit</button></div>`,
            )
          : ie(t) > 0.009 &&
            St() &&
            o.push(
              `<div class="alert dep-alert"><span><b>${vt(ie(t))} ${a ? "still to pay on this quote" : "on this quote, nothing paid yet"}.</b> Take the whole amount, or any part the client is paying now.</span><button class="btn pri" data-act="dep-take" data-id="${l(t.id)}">Take a payment</button></div>`,
            )
        : i &&
          !a &&
          o.push(
            `<div class="alert soft"><span><b>Deposit of ${vt(e)} is on this quote.</b> It shows on the quote and the PDF. To take it in the app, switch on Take payment.</span></div>`,
          ),
    o.join("")
  );
}
function vc(t, e) {
  let a = ya(t)
      .filter((i) => i.status === "paid")
      .sort((i, o) => (i.paidAt || 0) - (o.paidAt || 0)),
    s = ie(t);
  return `<div class="alert ok dep-alert dep-paid"><div class="stack" style="gap:8px">
    <b>${vt(e)} paid of ${vt(t.total)}${s > 0.009 ? ` \xB7 ${vt(s)} still to pay` : " \xB7 paid in full"}</b>
    ${a
      .map(
        (
          i,
          o,
        ) => `<div class="dep-line"><span>${o === 0 ? "Deposit" : "Payment"} \xB7 ${l(ri[i.method] || "")}${i.paidAt ? " \xB7 " + l(fc(i.paidAt)) : ""} \xB7 receipt ${l(i.no)}</span>
      <span class="row"><b>${vt(i.total)}</b><button class="btn small" data-act="dep-receipt" data-id="${l(i.id)}">Receipt</button>${i.proof?.url ? `<a class="btn small" href="${l(i.proof.url)}" target="_blank" rel="noopener">Proof</a>` : ""}${i.phone ? `<button class="btn small" data-act="dep-wa" data-id="${l(i.id)}">WhatsApp</button>` : ""}</span></div>`,
      )
      .join("")}
  </div></div>`;
}
function di(t) {
  let e = n.ui.dep?.method || (Ds() ? "card" : "cash"),
    a = !Je(t),
    s = n.ui.dep?.amount ?? String(a ? ke(t) : ie(t));
  return `<form id="dep-form" class="stack" data-id="${l(t.id)}">
    <p class="sub">${l(t.clientName)} \xB7 quote total ${vt(t.total)}${a ? "" : ` \xB7 ${vt(Je(t))} already paid \xB7 ${vt(ie(t))} left`}</p>
    ${q("dep-amount", a ? "Deposit being paid now" : "Amount being paid now", R("dep-amount", s, 'inputmode="decimal" data-on="dep-f" data-k="amount" required'))}
    ${a ? "" : `<div class="row"><button type="button" class="btn small" data-act="dep-all">Pay the full ${vt(ie(t))}</button></div>`}
    <div class="pos-methods" role="radiogroup" aria-label="How the client is paying the deposit">
      ${["card", "cash", "transfer"].map((i) => `<button type="button" role="radio" aria-checked="${e === i}" class="pos-m ${e === i ? "on" : ""}" data-act="dep-method" data-m="${i}" ${i === "card" && !Ds() ? "disabled" : ""}><b>${ri[i]}</b><small>${i === "card" ? (Ds() ? "QR code or link, the client pays on their phone" : "Card payments aren\u2019t switched on") : i === "cash" ? "Paid to you now" : "Already sent to the bank"}</small></button>`).join("")}
    </div>
    ${
      e === "card"
        ? '<p class="note">The next screen shows a QR code for the client to scan. It turns green by itself when the money is paid, and the receipt goes out then.</p>'
        : `<div class="grid2">${q("dep-date", "Date paid", R("dep-date", n.ui.dep?.date || ht(), 'type="date" data-on="dep-f" data-k="date"'))}${q("dep-ref", e === "transfer" ? "Bank reference" : "Note (optional)", R("dep-ref", n.ui.dep?.ref || "", 'maxlength="60" data-on="dep-f" data-k="ref"'))}</div>
      <label class="field" for="dep-photo"><span>Photo of the proof${e === "transfer" ? " (the transfer receipt)" : " (the signed slip or the cash)"}</span>
        <input id="dep-photo" type="file" accept="image/*" capture="environment" required></label>
      <p class="note">The office needs to see the proof, so a photo is required when the money doesn\u2019t come through the app.</p>`
    }
    ${q("dep-email", "Email for the receipt", R("dep-email", n.ui.dep?.email ?? (t.clientEmail || ""), 'type="email" data-on="dep-f" data-k="email"'))}
    <button class="btn pri" type="submit">${e === "card" ? "Create the card payment" : `Record the ${ri[e].toLowerCase()} payment`}</button>
  </form>`;
}
function rr(t) {
  let e = !Je(t);
  (n.ui.dep = { method: Ds() ? "card" : "cash", amount: String(e ? ke(t) : ie(t)), date: ht(), ref: "", email: t.clientEmail || "" }),
    rt(`${e ? "Deposit" : "Payment"} on quote ${t.no}`, di(t), { noFocus: !0 });
}
var Cs = (t) => n.data.quotes.find((e) => e.id === t);
async function yc(t) {
  let e = n.ui.dep || {},
    a = Math.round(kt(e.amount) * 100) / 100;
  if (!(a > 0)) throw new Error("Type how much the client is paying.");
  let s = !Je(t);
  if (a > ie(t) + 0.009)
    throw new Error(s ? `That\u2019s more than the quote total of ${vt(t.total)}.` : `That\u2019s more than the ${vt(ie(t))} still to pay.`);
  let i = (e.email || "").trim().toLowerCase();
  if (i && !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(i)) throw new Error("That email address doesn\u2019t look right.");
  let o = e.method === "card",
    r = o ? null : document.getElementById("dep-photo")?.files?.[0];
  if (!o && !r) throw new Error("Add a photo of the proof of payment.");
  let u = { clientId: t.clientId || "", clientName: t.clientName || "", phone: t.phone || "", email: i, address: t.address || "" },
    d = s ? "Deposit" : a >= ie(t) - 0.009 ? "Final payment" : "Part payment",
    p = [{ name: `${d} \xB7 quote ${t.no}${t.subject ? " \xB7 " + String(t.subject).slice(0, 50) : ""}`, qty: 1, rate: a }],
    m = { kind: "quote", id: t.id, label: `${d} \xB7 ${t.no}` },
    { id: c, t: y } = await As({ ref: m, lines: p, who: u, total: a, method: e.method, paid: !o });
  if (o) return await _s(c), ut(), (location.hash = `#/pos/${c}`), null;
  let f = await n.api.upload(`companies/${n.cid}/deposits/${t.id}-${Date.now()}-${Ut()}.jpg`, await ae(r)),
    v = { proof: { url: f.url, path: f.path }, note: (e.ref || "").slice(0, 60), date: e.date || ht() };
  await n.api.update(`${W("tills")}/${c}`, v);
  let g = { ...y, ...v };
  return (
    s &&
      (await n.api.update(`${W("quotes")}/${t.id}`, { depositPaid: { at: Date.now(), amount: a, method: e.method, tillId: c, no: y.no, mailedTo: i || "" } })),
    i && (await Ts(g).catch(() => {}), await n.api.update(`${W("tills")}/${c}`, { receiptMailed: !0 }).catch(() => {})),
    g
  );
}
function gc(t, e) {
  return `<div class="okline">${vt(e.total)} recorded \xB7 receipt <b>${l(e.no)}</b></div>
    <p class="sub">${e.email ? `The receipt is on its way to ${l(e.email)}, with the office copied in.` : "No email was given, so nothing was emailed. You can still send the receipt below."}</p>
    <div class="stack">
      ${e.phone ? `<button class="btn pri" data-act="dep-wa" data-id="${l(e.id)}">Send the receipt by WhatsApp</button>` : ""}
      <button class="btn" data-act="dep-receipt" data-id="${l(e.id)}">Receipt PDF</button>
      <button class="btn" data-act="modal-close">Done</button>
    </div>
    ${St() ? "" : '<p class="note">This quote is now locked. Only the office can change it.</p>'}`;
}
var wc = {
  "dep-take": (t) => {
    let e = Cs(t.dataset.id);
    e && rr(e);
  },
  "dep-all": () => {
    let t = Cs(document.getElementById("dep-form")?.dataset.id);
    t && ((n.ui.dep.amount = String(ie(t))), qt(di(t)));
  },
  "dep-method": (t) => {
    let e = Cs(document.getElementById("dep-form")?.dataset.id);
    e && ((n.ui.dep.method = t.dataset.m), qt(di(e)));
  },
  "input:dep-f": (t) => {
    n.ui.dep && (n.ui.dep[t.dataset.k] = t.value);
  },
  "submit:dep-form": (t) =>
    K(async () => {
      let e = Cs(t.dataset.id);
      if (!e) return;
      let a = t.querySelector("button[type=submit]");
      a && ((a.disabled = !0), (a.textContent = "Saving\u2026"));
      try {
        let s = await yc(e);
        s && (qt(gc(e, s)), _t(s.ref?.label?.startsWith("Deposit") ? "Deposit recorded." : "Payment recorded."), st());
      } catch (s) {
        throw (a && ((a.disabled = !1), (a.textContent = "Try again")), s);
      }
    }),
  "dep-receipt": (t) =>
    K(async () => {
      let e = n.data.tills.find((i) => i.id === t.dataset.id);
      if (!e) return;
      let a = await Pa(e),
        s = document.createElement("a");
      (s.href = URL.createObjectURL(a)),
        (s.download = `Receipt ${e.no}.pdf`),
        document.body.appendChild(s),
        s.click(),
        s.remove(),
        setTimeout(() => URL.revokeObjectURL(s.href), 4e3);
    }),
  "dep-wa": (t) =>
    K(async () => {
      let e = n.data.tills.find((s) => s.id === t.dataset.id);
      if (!e) return;
      let { url: a } = await va(e);
      window.open(
        Kt(
          e.phone,
          `Hello ${(e.clientName || "").split(" ")[0]}, thank you for your deposit of ${vt(e.total)} to ${n.company?.name || ""}. Your receipt ${e.no}:
${a}`,
        ),
        "_blank",
        "noopener",
      );
    }),
};
var $c = "https://siteto.fit",
  ur = 864e5,
  pi = (t) => (t ? new Date(t).toLocaleString("en-GB", { day: "numeric", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit" }) : ""),
  kc = (t) => (t ? new Date(t + "T12:00:00").toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" }) : ""),
  Xe = () => n.data.quoteSettings || {},
  Vt = (t) => n.data.quotes.find((e) => e.id === t),
  vi = (t) => (t?.token ? n.data.quoteLinks.find((e) => e.id === t.token) : null),
  pr = (t) => /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(t || "");
function xe() {
  let t = n.company || {},
    e = t.invoice || {},
    a = t.contact || {};
  return {
    name: t.name || "",
    logoUrl: t.logoUrl || "",
    brand: t.brand || "#334155",
    from: {
      legalName: e.legalName || t.name || "",
      address: e.address || a.address || "",
      phone: e.phone || a.phone || "",
      email: e.email || a.email || "",
      vatNo: e.vatNo || "",
    },
    bank: t.bank || null,
    invoiceFooter: e.footer || "",
  };
}
var Oe = () => n.company?.invoice?.vatRate ?? 18;
function Fe(t) {
  return t.saleId || t.invoice
    ? "converted"
    : t.status === "accepted" || t.status === "declined" || t.status === "draft"
      ? t.status
      : t.validUntil && t.validUntil < ht()
        ? "expired"
        : vi(t)?.openedAt
          ? "viewed"
          : "sent";
}
var hr = {
    draft: ["Draft", ""],
    sent: ["Sent", "info"],
    viewed: ["Viewed by client", "info"],
    expired: ["Expired", "warn"],
    accepted: ["Accepted", "ok"],
    declined: ["Declined", "bad"],
    converted: ["Converted", "ok"],
  },
  fr = (t) => {
    let e = hr[Fe(t)];
    return lt(e[0], e[1]);
  },
  Is = () => n.data.quotes.filter((t) => Fe(t) === "accepted").length,
  hi = !1;
async function yi() {
  if (!(hi || !St())) {
    hi = !0;
    try {
      for (let t of n.data.quoteLinks) {
        if (!["accepted", "declined"].includes(t.status)) continue;
        let e = Vt(t.quoteId);
        !e ||
          e.token !== t.id ||
          e.status !== "sent" ||
          (await n.api
            .update(
              `${W("quotes")}/${e.id}`,
              t.status === "accepted"
                ? { status: "accepted", acceptedAt: t.acceptedAt || Date.now(), acceptName: t.acceptName || "", answeredOnline: !0 }
                : { status: "declined", declinedAt: t.declinedAt || Date.now(), declineReason: t.declineReason || "", answeredOnline: !0 },
            )
            .catch(() => {}));
      }
    } finally {
      hi = !1;
    }
  }
}
var xc = [
  ["all", "All"],
  ["draft", "Drafts"],
  ["open", "Waiting"],
  ["accepted", "Accepted"],
  ["declined", "Declined"],
  ["converted", "Converted"],
];
function Sc() {
  let t = n.ui.qf || "all",
    e = (n.ui.qq || "").toLowerCase(),
    a = n.data.quotes.slice().sort((p, m) => (m.date || "").localeCompare(p.date || "") || (m.createdAt || 0) - (p.createdAt || 0)),
    s = a.filter((p) => {
      let m = Fe(p);
      return (t === "open" && !["sent", "viewed", "expired"].includes(m)) || (!["all", "open"].includes(t) && m !== t)
        ? !1
        : !e ||
            [p.no, p.clientName, p.subject, p.phone, p.address].some((c) =>
              String(c || "")
                .toLowerCase()
                .includes(e),
            );
    }),
    i = (p) => p.reduce((m, c) => m + (c.total || 0), 0),
    o = a.filter((p) => ["sent", "viewed"].includes(Fe(p))),
    r = a.filter((p) => ["accepted", "converted"].includes(Fe(p)) && (p.acceptedAt || 0) > Date.now() - 30 * ur),
    u = Is(),
    d = St();
  return `<div class="head"><div><h1>${d ? "Quotes" : "My quotes"}</h1><p class="sub">Price a job, send it, and let the client accept online</p></div>
    <div class="row">${d ? '<button class="btn" data-act="q-settings">Quote settings</button>' : ""}<button class="btn pri" data-act="q-new">New quote</button></div></div>
  <div class="qstats">
    <div><small>Waiting for an answer</small><b>${xt(i(o))}</b><span>${o.length} quote${o.length === 1 ? "" : "s"}</span></div>
    <div><small>Accepted in the last 30 days</small><b>${xt(i(r))}</b><span>${r.length} quote${r.length === 1 ? "" : "s"}</span></div>
    ${d ? `<div class="${u ? "hot" : ""}"><small>Accepted, not converted yet</small><b>${u}</b><span>${u ? "Turn them into a sale or invoice" : "All done"}</span></div>` : `<div><small>Deposits taken</small><b>${xt(a.filter((p) => p.depositPaid).reduce((p, m) => p + (m.depositPaid.amount || 0), 0))}</b><span>${a.filter((p) => p.depositPaid).length} quote${a.filter((p) => p.depositPaid).length === 1 ? "" : "s"}</span></div>`}
  </div>
  ${Rt("qf", xc, t)}
  <label class="field" for="qt-q"><span>Search by quote no., client, subject or phone</span><input id="qt-q" data-on="qt-q" value="${l(n.ui.qq || "")}" placeholder="Start typing\u2026" autocomplete="off"></label>
  ${
    n.loaded.quotes
      ? s.length
        ? `<div class="qtable" role="table" aria-label="Quotes">
    <div class="qtr qth" role="row"><span role="columnheader">Date</span><span role="columnheader">Quote no.</span><span role="columnheader">Client</span><span role="columnheader">Status</span><span role="columnheader" class="r">Amount</span></div>
    ${s.map((p) => `<a class="qtr" role="row" href="#/quote/${l(p.id)}"><span role="cell" class="d">${l(kc(p.date))}</span><span role="cell" class="no">${l(p.no || "Draft")}</span><span role="cell" class="cl"><b>${l(p.clientName)}</b>${p.subject ? `<small>${l(p.subject)}</small>` : ""}</span><span role="cell" class="st">${fr(p)}</span><span role="cell" class="r am">${vt(p.total)}</span></a>`).join("")}
  </div>`
        : bt(a.length ? "No quotes match." : "No quotes yet. Tap \u201CNew quote\u201D to write your first one.")
      : '<p class="muted">Loading\u2026</p>'
  }`;
}
var gi = () => ({ name: "", desc: "", qty: 1, rate: "" });
function mr(t) {
  let e = Xe(),
    a = ht(),
    s = n.data.users.find((i) => i.id === n.user.uid);
  return {
    key: t,
    clientId: "",
    clientName: "",
    clientEmail: "",
    phone: "",
    address: "",
    date: a,
    validUntil: Et(a, Number(e.validDays) || 30),
    subject: "",
    salesUid: s && ["owner", "office", "sales"].includes(s.role) ? s.id : "",
    fields: (e.fields || []).map((i) => ({ label: i.label, unit: i.unit || "", value: "" })),
    lines: [gi()],
    discType: "eur",
    discount: "",
    notes: e.notes || "",
    terms: e.terms || "",
    deposit: { want: Number(e.depositPct) > 0, type: "pct", value: Number(e.depositPct) > 0 ? e.depositPct : "" },
  };
}
function Ac() {
  let t = n.params[0] || "new";
  if (n.ui.qe && n.ui.qe.key === t) return n.ui.qe;
  if (t === "new") return (n.ui.qe = mr("new"));
  let e = Vt(t);
  if (!e) return null;
  let a = new Set((e.fields || []).map((i) => i.label)),
    s = [...(e.fields || []), ...(Xe().fields || []).filter((i) => !a.has(i.label)).map((i) => ({ label: i.label, unit: i.unit || "", value: "" }))];
  return (n.ui.qe = {
    ...JSON.parse(JSON.stringify(e)),
    key: t,
    fields: s,
    lines: (e.lines || []).length ? JSON.parse(JSON.stringify(e.lines)) : [gi()],
    deposit: e.deposit ? { ...e.deposit } : { want: !1, type: "pct", value: "" },
  });
}
var Qe = (t, e, a = "") => R("qe-" + t, e ?? "", `data-on="qe" data-k="${t}" ${a}`);
function _c() {
  let t = Ac();
  if (!t) return n.loaded.quotes ? `<p><a href="#/quotes">\u2039 Quotes</a></p>${bt("Quote not found.")}` : '<p class="muted">Loading\u2026</p>';
  let e = sa({ ...t, vatRate: Oe() }),
    a = n.data.users.filter((i) => ["owner", "office", "sales"].includes(i.role) && i.active !== !1),
    s = t.key === "new";
  return `<div class="qedit">
  <div class="head"><div><p class="crumb"><a href="${s ? "#/quotes" : "#/quote/" + l(t.key)}">\u2039 ${s ? "Quotes" : "Back to the quote"}</a></p><h1>${s ? "New quote" : "Edit quote " + l(t.no || "")}</h1></div></div>
  <section class="card stack" aria-labelledby="qe-h1"><h2 id="qe-h1" class="qsec">Client</h2>
    <div class="grid2">${q("qe-clientName", "Client name", Qe("clientName", t.clientName, 'list="qe-clients" autocomplete="off" required placeholder="Type to pick a saved client"'))}${q("qe-clientEmail", "Email (to send the quote)", Qe("clientEmail", t.clientEmail, 'type="email" autocomplete="off"'))}</div>
    <datalist id="qe-clients">${n.data.clients
      .filter((i) => !i.archived)
      .map((i) => `<option value="${l(i.name)}">${l([i.phone, i.address].filter(Boolean).join(" \xB7 "))}</option>`)
      .join("")}</datalist>
    <div class="grid2">${q("qe-phone", "Phone", Qe("phone", t.phone, 'inputmode="tel" autocomplete="off"'))}${q("qe-address", "Address", Qe("address", t.address, 'autocomplete="off"'))}</div>
    ${t.clientId ? '<p class="note">Saved client. Their details are filled in for you.</p>' : ""}
  </section>
  <section class="card stack" aria-labelledby="qe-h2"><h2 id="qe-h2" class="qsec">Quote details</h2>
    <div class="grid3">${q("qe-no", "Quote no.", `<input id="qe-no" value="${l(t.no || "Given when you save")}" disabled>`)}${q("qe-date", "Quote date", Qe("date", t.date, 'type="date"'))}${q("qe-validUntil", "Valid until", Qe("validUntil", t.validUntil, 'type="date"'))}</div>
    <div class="grid2">${q("qe-subject", "Subject (optional)", Qe("subject", t.subject, 'placeholder="e.g. Full kitchen, L-shape, with island"'))}${Bt() === "sales" ? q("qe-salesName", "Salesperson", `<input id="qe-salesName" value="${l(n.profile?.name || "You")}" disabled>`) : q("qe-salesUid", "Salesperson", Dt("qe-salesUid", [["", "No one"], ...a.map((i) => [i.id, i.name])], t.salesUid, 'data-on="qe" data-k="salesUid"'))}</div>
    ${t.fields.length ? `<div class="grid3">${t.fields.map((i, o) => q("qf-" + o, i.label + (i.unit ? ` (${i.unit})` : ""), R("qf-" + o, i.value, `data-on="qe-f" data-i="${o}" autocomplete="off"`))).join("")}</div>` : ""}
    ${St() ? `<p class="note">${t.fields.length ? "These extra fields are your company\u2019s own. " : ""}<button class="linkbtn" type="button" data-act="q-settings">${t.fields.length ? "Change the extra fields" : "Add your own fields (e.g. system size in kWp)"}</button></p>` : ""}
  </section>
  <section class="card stack" aria-labelledby="qe-h3"><h2 id="qe-h3" class="qsec">Items</h2>
    <div class="qlines">
      <div class="ql qlh" aria-hidden="true"><span>Item &amp; description</span><span>Qty</span><span>Rate (\u20AC, incl. VAT)</span><span>Amount</span><span></span></div>
      ${t.lines
        .map(
          (i, o) => `<div class="ql">
        <div class="qlname">${R(`ql-${o}-name`, i.name, `data-on="qe-l" data-i="${o}" data-k="name" placeholder="Item, e.g. Base units" aria-label="Item ${o + 1}" autocomplete="off"`)}${Tt(`ql-${o}-desc`, i.desc, 1, `data-on="qe-l" data-i="${o}" data-k="desc" placeholder="Description (optional)" aria-label="Item ${o + 1} description"`)}</div>
        <label class="qlnum"><span>Qty</span>${R(`ql-${o}-qty`, i.qty, `data-on="qe-l" data-i="${o}" data-k="qty" inputmode="decimal" aria-label="Item ${o + 1} quantity"`)}</label>
        <label class="qlnum"><span>Rate \u20AC</span>${R(`ql-${o}-rate`, i.rate, `data-on="qe-l" data-i="${o}" data-k="rate" inputmode="decimal" placeholder="0.00" aria-label="Item ${o + 1} rate"`)}</label>
        <div class="qlamt" id="ql-${o}-amt">${vt(Xa(i))}</div>
        <button type="button" class="qlx" data-act="q-line-del" data-i="${o}" aria-label="Remove item ${o + 1}" ${t.lines.length < 2 ? "disabled" : ""}>\xD7</button>
      </div>`,
        )
        .join("")}
    </div>
    <div><button type="button" class="btn small" data-act="q-line-add">+ Add a line</button></div>
    <div class="qsum">
      <div class="kv"><span>Sub total</span><b id="qe-sub">${vt(e.sub)}</b></div>
      <div class="kv qdisc"><span>Discount</span><span class="row">${R("qe-discount", t.discount, 'data-on="qe" data-k="discount" inputmode="decimal" placeholder="0" aria-label="Discount"')}${Dt(
        "qe-discType",
        [
          ["eur", "\u20AC"],
          ["pct", "%"],
        ],
        t.discType,
        'data-on="qe" data-k="discType" aria-label="Discount in euro or percent"',
      )}<b id="qe-disc">\u2212 ${vt(e.disc)}</b></span></div>
      <div class="kv qtot"><span>Total</span><b id="qe-total">${vt(e.total)}</b></div>
      <p class="note" id="qe-vat">${e.rate > 0 ? `Prices include VAT ${l(String(e.rate))}%: ${vt(e.vat)}` : "No VAT is added."}</p>
    </div>
  </section>
  <section class="card stack qdep" aria-labelledby="qe-h5"><h2 id="qe-h5" class="qsec">Deposit</h2>
    <label class="chooser ${t.deposit.want ? "on" : ""}"><input type="checkbox" id="qe-dep" ${t.deposit.want ? "checked" : ""} data-act="q-dep-want"><span><b>The client pays a deposit</b><small>It prints on the quote and the PDF, and you can take it the moment they say yes.</small></span></label>
    ${
      t.deposit.want
        ? `<div class="row qdep-row">
      ${R("qe-dep-value", t.deposit.value, 'data-on="qe-dep" data-k="value" inputmode="decimal" aria-label="Deposit amount" style="max-width:120px"')}
      ${Dt(
        "qe-dep-type",
        [
          ["pct", "%"],
          ["eur", "\u20AC"],
        ],
        t.deposit.type,
        'data-on="qe-dep" data-k="type" aria-label="Deposit in percent or euro"',
      )}
      <span class="qdep-out">Deposit <b id="qe-dep-amt">${vt(ke({ ...t, total: e.total }))}</b> \xB7 balance <b id="qe-dep-bal">${vt(e.total - ke({ ...t, total: e.total }))}</b></span>
    </div>`
        : ""
    }
  </section>
  <section class="card stack" aria-labelledby="qe-h4"><h2 id="qe-h4" class="qsec">Notes &amp; terms</h2>
    ${q("qe-notes", "Notes for the client (shown on the quote)", Tt("qe-notes", t.notes, 3, 'data-on="qe" data-k="notes"'))}
    ${q("qe-terms", "Terms & conditions", Tt("qe-terms", t.terms, 4, 'data-on="qe" data-k="terms"'))}
  </section>
  <div class="qbar"><button class="btn" data-act="q-cancel">Cancel</button><button class="btn" data-act="q-save" data-then="stay">Save${t.status && t.status !== "draft" ? "" : " as draft"}</button><button class="btn pri" data-act="q-save" data-then="send">Save and send</button></div>
  </div>`;
}
function Ra() {
  let t = n.ui.qe;
  if (!t) return;
  let e = sa({ ...t, vatRate: Oe() }),
    a = (s, i) => {
      let o = document.getElementById(s);
      o && (o.textContent = i);
    };
  if (
    (a("qe-sub", vt(e.sub)),
    a("qe-disc", "\u2212 " + vt(e.disc)),
    a("qe-total", vt(e.total)),
    a("qe-vat", e.rate > 0 ? `Prices include VAT ${e.rate}%: ${vt(e.vat)}` : "No VAT is added."),
    t.lines.forEach((s, i) => a(`ql-${i}-amt`, vt(Xa(s)))),
    t.deposit?.want)
  ) {
    let s = ke({ ...t, total: e.total });
    a("qe-dep-amt", vt(s)), a("qe-dep-bal", vt(e.total - s));
  }
}
async function Tc() {
  let t = n.ui.qe;
  if (!t) return null;
  if (!t.clientName.trim()) throw new Error("Add the client\u2019s name.");
  if (t.clientEmail && !pr(t.clientEmail.trim())) throw new Error("That email address doesn\u2019t look right.");
  let e = t.lines
    .filter((r) => String(r.name).trim() || String(r.desc).trim() || Xa(r))
    .map((r) => ({ name: String(r.name).trim(), desc: String(r.desc || "").trim(), qty: kt(r.qty), rate: kt(r.rate) }));
  if (!e.length) throw new Error("Add at least one item.");
  if (e.some((r) => !r.name)) throw new Error("Every line needs an item name.");
  if (t.validUntil && t.date && t.validUntil < t.date) throw new Error("\u201CValid until\u201D is before the quote date.");
  Bt() === "sales" && (t.salesUid = n.user.uid);
  let a = (t.salesUid && n.data.users.find((r) => r.id === t.salesUid)?.name) || "",
    s = {
      clientName: t.clientName.trim(),
      clientEmail: t.clientEmail.trim().toLowerCase(),
      phone: t.phone.trim(),
      address: t.address.trim(),
      date: t.date || ht(),
      validUntil: t.validUntil || "",
      subject: t.subject.trim(),
      salesUid: t.salesUid || "",
      salesName: a,
      fields: t.fields.map((r) => ({ label: r.label, unit: r.unit || "", value: String(r.value || "").trim() })),
      lines: e,
      discType: t.discType === "pct" ? "pct" : "eur",
      discount: kt(t.discount),
      notes: t.notes.trim(),
      terms: t.terms.trim(),
      vatRate: Number(Oe()) || 0,
      updatedAt: Date.now(),
    };
  s.total = sa(s).total;
  let i = !!t.deposit?.want && kt(t.deposit.value) > 0;
  if (
    ((s.deposit = { want: i, type: t.deposit?.type === "eur" ? "eur" : "pct", value: i ? kt(t.deposit.value) : 0 }),
    (s.deposit.amount = ke({ ...s, total: s.total })),
    i && s.deposit.type === "pct" && kt(t.deposit.value) > 100)
  )
    throw new Error("A deposit can\u2019t be more than 100%.");
  if (((s.clientId = await De({ clientId: t.clientId, name: s.clientName, phone: s.phone, address: s.address })), s.clientEmail && s.clientId)) {
    let r = n.data.clients.find((u) => u.id === s.clientId);
    r && !r.email && n.api.update(`${W("clients")}/${s.clientId}`, { email: s.clientEmail }).catch(() => {});
  }
  let o = t.key;
  if (o === "new") {
    let r = await n.api.nextNumber(`${W("meta")}/quotes`, "quote"),
      u = `${Xe().prefix ?? "QT-"}${String(r).padStart(4, "0")}`;
    (o = n.api.newId(W("quotes"))), await n.api.set(`${W("quotes")}/${o}`, { ...s, no: u, status: "draft", createdAt: Date.now(), createdBy: n.user.uid }, !1);
  } else {
    await n.api.update(`${W("quotes")}/${o}`, s);
    let r = Vt(o);
    r?.token && r.status === "sent" && (await n.api.update(`quoteLinks/${r.token}`, br({ ...r, ...s })).catch(() => {}));
  }
  return (n.ui.qe = null), o;
}
function Cc() {
  n.ui.qe && n.ui.qe.key === n.params[0] && (n.ui.qe = null);
  let t = Vt(n.params[0]);
  if (!t) return n.loaded.quotes ? `<p><a href="#/quotes">\u2039 Quotes</a></p>${bt("Quote not found.")}` : '<p class="muted">Loading\u2026</p>';
  let e = Fe(t),
    a = vi(t),
    s = n.data.mail.filter((d) => d.quoteId === t.id && d.kind === "quote-link").sort((d, p) => p.at - d.at)[0],
    i = !!t.depositPaid && !St(),
    o = e !== "converted" && t.status !== "accepted" && !i,
    r = [
      ["Created", t.createdAt],
      t.sentAt && [
        `Sent${t.sentHow ? " by " + t.sentHow : ""}${t.sentHow === "email" && s ? (s.status === "sent" ? " \xB7 delivered to the email service" : s.status === "error" ? " \xB7 the email failed" : " \xB7 waiting to email") : ""}`,
        t.sentAt,
        s?.status === "error",
      ],
      a?.openedAt && ["Opened by the client", a.openedAt],
      t.status === "accepted" && [t.answeredOnline ? `Accepted online by ${t.acceptName || t.clientName}` : "Marked as accepted", t.acceptedAt],
      t.status === "declined" && [t.answeredOnline ? "Declined online by the client" : "Marked as declined", t.declinedAt],
      ...li(t),
      t.saleId && ["Sale made", t.convertedAt],
      t.invoice && [`Invoice ${t.invoice.no} made`, t.invoice.at],
    ]
      .filter(Boolean)
      .sort((d, p) => (d[1] || 0) - (p[1] || 0)),
    u =
      e === "draft"
        ? `<button class="btn pri" data-act="q-send" data-id="${t.id}">Send</button>`
        : e === "accepted"
          ? `<button class="btn pri" data-act="q-convert" data-id="${t.id}">Convert</button>`
          : ["sent", "viewed", "expired", "declined"].includes(e)
            ? `<button class="btn pri" data-act="q-send" data-id="${t.id}">Send again</button>`
            : "";
  return `<div class="qdetail">
  <div class="head"><div><p class="crumb"><a href="#/quotes">\u2039 Quotes</a></p><h1>${l(t.no)} <span class="qh-client">\xB7 ${l(t.clientName)}</span></h1><div class="row" style="margin-top:6px">${fr(t)}<span class="meta">${vt(t.total)}</span></div></div>
    <div class="row qactions">${o ? `<a class="btn" href="#/quote-edit/${l(t.id)}">Edit</a>` : ""}<button class="btn" data-act="q-pdf" data-id="${t.id}">PDF</button>${u}<button class="btn" data-act="q-more" data-id="${t.id}" aria-haspopup="dialog">More</button></div></div>
  ${e === "accepted" ? `<div class="alert"><span><b>${l(t.acceptName || t.clientName)} accepted this quote${t.acceptedAt ? " on " + l(pi(t.acceptedAt)) : ""}.</b> Turn it into a sale, an invoice or both.</span><button class="btn pri" data-act="q-convert" data-id="${t.id}">Convert</button></div>` : ""}
  ${e === "declined" ? `<div class="alert soft"><span><b>Declined${t.declinedAt ? " on " + l(pi(t.declinedAt)) : ""}.</b>${t.declineReason ? ` Reason given: \u201C${l(t.declineReason)}\u201D` : ""} You can edit it and send a new version.</span><a class="btn" href="#/quote-edit/${l(t.id)}">Edit and resend</a></div>` : ""}
  ${e === "expired" ? `<div class="alert soft"><span><b>This quote expired on ${l(Us(t.validUntil))}.</b> The client can no longer accept it online. Change the date and send it again if the price still stands.</span><a class="btn" href="#/quote-edit/${l(t.id)}">Change the date</a></div>` : ""}
  ${ci(t)}
  ${i ? '<div class="alert soft"><span><b>The deposit is paid, so this quote is locked.</b> Ask the office if something on it needs changing.</span></div>' : ""}
  ${e === "converted" ? `<div class="alert soft"><span><b>Converted.</b> ${t.saleId ? "The sale is on the Sales page. " : ""}${t.invoice ? `Invoice ${l(t.invoice.no)} is ready.` : ""}</span>${t.invoice ? `<a class="btn" href="${l(t.invoice.url)}" target="_blank" rel="noopener">Open invoice ${l(t.invoice.no)}</a>` : ""}</div>` : ""}
  <div class="qlayout">
    <div class="qpaperwrap">${Ki(xe(), { ...t, vatRate: t.vatRate ?? Oe() }, { ribbon: hr[e] })}</div>
    <aside class="card stack qside"><small class="eyebrow">History</small><ol class="qhist">${r.map(([d, p, m]) => `<li class="${m ? "bad" : ""}"><b>${l(d)}</b><span>${l(pi(p))}</span></li>`).join("")}</ol>
      ${t.token && a && ["sent", "viewed", "expired"].includes(e) ? `<div class="stack" style="gap:6px"><small class="eyebrow">Client\u2019s link</small><button class="btn small" data-act="q-copy" data-id="${t.id}">Copy the link</button><p class="note">The client opens it to see the quote, download the PDF, and accept or decline.</p></div>` : ""}
    </aside>
  </div></div>`;
}
function Dc() {
  let t = new Uint8Array(24);
  return crypto.getRandomValues(t), [...t].map((e) => e.toString(16).padStart(2, "0")).join("");
}
var bi = (t) => `${$c}/quote/?t=${t}`,
  Ic = (t) => new Date(t + "T23:59:59").getTime();
function br(t) {
  let a = Object.fromEntries(
    [
      "no",
      "date",
      "validUntil",
      "subject",
      "clientName",
      "clientEmail",
      "phone",
      "address",
      "salesName",
      "fields",
      "lines",
      "discType",
      "discount",
      "notes",
      "terms",
      "total",
      "deposit",
    ].map((s) => [s, t[s] ?? ""]),
  );
  return (a.vatRate = t.vatRate ?? Oe()), { co: xe(), q: a, salesUid: t.salesUid || "", expiresAt: t.validUntil ? Ic(t.validUntil) : Date.now() + 60 * ur };
}
async function Nc(t) {
  let e = xe(),
    a = await Le(e, { ...t, vatRate: t.vatRate ?? Oe() }),
    s = await n.api.upload(`companies/${n.cid}/quotes/${t.id}/${String(t.no).replace(/[^A-Za-z0-9-]/g, "_")}-${Ut()}.pdf`, a);
  t.pdf?.path && n.api.removeFile(t.pdf.path);
  let i = { url: s.url, path: s.path, name: `Quote ${t.no}.pdf` },
    o = !t.token || !["sent"].includes(t.status) || !vi(t),
    r = o ? Dc() : t.token,
    u = br(t);
  return (
    o
      ? await n.api.set(`quoteLinks/${r}`, { cid: n.cid, quoteId: t.id, status: "sent", openedAt: null, createdAt: Date.now(), by: n.user.uid, ...u }, !1)
      : await n.api.update(`quoteLinks/${r}`, { ...u, status: "sent" }),
    o && t.token && n.api.del(`quoteLinks/${t.token}`).catch(() => {}),
    await n.api.update(`${W("quotes")}/${t.id}`, {
      token: r,
      pdf: i,
      status: "sent",
      acceptedAt: null,
      declinedAt: null,
      acceptName: "",
      declineReason: "",
      answeredOnline: !1,
    }),
    { token: r, pdf: i, blob: a }
  );
}
function Ec(t, e) {
  let a = xe(),
    i = `Hello ${(t.clientName || "").split(" ")[0]}, here is your quote ${t.no} from ${a.from.legalName || a.name} for ${vt(t.total)}. You can view it, download the PDF and accept it here:
${bi(e)}

Thank you!`;
  return (
    (n.ui.qsendText = i),
    `<p>Quote <b>${l(t.no)}</b> for <b>${l(t.clientName)}</b> \xB7 ${vt(t.total)}</p>
  <div class="stack">
    ${pr(t.clientEmail) ? `<button class="btn pri" data-act="q-send-email" data-id="${t.id}">Email it to ${l(t.clientEmail)}</button>` : '<p class="note">Add the client\u2019s email to the quote to send it by email.</p>'}
    ${t.phone ? `<button class="btn" data-act="q-send-wa" data-id="${t.id}">Send by WhatsApp</button>` : ""}
    <button class="btn" data-act="q-send-copy" data-id="${t.id}">Copy the link</button>
  </div>
  <p class="note">The email comes from your company name with the quote PDF attached. Every option gives the client a link to view the quote and accept or decline it online. The link works until ${l(Us(t.validUntil) || "the quote expires")}.</p>`
  );
}
async function dr(t) {
  let e = Vt(t);
  if (e) {
    if (!(e.total > 0)) {
      _t("This quote has no total yet. Add the prices first.", !0);
      return;
    }
    rt("Send quote " + e.no, '<p class="muted">Getting the quote ready\u2026</p>', { noFocus: !0 });
    try {
      let { token: a } = await Nc(e);
      qt(Ec(Vt(t) || e, a));
    } catch (a) {
      console.error(a), qt(`<p class="msg-bad">${l(a.message || "The quote couldn\u2019t be prepared. Check the connection and try again.")}</p>`);
    }
  }
}
var fi = (t, e) => n.api.update(`${W("quotes")}/${t.id}`, { sentAt: Date.now(), sentHow: e });
async function lr(t) {
  try {
    return await navigator.clipboard.writeText(t), !0;
  } catch {
    return window.prompt("Copy this link:", t), !1;
  }
}
function qc(t) {
  let e = n.data.users.filter((s) => ["owner", "office", "sales"].includes(s.role) && s.active !== !1),
    a = At("sales");
  return `<form id="qconv-form" class="stack" data-id="${t.id}">
    <p class="sub">${l(t.clientName)} \xB7 ${vt(t.total)}. Choose what to make from this quote.</p>
    ${
      a
        ? `<label class="chooser on"><input type="checkbox" id="qc-sale" checked><span><b>Make a sale</b><small>Adds it to the Sales page and the salesperson\u2019s target, with the quote PDF attached.</small></span></label>
    ${q("qc-sp", "Salesperson for the sale", Dt("qc-sp", [["", "Office (no salesperson)"], ...e.map((s) => [s.id, s.name])], t.salesUid || ""))}`
        : ""
    }
    <label class="chooser on"><input type="checkbox" id="qc-inv" ${a ? "" : "checked"}><span><b>Make an invoice</b><small>Gets the next invoice number and copies every line from the quote. You can send it straight away.</small></span></label>
    ${t.status !== "accepted" ? '<p class="note">The client hasn\u2019t accepted this online, so it will be marked as accepted by the office.</p>' : ""}
    <button class="btn pri" type="submit">Convert</button></form>`;
}
async function jc(t, e, a, s) {
  let i = Date.now(),
    o = { convertedAt: i };
  t.status !== "accepted" && Object.assign(o, { status: "accepted", acceptedAt: i, answeredOnline: !1, acceptName: "" });
  let r = t.pdf;
  if (!r) {
    let p = await Le(xe(), t),
      m = await n.api.upload(`companies/${n.cid}/quotes/${t.id}/${String(t.no).replace(/[^A-Za-z0-9-]/g, "_")}-${Ut()}.pdf`, p);
    (r = { url: m.url, path: m.path, name: `Quote ${t.no}.pdf` }), (o.pdf = r);
  }
  let u = null,
    d = null;
  if (a) {
    let p = n.company.invoice || {},
      m = await n.api.nextNumber(`${W("meta")}/counters`, "invoice"),
      c = `${p.prefix ?? "INV-"}${String(m).padStart(4, "0")}`,
      y = { no: c, date: ht() };
    d = await Le(xe(), t, "invoice", y);
    let f = await n.api.upload(`companies/${n.cid}/invoices/${c.replace(/[^A-Za-z0-9-]/g, "_")}-${Ut()}.pdf`, d);
    (u = { ...y, url: f.url, path: f.path, total: t.total, at: Date.now(), by: n.user.uid }), (o.invoice = u);
  }
  if (e) {
    let p = s ? n.data.users.find((y) => y.id === s) : null,
      m = n.api.newId(W("sales")),
      c = [{ name: r.name, url: r.url, path: r.path }, ...(u ? [{ name: `Invoice ${u.no}.pdf`, url: u.url, path: u.path }] : [])];
    await n.api.set(
      `${W("sales")}/${m}`,
      {
        clientName: t.clientName,
        phone: t.phone || "",
        address: t.address || "",
        what: t.subject || t.lines?.[0]?.name || "Quote " + t.no,
        amount: t.total || 0,
        date: ht(),
        note: `From quote ${t.no}`,
        clientId: t.clientId || "",
        docs: c,
        salesUid: p ? p.id : "",
        salesName: p ? p.name : "",
        quoteNo: t.no,
        quoteId: t.id,
        createdAt: Date.now(),
      },
      !1,
    ),
      (o.saleId = m);
  }
  return await n.api.update(`${W("quotes")}/${t.id}`, o), { invRec: u, invBlob: d };
}
function Bc(t, e, a) {
  let s = xe(),
    o = `Hello ${(t.clientName || "").split(" ")[0]}, here is your invoice ${e.no} from ${s.from.legalName || s.name} for ${vt(e.total)}:
${e.url}

Thank you!`;
  n.ui.qinvBlob = a ? { blob: a, name: `Invoice ${e.no}.pdf` } : null;
  let r = a && navigator.canShare && navigator.canShare({ files: [new File([a], "x.pdf", { type: "application/pdf" })] });
  return `<div class="okline">Invoice <b>${l(e.no)}</b> made \xB7 ${vt(e.total)}</div>
    <div class="stack">
      ${t.phone ? `<a class="btn pri" href="${l(Kt(t.phone, o))}" target="_blank" rel="noopener">Send by WhatsApp</a>` : ""}
      ${r ? '<button class="btn" data-act="q-inv-share">Share the PDF</button>' : ""}
      <a class="btn" href="mailto:${l(t.clientEmail || "")}?subject=${encodeURIComponent("Invoice " + e.no)}&body=${encodeURIComponent(o)}">Send by email</a>
      <a class="btn" href="${l(e.url)}" target="_blank" rel="noopener">Open the PDF</a>
    </div>`;
}
function mi(t, e) {
  return `<form id="qset-form" class="stack">
    <div class="grid2">${q("qs-prefix", "Quote number starts with", R("qs-prefix", t.prefix ?? "QT-", 'maxlength="10"'))}${q("qs-days", "Quotes are valid for (days)", R("qs-days", t.validDays ?? 30, 'inputmode="numeric"'))}</div>
    <div class="grid2">${q("qs-dep", "Deposit asked for (%)", R("qs-dep", t.depositPct ?? "", 'inputmode="decimal" placeholder="e.g. 30 \u2014 leave empty for none"'))}<span></span></div>
    <p class="note">New quotes start with this deposit ticked. Whoever writes the quote can change it or take it off.</p>
    <div class="stack" style="gap:8px"><b>Your own fields</b><p class="note">Extra details your quotes need, shown in a box on every quote. For example: System size (kWp), Annual output (kWh), Worktop, Colour.</p>
      ${e.map((a, s) => `<div class="qsf"><input id="qs-fl-${s}" value="${l(a.label)}" placeholder="Field name, e.g. System size" aria-label="Field ${s + 1} name"><input id="qs-fu-${s}" value="${l(a.unit || "")}" placeholder="Unit" aria-label="Field ${s + 1} unit"><button type="button" class="qlx" data-act="qs-del" data-i="${s}" aria-label="Remove field ${s + 1}">\xD7</button></div>`).join("") || '<p class="empty">No extra fields yet.</p>'}
      <div><button type="button" class="btn small" data-act="qs-add">+ Add a field</button></div></div>
    ${q("qs-notes", "Notes printed on every new quote (optional)", Tt("qs-notes", t.notes || "", 2, 'placeholder="e.g. Thank you for considering us."'))}
    ${q("qs-terms", "Terms & conditions on every new quote (optional)", Tt("qs-terms", t.terms || "", 4, 'placeholder="e.g. 50% deposit on order, balance on installation."'))}
    <p class="note">Prices include VAT at ${l(String(Oe()))}%, as on your invoices. Your logo, company details and colour come from your company settings.</p>
    <button class="btn pri" type="submit">Save</button></form>`;
}
var vr = () => (n.ui.qsf || []).map((t, e) => ({ label: P("qs-fl-" + e), unit: P("qs-fu-" + e) }));
function cr() {
  (n.ui.qsDraft = { prefix: P("qs-prefix"), validDays: P("qs-days"), depositPct: P("qs-dep"), notes: P("qs-notes"), terms: P("qs-terms") }), (n.ui.qsf = vr());
}
function Mc(t) {
  let e = Fe(t);
  if (!St())
    return `<div class="stack" style="gap:8px"><button class="btn wide" data-act="q-dup" data-id="${t.id}">Duplicate</button><p class="note">Converting a quote into a sale or an invoice, and deleting one, is done by the office.</p></div>`;
  let a = (s, i, o = "") => `<button class="btn wide ${o}" data-act="${s}" data-id="${t.id}">${i}</button>`;
  return `<div class="stack" style="gap:8px">
    ${["sent", "viewed", "expired", "declined", "draft"].includes(e) ? a("q-mark-acc", "Mark as accepted") : ""}
    ${["sent", "viewed", "expired"].includes(e) ? a("q-mark-dec", "Mark as declined") : ""}
    ${e !== "converted" && e !== "draft" ? a("q-convert", "Convert to a sale or invoice") : ""}
    ${a("q-dup", "Duplicate")}
    ${e !== "converted" ? a("q-del", "Delete", "danger") : '<p class="note">A converted quote is kept as a record and can\u2019t be deleted.</p>'}
  </div>`;
}
var Fc = {
    quotes: { render: Sc },
    quote: { render: Cc, alsoFor: ["owner", "office", "sales"] },
    "quote-edit": { render: _c, alsoFor: ["owner", "office", "sales"] },
  },
  Oc = {
    "input:qt-q": (t) => {
      (n.ui.qq = t.value), st();
    },
    "q-new": () => {
      (n.ui.qe = null), (location.hash = "#/quote-edit/new");
    },
    "q-cancel": () => {
      let t = n.ui.qe?.key;
      (n.ui.qe = null), (location.hash = t && t !== "new" ? `#/quote/${t}` : "#/quotes");
    },
    "input:qe": (t) => {
      let e = n.ui.qe;
      if (e) {
        if (((e[t.dataset.k] = t.value), t.dataset.k === "clientName")) {
          let a = n.data.clients.find((s) => !s.archived && s.name.toLowerCase() === t.value.trim().toLowerCase());
          if (a && e.clientId !== a.id) {
            Object.assign(e, { clientId: a.id, phone: a.phone || e.phone, address: a.address || e.address, clientEmail: a.email || e.clientEmail }), st();
            return;
          }
          if (!a && e.clientId) {
            (e.clientId = ""), st();
            return;
          }
        }
        t.dataset.k === "discount" && Ra();
      }
    },
    "change:qe": (t) => {
      let e = n.ui.qe;
      e && ((e[t.dataset.k] = t.value), t.dataset.k === "discType" && Ra());
    },
    "input:qe-f": (t) => {
      let e = n.ui.qe;
      e && (e.fields[Number(t.dataset.i)].value = t.value);
    },
    "input:qe-l": (t) => {
      let e = n.ui.qe;
      e && ((e.lines[Number(t.dataset.i)][t.dataset.k] = t.value), ["qty", "rate"].includes(t.dataset.k) && Ra());
    },
    "q-dep-want": (t) => {
      let e = n.ui.qe;
      e && ((e.deposit.want = t.checked), e.deposit.want && !e.deposit.value && (e.deposit.value = Xe().depositPct || 30), st());
    },
    "input:qe-dep": (t) => {
      let e = n.ui.qe;
      e && ((e.deposit[t.dataset.k] = t.value), Ra());
    },
    "change:qe-dep": (t) => {
      let e = n.ui.qe;
      e && ((e.deposit[t.dataset.k] = t.value), Ra());
    },
    "q-line-add": () => {
      let t = n.ui.qe;
      t && (t.lines.push(gi()), st(), setTimeout(() => document.getElementById(`ql-${t.lines.length - 1}-name`)?.focus(), 0));
    },
    "q-line-del": (t) => {
      let e = n.ui.qe;
      !e || e.lines.length < 2 || (e.lines.splice(Number(t.dataset.i), 1), st());
    },
    "q-save": (t) =>
      K(
        async () => {
          let e = await Tc();
          e && ((location.hash = `#/quote/${e}`), t.dataset.then === "send" && setTimeout(() => dr(e), 60));
        },
        t.dataset.then === "send" ? "" : "Quote saved.",
      ),
    "q-send": (t) => dr(t.dataset.id),
    "q-send-email": (t) =>
      K(async () => {
        let e = Vt(t.dataset.id);
        e &&
          (await fi(e, "email"),
          await n.api.add(W("mail"), {
            kind: "quote-link",
            quoteId: e.id,
            token: e.token,
            to: e.clientEmail,
            status: "queued",
            at: Date.now(),
            by: n.user.uid,
          }),
          ut());
      }, "Quote emailed. You\u2019ll see here when the client opens it."),
    "q-send-wa": (t) => {
      let e = Vt(t.dataset.id);
      e && (window.open(Kt(e.phone, n.ui.qsendText || ""), "_blank", "noopener"), fi(e, "WhatsApp").catch(() => {}), ut());
    },
    "q-send-copy": async (t) => {
      let e = Vt(t.dataset.id);
      e?.token && (await lr(bi(e.token)), fi(e, "link").catch(() => {}), ut(), _t("Link copied. Paste it to the client."));
    },
    "q-copy": async (t) => {
      let e = Vt(t.dataset.id);
      e?.token && (await lr(bi(e.token))) && _t("Link copied.");
    },
    "q-pdf": (t) =>
      K(async () => {
        let e = Vt(t.dataset.id);
        if (!e) return;
        let a = await Le(xe(), { ...e, vatRate: e.vatRate ?? Oe() }),
          s = document.createElement("a");
        (s.href = URL.createObjectURL(a)),
          (s.download = `Quote ${e.no} - ${e.clientName}.pdf`),
          document.body.appendChild(s),
          s.click(),
          s.remove(),
          setTimeout(() => URL.revokeObjectURL(s.href), 4e3);
      }),
    "q-more": (t) => {
      let e = Vt(t.dataset.id);
      e && rt(`Quote ${e.no}`, Mc(e), { noFocus: !0 });
    },
    "q-mark-acc": (t) =>
      K(async () => {
        let e = Vt(t.dataset.id);
        e &&
          (await n.api.update(`${W("quotes")}/${e.id}`, { status: "accepted", acceptedAt: Date.now(), answeredOnline: !1, acceptName: "" }),
          e.token &&
            n.api.update(`quoteLinks/${e.token}`, { status: "accepted", acceptedAt: Date.now(), acceptName: "Accepted with the office" }).catch(() => {}),
          ut());
      }, "Marked as accepted."),
    "q-mark-dec": (t) =>
      K(async () => {
        let e = Vt(t.dataset.id);
        e &&
          (await n.api.update(`${W("quotes")}/${e.id}`, { status: "declined", declinedAt: Date.now(), answeredOnline: !1, declineReason: "" }),
          e.token && n.api.update(`quoteLinks/${e.token}`, { status: "declined", declinedAt: Date.now(), declineReason: "" }).catch(() => {}),
          ut());
      }, "Marked as declined."),
    "q-dup": (t) => {
      let e = Vt(t.dataset.id);
      if (!e) return;
      let a = ht();
      (n.ui.qe = {
        ...mr("new"),
        ...JSON.parse(
          JSON.stringify({
            clientId: e.clientId,
            clientName: e.clientName,
            clientEmail: e.clientEmail,
            phone: e.phone,
            address: e.address,
            subject: e.subject,
            salesUid: e.salesUid,
            fields: e.fields,
            lines: e.lines,
            discType: e.discType,
            discount: e.discount,
            notes: e.notes,
            terms: e.terms,
          }),
        ),
        date: a,
        validUntil: Et(a, Number(Xe().validDays) || 30),
      }),
        ut(),
        (location.hash = "#/quote-edit/new"),
        _t("Copied. Check it, then save.");
    },
    "q-del": (t) => {
      let e = Vt(t.dataset.id);
      e &&
        rt(
          "Delete this quote?",
          `<p>Quote <b>${l(e.no)}</b> for ${l(e.clientName)} (${vt(e.total)}) will be removed for good.${e.token ? " Its link will stop working." : ""}</p><div class="row"><button class="btn danger" data-act="q-del-yes" data-id="${e.id}">Delete for good</button><button class="btn" data-act="modal-close">Keep</button></div>`,
          { noFocus: !0 },
        );
    },
    "q-del-yes": (t) =>
      K(async () => {
        let e = Vt(t.dataset.id);
        e &&
          (e.token && (await n.api.del(`quoteLinks/${e.token}`).catch(() => {})),
          e.pdf?.path && n.api.removeFile(e.pdf.path),
          await n.api.del(`${W("quotes")}/${e.id}`),
          ut(),
          (location.hash = "#/quotes"));
      }, "Quote deleted."),
    "q-convert": (t) => {
      let e = Vt(t.dataset.id);
      e && rt(`Convert quote ${e.no}`, qc(e), { noFocus: !0 });
    },
    "submit:qconv-form": (t) =>
      K(async () => {
        let e = Vt(t.dataset.id);
        if (!e) return;
        let a = Ft("qc-sale"),
          s = Ft("qc-inv");
        if (!a && !s) throw new Error("Tick a sale, an invoice, or both.");
        let i = t.querySelector("button[type=submit]");
        i && (i.textContent = "Converting\u2026");
        let { invRec: o, invBlob: r } = await jc(e, a, s, P("qc-sp"));
        o ? qt(Bc(e, o, r)) : ut(), _t(a && s ? "Sale and invoice made." : a ? "Sale made. It\u2019s on the Sales page." : "Invoice made.");
      }),
    "q-inv-share": () =>
      K(async () => {
        let t = n.ui.qinvBlob;
        t && (await navigator.share({ files: [new File([t.blob], t.name, { type: "application/pdf" })], title: t.name }));
      }),
    "q-settings": () => {
      let t = Xe();
      (n.ui.qsf = (t.fields || []).map((e) => ({ ...e }))), (n.ui.qsDraft = null), rt("Quote settings", mi(t, n.ui.qsf), { wide: !0 });
    },
    "qs-add": () => {
      cr(), n.ui.qsf.push({ label: "", unit: "" }), qt(mi(n.ui.qsDraft, n.ui.qsf)), document.getElementById("qs-fl-" + (n.ui.qsf.length - 1))?.focus();
    },
    "qs-del": (t) => {
      cr(), n.ui.qsf.splice(Number(t.dataset.i), 1), qt(mi(n.ui.qsDraft, n.ui.qsf));
    },
    "submit:qset-form": () =>
      K(async () => {
        let t = vr()
            .filter((o) => o.label)
            .map((o) => ({ label: o.label.slice(0, 40), unit: o.unit.slice(0, 12) })),
          e = t.map((o) => o.label.toLowerCase());
        if (new Set(e).size !== e.length) throw new Error("Two fields have the same name.");
        let a = Math.round(kt(P("qs-days")));
        if (a < 1 || a > 365) throw new Error("Choose between 1 and 365 days.");
        let s = P("qs-dep").trim() === "" ? 0 : kt(P("qs-dep"));
        if (s < 0 || s > 100) throw new Error("The deposit must be between 0 and 100%.");
        await n.api.set(
          `${W("quoteSettings")}/main`,
          { prefix: P("qs-prefix").slice(0, 10), validDays: a, depositPct: s, fields: t, notes: P("qs-notes"), terms: P("qs-terms"), updatedAt: Date.now() },
          !1,
        );
        let i = n.ui.qe;
        if (i) {
          let o = new Set(i.fields.map((r) => r.label));
          i.fields.push(...t.filter((r) => !o.has(r.label)).map((r) => ({ ...r, value: "" })));
        }
        ut(), st();
      }, "Quote settings saved."),
  };
var xi = {};
Gt(xi, { actions: () => Yc, askUrl: () => wr, dataChanged: () => za, newChats: () => ki, screens: () => Gc });
var gr = Os(Xn()),
  Pc = "https://siteto.fit",
  wr = (t) => `${Pc}/ask/?c=${t}`,
  $r = () => n.data.askSettings || {},
  Ns = () => n.data.askLinks.find((t) => t.active) || null,
  kr = (t) => (t ? new Date(t).toLocaleString("en-GB", { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" }) : ""),
  Lc = () => {
    let t = new Uint8Array(24);
    return crypto.getRandomValues(t), [...t].map((e) => e.toString(16).padStart(2, "0")).join("");
  },
  ki = () => (n.data.askChats || []).filter((t) => t.status === "new").length,
  xr = {
    tagline: "Ask us anything",
    greeting: "",
    starters: ["How much is a kitchen?", "Do you come to my area?", "Can someone come and measure?"],
    about: "",
    areas: "",
    hours: "Monday to Friday, 8am to 5pm",
    bookVisits: !0,
    slotDays: "1,2,3,4,5",
    slotTimes: "Morning, Afternoon",
    perDay: 3,
  },
  te = (t) => $r()[t] ?? xr[t];
function $i() {
  let t = n.company || {},
    e = t.contact || {},
    a = $r();
  return {
    cid: n.cid,
    active: !0,
    co: {
      name: t.name || "",
      logoUrl: t.logoUrl || "",
      brand: t.brand || "#334155",
      phone: a.phone || e.phone || "",
      whatsapp: a.whatsapp || a.phone || e.phone || "",
    },
    bot: {
      tagline: te("tagline"),
      greeting: te("greeting") || `Hello! You\u2019ve reached ${t.name || "us"}. What can we help you with?`,
      starters: (te("starters") || []).filter(Boolean).slice(0, 4),
      bookVisits: !!te("bookVisits"),
    },
    updatedAt: Date.now(),
  };
}
var yr = "";
function za() {
  if (!St() || !At("aiask")) return;
  let t = Ns();
  if (!t) return;
  let e = $i(),
    a = JSON.stringify(e).replace(/"updatedAt":\d+/, "");
  a !== yr && ((yr = a), n.api.update(`askLinks/${t.id}`, e).catch(() => {}));
}
function Rc() {
  let t = Ns(),
    e = (n.data.askChats || []).slice().sort((a, s) => (s.at || 0) - (a.at || 0));
  return `<div class="head"><div><h1>Ask us</h1><p class="sub">Your own assistant page: it answers questions and books visits, day or night</p></div>
    <div class="row">${t ? '<button class="btn" data-act="ask-settings">Settings</button>' : ""}</div></div>
  ${t ? zc(t) : Uc()}
  ${t ? `<h2 class="qsec" style="margin-top:22px">Conversations${e.length ? ` (${e.length})` : ""}</h2>` : ""}
  ${e.length ? `<div class="list">${e.map(Hc).join("")}</div>` : t ? bt("Nothing yet. Share your link and the first question will land here.") : ""}`;
}
function Uc() {
  return `<section class="card stack ask-on"><h2 class="qsec">Switch on your assistant</h2>
    <p class="sub">You get a page like <b>siteto.fit/ask/\u2026</b> with your logo and colour. Put the link on your Facebook page, your Google listing, your website or a QR sticker on the van.</p>
    <ul class="ticks"><li>It answers what you tell it to answer \u2014 your work, your areas, your hours</li>
      <li>It takes the person\u2019s name, number and what they need</li>
      <li>It can book a site visit straight into your calendar</li>
      <li>Every chat lands here and in Leads, so nothing is lost</li></ul>
    <div><button class="btn pri big" data-act="ask-on">Switch it on</button></div></section>`;
}
function zc(t) {
  let e = wr(t.id);
  return `<section class="card ask-live"><div class="stack" style="gap:10px">
      <div class="row" style="justify-content:space-between;align-items:flex-start">
        <div><span class="pill ok">Live</span><h2 class="qsec" style="margin-top:8px">Your assistant page</h2></div>
        <button class="btn sm" data-act="ask-off">Switch off</button>
      </div>
      <div class="ask-url"><code>${l(e)}</code><button class="btn sm" data-act="ask-copy" data-u="${l(e)}">Copy</button><a class="btn sm" href="${l(e)}" target="_blank" rel="noopener">Open</a></div>
      <p class="note">Share this on Facebook, your Google listing, WhatsApp Business or print the code below.</p>
    </div>
    <div class="ask-qr">${Wc(e)}<button class="btn sm" data-act="ask-qr-save" data-u="${l(e)}">Download the QR</button></div>
  </section>`;
}
function Wc(t) {
  let e = (0, gr.default)(0, "M");
  return e.addData(t), e.make(), e.createSvgTag({ cellSize: 5, margin: 2, scalable: !0 });
}
function Hc(t) {
  let e = t.name || "Someone";
  return `<a class="item" href="#/ask/${l(t.id)}">
    <span class="it-main"><b>${l(e)}${t.status === "new" ? ' <span class="pill bad">New</span>' : ""}</b>
      <small>${l(t.what || (t.messages || []).find((a) => a.role === "user")?.text || "")}</small></span>
    <span class="it-side"><small>${l(kr(t.at))}</small>${t.visitId ? '<span class="pill ok">Visit booked</span>' : t.phone ? `<small>${l(t.phone)}</small>` : ""}</span></a>`;
}
function Vc() {
  let t = (n.data.askChats || []).find((a) => a.id === n.params[0]);
  if (!t) return `<p><a href="#/ask">\u2039 Ask us</a></p>${bt("That conversation isn\u2019t here.")}`;
  let e = n.data.leads.find((a) => a.id === t.leadId);
  return `<p><a href="#/ask">\u2039 Ask us</a></p>
  <div class="head"><div><h1>${l(t.name || "Someone")}</h1><p class="sub">${l(kr(t.at))}${t.phone ? " \xB7 " + l(t.phone) : ""}</p></div>
    <div class="row">${t.phone ? `<a class="btn" href="tel:${l(String(t.phone).replace(/[^\d+]/g, ""))}">Call</a>` : ""}${e ? '<a class="btn pri" href="#/leads">Open in Leads</a>' : ""}</div></div>
  ${t.visitId ? '<div class="alert ok"><span><b>A site visit was booked from this chat.</b> It\u2019s in your calendar.</span></div>' : ""}
  <section class="card stack ask-thread">${(t.messages || []).map((a) => `<div class="ask-m ${a.role === "user" ? "them" : "us"}"><small>${a.role === "user" ? l(t.name || "Them") : "Assistant"}</small><p>${l(a.text).replace(/\n/g, "<br>")}</p></div>`).join("")}</section>`;
}
function ga() {
  let t = n.ui.askf || {},
    e = (a) => t[a] ?? te(a);
  return `<form id="askset-form" class="stack">
    <b>What it says</b>
    ${q("ak-tag", "Line under your name", R("ak-tag", e("tagline"), 'maxlength="60" data-on="askf" data-k="tagline"'))}
    ${q("ak-greet", "First thing it says", Tt("ak-greet", e("greeting"), 'rows="2" maxlength="300" placeholder="Hello! You\u2019ve reached us. What can we help you with?" data-on="askf" data-k="greeting"'))}
    <b>What it knows about you</b>
    ${q("ak-about", "Your work, in your own words", Tt("ak-about", e("about"), 'rows="5" maxlength="1500" placeholder="We fit kitchens and wardrobes. Measuring is free. A fitted kitchen usually takes 4 to 6 weeks from order." data-on="askf" data-k="about"'))}
    <p class="note">It answers only from what you write here. If it doesn\u2019t know, it says so and offers to have someone call.</p>
    <div class="grid2">
      ${q("ak-areas", "Areas you cover", R("ak-areas", e("areas"), 'maxlength="200" placeholder="All of Malta and Gozo" data-on="askf" data-k="areas"'))}
      ${q("ak-hours", "Opening hours", R("ak-hours", e("hours"), 'maxlength="120" data-on="askf" data-k="hours"'))}
    </div>
    <div class="grid2">
      ${q("ak-phone", "Phone it gives out", R("ak-phone", e("phone") ?? (n.company?.contact?.phone || ""), 'maxlength="40" data-on="askf" data-k="phone"'))}
      ${q("ak-wa", "WhatsApp number", R("ak-wa", e("whatsapp") ?? "", 'maxlength="40" placeholder="Same as phone" data-on="askf" data-k="whatsapp"'))}
    </div>
    <b>Booking a site visit</b>
    <label class="chooser ${e("bookVisits") ? "on" : ""}"><input type="checkbox" id="ak-book" ${e("bookVisits") ? "checked" : ""} data-act="ask-book"><span><b>Let it book site visits</b><small>It offers free days and puts the visit in your calendar</small></span></label>
    ${
      e("bookVisits")
        ? `<div class="grid2">
      ${q("ak-days", "Days it can offer", R("ak-days", (e("slotDays") || "").replace(/1/g, "Mon").replace(/2/g, "Tue").replace(/3/g, "Wed").replace(/4/g, "Thu").replace(/5/g, "Fri").replace(/6/g, "Sat").replace(/0/g, "Sun"), "disabled"))}
      ${q("ak-per", "Most visits a day", R("ak-per", e("perDay"), 'inputmode="numeric" data-on="askf" data-k="perDay"'))}
    </div>
    <div class="row chips-row" role="group" aria-label="Days it can offer">
      ${[
        ["1", "Mon"],
        ["2", "Tue"],
        ["3", "Wed"],
        ["4", "Thu"],
        ["5", "Fri"],
        ["6", "Sat"],
        ["0", "Sun"],
      ]
        .map(
          ([a, s]) =>
            `<button type="button" class="chipbtn ${String(e("slotDays")).split(",").includes(a) ? "on" : ""}" data-act="ask-day" data-d="${a}">${s}</button>`,
        )
        .join("")}
    </div>
    ${q("ak-times", "Times it offers", R("ak-times", e("slotTimes"), 'maxlength="120" placeholder="Morning, Afternoon" data-on="askf" data-k="slotTimes"'))}`
        : ""
    }
    <b>Quick questions on the page</b>
    ${(e("starters") || []).map((a, s) => `<div class="row"><input id="ak-s-${s}" value="${l(a)}" maxlength="60" data-on="askf-s" data-i="${s}" aria-label="Quick question ${s + 1}"><button type="button" class="btn sm" data-act="ask-sdel" data-i="${s}">Remove</button></div>`).join("")}
    ${(e("starters") || []).length < 4 ? '<div><button type="button" class="btn sm" data-act="ask-sadd">+ Add a question</button></div>' : ""}
    <button class="btn pri" type="submit">Save</button>
  </form>`;
}
var Ua = () => {
    let t = { ...(n.ui.askf || {}) };
    ["tagline", "greeting", "about", "areas", "hours", "phone", "whatsapp", "slotTimes"].forEach((s) => {
      let i = document.getElementById("ak-" + ({ tagline: "tag", greeting: "greet", whatsapp: "wa", slotTimes: "times" }[s] || s));
      i && (t[s] = i.value);
    });
    let e = document.getElementById("ak-per");
    e && (t.perDay = e.value);
    let a = [...document.querySelectorAll('[data-on="askf-s"]')].map((s) => s.value);
    return a.length && (t.starters = a), t;
  },
  Gc = { ask: { render: () => (n.params[0] ? Vc() : Rc()) } },
  Yc = {
    "ask-on": () =>
      K(async () => {
        let t = Lc();
        await n.api.set(`askLinks/${t}`, $i(), !1),
          n.data.askSettings || (await n.api.set(`${W("askSettings")}/main`, { ...xr, phone: n.company?.contact?.phone || "", createdAt: Date.now() }, !1)),
          _t("Your assistant is live."),
          (n.ui.askf = null),
          rt("Set up your assistant", ga(), { wide: !0 });
      }),
    "ask-off": () =>
      K(async () => {
        let t = Ns();
        t && window.confirm("Switch off your assistant page? The link stops working for everyone.") && (await n.api.update(`askLinks/${t.id}`, { active: !1 }));
      }, "Switched off."),
    "ask-copy": (t) =>
      K(async () => {
        await navigator.clipboard.writeText(t.dataset.u);
      }, "Link copied."),
    "ask-qr-save": (t) => {
      let e = document.querySelector(".ask-qr svg");
      if (!e) return;
      let a = new Blob([`<?xml version="1.0"?>${e.outerHTML}`], { type: "image/svg+xml" }),
        s = document.createElement("a");
      (s.href = URL.createObjectURL(a)),
        (s.download = `${(n.company?.name || "assistant").replace(/[^A-Za-z0-9]+/g, "-")}-QR.svg`),
        document.body.appendChild(s),
        s.click(),
        s.remove(),
        setTimeout(() => URL.revokeObjectURL(s.href), 4e3);
    },
    "ask-settings": () => {
      (n.ui.askf = null), rt("Assistant settings", ga(), { wide: !0 });
    },
    "ask-book": (t) => {
      (n.ui.askf = { ...Ua(), bookVisits: t.checked }), qt(ga());
    },
    "ask-day": (t) => {
      let e = Ua(),
        a = String(e.slotDays ?? te("slotDays"))
          .split(",")
          .filter(Boolean),
        s = t.dataset.d,
        i = a.includes(s) ? a.filter((o) => o !== s) : [...a, s];
      (n.ui.askf = { ...e, slotDays: i.join(",") }), qt(ga());
    },
    "ask-sadd": () => {
      let t = Ua();
      (n.ui.askf = { ...t, starters: [...(t.starters ?? te("starters")), ""] }), qt(ga());
    },
    "ask-sdel": (t) => {
      let e = Ua();
      (n.ui.askf = { ...e, starters: (e.starters ?? te("starters")).filter((a, s) => s !== Number(t.dataset.i)) }), qt(ga());
    },
    "input:askf": (t) => {
      n.ui.askf = { ...(n.ui.askf || {}), [t.dataset.k]: t.value };
    },
    "submit:askset-form": () =>
      K(async () => {
        let t = Ua(),
          e = {
            tagline: (t.tagline || "").slice(0, 60),
            greeting: (t.greeting || "").slice(0, 300),
            about: (t.about || "").slice(0, 1500),
            areas: (t.areas || "").slice(0, 200),
            hours: (t.hours || "").slice(0, 120),
            phone: (t.phone || "").slice(0, 40),
            whatsapp: (t.whatsapp || "").slice(0, 40),
            bookVisits: !!(t.bookVisits ?? te("bookVisits")),
            slotDays: String(t.slotDays ?? te("slotDays")),
            slotTimes: String(t.slotTimes ?? te("slotTimes") ?? "").slice(0, 120),
            perDay: Math.max(1, Math.min(20, kt(t.perDay ?? te("perDay")) || 3)),
            starters: (t.starters ?? te("starters"))
              .map((s) => String(s).slice(0, 60))
              .filter((s) => s.trim())
              .slice(0, 4),
            updatedAt: Date.now(),
          };
        await n.api.set(`${W("askSettings")}/main`, e, !1);
        let a = Ns();
        a && (await n.api.update(`askLinks/${a.id}`, $i())), (n.ui.askf = null), ut();
      }, "Saved."),
    "ask-seen": (t) => K(() => n.api.update(`askChats/${t.dataset.id}`, { status: "seen" })),
  };
var Ti = {};
Gt(Ti, { actions: () => eu, isLive: () => Ha, myNumber: () => me, newCalls: () => _i, screens: () => tu });
var qs = () => n.data.callSettings || {},
  Wa = () => n.data.askSettings || {},
  Ar = (t) => (t ? new Date(t).toLocaleString("en-GB", { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" }) : ""),
  Ai = () => (n.data.callChats || []).filter((t) => t.via !== "voice"),
  _i = () => Ai().filter((t) => t.status === "new").length,
  _r = (t) => String(t || "").replace(/[^\d+]/g, ""),
  ta = (t) => {
    let e = _r(t);
    return e.startsWith("+356") && e.length === 12 ? e.slice(4, 8) + " " + e.slice(8) : /^\d{8}$/.test(e) ? e.slice(0, 4) + " " + e.slice(4) : e;
  },
  me = () => String(n.company?.callNumber || ""),
  Es = {
    active: !1,
    forwardTo: "",
    ringSeconds: 20,
    text: "Sorry we missed your call \u2014 we were on a job. Tell us what you need here and we\u2019ll sort it:",
    afterHoursText: "Sorry we missed your call, we\u2019re closed right now. Tell us what you need here and we\u2019ll come back to you first thing:",
    byWhatsApp: !1,
    officeAlert: !0,
  },
  wa = (t) => qs()[t] ?? Es[t],
  Ha = () => !!qs().active && !!me();
function Kc() {
  let t = Ai()
    .slice()
    .sort((e, a) => (a.at || 0) - (e.at || 0));
  return `<div class="head"><div><h1>Missed calls</h1><p class="sub">Nobody picks up, the caller gets a text in seconds \u2014 and the assistant takes it from there</p></div>
    <div class="row">${Ha() ? '<button class="btn" data-act="call-settings">Settings</button>' : ""}</div></div>
  ${Ha() ? Jc() : Zc()}
  ${Ha() ? `<h2 class="qsec" style="margin-top:22px">Missed calls${t.length ? ` (${t.length})` : ""}</h2>` : ""}
  ${t.length ? `<div class="list">${t.map(Qc).join("")}</div>` : Ha() ? bt("Nothing yet. Every missed call on your SiteToFit number will land here.") : ""}`;
}
function Zc() {
  return `<section class="card stack ask-on"><h2 class="qsec">Stop losing the calls you miss</h2>
    <p class="sub">You get a SiteToFit phone number. You put it on your van, your Facebook page and your Google listing. It rings <b>your</b> phone first \u2014 you answer as normal, nothing changes.</p>
    <ul class="ticks"><li>If you can\u2019t get to it, the caller gets a text within seconds, in your name</li>
      <li>The assistant replies by message: what they need, their name, their number</li>
      <li>It can book a site visit straight into your calendar</li>
      <li>Every thread lands here and in Leads, so nothing is lost</li></ul>
    ${!me() ? '<div class="alert"><span><b>SiteToFit sets your number up for you.</b> Ask us for one and it will appear here, ready to switch on.</span></div>' : '<div><button class="btn pri big" data-act="call-on">Switch it on</button></div>'}</section>`;
}
function Jc() {
  let t = qs();
  return `<section class="card stack">
    <div class="row" style="justify-content:space-between;align-items:flex-start;width:100%">
      <div><span class="pill ok">Live</span><h2 class="qsec" style="margin-top:8px">Your number</h2></div>
      <button class="btn sm" data-act="call-off">Switch off</button>
    </div>
    <div class="ask-url"><code>${l(ta(me()))}</code><button class="btn sm" data-act="call-copy" data-u="${l(ta(me()))}">Copy</button></div>
    <p class="note">Put this number on your van, your Facebook page and your Google listing. It rings
      <b>${l(ta(t.forwardTo) || "your phone")}</b> for ${l(String(wa("ringSeconds")))} seconds first. Only if nobody answers does the text go out.</p>
  </section>`;
}
function Qc(t) {
  let e = t.name || ta(t.phone) || "Unknown number";
  return `<a class="item" href="#/calls/${l(t.id)}">
    <span class="it-main"><b>${l(e)}${t.status === "new" ? ' <span class="pill bad">New</span>' : ""}</b>
      <small>${l(t.what || (t.messages || []).find((a) => a.role === "user")?.text || "Texted, no reply yet")}</small></span>
    <span class="it-side"><small>${l(Ar(t.at))}</small>${t.visitId ? '<span class="pill ok">Visit booked</span>' : t.replied ? '<span class="pill">They replied</span>' : '<span class="pill mut">No reply yet</span>'}</span></a>`;
}
function Xc() {
  let t = Ai().find((s) => s.id === n.params[0]);
  if (!t) return `<p><a href="#/calls">\u2039 Missed calls</a></p>${bt("That call isn\u2019t here.")}`;
  let e = n.data.leads.find((s) => s.id === t.leadId),
    a = _r(t.phone);
  return `<p><a href="#/calls">\u2039 Missed calls</a></p>
  <div class="head"><div><h1>${l(t.name || ta(t.phone) || "Unknown number")}</h1>
    <p class="sub">Missed call ${l(Ar(t.at))}${t.phone ? " \xB7 " + l(ta(t.phone)) : ""}</p></div>
    <div class="row">${a ? `<a class="btn" href="tel:${l(a)}">Call back</a>` : ""}${e ? '<a class="btn pri" href="#/leads">Open in Leads</a>' : ""}</div></div>
  ${t.visitId ? '<div class="alert ok"><span><b>A site visit was booked from this call.</b> It\u2019s in your calendar.</span></div>' : ""}
  ${t.replied ? "" : '<div class="alert"><span>They were texted but haven\u2019t replied yet. A call back from you is worth a lot here.</span></div>'}
  <section class="card stack ask-thread">${(t.messages || []).map((s) => `<div class="ask-m ${s.role === "user" ? "them" : "us"}"><small>${s.role === "user" ? l(t.name || "Them") : "Sent by your assistant"}</small><p>${l(s.text).replace(/\n/g, "<br>")}</p></div>`).join("")}</section>`;
}
function Si() {
  let t = n.ui.callf || {},
    e = (i) => t[i] ?? wa(i),
    a = (i) => t[i] ?? Wa()[i] ?? "",
    s = t.byWhatsApp ?? wa("byWhatsApp");
  return `<form id="callset-form" class="stack">
    <b>Your number</b>
    <div class="grid2">
      ${q("cl-num", "Your SiteToFit number", R("cl-num", ta(me()), "disabled"))}
      ${q("cl-fwd", "It rings this phone first", R("cl-fwd", e("forwardTo"), 'maxlength="40" placeholder="7900 1122" data-on="callf" data-k="forwardTo"'))}
    </div>
    ${q("cl-ring", "Seconds before it gives up", R("cl-ring", e("ringSeconds"), 'type="number" min="10" max="45" data-on="callf" data-k="ringSeconds"'))}
    <p class="note">Your own number never changes. Calls to the SiteToFit number ring your phone exactly as they do now.</p>

    <b>The text that goes out</b>
    <p class="note">Your assistant\u2019s link is added to the end of the text automatically, so the caller taps once and carries on there. Maltese phone numbers cannot receive text replies \u2014 that is how Malta\u2019s numbers work, not something we can change \u2014 so the link is what keeps the conversation going.</p>
    ${q("cl-text", "When you\u2019re open", Tt("cl-text", e("text"), 'rows="3" maxlength="320" data-on="callf" data-k="text"'))}
    ${q("cl-after", "Outside your hours", Tt("cl-after", e("afterHoursText"), 'rows="3" maxlength="320" data-on="callf" data-k="afterHoursText"'))}
    <label class="check"><input type="checkbox" id="cl-wa" data-act="call-wa" ${s ? "checked" : ""}> Send it on WhatsApp instead of SMS, when the number is on WhatsApp</label>
    <label class="check"><input type="checkbox" id="cl-alert" data-on="callf" data-k="officeAlert" ${(t.officeAlert ?? wa("officeAlert")) ? "checked" : ""}> Tell the office straight away when a call is missed</label>

    <b>What the assistant knows</b>
    <p class="note">The same wording your \u201CAsk us\u201D page uses. Change it in either place and both follow.</p>
    ${q("cl-about", "Your work, in your own words", Tt("cl-about", a("about"), 'rows="5" maxlength="1500" placeholder="We fit kitchens and wardrobes. Measuring is free. A fitted kitchen usually takes 4 to 6 weeks from order." data-on="callf" data-k="about"'))}
    <div class="grid2">
      ${q("cl-areas", "Areas you cover", R("cl-areas", a("areas"), 'maxlength="200" placeholder="All of Malta and Gozo" data-on="callf" data-k="areas"'))}
      ${q("cl-hours", "Opening hours", R("cl-hours", a("hours"), 'maxlength="120" placeholder="Monday to Friday, 8am to 5pm" data-on="callf" data-k="hours"'))}
    </div>
    <button class="btn pri" type="submit">Save</button>
  </form>`;
}
var Sr = () => {
    let t = { ...(n.ui.callf || {}) };
    [
      ["forwardTo", "fwd"],
      ["ringSeconds", "ring"],
      ["text", "text"],
      ["afterHoursText", "after"],
      ["about", "about"],
      ["areas", "areas"],
      ["hours", "hours"],
    ].forEach(([a, s]) => {
      let i = document.getElementById("cl-" + s);
      i && (t[a] = i.value);
    });
    let e = document.getElementById("cl-alert");
    return e && (t.officeAlert = e.checked), t;
  },
  tu = { calls: { render: () => (n.params[0] ? Xc() : Kc()) } },
  eu = {
    "call-on": () =>
      K(async () => {
        await n.api.set(`${W("callSettings")}/main`, { ...Es, ...qs(), active: !0, updatedAt: Date.now() }, !0),
          _t("Your number is live."),
          (n.ui.callf = null),
          rt("Set up missed calls", Si(), { wide: !0 });
      }),
    "call-off": () =>
      K(async () => {
        window.confirm("Switch off missed-call texts? Calls still ring your phone, but nobody gets a text when you can\u2019t answer.") &&
          (await n.api.update(`${W("callSettings")}/main`, { active: !1 }));
      }, "Switched off."),
    "call-copy": (t) =>
      K(async () => {
        await navigator.clipboard.writeText(t.dataset.u);
      }, "Number copied."),
    "call-settings": () => {
      (n.ui.callf = null), rt("Missed-call settings", Si(), { wide: !0 });
    },
    "call-wa": (t) => {
      (n.ui.callf = { ...Sr(), byWhatsApp: t.checked }), qt(Si());
    },
    "input:callf": (t) => {
      n.ui.callf = { ...(n.ui.callf || {}), [t.dataset.k]: t.value };
    },
    "change:callf": (t) => {
      n.ui.callf = { ...(n.ui.callf || {}), [t.dataset.k]: t.type === "checkbox" ? t.checked : t.value };
    },
    "submit:callset-form": () =>
      K(async () => {
        let t = Sr();
        await n.api.set(
          `${W("callSettings")}/main`,
          {
            active: !0,
            forwardTo: String(t.forwardTo || "").slice(0, 40),
            ringSeconds: Math.max(10, Math.min(45, kt(t.ringSeconds) || 20)),
            text: String(t.text || Es.text).slice(0, 320),
            afterHoursText: String(t.afterHoursText || Es.afterHoursText).slice(0, 320),
            byWhatsApp: !!(t.byWhatsApp ?? wa("byWhatsApp")),
            officeAlert: !!(t.officeAlert ?? wa("officeAlert")),
            updatedAt: Date.now(),
          },
          !0,
        ),
          await n.api.set(
            `${W("askSettings")}/main`,
            {
              ...Wa(),
              about: String(t.about ?? Wa().about ?? "").slice(0, 1500),
              areas: String(t.areas ?? Wa().areas ?? "").slice(0, 200),
              hours: String(t.hours ?? Wa().hours ?? "").slice(0, 120),
              updatedAt: Date.now(),
            },
            !0,
          ),
          (n.ui.callf = null),
          ut();
      }, "Saved."),
    "call-seen": (t) => K(() => n.api.update(`callChats/${t.dataset.id}`, { status: "seen" })),
  };
var qi = {};
Gt(qi, { actions: () => du, isLive: () => Ga, newVoice: () => Ni, screens: () => ru });
var Di = () => n.data.voiceSettings || {},
  Va = () => n.data.askSettings || {},
  Cr = (t) => (t ? new Date(t).toLocaleString("en-GB", { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" }) : ""),
  Dr = (t) => (t ? (t < 60 ? `${Math.round(t)} sec` : `${Math.floor(t / 60)} min ${Math.round(t % 60)} sec`) : ""),
  Ir = (t) => String(t || "").replace(/[^\d+]/g, ""),
  Bs = (t) => {
    let e = Ir(t);
    return e.startsWith("+356") && e.length === 12 ? e.slice(4, 8) + " " + e.slice(8) : /^\d{8}$/.test(e) ? e.slice(0, 4) + " " + e.slice(4) : e;
  },
  Ii = () => (n.data.callChats || []).filter((t) => t.via === "voice"),
  Ni = () => Ii().filter((t) => t.status === "new").length,
  Ei = [
    ["Polly.Amy", "Amy \u2014 British, female"],
    ["Polly.Brian", "Brian \u2014 British, male"],
    ["Polly.Emma", "Emma \u2014 British, female, softer"],
    ["Polly.Joanna", "Joanna \u2014 American, female"],
    ["Polly.Matthew", "Matthew \u2014 American, male"],
  ],
  js = {
    active: !1,
    ringFirst: !0,
    ringSeconds: 20,
    voice: "Polly.Amy",
    greeting: "Hello, thanks for calling. Everyone is out on a job at the moment, but I can help. What can I do for you?",
    bookVisits: !0,
    maxTurns: 12,
    officeAlert: !0,
  },
  Se = (t) => Di()[t] ?? js[t],
  Ga = () => !!Di().active && !!me();
function au() {
  let t = Ii()
    .slice()
    .sort((e, a) => (a.at || 0) - (e.at || 0));
  return `<div class="head"><div><h1>Answered calls</h1><p class="sub">When nobody can get to the phone, the assistant picks it up and talks to them</p></div>
    <div class="row">${Ga() ? '<button class="btn" data-act="vc-settings">Settings</button>' : ""}</div></div>
  ${Ga() ? nu() : su()}
  ${Ga() ? `<h2 class="qsec" style="margin-top:22px">Calls it took${t.length ? ` (${t.length})` : ""}</h2>` : ""}
  ${t.length ? `<div class="list">${t.map(iu).join("")}</div>` : Ga() ? bt("Nothing yet. Every call the assistant answers will be written out here, word for word.") : ""}`;
}
function su() {
  return `<section class="card stack ask-on"><h2 class="qsec">Nobody has to miss a call again</h2>
    <p class="sub">Your phone rings first, exactly as it does now. If you\u2019re up a ladder, on a job, or it\u2019s half past nine at night, the assistant answers instead of the call going dead.</p>
    <ul class="ticks"><li>It talks \u2014 a real voice, not a beep and a mailbox</li>
      <li>It answers only from what you\u2019ve written about your work</li>
      <li>It takes their name and number and what they want</li>
      <li>It can book a site visit straight into your calendar</li>
      <li>Every call is written out here, word for word, and lands in Leads</li></ul>
    ${!me() ? '<div class="alert"><span><b>This needs your SiteToFit number.</b> Ask us for one and it will appear here, ready to switch on.</span></div>' : '<div><button class="btn pri big" data-act="vc-on">Switch it on</button></div>'}</section>`;
}
function nu() {
  let t = Ei.find((e) => e[0] === Se("voice"));
  return `<section class="card stack">
    <div class="row" style="justify-content:space-between;align-items:flex-start;width:100%">
      <div><span class="pill ok">Live</span><h2 class="qsec" style="margin-top:8px">Answering on ${l(Bs(me()))}</h2></div>
      <button class="btn sm" data-act="vc-off">Switch off</button>
    </div>
    <p class="note">${Se("ringFirst") ? `Your phone rings for <b>${l(String(Se("ringSeconds")))} seconds</b> first. Only if nobody answers does the assistant pick up` : "The assistant answers <b>every</b> call straight away"}, in <b>${l(t ? t[1].split(" \u2014 ")[0] : Se("voice"))}</b>\u2019s voice.
      ${Se("bookVisits") ? "It can book site visits." : "It takes messages but does not book anything."}</p>
  </section>`;
}
function iu(t) {
  let e = t.name || Bs(t.phone) || "Unknown number",
    a = t.visitId
      ? '<span class="pill ok">Visit booked</span>'
      : t.leadId
        ? '<span class="pill">Lead taken</span>'
        : '<span class="pill mut">Nothing taken</span>';
  return `<a class="item" href="#/voice/${l(t.id)}">
    <span class="it-main"><b>${l(e)}${t.status === "new" ? ' <span class="pill bad">New</span>' : ""}</b>
      <small>${l(t.what || "Didn\u2019t say what they wanted")}</small></span>
    <span class="it-side"><small>${l(Cr(t.at))}${t.seconds ? " \xB7 " + l(Dr(t.seconds)) : ""}</small>${a}</span></a>`;
}
function ou() {
  let t = Ii().find((s) => s.id === n.params[0]);
  if (!t) return `<p><a href="#/voice">\u2039 Answered calls</a></p>${bt("That call isn\u2019t here.")}`;
  let e = n.data.leads.find((s) => s.id === t.leadId),
    a = Ir(t.phone);
  return `<p><a href="#/voice">\u2039 Answered calls</a></p>
  <div class="head"><div><h1>${l(t.name || Bs(t.phone) || "Unknown number")}</h1>
    <p class="sub">Answered ${l(Cr(t.at))}${t.seconds ? " \xB7 " + l(Dr(t.seconds)) : ""}${t.phone ? " \xB7 " + l(Bs(t.phone)) : ""}</p></div>
    <div class="row">${a ? `<a class="btn" href="tel:${l(a)}">Call back</a>` : ""}${e ? '<a class="btn pri" href="#/leads">Open in Leads</a>' : ""}</div></div>
  ${t.visitId ? '<div class="alert ok"><span><b>A site visit was booked on this call.</b> It\u2019s in your calendar.</span></div>' : ""}
  ${t.phone ? "" : '<div class="alert"><span>The caller\u2019s number was withheld, so there is no number to ring back on.</span></div>'}
  <h2 class="qsec">What was said</h2>
  <section class="card stack ask-thread">${(t.messages || []).map((s) => `<div class="ask-m ${s.role === "user" ? "them" : "us"}"><small>${s.role === "user" ? l(t.name || "Them") : "Your assistant"}</small><p>${l(s.text).replace(/\n/g, "<br>")}</p></div>`).join("")}</section>
  <p class="note">Written out from what was said on the call. No recording is kept.</p>`;
}
function Ci() {
  let t = n.ui.vcf || {},
    e = (i) => t[i] ?? Se(i),
    a = (i) => t[i] ?? Va()[i] ?? "",
    s = e("ringFirst");
  return `<form id="vcset-form" class="stack">
    <b>When it picks up</b>
    <label class="check"><input type="checkbox" id="vc-ring" data-act="vc-ringfirst" ${s ? "checked" : ""}> Ring my phone first, and only answer if nobody gets to it</label>
    ${s ? q("vc-secs", "Seconds my phone rings first", R("vc-secs", e("ringSeconds"), 'type="number" min="10" max="45" data-on="vcf" data-k="ringSeconds"')) : '<p class="note">The assistant will answer every call straight away. Your own phone will not ring.</p>'}
    ${q("vc-voice", "Its voice", Dt("vc-voice", Ei, e("voice"), 'data-on="vcf" data-k="voice"'))}
    ${q("vc-greet", "The first thing it says", Tt("vc-greet", e("greeting"), 'rows="3" maxlength="320" data-on="vcf" data-k="greeting"'))}
    <label class="check"><input type="checkbox" id="vc-book" data-on="vcf" data-k="bookVisits" ${e("bookVisits") ? "checked" : ""}> Let it book site visits</label>
    <label class="check"><input type="checkbox" id="vc-alert" data-on="vcf" data-k="officeAlert" ${e("officeAlert") ? "checked" : ""}> Email the office after every call it takes</label>

    <b>What the assistant knows</b>
    <p class="note">The same wording your \u201CAsk us\u201D page and your missed-call texts use. Change it in any one place and they all follow.</p>
    ${q("vc-about", "Your work, in your own words", Tt("vc-about", a("about"), 'rows="5" maxlength="1500" placeholder="We fit kitchens and wardrobes. Measuring is free. A fitted kitchen usually takes 4 to 6 weeks from order." data-on="vcf" data-k="about"'))}
    <div class="grid2">
      ${q("vc-areas", "Areas you cover", R("vc-areas", a("areas"), 'maxlength="200" placeholder="All of Malta and Gozo" data-on="vcf" data-k="areas"'))}
      ${q("vc-hours", "Opening hours", R("vc-hours", a("hours"), 'maxlength="120" placeholder="Monday to Friday, 8am to 5pm" data-on="vcf" data-k="hours"'))}
    </div>
    <button class="btn pri" type="submit">Save</button>
  </form>`;
}
var Tr = () => {
    let t = { ...(n.ui.vcf || {}) };
    return (
      [
        ["ringSeconds", "secs"],
        ["voice", "voice"],
        ["greeting", "greet"],
        ["about", "about"],
        ["areas", "areas"],
        ["hours", "hours"],
      ].forEach(([e, a]) => {
        let s = document.getElementById("vc-" + a);
        s && (t[e] = s.value);
      }),
      [
        ["bookVisits", "book"],
        ["officeAlert", "alert"],
        ["ringFirst", "ring"],
      ].forEach(([e, a]) => {
        let s = document.getElementById("vc-" + a);
        s && (t[e] = s.checked);
      }),
      t
    );
  },
  ru = { voice: { render: () => (n.params[0] ? ou() : au()) } },
  du = {
    "vc-on": () =>
      K(async () => {
        await n.api.set(`${W("voiceSettings")}/main`, { ...js, ...Di(), active: !0, updatedAt: Date.now() }, !0),
          _t("The assistant will answer your phone."),
          (n.ui.vcf = null),
          rt("Set up answered calls", Ci(), { wide: !0 });
      }),
    "vc-off": () =>
      K(async () => {
        window.confirm("Switch off answered calls? Callers who can\u2019t get through will hear nothing but ringing.") &&
          (await n.api.update(`${W("voiceSettings")}/main`, { active: !1 }));
      }, "Switched off."),
    "vc-settings": () => {
      (n.ui.vcf = null), rt("Answered-call settings", Ci(), { wide: !0 });
    },
    "vc-ringfirst": (t) => {
      (n.ui.vcf = { ...Tr(), ringFirst: t.checked }), qt(Ci());
    },
    "input:vcf": (t) => {
      n.ui.vcf = { ...(n.ui.vcf || {}), [t.dataset.k]: t.value };
    },
    "change:vcf": (t) => {
      n.ui.vcf = { ...(n.ui.vcf || {}), [t.dataset.k]: t.type === "checkbox" ? t.checked : t.value };
    },
    "submit:vcset-form": () =>
      K(async () => {
        let t = Tr();
        await n.api.set(
          `${W("voiceSettings")}/main`,
          {
            active: !0,
            ringFirst: !!(t.ringFirst ?? Se("ringFirst")),
            ringSeconds: Math.max(10, Math.min(45, kt(t.ringSeconds) || 20)),
            voice: Ei.some((e) => e[0] === t.voice) ? t.voice : js.voice,
            greeting: String(t.greeting || js.greeting).slice(0, 320),
            bookVisits: !!(t.bookVisits ?? Se("bookVisits")),
            officeAlert: !!(t.officeAlert ?? Se("officeAlert")),
            updatedAt: Date.now(),
          },
          !0,
        ),
          await n.api.set(
            `${W("askSettings")}/main`,
            {
              ...Va(),
              about: String(t.about ?? Va().about ?? "").slice(0, 1500),
              areas: String(t.areas ?? Va().areas ?? "").slice(0, 200),
              hours: String(t.hours ?? Va().hours ?? "").slice(0, 120),
              updatedAt: Date.now(),
            },
            !0,
          ),
          (n.ui.vcf = null),
          ut();
      }, "Saved."),
  };
var qr = [wn, xn, Sn, _n, Cn, In, fn, Gn, Qn, Un, en, wi, cn, ii, ui, xi, Ti, qi, Gi],
  jr = Object.assign({}, ...qr.map((t) => t.screens || {})),
  $a = Object.assign({}, ...qr.map((t) => t.actions || {}));
function Mi() {
  let t = Bt(),
    e = [];
  return (
    ["owner", "office"].includes(t)
      ? (e.push(["dashboard", "Dashboard"], ["leads", "Leads & calendar"]),
        At("clientApp") && e.push(["requests", "Client requests"]),
        At("aiask") && e.push(["ask", "Ask us"]),
        At("aicall") && e.push(["calls", "Missed calls"]),
        At("aivoice") && e.push(["voice", "Answered calls"]),
        At("quotes") && e.push(["quotes", "Quotes"]),
        At("sales") && e.push(["sales", "Sales"]),
        e.push(["visits", "Site visits"], ["jobs", "Installations"]),
        At("store") && e.push(["store", "Store"]),
        e.push(["clients", "Clients"], ["money", "Money to collect"]),
        At("pos") && e.push(["pos", "Take payment"]),
        At("targets") && e.push(["report", "Targets & report"]),
        At("payroll") && (e.push(["rota", "Staff rota"], ["leave", "Leave"], ["hours", "Hours"], ["payroll", "Payroll"]), Ee() && e.push(["mine", "My rota"])),
        At("contracts") && e.push(["contracts", "Contracts"]),
        t === "owner" && e.push(["settings", "Settings"]))
      : t === "sales"
        ? (e.push(["leads", "My leads"], ["visits", "Site visits"]),
          At("quotes") && e.push(["quotes", "My quotes"]),
          At("sales") && e.push(["sales", "My sales"]),
          At("payroll") && e.push(["mine", "My rota"]))
        : t === "store"
          ? (e.push(["store", "Store"]), At("payroll") && e.push(["mine", "My rota"]))
          : t === "team"
            ? (e.push(["myjobs", "My jobs"]), At("payroll") && e.push(["mine", "Clock & rota"]))
            : t === "staff" && e.push(["mine", "My rota"]),
    e
  );
}
var lu = () => (n.isAdmin && !n.cid ? "admin" : (Mi()[0] || ["dashboard"])[0]);
function cu(t) {
  let e = n.data;
  if (t === "dashboard") {
    let a = e.jobs.filter((s) => s.status === "done").length;
    return a ? [a, !0] : null;
  }
  if (t === "leads") {
    let a = e.leads.filter((s) => s.status === "open").length;
    return a ? [a] : null;
  }
  if (t === "visits") {
    let a = e.visits.filter((s) => s.status !== "done").length;
    return a ? [a] : null;
  }
  if (t === "jobs") {
    let a = e.jobs.filter((s) => s.status !== "closed").length;
    return a ? [a] : null;
  }
  if (t === "store") {
    let a = Pe().length;
    return a ? [a, !0] : null;
  }
  if (t === "money") {
    let a = e.jobs.reduce((i, o) => i + (o.pendingPayments || []).length, 0);
    if (a) return [a, !0];
    let s = e.jobs.filter((i) => i.status === "closed" && (Number(i.price) || 0) > (Number(i.paid) || 0)).length;
    return s ? [s] : null;
  }
  if (t === "hours") {
    let a = n.data.clock.filter((s) => !s.out && s.date < new Date().toISOString().slice(0, 10)).length;
    return a ? [a, !0] : null;
  }
  if (t === "sales" && At("contracts")) {
    let a = Qs();
    if (a) return [a, !0];
  }
  if (t === "pos") {
    let a = ni();
    return a ? [a] : null;
  }
  if (t === "requests") {
    let a = dn();
    return a ? [a, !0] : null;
  }
  if (t === "ask") {
    let a = ki();
    return a ? [a, !0] : null;
  }
  if (t === "calls") {
    let a = _i();
    return a ? [a, !0] : null;
  }
  if (t === "voice") {
    let a = Ni();
    return a ? [a, !0] : null;
  }
  if (t === "quotes") {
    let a = Is();
    return a ? [a, !0] : null;
  }
  if (t === "leave") {
    let a = n.data.leave.filter((s) => ["requested", "reported"].includes(s.status)).length;
    return a ? [a, !0] : null;
  }
  if (t === "payroll") return n.data.payruns.filter((s) => s.status === "final").length ? ["to approve", !0] : null;
  if (t === "myjobs") {
    let a = e.jobs.filter((s) => s.status === "todo").length;
    return a ? [a] : null;
  }
  return null;
}
var Nr = {
    dashboard:
      '<rect x="3" y="3" width="7" height="9" rx="1.5"/><rect x="14" y="3" width="7" height="5" rx="1.5"/><rect x="14" y="12" width="7" height="9" rx="1.5"/><rect x="3" y="16" width="7" height="5" rx="1.5"/>',
    leads: '<path d="M4 5h16v11H9l-5 4z"/><path d="M8 9.5h8M8 12.5h5"/>',
    requests: '<path d="M5 4h14a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1h-5l-4 4v-4H5a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1z"/><path d="M12 7.5v4M12 13.8v.2"/>',
    voice: '<path d="M12 3.5a3 3 0 0 1 3 3v5a3 3 0 0 1-6 0v-5a3 3 0 0 1 3-3z"/><path d="M5.5 11a6.5 6.5 0 0 0 13 0M12 17.5V21"/>',
    calls:
      '<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a1.5 1.5 0 0 1-1.6 1.5A16.5 16.5 0 0 1 3.5 5.6 1.5 1.5 0 0 1 5 4z"/><path d="M15 3.5h6v4.5h-4L15 10z"/>',
    ask: '<path d="M4 5.5h16v11H9l-5 4z"/><path d="M9.2 9.2a2.8 2.8 0 0 1 4.3 2.3c0 1.6-2 1.9-2 3.1"/>',
    quotes: '<path d="M6 3h8l4 4v14H6z"/><path d="M14 3v4h4M9 12h6M9 16h4"/>',
    sales: '<path d="M3 17l6-6 4 4 8-8"/><path d="M15 7h6v6"/>',
    visits: '<path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/>',
    jobs: '<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M3 13h18"/>',
    myjobs: '<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M3 13h18"/>',
    store: '<path d="M21 8 12 3 3 8v8l9 5 9-5z"/><path d="M3 8l9 5 9-5M12 13v8"/>',
    clients:
      '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c.5-3.6 3.2-5.5 6.5-5.5s6 1.9 6.5 5.5"/><path d="M16 4.6a3.5 3.5 0 0 1 0 6.8M18.5 14.8c1.7.7 2.8 2.4 3 5.2"/>',
    money: '<rect x="2.5" y="5" width="19" height="14" rx="2"/><path d="M2.5 10h19M6.5 15h4"/>',
    report: '<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',
    rota: '<rect x="3.5" y="5" width="17" height="15.5" rx="2"/><path d="M3.5 10h17M8 3v4M16 3v4"/>',
    mine: '<rect x="3.5" y="5" width="17" height="15.5" rx="2"/><path d="M3.5 10h17M8 3v4M16 3v4M8.5 14.5l2 2 4-4"/>',
    leave: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
    hours: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    payroll: '<path d="M3 7h15a3 3 0 0 1 3 3v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><path d="M3 7l12-4v4M16 14h2"/>',
    contracts: '<path d="M6 3h8l4 4v14H6z"/><path d="M14 3v4h4M9 17c1.5-2 2.5-2 3 0s1.5 1 3-1"/>',
    settings:
      '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.6 1.6 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.6 1.6 0 0 0-2.7 1.1V21a2 2 0 1 1-4 0v-.1A1.6 1.6 0 0 0 8.6 19.4a1.6 1.6 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1A1.6 1.6 0 0 0 3 14H3a2 2 0 1 1 0-4h.1A1.6 1.6 0 0 0 4.6 8.6a1.6 1.6 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1A1.6 1.6 0 0 0 10 3V3a2 2 0 1 1 4 0v.1a1.6 1.6 0 0 0 2.7 1.1l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1A1.6 1.6 0 0 0 21 10h.1a2 2 0 1 1 0 4H21a1.6 1.6 0 0 0-1.6 1z"/>',
    help: '<circle cx="12" cy="12" r="9"/><path d="M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.6.3-1 .9-1 1.6v.6M12 17v.2"/>',
    out: '<path d="M15 4h3a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-3M10 16l-4-4 4-4M6 12h10"/>',
    menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
    close: '<path d="M6 6l12 12M18 6 6 18"/>',
    chev: '<path d="m9 6 6 6-6 6"/>',
    pos: '<rect x="4" y="3" width="16" height="18" rx="2"/><path d="M8 7h8M8 11h2M12 11h2M16 11h0M8 15h2M12 15h2M8 18h8"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>',
  },
  Ae = (t, e = 20) =>
    `<svg width="${e}" height="${e}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${Nr[t] || Nr.dashboard}</svg>`,
  Er = (t) =>
    (t || "?")
      .split(/\s+/)
      .map((e) => e[0])
      .join("")
      .slice(0, 2)
      .toUpperCase();
function Br(t) {
  if (((t = t.trim().toLowerCase()), t.length < 2)) return [];
  let e = t.replace(/\D/g, ""),
    a = (...d) =>
      d.some((p) => {
        let m = String(p || "").toLowerCase();
        return m.includes(t) || (e.length >= 3 && m.replace(/\D/g, "").includes(e));
      }),
    s = n.data,
    i = [],
    o = (d) => (d ? new Date(d + "T12:00").toLocaleDateString("en-GB", { day: "numeric", month: "short" }) : ""),
    r = (d, p, m, c, y) => i.push({ type: d, title: p, sub: m, href: c, k: y });
  for (let d of s.clients)
    a(d.name, d.phone, d.email, d.address) && r("Client", d.name, [d.phone, d.address].filter(Boolean).join(" \xB7 "), `#/clients/${d.id}`, "clients");
  for (let d of s.quotes || [])
    a(d.no, d.clientName, d.subject, d.phone) && r("Quote", `${d.no} \xB7 ${d.clientName}`, d.subject || "", `#/quote/${d.id}`, "quotes");
  for (let d of s.jobs)
    a(d.clientName, d.phone, d.address, d.what, d.invoice?.no) &&
      r("Job", d.clientName, [d.what, o(d.date)].filter(Boolean).join(" \xB7 "), Bt() === "team" ? "#/myjobs" : `#/jobs/${d.id}`, "jobs");
  for (let d of s.visits)
    a(d.clientName, d.phone, d.address, d.what) && r("Site visit", d.clientName, [d.what, o(d.date)].filter(Boolean).join(" \xB7 "), "#/visits", "visits");
  for (let d of s.leads) a(d.name, d.phone, d.address, d.what) && r("Enquiry", d.name, [d.what, d.phone].filter(Boolean).join(" \xB7 "), "#/leads", "leads");
  for (let d of s.sales || []) a(d.clientName, d.phone, d.what, d.orderNo, d.quoteNo) && r("Sale", d.clientName, d.what || "", "#/sales", "sales");
  let u = new Set(Mi().map(([d]) => d));
  return u.has("myjobs") && u.add("jobs"), St() && u.add("quotes"), i.filter((d) => u.has(d.k));
}
function uu() {
  let t = n.ui.gq || "",
    e = Br(t);
  return `<div class="gsearch ${n.ui.gsOpen ? "open" : ""}" role="search">
    <span class="gs-ico">${Ae("search", 18)}</span>
    <input id="gsearch" type="search" value="${l(t)}" placeholder="Search clients, jobs, quotes\u2026" autocomplete="off" aria-label="Search" aria-controls="gs-res" data-enter="gs-go">
    ${
      t.trim().length >= 2
        ? `<div class="gs-res" id="gs-res" role="listbox">${
            e.length
              ? e
                  .slice(0, 8)
                  .map(
                    (a, s) =>
                      `<a href="${a.href}" role="option" class="${s === 0 ? "first" : ""}"><span class="gs-type">${l(a.type)}</span><span class="gs-t"><b>${l(a.title)}</b>${a.sub ? `<small>${l(a.sub)}</small>` : ""}</span></a>`,
                  )
                  .join("") + (e.length > 8 ? `<p class="gs-more">${e.length - 8} more. Type more to narrow it down.</p>` : "")
              : `<p class="gs-more">Nothing found for \u201C${l(t.trim())}\u201D.</p>`
          }</div>`
        : ""
    }
  </div>`;
}
function Bi(t) {
  if (t?.logoUrl) return `<img class="logo" src="${l(t.logoUrl)}" alt="">`;
  let e = (t?.name || "S")
    .split(/\s+/)
    .map((a) => a[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
  return `<span class="logo txt" aria-hidden="true">${l(e)}</span>`;
}
function pu() {
  if (!n.ready) return '<div class="center"><p class="muted">Loading\u2026</p></div>';
  if (!n.user) return fu();
  if (n.isAdmin && (n.route === "admin" || n.route.startsWith("admin-"))) return hu();
  if (!n.profile && !n.isAdmin)
    return ji("Your login isn\u2019t linked to a company yet", "Ask the person who set up SiteToFit for your company to check your login.");
  if (!n.company) return '<div class="center"><p class="muted">Loading your company\u2026</p></div>';
  if (n.company.status === "paused" && !n.isAdmin)
    return ji("Your company\u2019s access is paused", "Please contact SiteToFit to restart it. Your data is safe and nothing has been deleted.");
  if (n.profile && n.profile.active === !1 && !n.isAdmin) return ji("Your login has been switched off", "Ask your manager if you need access again.");
  let t = Mi(),
    e = jr[n.route],
    a = t.some(([m]) => m === n.route) || (e && e.alsoFor && e.alsoFor.includes(Bt())),
    s = e && a ? e.render() : '<h1>Page not found</h1><p class="muted">Choose a page from the menu.</p>',
    i = ["team", "sales", "store", "staff"].includes(Bt()),
    o = n.isAdmin ? "SiteToFit admin" : n.profile?.name || "",
    r = n.isAdmin ? "Support view" : _a[n.profile?.role] || "",
    u = !!n.ui.navOpen,
    d = n.isAdmin ? "" : `<button class="sidebtn helpbtn" data-act="help-open">${Ae("help", 18)}<span>${Rs()}</span></button>`,
    p = t
      .map(([m, c]) => {
        let y = cu(m);
        return `<a href="#/${m}" ${n.route === m ? 'aria-current="page"' : ""}><span class="ni">${Ae(m)}</span><span class="nl">${l(c)}</span>${y ? `<span class="count ${y[1] ? "red" : ""}">${y[0]}</span>` : `<span class="chev">${Ae("chev", 16)}</span>`}</a>`;
      })
      .join("");
  return `
  ${n.isAdmin ? `<div class="adminbar"><span>Support view: ${l(n.company.name)}</span><a href="#/admin/c/${l(n.cid)}">Back to control dashboard</a></div>` : ""}
  <div class="app shell ${i ? "phone-first" : ""} ${u ? "nav-open" : ""}">
    <aside class="side" id="side" aria-label="Menu">
      <div class="side-brand">${Bi(n.company)}<b>${l(n.company.name)}</b><button class="navx" data-act="nav-toggle" aria-label="Close the menu">${Ae("close", 22)}</button></div>
      <nav class="menu" aria-label="Menu">${p}</nav>
      <div class="side-foot">
        <div class="me"><span class="av" aria-hidden="true">${l(Er(o))}</span><div><b>${l(o)}</b><small>${l(r)}</small></div></div>
        <div class="side-btns">${d}<button class="sidebtn" data-act="signout">${Ae("out", 18)}<span>Sign out</span></button></div>
      </div>
    </aside>
    <div class="side-shade" data-act="nav-toggle" aria-hidden="true"></div>
    <div class="mainwrap">
      <header class="topbar">
        <button class="navbtn" data-act="nav-toggle" aria-label="Open the menu" aria-controls="side" aria-expanded="${u}">${Ae("menu", 22)}</button>
        <div class="tb-brand">${Bi(n.company)}<b>${l(n.company.name)}</b></div>
        ${uu()}
        <div class="tb-right"><button class="gs-btn" data-act="gs-toggle" aria-label="Search">${Ae("search", 20)}</button>${n.isAdmin ? "" : `<button class="tbhelp helpbtn" data-act="help-open" aria-label="Help">${Ae("help", 20)}<span>${Rs()}</span></button>`}<span class="av" title="${l(o)}" aria-hidden="true">${l(Er(o))}</span></div>
      </header>
      ${n.company.status === "trial" && St() && !n.isAdmin && n.company.trialEnd ? `<div class="trialbar">Free trial until ${l(new Date(n.company.trialEnd + "T12:00").toLocaleDateString("en-GB", { day: "numeric", month: "long" }))}</div>` : ""}
      <main class="screen" id="main">${s}</main>
    </div>
  </div>`;
}
function hu() {
  let t = jr[n.route];
  return `<div class="app admin">
    <header class="top violet">
      <div class="brandrow"><span class="logo stf" aria-hidden="true"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M3 11l9-7 9 7"/><path d="M5 10v10h14V10"/><path d="M9 20v-6h6v6"/></svg></span><div><b>SiteTo<span class="lime">Fit</span></b><small>Control dashboard</small></div></div>
      <button class="btn ghost small onviolet" data-act="signout">Sign out</button>
    </header>
    <main class="screen wide" id="main">${t ? t.render() : ""}</main>
  </div>`;
}
function fu() {
  let t = n.slugInfo;
  return `<div class="login">
    <div class="login-box">
      <div class="brandrow">${t ? Bi(t) : '<span class="logo stf"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M3 11l9-7 9 7"/><path d="M5 10v10h14V10"/><path d="M9 20v-6h6v6"/></svg></span>'}<div><b>${t ? l(t.name) : 'SiteTo<span class="lime-ink">Fit</span>'}</b><small>Sign in to continue</small></div></div>
      ${n.slugMissing ? '<p class="note bad">This page address isn\u2019t set up. Check the link you were given.</p>' : ""}
      <form id="login-form" class="stack">
        ${q("li-email", "Email", R("li-email", "", 'type="email" autocomplete="username" required'))}
        ${q("li-pw", "Password", R("li-pw", "", 'type="password" autocomplete="current-password" required'))}
        <button class="btn pri" type="submit">Sign in</button>
        <button class="linkbtn" type="button" data-act="forgot">Forgot your password?</button>
      </form>
      ${n.api.kind === "test" ? '<div class="testnote"><b>Test mode.</b> Nothing here is real or saved online. Try: <code>owner@test.mt</code>, <code>office@test.mt</code>, <code>sales@test.mt</code>, <code>store@test.mt</code>, <code>teama@test.mt</code> or <code>gary@siteto.fit</code>, password <code>test1234</code>. <button type="button" class="linkbtn" data-act="test-reset">Reset test data</button></div>' : ""}
    </div>
    <p class="muted small">SiteToFit \xB7 <a href="/privacy/">Privacy</a> \xB7 <a href="/terms/">Terms</a></p>
  </div>`;
}
function ji(t, e) {
  return `<div class="login"><div class="login-box"><h1 style="font-size:22px">${l(t)}</h1><p class="muted">${l(e)}</p><button class="btn" data-act="signout">Sign out</button></div></div>`;
}
Ri(pu);
function Fi() {
  n.unsubs.forEach((t) => {
    try {
      t();
    } catch {}
  }),
    (n.unsubs = []);
}
function Mr(t) {
  Fi(),
    (n.cid = t),
    (n.company = null),
    (n.data = {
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
      askLinks: [],
      askChats: [],
      askSettings: null,
      callChats: [],
      callSettings: null,
      voiceSettings: null,
    });
  let e = n.api,
    a = (d) => (p) => {
      (n.data[d] = p), (n.loaded[d] = !0), st(), _e();
    },
    s = (d) => (p) => {
      console.warn("watch", d, p);
    };
  n.unsubs.push(
    e.watchDoc(
      `companies/${t}`,
      (d) => {
        (n.company = d), st(), _e(), za();
      },
      s("company"),
    ),
  );
  let i = Bt(),
    o = `companies/${t}`;
  if (["owner", "office"].includes(i)) {
    for (let d of ["clients", "leads", "visits", "jobs", "items", "sales"]) n.unsubs.push(e.watch(`${o}/${d}`, [], a(d), s(d)));
    n.unsubs.push(e.watch("users", [["companyId", "==", t]], a("users"), s("users")));
  } else if (i === "sales") {
    for (let d of ["clients", "leads", "visits", "sales"]) n.unsubs.push(e.watch(`${o}/${d}`, [], a(d), s(d)));
    n.unsubs.push(e.watch("users", [["companyId", "==", t]], a("users"), s("users")));
  } else if (i === "store") for (let d of ["items", "jobs"]) n.unsubs.push(e.watch(`${o}/${d}`, [], a(d), s(d)));
  else i === "team" && n.unsubs.push(e.watch(`${o}/jobs`, [["team", "==", n.profile.team || "-"]], a("jobs"), s("jobs")));
  let r = n.user.uid,
    u = new Date(Date.now() - 110 * 864e5).toISOString().slice(0, 10);
  for (let d of ["staff", "rota"]) n.unsubs.push(e.watch(`${o}/${d}`, [], a(d), s(d)));
  if (["owner", "office"].includes(i)) {
    for (let d of ["pay", "avail", "hours", "payruns", "mail", "leave"]) n.unsubs.push(e.watch(`${o}/${d}`, [], a(d), s(d)));
    n.unsubs.push(e.watch(`${o}/clock`, [["date", ">=", u]], a("clock"), s("clock")));
  } else if (i === "team") for (let d of ["avail", "clock", "leave"]) n.unsubs.push(e.watch(`${o}/${d}`, [["team", "==", n.profile.team || "-"]], a(d), s(d)));
  else for (let d of ["avail", "clock", "leave"]) n.unsubs.push(e.watch(`${o}/${d}`, [["uid", "==", r]], a(d), s(d)));
  if (["owner", "office", "sales"].includes(i)) {
    n.unsubs.push(
      e.watchDoc(
        `${o}/contractSettings/main`,
        (p) => {
          (n.data.contractSettings = p), st();
        },
        s("contractSettings"),
      ),
    );
    let d = i === "sales" ? [["salesUid", "==", r]] : [];
    n.unsubs.push(e.watch(`${o}/contracts`, d, a("contracts"), s("contracts"))),
      n.unsubs.push(e.watch("signing", [["cid", "==", t], ...d], a("signing"), s("signing")));
  }
  if (["owner", "office", "sales"].includes(i)) {
    let d = (m) => (c) => {
        (n.data[m] = c), (n.loaded[m] = !0), st(), yi(), La(), _e();
      },
      p = i === "sales" ? [["salesUid", "==", r]] : [];
    n.unsubs.push(
      e.watchDoc(
        `${o}/quoteSettings/main`,
        (m) => {
          (n.data.quoteSettings = m), st();
        },
        s("quoteSettings"),
      ),
    ),
      n.unsubs.push(e.watch(`${o}/quotes`, p, d("quotes"), s("quotes"))),
      n.unsubs.push(e.watch("quoteLinks", [["cid", "==", t], ...p], d("quoteLinks"), s("quoteLinks"))),
      i === "sales" &&
        (n.unsubs.push(
          e.watchDoc(
            `${o}/posSettings/main`,
            (m) => {
              (n.data.posSettings = m), st();
            },
            s("posSettings"),
          ),
        ),
        n.unsubs.push(
          e.watch(
            `${o}/tills`,
            [["by", "==", r]],
            (m) => {
              (n.data.tills = m), (n.loaded.tills = !0), st(), La();
            },
            s("tills"),
          ),
        ));
  }
  ["owner", "office"].includes(i) &&
    (n.unsubs.push(
      e.watchDoc(
        `${o}/clientAppSettings/main`,
        (d) => {
          (n.data.clientAppSettings = d), st(), _e();
        },
        s("clientAppSettings"),
      ),
    ),
    n.unsubs.push(e.watch("clientLinks", [["cid", "==", t]], a("clientLinks"), s("clientLinks"))),
    n.unsubs.push(e.watch("clientRequests", [["cid", "==", t]], a("clientRequests"), s("clientRequests"))),
    n.unsubs.push(
      e.watchDoc(
        `${o}/askSettings/main`,
        (d) => {
          (n.data.askSettings = d), st(), za();
        },
        s("askSettings"),
      ),
    ),
    n.unsubs.push(
      e.watch(
        "askLinks",
        [["cid", "==", t]],
        (d) => {
          (n.data.askLinks = d), (n.loaded.askLinks = !0), st(), za();
        },
        s("askLinks"),
      ),
    ),
    n.unsubs.push(e.watch("askChats", [["cid", "==", t]], a("askChats"), s("askChats"))),
    n.unsubs.push(
      e.watchDoc(
        `${o}/callSettings/main`,
        (d) => {
          (n.data.callSettings = d), st();
        },
        s("callSettings"),
      ),
    ),
    n.unsubs.push(e.watch("callChats", [["cid", "==", t]], a("callChats"), s("callChats"))),
    n.unsubs.push(
      e.watchDoc(
        `${o}/voiceSettings/main`,
        (d) => {
          (n.data.voiceSettings = d), st();
        },
        s("voiceSettings"),
      ),
    ),
    n.unsubs.push(
      e.watchDoc(
        `${o}/posSettings/main`,
        (d) => {
          (n.data.posSettings = d), st();
        },
        s("posSettings"),
      ),
    ),
    n.unsubs.push(
      e.watch(
        `${o}/tills`,
        [],
        (d) => {
          (n.data.tills = d), (n.loaded.tills = !0), st(), La(), _e();
        },
        s("tills"),
      ),
    )),
    i !== "team" && n.unsubs.push(e.watch(`${o}/payslips`, [["uid", "==", r]], a("payslips"), s("payslips"))),
    n.isAdmin || n.unsubs.push(Hi());
}
async function mu(t) {
  if (((n.user = t), !t)) {
    Vi(), Fi(), (n.profile = null), (n.isAdmin = !1), (n.company = null), (n.cid = null), (n.ready = !0), st();
    return;
  }
  try {
    let [e, a] = await Promise.all([n.api.get(`superadmins/${t.uid}`).catch(() => null), n.api.get(`users/${t.uid}`).catch(() => null)]);
    (n.isAdmin = !!e),
      (n.profile = a),
      n.isAdmin
        ? Dn()
        : a &&
          (n.slugInfo &&
            n.slugInfo.companyId &&
            n.slugInfo.companyId !== a.companyId &&
            _t("You signed in on another company\u2019s page, so we opened your own company."),
          Mr(a.companyId));
  } catch (e) {
    console.error(e), _t("Could not load your account. Check the connection.", !0);
  }
  (n.ready = !0), Fr();
}
function Fr() {
  let e = location.hash.replace(/^#\/?/, "").split("/").filter(Boolean);
  if (n.isAdmin) {
    if (e[0] === "admin" && e[1] === "view" && e[2]) {
      n.cid !== e[2] && Mr(e[2]), (n.route = e[3] || "dashboard"), (n.params = e.slice(4)), st();
      return;
    }
    if (!e.length || e[0] === "admin") {
      Fi(),
        (n.cid = null),
        (n.company = null),
        (n.route = e[1] === "c" ? "admin-company" : e[1] === "new" ? "admin-new" : "admin"),
        e[1] === "help" ? ((n.ui.adminTab = "help"), (n.ui.helpOpen = e[2] || null)) : (n.ui.helpOpen = null),
        (n.params = e.slice(2)),
        st();
      return;
    }
  }
  if (
    ((n.route = e[0] || lu()),
    (n.params = e.slice(1)),
    (n.ui.navOpen = !1),
    (n.ui.gq = ""),
    (n.ui.gsOpen = !1),
    n.isAdmin && n.cid && !e[0].startsWith("admin"))
  ) {
    location.hash = `#/admin/view/${n.cid}/${n.route}`;
    return;
  }
  st();
}
document.addEventListener(
  "click",
  (t) => {
    let e = t.target.closest('a[href^="#/"]');
    e &&
      n.isAdmin &&
      n.cid &&
      !e.getAttribute("href").startsWith("#/admin") &&
      (t.preventDefault(), (location.hash = `#/admin/view/${n.cid}/${e.getAttribute("href").slice(2)}`));
  },
  !0,
);
window.addEventListener("hashchange", () => {
  Ls() && ut(), Fr();
});
document.addEventListener("click", (t) => {
  (n.ui.gq || n.ui.gsOpen) && !t.target.closest(".gsearch, .gs-btn") && ((n.ui.gq = ""), (n.ui.gsOpen = !1), st());
});
document.addEventListener("click", (t) => {
  n.ui.navOpen && t.target.closest(".side .menu a") && ((n.ui.navOpen = !1), st());
});
document.addEventListener("keydown", (t) => {
  t.key === "Escape" && n.ui.navOpen
    ? ((n.ui.navOpen = !1), st())
    : t.key === "Escape" && (n.ui.gq || n.ui.gsOpen) && ((n.ui.gq = ""), (n.ui.gsOpen = !1), st());
});
var bu = {
  signout: () =>
    K(async () => {
      await n.api.signOut(), (location.hash = "");
    }),
  "input:gsearch": (t) => {
    (n.ui.gq = t.value), st();
  },
  "gs-go": () => {
    let t = Br(n.ui.gq || "")[0];
    t && (location.hash = t.href);
  },
  "gs-toggle": () => {
    (n.ui.gsOpen = !n.ui.gsOpen), st(), n.ui.gsOpen && setTimeout(() => document.getElementById("gsearch")?.focus(), 0);
  },
  "nav-toggle": () => {
    (n.ui.navOpen = !n.ui.navOpen), st(), n.ui.navOpen && setTimeout(() => document.querySelector(".side .menu a")?.focus(), 0);
  },
  forgot: () => {
    rt(
      "Reset your password",
      `<form id="forgot-form" class="stack">${q("fg-email", "Your email", R("fg-email", P("li-email"), 'type="email" required'))}<p class="note">We\u2019ll email you a link to choose a new password.</p><button class="btn pri" type="submit">Send the link</button></form>`,
    );
  },
  "test-reset": () => {
    n.api.reset(), _t("Test data reset.");
  },
  "modal-close": () => ut(),
};
Object.assign($a, bu);
document.addEventListener("click", (t) => {
  let e = t.target.closest("[data-act]");
  if (e) {
    let s = $a[e.dataset.act];
    s && (t.preventDefault(), s(e, t));
    return;
  }
  let a = t.target.closest("[data-tab]");
  if (a) {
    let [s, i] = a.dataset.tab.split("|");
    (n.ui[s] = i), st();
  }
  t.target.id === "modal" && ut();
});
document.addEventListener("submit", (t) => {
  let e = t.target;
  if ((t.preventDefault(), e.id === "login-form")) return K(() => n.api.signIn(P("li-email"), document.getElementById("li-pw").value));
  if (e.id === "forgot-form")
    return K(async () => {
      await n.api.resetPassword(P("fg-email")), ut();
    }, "If that email has a login, a reset link is on its way.");
  let a = $a["submit:" + e.id];
  a && a(e, t);
});
document.addEventListener("change", (t) => {
  let e = $a["change:" + (t.target.dataset.on || t.target.id)];
  e && e(t.target, t);
});
document.addEventListener("input", (t) => {
  let e = $a["input:" + (t.target.dataset.on || t.target.id)];
  e && e(t.target, t);
});
document.addEventListener("keydown", (t) => {
  if ((t.key === "Escape" && Ls() && ut(), t.key === "Enter" && t.target.dataset.enter)) {
    t.preventDefault();
    let e = $a[t.target.dataset.enter];
    e && e(t.target, t);
  }
});
async function Ms(t) {
  (n.api = t), st();
  let e = location.pathname.match(/\/c\/([a-z0-9-]+)/);
  if (e) {
    try {
      (n.slugInfo = await t.get(`slugs/${e[1]}`)), (n.slugMissing = !n.slugInfo);
    } catch {
      n.slugMissing = !0;
    }
    Ui();
  }
  t.onAuth((a) => mu(a));
}
var Ya = /[?&]test\b/.test(location.search);
(async () => {
  if (location.pathname.startsWith("/sign")) {
    let { startSign: e } = await import("./sign-Y66CTQ67.js");
    if (re && !Ya) {
      let { makeFirebase: a } = await import("./backend-firebase-IHTYXMKT.js");
      return e(a(re));
    }
    return e(Re());
  }
  if (location.pathname.startsWith("/my")) {
    let { startClientApp: e } = await import("./client-public-TD7TMQD5.js");
    if (re && !Ya) {
      let { makeFirebase: a } = await import("./backend-firebase-IHTYXMKT.js");
      return e(a(re));
    }
    return e(Re());
  }
  if (location.pathname.startsWith("/ask")) {
    let { startAsk: e } = await import("./ask-public-KORQ7TGA.js");
    if (re && !Ya) {
      let { makeFirebase: a } = await import("./backend-firebase-IHTYXMKT.js");
      return e(a(re));
    }
    return e(Re());
  }
  if (location.pathname.startsWith("/quote")) {
    let { startQuote: e } = await import("./quote-public-TYNEDR4J.js");
    if (re && !Ya) {
      let { makeFirebase: a } = await import("./backend-firebase-IHTYXMKT.js");
      return e(a(re));
    }
    return e(Re());
  }
  let t = location.pathname.startsWith("/pitch") ? "pitch" : location.pathname.startsWith("/tour") ? "tour" : "";
  if (t) {
    let e = new URLSearchParams(location.search).get("as"),
      a = t === "tour" ? "stf-tour-v4" : "stf-pitch-v4",
      s = Re({ key: a, userKey: e ? a + "-user-" + e : a + "-user", demo: !0 });
    Ms(s);
    let { startPitch: i } = await import("./pitch-OU2U7ZGM.js");
    return i(s, e, t);
  }
  if (re && !Ya) {
    let { makeFirebase: e } = await import("./backend-firebase-IHTYXMKT.js");
    Ms(e(re));
  } else Ms(Re());
})();
/*! Bundled license information:

jszip/dist/jszip.min.js:
  (*!
  
  JSZip v3.10.1 - A JavaScript class for generating and reading zip files
  <http://stuartk.com/jszip>
  
  (c) 2009-2016 Stuart Knightley <stuart [at] stuartk.com>
  Dual licenced under the MIT license or GPLv3. See https://raw.github.com/Stuk/jszip/main/LICENSE.markdown.
  
  JSZip uses the library pako released under the MIT license :
  https://github.com/nodeca/pako/blob/main/LICENSE
  *)
*/
