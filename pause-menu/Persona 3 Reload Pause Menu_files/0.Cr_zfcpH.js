import { s as qt } from "../chunks/B6AZSdb2.js";
import { c as Qt, a as Ht } from "../chunks/CYBq19F8.js";
import {
  a as Ut,
  b as zt,
  aO as Vt,
  as as Bt,
  h as H,
  az as Gt,
  aA as nt,
  n as it,
  l as ot,
  f as Wt,
  O as Jt,
  a3 as Kt,
  o as Xt,
  aP as Yt,
} from "../chunks/ET-Q4asq.js";
import { s as Zt } from "../chunks/GzoJkqzP.js";
function te(t, n) {
  let e = null,
    o = H;
  var i;
  if (H) {
    e = Wt;
    for (
      var s = Jt(document.head);
      s !== null && (s.nodeType !== Gt || s.data !== t);
    )
      s = nt(s);
    if (s === null) it(!1);
    else {
      var c = nt(s);
      (s.remove(), ot(c));
    }
  }
  H || (i = document.head.appendChild(Ut()));
  try {
    zt(() => n(i), Vt | Bt);
  } finally {
    o && (it(!0), ot(e));
  }
}
const ee = () => {
    const t = qt;
    return {
      page: { subscribe: t.page.subscribe },
      navigating: { subscribe: t.navigating.subscribe },
      updated: t.updated,
    };
  },
  ne = {
    subscribe(t) {
      return ee().page.subscribe(t);
    },
  };
var ie = "@vercel/analytics",
  oe = "1.6.1",
  se = () => {
    window.va ||
      (window.va = function (...n) {
        (window.vaq = window.vaq || []).push(n);
      });
  };
function wt() {
  return typeof window < "u";
}
function It() {
  try {
    const t = "production";
  } catch {}
  return "production";
}
function re(t = "auto") {
  if (t === "auto") {
    window.vam = It();
    return;
  }
  window.vam = t;
}
function ce() {
  return (wt() ? window.vam : It()) || "production";
}
function B() {
  return ce() === "development";
}
function ae(t) {
  return t.scriptSrc
    ? t.scriptSrc
    : B()
      ? "https://va.vercel-scripts.com/v1/script.debug.js"
      : t.basePath
        ? `${t.basePath}/insights/script.js`
        : "/_vercel/insights/script.js";
}
function ue(t = { debug: !0 }) {
  var n;
  if (!wt()) return;
  (re(t.mode),
    se(),
    t.beforeSend &&
      ((n = window.va) == null || n.call(window, "beforeSend", t.beforeSend)));
  const e = ae(t);
  if (document.head.querySelector(`script[src*="${e}"]`)) return;
  const o = document.createElement("script");
  ((o.src = e),
    (o.defer = !0),
    (o.dataset.sdkn = ie + (t.framework ? `/${t.framework}` : "")),
    (o.dataset.sdkv = oe),
    t.disableAutoTrack && (o.dataset.disableAutoTrack = "1"),
    t.endpoint
      ? (o.dataset.endpoint = t.endpoint)
      : t.basePath && (o.dataset.endpoint = `${t.basePath}/insights`),
    t.dsn && (o.dataset.dsn = t.dsn),
    (o.onerror = () => {
      const i = B()
        ? "Please check if any ad blockers are enabled and try again."
        : "Be sure to enable Web Analytics for your project and deploy again. See https://vercel.com/docs/analytics/quickstart for more information.";
      console.log(
        `[Vercel Web Analytics] Failed to load script from ${e}. ${i}`,
      );
    }),
    B() && t.debug === !1 && (o.dataset.debug = "false"),
    document.head.appendChild(o));
}
function le({ route: t, path: n }) {
  var e;
  (e = window.va) == null || e.call(window, "pageview", { route: t, path: n });
}
function fe() {
  try {
    return;
  } catch {}
}
function de(t = {}) {
  (ue({ ...t, basePath: fe(), disableAutoTrack: !0, framework: "sveltekit" }),
    ne.subscribe(({ route: n, url: e }) => {
      n?.id && le({ route: n.id, path: e.pathname });
    }));
}
de({ mode: "production" });
const vn = Object.freeze(
  Object.defineProperty({ __proto__: null }, Symbol.toStringTag, {
    value: "Module",
  }),
);
const _t = Object.freeze({ left: 0, top: 0, width: 16, height: 16 }),
  R = Object.freeze({ rotate: 0, vFlip: !1, hFlip: !1 }),
  O = Object.freeze({ ..._t, ...R }),
  G = Object.freeze({ ...O, body: "", hidden: !1 }),
  he = Object.freeze({ width: null, height: null }),
  xt = Object.freeze({ ...he, ...R });
