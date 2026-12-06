import { a as Le, f as Vt, d as Bo, t as Gt } from "../chunks/CYBq19F8.js";
import {
  a as gn,
  b as Vo,
  h as ke,
  l as vn,
  O as zo,
  g as Ho,
  x as q,
  i as Go,
  j as Uo,
  k as or,
  n as Mt,
  f as Ut,
  az as Xo,
  aG as qo,
  ap as sr,
  c as Yo,
  aQ as Je,
  e as Cn,
  aR as Wo,
  s as Zo,
  K as $o,
  aS as Qo,
  aF as Hn,
  aT as jo,
  aU as Jo,
  aJ as Ko,
  aa as ir,
  aV as es,
  r as Hr,
  p as Gr,
  aW as bn,
  aX as ts,
  aD as ns,
  d as rs,
  aA as os,
  B as Ur,
  E as ss,
  aY as is,
  U as as,
  o as ls,
  u as cs,
  aZ as us,
  a_ as ds,
  t as fs,
  a$ as It,
  ax as Xr,
  al as ar,
  ak as lr,
  ao as ps,
  b0 as _s,
  b1 as ms,
  b2 as hs,
  b3 as gs,
  b4 as vs,
  a2 as Gn,
  Z as bs,
  aK as qr,
  a6 as j,
  a8 as oe,
  a7 as Z,
  a4 as Ft,
  a5 as Un,
  aN as Pt,
  aq as Xt,
  z as nt,
  aM as rt,
} from "../chunks/ET-Q4asq.js";
import {
  a as ys,
  d as Xn,
  s as xt,
  b as qn,
  e as En,
} from "../chunks/CBx6L1J6.js";
import { b as lt, i as Yr, p as Ts } from "../chunks/_t1MCiCQ.js";
import { s as Wr } from "../chunks/GzoJkqzP.js";
function ws(e, n) {
  return n;
}
function xs(e, n, r) {
  for (var o = [], s = n.length, l, c = n.length, _ = 0; _ < s; _++) {
    let t = n[_];
    Gr(
      t,
      () => {
        if (l) {
          if ((l.pending.delete(t), l.done.add(t), l.pending.size === 0)) {
            var i = e.outrogroups;
            (Rn(Hn(l.done)),
              i.delete(l),
              i.size === 0 && (e.outrogroups = null));
          }
        } else c -= 1;
      },
      !1,
    );
  }
  if (c === 0) {
    var f = o.length === 0 && r !== null;
    if (f) {
      var d = r,
        g = d.parentNode;
      (ns(g), g.append(d), e.items.clear());
    }
    Rn(n, !f);
  } else
    ((l = { pending: new Set(n), done: new Set() }),
      (e.outrogroups ??= new Set()).add(l));
}
function Rn(e, n = !0) {
  for (var r = 0; r < e.length; r++) rs(e[r], n);
}
var cr;
function As(e, n, r, o, s, l = null) {
  var c = e,
    _ = new Map();
  {
    var f = e;
    c = ke ? vn(zo(f)) : f.appendChild(gn());
  }
  ke && Ho();
  var d = null,
    g = $o(() => {
      var h = r();
      return Qo(h) ? h : h == null ? [] : Hn(h);
    }),
    t,
    i = !0;
  function a() {
    ((p.fallback = d),
      ks(p, t, c, n, o),
      d !== null &&
        (t.length === 0
          ? (d.f & Je) === 0
            ? Hr(d)
            : ((d.f ^= Je), Nt(d, null, c))
          : Gr(d, () => {
              d = null;
            })));
  }
  var u = Vo(() => {
      t = q(g);
      var h = t.length;
      let m = !1;
      if (ke) {
        var v = Go(c) === Uo;
        v !== (h === 0) && ((c = or()), vn(c), Mt(!1), (m = !0));
      }
      for (var x = new Set(), k = Yo, C = Zo(), R = 0; R < h; R += 1) {
        ke &&
          Ut.nodeType === Xo &&
          Ut.data === qo &&
          ((c = Ut), (m = !0), Mt(!1));
        var D = t[R],
          b = o(D, R),
          w = i ? null : _.get(b);
        (w
          ? (w.v && sr(w.v, D), w.i && sr(w.i, R), C && k.unskip_effect(w.e))
          : ((w = Ss(_, i ? c : (cr ??= gn()), D, b, R, s, n, r)),
            i || (w.e.f |= Je),
            _.set(b, w)),
          x.add(b));
      }
      if (
        (h === 0 &&
          l &&
          !d &&
          (i
            ? (d = Cn(() => l(c)))
            : ((d = Cn(() => l((cr ??= gn())))), (d.f |= Je))),
        h > x.size && Wo(),
        ke && h > 0 && vn(or()),
        !i)
      )
        if (C) {
          for (const [J, W] of _) x.has(J) || k.skip_effect(W.e);
          (k.oncommit(a), k.ondiscard(() => {}));
        } else a();
      (m && Mt(!0), q(g));
    }),
    p = { effect: u, items: _, outrogroups: null, fallback: d };
  ((i = !1), ke && (c = Ut));
}
function Ct(e) {
  for (; e !== null && (e.f & ts) === 0;) e = e.next;
  return e;
}
function ks(e, n, r, o, s) {
  var l = n.length,
    c = e.items,
    _ = Ct(e.effect.first),
    f,
    d = null,
    g = [],
    t = [],
    i,
    a,
    u,
    p;
  for (p = 0; p < l; p += 1) {
    if (((i = n[p]), (a = s(i, p)), (u = c.get(a).e), e.outrogroups !== null))
      for (const b of e.outrogroups) (b.pending.delete(u), b.done.delete(u));
    if ((u.f & Je) !== 0)
      if (((u.f ^= Je), u === _)) Nt(u, null, r);
      else {
        var h = d ? d.next : _;
        (u === e.effect.last && (e.effect.last = u.prev),
          u.prev && (u.prev.next = u.next),
          u.next && (u.next.prev = u.prev),
          Ze(e, d, u),
          Ze(e, u, h),
          Nt(u, h, r),
          (d = u),
          (g = []),
          (t = []),
          (_ = Ct(d.next)));
        continue;
      }
    if (((u.f & bn) !== 0 && Hr(u), u !== _)) {
      if (f !== void 0 && f.has(u)) {
        if (g.length < t.length) {
          var m = t[0],
            v;
          d = m.prev;
          var x = g[0],
            k = g[g.length - 1];
          for (v = 0; v < g.length; v += 1) Nt(g[v], m, r);
          for (v = 0; v < t.length; v += 1) f.delete(t[v]);
          (Ze(e, x.prev, k.next),
            Ze(e, d, x),
            Ze(e, k, m),
            (_ = m),
            (d = k),
            (p -= 1),
            (g = []),
            (t = []));
        } else
          (f.delete(u),
            Nt(u, _, r),
            Ze(e, u.prev, u.next),
            Ze(e, u, d === null ? e.effect.first : d.next),
            Ze(e, d, u),
            (d = u));
        continue;
      }
      for (g = [], t = []; _ !== null && _ !== u;)
        ((f ??= new Set()).add(_), t.push(_), (_ = Ct(_.next)));
      if (_ === null) continue;
    }
    ((u.f & Je) === 0 && g.push(u), (d = u), (_ = Ct(u.next)));
  }
  if (e.outrogroups !== null) {
    for (const b of e.outrogroups)
      b.pending.size === 0 && (Rn(Hn(b.done)), e.outrogroups?.delete(b));
    e.outrogroups.size === 0 && (e.outrogroups = null);
  }
  if (_ !== null || f !== void 0) {
    var C = [];
    if (f !== void 0) for (u of f) (u.f & bn) === 0 && C.push(u);
    for (; _ !== null;)
      ((_.f & bn) === 0 && _ !== e.fallback && C.push(_), (_ = Ct(_.next)));
    var R = C.length;
    if (R > 0) {
      var D = l === 0 ? r : null;
      xs(e, C, D);
    }
  }
}
function Ss(e, n, r, o, s, l, c, _) {
  var f = (c & jo) !== 0 ? ((c & Jo) === 0 ? Ko(r, !1, !1) : ir(r)) : null,
    d = (c & es) !== 0 ? ir(s) : null;
  return {
    v: f,
    i: d,
    e: Cn(
      () => (
        l(n, f ?? r, d ?? s, _),
        () => {
          e.delete(o);
        }
      ),
    ),
  };
}
function Nt(e, n, r) {
  if (e.nodes)
    for (
      var o = e.nodes.start,
        s = e.nodes.end,
        l = n && (n.f & Je) === 0 ? n.nodes.start : r;
      o !== null;
    ) {
      var c = os(o);
      if ((l.before(o), o === s)) return;
      o = c;
    }
}
function Ze(e, n, r) {
  (n === null ? (e.effect.first = r) : (n.next = r),
    r === null ? (e.effect.last = n) : (r.prev = n));
}
const Is = () => performance.now(),
  He = {
    tick: (e) => requestAnimationFrame(e),
    now: () => Is(),
    tasks: new Set(),
  };
function Zr() {
  const e = He.now();
  (He.tasks.forEach((n) => {
    n.c(e) || (He.tasks.delete(n), n.f());
  }),
    He.tasks.size !== 0 && He.tick(Zr));
}
function Cs(e) {
  let n;
  return (
    He.tasks.size === 0 && He.tick(Zr),
    {
      promise: new Promise((r) => {
        He.tasks.add((n = { c: e, f: r }));
      }),
      abort() {
        He.tasks.delete(n);
      },
    }
  );
}
function sn(e, n) {
  Xr(() => {
    e.dispatchEvent(new CustomEvent(n));
  });
}
function Es(e) {
  if (e === "float") return "cssFloat";
  if (e === "offset") return "cssOffset";
  if (e.startsWith("--")) return e;
  const n = e.split("-");
  return n.length === 1
    ? n[0]
    : n[0] +
        n
          .slice(1)
          .map((r) => r[0].toUpperCase() + r.slice(1))
          .join("");
}
function ur(e) {
  const n = {},
    r = e.split(";");
  for (const o of r) {
    const [s, l] = o.split(":");
    if (!s || l === void 0) break;
    const c = Es(s.trim());
    n[c] = l.trim();
  }
  return n;
}
const Rs = (e) => e;
function Os(e, n, r, o) {
  var s = (e & us) !== 0,
    l = "both",
    c,
    _ = n.inert,
    f = n.style.overflow,
    d,
    g;
  function t() {
    return Xr(() => (c ??= r()(n, o?.() ?? {}, { direction: l })));
  }
  var i = {
      is_global: s,
      in() {
        ((n.inert = _),
          (d = On(n, t(), g, 1, () => {
            (sn(n, "introend"),
              d?.abort(),
              (d = c = void 0),
              (n.style.overflow = f));
          })));
      },
      out(h) {
        ((n.inert = !0),
          (g = On(n, t(), d, 0, () => {
            (sn(n, "outroend"), h?.());
          })));
      },
      stop: () => {
        (d?.abort(), g?.abort());
      },
    },
    a = Ur;
  if (((a.nodes.t ??= []).push(i), ys)) {
    var u = s;
    if (!u) {
      for (var p = a.parent; p && (p.f & ss) !== 0;)
        for (; (p = p.parent) && (p.f & is) === 0;);
      u = !p || (p.f & as) !== 0;
    }
    u &&
      ls(() => {
        cs(() => i.in());
      });
  }
}
function On(e, n, r, o, s) {
  var l = o === 1;
  if (ds(n)) {
    var c,
      _ = !1;
    return (
      fs(() => {
        if (!_) {
          var h = n({ direction: l ? "in" : "out" });
          c = On(e, h, r, o, s);
        }
      }),
      {
        abort: () => {
          ((_ = !0), c?.abort());
        },
        deactivate: () => c.deactivate(),
        reset: () => c.reset(),
        t: () => c.t(),
      }
    );
  }
  if ((r?.deactivate(), !n?.duration && !n?.delay))
    return (
      sn(e, l ? "introstart" : "outrostart"),
      s(),
      { abort: It, deactivate: It, reset: It, t: () => o }
    );
  const { delay: f = 0, css: d, tick: g, easing: t = Rs } = n;
  var i = [];
  if (l && r === void 0 && (g && g(0, 1), d)) {
    var a = ur(d(0, 1));
    i.push(a, a);
  }
  var u = () => 1 - o,
    p = e.animate(i, { duration: f, fill: "forwards" });
  return (
    (p.onfinish = () => {
      (p.cancel(), sn(e, l ? "introstart" : "outrostart"));
      var h = r?.t() ?? 1 - o;
      r?.abort();
      var m = o - h,
        v = n.duration * Math.abs(m),
        x = [];
      if (v > 0) {
        var k = !1;
        if (d)
          for (
            var C = Math.ceil(v / 16.666666666666668), R = 0;
            R <= C;
            R += 1
          ) {
            var D = h + m * t(R / C),
              b = ur(d(D, 1 - D));
            (x.push(b), (k ||= b.overflow === "hidden"));
          }
        (k && (e.style.overflow = "hidden"),
          (u = () => {
            var w = p.currentTime;
            return h + m * t(w / v);
          }),
          g &&
            Cs(() => {
              if (p.playState !== "running") return !1;
              var w = u();
              return (g(w, 1 - w), !0);
            }));
      }
      ((p = e.animate(x, { duration: v, fill: "forwards" })),
        (p.onfinish = () => {
          ((u = () => o), g?.(o, 1 - o), s());
        }));
    }),
    {
      abort: () => {
        p && (p.cancel(), (p.effect = null), (p.onfinish = It));
      },
      deactivate: () => {
        s = It;
      },
      reset: () => {
        o === 0 && g?.(1, 0);
      },
      t: () => u(),
    }
  );
}
function $r(e) {
  var n,
    r,
    o = "";
  if (typeof e == "string" || typeof e == "number") o += e;
  else if (typeof e == "object")
    if (Array.isArray(e)) {
      var s = e.length;
      for (n = 0; n < s; n++)
        e[n] && (r = $r(e[n])) && (o && (o += " "), (o += r));
    } else for (r in e) e[r] && (o && (o += " "), (o += r));
  return o;
}
function Qr() {
  for (var e, n, r = 0, o = "", s = arguments.length; r < s; r++)
    (e = arguments[r]) && (n = $r(e)) && (o && (o += " "), (o += n));
  return o;
}
function jr(e) {
  return typeof e == "object" ? Qr(e) : (e ?? "");
}
function Ds(e, n, r) {
  var o = e == null ? "" : "" + e;
  return o === "" ? null : o;
}
function dr(e, n = !1) {
  var r = n ? " !important;" : ";",
    o = "";
  for (var s of Object.keys(e)) {
    var l = e[s];
    l != null && l !== "" && (o += " " + s + ": " + l + r);
  }
  return o;
}
function Ns(e, n) {
  if (n) {
    var r = "",
      o,
      s;
    return (
      Array.isArray(n) ? ((o = n[0]), (s = n[1])) : (o = n),
      o && (r += dr(o)),
      s && (r += dr(s, !0)),
      (r = r.trim()),
      r === "" ? null : r
    );
  }
  return String(e);
}
function Yn(e, n, r, o, s, l) {
  var c = e.__className;
  if (ke || c !== r || c === void 0) {
    var _ = Ds(r);
    ((!ke || _ !== e.getAttribute("class")) &&
      (_ == null
        ? e.removeAttribute("class")
        : n
          ? (e.className = _)
          : e.setAttribute("class", _)),
      (e.__className = r));
  }
  return l;
}
function yn(e, n = {}, r, o) {
  for (var s in r) {
    var l = r[s];
    n[s] !== l &&
      (r[s] == null ? e.style.removeProperty(s) : e.style.setProperty(s, l, o));
  }
}
function fr(e, n, r, o) {
  var s = e.__style;
  if (ke || s !== n) {
    var l = Ns(n, o);
    ((!ke || l !== e.getAttribute("style")) &&
      (l == null ? e.removeAttribute("style") : (e.style.cssText = l)),
      (e.__style = n));
  } else
    o &&
      (Array.isArray(o)
        ? (yn(e, r?.[0], o[0]), yn(e, r?.[1], o[1], "important"))
        : yn(e, r, o));
  return o;
}
const Ms = Symbol("is custom element"),
  Ps = Symbol("is html"),
  Ls = gs ? "link" : "LINK";
