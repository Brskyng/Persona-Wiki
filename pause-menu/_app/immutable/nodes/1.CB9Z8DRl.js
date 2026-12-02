import { a as b, f as x } from "../chunks/CYBq19F8.js";
import {
  X as k,
  Y as $,
  Z as i,
  u as y,
  _ as l,
  $ as E,
  x as v,
  a0 as J,
  J as X,
  a1 as Y,
  a2 as Z,
  a3 as j,
  a4 as q,
  a5 as w,
  a6 as u,
  a7 as m,
  a8 as z,
} from "../chunks/ET-Q4asq.js";
import { s as _ } from "../chunks/CBx6L1J6.js";
import { s as A, p as g } from "../chunks/B6AZSdb2.js";
function B(r = !1) {
  const t = k,
    e = t.l.u;
  if (!e) return;
  let s = () => J(t.s);
  if (r) {
    let o = 0,
      a = {};
    const f = X(() => {
      let p = !1;
      const c = t.s;
      for (const n in c) c[n] !== a[n] && ((a[n] = c[n]), (p = !0));
      return (p && o++, o);
    });
    s = () => v(f);
  }
  (e.b.length &&
    $(() => {
      (d(t, s), l(e.b));
    }),
    i(() => {
      const o = y(() => e.m.map(E));
      return () => {
        for (const a of o) typeof a == "function" && a();
      };
    }),
    e.a.length &&
      i(() => {
        (d(t, s), l(e.a));
      }));
}
function d(r, t) {
  if (r.l.s) for (const e of r.l.s) v(e);
  t();
}
Y();
const C = {
  get error() {
    return g.error;
  },
  get status() {
    return g.status;
  },
};
A.updated.check;
const h = C;
var D = x("<h1> </h1> <p> </p>", 1);
function K(r, t) {
  (Z(t, !1), B());
  var e = D(),
    s = j(e),
    o = u(s, !0);
  m(s);
  var a = z(s, 2),
    f = u(a, !0);
  (m(a),
    q(() => {
      (_(o, h.status), _(f, h.error?.message));
    }),
    b(r, e),
    w());
}
export { K as component };
