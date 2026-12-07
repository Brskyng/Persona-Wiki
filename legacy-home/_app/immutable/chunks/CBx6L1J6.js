import {
  a9 as re,
  x as J,
  q as se,
  aa as U,
  u as ie,
  ab as q,
  t as T,
  f as g,
  h as v,
  B as m,
  ac as P,
  b as ae,
  g as ne,
  j as fe,
  ad as V,
  e as p,
  a as X,
  ae as x,
  p as F,
  m as oe,
  af as W,
  ag as he,
  ah as j,
  ai as le,
  aj as de,
  ak as A,
  al as N,
  am as z,
  an as ce,
  ao as K,
  X as Q,
  ap as ue,
  d as I,
  l as O,
  aq as _e,
  k as pe,
  ar as R,
  E as ge,
  as as ve,
  at as ye,
  au as be,
  av as me,
  aw as Ee,
  ax as we,
  ay as M,
  O as Te,
  az as Z,
  H as Re,
  aA as Se,
  aB as Y,
  n as S,
  aC as De,
  aD as Ae,
  aE as Ne,
  aF as Oe,
  a2 as ke,
  aG as xe,
  aH as Fe,
  a5 as Ie,
} from "./ET-Q4asq.js";
import { b as Me } from "./CYBq19F8.js";
function Ye(t) {
  let e = 0,
    r = U(0),
    i;
  return () => {
    re() &&
      (J(r),
      se(
        () => (
          e === 0 && (i = ie(() => t(() => q(r)))),
          (e += 1),
          () => {
            T(() => {
              ((e -= 1), e === 0 && (i?.(), (i = void 0), q(r)));
            });
          }
        ),
      ));
  };
}
var Be = ge | ve;
function He(t, e, r, i) {
  new Le(t, e, r, i);
}
class Le {
  parent;
  is_pending = !1;
  transform_error;
  #t;
  #g = v ? g : null;
  #i;
  #h;
  #e;
  #a = null;
  #r = null;
  #s = null;
  #n = null;
  #l = 0;
  #o = 0;
  #d = !1;
  #c = new Set();
  #u = new Set();
  #f = null;
  #b = Ye(
    () => (
      (this.#f = U(this.#l)),
      () => {
        this.#f = null;
      }
    ),
  );
  constructor(e, r, i, a) {
    ((this.#t = e),
      (this.#i = r),
      (this.#h = (s) => {
        var n = m;
        ((n.b = this), (n.f |= P), i(s));
      }),
      (this.parent = m.b),
      (this.transform_error = a ?? this.parent?.transform_error ?? ((s) => s)),
      (this.#e = ae(() => {
        if (v) {
          const s = this.#g;
          ne();
          const n = s.data === fe;
          if (s.data.startsWith(V)) {
            const f = JSON.parse(s.data.slice(V.length));
            this.#E(f);
          } else n ? this.#w() : this.#m();
        } else this.#v();
      }, Be)),
      v && (this.#t = g));
  }
  #m() {
    try {
      this.#a = p(() => this.#h(this.#t));
    } catch (e) {
      this.error(e);
    }
  }
  #E(e) {
    const r = this.#i.failed;
    r &&
      (this.#s = p(() => {
        r(
          this.#t,
          () => e,
          () => () => {},
        );
      }));
  }
  #w() {
    const e = this.#i.pending;
    e &&
      ((this.is_pending = !0),
      (this.#r = p(() => e(this.#t))),
      T(() => {
        var r = (this.#n = document.createDocumentFragment()),
          i = X();
        (r.append(i),
          (this.#a = this.#p(() => (x.ensure(), p(() => this.#h(i))))),
          this.#o === 0 &&
            (this.#t.before(r),
            (this.#n = null),
            F(this.#r, () => {
              this.#r = null;
            }),
            this.#_()));
      }));
  }
  #v() {
    try {
      if (
        ((this.is_pending = this.has_pending_snippet()),
        (this.#o = 0),
        (this.#l = 0),
        (this.#a = p(() => {
          this.#h(this.#t);
        })),
        this.#o > 0)
      ) {
        var e = (this.#n = document.createDocumentFragment());
        oe(this.#a, e);
        const r = this.#i.pending;
        this.#r = p(() => r(this.#t));
      } else this.#_();
    } catch (r) {
      this.error(r);
    }
  }
  #_() {
    this.is_pending = !1;
    for (const e of this.#c) (W(e, he), j(e));
    for (const e of this.#u) (W(e, le), j(e));
    (this.#c.clear(), this.#u.clear());
  }
  defer_effect(e) {
    de(e, this.#c, this.#u);
  }
  is_rendered() {
    return !this.is_pending && (!this.parent || this.parent.is_rendered());
  }
  has_pending_snippet() {
    return !!this.#i.pending;
  }
  #p(e) {
    var r = m,
      i = K,
      a = Q;
    (A(this.#e), N(this.#e), z(this.#e.ctx));
    try {
      return e();
    } catch (s) {
      return (ce(s), null);
    } finally {
      (A(r), N(i), z(a));
    }
  }
  #y(e) {
    if (!this.has_pending_snippet()) {
      this.parent && this.parent.#y(e);
      return;
    }
    ((this.#o += e),
      this.#o === 0 &&
        (this.#_(),
        this.#r &&
          F(this.#r, () => {
            this.#r = null;
          }),
        this.#n && (this.#t.before(this.#n), (this.#n = null))));
  }
  update_pending_count(e) {
    (this.#y(e),
      (this.#l += e),
      !(!this.#f || this.#d) &&
        ((this.#d = !0),
        T(() => {
          ((this.#d = !1), this.#f && ue(this.#f, this.#l));
        })));
  }
  get_effect_pending() {
    return (this.#b(), J(this.#f));
  }
  error(e) {
    var r = this.#i.onerror;
    let i = this.#i.failed;
    if (!r && !i) throw e;
    (this.#a && (I(this.#a), (this.#a = null)),
      this.#r && (I(this.#r), (this.#r = null)),
      this.#s && (I(this.#s), (this.#s = null)),
      v && (O(this.#g), _e(), O(pe())));
    var a = !1,
      s = !1;
    const n = () => {
        if (a) {
          be();
          return;
        }
        ((a = !0),
          s && ye(),
          this.#s !== null &&
            F(this.#s, () => {
              this.#s = null;
            }),
          this.#p(() => {
            (x.ensure(), this.#v());
          }));
      },
      c = (f) => {
        try {
          ((s = !0), r?.(f, n), (s = !1));
        } catch (o) {
          R(o, this.#e && this.#e.parent);
        }
        i &&
          (this.#s = this.#p(() => {
            x.ensure();
            try {
              return p(() => {
                var o = m;
                ((o.b = this),
                  (o.f |= P),
                  i(
                    this.#t,
                    () => f,
                    () => n,
                  ));
              });
            } catch (o) {
              return (R(o, this.#e.parent), null);
            }
          }));
      };
    T(() => {
      var f;
      try {
        f = this.transform_error(e);
      } catch (o) {
        R(o, this.#e && this.#e.parent);
        return;
      }
      f !== null && typeof f == "object" && typeof f.then == "function"
        ? f.then(c, (o) => R(o, this.#e && this.#e.parent))
        : c(f);
    });
  }
}
const Ce = ["touchstart", "touchmove"];
function qe(t) {
  return Ce.includes(t);
}
const w = Symbol("events"),
  ee = new Set(),
  B = new Set();
function Pe(t, e, r, i = {}) {
  function a(s) {
    if ((i.capture || H.call(e, s), !s.cancelBubble))
      return we(() => r?.call(this, s));
  }
  return (
    t.startsWith("pointer") || t.startsWith("touch") || t === "wheel"
      ? T(() => {
          e.addEventListener(t, a, i);
        })
      : e.addEventListener(t, a, i),
    a
  );
}
function ze(t, e, r, i, a) {
  var s = { capture: i, passive: a },
    n = Pe(t, e, r, s);
  (e === document.body ||
    e === window ||
    e === document ||
    e instanceof HTMLMediaElement) &&
    Ee(() => {
      e.removeEventListener(t, n, s);
    });
}
function $e(t, e, r) {
  (e[w] ??= {})[t] = r;
}
function Ge(t) {
  for (var e = 0; e < t.length; e++) ee.add(t[e]);
  for (var r of B) r(t);
}
let $ = null;
function H(t) {
  var e = this,
    r = e.ownerDocument,
    i = t.type,
    a = t.composedPath?.() || [],
    s = a[0] || t.target;
  $ = t;
  var n = 0,
    c = $ === t && t[w];
  if (c) {
    var f = a.indexOf(c);
    if (f !== -1 && (e === document || e === window)) {
      t[w] = e;
      return;
    }
    var o = a.indexOf(e);
    if (o === -1) return;
    f <= o && (n = f);
  }
  if (((s = a[n] || t.target), s !== e)) {
    me(t, "currentTarget", {
      configurable: !0,
      get() {
        return s || r;
      },
    });
    var y = K,
      E = m;
    (N(null), A(null));
    try {
      for (var _, l = []; s !== null;) {
        var h = s.assignedSlot || s.parentNode || s.host || null;
        try {
          var d = s[w]?.[i];
          d != null && (!s.disabled || t.target === s) && d.call(s, t);
        } catch (u) {
          _ ? l.push(u) : (_ = u);
        }
        if (t.cancelBubble || h === e || h === null) break;
        s = h;
      }
      if (_) {
        for (let u of l)
          queueMicrotask(() => {
            throw u;
          });
        throw _;
      }
    } finally {
      ((t[w] = e), delete t.currentTarget, N(y), A(E));
    }
  }
}
let G = !0;
function Je(t, e) {
  var r = e == null ? "" : typeof e == "object" ? e + "" : e;
  r !== (t.__t ??= t.nodeValue) && ((t.__t = r), (t.nodeValue = r + ""));
}
function Ve(t, e) {
  return te(t, e);
}
function Ue(t, e) {
  (M(), (e.intro = e.intro ?? !1));
  const r = e.target,
    i = v,
    a = g;
  try {
    for (var s = Te(r); s && (s.nodeType !== Z || s.data !== Re);) s = Se(s);
    if (!s) throw Y;
    (S(!0), O(s));
    const n = te(t, { ...e, anchor: s });
    return (S(!1), n);
  } catch (n) {
    if (
      n instanceof Error &&
      n.message
        .split(
          `
`,
        )
        .some((c) => c.startsWith("https://svelte.dev/e/"))
    )
      throw n;
    return (
      n !== Y && console.warn("Failed to hydrate: ", n),
      e.recover === !1 && De(),
      M(),
      Ae(r),
      S(!1),
      Ve(t, e)
    );
  } finally {
    (S(i), O(a));
  }
}
const D = new Map();
function te(
  t,
  {
    target: e,
    anchor: r,
    props: i = {},
    events: a,
    context: s,
    intro: n = !0,
    transformError: c,
  },
) {
  M();
  var f = void 0,
    o = Ne(() => {
      var y = r ?? e.appendChild(X());
      He(
        y,
        { pending: () => {} },
        (l) => {
          ke({});
          var h = Q;
          if (
            (s && (h.c = s),
            a && (i.$$events = a),
            v && Me(l, null),
            (G = n),
            (f = t(l, i) || {}),
            (G = !0),
            v &&
              ((m.nodes.end = g),
              g === null || g.nodeType !== Z || g.data !== xe))
          )
            throw (Fe(), Y);
          Ie();
        },
        c,
      );
      var E = new Set(),
        _ = (l) => {
          for (var h = 0; h < l.length; h++) {
            var d = l[h];
            if (!E.has(d)) {
              E.add(d);
              var u = qe(d);
              for (const k of [e, document]) {
                var b = D.get(k);
                b === void 0 && ((b = new Map()), D.set(k, b));
                var C = b.get(d);
                C === void 0
                  ? (k.addEventListener(d, H, { passive: u }), b.set(d, 1))
                  : b.set(d, C + 1);
              }
            }
          }
        };
      return (
        _(Oe(ee)),
        B.add(_),
        () => {
          for (var l of E)
            for (const u of [e, document]) {
              var h = D.get(u),
                d = h.get(l);
              --d == 0
                ? (u.removeEventListener(l, H),
                  h.delete(l),
                  h.size === 0 && D.delete(u))
                : h.set(l, d);
            }
          (B.delete(_), y !== r && y.parentNode?.removeChild(y));
        }
      );
    });
  return (L.set(f, o), f);
}
let L = new WeakMap();
function Xe(t, e) {
  const r = L.get(t);
  return r ? (L.delete(t), r(e)) : Promise.resolve();
}
export {
  G as a,
  $e as b,
  Ge as d,
  ze as e,
  Ue as h,
  Ve as m,
  Je as s,
  Xe as u,
};