function Pe(e, n, r, o) {
  var s = Bs(e);
  (ke &&
    ((s[n] = e.getAttribute(n)),
    n === "src" || n === "srcset" || (n === "href" && e.nodeName === Ls))) ||
    (s[n] !== (s[n] = r) &&
      (n === "loading" && (e[_s] = r),
      r == null
        ? e.removeAttribute(n)
        : typeof r != "string" && Jr(e).includes(n)
          ? (e[n] = r)
          : e.setAttribute(n, r)));
}
function Fs(e, n, r) {
  var o = ps,
    s = Ur;
  let l = ke;
  (ke && Mt(!1), ar(null), lr(null));
  try {
    n !== "style" &&
    (Dn.has(e.getAttribute("is") || e.nodeName) ||
    !customElements ||
    customElements.get(e.getAttribute("is") || e.nodeName.toLowerCase())
      ? Jr(e).includes(n)
      : r && typeof r == "object")
      ? (e[n] = r)
      : Pe(e, n, r == null ? r : String(r));
  } finally {
    (ar(o), lr(s), l && Mt(!0));
  }
}
function Bs(e) {
  return (e.__attributes ??= {
    [Ms]: e.nodeName.includes("-"),
    [Ps]: e.namespaceURI === hs,
  });
}
var Dn = new Map();
function Jr(e) {
  var n = e.getAttribute("is") || e.nodeName,
    r = Dn.get(n);
  if (r) return r;
  Dn.set(n, (r = []));
  for (var o, s = e, l = Element.prototype; l !== s;) {
    o = vs(s);
    for (var c in o) o[c].set && r.push(c);
    s = ms(s);
  }
  return r;
}
const Vs = (e, n) => {
    const r = new Array(e.length + n.length);
    for (let o = 0; o < e.length; o++) r[o] = e[o];
    for (let o = 0; o < n.length; o++) r[e.length + o] = n[o];
    return r;
  },
  zs = (e, n) => ({ classGroupId: e, validator: n }),
  Kr = (e = new Map(), n = null, r) => ({
    nextPart: e,
    validators: n,
    classGroupId: r,
  }),
  an = "-",
  pr = [],
  Hs = "arbitrary..",
  Gs = (e) => {
    const n = Xs(e),
      { conflictingClassGroups: r, conflictingClassGroupModifiers: o } = e;
    return {
      getClassGroupId: (c) => {
        if (c.startsWith("[") && c.endsWith("]")) return Us(c);
        const _ = c.split(an),
          f = _[0] === "" && _.length > 1 ? 1 : 0;
        return eo(_, f, n);
      },
      getConflictingClassGroupIds: (c, _) => {
        if (_) {
          const f = o[c],
            d = r[c];
          return f ? (d ? Vs(d, f) : f) : d || pr;
        }
        return r[c] || pr;
      },
    };
  },
  eo = (e, n, r) => {
    if (e.length - n === 0) return r.classGroupId;
    const s = e[n],
      l = r.nextPart.get(s);
    if (l) {
      const d = eo(e, n + 1, l);
      if (d) return d;
    }
    const c = r.validators;
    if (c === null) return;
    const _ = n === 0 ? e.join(an) : e.slice(n).join(an),
      f = c.length;
    for (let d = 0; d < f; d++) {
      const g = c[d];
      if (g.validator(_)) return g.classGroupId;
    }
  },
  Us = (e) =>
    e.slice(1, -1).indexOf(":") === -1
      ? void 0
      : (() => {
          const n = e.slice(1, -1),
            r = n.indexOf(":"),
            o = n.slice(0, r);
          return o ? Hs + o : void 0;
        })(),
  Xs = (e) => {
    const { theme: n, classGroups: r } = e;
    return qs(r, n);
  },
  qs = (e, n) => {
    const r = Kr();
    for (const o in e) {
      const s = e[o];
      Wn(s, r, o, n);
    }
    return r;
  },
  Wn = (e, n, r, o) => {
    const s = e.length;
    for (let l = 0; l < s; l++) {
      const c = e[l];
      Ys(c, n, r, o);
    }
  },
  Ys = (e, n, r, o) => {
    if (typeof e == "string") {
      Ws(e, n, r);
      return;
    }
    if (typeof e == "function") {
      Zs(e, n, r, o);
      return;
    }
    $s(e, n, r, o);
  },
  Ws = (e, n, r) => {
    const o = e === "" ? n : to(n, e);
    o.classGroupId = r;
  },
  Zs = (e, n, r, o) => {
    if (Qs(e)) {
      Wn(e(o), n, r, o);
      return;
    }
    (n.validators === null && (n.validators = []), n.validators.push(zs(r, e)));
  },
  $s = (e, n, r, o) => {
    const s = Object.entries(e),
      l = s.length;
    for (let c = 0; c < l; c++) {
      const [_, f] = s[c];
      Wn(f, to(n, _), r, o);
    }
  },
  to = (e, n) => {
    let r = e;
    const o = n.split(an),
      s = o.length;
    for (let l = 0; l < s; l++) {
      const c = o[l];
      let _ = r.nextPart.get(c);
      (_ || ((_ = Kr()), r.nextPart.set(c, _)), (r = _));
    }
    return r;
  },
  Qs = (e) => "isThemeGetter" in e && e.isThemeGetter === !0,
  js = (e) => {
    if (e < 1) return { get: () => {}, set: () => {} };
    let n = 0,
      r = Object.create(null),
      o = Object.create(null);
    const s = (l, c) => {
      ((r[l] = c), n++, n > e && ((n = 0), (o = r), (r = Object.create(null))));
    };
    return {
      get(l) {
        let c = r[l];
        if (c !== void 0) return c;
        if ((c = o[l]) !== void 0) return (s(l, c), c);
      },
      set(l, c) {
        l in r ? (r[l] = c) : s(l, c);
      },
    };
  },
  Nn = "!",
  _r = ":",
  Js = [],
  mr = (e, n, r, o, s) => ({
    modifiers: e,
    hasImportantModifier: n,
    baseClassName: r,
    maybePostfixModifierPosition: o,
    isExternal: s,
  }),
  Ks = (e) => {
    const { prefix: n, experimentalParseClassName: r } = e;
    let o = (s) => {
      const l = [];
      let c = 0,
        _ = 0,
        f = 0,
        d;
      const g = s.length;
      for (let p = 0; p < g; p++) {
        const h = s[p];
        if (c === 0 && _ === 0) {
          if (h === _r) {
            (l.push(s.slice(f, p)), (f = p + 1));
            continue;
          }
          if (h === "/") {
            d = p;
            continue;
          }
        }
        h === "[" ? c++ : h === "]" ? c-- : h === "(" ? _++ : h === ")" && _--;
      }
      const t = l.length === 0 ? s : s.slice(f);
      let i = t,
        a = !1;
      t.endsWith(Nn)
        ? ((i = t.slice(0, -1)), (a = !0))
        : t.startsWith(Nn) && ((i = t.slice(1)), (a = !0));
      const u = d && d > f ? d - f : void 0;
      return mr(l, a, i, u);
    };
    if (n) {
      const s = n + _r,
        l = o;
      o = (c) =>
        c.startsWith(s) ? l(c.slice(s.length)) : mr(Js, !1, c, void 0, !0);
    }
    if (r) {
      const s = o;
      o = (l) => r({ className: l, parseClassName: s });
    }
    return o;
  },
  ei = (e) => {
    const n = new Map();
    return (
      e.orderSensitiveModifiers.forEach((r, o) => {
        n.set(r, 1e6 + o);
      }),
      (r) => {
        const o = [];
        let s = [];
        for (let l = 0; l < r.length; l++) {
          const c = r[l],
            _ = c[0] === "[",
            f = n.has(c);
          _ || f
            ? (s.length > 0 && (s.sort(), o.push(...s), (s = [])), o.push(c))
            : s.push(c);
        }
        return (s.length > 0 && (s.sort(), o.push(...s)), o);
      }
    );
  },
  ti = (e) => ({
    cache: js(e.cacheSize),
    parseClassName: Ks(e),
    sortModifiers: ei(e),
    ...Gs(e),
  }),
  ni = /\s+/,
  ri = (e, n) => {
    const {
        parseClassName: r,
        getClassGroupId: o,
        getConflictingClassGroupIds: s,
        sortModifiers: l,
      } = n,
      c = [],
      _ = e.trim().split(ni);
    let f = "";
    for (let d = _.length - 1; d >= 0; d -= 1) {
      const g = _[d],
        {
          isExternal: t,
          modifiers: i,
          hasImportantModifier: a,
          baseClassName: u,
          maybePostfixModifierPosition: p,
        } = r(g);
      if (t) {
        f = g + (f.length > 0 ? " " + f : f);
        continue;
      }
      let h = !!p,
        m = o(h ? u.substring(0, p) : u);
      if (!m) {
        if (!h) {
          f = g + (f.length > 0 ? " " + f : f);
          continue;
        }
        if (((m = o(u)), !m)) {
          f = g + (f.length > 0 ? " " + f : f);
          continue;
        }
        h = !1;
      }
      const v = i.length === 0 ? "" : i.length === 1 ? i[0] : l(i).join(":"),
        x = a ? v + Nn : v,
        k = x + m;
      if (c.indexOf(k) > -1) continue;
      c.push(k);
      const C = s(m, h);
      for (let R = 0; R < C.length; ++R) {
        const D = C[R];
        c.push(x + D);
      }
      f = g + (f.length > 0 ? " " + f : f);
    }
    return f;
  },
  oi = (...e) => {
    let n = 0,
      r,
      o,
      s = "";
    for (; n < e.length;)
      (r = e[n++]) && (o = no(r)) && (s && (s += " "), (s += o));
    return s;
  },
  no = (e) => {
    if (typeof e == "string") return e;
    let n,
      r = "";
    for (let o = 0; o < e.length; o++)
      e[o] && (n = no(e[o])) && (r && (r += " "), (r += n));
    return r;
  },
  si = (e, ...n) => {
    let r, o, s, l;
    const c = (f) => {
        const d = n.reduce((g, t) => t(g), e());
        return (
          (r = ti(d)),
          (o = r.cache.get),
          (s = r.cache.set),
          (l = _),
          _(f)
        );
      },
      _ = (f) => {
        const d = o(f);
        if (d) return d;
        const g = ri(f, r);
        return (s(f, g), g);
      };
    return ((l = c), (...f) => l(oi(...f)));
  },
  ii = [],
  le = (e) => {
    const n = (r) => r[e] || ii;
    return ((n.isThemeGetter = !0), n);
  },
  ro = /^\[(?:(\w[\w-]*):)?(.+)\]$/i,
  oo = /^\((?:(\w[\w-]*):)?(.+)\)$/i,
  ai = /^\d+(?:\.\d+)?\/\d+(?:\.\d+)?$/,
  li = /^(\d+(\.\d+)?)?(xs|sm|md|lg|xl)$/,
  ci =
    /\d+(%|px|r?em|[sdl]?v([hwib]|min|max)|pt|pc|in|cm|mm|cap|ch|ex|r?lh|cq(w|h|i|b|min|max))|\b(calc|min|max|clamp)\(.+\)|^0$/,
  ui = /^(rgba?|hsla?|hwb|(ok)?(lab|lch)|color-mix)\(.+\)$/,
  di = /^(inset_)?-?((\d+)?\.?(\d+)[a-z]+|0)_-?((\d+)?\.?(\d+)[a-z]+|0)/,
  fi =
    /^(url|image|image-set|cross-fade|element|(repeating-)?(linear|radial|conic)-gradient)\(.+\)$/,
  $e = (e) => ai.test(e),
  P = (e) => !!e && !Number.isNaN(Number(e)),
  Qe = (e) => !!e && Number.isInteger(Number(e)),
  Tn = (e) => e.endsWith("%") && P(e.slice(0, -1)),
  Be = (e) => li.test(e),
  so = () => !0,
  pi = (e) => ci.test(e) && !ui.test(e),
  Zn = () => !1,
  _i = (e) => di.test(e),
  mi = (e) => fi.test(e),
  hi = (e) => !A(e) && !S(e),
  gi = (e) => et(e, lo, Zn),
  A = (e) => ro.test(e),
  ot = (e) => et(e, co, pi),
  hr = (e) => et(e, ki, P),
  vi = (e) => et(e, fo, so),
  bi = (e) => et(e, uo, Zn),
  gr = (e) => et(e, io, Zn),
  yi = (e) => et(e, ao, mi),
  qt = (e) => et(e, po, _i),
  S = (e) => oo.test(e),
  Et = (e) => mt(e, co),
  Ti = (e) => mt(e, uo),
  vr = (e) => mt(e, io),
  wi = (e) => mt(e, lo),
  xi = (e) => mt(e, ao),
  Yt = (e) => mt(e, po, !0),
  Ai = (e) => mt(e, fo, !0),
  et = (e, n, r) => {
    const o = ro.exec(e);
    return o ? (o[1] ? n(o[1]) : r(o[2])) : !1;
  },
  mt = (e, n, r = !1) => {
    const o = oo.exec(e);
    return o ? (o[1] ? n(o[1]) : r) : !1;
  },
  io = (e) => e === "position" || e === "percentage",
  ao = (e) => e === "image" || e === "url",
  lo = (e) => e === "length" || e === "size" || e === "bg-size",
  co = (e) => e === "length",
  ki = (e) => e === "number",
  uo = (e) => e === "family-name",
  fo = (e) => e === "number" || e === "weight",
  po = (e) => e === "shadow",
  Si = () => {
    const e = le("color"),
      n = le("font"),
      r = le("text"),
      o = le("font-weight"),
      s = le("tracking"),
      l = le("leading"),
      c = le("breakpoint"),
      _ = le("container"),
      f = le("spacing"),
      d = le("radius"),
      g = le("shadow"),
      t = le("inset-shadow"),
      i = le("text-shadow"),
      a = le("drop-shadow"),
      u = le("blur"),
      p = le("perspective"),
      h = le("aspect"),
      m = le("ease"),
      v = le("animate"),
      x = () => [
        "auto",
        "avoid",
        "all",
        "avoid-page",
        "page",
        "left",
        "right",
        "column",
      ],
      k = () => [
        "center",
        "top",
        "bottom",
        "left",
        "right",
        "top-left",
        "left-top",
        "top-right",
        "right-top",
        "bottom-right",
        "right-bottom",
        "bottom-left",
        "left-bottom",
      ],
      C = () => [...k(), S, A],
      R = () => ["auto", "hidden", "clip", "visible", "scroll"],
      D = () => ["auto", "contain", "none"],
      b = () => [S, A, f],
      w = () => [$e, "full", "auto", ...b()],
      J = () => [Qe, "none", "subgrid", S, A],
      W = () => ["auto", { span: ["full", Qe, S, A] }, Qe, S, A],
      se = () => [Qe, "auto", S, A],
      ce = () => ["auto", "min", "max", "fr", S, A],
      te = () => [
        "start",
        "end",
        "center",
        "between",
        "around",
        "evenly",
        "stretch",
        "baseline",
        "center-safe",
        "end-safe",
      ],
      T = () => [
        "start",
        "end",
        "center",
        "stretch",
        "center-safe",
        "end-safe",
      ],
      O = () => ["auto", ...b()],
      z = () => [
        $e,
        "auto",
        "full",
        "dvw",
        "dvh",
        "lvw",
        "lvh",
        "svw",
        "svh",
        "min",
        "max",
        "fit",
        ...b(),
      ],
      ie = () => [
        $e,
        "screen",
        "full",
        "dvw",
        "lvw",
        "svw",
        "min",
        "max",
        "fit",
        ...b(),
      ],
      I = () => [
        $e,
        "screen",
        "full",
        "lh",
        "dvh",
        "lvh",
        "svh",
        "min",
        "max",
        "fit",
        ...b(),
      ],
      y = () => [e, S, A],
      ne = () => [...k(), vr, gr, { position: [S, A] }],
      ue = () => ["no-repeat", { repeat: ["", "x", "y", "space", "round"] }],
      pe = () => ["auto", "cover", "contain", wi, gi, { size: [S, A] }],
      de = () => [Tn, Et, ot],
      G = () => ["", "none", "full", d, S, A],
      F = () => ["", P, Et, ot],
      ae = () => ["solid", "dashed", "dotted", "double"],
      he = () => [
        "normal",
        "multiply",
        "screen",
        "overlay",
        "darken",
        "lighten",
        "color-dodge",
        "color-burn",
        "hard-light",
        "soft-light",
        "difference",
        "exclusion",
        "hue",
        "saturation",
        "color",
        "luminosity",
      ],
      X = () => [P, Tn, vr, gr],
      Ce = () => ["", "none", u, S, A],
      _e = () => ["none", P, S, A],
      ye = () => ["none", P, S, A],
      re = () => [P, S, A],
      fe = () => [$e, "full", ...b()];
    return {
      cacheSize: 500,
      theme: {
        animate: ["spin", "ping", "pulse", "bounce"],
        aspect: ["video"],
        blur: [Be],
        breakpoint: [Be],
        color: [so],
        container: [Be],
        "drop-shadow": [Be],
        ease: ["in", "out", "in-out"],
        font: [hi],
        "font-weight": [
          "thin",
          "extralight",
          "light",
          "normal",
          "medium",
          "semibold",
          "bold",
          "extrabold",
          "black",
        ],
        "inset-shadow": [Be],
        leading: ["none", "tight", "snug", "normal", "relaxed", "loose"],
        perspective: [
          "dramatic",
          "near",
          "normal",
          "midrange",
          "distant",
          "none",
        ],
        radius: [Be],
        shadow: [Be],
        spacing: ["px", P],
        text: [Be],
        "text-shadow": [Be],
        tracking: ["tighter", "tight", "normal", "wide", "wider", "widest"],
      },
      classGroups: {
        aspect: [{ aspect: ["auto", "square", $e, A, S, h] }],
        container: ["container"],
        columns: [{ columns: [P, A, S, _] }],
        "break-after": [{ "break-after": x() }],
        "break-before": [{ "break-before": x() }],
        "break-inside": [
          { "break-inside": ["auto", "avoid", "avoid-page", "avoid-column"] },
        ],
        "box-decoration": [{ "box-decoration": ["slice", "clone"] }],
        box: [{ box: ["border", "content"] }],
        display: [
          "block",
          "inline-block",
          "inline",
          "flex",
          "inline-flex",
          "table",
          "inline-table",
          "table-caption",
          "table-cell",
          "table-column",
          "table-column-group",
          "table-footer-group",
          "table-header-group",
          "table-row-group",
          "table-row",
          "flow-root",
          "grid",
          "inline-grid",
          "contents",
          "list-item",
          "hidden",
        ],
        sr: ["sr-only", "not-sr-only"],
        float: [{ float: ["right", "left", "none", "start", "end"] }],
        clear: [{ clear: ["left", "right", "both", "none", "start", "end"] }],
        isolation: ["isolate", "isolation-auto"],
        "object-fit": [
          { object: ["contain", "cover", "fill", "none", "scale-down"] },
        ],
        "object-position": [{ object: C() }],
        overflow: [{ overflow: R() }],
        "overflow-x": [{ "overflow-x": R() }],
        "overflow-y": [{ "overflow-y": R() }],
        overscroll: [{ overscroll: D() }],
        "overscroll-x": [{ "overscroll-x": D() }],
        "overscroll-y": [{ "overscroll-y": D() }],
        position: ["static", "fixed", "absolute", "relative", "sticky"],
        inset: [{ inset: w() }],
        "inset-x": [{ "inset-x": w() }],
        "inset-y": [{ "inset-y": w() }],
        start: [{ "inset-s": w(), start: w() }],
        end: [{ "inset-e": w(), end: w() }],
        "inset-bs": [{ "inset-bs": w() }],
        "inset-be": [{ "inset-be": w() }],
        top: [{ top: w() }],
        right: [{ right: w() }],
        bottom: [{ bottom: w() }],
        left: [{ left: w() }],
        visibility: ["visible", "invisible", "collapse"],
        z: [{ z: [Qe, "auto", S, A] }],
        basis: [{ basis: [$e, "full", "auto", _, ...b()] }],
        "flex-direction": [
          { flex: ["row", "row-reverse", "col", "col-reverse"] },
        ],
        "flex-wrap": [{ flex: ["nowrap", "wrap", "wrap-reverse"] }],
        flex: [{ flex: [P, $e, "auto", "initial", "none", A] }],
        grow: [{ grow: ["", P, S, A] }],
        shrink: [{ shrink: ["", P, S, A] }],
        order: [{ order: [Qe, "first", "last", "none", S, A] }],
        "grid-cols": [{ "grid-cols": J() }],
        "col-start-end": [{ col: W() }],
        "col-start": [{ "col-start": se() }],
        "col-end": [{ "col-end": se() }],
        "grid-rows": [{ "grid-rows": J() }],
        "row-start-end": [{ row: W() }],
        "row-start": [{ "row-start": se() }],
        "row-end": [{ "row-end": se() }],
        "grid-flow": [
          { "grid-flow": ["row", "col", "dense", "row-dense", "col-dense"] },
        ],
        "auto-cols": [{ "auto-cols": ce() }],
        "auto-rows": [{ "auto-rows": ce() }],
        gap: [{ gap: b() }],
        "gap-x": [{ "gap-x": b() }],
        "gap-y": [{ "gap-y": b() }],
        "justify-content": [{ justify: [...te(), "normal"] }],
        "justify-items": [{ "justify-items": [...T(), "normal"] }],
        "justify-self": [{ "justify-self": ["auto", ...T()] }],
        "align-content": [{ content: ["normal", ...te()] }],
        "align-items": [{ items: [...T(), { baseline: ["", "last"] }] }],
        "align-self": [{ self: ["auto", ...T(), { baseline: ["", "last"] }] }],
        "place-content": [{ "place-content": te() }],
        "place-items": [{ "place-items": [...T(), "baseline"] }],
        "place-self": [{ "place-self": ["auto", ...T()] }],
        p: [{ p: b() }],
        px: [{ px: b() }],
        py: [{ py: b() }],
        ps: [{ ps: b() }],
        pe: [{ pe: b() }],
        pbs: [{ pbs: b() }],
        pbe: [{ pbe: b() }],
        pt: [{ pt: b() }],
        pr: [{ pr: b() }],
        pb: [{ pb: b() }],
        pl: [{ pl: b() }],
        m: [{ m: O() }],
        mx: [{ mx: O() }],
        my: [{ my: O() }],
        ms: [{ ms: O() }],
        me: [{ me: O() }],
        mbs: [{ mbs: O() }],
        mbe: [{ mbe: O() }],
        mt: [{ mt: O() }],
        mr: [{ mr: O() }],
        mb: [{ mb: O() }],
        ml: [{ ml: O() }],
        "space-x": [{ "space-x": b() }],
        "space-x-reverse": ["space-x-reverse"],
        "space-y": [{ "space-y": b() }],
        "space-y-reverse": ["space-y-reverse"],
        size: [{ size: z() }],
        "inline-size": [{ inline: ["auto", ...ie()] }],
        "min-inline-size": [{ "min-inline": ["auto", ...ie()] }],
        "max-inline-size": [{ "max-inline": ["none", ...ie()] }],
        "block-size": [{ block: ["auto", ...I()] }],
        "min-block-size": [{ "min-block": ["auto", ...I()] }],
        "max-block-size": [{ "max-block": ["none", ...I()] }],
        w: [{ w: [_, "screen", ...z()] }],
        "min-w": [{ "min-w": [_, "screen", "none", ...z()] }],
        "max-w": [
          { "max-w": [_, "screen", "none", "prose", { screen: [c] }, ...z()] },
        ],
        h: [{ h: ["screen", "lh", ...z()] }],
        "min-h": [{ "min-h": ["screen", "lh", "none", ...z()] }],
        "max-h": [{ "max-h": ["screen", "lh", ...z()] }],
        "font-size": [{ text: ["base", r, Et, ot] }],
        "font-smoothing": ["antialiased", "subpixel-antialiased"],
        "font-style": ["italic", "not-italic"],
        "font-weight": [{ font: [o, Ai, vi] }],
        "font-stretch": [
          {
            "font-stretch": [
              "ultra-condensed",
              "extra-condensed",
              "condensed",
              "semi-condensed",
              "normal",
              "semi-expanded",
              "expanded",
              "extra-expanded",
              "ultra-expanded",
              Tn,
              A,
            ],
          },
        ],
        "font-family": [{ font: [Ti, bi, n] }],
        "font-features": [{ "font-features": [A] }],
        "fvn-normal": ["normal-nums"],
        "fvn-ordinal": ["ordinal"],
        "fvn-slashed-zero": ["slashed-zero"],
        "fvn-figure": ["lining-nums", "oldstyle-nums"],
        "fvn-spacing": ["proportional-nums", "tabular-nums"],
        "fvn-fraction": ["diagonal-fractions", "stacked-fractions"],
        tracking: [{ tracking: [s, S, A] }],
        "line-clamp": [{ "line-clamp": [P, "none", S, hr] }],
        leading: [{ leading: [l, ...b()] }],
        "list-image": [{ "list-image": ["none", S, A] }],
        "list-style-position": [{ list: ["inside", "outside"] }],
        "list-style-type": [{ list: ["disc", "decimal", "none", S, A] }],
        "text-alignment": [
          { text: ["left", "center", "right", "justify", "start", "end"] },
        ],
        "placeholder-color": [{ placeholder: y() }],
        "text-color": [{ text: y() }],
        "text-decoration": [
          "underline",
          "overline",
          "line-through",
          "no-underline",
        ],
        "text-decoration-style": [{ decoration: [...ae(), "wavy"] }],
        "text-decoration-thickness": [
          { decoration: [P, "from-font", "auto", S, ot] },
        ],
        "text-decoration-color": [{ decoration: y() }],
        "underline-offset": [{ "underline-offset": [P, "auto", S, A] }],
        "text-transform": [
          "uppercase",
          "lowercase",
          "capitalize",
          "normal-case",
        ],
        "text-overflow": ["truncate", "text-ellipsis", "text-clip"],
        "text-wrap": [{ text: ["wrap", "nowrap", "balance", "pretty"] }],
        indent: [{ indent: b() }],
        "vertical-align": [
          {
            align: [
              "baseline",
              "top",
              "middle",
              "bottom",
              "text-top",
              "text-bottom",
              "sub",
              "super",
              S,
              A,
            ],
          },
        ],
        whitespace: [
          {
            whitespace: [
              "normal",
              "nowrap",
              "pre",
              "pre-line",
              "pre-wrap",
              "break-spaces",
            ],
          },
        ],
        break: [{ break: ["normal", "words", "all", "keep"] }],
        wrap: [{ wrap: ["break-word", "anywhere", "normal"] }],
        hyphens: [{ hyphens: ["none", "manual", "auto"] }],
        content: [{ content: ["none", S, A] }],
        "bg-attachment": [{ bg: ["fixed", "local", "scroll"] }],
        "bg-clip": [{ "bg-clip": ["border", "padding", "content", "text"] }],
        "bg-origin": [{ "bg-origin": ["border", "padding", "content"] }],
        "bg-position": [{ bg: ne() }],
        "bg-repeat": [{ bg: ue() }],
        "bg-size": [{ bg: pe() }],
        "bg-image": [
          {
            bg: [
              "none",
              {
                linear: [
                  { to: ["t", "tr", "r", "br", "b", "bl", "l", "tl"] },
                  Qe,
                  S,
                  A,
                ],
                radial: ["", S, A],
                conic: [Qe, S, A],
              },
              xi,
              yi,
            ],
          },
        ],
        "bg-color": [{ bg: y() }],
        "gradient-from-pos": [{ from: de() }],
        "gradient-via-pos": [{ via: de() }],
        "gradient-to-pos": [{ to: de() }],
        "gradient-from": [{ from: y() }],
        "gradient-via": [{ via: y() }],
        "gradient-to": [{ to: y() }],
        rounded: [{ rounded: G() }],
        "rounded-s": [{ "rounded-s": G() }],
        "rounded-e": [{ "rounded-e": G() }],
        "rounded-t": [{ "rounded-t": G() }],
        "rounded-r": [{ "rounded-r": G() }],
        "rounded-b": [{ "rounded-b": G() }],
        "rounded-l": [{ "rounded-l": G() }],
        "rounded-ss": [{ "rounded-ss": G() }],
        "rounded-se": [{ "rounded-se": G() }],
        "rounded-ee": [{ "rounded-ee": G() }],
        "rounded-es": [{ "rounded-es": G() }],
        "rounded-tl": [{ "rounded-tl": G() }],
        "rounded-tr": [{ "rounded-tr": G() }],
        "rounded-br": [{ "rounded-br": G() }],
        "rounded-bl": [{ "rounded-bl": G() }],
        "border-w": [{ border: F() }],
        "border-w-x": [{ "border-x": F() }],
        "border-w-y": [{ "border-y": F() }],
        "border-w-s": [{ "border-s": F() }],
        "border-w-e": [{ "border-e": F() }],
        "border-w-bs": [{ "border-bs": F() }],
        "border-w-be": [{ "border-be": F() }],
        "border-w-t": [{ "border-t": F() }],
        "border-w-r": [{ "border-r": F() }],
        "border-w-b": [{ "border-b": F() }],
        "border-w-l": [{ "border-l": F() }],
        "divide-x": [{ "divide-x": F() }],
        "divide-x-reverse": ["divide-x-reverse"],
        "divide-y": [{ "divide-y": F() }],
        "divide-y-reverse": ["divide-y-reverse"],
        "border-style": [{ border: [...ae(), "hidden", "none"] }],
        "divide-style": [{ divide: [...ae(), "hidden", "none"] }],
        "border-color": [{ border: y() }],
        "border-color-x": [{ "border-x": y() }],
        "border-color-y": [{ "border-y": y() }],
        "border-color-s": [{ "border-s": y() }],
        "border-color-e": [{ "border-e": y() }],
        "border-color-bs": [{ "border-bs": y() }],
        "border-color-be": [{ "border-be": y() }],
        "border-color-t": [{ "border-t": y() }],
        "border-color-r": [{ "border-r": y() }],
        "border-color-b": [{ "border-b": y() }],
        "border-color-l": [{ "border-l": y() }],
        "divide-color": [{ divide: y() }],
        "outline-style": [{ outline: [...ae(), "none", "hidden"] }],
        "outline-offset": [{ "outline-offset": [P, S, A] }],
        "outline-w": [{ outline: ["", P, Et, ot] }],
        "outline-color": [{ outline: y() }],
        shadow: [{ shadow: ["", "none", g, Yt, qt] }],
        "shadow-color": [{ shadow: y() }],
        "inset-shadow": [{ "inset-shadow": ["none", t, Yt, qt] }],
        "inset-shadow-color": [{ "inset-shadow": y() }],
        "ring-w": [{ ring: F() }],
        "ring-w-inset": ["ring-inset"],
        "ring-color": [{ ring: y() }],
        "ring-offset-w": [{ "ring-offset": [P, ot] }],
        "ring-offset-color": [{ "ring-offset": y() }],
        "inset-ring-w": [{ "inset-ring": F() }],
        "inset-ring-color": [{ "inset-ring": y() }],
        "text-shadow": [{ "text-shadow": ["none", i, Yt, qt] }],
        "text-shadow-color": [{ "text-shadow": y() }],
        opacity: [{ opacity: [P, S, A] }],
        "mix-blend": [
          { "mix-blend": [...he(), "plus-darker", "plus-lighter"] },
        ],
        "bg-blend": [{ "bg-blend": he() }],
        "mask-clip": [
          {
            "mask-clip": [
              "border",
              "padding",
              "content",
              "fill",
              "stroke",
              "view",
            ],
          },
          "mask-no-clip",
        ],
        "mask-composite": [
          { mask: ["add", "subtract", "intersect", "exclude"] },
        ],
        "mask-image-linear-pos": [{ "mask-linear": [P] }],
        "mask-image-linear-from-pos": [{ "mask-linear-from": X() }],
        "mask-image-linear-to-pos": [{ "mask-linear-to": X() }],
        "mask-image-linear-from-color": [{ "mask-linear-from": y() }],
        "mask-image-linear-to-color": [{ "mask-linear-to": y() }],
        "mask-image-t-from-pos": [{ "mask-t-from": X() }],
        "mask-image-t-to-pos": [{ "mask-t-to": X() }],
        "mask-image-t-from-color": [{ "mask-t-from": y() }],
        "mask-image-t-to-color": [{ "mask-t-to": y() }],
        "mask-image-r-from-pos": [{ "mask-r-from": X() }],
        "mask-image-r-to-pos": [{ "mask-r-to": X() }],
        "mask-image-r-from-color": [{ "mask-r-from": y() }],
        "mask-image-r-to-color": [{ "mask-r-to": y() }],
        "mask-image-b-from-pos": [{ "mask-b-from": X() }],
        "mask-image-b-to-pos": [{ "mask-b-to": X() }],
        "mask-image-b-from-color": [{ "mask-b-from": y() }],
        "mask-image-b-to-color": [{ "mask-b-to": y() }],
        "mask-image-l-from-pos": [{ "mask-l-from": X() }],
        "mask-image-l-to-pos": [{ "mask-l-to": X() }],
        "mask-image-l-from-color": [{ "mask-l-from": y() }],
        "mask-image-l-to-color": [{ "mask-l-to": y() }],
        "mask-image-x-from-pos": [{ "mask-x-from": X() }],
        "mask-image-x-to-pos": [{ "mask-x-to": X() }],
        "mask-image-x-from-color": [{ "mask-x-from": y() }],
        "mask-image-x-to-color": [{ "mask-x-to": y() }],
        "mask-image-y-from-pos": [{ "mask-y-from": X() }],
        "mask-image-y-to-pos": [{ "mask-y-to": X() }],
        "mask-image-y-from-color": [{ "mask-y-from": y() }],
        "mask-image-y-to-color": [{ "mask-y-to": y() }],
        "mask-image-radial": [{ "mask-radial": [S, A] }],
        "mask-image-radial-from-pos": [{ "mask-radial-from": X() }],
        "mask-image-radial-to-pos": [{ "mask-radial-to": X() }],
        "mask-image-radial-from-color": [{ "mask-radial-from": y() }],
        "mask-image-radial-to-color": [{ "mask-radial-to": y() }],
        "mask-image-radial-shape": [{ "mask-radial": ["circle", "ellipse"] }],
        "mask-image-radial-size": [
          {
            "mask-radial": [
              { closest: ["side", "corner"], farthest: ["side", "corner"] },
            ],
          },
        ],
        "mask-image-radial-pos": [{ "mask-radial-at": k() }],
        "mask-image-conic-pos": [{ "mask-conic": [P] }],
        "mask-image-conic-from-pos": [{ "mask-conic-from": X() }],
        "mask-image-conic-to-pos": [{ "mask-conic-to": X() }],
        "mask-image-conic-from-color": [{ "mask-conic-from": y() }],
        "mask-image-conic-to-color": [{ "mask-conic-to": y() }],
        "mask-mode": [{ mask: ["alpha", "luminance", "match"] }],
        "mask-origin": [
          {
            "mask-origin": [
              "border",
              "padding",
              "content",
              "fill",
              "stroke",
              "view",
            ],
          },
        ],
        "mask-position": [{ mask: ne() }],
        "mask-repeat": [{ mask: ue() }],
        "mask-size": [{ mask: pe() }],
        "mask-type": [{ "mask-type": ["alpha", "luminance"] }],
        "mask-image": [{ mask: ["none", S, A] }],
        filter: [{ filter: ["", "none", S, A] }],
        blur: [{ blur: Ce() }],
        brightness: [{ brightness: [P, S, A] }],
        contrast: [{ contrast: [P, S, A] }],
        "drop-shadow": [{ "drop-shadow": ["", "none", a, Yt, qt] }],
        "drop-shadow-color": [{ "drop-shadow": y() }],
        grayscale: [{ grayscale: ["", P, S, A] }],
        "hue-rotate": [{ "hue-rotate": [P, S, A] }],
        invert: [{ invert: ["", P, S, A] }],
        saturate: [{ saturate: [P, S, A] }],
        sepia: [{ sepia: ["", P, S, A] }],
        "backdrop-filter": [{ "backdrop-filter": ["", "none", S, A] }],
        "backdrop-blur": [{ "backdrop-blur": Ce() }],
        "backdrop-brightness": [{ "backdrop-brightness": [P, S, A] }],
        "backdrop-contrast": [{ "backdrop-contrast": [P, S, A] }],
        "backdrop-grayscale": [{ "backdrop-grayscale": ["", P, S, A] }],
        "backdrop-hue-rotate": [{ "backdrop-hue-rotate": [P, S, A] }],
        "backdrop-invert": [{ "backdrop-invert": ["", P, S, A] }],
        "backdrop-opacity": [{ "backdrop-opacity": [P, S, A] }],
        "backdrop-saturate": [{ "backdrop-saturate": [P, S, A] }],
        "backdrop-sepia": [{ "backdrop-sepia": ["", P, S, A] }],
        "border-collapse": [{ border: ["collapse", "separate"] }],
        "border-spacing": [{ "border-spacing": b() }],
        "border-spacing-x": [{ "border-spacing-x": b() }],
        "border-spacing-y": [{ "border-spacing-y": b() }],
        "table-layout": [{ table: ["auto", "fixed"] }],
        caption: [{ caption: ["top", "bottom"] }],
        transition: [
          {
            transition: [
              "",
              "all",
              "colors",
              "opacity",
              "shadow",
              "transform",
              "none",
              S,
              A,
            ],
          },
        ],
        "transition-behavior": [{ transition: ["normal", "discrete"] }],
        duration: [{ duration: [P, "initial", S, A] }],
        ease: [{ ease: ["linear", "initial", m, S, A] }],
        delay: [{ delay: [P, S, A] }],
        animate: [{ animate: ["none", v, S, A] }],
        backface: [{ backface: ["hidden", "visible"] }],
        perspective: [{ perspective: [p, S, A] }],
        "perspective-origin": [{ "perspective-origin": C() }],
        rotate: [{ rotate: _e() }],
        "rotate-x": [{ "rotate-x": _e() }],
        "rotate-y": [{ "rotate-y": _e() }],
        "rotate-z": [{ "rotate-z": _e() }],
        scale: [{ scale: ye() }],
        "scale-x": [{ "scale-x": ye() }],
        "scale-y": [{ "scale-y": ye() }],
        "scale-z": [{ "scale-z": ye() }],
        "scale-3d": ["scale-3d"],
        skew: [{ skew: re() }],
        "skew-x": [{ "skew-x": re() }],
        "skew-y": [{ "skew-y": re() }],
        transform: [{ transform: [S, A, "", "none", "gpu", "cpu"] }],
        "transform-origin": [{ origin: C() }],
        "transform-style": [{ transform: ["3d", "flat"] }],
        translate: [{ translate: fe() }],
        "translate-x": [{ "translate-x": fe() }],
        "translate-y": [{ "translate-y": fe() }],
        "translate-z": [{ "translate-z": fe() }],
        "translate-none": ["translate-none"],
        accent: [{ accent: y() }],
        appearance: [{ appearance: ["none", "auto"] }],
        "caret-color": [{ caret: y() }],
        "color-scheme": [
          {
            scheme: [
              "normal",
              "dark",
              "light",
              "light-dark",
              "only-dark",
              "only-light",
            ],
          },
        ],
        cursor: [
          {
            cursor: [
              "auto",
              "default",
              "pointer",
              "wait",
              "text",
              "move",
              "help",
              "not-allowed",
              "none",
              "context-menu",
              "progress",
              "cell",
              "crosshair",
              "vertical-text",
              "alias",
              "copy",
              "no-drop",
              "grab",
              "grabbing",
              "all-scroll",
              "col-resize",
              "row-resize",
              "n-resize",
              "e-resize",
              "s-resize",
              "w-resize",
              "ne-resize",
              "nw-resize",
              "se-resize",
              "sw-resize",
              "ew-resize",
              "ns-resize",
              "nesw-resize",
              "nwse-resize",
              "zoom-in",
              "zoom-out",
              S,
              A,
            ],
          },
        ],
        "field-sizing": [{ "field-sizing": ["fixed", "content"] }],
        "pointer-events": [{ "pointer-events": ["auto", "none"] }],
        resize: [{ resize: ["none", "", "y", "x"] }],
        "scroll-behavior": [{ scroll: ["auto", "smooth"] }],
        "scroll-m": [{ "scroll-m": b() }],
        "scroll-mx": [{ "scroll-mx": b() }],
        "scroll-my": [{ "scroll-my": b() }],
        "scroll-ms": [{ "scroll-ms": b() }],
        "scroll-me": [{ "scroll-me": b() }],
        "scroll-mbs": [{ "scroll-mbs": b() }],
        "scroll-mbe": [{ "scroll-mbe": b() }],
        "scroll-mt": [{ "scroll-mt": b() }],
        "scroll-mr": [{ "scroll-mr": b() }],
        "scroll-mb": [{ "scroll-mb": b() }],
        "scroll-ml": [{ "scroll-ml": b() }],
        "scroll-p": [{ "scroll-p": b() }],
        "scroll-px": [{ "scroll-px": b() }],
        "scroll-py": [{ "scroll-py": b() }],
        "scroll-ps": [{ "scroll-ps": b() }],
        "scroll-pe": [{ "scroll-pe": b() }],
        "scroll-pbs": [{ "scroll-pbs": b() }],
        "scroll-pbe": [{ "scroll-pbe": b() }],
        "scroll-pt": [{ "scroll-pt": b() }],
        "scroll-pr": [{ "scroll-pr": b() }],
        "scroll-pb": [{ "scroll-pb": b() }],
        "scroll-pl": [{ "scroll-pl": b() }],
        "snap-align": [{ snap: ["start", "end", "center", "align-none"] }],
        "snap-stop": [{ snap: ["normal", "always"] }],
        "snap-type": [{ snap: ["none", "x", "y", "both"] }],
        "snap-strictness": [{ snap: ["mandatory", "proximity"] }],
        touch: [{ touch: ["auto", "none", "manipulation"] }],
        "touch-x": [{ "touch-pan": ["x", "left", "right"] }],
        "touch-y": [{ "touch-pan": ["y", "up", "down"] }],
        "touch-pz": ["touch-pinch-zoom"],
        select: [{ select: ["none", "text", "all", "auto"] }],
        "will-change": [
          { "will-change": ["auto", "scroll", "contents", "transform", S, A] },
        ],
        fill: [{ fill: ["none", ...y()] }],
        "stroke-w": [{ stroke: [P, Et, ot, hr] }],
        stroke: [{ stroke: ["none", ...y()] }],
        "forced-color-adjust": [{ "forced-color-adjust": ["auto", "none"] }],
      },
      conflictingClassGroups: {
        overflow: ["overflow-x", "overflow-y"],
        overscroll: ["overscroll-x", "overscroll-y"],
        inset: [
          "inset-x",
          "inset-y",
          "inset-bs",
          "inset-be",
          "start",
          "end",
          "top",
          "right",
          "bottom",
          "left",
        ],
        "inset-x": ["right", "left"],
        "inset-y": ["top", "bottom"],
        flex: ["basis", "grow", "shrink"],
        gap: ["gap-x", "gap-y"],
        p: ["px", "py", "ps", "pe", "pbs", "pbe", "pt", "pr", "pb", "pl"],
        px: ["pr", "pl"],
        py: ["pt", "pb"],
        m: ["mx", "my", "ms", "me", "mbs", "mbe", "mt", "mr", "mb", "ml"],
        mx: ["mr", "ml"],
        my: ["mt", "mb"],
        size: ["w", "h"],
        "font-size": ["leading"],
        "fvn-normal": [
          "fvn-ordinal",
          "fvn-slashed-zero",
          "fvn-figure",
          "fvn-spacing",
          "fvn-fraction",
        ],
        "fvn-ordinal": ["fvn-normal"],
        "fvn-slashed-zero": ["fvn-normal"],
        "fvn-figure": ["fvn-normal"],
        "fvn-spacing": ["fvn-normal"],
        "fvn-fraction": ["fvn-normal"],
        "line-clamp": ["display", "overflow"],
        rounded: [
          "rounded-s",
          "rounded-e",
          "rounded-t",
          "rounded-r",
          "rounded-b",
          "rounded-l",
          "rounded-ss",
          "rounded-se",
          "rounded-ee",
          "rounded-es",
          "rounded-tl",
          "rounded-tr",
          "rounded-br",
          "rounded-bl",
        ],
        "rounded-s": ["rounded-ss", "rounded-es"],
        "rounded-e": ["rounded-se", "rounded-ee"],
        "rounded-t": ["rounded-tl", "rounded-tr"],
        "rounded-r": ["rounded-tr", "rounded-br"],
        "rounded-b": ["rounded-br", "rounded-bl"],
        "rounded-l": ["rounded-tl", "rounded-bl"],
        "border-spacing": ["border-spacing-x", "border-spacing-y"],
        "border-w": [
          "border-w-x",
          "border-w-y",
          "border-w-s",
          "border-w-e",
          "border-w-bs",
          "border-w-be",
          "border-w-t",
          "border-w-r",
          "border-w-b",
          "border-w-l",
        ],
        "border-w-x": ["border-w-r", "border-w-l"],
        "border-w-y": ["border-w-t", "border-w-b"],
        "border-color": [
          "border-color-x",
          "border-color-y",
          "border-color-s",
          "border-color-e",
          "border-color-bs",
          "border-color-be",
          "border-color-t",
          "border-color-r",
          "border-color-b",
          "border-color-l",
        ],
        "border-color-x": ["border-color-r", "border-color-l"],
        "border-color-y": ["border-color-t", "border-color-b"],
        translate: ["translate-x", "translate-y", "translate-none"],
        "translate-none": [
          "translate",
          "translate-x",
          "translate-y",
          "translate-z",
        ],
        "scroll-m": [
          "scroll-mx",
          "scroll-my",
          "scroll-ms",
          "scroll-me",
          "scroll-mbs",
          "scroll-mbe",
          "scroll-mt",
          "scroll-mr",
          "scroll-mb",
          "scroll-ml",
        ],
        "scroll-mx": ["scroll-mr", "scroll-ml"],
        "scroll-my": ["scroll-mt", "scroll-mb"],
        "scroll-p": [
          "scroll-px",
          "scroll-py",
          "scroll-ps",
          "scroll-pe",
          "scroll-pbs",
          "scroll-pbe",
          "scroll-pt",
          "scroll-pr",
          "scroll-pb",
          "scroll-pl",
        ],
        "scroll-px": ["scroll-pr", "scroll-pl"],
        "scroll-py": ["scroll-pt", "scroll-pb"],
        touch: ["touch-x", "touch-y", "touch-pz"],
        "touch-x": ["touch"],
        "touch-y": ["touch"],
        "touch-pz": ["touch"],
      },
      conflictingClassGroupModifiers: { "font-size": ["leading"] },
      orderSensitiveModifiers: [
        "*",
        "**",
        "after",
        "backdrop",
        "before",
        "details-content",
        "file",
        "first-letter",
        "first-line",
        "marker",
        "placeholder",
        "selection",
      ],
    };
  },
  Ii = si(Si);