function pe(t, n = 0) {
  const e = t.replace(/^-?[0-9.]*/, "");
  function o(i) {
    for (; i < 0;) i += 4;
    return i % 4;
  }
  if (e === "") {
    const i = parseInt(t);
    return isNaN(i) ? 0 : o(i);
  } else if (e !== t) {
    let i = 0;
    switch (e) {
      case "%":
        i = 25;
        break;
      case "deg":
        i = 90;
    }
    if (i) {
      let s = parseFloat(t.slice(0, t.length - e.length));
      return isNaN(s) ? 0 : ((s = s / i), s % 1 === 0 ? o(s) : 0);
    }
  }
  return n;
}
const ge = /[\s,]+/;
function be(t, n) {
  n.split(ge).forEach((e) => {
    switch (e.trim()) {
      case "horizontal":
        t.hFlip = !0;
        break;
      case "vertical":
        t.vFlip = !0;
        break;
    }
  });
}
const kt = { ...xt, preserveAspectRatio: "" };
function st(t) {
  const n = { ...kt },
    e = (o, i) => t.getAttribute(o) || i;
  return (
    (n.width = e("width", null)),
    (n.height = e("height", null)),
    (n.rotate = pe(e("rotate", ""))),
    be(n, e("flip", "")),
    (n.preserveAspectRatio = e(
      "preserveAspectRatio",
      e("preserveaspectratio", ""),
    )),
    n
  );
}
function me(t, n) {
  for (const e in kt) if (t[e] !== n[e]) return !0;
  return !1;
}
const At = /^[a-z0-9]+(-[a-z0-9]+)*$/,
  E = (t, n, e, o = "") => {
    const i = t.split(":");
    if (t.slice(0, 1) === "@") {
      if (i.length < 2 || i.length > 3) return null;
      o = i.shift().slice(1);
    }
    if (i.length > 3 || !i.length) return null;
    if (i.length > 1) {
      const r = i.pop(),
        a = i.pop(),
        u = { provider: i.length > 0 ? i[0] : o, prefix: a, name: r };
      return n && !L(u) ? null : u;
    }
    const s = i[0],
      c = s.split("-");
    if (c.length > 1) {
      const r = { provider: o, prefix: c.shift(), name: c.join("-") };
      return n && !L(r) ? null : r;
    }
    if (e && o === "") {
      const r = { provider: o, prefix: "", name: s };
      return n && !L(r, e) ? null : r;
    }
    return null;
  },
  L = (t, n) => (t ? !!(((n && t.prefix === "") || t.prefix) && t.name) : !1);
