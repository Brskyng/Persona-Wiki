import { b as p, E as t } from "./ET-Q4asq.js";
import { B as c } from "./Di5h7Nt7.js";
function E(r, s, ...a) {
  var e = new c(r);
  p(() => {
    const n = s() ?? null;
    e.ensure(n, n && ((o) => n(o, ...a)));
  }, t);
}
export { E as s };