function _o(...e) {
  return Ii(Qr(e));
}
const Ue = typeof window < "u",
  en = Ue ? window : null,
  Bt = Ue ? document : null,
  ee = { OBJECT: 0, ATTRIBUTE: 1, CSS: 2, TRANSFORM: 3, CSS_VAR: 4 },
  B = { NUMBER: 0, UNIT: 1, COLOR: 2, COMPLEX: 3 },
  Ie = { NONE: 0, AUTO: 1, FORCE: 2 },
  be = { replace: 0, none: 1, blend: 2 },
  br = Symbol(),
  un = Symbol(),
  mo = Symbol(),
  dn = Symbol(),
  Ci = Symbol(),
  M = 1e-11,
  Mn = 1e12,
  Se = 1e3,
  Pn = 240,
  pt = "",
  Ei = "var(",
  ho = (() => {
    const e = new Map();
    return (
      e.set("x", "translateX"),
      e.set("y", "translateY"),
      e.set("z", "translateZ"),
      e
    );
  })(),
  go = [
    "translateX",
    "translateY",
    "translateZ",
    "rotate",
    "rotateX",
    "rotateY",
    "rotateZ",
    "scale",
    "scaleX",
    "scaleY",
    "scaleZ",
    "skew",
    "skewX",
    "skewY",
    "matrix",
    "matrix3d",
    "perspective",
  ],
  vo = go.reduce((e, n) => ({ ...e, [n]: n + "(" }), {}),
  Ae = () => {},
  Ri = /\)\s*[-.\d]/,
  Oi = /(^#([\da-f]{3}){1,2}$)|(^#([\da-f]{4}){1,2}$)/i,
  Di = /rgb\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*\)/i,
  Ni = /rgba\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*,\s*(-?\d+|-?\d*.\d+)\s*\)/i,
  Mi =
    /hsl\(\s*(-?\d+|-?\d*.\d+)\s*,\s*(-?\d+|-?\d*.\d+)%\s*,\s*(-?\d+|-?\d*.\d+)%\s*\)/i,
  Pi =
    /hsla\(\s*(-?\d+|-?\d*.\d+)\s*,\s*(-?\d+|-?\d*.\d+)%\s*,\s*(-?\d+|-?\d*.\d+)%\s*,\s*(-?\d+|-?\d*.\d+)\s*\)/i,
  yr = /[-+]?\d*\.?\d+(?:e[-+]?\d)?/gi,
  Li = /^([-+]?\d*\.?\d+(?:e[-+]?\d+)?)([a-z]+|%)$/i,
  Fi = /([a-z])([A-Z])/g,
  Bi = /(\w+)(\([^)]+\)+)/g,
  Vi = /(\*=|\+=|-=)/,
  zi = /var\(\s*(--[\w-]+)(?:\s*,\s*([^)]+))?\s*\)/;
const ln = {
    id: null,
    keyframes: null,
    playbackEase: null,
    playbackRate: 1,
    frameRate: Pn,
    loop: 0,
    reversed: !1,
    alternate: !1,
    autoplay: !0,
    persist: !1,
    duration: Se,
    delay: 0,
    loopDelay: 0,
    ease: "out(2)",
    composition: be.replace,
    modifier: (e) => e,
    onBegin: Ae,
    onBeforeUpdate: Ae,
    onUpdate: Ae,
    onLoop: Ae,
    onPause: Ae,
    onComplete: Ae,
    onRender: Ae,
  },
  Hi = { root: Bt },
  Y = { defaults: ln, precision: 4, timeScale: 1, tickThreshold: 200 },
  Wt = Ue && en.AnimeJSDevTools,
  bo = { version: "4.3.6", engine: null };
Ue && (en.AnimeJS || (en.AnimeJS = []), en.AnimeJS.push(bo));
const yo = (e) => e.replace(Fi, "$1-$2").toLowerCase(),
  Ge = (e, n) => e.indexOf(n) === 0,
  At = Date.now,
  kt = Array.isArray,
  Lt = (e) => e && e.constructor === Object,
  $n = (e) => typeof e == "number" && !isNaN(e),
  St = (e) => typeof e == "string",
  _t = (e) => typeof e == "function",
  L = (e) => typeof e > "u",
  yt = (e) => L(e) || e === null,
  To = (e) => Ue && e instanceof SVGElement,
  wo = (e) => Oi.test(e),
  xo = (e) => Ge(e, "rgb"),
  Ao = (e) => Ge(e, "hsl"),
  Gi = (e) =>
    wo(e) || ((xo(e) || Ao(e)) && (e[e.length - 1] === ")" || !Ri.test(e))),
  tn = (e) => !Y.defaults.hasOwnProperty(e),
  Ui = ["opacity", "rotate", "overflow", "color"],
  Xi = (e, n) => {
    if (Ui.includes(n)) return !1;
    if (e.getAttribute(n) || n in e) {
      if (n === "scale") {
        const r = e.parentNode;
        return r && r.tagName === "filter";
      }
      return !0;
    }
  },
  ct = Math.pow,
  at = Math.sqrt,
  ko = Math.sin,
  So = Math.cos,
  qi = Math.abs,
  Zt = Math.exp,
  Yi = Math.floor,
  Wi = Math.asin,
  ze = Math.PI,
  Tr = Math.round,
  V = (e, n, r) => (e < n ? n : e > r ? r : e),
  wr = {},
  $ = (e, n) => {
    if (n < 0) return e;
    if (!n) return Tr(e);
    let r = wr[n];
    return (r || (r = wr[n] = 10 ** n), Tr(e * r) / r);
  },
  st = (e, n, r) => e + (n - e) * r,
  fn = (e) => (e === 1 / 0 ? Mn : e === -1 / 0 ? -Mn : e),
  Tt = (e) => (e <= M ? M : fn($(e, 11))),
  ve = (e) => (kt(e) ? [...e] : e),
  Io = (e, n) => {
    const r = { ...e };
    for (let o in n) {
      const s = e[o];
      r[o] = L(s) ? n[o] : s;
    }
    return r;
  },
  Q = (e, n, r, o = "_prev", s = "_next") => {
    let l = e._head,
      c = s;
    for (r && ((l = e._tail), (c = o)); l;) {
      const _ = l[c];
      (n(l), (l = _));
    }
  },
  dt = (e, n, r = "_prev", o = "_next") => {
    const s = n[r],
      l = n[o];
    (s ? (s[o] = l) : (e._head = l),
      l ? (l[r] = s) : (e._tail = s),
      (n[r] = null),
      (n[o] = null));
  },
  ft = (e, n, r, o = "_prev", s = "_next") => {
    let l = e._tail;
    for (; l && r && r(l, n);) l = l[o];
    const c = l ? l[s] : e._head;
    (l ? (l[s] = n) : (e._head = n),
      c ? (c[o] = n) : (e._tail = n),
      (n[o] = l),
      (n[s] = c));
  };
const Zi = (e, n, r) => {
  const o = e.style.transform;
  let s;
  if (o) {
    const l = e[dn];
    let c;
    for (; (c = Bi.exec(o));) {
      const _ = c[1],
        f = c[2].slice(1, -1);
      ((l[_] = f), _ === n && ((s = f), r && (r[n] = f)));
    }
  }
  return o && !L(s)
    ? s
    : Ge(n, "scale")
      ? "1"
      : Ge(n, "rotate") || Ge(n, "skew")
        ? "0deg"
        : "0px";
};
const $i = (e) => {
    const n = Di.exec(e) || Ni.exec(e),
      r = L(n[4]) ? 1 : +n[4];
    return [+n[1], +n[2], +n[3], r];
  },
  Qi = (e) => {
    const n = e.length,
      r = n === 4 || n === 5;
    return [
      +("0x" + e[1] + e[r ? 1 : 2]),
      +("0x" + e[r ? 2 : 3] + e[r ? 2 : 4]),
      +("0x" + e[r ? 3 : 5] + e[r ? 3 : 6]),
      n === 5 || n === 9
        ? +(+("0x" + e[r ? 4 : 7] + e[r ? 4 : 8]) / 255).toFixed(3)
        : 1,
    ];
  },
  wn = (e, n, r) => (
    r < 0 && (r += 1),
    r > 1 && (r -= 1),
    r < 1 / 6
      ? e + (n - e) * 6 * r
      : r < 1 / 2
        ? n
        : r < 2 / 3
          ? e + (n - e) * (2 / 3 - r) * 6
          : e
  ),
  ji = (e) => {
    const n = Mi.exec(e) || Pi.exec(e),
      r = +n[1] / 360,
      o = +n[2] / 100,
      s = +n[3] / 100,
      l = L(n[4]) ? 1 : +n[4];
    let c, _, f;
    if (o === 0) c = _ = f = s;
    else {
      const d = s < 0.5 ? s * (1 + o) : s + o - s * o,
        g = 2 * s - d;
      ((c = $(wn(g, d, r + 1 / 3) * 255, 0)),
        (_ = $(wn(g, d, r) * 255, 0)),
        (f = $(wn(g, d, r - 1 / 3) * 255, 0)));
    }
    return [c, _, f, l];
  },
  Ji = (e) => (xo(e) ? $i(e) : wo(e) ? Qi(e) : Ao(e) ? ji(e) : [0, 0, 0, 1]);
const H = (e, n) => (L(e) ? n : e),
  Ve = (e, n, r, o, s) => {
    let l;
    if (_t(e))
      l = () => {
        const c = e(n, r, o);
        return isNaN(+c) ? c || 0 : +c;
      };
    else if (St(e) && Ge(e, Ei))
      l = () => {
        const c = e.match(zi),
          _ = c[1],
          f = c[2];
        let d = getComputedStyle(n)?.getPropertyValue(_);
        return ((!d || d.trim() === pt) && f && (d = f.trim()), d || 0);
      };
    else return e;
    return (s && (s.func = l), l());
  },
  Co = (e, n) =>
    e[un]
      ? e[mo] && Xi(e, n)
        ? ee.ATTRIBUTE
        : go.includes(n) || ho.get(n)
          ? ee.TRANSFORM
          : Ge(n, "--")
            ? ee.CSS_VAR
            : n in e.style
              ? ee.CSS
              : n in e
                ? ee.OBJECT
                : ee.ATTRIBUTE
      : ee.OBJECT,
  xr = (e, n, r) => {
    const o = e.style[n];
    o && r && (r[n] = o);
    const s = o || getComputedStyle(e[Ci] || e).getPropertyValue(n);
    return s === "auto" ? "0" : s;
  },
  Rt = (e, n, r, o) => {
    const s = L(r) ? Co(e, n) : r;
    return s === ee.OBJECT
      ? e[n] || 0
      : s === ee.ATTRIBUTE
        ? e.getAttribute(n)
        : s === ee.TRANSFORM
          ? Zi(e, n, o)
          : s === ee.CSS_VAR
            ? xr(e, n, o).trimStart()
            : xr(e, n, o);
  },
  nn = (e, n, r) => (r === "-" ? e - n : r === "+" ? e + n : e * n),
  Qn = () => ({ t: B.NUMBER, n: 0, u: null, o: null, d: null, s: null }),
  Ne = (e, n) => {
    if (
      ((n.t = B.NUMBER),
      (n.n = 0),
      (n.u = null),
      (n.o = null),
      (n.d = null),
      (n.s = null),
      !e)
    )
      return n;
    const r = +e;
    if (isNaN(r)) {
      let o = e;
      o[1] === "=" && ((n.o = o[0]), (o = o.slice(2)));
      const s = o.includes(" ") ? !1 : Li.exec(o);
      if (s) return ((n.t = B.UNIT), (n.n = +s[1]), (n.u = s[2]), n);
      if (n.o) return ((n.n = +o), n);
      if (Gi(o)) return ((n.t = B.COLOR), (n.d = Ji(o)), n);
      {
        const l = o.match(yr);
        return (
          (n.t = B.COMPLEX),
          (n.d = l ? l.map(Number) : []),
          (n.s = o.split(yr) || []),
          n
        );
      }
    } else return ((n.n = r), n);
  },
  Ar = (e, n) => (
    (n.t = e._valueType),
    (n.n = e._toNumber),
    (n.u = e._unit),
    (n.o = null),
    (n.d = ve(e._toNumbers)),
    (n.s = ve(e._strings)),
    n
  ),
  it = Qn();