function ye(t, n) {
  const e = t.icons,
    o = t.aliases || Object.create(null),
    i = Object.create(null);
  function s(c) {
    if (e[c]) return (i[c] = []);
    if (!(c in i)) {
      i[c] = null;
      const r = o[c] && o[c].parent,
        a = r && s(r);
      a && (i[c] = [r].concat(a));
    }
    return i[c];
  }
  return (Object.keys(e).concat(Object.keys(o)).forEach(s), i);
}
function ve(t, n) {
  const e = {};
  (!t.hFlip != !n.hFlip && (e.hFlip = !0),
    !t.vFlip != !n.vFlip && (e.vFlip = !0));
  const o = ((t.rotate || 0) + (n.rotate || 0)) % 4;
  return (o && (e.rotate = o), e);
}
function rt(t, n) {
  const e = ve(t, n);
  for (const o in G)
    o in R
      ? o in t && !(o in e) && (e[o] = R[o])
      : o in n
        ? (e[o] = n[o])
        : o in t && (e[o] = t[o]);
  return e;
}
function we(t, n, e) {
  const o = t.icons,
    i = t.aliases || Object.create(null);
  let s = {};
  function c(r) {
    s = rt(o[r] || i[r], s);
  }
  return (c(n), e.forEach(c), rt(t, s));
}
function Ct(t, n) {
  const e = [];
  if (typeof t != "object" || typeof t.icons != "object") return e;
  t.not_found instanceof Array &&
    t.not_found.forEach((i) => {
      (n(i, null), e.push(i));
    });
  const o = ye(t);
  for (const i in o) {
    const s = o[i];
    s && (n(i, we(t, i, s)), e.push(i));
  }
  return e;
}
const Ie = { provider: "", aliases: {}, not_found: {}, ..._t };
function U(t, n) {
  for (const e in n) if (e in t && typeof t[e] != typeof n[e]) return !1;
  return !0;
}
function St(t) {
  if (typeof t != "object" || t === null) return null;
  const n = t;
  if (
    typeof n.prefix != "string" ||
    !t.icons ||
    typeof t.icons != "object" ||
    !U(t, Ie)
  )
    return null;
  const e = n.icons;
  for (const i in e) {
    const s = e[i];
    if (!i || typeof s.body != "string" || !U(s, G)) return null;
  }
  const o = n.aliases || Object.create(null);
  for (const i in o) {
    const s = o[i],
      c = s.parent;
    if (!i || typeof c != "string" || (!e[c] && !o[c]) || !U(s, G)) return null;
  }
  return n;
}
const M = Object.create(null);
function _e(t, n) {
  return {
    provider: t,
    prefix: n,
    icons: Object.create(null),
    missing: new Set(),
  };
}
function v(t, n) {
  const e = M[t] || (M[t] = Object.create(null));
  return e[n] || (e[n] = _e(t, n));
}
function Pt(t, n) {
  return St(n)
    ? Ct(n, (e, o) => {
        o ? (t.icons[e] = o) : t.missing.add(e);
      })
    : [];
}
function xe(t, n, e) {
  try {
    if (typeof e.body == "string") return ((t.icons[n] = { ...e }), !0);
  } catch {}
  return !1;
}
function ke(t, n) {
  let e = [];
  return (
    (typeof t == "string" ? [t] : Object.keys(M)).forEach((o) => {
      (typeof o == "string" && typeof n == "string"
        ? [n]
        : Object.keys(M[o] || {})
      ).forEach((i) => {
        const s = v(o, i);
        e = e.concat(
          Object.keys(s.icons).map(
            (c) => (o !== "" ? "@" + o + ":" : "") + i + ":" + c,
          ),
        );
      });
    }),
    e
  );
}
let P = !1;
function Tt(t) {
  return (typeof t == "boolean" && (P = t), P);
}
function T(t) {
  const n = typeof t == "string" ? E(t, !0, P) : t;
  if (n) {
    const e = v(n.provider, n.prefix),
      o = n.name;
    return e.icons[o] || (e.missing.has(o) ? null : void 0);
  }
}
function Ot(t, n) {
  const e = E(t, !0, P);
  if (!e) return !1;
  const o = v(e.provider, e.prefix);
  return n ? xe(o, e.name, n) : (o.missing.add(e.name), !0);
}
function ct(t, n) {
  if (typeof t != "object") return !1;
  if ((typeof n != "string" && (n = t.provider || ""), P && !n && !t.prefix)) {
    let o = !1;
    return (
      St(t) &&
        ((t.prefix = ""),
        Ct(t, (i, s) => {
          Ot(i, s) && (o = !0);
        })),
      o
    );
  }
  const e = t.prefix;
  return L({ prefix: e, name: "a" }) ? !!Pt(v(n, e), t) : !1;
}
function Ae(t) {
  return !!T(t);
}
function Ce(t) {
  const n = T(t);
  return n && { ...O, ...n };
}
function Et(t, n) {
  t.forEach((e) => {
    const o = e.loaderCallbacks;
    o && (e.loaderCallbacks = o.filter((i) => i.id !== n));
  });
}
function Se(t) {
  t.pendingCallbacksFlag ||
    ((t.pendingCallbacksFlag = !0),
    setTimeout(() => {
      t.pendingCallbacksFlag = !1;
      const n = t.loaderCallbacks ? t.loaderCallbacks.slice(0) : [];
      if (!n.length) return;
      let e = !1;
      const o = t.provider,
        i = t.prefix;
      n.forEach((s) => {
        const c = s.icons,
          r = c.pending.length;
        ((c.pending = c.pending.filter((a) => {
          if (a.prefix !== i) return !0;
          const u = a.name;
          if (t.icons[u]) c.loaded.push({ provider: o, prefix: i, name: u });
          else if (t.missing.has(u))
            c.missing.push({ provider: o, prefix: i, name: u });
          else return ((e = !0), !0);
          return !1;
        })),
          c.pending.length !== r &&
            (e || Et([t], s.id),
            s.callback(
              c.loaded.slice(0),
              c.missing.slice(0),
              c.pending.slice(0),
              s.abort,
            )));
      });
    }));
}
let Pe = 0;
function Te(t, n, e) {
  const o = Pe++,
    i = Et.bind(null, e, o);
  if (!n.pending.length) return i;
  const s = { id: o, icons: n, callback: t, abort: i };
  return (
    e.forEach((c) => {
      (c.loaderCallbacks || (c.loaderCallbacks = [])).push(s);
    }),
    i
  );
}
function Oe(t) {
  const n = { loaded: [], missing: [], pending: [] },
    e = Object.create(null);
  t.sort((i, s) =>
    i.provider !== s.provider
      ? i.provider.localeCompare(s.provider)
      : i.prefix !== s.prefix
        ? i.prefix.localeCompare(s.prefix)
        : i.name.localeCompare(s.name),
  );
  let o = { provider: "", prefix: "", name: "" };
  return (
    t.forEach((i) => {
      if (
        o.name === i.name &&
        o.prefix === i.prefix &&
        o.provider === i.provider
      )
        return;
      o = i;
      const s = i.provider,
        c = i.prefix,
        r = i.name,
        a = e[s] || (e[s] = Object.create(null)),
        u = a[c] || (a[c] = v(s, c));
      let l;
      r in u.icons
        ? (l = n.loaded)
        : c === "" || u.missing.has(r)
          ? (l = n.missing)
          : (l = n.pending);
      const d = { provider: s, prefix: c, name: r };
      l.push(d);
    }),
    n
  );
}
const W = Object.create(null);
function at(t, n) {
  W[t] = n;
}
function J(t) {
  return W[t] || W[""];
}
function Ee(t, n = !0, e = !1) {
  const o = [];
  return (
    t.forEach((i) => {
      const s = typeof i == "string" ? E(i, n, e) : i;
      s && o.push(s);
    }),
    o
  );
}
function Z(t) {
  let n;
  if (typeof t.resources == "string") n = [t.resources];
  else if (((n = t.resources), !(n instanceof Array) || !n.length)) return null;
  return {
    resources: n,
    path: t.path || "/",
    maxURL: t.maxURL || 500,
    rotate: t.rotate || 750,
    timeout: t.timeout || 5e3,
    random: t.random === !0,
    index: t.index || 0,
    dataAfterTimeout: t.dataAfterTimeout !== !1,
  };
}
const $ = Object.create(null),
  A = ["https://api.simplesvg.com", "https://api.unisvg.com"],
  F = [];
for (; A.length > 0;)
  A.length === 1 || Math.random() > 0.5 ? F.push(A.shift()) : F.push(A.pop());
