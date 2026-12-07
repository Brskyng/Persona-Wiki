import {
  b as N,
  h as I,
  g as Y,
  E as M,
  i as x,
  H as q,
  j as w,
  k as C,
  l as F,
  n as R,
  o as H,
  q as U,
  u as o,
  t as z,
  S as O,
  v as G,
  w as $,
  P as j,
  x as T,
  y as J,
  z as K,
  A as Z,
  B as y,
  D as Q,
  C as V,
  F as W,
  G as X,
  I as m,
  J as k,
  K as p,
  L as rr,
  M as ar,
} from "./ET-Q4asq.js";
import { B as er } from "./Di5h7Nt7.js";
function tr(r, a, s = !1) {
  I && Y();
  var u = new er(r),
    n = s ? M : 0;
  function e(d, t) {
    if (I) {
      const _ = x(r);
      var f;
      if (
        (_ === q
          ? (f = 0)
          : _ === w
            ? (f = !1)
            : (f = parseInt(_.substring(1))),
        d !== f)
      ) {
        var l = C();
        (F(l), (u.anchor = l), R(!1), u.ensure(d, t), R(!0));
        return;
      }
    }
    u.ensure(d, t);
  }
  N(() => {
    var d = !1;
    (a((t, f = 0) => {
      ((d = !0), e(f, t));
    }),
      d || e(!1, null));
  }, n);
}
function h(r, a) {
  return r === a || r?.[O] === a;
}
function fr(r = {}, a, s, u) {
  return (
    H(() => {
      var n, e;
      return (
        U(() => {
          ((n = e),
            (e = []),
            o(() => {
              r !== s(...e) &&
                (a(r, ...e), n && h(s(...n), r) && a(null, ...n));
            }));
        }),
        () => {
          z(() => {
            e && h(s(...e), r) && a(null, ...e);
          });
        }
      );
    }),
    r
  );
}
let b = !1;
function ir(r) {
  var a = b;
  try {
    return ((b = !1), [r(), b]);
  } finally {
    b = a;
  }
}
function ur(r, a, s, u) {
  var n = !W || (s & X) !== 0,
    e = (s & V) !== 0,
    d = (s & rr) !== 0,
    t = u,
    f = !0,
    l = () => (f && ((f = !1), (t = d ? o(u) : u)), t),
    _;
  if (e) {
    var D = O in r || ar in r;
    _ = G(r, a)?.set ?? (D && a in r ? (i) => (r[a] = i) : void 0);
  }
  var c,
    A = !1;
  (e ? ([c, A] = ir(() => r[a])) : (c = r[a]),
    c === void 0 && u !== void 0 && ((c = l()), _ && (n && $(), _(c))));
  var v;
  if (
    (n
      ? (v = () => {
          var i = r[a];
          return i === void 0 ? l() : ((f = !0), i);
        })
      : (v = () => {
          var i = r[a];
          return (i !== void 0 && (t = void 0), i === void 0 ? t : i);
        }),
    n && (s & j) === 0)
  )
    return v;
  if (_) {
    var L = r.$$legacy;
    return function (i, g) {
      return arguments.length > 0
        ? ((!n || !g || L || A) && _(g ? v() : i), i)
        : v();
    };
  }
  var P = !1,
    S = ((s & m) !== 0 ? k : p)(() => ((P = !1), v()));
  e && T(S);
  var B = y;
  return function (i, g) {
    if (arguments.length > 0) {
      const E = g ? T(S) : n && e ? J(i) : i;
      return (K(S, E), (P = !0), t !== void 0 && (t = E), i);
    }
    return (Z && P) || (B.f & Q) !== 0 ? S.v : T(S);
  };
}
export { fr as b, tr as i, ur as p };