const rn = (e, n, r, o, s) => {
    const l = e.parent,
      c = e.duration,
      _ = e.completed,
      f = e.iterationDuration,
      d = e.iterationCount,
      g = e._currentIteration,
      t = e._loopDelay,
      i = e._reversed,
      a = e._alternate,
      u = e._hasChildren,
      p = e._delay,
      h = e._currentTime,
      m = p + f,
      v = n - p,
      x = V(h, -p, c),
      k = V(v, -p, c),
      C = v - h,
      R = k > 0,
      D = k >= c,
      b = c <= M,
      w = s === Ie.FORCE;
    let J = 0,
      W = v,
      se = 0;
    if (d > 1) {
      const z = ~~(k / (f + (D ? 0 : t)));
      ((e._currentIteration = V(z, 0, d)),
        D && e._currentIteration--,
        (J = e._currentIteration % 2),
        (W = k % (f + t) || 0));
    }
    const ce = i ^ (a && J),
      te = e._ease;
    let T = D ? (ce ? 0 : c) : ce ? f - W : W;
    te && (T = f * te(T / f) || 0);
    const O = (l ? l.backwards : v < h) ? !ce : !!ce;
    if (
      ((e._currentTime = v),
      (e._iterationTime = T),
      (e.backwards = O),
      R && !e.began
        ? ((e.began = !0), !r && !(l && (O || !l.began)) && e.onBegin(e))
        : v <= 0 && (e.began = !1),
      !r && !u && R && e._currentIteration !== g && e.onLoop(e),
      w ||
        (s === Ie.AUTO &&
          ((n >= p && n <= m) || (n <= p && x > p) || (n >= m && x !== c))) ||
        (T >= m && x !== c) ||
        (T <= p && x > 0) ||
        (n <= x && x === c && _) ||
        (D && !_ && b))
    ) {
      if ((R && (e.computeDeltaTime(x), r || e.onBeforeUpdate(e)), !u)) {
        const z = w || (O ? C * -1 : C) >= Y.tickThreshold,
          ie = e._offset + (l ? l._offset : 0) + p + T;
        let I = e._head,
          y,
          ne,
          ue,
          pe,
          de = 0;
        for (; I;) {
          const G = I._composition,
            F = I._currentTime,
            ae = I._changeDuration,
            he = I._absoluteStartTime + I._changeDuration,
            X = I._nextRep,
            Ce = I._prevRep,
            _e = G !== be.none;
          if (
            (z ||
              ((F !== ae || ie <= he + (X ? X._delay : 0)) &&
                (F !== 0 || ie >= I._absoluteStartTime))) &&
            (!_e ||
              (!I._isOverridden &&
                (!I._isOverlapped || ie <= he) &&
                (!X || X._isOverridden || ie <= X._absoluteStartTime) &&
                (!Ce ||
                  Ce._isOverridden ||
                  ie >= Ce._absoluteStartTime + Ce._changeDuration + I._delay)))
          ) {
            const ye = (I._currentTime = V(T - I._startTime, 0, ae)),
              re = I._ease(ye / I._updateDuration),
              fe = I._modifier,
              De = I._valueType,
              Ee = I._tweenType,
              Re = Ee === ee.OBJECT,
              Te = De === B.NUMBER,
              Xe = (Te && Re) || re === 0 || re === 1 ? -1 : Y.precision;
            let we, qe;
            if (Te) we = qe = fe($(st(I._fromNumber, I._toNumber, re), Xe));
            else if (De === B.UNIT)
              ((qe = fe($(st(I._fromNumber, I._toNumber, re), Xe))),
                (we = `${qe}${I._unit}`));
            else if (De === B.COLOR) {
              const K = I._fromNumbers,
                Fe = I._toNumbers,
                Ye = $(V(fe(st(K[0], Fe[0], re)), 0, 255), 0),
                tt = $(V(fe(st(K[1], Fe[1], re)), 0, 255), 0),
                ht = $(V(fe(st(K[2], Fe[2], re)), 0, 255), 0),
                gt = V(fe($(st(K[3], Fe[3], re), Xe)), 0, 1);
              if (((we = `rgba(${Ye},${tt},${ht},${gt})`), _e)) {
                const We = I._numbers;
                ((We[0] = Ye), (We[1] = tt), (We[2] = ht), (We[3] = gt));
              }
            } else if (De === B.COMPLEX) {
              we = I._strings[0];
              for (let K = 0, Fe = I._toNumbers.length; K < Fe; K++) {
                const Ye = fe(
                    $(st(I._fromNumbers[K], I._toNumbers[K], re), Xe),
                  ),
                  tt = I._strings[K + 1];
                ((we += `${tt ? Ye + tt : Ye}`), _e && (I._numbers[K] = Ye));
              }
            }
            if ((_e && (I._number = qe), !o && G !== be.blend)) {
              const K = I.property;
              ((y = I.target),
                Re
                  ? (y[K] = we)
                  : Ee === ee.ATTRIBUTE
                    ? y.setAttribute(K, we)
                    : ((ne = y.style),
                      Ee === ee.TRANSFORM
                        ? (y !== ue && ((ue = y), (pe = y[dn])),
                          (pe[K] = we),
                          (de = 1))
                        : Ee === ee.CSS
                          ? (ne[K] = we)
                          : Ee === ee.CSS_VAR && ne.setProperty(K, we)),
                R && (se = 1));
            } else I._value = we;
          }
          if (de && I._renderTransforms) {
            let ye = pt;
            for (let re in pe) ye += `${vo[re]}${pe[re]}) `;
            ((ne.transform = ye), (de = 0));
          }
          I = I._next;
        }
        !r && se && e.onRender(e);
      }
      !r && R && e.onUpdate(e);
    }
    return (
      l && b
        ? !r &&
          ((l.began && !O && v > 0 && !_) || (O && v <= M && _)) &&
          (e.onComplete(e), (e.completed = !O))
        : R && D
          ? d === 1 / 0
            ? (e._startTime += e.duration)
            : e._currentIteration >= d - 1 &&
              ((e.paused = !0),
              !_ &&
                !u &&
                ((e.completed = !0),
                !r &&
                  !(l && (O || !l.began)) &&
                  (e.onComplete(e), e._resolve(e))))
          : (e.completed = !1),
      se
    );
  },
  ut = (e, n, r, o, s) => {
    const l = e._currentIteration;
    if ((rn(e, n, r, o, s), e._hasChildren)) {
      const c = e,
        _ = c.backwards,
        f = o ? n : c._iterationTime,
        d = At();
      let g = 0,
        t = !0;
      if (!o && c._currentIteration !== l) {
        const i = c.iterationDuration;
        (Q(c, (a) => {
          if (!_)
            (!a.completed &&
              !a.backwards &&
              a._currentTime < a.iterationDuration &&
              rn(a, i, r, 1, Ie.FORCE),
              (a.began = !1),
              (a.completed = !1));
          else {
            const u = a.duration,
              p = a._offset + a._delay,
              h = p + u;
            !r && u <= M && (!p || h === i) && a.onComplete(a);
          }
        }),
          r || c.onLoop(c));
      }
      (Q(
        c,
        (i) => {
          const a = $((f - i._offset) * i._speed, 12),
            u = i._fps < c._fps ? i.requestTick(d) : s;
          ((g += rn(i, a, r, o, u)), !i.completed && t && (t = !1));
        },
        _,
      ),
        !r && g && c.onRender(c),
        (t || _) &&
          c._currentTime >= c.duration &&
          ((c.paused = !0),
          c.completed ||
            ((c.completed = !0), r || (c.onComplete(c), c._resolve(c)))));
    }
  };
const kr = {},
  Eo = (e, n, r) => {
    if (r === ee.TRANSFORM) {
      const o = ho.get(e);
      return o || e;
    } else if (r === ee.CSS || (r === ee.ATTRIBUTE && To(n) && e in n.style)) {
      const o = kr[e];
      if (o) return o;
      {
        const s = e && yo(e);
        return ((kr[e] = s), s);
      }
    } else return e;
  },
  jn = (e) => {
    if (e._hasChildren) Q(e, jn, !0);
    else {
      const n = e;
      (n.pause(),
        Q(n, (r) => {
          const o = r.property,
            s = r.target;
          if (s[un]) {
            const l = s.style,
              c = r._inlineValue,
              _ = yt(c) || c === pt;
            if (r._tweenType === ee.TRANSFORM) {
              const f = s[dn];
              if ((_ ? delete f[o] : (f[o] = c), r._renderTransforms))
                if (!Object.keys(f).length) l.removeProperty("transform");
                else {
                  let d = pt;
                  for (let g in f) d += vo[g] + f[g] + ") ";
                  l.transform = d;
                }
            } else _ ? l.removeProperty(yo(o)) : (l[o] = c);
            n._tail === r &&
              n.targets.forEach((f) => {
                f.getAttribute &&
                  f.getAttribute("style") === pt &&
                  f.removeAttribute("style");
              });
          }
        }));
    }
    return e;
  };
class Ro {
  constructor(n = 0) {
    ((this.deltaTime = 0),
      (this._currentTime = n),
      (this._lastTickTime = n),
      (this._startTime = n),
      (this._lastTime = n),
      (this._scheduledTime = 0),
      (this._frameDuration = Se / Pn),
      (this._fps = Pn),
      (this._speed = 1),
      (this._hasChildren = !1),
      (this._head = null),
      (this._tail = null));
  }
  get fps() {
    return this._fps;
  }
  set fps(n) {
    const r = this._frameDuration,
      o = +n,
      s = o < M ? M : o,
      l = Se / s;
    (s > ln.frameRate && (ln.frameRate = s),
      (this._fps = s),
      (this._frameDuration = l),
      (this._scheduledTime += l - r));
  }
  get speed() {
    return this._speed;
  }
  set speed(n) {
    const r = +n;
    this._speed = r < M ? M : r;
  }
  requestTick(n) {
    const r = this._scheduledTime;
    if (((this._lastTickTime = n), n < r)) return Ie.NONE;
    const o = this._frameDuration,
      s = n - r;
    return ((this._scheduledTime += s < o ? o : s), Ie.AUTO);
  }
  computeDeltaTime(n) {
    const r = n - this._lastTime;
    return ((this.deltaTime = r), (this._lastTime = n), r);
  }
}
const wt = { animation: null, update: Ae },
  Ki = (e) => {
    let n = wt.animation;
    return (
      n ||
        ((n = {
          duration: M,
          computeDeltaTime: Ae,
          _offset: 0,
          _delay: 0,
          _head: null,
          _tail: null,
        }),
        (wt.animation = n),
        (wt.update = () => {
          (e.forEach((r) => {
            for (let o in r) {
              const s = r[o],
                l = s._head;
              if (l) {
                const c = l._valueType,
                  _ =
                    c === B.COMPLEX || c === B.COLOR
                      ? ve(l._fromNumbers)
                      : null;
                let f = l._fromNumber,
                  d = s._tail;
                for (; d && d !== l;) {
                  if (_)
                    for (let g = 0, t = d._numbers.length; g < t; g++)
                      _[g] += d._numbers[g];
                  else f += d._number;
                  d = d._prevAdd;
                }
                ((l._toNumber = f), (l._toNumbers = _));
              }
            }
          }),
            rn(n, 1, 1, 0, Ie.FORCE));
        })),
      n
    );
  };
const Oo = Ue ? requestAnimationFrame : setImmediate,
  ea = Ue ? cancelAnimationFrame : clearImmediate;
class ta extends Ro {
  constructor(n) {
    (super(n),
      (this.useDefaultMainLoop = !0),
      (this.pauseOnDocumentHidden = !0),
      (this.defaults = ln),
      (this.paused = !0),
      (this.reqId = 0));
  }
  update() {
    const n = (this._currentTime = At());
    if (this.requestTick(n)) {
      this.computeDeltaTime(n);
      const r = this._speed,
        o = this._fps;
      let s = this._head;
      for (; s;) {
        const l = s._next;
        (s.paused
          ? (dt(this, s),
            (this._hasChildren = !!this._tail),
            (s._running = !1),
            s.completed && !s._cancelled && s.cancel())
          : ut(
              s,
              (n - s._startTime) * s._speed * r,
              0,
              0,
              s._fps < o ? s.requestTick(n) : Ie.AUTO,
            ),
          (s = l));
      }
      wt.update();
    }
  }
  wake() {
    return (
      this.useDefaultMainLoop &&
        !this.reqId &&
        (this.requestTick(At()), (this.reqId = Oo(Do))),
      this
    );
  }
  pause() {
    if (this.reqId) return ((this.paused = !0), na());
  }
  resume() {
    if (this.paused)
      return ((this.paused = !1), Q(this, (n) => n.resetTime()), this.wake());
  }
  get speed() {
    return this._speed * (Y.timeScale === 1 ? 1 : Se);
  }
  set speed(n) {
    ((this._speed = n * Y.timeScale), Q(this, (r) => (r.speed = r._speed)));
  }
  get timeUnit() {
    return Y.timeScale === 1 ? "ms" : "s";
  }
  set timeUnit(n) {
    const o = n === "s",
      s = o ? 0.001 : 1;
    if (Y.timeScale !== s) {
      ((Y.timeScale = s), (Y.tickThreshold = 200 * s));
      const l = o ? 0.001 : Se;
      ((this.defaults.duration *= l), (this._speed *= l));
    }
  }
  get precision() {
    return Y.precision;
  }
  set precision(n) {
    Y.precision = n;
  }
}
const me = (() => {
    const e = new ta(At());
    return (
      Ue &&
        ((bo.engine = e),
        Bt.addEventListener("visibilitychange", () => {
          e.pauseOnDocumentHidden && (Bt.hidden ? e.pause() : e.resume());
        })),
      e
    );
  })(),
  Do = () => {
    me._head ? ((me.reqId = Oo(Do)), me.update()) : (me.reqId = 0);
  },
  na = () => (ea(me.reqId), (me.reqId = 0), me);
const cn = { _rep: new WeakMap(), _add: new Map() },
  Jn = (e, n, r = "_rep") => {
    const o = cn[r];
    let s = o.get(e);
    return (
      s || ((s = {}), o.set(e, s)),
      s[n] ? s[n] : (s[n] = { _head: null, _tail: null })
    );
  },
  ra = (e, n) => e._isOverridden || e._absoluteStartTime > n._absoluteStartTime,
  on = (e) => {
    ((e._isOverlapped = 1),
      (e._isOverridden = 1),
      (e._changeDuration = M),
      (e._currentTime = M));
  },
  No = (e, n) => {
    const r = e._composition;
    if (r === be.replace) {
      const o = e._absoluteStartTime;
      ft(n, e, ra, "_prevRep", "_nextRep");
      const s = e._prevRep;
      if (s) {
        const l = s.parent,
          c = s._absoluteStartTime + s._changeDuration;
        if (
          e.parent.id !== l.id &&
          l.iterationCount > 1 &&
          c + (l.duration - l.iterationDuration) > o
        ) {
          on(s);
          let d = s._prevRep;
          for (; d && d.parent.id === l.id;) (on(d), (d = d._prevRep));
        }
        const _ = o - e._delay;
        if (c > _) {
          const d = s._startTime,
            g = c - (d + s._updateDuration),
            t = $(_ - g - d, 12);
          ((s._changeDuration = t),
            (s._currentTime = t),
            (s._isOverlapped = 1),
            t < M && on(s));
        }
        let f = !0;
        if (
          (Q(l, (d) => {
            d._isOverlapped || (f = !1);
          }),
          f)
        ) {
          const d = l.parent;
          if (d) {
            let g = !0;
            (Q(d, (t) => {
              t !== l &&
                Q(t, (i) => {
                  i._isOverlapped || (g = !1);
                });
            }),
              g && d.cancel());
          } else l.cancel();
        }
      }
    } else if (r === be.blend) {
      const o = Jn(e.target, e.property, "_add"),
        s = Ki(cn._add);
      let l = o._head;
      l ||
        ((l = { ...e }),
        (l._composition = be.replace),
        (l._updateDuration = M),
        (l._startTime = 0),
        (l._numbers = ve(e._fromNumbers)),
        (l._number = 0),
        (l._next = null),
        (l._prev = null),
        ft(o, l),
        ft(s, l));
      const c = e._toNumber;
      if (
        ((e._fromNumber = l._fromNumber - c),
        (e._toNumber = 0),
        (e._numbers = ve(e._fromNumbers)),
        (e._number = 0),
        (l._fromNumber = c),
        e._toNumbers)
      ) {
        const _ = ve(e._toNumbers);
        (_ &&
          _.forEach((f, d) => {
            ((e._fromNumbers[d] = l._fromNumbers[d] - f),
              (e._toNumbers[d] = 0));
          }),
          (l._fromNumbers = _));
      }
      ft(o, e, null, "_prevAdd", "_nextAdd");
    }
    return e;
  },
  Mo = (e) => {
    const n = e._composition;
    if (n !== be.none) {
      const r = e.target,
        o = e.property,
        c = cn._rep.get(r)[o];
      if ((dt(c, e, "_prevRep", "_nextRep"), n === be.blend)) {
        const _ = cn._add,
          f = _.get(r);
        if (!f) return;
        const d = f[o],
          g = wt.animation;
        dt(d, e, "_prevAdd", "_nextAdd");
        const t = d._head;
        if (t && t === d._tail) {
          (dt(d, t, "_prevAdd", "_nextAdd"), dt(g, t));
          let i = !0;
          for (let a in f)
            if (f[a]._head) {
              i = !1;
              break;
            }
          i && _.delete(r);
        }
      }
    }
    return e;
  },
  Sr = (e, n, r) => {
    let o = !1;
    return (
      Q(
        n,
        (s) => {
          const l = s.target;
          if (e.includes(l)) {
            const c = s.property,
              _ = s._tweenType,
              f = Eo(r, l, _);
            (!f || (f && f === c)) &&
              (s.parent._tail === s &&
                s._tweenType === ee.TRANSFORM &&
                s._prev &&
                s._prev._tweenType === ee.TRANSFORM &&
                (s._prev._renderTransforms = 1),
              dt(n, s),
              Mo(s),
              (o = !0));
          }
        },
        !0,
      ),
      o
    );
  },
  Po = (e, n, r) => {
    const o = n || me;
    let s;
    if (o._hasChildren) {
      let l = 0;
      (Q(
        o,
        (c) => {
          if (!c._hasChildren)
            if (((s = Sr(e, c, r)), s && !c._head)) (c.cancel(), dt(o, c));
            else {
              const f = c._offset + c._delay + c.duration;
              f > l && (l = f);
            }
          c._head ? Po(e, c, r) : (c._hasChildren = !1);
        },
        !0,
      ),
        L(o.iterationDuration) || (o.iterationDuration = l));
    } else s = Sr(e, o, r);
    s && !o._head && ((o._hasChildren = !1), o.cancel && o.cancel());
  };
const Ir = (e) => ((e.paused = !0), (e.began = !1), (e.completed = !1), e),
  Ln = (e) => (
    e._cancelled &&
      (e._hasChildren
        ? Q(e, Ln)
        : Q(e, (n) => {
            n._composition !== be.none && No(n, Jn(n.target, n.property));
          }),
      (e._cancelled = 0)),
    e
  );
let Cr = 0;
class Kn extends Ro {
  constructor(n = {}, r = null, o = 0) {
    (super(0), ++Cr);
    const {
        id: s,
        delay: l,
        duration: c,
        reversed: _,
        alternate: f,
        loop: d,
        loopDelay: g,
        autoplay: t,
        frameRate: i,
        playbackRate: a,
        onComplete: u,
        onLoop: p,
        onPause: h,
        onBegin: m,
        onBeforeUpdate: v,
        onUpdate: x,
      } = n,
      k = r ? 0 : me._lastTickTime,
      C = r ? r.defaults : Y.defaults,
      R = _t(l) || L(l) ? C.delay : +l,
      D = _t(c) || L(c) ? 1 / 0 : +c,
      b = H(d, C.loop),
      w = H(g, C.loopDelay);
    let J = b === !0 || b === 1 / 0 || b < 0 ? 1 / 0 : b + 1;
    if (Wt) {
      const se = J === 1 / 0;
      if (Wt.register(this, n, se) && se) {
        const te = f ? 2 : 1,
          T = r ? Wt.maxNestedInfiniteLoops : Wt.maxInfiniteLoops;
        J = Math.max(T, te);
      }
    }
    let W = 0;
    (r
      ? (W = o)
      : (me.reqId || me.requestTick(At()),
        (W = (me._lastTickTime - me._startTime) * Y.timeScale)),
      (this.id = L(s) ? Cr : s),
      (this.parent = r),
      (this.duration = fn((D + w) * J - w) || M),
      (this.backwards = !1),
      (this.paused = !0),
      (this.began = !1),
      (this.completed = !1),
      (this.onBegin = m || C.onBegin),
      (this.onBeforeUpdate = v || C.onBeforeUpdate),
      (this.onUpdate = x || C.onUpdate),
      (this.onLoop = p || C.onLoop),
      (this.onPause = h || C.onPause),
      (this.onComplete = u || C.onComplete),
      (this.iterationDuration = D),
      (this.iterationCount = J),
      (this._autoplay = r ? !1 : H(t, C.autoplay)),
      (this._offset = W),
      (this._delay = R),
      (this._loopDelay = w),
      (this._iterationTime = 0),
      (this._currentIteration = 0),
      (this._resolve = Ae),
      (this._running = !1),
      (this._reversed = +H(_, C.reversed)),
      (this._reverse = this._reversed),
      (this._cancelled = 0),
      (this._alternate = H(f, C.alternate)),
      (this._prev = null),
      (this._next = null),
      (this._lastTickTime = k),
      (this._startTime = k),
      (this._lastTime = k),
      (this._fps = H(i, C.frameRate)),
      (this._speed = H(a, C.playbackRate)));
  }
  get cancelled() {
    return !!this._cancelled;
  }
  set cancelled(n) {
    n ? this.cancel() : this.reset(!0).play();
  }
  get currentTime() {
    return V($(this._currentTime, Y.precision), -this._delay, this.duration);
  }
  set currentTime(n) {
    const r = this.paused;
    (this.pause().seek(+n), r || this.resume());
  }
  get iterationCurrentTime() {
    return V($(this._iterationTime, Y.precision), 0, this.iterationDuration);
  }
  set iterationCurrentTime(n) {
    this.currentTime = this.iterationDuration * this._currentIteration + n;
  }
  get progress() {
    return V($(this._currentTime / this.duration, 10), 0, 1);
  }
  set progress(n) {
    this.currentTime = this.duration * n;
  }
  get iterationProgress() {
    return V($(this._iterationTime / this.iterationDuration, 10), 0, 1);
  }
  set iterationProgress(n) {
    const r = this.iterationDuration;
    this.currentTime = r * this._currentIteration + r * n;
  }
  get currentIteration() {
    return this._currentIteration;
  }
  set currentIteration(n) {
    this.currentTime =
      this.iterationDuration * V(+n, 0, this.iterationCount - 1);
  }
  get reversed() {
    return !!this._reversed;
  }
  set reversed(n) {
    n ? this.reverse() : this.play();
  }
  get speed() {
    return super.speed;
  }
  set speed(n) {
    ((super.speed = n), this.resetTime());
  }
  reset(n = !1) {
    return (
      Ln(this),
      this._reversed && !this._reverse && (this.reversed = !1),
      (this._iterationTime = this.iterationDuration),
      ut(this, 0, 1, ~~n, Ie.FORCE),
      Ir(this),
      this._hasChildren && Q(this, Ir),
      this
    );
  }
  init(n = !1) {
    ((this.fps = this._fps),
      (this.speed = this._speed),
      !n && this._hasChildren && ut(this, this.duration, 1, ~~n, Ie.FORCE),
      this.reset(n));
    const r = this._autoplay;
    return (r === !0 ? this.resume() : r && !L(r.linked) && r.link(this), this);
  }
  resetTime() {
    const n = 1 / (this._speed * me._speed);
    return (
      (this._startTime = At() - (this._currentTime + this._delay) * n),
      this
    );
  }
  pause() {
    return this.paused ? this : ((this.paused = !0), this.onPause(this), this);
  }
  resume() {
    return this.paused
      ? ((this.paused = !1),
        this.duration <= M && !this._hasChildren
          ? ut(this, M, 0, 0, Ie.FORCE)
          : (this._running ||
              (ft(me, this), (me._hasChildren = !0), (this._running = !0)),
            this.resetTime(),
            (this._startTime -= 12),
            me.wake()),
        this)
      : this;
  }
  restart() {
    return this.reset().resume();
  }
  seek(n, r = 0, o = 0) {
    (Ln(this), (this.completed = !1));
    const s = this.paused;
    return (
      (this.paused = !0),
      ut(this, n + this._delay, ~~r, ~~o, Ie.AUTO),
      s ? this : this.resume()
    );
  }
  alternate() {
    const n = this._reversed,
      r = this.iterationCount,
      o = this.iterationDuration,
      s = r === 1 / 0 ? Yi(Mn / o) : r;
    return (
      (this._reversed = +(this._alternate && !(s % 2) ? n : !n)),
      r === 1 / 0
        ? (this.iterationProgress = this._reversed
            ? 1 - this.iterationProgress
            : this.iterationProgress)
        : this.seek(o * s - this._currentTime),
      this.resetTime(),
      this
    );
  }
  play() {
    return (this._reversed && this.alternate(), this.resume());
  }
  reverse() {
    return (this._reversed || this.alternate(), this.resume());
  }
  cancel() {
    return (
      this._hasChildren ? Q(this, (n) => n.cancel(), !0) : Q(this, Mo),
      (this._cancelled = 1),
      this.pause()
    );
  }
  stretch(n) {
    const r = this.duration,
      o = Tt(n);
    if (r === o) return this;
    const s = n / r,
      l = n <= M;
    return (
      (this.duration = l ? M : o),
      (this.iterationDuration = l ? M : Tt(this.iterationDuration * s)),
      (this._offset *= s),
      (this._delay *= s),
      (this._loopDelay *= s),
      this
    );
  }
  revert() {
    ut(this, 0, 1, 0, Ie.AUTO);
    const n = this._autoplay;
    return (n && n.linked && n.linked === this && n.revert(), this.cancel());
  }
  complete(n = 0) {
    return this.seek(this.duration, n).cancel();
  }
  then(n = Ae) {
    const r = this.then,
      o = () => {
        ((this.then = null), n(this), (this.then = r), (this._resolve = Ae));
      };
    return new Promise(
      (s) => (
        (this._resolve = () => s(o())),
        this.completed && this._resolve(),
        this
      ),
    );
  }
}
function Er(e) {
  const n = St(e) ? Hi.root.querySelectorAll(e) : e;
  if (n instanceof NodeList || n instanceof HTMLCollection) return n;
}
function Fn(e) {
  if (yt(e)) return [];
  if (!Ue) return (kt(e) && e.flat(1 / 0)) || [e];
  if (kt(e)) {
    const r = e.flat(1 / 0),
      o = [];
    for (let s = 0, l = r.length; s < l; s++) {
      const c = r[s];
      if (!yt(c)) {
        const _ = Er(c);
        if (_)
          for (let f = 0, d = _.length; f < d; f++) {
            const g = _[f];
            if (!yt(g)) {
              let t = !1;
              for (let i = 0, a = o.length; i < a; i++)
                if (o[i] === g) {
                  t = !0;
                  break;
                }
              t || o.push(g);
            }
          }
        else {
          let f = !1;
          for (let d = 0, g = o.length; d < g; d++)
            if (o[d] === c) {
              f = !0;
              break;
            }
          f || o.push(c);
        }
      }
    }
    return o;
  }
  const n = Er(e);
  return n ? Array.from(n) : [e];
}
function oa(e) {
  const n = Fn(e),
    r = n.length;
  if (r)
    for (let o = 0; o < r; o++) {
      const s = n[o];
      if (!s[br]) {
        s[br] = !0;
        const l = To(s);
        (s.nodeType || l) && ((s[un] = !0), (s[mo] = l), (s[dn] = {}));
      }
    }
  return n;
}
const xn = { deg: 1, rad: 180 / ze, turn: 360 },
  Rr = {},
  Or = (e, n, r, o = !1) => {
    const s = n.u,
      l = n.n;
    if (n.t === B.UNIT && s === r) return n;
    const c = l + s + r,
      _ = Rr[c];
    if (!L(_) && !o) n.n = _;
    else {
      let f;
      if (s in xn) f = (l * xn[s]) / xn[r];
      else {
        const g = e.cloneNode(),
          t = e.parentNode,
          i = t && t !== Bt ? t : Bt.body;
        i.appendChild(g);
        const a = g.style;
        a.width = 100 + s;
        const u = g.offsetWidth || 100;
        a.width = 100 + r;
        const p = g.offsetWidth || 100,
          h = u / p;
        (i.removeChild(g), (f = h * l));
      }
      ((n.n = f), (Rr[c] = f));
    }
    return (n.t, B.UNIT, (n.u = r), n);
  };