$[""] = Z({ resources: ["https://api.iconify.design"].concat(F) });
function ut(t, n) {
  const e = Z(n);
  return e === null ? !1 : (($[t] = e), !0);
}
function D(t) {
  return $[t];
}
function je() {
  return Object.keys($);
}
const Le = {
  resources: [],
  index: 0,
  timeout: 2e3,
  rotate: 750,
  random: !1,
  dataAfterTimeout: !1,
};
function Fe(t, n, e, o) {
  const i = t.resources.length,
    s = t.random ? Math.floor(Math.random() * i) : t.index;
  let c;
  if (t.random) {
    let f = t.resources.slice(0);
    for (c = []; f.length > 1;) {
      const m = Math.floor(Math.random() * f.length);
      (c.push(f[m]), (f = f.slice(0, m).concat(f.slice(m + 1))));
    }
    c = c.concat(f);
  } else c = t.resources.slice(s).concat(t.resources.slice(0, s));
  const r = Date.now();
  let a = "pending",
    u = 0,
    l,
    d = null,
    h = [],
    g = [];
  typeof o == "function" && g.push(o);
  function w() {
    d && (clearTimeout(d), (d = null));
  }
  function I() {
    (a === "pending" && (a = "aborted"),
      w(),
      h.forEach((f) => {
        f.status === "pending" && (f.status = "aborted");
      }),
      (h = []));
  }
  function p(f, m) {
    (m && (g = []), typeof f == "function" && g.push(f));
  }
  function q() {
    return {
      startTime: r,
      payload: n,
      status: a,
      queriesSent: u,
      queriesPending: h.length,
      subscribe: p,
      abort: I,
    };
  }
  function _() {
    ((a = "failed"),
      g.forEach((f) => {
        f(void 0, l);
      }));
  }
  function y() {
    (h.forEach((f) => {
      f.status === "pending" && (f.status = "aborted");
    }),
      (h = []));
  }
  function b(f, m, k) {
    const j = m !== "success";
    switch (((h = h.filter((x) => x !== f)), a)) {
      case "pending":
        break;
      case "failed":
        if (j || !t.dataAfterTimeout) return;
        break;
      default:
        return;
    }
    if (m === "abort") {
      ((l = k), _());
      return;
    }
    if (j) {
      ((l = k), h.length || (c.length ? Q() : _()));
      return;
    }
    if ((w(), y(), !t.random)) {
      const x = t.resources.indexOf(f.resource);
      x !== -1 && x !== t.index && (t.index = x);
    }
    ((a = "completed"),
      g.forEach((x) => {
        x(k);
      }));
  }
  function Q() {
    if (a !== "pending") return;
    w();
    const f = c.shift();
    if (f === void 0) {
      if (h.length) {
        d = setTimeout(() => {
          (w(), a === "pending" && (y(), _()));
        }, t.timeout);
        return;
      }
      _();
      return;
    }
    const m = {
      status: "pending",
      resource: f,
      callback: (k, j) => {
        b(m, k, j);
      },
    };
    (h.push(m), u++, (d = setTimeout(Q, t.rotate)), e(f, n, m.callback));
  }
  return (setTimeout(Q), q);
}
function jt(t) {
  const n = { ...Le, ...t };
  let e = [];
  function o() {
    e = e.filter((c) => c().status === "pending");
  }
  function i(c, r, a) {
    const u = Fe(n, c, r, (l, d) => {
      (o(), a && a(l, d));
    });
    return (e.push(u), u);
  }
  function s(c) {
    return e.find((r) => c(r)) || null;
  }
  return {
    query: i,
    find: s,
    setIndex: (c) => {
      n.index = c;
    },
    getIndex: () => n.index,
    cleanup: o,
  };
}
function lt() {}
const z = Object.create(null);
function Re(t) {
  if (!z[t]) {
    const n = D(t);
    if (!n) return;
    z[t] = { config: n, redundancy: jt(n) };
  }
  return z[t];
}
function Lt(t, n, e) {
  let o, i;
  if (typeof t == "string") {
    const s = J(t);
    if (!s) return (e(void 0, 424), lt);
    i = s.send;
    const c = Re(t);
    c && (o = c.redundancy);
  } else {
    const s = Z(t);
    if (s) {
      o = jt(s);
      const c = J(t.resources ? t.resources[0] : "");
      c && (i = c.send);
    }
  }
  return !o || !i ? (e(void 0, 424), lt) : o.query(n, i, e)().abort;
}
function ft() {}
function Me(t) {
  t.iconsLoaderFlag ||
    ((t.iconsLoaderFlag = !0),
    setTimeout(() => {
      ((t.iconsLoaderFlag = !1), Se(t));
    }));
}
function Ne(t) {
  const n = [],
    e = [];
  return (
    t.forEach((o) => {
      (o.match(At) ? n : e).push(o);
    }),
    { valid: n, invalid: e }
  );
}
function C(t, n, e) {
  function o() {
    const i = t.pendingIcons;
    n.forEach((s) => {
      (i && i.delete(s), t.icons[s] || t.missing.add(s));
    });
  }
  if (e && typeof e == "object")
    try {
      if (!Pt(t, e).length) {
        o();
        return;
      }
    } catch (i) {
      console.error(i);
    }
  (o(), Me(t));
}
function dt(t, n) {
  t instanceof Promise
    ? t
        .then((e) => {
          n(e);
        })
        .catch(() => {
          n(null);
        })
    : n(t);
}
function $e(t, n) {
  (t.iconsToLoad
    ? (t.iconsToLoad = t.iconsToLoad.concat(n).sort())
    : (t.iconsToLoad = n),
    t.iconsQueueFlag ||
      ((t.iconsQueueFlag = !0),
      setTimeout(() => {
        t.iconsQueueFlag = !1;
        const { provider: e, prefix: o } = t,
          i = t.iconsToLoad;
        if ((delete t.iconsToLoad, !i || !i.length)) return;
        const s = t.loadIcon;
        if (t.loadIcons && (i.length > 1 || !s)) {
          dt(t.loadIcons(i, o, e), (u) => {
            C(t, i, u);
          });
          return;
        }
        if (s) {
          i.forEach((u) => {
            dt(s(u, o, e), (l) => {
              C(t, [u], l ? { prefix: o, icons: { [u]: l } } : null);
            });
          });
          return;
        }
        const { valid: c, invalid: r } = Ne(i);
        if ((r.length && C(t, r, null), !c.length)) return;
        const a = o.match(At) ? J(e) : null;
        if (!a) {
          C(t, c, null);
          return;
        }
        a.prepare(e, o, c).forEach((u) => {
          Lt(e, u, (l) => {
            C(t, u.icons, l);
          });
        });
      })));
}
const tt = (t, n) => {
    const e = Oe(Ee(t, !0, Tt()));
    if (!e.pending.length) {
      let r = !0;
      return (
        n &&
          setTimeout(() => {
            r && n(e.loaded, e.missing, e.pending, ft);
          }),
        () => {
          r = !1;
        }
      );
    }
    const o = Object.create(null),
      i = [];
    let s, c;
    return (
      e.pending.forEach((r) => {
        const { provider: a, prefix: u } = r;
        if (u === c && a === s) return;
        ((s = a), (c = u), i.push(v(a, u)));
        const l = o[a] || (o[a] = Object.create(null));
        l[u] || (l[u] = []);
      }),
      e.pending.forEach((r) => {
        const { provider: a, prefix: u, name: l } = r,
          d = v(a, u),
          h = d.pendingIcons || (d.pendingIcons = new Set());
        h.has(l) || (h.add(l), o[a][u].push(l));
      }),
      i.forEach((r) => {
        const a = o[r.provider][r.prefix];
        a.length && $e(r, a);
      }),
      n ? Te(n, e, i) : ft
    );
  },
  De = (t) =>
    new Promise((n, e) => {
      const o = typeof t == "string" ? E(t, !0) : t;
      if (!o) {
        e(t);
        return;
      }
      tt([o || t], (i) => {
        if (i.length && o) {
          const s = T(o);
          if (s) {
            n({ ...O, ...s });
            return;
          }
        }
        e(t);
      });
    });