const Ke = (e) => e;
const Ot =
    (e = 1.68) =>
    (n) =>
      ct(n, +e),
  Bn = {
    in: (e) => (n) => e(n),
    out: (e) => (n) => 1 - e(1 - n),
    inOut: (e) => (n) => (n < 0.5 ? e(n * 2) / 2 : 1 - e(n * -2 + 2) / 2),
    outIn: (e) => (n) =>
      n < 0.5 ? (1 - e(1 - n * 2)) / 2 : (e(n * 2 - 1) + 1) / 2,
  },
  sa = ze / 2,
  Dr = ze * 2,
  Nr = {
    [pt]: Ot,
    Quad: Ot(2),
    Cubic: Ot(3),
    Quart: Ot(4),
    Quint: Ot(5),
    Sine: (e) => 1 - So(e * sa),
    Circ: (e) => 1 - at(1 - e * e),
    Expo: (e) => (e ? ct(2, 10 * e - 10) : 0),
    Bounce: (e) => {
      let n,
        r = 4;
      for (; e < ((n = ct(2, --r)) - 1) / 11;);
      return 1 / ct(4, 3 - r) - 7.5625 * ct((n * 3 - 2) / 22 - e, 2);
    },
    Back:
      (e = 1.7) =>
      (n) =>
        (+e + 1) * n * n * n - +e * n * n,
    Elastic: (e = 1, n = 0.3) => {
      const r = V(+e, 1, 10),
        o = V(+n, M, 2),
        s = (o / Dr) * Wi(1 / r),
        l = Dr / o;
      return (c) =>
        c === 0 || c === 1
          ? c
          : -r * ct(2, -10 * (1 - c)) * ko((1 - c - s) * l);
    },
  },
  An = (() => {
    const e = { linear: Ke, none: Ke };
    for (let n in Bn)
      for (let r in Nr) {
        const o = Nr[r],
          s = Bn[n];
        e[n + r] =
          r === pt || r === "Back" || r === "Elastic"
            ? (l, c) => s(o(l, c))
            : s(o);
      }
    return e;
  })(),
  $t = { linear: Ke, none: Ke },
  ia = (e) => {
    if ($t[e]) return $t[e];
    if (e.indexOf("(") <= -1) {
      const r =
        Bn[e] || e.includes("Back") || e.includes("Elastic") ? An[e]() : An[e];
      return r ? ($t[e] = r) : Ke;
    } else {
      const n = e.slice(0, -1).split("("),
        r = An[n[0]];
      return r ? ($t[e] = r(...n[1].split(","))) : Ke;
    }
  },
  Mr = ["steps(", "irregular(", "linear(", "cubicBezier("],
  Vn = (e) => {
    if (St(e)) {
      for (let r = 0, o = Mr.length; r < o; r++)
        if (Ge(e, Mr[r]))
          return (
            console.warn(
              `String syntax for \`ease: "${e}"\` has been removed from the core and replaced by importing and passing the easing function directly: \`ease: ${e}\``,
            ),
            Ke
          );
    }
    return _t(e) ? e : St(e) ? ia(e) : Ke;
  };
const E = Qn(),
  N = Qn(),
  vt = {},
  Qt = { func: null },
  kn = { func: null },
  jt = [null],
  bt = [null, null],
  Jt = { to: null };
let aa = 0,
  Pr = 0,
  je,
  Me;
const la = (e, n) => {
  const r = {};
  if (kt(e)) {
    const o = [].concat(...e.map((s) => Object.keys(s))).filter(tn);
    for (let s = 0, l = o.length; s < l; s++) {
      const c = o[s],
        _ = e.map((f) => {
          const d = {};
          for (let g in f) {
            const t = f[g];
            tn(g) ? g === c && (d.to = t) : (d[g] = t);
          }
          return d;
        });
      r[c] = _;
    }
  } else {
    const o = H(n.duration, Y.defaults.duration);
    Object.keys(e)
      .map((l) => ({ o: parseFloat(l) / 100, p: e[l] }))
      .sort((l, c) => l.o - c.o)
      .forEach((l) => {
        const c = l.o,
          _ = l.p;
        for (let f in _)
          if (tn(f)) {
            let d = r[f];
            d || (d = r[f] = []);
            const g = c * o;
            let t = d.length,
              i = d[t - 1];
            const a = { to: _[f] };
            let u = 0;
            for (let p = 0; p < t; p++) u += d[p].duration;
            (t === 1 && (a.from = i.to),
              _.ease && (a.ease = _.ease),
              (a.duration = g - (t ? u : 0)),
              d.push(a));
          }
        return l;
      });
    for (let l in r) {
      const c = r[l];
      let _;
      for (let f = 0, d = c.length; f < d; f++) {
        const g = c[f],
          t = g.ease;
        ((g.ease = _ || void 0), (_ = t));
      }
      c[0].duration || c.shift();
    }
  }
  return r;
};
class er extends Kn {
  constructor(n, r, o, s, l = !1, c = 0, _ = 0) {
    (super(r, o, s), ++Pr);
    const f = oa(n),
      d = f.length,
      g = r.keyframes,
      t = g ? Io(la(g, r), r) : r,
      {
        id: i,
        delay: a,
        duration: u,
        ease: p,
        playbackEase: h,
        modifier: m,
        composition: v,
        onRender: x,
      } = t,
      k = o ? o.defaults : Y.defaults,
      C = H(p, k.ease),
      R = H(h, k.playbackEase),
      D = R ? Vn(R) : null,
      b = !L(C.ease),
      w = b ? C.ease : H(p, D ? "linear" : k.ease),
      J = b ? C.settlingDuration : H(u, k.duration),
      W = H(a, k.delay),
      se = m || k.modifier,
      ce = L(v) && d >= Se ? be.none : L(v) ? k.composition : v,
      te = this._offset + (o ? o._offset : 0);
    b && (C.parent = this);
    let T = NaN,
      O = NaN,
      z = 0,
      ie = 0;
    for (let I = 0; I < d; I++) {
      const y = f[I],
        ne = c || I,
        ue = _ || d;
      let pe = NaN,
        de = NaN;
      for (let G in t)
        if (tn(G)) {
          const F = Co(y, G),
            ae = Eo(G, y, F);
          let he = t[G];
          const X = kt(he);
          if ((l && !X && ((bt[0] = he), (bt[1] = he), (he = bt)), X)) {
            const De = he.length,
              Ee = !Lt(he[0]);
            De === 2 && Ee
              ? ((Jt.to = he), (jt[0] = Jt), (je = jt))
              : De > 2 && Ee
                ? ((je = []),
                  he.forEach((Re, Te) => {
                    Te
                      ? Te === 1
                        ? ((bt[1] = Re), je.push(bt))
                        : je.push(Re)
                      : (bt[0] = Re);
                  }))
                : (je = he);
          } else ((jt[0] = he), (je = jt));
          let Ce = null,
            _e = null,
            ye = NaN,
            re = 0,
            fe = 0;
          for (let De = je.length; fe < De; fe++) {
            const Ee = je[fe];
            (Lt(Ee) ? (Me = Ee) : ((Jt.to = Ee), (Me = Jt)),
              (Qt.func = null),
              (kn.func = null));
            const Re = Ve(Me.to, y, ne, ue, Qt);
            let Te;
            Lt(Re) && !L(Re.to) ? ((Me = Re), (Te = Re.to)) : (Te = Re);
            const Xe = Ve(Me.from, y, ne, ue),
              we = Me.ease || w,
              qe = Ve(we, y, ne, ue),
              K = _t(qe) || St(qe) ? qe : we,
              Fe = !L(K) && !L(K.ease),
              Ye = Fe ? K.ease : K,
              tt = Fe
                ? K.settlingDuration
                : Ve(
                    H(Me.duration, De > 1 ? Ve(J, y, ne, ue) / De : J),
                    y,
                    ne,
                    ue,
                  ),
              ht = Ve(H(Me.delay, fe ? 0 : W), y, ne, ue),
              gt = Ve(H(Me.composition, ce), y, ne, ue),
              We = $n(gt) ? gt : be[gt],
              Lo = Me.modifier || se,
              pn = !L(Xe),
              tr = !L(Te),
              zt = kt(Te),
              Fo = zt || (pn && tr),
              _n = _e ? re + ht : ht,
              mn = $(te + _n, 12);
            !ie && (pn || zt) && (ie = 1);
            let Oe = _e;
            if (We !== be.none) {
              Ce || (Ce = Jn(y, ae));
              let U = Ce._head;
              for (; U && !U._isOverridden && U._absoluteStartTime <= mn;)
                if (
                  ((Oe = U), (U = U._nextRep), U && U._absoluteStartTime >= mn)
                )
                  for (; U;) (on(U), (U = U._nextRep));
            }
            if (Fo) {
              (Ne(zt ? Ve(Te[0], y, ne, ue, kn) : Xe, E),
                Ne(zt ? Ve(Te[1], y, ne, ue, Qt) : Te, N));
              const U = Rt(y, ae, F, vt);
              E.t === B.NUMBER &&
                (Oe
                  ? Oe._valueType === B.UNIT &&
                    ((E.t = B.UNIT), (E.u = Oe._unit))
                  : (Ne(U, it),
                    it.t === B.UNIT && ((E.t = B.UNIT), (E.u = it.u))));
            } else
              (tr
                ? Ne(Te, N)
                : _e
                  ? Ar(_e, N)
                  : Ne(
                      o && Oe && Oe.parent.parent === o
                        ? Oe._value
                        : Rt(y, ae, F, vt),
                      N,
                    ),
                pn
                  ? Ne(Xe, E)
                  : _e
                    ? Ar(_e, E)
                    : Ne(
                        o && Oe && Oe.parent.parent === o
                          ? Oe._value
                          : Rt(y, ae, F, vt),
                        E,
                      ));
            if (
              (E.o &&
                (E.n = nn(
                  Oe ? Oe._toNumber : Ne(Rt(y, ae, F, vt), it).n,
                  E.n,
                  E.o,
                )),
              N.o && (N.n = nn(E.n, N.n, N.o)),
              E.t !== N.t)
            ) {
              if (E.t === B.COMPLEX || N.t === B.COMPLEX) {
                const U = E.t === B.COMPLEX ? E : N,
                  ge = E.t === B.COMPLEX ? N : E;
                ((ge.t = B.COMPLEX),
                  (ge.s = ve(U.s)),
                  (ge.d = U.d.map(() => ge.n)));
              } else if (E.t === B.UNIT || N.t === B.UNIT) {
                const U = E.t === B.UNIT ? E : N,
                  ge = E.t === B.UNIT ? N : E;
                ((ge.t = B.UNIT), (ge.u = U.u));
              } else if (E.t === B.COLOR || N.t === B.COLOR) {
                const U = E.t === B.COLOR ? E : N,
                  ge = E.t === B.COLOR ? N : E;
                ((ge.t = B.COLOR), (ge.s = U.s), (ge.d = [0, 0, 0, 1]));
              }
            }
            if (E.u !== N.u) {
              let U = N.u ? E : N;
              U = Or(y, U, N.u ? N.u : E.u, !1);
            }
            if (N.d && E.d && N.d.length !== E.d.length) {
              const U = E.d.length > N.d.length ? E : N,
                ge = U === E ? N : E;
              ((ge.d = U.d.map((Sa, rr) => (L(ge.d[rr]) ? 0 : ge.d[rr]))),
                (ge.s = ve(U.s)));
            }
            const hn = $(+tt || M, 12);
            let nr = vt[ae];
            yt(nr) || (vt[ae] = null);
            const Ht = {
              parent: this,
              id: aa++,
              property: ae,
              target: y,
              _value: null,
              _toFunc: Qt.func,
              _fromFunc: kn.func,
              _ease: Vn(Ye),
              _fromNumbers: ve(E.d),
              _toNumbers: ve(N.d),
              _strings: ve(N.s),
              _fromNumber: E.n,
              _toNumber: N.n,
              _numbers: ve(E.d),
              _number: E.n,
              _unit: N.u,
              _modifier: Lo,
              _currentTime: 0,
              _startTime: _n,
              _delay: +ht,
              _updateDuration: hn,
              _changeDuration: hn,
              _absoluteStartTime: mn,
              _tweenType: F,
              _valueType: N.t,
              _composition: We,
              _isOverlapped: 0,
              _isOverridden: 0,
              _renderTransforms: 0,
              _inlineValue: nr,
              _prevRep: null,
              _nextRep: null,
              _prevAdd: null,
              _nextAdd: null,
              _prev: null,
              _next: null,
            };
            (We !== be.none && No(Ht, Ce),
              isNaN(ye) && (ye = Ht._startTime),
              (re = $(_n + hn, 12)),
              (_e = Ht),
              z++,
              ft(this, Ht));
          }
          ((isNaN(O) || ye < O) && (O = ye),
            (isNaN(T) || re > T) && (T = re),
            F === ee.TRANSFORM && ((pe = z - fe), (de = z)));
        }
      if (!isNaN(pe)) {
        let G = 0;
        Q(this, (F) => {
          (G >= pe &&
            G < de &&
            ((F._renderTransforms = 1),
            F._composition === be.blend &&
              Q(wt.animation, (ae) => {
                ae.id === F.id && (ae._renderTransforms = 1);
              })),
            G++);
        });
      }
    }
    (d ||
      console.warn(
        "No target found. Make sure the element you're trying to animate is accessible before creating your animation.",
      ),
      O
        ? (Q(this, (I) => {
            (I._startTime - I._delay || (I._delay -= O), (I._startTime -= O));
          }),
          (T -= O))
        : (O = 0),
      T || ((T = M), (this.iterationCount = 0)),
      (this.targets = f),
      (this.id = L(i) ? Pr : i),
      (this.duration =
        T === M
          ? M
          : fn((T + this._loopDelay) * this.iterationCount - this._loopDelay) ||
            M),
      (this.onRender = x || k.onRender),
      (this._ease = D),
      (this._delay = O),
      (this.iterationDuration = T),
      !this._autoplay && ie && this.onRender(this));
  }
  stretch(n) {
    const r = this.duration;
    if (r === Tt(n)) return this;
    const o = n / r;
    return (
      Q(this, (s) => {
        ((s._updateDuration = Tt(s._updateDuration * o)),
          (s._changeDuration = Tt(s._changeDuration * o)),
          (s._currentTime *= o),
          (s._startTime *= o),
          (s._absoluteStartTime *= o));
      }),
      super.stretch(n)
    );
  }
  refresh() {
    return (
      Q(this, (n) => {
        const r = n._toFunc,
          o = n._fromFunc;
        (r || o) &&
          (o
            ? (Ne(o(), E),
              E.u !== n._unit && n.target[un] && Or(n.target, E, n._unit, !0),
              (n._fromNumbers = ve(E.d)),
              (n._fromNumber = E.n))
            : r &&
              (Ne(Rt(n.target, n.property, n._tweenType), it),
              (n._fromNumbers = ve(it.d)),
              (n._fromNumber = it.n)),
          r &&
            (Ne(r(), N),
            (n._toNumbers = ve(N.d)),
            (n._strings = ve(N.s)),
            (n._toNumber = N.o ? nn(n._fromNumber, N.n, N.o) : N.n)));
      }),
      this.duration === M && this.restart(),
      this
    );
  }
  revert() {
    return (super.revert(), jn(this));
  }
  then(n) {
    return super.then(n);
  }
}
const zn = (e, n) => new er(e, n, null, 0, !1).init();
const ca = (e, n) => {
    if (Ge(n, "<")) {
      const r = n[1] === "<",
        o = e._tail,
        s = o ? o._offset + o._delay : 0;
      return r ? s : s + o.duration;
    }
  },
  Kt = (e, n) => {
    let r = e.iterationDuration;
    if ((r === M && (r = 0), L(n))) return r;
    if ($n(+n)) return +n;
    const o = n,
      s = e ? e.labels : null,
      l = !yt(s),
      c = ca(e, o),
      _ = !L(c),
      f = Vi.exec(o);
    if (f) {
      const d = f[0],
        g = o.split(d),
        t = l && g[0] ? s[g[0]] : r,
        i = _ ? c : l ? t : r,
        a = +g[1];
      return nn(i, a, d[0]);
    } else return _ ? c : l ? (L(s[o]) ? r : s[o]) : r;
  };
function ua(e) {
  return (
    fn(
      (e.iterationDuration + e._loopDelay) * e.iterationCount - e._loopDelay,
    ) || M
  );
}
function Sn(e, n, r, o, s, l) {
  const _ = $n(e.duration) && e.duration <= M ? r - M : r;
  n.composition && ut(n, _, 1, 1, Ie.AUTO);
  const f = o ? new er(o, e, n, _, !1, s, l) : new Kn(e, n, _);
  return (
    n.composition && f.init(!0),
    ft(n, f),
    Q(n, (d) => {
      const t = d._offset + d._delay + d.duration;
      t > n.iterationDuration && (n.iterationDuration = t);
    }),
    (n.duration = ua(n)),
    n
  );
}
let Lr = 0;
class da extends Kn {
  constructor(n = {}) {
    (super(n, null, 0),
      ++Lr,
      (this.id = L(n.id) ? Lr : n.id),
      (this.duration = 0),
      (this.labels = {}));
    const r = n.defaults,
      o = Y.defaults;
    ((this.defaults = r ? Io(r, o) : o),
      (this.composition = H(n.composition, !0)),
      (this.onRender = n.onRender || o.onRender));
    const s = H(n.playbackEase, o.playbackEase);
    ((this._ease = s ? Vn(s) : null), (this.iterationDuration = 0));
  }
  add(n, r, o) {
    const s = Lt(r),
      l = Lt(n);
    if (s || l) {
      if (((this._hasChildren = !0), s)) {
        const c = r;
        if (_t(o)) {
          const _ = o,
            f = Fn(n),
            d = this.duration,
            g = this.iterationDuration,
            t = c.id;
          let i = 0;
          const a = f.length;
          f.forEach((u) => {
            const p = { ...c };
            ((this.duration = d),
              (this.iterationDuration = g),
              L(t) || (p.id = t + "-" + i),
              Sn(p, this, Kt(this, _(u, i, a, this)), u, i, a),
              i++);
          });
        } else Sn(c, this, Kt(this, o), n);
      } else Sn(n, this, Kt(this, r));
      return (this.composition && this.init(!0), this);
    }
  }
  sync(n, r) {
    if (L(n) || (n && L(n.pause))) return this;
    n.pause();
    const o = +(n.effect ? n.effect.getTiming().duration : n.duration);
    return (
      !L(n) && !L(n.persist) && (n.persist = !0),
      this.add(
        n,
        {
          currentTime: [0, o],
          duration: o,
          delay: 0,
          ease: "linear",
          playbackEase: "linear",
        },
        r,
      )
    );
  }
  set(n, r, o) {
    return L(r)
      ? this
      : ((r.duration = M), (r.composition = be.replace), this.add(n, r, o));
  }
  call(n, r) {
    return L(n) || (n && !_t(n))
      ? this
      : this.add({ duration: 0, delay: 0, onComplete: () => n(this) }, r);
  }
  label(n, r) {
    return L(n) || (n && !St(n))
      ? this
      : ((this.labels[n] = Kt(this, r)), this);
  }
  remove(n, r) {
    return (Po(Fn(n), this, r), this);
  }
  stretch(n) {
    const r = this.duration;
    if (r === Tt(n)) return this;
    const o = n / r,
      s = this.labels;
    Q(this, (l) => l.stretch(l.duration * o));
    for (let l in s) s[l] *= o;
    return super.stretch(n);
  }
  refresh() {
    return (
      Q(this, (n) => {
        n.refresh && n.refresh();
      }),
      this
    );
  }
  revert() {
    return (super.revert(), Q(this, (n) => n.revert, !0), jn(this));
  }
  then(n) {
    return super.then(n);
  }
}
const fa = (e) => new da(e).init();
const xe = Se * 10;
class pa {
  constructor(n = {}) {
    const r = !L(n.bounce) || !L(n.duration);
    ((this.timeStep = 0.02),
      (this.restThreshold = 5e-4),
      (this.restDuration = 200),
      (this.maxDuration = 6e4),
      (this.maxRestSteps = this.restDuration / this.timeStep / Se),
      (this.maxIterations = this.maxDuration / this.timeStep / Se),
      (this.bn = V(H(n.bounce, 0.5), -1, 1)),
      (this.pd = V(H(n.duration, 628), 10 * Y.timeScale, xe * Y.timeScale)),
      (this.m = V(H(n.mass, 1), 1, xe)),
      (this.s = V(H(n.stiffness, 100), M, xe)),
      (this.d = V(H(n.damping, 10), M, xe)),
      (this.v = V(H(n.velocity, 0), -xe, xe)),
      (this.w0 = 0),
      (this.zeta = 0),
      (this.wd = 0),
      (this.b = 0),
      (this.completed = !1),
      (this.solverDuration = 0),
      (this.settlingDuration = 0),
      (this.parent = null),
      (this.onComplete = n.onComplete || Ae),
      r && this.calculateSDFromBD(),
      this.compute(),
      (this.ease = (o) => {
        const s = o * this.settlingDuration,
          l = this.completed,
          c = this.pd;
        return (
          s >= c && !l && ((this.completed = !0), this.onComplete(this.parent)),
          s < c && l && (this.completed = !1),
          o === 0 || o === 1 ? o : this.solve(o * this.solverDuration)
        );
      }));
  }
  solve(n) {
    const { zeta: r, w0: o, wd: s, b: l } = this;
    let c = n;
    return (
      r < 1
        ? (c = Zt(-c * r * o) * (1 * So(s * c) + l * ko(s * c)))
        : r === 1
          ? (c = (1 + l * c) * Zt(-c * o))
          : (c =
              ((1 + l) * Zt((-r * o + s) * c) +
                (1 - l) * Zt((-r * o - s) * c)) /
              2),
      1 - c
    );
  }
  calculateSDFromBD() {
    const n = Y.timeScale === 1 ? this.pd / Se : this.pd;
    ((this.m = 1),
      (this.v = 0),
      (this.s = ct((2 * ze) / n, 2)),
      this.bn >= 0
        ? (this.d = ((1 - this.bn) * 4 * ze) / n)
        : (this.d = (4 * ze) / (n * (1 + this.bn))),
      (this.s = $(V(this.s, M, xe), 3)),
      (this.d = $(V(this.d, M, 300), 3)));
  }
  calculateBDFromSD() {
    const n = (2 * ze) / at(this.s);
    ((this.pd = n * (Y.timeScale === 1 ? Se : 1)),
      this.d / (2 * at(this.s)) <= 1
        ? (this.bn = 1 - (this.d * n) / (4 * ze))
        : (this.bn = (4 * ze) / (this.d * n) - 1),
      (this.bn = $(V(this.bn, -1, 1), 3)),
      (this.pd = $(V(this.pd, 10 * Y.timeScale, xe * Y.timeScale), 3)));
  }
  compute() {
    const {
        maxRestSteps: n,
        maxIterations: r,
        restThreshold: o,
        timeStep: s,
        m: l,
        d: c,
        s: _,
        v: f,
      } = this,
      d = (this.w0 = V(at(_ / l), M, Se)),
      g = (this.zeta = c / (2 * at(_ * l)));
    g < 1
      ? ((this.wd = d * at(1 - g * g)), (this.b = (g * d + -f) / this.wd))
      : g === 1
        ? ((this.wd = 0), (this.b = -f + d))
        : ((this.wd = d * at(g * g - 1)), (this.b = (g * d + -f) / this.wd));
    let t = 0,
      i = 0,
      a = 0;
    for (; i <= n && a <= r;)
      (qi(1 - this.solve(t)) < o ? i++ : (i = 0),
        (this.solverDuration = t),
        (t += s),
        a++);
    this.settlingDuration = $(this.solverDuration * Se, 0) * Y.timeScale;
  }
  get bounce() {
    return this.bn;
  }
  set bounce(n) {
    ((this.bn = V(H(n, 1), -1, 1)), this.calculateSDFromBD(), this.compute());
  }
  get duration() {
    return this.pd;
  }
  set duration(n) {
    ((this.pd = V(H(n, 1), 10 * Y.timeScale, xe * Y.timeScale)),
      this.calculateSDFromBD(),
      this.compute());
  }
  get stiffness() {
    return this.s;
  }
  set stiffness(n) {
    ((this.s = V(H(n, 100), M, xe)), this.calculateBDFromSD(), this.compute());
  }
  get damping() {
    return this.d;
  }
  set damping(n) {
    ((this.d = V(H(n, 10), M, xe)), this.calculateBDFromSD(), this.compute());
  }
  get mass() {
    return this.m;
  }
  set mass(n) {
    ((this.m = V(H(n, 1), 1, xe)), this.compute());
  }
  get velocity() {
    return this.v;
  }
  set velocity(n) {
    ((this.v = V(H(n, 0), -xe, xe)), this.compute());
  }
}
const _a = (e) => new pa(e);
const ma = (e, n) => {
  if (!L(n))
    return (
      (n.duration = M),
      (n.composition = H(n.composition, be.none)),
      new er(e, n, null, 0, !0).resume()
    );
};
var ha = Bo(
    '<g><text transform-origin="25% center" x="150" y="120" class="text-7xl tracking-[-0.14em] italic fill-red"> </text></g>',
  ),
  ga = Vt(
    '<div class="relative pointer-events-none"><button class="absolute left-0 top-1/2 -translate-y-1/2 w-full h-16 outline-none pointer-events-auto cursor-pointer"></button> <svg width="950" height="200" xmlns="http://www.w3.org/2000/svg" class="cursor-pointer outline-none pointer-events-none" transform-origin="25% center"><defs><mask maskUnits="userSpaceOnUse" maskContentUnits="userSpaceOnUse" x="0" y="0" width="950" height="200"><rect width="100%" height="100%" fill="black"></rect><g transform-origin="left center"><path fill="white"></path><path transform-origin="52 100" fill="white"></path></g></mask></defs><g transform-origin="left center"><path class="fill-pink" transform-origin="52 100"></path><path class="fill-fg"></path></g><text transform-origin="25% center" x="150" y="120"> </text><!></svg></div>',
  );
function va(e, n) {
  Gn(n, !0);
  const r = ["fill-button-1", "fill-button-2", "fill-button-3"];
  let o, s, l, c, _;
  const f = "M 24.853754, 93.31573 135.14625, 49.684266 114.14751, 97.331142 Z",
    d = "M 12.7428765,95.50088 144.25712,47.499123 116.75625,95.465764 Z",
    g = Pt(() => `selector-mask-${n.index}`),
    t = Pt(
      () =>
        `translate(-60, -10) rotate(8, 0, 100) scale(${n.option.name.replaceAll(" ", "").length * 0.5 + 1.5}, 3)`,
    );
  bs(() => {
    n.isSelected ? i() : a();
  });
  function i() {
    zn([s, l], {
      scale: 1.5,
      duration: 100,
      ease: _a({ bounce: 0.5, stiffness: 300, duration: 100 }),
      direction: "alternate",
    });
  }
  function a() {
    zn([s, l], { scale: 1, duration: 0 });
  }
  qr(() => {
    (ma(o, {
      translateX: n.option.offsetX,
      translateY: n.option.offsetY,
      rotate: n.option.rotation,
    }),
      fa({ loop: 1 / 0 })
        .add([c, _], { delay: 600, duration: 100, scale: 1.05 })
        .add([c, _], { duration: 50, scale: 1 }));
  });
  var u = ga();
  let p;
  var h = j(u),
    m = oe(h, 2),
    v = j(m),
    x = j(v),
    k = oe(j(x)),
    C = j(k);
  Pe(C, "d", f);
  var R = oe(C);
  (Pe(R, "d", d),
    lt(
      R,
      (T) => (_ = T),
      () => _,
    ),
    Z(k),
    Z(x),
    Z(v));
  var D = oe(v);
  let b;
  var w = j(D);
  (Pe(w, "d", d),
    lt(
      w,
      (T) => (c = T),
      () => c,
    ));
  var J = oe(w);
  (Pe(J, "d", f), Z(D));
  var W = oe(D),
    se = j(W, !0);
  (Z(W),
    lt(
      W,
      (T) => (s = T),
      () => s,
    ));
  var ce = oe(W);
  {
    var te = (T) => {
      var O = ha(),
        z = j(O),
        ie = j(z, !0);
      (Z(z),
        lt(
          z,
          (I) => (l = I),
          () => l,
        ),
        Z(O),
        Ft(() => {
          (Pe(O, "mask", `url(#${q(g)})`), xt(ie, n.option.name));
        }),
        Le(T, O));
    };
    Yr(ce, (T) => {
      n.isSelected && T(te);
    });
  }
  (Z(m),
    lt(
      m,
      (T) => (o = T),
      () => o,
    ),
    Z(u),
    Ft(
      (T) => {
        ((p = fr(u, "", p, { "z-index": n.isSelected ? 5 : n.option.zIndex })),
          Pe(h, "title", n.option.description),
          Pe(x, "id", q(g)),
          Pe(k, "transform", q(t)),
          Pe(D, "transform", q(t)),
          (b = fr(D, "", b, { display: n.isSelected ? "block" : "none" })),
          Yn(W, 0, T),
          xt(se, n.option.name));
      },
      [
        () =>
          jr(
            _o("text-7xl tracking-[-0.14em] italic", {
              [r[(n.index + 2) % r.length]]: !n.isSelected,
              "text-black": n.isSelected,
            }),
          ),
      ],
    ),
    qn("mouseover", h, function (...T) {
      n.onSelect?.apply(this, T);
    }),
    En("focus", h, function (...T) {
      n.onSelect?.apply(this, T);
    }),
    Le(e, u),
    Un());
}
Xn(["mouseover"]);
const ba = (e) => e;
function ya(e, { delay: n = 0, duration: r = 400, easing: o = ba } = {}) {
  const s = +getComputedStyle(e).opacity;
  return { delay: n, duration: r, easing: o, css: (l) => `opacity: ${l * s}` };
}
var Dt =
    typeof globalThis < "u"
      ? globalThis
      : typeof window < "u"
        ? window
        : typeof global < "u"
          ? global
          : typeof self < "u"
            ? self
            : {},
  In = {};