function ht(t) {
  try {
    const n = typeof t == "string" ? JSON.parse(t) : t;
    if (typeof n.body == "string") return { ...n };
  } catch {}
}
function qe(t, n) {
  if (typeof t == "object") return { data: ht(t), value: t };
  if (typeof t != "string") return { value: t };
  if (t.includes("{")) {
    const s = ht(t);
    if (s) return { data: s, value: t };
  }
  const e = E(t, !0, !0);
  if (!e) return { value: t };
  const o = T(e);
  if (o !== void 0 || !e.prefix) return { value: t, name: e, data: o };
  const i = tt([e], () => n(t, e, T(e)));
  return { value: t, name: e, loading: i };
}
let Ft = !1;
try {
  Ft = navigator.vendor.indexOf("Apple") === 0;
} catch {}
function Qe(t, n) {
  switch (n) {
    case "svg":
    case "bg":
    case "mask":
      return n;
  }
  return n !== "style" && (Ft || t.indexOf("<a") === -1)
    ? "svg"
    : t.indexOf("currentColor") === -1
      ? "bg"
      : "mask";
}
const He = /(-?[0-9.]*[0-9]+[0-9.]*)/g,
  Ue = /^-?[0-9.]*[0-9]+[0-9.]*$/g;
function K(t, n, e) {
  if (n === 1) return t;
  if (((e = e || 100), typeof t == "number")) return Math.ceil(t * n * e) / e;
  if (typeof t != "string") return t;
  const o = t.split(He);
  if (o === null || !o.length) return t;
  const i = [];
  let s = o.shift(),
    c = Ue.test(s);
  for (;;) {
    if (c) {
      const r = parseFloat(s);
      isNaN(r) ? i.push(s) : i.push(Math.ceil(r * n * e) / e);
    } else i.push(s);
    if (((s = o.shift()), s === void 0)) return i.join("");
    c = !c;
  }
}
function ze(t, n = "defs") {
  let e = "";
  const o = t.indexOf("<" + n);
  for (; o >= 0;) {
    const i = t.indexOf(">", o),
      s = t.indexOf("</" + n);
    if (i === -1 || s === -1) break;
    const c = t.indexOf(">", s);
    if (c === -1) break;
    ((e += t.slice(i + 1, s).trim()),
      (t = t.slice(0, o).trim() + t.slice(c + 1)));
  }
  return { defs: e, content: t };
}
function Ve(t, n) {
  return t ? "<defs>" + t + "</defs>" + n : n;
}
function Be(t, n, e) {
  const o = ze(t);
  return Ve(o.defs, n + o.content + e);
}
const Ge = (t) => t === "unset" || t === "undefined" || t === "none";
function Rt(t, n) {
  const e = { ...O, ...t },
    o = { ...xt, ...n },
    i = { left: e.left, top: e.top, width: e.width, height: e.height };
  let s = e.body;
  [e, o].forEach((I) => {
    const p = [],
      q = I.hFlip,
      _ = I.vFlip;
    let y = I.rotate;
    q
      ? _
        ? (y += 2)
        : (p.push(
            "translate(" +
              (i.width + i.left).toString() +
              " " +
              (0 - i.top).toString() +
              ")",
          ),
          p.push("scale(-1 1)"),
          (i.top = i.left = 0))
      : _ &&
        (p.push(
          "translate(" +
            (0 - i.left).toString() +
            " " +
            (i.height + i.top).toString() +
            ")",
        ),
        p.push("scale(1 -1)"),
        (i.top = i.left = 0));
    let b;
    switch ((y < 0 && (y -= Math.floor(y / 4) * 4), (y = y % 4), y)) {
      case 1:
        ((b = i.height / 2 + i.top),
          p.unshift("rotate(90 " + b.toString() + " " + b.toString() + ")"));
        break;
      case 2:
        p.unshift(
          "rotate(180 " +
            (i.width / 2 + i.left).toString() +
            " " +
            (i.height / 2 + i.top).toString() +
            ")",
        );
        break;
      case 3:
        ((b = i.width / 2 + i.left),
          p.unshift("rotate(-90 " + b.toString() + " " + b.toString() + ")"));
        break;
    }
    (y % 2 === 1 &&
      (i.left !== i.top && ((b = i.left), (i.left = i.top), (i.top = b)),
      i.width !== i.height &&
        ((b = i.width), (i.width = i.height), (i.height = b))),
      p.length && (s = Be(s, '<g transform="' + p.join(" ") + '">', "</g>")));
  });
  const c = o.width,
    r = o.height,
    a = i.width,
    u = i.height;
  let l, d;
  c === null
    ? ((d = r === null ? "1em" : r === "auto" ? u : r), (l = K(d, a / u)))
    : ((l = c === "auto" ? a : c),
      (d = r === null ? K(l, u / a) : r === "auto" ? u : r));
  const h = {},
    g = (I, p) => {
      Ge(p) || (h[I] = p.toString());
    };
  (g("width", l), g("height", d));
  const w = [i.left, i.top, a, u];
  return ((h.viewBox = w.join(" ")), { attributes: h, viewBox: w, body: s });
}
function et(t, n) {
  let e =
    t.indexOf("xlink:") === -1
      ? ""
      : ' xmlns:xlink="http://www.w3.org/1999/xlink"';
  for (const o in n) e += " " + o + '="' + n[o] + '"';
  return '<svg xmlns="http://www.w3.org/2000/svg"' + e + ">" + t + "</svg>";
}
function We(t) {
  return t
    .replace(/"/g, "'")
    .replace(/%/g, "%25")
    .replace(/#/g, "%23")
    .replace(/</g, "%3C")
    .replace(/>/g, "%3E")
    .replace(/\s+/g, " ");
}
function Je(t) {
  return "data:image/svg+xml," + We(t);
}
function Mt(t) {
  return 'url("' + Je(t) + '")';
}
const Ke = () => {
  let t;
  try {
    if (((t = fetch), typeof t == "function")) return t;
  } catch {}
};
let N = Ke();
function Xe(t) {
  N = t;
}
function Ye() {
  return N;
}
function Ze(t, n) {
  const e = D(t);
  if (!e) return 0;
  let o;
  if (!e.maxURL) o = 0;
  else {
    let i = 0;
    e.resources.forEach((c) => {
      i = Math.max(i, c.length);
    });
    const s = n + ".json?icons=";
    o = e.maxURL - i - e.path.length - s.length;
  }
  return o;
}
function tn(t) {
  return t === 404;
}
const en = (t, n, e) => {
  const o = [],
    i = Ze(t, n),
    s = "icons";
  let c = { type: s, provider: t, prefix: n, icons: [] },
    r = 0;
  return (
    e.forEach((a, u) => {
      ((r += a.length + 1),
        r >= i &&
          u > 0 &&
          (o.push(c),
          (c = { type: s, provider: t, prefix: n, icons: [] }),
          (r = a.length)),
        c.icons.push(a));
    }),
    o.push(c),
    o
  );
};
function nn(t) {
  if (typeof t == "string") {
    const n = D(t);
    if (n) return n.path;
  }
  return "/";
}
const on = (t, n, e) => {
    if (!N) {
      e("abort", 424);
      return;
    }
    let o = nn(n.provider);
    switch (n.type) {
      case "icons": {
        const s = n.prefix,
          c = n.icons.join(","),
          r = new URLSearchParams({ icons: c });
        o += s + ".json?" + r.toString();
        break;
      }
      case "custom": {
        const s = n.uri;
        o += s.slice(0, 1) === "/" ? s.slice(1) : s;
        break;
      }
      default:
        e("abort", 400);
        return;
    }
    let i = 503;
    N(t + o)
      .then((s) => {
        const c = s.status;
        if (c !== 200) {
          setTimeout(() => {
            e(tn(c) ? "abort" : "next", c);
          });
          return;
        }
        return ((i = 501), s.json());
      })
      .then((s) => {
        if (typeof s != "object" || s === null) {
          setTimeout(() => {
            s === 404 ? e("abort", s) : e("next", i);
          });
          return;
        }
        setTimeout(() => {
          e("success", s);
        });
      })
      .catch(() => {
        e("next", i);
      });
  },
  sn = { prepare: en, send: on };
function rn(t, n, e) {
  v(e || "", n).loadIcons = t;
}
function cn(t, n, e) {
  v(e || "", n).loadIcon = t;
}
const V = "data-style";
let Nt = "";
function an(t) {
  Nt = t;
}
function pt(t, n) {
  let e = Array.from(t.childNodes).find(
    (o) => o.hasAttribute && o.hasAttribute(V),
  );
  (e ||
    ((e = document.createElement("style")),
    e.setAttribute(V, V),
    t.appendChild(e)),
    (e.textContent =
      ":host{display:inline-block;vertical-align:" +
      (n ? "-0.125em" : "0") +
      "}span,svg{display:block;margin:auto}" +
      Nt));
}
function $t() {
  (at("", sn), Tt(!0));
  let t;
  try {
    t = window;
  } catch {}
  if (t) {
    if (t.IconifyPreload !== void 0) {
      const e = t.IconifyPreload,
        o = "Invalid IconifyPreload syntax.";
      typeof e == "object" &&
        e !== null &&
        (e instanceof Array ? e : [e]).forEach((i) => {
          try {
            (typeof i != "object" ||
              i === null ||
              i instanceof Array ||
              typeof i.icons != "object" ||
              typeof i.prefix != "string" ||
              !ct(i)) &&
              console.error(o);
          } catch {
            console.error(o);
          }
        });
    }
    if (t.IconifyProviders !== void 0) {
      const e = t.IconifyProviders;
      if (typeof e == "object" && e !== null)
        for (const o in e) {
          const i = "IconifyProviders[" + o + "] is invalid.";
          try {
            const s = e[o];
            if (typeof s != "object" || !s || s.resources === void 0) continue;
            ut(o, s) || console.error(i);
          } catch {
            console.error(i);
          }
        }
    }
  }
  return {
    iconLoaded: Ae,
    getIcon: Ce,
    listIcons: ke,
    addIcon: Ot,
    addCollection: ct,
    calculateSize: K,
    buildIcon: Rt,
    iconToHTML: et,
    svgToURL: Mt,
    loadIcons: tt,
    loadIcon: De,
    addAPIProvider: ut,
    setCustomIconLoader: cn,
    setCustomIconsLoader: rn,
    appendCustomStyle: an,
    _api: {
      getAPIConfig: D,
      setAPIModule: at,
      sendAPIQuery: Lt,
      setFetch: Xe,
      getFetch: Ye,
      listAPIProviders: je,
    },
  };
}
const X = { "background-color": "currentColor" },
  Dt = { "background-color": "transparent" },
  gt = { image: "var(--svg)", repeat: "no-repeat", size: "100% 100%" },
  bt = { "-webkit-mask": X, mask: X, background: Dt };
for (const t in bt) {
  const n = bt[t];
  for (const e in gt) n[t + "-" + e] = gt[e];
}
function mt(t) {
  return t ? t + (t.match(/^[-0-9.]+$/) ? "px" : "") : "inherit";
}
function un(t, n, e) {
  const o = document.createElement("span");
  let i = t.body;
  i.indexOf("<a") !== -1 && (i += "<!-- " + Date.now() + " -->");
  const s = t.attributes,
    c = et(i, { ...s, width: n.width + "", height: n.height + "" }),
    r = Mt(c),
    a = o.style,
    u = {
      "--svg": r,
      width: mt(s.width),
      height: mt(s.height),
      ...(e ? X : Dt),
    };
  for (const l in u) a.setProperty(l, u[l]);
  return o;
}
let S;
function ln() {
  try {
    S = window.trustedTypes.createPolicy("iconify", { createHTML: (t) => t });
  } catch {
    S = null;
  }
}
function fn(t) {
  return (S === void 0 && ln(), S ? S.createHTML(t) : t);
}
function dn(t) {
  const n = document.createElement("span"),
    e = t.attributes;
  let o = "";
  (e.width || (o = "width: inherit;"),
    e.height || (o += "height: inherit;"),
    o && (e.style = o));
  const i = et(t.body, e);
  return ((n.innerHTML = fn(i)), n.firstChild);
}
function Y(t) {
  return Array.from(t.childNodes).find((n) => {
    const e = n.tagName && n.tagName.toUpperCase();
    return e === "SPAN" || e === "SVG";
  });
}
function yt(t, n) {
  const e = n.icon.data,
    o = n.customisations,
    i = Rt(e, o);
  o.preserveAspectRatio &&
    (i.attributes.preserveAspectRatio = o.preserveAspectRatio);
  const s = n.renderedMode;
  let c;
  s === "svg" ? (c = dn(i)) : (c = un(i, { ...O, ...e }, s === "mask"));
  const r = Y(t);
  r
    ? c.tagName === "SPAN" && r.tagName === c.tagName
      ? r.setAttribute("style", c.getAttribute("style"))
      : t.replaceChild(c, r)
    : t.appendChild(c);
}
function vt(t, n, e) {
  const o = e && (e.rendered ? e : e.lastRender);
  return { rendered: !1, inline: n, icon: t, lastRender: o };
}
function hn(t = "iconify-icon") {
  let n, e;
  try {
    ((n = window.customElements), (e = window.HTMLElement));
  } catch {
    return;
  }
  if (!n || !e) return;
  const o = n.get(t);
  if (o) return o;
  const i = [
      "icon",
      "mode",
      "inline",
      "noobserver",
      "width",
      "height",
      "rotate",
      "flip",
    ],
    s = class extends e {
      _shadowRoot;
      _initialised = !1;
      _state;
      _checkQueued = !1;
      _connected = !1;
      _observer = null;
      _visible = !0;
      constructor() {
        super();
        const r = (this._shadowRoot = this.attachShadow({ mode: "open" })),
          a = this.hasAttribute("inline");
        (pt(r, a), (this._state = vt({ value: "" }, a)), this._queueCheck());
      }
      connectedCallback() {
        ((this._connected = !0), this.startObserver());
      }
      disconnectedCallback() {
        ((this._connected = !1), this.stopObserver());
      }
      static get observedAttributes() {
        return i.slice(0);
      }
      attributeChangedCallback(r) {
        switch (r) {
          case "inline": {
            const a = this.hasAttribute("inline"),
              u = this._state;
            a !== u.inline && ((u.inline = a), pt(this._shadowRoot, a));
            break;
          }
          case "noobserver": {
            this.hasAttribute("noobserver")
              ? this.startObserver()
              : this.stopObserver();
            break;
          }
          default:
            this._queueCheck();
        }
      }
      get icon() {
        const r = this.getAttribute("icon");
        if (r && r.slice(0, 1) === "{")
          try {
            return JSON.parse(r);
          } catch {}
        return r;
      }
      set icon(r) {
        (typeof r == "object" && (r = JSON.stringify(r)),
          this.setAttribute("icon", r));
      }
      get inline() {
        return this.hasAttribute("inline");
      }
      set inline(r) {
        r
          ? this.setAttribute("inline", "true")
          : this.removeAttribute("inline");
      }
      get observer() {
        return this.hasAttribute("observer");
      }
      set observer(r) {
        r
          ? this.setAttribute("observer", "true")
          : this.removeAttribute("observer");
      }
      restartAnimation() {
        const r = this._state;
        if (r.rendered) {
          const a = this._shadowRoot;
          if (r.renderedMode === "svg")
            try {
              a.lastChild.setCurrentTime(0);
              return;
            } catch {}
          yt(a, r);
        }
      }
      get status() {
        const r = this._state;
        return r.rendered
          ? "rendered"
          : r.icon.data === null
            ? "failed"
            : "loading";
      }
      _queueCheck() {
        this._checkQueued ||
          ((this._checkQueued = !0),
          setTimeout(() => {
            this._check();
          }));
      }
      _check() {
        if (!this._checkQueued) return;
        this._checkQueued = !1;
        const r = this._state,
          a = this.getAttribute("icon");
        if (a !== r.icon.value) {
          this._iconChanged(a);
          return;
        }
        if (!r.rendered || !this._visible) return;
        const u = this.getAttribute("mode"),
          l = st(this);
        (r.attrMode !== u || me(r.customisations, l) || !Y(this._shadowRoot)) &&
          this._renderIcon(r.icon, l, u);
      }
      _iconChanged(r) {
        const a = qe(r, (u, l, d) => {
          const h = this._state;
          if (h.rendered || this.getAttribute("icon") !== u) return;
          const g = { value: u, name: l, data: d };
          g.data ? this._gotIconData(g) : (h.icon = g);
        });
        a.data
          ? this._gotIconData(a)
          : (this._state = vt(a, this._state.inline, this._state));
      }
      _forceRender() {
        if (!this._visible) {
          const r = Y(this._shadowRoot);
          r && this._shadowRoot.removeChild(r);
          return;
        }
        this._queueCheck();
      }
      _gotIconData(r) {
        ((this._checkQueued = !1),
          this._renderIcon(r, st(this), this.getAttribute("mode")));
      }
      _renderIcon(r, a, u) {
        const l = Qe(r.data.body, u),
          d = this._state.inline;
        yt(
          this._shadowRoot,
          (this._state = {
            rendered: !0,
            icon: r,
            inline: d,
            customisations: a,
            attrMode: u,
            renderedMode: l,
          }),
        );
      }
      startObserver() {
        if (!this._observer && !this.hasAttribute("noobserver"))
          try {
            ((this._observer = new IntersectionObserver((r) => {
              const a = r.some((u) => u.isIntersecting);
              a !== this._visible && ((this._visible = a), this._forceRender());
            })),
              this._observer.observe(this));
          } catch {
            if (this._observer) {
              try {
                this._observer.disconnect();
              } catch {}
              this._observer = null;
            }
          }
      }
      stopObserver() {
        this._observer &&
          (this._observer.disconnect(),
          (this._observer = null),
          (this._visible = !0),
          this._connected && this._forceRender());
      }
    };
  i.forEach((r) => {
    r in s.prototype ||
      Object.defineProperty(s.prototype, r, {
        get: function () {
          return this.getAttribute(r);
        },
        set: function (a) {
          a !== null ? this.setAttribute(r, a) : this.removeAttribute(r);
        },
      });
  });
  const c = $t();
  for (const r in c) s[r] = s.prototype[r] = c[r];
  return (n.define(t, s), s);
}
const pn = hn() || $t(),
  {
    iconLoaded: wn,
    getIcon: In,
    listIcons: _n,
    addIcon: xn,
    addCollection: kn,
    calculateSize: An,
    buildIcon: Cn,
    iconToHTML: Sn,
    svgToURL: Pn,
    loadIcons: Tn,
    loadIcon: On,
    setCustomIconLoader: En,
    setCustomIconsLoader: jn,
    addAPIProvider: Ln,
    _api: Fn,
  } = pn;
function Rn(t, n) {
  var e = Qt();
  te("12qhfyh", (i) => {
    Xt(() => {
      Yt.title = "Persona 3 Reload Pause Menu";
    });
  });
  var o = Kt(e);
  (Zt(o, () => n.children), Ht(t, e));
}
export { Rn as component, vn as universal };