var Fr;
function Ta() {
  return (
    Fr ||
      ((Fr = 1),
      (function (e) {
        (function () {
          var n = function () {
            this.init();
          };
          n.prototype = {
            init: function () {
              var t = this || r;
              return (
                (t._counter = 1e3),
                (t._html5AudioPool = []),
                (t.html5PoolSize = 10),
                (t._codecs = {}),
                (t._howls = []),
                (t._muted = !1),
                (t._volume = 1),
                (t._canPlayEvent = "canplaythrough"),
                (t._navigator =
                  typeof window < "u" && window.navigator
                    ? window.navigator
                    : null),
                (t.masterGain = null),
                (t.noAudio = !1),
                (t.usingWebAudio = !0),
                (t.autoSuspend = !0),
                (t.ctx = null),
                (t.autoUnlock = !0),
                t._setup(),
                t
              );
            },
            volume: function (t) {
              var i = this || r;
              if (
                ((t = parseFloat(t)),
                i.ctx || g(),
                typeof t < "u" && t >= 0 && t <= 1)
              ) {
                if (((i._volume = t), i._muted)) return i;
                i.usingWebAudio &&
                  i.masterGain.gain.setValueAtTime(t, r.ctx.currentTime);
                for (var a = 0; a < i._howls.length; a++)
                  if (!i._howls[a]._webAudio)
                    for (
                      var u = i._howls[a]._getSoundIds(), p = 0;
                      p < u.length;
                      p++
                    ) {
                      var h = i._howls[a]._soundById(u[p]);
                      h && h._node && (h._node.volume = h._volume * t);
                    }
                return i;
              }
              return i._volume;
            },
            mute: function (t) {
              var i = this || r;
              (i.ctx || g(),
                (i._muted = t),
                i.usingWebAudio &&
                  i.masterGain.gain.setValueAtTime(
                    t ? 0 : i._volume,
                    r.ctx.currentTime,
                  ));
              for (var a = 0; a < i._howls.length; a++)
                if (!i._howls[a]._webAudio)
                  for (
                    var u = i._howls[a]._getSoundIds(), p = 0;
                    p < u.length;
                    p++
                  ) {
                    var h = i._howls[a]._soundById(u[p]);
                    h && h._node && (h._node.muted = t ? !0 : h._muted);
                  }
              return i;
            },
            stop: function () {
              for (var t = this || r, i = 0; i < t._howls.length; i++)
                t._howls[i].stop();
              return t;
            },
            unload: function () {
              for (var t = this || r, i = t._howls.length - 1; i >= 0; i--)
                t._howls[i].unload();
              return (
                t.usingWebAudio &&
                  t.ctx &&
                  typeof t.ctx.close < "u" &&
                  (t.ctx.close(), (t.ctx = null), g()),
                t
              );
            },
            codecs: function (t) {
              return (this || r)._codecs[t.replace(/^x-/, "")];
            },
            _setup: function () {
              var t = this || r;
              if (
                ((t.state = (t.ctx && t.ctx.state) || "suspended"),
                t._autoSuspend(),
                !t.usingWebAudio)
              )
                if (typeof Audio < "u")
                  try {
                    var i = new Audio();
                    typeof i.oncanplaythrough > "u" &&
                      (t._canPlayEvent = "canplay");
                  } catch {
                    t.noAudio = !0;
                  }
                else t.noAudio = !0;
              try {
                var i = new Audio();
                i.muted && (t.noAudio = !0);
              } catch {}
              return (t.noAudio || t._setupCodecs(), t);
            },
            _setupCodecs: function () {
              var t = this || r,
                i = null;
              try {
                i = typeof Audio < "u" ? new Audio() : null;
              } catch {
                return t;
              }
              if (!i || typeof i.canPlayType != "function") return t;
              var a = i.canPlayType("audio/mpeg;").replace(/^no$/, ""),
                u = t._navigator ? t._navigator.userAgent : "",
                p = u.match(/OPR\/(\d+)/g),
                h = p && parseInt(p[0].split("/")[1], 10) < 33,
                m = u.indexOf("Safari") !== -1 && u.indexOf("Chrome") === -1,
                v = u.match(/Version\/(.*?) /),
                x = m && v && parseInt(v[1], 10) < 15;
              return (
                (t._codecs = {
                  mp3: !!(
                    !h &&
                    (a || i.canPlayType("audio/mp3;").replace(/^no$/, ""))
                  ),
                  mpeg: !!a,
                  opus: !!i
                    .canPlayType('audio/ogg; codecs="opus"')
                    .replace(/^no$/, ""),
                  ogg: !!i
                    .canPlayType('audio/ogg; codecs="vorbis"')
                    .replace(/^no$/, ""),
                  oga: !!i
                    .canPlayType('audio/ogg; codecs="vorbis"')
                    .replace(/^no$/, ""),
                  wav: !!(
                    i.canPlayType('audio/wav; codecs="1"') ||
                    i.canPlayType("audio/wav")
                  ).replace(/^no$/, ""),
                  aac: !!i.canPlayType("audio/aac;").replace(/^no$/, ""),
                  caf: !!i.canPlayType("audio/x-caf;").replace(/^no$/, ""),
                  m4a: !!(
                    i.canPlayType("audio/x-m4a;") ||
                    i.canPlayType("audio/m4a;") ||
                    i.canPlayType("audio/aac;")
                  ).replace(/^no$/, ""),
                  m4b: !!(
                    i.canPlayType("audio/x-m4b;") ||
                    i.canPlayType("audio/m4b;") ||
                    i.canPlayType("audio/aac;")
                  ).replace(/^no$/, ""),
                  mp4: !!(
                    i.canPlayType("audio/x-mp4;") ||
                    i.canPlayType("audio/mp4;") ||
                    i.canPlayType("audio/aac;")
                  ).replace(/^no$/, ""),
                  weba: !!(
                    !x &&
                    i
                      .canPlayType('audio/webm; codecs="vorbis"')
                      .replace(/^no$/, "")
                  ),
                  webm: !!(
                    !x &&
                    i
                      .canPlayType('audio/webm; codecs="vorbis"')
                      .replace(/^no$/, "")
                  ),
                  dolby: !!i
                    .canPlayType('audio/mp4; codecs="ec-3"')
                    .replace(/^no$/, ""),
                  flac: !!(
                    i.canPlayType("audio/x-flac;") ||
                    i.canPlayType("audio/flac;")
                  ).replace(/^no$/, ""),
                }),
                t
              );
            },
            _unlockAudio: function () {
              var t = this || r;
              if (!(t._audioUnlocked || !t.ctx)) {
                ((t._audioUnlocked = !1),
                  (t.autoUnlock = !1),
                  !t._mobileUnloaded &&
                    t.ctx.sampleRate !== 44100 &&
                    ((t._mobileUnloaded = !0), t.unload()),
                  (t._scratchBuffer = t.ctx.createBuffer(1, 1, 22050)));
                var i = function (a) {
                  for (; t._html5AudioPool.length < t.html5PoolSize;)
                    try {
                      var u = new Audio();
                      ((u._unlocked = !0), t._releaseHtml5Audio(u));
                    } catch {
                      t.noAudio = !0;
                      break;
                    }
                  for (var p = 0; p < t._howls.length; p++)
                    if (!t._howls[p]._webAudio)
                      for (
                        var h = t._howls[p]._getSoundIds(), m = 0;
                        m < h.length;
                        m++
                      ) {
                        var v = t._howls[p]._soundById(h[m]);
                        v &&
                          v._node &&
                          !v._node._unlocked &&
                          ((v._node._unlocked = !0), v._node.load());
                      }
                  t._autoResume();
                  var x = t.ctx.createBufferSource();
                  ((x.buffer = t._scratchBuffer),
                    x.connect(t.ctx.destination),
                    typeof x.start > "u" ? x.noteOn(0) : x.start(0),
                    typeof t.ctx.resume == "function" && t.ctx.resume(),
                    (x.onended = function () {
                      (x.disconnect(0),
                        (t._audioUnlocked = !0),
                        document.removeEventListener("touchstart", i, !0),
                        document.removeEventListener("touchend", i, !0),
                        document.removeEventListener("click", i, !0),
                        document.removeEventListener("keydown", i, !0));
                      for (var k = 0; k < t._howls.length; k++)
                        t._howls[k]._emit("unlock");
                    }));
                };
                return (
                  document.addEventListener("touchstart", i, !0),
                  document.addEventListener("touchend", i, !0),
                  document.addEventListener("click", i, !0),
                  document.addEventListener("keydown", i, !0),
                  t
                );
              }
            },
            _obtainHtml5Audio: function () {
              var t = this || r;
              if (t._html5AudioPool.length) return t._html5AudioPool.pop();
              var i = new Audio().play();
              return (
                i &&
                  typeof Promise < "u" &&
                  (i instanceof Promise || typeof i.then == "function") &&
                  i.catch(function () {
                    console.warn(
                      "HTML5 Audio pool exhausted, returning potentially locked audio object.",
                    );
                  }),
                new Audio()
              );
            },
            _releaseHtml5Audio: function (t) {
              var i = this || r;
              return (t._unlocked && i._html5AudioPool.push(t), i);
            },
            _autoSuspend: function () {
              var t = this;
              if (!(
                !t.autoSuspend ||
                !t.ctx ||
                typeof t.ctx.suspend > "u" ||
                !r.usingWebAudio
              )) {
                for (var i = 0; i < t._howls.length; i++)
                  if (t._howls[i]._webAudio) {
                    for (var a = 0; a < t._howls[i]._sounds.length; a++)
                      if (!t._howls[i]._sounds[a]._paused) return t;
                  }
                return (
                  t._suspendTimer && clearTimeout(t._suspendTimer),
                  (t._suspendTimer = setTimeout(function () {
                    if (t.autoSuspend) {
                      ((t._suspendTimer = null), (t.state = "suspending"));
                      var u = function () {
                        ((t.state = "suspended"),
                          t._resumeAfterSuspend &&
                            (delete t._resumeAfterSuspend, t._autoResume()));
                      };
                      t.ctx.suspend().then(u, u);
                    }
                  }, 3e4)),
                  t
                );
              }
            },
            _autoResume: function () {
              var t = this;
              if (!(!t.ctx || typeof t.ctx.resume > "u" || !r.usingWebAudio))
                return (
                  t.state === "running" &&
                  t.ctx.state !== "interrupted" &&
                  t._suspendTimer
                    ? (clearTimeout(t._suspendTimer), (t._suspendTimer = null))
                    : t.state === "suspended" ||
                        (t.state === "running" && t.ctx.state === "interrupted")
                      ? (t.ctx.resume().then(function () {
                          t.state = "running";
                          for (var i = 0; i < t._howls.length; i++)
                            t._howls[i]._emit("resume");
                        }),
                        t._suspendTimer &&
                          (clearTimeout(t._suspendTimer),
                          (t._suspendTimer = null)))
                      : t.state === "suspending" &&
                        (t._resumeAfterSuspend = !0),
                  t
                );
            },
          };
          var r = new n(),
            o = function (t) {
              var i = this;
              if (!t.src || t.src.length === 0) {
                console.error(
                  "An array of source files must be passed with any new Howl.",
                );
                return;
              }
              i.init(t);
            };
          o.prototype = {
            init: function (t) {
              var i = this;
              return (
                r.ctx || g(),
                (i._autoplay = t.autoplay || !1),
                (i._format =
                  typeof t.format != "string" ? t.format : [t.format]),
                (i._html5 = t.html5 || !1),
                (i._muted = t.mute || !1),
                (i._loop = t.loop || !1),
                (i._pool = t.pool || 5),
                (i._preload =
                  typeof t.preload == "boolean" || t.preload === "metadata"
                    ? t.preload
                    : !0),
                (i._rate = t.rate || 1),
                (i._sprite = t.sprite || {}),
                (i._src = typeof t.src != "string" ? t.src : [t.src]),
                (i._volume = t.volume !== void 0 ? t.volume : 1),
                (i._xhr = {
                  method: t.xhr && t.xhr.method ? t.xhr.method : "GET",
                  headers: t.xhr && t.xhr.headers ? t.xhr.headers : null,
                  withCredentials:
                    t.xhr && t.xhr.withCredentials ? t.xhr.withCredentials : !1,
                }),
                (i._duration = 0),
                (i._state = "unloaded"),
                (i._sounds = []),
                (i._endTimers = {}),
                (i._queue = []),
                (i._playLock = !1),
                (i._onend = t.onend ? [{ fn: t.onend }] : []),
                (i._onfade = t.onfade ? [{ fn: t.onfade }] : []),
                (i._onload = t.onload ? [{ fn: t.onload }] : []),
                (i._onloaderror = t.onloaderror ? [{ fn: t.onloaderror }] : []),
                (i._onplayerror = t.onplayerror ? [{ fn: t.onplayerror }] : []),
                (i._onpause = t.onpause ? [{ fn: t.onpause }] : []),
                (i._onplay = t.onplay ? [{ fn: t.onplay }] : []),
                (i._onstop = t.onstop ? [{ fn: t.onstop }] : []),
                (i._onmute = t.onmute ? [{ fn: t.onmute }] : []),
                (i._onvolume = t.onvolume ? [{ fn: t.onvolume }] : []),
                (i._onrate = t.onrate ? [{ fn: t.onrate }] : []),
                (i._onseek = t.onseek ? [{ fn: t.onseek }] : []),
                (i._onunlock = t.onunlock ? [{ fn: t.onunlock }] : []),
                (i._onresume = []),
                (i._webAudio = r.usingWebAudio && !i._html5),
                typeof r.ctx < "u" && r.ctx && r.autoUnlock && r._unlockAudio(),
                r._howls.push(i),
                i._autoplay &&
                  i._queue.push({
                    event: "play",
                    action: function () {
                      i.play();
                    },
                  }),
                i._preload && i._preload !== "none" && i.load(),
                i
              );
            },
            load: function () {
              var t = this,
                i = null;
              if (r.noAudio) {
                t._emit("loaderror", null, "No audio support.");
                return;
              }
              typeof t._src == "string" && (t._src = [t._src]);
              for (var a = 0; a < t._src.length; a++) {
                var u, p;
                if (t._format && t._format[a]) u = t._format[a];
                else {
                  if (((p = t._src[a]), typeof p != "string")) {
                    t._emit(
                      "loaderror",
                      null,
                      "Non-string found in selected audio sources - ignoring.",
                    );
                    continue;
                  }
                  ((u = /^data:audio\/([^;,]+);/i.exec(p)),
                    u || (u = /\.([^.]+)$/.exec(p.split("?", 1)[0])),
                    u && (u = u[1].toLowerCase()));
                }
                if (
                  (u ||
                    console.warn(
                      'No file extension was found. Consider using the "format" property or specify an extension.',
                    ),
                  u && r.codecs(u))
                ) {
                  i = t._src[a];
                  break;
                }
              }
              if (!i) {
                t._emit(
                  "loaderror",
                  null,
                  "No codec support for selected audio sources.",
                );
                return;
              }
              return (
                (t._src = i),
                (t._state = "loading"),
                window.location.protocol === "https:" &&
                  i.slice(0, 5) === "http:" &&
                  ((t._html5 = !0), (t._webAudio = !1)),
                new s(t),
                t._webAudio && c(t),
                t
              );
            },
            play: function (t, i) {
              var a = this,
                u = null;
              if (typeof t == "number") ((u = t), (t = null));
              else {
                if (
                  typeof t == "string" &&
                  a._state === "loaded" &&
                  !a._sprite[t]
                )
                  return null;
                if (typeof t > "u" && ((t = "__default"), !a._playLock)) {
                  for (var p = 0, h = 0; h < a._sounds.length; h++)
                    a._sounds[h]._paused &&
                      !a._sounds[h]._ended &&
                      (p++, (u = a._sounds[h]._id));
                  p === 1 ? (t = null) : (u = null);
                }
              }
              var m = u ? a._soundById(u) : a._inactiveSound();
              if (!m) return null;
              if (
                (u && !t && (t = m._sprite || "__default"),
                a._state !== "loaded")
              ) {
                ((m._sprite = t), (m._ended = !1));
                var v = m._id;
                return (
                  a._queue.push({
                    event: "play",
                    action: function () {
                      a.play(v);
                    },
                  }),
                  v
                );
              }
              if (u && !m._paused) return (i || a._loadQueue("play"), m._id);
              a._webAudio && r._autoResume();
              var x = Math.max(
                  0,
                  m._seek > 0 ? m._seek : a._sprite[t][0] / 1e3,
                ),
                k = Math.max(0, (a._sprite[t][0] + a._sprite[t][1]) / 1e3 - x),
                C = (k * 1e3) / Math.abs(m._rate),
                R = a._sprite[t][0] / 1e3,
                D = (a._sprite[t][0] + a._sprite[t][1]) / 1e3;
              ((m._sprite = t), (m._ended = !1));
              var b = function () {
                ((m._paused = !1),
                  (m._seek = x),
                  (m._start = R),
                  (m._stop = D),
                  (m._loop = !!(m._loop || a._sprite[t][2])));
              };
              if (x >= D) {
                a._ended(m);
                return;
              }
              var w = m._node;
              if (a._webAudio) {
                var J = function () {
                  ((a._playLock = !1), b(), a._refreshBuffer(m));
                  var te = m._muted || a._muted ? 0 : m._volume;
                  (w.gain.setValueAtTime(te, r.ctx.currentTime),
                    (m._playStart = r.ctx.currentTime),
                    typeof w.bufferSource.start > "u"
                      ? m._loop
                        ? w.bufferSource.noteGrainOn(0, x, 86400)
                        : w.bufferSource.noteGrainOn(0, x, k)
                      : m._loop
                        ? w.bufferSource.start(0, x, 86400)
                        : w.bufferSource.start(0, x, k),
                    C !== 1 / 0 &&
                      (a._endTimers[m._id] = setTimeout(
                        a._ended.bind(a, m),
                        C,
                      )),
                    i ||
                      setTimeout(function () {
                        (a._emit("play", m._id), a._loadQueue());
                      }, 0));
                };
                r.state === "running" && r.ctx.state !== "interrupted"
                  ? J()
                  : ((a._playLock = !0),
                    a.once("resume", J),
                    a._clearTimer(m._id));
              } else {
                var W = function () {
                  ((w.currentTime = x),
                    (w.muted = m._muted || a._muted || r._muted || w.muted),
                    (w.volume = m._volume * r.volume()),
                    (w.playbackRate = m._rate));
                  try {
                    var te = w.play();
                    if (
                      (te &&
                      typeof Promise < "u" &&
                      (te instanceof Promise || typeof te.then == "function")
                        ? ((a._playLock = !0),
                          b(),
                          te
                            .then(function () {
                              ((a._playLock = !1),
                                (w._unlocked = !0),
                                i ? a._loadQueue() : a._emit("play", m._id));
                            })
                            .catch(function () {
                              ((a._playLock = !1),
                                a._emit(
                                  "playerror",
                                  m._id,
                                  "Playback was unable to start. This is most commonly an issue on mobile devices and Chrome where playback was not within a user interaction.",
                                ),
                                (m._ended = !0),
                                (m._paused = !0));
                            }))
                        : i ||
                          ((a._playLock = !1), b(), a._emit("play", m._id)),
                      (w.playbackRate = m._rate),
                      w.paused)
                    ) {
                      a._emit(
                        "playerror",
                        m._id,
                        "Playback was unable to start. This is most commonly an issue on mobile devices and Chrome where playback was not within a user interaction.",
                      );
                      return;
                    }
                    t !== "__default" || m._loop
                      ? (a._endTimers[m._id] = setTimeout(
                          a._ended.bind(a, m),
                          C,
                        ))
                      : ((a._endTimers[m._id] = function () {
                          (a._ended(m),
                            w.removeEventListener(
                              "ended",
                              a._endTimers[m._id],
                              !1,
                            ));
                        }),
                        w.addEventListener("ended", a._endTimers[m._id], !1));
                  } catch (T) {
                    a._emit("playerror", m._id, T);
                  }
                };
                w.src ===
                  "data:audio/wav;base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA" &&
                  ((w.src = a._src), w.load());
                var se =
                  (window && window.ejecta) ||
                  (!w.readyState && r._navigator.isCocoonJS);
                if (w.readyState >= 3 || se) W();
                else {
                  ((a._playLock = !0), (a._state = "loading"));
                  var ce = function () {
                    ((a._state = "loaded"),
                      W(),
                      w.removeEventListener(r._canPlayEvent, ce, !1));
                  };
                  (w.addEventListener(r._canPlayEvent, ce, !1),
                    a._clearTimer(m._id));
                }
              }
              return m._id;
            },
            pause: function (t) {
              var i = this;
              if (i._state !== "loaded" || i._playLock)
                return (
                  i._queue.push({
                    event: "pause",
                    action: function () {
                      i.pause(t);
                    },
                  }),
                  i
                );
              for (var a = i._getSoundIds(t), u = 0; u < a.length; u++) {
                i._clearTimer(a[u]);
                var p = i._soundById(a[u]);
                if (
                  p &&
                  !p._paused &&
                  ((p._seek = i.seek(a[u])),
                  (p._rateSeek = 0),
                  (p._paused = !0),
                  i._stopFade(a[u]),
                  p._node)
                )
                  if (i._webAudio) {
                    if (!p._node.bufferSource) continue;
                    (typeof p._node.bufferSource.stop > "u"
                      ? p._node.bufferSource.noteOff(0)
                      : p._node.bufferSource.stop(0),
                      i._cleanBuffer(p._node));
                  } else
                    (!isNaN(p._node.duration) || p._node.duration === 1 / 0) &&
                      p._node.pause();
                arguments[1] || i._emit("pause", p ? p._id : null);
              }
              return i;
            },
            stop: function (t, i) {
              var a = this;
              if (a._state !== "loaded" || a._playLock)
                return (
                  a._queue.push({
                    event: "stop",
                    action: function () {
                      a.stop(t);
                    },
                  }),
                  a
                );
              for (var u = a._getSoundIds(t), p = 0; p < u.length; p++) {
                a._clearTimer(u[p]);
                var h = a._soundById(u[p]);
                h &&
                  ((h._seek = h._start || 0),
                  (h._rateSeek = 0),
                  (h._paused = !0),
                  (h._ended = !0),
                  a._stopFade(u[p]),
                  h._node &&
                    (a._webAudio
                      ? h._node.bufferSource &&
                        (typeof h._node.bufferSource.stop > "u"
                          ? h._node.bufferSource.noteOff(0)
                          : h._node.bufferSource.stop(0),
                        a._cleanBuffer(h._node))
                      : (!isNaN(h._node.duration) ||
                          h._node.duration === 1 / 0) &&
                        ((h._node.currentTime = h._start || 0),
                        h._node.pause(),
                        h._node.duration === 1 / 0 && a._clearSound(h._node))),
                  i || a._emit("stop", h._id));
              }
              return a;
            },
            mute: function (t, i) {
              var a = this;
              if (a._state !== "loaded" || a._playLock)
                return (
                  a._queue.push({
                    event: "mute",
                    action: function () {
                      a.mute(t, i);
                    },
                  }),
                  a
                );
              if (typeof i > "u")
                if (typeof t == "boolean") a._muted = t;
                else return a._muted;
              for (var u = a._getSoundIds(i), p = 0; p < u.length; p++) {
                var h = a._soundById(u[p]);
                h &&
                  ((h._muted = t),
                  h._interval && a._stopFade(h._id),
                  a._webAudio && h._node
                    ? h._node.gain.setValueAtTime(
                        t ? 0 : h._volume,
                        r.ctx.currentTime,
                      )
                    : h._node && (h._node.muted = r._muted ? !0 : t),
                  a._emit("mute", h._id));
              }
              return a;
            },
            volume: function () {
              var t = this,
                i = arguments,
                a,
                u;
              if (i.length === 0) return t._volume;
              if (i.length === 1 || (i.length === 2 && typeof i[1] > "u")) {
                var p = t._getSoundIds(),
                  h = p.indexOf(i[0]);
                h >= 0 ? (u = parseInt(i[0], 10)) : (a = parseFloat(i[0]));
              } else
                i.length >= 2 &&
                  ((a = parseFloat(i[0])), (u = parseInt(i[1], 10)));
              var m;
              if (typeof a < "u" && a >= 0 && a <= 1) {
                if (t._state !== "loaded" || t._playLock)
                  return (
                    t._queue.push({
                      event: "volume",
                      action: function () {
                        t.volume.apply(t, i);
                      },
                    }),
                    t
                  );
                (typeof u > "u" && (t._volume = a), (u = t._getSoundIds(u)));
                for (var v = 0; v < u.length; v++)
                  ((m = t._soundById(u[v])),
                    m &&
                      ((m._volume = a),
                      i[2] || t._stopFade(u[v]),
                      t._webAudio && m._node && !m._muted
                        ? m._node.gain.setValueAtTime(a, r.ctx.currentTime)
                        : m._node &&
                          !m._muted &&
                          (m._node.volume = a * r.volume()),
                      t._emit("volume", m._id)));
              } else
                return (
                  (m = u ? t._soundById(u) : t._sounds[0]),
                  m ? m._volume : 0
                );
              return t;
            },
            fade: function (t, i, a, u) {
              var p = this;
              if (p._state !== "loaded" || p._playLock)
                return (
                  p._queue.push({
                    event: "fade",
                    action: function () {
                      p.fade(t, i, a, u);
                    },
                  }),
                  p
                );
              ((t = Math.min(Math.max(0, parseFloat(t)), 1)),
                (i = Math.min(Math.max(0, parseFloat(i)), 1)),
                (a = parseFloat(a)),
                p.volume(t, u));
              for (var h = p._getSoundIds(u), m = 0; m < h.length; m++) {
                var v = p._soundById(h[m]);
                if (v) {
                  if ((u || p._stopFade(h[m]), p._webAudio && !v._muted)) {
                    var x = r.ctx.currentTime,
                      k = x + a / 1e3;
                    ((v._volume = t),
                      v._node.gain.setValueAtTime(t, x),
                      v._node.gain.linearRampToValueAtTime(i, k));
                  }
                  p._startFadeInterval(v, t, i, a, h[m], typeof u > "u");
                }
              }
              return p;
            },
            _startFadeInterval: function (t, i, a, u, p, h) {
              var m = this,
                v = i,
                x = a - i,
                k = Math.abs(x / 0.01),
                C = Math.max(4, k > 0 ? u / k : u),
                R = Date.now();
              ((t._fadeTo = a),
                (t._interval = setInterval(function () {
                  var D = (Date.now() - R) / u;
                  ((R = Date.now()),
                    (v += x * D),
                    (v = Math.round(v * 100) / 100),
                    x < 0 ? (v = Math.max(a, v)) : (v = Math.min(a, v)),
                    m._webAudio ? (t._volume = v) : m.volume(v, t._id, !0),
                    h && (m._volume = v),
                    ((a < i && v <= a) || (a > i && v >= a)) &&
                      (clearInterval(t._interval),
                      (t._interval = null),
                      (t._fadeTo = null),
                      m.volume(a, t._id),
                      m._emit("fade", t._id)));
                }, C)));
            },
            _stopFade: function (t) {
              var i = this,
                a = i._soundById(t);
              return (
                a &&
                  a._interval &&
                  (i._webAudio &&
                    a._node.gain.cancelScheduledValues(r.ctx.currentTime),
                  clearInterval(a._interval),
                  (a._interval = null),
                  i.volume(a._fadeTo, t),
                  (a._fadeTo = null),
                  i._emit("fade", t)),
                i
              );
            },
            loop: function () {
              var t = this,
                i = arguments,
                a,
                u,
                p;
              if (i.length === 0) return t._loop;
              if (i.length === 1)
                if (typeof i[0] == "boolean") ((a = i[0]), (t._loop = a));
                else
                  return (
                    (p = t._soundById(parseInt(i[0], 10))),
                    p ? p._loop : !1
                  );
              else i.length === 2 && ((a = i[0]), (u = parseInt(i[1], 10)));
              for (var h = t._getSoundIds(u), m = 0; m < h.length; m++)
                ((p = t._soundById(h[m])),
                  p &&
                    ((p._loop = a),
                    t._webAudio &&
                      p._node &&
                      p._node.bufferSource &&
                      ((p._node.bufferSource.loop = a),
                      a &&
                        ((p._node.bufferSource.loopStart = p._start || 0),
                        (p._node.bufferSource.loopEnd = p._stop),
                        t.playing(h[m]) &&
                          (t.pause(h[m], !0), t.play(h[m], !0))))));
              return t;
            },
            rate: function () {
              var t = this,
                i = arguments,
                a,
                u;
              if (i.length === 0) u = t._sounds[0]._id;
              else if (i.length === 1) {
                var p = t._getSoundIds(),
                  h = p.indexOf(i[0]);
                h >= 0 ? (u = parseInt(i[0], 10)) : (a = parseFloat(i[0]));
              } else
                i.length === 2 &&
                  ((a = parseFloat(i[0])), (u = parseInt(i[1], 10)));
              var m;
              if (typeof a == "number") {
                if (t._state !== "loaded" || t._playLock)
                  return (
                    t._queue.push({
                      event: "rate",
                      action: function () {
                        t.rate.apply(t, i);
                      },
                    }),
                    t
                  );
                (typeof u > "u" && (t._rate = a), (u = t._getSoundIds(u)));
                for (var v = 0; v < u.length; v++)
                  if (((m = t._soundById(u[v])), m)) {
                    (t.playing(u[v]) &&
                      ((m._rateSeek = t.seek(u[v])),
                      (m._playStart = t._webAudio
                        ? r.ctx.currentTime
                        : m._playStart)),
                      (m._rate = a),
                      t._webAudio && m._node && m._node.bufferSource
                        ? m._node.bufferSource.playbackRate.setValueAtTime(
                            a,
                            r.ctx.currentTime,
                          )
                        : m._node && (m._node.playbackRate = a));
                    var x = t.seek(u[v]),
                      k =
                        (t._sprite[m._sprite][0] + t._sprite[m._sprite][1]) /
                          1e3 -
                        x,
                      C = (k * 1e3) / Math.abs(m._rate);
                    ((t._endTimers[u[v]] || !m._paused) &&
                      (t._clearTimer(u[v]),
                      (t._endTimers[u[v]] = setTimeout(
                        t._ended.bind(t, m),
                        C,
                      ))),
                      t._emit("rate", m._id));
                  }
              } else return ((m = t._soundById(u)), m ? m._rate : t._rate);
              return t;
            },
            seek: function () {
              var t = this,
                i = arguments,
                a,
                u;
              if (i.length === 0) t._sounds.length && (u = t._sounds[0]._id);
              else if (i.length === 1) {
                var p = t._getSoundIds(),
                  h = p.indexOf(i[0]);
                h >= 0
                  ? (u = parseInt(i[0], 10))
                  : t._sounds.length &&
                    ((u = t._sounds[0]._id), (a = parseFloat(i[0])));
              } else
                i.length === 2 &&
                  ((a = parseFloat(i[0])), (u = parseInt(i[1], 10)));
              if (typeof u > "u") return 0;
              if (
                typeof a == "number" &&
                (t._state !== "loaded" || t._playLock)
              )
                return (
                  t._queue.push({
                    event: "seek",
                    action: function () {
                      t.seek.apply(t, i);
                    },
                  }),
                  t
                );
              var m = t._soundById(u);
              if (m)
                if (typeof a == "number" && a >= 0) {
                  var v = t.playing(u);
                  (v && t.pause(u, !0),
                    (m._seek = a),
                    (m._ended = !1),
                    t._clearTimer(u),
                    !t._webAudio &&
                      m._node &&
                      !isNaN(m._node.duration) &&
                      (m._node.currentTime = a));
                  var x = function () {
                    (v && t.play(u, !0), t._emit("seek", u));
                  };
                  if (v && !t._webAudio) {
                    var k = function () {
                      t._playLock ? setTimeout(k, 0) : x();
                    };
                    setTimeout(k, 0);
                  } else x();
                } else if (t._webAudio) {
                  var C = t.playing(u) ? r.ctx.currentTime - m._playStart : 0,
                    R = m._rateSeek ? m._rateSeek - m._seek : 0;
                  return m._seek + (R + C * Math.abs(m._rate));
                } else return m._node.currentTime;
              return t;
            },
            playing: function (t) {
              var i = this;
              if (typeof t == "number") {
                var a = i._soundById(t);
                return a ? !a._paused : !1;
              }
              for (var u = 0; u < i._sounds.length; u++)
                if (!i._sounds[u]._paused) return !0;
              return !1;
            },
            duration: function (t) {
              var i = this,
                a = i._duration,
                u = i._soundById(t);
              return (u && (a = i._sprite[u._sprite][1] / 1e3), a);
            },
            state: function () {
              return this._state;
            },
            unload: function () {
              for (var t = this, i = t._sounds, a = 0; a < i.length; a++)
                (i[a]._paused || t.stop(i[a]._id),
                  t._webAudio ||
                    (t._clearSound(i[a]._node),
                    i[a]._node.removeEventListener("error", i[a]._errorFn, !1),
                    i[a]._node.removeEventListener(
                      r._canPlayEvent,
                      i[a]._loadFn,
                      !1,
                    ),
                    i[a]._node.removeEventListener("ended", i[a]._endFn, !1),
                    r._releaseHtml5Audio(i[a]._node)),
                  delete i[a]._node,
                  t._clearTimer(i[a]._id));
              var u = r._howls.indexOf(t);
              u >= 0 && r._howls.splice(u, 1);
              var p = !0;
              for (a = 0; a < r._howls.length; a++)
                if (
                  r._howls[a]._src === t._src ||
                  t._src.indexOf(r._howls[a]._src) >= 0
                ) {
                  p = !1;
                  break;
                }
              return (
                l && p && delete l[t._src],
                (r.noAudio = !1),
                (t._state = "unloaded"),
                (t._sounds = []),
                (t = null),
                null
              );
            },
            on: function (t, i, a, u) {
              var p = this,
                h = p["_on" + t];
              return (
                typeof i == "function" &&
                  h.push(u ? { id: a, fn: i, once: u } : { id: a, fn: i }),
                p
              );
            },
            off: function (t, i, a) {
              var u = this,
                p = u["_on" + t],
                h = 0;
              if ((typeof i == "number" && ((a = i), (i = null)), i || a))
                for (h = 0; h < p.length; h++) {
                  var m = a === p[h].id;
                  if ((i === p[h].fn && m) || (!i && m)) {
                    p.splice(h, 1);
                    break;
                  }
                }
              else if (t) u["_on" + t] = [];
              else {
                var v = Object.keys(u);
                for (h = 0; h < v.length; h++)
                  v[h].indexOf("_on") === 0 &&
                    Array.isArray(u[v[h]]) &&
                    (u[v[h]] = []);
              }
              return u;
            },
            once: function (t, i, a) {
              var u = this;
              return (u.on(t, i, a, 1), u);
            },
            _emit: function (t, i, a) {
              for (
                var u = this, p = u["_on" + t], h = p.length - 1;
                h >= 0;
                h--
              )
                (!p[h].id || p[h].id === i || t === "load") &&
                  (setTimeout(
                    function (m) {
                      m.call(this, i, a);
                    }.bind(u, p[h].fn),
                    0,
                  ),
                  p[h].once && u.off(t, p[h].fn, p[h].id));
              return (u._loadQueue(t), u);
            },
            _loadQueue: function (t) {
              var i = this;
              if (i._queue.length > 0) {
                var a = i._queue[0];
                (a.event === t && (i._queue.shift(), i._loadQueue()),
                  t || a.action());
              }
              return i;
            },
            _ended: function (t) {
              var i = this,
                a = t._sprite;
              if (
                !i._webAudio &&
                t._node &&
                !t._node.paused &&
                !t._node.ended &&
                t._node.currentTime < t._stop
              )
                return (setTimeout(i._ended.bind(i, t), 100), i);
              var u = !!(t._loop || i._sprite[a][2]);
              if (
                (i._emit("end", t._id),
                !i._webAudio && u && i.stop(t._id, !0).play(t._id),
                i._webAudio && u)
              ) {
                (i._emit("play", t._id),
                  (t._seek = t._start || 0),
                  (t._rateSeek = 0),
                  (t._playStart = r.ctx.currentTime));
                var p = ((t._stop - t._start) * 1e3) / Math.abs(t._rate);
                i._endTimers[t._id] = setTimeout(i._ended.bind(i, t), p);
              }
              return (
                i._webAudio &&
                  !u &&
                  ((t._paused = !0),
                  (t._ended = !0),
                  (t._seek = t._start || 0),
                  (t._rateSeek = 0),
                  i._clearTimer(t._id),
                  i._cleanBuffer(t._node),
                  r._autoSuspend()),
                !i._webAudio && !u && i.stop(t._id, !0),
                i
              );
            },
            _clearTimer: function (t) {
              var i = this;
              if (i._endTimers[t]) {
                if (typeof i._endTimers[t] != "function")
                  clearTimeout(i._endTimers[t]);
                else {
                  var a = i._soundById(t);
                  a &&
                    a._node &&
                    a._node.removeEventListener("ended", i._endTimers[t], !1);
                }
                delete i._endTimers[t];
              }
              return i;
            },
            _soundById: function (t) {
              for (var i = this, a = 0; a < i._sounds.length; a++)
                if (t === i._sounds[a]._id) return i._sounds[a];
              return null;
            },
            _inactiveSound: function () {
              var t = this;
              t._drain();
              for (var i = 0; i < t._sounds.length; i++)
                if (t._sounds[i]._ended) return t._sounds[i].reset();
              return new s(t);
            },
            _drain: function () {
              var t = this,
                i = t._pool,
                a = 0,
                u = 0;
              if (!(t._sounds.length < i)) {
                for (u = 0; u < t._sounds.length; u++)
                  t._sounds[u]._ended && a++;
                for (u = t._sounds.length - 1; u >= 0; u--) {
                  if (a <= i) return;
                  t._sounds[u]._ended &&
                    (t._webAudio &&
                      t._sounds[u]._node &&
                      t._sounds[u]._node.disconnect(0),
                    t._sounds.splice(u, 1),
                    a--);
                }
              }
            },
            _getSoundIds: function (t) {
              var i = this;
              if (typeof t > "u") {
                for (var a = [], u = 0; u < i._sounds.length; u++)
                  a.push(i._sounds[u]._id);
                return a;
              } else return [t];
            },
            _refreshBuffer: function (t) {
              var i = this;
              return (
                (t._node.bufferSource = r.ctx.createBufferSource()),
                (t._node.bufferSource.buffer = l[i._src]),
                t._panner
                  ? t._node.bufferSource.connect(t._panner)
                  : t._node.bufferSource.connect(t._node),
                (t._node.bufferSource.loop = t._loop),
                t._loop &&
                  ((t._node.bufferSource.loopStart = t._start || 0),
                  (t._node.bufferSource.loopEnd = t._stop || 0)),
                t._node.bufferSource.playbackRate.setValueAtTime(
                  t._rate,
                  r.ctx.currentTime,
                ),
                i
              );
            },
            _cleanBuffer: function (t) {
              var i = this,
                a = r._navigator && r._navigator.vendor.indexOf("Apple") >= 0;
              if (!t.bufferSource) return i;
              if (
                r._scratchBuffer &&
                t.bufferSource &&
                ((t.bufferSource.onended = null),
                t.bufferSource.disconnect(0),
                a)
              )
                try {
                  t.bufferSource.buffer = r._scratchBuffer;
                } catch {}
              return ((t.bufferSource = null), i);
            },
            _clearSound: function (t) {
              var i = /MSIE |Trident\//.test(
                r._navigator && r._navigator.userAgent,
              );
              i ||
                (t.src =
                  "data:audio/wav;base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA");
            },
          };
          var s = function (t) {
            ((this._parent = t), this.init());
          };
          s.prototype = {
            init: function () {
              var t = this,
                i = t._parent;
              return (
                (t._muted = i._muted),
                (t._loop = i._loop),
                (t._volume = i._volume),
                (t._rate = i._rate),
                (t._seek = 0),
                (t._paused = !0),
                (t._ended = !0),
                (t._sprite = "__default"),
                (t._id = ++r._counter),
                i._sounds.push(t),
                t.create(),
                t
              );
            },
            create: function () {
              var t = this,
                i = t._parent,
                a = r._muted || t._muted || t._parent._muted ? 0 : t._volume;
              return (
                i._webAudio
                  ? ((t._node =
                      typeof r.ctx.createGain > "u"
                        ? r.ctx.createGainNode()
                        : r.ctx.createGain()),
                    t._node.gain.setValueAtTime(a, r.ctx.currentTime),
                    (t._node.paused = !0),
                    t._node.connect(r.masterGain))
                  : r.noAudio ||
                    ((t._node = r._obtainHtml5Audio()),
                    (t._errorFn = t._errorListener.bind(t)),
                    t._node.addEventListener("error", t._errorFn, !1),
                    (t._loadFn = t._loadListener.bind(t)),
                    t._node.addEventListener(r._canPlayEvent, t._loadFn, !1),
                    (t._endFn = t._endListener.bind(t)),
                    t._node.addEventListener("ended", t._endFn, !1),
                    (t._node.src = i._src),
                    (t._node.preload = i._preload === !0 ? "auto" : i._preload),
                    (t._node.volume = a * r.volume()),
                    t._node.load()),
                t
              );
            },
            reset: function () {
              var t = this,
                i = t._parent;
              return (
                (t._muted = i._muted),
                (t._loop = i._loop),
                (t._volume = i._volume),
                (t._rate = i._rate),
                (t._seek = 0),
                (t._rateSeek = 0),
                (t._paused = !0),
                (t._ended = !0),
                (t._sprite = "__default"),
                (t._id = ++r._counter),
                t
              );
            },
            _errorListener: function () {
              var t = this;
              (t._parent._emit(
                "loaderror",
                t._id,
                t._node.error ? t._node.error.code : 0,
              ),
                t._node.removeEventListener("error", t._errorFn, !1));
            },
            _loadListener: function () {
              var t = this,
                i = t._parent;
              ((i._duration = Math.ceil(t._node.duration * 10) / 10),
                Object.keys(i._sprite).length === 0 &&
                  (i._sprite = { __default: [0, i._duration * 1e3] }),
                i._state !== "loaded" &&
                  ((i._state = "loaded"), i._emit("load"), i._loadQueue()),
                t._node.removeEventListener(r._canPlayEvent, t._loadFn, !1));
            },
            _endListener: function () {
              var t = this,
                i = t._parent;
              (i._duration === 1 / 0 &&
                ((i._duration = Math.ceil(t._node.duration * 10) / 10),
                i._sprite.__default[1] === 1 / 0 &&
                  (i._sprite.__default[1] = i._duration * 1e3),
                i._ended(t)),
                t._node.removeEventListener("ended", t._endFn, !1));
            },
          };
          var l = {},
            c = function (t) {
              var i = t._src;
              if (l[i]) {
                ((t._duration = l[i].duration), d(t));
                return;
              }
              if (/^data:[^;]+;base64,/.test(i)) {
                for (
                  var a = atob(i.split(",")[1]),
                    u = new Uint8Array(a.length),
                    p = 0;
                  p < a.length;
                  ++p
                )
                  u[p] = a.charCodeAt(p);
                f(u.buffer, t);
              } else {
                var h = new XMLHttpRequest();
                (h.open(t._xhr.method, i, !0),
                  (h.withCredentials = t._xhr.withCredentials),
                  (h.responseType = "arraybuffer"),
                  t._xhr.headers &&
                    Object.keys(t._xhr.headers).forEach(function (m) {
                      h.setRequestHeader(m, t._xhr.headers[m]);
                    }),
                  (h.onload = function () {
                    var m = (h.status + "")[0];
                    if (m !== "0" && m !== "2" && m !== "3") {
                      t._emit(
                        "loaderror",
                        null,
                        "Failed loading audio file with status: " +
                          h.status +
                          ".",
                      );
                      return;
                    }
                    f(h.response, t);
                  }),
                  (h.onerror = function () {
                    t._webAudio &&
                      ((t._html5 = !0),
                      (t._webAudio = !1),
                      (t._sounds = []),
                      delete l[i],
                      t.load());
                  }),
                  _(h));
              }
            },
            _ = function (t) {
              try {
                t.send();
              } catch {
                t.onerror();
              }
            },
            f = function (t, i) {
              var a = function () {
                  i._emit("loaderror", null, "Decoding audio data failed.");
                },
                u = function (p) {
                  p && i._sounds.length > 0 ? ((l[i._src] = p), d(i, p)) : a();
                };
              typeof Promise < "u" && r.ctx.decodeAudioData.length === 1
                ? r.ctx.decodeAudioData(t).then(u).catch(a)
                : r.ctx.decodeAudioData(t, u, a);
            },
            d = function (t, i) {
              (i && !t._duration && (t._duration = i.duration),
                Object.keys(t._sprite).length === 0 &&
                  (t._sprite = { __default: [0, t._duration * 1e3] }),
                t._state !== "loaded" &&
                  ((t._state = "loaded"), t._emit("load"), t._loadQueue()));
            },
            g = function () {
              if (r.usingWebAudio) {
                try {
                  typeof AudioContext < "u"
                    ? (r.ctx = new AudioContext())
                    : typeof webkitAudioContext < "u"
                      ? (r.ctx = new webkitAudioContext())
                      : (r.usingWebAudio = !1);
                } catch {
                  r.usingWebAudio = !1;
                }
                r.ctx || (r.usingWebAudio = !1);
                var t = /iP(hone|od|ad)/.test(
                    r._navigator && r._navigator.platform,
                  ),
                  i =
                    r._navigator &&
                    r._navigator.appVersion.match(/OS (\d+)_(\d+)_?(\d+)?/),
                  a = i ? parseInt(i[1], 10) : null;
                if (t && a && a < 9) {
                  var u = /safari/.test(
                    r._navigator && r._navigator.userAgent.toLowerCase(),
                  );
                  r._navigator && !u && (r.usingWebAudio = !1);
                }
                (r.usingWebAudio &&
                  ((r.masterGain =
                    typeof r.ctx.createGain > "u"
                      ? r.ctx.createGainNode()
                      : r.ctx.createGain()),
                  r.masterGain.gain.setValueAtTime(
                    r._muted ? 0 : r._volume,
                    r.ctx.currentTime,
                  ),
                  r.masterGain.connect(r.ctx.destination)),
                  r._setup());
              }
            };
          ((e.Howler = r),
            (e.Howl = o),
            typeof Dt < "u"
              ? ((Dt.HowlerGlobal = n),
                (Dt.Howler = r),
                (Dt.Howl = o),
                (Dt.Sound = s))
              : typeof window < "u" &&
                ((window.HowlerGlobal = n),
                (window.Howler = r),
                (window.Howl = o),
                (window.Sound = s)));
        })();
        (function () {
          ((HowlerGlobal.prototype._pos = [0, 0, 0]),
            (HowlerGlobal.prototype._orientation = [0, 0, -1, 0, 1, 0]),
            (HowlerGlobal.prototype.stereo = function (r) {
              var o = this;
              if (!o.ctx || !o.ctx.listener) return o;
              for (var s = o._howls.length - 1; s >= 0; s--)
                o._howls[s].stereo(r);
              return o;
            }),
            (HowlerGlobal.prototype.pos = function (r, o, s) {
              var l = this;
              if (!l.ctx || !l.ctx.listener) return l;
              if (
                ((o = typeof o != "number" ? l._pos[1] : o),
                (s = typeof s != "number" ? l._pos[2] : s),
                typeof r == "number")
              )
                ((l._pos = [r, o, s]),
                  typeof l.ctx.listener.positionX < "u"
                    ? (l.ctx.listener.positionX.setTargetAtTime(
                        l._pos[0],
                        Howler.ctx.currentTime,
                        0.1,
                      ),
                      l.ctx.listener.positionY.setTargetAtTime(
                        l._pos[1],
                        Howler.ctx.currentTime,
                        0.1,
                      ),
                      l.ctx.listener.positionZ.setTargetAtTime(
                        l._pos[2],
                        Howler.ctx.currentTime,
                        0.1,
                      ))
                    : l.ctx.listener.setPosition(
                        l._pos[0],
                        l._pos[1],
                        l._pos[2],
                      ));
              else return l._pos;
              return l;
            }),
            (HowlerGlobal.prototype.orientation = function (r, o, s, l, c, _) {
              var f = this;
              if (!f.ctx || !f.ctx.listener) return f;
              var d = f._orientation;
              if (
                ((o = typeof o != "number" ? d[1] : o),
                (s = typeof s != "number" ? d[2] : s),
                (l = typeof l != "number" ? d[3] : l),
                (c = typeof c != "number" ? d[4] : c),
                (_ = typeof _ != "number" ? d[5] : _),
                typeof r == "number")
              )
                ((f._orientation = [r, o, s, l, c, _]),
                  typeof f.ctx.listener.forwardX < "u"
                    ? (f.ctx.listener.forwardX.setTargetAtTime(
                        r,
                        Howler.ctx.currentTime,
                        0.1,
                      ),
                      f.ctx.listener.forwardY.setTargetAtTime(
                        o,
                        Howler.ctx.currentTime,
                        0.1,
                      ),
                      f.ctx.listener.forwardZ.setTargetAtTime(
                        s,
                        Howler.ctx.currentTime,
                        0.1,
                      ),
                      f.ctx.listener.upX.setTargetAtTime(
                        l,
                        Howler.ctx.currentTime,
                        0.1,
                      ),
                      f.ctx.listener.upY.setTargetAtTime(
                        c,
                        Howler.ctx.currentTime,
                        0.1,
                      ),
                      f.ctx.listener.upZ.setTargetAtTime(
                        _,
                        Howler.ctx.currentTime,
                        0.1,
                      ))
                    : f.ctx.listener.setOrientation(r, o, s, l, c, _));
              else return d;
              return f;
            }),
            (Howl.prototype.init = (function (r) {
              return function (o) {
                var s = this;
                return (
                  (s._orientation = o.orientation || [1, 0, 0]),
                  (s._stereo = o.stereo || null),
                  (s._pos = o.pos || null),
                  (s._pannerAttr = {
                    coneInnerAngle:
                      typeof o.coneInnerAngle < "u" ? o.coneInnerAngle : 360,
                    coneOuterAngle:
                      typeof o.coneOuterAngle < "u" ? o.coneOuterAngle : 360,
                    coneOuterGain:
                      typeof o.coneOuterGain < "u" ? o.coneOuterGain : 0,
                    distanceModel:
                      typeof o.distanceModel < "u"
                        ? o.distanceModel
                        : "inverse",
                    maxDistance:
                      typeof o.maxDistance < "u" ? o.maxDistance : 1e4,
                    panningModel:
                      typeof o.panningModel < "u" ? o.panningModel : "HRTF",
                    refDistance: typeof o.refDistance < "u" ? o.refDistance : 1,
                    rolloffFactor:
                      typeof o.rolloffFactor < "u" ? o.rolloffFactor : 1,
                  }),
                  (s._onstereo = o.onstereo ? [{ fn: o.onstereo }] : []),
                  (s._onpos = o.onpos ? [{ fn: o.onpos }] : []),
                  (s._onorientation = o.onorientation
                    ? [{ fn: o.onorientation }]
                    : []),
                  r.call(this, o)
                );
              };
            })(Howl.prototype.init)),
            (Howl.prototype.stereo = function (r, o) {
              var s = this;
              if (!s._webAudio) return s;
              if (s._state !== "loaded")
                return (
                  s._queue.push({
                    event: "stereo",
                    action: function () {
                      s.stereo(r, o);
                    },
                  }),
                  s
                );
              var l =
                typeof Howler.ctx.createStereoPanner > "u"
                  ? "spatial"
                  : "stereo";
              if (typeof o > "u")
                if (typeof r == "number")
                  ((s._stereo = r), (s._pos = [r, 0, 0]));
                else return s._stereo;
              for (var c = s._getSoundIds(o), _ = 0; _ < c.length; _++) {
                var f = s._soundById(c[_]);
                if (f)
                  if (typeof r == "number")
                    ((f._stereo = r),
                      (f._pos = [r, 0, 0]),
                      f._node &&
                        ((f._pannerAttr.panningModel = "equalpower"),
                        (!f._panner || !f._panner.pan) && n(f, l),
                        l === "spatial"
                          ? typeof f._panner.positionX < "u"
                            ? (f._panner.positionX.setValueAtTime(
                                r,
                                Howler.ctx.currentTime,
                              ),
                              f._panner.positionY.setValueAtTime(
                                0,
                                Howler.ctx.currentTime,
                              ),
                              f._panner.positionZ.setValueAtTime(
                                0,
                                Howler.ctx.currentTime,
                              ))
                            : f._panner.setPosition(r, 0, 0)
                          : f._panner.pan.setValueAtTime(
                              r,
                              Howler.ctx.currentTime,
                            )),
                      s._emit("stereo", f._id));
                  else return f._stereo;
              }
              return s;
            }),
            (Howl.prototype.pos = function (r, o, s, l) {
              var c = this;
              if (!c._webAudio) return c;
              if (c._state !== "loaded")
                return (
                  c._queue.push({
                    event: "pos",
                    action: function () {
                      c.pos(r, o, s, l);
                    },
                  }),
                  c
                );
              if (
                ((o = typeof o != "number" ? 0 : o),
                (s = typeof s != "number" ? -0.5 : s),
                typeof l > "u")
              )
                if (typeof r == "number") c._pos = [r, o, s];
                else return c._pos;
              for (var _ = c._getSoundIds(l), f = 0; f < _.length; f++) {
                var d = c._soundById(_[f]);
                if (d)
                  if (typeof r == "number")
                    ((d._pos = [r, o, s]),
                      d._node &&
                        ((!d._panner || d._panner.pan) && n(d, "spatial"),
                        typeof d._panner.positionX < "u"
                          ? (d._panner.positionX.setValueAtTime(
                              r,
                              Howler.ctx.currentTime,
                            ),
                            d._panner.positionY.setValueAtTime(
                              o,
                              Howler.ctx.currentTime,
                            ),
                            d._panner.positionZ.setValueAtTime(
                              s,
                              Howler.ctx.currentTime,
                            ))
                          : d._panner.setPosition(r, o, s)),
                      c._emit("pos", d._id));
                  else return d._pos;
              }
              return c;
            }),
            (Howl.prototype.orientation = function (r, o, s, l) {
              var c = this;
              if (!c._webAudio) return c;
              if (c._state !== "loaded")
                return (
                  c._queue.push({
                    event: "orientation",
                    action: function () {
                      c.orientation(r, o, s, l);
                    },
                  }),
                  c
                );
              if (
                ((o = typeof o != "number" ? c._orientation[1] : o),
                (s = typeof s != "number" ? c._orientation[2] : s),
                typeof l > "u")
              )
                if (typeof r == "number") c._orientation = [r, o, s];
                else return c._orientation;
              for (var _ = c._getSoundIds(l), f = 0; f < _.length; f++) {
                var d = c._soundById(_[f]);
                if (d)
                  if (typeof r == "number")
                    ((d._orientation = [r, o, s]),
                      d._node &&
                        (d._panner ||
                          (d._pos || (d._pos = c._pos || [0, 0, -0.5]),
                          n(d, "spatial")),
                        typeof d._panner.orientationX < "u"
                          ? (d._panner.orientationX.setValueAtTime(
                              r,
                              Howler.ctx.currentTime,
                            ),
                            d._panner.orientationY.setValueAtTime(
                              o,
                              Howler.ctx.currentTime,
                            ),
                            d._panner.orientationZ.setValueAtTime(
                              s,
                              Howler.ctx.currentTime,
                            ))
                          : d._panner.setOrientation(r, o, s)),
                      c._emit("orientation", d._id));
                  else return d._orientation;
              }
              return c;
            }),
            (Howl.prototype.pannerAttr = function () {
              var r = this,
                o = arguments,
                s,
                l,
                c;
              if (!r._webAudio) return r;
              if (o.length === 0) return r._pannerAttr;
              if (o.length === 1)
                if (typeof o[0] == "object")
                  ((s = o[0]),
                    typeof l > "u" &&
                      (s.pannerAttr ||
                        (s.pannerAttr = {
                          coneInnerAngle: s.coneInnerAngle,
                          coneOuterAngle: s.coneOuterAngle,
                          coneOuterGain: s.coneOuterGain,
                          distanceModel: s.distanceModel,
                          maxDistance: s.maxDistance,
                          refDistance: s.refDistance,
                          rolloffFactor: s.rolloffFactor,
                          panningModel: s.panningModel,
                        }),
                      (r._pannerAttr = {
                        coneInnerAngle:
                          typeof s.pannerAttr.coneInnerAngle < "u"
                            ? s.pannerAttr.coneInnerAngle
                            : r._coneInnerAngle,
                        coneOuterAngle:
                          typeof s.pannerAttr.coneOuterAngle < "u"
                            ? s.pannerAttr.coneOuterAngle
                            : r._coneOuterAngle,
                        coneOuterGain:
                          typeof s.pannerAttr.coneOuterGain < "u"
                            ? s.pannerAttr.coneOuterGain
                            : r._coneOuterGain,
                        distanceModel:
                          typeof s.pannerAttr.distanceModel < "u"
                            ? s.pannerAttr.distanceModel
                            : r._distanceModel,
                        maxDistance:
                          typeof s.pannerAttr.maxDistance < "u"
                            ? s.pannerAttr.maxDistance
                            : r._maxDistance,
                        refDistance:
                          typeof s.pannerAttr.refDistance < "u"
                            ? s.pannerAttr.refDistance
                            : r._refDistance,
                        rolloffFactor:
                          typeof s.pannerAttr.rolloffFactor < "u"
                            ? s.pannerAttr.rolloffFactor
                            : r._rolloffFactor,
                        panningModel:
                          typeof s.pannerAttr.panningModel < "u"
                            ? s.pannerAttr.panningModel
                            : r._panningModel,
                      })));
                else
                  return (
                    (c = r._soundById(parseInt(o[0], 10))),
                    c ? c._pannerAttr : r._pannerAttr
                  );
              else o.length === 2 && ((s = o[0]), (l = parseInt(o[1], 10)));
              for (var _ = r._getSoundIds(l), f = 0; f < _.length; f++)
                if (((c = r._soundById(_[f])), c)) {
                  var d = c._pannerAttr;
                  d = {
                    coneInnerAngle:
                      typeof s.coneInnerAngle < "u"
                        ? s.coneInnerAngle
                        : d.coneInnerAngle,
                    coneOuterAngle:
                      typeof s.coneOuterAngle < "u"
                        ? s.coneOuterAngle
                        : d.coneOuterAngle,
                    coneOuterGain:
                      typeof s.coneOuterGain < "u"
                        ? s.coneOuterGain
                        : d.coneOuterGain,
                    distanceModel:
                      typeof s.distanceModel < "u"
                        ? s.distanceModel
                        : d.distanceModel,
                    maxDistance:
                      typeof s.maxDistance < "u"
                        ? s.maxDistance
                        : d.maxDistance,
                    refDistance:
                      typeof s.refDistance < "u"
                        ? s.refDistance
                        : d.refDistance,
                    rolloffFactor:
                      typeof s.rolloffFactor < "u"
                        ? s.rolloffFactor
                        : d.rolloffFactor,
                    panningModel:
                      typeof s.panningModel < "u"
                        ? s.panningModel
                        : d.panningModel,
                  };
                  var g = c._panner;
                  (g ||
                    (c._pos || (c._pos = r._pos || [0, 0, -0.5]),
                    n(c, "spatial"),
                    (g = c._panner)),
                    (g.coneInnerAngle = d.coneInnerAngle),
                    (g.coneOuterAngle = d.coneOuterAngle),
                    (g.coneOuterGain = d.coneOuterGain),
                    (g.distanceModel = d.distanceModel),
                    (g.maxDistance = d.maxDistance),
                    (g.refDistance = d.refDistance),
                    (g.rolloffFactor = d.rolloffFactor),
                    (g.panningModel = d.panningModel));
                }
              return r;
            }),
            (Sound.prototype.init = (function (r) {
              return function () {
                var o = this,
                  s = o._parent;
                ((o._orientation = s._orientation),
                  (o._stereo = s._stereo),
                  (o._pos = s._pos),
                  (o._pannerAttr = s._pannerAttr),
                  r.call(this),
                  o._stereo
                    ? s.stereo(o._stereo)
                    : o._pos && s.pos(o._pos[0], o._pos[1], o._pos[2], o._id));
              };
            })(Sound.prototype.init)),
            (Sound.prototype.reset = (function (r) {
              return function () {
                var o = this,
                  s = o._parent;
                return (
                  (o._orientation = s._orientation),
                  (o._stereo = s._stereo),
                  (o._pos = s._pos),
                  (o._pannerAttr = s._pannerAttr),
                  o._stereo
                    ? s.stereo(o._stereo)
                    : o._pos
                      ? s.pos(o._pos[0], o._pos[1], o._pos[2], o._id)
                      : o._panner &&
                        (o._panner.disconnect(0),
                        (o._panner = void 0),
                        s._refreshBuffer(o)),
                  r.call(this)
                );
              };
            })(Sound.prototype.reset)));
          var n = function (r, o) {
            ((o = o || "spatial"),
              o === "spatial"
                ? ((r._panner = Howler.ctx.createPanner()),
                  (r._panner.coneInnerAngle = r._pannerAttr.coneInnerAngle),
                  (r._panner.coneOuterAngle = r._pannerAttr.coneOuterAngle),
                  (r._panner.coneOuterGain = r._pannerAttr.coneOuterGain),
                  (r._panner.distanceModel = r._pannerAttr.distanceModel),
                  (r._panner.maxDistance = r._pannerAttr.maxDistance),
                  (r._panner.refDistance = r._pannerAttr.refDistance),
                  (r._panner.rolloffFactor = r._pannerAttr.rolloffFactor),
                  (r._panner.panningModel = r._pannerAttr.panningModel),
                  typeof r._panner.positionX < "u"
                    ? (r._panner.positionX.setValueAtTime(
                        r._pos[0],
                        Howler.ctx.currentTime,
                      ),
                      r._panner.positionY.setValueAtTime(
                        r._pos[1],
                        Howler.ctx.currentTime,
                      ),
                      r._panner.positionZ.setValueAtTime(
                        r._pos[2],
                        Howler.ctx.currentTime,
                      ))
                    : r._panner.setPosition(r._pos[0], r._pos[1], r._pos[2]),
                  typeof r._panner.orientationX < "u"
                    ? (r._panner.orientationX.setValueAtTime(
                        r._orientation[0],
                        Howler.ctx.currentTime,
                      ),
                      r._panner.orientationY.setValueAtTime(
                        r._orientation[1],
                        Howler.ctx.currentTime,
                      ),
                      r._panner.orientationZ.setValueAtTime(
                        r._orientation[2],
                        Howler.ctx.currentTime,
                      ))
                    : r._panner.setOrientation(
                        r._orientation[0],
                        r._orientation[1],
                        r._orientation[2],
                      ))
                : ((r._panner = Howler.ctx.createStereoPanner()),
                  r._panner.pan.setValueAtTime(
                    r._stereo,
                    Howler.ctx.currentTime,
                  )),
              r._panner.connect(r._node),
              r._paused || r._parent.pause(r._id, !0).play(r._id, !0));
          };
        })();
      })(In)),
    In
  );
}
var Br = Ta(),
  wa = Vt(
    '<div class="flex gap-0.5 items-center"><span class="rounded-full size-8 font-sans font-bold bg-bg-dark/80 outline-3 shadow-under outline-border text-xl border-3 border-fg flex items-center justify-center"> </span> <span class="text-shadow-border text-3xl font-sans tracking-tight italic"><!></span></div>',
  );
function Vr(e, n) {
  var r = wa(),
    o = j(r),
    s = j(o, !0);
  Z(o);
  var l = oe(o, 2),
    c = j(l);
  (Wr(c, () => n.children), Z(l), Z(r), Ft(() => xt(s, n.key)), Le(e, r));
}
var xa = Vt(
  '<button><span><!></span> <div class="flex justify-center items-center rounded-full h-8 w-24 bg-black text-fg font-new-rodin text-xl font-normal"> </div></button>',
);
function zr(e, n) {
  Gn(n, !0);
  let r = Ts(n, "value", 15, !0);
  var o = xa(),
    s = j(o),
    l = j(s);
  (Wr(l, () => n.children), Z(s));
  var c = oe(s, 2),
    _ = j(c, !0);
  (Z(c),
    Z(o),
    Ft(
      (f) => {
        (Yn(o, 1, f), xt(_, r() ? "On" : "Off"));
      },
      [
        () =>
          jr(
            _o(
              "flex gap-8 items-center justify-between w-[32rem] py-2 px-6 rounded-md font-skip font-bold text-2xl cursor-pointer",
              {
                "bg-fg text-bg text-muted": n.isSelected,
                "text-button-3": !n.isSelected,
              },
            ),
          ),
      ],
    ),
    qn("click", o, () => r(!r())),
    En("mouseenter", o, function (...f) {
      n.onSelect?.apply(this, f);
    }),
    En("focus", o, function (...f) {
      n.onSelect?.apply(this, f);
    }),
    Le(e, o),
    Un());
}
Xn(["click"]);
var Aa = Vt(
    '<div class="fixed bg-bg/90 size-full flex flex-col gap-32 justify-center items-center z-20"><div class="rotate-3 space-y-2"><h1 class="bg-fg text-bg px-6 py-4 rounded-md text-6xl tracking-[-0.08em]">PERSONA 3 RELOAD<br/> PAUSE MENU</h1> <h2 class="flex items-center w-full gap-2 italic text-xl font-new-rodin text-shadow-under"><span>Recreated with Svelte</span> <hr class="border border-fg grow shadow-under"/> <a href="https://deltea.space">By Brskyng</a></h2></div> <div class="flex flex-col gap-2 relative"><!> <!> <div class="w-[32rem] h-12 bg-red -z-1 absolute -top-2 -right-1 rounded-md"></div></div> <button class="text-6xl flex gap-4 cursor-pointer"><span class="tracking-[-0.05em]">ENTER</span> <iconify-icon></iconify-icon></button></div>',
    2,
  ),
  ka = Vt(
    '<main class="h-screen w-screen relative overflow-hidden"><div class="size-full bg-bg fixed xl:hidden flex flex-col justify-center items-center z-100 font-skip font-bold text-2xl px-8"><p>Sorry, this website is not supported for for your device.</p> <p>Try viewing this site on a computer!</p></div> <!>  <video autoplay="" muted="" loop="" playsinline="" src="./background.mp4" class="fixed h-full object-cover object-left -z-10"></video> <div class="3xl:left-[55rem] left-[42rem] flex flex-col items-start justify-center h-full relative -space-y-32"></div> <div class="absolute bottom-0 right-0 font-new-rodin flex flex-col items-start z-10"><p class="italic text-3xl pr-20 text-shadow-under"> </p> <div class="flex items-center w-full gap-1"><span class="text-shadow-under">Command</span> <hr class="border border-fg grow shadow-under"/></div> <div class="flex gap-4 items-center justify-end w-full pr-20 mt-4 mb-6 text-shadow-under"><!> <!></div></div> <div class="absolute rotate-90 tracking-[-0.2em] text-muted italic" style="left: -4.5rem; top: -18rem; font-size: 37vh;"><span class="z-1"> </span></div></main>',
    2,
  );
function Da(e, n) {
  Gn(n, !0);
  const r = [
      {
        name: "SKILL",
        description: "Use a Skill",
        rotation: -25,
        zIndex: 1,
        offsetX: -60,
        offsetY: 55,
      },
      {
        name: "ITEM",
        description: "View/Use Items",
        rotation: -15,
        zIndex: 0,
        offsetX: 0,
        offsetY: 30,
      },
      {
        name: "EQUIP",
        description: "View/Change Equipment",
        rotation: -20,
        zIndex: 1,
        offsetX: -50,
        offsetY: 35,
      },
      {
        name: "PERSONA",
        description: "View/Change Personas",
        rotation: -15,
        zIndex: 2,
        offsetX: -80,
        offsetY: 40,
      },
      {
        name: "STATS",
        description: "View Stats/Organize Party",
        rotation: 0,
        zIndex: 0,
        offsetX: 0,
        offsetY: 15,
      },
      {
        name: "QUEST",
        description: "View Requests",
        rotation: -14,
        zIndex: 1,
        offsetX: -40,
        offsetY: 20,
      },
      {
        name: "SOCIAL LINK",
        description: "View Social Links",
        rotation: -8,
        zIndex: 2,
        offsetX: -20,
        offsetY: 20,
      },
      {
        name: "CALENDAR",
        description: "View Calendar",
        rotation: -5,
        zIndex: 1,
        offsetX: -60,
        offsetY: 10,
      },
      {
        name: "SYSTEM",
        description: "View Settings",
        rotation: 8,
        zIndex: 0,
        offsetX: 0,
        offsetY: 0,
      },
    ],
    o = [
      "Changing Seasons -Reload-.mp3",
      "Color Your Night.mp3",
      "Full Moon Full Life.mp3",
      "It's Going Down Now.mp3",
      "Mass Destruction -Reload-.mp3",
      "When The Moon's Reaching Out Stars -Reload-.mp3",
      "ã‚­ãƒŸã®è¨˜æ†¶ -Reload-.mp3",
      "å…¨ã¦ã®äººã®é­‚ã®æˆ¦ã„.mp3",
      "å·Œæˆ¸å°åˆ†å¯® -Reload-.mp3",
    ];
  let s,
    l = rt(!1),
    c = rt(!0),
    _ = rt(!0),
    f = rt(0),
    d = rt(void 0),
    g = rt(void 0),
    t = rt(0);
  const i = new Br.Howl({
    src: [new URL("../../../sfx/navigation.wav", import.meta.url).href],
    volume: 0.5,
  });
  function a(T) {
    T !== q(f) &&
      (nt(f, T, !0), nt(d, document.getElementById(`option-${T}`), !0), h());
  }
  function u(T) {
    T !== q(t) &&
      (nt(t, T, !0),
      zn(q(g), { translateY: T * 56, duration: 100, easing: "easeOutQuad" }));
  }
  function p() {
    if ((nt(l, !0), q(_) && s.play(), q(c))) {
      const T = Math.floor(Math.random() * o.length);
      new Br.Howl({
        src: `/music/${o[T]}`,
        loop: !0,
        autoplay: !0,
        volume: 0.5,
      });
    }
  }
  function h() {
    q(_) && i.play();
  }
  qr(() => {
    (a(0),
      document.addEventListener("keydown", (T) => {
        q(l) &&
          (T.key === "ArrowDown" || T.key === "s"
            ? a((q(f) + 1) % r.length)
            : (T.key === "ArrowUp" || T.key === "w") &&
              a((q(f) - 1 + r.length) % r.length));
      }));
  });
  var m = ka(),
    v = oe(j(m), 2);
  {
    var x = (T) => {
      var O = Aa(),
        z = oe(j(O), 2),
        ie = j(z);
      {
        let pe = Pt(() => q(t) === 0);
        zr(ie, {
          onSelect: () => u(0),
          get isSelected() {
            return q(pe);
          },
          get value() {
            return q(c);
          },
          set value(de) {
            (nt(c, de, !0),
              document.dispatchEvent(
                new CustomEvent("menu-music-toggle", {
                  detail: { enabled: de },
                }),
              ));
          },
          children: (de, G) => {
            Xt();
            var F = Gt("Toggle Music");
            Le(de, F);
          },
          $$slots: { default: !0 },
        });
      }
      var I = oe(ie, 2);
      {
        let pe = Pt(() => q(t) === 1);
        zr(I, {
          onSelect: () => u(1),
          get isSelected() {
            return q(pe);
          },
          get value() {
            return q(_);
          },
          set value(de) {
            (nt(_, de, !0),
              document.dispatchEvent(
                new CustomEvent("menu-sfx-toggle", {
                  detail: { enabled: de },
                }),
              ));
          },
          children: (de, G) => {
            Xt();
            var F = Gt("Toggle SFX");
            Le(de, F);
          },
          $$slots: { default: !0 },
        });
      }
      var y = oe(I, 2);
      (lt(
        y,
        (pe) => nt(g, pe),
        () => q(g),
      ),
        Z(z));
      var ne = oe(z, 2),
        ue = oe(j(ne), 2);
      (Fs(ue, "icon", "mdi:arrow-right-bold"),
        Yn(ue, 1, " text-6xl"),
        Z(ne),
        Z(O),
        qn("click", ne, p),
        Os(3, O, () => ya),
        Le(T, O));
    };
    Yr(v, (T) => {
      q(l) || T(x);
    });
  }
  var k = oe(v, 2);
  lt(
    k,
    (T) => (s = T),
    () => s,
  );
  var C = oe(k, 2);
  (As(
    C,
    21,
    () => r,
    ws,
    (T, O, z) => {
      {
        let ie = Pt(() => q(f) === z);
        va(T, {
          index: z,
          get isSelected() {
            return q(ie);
          },
          onSelect: () => a(z),
          get option() {
            return q(O);
          },
        });
      }
    },
  ),
    Z(C));
  var R = oe(C, 2),
    D = j(R),
    b = j(D, !0);
  Z(D);
  var w = oe(D, 4),
    J = j(w);
  Vr(J, {
    key: "B",
    children: (T, O) => {
      Xt();
      var z = Gt("Confirm");
      Le(T, z);
    },
  });
  var W = oe(J, 2);
  (Vr(W, {
    key: "A",
    children: (T, O) => {
      Xt();
      var z = Gt("Close");
      Le(T, z);
    },
  }),
    Z(w),
    Z(R));
  var se = oe(R, 2),
    ce = j(se),
    te = j(ce);
  (Z(ce),
    Z(se),
    Z(m),
    Ft(() => {
      (xt(b, r[q(f)].description), xt(te, `0${q(f) + 1}`));
    }),
    Le(e, m),
    Un());
}
Xn(["click"]);
export { Da as component };
