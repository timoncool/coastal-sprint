const co = "strudel.log";
let JA = 1e3, ac, cc;
function Xr(e, t = "cyclist") {
  gt(`[${t}] error: ${e.message}`);
}
function gt(e, t, n = {}) {
  let r = performance.now();
  ac === e && r - cc < JA || (ac = e, cc = r, console.log(`%c${e}`, "background-color: black;color:white;border-radius:15px"), typeof document < "u" && typeof CustomEvent < "u" && document.dispatchEvent(
    new CustomEvent(co, {
      detail: {
        message: e,
        type: t,
        data: n
      }
    })
  ));
}
gt.key = co;
typeof BigInt > "u" && (BigInt = function(e) {
  if (isNaN(e)) throw new Error("");
  return e;
});
const le = BigInt(0), Pe = BigInt(1), hs = BigInt(2), ku = BigInt(5), Bt = BigInt(10), qA = 2e3, q = {
  s: Pe,
  n: le,
  d: Pe
};
function xn(e, t) {
  try {
    e = BigInt(e);
  } catch {
    throw Wn();
  }
  return e * t;
}
function Qt(e) {
  return typeof e == "bigint" ? e : Math.floor(e);
}
function et(e, t) {
  if (t === le)
    throw lo();
  const n = Object.create(Ue.prototype);
  n.s = e < le ? -Pe : Pe, e = e < le ? -e : e;
  const r = nr(e, t);
  return n.n = e / r, n.d = t / r, n;
}
function Pr(e) {
  const t = {};
  let n = e, r = hs, s = ku - Pe;
  for (; s <= n; ) {
    for (; n % r === le; )
      n /= r, t[r] = (t[r] || le) + Pe;
    s += Pe + hs * r++;
  }
  return n !== e ? n > 1 && (t[n] = (t[n] || le) + Pe) : t[e] = (t[e] || le) + Pe, t;
}
const pt = function(e, t) {
  let n = le, r = Pe, s = Pe;
  if (e != null) if (t !== void 0) {
    if (typeof e == "bigint")
      n = e;
    else {
      if (isNaN(e))
        throw Wn();
      if (e % 1 !== 0)
        throw lc();
      n = BigInt(e);
    }
    if (typeof t == "bigint")
      r = t;
    else {
      if (isNaN(t))
        throw Wn();
      if (t % 1 !== 0)
        throw lc();
      r = BigInt(t);
    }
    s = n * r;
  } else if (typeof e == "object") {
    if ("d" in e && "n" in e)
      n = BigInt(e.n), r = BigInt(e.d), "s" in e && (n *= BigInt(e.s));
    else if (0 in e)
      n = BigInt(e[0]), 1 in e && (r = BigInt(e[1]));
    else if (typeof e == "bigint")
      n = e;
    else
      throw Wn();
    s = n * r;
  } else if (typeof e == "number") {
    if (isNaN(e))
      throw Wn();
    if (e < 0 && (s = -Pe, e = -e), e % 1 === 0)
      n = BigInt(e);
    else if (e > 0) {
      let i = 1, u = 0, o = 1, a = 1, c = 1, l = 1e7;
      for (e >= 1 && (i = 10 ** Math.floor(1 + Math.log10(e)), e /= i); o <= l && c <= l; ) {
        let p = (u + a) / (o + c);
        if (e === p) {
          o + c <= l ? (n = u + a, r = o + c) : c > o ? (n = a, r = c) : (n = u, r = o);
          break;
        } else
          e > p ? (u += a, o += c) : (a += u, c += o), o > l ? (n = a, r = c) : (n = u, r = o);
      }
      n = BigInt(n) * BigInt(i), r = BigInt(r);
    }
  } else if (typeof e == "string") {
    let i = 0, u = le, o = le, a = le, c = Pe, l = Pe, p = e.replace(/_/g, "").match(/\d+|./g);
    if (p === null)
      throw Wn();
    if (p[i] === "-" ? (s = -Pe, i++) : p[i] === "+" && i++, p.length === i + 1 ? o = xn(p[i++], s) : p[i + 1] === "." || p[i] === "." ? (p[i] !== "." && (u = xn(p[i++], s)), i++, (i + 1 === p.length || p[i + 1] === "(" && p[i + 3] === ")" || p[i + 1] === "'" && p[i + 3] === "'") && (o = xn(p[i], s), c = Bt ** BigInt(p[i].length), i++), (p[i] === "(" && p[i + 2] === ")" || p[i] === "'" && p[i + 2] === "'") && (a = xn(p[i + 1], s), l = Bt ** BigInt(p[i + 1].length) - Pe, i += 3)) : p[i + 1] === "/" || p[i + 1] === ":" ? (o = xn(p[i], s), c = xn(p[i + 2], Pe), i += 3) : p[i + 3] === "/" && p[i + 1] === " " && (u = xn(p[i], s), o = xn(p[i + 2], s), c = xn(p[i + 4], Pe), i += 5), p.length <= i)
      r = c * l, s = /* void */
      n = a + r * u + l * o;
    else
      throw Wn();
  } else if (typeof e == "bigint")
    n = e, s = e, r = Pe;
  else
    throw Wn();
  if (r === le)
    throw lo();
  q.s = s < le ? -Pe : Pe, q.n = n < le ? -n : n, q.d = r < le ? -r : r;
};
function QA(e, t, n) {
  let r = Pe;
  for (; t > le; e = e * e % n, t >>= Pe)
    t & Pe && (r = r * e % n);
  return r;
}
function $A(e, t) {
  for (; t % hs === le; t /= hs)
    ;
  for (; t % ku === le; t /= ku)
    ;
  if (t === Pe)
    return le;
  let n = Bt % t, r = 1;
  for (; n !== Pe; r++)
    if (n = n * Bt % t, r > qA)
      return le;
  return BigInt(r);
}
function eP(e, t, n) {
  let r = Pe, s = QA(Bt, n, t);
  for (let i = 0; i < 300; i++) {
    if (r === s)
      return BigInt(i);
    r = r * Bt % t, s = s * Bt % t;
  }
  return 0;
}
function nr(e, t) {
  if (!e)
    return t;
  if (!t)
    return e;
  for (; ; ) {
    if (e %= t, !e)
      return t;
    if (t %= e, !t)
      return e;
  }
}
function Ue(e, t) {
  if (pt(e, t), this instanceof Ue)
    e = nr(q.d, q.n), this.s = q.s, this.n = q.n / e, this.d = q.d / e;
  else
    return et(q.s * q.n, q.d);
}
var lo = function() {
  return new Error("Division by Zero");
}, Wn = function() {
  return new Error("Invalid argument");
}, lc = function() {
  return new Error("Parameters must be integer");
};
Ue.prototype = {
  s: Pe,
  n: le,
  d: Pe,
  /**
   * Calculates the absolute value
   *
   * Ex: new Fraction(-4).abs() => 4
   **/
  abs: function() {
    return et(this.n, this.d);
  },
  /**
   * Inverts the sign of the current fraction
   *
   * Ex: new Fraction(-4).neg() => 4
   **/
  neg: function() {
    return et(-this.s * this.n, this.d);
  },
  /**
   * Adds two rational numbers
   *
   * Ex: new Fraction({n: 2, d: 3}).add("14.9") => 467 / 30
   **/
  add: function(e, t) {
    return pt(e, t), et(
      this.s * this.n * q.d + q.s * this.d * q.n,
      this.d * q.d
    );
  },
  /**
   * Subtracts two rational numbers
   *
   * Ex: new Fraction({n: 2, d: 3}).add("14.9") => -427 / 30
   **/
  sub: function(e, t) {
    return pt(e, t), et(
      this.s * this.n * q.d - q.s * this.d * q.n,
      this.d * q.d
    );
  },
  /**
   * Multiplies two rational numbers
   *
   * Ex: new Fraction("-17.(345)").mul(3) => 5776 / 111
   **/
  mul: function(e, t) {
    return pt(e, t), et(
      this.s * q.s * this.n * q.n,
      this.d * q.d
    );
  },
  /**
   * Divides two rational numbers
   *
   * Ex: new Fraction("-17.(345)").inverse().div(3)
   **/
  div: function(e, t) {
    return pt(e, t), et(
      this.s * q.s * this.n * q.d,
      this.d * q.n
    );
  },
  /**
   * Clones the actual object
   *
   * Ex: new Fraction("-17.(345)").clone()
   **/
  clone: function() {
    return et(this.s * this.n, this.d);
  },
  /**
   * Calculates the modulo of two rational numbers - a more precise fmod
   *
   * Ex: new Fraction('4.(3)').mod([7, 8]) => (13/3) % (7/8) = (5/6)
   * Ex: new Fraction(20, 10).mod().equals(0) ? "is Integer"
   **/
  mod: function(e, t) {
    if (e === void 0)
      return et(this.s * this.n % this.d, Pe);
    if (pt(e, t), le === q.n * this.d)
      throw lo();
    return et(
      this.s * (q.d * this.n) % (q.n * this.d),
      q.d * this.d
    );
  },
  /**
   * Calculates the fractional gcd of two rational numbers
   *
   * Ex: new Fraction(5,8).gcd(3,7) => 1/56
   */
  gcd: function(e, t) {
    return pt(e, t), et(nr(q.n, this.n) * nr(q.d, this.d), q.d * this.d);
  },
  /**
   * Calculates the fractional lcm of two rational numbers
   *
   * Ex: new Fraction(5,8).lcm(3,7) => 15
   */
  lcm: function(e, t) {
    return pt(e, t), q.n === le && this.n === le ? et(le, Pe) : et(q.n * this.n, nr(q.n, this.n) * nr(q.d, this.d));
  },
  /**
   * Gets the inverse of the fraction, means numerator and denominator are exchanged
   *
   * Ex: new Fraction([-3, 4]).inverse() => -4 / 3
   **/
  inverse: function() {
    return et(this.s * this.d, this.n);
  },
  /**
   * Calculates the fraction to some integer exponent
   *
   * Ex: new Fraction(-1,2).pow(-3) => -8
   */
  pow: function(e, t) {
    if (pt(e, t), q.d === Pe)
      return q.s < le ? et((this.s * this.d) ** q.n, this.n ** q.n) : et((this.s * this.n) ** q.n, this.d ** q.n);
    if (this.s < le) return null;
    let n = Pr(this.n), r = Pr(this.d), s = Pe, i = Pe;
    for (let u in n)
      if (u !== "1") {
        if (u === "0") {
          s = le;
          break;
        }
        if (n[u] *= q.n, n[u] % q.d === le)
          n[u] /= q.d;
        else return null;
        s *= BigInt(u) ** n[u];
      }
    for (let u in r)
      if (u !== "1") {
        if (r[u] *= q.n, r[u] % q.d === le)
          r[u] /= q.d;
        else return null;
        i *= BigInt(u) ** r[u];
      }
    return q.s < le ? et(i, s) : et(s, i);
  },
  /**
   * Calculates the logarithm of a fraction to a given rational base
   *
   * Ex: new Fraction(27, 8).log(9, 4) => 3/2
   */
  log: function(e, t) {
    if (pt(e, t), this.s <= le || q.s <= le) return null;
    const n = {}, r = Pr(q.n), s = Pr(q.d), i = Pr(this.n), u = Pr(this.d);
    for (const c in s)
      r[c] = (r[c] || le) - s[c];
    for (const c in u)
      i[c] = (i[c] || le) - u[c];
    for (const c in r)
      c !== "1" && (n[c] = !0);
    for (const c in i)
      c !== "1" && (n[c] = !0);
    let o = null, a = null;
    for (const c in n) {
      const l = r[c] || le, p = i[c] || le;
      if (l === le) {
        if (p !== le)
          return null;
        continue;
      }
      let d = p, g = l;
      const C = nr(d, g);
      if (d /= C, g /= C, o === null && a === null)
        o = d, a = g;
      else if (d * a !== o * g)
        return null;
    }
    return o !== null && a !== null ? et(o, a) : null;
  },
  /**
   * Check if two rational numbers are the same
   *
   * Ex: new Fraction(19.6).equals([98, 5]);
   **/
  equals: function(e, t) {
    return pt(e, t), this.s * this.n * q.d === q.s * q.n * this.d;
  },
  /**
   * Check if this rational number is less than another
   *
   * Ex: new Fraction(19.6).lt([98, 5]);
   **/
  lt: function(e, t) {
    return pt(e, t), this.s * this.n * q.d < q.s * q.n * this.d;
  },
  /**
   * Check if this rational number is less than or equal another
   *
   * Ex: new Fraction(19.6).lt([98, 5]);
   **/
  lte: function(e, t) {
    return pt(e, t), this.s * this.n * q.d <= q.s * q.n * this.d;
  },
  /**
   * Check if this rational number is greater than another
   *
   * Ex: new Fraction(19.6).lt([98, 5]);
   **/
  gt: function(e, t) {
    return pt(e, t), this.s * this.n * q.d > q.s * q.n * this.d;
  },
  /**
   * Check if this rational number is greater than or equal another
   *
   * Ex: new Fraction(19.6).lt([98, 5]);
   **/
  gte: function(e, t) {
    return pt(e, t), this.s * this.n * q.d >= q.s * q.n * this.d;
  },
  /**
   * Compare two rational numbers
   * < 0 iff this < that
   * > 0 iff this > that
   * = 0 iff this = that
   *
   * Ex: new Fraction(19.6).compare([98, 5]);
   **/
  compare: function(e, t) {
    pt(e, t);
    let n = this.s * this.n * q.d - q.s * q.n * this.d;
    return (le < n) - (n < le);
  },
  /**
   * Calculates the ceil of a rational number
   *
   * Ex: new Fraction('4.(3)').ceil() => (5 / 1)
   **/
  ceil: function(e) {
    return e = Bt ** BigInt(e || 0), et(
      Qt(this.s * e * this.n / this.d) + (e * this.n % this.d > le && this.s >= le ? Pe : le),
      e
    );
  },
  /**
   * Calculates the floor of a rational number
   *
   * Ex: new Fraction('4.(3)').floor() => (4 / 1)
   **/
  floor: function(e) {
    return e = Bt ** BigInt(e || 0), et(
      Qt(this.s * e * this.n / this.d) - (e * this.n % this.d > le && this.s < le ? Pe : le),
      e
    );
  },
  /**
   * Rounds a rational numbers
   *
   * Ex: new Fraction('4.(3)').round() => (4 / 1)
   **/
  round: function(e) {
    return e = Bt ** BigInt(e || 0), et(
      Qt(this.s * e * this.n / this.d) + this.s * ((this.s >= le ? Pe : le) + hs * (e * this.n % this.d) > this.d ? Pe : le),
      e
    );
  },
  /**
    * Rounds a rational number to a multiple of another rational number
    *
    * Ex: new Fraction('0.9').roundTo("1/8") => 7 / 8
    **/
  roundTo: function(e, t) {
    pt(e, t);
    const n = this.n * q.d, r = this.d * q.n, s = n % r;
    let i = Qt(n / r);
    return s + s >= r && i++, et(this.s * i * q.n, q.d);
  },
  /**
   * Check if two rational numbers are divisible
   *
   * Ex: new Fraction(19.6).divisible(1.5);
   */
  divisible: function(e, t) {
    return pt(e, t), !(!(q.n * this.d) || this.n * q.d % (q.n * this.d));
  },
  /**
   * Returns a decimal representation of the fraction
   *
   * Ex: new Fraction("100.'91823'").valueOf() => 100.91823918239183
   **/
  valueOf: function() {
    return Number(this.s * this.n) / Number(this.d);
  },
  /**
   * Creates a string representation of a fraction with all digits
   *
   * Ex: new Fraction("100.'91823'").toString() => "100.(91823)"
   **/
  toString: function(e) {
    let t = this.n, n = this.d;
    e = e || 15;
    let r = $A(t, n), s = eP(t, n, r), i = this.s < le ? "-" : "";
    if (i += Qt(t / n), t %= n, t *= Bt, t && (i += "."), r) {
      for (let u = s; u--; )
        i += Qt(t / n), t %= n, t *= Bt;
      i += "(";
      for (let u = r; u--; )
        i += Qt(t / n), t %= n, t *= Bt;
      i += ")";
    } else
      for (let u = e; t && u--; )
        i += Qt(t / n), t %= n, t *= Bt;
    return i;
  },
  /**
   * Returns a string-fraction representation of a Fraction object
   *
   * Ex: new Fraction("1.'3'").toFraction() => "4 1/3"
   **/
  toFraction: function(e) {
    let t = this.n, n = this.d, r = this.s < le ? "-" : "";
    if (n === Pe)
      r += t;
    else {
      let s = Qt(t / n);
      e && s > le && (r += s, r += " ", t %= n), r += t, r += "/", r += n;
    }
    return r;
  },
  /**
   * Returns a latex representation of a Fraction object
   *
   * Ex: new Fraction("1.'3'").toLatex() => "\frac{4}{3}"
   **/
  toLatex: function(e) {
    let t = this.n, n = this.d, r = this.s < le ? "-" : "";
    if (n === Pe)
      r += t;
    else {
      let s = Qt(t / n);
      e && s > le && (r += s, t %= n), r += "\\frac{", r += t, r += "}{", r += n, r += "}";
    }
    return r;
  },
  /**
   * Returns an array of continued fraction elements
   *
   * Ex: new Fraction("7/8").toContinued() => [0,1,7]
   */
  toContinued: function() {
    let e = this.n, t = this.d, n = [];
    do {
      n.push(Qt(e / t));
      let r = e % t;
      e = t, t = r;
    } while (e !== Pe);
    return n;
  },
  simplify: function(e) {
    const t = BigInt(1 / (e || 1e-3) | 0), n = this.abs(), r = n.toContinued();
    for (let s = 1; s < r.length; s++) {
      let i = et(r[s - 1], Pe);
      for (let o = s - 2; o >= 0; o--)
        i = i.inverse().add(r[o]);
      let u = i.sub(n);
      if (u.n * t < u.d)
        return i.mul(this.s);
    }
    return this;
  }
};
const tP = (e) => /^[a-gA-G][#bsf]*[0-9]*$/.test(e), Un = (e) => /^[a-gA-G][#bsf]*-?[0-9]*$/.test(e), ho = (e) => {
  if (typeof e != "string")
    return [];
  const [t, n = "", r] = e.match(/^([a-gA-G])([#bsf]*)(-?[0-9]*)$/)?.slice(1) || [];
  return t ? [t, n, r ? Number(r) : void 0] : [];
}, nP = { c: 0, d: 2, e: 4, f: 5, g: 7, a: 9, b: 11 }, rP = { "#": 1, b: -1, s: 1, f: -1 }, fo = (e) => e?.split("").reduce((t, n) => t + rP[n], 0) || 0, hn = (e, t = 3) => {
  const [n, r, s = t] = ho(e);
  if (!n)
    throw new Error('not a note: "' + e + '"');
  const i = nP[n.toLowerCase()], u = fo(r);
  return (Number(s) + 1) * 12 + i + u;
}, fs = (e) => Math.pow(2, (e - 69) / 12) * 440, po = (e) => 12 * Math.log(e / 440) / Math.LN2 + 69, sP = (e, t) => {
  if (typeof e != "object")
    throw new Error("valueToMidi: expected object value");
  let { freq: n, note: r } = e;
  if (typeof n == "number")
    return po(n);
  if (typeof r == "string")
    return hn(r);
  if (typeof r == "number")
    return r;
  if (!t)
    throw new Error("valueToMidi: expected freq or note to be set");
  return t;
}, iP = (e, t) => (e - t) * 1e3, uP = ["C", "Db", "D", "Eb", "E", "F", "Gb", "G", "Ab", "A", "Bb", "B"], oP = (e) => {
  const t = Math.floor(e / 12) - 1;
  return uP[e % 12] + t;
}, ct = (e, t) => (e % t + t) % t, Bl = (e) => e.reduce((t, n) => t + n) / e.length;
function Gl(e, t = 0) {
  return isNaN(Number(e)) ? (gt(`"${e}" is not a number, falling back to ${t}`, "warning"), t) : e;
}
const aP = (e, t) => ct(Math.round(Gl(e ?? 0, 0)), t), cP = (e) => {
  let { value: t, context: n } = e, r = t;
  if (typeof r == "object" && !Array.isArray(r) && (r = r.note || r.n || r.value, r === void 0))
    throw new Error(`cannot find a playable note for ${JSON.stringify(t)}`);
  if (typeof r == "number" && n.type !== "frequency")
    r = fs(e.value);
  else if (typeof r == "number" && n.type === "frequency")
    r = e.value;
  else if (typeof r != "string" || !Un(r))
    throw new Error("not a note: " + JSON.stringify(r));
  return r;
}, mo = (e) => {
  let { value: t, context: n } = typeof e == "object" ? e : (
    // default: interpret value as midi note.
    { value: e, context: { type: "note" } }
  );
  if (typeof t == "object")
    return t.freq ? t.freq : kl(t.note ?? t.n ?? t.value);
  if (typeof t == "number" && n.type !== "frequency")
    t = fs(t);
  else if (typeof t == "string" && Un(t))
    t = fs(hn(t));
  else if (typeof t != "number")
    throw new Error("not a note or frequency: " + t);
  return t;
}, kl = (e) => mo(e), go = (e, t) => e.slice(t).concat(e.slice(0, t)), _l = (...e) => e.reduce(
  (t, n) => (...r) => t(n(...r)),
  (t) => t
), lP = (...e) => _l(...e.reverse()), fr = (e) => e.filter((t) => t != null), wn = (e) => [].concat(...e), xr = (e) => e, hP = (e, t) => e, vs = (e, t) => Array.from({ length: t - e + 1 }, (n, r) => r + e);
function ve(e, t, n = e.length) {
  const r = function s(...i) {
    if (i.length >= n)
      return e.apply(this, i);
    {
      const u = function(...o) {
        return s.apply(this, i.concat(o));
      };
      return t && t(u, i), u;
    }
  };
  return t && t(r, []), r;
}
function yo(e) {
  const t = Number(e);
  if (!isNaN(t))
    return t;
  if (Un(e))
    return hn(e);
  throw new Error(`cannot parse as numeral: "${e}"`);
}
function bo(e, t) {
  return (...n) => e(...n.map(t));
}
function Ht(e) {
  return bo(e, yo);
}
function Xl(e) {
  const t = Number(e);
  if (!isNaN(t))
    return t;
  const n = {
    pi: Math.PI,
    w: 1,
    h: 0.5,
    q: 0.25,
    e: 0.125,
    s: 0.0625,
    t: 1 / 3,
    f: 0.2,
    x: 1 / 6
  }[e];
  if (typeof n < "u")
    return n;
  throw new Error(`cannot parse as fractional: "${e}"`);
}
const fP = (e) => bo(e, Xl), Mo = function(e, t) {
  return [t.slice(0, e), t.slice(e)];
}, gi = (e, t, n) => t.map((r, s) => e(r, n[s])), Ll = function(e) {
  const t = [];
  for (let n = 0; n < e.length - 1; ++n)
    t.push([e[n], e[n + 1]]);
  return t;
}, yi = (e, t, n) => Math.min(Math.max(e, t), n), pP = ["Do", "Reb", "Re", "Mib", "Mi", "Fa", "Solb", "Sol", "Lab", "La", "Sib", "Si"], dP = [
  "Sa",
  "Re",
  "Ga",
  "Ma",
  "Pa",
  "Dha",
  "Ni"
], mP = ["C", "Db", "D", "Eb", "E", "F", "Gb", "G", "Ab", "A", "Hb", "H"], gP = [
  "Ni",
  "Pab",
  "Pa",
  "Voub",
  "Vou",
  "Ga",
  "Dib",
  "Di",
  "Keb",
  "Ke",
  "Zob",
  "Zo"
], yP = [
  "I",
  "Ro",
  "Ha",
  "Ni",
  "Ho",
  "He",
  "To"
], bP = ["C", "Db", "D", "Eb", "E", "F", "Gb", "G", "Ab", "A", "Bb", "B"], MP = (e, t = "letters") => {
  const r = (t === "solfeggio" ? pP : t === "indian" ? dP : t === "german" ? mP : t === "byzantine" ? gP : t === "japanese" ? yP : bP)[e % 12], s = Math.floor(e / 12) - 1;
  return r + s;
};
function CP(e) {
  var t = {};
  return e.filter(function(n) {
    return t.hasOwn(n) ? !1 : t[n] = !0;
  });
}
function AP(e) {
  return e.sort().filter(function(t, n, r) {
    return !n || t != r[n - 1];
  });
}
function Vl(e) {
  return e.sort((t, n) => t.compare(n)).filter(function(t, n, r) {
    return !n || t.ne(r[n - 1]);
  });
}
function Zl(e) {
  const t = new TextEncoder().encode(e);
  let n = "";
  const r = 32768;
  for (let s = 0; s < t.length; s += r) {
    const i = t.subarray(s, s + r);
    n += String.fromCharCode.apply(null, i);
  }
  return btoa(n);
}
function Rl(e) {
  const t = new Uint8Array(
    atob(e).split("").map((r) => r.charCodeAt(0))
  );
  return new TextDecoder().decode(t);
}
function PP(e) {
  return encodeURIComponent(Zl(e));
}
function vP(e) {
  return Rl(decodeURIComponent(e));
}
function Tl(e, t) {
  return Array.isArray(e) ? e.map(t) : Object.fromEntries(Object.entries(e).map(([n, r], s) => [n, t(r, n, s)]));
}
function Nl(e, t) {
  return e / t;
}
class Il {
  constructor({
    getTargetClockTime: t = xP,
    weight: n = 16,
    offsetDelta: r = 5e-3,
    checkAfterTime: s = 2,
    resetAfterTime: i = 8
  }) {
    this.offsetTime, this.timeAtPrevOffsetSample, this.prevOffsetTimes = [], this.getTargetClockTime = t, this.weight = n, this.offsetDelta = r, this.checkAfterTime = s, this.resetAfterTime = i, this.reset = () => {
      this.prevOffsetTimes = [], this.offsetTime = null, this.timeAtPrevOffsetSample = null;
    };
  }
  calculateOffset(t) {
    const n = this.getTargetClockTime(), r = n - this.timeAtPrevOffsetSample, s = n - t;
    if (r > this.resetAfterTime && this.reset(), this.offsetTime == null && (this.offsetTime = s), this.prevOffsetTimes.push(s), this.prevOffsetTimes.length > this.weight && this.prevOffsetTimes.shift(), this.timeAtPrevOffsetSample == null || r > this.checkAfterTime) {
      this.timeAtPrevOffsetSample = n;
      const i = Bl(this.prevOffsetTimes);
      Math.abs(i - this.offsetTime) > this.offsetDelta && (this.offsetTime = i);
    }
    return this.offsetTime;
  }
  calculateTimestamp(t, n) {
    return this.calculateOffset(t) + n;
  }
}
function DP() {
  return performance.now() * 1e-3;
}
function xP() {
  return Date.now() * 1e-3;
}
const Wl = /* @__PURE__ */ new Map([
  ["control", "Control"],
  ["ctrl", "Control"],
  ["alt", "Alt"],
  ["shift", "Shift"],
  ["down", "ArrowDown"],
  ["up", "ArrowUp"],
  ["left", "ArrowLeft"],
  ["right", "ArrowRight"]
]);
let Ur;
function zl() {
  if (Ur == null) {
    if (typeof window > "u")
      return;
    Ur = {}, window.addEventListener("keydown", (e) => {
      Ur[e.key] = !0;
    }), window.addEventListener("keyup", (e) => {
      Ur[e.key] = !1;
    });
  }
  return { ...Ur };
}
function Co(e, t = !1) {
  return typeof e == "object" ? t ? JSON.stringify(e).slice(1, -1).replaceAll('"', "").replaceAll(",", " ") : JSON.stringify(e) : e;
}
Ue.prototype.sam = function() {
  return this.floor();
};
Ue.prototype.nextSam = function() {
  return this.sam().add(1);
};
Ue.prototype.wholeCycle = function() {
  return new ut(this.sam(), this.nextSam());
};
Ue.prototype.cyclePos = function() {
  return this.sub(this.sam());
};
Ue.prototype.lt = function(e) {
  return this.compare(e) < 0;
};
Ue.prototype.gt = function(e) {
  return this.compare(e) > 0;
};
Ue.prototype.lte = function(e) {
  return this.compare(e) <= 0;
};
Ue.prototype.gte = function(e) {
  return this.compare(e) >= 0;
};
Ue.prototype.eq = function(e) {
  return this.compare(e) == 0;
};
Ue.prototype.ne = function(e) {
  return this.compare(e) != 0;
};
Ue.prototype.max = function(e) {
  return this.gt(e) ? this : e;
};
Ue.prototype.maximum = function(...e) {
  return e = e.map((t) => new Ue(t)), e.reduce((t, n) => n.max(t), this);
};
Ue.prototype.min = function(e) {
  return this.lt(e) ? this : e;
};
Ue.prototype.mulmaybe = function(e) {
  return e !== void 0 ? this.mul(e) : void 0;
};
Ue.prototype.divmaybe = function(e) {
  return e !== void 0 ? this.div(e) : void 0;
};
Ue.prototype.addmaybe = function(e) {
  return e !== void 0 ? this.add(e) : void 0;
};
Ue.prototype.submaybe = function(e) {
  return e !== void 0 ? this.sub(e) : void 0;
};
Ue.prototype.show = function() {
  return this.s * this.n + "/" + this.d;
};
Ue.prototype.or = function(e) {
  return this.eq(0) ? e : this;
};
const Ao = (e) => Ue(e), FP = (...e) => {
  if (e = fr(e), e.length !== 0)
    return e.reduce((t, n) => t.gcd(n), Ao(1));
}, nn = (...e) => {
  if (e = fr(e), e.length === 0)
    return;
  const t = e.pop();
  return e.reduce(
    (n, r) => n === void 0 || r === void 0 ? void 0 : n.lcm(r),
    t
  );
}, EP = (e) => e instanceof Ue;
Ao._original = Ue;
const O = Ao;
class ut {
  constructor(t, n) {
    this.begin = O(t), this.end = O(n);
  }
  get spanCycles() {
    const t = [];
    var n = this.begin;
    const r = this.end, s = r.sam();
    if (n.equals(r))
      return [new ut(n, r)];
    for (; r.gt(n); ) {
      if (n.sam().equals(s)) {
        t.push(new ut(n, this.end));
        break;
      }
      const i = n.nextSam();
      t.push(new ut(n, i)), n = i;
    }
    return t;
  }
  get duration() {
    return this.end.sub(this.begin);
  }
  cycleArc() {
    const t = this.begin.cyclePos(), n = t.add(this.duration);
    return new ut(t, n);
  }
  withTime(t) {
    return new ut(t(this.begin), t(this.end));
  }
  withEnd(t) {
    return new ut(this.begin, t(this.end));
  }
  withCycle(t) {
    const n = this.begin.sam(), r = n.add(t(this.begin.sub(n))), s = n.add(t(this.end.sub(n)));
    return new ut(r, s);
  }
  intersection(t) {
    const n = this.begin.max(t.begin), r = this.end.min(t.end);
    if (!n.gt(r) && !(n.equals(r) && (n.equals(this.end) && this.begin.lt(this.end) || n.equals(t.end) && t.begin.lt(t.end))))
      return new ut(n, r);
  }
  intersection_e(t) {
    const n = this.intersection(t);
    if (n == null)
      throw "TimeSpans do not intersect";
    return n;
  }
  midpoint() {
    return this.begin.add(this.duration.div(O(2)));
  }
  equals(t) {
    return this.begin.equals(t.begin) && this.end.equals(t.end);
  }
  show() {
    return this.begin.show() + " → " + this.end.show();
  }
}
class Ye {
  /*
        Event class, representing a value active during the timespan
        'part'. This might be a fragment of an event, in which case the
        timespan will be smaller than the 'whole' timespan, otherwise the
        two timespans will be the same. The 'part' must never extend outside of the
        'whole'. If the event represents a continuously changing value
        then the whole will be returned as None, in which case the given
        value will have been sampled from the point halfway between the
        start and end of the 'part' timespan.
        The context is to store a list of source code locations causing the event.
  
        The word 'Event' is more or less a reserved word in javascript, hence this
        class is named called 'Hap'.
        */
  constructor(t, n, r, s = {}, i = !1) {
    this.whole = t, this.part = n, this.value = r, this.context = s, this.stateful = i, i && console.assert(typeof this.value == "function", "Stateful values must be functions");
  }
  get duration() {
    let t;
    return typeof this.value?.duration == "number" ? t = O(this.value.duration) : t = this.whole.end.sub(this.whole.begin), typeof this.value?.clip == "number" ? t.mul(this.value.clip) : t;
  }
  get endClipped() {
    return this.whole.begin.add(this.duration);
  }
  isActive(t) {
    return this.whole.begin <= t && this.endClipped >= t;
  }
  isInPast(t) {
    return t > this.endClipped;
  }
  isInNearPast(t, n) {
    return n - t <= this.endClipped;
  }
  isInFuture(t) {
    return t < this.whole.begin;
  }
  isInNearFuture(t, n) {
    return n < this.whole.begin && n > this.whole.begin - t;
  }
  isWithinTime(t, n) {
    return this.whole.begin <= n && this.endClipped >= t;
  }
  wholeOrPart() {
    return this.whole ? this.whole : this.part;
  }
  withSpan(t) {
    const n = this.whole ? t(this.whole) : void 0;
    return new Ye(n, t(this.part), this.value, this.context);
  }
  withValue(t) {
    return new Ye(this.whole, this.part, t(this.value), this.context);
  }
  hasOnset() {
    return this.whole != null && this.whole.begin.equals(this.part.begin);
  }
  hasTag(t) {
    return this.context.tags?.includes(t);
  }
  resolveState(t) {
    if (this.stateful && this.hasOnset()) {
      console.log("stateful");
      const n = this.value, [r, s] = n(t);
      return [r, new Ye(this.whole, this.part, s, this.context, !1)];
    }
    return [t, this];
  }
  spanEquals(t) {
    return this.whole == null && t.whole == null || this.whole.equals(t.whole);
  }
  equals(t) {
    return this.spanEquals(t) && this.part.equals(t.part) && // TODO would == be better ??
    this.value === t.value;
  }
  show(t = !1) {
    const n = typeof this.value == "object" ? t ? JSON.stringify(this.value).slice(1, -1).replaceAll('"', "").replaceAll(",", " ") : JSON.stringify(this.value) : this.value;
    var r = "";
    if (this.whole == null)
      r = "~" + this.part.show;
    else {
      var s = this.whole.begin.equals(this.part.begin) && this.whole.end.equals(this.part.end);
      this.whole.begin.equals(this.part.begin) || (r = this.whole.begin.show() + " ⇜ "), s || (r += "("), r += this.part.show(), s || (r += ")"), this.whole.end.equals(this.part.end) || (r += " ⇝ " + this.whole.end.show());
    }
    return "[ " + r + " | " + n + " ]";
  }
  showWhole(t = !1) {
    return `${this.whole == null ? "~" : this.whole.show()}: ${Co(this.value, t)}`;
  }
  combineContext(t) {
    const n = this;
    return { ...n.context, ...t.context, locations: (n.context.locations || []).concat(t.context.locations || []) };
  }
  setContext(t) {
    return new Ye(this.whole, this.part, this.value, t);
  }
  ensureObjectValue() {
    if (typeof this.value != "object")
      throw new Error(
        `expected hap.value to be an object, but got "${this.value}". Hint: append .note() or .s() to the end`,
        "error"
      );
  }
}
class Sr {
  constructor(t, n = {}) {
    this.span = t, this.controls = n;
  }
  // Returns new State with different span
  setSpan(t) {
    return new Sr(t, this.controls);
  }
  withSpan(t) {
    return this.setSpan(t(this.span));
  }
  // Returns new State with added controls.
  setControls(t) {
    return new Sr(this.span, { ...this.controls, ...t });
  }
}
function wP(e, t, n) {
  if (t?.value !== void 0 && Object.keys(t).length === 1)
    return gt("[warn]: Can't do arithmetic on control pattern."), e;
  const r = Object.keys(e).filter((s) => Object.keys(t).includes(s));
  return Object.assign({}, e, t, Object.fromEntries(r.map((s) => [s, n(e[s], t[s])])));
}
ve((e, t) => e * t);
ve((e, t) => t.map(e));
function Hl(e, t = 60) {
  let n = 0, r = O(0), s = [""], i = "";
  for (; s[0].length < t; ) {
    const u = e.queryArc(n, n + 1), o = u.filter((l) => l.hasOnset()).map((l) => l.duration), a = FP(...o), c = a.inverse();
    s = s.map((l) => l + "|"), i += "|";
    for (let l = 0; l < c; l++) {
      const [p, d] = [r, r.add(a)], g = u.filter((A) => A.whole.begin.lte(p) && A.whole.end.gte(d)), C = g.length - s.length;
      C > 0 && (s = s.concat(Array(C).fill(i))), s = s.map((A, v) => {
        const k = g[v];
        if (k) {
          const R = k.whole.begin.eq(p) ? "" + k.value : "-";
          return A + R;
        }
        return A + ".";
      }), i += ".", r = r.add(a);
    }
    n++;
  }
  return s.join(`
`);
}
const Po = {}, ri = async (...e) => {
  const t = await Promise.allSettled(e), n = t.filter((r) => r.status === "fulfilled").map((r) => r.value);
  return t.forEach((r, s) => {
    r.status === "rejected" && console.warn(`evalScope: module with index ${s} could not be loaded:`, r.reason);
  }), n.forEach((r) => {
    Object.entries(r).forEach(([s, i]) => {
      globalThis[s] = i, Po[s] = i;
    });
  }), n;
};
function SP(e, t = {}) {
  const { wrapExpression: n = !0, wrapAsync: r = !0 } = t;
  n && (e = `{${e}}`), r && (e = `(async ()=>${e})()`);
  const s = `"use strict";return (${e})`;
  return Function(s)();
}
const Kl = async (e, t, n) => {
  let r = {};
  if (t) {
    const u = t(e, n);
    e = u.output, r = u;
  }
  return { mode: "javascript", pattern: await SP(e, { wrapExpression: !!t }), meta: r };
};
let _u, Yl, Ol, jl, Ul;
function Xu() {
  if (!_u)
    throw new Error("no time set! use setTime to define a time source");
  return _u();
}
function si(e) {
  _u = e;
}
let Lu;
function vo() {
  if (!Lu)
    throw new Error("no clockTime set! use setClockTime to define a time source");
  return Lu();
}
function ii(e) {
  Lu = e;
}
function Jl(e) {
  Yl = e;
}
function BP() {
  return Yl?.();
}
function ql(e) {
  Ol = e;
}
function GP() {
  return Ol;
}
function Ql(e) {
  jl = e;
}
function kP() {
  return jl;
}
function $l(e) {
  Ul = !!e;
}
function _P() {
  return Ul;
}
let Vu, Tt = !0;
const XP = function(e) {
  Tt = !!e;
}, e0 = (e) => Vu = e;
let W = class dt {
  /**
   * Create a pattern. As an end user, you will most likely not create a Pattern directly.
   *
   * @param {function} query - The function that maps a `State` to an array of `Hap`.
   * @noAutocomplete
   */
  constructor(t, n = void 0) {
    this.query = t, this._Pattern = !0, this._steps = n;
  }
  get _steps() {
    return this.__steps;
  }
  set _steps(t) {
    this.__steps = t === void 0 ? void 0 : O(t);
  }
  setSteps(t) {
    return this._steps = t, this;
  }
  withSteps(t) {
    return Tt ? new dt(this.query, this._steps === void 0 ? void 0 : t(this._steps)) : this;
  }
  get hasSteps() {
    return this._steps !== void 0;
  }
  //////////////////////////////////////////////////////////////////////
  // Haskell-style functor, applicative and monadic operations
  /**
   * Returns a new pattern, with the function applied to the value of
   * each hap. It has the alias `fmap`.
   * @tags functional
   * @synonyms fmap
   * @param {Function} func to to apply to the value
   * @returns Pattern
   * @example
   * "0 1 2".withValue(v => v + 10).log()
   */
  withValue(t) {
    const n = new dt((r) => this.query(r).map((s) => s.withValue(t)));
    return n._steps = this._steps, n;
  }
  // runs func on query state
  withState(t) {
    return new dt((n) => this.query(t(n)));
  }
  /**
   * see `withValue`
   * @noAutocomplete
   */
  fmap(t) {
    return this.withValue(t);
  }
  /**
   * Assumes 'this' is a pattern of functions, and given a function to
   * resolve wholes, applies a given pattern of values to that
   * pattern of functions.
   * @tags functional
   * @param {Function} whole_func
   * @param {Function} func
   * @noAutocomplete
   * @returns Pattern
   */
  appWhole(t, n) {
    const r = this, s = function(i) {
      const u = r.query(i), o = n.query(i), a = function(c, l) {
        const p = c.part.intersection(l.part);
        if (p != null)
          return new Ye(
            t(c.whole, l.whole),
            p,
            c.value(l.value),
            l.combineContext(c)
          );
      };
      return wn(
        u.map((c) => fr(o.map((l) => a(c, l))))
      );
    };
    return new dt(s);
  }
  /**
   * When this method is called on a pattern of functions, it matches its haps
   * with those in the given pattern of values.  A new pattern is returned, with
   * each matching value applied to the corresponding function.
   *
   * In this `_appBoth` variant, where timespans of the function and value haps
   * are not the same but do intersect, the resulting hap has a timespan of the
   * intersection. This applies to both the part and the whole timespan.
   * @tags functional
   * @param {Pattern} pat_val
   * @noAutocomplete
   * @returns Pattern
   */
  appBoth(t) {
    const n = this, r = function(i, u) {
      if (!(i == null || u == null))
        return i.intersection_e(u);
    }, s = n.appWhole(r, t);
    return Tt && (s._steps = nn(t._steps, n._steps)), s;
  }
  /**
   * As with `appBoth`, but the `whole` timespan is not the intersection,
   * but the timespan from the function of patterns that this method is called
   * on. In practice, this means that the pattern structure, including onsets,
   * are preserved from the pattern of functions (often referred to as the left
   * hand or inner pattern).
   * @tags functional
   * @param {Pattern} pat_val
   * @noAutocomplete
   * @returns Pattern
   */
  appLeft(t) {
    const n = this, r = function(i) {
      const u = [];
      for (const o of n.query(i)) {
        const a = t.query(i.setSpan(o.wholeOrPart()));
        for (const c of a) {
          const l = o.whole, p = o.part.intersection(c.part);
          if (p) {
            const d = o.value(c.value), g = c.combineContext(o), C = new Ye(l, p, d, g);
            u.push(C);
          }
        }
      }
      return u;
    }, s = new dt(r);
    return s._steps = this._steps, s;
  }
  /**
   * As with `appLeft`, but `whole` timespans are instead taken from the
   * pattern of values, i.e. structure is preserved from the right hand/outer
   * pattern.
   * @tags functional
   * @param {Pattern} pat_val
   * @noAutocomplete
   * @returns Pattern
   */
  appRight(t) {
    const n = this, r = function(i) {
      const u = [];
      for (const o of t.query(i)) {
        const a = n.query(i.setSpan(o.wholeOrPart()));
        for (const c of a) {
          const l = o.whole, p = c.part.intersection(o.part);
          if (p) {
            const d = c.value(o.value), g = o.combineContext(c), C = new Ye(l, p, d, g);
            u.push(C);
          }
        }
      }
      return u;
    }, s = new dt(r);
    return s._steps = t._steps, s;
  }
  bindWhole(t, n) {
    const r = this, s = function(i) {
      const u = function(a, c) {
        return new Ye(
          t(a.whole, c.whole),
          c.part,
          c.value,
          Object.assign({}, a.context, c.context, {
            locations: (a.context.locations || []).concat(c.context.locations || [])
          })
        );
      }, o = function(a) {
        return n(a.value).query(i.setSpan(a.part)).map((c) => u(a, c));
      };
      return wn(r.query(i).map((a) => o(a)));
    };
    return new dt(s);
  }
  bind(t) {
    const n = function(r, s) {
      if (!(r == null || s == null))
        return r.intersection_e(s);
    };
    return this.bindWhole(n, t);
  }
  join() {
    return this.bind(xr);
  }
  outerBind(t) {
    return this.bindWhole((n) => n, t).setSteps(this._steps);
  }
  outerJoin() {
    return this.outerBind(xr);
  }
  innerBind(t) {
    return this.bindWhole((n, r) => r, t);
  }
  innerJoin() {
    return this.innerBind(xr);
  }
  // Flatterns patterns of patterns, by retriggering/resetting inner patterns at onsets of outer pattern haps
  resetJoin(t = !1) {
    const n = this;
    return new dt((r) => n.discreteOnly().query(r).map((s) => s.value.late(t ? s.whole.begin : s.whole.begin.cyclePos()).query(r).map(
      (i) => new Ye(
        // Supports continuous haps in the inner pattern
        i.whole ? i.whole.intersection(s.whole) : void 0,
        i.part.intersection(s.part),
        i.value
      ).setContext(s.combineContext(i))
    ).filter((i) => i.part)).flat());
  }
  restartJoin() {
    return this.resetJoin(!0);
  }
  // Like the other joins above, joins a pattern of patterns of values, into a flatter
  // pattern of values. In this case it takes whole cycles of the inner pattern to fit each event
  // in the outer pattern.
  squeezeJoin() {
    const t = this;
    function n(r) {
      const s = t.discreteOnly().query(r);
      function i(o) {
        const c = o.value._focusSpan(o.wholeOrPart()).query(r.setSpan(o.part));
        function l(p, d) {
          let g;
          if (d.whole && p.whole && (g = d.whole.intersection(p.whole), !g))
            return;
          const C = d.part.intersection(p.part);
          if (!C)
            return;
          const A = d.combineContext(p);
          return new Ye(g, C, d.value, A);
        }
        return c.map((p) => l(o, p));
      }
      return wn(s.map(i)).filter((o) => o);
    }
    return new dt(n);
  }
  squeezeBind(t) {
    return this.fmap(t).squeezeJoin();
  }
  polyJoin = function() {
    const t = this;
    return t.fmap((n) => n.extend(t._steps.div(n._steps))).outerJoin();
  };
  polyBind(t) {
    return this.fmap(t).polyJoin();
  }
  //////////////////////////////////////////////////////////////////////
  // Utility methods mainly for internal use
  /**
   * Query haps inside the given time span.
   *
   * @tags internals
   * @param {Fraction | number} begin from time
   * @param {Fraction | number} end to time
   * @returns Hap[]
   * @example
   * const pattern = sequence('a', ['b', 'c'])
   * const haps = pattern.queryArc(0, 1)
   * console.log(haps)
   * silence
   * @noAutocomplete
   */
  queryArc(t, n, r = {}) {
    try {
      return this.query(new Sr(new ut(t, n), r));
    } catch (s) {
      return Xr(s, "query"), [];
    }
  }
  /**
   * Returns a new pattern, with queries split at cycle boundaries. This makes
   * some calculations easier to express, as all haps are then constrained to
   * happen within a cycle.
   * @tags internals
   * @returns Pattern
   * @noAutocomplete
   */
  splitQueries() {
    const t = this, n = (r) => wn(r.span.spanCycles.map((s) => t.query(r.setSpan(s))));
    return new dt(n);
  }
  /**
   * Returns a new pattern, where the given function is applied to the query
   * timespan before passing it to the original pattern.
   * @tags internals
   * @param {Function} func the function to apply
   * @returns Pattern
   * @noAutocomplete
   */
  withQuerySpan(t) {
    return new dt((n) => this.query(n.withSpan(t)));
  }
  withQuerySpanMaybe(t) {
    const n = this;
    return new dt((r) => {
      const s = r.withSpan(t);
      return s.span ? n.query(s) : [];
    });
  }
  /**
   * As with `withQuerySpan`, but the function is applied to both the
   * begin and end time of the query timespan.
   * @tags internals
   * @param {Function} func the function to apply
   * @returns Pattern
   * @noAutocomplete
   */
  withQueryTime(t) {
    return new dt((n) => this.query(n.withSpan((r) => r.withTime(t))));
  }
  /**
   * Similar to `withQuerySpan`, but the function is applied to the timespans
   * of all haps returned by pattern queries (both `part` timespans, and where
   * present, `whole` timespans).
   * @tags internals
   * @param {Function} func
   * @returns Pattern
   * @noAutocomplete
   */
  withHapSpan(t) {
    return new dt((n) => this.query(n).map((r) => r.withSpan(t)));
  }
  /**
   * As with `withHapSpan`, but the function is applied to both the
   * begin and end time of the hap timespans.
   * @tags internals
   * @param {Function} func the function to apply
   * @returns Pattern
   * @noAutocomplete
   */
  withHapTime(t) {
    return this.withHapSpan((n) => n.withTime(t));
  }
  /**
   * Returns a new pattern with the given function applied to the list of haps returned by every query.
   *
   * As an end user, you will most likely not need to use this; look at `withContext`, `withHapSpan`, etc. instead.
   * @tags internals
   * @param {Function} func
   * @returns Pattern
   * @noAutocomplete
   * @example
   * note("[a b, c d] a b c d").s("gm_piano").withHaps(x=>{
   *   if (x.length > 1) {
   *     x = x.map(hap => hap.withValue(val => {
   *       return {
   *         n: 1,
   *         // select gm_piano:1 sample
   *         ...val
   *       }
   *     }));
   *   }
   *   return x
   * })
   */
  withHaps(t) {
    const n = new dt((r) => t(this.query(r), r));
    return n._steps = this._steps, n;
  }
  /**
   * As with `withHaps`, but applies the function to every hap, rather than every list of haps.
   *
   * As an end user, you will most likely not need to use this; look at `withContext`, `withHapSpan`, etc. instead.
   * @tags internals
   * @param {Function} func
   * @returns Pattern
   * @noAutocomplete
   * @example
   * note("c a f e").withHap(x=>{
   *   if (x.value.note == 'c') {
   *     x.value.s = 'gm_piano'
   *   }
   *   else {
   *     x.value.s = 'gm_piano'
   *     x.value.n = 2
   *   }
   *   return x
   * })
   */
  withHap(t) {
    return this.withHaps((n) => n.map(t));
  }
  /**
   * Returns a new pattern with the context field set to every hap set to the given value.
   * @tags internals
   * @param {*} context
   * @returns Pattern
   * @noAutocomplete
   */
  setContext(t) {
    return this.withHap((n) => n.setContext(t));
  }
  /**
   * Returns a new pattern with the given function applied to the context field of every hap.
   * @tags internals
   * @param {Function} func
   * @returns Pattern
   * @noAutocomplete
   */
  withContext(t) {
    const n = this.withHap((r) => r.setContext(t(r.context)));
    return this.__pure !== void 0 && (n.__pure = this.__pure, n.__pure_loc = this.__pure_loc), n;
  }
  /**
   * Returns a new pattern with the context field of every hap set to an empty object.
   * @tags internals
   * @returns Pattern
   * @noAutocomplete
   */
  stripContext() {
    return this.withHap((t) => t.setContext({}));
  }
  /**
   * Returns a new pattern with the given location information added to the
   * context of every hap.
   * @tags internals
   * @param {Number} start start offset
   * @param {Number} end end offset
   * @returns Pattern
   * @noAutocomplete
   */
  withLoc(t, n) {
    const r = {
      start: t,
      end: n
    }, s = this.withContext((i) => {
      const u = (i.locations || []).concat([r]);
      return { ...i, locations: u };
    });
    return this.__pure && (s.__pure = this.__pure, s.__pure_loc = r), s;
  }
  /**
   * Returns a new Pattern, which only returns haps that meet the given test.
   * @tags internals
   * @param {Function} hap_test - a function which returns false for haps to be removed from the pattern
   * @returns Pattern
   * @example
   * s("bd*8").velocity(rand).filterHaps((h) => (h.whole.begin % 1) < h.value.velocity)
   */
  filterHaps(t) {
    return new dt((n) => this.query(n).filter(t));
  }
  /**
   * As with `filterHaps`, but the function is applied to values
   * inside haps.
   * @tags internals
   * @param {Function} value_test
   * @returns Pattern
   * @example
   * const drums = s("bd sd bd sd")
   * kick: drums.filterValues((v) => v.s === 'bd').duck(2)
   * snare: drums.filterValues((v) => v.s === 'sd')
   * bass: s("saw!4").note("G#1").lpf(80).lpenv(4).orbit(2)
   */
  filterValues(t) {
    return new dt((n) => this.query(n).filter((r) => t(r.value))).setSteps(this._steps);
  }
  /**
   * Returns a new pattern, with haps containing undefined values removed from
   * query results.
   * @tags internals
   * @returns Pattern
   * @noAutocomplete
   */
  removeUndefineds() {
    return this.filterValues((t) => t != null);
  }
  /**
   * Returns a new pattern, with all haps without onsets filtered out. A hap
   * with an onset is one with a `whole` timespan that begins at the same time
   * as its `part` timespan.
   * @tags internals
   * @returns Pattern
   * @noAutocomplete
   */
  onsetsOnly() {
    return this.filterHaps((t) => t.hasOnset());
  }
  /**
   * Returns a new pattern, with 'continuous' haps (those without 'whole'
   * timespans) removed from query results.
   * @tags internals
   * @returns Pattern
   * @noAutocomplete
   */
  discreteOnly() {
    return this.filterHaps((t) => t.whole);
  }
  /**
   * Combines adjacent haps with the same value and whole.  Only
   * intended for use in tests.
   * @tags internals
   * @noAutocomplete
   */
  defragmentHaps() {
    return this.discreteOnly().withHaps((n) => {
      const r = [];
      for (var s = 0; s < n.length; ++s) {
        for (var i = !0, u = n[s]; i; ) {
          const c = JSON.stringify(n[s].value);
          for (var o = !1, a = s + 1; a < n.length; a++) {
            const l = n[a];
            if (u.whole.equals(l.whole)) {
              if (u.part.begin.eq(l.part.end)) {
                if (c === JSON.stringify(l.value)) {
                  u = new Ye(u.whole, new ut(l.part.begin, u.part.end), u.value), n.splice(a, 1), o = !0;
                  break;
                }
              } else if (l.part.begin.eq(u.part.end) && c == JSON.stringify(l.value)) {
                u = new Ye(u.whole, new ut(u.part.begin, l.part.end), u.value), n.splice(a, 1), o = !0;
                break;
              }
            }
          }
          i = o;
        }
        r.push(u);
      }
      return r;
    });
  }
  /**
   * Queries the pattern for the first cycle, returning Haps. Mainly of use when
   * debugging a pattern.
   * @tags internals
   * @param {Boolean} with_context - set to true, otherwise the context field
   * will be stripped from the resulting haps.
   * @returns [Hap]
   * @noAutocomplete
   */
  firstCycle(t = !1) {
    var n = this;
    return t || (n = n.stripContext()), n.query(new Sr(new ut(O(0), O(1))));
  }
  /**
   * Accessor for a list of values returned by querying the first cycle.
   * @tags internals
   * @noAutocomplete
   */
  get firstCycleValues() {
    return this.firstCycle().map((t) => t.value);
  }
  /**
   * More human-readable version of the `firstCycleValues` accessor.
   * @tags internals
   * @noAutocomplete
   */
  get showFirstCycle() {
    return this.firstCycle().map(
      (t) => `${t.value}: ${t.whole.begin.toFraction()} - ${t.whole.end.toFraction()}`
    );
  }
  /**
   * Returns a new pattern, which returns haps sorted in temporal order. Mainly
   * of use when comparing two patterns for equality, in tests.
   * @tags internals
   * @returns Pattern
   * @noAutocomplete
   */
  sortHapsByPart() {
    return this.withHaps(
      (t) => t.sort(
        (n, r) => n.part.begin.sub(r.part.begin).or(n.part.end.sub(r.part.end)).or(n.whole.begin.sub(r.whole.begin).or(n.whole.end.sub(r.whole.end)))
      )
    );
  }
  /**
   * Returns a new pattern with all values parsed as numerals.
   * @tags internals
   */
  asNumber() {
    return this.fmap(yo);
  }
  //////////////////////////////////////////////////////////////////////
  // Operators - see 'make composers' later..
  _opIn(t, n) {
    return this.fmap(n).appLeft(H(t));
  }
  _opOut(t, n) {
    return this.fmap(n).appRight(H(t));
  }
  _opMix(t, n) {
    return this.fmap(n).appBoth(H(t));
  }
  _opSqueeze(t, n) {
    const r = H(t);
    return this.fmap((s) => r.fmap((i) => n(s)(i))).squeezeJoin();
  }
  _opSqueezeOut(t, n) {
    const r = this;
    return H(t).fmap((i) => r.fmap((u) => n(u)(i))).squeezeJoin();
  }
  _opReset(t, n) {
    return H(t).fmap((s) => this.fmap((i) => n(i)(s))).resetJoin();
  }
  _opRestart(t, n) {
    return H(t).fmap((s) => this.fmap((i) => n(i)(s))).restartJoin();
  }
  _opPoly(t, n) {
    const r = H(t);
    return this.fmap((s) => r.fmap((i) => n(i)(s))).polyJoin();
  }
  //////////////////////////////////////////////////////////////////////
  // End-user methods.
  // Those beginning with an underscore (_) are 'patternified',
  // i.e. versions are created without the underscore, that are
  // magically transformed to accept patterns for all their arguments.
  //////////////////////////////////////////////////////////////////////
  // Methods without corresponding toplevel functions
  /**
   * Layers the result of the given function(s). Like `superimpose`, but without the original pattern:
   * @name layer
   * @tags combiners
   * @memberof Pattern
   * @returns Pattern
   * @example
   * "<0 2 4 6 ~ 4 ~ 2 0!3 ~!5>*8"
   *   .layer(x=>x.add("0,2"))
   *   .scale('C minor').note()
   */
  layer(...t) {
    return Qe(...t.map((n) => n(this)));
  }
  /**
   * Superimposes the result of the given function(s) on top of the original pattern:
   * @name superimpose
   * @tags combiners
   * @memberof Pattern
   * @returns Pattern
   * @example
   * "<0 2 4 6 ~ 4 ~ 2 0!3 ~!5>*8"
   *   .superimpose(x=>x.add(2))
   *   .scale('C minor').note()
   */
  superimpose(...t) {
    return this.stack(...t.map((n) => n(this)));
  }
  //////////////////////////////////////////////////////////////////////
  // Multi-pattern functions
  stack(...t) {
    return Qe(this, ...t);
  }
  stackLeft(...t) {
    return Fo(this, ...t);
  }
  stackRight(...t) {
    return Eo(this, ...t);
  }
  stackCenter(...t) {
    return wo(this, ...t);
  }
  stackCentre(...t) {
    return So(this, ...t);
  }
  stackRepeat(...t) {
    return r0(this, ...t);
  }
  sequence(...t) {
    return Nt(this, ...t);
  }
  seq(...t) {
    return Nt(this, ...t);
  }
  cat(...t) {
    return ps(this, ...t);
  }
  fastcat(...t) {
    return Dt(this, ...t);
  }
  slowcat(...t) {
    return Xn(this, ...t);
  }
  //////////////////////////////////////////////////////////////////////
  // Context methods - ones that deal with metadata
  /**
   * Attaches a function that is called for each hap onset.
   * @name onSchedule
   * @memberof Pattern
   * @example
   * s("bd sd").onSchedule((hap, time, cps) => {
   *   console.log('hap scheduled', time, cps);
   * })
   */
  onSchedule(t, n = !0) {
    return this.withHap(
      (r) => r.setContext({
        ...r.context,
        onSchedule: (s, i, u) => {
          r.context.onSchedule?.(s, i, u), t(s, i, u);
        },
        // if dominantSchedule is set to true, the default output (webaudio) will be disabled
        // when using multiple triggers, you cannot flip this flag to false again!
        // example: x.csound('CooLSynth').log() as well as x.log().csound('CooLSynth') should work the same
        dominantSchedule: r.context.dominantSchedule || n
      })
    );
  }
  // legacy:
  onTrigger(t, n = !0) {
    return console.warn("onTrigger is deprecated.. use onSchedule(hap, time, cps) instead"), this.onSchedule((r, s, i) => {
      const u = vo();
      return t(r, u, i, s);
    }, n);
  }
  /**
   * Writes the content of the current event to the console (visible in the side menu).
   * @tags visualization
   * @name log
   * @memberof Pattern
   * @example
   * s("bd sd").log()
   */
  log(t = (r) => `[hap] ${r.showWhole(!0)}`, n = (r) => ({ hap: r })) {
    return this.onSchedule((...r) => {
      gt(t(...r), void 0, n(...r));
    }, !1);
  }
  /**
   * A simplified version of `log` which writes all "values" (various configurable parameters)
   * within the event to the console (visible in the side menu).
   * @tags visualization
   * @name logValues
   * @memberof Pattern
   * @example
   * s("bd sd").gain("0.25 0.5 1").n("2 1 0").logValues()
   */
  logValues(t = (n) => `[hap] ${Co(n, !0)}`) {
    return this.log((n) => t(n.value));
  }
  //////////////////////////////////////////////////////////////////////
  // Visualisation
  drawLine() {
    return console.log(Hl(this)), this;
  }
  //////////////////////////////////////////////////////////////////////
  // methods relating to breaking patterns into subcycles
  // Breaks a pattern into a pattern of patterns, according to the structure of the given binary pattern.
  unjoin(t, n = xr) {
    return t.withHap(
      (r) => r.withValue((s) => s ? n(this.ribbon(r.whole.begin, r.whole.duration)) : this)
    );
  }
  /**
   * Breaks a pattern into pieces according to the structure of a given pattern.
   * True values in the given pattern cause the corresponding subcycle of the
   * source pattern to be looped, and for an (optional) given function to be
   * applied. False values result in the corresponding part of the source pattern
   * to be played unchanged.
   * @tags temporal
   * @name into
   * @memberof Pattern
   * @example
   * sound("bd sd ht lt").into("1 0", hurry(2))
   */
  into(t, n) {
    return this.unjoin(t, n).innerJoin();
  }
};
function LP(e, t) {
  let n = [];
  return t.forEach((r) => {
    const s = n.findIndex(([i]) => e(r, i));
    s === -1 ? n.push([r]) : n[s].push(r);
  }), n;
}
const VP = (e, t) => e.spanEquals(t);
W.prototype.collect = function() {
  return this.withHaps(
    (e) => LP(VP, e).map((t) => new Ye(t[0].whole, t[0].part, t, {}))
  );
};
const ZP = L("arpWith", (e, t) => t.collect().fmap((n) => H(e(n))).innerJoin().withHap((n) => new Ye(n.whole, n.part, n.value.value, n.combineContext(n.value)))), RP = L(
  "arp",
  (e, t) => t.arpWith((n) => H(e).fmap((r) => n[ct(r, n.length)])),
  !1
);
function Hs(e) {
  return !Array.isArray(e) && typeof e == "object" && !EP(e);
}
function TP(e, t, n) {
  return Hs(e) || Hs(t) ? (Hs(e) || (e = { value: e }), Hs(t) || (t = { value: t }), wP(e, t, n)) : n(e, t);
}
const NP = {
  /**
   * When called on a pattern `a`, with a input pattern `b` (`a.set(b)`),
   * combines `a` and `b` such that anything defined in `b`
   * and anything defined in `a` that is *not* defined in `b`
   * will be in the resulting pattern.
   *
   * The structure is maintained from `a`,
   * because the default pattern alignment is `in`,
   * see the section on `Pattern Alignment`
   * in the technical manual in the docs
   *
   * This is the inverse of `keep`
   *
   * See examples below
   * @name set
   * @param {Pattern} pat
   * @returns {Pattern}
   * @memberof Pattern
   * @tags internals, combiners
   * @example
   * // because input pattern has `s` set,
   * // it overrides the "sine" declared earlier
   * note("c a f e").s("sine").set(s("triangle"))
   */
  set: [(e, t) => t],
  /**
   * When called on a pattern `a`, with a input pattern `b` (`a.keep(b)`),
   * combines `a` and `b` such that anything defined in `a`,
   * and anything defined in `b` that is *not* defined in `a`
   * will be in the resulting pattern
   *
   * The structure is maintained from `a`,
   * because the default pattern alignment is `in`,
   * see the section on `Pattern Alignment`
   * in the technical manual in the docs
   *
   * This is the inverse of `set`
   *
   * See examples below
   * @name keep
   * @param {Pattern} pat
   * @memberof Pattern
   * @returns {Pattern}
   * @tags internals, combiners
   * @example
   * // notes, already defined, will stay "c a f e",
   * // while "s", not defined, will be set to "piano"
   * note("c a f e").keep(note("e f a c").s("piano"))
   */
  keep: [(e) => e],
  keepif: [(e, t) => t ? e : void 0],
  // numerical functions
  /**
   *
   * Assumes a pattern of numbers. Adds the given number to each item in the pattern.
   * @name add
   * @memberof Pattern
   * @tags math
   * @example
   * // Here, the triad 0, 2, 4 is shifted by different amounts
   * n("0 2 4".add("<0 3 4 0>")).scale("C:major")
   * // Without add, the equivalent would be:
   * // n("<[0 2 4] [3 5 7] [4 6 8] [0 2 4]>").scale("C:major")
   * @example
   * // You can also use add with notes:
   * note("c3 e3 g3".add("<0 5 7 0>"))
   * // Behind the scenes, the notes are converted to midi numbers:
   * // note("48 52 55".add("<0 5 7 0>"))
   */
  add: [Ht((e, t) => e + t)],
  // support string concatenation
  /**
   *
   * Like add, but the given numbers are subtracted.
   * @name sub
   * @memberof Pattern
   * @tags math
   * @example
   * n("0 2 4".sub("<0 1 2 3>")).scale("C4:minor")
   * // See add for more information.
   */
  sub: [Ht((e, t) => e - t)],
  /**
   *
   * Multiplies each number by the given factor.
   * @name mul
   * @memberof Pattern
   * @tags math
   * @example
   * "<1 1.5 [1.66, <2 2.33>]>*4".mul(150).freq()
   */
  mul: [Ht((e, t) => e * t)],
  /**
   *
   * Divides each number by the given factor.
   * @name div
   * @memberof Pattern
   * @tags math
   */
  div: [Ht((e, t) => e / t)],
  /**
   *
   * Divides each number by the given factor and returns the remainder
   * @name mod
   * @memberof Pattern
   * @tags math
   */
  mod: [Ht(ct)],
  /**
   *
   * Raises each number to the power of the given factor
   * @name pow
   * @memberof Pattern
   * @tags math
   */
  pow: [Ht(Math.pow)],
  /**
   *
   * Performs a bitwise `and` on each number and the given factor
   * @name band
   * @memberof Pattern
   * @tags math
   */
  band: [Ht((e, t) => e & t)],
  /**
   *
   * Performs a bitwise `or` on each number and the given factor
   * @name bor
   * @memberof Pattern
   * @tags math
   */
  bor: [Ht((e, t) => e | t)],
  /**
   *
   * Performs a bitwise `xor` on each number and the given factor
   * @name bxor
   * @memberof Pattern
   * @tags math
   */
  bxor: [Ht((e, t) => e ^ t)],
  /**
   *
   * Performs a bitwise `left shift` on each number by the given factor
   * @name blshift
   * @memberof Pattern
   * @tags math
   */
  blshift: [Ht((e, t) => e << t)],
  /**
   *
   * Performs a bitwise `right shift` on each number by the given factor
   * @name brshift
   * @memberof Pattern
   * @tags math
   */
  brshift: [Ht((e, t) => e >> t)],
  // TODO - force numerical comparison if both look like numbers?
  /**
   * performs a < b
   * @name lt
   * @memberof Pattern
   * @tags math
   * @param {any} a
   * @param {any} b
   * @returns Pattern with boolean value(s)
   */
  lt: [(e, t) => e < t],
  /**
   * performs a > b
   * @name gt
   * @memberof Pattern
   * @tags math
   * @param {any} a
   * @param {any} b
   * @returns Pattern with boolean value(s)
   */
  gt: [(e, t) => e > t],
  /**
   * performs a <= b
   * @name lte
   * @memberof Pattern
   * @tags math
   * @param {any} a
   * @param {any} b
   * @returns Pattern with boolean value(s)
   */
  lte: [(e, t) => e <= t],
  /**
   * performs a >= b
   * @name gte
   * @memberof Pattern
   * @tags math
   * @param {any} a
   * @param {any} b
   * @returns Pattern with boolean value(s)
   */
  gte: [(e, t) => e >= t],
  /**
   * performs a == b
   * @name eq
   * @memberof Pattern
   * @tags math
   * @param {any} a
   * @param {any} b
   * @returns Pattern with boolean value(s)
   */
  eq: [(e, t) => e == t],
  /**
   * performs a === b (strictly equal)
   * @name eqt
   * @memberof Pattern
   * @tags math
   * @param {any} a
   * @param {any} b
   * @returns Pattern with boolean value(s)
   */
  eqt: [(e, t) => e === t],
  /**
   * performs a != b
   * @name ne
   * @memberof Pattern
   * @tags math
   * @param {any} a
   * @param {any} b
   * @returns Pattern with boolean value(s)
   */
  ne: [(e, t) => e != t],
  /**
   * performs a !== b (strictly not equal)
   * @name net
   * @memberof Pattern
   * @tags math
   * @param {any} a
   * @param {any} b
   * @returns Pattern with boolean value(s)
   */
  net: [(e, t) => e !== t],
  /**
   * performs a && b
   * @name and
   * @memberof Pattern
   * @tags math
   * @param {any} a
   * @param {any} b
   * @returns Pattern with boolean value(s)
   */
  and: [(e, t) => e && t],
  /**
   * performs a || b
   * @name or
   * @memberof Pattern
   * @tags math
   * @param {any} a
   * @param {any} b
   * @returns Pattern with boolean value(s)
   */
  or: [(e, t) => e || t],
  //  bitwise ops
  func: [(e, t) => t(e)]
}, t0 = () => {
  for (const [e, [t, n]] of Object.entries(NP))
    W.prototype["_" + e] = function(r) {
      return this.fmap((s) => t(s, r));
    }, Object.defineProperty(W.prototype, e, {
      // Set to configurable so we can update if the default alignment changes
      configurable: !0,
      // a getter that returns a function, so 'pat' can be
      // accessed by closures that are methods of that function..
      get: function() {
        const r = this, s = (...i) => r[e][Zu](...i);
        for (const i of Do)
          s[i.toLowerCase()] = function(...u) {
            var o = r;
            u = Nt(u), n && (o = n(o), u = n(u));
            var a;
            return e === "keepif" ? (a = o["_op" + i](u, (c) => (l) => t(c, l)), a = a.removeUndefineds()) : a = o["_op" + i](u, (c) => (l) => TP(c, l, t)), a;
          };
        return s.squeezein = s.squeeze, s;
      }
    });
};
let Zu = "in";
const Do = ["In", "Out", "Mix", "Squeeze", "SqueezeOut", "Reset", "Restart", "Poly"], IP = Do.map((e) => e.toLowerCase());
(function() {
  t0();
  for (const e of Do)
    W.prototype[e.toLowerCase()] = function(...t) {
      return this.set[e.toLowerCase()](t);
    };
  W.prototype.struct = function(...e) {
    return this.keepif.out(...e);
  }, W.prototype.structAll = function(...e) {
    return this.keep.out(...e);
  }, W.prototype.mask = function(...e) {
    return this.keepif.in(...e);
  }, W.prototype.maskAll = function(...e) {
    return this.keep.in(...e);
  }, W.prototype.reset = function(...e) {
    return this.keepif.reset(...e);
  }, W.prototype.resetAll = function(...e) {
    return this.keep.reset(...e);
  }, W.prototype.restart = function(...e) {
    return this.keepif.restart(...e);
  }, W.prototype.restartAll = function(...e) {
    return this.keep.restart(...e);
  };
})();
const WP = (e) => {
  e = e?.toLowerCase(), Zu !== e && IP.includes(e) && (Zu = e, t0());
}, zP = Qe, HP = Qe, KP = bi, Lr = (e) => new W(() => [], e), Ve = Lr(1), Zt = Lr(0);
function We(e) {
  function t(r) {
    return r.span.spanCycles.map((s) => new Ye(O(s.begin).wholeCycle(), s, e));
  }
  const n = new W(t, 1);
  return n.__pure = e, n;
}
function Ds(e) {
  return e instanceof W || e?._Pattern;
}
function H(e) {
  return Ds(e) ? e : Vu && typeof e == "string" ? Vu(e) : We(e);
}
function n0(e) {
  let t = We([]);
  for (const n of e)
    t = t.bind((r) => n.fmap((s) => r.concat([s])));
  return t;
}
function Qe(...e) {
  e = e.map((r) => Array.isArray(r) ? Nt(...r) : H(r));
  const t = (r) => wn(
    e.map((s) => {
      try {
        return s.query(r);
      } catch (i) {
        return Xr(i), [];
      }
    })
  ), n = new W(t);
  return Tt && (n._steps = nn(...e.map((r) => r._steps))), n;
}
function xo(e, t) {
  if (t = t.map((i) => Array.isArray(i) ? Nt(...i) : H(i)), t.length === 0)
    return Ve;
  if (t.length === 1)
    return t[0];
  const [n, ...r] = t.map((i) => i._steps), s = Tt ? n.maximum(...r) : void 0;
  return Qe(...e(s, t));
}
function Fo(...e) {
  return xo(
    (t, n) => n.map((r) => r._steps.eq(t) ? r : kt(r, Lr(t.sub(r._steps)))),
    e
  );
}
function Eo(...e) {
  return xo(
    (t, n) => n.map((r) => r._steps.eq(t) ? r : kt(Lr(t.sub(r._steps)), r)),
    e
  );
}
function wo(...e) {
  return xo(
    (t, n) => n.map((r) => {
      if (r._steps.eq(t))
        return r;
      const s = Lr(t.sub(r._steps).div(2));
      return kt(s, r, s);
    }),
    e
  );
}
function So(...e) {
  return wo(...e);
}
function r0(...e) {
  return s0(H("repeat"), ...e);
}
function s0(e, ...t) {
  const [n, ...r] = t.map((u) => u._steps), s = n.maximum(...r), i = {
    centre: So,
    left: Fo,
    right: Eo,
    expand: Qe,
    repeat: (...u) => bi(...u).steps(s)
  };
  return e.inhabit(i).fmap((u) => u(...t)).innerJoin().setSteps(s);
}
function Xn(...e) {
  if (e = e.map((r) => Array.isArray(r) ? Dt(...r) : H(r)), e.length) {
    if (e.length == 1)
      return e[0];
  } else return Ve;
  const t = function(r) {
    const s = r.span, i = ct(s.begin.sam(), e.length), u = e[i], o = s.begin.floor().sub(s.begin.div(e.length).floor());
    return u.withHapTime((a) => a.add(o)).query(r.setSpan(s.withTime((a) => a.sub(o))));
  }, n = Tt ? nn(...e.map((r) => r._steps)) : void 0;
  return new W(t).splitQueries().setSteps(n);
}
function Bo(...e) {
  if (!e.length)
    return Ve;
  e = e.map(H);
  const t = function(n) {
    const r = ct(Math.floor(n.span.begin), e.length);
    return e[r].query(n);
  };
  return new W(t).splitQueries();
}
function ps(...e) {
  return Xn(...e);
}
function YP(...e) {
  const t = e.reduce((n, [r]) => n + r, 0);
  return e = e.map(([n, r]) => [n, r.fast(n)]), kt(...e).slow(t);
}
function OP(...e) {
  let t = O(0);
  for (let n of e)
    n.length == 2 && n.unshift(t), t = n[1];
  return Qe(
    ...e.map(
      ([n, r, s]) => We(H(s)).compress(O(n).div(t), O(r).div(t))
    )
  ).slow(t).innerJoin();
}
function Dt(...e) {
  let t = Xn(...e);
  return e.length > 1 && (t = t._fast(e.length), t._steps = e.length), e.length == 1 && e[0].__steps_source && (e._steps = e[0]._steps), t;
}
function Nt(...e) {
  return Dt(...e);
}
function i0(...e) {
  return Dt(...e);
}
function Ru(e) {
  return Array.isArray(e) ? e.length == 0 ? [Ve, 0] : e.length == 1 ? Ru(e[0]) : [Dt(...e.map((t) => Ru(t)[0])), e.length] : [H(e), 1];
}
const jP = ve((e, t) => H(t).mask(e)), UP = ve((e, t) => H(t).struct(e)), JP = ve((e, t) => H(t).superimpose(...e)), qP = ve((e, t) => H(t).withValue(e)), QP = ve((e, t) => H(t).bind(e)), $P = ve((e, t) => H(t).innerBind(e)), ev = ve((e, t) => H(t).outerBind(e)), tv = ve((e, t) => H(t).squeezeBind(e)), nv = ve((e, t) => H(t).stepBind(e)), rv = ve((e, t) => H(t).polyBind(e)), sv = ve((e, t) => H(t).set(e)), iv = ve((e, t) => H(t).keep(e)), uv = ve((e, t) => H(t).keepif(e)), ov = ve((e, t) => H(t).add(e)), av = ve((e, t) => H(t).sub(e)), cv = ve((e, t) => H(t).mul(e)), lv = ve((e, t) => H(t).div(e)), hv = ve((e, t) => H(t).mod(e)), fv = ve((e, t) => H(t).pow(e)), pv = ve((e, t) => H(t).band(e)), dv = ve((e, t) => H(t).bor(e)), mv = ve((e, t) => H(t).bxor(e)), gv = ve((e, t) => H(t).blshift(e)), yv = ve((e, t) => H(t).brshift(e)), bv = ve((e, t) => H(t).lt(e)), Mv = ve((e, t) => H(t).gt(e)), Cv = ve((e, t) => H(t).lte(e)), Av = ve((e, t) => H(t).gte(e)), Pv = ve((e, t) => H(t).eq(e)), vv = ve((e, t) => H(t).eqt(e)), Dv = ve((e, t) => H(t).ne(e)), xv = ve((e, t) => H(t).net(e)), Fv = ve((e, t) => H(t).and(e)), Ev = ve((e, t) => H(t).or(e)), wv = ve((e, t) => H(t).func(e));
function L(e, t, n = !0, r = !1, s = (i) => i.innerJoin()) {
  if (Ds(e))
    throw new Error(
      `Name argument for register is a pattern, try using single quotes ('name') instead of double quotes ("name")`
    );
  if (Array.isArray(e)) {
    const a = {};
    for (const c of e)
      a[c] = L(c, t, n, r, s);
    return a;
  }
  const i = t.length;
  var u;
  n ? u = function(...a) {
    a = a.map(H);
    const c = a[a.length - 1];
    let l;
    if (i === 1)
      l = t(c);
    else {
      const p = a.slice(0, -1);
      if (p.every((d) => d.__pure != null)) {
        const d = p.map((C) => C.__pure), g = p.filter((C) => C.__pure_loc).map((C) => C.__pure_loc);
        l = t(...d, c), l = l.withContext((C) => {
          const A = (C.locations || []).concat(g);
          return { ...C, locations: A };
        });
      } else {
        const [d, ...g] = p;
        let C = (...A) => t(...A, c);
        C = ve(C, null, i - 1), l = s(g.reduce((A, v) => A.appLeft(v), d.fmap(C)));
      }
    }
    return r && (l._steps = c._steps), l;
  } : u = function(...a) {
    a = a.map(H);
    const c = t(...a);
    return r && (c._steps = a[a.length - 1]._steps), c;
  }, W.prototype[e] = function(...a) {
    if (i === 2 && a.length !== 1)
      a = [Nt(...a)];
    else if (i !== a.length + 1)
      throw new Error(`.${e}() expects ${i - 1} inputs but got ${a.length}.`);
    return a = a.map(H), u(...a, this);
  }, i > 1 && (W.prototype["_" + e] = function(...a) {
    const c = t(...a, this);
    return r && c.setSteps(this._steps), c;
  });
  const o = ve(u, null, i);
  return Po[e] = o, o;
}
function Vr(e, t, n = !0, r = !1, s = (i) => i.stepJoin()) {
  return L(e, t, n, r, s);
}
const Sv = L("round", function(e) {
  return e.asNumber().fmap((t) => Math.round(t));
}), Bv = L("floor", function(e) {
  return e.asNumber().fmap((t) => Math.floor(t));
}), Gv = L("log2", (e) => e.asNumber().fmap((t) => Math.log2(t))), kv = L("ceil", function(e) {
  return e.asNumber().fmap((t) => Math.ceil(t));
}), _v = L("toBipolar", function(e) {
  return e.fmap((t) => t * 2 - 1);
}), Xv = L("fromBipolar", function(e) {
  return e.fmap((t) => (t + 1) / 2);
}), Lv = L("range", function(e, t, n) {
  return n.mul(t - e).add(e);
}), Vv = L("rangex", function(e, t, n) {
  return n._range(Math.log(e), Math.log(t)).fmap(Math.exp);
}), Zv = L("range2", function(e, t, n) {
  return n.fromBipolar()._range(e, t);
}), Rv = L(
  "ratio",
  (e) => e.fmap((t) => Array.isArray(t) ? t.slice(1).reduce((n, r) => n / r, t[0]) : t)
), Tv = L("compress", function(e, t, n) {
  return e = O(e), t = O(t), e.gt(t) || e.gt(1) || t.gt(1) || e.lt(0) || t.lt(0) ? Ve : n._fastGap(O(1).div(t.sub(e)))._late(e);
}), { compressSpan: Nv, compressspan: Iv } = L(["compressSpan", "compressspan"], function(e, t) {
  return t._compress(e.begin, e.end);
}), { fastGap: Wv, fastgap: zv } = L(["fastGap", "fastgap"], function(e, t) {
  const n = function(s) {
    const i = s.begin.sam(), u = s.begin.sub(i).mul(e).min(1), o = s.end.sub(i).mul(e).min(1);
    if (!(u >= 1))
      return new ut(i.add(u), i.add(o));
  }, r = function(s) {
    const i = s.part.begin, u = s.part.end, o = i.sam(), a = i.sub(o).div(e).min(1), c = u.sub(o).div(e).min(1), l = new ut(o.add(a), o.add(c)), p = s.whole ? new ut(
      l.begin.sub(i.sub(s.whole.begin).div(e)),
      l.end.add(s.whole.end.sub(u).div(e))
    ) : void 0;
    return new Ye(p, l, s.value, s.context);
  };
  return t.withQuerySpanMaybe(n).withHap(r).splitQueries();
}), Hv = L("focus", function(e, t, n) {
  return e = O(e), t = O(t), n._early(e.sam())._fast(O(1).div(t.sub(e)))._late(e);
}), { focusSpan: Kv, focusspan: Yv } = L(["focusSpan", "focusspan"], function(e, t) {
  return t._focus(e.begin, e.end);
}), Ov = L("ply", function(e, t) {
  const n = t.fmap((r) => We(r)._fast(e)).squeezeJoin();
  return Tt && (n._steps = O(e).mulmaybe(t._steps)), n;
}), jv = L(
  "fast",
  function(e, t) {
    return e === 0 ? Ve : (e = O(e), t.withQueryTime((r) => r.mul(e)).withHapTime((r) => r.div(e)).setSteps(t._steps));
  },
  !0,
  !0
), Uv = L("hurry", function(e, t) {
  return t._fast(e).mul(We({ speed: e }));
}), { slow: Jv, sparsity: qv } = L(["slow", "sparsity"], function(e, t) {
  return e === 0 ? Ve : t._fast(O(1).div(e));
}), Qv = L("inside", function(e, t, n) {
  return t(n._slow(e))._fast(e);
}), $v = L("outside", function(e, t, n) {
  return t(n._fast(e))._slow(e);
}), e5 = L("lastOf", function(e, t, n) {
  const r = Array(e - 1).fill(n);
  return r.push(t(n)), Bo(...r);
}), { firstOf: t5, every: n5 } = L(["firstOf", "every"], function(e, t, n) {
  const r = Array(e - 1).fill(n);
  return r.unshift(t(n)), Bo(...r);
}), r5 = L("apply", function(e, t) {
  return e(t);
}), s5 = L("cpm", function(e, t) {
  return t._fast(e / 60 / 1);
}), i5 = L(
  "early",
  function(e, t) {
    return e = O(e), t.withQueryTime((n) => n.add(e)).withHapTime((n) => n.sub(e));
  },
  !0,
  !0
), u0 = L(
  "late",
  function(e, t) {
    return e = O(e), t._early(O(0).sub(e));
  },
  !0,
  !0
), u5 = L("zoom", function(e, t, n) {
  if (t = O(t), e = O(e), e.gte(t))
    return Zt;
  const r = t.sub(e), s = Tt ? n._steps?.mulmaybe(r) : void 0;
  return n.withQuerySpan((i) => i.withCycle((u) => u.mul(r).add(e))).withHapSpan((i) => i.withCycle((u) => u.sub(e).div(r))).splitQueries().setSteps(s);
}), { zoomArc: o5, zoomarc: a5 } = L(["zoomArc", "zoomarc"], function(e, t) {
  return t.zoom(e.begin, e.end);
}), c5 = L(
  "bite",
  (e, t, n) => t.fmap((r) => (s) => {
    const i = O(r).div(s).mod(1), u = i.add(O(1).div(s));
    return n.zoom(i, u);
  }).appLeft(e).squeezeJoin(),
  !1
), { isobite: l5, cyclestruct: h5, cycleStruct: f5 } = L(
  ["isobite", "cyclestruct", "cycleStruct"],
  (e, t) => {
    const n = new W((s) => {
      const i = e.withQuerySpan((o) => o.begin.wholeCycle()).query(s).filter((o) => o.value != 0).sort((o, a) => o.whole.begin - a.whole.begin).map((o, a) => o.withValue((c) => a)), u = [];
      for (const o of i) {
        const a = s.span.intersection(o.part);
        a && u.push(new Ye(o.whole, a, o.value, o.context));
      }
      return u;
    }).splitQueries(), r = new W((s) => {
      const i = e.withQuerySpan((u) => u.begin.wholeCycle()).query(s).filter((u) => u.value != 0).length;
      return [new Ye(s.span.begin.wholeCycle(), s.span, i, {})];
    }).splitQueries();
    return t.fast(r).bite(r, n);
  },
  !1
), p5 = L(
  "linger",
  function(e, t) {
    return e == 0 ? Ve : e < 0 ? t._zoom(e.add(1), 1)._slow(e) : t._zoom(0, e)._slow(e);
  },
  !0,
  !0
), { segment: d5, seg: m5 } = L(["segment", "seg"], function(e, t) {
  return t.struct(We(!0)._fast(e)).setSteps(e);
}), g5 = L("swingBy", (e, t, n) => n.inside(t, u0(i0(0, e / 2)))), y5 = L("swing", (e, t) => t.swingBy(1 / 3, e)), { invert: b5, inv: M5 } = L(
  ["invert", "inv"],
  function(e) {
    return e.fmap((t) => !t);
  },
  !0,
  !0
), C5 = L("when", function(e, t, n) {
  return e ? t(n) : n;
}), A5 = L("off", function(e, t, n) {
  return Qe(n, t(n.late(e)));
}), P5 = L("brak", function(e) {
  return e.when(Xn(!1, !0), (t) => Dt(t, Ve)._late(0.25));
}), o0 = L(
  "rev",
  function(e) {
    const t = function(n) {
      const r = n.span, s = r.begin.sam(), i = r.begin.nextSam(), u = function(a) {
        const c = a.withTime((p) => s.add(i.sub(p))), l = c.begin;
        return c.begin = c.end, c.end = l, c;
      };
      return e.query(n.setSpan(u(r))).map((a) => a.withSpan(u));
    };
    return new W(t).splitQueries();
  },
  !1,
  !0
), v5 = L("revv", function(e) {
  const t = (n) => new ut(O(0).sub(n.end), O(0).sub(n.begin));
  return e.withQuerySpan(t).withHapSpan(t);
}), D5 = L("pressBy", function(e, t) {
  return t.fmap((n) => We(n).compress(e, 1)).squeezeJoin();
}), x5 = L("press", function(e) {
  return e._pressBy(0.5);
});
W.prototype.hush = function() {
  return Ve;
};
const F5 = L(
  "palindrome",
  function(e) {
    return e.lastOf(2, o0);
  },
  !0,
  !0
), { juxBy: E5, juxby: w5 } = L(["juxBy", "juxby"], function(e, t, n) {
  e /= 2;
  const r = function(u, o, a) {
    return o in u ? u[o] : a;
  }, s = n.withValue((u) => Object.assign({}, u, { pan: r(u, "pan", 0.5) - e })), i = t(n.withValue((u) => Object.assign({}, u, { pan: r(u, "pan", 0.5) + e })));
  return Qe(s, i).setSteps(Tt ? nn(s._steps, i._steps) : void 0);
}), { juxFlipBy: S5, juxflipby: B5, fluxBy: G5, fluxby: k5 } = L(
  ["juxFlipBy", "juxflipby", "fluxBy", "fluxby"],
  function(e, t, n) {
    return n.juxBy(Xn(e, -e), t);
  }
), _5 = L("jux", function(e, t) {
  return t._juxBy(1, e, t);
}), { juxFlip: X5, flux: L5 } = L(["juxFlip", "juxflip", "flux"], function(e, t) {
  return t._juxFlipBy(1, e, t);
}), { echoWith: V5, echowith: Z5, stutWith: R5, stutwith: T5 } = L(
  ["echoWith", "echowith", "stutWith", "stutwith"],
  function(e, t, n, r) {
    return Qe(...vs(0, e - 1).map((s) => n(r.late(O(t).mul(s)), s)));
  }
), N5 = L("echo", function(e, t, n, r) {
  return r._echoWith(e, t, (s, i) => s.gain(Math.pow(n, i)));
}), I5 = L("stut", function(e, t, n, r) {
  return r._echoWith(e, n, (s, i) => s.gain(Math.pow(t, i)));
}), a0 = L("applyN", function(e, t, n) {
  let r = n;
  for (let s = 0; s < e; s++)
    r = t(r);
  return r;
}), W5 = L(["plyWith", "plywith"], function(e, t, n) {
  const r = n.fmap((s) => ps(...vs(0, e - 1).map((i) => a0(i, t, s)))._fast(e)).squeezeJoin();
  return Tt && (r._steps = O(e).mulmaybe(n._steps)), r;
}), z5 = L(["plyForEach", "plyforeach"], function(e, t, n) {
  const r = n.fmap((s) => ps(ps(We(s), ...vs(1, e - 1).map((i) => t(We(s), i))))._fast(e)).squeezeJoin();
  return Tt && (r._steps = O(e).mulmaybe(n._steps)), r;
}), Go = function(e, t, n = !1) {
  return e = O(e), Xn(
    ...vs(0, e.sub(1)).map(
      (r) => n ? t.late(O(r).div(e)) : t.early(O(r).div(e))
    )
  );
}, H5 = L(
  "iter",
  function(e, t) {
    return Go(e, t, !1);
  },
  !0,
  !0
), { iterBack: K5, iterback: Y5 } = L(
  ["iterBack", "iterback"],
  function(e, t) {
    return Go(e, t, !0);
  },
  !0,
  !0
), { repeatCycles: O5 } = L(
  "repeatCycles",
  function(e, t) {
    return new W(function(n) {
      const r = n.span.begin.sam(), s = r.div(e).sam(), i = r.sub(s);
      return n = n.withSpan((u) => u.withTime((o) => o.sub(i))), t.query(n).map((u) => u.withSpan((o) => o.withTime((a) => a.add(i))));
    }).splitQueries();
  },
  !0,
  !0
), ko = function(e, t, n, r = !1, s = !1) {
  const i = Array(e - 1).fill(!1);
  i.unshift(!0);
  const u = Go(e, Nt(...i), !r);
  return s || (n = n.repeatCycles(e)), n.when(u, t);
}, { chunk: j5, slowchunk: U5, slowChunk: J5 } = L(
  ["chunk", "slowchunk", "slowChunk"],
  function(e, t, n) {
    return ko(e, t, n, !1, !1);
  },
  !0,
  !0
), { chunkBack: q5, chunkback: Q5 } = L(
  ["chunkBack", "chunkback"],
  function(e, t, n) {
    return ko(e, t, n, !0);
  },
  !0,
  !0
), { fastchunk: $5, fastChunk: e9 } = L(
  ["fastchunk", "fastChunk"],
  function(e, t, n) {
    return ko(e, t, n, !1, !0);
  },
  !0,
  !0
), { chunkinto: t9, chunkInto: n9 } = L(["chunkinto", "chunkInto"], function(e, t, n) {
  return n.into(Dt(!0, ...Array(e - 1).fill(!1))._iterback(e), t);
}), { chunkbackinto: r9, chunkBackInto: s9 } = L(["chunkbackinto", "chunkBackInto"], function(e, t, n) {
  return n.into(
    Dt(!0, ...Array(e - 1).fill(!1))._iter(e)._early(1),
    t
  );
}), i9 = L(
  "bypass",
  function(e, t) {
    return e = !!parseInt(e), e ? Ve : t;
  },
  !0,
  !0
), { ribbon: u9, rib: o9 } = L(
  ["ribbon", "rib"],
  (e, t, n) => n.early(e).restart(We(1).slow(t))
), a9 = L("hsla", (e, t, n, r, s) => s.color(`hsla(${e}turn,${t * 100}%,${n * 100}%,${r})`)), c9 = L("hsl", (e, t, n, r) => r.color(`hsl(${e}turn,${t * 100}%,${n * 100}%)`));
W.prototype.tag = function(e) {
  return this.withContext((t) => ({ ...t, tags: (t.tags || []).concat([e]) }));
};
const l9 = L("filter", (e, t) => t.withHaps((n) => n.filter(e))), h9 = L("filterWhen", (e, t) => t.filter((n) => e(n.whole.begin))), f9 = L(
  "within",
  (e, t, n, r) => Qe(
    n(r.filterWhen((s) => s.cyclePos() >= e && s.cyclePos() <= t)),
    r.filterWhen((s) => s.cyclePos() < e || s.cyclePos() > t)
  )
);
W.prototype.stepJoin = function() {
  const e = this, t = kt(...Tu(Nu(e.queryArc(0, 1))))._steps, n = function(r) {
    const i = e.early(r.span.begin.sam()).query(r.setSpan(new ut(O(0), O(1))));
    return kt(...Tu(Nu(i))).query(r);
  };
  return new W(n, t);
};
W.prototype.stepBind = function(e) {
  return this.fmap(e).stepJoin();
};
function Tu(e) {
  const t = e.filter((i, u) => u.hasSteps).reduce((i, u) => i.add(u), O(0)), n = fr(e.map((i, u) => u._steps)).reduce(
    (i, u) => i.add(u),
    O(0)
  ), r = t.eq(0) ? void 0 : n.div(t);
  function s(i, u) {
    return u._steps === void 0 ? [i.mulmaybe(r), u] : [u._steps, u];
  }
  return e.map((i) => s(...i));
}
function Nu(e) {
  const t = wn(e.map((s) => [s.part.begin, s.part.end])), n = Vl([O(0), O(1), ...t]);
  return Ll(n).map((s) => [
    s[1].sub(s[0]),
    Qe(...c0(new ut(...s), e).map((i) => i.value.withHap((u) => u.setContext(u.combineContext(i)))))
  ]);
}
function c0(e, t) {
  return fr(t.map((n) => l0(e, n)));
}
function l0(e, t) {
  const n = e.intersection(t.part);
  if (n != null)
    return new Ye(t.whole, n, t.value, t.context);
}
const h0 = L("pace", function(e, t) {
  return t._steps === void 0 ? t : t._steps.eq(O(0)) ? Zt : t._fast(O(e).div(t._steps)).setSteps(e);
});
function f0(e, ...t) {
  const n = t.map((s) => Ru(s));
  if (n.length == 0)
    return Ve;
  e == 0 && (e = n[0][1]);
  const r = [];
  for (const s of n)
    s[1] != 0 && (e == s[1] ? r.push(s[0]) : r.push(s[0]._fast(O(e).div(O(s[1])))));
  return Qe(...r);
}
function bi(...e) {
  if (Array.isArray(e[0]))
    return f0(0, ...e);
  if (e = e.filter((r) => r.hasSteps), e.length == 0)
    return Ve;
  const t = nn(...e.map((r) => r._steps));
  if (t.eq(O(0)))
    return Zt;
  const n = Qe(...e.map((r) => r.pace(t)));
  return n._steps = t, n;
}
function kt(...e) {
  if (e.length === 0)
    return Zt;
  const t = (u) => Array.isArray(u) ? u : [u._steps ?? 1, u];
  if (e = e.map(t), e.find((u) => u[0] === void 0)) {
    const u = e.map((a) => a[0]).filter((a) => a !== void 0);
    if (u.length === 0)
      return Dt(...e.map((a) => a[1]));
    if (u.length === e.length)
      return Zt;
    const o = u.reduce((a, c) => a.add(c), O(0)).div(u.length);
    for (let a of e)
      a[0] === void 0 && (a[0] = o);
  }
  if (e.length == 1)
    return H(e[0][1]).withSteps((o) => e[0][0]);
  const n = e.map((u) => u[0]).reduce((u, o) => u.add(o), O(0));
  let r = O(0);
  const s = [];
  for (const [u, o] of e) {
    if (O(u).eq(0))
      continue;
    const a = r.add(u);
    s.push(H(o)._compress(r.div(n), a.div(n))), r = a;
  }
  const i = Qe(...s);
  return i._steps = n, i;
}
function p0(...e) {
  e = e.map((s) => Array.isArray(s) ? s.map(H) : [H(s)]);
  const t = nn(...e.map((s) => O(s.length)));
  let n = [];
  for (let s = 0; s < t; ++s)
    n.push(...e.map((i) => i.length == 0 ? Ve : i[s % i.length]));
  n = n.filter((s) => s.hasSteps && s._steps > 0);
  const r = n.reduce((s, i) => s.add(i._steps), O(0));
  return n = kt(...n), n._steps = r, n;
}
const d0 = Vr("take", function(e, t) {
  if (!t.hasSteps || t._steps.lte(0) || (e = O(e), e.eq(0)))
    return Zt;
  const n = e < 0;
  n && (e = e.abs());
  const r = e.div(t._steps);
  return r.lte(0) ? Zt : r.gte(1) ? t : n ? t.zoom(O(1).sub(r), 1) : t.zoom(0, r);
}), m0 = Vr("drop", function(e, t) {
  return t.hasSteps ? (e = O(e), e.lt(0) ? t.take(t._steps.add(e)) : t.take(O(0).sub(t._steps.sub(e)))) : Zt;
}), g0 = Vr("extend", function(e, t) {
  return t.fast(e).expand(e);
}), p9 = Vr("replicate", function(e, t) {
  return t.repeatCycles(e).fast(e).expand(e);
}), y0 = Vr("expand", function(e, t) {
  return t.withSteps((n) => n.mul(O(e)));
}), b0 = Vr("contract", function(e, t) {
  return t.withSteps((n) => n.div(O(e)));
});
W.prototype.shrinklist = function(e) {
  const t = this;
  if (!t.hasSteps)
    return [t];
  let [n, r] = Array.isArray(e) ? e : [e, t._steps];
  if (n = O(n), r === 0 || n === 0)
    return [t];
  const s = n > 0, i = [];
  if (s) {
    const u = O(1).div(t._steps).mul(n);
    for (let o = 0; o < r; ++o) {
      const a = u.mul(o);
      if (a.gt(1))
        break;
      i.push([a, 1]);
    }
  } else {
    n = O(0).sub(n);
    const u = O(1).div(t._steps).mul(n);
    for (let o = 0; o < r; ++o) {
      const a = O(1).sub(u.mul(o));
      if (a.lt(0))
        break;
      i.push([O(0), a]);
    }
  }
  return i.map((u) => t.zoom(...u));
};
const M0 = (e, t) => t.shrinklist(e);
W.prototype.growlist = function(e) {
  return this.shrinklist(e).reverse();
};
const d9 = (e, t) => t.growlist(e), C0 = L(
  "shrink",
  function(e, t) {
    if (!t.hasSteps)
      return Zt;
    const n = t.shrinklist(e), r = kt(...n);
    return r._steps = n.reduce((s, i) => s.add(i._steps), O(0)), r;
  },
  !0,
  !1,
  (e) => e.stepJoin()
), m9 = L(
  "grow",
  function(e, t) {
    if (!t.hasSteps)
      return Zt;
    const n = t.shrinklist(O(0).sub(e));
    n.reverse();
    const r = kt(...n);
    return r._steps = n.reduce((s, i) => s.add(i._steps), O(0)), r;
  },
  !0,
  !1,
  (e) => e.stepJoin()
), A0 = function(e, ...t) {
  return e.tour(...t);
};
W.prototype.tour = function(...e) {
  return kt(
    ...[].concat(
      ...e.map((t, n) => [...e.slice(0, e.length - n), this, ...e.slice(e.length - n)]),
      this,
      ...e
    )
  );
};
const P0 = function(...e) {
  e = e.filter((r) => r.hasSteps);
  const t = Xn(...e.map((r) => r._slow(r._steps))), n = nn(...e.map((r) => r._steps));
  return t._fast(n).setSteps(n);
}, g9 = kt, _o = kt, y9 = kt, b9 = p0, M9 = bi;
W.prototype.s_polymeter = W.prototype.polymeter;
const C9 = C0;
W.prototype.s_taper = W.prototype.shrink;
const A9 = M0;
W.prototype.s_taperlist = W.prototype.shrinklist;
const P9 = d0;
W.prototype.s_add = W.prototype.take;
const v9 = m0;
W.prototype.s_sub = W.prototype.drop;
const D9 = y0;
W.prototype.s_expand = W.prototype.expand;
const x9 = g0;
W.prototype.s_extend = W.prototype.extend;
const F9 = b0;
W.prototype.s_contract = W.prototype.contract;
const E9 = A0;
W.prototype.s_tour = W.prototype.tour;
const w9 = P0;
W.prototype.s_zip = W.prototype.zip;
const S9 = h0;
W.prototype.steps = W.prototype.pace;
const B9 = L("chop", function(e, t) {
  const r = Array.from({ length: e }, (u, o) => o).map((u) => ({ begin: u / e, end: (u + 1) / e })), s = function(u, o) {
    if ("begin" in u && "end" in u && u.begin !== void 0 && u.end !== void 0) {
      const a = u.end - u.begin;
      o = { begin: u.begin + o.begin * a, end: u.begin + o.end * a };
    }
    return Object.assign({}, u, o);
  }, i = function(u) {
    return Nt(r.map((o) => s(u, o)));
  };
  return t.squeezeBind(i).setSteps(Tt ? O(e).mulmaybe(t._steps) : void 0);
}), G9 = L("striate", function(e, t) {
  const r = Array.from({ length: e }, (i, u) => u).map((i) => ({ begin: i / e, end: (i + 1) / e })), s = Xn(...r);
  return t.set(s)._fast(e).setSteps(Tt ? O(e).mulmaybe(t._steps) : void 0);
}), v0 = function(e, t, n = 0.5) {
  return t.speed(1 / e * n).unit("c").slow(e);
}, { loopAt: k9, loopat: _9 } = L(["loopAt", "loopat"], function(e, t) {
  const n = t._steps ? t._steps.div(e) : void 0;
  return new W((r) => v0(e, t, r.controls._cps).query(r), n);
}), D0 = L(
  "slice",
  function(e, t, n) {
    return e.innerBind(
      (r) => t.outerBind(
        (s) => n.outerBind((i) => {
          i = i instanceof Object ? i : { s: i };
          const u = Array.isArray(r) ? r[s] : s / r, o = Array.isArray(r) ? r[s + 1] : (s + 1) / r;
          return We({ begin: u, end: o, _slices: r, ...i });
        })
      )
    ).setSteps(t._steps);
  },
  !1
  // turns off auto-patternification
);
W.prototype.onTriggerTime = function(e) {
  return this.onSchedule((t, n) => {
    const r = n - vo();
    setTimeout(() => {
      e(t);
    }, r * 1e3);
  }, !1);
};
const X9 = L(
  "splice",
  function(e, t, n) {
    const r = D0(e, t, n);
    return new W((s) => {
      const i = s.controls._cps || 1;
      return r.query(s).map(
        (o) => o.withValue((a) => ({
          speed: i / a._slices / o.whole.duration * (a.speed || 1),
          unit: "c",
          ...a
        }))
      );
    }).setSteps(t._steps);
  },
  !1
  // turns off auto-patternification
), L9 = L(
  "fit",
  (e) => e.withHaps(
    (t, n) => t.map(
      (r) => r.withValue((s) => {
        const i = ("end" in s ? s.end : 1) - ("begin" in s ? s.begin : 0);
        return {
          ...s,
          speed: (n.controls._cps || 1) / r.whole.duration * i,
          unit: "c"
        };
      })
    )
  )
), { loopAtCps: V9, loopatcps: Z9 } = L(["loopAtCps", "loopatcps"], function(e, t, n) {
  return v0(e, n, t);
}), R9 = (e) => We(1).withValue(() => H(e())).innerJoin();
let hc = (e) => e < 0.5 ? 1 : 1 - (e - 0.5) / 0.5, x0 = (e, t, n) => {
  t = H(t), e = H(e), n = H(n);
  let r = t.fmap((i) => ({ gain: hc(i) })), s = t.fmap((i) => ({ gain: hc(1 - i) }));
  return Qe(e.mul(r), n.mul(s));
};
W.prototype.xfade = function(e, t) {
  return x0(this, e, t);
};
const T9 = (e) => (t, n, r) => {
  t = O(t).mod(n), n = O(n);
  const s = t.div(n), i = t.add(1).div(n);
  return e(r.fmap((u) => We(u)._compress(s, i)));
}, { beat: N9 } = L(
  ["beat"],
  T9((e) => e.innerJoin())
), Xo = (e, t, n) => {
  n = O(n);
  const r = O(1).div(e.length), s = (o) => {
    const a = [];
    for (const [c, l] of o.entries())
      l && a.push([O(c).div(o.length), l]);
    return a;
  }, i = gi(
    ([o, a], [c, l]) => {
      const p = n.mul(c - o).add(o), d = p.add(r);
      return new ut(p, d);
    },
    s(e),
    s(t)
  );
  function u(o) {
    const a = o.span.begin.sam(), c = o.span.cycleArc(), l = [];
    for (const p of i) {
      const d = p.intersection(c);
      d !== void 0 && l.push(
        new Ye(
          p.withTime((g) => g.add(a)),
          d.withTime((g) => g.add(a)),
          !0
        )
      );
    }
    return l;
  }
  return new W(u).splitQueries();
}, I9 = (e, t, n) => (e = H(e), t = H(t), n = H(n), e.innerBind((r) => t.innerBind((s) => n.innerBind((i) => Xo(r, s, i))))), Jn = function(e) {
  const t = function(n, r) {
    const s = H(n).fmap((i) => Array.isArray(i) ? [...i, e] : [i, 1, e]);
    return r ? r.distort(s) : We({}).distort(s);
  };
  return W.prototype[e] = function(n) {
    return t(n, this);
  }, t;
}, W9 = Jn("soft"), z9 = Jn("hard"), H9 = Jn("cubic"), K9 = Jn("diode"), Y9 = Jn("asym"), O9 = Jn("fold"), j9 = Jn("sinefold"), U9 = Jn("chebyshev"), Lo = (e) => {
  let n = We(ve((...r) => r, null, e.length));
  for (const r of e) n = n.appBoth(H(r));
  return n;
}, Mi = (e) => Array.isArray(e) ? Lo(e) : H(e);
W.prototype.partials = function(e) {
  return this.withValue((t) => (n) => ({ ...t, partials: n })).appLeft(Mi(e));
};
const J9 = (e) => Mi(e).as("partials");
W.prototype.phases = function(e) {
  return this.withValue((t) => (n) => ({ ...t, phases: n })).appLeft(Mi(e));
};
const q9 = (e) => Mi(e).as("phases");
W.prototype.FX = function(...e) {
  return e = e.map(H), this.withValue((t) => (n) => {
    const r = t.FX ?? [];
    return { ...t, FX: r.concat(n) };
  }).appLeft(Lo(e));
};
const Q9 = (e) => {
  let n = We(ve((...r) => r, null, e.length));
  for (const r of e) n = n.appLeft(r);
  return n;
};
W.prototype.worklet = function(e, ...t) {
  return t = t.map(H), this.outerBind((n) => Q9(t).withValue((r) => {
    const s = n.workletInputs ?? [];
    return { ...n, workletSrc: e, workletInputs: s.concat(r) };
  }));
};
const $9 = (...e) => We({}).worklet(...e), eD = (e, t = 10, n = 0) => (Array.isArray(e) && (e = Nt(e)), e = H(e), t = H(t), n = H(n), n.withValue((r) => t.withValue((s) => e.withValue((i) => {
  let u = [], o = i;
  for (; o > 0; )
    u.unshift(o % s), o = Math.floor(o / s);
  return r && u.length > r && (u = u.slice(-1 * r)), Nt(u);
}).squeezeJoin()).squeezeJoin()).squeezeJoin());
function Ci(e) {
  let t = Array.isArray(e);
  e = t ? e : [e];
  const n = e[0], r = (i) => {
    let u;
    if (typeof i == "object" && i.value !== void 0 && (u = { ...i }, i = i.value, delete u.value), t && Array.isArray(i)) {
      const o = u || {};
      return i.forEach((a, c) => {
        c < e.length && (o[e[c]] = a);
      }), o;
    } else return u ? (u[n] = i, u) : { [n]: i };
  }, s = function(i, u) {
    return u ? typeof i > "u" ? u.fmap(r) : u.set(H(i).withValue(r)) : H(i).withValue(r);
  };
  return W.prototype[n] = function(i) {
    return s(i, this);
  }, s;
}
const ds = /* @__PURE__ */ new Map();
function F0(e) {
  return ds.has(e);
}
function x(e, ...t) {
  const n = Array.isArray(e) ? e[0] : e;
  let r = {};
  return r[n] = Ci(e), ds.set(n, n), t.forEach((s) => {
    r[s] = r[n], ds.set(s, n), W.prototype[s] = W.prototype[n];
  }), r;
}
function yn(e, t, ...n) {
  e = Array.isArray(e) ? e : [e];
  let r = {};
  for (let s = 1; s <= t; s++) {
    let i = [...n], u = [...e];
    if (s === 1) {
      const a = i.map((l) => `${l}1`), c = u.map((l) => `${l}1`);
      i = i.concat(a).concat(c);
    } else
      i = i.map((a) => `${a}${s}`), u = u.map((a) => `${a}${s}`);
    const o = x(u, ...i);
    r = { ...r, ...o };
  }
  return r;
}
const { s: E0, sound: w0 } = x(["s", "n", "gain"], "sound"), { wt: S0, wavetablePosition: B0 } = x("wt", "wavetablePosition"), { wtenv: G0 } = x("wtenv"), { wtattack: k0, wtatt: _0 } = x("wtattack", "wtatt"), { wtdecay: X0, wtdec: L0 } = x("wtdecay", "wtdec"), { wtsustain: V0, wtsus: Z0 } = x("wtsustain", "wtsus"), { wtrelease: R0, wtrel: T0 } = x("wtrelease", "wtrel"), { wtrate: N0 } = x("wtrate"), { wtsync: I0 } = x("wtsync"), { wtdepth: W0 } = x("wtdepth"), { wtshape: z0 } = x("wtshape"), { wtdc: H0 } = x("wtdc"), { wtskew: K0 } = x("wtskew"), { warp: Y0, wavetableWarp: O0 } = x("warp", "wavetableWarp"), { warpattack: j0, warpatt: U0 } = x("warpattack", "warpatt"), { warpdecay: J0, warpdec: q0 } = x("warpdecay", "warpdec"), { warpsustain: Q0, warpsus: $0 } = x("warpsustain", "warpsus"), { warprelease: eh, warprel: th } = x("warprelease", "warprel"), { warprate: nh } = x("warprate"), { warpdepth: rh } = x("warpdepth"), { warpshape: sh } = x("warpshape"), { warpdc: ih } = x("warpdc"), { warpskew: uh } = x("warpskew"), { warpmode: oh, wavetableWarpMode: ah } = x("warpmode", "wavetableWarpMode"), { wtphaserand: ch, wavetablePhaseRand: lh } = x("wtphaserand", "wavetablePhaseRand"), { warpenv: hh } = x("warpenv"), { warpsync: fh } = x("warpsync"), { source: ph, src: dh } = x("source", "src"), { n: mh } = x("n"), { i: gh } = x("i"), { note: yh } = x(["note", "n"]), { accelerate: bh } = x("accelerate"), { velocity: Mh, vel: Ch } = x("velocity", "vel"), { gain: Ah } = x("gain"), { postgain: Ph } = x("postgain"), { amp: vh } = x("amp"), { fmh: Dh, fmh1: xh, fmh2: Fh, fmh3: Eh, fmh4: wh, fmh5: Sh, fmh6: Bh, fmh7: Gh, fmh8: kh } = yn(["fmh", "fmi"], 8, "fmh"), { fmi: _h, fmi1: Xh, fmi2: Lh, fmi3: Vh, fmi4: Zh, fmi5: Rh, fmi6: Th, fmi7: Nh, fmi8: Ih, fm: Wh, fm1: zh, fm2: Hh, fm3: Kh, fm4: Yh, fm5: Oh, fm6: jh, fm7: Uh, fm8: Jh } = yn(["fmi", "fmh"], 8, "fm"), { fmenv: qh, fmenv1: Qh, fmenv2: $h, fmenv3: ef, fmenv4: tf, fmenv5: nf, fmenv6: rf, fmenv7: sf, fmenv8: uf, fme: of } = yn(
  "fmenv",
  8,
  "fme"
), {
  fmattack: af,
  fmattack1: cf,
  fmattack2: lf,
  fmattack3: hf,
  fmattack4: ff,
  fmattack5: pf,
  fmattack6: df,
  fmattack7: mf,
  fmattack8: gf,
  fmatt: yf,
  fmatt1: bf,
  fmatt2: Mf,
  fmatt3: Cf,
  fmatt4: Af,
  fmatt5: Pf,
  fmatt6: vf,
  fmatt7: Df,
  fmatt8: xf
} = yn("fmattack", 8, "fmatt"), { fmwave: Ff, fmwave1: Ef, fmwave2: wf, fmwave3: Sf, fmwave4: Bf, fmwave5: Gf, fmwave6: kf, fmwave7: _f, fmwave8: Xf } = yn(
  "fmwave",
  8
), {
  fmdecay: Lf,
  fmdecay1: Vf,
  fmdecay2: Zf,
  fmdecay3: Rf,
  fmdecay4: Tf,
  fmdecay5: Nf,
  fmdecay6: If,
  fmdecay7: Wf,
  fmdecay8: zf,
  fmdec: Hf,
  fmdec1: Kf,
  fmdec2: Yf,
  fmdec3: Of,
  fmdec4: jf,
  fmdec5: Uf,
  fmdec6: Jf,
  fmdec7: qf,
  fmdec8: Qf
} = yn("fmdecay", 8, "fmdec"), {
  fmsustain: $f,
  fmsustain1: ep,
  fmsustain2: tp,
  fmsustain3: np,
  fmsustain4: rp,
  fmsustain5: sp,
  fmsustain6: ip,
  fmsustain7: up,
  fmsustain8: op,
  fmsus: ap,
  fmsus1: cp,
  fmsus2: lp,
  fmsus3: hp,
  fmsus4: fp,
  fmsus5: pp,
  fmsus6: dp,
  fmsus7: mp,
  fmsus8: gp
} = yn("fmsustain", 8, "fmsus"), {
  fmrelease: yp,
  fmrelease1: bp,
  fmrelease2: Mp,
  fmrelease3: Cp,
  fmrelease4: Ap,
  fmrelease5: Pp,
  fmrelease6: vp,
  fmrelease7: Dp,
  fmrelease8: xp,
  fmrel: Fp,
  fmrel1: Ep,
  fmrel2: wp,
  fmrel3: Sp,
  fmrel4: Bp,
  fmrel5: Gp,
  fmrel6: kp,
  fmrel7: _p,
  fmrel8: Xp
} = yn("fmrelease", 8, "fmrel");
for (let e = 0; e <= 8; e++)
  for (let t = 0; t <= 8; t++)
    x(`fmi${e}${t}`, `fm${e}${t}`);
const { bank: Lp } = x("bank"), { chorus: Vp } = x("chorus"), { analyze: Zp } = x("analyze"), { fft: Rp } = x("fft"), { attack: Tp, att: Np } = x("attack", "att"), { decay: Ip, dec: Wp } = x("decay", "dec"), { sustain: zp, sus: Hp } = x("sustain", "sus"), { release: Kp, rel: Yp } = x("release", "rel"), { hold: Op } = x("hold"), { bandf: jp, bpf: Up, bp: Jp } = x(["bandf", "bandq", "bpenv"], "bpf", "bp"), { bandq: qp, bpq: Qp } = x("bandq", "bpq"), { begin: $p } = x("begin"), { end: ed } = x("end"), { loop: td } = x("loop"), { loopBegin: nd, loopb: rd } = x("loopBegin", "loopb"), { loopEnd: sd, loope: id } = x("loopEnd", "loope"), { crush: ud } = x("crush"), { coarse: od } = x("coarse"), { tremolo: ad, trem: cd } = x(["tremolo", "tremolodepth", "tremoloskew", "tremolophase"], "trem"), { tremolosync: ld } = x(
  ["tremolosync", "tremolodepth", "tremoloskew", "tremolophase"],
  "tremsync"
), { tremolodepth: hd } = x("tremolodepth", "tremdepth"), { tremoloskew: fd } = x("tremoloskew", "tremskew"), { tremolophase: pd } = x("tremolophase", "tremphase"), { tremoloshape: dd } = x("tremoloshape", "tremshape"), { drive: md } = x("drive"), { duck: gd } = x("duckorbit", "duck"), { duckdepth: yd } = x("duckdepth"), { duckonset: bd } = x("duckonset", "duckons"), { duckattack: Md } = x("duckattack", "duckatt", "datt"), { byteBeatExpression: Cd, bbexpr: Ad } = x("byteBeatExpression", "bbexpr", "bb"), { byteBeatStartTime: Pd, bbst: vd } = x("byteBeatStartTime", "bbst"), { channels: Dd, ch: xd } = x("channels", "ch"), { pw: Fd } = x(["pw", "pwrate", "pwsweep"]), { pwrate: Ed } = x("pwrate", "pwr"), { pwsweep: wd } = x("pwsweep", "pws"), { phaserrate: Sd, ph: Bd, phaser: Gd } = x(
  ["phaserrate", "phaserdepth", "phasercenter", "phasersweep"],
  "ph",
  "phaser"
), { phasersweep: kd, phs: _d } = x("phasersweep", "phs"), { phasercenter: Xd, phc: Ld } = x("phasercenter", "phc"), { phaserdepth: Vd, phd: Zd, phasdp: Rd } = x("phaserdepth", "phd", "phasdp"), { channel: Td } = x("channel"), { cut: Nd } = x("cut"), { cutoff: Id, ctf: Wd, lpf: zd, lp: Hd } = x(["cutoff", "resonance", "lpenv"], "ctf", "lpf", "lp"), { lpenv: Kd, lpe: Yd } = x("lpenv", "lpe"), { hpenv: Od, hpe: jd } = x("hpenv", "hpe"), { bpenv: Ud, bpe: Jd } = x("bpenv", "bpe"), { lpattack: qd, lpa: Qd } = x("lpattack", "lpa"), { hpattack: $d, hpa: e1 } = x("hpattack", "hpa"), { bpattack: t1, bpa: n1 } = x("bpattack", "bpa"), { lpdecay: r1, lpd: s1 } = x("lpdecay", "lpd"), { hpdecay: i1, hpd: u1 } = x("hpdecay", "hpd"), { bpdecay: o1, bpd: a1 } = x("bpdecay", "bpd"), { lpsustain: c1, lps: l1 } = x("lpsustain", "lps"), { hpsustain: h1, hps: f1 } = x("hpsustain", "hps"), { bpsustain: p1, bps: d1 } = x("bpsustain", "bps"), { lprelease: m1, lpr: g1 } = x("lprelease", "lpr"), { hprelease: y1, hpr: b1 } = x("hprelease", "hpr"), { bprelease: M1, bpr: C1 } = x("bprelease", "bpr"), { ftype: A1 } = x("ftype"), { fanchor: P1 } = x("fanchor"), { lprate: v1 } = x("lprate"), { lpsync: D1 } = x("lpsync"), { lpdepth: x1 } = x("lpdepth"), { lpdepthfrequency: F1, lpdepthfreq: E1 } = x("lpdepthfrequency", "lpdepthfreq"), { lpshape: w1 } = x("lpshape"), { lpdc: S1 } = x("lpdc"), { lpskew: B1 } = x("lpskew"), { bprate: G1 } = x("bprate"), { bpsync: k1 } = x("bpsync"), { bpdepth: _1 } = x("bpdepth"), { bpdepthfrequency: X1, bpdepthfreq: L1 } = x("bpdepthfrequency", "bpdepthfreq"), { bpshape: V1 } = x("bpshape"), { bpdc: Z1 } = x("bpdc"), { bpskew: R1 } = x("bpskew"), { hprate: T1 } = x("hprate"), { hpsync: N1 } = x("hpsync"), { hpdepth: I1 } = x("hpdepth"), { hpdepthfrequency: W1, hpdepthfreq: z1 } = x("hpdepthfrequency", "hpdepthfreq"), { hpshape: H1 } = x("hpshape"), { hpdc: K1 } = x("hpdc"), { hpskew: Y1 } = x("hpskew"), { vib: O1, vibrato: j1, v: U1 } = x(["vib", "vibmod"], "vibrato", "v"), { noise: J1 } = x("noise"), { vibmod: q1, vmod: Q1 } = x(["vibmod", "vib"], "vmod"), { hcutoff: $1, hpf: em, hp: tm } = x(["hcutoff", "hresonance", "hpenv"], "hpf", "hp"), { hresonance: nm, hpq: rm } = x("hresonance", "hpq"), { resonance: sm, lpq: im } = x("resonance", "lpq"), { djf: um } = x("djf"), { delay: om } = x(["delay", "delaytime", "delayfeedback"]), { delayfeedback: am, delayfb: cm, dfb: lm } = x("delayfeedback", "delayfb", "dfb"), { delaytime: hm, delayt: fm, dt: pm } = x("delaytime", "delayt", "dt"), { delaysync: dm } = x("delaysync", "delays", "ds"), { lock: mm } = x("lock"), { detune: gm, det: ym } = x("detune", "det"), { unison: bm } = x("unison"), { spread: Mm } = x("spread"), { dry: Cm } = x("dry"), { fadeTime: Am, fadeOutTime: Pm } = x("fadeTime", "fadeOutTime"), { fadeInTime: vm } = x("fadeInTime"), { freq: Dm } = x("freq"), { pattack: xm, patt: Fm } = x("pattack", "patt"), { pdecay: Em, pdec: wm } = x("pdecay", "pdec"), { psustain: Sm, psus: Bm } = x("psustain", "psus"), { prelease: Gm, prel: km } = x("prelease", "prel"), { penv: _m } = x("penv"), { pcurve: Xm } = x("pcurve"), { panchor: Lm } = x("panchor"), { gate: Vm, gat: Zm } = x("gate", "gat"), { leslie: Rm } = x("leslie"), { lrate: Tm } = x("lrate"), { lsize: Nm } = x("lsize"), { activeLabel: Im } = x("activeLabel"), { label: Wm } = x(["label", "activeLabel"]), { degree: zm } = x("degree"), { mtranspose: Hm } = x("mtranspose"), { ctranspose: Km } = x("ctranspose"), { harmonic: Ym } = x("harmonic"), { stepsPerOctave: Om } = x("stepsPerOctave"), { octaveR: jm } = x("octaveR"), { nudge: Um } = x("nudge"), { octave: Jm, oct: qm } = x("octave", "oct"), { orbit: Qm } = x("orbit", "o"), { bus: $m } = x("bus"), { busgain: eg, bgain: tg } = x("busgain", "bgain"), { overgain: ng } = x("overgain"), { overshape: rg } = x("overshape"), { pan: sg } = x("pan"), { panspan: ig } = x("panspan"), { pansplay: ug } = x("pansplay"), { panwidth: og } = x("panwidth"), { panorient: ag } = x("panorient"), { slide: cg } = x("slide"), { semitone: lg } = x("semitone"), { voice: hg } = x("voice"), { chord: fg } = x("chord"), { dictionary: pg, dict: dg } = x("dictionary", "dict"), { anchor: mg } = x("anchor"), { offset: gg } = x("offset"), { octaves: yg } = x("octaves"), { mode: bg } = x(["mode", "anchor"]), { room: Mg } = x(["room", "size"]), { roomlp: Cg, rlp: Ag } = x("roomlp", "rlp"), { roomdim: Pg, rdim: vg } = x("roomdim", "rdim"), { roomfade: Dg, rfade: xg } = x("roomfade", "rfade"), { ir: Fg, iresponse: Eg } = x(["ir", "i"], "iresponse"), { irspeed: wg } = x("irspeed"), { irbegin: Sg } = x("irbegin"), { roomsize: Bg, size: Gg, sz: kg, rsize: _g } = x("roomsize", "size", "sz", "rsize"), { shape: Xg } = x(["shape", "shapevol"]), { distort: Lg, dist: Vg } = x(["distort", "distortvol", "distorttype"], "dist"), { distortvol: Zg } = x("distortvol", "distvol"), { distorttype: Rg } = x("distorttype", "disttype"), { compressor: Tg } = x([
  "compressor",
  "compressorRatio",
  "compressorKnee",
  "compressorAttack",
  "compressorRelease"
]), { compressorKnee: Ng } = x("compressorKnee"), { compressorRatio: Ig } = x("compressorRatio"), { compressorAttack: Wg } = x("compressorAttack"), { compressorRelease: zg } = x("compressorRelease"), { speed: Vo } = x("speed"), { stretch: Hg } = x("stretch"), { unit: Kg } = x("unit"), { squiz: Yg } = x("squiz"), { vowel: Og } = x("vowel"), { waveloss: jg } = x("waveloss"), { density: Ug } = x("density"), { expression: Jg } = x("expression"), { sustainpedal: qg } = x("sustainpedal"), { fshift: Qg } = x("fshift"), { fshiftnote: $g } = x("fshiftnote"), { fshiftphase: ey } = x("fshiftphase"), { triode: ty } = x("triode"), { krush: ny } = x("krush"), { kcutoff: ry } = x("kcutoff"), { octer: sy } = x("octer"), { octersub: iy } = x("octersub"), { octersubsub: uy } = x("octersubsub"), { ring: oy } = x("ring"), { ringf: ay } = x("ringf"), { ringdf: cy } = x("ringdf"), { freeze: ly } = x("freeze"), { xsdelay: hy } = x("xsdelay"), { tsdelay: fy } = x("tsdelay"), { real: py } = x("real"), { imag: dy } = x("imag"), { enhance: my } = x("enhance"), { comb: gy } = x("comb"), { smear: yy } = x("smear"), { scram: by } = x("scram"), { binshift: My } = x("binshift"), { hbrick: Cy } = x("hbrick"), { lbrick: Ay } = x("lbrick"), { frameRate: Py } = x("frameRate"), { frames: vy } = x("frames"), { hours: Dy } = x("hours"), { minutes: xy } = x("minutes"), { seconds: Fy } = x("seconds"), { songPtr: Ey } = x("songPtr"), { uid: wy } = x("uid"), { val: Sy } = x("val"), { cps: By } = x("cps"), { clip: Gy, legato: ky } = x("clip", "legato"), { duration: _y, dur: Xy } = x("duration", "dur"), { zrand: Ly } = x("zrand"), { curve: Vy } = x("curve"), { deltaSlide: Zy } = x("deltaSlide"), { pitchJump: Ry } = x("pitchJump"), { pitchJumpTime: Ty } = x("pitchJumpTime"), { znoise: Ny } = x("znoise"), { zmod: Iy } = x("zmod"), { zcrush: Wy } = x("zcrush"), { zdelay: zy } = x("zdelay"), { zzfx: Hy } = x("zzfx"), { color: Ky, colour: Yy } = x(["color", "colour"]);
let Zo = (...e) => e.reduce((t, n) => Object.assign(t, { [n]: Ci(n) }), {});
const Oy = L("adsr", (e, t) => {
  e = Array.isArray(e) ? e : [e];
  const [n, r, s, i] = e;
  return t.set({ attack: n, decay: r, sustain: s, release: i });
}), jy = L("ad", (e, t) => {
  e = Array.isArray(e) ? e : [e];
  const [n, r = n] = e;
  return t.attack(n).decay(r);
}), Uy = L("ds", (e, t) => {
  e = Array.isArray(e) ? e : [e];
  const [n, r = 0] = e;
  return t.set({ decay: n, sustain: r });
}), Jy = L("ar", (e, t) => {
  e = Array.isArray(e) ? e : [e];
  const [n, r = n] = e;
  return t.set({ attack: n, release: r });
}), { midichan: qy } = x("midichan"), { midimap: Qy } = x("midimap"), { midiport: $y } = x("midiport"), { midicmd: eb } = x("midicmd"), tb = L("control", (e, t) => {
  if (!Array.isArray(e))
    throw new Error("control expects an array of [ccn, ccv]");
  const [n, r] = e;
  return t.ccn(n).ccv(r);
}), { ccn: nb } = x("ccn"), { ccv: rb } = x("ccv"), { ctlNum: sb } = x("ctlNum"), { nrpnn: ib } = x("nrpnn"), { nrpv: ub } = x("nrpv"), { progNum: ob } = x("progNum"), ab = L("sysex", (e, t) => {
  if (!Array.isArray(e))
    throw new Error("sysex expects an array of [id, data]");
  const [n, r] = e;
  return t.sysexid(n).sysexdata(r);
}), { sysexid: cb } = x("sysexid"), { sysexdata: lb } = x("sysexdata"), { midibend: hb } = x("midibend"), { miditouch: fb } = x("miditouch"), { polyTouch: pb } = x("polyTouch"), { oschost: db } = x("oschost"), { oscport: mb } = x("oscport"), ms = (e) => ds.has(e) ? ds.get(e) : e, gb = L("as", (e, t) => (e = Array.isArray(e) ? e : [e], t.fmap((n) => {
  n = Array.isArray(n) ? n : [n];
  const r = [];
  for (let s = 0; s < e.length; ++s)
    n[s] !== void 0 && r.push([ms(e[s]), n[s]]);
  return Object.fromEntries(r);
}))), yb = L(
  "scrub",
  (e, t) => e.outerBind((n) => {
    Array.isArray(n) || (n = [n]);
    const [r, s = 1] = n;
    return t.begin(r).mul(Vo(s)).clip(1);
  }),
  !1
), Iu = /* @__PURE__ */ new Map(), tD = (e, t, ...n) => {
  const r = Iu.get(e) ?? /* @__PURE__ */ new Map(), s = /* @__PURE__ */ new Set([t, ...n]);
  for (const i of s)
    r.set(String(i).toLowerCase(), t);
  Iu.set(e, r);
}, Ro = (e, t = []) => {
  for (const [n, ...r] of t)
    tD(e, n, ...r);
}, nD = (e, t) => {
  const n = Iu.get(e);
  return n ? n.get(String(t).toLowerCase()) ?? t : t;
};
Ro("lfo", [
  ["control", "c"],
  ["subControl", "sc"],
  ["rate", "r"],
  ["depth", "dep", "dr"],
  ["depthabs", "da"],
  ["dcoffset", "dc"],
  ["shape", "sh"],
  ["skew", "sk"],
  ["curve", "cu"],
  ["sync", "s"],
  ["retrig", "rt"],
  ["fxi"]
]);
Ro("env", [
  ["control", "c"],
  ["subControl", "sc"],
  ["attack", "att", "a"],
  ["decay", "dec", "d"],
  ["sustain", "sus", "s"],
  ["release", "rel", "r"],
  ["depth", "dep", "dr"],
  ["depthabs", "da"],
  ["acurve", "ac"],
  ["dcurve", "dc"],
  ["rcurve", "rc"],
  ["fxi"]
]);
Ro("bmod", [
  ["bus", "b"],
  ["control", "c"],
  ["subControl", "sc"],
  ["depth", "dep", "dr"],
  ["depthabs", "da"],
  ["dc"],
  ["fxi"]
]);
W.prototype.modulate = function(e, t, n) {
  t = { control: void 0, ...t };
  const r = ["lfo", "env", "bmod"];
  if (!r.includes(e))
    return gt(`[core] Modulation type ${e} not found. Please use one of 'lfo', 'env', 'bmod'`), this;
  let s = this, i;
  s = s.fmap((u) => (o) => ({ v: u, id: o })).appLeft(H(n));
  for (const [u, o] of Object.entries(t)) {
    const a = nD(e, u), c = H(o);
    s = s.fmap(({ v: l, id: p }) => (d) => {
      if (i === void 0) {
        let C = ms(Object.keys(l).at(-1));
        r.includes(C) && (C = `${C}_${[...l[C].__ids].at(-1)}`), i = C;
      }
      l[e] ??= { __ids: /* @__PURE__ */ new Set() };
      const g = l[e];
      return p ??= g.__ids.size, g[p] ??= { control: i }, g.__ids.add(p), d === void 0 ? { v: l, id: p } : (a === "control" || a === "subControl" ? g[p][a] = ms(d) : g[p][a] = d, { v: l, id: p });
    }).appLeft(c);
  }
  return s.fmap(({ v: u }) => u);
};
W.prototype.lfo = function(e, t) {
  return this.modulate("lfo", e, t);
};
const bb = (e) => We({}).lfo(e);
W.prototype.env = function(e, t) {
  return this.modulate("env", e, t);
};
const Mb = (e) => We({}).env(e);
W.prototype.bmod = function(e, t) {
  return this.modulate("bmod", e, t);
};
const Cb = (e) => We({}).bmod(e), { transient: Ab } = x(["transient", "transsustain"]), { FXrelease: Pb, FXrel: vb, FXr: Db, fxr: xb } = x("FXrelease", "FXrel", "FXr", "fxr"), rD = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  FXr: Db,
  FXrel: vb,
  FXrelease: Pb,
  accelerate: bh,
  activeLabel: Im,
  ad: jy,
  adsr: Oy,
  amp: vh,
  analyze: Zp,
  anchor: mg,
  ar: Jy,
  as: gb,
  att: Np,
  attack: Tp,
  bandf: jp,
  bandq: qp,
  bank: Lp,
  bbexpr: Ad,
  bbst: vd,
  begin: $p,
  bgain: tg,
  binshift: My,
  bmod: Cb,
  bp: Jp,
  bpa: n1,
  bpattack: t1,
  bpd: a1,
  bpdc: Z1,
  bpdecay: o1,
  bpdepth: _1,
  bpdepthfreq: L1,
  bpdepthfrequency: X1,
  bpe: Jd,
  bpenv: Ud,
  bpf: Up,
  bpq: Qp,
  bpr: C1,
  bprate: G1,
  bprelease: M1,
  bps: d1,
  bpshape: V1,
  bpskew: R1,
  bpsustain: p1,
  bpsync: k1,
  bus: $m,
  busgain: eg,
  byteBeatExpression: Cd,
  byteBeatStartTime: Pd,
  ccn: nb,
  ccv: rb,
  ch: xd,
  channel: Td,
  channels: Dd,
  chord: fg,
  chorus: Vp,
  clip: Gy,
  coarse: od,
  color: Ky,
  colour: Yy,
  comb: gy,
  compressor: Tg,
  compressorAttack: Wg,
  compressorKnee: Ng,
  compressorRatio: Ig,
  compressorRelease: zg,
  control: tb,
  cps: By,
  createParam: Ci,
  createParams: Zo,
  crush: ud,
  ctf: Wd,
  ctlNum: sb,
  ctranspose: Km,
  curve: Vy,
  cut: Nd,
  cutoff: Id,
  dec: Wp,
  decay: Ip,
  degree: zm,
  delay: om,
  delayfb: cm,
  delayfeedback: am,
  delaysync: dm,
  delayt: fm,
  delaytime: hm,
  deltaSlide: Zy,
  density: Ug,
  det: ym,
  detune: gm,
  dfb: lm,
  dict: dg,
  dictionary: pg,
  dist: Vg,
  distort: Lg,
  distorttype: Rg,
  distortvol: Zg,
  djf: um,
  drive: md,
  dry: Cm,
  ds: Uy,
  dt: pm,
  duck: gd,
  duckattack: Md,
  duckdepth: yd,
  duckonset: bd,
  dur: Xy,
  duration: _y,
  end: ed,
  enhance: my,
  env: Mb,
  expression: Jg,
  fadeInTime: vm,
  fadeOutTime: Pm,
  fadeTime: Am,
  fanchor: P1,
  fft: Rp,
  fm: Wh,
  fm1: zh,
  fm2: Hh,
  fm3: Kh,
  fm4: Yh,
  fm5: Oh,
  fm6: jh,
  fm7: Uh,
  fm8: Jh,
  fmatt: yf,
  fmatt1: bf,
  fmatt2: Mf,
  fmatt3: Cf,
  fmatt4: Af,
  fmatt5: Pf,
  fmatt6: vf,
  fmatt7: Df,
  fmatt8: xf,
  fmattack: af,
  fmattack1: cf,
  fmattack2: lf,
  fmattack3: hf,
  fmattack4: ff,
  fmattack5: pf,
  fmattack6: df,
  fmattack7: mf,
  fmattack8: gf,
  fmdec: Hf,
  fmdec1: Kf,
  fmdec2: Yf,
  fmdec3: Of,
  fmdec4: jf,
  fmdec5: Uf,
  fmdec6: Jf,
  fmdec7: qf,
  fmdec8: Qf,
  fmdecay: Lf,
  fmdecay1: Vf,
  fmdecay2: Zf,
  fmdecay3: Rf,
  fmdecay4: Tf,
  fmdecay5: Nf,
  fmdecay6: If,
  fmdecay7: Wf,
  fmdecay8: zf,
  fme: of,
  fmenv: qh,
  fmenv1: Qh,
  fmenv2: $h,
  fmenv3: ef,
  fmenv4: tf,
  fmenv5: nf,
  fmenv6: rf,
  fmenv7: sf,
  fmenv8: uf,
  fmh: Dh,
  fmh1: xh,
  fmh2: Fh,
  fmh3: Eh,
  fmh4: wh,
  fmh5: Sh,
  fmh6: Bh,
  fmh7: Gh,
  fmh8: kh,
  fmi: _h,
  fmi1: Xh,
  fmi2: Lh,
  fmi3: Vh,
  fmi4: Zh,
  fmi5: Rh,
  fmi6: Th,
  fmi7: Nh,
  fmi8: Ih,
  fmrel: Fp,
  fmrel1: Ep,
  fmrel2: wp,
  fmrel3: Sp,
  fmrel4: Bp,
  fmrel5: Gp,
  fmrel6: kp,
  fmrel7: _p,
  fmrel8: Xp,
  fmrelease: yp,
  fmrelease1: bp,
  fmrelease2: Mp,
  fmrelease3: Cp,
  fmrelease4: Ap,
  fmrelease5: Pp,
  fmrelease6: vp,
  fmrelease7: Dp,
  fmrelease8: xp,
  fmsus: ap,
  fmsus1: cp,
  fmsus2: lp,
  fmsus3: hp,
  fmsus4: fp,
  fmsus5: pp,
  fmsus6: dp,
  fmsus7: mp,
  fmsus8: gp,
  fmsustain: $f,
  fmsustain1: ep,
  fmsustain2: tp,
  fmsustain3: np,
  fmsustain4: rp,
  fmsustain5: sp,
  fmsustain6: ip,
  fmsustain7: up,
  fmsustain8: op,
  fmwave: Ff,
  fmwave1: Ef,
  fmwave2: wf,
  fmwave3: Sf,
  fmwave4: Bf,
  fmwave5: Gf,
  fmwave6: kf,
  fmwave7: _f,
  fmwave8: Xf,
  frameRate: Py,
  frames: vy,
  freeze: ly,
  freq: Dm,
  fshift: Qg,
  fshiftnote: $g,
  fshiftphase: ey,
  ftype: A1,
  fxr: xb,
  gain: Ah,
  gat: Zm,
  gate: Vm,
  getControlName: ms,
  harmonic: Ym,
  hbrick: Cy,
  hcutoff: $1,
  hold: Op,
  hours: Dy,
  hp: tm,
  hpa: e1,
  hpattack: $d,
  hpd: u1,
  hpdc: K1,
  hpdecay: i1,
  hpdepth: I1,
  hpdepthfreq: z1,
  hpdepthfrequency: W1,
  hpe: jd,
  hpenv: Od,
  hpf: em,
  hpq: rm,
  hpr: b1,
  hprate: T1,
  hprelease: y1,
  hps: f1,
  hpshape: H1,
  hpskew: Y1,
  hpsustain: h1,
  hpsync: N1,
  hresonance: nm,
  i: gh,
  imag: dy,
  ir: Fg,
  irbegin: Sg,
  iresponse: Eg,
  irspeed: wg,
  isControlName: F0,
  kcutoff: ry,
  krush: ny,
  label: Wm,
  lbrick: Ay,
  legato: ky,
  leslie: Rm,
  lfo: bb,
  lock: mm,
  loop: td,
  loopBegin: nd,
  loopEnd: sd,
  loopb: rd,
  loope: id,
  lp: Hd,
  lpa: Qd,
  lpattack: qd,
  lpd: s1,
  lpdc: S1,
  lpdecay: r1,
  lpdepth: x1,
  lpdepthfreq: E1,
  lpdepthfrequency: F1,
  lpe: Yd,
  lpenv: Kd,
  lpf: zd,
  lpq: im,
  lpr: g1,
  lprate: v1,
  lprelease: m1,
  lps: l1,
  lpshape: w1,
  lpskew: B1,
  lpsustain: c1,
  lpsync: D1,
  lrate: Tm,
  lsize: Nm,
  midibend: hb,
  midichan: qy,
  midicmd: eb,
  midimap: Qy,
  midiport: $y,
  miditouch: fb,
  minutes: xy,
  mode: bg,
  mtranspose: Hm,
  n: mh,
  noise: J1,
  note: yh,
  nrpnn: ib,
  nrpv: ub,
  nudge: Um,
  oct: qm,
  octave: Jm,
  octaveR: jm,
  octaves: yg,
  octer: sy,
  octersub: iy,
  octersubsub: uy,
  offset: gg,
  orbit: Qm,
  oschost: db,
  oscport: mb,
  overgain: ng,
  overshape: rg,
  pan: sg,
  panchor: Lm,
  panorient: ag,
  panspan: ig,
  pansplay: ug,
  panwidth: og,
  patt: Fm,
  pattack: xm,
  pcurve: Xm,
  pdec: wm,
  pdecay: Em,
  penv: _m,
  ph: Bd,
  phasdp: Rd,
  phaser: Gd,
  phasercenter: Xd,
  phaserdepth: Vd,
  phaserrate: Sd,
  phasersweep: kd,
  phc: Ld,
  phd: Zd,
  phs: _d,
  pitchJump: Ry,
  pitchJumpTime: Ty,
  polyTouch: pb,
  postgain: Ph,
  prel: km,
  prelease: Gm,
  progNum: ob,
  psus: Bm,
  psustain: Sm,
  pw: Fd,
  pwrate: Ed,
  pwsweep: wd,
  rdim: vg,
  real: py,
  registerControl: x,
  registerMultiControl: yn,
  rel: Yp,
  release: Kp,
  resonance: sm,
  rfade: xg,
  ring: oy,
  ringdf: cy,
  ringf: ay,
  rlp: Ag,
  room: Mg,
  roomdim: Pg,
  roomfade: Dg,
  roomlp: Cg,
  roomsize: Bg,
  rsize: _g,
  s: E0,
  scram: by,
  scrub: yb,
  seconds: Fy,
  semitone: lg,
  shape: Xg,
  size: Gg,
  slide: cg,
  smear: yy,
  songPtr: Ey,
  sound: w0,
  source: ph,
  speed: Vo,
  spread: Mm,
  squiz: Yg,
  src: dh,
  stepsPerOctave: Om,
  stretch: Hg,
  sus: Hp,
  sustain: zp,
  sustainpedal: qg,
  sysex: ab,
  sysexdata: lb,
  sysexid: cb,
  sz: kg,
  transient: Ab,
  trem: cd,
  tremolo: ad,
  tremolodepth: hd,
  tremolophase: pd,
  tremoloshape: dd,
  tremoloskew: fd,
  tremolosync: ld,
  triode: ty,
  tsdelay: fy,
  uid: wy,
  unison: bm,
  unit: Kg,
  v: U1,
  val: Sy,
  vel: Ch,
  velocity: Mh,
  vib: O1,
  vibmod: q1,
  vibrato: j1,
  vmod: Q1,
  voice: hg,
  vowel: Og,
  warp: Y0,
  warpatt: U0,
  warpattack: j0,
  warpdc: ih,
  warpdec: q0,
  warpdecay: J0,
  warpdepth: rh,
  warpenv: hh,
  warpmode: oh,
  warprate: nh,
  warprel: th,
  warprelease: eh,
  warpshape: sh,
  warpskew: uh,
  warpsus: $0,
  warpsustain: Q0,
  warpsync: fh,
  waveloss: jg,
  wavetablePhaseRand: lh,
  wavetablePosition: B0,
  wavetableWarp: O0,
  wavetableWarpMode: ah,
  wt: S0,
  wtatt: _0,
  wtattack: k0,
  wtdc: H0,
  wtdec: L0,
  wtdecay: X0,
  wtdepth: W0,
  wtenv: G0,
  wtphaserand: ch,
  wtrate: N0,
  wtrel: T0,
  wtrelease: R0,
  wtshape: z0,
  wtskew: K0,
  wtsus: Z0,
  wtsustain: V0,
  wtsync: I0,
  xsdelay: hy,
  zcrush: Wy,
  zdelay: zy,
  zmod: Iy,
  znoise: Ny,
  zrand: Ly,
  zzfx: Hy
}, Symbol.toStringTag, { value: "Module" })), sD = function(e, t) {
  const [n, r] = e, [s, i] = t, [u, o] = Mo(r, s);
  return [
    [r, n - r],
    [gi((a, c) => a.concat(c), u, i), o]
  ];
}, iD = function(e, t) {
  const [n, r] = e, [s, i] = t, [u, o] = Mo(n, i);
  return [
    [n, r - n],
    [gi((c, l) => c.concat(l), s, u), o]
  ];
}, Fb = function(e, t) {
  const [n, r] = e;
  return Math.min(n, r) <= 1 ? [e, t] : Fb(...n > r ? sD(e, t) : iD(e, t));
}, To = function(e, t) {
  const n = e < 0, r = Math.abs(e), s = t - r, i = Array(r).fill([1]), u = Array(s).fill([0]), o = Fb([r, s], [i, u]), a = wn(o[1][0]).concat(wn(o[1][1]));
  return n ? a.map((c) => 1 - c) : a;
}, Eb = function(e, t, n) {
  const r = To(e, t);
  return n ? go(r, -n) : r;
}, uD = function(e, t, n, r) {
  var s = Eb(e, t, 0);
  const i = s.indexOf(1);
  s = go(s, i), t = Math.abs(t);
  const u = s.join("").split("1").slice(1).map((o) => [o.length + 1, !0]);
  return r.struct(_o(...u).late(O(n + i).div(t)));
}, xs = function(e, t, n, r) {
  if (t === 0 || e === 0)
    return Ve;
  const s = Math.ceil(Math.abs(e) / Math.abs(t)), i = s * t;
  return i < 0 ? uD(e, -i, n, r.fast(s)).slow(s) : r.fast(s).struct(Eb(e, i, n)).slow(s);
}, oD = L("euclid", function(e, t, n) {
  return xs(e, t, 0, n);
}), aD = L("bjork", function(e, t) {
  Array.isArray(e) || (e = [e]);
  const [n, r = n, s = 0] = e;
  return xs(n, r, s, t);
}), { euclidrot: cD, euclidRot: lD } = L(["euclidrot", "euclidRot"], function(e, t, n, r) {
  return xs(e, t, n, r);
}), hD = L(["euclidLegato"], function(e, t, n) {
  return xs(e, -t, 0, n);
}), fD = L(["euclidLegatoRot"], function(e, t, n, r) {
  return xs(e, -t, n, r);
}), { euclidish: pD, eish: dD } = L(["euclidish", "eish"], function(e, t, n, r) {
  const s = Xo(To(e, t), new Array(e).fill(1), n);
  return r.struct(s).setSteps(t);
});
function wb(e, t, n = 0.05, r = 0.1, s = 0.1, i = globalThis.setInterval, u = globalThis.clearInterval, o = !0) {
  let a = 0, c = 0, l = 10 ** 4, p = 0.01;
  const d = (w) => n = w(n);
  s = s || r / 2;
  const g = () => {
    const w = e(), F = w + r + s;
    for (c === 0 && (c = w + p); c < F; )
      c = o ? Math.round(c * l) / l : c, t(c, n, a, w), c += n, a++;
  };
  let C;
  const A = () => {
    v(), g(), C = i(g, r * 1e3);
  }, v = () => {
    C !== void 0 && u(C), C = void 0;
  };
  return { setDuration: d, start: A, stop: () => {
    a = 0, c = 0, v();
  }, pause: () => v(), duration: n, interval: r, getPhase: () => c, minLatency: p };
}
class Sb {
  constructor({
    interval: t,
    onSchedule: n,
    onTrigger: r,
    onToggle: s,
    onError: i,
    getTime: u,
    latency: o = 0.1,
    setInterval: a,
    clearInterval: c,
    beforeStart: l
  }) {
    if (r)
      throw new Error(
        "onTrigger has been dropped. use onSchedule(hap, time, cps) instead, see https://codeberg.org/uzu/strudel/pulls/2138"
      );
    this.started = !1, this.beforeStart = l, this.cps = 0.5, this.checkpoint = {
      // new checkpoints are created when there's a change in cps
      cycles: 0,
      // number of cycles when cps was changed
      seconds: 0
      // clock phase when cps was changed
    }, this.num_ticks_since_checkpoint = 0, this.lastTick = 0, this.lastBegin = 0, this.lastEnd = 0, this.getTime = u, this.onToggle = s, this.latency = o, this.clock = wb(
      u,
      // called slightly before each cycle
      (p, d, g, C) => {
        this.num_ticks_since_checkpoint === 0 && (this.checkpoint = {
          cycles: this.lastEnd,
          seconds: p
        }), this.num_ticks_since_checkpoint++;
        try {
          var A = this.lastEnd;
          this.lastBegin = A;
          var v = this.checkpoint.cycles + this.num_ticks_since_checkpoint * d * this.cps;
          if (this.lastEnd = v, this.lastTick = p, p < C) {
            console.log("skip query: too late");
            return;
          }
          const G = p + d;
          var k = !1;
          do
            if (k = !1, this.pattern.queryArc(A, v, { _cps: this.cps, cyclist: "cyclist" }).filter((w) => w.hasOnset()).sort((w, F) => {
              const B = w.whole.begin, _ = F.whole.begin;
              return B.eq(_) ? w.value.cps !== void 0 ? F.value.cps !== void 0 ? 0 : -1 : F.value.cps !== void 0 ? 1 : 0 : B.sub(_);
            }).forEach((w) => {
              const F = (w.whole.begin - this.checkpoint.cycles) / this.cps + this.checkpoint.seconds;
              G < F || (n?.(w, F + this.latency, w.value.cps ?? this.cps), w.value.cps !== void 0 && this.cps != w.value.cps && (k = !0, this.cps = w.value.cps, this.num_ticks_since_checkpoint = 0, this.checkpoint = {
                cycles: w.whole.begin,
                seconds: F
              }));
            }), k) {
              A = v;
              const F = (G - this.checkpoint.seconds) * this.cps;
              if (v = this.checkpoint.cycles + F, this.lastEnd = v, v < A)
                break;
            }
          while (k);
        } catch (G) {
          Xr(G), i?.(G);
        }
      },
      t,
      // duration of each cycle
      0.1,
      0.1,
      a,
      c
    );
  }
  now() {
    if (!this.started)
      return 0;
    const t = this.getTime() - this.lastTick - this.clock.duration;
    return this.lastBegin + t * this.cps;
  }
  setStarted(t) {
    this.started = t, this.onToggle?.(t);
  }
  async start() {
    if (await this.beforeStart?.(), this.checkpoint = {
      cycles: 0,
      seconds: 0
    }, this.num_ticks_since_checkpoint = 0, !this.pattern)
      throw new Error("Scheduler: no pattern set! call .setPattern first.");
    gt("[cyclist] start"), this.clock.start(), this.setStarted(!0);
  }
  pause() {
    gt("[cyclist] pause"), this.clock.pause(), this.setStarted(!1);
  }
  stop() {
    gt("[cyclist] stop"), this.clock.stop(), this.lastEnd = 0, this.setStarted(!1);
  }
  async setPattern(t, n = !1) {
    this.pattern = t, n && !this.started && await this.start();
  }
  setCps(t = 0.5) {
    this.cps !== t && (this.cps = t, this.num_ticks_since_checkpoint = 0);
  }
  log(t, n, r) {
    const s = r.filter((i) => i.hasOnset());
    console.log(`${t.toFixed(4)} - ${n.toFixed(4)} ${Array(s.length).fill("I").join("")}`);
  }
}
let os = {};
const Bb = function() {
  Gb();
}, Gb = function() {
  os = {};
}, mD = L(
  "timeline",
  function(e, t) {
    e = H(e);
    const n = function(r) {
      const s = !!r.controls.cyclist, i = e.query(r), u = [];
      for (const o of i) {
        const a = o.value;
        let c;
        if (a === 0)
          c = 0;
        else if (a in os)
          c = os[a];
        else {
          const p = o.wholeOrPart();
          !s || r.span.begin.lt(p.midpoint()) ? c = p.begin : c = p.end;
        }
        s && (os[a] = c, a !== 0 && delete os[-a]);
        const l = t.late(c).query(r.setSpan(o.part)).map((p) => p.setContext(p.combineContext(o)));
        u.push(...l);
      }
      return u;
    };
    return new W(n, t._steps);
  },
  !1
), bn = function(e, t, n = !0) {
  const r = Array.isArray(e), s = Object.keys(e).length;
  return e = Tl(e, H), s === 0 ? Ve : t.fmap((i) => {
    let u = i;
    return r && (u = n ? Math.round(u) % s : yi(Math.round(u), 0, e.length - 1)), e[u];
  });
}, kb = function(e, t) {
  return Array.isArray(t) && ([t, e] = [e, t]), gD(e, t);
}, gD = L("pick", function(e, t) {
  return bn(e, t, !1).innerJoin();
}), _b = L("pickmod", function(e, t) {
  return bn(e, t, !0).innerJoin();
}), yD = L("pickF", function(e, t, n) {
  return n.apply(kb(t, e));
}), bD = L("pickmodF", function(e, t, n) {
  return n.apply(_b(t, e));
}), MD = L("pickOut", function(e, t) {
  return bn(e, t, !1).outerJoin();
}), CD = L("pickmodOut", function(e, t) {
  return bn(e, t, !0).outerJoin();
}), AD = L("pickRestart", function(e, t) {
  return bn(e, t, !1).restartJoin();
}), PD = L("pickmodRestart", function(e, t) {
  return bn(e, t, !0).restartJoin();
}), vD = L("pickReset", function(e, t) {
  return bn(e, t, !1).resetJoin();
}), DD = L("pickmodReset", function(e, t) {
  return bn(e, t, !0).resetJoin();
}), { inhabit: xD, pickSqueeze: FD } = L(["inhabit", "pickSqueeze"], function(e, t) {
  return bn(e, t, !1).squeezeJoin();
}), { inhabitmod: ED, pickmodSqueeze: wD } = L(["inhabitmod", "pickmodSqueeze"], function(e, t) {
  return bn(e, t, !0).squeezeJoin();
}), SD = (e, t) => (t = t.map(H), t.length == 0 ? Ve : e.fmap((n) => {
  const r = ct(Math.round(n), t.length);
  return t[r];
}).squeezeJoin());
class BD {
  constructor({ onSchedule: t, onToggle: n, getTime: r, onTrigger: s }) {
    if (s)
      throw new Error(
        "onTrigger has been dropped. use onSchedule(hap, time, cps) instead, see https://codeberg.org/uzu/strudel/pulls/2138"
      );
    this.started = !1, this.cps = 0.5, this.getTime = r, this.time_at_last_tick_message = 0, this.collator = new Il({ getTargetClockTime: r }), this.onToggle = n, this.latency = 0.1, this.cycle = 0, this.id = Math.round(Date.now() * Math.random()), this.worker = new SharedWorker(new URL(
      /* @vite-ignore */
      "" + new URL("assets/clockworker-ZDiUtESR.js", import.meta.url).href,
      import.meta.url
    )), this.worker.port.start(), this.channel = new BroadcastChannel("strudeltick");
    const i = (o) => {
      const { cps: a, begin: c, end: l, cycle: p, time: d } = o;
      this.cps = a, this.cycle = p;
      const g = this.collator.calculateOffset(d) + d;
      u(c, l, g), this.time_at_last_tick_message = g;
    }, u = (o, a, c) => {
      if (this.started === !1)
        return;
      this.pattern.queryArc(o, a, { _cps: this.cps, cyclist: "neocyclist" }).forEach((p) => {
        if (p.hasOnset()) {
          const g = Nl(p.whole.begin - this.cycle, this.cps) + c + this.latency;
          t?.(p, g, this.cps);
        }
      });
    };
    this.channel.onmessage = (o) => {
      if (!this.started)
        return;
      const { payload: a, type: c } = o.data;
      switch (c) {
        case "tick":
          i(a);
      }
    };
  }
  sendMessage(t, n) {
    this.worker.port.postMessage({ type: t, payload: n, id: this.id });
  }
  now() {
    const t = (this.getTime() - this.time_at_last_tick_message) * this.cps;
    return this.cycle + t;
  }
  setCps(t = 1) {
    this.sendMessage("cpschange", { cps: t });
  }
  setCycle(t) {
    this.sendMessage("setcycle", { cycle: t });
  }
  setStarted(t) {
    this.sendMessage("toggle", { started: t }), this.started = t, this.onToggle?.(t);
  }
  start() {
    gt("[cyclist] start"), this.setStarted(!0);
  }
  stop() {
    gt("[cyclist] stop"), this.collator.reset(), this.setStarted(!1);
  }
  setPattern(t, n = !1) {
    this.pattern = t, n && !this.started && this.start();
  }
  log(t, n, r) {
    const s = r.filter((i) => i.hasOnset());
    console.log(`${t.toFixed(4)} - ${n.toFixed(4)} ${Array(s.length).fill("I").join("")}`);
  }
}
function GD({
  onSchedule: e,
  defaultOutput: t,
  onEvalError: n,
  beforeEval: r,
  beforeStart: s,
  afterEval: i,
  getTime: u,
  transpiler: o,
  onToggle: a,
  editPattern: c,
  onUpdateState: l,
  sync: p = !1,
  setInterval: d,
  clearInterval: g,
  id: C,
  mondo: A = !1
}) {
  if (t)
    throw new Error(
      "defaultOutput has been removed. use onSchedule(hap, time, cps) instead. see https://codeberg.org/uzu/strudel/pulls/2138/"
    );
  const v = {
    schedulerError: void 0,
    evalError: void 0,
    code: "// LOADING",
    activeCode: "// LOADING",
    pattern: void 0,
    miniLocations: [],
    widgets: [],
    pending: !1,
    started: !1
  }, k = {
    id: C
  }, G = (te) => {
    Object.assign(v, te), v.isDirty = v.code !== v.activeCode, v.error = v.evalError || v.schedulerError, l?.(v);
  }, R = {
    onSchedule: Xb({ onSchedule: e }),
    getTime: u,
    onToggle: (te) => {
      G({ started: te }), $l(te), a?.(te), te || Bb();
    },
    setInterval: d,
    clearInterval: g,
    beforeStart: s
  }, w = p && typeof SharedWorker < "u" ? new BD(R) : new Sb(R);
  Ql(R.onSchedule), Jl(() => w.cps);
  let F = {}, B = 0, _;
  const X = function() {
    return F = {}, B = 0, _ = void 0, Ve;
  };
  function Y(te) {
    return te._Pattern ? te.__pure : te;
  }
  const Z = async (te, xe = !0) => (te = c?.(te) || te, await w.setPattern(te, xe), ql(te), te);
  si(() => w.now()), ii(() => w.getTime());
  const J = () => w.stop(), I = () => w.start(), z = () => w.pause(), Q = () => w.toggle(), ye = (te) => (w.setCps(Y(te)), Ve), ue = (te) => (w.setCps(Y(te) / 60), Ve);
  let ae = [];
  const se = function(te) {
    return ae.push(te), Ve;
  }, Te = function(te) {
    return _ = te, Ve;
  }, nt = () => {
    W.prototype.p = function(xe) {
      return typeof xe == "string" && (xe.startsWith("_") || xe.endsWith("_")) ? Ve : (xe.includes("$") && (xe = `${xe}${B}`, B++), F[xe] = this, this);
    }, W.prototype.q = function(xe) {
      return Ve;
    };
    try {
      for (let xe = 1; xe < 10; ++xe)
        Object.defineProperty(W.prototype, `d${xe}`, {
          get() {
            return this.p(xe);
          },
          configurable: !0
        }), Object.defineProperty(W.prototype, `p${xe}`, {
          get() {
            return this.p(xe);
          },
          configurable: !0
        }), W.prototype[`q${xe}`] = Ve;
    } catch (xe) {
      console.warn("injectPatternMethods: error:", xe);
    }
    const te = L("cpm", function(xe, st) {
      return st._fast(xe / 60 / w.cps);
    });
    return ri({
      all: se,
      each: Te,
      hush: X,
      cpm: te,
      setCps: ye,
      setcps: ye,
      setCpm: ue,
      setcpm: ue
    });
  };
  return { scheduler: w, evaluate: async (te, xe = !0, st = !0) => {
    if (!te)
      throw new Error("no code to evaluate");
    try {
      G({ code: te, pending: !0 }), await nt(), si(() => w.now()), ii(() => w.getTime()), await r?.({ code: te }), ae = [], st && X(), A && (te = `mondolang\`${te}\``);
      let { pattern: ne, meta: Ne } = await Kl(te, o, k);
      if (Object.keys(F).length) {
        let De = [], Xe = !1;
        for (const [at, he] of Object.entries(F)) {
          const Le = at.length > 1 && at.startsWith("S");
          if (Le && Xe === !1 && (De = [], Xe = !0), !Xe || Xe && Le) {
            const At = he.withState((re) => re.setControls({ id: at }));
            De.push(At);
          }
        }
        _ && (De = De.map((at) => _(at))), ne = Qe(...De);
      } else _ && (ne = _(ne));
      if (ae.length)
        for (const De of ae)
          ne = De(ne);
      return Ds(ne) || (ne = Ve), gt("[eval] code updated"), ne = await Z(ne, xe), G({
        miniLocations: Ne?.miniLocations || [],
        widgets: Ne?.widgets || [],
        sliders: Ne?.sliders || [],
        activeCode: te,
        pattern: ne,
        evalError: void 0,
        schedulerError: void 0,
        pending: !1
      }), i?.({ code: te, pattern: ne, meta: Ne }), ne;
    } catch (ne) {
      gt(`[eval] error: ${ne.message}`, "error"), console.error(ne), G({ evalError: ne, pending: !1 }), n?.(ne);
    }
  }, start: I, stop: J, pause: z, setCps: ye, setPattern: Z, setCode: (te) => G({ code: te }), toggle: Q, state: v };
}
const Xb = ({ onSchedule: e }) => async (t, n, r) => {
  try {
    (!t.context.onSchedule || !t.context.dominantSchedule) && await e(t, n, r), t.context.onSchedule && await t.context.onSchedule(t, n, r);
  } catch (s) {
    Xr(s, "getSchedule");
  }
};
function kD(e) {
  return new W((t) => [new Ye(void 0, t.span, e)]);
}
const yt = (e) => {
  const t = (n) => [new Ye(void 0, n.span, e(n.span.begin, n.controls))];
  return new W(t);
}, Fs = yt((e) => ct(e, 1)), No = Fs.toBipolar(), Ai = yt((e) => 1 - ct(e, 1)), Io = Ai.toBipolar(), Wo = yt((e) => Math.sin(Math.PI * 2 * e)), Lb = Wo.fromBipolar(), _D = Lb._early(O(1).div(4)), XD = Wo._early(O(1).div(4)), Vb = yt((e) => Math.floor(ct(e * 2, 2))), LD = Vb.toBipolar(), Zb = yt((e) => 1 - Math.floor(ct(e * 2, 2))), VD = Zb.toBipolar(), ZD = Dt(Fs, Ai), RD = Dt(No, Io), TD = Dt(Ai, Fs), ND = Dt(Io, No), ID = yt(xr);
let zo = 0, Ho = 0;
typeof window < "u" && document.addEventListener("mousemove", (e) => {
  zo = e.clientY / document.body.clientHeight, Ho = e.clientX / document.body.clientWidth;
});
const WD = yt(() => zo), zD = yt(() => zo), HD = yt(() => Ho), KD = yt(() => Ho), YD = (e) => (e |= 0, e ^= e >>> 16, e = Math.imul(e, 2246822507), e ^= e >>> 13, e = Math.imul(e, 3266489909), e ^= e >>> 16, e >>> 0), OD = (e) => Math.floor(e * 536870912), jD = (e, t = 0, n = 0) => {
  const r = e >>> 0 >>> 0, s = Math.floor(e / 4294967296) >>> 0;
  let i = r ^ Math.imul(s ^ 2246822507, 3266489909);
  return i ^= Math.imul(t ^ 2135587861, 2654435769), i ^= Math.imul(n ^ 374761393, 668265261), i >>> 0;
}, fc = (e, t = 0, n = 0) => YD(jD(e, t, n)) / 4294967296, UD = (e, t, n = 0) => {
  const r = OD(e);
  if (t === 1)
    return fc(r, 0, n);
  const s = new Array(t);
  for (let i = 0; i < t; i++) s[i] = fc(r, i, n);
  return s;
}, Rb = (e) => {
  const t = e << 13 ^ e, n = t >> 17 ^ t;
  return n << 5 ^ n;
}, JD = (e) => e - Math.trunc(e), qD = (e) => Rb(Math.trunc(JD(e / 300) * 536870912)), pc = (e) => e % 536870912 / 536870912, QD = (e, t) => {
  if (t === 1)
    return Math.abs(pc(e));
  const n = [];
  for (let r = 0; r < t; r++)
    n.push(pc(e)), e = Rb(e);
  return n;
}, $D = (e, t) => QD(qD(e), t);
let Tb = "legacy";
const Yn = (e, t = 1, n = 0) => Tb === "legacy" ? $D(e + n, t) : UD(e, t, n), ex = (e = "legacy") => Tb = e, Nb = (e) => Fs.range(0, e).round().segment(e), tx = (e) => {
  const t = H(e).log2().floor().add(1);
  return Ib(e, t);
}, Ib = (e, t = 16) => {
  t = H(t);
  const n = Nb(t).mul(-1).add(t.sub(1));
  return H(e).segment(t).brshift(n).band(We(1));
}, nx = (e) => {
  const t = H(e).log2().floor().add(1);
  return Wb(e, t);
}, Wb = (e, t = 16) => H(e).withValue((n) => (r) => {
  const s = [];
  for (let i = r - 1; i >= 0; i--)
    s.push(n >> i & 1);
  return s;
}).appLeft(H(t)), rx = (e) => yt((t, n) => (r) => Yn(t, r, n.randSeed).map(Math.abs)).appLeft(H(e)), zb = (e) => yt((t, n) => {
  let r = Yn(t.floor().add(0.5), e, n.randSeed);
  Array.isArray(r) || (r = [r]);
  const s = r.map((u, o) => [u, o]).sort((u, o) => (u[0] > o[0]) - (u[0] < o[0])).map((u) => u[1]), i = ct(t.cyclePos().mul(e).floor(), e);
  return s[i];
})._segment(e), Hb = (e, t, n) => {
  const r = [...Array(t).keys()].map((s) => n.zoom(O(s).div(t), O(s + 1).div(t)));
  return e.fmap((s) => r[s].repeatCycles(t)._fast(t)).innerJoin();
}, sx = L("shuffle", (e, t) => Hb(zb(e), e, t)), ix = L("scramble", (e, t) => Hb(Yo(e)._segment(e), e, t)), Kb = (e, t) => new W((n) => {
  let { randSeed: r, ...s } = n.controls;
  return r = e(r), t.query(n.setControls({ ...s, randSeed: r }));
}, t._steps), ux = L("seed", (e, t) => Kb(() => e, t)), Et = yt((e, t) => Yn(e, 1, t.randSeed)), ox = Et.toBipolar(), Ko = (e) => Et.fmap((t) => t < e), ax = (e) => H(e).fmap(Ko).innerJoin(), cx = Ko(0.5), Yo = (e) => Et.fmap((t) => Math.trunc(t * e)), lx = (e) => H(e).fmap(Yo).innerJoin(), Oo = (e, t) => (t = t.map(H), t.length == 0 ? Ve : e.range(0, t.length).fmap((n) => {
  const r = Math.min(Math.max(Math.floor(n), 0), t.length - 1);
  return t[r];
})), Pi = (e, t) => Oo(e, t).outerJoin(), vi = (e, t) => Oo(e, t).innerJoin(), hx = (...e) => Pi(Et, e), fx = (...e) => vi(Et, e);
W.prototype.choose = function(...e) {
  return Pi(this, e);
};
W.prototype.choose2 = function(...e) {
  return Pi(this.fromBipolar(), e);
};
const Yb = (...e) => vi(Et.segment(1), e), px = Yb, Ob = function(e, ...t) {
  const n = t.map((o) => H(o[0])), r = [];
  let s = We(0);
  for (const o of t)
    s = s.add(o[1]), r.push(s);
  const i = n0(r), u = function(o) {
    const a = s.mul(o);
    return i.fmap((c) => (l) => n[c.findIndex((p) => p > l, c)]).appLeft(a);
  };
  return e.bind(u);
}, dx = (...e) => Ob(...e).outerJoin(), mx = (...e) => dx(Et, ...e), jb = (...e) => Ob(Et.segment(1), ...e).innerJoin(), gx = jb;
function yx(e, t = 0) {
  let n = Math.floor(e), r = n + 1;
  const s = (c) => 6 * c ** 5 - 15 * c ** 4 + 10 * c ** 3, i = (c) => (l) => (p) => l + s(c) * (p - l), u = Yn(n, 1, t), o = Yn(r, 1, t);
  return i(e - n)(u)(o);
}
function bx(e, t = 0) {
  const n = Math.floor(e), r = n + 1, s = Yn(n, 1, t), i = Yn(r, 1, t), u = s + i, o = (e - n) / (r - n);
  return ((c, l, p) => c + p * (l - c))(s, u, o) / 2;
}
const Mx = yt((e, t) => yx(e, t.randSeed)), Cx = yt((e, t) => bx(e, t.randSeed)), Ax = L("degradeByWith", (e, t, n) => (Ds(e) || (e = We(e)), n.fmap((r) => (s) => r).appLeft(e.filterValues((r) => r > t)))), Px = L(
  "degradeBy",
  function(e, t) {
    return t._degradeByWith(Et, e);
  },
  !0,
  !0
), vx = L("degrade", (e) => e._degradeBy(0.5), !0, !0), Dx = L(
  "undegradeBy",
  function(e, t) {
    return t._degradeByWith(
      Et.fmap((n) => 1 - n),
      e
    );
  },
  !0,
  !0
), xx = L("undegrade", (e) => e._undegradeBy(0.5), !0, !0), Fx = L("sometimesBy", function(e, t, n) {
  return H(e).fmap((r) => Qe(n._degradeBy(r), t(n._undegradeBy(1 - r)))).innerJoin();
}), Ex = L("sometimes", function(e, t) {
  return t._sometimesBy(0.5, e);
}), wx = L("someCyclesBy", function(e, t, n) {
  return H(e).fmap(
    (r) => Qe(
      n._degradeByWith(Et._segment(1), r),
      t(n._degradeByWith(Et.fmap((s) => 1 - s)._segment(1), 1 - r))
    )
  ).innerJoin();
}), Sx = L("someCycles", function(e, t) {
  return t._someCyclesBy(0.5, e);
}), Bx = L("often", function(e, t) {
  return t.sometimesBy(0.75, e);
}), Gx = L("rarely", function(e, t) {
  return t.sometimesBy(0.25, e);
}), kx = L("almostNever", function(e, t) {
  return t.sometimesBy(0.1, e);
}), _x = L("almostAlways", function(e, t) {
  return t.sometimesBy(0.9, e);
}), Xx = L("never", function(e, t) {
  return t;
}), Lx = L("always", function(e, t) {
  return e(t);
});
function jo(e) {
  Array.isArray(e) === !1 && (e = [e]);
  const t = zl();
  return e.every((n) => {
    const r = Wl.get(n) ?? n;
    return t[r];
  });
}
const Vx = L("whenKey", function(e, t, n) {
  return n.when(jo(e), t);
}), Zx = L("keyDown", function(e) {
  return e.fmap(jo);
}), Rx = new W(function(e) {
  return [new Ye(void 0, e.span, e.span.duration)];
}), Ub = new W(function(e) {
  return [new Ye(void 0, e.span, O(1).div(e.span.duration))];
}), Tx = Ub, Nx = new W(function(e) {
  const t = O(1).div(e.span.duration);
  return [new Ye(void 0, e.span, Math.log(t) / Math.log(2) + 1)];
}), Ix = yt((e) => e.min(1)), Wx = yt((e) => O(1).sub(e).max(0));
let ui;
try {
  ui = window?.speechSynthesis;
} catch {
  console.warn("cannot use window: not in browser?");
}
let dc = ui?.getVoices();
function zx(e, t, n) {
  ui.cancel();
  const r = new SpeechSynthesisUtterance(e);
  r.lang = t, dc = ui.getVoices();
  const s = dc.filter((i) => i.lang.includes(t));
  typeof n == "number" ? r.voice = s[n % s.length] : typeof n == "string" && (r.voice = s.find((i) => i.name === i)), speechSynthesis.speak(r);
}
const Hx = L("speak", function(e, t, n) {
  return n.onSchedule((r) => {
    zx(r.value, e, t);
  });
}), Kx = function(e, t = {}) {
  const n = document.getElementById("code"), r = "background-image:url(" + e + ");background-size:contain;";
  n.style = r;
  const { className: s } = n, i = (a, c) => {
    ({
      style: () => n.style = r + ";" + c,
      className: () => n.className = c + " " + s
    })[a]();
  }, u = Object.entries(t).filter(([a, c]) => typeof c == "function");
  Object.entries(t).filter(([a, c]) => typeof c == "string").forEach(([a, c]) => i(a, c)), u.length;
}, Yx = () => {
  const e = document.getElementById("code");
  e && (e.style = "");
};
gt("🌀 @strudel/core loaded 🌀");
globalThis._strudelLoaded && console.warn(
  `@strudel/core was loaded more than once...
This might happen when you have multiple versions of strudel installed. 
Please check with "npm ls @strudel/core".`
);
globalThis._strudelLoaded = !0;
const Jb = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  ClockCollator: Il,
  Cyclist: Sb,
  FXr: Db,
  FXrel: vb,
  FXrelease: Pb,
  Fraction: O,
  Hap: Ye,
  Pattern: W,
  State: Sr,
  TimeSpan: ut,
  __chooseWith: Oo,
  _brandBy: Ko,
  _fitslice: c0,
  _irand: Yo,
  _keyDown: jo,
  _match: l0,
  _mod: ct,
  _morph: Xo,
  _polymeterListSteps: f0,
  _retime: Tu,
  _slices: Nu,
  accelerate: bh,
  activeLabel: Im,
  ad: jy,
  add: ov,
  adsr: Oy,
  almostAlways: _x,
  almostNever: kx,
  always: Lx,
  amp: vh,
  analyze: Zp,
  anchor: mg,
  and: Fv,
  apply: r5,
  applyN: a0,
  ar: Jy,
  arp: RP,
  arpWith: ZP,
  arrange: YP,
  as: gb,
  asym: Y9,
  att: Np,
  attack: Tp,
  averageArray: Bl,
  backgroundImage: Kx,
  band: pv,
  bandf: jp,
  bandq: qp,
  bank: Lp,
  base: eD,
  base64ToUnicode: Rl,
  bbexpr: Ad,
  bbst: vd,
  beat: N9,
  begin: $p,
  berlin: Cx,
  bgain: tg,
  binary: tx,
  binaryL: nx,
  binaryN: Ib,
  binaryNL: Wb,
  bind: QP,
  binshift: My,
  bite: c5,
  bjork: aD,
  bjorklund: To,
  blshift: gv,
  bmod: Cb,
  bor: dv,
  bp: Jp,
  bpa: n1,
  bpattack: t1,
  bpd: a1,
  bpdc: Z1,
  bpdecay: o1,
  bpdepth: _1,
  bpdepthfreq: L1,
  bpdepthfrequency: X1,
  bpe: Jd,
  bpenv: Ud,
  bpf: Up,
  bpq: Qp,
  bpr: C1,
  bprate: G1,
  bprelease: M1,
  bps: d1,
  bpshape: V1,
  bpskew: R1,
  bpsustain: p1,
  bpsync: k1,
  brak: P5,
  brand: cx,
  brandBy: ax,
  brshift: yv,
  bus: $m,
  busgain: eg,
  bxor: mv,
  bypass: i9,
  byteBeatExpression: Cd,
  byteBeatStartTime: Pd,
  calculateSteps: XP,
  cat: ps,
  ccn: nb,
  ccv: rb,
  ceil: kv,
  ch: xd,
  channel: Td,
  channels: Dd,
  chebyshev: U9,
  choose: hx,
  chooseCycles: Yb,
  chooseIn: fx,
  chooseInWith: vi,
  chooseWith: Pi,
  chop: B9,
  chord: fg,
  chorus: Vp,
  chunk: j5,
  chunkBack: q5,
  chunkBackInto: s9,
  chunkInto: n9,
  chunkback: Q5,
  chunkbackinto: r9,
  chunkinto: t9,
  clamp: yi,
  cleanupUi: Yx,
  clip: Gy,
  close: Wx,
  coarse: od,
  code2hash: PP,
  color: Ky,
  colour: Yy,
  comb: gy,
  compose: lP,
  compress: Tv,
  compressSpan: Nv,
  compressor: Tg,
  compressorAttack: Wg,
  compressorKnee: Ng,
  compressorRatio: Ig,
  compressorRelease: zg,
  compressspan: Iv,
  constant: hP,
  contract: b0,
  control: tb,
  controls: rD,
  cosine: _D,
  cosine2: XD,
  cpm: s5,
  cps: By,
  createClock: wb,
  createParam: Ci,
  createParams: Zo,
  crush: ud,
  ctf: Wd,
  ctlNum: sb,
  ctranspose: Km,
  cubic: H9,
  curry: ve,
  curve: Vy,
  cut: Nd,
  cutoff: Id,
  cycleStruct: f5,
  cycleToSeconds: Nl,
  cyclesPer: Rx,
  cyclestruct: h5,
  dec: Wp,
  decay: Ip,
  degrade: vx,
  degradeBy: Px,
  degradeByWith: Ax,
  degree: zm,
  delay: om,
  delayfb: cm,
  delayfeedback: am,
  delaysync: dm,
  delayt: fm,
  delaytime: hm,
  deltaSlide: Zy,
  density: Ug,
  det: ym,
  detune: gm,
  dfb: lm,
  dict: dg,
  dictionary: pg,
  diode: K9,
  dist: Vg,
  distort: Lg,
  distorttype: Rg,
  distortvol: Zg,
  div: lv,
  djf: um,
  drawLine: Hl,
  drive: md,
  drop: m0,
  dry: Cm,
  ds: Uy,
  dt: pm,
  duck: gd,
  duckattack: Md,
  duckdepth: yd,
  duckonset: bd,
  dur: Xy,
  duration: _y,
  early: i5,
  echo: N5,
  echoWith: V5,
  echowith: Z5,
  eish: dD,
  end: ed,
  enhance: my,
  env: Mb,
  eq: Pv,
  eqt: vv,
  errorLogger: Xr,
  euclid: oD,
  euclidLegato: hD,
  euclidLegatoRot: fD,
  euclidRot: lD,
  euclidish: pD,
  euclidrot: cD,
  evalScope: ri,
  evaluate: Kl,
  every: n5,
  expand: y0,
  expression: Jg,
  extend: g0,
  fadeInTime: vm,
  fadeOutTime: Pm,
  fadeTime: Am,
  fanchor: P1,
  fast: jv,
  fastChunk: e9,
  fastGap: Wv,
  fastcat: Dt,
  fastchunk: $5,
  fastgap: zv,
  fft: Rp,
  filter: l9,
  filterWhen: h9,
  firstOf: t5,
  fit: L9,
  flatten: wn,
  floor: Bv,
  flux: L5,
  fluxBy: G5,
  fluxby: k5,
  fm: Wh,
  fm1: zh,
  fm2: Hh,
  fm3: Kh,
  fm4: Yh,
  fm5: Oh,
  fm6: jh,
  fm7: Uh,
  fm8: Jh,
  fmatt: yf,
  fmatt1: bf,
  fmatt2: Mf,
  fmatt3: Cf,
  fmatt4: Af,
  fmatt5: Pf,
  fmatt6: vf,
  fmatt7: Df,
  fmatt8: xf,
  fmattack: af,
  fmattack1: cf,
  fmattack2: lf,
  fmattack3: hf,
  fmattack4: ff,
  fmattack5: pf,
  fmattack6: df,
  fmattack7: mf,
  fmattack8: gf,
  fmdec: Hf,
  fmdec1: Kf,
  fmdec2: Yf,
  fmdec3: Of,
  fmdec4: jf,
  fmdec5: Uf,
  fmdec6: Jf,
  fmdec7: qf,
  fmdec8: Qf,
  fmdecay: Lf,
  fmdecay1: Vf,
  fmdecay2: Zf,
  fmdecay3: Rf,
  fmdecay4: Tf,
  fmdecay5: Nf,
  fmdecay6: If,
  fmdecay7: Wf,
  fmdecay8: zf,
  fme: of,
  fmenv: qh,
  fmenv1: Qh,
  fmenv2: $h,
  fmenv3: ef,
  fmenv4: tf,
  fmenv5: nf,
  fmenv6: rf,
  fmenv7: sf,
  fmenv8: uf,
  fmh: Dh,
  fmh1: xh,
  fmh2: Fh,
  fmh3: Eh,
  fmh4: wh,
  fmh5: Sh,
  fmh6: Bh,
  fmh7: Gh,
  fmh8: kh,
  fmi: _h,
  fmi1: Xh,
  fmi2: Lh,
  fmi3: Vh,
  fmi4: Zh,
  fmi5: Rh,
  fmi6: Th,
  fmi7: Nh,
  fmi8: Ih,
  fmrel: Fp,
  fmrel1: Ep,
  fmrel2: wp,
  fmrel3: Sp,
  fmrel4: Bp,
  fmrel5: Gp,
  fmrel6: kp,
  fmrel7: _p,
  fmrel8: Xp,
  fmrelease: yp,
  fmrelease1: bp,
  fmrelease2: Mp,
  fmrelease3: Cp,
  fmrelease4: Ap,
  fmrelease5: Pp,
  fmrelease6: vp,
  fmrelease7: Dp,
  fmrelease8: xp,
  fmsus: ap,
  fmsus1: cp,
  fmsus2: lp,
  fmsus3: hp,
  fmsus4: fp,
  fmsus5: pp,
  fmsus6: dp,
  fmsus7: mp,
  fmsus8: gp,
  fmsustain: $f,
  fmsustain1: ep,
  fmsustain2: tp,
  fmsustain3: np,
  fmsustain4: rp,
  fmsustain5: sp,
  fmsustain6: ip,
  fmsustain7: up,
  fmsustain8: op,
  fmwave: Ff,
  fmwave1: Ef,
  fmwave2: wf,
  fmwave3: Sf,
  fmwave4: Bf,
  fmwave5: Gf,
  fmwave6: kf,
  fmwave7: _f,
  fmwave8: Xf,
  focus: Hv,
  focusSpan: Kv,
  focusspan: Yv,
  fold: O9,
  fractionalArgs: fP,
  frameRate: Py,
  frames: vy,
  freeze: ly,
  freq: Dm,
  freqToMidi: po,
  fromBipolar: Xv,
  fshift: Qg,
  fshiftnote: $g,
  fshiftphase: ey,
  ftype: A1,
  func: wv,
  fxr: xb,
  gain: Ah,
  gap: Lr,
  gat: Zm,
  gate: Vm,
  getAccidentalsOffset: fo,
  getClockTime: vo,
  getControlName: ms,
  getCps: BP,
  getCurrentKeyboardState: zl,
  getEventOffsetMs: iP,
  getFreq: kl,
  getFrequency: mo,
  getIsStarted: _P,
  getPattern: GP,
  getPerformanceTimeSeconds: DP,
  getPlayableNoteValue: cP,
  getRandsAtTime: Yn,
  getSchedule: Xb,
  getScheduleFunc: kP,
  getSoundIndex: aP,
  getTime: Xu,
  grow: m9,
  growlist: d9,
  gt: Mv,
  gte: Av,
  hard: z9,
  harmonic: Ym,
  hash2code: vP,
  hbrick: Cy,
  hcutoff: $1,
  hold: Op,
  hours: Dy,
  hp: tm,
  hpa: e1,
  hpattack: $d,
  hpd: u1,
  hpdc: K1,
  hpdecay: i1,
  hpdepth: I1,
  hpdepthfreq: z1,
  hpdepthfrequency: W1,
  hpe: jd,
  hpenv: Od,
  hpf: em,
  hpq: rm,
  hpr: b1,
  hprate: T1,
  hprelease: y1,
  hps: f1,
  hpshape: H1,
  hpskew: Y1,
  hpsustain: h1,
  hpsync: N1,
  hresonance: nm,
  hsl: c9,
  hsla: a9,
  hurry: Uv,
  i: gh,
  id: xr,
  imag: dy,
  inhabit: xD,
  inhabitmod: ED,
  innerBind: $P,
  inside: Qv,
  inv: M5,
  invert: b5,
  ir: Fg,
  irand: lx,
  irbegin: Sg,
  iresponse: Eg,
  irspeed: wg,
  isControlName: F0,
  isNote: Un,
  isNoteWithOctave: tP,
  isPattern: Ds,
  isaw: Ai,
  isaw2: Io,
  isobite: l5,
  isquare: Zb,
  isquare2: VD,
  iter: H5,
  iterBack: K5,
  iterback: Y5,
  itri: TD,
  itri2: ND,
  jux: _5,
  juxBy: E5,
  juxFlip: X5,
  juxFlipBy: S5,
  juxby: w5,
  juxflipby: B5,
  kcutoff: ry,
  keep: iv,
  keepif: uv,
  keyAlias: Wl,
  keyDown: Zx,
  krush: ny,
  label: Wm,
  lastOf: e5,
  late: u0,
  lbrick: Ay,
  legato: ky,
  leslie: Rm,
  lfo: bb,
  linger: p5,
  listRange: vs,
  lock: mm,
  log2: Gv,
  logKey: co,
  logger: gt,
  loop: td,
  loopAt: k9,
  loopAtCps: V9,
  loopBegin: nd,
  loopEnd: sd,
  loopat: _9,
  loopatcps: Z9,
  loopb: rd,
  loope: id,
  lp: Hd,
  lpa: Qd,
  lpattack: qd,
  lpd: s1,
  lpdc: S1,
  lpdecay: r1,
  lpdepth: x1,
  lpdepthfreq: E1,
  lpdepthfrequency: F1,
  lpe: Yd,
  lpenv: Kd,
  lpf: zd,
  lpq: im,
  lpr: g1,
  lprate: v1,
  lprelease: m1,
  lps: l1,
  lpshape: w1,
  lpskew: B1,
  lpsustain: c1,
  lpsync: D1,
  lrate: Tm,
  lsize: Nm,
  lt: bv,
  lte: Cv,
  mapArgs: bo,
  mask: jP,
  midi2note: oP,
  midiToFreq: fs,
  midibend: hb,
  midichan: qy,
  midicmd: eb,
  midimap: Qy,
  midiport: $y,
  miditouch: fb,
  minutes: xy,
  mod: hv,
  mode: bg,
  morph: I9,
  mouseX: KD,
  mouseY: zD,
  mousex: HD,
  mousey: WD,
  mtranspose: Hm,
  mul: cv,
  n: mh,
  nanFallback: Gl,
  ne: Dv,
  net: xv,
  never: Xx,
  noise: J1,
  note: yh,
  noteToMidi: hn,
  nothing: Zt,
  nrpnn: ib,
  nrpv: ub,
  nudge: Um,
  numeralArgs: Ht,
  objectMap: Tl,
  oct: qm,
  octave: Jm,
  octaveR: jm,
  octaves: yg,
  octer: sy,
  octersub: iy,
  octersubsub: uy,
  off: A5,
  offset: gg,
  often: Bx,
  open: Ix,
  or: Ev,
  orbit: Qm,
  oschost: db,
  oscport: mb,
  outerBind: ev,
  outside: $v,
  overgain: ng,
  overshape: rg,
  pace: h0,
  pairs: Ll,
  palindrome: F5,
  pan: sg,
  panchor: Lm,
  panorient: ag,
  panspan: ig,
  pansplay: ug,
  panwidth: og,
  parray: Lo,
  parseFractional: Xl,
  parseNumeral: yo,
  partials: J9,
  patt: Fm,
  pattack: xm,
  pcurve: Xm,
  pdec: wm,
  pdecay: Em,
  penv: _m,
  per: Ub,
  perCycle: Tx,
  perlin: Mx,
  perx: Nx,
  ph: Bd,
  phasdp: Rd,
  phaser: Gd,
  phasercenter: Xd,
  phaserdepth: Vd,
  phaserrate: Sd,
  phasersweep: kd,
  phases: q9,
  phc: Ld,
  phd: Zd,
  phs: _d,
  pick: kb,
  pickF: yD,
  pickOut: MD,
  pickReset: vD,
  pickRestart: AD,
  pickSqueeze: FD,
  pickmod: _b,
  pickmodF: bD,
  pickmodOut: CD,
  pickmodReset: DD,
  pickmodRestart: PD,
  pickmodSqueeze: wD,
  pipe: _l,
  pitchJump: Ry,
  pitchJumpTime: Ty,
  ply: Ov,
  plyForEach: z5,
  plyWith: W5,
  pm: KP,
  polyBind: rv,
  polyTouch: pb,
  polymeter: bi,
  polyrhythm: zP,
  postgain: Ph,
  pow: fv,
  pr: HP,
  prel: km,
  prelease: Gm,
  press: x5,
  pressBy: D5,
  progNum: ob,
  psus: Bm,
  psustain: Sm,
  pure: We,
  pw: Fd,
  pwrate: Ed,
  pwsweep: wd,
  rand: Et,
  rand2: ox,
  randL: rx,
  randcat: px,
  randrun: zb,
  range: Lv,
  range2: Zv,
  rangex: Vv,
  rarely: Gx,
  ratio: Rv,
  rdim: vg,
  real: py,
  ref: R9,
  register: L,
  registerControl: x,
  registerMultiControl: yn,
  reify: H,
  rel: Yp,
  release: Kp,
  removeUndefineds: fr,
  repeatCycles: O5,
  repl: GD,
  replicate: p9,
  reset_state: Bb,
  reset_timelines: Gb,
  resonance: sm,
  rev: o0,
  revv: v5,
  rfade: xg,
  rib: o9,
  ribbon: u9,
  ring: oy,
  ringdf: cy,
  ringf: ay,
  rlp: Ag,
  room: Mg,
  roomdim: Pg,
  roomfade: Dg,
  roomlp: Cg,
  roomsize: Bg,
  rotate: go,
  round: Sv,
  rsize: _g,
  run: Nb,
  s: E0,
  s_add: P9,
  s_alt: b9,
  s_cat: y9,
  s_contract: F9,
  s_expand: D9,
  s_extend: x9,
  s_polymeter: M9,
  s_sub: v9,
  s_taper: C9,
  s_taperlist: A9,
  s_tour: E9,
  s_zip: w9,
  saw: Fs,
  saw2: No,
  scram: by,
  scramble: ix,
  scrub: yb,
  seconds: Fy,
  seed: ux,
  seg: m5,
  segment: d5,
  semitone: lg,
  seq: i0,
  seqPLoop: OP,
  sequence: Nt,
  sequenceP: n0,
  set: sv,
  setClockTime: ii,
  setCpsFunc: Jl,
  setDefaultJoin: WP,
  setIsStarted: $l,
  setPattern: ql,
  setScheduleFunc: Ql,
  setStringParser: e0,
  setTime: si,
  shape: Xg,
  shrink: C0,
  shrinklist: M0,
  shuffle: sx,
  signal: yt,
  silence: Ve,
  sine: Lb,
  sine2: Wo,
  sinefold: j9,
  size: Gg,
  slice: D0,
  slide: cg,
  slow: Jv,
  slowChunk: J5,
  slowcat: Xn,
  slowcatPrime: Bo,
  slowchunk: U5,
  smear: yy,
  soft: W9,
  sol2note: MP,
  someCycles: Sx,
  someCyclesBy: wx,
  sometimes: Ex,
  sometimesBy: Fx,
  songPtr: Ey,
  sound: w0,
  source: ph,
  sparsity: qv,
  speak: Hx,
  speed: Vo,
  splice: X9,
  splitAt: Mo,
  spread: Mm,
  square: Vb,
  square2: LD,
  squeeze: SD,
  squeezeBind: tv,
  squiz: Yg,
  src: dh,
  stack: Qe,
  stackBy: s0,
  stackCenter: wo,
  stackCentre: So,
  stackLeft: Fo,
  stackRepeat: r0,
  stackRight: Eo,
  steady: kD,
  stepBind: nv,
  stepalt: p0,
  stepcat: kt,
  steps: S9,
  stepsPerOctave: Om,
  stretch: Hg,
  striate: G9,
  stringifyValues: Co,
  struct: UP,
  strudelScope: Po,
  stut: I5,
  stutWith: R5,
  stutwith: T5,
  sub: av,
  superimpose: JP,
  sus: Hp,
  sustain: zp,
  sustainpedal: qg,
  swing: y5,
  swingBy: g5,
  sysex: ab,
  sysexdata: lb,
  sysexid: cb,
  sz: kg,
  take: d0,
  time: ID,
  timeCat: _o,
  timecat: g9,
  timeline: mD,
  toBipolar: _v,
  tokenizeNote: ho,
  tour: A0,
  transient: Ab,
  trem: cd,
  tremolo: ad,
  tremolodepth: hd,
  tremolophase: pd,
  tremoloshape: dd,
  tremoloskew: fd,
  tremolosync: ld,
  tri: ZD,
  tri2: RD,
  triode: ty,
  tsdelay: fy,
  uid: wy,
  undegrade: xx,
  undegradeBy: Dx,
  unicodeToBase64: Zl,
  uniq: CP,
  uniqsort: AP,
  uniqsortr: Vl,
  unison: bm,
  unit: Kg,
  useRNG: ex,
  v: U1,
  val: Sy,
  valueToMidi: sP,
  vel: Ch,
  velocity: Mh,
  vib: O1,
  vibmod: q1,
  vibrato: j1,
  vmod: Q1,
  voice: hg,
  vowel: Og,
  warp: Y0,
  warpatt: U0,
  warpattack: j0,
  warpdc: ih,
  warpdec: q0,
  warpdecay: J0,
  warpdepth: rh,
  warpenv: hh,
  warpmode: oh,
  warprate: nh,
  warprel: th,
  warprelease: eh,
  warpshape: sh,
  warpskew: uh,
  warpsus: $0,
  warpsustain: Q0,
  warpsync: fh,
  waveloss: jg,
  wavetablePhaseRand: lh,
  wavetablePosition: B0,
  wavetableWarp: O0,
  wavetableWarpMode: ah,
  wchoose: mx,
  wchooseCycles: jb,
  when: C5,
  whenKey: Vx,
  withSeed: Kb,
  withValue: qP,
  within: f9,
  worklet: $9,
  wrandcat: gx,
  wt: S0,
  wtatt: _0,
  wtattack: k0,
  wtdc: H0,
  wtdec: L0,
  wtdecay: X0,
  wtdepth: W0,
  wtenv: G0,
  wtphaserand: ch,
  wtrate: N0,
  wtrel: T0,
  wtrelease: R0,
  wtshape: z0,
  wtskew: K0,
  wtsus: Z0,
  wtsustain: V0,
  wtsync: I0,
  xfade: x0,
  xsdelay: hy,
  zcrush: Wy,
  zdelay: zy,
  zip: P0,
  zipWith: gi,
  zmod: Iy,
  znoise: Ny,
  zoom: u5,
  zoomArc: o5,
  zoomarc: a5,
  zrand: Ly,
  zzfx: Hy
}, Symbol.toStringTag, { value: "Module" }));
if (typeof DelayNode < "u") {
  class e extends DelayNode {
    constructor(n, r, s, i) {
      return super(n), r = Math.abs(r), this.delayTime.value = s, this.feedbackGain = n.createGain(), this.feedbackGain.gain.value = Math.min(Math.abs(i), 0.995), this.feedback = this.feedbackGain.gain, this.delayGain = n.createGain(), this.delayGain.gain.value = r, this.connect(this.feedbackGain), this.connect(this.delayGain), this.feedbackGain.connect(this), this.connect = (u) => this.delayGain.connect(u), this;
    }
    start(n) {
      this.delayGain.gain.setValueAtTime(this.delayGain.gain.value, n + this.delayTime.value);
    }
  }
  BaseAudioContext.prototype.createFeedbackDelay = function(t, n, r) {
    return new e(this, t, n, r);
  };
}
const gs = /* @__PURE__ */ new Map(), Uo = Symbol("nodePoolKey"), Ox = (e) => !!e[Uo], jx = () => {
  for (const e of gs)
    for (const t of e)
      t instanceof AudioNode && Se(t);
  gs.clear();
}, qb = (e) => e.context?.currentTime ?? 0, Ux = (e) => {
  const t = /* @__PURE__ */ new Set();
  e.parameters?.forEach((s) => t.add(s));
  const n = /* @__PURE__ */ new Set();
  let r = e;
  for (; r && Object.getPrototypeOf(r); ) {
    for (const s of Object.getOwnPropertyNames(r)) {
      if (n.has(s)) continue;
      n.add(s);
      const i = e[s];
      i instanceof AudioParam && t.add(i);
    }
    r = Object.getPrototypeOf(r);
  }
  return t;
}, Jo = (e) => {
  if (e.disconnect(), e instanceof AudioScheduledSourceNode)
    return;
  const t = e[Uo];
  if (t == null) return;
  const n = qb(e);
  Ux(e).forEach((s) => s.cancelScheduledValues(n));
  const r = gs.get(t) ?? [];
  r.push(new WeakRef(e)), gs.set(t, r);
}, Jx = (e) => {
  if (!(e instanceof AudioWorkletNode)) return !0;
  const t = qb(e), n = e?.parameters?.get("end").value ?? 0;
  return t < n + 0.45;
}, Es = (e, t) => {
  const n = gs.get(e) ?? [];
  let r, s = !1;
  for (; n.length; )
    if (r = n.pop()?.deref(), r != null && Jx(r)) {
      s = !0;
      break;
    }
  return s || (r = t()), r[Uo] = e, r;
};
function Qb(e, t, n, r) {
  return t + (e - t) * Math.exp(-n * r);
}
class $b {
  p;
  // smoothed clock offset
  lastTime;
  audioContext;
  constructor(t) {
    this.audioContext = t;
  }
  // delta between audio and performance time in ms
  getOffset() {
    const { contextTime: t, performanceTime: n } = this.audioContext.getOutputTimestamp();
    if (!t || !n)
      return;
    const r = n - t * 1e3, s = n - (this.lastTime ?? n), i = r - this.p;
    return Math.abs(i) > 20 ? (console.log(`[ClockBridge] snap with ${(i / 1e3).toFixed(2)}s deprivation`), this.p = r) : this.p = Qb(this.p ?? r, r, 1e-4, s), this.lastTime = n, this.p;
  }
  getPerformanceTime(t) {
    const n = this.getOffset();
    return t * 1e3 + n;
  }
  getAudioContextTime(t) {
    const n = this.getOffset();
    return (t - n) / 1e3;
  }
}
let En, Wu;
const e2 = () => ys(new AudioContext()), ys = (e) => (jx(), En && En.state !== "closed" && typeof En.close == "function" && En.close(), En = e, Wu = new $b(En), En), Me = () => En || e2();
function qx() {
  return Wu || Me(), Wu;
}
function Qx() {
  return Me().currentTime;
}
let t2 = (e) => console.log(e);
function bs(e, t = "superdough") {
  ot(`[${t}] error: ${e.message}`);
}
const ot = (...e) => t2(...e), n2 = (e) => {
  t2 = e;
};
let nu = {};
function r2(e, t) {
  const n = Me();
  if (nu[e])
    return nu[e];
  const r = 2 * n.sampleRate, s = n.createBuffer(1, r, n.sampleRate), i = s.getChannelData(0);
  let u = 0, o, a, c, l, p, d, g;
  o = a = c = l = p = d = g = 0;
  for (let C = 0; C < r; C++)
    if (e === "white")
      i[C] = Math.random() * 2 - 1;
    else if (e === "brown") {
      let A = Math.random() * 2 - 1;
      i[C] = (u + 0.02 * A) / 1.02, u = i[C];
    } else if (e === "pink") {
      let A = Math.random() * 2 - 1;
      o = 0.99886 * o + A * 0.0555179, a = 0.99332 * a + A * 0.0750759, c = 0.969 * c + A * 0.153852, l = 0.8665 * l + A * 0.3104856, p = 0.55 * p + A * 0.5329522, d = -0.7616 * d - A * 0.016898, i[C] = o + a + c + l + p + d + g + A * 0.5362, i[C] *= 0.11, g = A * 0.115926;
    } else if (e === "crackle") {
      const A = t * 0.01;
      Math.random() < A ? i[C] = Math.random() * 2 - 1 : i[C] = 0;
    }
  return e !== "crackle" && (nu[e] = s), s;
}
function zu(e = "white", t, n = 0.02) {
  const s = Me().createBufferSource();
  return s.buffer = r2(e, n), s.loop = !0, s.start(t), {
    node: s,
    stop: (i) => s.stop(i)
  };
}
function $x(e, t, n) {
  const r = zu("pink", n), s = h2(e, r.node, t);
  return pn(r.node, () => {
    Se(r.node);
  }), {
    node: s.node,
    stop: (i) => r?.stop(i),
    teardown: s.teardown
  };
}
const eF = (e) => {
  if (typeof e != "string")
    return [];
  const [t, n = "", r] = e.match(/^([a-gA-G])([#bsf]*)(-?[0-9]*)$/)?.slice(1) || [];
  return t ? [t, n, r ? Number(r) : void 0] : [];
}, tF = { c: 0, d: 2, e: 4, f: 5, g: 7, a: 9, b: 11 }, nF = { "#": 1, b: -1, s: 1, f: -1 }, rF = (e) => e?.split("").reduce((t, n) => t + nF[n], 0) || 0, Di = (e, t = 3) => {
  const [n, r, s = t] = eF(e);
  if (!n)
    throw new Error('not a note: "' + e + '"');
  const i = tF[n.toLowerCase()], u = rF(r);
  return (Number(s) + 1) * 12 + i + u;
}, s2 = (e) => Math.pow(2, (e - 69) / 12) * 440, fn = (e, t, n) => Math.min(Math.max(e, t), n), sF = (e) => 12 * Math.log(e / 440) / Math.LN2 + 69, iF = (e, t) => {
  if (typeof e != "object")
    throw new Error("valueToMidi: expected object value");
  let { freq: n, note: r } = e;
  return typeof n == "number" ? sF(n) : typeof r == "string" ? Di(r) : typeof r == "number" ? r : t;
};
function Sn(e, t = 0, n) {
  return isNaN(Number(e)) ? (!n && ot(`"${e}" is not a number, falling back to ${t}`, "warning"), t) : e;
}
const i2 = (e, t) => (e % t + t) % t, mc = (e, t) => i2(Math.round(Sn(e, 0)), t);
function gc(e, t) {
  return e / t;
}
function u2(e, t) {
  const { s: n, n: r = 0 } = e;
  let s = iF(e, 36), i = s - 36, u, o = 0;
  if (Array.isArray(t))
    o = mc(r, t.length), u = t[o];
  else {
    const c = (p) => Di(p) - s, l = Object.keys(t).filter((p) => !p.startsWith("_")).reduce(
      (p, d, g) => !p || Math.abs(c(d)) < Math.abs(c(p)) ? d : p,
      null
    );
    i = -c(l), o = mc(r, t[l].length), u = t[l][o];
  }
  const a = `${n}:${o}`;
  return { transpose: i, url: u, index: o, midi: s, label: a };
}
const ru = (e, t) => Object.fromEntries(Object.entries(t).map(([n, r]) => [n, e[r]])), o2 = (e) => {
  try {
    return new URL(".", new URL(e)).href.replace(/\/$/, "");
  } catch {
    return e.split("/").slice(0, -1).join("/");
  }
}, qo = ["pink", "white", "brown", "crackle"];
function Ke(e, t = Me()) {
  const n = t.createGain();
  return n.gain.value = e, n;
}
let Jr, Ks;
function uF() {
  Jr && Ks === Me() || (Ks = Me(), Jr = new ConstantSourceNode(Ks), Jr.offset.value = 1e-7, Jr.connect(Ks.destination), Jr.start());
}
function Ms(e, t, n) {
  const r = Ke(n);
  return e.connect(r), r.connect(t), r;
}
const yc = (e, t, n, r) => r - n === 0 ? 0 : (t - e) / (r - n);
function Gt(e, t, n, r) {
  const s = new AudioWorkletNode(e, t, r);
  return Object.entries(n).forEach(([i, u]) => {
    u !== void 0 && (s.parameters.get(i).value = u);
  }), s;
}
const Lt = (e, t, n, r, s, i, u, o, a, c = "exponential") => {
  t = Sn(t), n = Sn(n), r = Sn(r), s = Sn(s);
  const l = c === "exponential" ? "exponentialRampToValueAtTime" : "linearRampToValueAtTime";
  c === "exponential" && (i = i === 0 ? 1e-3 : i, u = u === 0 ? 1e-3 : u);
  const p = u - i, d = i + r * p, g = a - o, C = (A) => {
    let v;
    return t > A ? v = A * yc(i, u, 0, t) + i : v = (A - t) * yc(u, d, 0, n) + u, c === "exponential" && (v = v || 1e-3), v;
  };
  e.setValueAtTime(i, o), t > g ? e[l](C(g), a) : t + n > g ? (e[l](C(t), o + t), e[l](C(g), a)) : (e[l](C(t), o + t), e[l](C(t + n), o + t + n), e.setValueAtTime(d, a)), e[l](i, a + s);
};
function oF(e) {
  return typeof e == "number" ? e % 5 : { tri: 0, triangle: 0, sine: 1, ramp: 2, saw: 3, square: 4 }[e] ?? 0;
}
function a2(e, t = {}) {
  return Gt(e, "envelope-processor", t);
}
function Zr(e, t = {}) {
  const {
    shape: n = 0,
    begin: r = 0,
    end: s = 0,
    time: i,
    depth: u = 1,
    dcoffset: o = -0.5,
    frequency: a = 1,
    skew: c = 0.5,
    phaseoffset: l = 0,
    curve: p = 1,
    min: d,
    max: g,
    ...C
  } = t, A = {
    begin: r,
    end: s,
    time: i ?? r,
    depth: u,
    dcoffset: o,
    frequency: a,
    skew: c,
    phaseoffset: l,
    curve: p,
    shape: oF(n),
    min: d ?? o * u,
    max: g ?? o * u + u,
    ...C
  };
  return Gt(e, "lfo-processor", A);
}
function c2(e, t, n, r, s, i) {
  const u = Es("compressor", () => new DynamicsCompressorNode(e, {}));
  return Object.entries({
    threshold: t ?? -3,
    ratio: n ?? 10,
    knee: r ?? 10,
    attack: s ?? 5e-3,
    release: i ?? 0.05
  }).forEach(([a, c]) => {
    u[a].value = c;
  }), u;
}
const Vt = (e, t = "linear", n) => {
  const [u, o, a, c] = e;
  if (u == null && o == null && a == null && c == null)
    return n ?? [1e-3, 1e-3, 1, 0.01];
  const l = a ?? (u != null && o == null || u == null && o == null ? 1 : 1e-3);
  return [Math.max(u ?? 0, 1e-3), Math.max(o ?? 0, 1e-3), Math.min(l, 1), Math.max(c ?? 0, 0.01)];
};
function Qo(e, t, n, r, s) {
  let { defaultDepth: i = 1, depth: u, dcoffset: o, ...a } = s;
  u == null && (u = Object.values(a).some((p) => p != null) ? i : 0);
  let c;
  return u && (c = Zr(e, {
    begin: n,
    end: r,
    depth: u,
    dcoffset: o,
    ...a
  }), c.connect(t)), c;
}
function Hu(e, t, n, r, s, i) {
  let { amount: u, offset: o, defaultAmount: a = 1, curve: c = "linear", values: l, holdEnd: p, defaultValues: d } = s;
  u == null && (u = l.some((G) => G != null) ? a : 0);
  const g = o ?? 0, C = u + g;
  if (Math.abs(C - g)) {
    const [k, G, R, w] = Vt(l, c, d);
    Lt(t, k, G, R, w, g, C, n, p, c);
  }
  return Qo(e, t, n, r, i);
}
function l2(e, t, n, r, s, i) {
  let {
    frequency: u,
    anchor: o,
    env: a,
    type: c,
    model: l,
    q: p = 1,
    drive: d = 0.69,
    depth: g,
    depthfrequency: C,
    dcoffset: A = -0.5,
    skew: v,
    shape: k,
    rate: G,
    sync: R
  } = r, w, F;
  l === "ladder" ? (F = Gt(e, "ladder-processor", { frequency: u, q: p, drive: d }), w = F.parameters.get("frequency")) : (F = Es("filter", () => e.createBiquadFilter()), F.type = c, Object.entries({ Q: p, frequency: u }).forEach(([ye, ue]) => {
    F[ye].value = ue;
  }), w = F.frequency);
  const B = [r.attack, r.decay, r.sustain, r.release], [_, X, Y, Z] = Vt(B, "exponential", [5e-3, 0.14, 0, 0.1]);
  if ([...B, a].some((Q) => Q !== void 0)) {
    a = Sn(a, 1, !0), o = Sn(o, 0, !0);
    const Q = Math.abs(a), ye = Q * o;
    let ue = fn(2 ** -ye * u, 0, 2e4), ae = fn(2 ** (Q - ye) * u, 0, 2e4);
    a < 0 && ([ue, ae] = [ae, ue]), Lt(w, _, X, Y, Z, ue, ae, t, n, "exponential");
  }
  R != null && (G = s * R);
  const I = [g, C, v, k, G].some((Q) => Q !== void 0);
  let z;
  if (I) {
    g = g ?? 1;
    const Q = i / s, ue = {
      depth: C ?? (g ?? 1) * u,
      dcoffset: A,
      skew: v,
      shape: k,
      frequency: G ?? s,
      min: -u + 30,
      max: 2e4 - u,
      time: Q,
      curve: 1
    };
    z = Qo(e, w, t, n, ue);
  }
  return { filter: F, lfo: z };
}
let bc = (e) => e < 0.5 ? 1 : 1 - (e - 0.5) / 0.5;
function h2(e, t, n = 0) {
  const r = Me();
  if (!n)
    return e;
  let s = r.createGain(), i = r.createGain();
  e.connect(s), t.connect(i), s.gain.value = bc(n), i.gain.value = bc(1 - n);
  let u = r.createGain();
  return s.connect(u), i.connect(u), {
    node: u,
    teardown: () => {
      Se(s), Se(i), e.disconnect(s), t.disconnect(i);
    }
  };
}
let aF = ["linear", "exponential"];
function Br(e, t, n, r) {
  if ((t.pattack ?? t.pdecay ?? t.psustain ?? t.prelease ?? t.penv) === void 0)
    return;
  const i = Sn(t.penv, 1, !0), u = aF[t.pcurve ?? 0];
  let [o, a, c, l] = Vt(
    [t.pattack, t.pdecay, t.psustain, t.prelease],
    u,
    [0.2, 1e-3, 1, 1e-3]
  ), p = t.panchor ?? c;
  const d = i * 100, g = 0 - d * p, C = d - d * p;
  Lt(e, o, a, c, l, g, C, n, r, u);
}
function Gr(e, t, n) {
  const { vibmod: r = 0.5, vib: s } = t;
  let i;
  if (s > 0) {
    i = Me().createOscillator(), i.frequency.value = s;
    const u = Me().createGain();
    return u.gain.value = r * 100, i.connect(u), u.connect(e), pn(i, () => {
      Se(u), Se(i);
    }), i.start(n), { stop: (o) => i.stop(o), nodes: { vib: [i], vib_gain: [u] } };
  }
}
function cF(e, t, n = Me()) {
  const r = n.currentTime;
  ln(n, e, r, t);
}
function ln(e, t, n, r) {
  const s = new ConstantSourceNode(e), i = Ke(0, e);
  return i.connect(e.destination), s.connect(i), pn(s, () => {
    Se(i), Se(s), t();
  }), s.start(n), s.stop(r), s;
}
const lF = (e, t = "sine") => {
  const n = Me();
  let r;
  return qo.includes(t) ? (r = n.createBufferSource(), r.buffer = r2(t, 2), r.loop = !0) : (r = n.createOscillator(), r.type = t, r.frequency.value = e), r.start(), r;
}, hF = (e, t, n = "sine") => {
  const s = e.value * t;
  return { osc: lF(s, n), freq: s };
};
function Cs(e, t, n) {
  const r = Me(), s = [], i = {}, u = {};
  for (let o = 1; o <= 8; o++)
    for (let a = 0; a <= 8; a++) {
      let c;
      o === a + 1 ? c = `fmi${o === 1 ? "" : o}` : c = `fmi${o}${a}`;
      const l = t[c];
      if (!l) continue;
      let p = [];
      for (let [d, g] of [
        [!0, o],
        // source
        [!1, a]
        // target
      ]) {
        if (g === 0) {
          p.push(e);
          continue;
        }
        if (!i[g]) {
          const F = g === 1 ? "" : g, { osc: B, freq: _ } = hF(e, t[`fmh${F}`] ?? 1, t[`fmwave${F}`] ?? "sine");
          s.push(B);
          const X = [B], Y = ["attack", "decay", "sustain", "release"].map((J) => t[`fm${J}${F}`]);
          let Z = B;
          if (Y.some((J) => J !== void 0)) {
            const J = r.createGain(), [I, z, Q, ye] = Vt(Y), ue = n + t.duration, ae = t[`fmenv${F}`] ?? "exp";
            Lt(
              J.gain,
              I,
              z,
              Q,
              ye,
              0,
              1,
              n,
              ue,
              ae === "exp" ? "exponential" : "linear"
            ), X.push(J), Z = B.connect(J);
          }
          i[g] = { input: B.frequency, output: Z, freq: _, osc: B, toCleanup: X }, u[`fm_${g}`] = [B];
        }
        const { input: C, output: A, freq: v, osc: k, toCleanup: G } = i[g], R = Ke(l), w = Ke(v);
        p.push(d ? A.connect(R).connect(w) : C), g2(k, [...G, R, w]), u[`fm_${g}_gain`] = [R];
      }
      if (!p[1]) {
        ot(
          `[superdough] control ${c} failed to connect FM ${o} to target ${a} due to missing frequency parameter (likely because fm${a} is noise)`,
          "warning"
        );
        continue;
      }
      p[0].connect(p[1]);
    }
  return {
    nodes: u,
    stop: (o) => s.forEach((a) => a?.stop(o))
  };
}
const f2 = (e) => e / (1 + e), fF = (e, t) => (e % t + t) % t, pF = (e, t) => (1 + t) * e / (1 + t * Math.abs(e)), Er = (e, t) => Math.tanh(e * (1 + t)), dF = (e, t) => fn((1 + t) * e, -1, 1), p2 = (e, t) => {
  let n = (1 + 0.5 * t) * e;
  const r = fF(n + 1, 4);
  return 1 - Math.abs(r - 2);
}, mF = (e, t) => Math.sin(Math.PI / 2 * p2(e, t)), gF = (e, t) => {
  const n = f2(Math.log1p(t)), r = (e - n / 3 * e * e * e) / (1 - n / 3);
  return Er(r, t);
}, d2 = (e, t, n = !1) => {
  const r = 1 + 2 * t, i = 0.07 * f2(Math.log1p(t)), u = Er(e + i, 2 * t), o = Er(n ? i : -e + i, 2 * t), a = u - o, c = 1 / Math.cosh(r * i), l = c * c, p = Math.max(1e-8, (n ? 1 : 2) * r * l);
  return Er(a / p, t);
}, yF = (e, t) => d2(e, t, !0), bF = (e, t) => {
  const n = 10 * Math.log1p(t);
  let r = 1, s = e, i, u = 0;
  for (let o = 1; o < 64; o++) {
    if (o < 2) {
      u += o == 0 ? r : s;
      continue;
    }
    i = 2 * e * r - s, s = r, r = i, o % 2 === 0 && (u += Math.min(1.3 * n / o, 2) * i);
  }
  return Er(u, n / 20);
}, $o = {
  scurve: pF,
  soft: Er,
  hard: dF,
  cubic: gF,
  diode: d2,
  asym: yF,
  fold: p2,
  sinefold: mF,
  chebyshev: bF
}, qr = Object.freeze(Object.keys($o)), MF = (e) => {
  let t = e;
  typeof e == "string" && (t = qr.indexOf(e), t === -1 && (ot(`[superdough] Could not find waveshaping algorithm ${e}.
        Available options are ${qr.join(", ")}.
        Defaulting to ${qr[0]}.`), t = 0));
  const n = qr[t % qr.length];
  return $o[n];
}, m2 = (e, t, n) => Gt(Me(), "distort-processor", { distort: e, postgain: t }, { processorOptions: { algorithm: n } }), zn = (e, t = 36) => {
  let { note: n, freq: r, octave: s = 0 } = e;
  return n = n || t, typeof n == "string" && (n = Di(n)), !r && typeof n == "number" && (r = s2(n)), r *= Math.pow(2, s), Number(r);
}, pn = (e, t) => {
  const n = t;
  e.onended = function() {
    n && n(), this.onended = null;
  };
}, Se = (e) => {
  if (e != null) {
    if (!(e instanceof AudioNode))
      throw new Error("releaseAudioNode can only release an AudioNode");
    if (e.disconnect(), e instanceof AudioScheduledSourceNode)
      try {
        e.stop();
      } catch {
        e.start(e.context.currentTime + 5), e.stop();
      }
    e instanceof AudioWorkletNode && e.parameters.get("end")?.setValueAtTime(0, 0);
  }
}, g2 = (e, t) => {
  pn(e, () => t.forEach((n) => Se(n)));
};
var ea = {};
ea.generateReverb = function(e, t) {
  for (var n = e.audioContext || new AudioContext(), r = n.sampleRate, s = e.numChannels || 2, i = e.decayTime * 1.5, u = Math.round(e.decayTime * r), o = Math.round(i * r), a = Math.round((e.fadeInTime || 0) * r), c = Math.pow(1 / 1e3, 1 / u), l = n.createBuffer(s, o, r), p = 0; p < s; p++) {
    for (var d = l.getChannelData(p), g = 0; g < o; g++)
      d[g] = PF() * Math.pow(c, g);
    for (var g = 0; g < a; g++)
      d[g] *= g / a;
  }
  CF(l, e.lpFreqStart || 0, e.lpFreqEnd || 0, e.decayTime, t);
};
ea.generateGraph = function(e, t, n, r, s) {
  var i = document.createElement("canvas");
  i.width = t, i.height = n;
  var u = i.getContext("2d");
  u.fillStyle = "#000", u.fillRect(0, 0, i.width, i.height), u.fillStyle = "#fff";
  for (var o = t / e.length, a = n / (s - r), c = 0; c < e.length; c++)
    u.fillRect(c * o, n - (e[c] - r) * a, 1, 1);
  return i;
};
var CF = function(e, t, n, r, s) {
  if (t == 0) {
    s(e);
    return;
  }
  var i = AF(e), u = new OfflineAudioContext(e.numberOfChannels, i[0].length, e.sampleRate), o = u.createBufferSource();
  o.buffer = e;
  var a = u.createBiquadFilter();
  t = Math.min(t, e.sampleRate / 2), n = Math.min(n, e.sampleRate / 2), a.type = "lowpass", a.Q.value = 1e-4, a.frequency.setValueAtTime(t, 0), a.frequency.linearRampToValueAtTime(n, r), o.connect(a), a.connect(u.destination), o.start(), u.oncomplete = function(c) {
    s(c.renderedBuffer), Se(a), Se(o);
  }, u.startRendering(), window.filterNode = a;
}, AF = function(e) {
  for (var t = [], n = 0; n < e.numberOfChannels; n++)
    t[n] = e.getChannelData(n);
  return t;
}, PF = function() {
  return Math.random() * 2 - 1;
};
typeof AudioContext < "u" && (BaseAudioContext.prototype.adjustLength = function(e, t, n = 1, r = 0) {
  const s = Math.floor(fn(r, 0, 1) * t.length), i = t.sampleRate * e, u = this.createBuffer(t.numberOfChannels, t.length, t.sampleRate);
  for (let o = 0; o < t.numberOfChannels; o++) {
    let a = t.getChannelData(o), c = u.getChannelData(o);
    for (let l = 0; l < i; l++) {
      let p = (s + l * Math.abs(n)) % a.length;
      n < 1 && (p = p * -1), c[l] = a.at(p) || 0;
    }
  }
  return u;
}, BaseAudioContext.prototype.createReverb = function(e, t, n, r, s, i, u) {
  const o = this.createConvolver();
  return o.generate = (a = 2, c = 0.1, l = 15e3, p = 1e3, d, g, C) => {
    o.duration = a, o.fade = c, o.lp = l, o.dim = p, o.ir = d, o.irspeed = g, o.irbegin = C, d ? o.buffer = this.adjustLength(a, d, g, C) : ea.generateReverb(
      {
        audioContext: this,
        numChannels: 2,
        decayTime: a,
        fadeInTime: c,
        lpFreqStart: l,
        lpFreqEnd: p
      },
      (A) => {
        o.buffer = A;
      }
    );
  }, o.generate(e, t, n, r, s, i, u), o;
});
var Mc = {
  a: { freqs: [660, 1120, 2750, 3e3, 3350], gains: [1, 0.5012, 0.0708, 0.0631, 0.0126], qs: [80, 90, 120, 130, 140] },
  e: { freqs: [440, 1800, 2700, 3e3, 3300], gains: [1, 0.1995, 0.1259, 0.1, 0.1], qs: [70, 80, 100, 120, 120] },
  i: { freqs: [270, 1850, 2900, 3350, 3590], gains: [1, 0.0631, 0.0631, 0.0158, 0.0158], qs: [40, 90, 100, 120, 120] },
  o: { freqs: [430, 820, 2700, 3e3, 3300], gains: [1, 0.3162, 0.0501, 0.0794, 0.01995], qs: [40, 80, 100, 120, 120] },
  u: { freqs: [370, 630, 2750, 3e3, 3400], gains: [1, 0.1, 0.0708, 0.0316, 0.01995], qs: [40, 60, 100, 120, 120] },
  ae: { freqs: [650, 1515, 2400, 3e3, 3350], gains: [1, 0.5, 0.1008, 0.0631, 0.0126], qs: [80, 90, 120, 130, 140] },
  aa: { freqs: [560, 900, 2570, 3e3, 3300], gains: [1, 0.5, 0.0708, 0.0631, 0.0126], qs: [80, 90, 120, 130, 140] },
  oe: { freqs: [500, 1430, 2300, 3e3, 3300], gains: [1, 0.2, 0.0708, 0.0316, 0.01995], qs: [40, 60, 100, 120, 120] },
  ue: { freqs: [250, 1750, 2150, 3200, 3300], gains: [1, 0.1, 0.0708, 0.0316, 0.01995], qs: [40, 60, 100, 120, 120] },
  y: { freqs: [400, 1460, 2400, 3e3, 3300], gains: [1, 0.2, 0.0708, 0.0316, 0.02995], qs: [40, 60, 100, 120, 120] },
  uh: { freqs: [600, 1250, 2100, 3100, 3500], gains: [1, 0.3, 0.0608, 0.0316, 0.01995], qs: [40, 70, 100, 120, 130] },
  un: { freqs: [500, 1240, 2280, 3e3, 3500], gains: [1, 0.1, 0.1708, 0.0216, 0.02995], qs: [40, 60, 100, 120, 120] },
  en: { freqs: [600, 1480, 2450, 3200, 3300], gains: [1, 0.15, 0.0708, 0.0316, 0.02995], qs: [40, 60, 100, 120, 120] },
  an: { freqs: [700, 1050, 2500, 3e3, 3300], gains: [1, 0.1, 0.0708, 0.0316, 0.02995], qs: [40, 60, 100, 120, 120] },
  on: { freqs: [500, 1080, 2350, 3e3, 3300], gains: [1, 0.1, 0.0708, 0.0316, 0.02995], qs: [40, 60, 100, 120, 120] },
  get æ() {
    return this.ae;
  },
  get ø() {
    return this.oe;
  },
  get ɑ() {
    return this.aa;
  },
  get å() {
    return this.aa;
  },
  get ö() {
    return this.oe;
  },
  get ü() {
    return this.ue;
  },
  get ı() {
    return this.y;
  }
};
if (typeof GainNode < "u") {
  class e extends GainNode {
    constructor(n, r) {
      if (super(n), !Mc[r])
        throw new Error("vowel: unknown vowel " + r);
      const { gains: s, qs: i, freqs: u } = Mc[r];
      this.makeupGain = n.createGain(), this.filters = [], this.gains = [];
      for (let o = 0; o < 5; o++) {
        const a = n.createGain();
        a.gain.value = s[o];
        const c = n.createBiquadFilter();
        c.type = "bandpass", c.Q.value = i[o], c.frequency.value = u[o], super.connect(c), c.connect(a), this.filters.push(c), a.connect(this.makeupGain), this.gains.push(a);
      }
      return this.makeupGain.gain.value = 8, this;
    }
    connect(n) {
      this.makeupGain.connect(n);
    }
    disconnect() {
      Se(this.makeupGain), this.filters.forEach(Se), this.gains.forEach(Se), super.disconnect(), this.makeupGain = null, this.filters = null, this.gains = null;
    }
  }
  BaseAudioContext.prototype.createVowelFilter = function(t) {
    return new e(this, t);
  };
}
const vF = "data:text/javascript;base64,dmFyIF89ZnVuY3Rpb24oUil7InVzZSBzdHJpY3QiO3ZhciBXZT1PYmplY3QuZGVmaW5lUHJvcGVydHk7dmFyIFllPShSLFcsWCk9PlcgaW4gUj9XZShSLFcse2VudW1lcmFibGU6ITAsY29uZmlndXJhYmxlOiEwLHdyaXRhYmxlOiEwLHZhbHVlOlh9KTpSW1ddPVg7dmFyIER0PShSLFcsWCk9PlllKFIsdHlwZW9mIFchPSJzeW1ib2wiP1crIiI6VyxYKTtjbGFzcyBYIGV4dGVuZHMgQXVkaW9Xb3JrbGV0UHJvY2Vzc29ye2NvbnN0cnVjdG9yKHQpe3N1cGVyKHQpLHRoaXMuc3RhcnRlZD0hMSx0aGlzLm5iSW5wdXRzPXQubnVtYmVyT2ZJbnB1dHMsdGhpcy5uYk91dHB1dHM9dC5udW1iZXJPZk91dHB1dHMsdGhpcy5ibG9ja1NpemU9dC5wcm9jZXNzb3JPcHRpb25zLmJsb2NrU2l6ZSx0aGlzLmhvcFNpemU9MTI4LHRoaXMubmJPdmVybGFwcz10aGlzLmJsb2NrU2l6ZS90aGlzLmhvcFNpemUsdGhpcy5pbnB1dEJ1ZmZlcnM9bmV3IEFycmF5KHRoaXMubmJJbnB1dHMpLHRoaXMuaW5wdXRCdWZmZXJzSGVhZD1uZXcgQXJyYXkodGhpcy5uYklucHV0cyksdGhpcy5pbnB1dEJ1ZmZlcnNUb1NlbmQ9bmV3IEFycmF5KHRoaXMubmJJbnB1dHMpO2ZvcihsZXQgcz0wO3M8dGhpcy5uYklucHV0cztzKyspdGhpcy5hbGxvY2F0ZUlucHV0Q2hhbm5lbHMocywxKTt0aGlzLm91dHB1dEJ1ZmZlcnM9bmV3IEFycmF5KHRoaXMubmJPdXRwdXRzKSx0aGlzLm91dHB1dEJ1ZmZlcnNUb1JldHJpZXZlPW5ldyBBcnJheSh0aGlzLm5iT3V0cHV0cyk7Zm9yKGxldCBzPTA7czx0aGlzLm5iT3V0cHV0cztzKyspdGhpcy5hbGxvY2F0ZU91dHB1dENoYW5uZWxzKHMsMSl9cmVhbGxvY2F0ZUNoYW5uZWxzSWZOZWVkZWQodCxzKXtmb3IobGV0IGU9MDtlPHRoaXMubmJJbnB1dHM7ZSsrKXtsZXQgaT10W2VdLmxlbmd0aDtpIT10aGlzLmlucHV0QnVmZmVyc1tlXS5sZW5ndGgmJnRoaXMuYWxsb2NhdGVJbnB1dENoYW5uZWxzKGUsaSl9Zm9yKGxldCBlPTA7ZTx0aGlzLm5iT3V0cHV0cztlKyspe2xldCBpPXNbZV0ubGVuZ3RoO2khPXRoaXMub3V0cHV0QnVmZmVyc1tlXS5sZW5ndGgmJnRoaXMuYWxsb2NhdGVPdXRwdXRDaGFubmVscyhlLGkpfX1hbGxvY2F0ZUlucHV0Q2hhbm5lbHModCxzKXt0aGlzLmlucHV0QnVmZmVyc1t0XT1uZXcgQXJyYXkocyk7Zm9yKGxldCBlPTA7ZTxzO2UrKyl0aGlzLmlucHV0QnVmZmVyc1t0XVtlXT1uZXcgRmxvYXQzMkFycmF5KHRoaXMuYmxvY2tTaXplKzEyOCksdGhpcy5pbnB1dEJ1ZmZlcnNbdF1bZV0uZmlsbCgwKTt0aGlzLmlucHV0QnVmZmVyc0hlYWRbdF09bmV3IEFycmF5KHMpLHRoaXMuaW5wdXRCdWZmZXJzVG9TZW5kW3RdPW5ldyBBcnJheShzKTtmb3IobGV0IGU9MDtlPHM7ZSsrKXRoaXMuaW5wdXRCdWZmZXJzSGVhZFt0XVtlXT10aGlzLmlucHV0QnVmZmVyc1t0XVtlXS5zdWJhcnJheSgwLHRoaXMuYmxvY2tTaXplKSx0aGlzLmlucHV0QnVmZmVyc1RvU2VuZFt0XVtlXT1uZXcgRmxvYXQzMkFycmF5KHRoaXMuYmxvY2tTaXplKX1hbGxvY2F0ZU91dHB1dENoYW5uZWxzKHQscyl7dGhpcy5vdXRwdXRCdWZmZXJzW3RdPW5ldyBBcnJheShzKTtmb3IobGV0IGU9MDtlPHM7ZSsrKXRoaXMub3V0cHV0QnVmZmVyc1t0XVtlXT1uZXcgRmxvYXQzMkFycmF5KHRoaXMuYmxvY2tTaXplKSx0aGlzLm91dHB1dEJ1ZmZlcnNbdF1bZV0uZmlsbCgwKTt0aGlzLm91dHB1dEJ1ZmZlcnNUb1JldHJpZXZlW3RdPW5ldyBBcnJheShzKTtmb3IobGV0IGU9MDtlPHM7ZSsrKXRoaXMub3V0cHV0QnVmZmVyc1RvUmV0cmlldmVbdF1bZV09bmV3IEZsb2F0MzJBcnJheSh0aGlzLmJsb2NrU2l6ZSksdGhpcy5vdXRwdXRCdWZmZXJzVG9SZXRyaWV2ZVt0XVtlXS5maWxsKDApfXJlYWRJbnB1dHModCl7aWYodFswXS5sZW5ndGgmJnRbMF1bMF0ubGVuZ3RoPT0wKXtmb3IobGV0IHM9MDtzPHRoaXMubmJJbnB1dHM7cysrKWZvcihsZXQgZT0wO2U8dGhpcy5pbnB1dEJ1ZmZlcnNbc10ubGVuZ3RoO2UrKyl0aGlzLmlucHV0QnVmZmVyc1tzXVtlXS5maWxsKDAsdGhpcy5ibG9ja1NpemUpO3JldHVybn1mb3IobGV0IHM9MDtzPHRoaXMubmJJbnB1dHM7cysrKWZvcihsZXQgZT0wO2U8dGhpcy5pbnB1dEJ1ZmZlcnNbc10ubGVuZ3RoO2UrKyl7bGV0IGk9dFtzXVtlXTt0aGlzLmlucHV0QnVmZmVyc1tzXVtlXS5zZXQoaSx0aGlzLmJsb2NrU2l6ZSl9fXdyaXRlT3V0cHV0cyh0KXtmb3IobGV0IHM9MDtzPHRoaXMubmJJbnB1dHM7cysrKWZvcihsZXQgZT0wO2U8dGhpcy5pbnB1dEJ1ZmZlcnNbc10ubGVuZ3RoO2UrKyl7bGV0IGk9dGhpcy5vdXRwdXRCdWZmZXJzW3NdW2VdLnN1YmFycmF5KDAsMTI4KTt0W3NdW2VdLnNldChpKX19c2hpZnRJbnB1dEJ1ZmZlcnMoKXtmb3IobGV0IHQ9MDt0PHRoaXMubmJJbnB1dHM7dCsrKWZvcihsZXQgcz0wO3M8dGhpcy5pbnB1dEJ1ZmZlcnNbdF0ubGVuZ3RoO3MrKyl0aGlzLmlucHV0QnVmZmVyc1t0XVtzXS5jb3B5V2l0aGluKDAsMTI4KX1zaGlmdE91dHB1dEJ1ZmZlcnMoKXtmb3IobGV0IHQ9MDt0PHRoaXMubmJPdXRwdXRzO3QrKylmb3IobGV0IHM9MDtzPHRoaXMub3V0cHV0QnVmZmVyc1t0XS5sZW5ndGg7cysrKXRoaXMub3V0cHV0QnVmZmVyc1t0XVtzXS5jb3B5V2l0aGluKDAsMTI4KSx0aGlzLm91dHB1dEJ1ZmZlcnNbdF1bc10uc3ViYXJyYXkodGhpcy5ibG9ja1NpemUtMTI4KS5maWxsKDApfXByZXBhcmVJbnB1dEJ1ZmZlcnNUb1NlbmQoKXtmb3IobGV0IHQ9MDt0PHRoaXMubmJJbnB1dHM7dCsrKWZvcihsZXQgcz0wO3M8dGhpcy5pbnB1dEJ1ZmZlcnNbdF0ubGVuZ3RoO3MrKyl0aGlzLmlucHV0QnVmZmVyc1RvU2VuZFt0XVtzXS5zZXQodGhpcy5pbnB1dEJ1ZmZlcnNIZWFkW3RdW3NdKX1oYW5kbGVPdXRwdXRCdWZmZXJzVG9SZXRyaWV2ZSgpe2ZvcihsZXQgdD0wO3Q8dGhpcy5uYk91dHB1dHM7dCsrKWZvcihsZXQgcz0wO3M8dGhpcy5vdXRwdXRCdWZmZXJzW3RdLmxlbmd0aDtzKyspZm9yKGxldCBlPTA7ZTx0aGlzLmJsb2NrU2l6ZTtlKyspdGhpcy5vdXRwdXRCdWZmZXJzW3RdW3NdW2VdKz10aGlzLm91dHB1dEJ1ZmZlcnNUb1JldHJpZXZlW3RdW3NdW2VdL3RoaXMubmJPdmVybGFwc31wcm9jZXNzKHQscyxlKXtjb25zdCBuPXRbMF1bMF0hPT12b2lkIDA7cmV0dXJuIHRoaXMuc3RhcnRlZCYmIW4/ITE6KHRoaXMuc3RhcnRlZD1uLHRoaXMucmVhbGxvY2F0ZUNoYW5uZWxzSWZOZWVkZWQodCxzKSx0aGlzLnJlYWRJbnB1dHModCksdGhpcy5zaGlmdElucHV0QnVmZmVycygpLHRoaXMucHJlcGFyZUlucHV0QnVmZmVyc1RvU2VuZCgpLHRoaXMucHJvY2Vzc09MQSh0aGlzLmlucHV0QnVmZmVyc1RvU2VuZCx0aGlzLm91dHB1dEJ1ZmZlcnNUb1JldHJpZXZlLGUpLHRoaXMuaGFuZGxlT3V0cHV0QnVmZmVyc1RvUmV0cmlldmUoKSx0aGlzLndyaXRlT3V0cHV0cyhzKSx0aGlzLnNoaWZ0T3V0cHV0QnVmZmVycygpLCEwKX1wcm9jZXNzT0xBKHQscyxlKXtjb25zb2xlLmFzc2VydCghMSwiTm90IG92ZXJyaWRlbiIpfX1jbGFzcyBRdHtjb25zdHJ1Y3Rvcih0KXtpZih0aGlzLnNpemU9dHwwLHRoaXMuc2l6ZTw9MXx8dGhpcy5zaXplJnRoaXMuc2l6ZS0xKXRocm93IG5ldyBFcnJvcigiRkZUIHNpemUgbXVzdCBiZSBhIHBvd2VyIG9mIHR3byBhbmQgYmlnZ2VyIHRoYW4gMSIpO3RoaXMuX2NzaXplPXQ8PDE7Zm9yKHZhciBzPW5ldyBBcnJheSh0aGlzLnNpemUqMiksZT0wO2U8cy5sZW5ndGg7ZSs9Mil7Y29uc3QgaD1NYXRoLlBJKmUvdGhpcy5zaXplO3NbZV09TWF0aC5jb3MoaCksc1tlKzFdPS1NYXRoLnNpbihoKX10aGlzLnRhYmxlPXM7Zm9yKHZhciBpPTAsbj0xO3RoaXMuc2l6ZT5uO248PD0xKWkrKzt0aGlzLl93aWR0aD1pJTI9PT0wP2ktMTppLHRoaXMuX2JpdHJldj1uZXcgQXJyYXkoMTw8dGhpcy5fd2lkdGgpO2Zvcih2YXIgYT0wO2E8dGhpcy5fYml0cmV2Lmxlbmd0aDthKyspe3RoaXMuX2JpdHJldlthXT0wO2Zvcih2YXIgbz0wO288dGhpcy5fd2lkdGg7bys9Mil7dmFyIGM9dGhpcy5fd2lkdGgtby0yO3RoaXMuX2JpdHJldlthXXw9KGE+Pj5vJjMpPDxjfX10aGlzLl9vdXQ9bnVsbCx0aGlzLl9kYXRhPW51bGwsdGhpcy5faW52PTB9ZnJvbUNvbXBsZXhBcnJheSh0LHMpe2Zvcih2YXIgZT1zfHxuZXcgQXJyYXkodC5sZW5ndGg+Pj4xKSxpPTA7aTx0Lmxlbmd0aDtpKz0yKWVbaT4+PjFdPXRbaV07cmV0dXJuIGV9Y3JlYXRlQ29tcGxleEFycmF5KCl7Y29uc3QgdD1uZXcgQXJyYXkodGhpcy5fY3NpemUpO2Zvcih2YXIgcz0wO3M8dC5sZW5ndGg7cysrKXRbc109MDtyZXR1cm4gdH10b0NvbXBsZXhBcnJheSh0LHMpe2Zvcih2YXIgZT1zfHx0aGlzLmNyZWF0ZUNvbXBsZXhBcnJheSgpLGk9MDtpPGUubGVuZ3RoO2krPTIpZVtpXT10W2k+Pj4xXSxlW2krMV09MDtyZXR1cm4gZX1jb21wbGV0ZVNwZWN0cnVtKHQpe2Zvcih2YXIgcz10aGlzLl9jc2l6ZSxlPXM+Pj4xLGk9MjtpPGU7aSs9Mil0W3MtaV09dFtpXSx0W3MtaSsxXT0tdFtpKzFdfXRyYW5zZm9ybSh0LHMpe2lmKHQ9PT1zKXRocm93IG5ldyBFcnJvcigiSW5wdXQgYW5kIG91dHB1dCBidWZmZXJzIG11c3QgYmUgZGlmZmVyZW50Iik7dGhpcy5fb3V0PXQsdGhpcy5fZGF0YT1zLHRoaXMuX2ludj0wLHRoaXMuX3RyYW5zZm9ybTQoKSx0aGlzLl9vdXQ9bnVsbCx0aGlzLl9kYXRhPW51bGx9cmVhbFRyYW5zZm9ybSh0LHMpe2lmKHQ9PT1zKXRocm93IG5ldyBFcnJvcigiSW5wdXQgYW5kIG91dHB1dCBidWZmZXJzIG11c3QgYmUgZGlmZmVyZW50Iik7dGhpcy5fb3V0PXQsdGhpcy5fZGF0YT1zLHRoaXMuX2ludj0wLHRoaXMuX3JlYWxUcmFuc2Zvcm00KCksdGhpcy5fb3V0PW51bGwsdGhpcy5fZGF0YT1udWxsfWludmVyc2VUcmFuc2Zvcm0odCxzKXtpZih0PT09cyl0aHJvdyBuZXcgRXJyb3IoIklucHV0IGFuZCBvdXRwdXQgYnVmZmVycyBtdXN0IGJlIGRpZmZlcmVudCIpO3RoaXMuX291dD10LHRoaXMuX2RhdGE9cyx0aGlzLl9pbnY9MSx0aGlzLl90cmFuc2Zvcm00KCk7Zm9yKHZhciBlPTA7ZTx0Lmxlbmd0aDtlKyspdFtlXS89dGhpcy5zaXplO3RoaXMuX291dD1udWxsLHRoaXMuX2RhdGE9bnVsbH1fdHJhbnNmb3JtNCgpe3ZhciB0PXRoaXMuX291dCxzPXRoaXMuX2NzaXplLGU9dGhpcy5fd2lkdGgsaT0xPDxlLG49cy9pPDwxLGEsbyxjPXRoaXMuX2JpdHJldjtpZihuPT09NClmb3IoYT0wLG89MDthPHM7YSs9bixvKyspe2NvbnN0IG09Y1tvXTt0aGlzLl9zaW5nbGVUcmFuc2Zvcm0yKGEsbSxpKX1lbHNlIGZvcihhPTAsbz0wO2E8czthKz1uLG8rKyl7Y29uc3QgbT1jW29dO3RoaXMuX3NpbmdsZVRyYW5zZm9ybTQoYSxtLGkpfXZhciBoPXRoaXMuX2ludj8tMToxLGY9dGhpcy50YWJsZTtmb3IoaT4+PTI7aT49MjtpPj49Mil7bj1zL2k8PDE7dmFyIHU9bj4+PjI7Zm9yKGE9MDthPHM7YSs9bilmb3IodmFyIGQ9YSt1LGw9YSxwPTA7bDxkO2wrPTIscCs9aSl7Y29uc3QgbT1sLEk9bSt1LHc9SSt1LHY9dyt1LE09dFttXSxQPXRbbSsxXSxnPXRbSV0sVD10W0krMV0sQT10W3ddLFY9dFt3KzFdLE89dFt2XSxOPXRbdisxXSxDPU0sRj1QLHE9ZltwXSxCPWgqZltwKzFdLEw9ZypxLVQqQixFPWcqQitUKnEsSD1mWzIqcF0saXQ9aCpmWzIqcCsxXSwkPUEqSC1WKml0LFU9QSppdCtWKkgsSz1mWzMqcF0sWj1oKmZbMypwKzFdLGs9TypLLU4qWixmdD1PKlorTipLLGR0PUMrJCxydD1GK1UsbnQ9Qy0kLHB0PUYtVSxtdD1MK2ssYXQ9RStmdCxvdD1oKihMLWspLGd0PWgqKEUtZnQpLHZ0PWR0K210LEF0PXJ0K2F0LE90PWR0LW10LE50PXJ0LWF0LEN0PW50K2d0LEZ0PXB0LW90LEV0PW50LWd0LGt0PXB0K290O3RbbV09dnQsdFttKzFdPUF0LHRbSV09Q3QsdFtJKzFdPUZ0LHRbd109T3QsdFt3KzFdPU50LHRbdl09RXQsdFt2KzFdPWt0fX19X3NpbmdsZVRyYW5zZm9ybTIodCxzLGUpe2NvbnN0IGk9dGhpcy5fb3V0LG49dGhpcy5fZGF0YSxhPW5bc10sbz1uW3MrMV0sYz1uW3MrZV0saD1uW3MrZSsxXSxmPWErYyx1PW8raCxkPWEtYyxsPW8taDtpW3RdPWYsaVt0KzFdPXUsaVt0KzJdPWQsaVt0KzNdPWx9X3NpbmdsZVRyYW5zZm9ybTQodCxzLGUpe2NvbnN0IGk9dGhpcy5fb3V0LG49dGhpcy5fZGF0YSxhPXRoaXMuX2ludj8tMToxLG89ZSoyLGM9ZSozLGg9bltzXSxmPW5bcysxXSx1PW5bcytlXSxkPW5bcytlKzFdLGw9bltzK29dLHA9bltzK28rMV0sbT1uW3MrY10sST1uW3MrYysxXSx3PWgrbCx2PWYrcCxNPWgtbCxQPWYtcCxnPXUrbSxUPWQrSSxBPWEqKHUtbSksVj1hKihkLUkpLE89dytnLE49ditULEM9TStWLEY9UC1BLHE9dy1nLEI9di1ULEw9TS1WLEU9UCtBO2lbdF09TyxpW3QrMV09TixpW3QrMl09QyxpW3QrM109RixpW3QrNF09cSxpW3QrNV09QixpW3QrNl09TCxpW3QrN109RX1fcmVhbFRyYW5zZm9ybTQoKXt2YXIgdD10aGlzLl9vdXQscz10aGlzLl9jc2l6ZSxlPXRoaXMuX3dpZHRoLGk9MTw8ZSxuPXMvaTw8MSxhLG8sYz10aGlzLl9iaXRyZXY7aWYobj09PTQpZm9yKGE9MCxvPTA7YTxzO2ErPW4sbysrKXtjb25zdCBSdD1jW29dO3RoaXMuX3NpbmdsZVJlYWxUcmFuc2Zvcm0yKGEsUnQ+Pj4xLGk+Pj4xKX1lbHNlIGZvcihhPTAsbz0wO2E8czthKz1uLG8rKyl7Y29uc3QgUnQ9Y1tvXTt0aGlzLl9zaW5nbGVSZWFsVHJhbnNmb3JtNChhLFJ0Pj4+MSxpPj4+MSl9dmFyIGg9dGhpcy5faW52Py0xOjEsZj10aGlzLnRhYmxlO2ZvcihpPj49MjtpPj0yO2k+Pj0yKXtuPXMvaTw8MTt2YXIgdT1uPj4+MSxkPXU+Pj4xLGw9ZD4+PjE7Zm9yKGE9MDthPHM7YSs9bilmb3IodmFyIHA9MCxtPTA7cDw9bDtwKz0yLG0rPWkpe3ZhciBJPWErcCx3PUkrZCx2PXcrZCxNPXYrZCxQPXRbSV0sZz10W0krMV0sVD10W3ddLEE9dFt3KzFdLFY9dFt2XSxPPXRbdisxXSxOPXRbTV0sQz10W00rMV0sRj1QLHE9ZyxCPWZbbV0sTD1oKmZbbSsxXSxFPVQqQi1BKkwsSD1UKkwrQSpCLGl0PWZbMiptXSwkPWgqZlsyKm0rMV0sVT1WKml0LU8qJCxLPVYqJCtPKml0LFo9ZlszKm1dLGs9aCpmWzMqbSsxXSxmdD1OKlotQyprLGR0PU4qaytDKloscnQ9RitVLG50PXErSyxwdD1GLVUsbXQ9cS1LLGF0PUUrZnQsb3Q9SCtkdCxndD1oKihFLWZ0KSx2dD1oKihILWR0KSxBdD1ydCthdCxPdD1udCtvdCxOdD1wdCt2dCxDdD1tdC1ndDtpZih0W0ldPUF0LHRbSSsxXT1PdCx0W3ddPU50LHRbdysxXT1DdCxwPT09MCl7dmFyIEZ0PXJ0LWF0LEV0PW50LW90O3Rbdl09RnQsdFt2KzFdPUV0O2NvbnRpbnVlfWlmKHAhPT1sKXt2YXIga3Q9cHQsT2U9LW10LE5lPXJ0LENlPS1udCxGZT0taCp2dCxFZT0taCpndCxrZT0taCpvdCxSZT0taCphdCxEZT1rdCtGZSx6ZT1PZStFZSxxZT1OZStSZSxMZT1DZS1rZSxadD1hK2QtcCxYdD1hK3UtcDt0W1p0XT1EZSx0W1p0KzFdPXplLHRbWHRdPXFlLHRbWHQrMV09TGV9fX19X3NpbmdsZVJlYWxUcmFuc2Zvcm0yKHQscyxlKXtjb25zdCBpPXRoaXMuX291dCxuPXRoaXMuX2RhdGEsYT1uW3NdLG89bltzK2VdLGM9YStvLGg9YS1vO2lbdF09YyxpW3QrMV09MCxpW3QrMl09aCxpW3QrM109MH1fc2luZ2xlUmVhbFRyYW5zZm9ybTQodCxzLGUpe2NvbnN0IGk9dGhpcy5fb3V0LG49dGhpcy5fZGF0YSxhPXRoaXMuX2ludj8tMToxLG89ZSoyLGM9ZSozLGg9bltzXSxmPW5bcytlXSx1PW5bcytvXSxkPW5bcytjXSxsPWgrdSxwPWgtdSxtPWYrZCxJPWEqKGYtZCksdz1sK20sdj1wLE09LUksUD1sLW0sZz1wLFQ9STtpW3RdPXcsaVt0KzFdPTAsaVt0KzJdPXYsaVt0KzNdPU0saVt0KzRdPVAsaVt0KzVdPTAsaVt0KzZdPWcsaVt0KzddPVR9fWxldCB0cz1yPT5jb25zb2xlLmxvZyhyKTtjb25zdCBzcz0oLi4ucik9PnRzKC4uLnIpLGVzPShyLHQscyk9Pk1hdGgubWluKE1hdGgubWF4KHIsdCkscyksenQ9cj0+ci8oMStyKSxpcz0ocix0KT0+KHIldCt0KSV0LHJzPShyLHQpPT4oMSt0KSpyLygxK3QqTWF0aC5hYnMocikpLEo9KHIsdCk9Pk1hdGgudGFuaChyKigxK3QpKSxucz0ocix0KT0+ZXMoKDErdCkqciwtMSwxKSxxdD0ocix0KT0+e2xldCBzPSgxKy41KnQpKnI7Y29uc3QgZT1pcyhzKzEsNCk7cmV0dXJuIDEtTWF0aC5hYnMoZS0yKX0sYXM9KHIsdCk9Pk1hdGguc2luKE1hdGguUEkvMipxdChyLHQpKSxvcz0ocix0KT0+e2NvbnN0IHM9enQoTWF0aC5sb2cxcCh0KSksZT0oci1zLzMqcipyKnIpLygxLXMvMyk7cmV0dXJuIEooZSx0KX0sTHQ9KHIsdCxzPSExKT0+e2NvbnN0IGU9MSsyKnQsbj0uMDcqenQoTWF0aC5sb2cxcCh0KSksYT1KKHIrbiwyKnQpLG89SihzP246LXIrbiwyKnQpLGM9YS1vLGg9MS9NYXRoLmNvc2goZSpuKSxmPWgqaCx1PU1hdGgubWF4KDFlLTgsKHM/MToyKSplKmYpO3JldHVybiBKKGMvdSx0KX0sV3Q9e3NjdXJ2ZTpycyxzb2Z0OkosaGFyZDpucyxjdWJpYzpvcyxkaW9kZTpMdCxhc3ltOihyLHQpPT5MdChyLHQsITApLGZvbGQ6cXQsc2luZWZvbGQ6YXMsY2hlYnlzaGV2OihyLHQpPT57Y29uc3Qgcz0xMCpNYXRoLmxvZzFwKHQpO2xldCBlPTEsaT1yLG4sYT0wO2ZvcihsZXQgbz0xO288NjQ7bysrKXtpZihvPDIpe2ErPW89PTA/ZTppO2NvbnRpbnVlfW49MipyKmUtaSxpPWUsZT1uLG8lMj09PTAmJihhKz1NYXRoLm1pbigxLjMqcy9vLDIpKm4pfXJldHVybiBKKGEscy8yMCl9fSxodD1PYmplY3QuZnJlZXplKE9iamVjdC5rZXlzKFd0KSksaHM9cj0+e2xldCB0PXI7dHlwZW9mIHI9PSJzdHJpbmciJiYodD1odC5pbmRleE9mKHIpLHQ9PT0tMSYmKHNzKGBbc3VwZXJkb3VnaF0gQ291bGQgbm90IGZpbmQgd2F2ZXNoYXBpbmcgYWxnb3JpdGhtICR7cn0uCiAgICAgICAgQXZhaWxhYmxlIG9wdGlvbnMgYXJlICR7aHQuam9pbigiLCAiKX0uCiAgICAgICAgRGVmYXVsdGluZyB0byAke2h0WzBdfS5gKSx0PTApKTtjb25zdCBzPWh0W3QlaHQubGVuZ3RoXTtyZXR1cm4gV3Rbc119O2Z1bmN0aW9uIGN0KHIsdCl7aWYodHx8KHQ9ImFzc2VydGlvbiBmYWlsZWQiKSwhcil0aHJvdyBuZXcgRXJyb3IodCl9ZnVuY3Rpb24gY3Mocix0LHMpe3JldHVybiByPD0wP3Q6cj49MT9zOnQrcioocy10KX1mdW5jdGlvbiB1cyhyLHQscyl7cmV0dXJuIHI8PXQ/MDpyPj1zPzE6cz09PXQ/MDooci10KS8ocy10KX1mdW5jdGlvbiBscyhyLHQpe3JldHVybiByPHQ/KHIvPXQscityLXIqci0xKTpyPjEtdD8ocj0oci0xKS90LHIqcityK3IrMSk6MH1mdW5jdGlvbiBmcyhyKXtyZXR1cm4gTWF0aC5mbG9vcihyKT09PXJ9ZnVuY3Rpb24gZHMocil7cmV0dXJuIGZzKHIpJiZyPjB9ZnVuY3Rpb24gcHMocix0KXt0PU1hdGgubWluKE1hdGgubWF4KHQsMCksMSksdC09LjAxO3ZhciBzPTIqdC8oMS10KSxlPSgxK3MpKnIvKDErcypNYXRoLmFicyhyKSk7cmV0dXJuIGV9ZnVuY3Rpb24gSXQocix0LHMpe3JldHVybiByPj0xP3M6dCtyKihzLXQpfWZ1bmN0aW9uIFl0KCl7dGhpcy5zdGF0ZT0ib2ZmIix0aGlzLnN0YXJ0VGltZT0wLHRoaXMuc3RhcnRWYWw9MH1ZdC5wcm90b3R5cGUuZXZhbD1mdW5jdGlvbihyLHQscyxlLGksbil7c3dpdGNoKHRoaXMuc3RhdGUpe2Nhc2Uib2ZmIjpyZXR1cm4gdD4wJiYodGhpcy5zdGF0ZT0iYXR0YWNrIix0aGlzLnN0YXJ0VGltZT1yLHRoaXMuc3RhcnRWYWw9MCksMDtjYXNlImF0dGFjayI6e2xldCBhPXItdGhpcy5zdGFydFRpbWU7cmV0dXJuIGE+cz8odGhpcy5zdGF0ZT0iZGVjYXkiLHRoaXMuc3RhcnRUaW1lPXIsMSk6SXQoYS9zLHRoaXMuc3RhcnRWYWwsMSl9Y2FzZSJkZWNheSI6e2xldCBhPXItdGhpcy5zdGFydFRpbWUsbz1JdChhL2UsMSxpKTtyZXR1cm4gdDw9MD8odGhpcy5zdGF0ZT0icmVsZWFzZSIsdGhpcy5zdGFydFRpbWU9cix0aGlzLnN0YXJ0VmFsPW8sbyk6YT5lPyh0aGlzLnN0YXRlPSJzdXN0YWluIix0aGlzLnN0YXJ0VGltZT1yLGkpOm99Y2FzZSJzdXN0YWluIjpyZXR1cm4gdDw9MCYmKHRoaXMuc3RhdGU9InJlbGVhc2UiLHRoaXMuc3RhcnRUaW1lPXIsdGhpcy5zdGFydFZhbD1pKSxpO2Nhc2UicmVsZWFzZSI6e2xldCBhPXItdGhpcy5zdGFydFRpbWU7aWYoYT5uKXJldHVybiB0aGlzLnN0YXRlPSJvZmYiLDA7bGV0IG89SXQoYS9uLHRoaXMuc3RhcnRWYWwsMCk7cmV0dXJuIHQ+MCYmKHRoaXMuc3RhdGU9ImF0dGFjayIsdGhpcy5zdGFydFRpbWU9cix0aGlzLnN0YXJ0VmFsPW8pLG99fXRocm93ImludmFsaWQgZW52ZWxvcGUgc3RhdGUifTtmdW5jdGlvbiB3dCgpe3RoaXMuczA9MCx0aGlzLnMxPTB9d3QucHJvdG90eXBlLmFwcGx5PWZ1bmN0aW9uKHIsdCxzKXtjdCghaXNOYU4ociksIk5hTiB2YWx1ZSBmZWQgaW4gVHdvUG9sZUZpbHRlciIpLHQ9TWF0aC5taW4odCwxKSxzPU1hdGgubWF4KHMsMCk7dmFyIGU9TWF0aC5wb3coLjUsKDEtdCkvLjEyNSksaT1NYXRoLnBvdyguNSwocysuMTI1KS8uMTI1KSxuPTEtaSplLGE9dGhpcy5zMCxvPXRoaXMuczE7cmV0dXJuIGE9biphLWUqbytlKnIsbz1uKm8rZSphLHI9byx0aGlzLnMwPWEsdGhpcy5zMT1vLHJ9O2xldCBtcz1jbGFzcyBKdHtjb25zdHJ1Y3Rvcih0LHMpe3RoaXMuc2FtcGxlUmF0ZT10LHM/dGhpcy5idWZmZXI9cy5zbGljZSgwKToodGhpcy5idWZmZXI9bmV3IEZsb2F0MzJBcnJheSgxMCp0KSx0aGlzLmJ1ZmZlci5maWxsKDApKSx0aGlzLndyaXRlSWR4PTAsdGhpcy5yZWFkSWR4PTB9cmVzZXQoKXt0aGlzLmJ1ZmZlci5maWxsKDApLHRoaXMud3JpdGVJZHg9MCx0aGlzLnJlYWRJZHg9MH1jbG9uZSgpe2NvbnN0IHQ9bmV3IEp0KHRoaXMuc2FtcGxlUmF0ZSx0aGlzLmJ1ZmZlcik7cmV0dXJuIHQud3JpdGVJZHg9dGhpcy53cml0ZUlkeCx0LnJlYWRJZHg9dGhpcy5yZWFkSWR4LHR9d3JpdGUodCxzKXt0aGlzLndyaXRlSWR4PSh0aGlzLndyaXRlSWR4KzEpJXRoaXMuYnVmZmVyLmxlbmd0aCx0aGlzLmJ1ZmZlclt0aGlzLndyaXRlSWR4XT10O2xldCBlPU1hdGgubWluKE1hdGguZmxvb3IodGhpcy5zYW1wbGVSYXRlKnMpLHRoaXMuYnVmZmVyLmxlbmd0aC0xKTt0aGlzLnJlYWRJZHg9dGhpcy53cml0ZUlkeC1lLHRoaXMucmVhZElkeDwwJiYodGhpcy5yZWFkSWR4Kz10aGlzLmJ1ZmZlci5sZW5ndGgpfXJlYWQoKXtyZXR1cm4gdGhpcy5idWZmZXJbdGhpcy5yZWFkSWR4XX19O2NvbnN0IFN0PTEvNDhlMyxfdD0yNCxncz1fdC80O2NsYXNzIHl7Y29uc3RydWN0b3IodCxzLGUsaSl7dGhpcy5ub2RlSWQ9dCx0aGlzLnN0YXRlPXMsdGhpcy5zYW1wbGVSYXRlPWUsdGhpcy5zYW1wbGVUaW1lPTEvZSx0aGlzLnNlbmQ9aX19Y2xhc3MgYnMgZXh0ZW5kcyB5e2NvbnN0cnVjdG9yKHQscyxlLGkpe3N1cGVyKHQscyxlLGkpLHRoaXMuZW52PW5ldyBZdH11cGRhdGUodCxzLGUsaSxuLGEpe3JldHVybiB0aGlzLmVudi5ldmFsKHQscyxlLGksbixhKX19Y2xhc3MgdnMgZXh0ZW5kcyB5e2NvbnN0cnVjdG9yKHQscyxlLGkpe3N1cGVyKHQscyxlLGkpLHRoaXMucGhhc2U9MH11cGRhdGUodCl7bGV0IHM9X3QqdC82MCxlPS41O3JldHVybiB0aGlzLnBoYXNlKz10aGlzLnNhbXBsZVRpbWUqcyx0aGlzLnBoYXNlJTE8ZT8xOi0xfX1jbGFzcyBJcyBleHRlbmRzIHl7Y29uc3RydWN0b3IodCxzLGUsaSl7c3VwZXIodCxzLGUsaSksdGhpcy5pblNnbj0hMCx0aGlzLm91dFNnbj0hMCx0aGlzLmNsb2NrQ250PTB9dXBkYXRlKHQscyl7bGV0IGU9dD4wO3JldHVybiB0aGlzLmluU2duIT1lJiYodGhpcy5jbG9ja0NudCsrLHRoaXMuY2xvY2tDbnQ+PXMmJih0aGlzLmNsb2NrQ250PTAsdGhpcy5vdXRTZ249IXRoaXMub3V0U2duKSksdGhpcy5pblNnbj1lLHRoaXMub3V0U2duPzE6LTF9fWNsYXNzIHdzIGV4dGVuZHMgeXtjb25zdHJ1Y3Rvcih0LHMsZSxpKXtzdXBlcih0LHMsZSxpKSx0aGlzLmluU2duPSExfXVwZGF0ZSh0LHMpe2xldCBlPXM+MDtyZXR1cm4gZSYmdGhpcy5pblNnbiE9ZSYmdGhpcy5zZW5kKHt0eXBlOiJDTE9DS19QVUxTRSIsbm9kZUlkOnRoaXMubm9kZUlkLHRpbWU6dH0pLHRoaXMuaW5TZ249ZSwwfX1jb25zdCBNdD1uZXcgTWFwO2NsYXNzIFNzIGV4dGVuZHMgeXtjb25zdHJ1Y3Rvcih0LHMsZSxpKXtzdXBlcih0LHMsZSxpKTtjb25zdCBuPXMuaW5wdXRzWzJdO24mJk10LmhhcyhuKT90aGlzLmRlbGF5PU10LmdldChuKS5jbG9uZSgpOnRoaXMuZGVsYXk9bmV3IG1zKGUpLG4mJk10LnNldChuLHRoaXMuZGVsYXkpfXVwZGF0ZSh0LHMpe3JldHVybiB0aGlzLmRlbGF5LndyaXRlKHQscyksdGhpcy5kZWxheS5yZWFkKCl9fWNsYXNzIF9zIGV4dGVuZHMgeXtjb25zdHJ1Y3Rvcih0LHMsZSxpKXtzdXBlcih0LHMsZSxpKX11cGRhdGUodCxzKXtyZXR1cm4gcHModCxzKX19Y2xhc3MgTXMgZXh0ZW5kcyB5e2NvbnN0cnVjdG9yKHQscyxlLGkpe3N1cGVyKHQscyxlLGkpLHRoaXMudmFsdWU9MCx0aGlzLnRyaWdTZ249ITF9d3JpdGUodCxzKXshdGhpcy50cmlnU2duJiZzPjAmJih0aGlzLnZhbHVlPXQpLHRoaXMudHJpZ1Nnbj1zPjB9cmVhZCgpe3JldHVybiB0aGlzLnZhbHVlfXVwZGF0ZSh0LHMpe3JldHVybiB0aGlzLndyaXRlKHQscyksdGhpcy5yZWFkKCl9fWNsYXNzIHhze2NvbnN0cnVjdG9yKCl7dGhpcy52YWx1ZT0wfXVwZGF0ZSh0KXtyZXR1cm4gdGhpcy52YWx1ZT10LHRoaXMudmFsdWV9fWNvbnN0IHlzPTM0MDtsZXQgR3Q9MDtjbGFzcyBQc3tjb25zdHJ1Y3Rvcigpe3RoaXMuY2g9R3QsdGhpcy5zdGFydF9zZWVkPXlzKih0aGlzLmNoKzEpPj4+MCx0aGlzLnN0YXRlPXRoaXMuc3RhcnRfc2VlZCx0aGlzLnZhbHVlPTAsdGhpcy5hPTE2NjQ1MjUsdGhpcy5jPTEwMTM5MDQyMjMsdGhpcy5tYXNrPTE2Nzc3MjE1LHRoaXMuc2NhbGU9NTk2MDQ2NDQ3NzUzOTA2M2UtMjMsR3QrK311cGRhdGUodCxzKXtpZighdClyZXR1cm4gdGhpcy52YWx1ZTtzJiYodGhpcy5zdGF0ZT10aGlzLnN0YXJ0X3NlZWQpLHRoaXMuc3RhdGU9dGhpcy5zdGF0ZSp0aGlzLmErdGhpcy5jPj4+MDtjb25zdCBlPSh0aGlzLnN0YXRlJnRoaXMubWFzaykqdGhpcy5zY2FsZTtyZXR1cm4gdGhpcy52YWx1ZT1lKjItMSx0aGlzLnZhbHVlfX1jbGFzcyBUc3tjb25zdHJ1Y3Rvcigpe3RoaXMudmFsdWU9TWF0aC5yYW5kb20oKSoyLTF9dXBkYXRlKHQpe3JldHVybiB0Pyh0aGlzLnZhbHVlPU1hdGgucmFuZG9tKCkqMi0xLHRoaXMudmFsdWUpOnRoaXMudmFsdWV9fWNsYXNzIEJze3VwZGF0ZSh0KXtyZXR1cm4gTWF0aC5yYW5kb20oKTx0KlN0P01hdGgucmFuZG9tKCk6MH19Y2xhc3MgVnN7Y29uc3RydWN0b3IoKXt0aGlzLm91dD0wfXVwZGF0ZSgpe2xldCB0PU1hdGgucmFuZG9tKCkqMi0xO3JldHVybiB0aGlzLm91dD0odGhpcy5vdXQrLjAyKnQpLzEuMDIsdGhpcy5vdXR9fWNsYXNzIEFze2NvbnN0cnVjdG9yKCl7dGhpcy5iMD0wLHRoaXMuYjE9MCx0aGlzLmIyPTAsdGhpcy5iMz0wLHRoaXMuYjQ9MCx0aGlzLmI1PTAsdGhpcy5iNj0wfXVwZGF0ZSgpe2NvbnN0IHQ9TWF0aC5yYW5kb20oKSoyLTE7dGhpcy5iMD0uOTk4ODYqdGhpcy5iMCt0Ki4wNTU1MTc5LHRoaXMuYjE9Ljk5MzMyKnRoaXMuYjErdCouMDc1MDc1OSx0aGlzLmIyPS45NjkqdGhpcy5iMit0Ki4xNTM4NTIsdGhpcy5iMz0uODY2NSp0aGlzLmIzK3QqLjMxMDQ4NTYsdGhpcy5iND0uNTUqdGhpcy5iNCt0Ki41MzI5NTIyLHRoaXMuYjU9LS43NjE2KnRoaXMuYjUtdCouMDE2ODk4O2NvbnN0IHM9dGhpcy5iMCt0aGlzLmIxK3RoaXMuYjIrdGhpcy5iMyt0aGlzLmI0K3RoaXMuYjUrdGhpcy5iNit0Ki41MzYyO3JldHVybiB0aGlzLmI2PXQqLjExNTkyNixzKi4xMX19Y2xhc3MgT3MgZXh0ZW5kcyB5e2NvbnN0cnVjdG9yKHQscyxlLGkpe3N1cGVyKHQscyxlLGkpLHRoaXMucGhhc2U9MX11cGRhdGUodCl7dGhpcy5waGFzZSs9dGhpcy5zYW1wbGVUaW1lKnQ7bGV0IHM9dGhpcy5waGFzZT49MT8xOjA7cmV0dXJuIHRoaXMucGhhc2U9dGhpcy5waGFzZSUxLHN9fWNsYXNzIE5zIGV4dGVuZHMgeXtjb25zdHJ1Y3Rvcih0LHMsZSxpKXtzdXBlcih0LHMsZSxpKSx0aGlzLnBoYXNlPTB9dXBkYXRlKHQscyl7cmV0dXJuIHRoaXMucGhhc2UrPXRoaXMuc2FtcGxlVGltZSp0LHRoaXMucGhhc2UlMTxzPzE6LTF9fWNsYXNzIENzIGV4dGVuZHMgeXtjb25zdHJ1Y3Rvcih0LHMsZSxpKXtzdXBlcih0LHMsZSxpKSx0aGlzLnBoYXNlPTB9dXBkYXRlKHQpe3JldHVybiB0aGlzLnBoYXNlKz10aGlzLnNhbXBsZVRpbWUqdCx0aGlzLnBoYXNlJTEqMi0xfX1jbGFzcyBGc3tjb25zdHJ1Y3Rvcigpe3RoaXMucGhhc2U9TWF0aC5yYW5kb20oKX11cGRhdGUodCl7Y29uc3Qgcz10L3NhbXBsZVJhdGU7bGV0IGU9bHModGhpcy5waGFzZSxzKSxpPTIqdGhpcy5waGFzZS0xLWU7cmV0dXJuIHRoaXMucGhhc2UrPXMsdGhpcy5waGFzZT4xJiYodGhpcy5waGFzZS09MSksaX19Y2xhc3MgRXMgZXh0ZW5kcyB5e2NvbnN0cnVjdG9yKHQscyxlLGkpe3N1cGVyKHQscyxlLGkpLHRoaXMucGhhc2U9MCx0aGlzLnN5bmNTZ249ITF9dXBkYXRlKHQscyxlKXshdGhpcy5zeW5jU2duJiZzPjAmJih0aGlzLnBoYXNlPTApLHRoaXMuc3luY1Nnbj1zPjA7bGV0IGk9KHRoaXMucGhhc2UrZSklMTtyZXR1cm4gdGhpcy5waGFzZSs9dGhpcy5zYW1wbGVUaW1lKnQsTWF0aC5zaW4oaSoyKk1hdGguUEkpfX1jbGFzcyBrc3tkQlRvTGluZWFyKHQpe3JldHVybiBNYXRoLnBvdygxMCx0LzIwKX1saW5lYXJUb0RCKHQpe3JldHVybiAyMCpNYXRoLmxvZzEwKHQpfXVwZGF0ZSh0LHMsZSl7bGV0IGk9dGhpcy5saW5lYXJUb0RCKE1hdGguYWJzKHQpKSxuPTA7cmV0dXJuIGk+cyYmKG49KGktcykqKDEtMS9lKSksdGhpcy5kQlRvTGluZWFyKC1uKX19Y2xhc3MgUnMgZXh0ZW5kcyB5e2NvbnN0cnVjdG9yKHQscyxlLGkpe3N1cGVyKHQscyxlLGkpLHRoaXMucGhhc2U9MH11cGRhdGUodCl7dGhpcy5waGFzZSs9dGhpcy5zYW1wbGVUaW1lKnQ7bGV0IHM9dGhpcy5waGFzZSUxO3JldHVybihzPC41PzIqczoxLTIqKHMtLjUpKSoyLTF9fWNsYXNzIERzIGV4dGVuZHMgeXtjb25zdHJ1Y3Rvcih0LHMsZSxpKXtzdXBlcih0LHMsZSxpKTtjb25zdCBuPWUvMzA7Y3QoZHMobikpLHRoaXMuYnVmZmVyPW5ldyBGbG9hdDMyQXJyYXkobiksdGhpcy53cml0ZVBvcz0wfXVwZGF0ZSh0LHMsZSxpKXtyZXR1cm4gdGhpcy5idWZmZXJbdGhpcy53cml0ZVBvc109dCx0aGlzLndyaXRlUG9zKyssdGhpcy53cml0ZVBvcyV0aGlzLmJ1ZmZlci5sZW5ndGg9PTAmJih0aGlzLndyaXRlUG9zPTAsdGhpcy5zZW5kKHt0eXBlOiJTRU5EX1NBTVBMRVMiLGlkOnMsc2FtcGxlczp0aGlzLmJ1ZmZlcixjaGFubmVsczplLGNoYW5uZWw6aX0pKSx0fX1jbGFzcyB6c3tjb25zdHJ1Y3Rvcigpe3RoaXMubGFnVW5pdD00NDEwLHRoaXMucz0wfXVwZGF0ZSh0LHMpe3JldHVybiBzPXMqdGhpcy5sYWdVbml0LHM8MSYmKHM9MSksdGhpcy5zKz0xL3MqKHQtdGhpcy5zKSx0aGlzLnN9fWNsYXNzIHFze2NvbnN0cnVjdG9yKCl7dGhpcy5sYXN0PTB9dXBkYXRlKHQscyxlKXtjb25zdCBpPXMqU3Qsbj1lKlN0O2xldCBhPXQtdGhpcy5sYXN0O3JldHVybiBhPmk/YT1pOmE8LW4mJihhPS1uKSx0aGlzLmxhc3QrPWEsdGhpcy5sYXN0fX1jbGFzcyBMcyBleHRlbmRzIHl7Y29uc3RydWN0b3IodCxzLGUsaSl7c3VwZXIodCxzLGUsaSksdGhpcy5zPTB9dXBkYXRlKHQscyl7cmV0dXJuIHM9cyoxZTMsczwxJiYocz0xKSx0aGlzLnMrPTEvcyoodC10aGlzLnMpLHRoaXMuc319Y2xhc3MgV3MgZXh0ZW5kcyB5e2NvbnN0cnVjdG9yKHQscyxlLGkpe3N1cGVyKHQscyxlLGkpLHRoaXMuZmlsdGVyPW5ldyB3dH11cGRhdGUodCxzLGUpe3JldHVybiB0aGlzLmZpbHRlci5hcHBseSh0LHMsZSksdGhpcy5maWx0ZXIuczF9fWNsYXNzIFlzIGV4dGVuZHMgeXtjb25zdHJ1Y3Rvcih0LHMsZSxpKXtzdXBlcih0LHMsZSxpKSx0aGlzLmZpbHRlcj1uZXcgd3R9dXBkYXRlKHQscyxlKXtyZXR1cm4gdGhpcy5maWx0ZXIuYXBwbHkodCxzLGUpLHRoaXMuZmlsdGVyLnMwfX1jbGFzcyBHcyBleHRlbmRzIHl7Y29uc3RydWN0b3IodCxzLGUsaSl7c3VwZXIodCxzLGUsaSl9dXBkYXRlKHQscyl7cmV0dXJuIHM8MCYmKHM9MCkscz1zKzEsdD10KnMsNCooTWF0aC5hYnMoLjI1KnQrLjI1LU1hdGgucm91bmQoLjI1KnQrLjI1KSktLjI1KX19Y2xhc3MganMgZXh0ZW5kcyB5e3VwZGF0ZSh0KXtyZXR1cm4gdH19Y2xhc3MgYnQgZXh0ZW5kcyB5e2NvbnN0cnVjdG9yKHQscyxlLGkpe3N1cGVyKHQscyxlLGkpLHRoaXMubm90ZT0wLHRoaXMuZnJlcT0wLHRoaXMudmVsb2NpdHk9MCx0aGlzLmdhdGVTdGF0ZT0ib2ZmIix0aGlzLnR5cGU9Im1pZGlpbiIsdGhpcy5jaGFubmVsPS0xfWlzRnJlZSgpe3JldHVybiB0aGlzLmdhdGVTdGF0ZT09PSJvZmYifW5vdGVPbih0LHMpe3M+MD8odGhpcy5ub3RlPXQsdGhpcy52ZWxvY2l0eT1zLHRoaXMuZnJlcT0yKiooKHQtNjkpLzEyKSo0NDAsdGhpcy5nYXRlU3RhdGU9InByZXRyaWciKTp0aGlzLm5vdGVPZmYoKX1ub3RlT2ZmKCl7dGhpcy5ub3RlPTAsdGhpcy5nYXRlU3RhdGU9Im9mZiJ9Z2V0R2F0ZSgpe3N3aXRjaCh0aGlzLmdhdGVTdGF0ZSl7Y2FzZSJwcmV0cmlnIjpyZXR1cm4gdGhpcy5nYXRlU3RhdGU9Im9uIiwwO2Nhc2Uib24iOnJldHVybiAxO2Nhc2Uib2ZmIjpyZXR1cm4gMDtkZWZhdWx0OmN0KCExKX19Z2V0RnJlcSgpe3N3aXRjaCh0aGlzLmdhdGVTdGF0ZSl7Y2FzZSJwcmV0cmlnIjpyZXR1cm4gdGhpcy5nYXRlU3RhdGU9Im9uIiwwO2Nhc2Uib24iOnJldHVybiB0aGlzLmZyZXE7Y2FzZSJvZmYiOnJldHVybiB0aGlzLmZyZXE7ZGVmYXVsdDpjdCghMSl9fWdldFZlbG9jaXR5KCl7c3dpdGNoKHRoaXMuZ2F0ZVN0YXRlKXtjYXNlInByZXRyaWciOnJldHVybiB0aGlzLmdhdGVTdGF0ZT0ib24iLDA7Y2FzZSJvbiI6cmV0dXJuIHRoaXMudmVsb2NpdHk7Y2FzZSJvZmYiOnJldHVybiB0aGlzLnZlbG9jaXR5O2RlZmF1bHQ6Y3QoITEpfX19Y2xhc3MgSHMgZXh0ZW5kcyBidHtjb25zdHJ1Y3Rvcih0LHMsZSxpKXtzdXBlcih0LHMsZSxpKSx0aGlzLnR5cGU9Im1pZGlnYXRlIn11cGRhdGUodCl7cmV0dXJuIHRoaXMuY2hhbm5lbD10LHRoaXMuZ2V0R2F0ZSgpfX1jbGFzcyBVcyBleHRlbmRzIGJ0e2NvbnN0cnVjdG9yKHQscyxlLGkpe3N1cGVyKHQscyxlLGkpLHRoaXMudHlwZT0ibWlkaWZyZXEifXVwZGF0ZSh0KXtyZXR1cm4gdGhpcy5jaGFubmVsPXQsdGhpcy5nZXRGcmVxKCl9fWNsYXNzICRzIGV4dGVuZHMgYnR7Y29uc3RydWN0b3IodCxzLGUsaSl7c3VwZXIodCxzLGUsaSksdGhpcy50eXBlPSJtaWRpdmVsIn11cGRhdGUodCl7cmV0dXJuIHRoaXMuY2hhbm5lbD10LHRoaXMuZ2V0VmVsb2NpdHkoKX19Y2xhc3MgS3N7Y29uc3RydWN0b3IodCxzLGUsaSl7dGhpcy51cD0hMSx0aGlzLnNlbmQ9aSx0aGlzLnZhbHVlPTAsdGhpcy50eXBlPSJjYyJ9c2V0VmFsdWUodCl7dGhpcy52YWx1ZT10fXVwZGF0ZSh0LHMsZSl7cmV0dXJuIHRoaXMuaWQ9cywhdGhpcy51cCYmdD4wPyh0aGlzLnVwPSEwLHRoaXMuc2VuZCh7dHlwZToiU0lHTkFMX1RSSUdHRVIiLGlkOnMsdGltZTplfSksdGhpcy52YWx1ZSk6KHRoaXMudXA9dD4wLHRoaXMudmFsdWUpfX1jbGFzcyBacyBleHRlbmRzIHl7Y29uc3RydWN0b3IodCxzLGUsaSl7c3VwZXIodCxzLGUsaSksdGhpcy50eXBlPSJjYyIsdGhpcy52YWx1ZT1zLmlucHV0c1sxXT8/MH1zZXRWYWx1ZSh0KXt0aGlzLnZhbHVlPXR9dXBkYXRlKHQpe3JldHVybiB0aGlzLmlkPXQsdGhpcy52YWx1ZX19Y2xhc3MgWHMgZXh0ZW5kcyB5e2NvbnN0cnVjdG9yKHQscyxlLGkpe3N1cGVyKHQscyxlLGkpLHRoaXMudHlwZT0ibWlkaWNjIix0aGlzLnZhbHVlPXMuaW5wdXRzWzJdPz8tMSx0aGlzLmNoYW5uZWw9LTEsdGhpcy5jY251bWJlcj0tMX1zZXRWYWx1ZSh0KXt0aGlzLnZhbHVlPXR9dXBkYXRlKHQscyl7cmV0dXJuIHRoaXMuY2NudW1iZXI9dCx0aGlzLmNoYW5uZWw9cyx0aGlzLnZhbHVlfX1jbGFzcyBKcyBleHRlbmRzIHl7Y29uc3RydWN0b3IodCxzLGUsaSl7c3VwZXIodCxzLGUsaSksdGhpcy5jbG9ja1Nnbj0hMCx0aGlzLnN0ZXA9MCx0aGlzLmZpcnN0PSEwfXVwZGF0ZSh0LC4uLnMpe3JldHVybiF0aGlzLmNsb2NrU2duJiZ0PjA/KHRoaXMuc3RlcD0odGhpcy5zdGVwKzEpJXMubGVuZ3RoLHRoaXMuY2xvY2tTZ249dD4wLDApOih0aGlzLmNsb2NrU2duPXQ+MCxzW3RoaXMuc3RlcF0pfX1jbGFzcyBRcyBleHRlbmRzIHl7dXBkYXRlKHQsLi4ucyl7Y29uc3QgZT10JXMubGVuZ3RoK3MubGVuZ3RoO3JldHVybiBzW01hdGguZmxvb3IoZSklcy5sZW5ndGhdfX1jbGFzcyB0ZXt1cGRhdGUodCxzLGUsaSxuKXtsZXQgYT11cyh0LHMsZSk7cmV0dXJuIGNzKGEsaSxuKX19Y2xhc3Mgc2V7dXBkYXRlKHQscyxlKXtyZXR1cm4gTWF0aC5taW4oTWF0aC5tYXgodCxzKSxlKX19Y2xhc3MgZWV7Y29uc3RydWN0b3IoKXt0aGlzLmhpPSExfXVwZGF0ZSh0KXtyZXR1cm4hdGhpcy5oaSYmdD4wPyh0aGlzLmhpPSEwLDEpOih0aGlzLmhpJiZ0PD0wJiYodGhpcy5oaT0hMSksMCl9fWNsYXNzIGlle2NvbnN0cnVjdG9yKCl7dGhpcy54MT0wLHRoaXMueDI9MCx0aGlzLnkxPTAsdGhpcy55Mj0wLHRoaXMuYTA9MSx0aGlzLmExPTAsdGhpcy5hMj0wLHRoaXMuYjA9MSx0aGlzLmIxPTAsdGhpcy5iMj0wfXVwZGF0ZSh0PTAscz0wLGU9NTAwLGk9MSxuPTEpe2NvbnN0IGE9MipNYXRoLlBJKmUvc2FtcGxlUmF0ZSxvPU1hdGguc2luKGEpO2k9TWF0aC5wb3coMTAsaS8yMCk7Y29uc3QgYz1vLygyKmkpLGg9TWF0aC5jb3MoYSk7aWYocz09PTApdGhpcy5iMT0xLWgsdGhpcy5iMD10aGlzLmIxLzIsdGhpcy5iMj10aGlzLmIwLHRoaXMuYTA9MStjLHRoaXMuYTE9LTIqaCx0aGlzLmEyPTEtYztlbHNlIGlmKHM9PT0xKXRoaXMuYjA9KDEraCkvMix0aGlzLmIxPS0oMStoKSx0aGlzLmIyPXRoaXMuYjAsdGhpcy5hMD0xK2MsdGhpcy5hMT0tMipoLHRoaXMuYTI9MS1jO2Vsc2UgaWYocz09PTIpdGhpcy5iMD1vLzIsdGhpcy5iMT0wLHRoaXMuYjI9LXRoaXMuYjAsdGhpcy5hMD0xK2MsdGhpcy5hMT0tMipoLHRoaXMuYTI9MS1jO2Vsc2UgaWYocz09PTMpdGhpcy5iMD0xLHRoaXMuYjE9LTIqaCx0aGlzLmIyPTEsdGhpcy5hMD0xK2MsdGhpcy5hMT0tMipoLHRoaXMuYTI9MS1jO2Vsc2UgaWYocz09PTQpdGhpcy5iMD0xLWMsdGhpcy5iMT0tMipoLHRoaXMuYjI9MStjLHRoaXMuYTA9MStjLHRoaXMuYTE9LTIqaCx0aGlzLmEyPTEtYztlbHNlIGlmKHM9PT01KXtjb25zdCB1PU1hdGgucG93KDEwLG4vNDApO3RoaXMuYjA9MStjKnUsdGhpcy5iMT0tMipoLHRoaXMuYjI9MS1jKnUsdGhpcy5hMD0xK2MvdSx0aGlzLmExPS0yKmgsdGhpcy5hMj0xLWMvdX1lbHNlIGlmKHM9PT02KXtjb25zdCB1PU1hdGgucG93KDEwLG4vNDApLGQ9MipNYXRoLnNxcnQodSkqYyxsPSh1LTEpKmgscD0odSsxKSpoO3RoaXMuYjA9dSoodSsxLWwrZCksdGhpcy5iMT0yKnUqKHUtMS1wKSx0aGlzLmIyPXUqKHUrMS1sLWQpLHRoaXMuYTA9dSsxK2wrZCx0aGlzLmExPS0yKih1LTErcCksdGhpcy5hMj11KzErbC1kfWVsc2UgaWYocz09PTcpe2NvbnN0IHU9TWF0aC5wb3coMTAsbi80MCksZD0yKk1hdGguc3FydCh1KSpjLGw9KHUtMSkqaCxwPSh1KzEpKmg7dGhpcy5iMD11Kih1KzErbCtkKSx0aGlzLmIxPS0yKnUqKHUtMStwKSx0aGlzLmIyPXUqKHUrMStsLWQpLHRoaXMuYTA9dSsxLWwrZCx0aGlzLmExPTIqKHUtMS1wKSx0aGlzLmEyPXUrMS1sLWR9dGhpcy5iMC89dGhpcy5hMCx0aGlzLmIxLz10aGlzLmEwLHRoaXMuYjIvPXRoaXMuYTAsdGhpcy5hMS89dGhpcy5hMCx0aGlzLmEyLz10aGlzLmEwLHRoaXMuYTA9MTtjb25zdCBmPXRoaXMuYjAqdCt0aGlzLmIxKnRoaXMueDErdGhpcy5iMip0aGlzLngyLXRoaXMuYTEqdGhpcy55MS10aGlzLmEyKnRoaXMueTI7cmV0dXJuIHRoaXMueDI9dGhpcy54MSx0aGlzLngxPXQsdGhpcy55Mj10aGlzLnkxLHRoaXMueTE9ZixmfX1jb25zdCByZT1PYmplY3QuZnJlZXplKE9iamVjdC5kZWZpbmVQcm9wZXJ0eSh7X19wcm90b19fOm51bGwsQURTUk5vZGU6YnMsQXVkaW9JbjpqcyxBdWRpb05vZGU6eSxCUEY6WXMsQmlxdWFkRmlsdGVyOmllLEJyb3duTm9pc2VPc2M6VnMsQ0M6WnMsQ0xPQ0tfUFBROl90LENMT0NLX1BQUzpncyxDbGlwOnNlLENsb2NrOnZzLENsb2NrRGl2OklzLENsb2NrT3V0OndzLERlbGF5OlNzLERpc3RvcnQ6X3MsRHVzdE9zYzpCcyxGaWx0ZXI6V3MsRm9sZDpHcyxIb2xkOk1zLEltcHVsc2VPc2M6T3MsTGFnOnpzLExjZ05vaXNlOlBzLE1pZGlDQzpYcyxNaWRpRnJlcTpVcyxNaWRpR2F0ZTpIcyxNaWRpSW46YnQsTWlkaVZlbDokcyxOb2lzZU9zYzpUcyxPdXRwdXQ6eHMsUGljazpRcyxQaW5rTm9pc2U6QXMsUHVsc2VPc2M6TnMsUmVtYXA6dGUsU2F3T3NjOkZzLFNjb3BlOkRzLFNlcXVlbmNlOkpzLFNpZGVjaGFpbkNvbXByZXNzb3I6a3MsU2lnbmFsOktzLFNpbmVPc2M6RXMsU2xldzpxcyxTbGlkZTpMcyxUcmlPc2M6UnMsVHJpZzplZSxaYXdPc2M6Q3N9LFN5bWJvbC50b1N0cmluZ1RhZyx7dmFsdWU6Ik1vZHVsZSJ9KSksbmU9bmV3IE1hcChPYmplY3QuZW50cmllcyhyZSkpLFk9MTI4LEQ9TWF0aC5QSSx6PTIqRCxHPTEvc2FtcGxlUmF0ZSx4dD1yPT4xLU1hdGguZXhwKC1HL3IpLGp0PXI9Pk1hdGgucG93KDEwLHIvMjApLFM9KHIsdCxzKT0+TWF0aC5taW4oTWF0aC5tYXgocix0KSxzKSx1dD0ocix0LHMpPT5zKih0LXIpK3IsYj0ocix0KT0+clt0XT8/clswXSxRPXI9PnItTWF0aC5mbG9vcihyKSx0dD1yPT5yfDAsc3Q9cj0+dHQocisuNSksYWU9cj0+dHQocisxKSxIdD1yPT5yLXR0KHIpLGo9cj0+e2NvbnN0IHQ9cioqMjtyZXR1cm4gciooMjcrdCkvKDI3KzkqdCl9LFV0PShyLHQpPT57aWYocjwyKXJldHVybiBpPT4wO2NvbnN0IHM9dC8oci0xKSxlPXQqLjU7cmV0dXJuIGk9Pmkqcy1lfSxldD0ocix0KT0+cipNYXRoLnBvdygyLHQvMTIpO2Z1bmN0aW9uIG9lKHIsdCl7dD1NYXRoLm1pbih0LDEtdCk7Y29uc3Qgcz0xL3Q7cmV0dXJuIHI8dD8ocio9cywyKnItcioqMi0xKTpyPjEtdD8ocj0oci0xKSpzLHIqKjIrMipyKzEpOjB9Y29uc3QgeXQ9e3RyaShyLHQ9LjUpe2NvbnN0IHM9MS10O3JldHVybiByPj10PzEvcy1yL3M6ci90fSxzaW5lKHIpe3JldHVybiBNYXRoLnNpbih6KnIpKi41Ky41fSxyYW1wKHIpe3JldHVybiByfSxzYXcocil7cmV0dXJuIDEtcn0sc3F1YXJlKHIsdD0uNSl7cmV0dXJuIHI+PXQ/MDoxfSxjdXN0b20ocix0PVswLDFdKXtjb25zdCBzPXQubGVuZ3RoLTEsZT1NYXRoLmZsb29yKHIqcyksaT0xL3Msbj1TKHRbZV0sMCwxKSxvPVModFtlKzFdLDAsMSksYz1uLGg9MCxmPWk7cmV0dXJuKG8tYykvKGYtaCkqKHItaSplKStufSxzYXdibGVwKHIsdCl7cmV0dXJuIDIqci0xLW9lKHIsdCl9fSxoZT1PYmplY3Qua2V5cyh5dCk7Y2xhc3MgY2UgZXh0ZW5kcyBBdWRpb1dvcmtsZXRQcm9jZXNzb3J7c3RhdGljIGdldCBwYXJhbWV0ZXJEZXNjcmlwdG9ycygpe3JldHVyblt7bmFtZToiYmVnaW4iLGRlZmF1bHRWYWx1ZTowfSx7bmFtZToidGltZSIsZGVmYXVsdFZhbHVlOjB9LHtuYW1lOiJlbmQiLGRlZmF1bHRWYWx1ZTowfSx7bmFtZToiZnJlcXVlbmN5IixkZWZhdWx0VmFsdWU6LjV9LHtuYW1lOiJza2V3IixkZWZhdWx0VmFsdWU6LjV9LHtuYW1lOiJkZXB0aCIsZGVmYXVsdFZhbHVlOjF9LHtuYW1lOiJwaGFzZW9mZnNldCIsZGVmYXVsdFZhbHVlOjB9LHtuYW1lOiJzaGFwZSIsZGVmYXVsdFZhbHVlOjB9LHtuYW1lOiJjdXJ2ZSIsZGVmYXVsdFZhbHVlOjF9LHtuYW1lOiJkY29mZnNldCIsZGVmYXVsdFZhbHVlOjB9LHtuYW1lOiJtaW4iLGRlZmF1bHRWYWx1ZTotMWU5fSx7bmFtZToibWF4IixkZWZhdWx0VmFsdWU6MWU5fV19Y29uc3RydWN0b3IoKXtzdXBlcigpLHRoaXMucGhhc2V9aW5jcmVtZW50UGhhc2UodCl7dGhpcy5waGFzZSs9dCx0aGlzLnBoYXNlPjEmJih0aGlzLnBoYXNlPXRoaXMucGhhc2UtMSl9cHJvY2Vzcyh0LHMsZSl7Y29uc3QgaT1lLmJlZ2luWzBdLG49ZS5lbmRbMF07aWYoY3VycmVudFRpbWU+PW4pcmV0dXJuITE7aWYoY3VycmVudFRpbWU8PWkpcmV0dXJuITA7Y29uc3QgYT1zWzBdLG89ZS5mcmVxdWVuY3lbMF0sYz1lLnRpbWVbMF0saD1lLmRlcHRoWzBdLGY9ZS5za2V3WzBdLHU9ZS5waGFzZW9mZnNldFswXSxkPWUuY3VydmVbMF0sbD1lLmRjb2Zmc2V0WzBdLHA9ZS5taW5bMF0sbT1lLm1heFswXSxJPWhlW2Uuc2hhcGVbMF1dLHc9YVswXS5sZW5ndGg/PzA7dGhpcy5waGFzZT09bnVsbCYmKHRoaXMucGhhc2U9SHQoYypvK3UpKTtjb25zdCB2PW8qRztmb3IobGV0IE09MDtNPHc7TSsrKXtmb3IobGV0IFA9MDtQPGEubGVuZ3RoO1ArKyl7bGV0IGc9KHl0W0ldKHRoaXMucGhhc2UsZikrbCkqaDtnPU1hdGgucG93KGcsZCksYVtQXVtNXT1TKGcscCxtKX10aGlzLmluY3JlbWVudFBoYXNlKHYpfXJldHVybiEwfX1yZWdpc3RlclByb2Nlc3NvcigibGZvLXByb2Nlc3NvciIsY2UpO2NsYXNzIHVlIGV4dGVuZHMgQXVkaW9Xb3JrbGV0UHJvY2Vzc29ye3N0YXRpYyBnZXQgcGFyYW1ldGVyRGVzY3JpcHRvcnMoKXtyZXR1cm5be25hbWU6ImNvYXJzZSIsZGVmYXVsdFZhbHVlOjF9XX1jb25zdHJ1Y3Rvcigpe3N1cGVyKCksdGhpcy5zdGFydGVkPSExfXByb2Nlc3ModCxzLGUpe2NvbnN0IGk9dFswXSxuPXNbMF0sYT1pWzBdIT09dm9pZCAwO2lmKHRoaXMuc3RhcnRlZCYmIWEpcmV0dXJuITE7dGhpcy5zdGFydGVkPWE7bGV0IG89ZS5jb2Fyc2VbMF0/PzA7bz1NYXRoLm1heCgxLG8pO2ZvcihsZXQgYz0wO2M8WTtjKyspZm9yKGxldCBoPTA7aDxpLmxlbmd0aDtoKyspbltoXVtjXT1jJW88MT9pW2hdW2NdOm5baF1bYy0xXTtyZXR1cm4hMH19cmVnaXN0ZXJQcm9jZXNzb3IoImNvYXJzZS1wcm9jZXNzb3IiLHVlKTtjbGFzcyBsZSBleHRlbmRzIEF1ZGlvV29ya2xldFByb2Nlc3NvcntzdGF0aWMgZ2V0IHBhcmFtZXRlckRlc2NyaXB0b3JzKCl7cmV0dXJuW3tuYW1lOiJjcnVzaCIsZGVmYXVsdFZhbHVlOjB9XX1jb25zdHJ1Y3Rvcigpe3N1cGVyKCksdGhpcy5zdGFydGVkPSExfXByb2Nlc3ModCxzLGUpe2NvbnN0IGk9dFswXSxuPXNbMF0sYT1pWzBdIT09dm9pZCAwO2lmKHRoaXMuc3RhcnRlZCYmIWEpcmV0dXJuITE7dGhpcy5zdGFydGVkPWE7bGV0IG89ZS5jcnVzaFswXT8/ODtvPU1hdGgubWF4KDEsbyk7Zm9yKGxldCBjPTA7YzxZO2MrKylmb3IobGV0IGg9MDtoPGkubGVuZ3RoO2grKyl7Y29uc3QgZj1NYXRoLnBvdygyLG8tMSk7bltoXVtjXT1NYXRoLnJvdW5kKGlbaF1bY10qZikvZn1yZXR1cm4hMH19cmVnaXN0ZXJQcm9jZXNzb3IoImNydXNoLXByb2Nlc3NvciIsbGUpO2NsYXNzIGZlIGV4dGVuZHMgQXVkaW9Xb3JrbGV0UHJvY2Vzc29ye3N0YXRpYyBnZXQgcGFyYW1ldGVyRGVzY3JpcHRvcnMoKXtyZXR1cm5be25hbWU6InNoYXBlIixkZWZhdWx0VmFsdWU6MH0se25hbWU6InBvc3RnYWluIixkZWZhdWx0VmFsdWU6MX1dfWNvbnN0cnVjdG9yKCl7c3VwZXIoKSx0aGlzLnN0YXJ0ZWQ9ITF9cHJvY2Vzcyh0LHMsZSl7Y29uc3QgaT10WzBdLG49c1swXSxhPWlbMF0hPT12b2lkIDA7aWYodGhpcy5zdGFydGVkJiYhYSlyZXR1cm4hMTt0aGlzLnN0YXJ0ZWQ9YTtsZXQgbz1lLnNoYXBlWzBdO289bzwxP286Ljk5OTk5OTk5OTYsbz0yKm8vKDEtbyk7Y29uc3QgYz1NYXRoLm1heCguMDAxLE1hdGgubWluKDEsZS5wb3N0Z2FpblswXSkpO2ZvcihsZXQgaD0wO2g8WTtoKyspZm9yKGxldCBmPTA7ZjxpLmxlbmd0aDtmKyspbltmXVtoXT0oMStvKSppW2ZdW2hdLygxK28qTWF0aC5hYnMoaVtmXVtoXSkpKmM7cmV0dXJuITB9fXJlZ2lzdGVyUHJvY2Vzc29yKCJzaGFwZS1wcm9jZXNzb3IiLGZlKTtjbGFzcyAkdHtjb25zdHJ1Y3Rvcigpe0R0KHRoaXMsInMwIiwwKTtEdCh0aGlzLCJzMSIsMCl9dXBkYXRlKHQscyxlPTApe2U9UyhlLDAsMSkscz1TKHMsMCxzYW1wbGVSYXRlLzItMSk7Y29uc3QgaT1TKDIqTWF0aC5zaW4ocypEKkcpLDAsMS4xNCksYT0xLU1hdGgucG93KC41LDgqZSsxKSppO3JldHVybiB0aGlzLnMwPWEqdGhpcy5zMC1pKnRoaXMuczEraSp0LHRoaXMuczE9YSp0aGlzLnMxK2kqdGhpcy5zMCx0aGlzLnMxfX1jbGFzcyBkZSBleHRlbmRzIEF1ZGlvV29ya2xldFByb2Nlc3NvcntzdGF0aWMgZ2V0IHBhcmFtZXRlckRlc2NyaXB0b3JzKCl7cmV0dXJuW3tuYW1lOiJ2YWx1ZSIsZGVmYXVsdFZhbHVlOi41fV19Y29uc3RydWN0b3IoKXtzdXBlcigpLHRoaXMuZmlsdGVycz1bbmV3ICR0LG5ldyAkdF19cHJvY2Vzcyh0LHMsZSl7Y29uc3QgaT10WzBdLG49c1swXSxhPWlbMF0hPT12b2lkIDA7dGhpcy5zdGFydGVkPWE7Y29uc3Qgbz1TKGUudmFsdWVbMF0sMCwxKTtsZXQgYz0ibm9uZSIsaCxmPTE7bz4uNTE/KGM9ImhpcGFzcyIsZj0oby0uNSkqMik6bzwuNDkmJihjPSJsb3Bhc3MiLGY9byoyKSxoPU1hdGgucG93KGYqMTEsNCk7Zm9yKGxldCB1PTA7dTxpLmxlbmd0aDt1KyspZm9yKGxldCBkPTA7ZDxZO2QrKyljPT0ibm9uZSI/blt1XVtkXT1pW3VdW2RdOih0aGlzLmZpbHRlcnNbdV0udXBkYXRlKGlbdV1bZF0saCwuMSksYz09PSJsb3Bhc3MiP25bdV1bZF09dGhpcy5maWx0ZXJzW3VdLnMxOmM9PT0iaGlwYXNzIj9uW3VdW2RdPWlbdV1bZF0tdGhpcy5maWx0ZXJzW3VdLnMxOm5bdV1bZF09aVt1XVtkXSk7cmV0dXJuITB9fXJlZ2lzdGVyUHJvY2Vzc29yKCJkamYtcHJvY2Vzc29yIixkZSk7Y2xhc3MgcGUgZXh0ZW5kcyBBdWRpb1dvcmtsZXRQcm9jZXNzb3J7c3RhdGljIGdldCBwYXJhbWV0ZXJEZXNjcmlwdG9ycygpe3JldHVyblt7bmFtZToiZnJlcXVlbmN5IixkZWZhdWx0VmFsdWU6NTAwfSx7bmFtZToicSIsZGVmYXVsdFZhbHVlOjF9LHtuYW1lOiJkcml2ZSIsZGVmYXVsdFZhbHVlOi42OX1dfWNvbnN0cnVjdG9yKCl7c3VwZXIoKSx0aGlzLnN0YXJ0ZWQ9ITEsdGhpcy5wMD1bMCwwXSx0aGlzLnAxPVswLDBdLHRoaXMucDI9WzAsMF0sdGhpcy5wMz1bMCwwXSx0aGlzLnAzMj1bMCwwXSx0aGlzLnAzMz1bMCwwXSx0aGlzLnAzND1bMCwwXX1wcm9jZXNzKHQscyxlKXtjb25zdCBpPXRbMF0sbj1zWzBdLGE9aVswXSE9PXZvaWQgMDtpZih0aGlzLnN0YXJ0ZWQmJiFhKXJldHVybiExO3RoaXMuc3RhcnRlZD1hO2NvbnN0IG89ZS5xWzBdLGM9UyhNYXRoLmV4cChlLmRyaXZlWzBdKSwuMSwyZTMpO2xldCBoPWUuZnJlcXVlbmN5WzBdO2g9aCp6KkcsaD1oPjE/MTpoO2NvbnN0IGY9TWF0aC5taW4oOCxvKi4xMyk7bGV0IHU9MS9jKk1hdGgubWluKDEuNzUsMStmKTtmb3IobGV0IGQ9MDtkPFk7ZCsrKWZvcihsZXQgbD0wO2w8aS5sZW5ndGg7bCsrKXtjb25zdCBwPXRoaXMucDNbbF0qLjM2MDg5MSt0aGlzLnAzMltsXSouNDE3MjkrdGhpcy5wMzNbbF0qLjE3Nzg5Nit0aGlzLnAzNFtsXSouMDQzOTcyNTt0aGlzLnAzNFtsXT10aGlzLnAzM1tsXSx0aGlzLnAzM1tsXT10aGlzLnAzMltsXSx0aGlzLnAzMltsXT10aGlzLnAzW2xdLHRoaXMucDBbbF0rPShqKGlbbF1bZF0qYy1mKnApLWoodGhpcy5wMFtsXSkpKmgsdGhpcy5wMVtsXSs9KGoodGhpcy5wMFtsXSktaih0aGlzLnAxW2xdKSkqaCx0aGlzLnAyW2xdKz0oaih0aGlzLnAxW2xdKS1qKHRoaXMucDJbbF0pKSpoLHRoaXMucDNbbF0rPShqKHRoaXMucDJbbF0pLWoodGhpcy5wM1tsXSkpKmgsbltsXVtkXT1wKnV9cmV0dXJuITB9fXJlZ2lzdGVyUHJvY2Vzc29yKCJsYWRkZXItcHJvY2Vzc29yIixwZSk7Y2xhc3MgbWUgZXh0ZW5kcyBBdWRpb1dvcmtsZXRQcm9jZXNzb3J7c3RhdGljIGdldCBwYXJhbWV0ZXJEZXNjcmlwdG9ycygpe3JldHVyblt7bmFtZToiZGlzdG9ydCIsZGVmYXVsdFZhbHVlOjB9LHtuYW1lOiJwb3N0Z2FpbiIsZGVmYXVsdFZhbHVlOjF9XX1jb25zdHJ1Y3Rvcih7cHJvY2Vzc29yT3B0aW9uczp0fSl7c3VwZXIoKSx0aGlzLnN0YXJ0ZWQ9ITEsdGhpcy5hbGdvcml0aG09aHModC5hbGdvcml0aG0pfXByb2Nlc3ModCxzLGUpe2NvbnN0IGk9dFswXSxuPXNbMF0sYT1pWzBdIT09dm9pZCAwO2lmKHRoaXMuc3RhcnRlZCYmIWEpcmV0dXJuITE7dGhpcy5zdGFydGVkPWE7Zm9yKGxldCBvPTA7bzxZO28rKyl7Y29uc3QgYz1TKGIoZS5wb3N0Z2FpbixvKSwuMDAxLDEpLGg9TWF0aC5leHBtMShiKGUuZGlzdG9ydCxvKSk7Zm9yKGxldCBmPTA7ZjxpLmxlbmd0aDtmKyspe2NvbnN0IHU9aVtmXVtvXTtuW2ZdW29dPWMqdGhpcy5hbGdvcml0aG0odSxoKX19cmV0dXJuITB9fXJlZ2lzdGVyUHJvY2Vzc29yKCJkaXN0b3J0LXByb2Nlc3NvciIsbWUpO2NsYXNzIGdlIGV4dGVuZHMgQXVkaW9Xb3JrbGV0UHJvY2Vzc29ye2NvbnN0cnVjdG9yKCl7c3VwZXIoKSx0aGlzLnBvcnQub25tZXNzYWdlPXQ9Pntjb25zdHt0eXBlOnMscGF5bG9hZDplfT10LmRhdGF8fHt9O3M9PT0iaW5pdGlhbGl6ZSImJnRoaXMuaW5pdGlhbGl6ZShlKX0sdGhpcy5pbml0aWFsaXplKCl9aW5pdGlhbGl6ZSh0KXt0aGlzLnBoYXNlPVtdfXN0YXRpYyBnZXQgcGFyYW1ldGVyRGVzY3JpcHRvcnMoKXtyZXR1cm5be25hbWU6ImJlZ2luIixkZWZhdWx0VmFsdWU6LTEsbWF4Ok51bWJlci5QT1NJVElWRV9JTkZJTklUWSxtaW46LTF9LHtuYW1lOiJlbmQiLGRlZmF1bHRWYWx1ZTotMSxtYXg6TnVtYmVyLlBPU0lUSVZFX0lORklOSVRZLG1pbjotMX0se25hbWU6ImZyZXF1ZW5jeSIsZGVmYXVsdFZhbHVlOjQ0MCxtaW46TnVtYmVyLkVQU0lMT059LHtuYW1lOiJwYW5zcHJlYWQiLGRlZmF1bHRWYWx1ZTouNCxtaW46MCxtYXg6MX0se25hbWU6ImZyZXFzcHJlYWQiLGRlZmF1bHRWYWx1ZTouMixtaW46MH0se25hbWU6ImRldHVuZSIsZGVmYXVsdFZhbHVlOjAsbWluOjB9LHtuYW1lOiJ2b2ljZXMiLGRlZmF1bHRWYWx1ZTo1LG1pbjoxLGF1dG9tYXRpb25SYXRlOiJrLXJhdGUifV19cHJvY2Vzcyh0LHMsZSl7Y29uc3QgaT1lLmJlZ2luWzBdLG49ZS5lbmRbMF0sYT1pPj0wLG89bj49MCxjPW8mJmN1cnJlbnRUaW1lPj1uKy41LGg9byYmY3VycmVudFRpbWU+PW4sZj1jdXJyZW50VGltZTw9aTtpZihjKXJldHVybiExO2lmKGh8fGZ8fCFhKXJldHVybiEwO2NvbnN0IHU9c1swXSxkPWUudm9pY2VzWzBdO2ZvcihsZXQgbD0wO2w8dVswXS5sZW5ndGg7bCsrKXtjb25zdCBwPWIoZS5kZXR1bmUsbCksbT1iKGUuZnJlcXNwcmVhZCxsKSxJPWIoZS5wYW5zcHJlYWQsbCkqLjUrLjU7bGV0IHc9TWF0aC5zcXJ0KDEtSSksdj1NYXRoLnNxcnQoSSksTT1iKGUuZnJlcXVlbmN5LGwpO009ZXQoTSxwLzEwMCk7Y29uc3QgUD1VdChkLG0pO2ZvcihsZXQgZz0wO2c8ZDtnKyspe2NvbnN0IFQ9ZXQoTSxQKGcpKSxBPVEoVCpHKTt0aGlzLnBoYXNlW2ddPXRoaXMucGhhc2VbZ10/P01hdGgucmFuZG9tKCk7Y29uc3QgVj15dC5zYXdibGVwKHRoaXMucGhhc2VbZ10sQSk7dVswXVtsXSs9Vip3LHVbMV1bbF0rPVYqdjtsZXQgTz10aGlzLnBoYXNlW2ddK0E7Tz49MSYmKE8tPTEpLHRoaXMucGhhc2VbZ109Tztjb25zdCBOPXc7dz12LHY9Tn19cmV0dXJuITB9fXJlZ2lzdGVyUHJvY2Vzc29yKCJzdXBlcnNhdy1vc2NpbGxhdG9yIixnZSk7Y29uc3QgYmU9MjA0OCxQdD1uZXcgTWFwO2Z1bmN0aW9uIHZlKHIpe2lmKCFQdC5oYXMocikpe2NvbnN0IHQ9bmV3IEZsb2F0MzJBcnJheShyKTtmb3IobGV0IHM9MDtzPHI7cysrKXRbc109LjUqKDEtTWF0aC5jb3MoeipzL3IpKTtQdC5zZXQocix0KX1yZXR1cm4gUHQuZ2V0KHIpfWNsYXNzIEllIGV4dGVuZHMgWHtzdGF0aWMgZ2V0IHBhcmFtZXRlckRlc2NyaXB0b3JzKCl7cmV0dXJuW3tuYW1lOiJwaXRjaEZhY3RvciIsZGVmYXVsdFZhbHVlOjF9XX1jb25zdHJ1Y3Rvcih0KXt0LnByb2Nlc3Nvck9wdGlvbnM9e2Jsb2NrU2l6ZTpiZX0sc3VwZXIodCksdGhpcy50aW1lQ3Vyc29yPTAsdGhpcy5mZnRTaXplPXRoaXMuYmxvY2tTaXplLHRoaXMuaW52ZmZ0U2l6ZT0xL3RoaXMuZmZ0U2l6ZSx0aGlzLmhhbm5XaW5kb3c9dmUodGhpcy5mZnRTaXplKSx0aGlzLmZmdD1uZXcgUXQodGhpcy5mZnRTaXplKSx0aGlzLmZyZXFDb21wbGV4QnVmZmVyPXRoaXMuZmZ0LmNyZWF0ZUNvbXBsZXhBcnJheSgpLHRoaXMuZnJlcUNvbXBsZXhCdWZmZXJTaGlmdGVkPXRoaXMuZmZ0LmNyZWF0ZUNvbXBsZXhBcnJheSgpLHRoaXMudGltZUNvbXBsZXhCdWZmZXI9dGhpcy5mZnQuY3JlYXRlQ29tcGxleEFycmF5KCksdGhpcy5tYWduaXR1ZGVzPW5ldyBGbG9hdDMyQXJyYXkodGhpcy5mZnRTaXplLzIrMSksdGhpcy5wZWFrSW5kZXhlcz1uZXcgSW50MzJBcnJheSh0aGlzLm1hZ25pdHVkZXMubGVuZ3RoKSx0aGlzLm5iUGVha3M9MH1wcm9jZXNzT0xBKHQscyxlKXtsZXQgaT1lLnBpdGNoRmFjdG9yW2UucGl0Y2hGYWN0b3IubGVuZ3RoLTFdO2k8MCYmKGk9aSouMjUpLGk9TWF0aC5tYXgoMCxpKzEpO2ZvcihsZXQgbj0wO248dGhpcy5uYklucHV0cztuKyspZm9yKGxldCBhPTA7YTx0W25dLmxlbmd0aDthKyspe2NvbnN0IG89dFtuXVthXSxjPXNbbl1bYV07dGhpcy5hcHBseUhhbm5XaW5kb3cobyksdGhpcy5mZnQucmVhbFRyYW5zZm9ybSh0aGlzLmZyZXFDb21wbGV4QnVmZmVyLG8pLHRoaXMuY29tcHV0ZU1hZ25pdHVkZXMoKSx0aGlzLmZpbmRQZWFrcygpLHRoaXMuc2hpZnRQZWFrcyhpKSx0aGlzLmZmdC5jb21wbGV0ZVNwZWN0cnVtKHRoaXMuZnJlcUNvbXBsZXhCdWZmZXJTaGlmdGVkKSx0aGlzLmZmdC5pbnZlcnNlVHJhbnNmb3JtKHRoaXMudGltZUNvbXBsZXhCdWZmZXIsdGhpcy5mcmVxQ29tcGxleEJ1ZmZlclNoaWZ0ZWQpLHRoaXMuZmZ0LmZyb21Db21wbGV4QXJyYXkodGhpcy50aW1lQ29tcGxleEJ1ZmZlcixjKSx0aGlzLmFwcGx5SGFubldpbmRvdyhjKX10aGlzLnRpbWVDdXJzb3IrPXRoaXMuaG9wU2l6ZX1hcHBseUhhbm5XaW5kb3codCl7Zm9yKGxldCBzPTA7czx0aGlzLmJsb2NrU2l6ZTtzKyspdFtzXSo9dGhpcy5oYW5uV2luZG93W3NdKjEuNjJ9Y29tcHV0ZU1hZ25pdHVkZXMoKXtsZXQgdD0wLHM9MDtmb3IoO3Q8dGhpcy5tYWduaXR1ZGVzLmxlbmd0aDspe2NvbnN0IGU9dGhpcy5mcmVxQ29tcGxleEJ1ZmZlcltzXSxpPXRoaXMuZnJlcUNvbXBsZXhCdWZmZXJbcysxXTt0aGlzLm1hZ25pdHVkZXNbdF09ZSoqMitpKioyLHQrPTEscys9Mn19ZmluZFBlYWtzKCl7dGhpcy5uYlBlYWtzPTA7bGV0IHQ9Mjtjb25zdCBzPXRoaXMubWFnbml0dWRlcy5sZW5ndGgtMjtmb3IoO3Q8czspe2NvbnN0IGU9dGhpcy5tYWduaXR1ZGVzW3RdO2lmKHRoaXMubWFnbml0dWRlc1t0LTFdPj1lfHx0aGlzLm1hZ25pdHVkZXNbdC0yXT49ZSl7dCsrO2NvbnRpbnVlfWlmKHRoaXMubWFnbml0dWRlc1t0KzFdPj1lfHx0aGlzLm1hZ25pdHVkZXNbdCsyXT49ZSl7dCsrO2NvbnRpbnVlfXRoaXMucGVha0luZGV4ZXNbdGhpcy5uYlBlYWtzXT10LHRoaXMubmJQZWFrcysrLHQrPTJ9fXNoaWZ0UGVha3ModCl7dGhpcy5mcmVxQ29tcGxleEJ1ZmZlclNoaWZ0ZWQuZmlsbCgwKTtmb3IobGV0IHM9MDtzPHRoaXMubmJQZWFrcztzKyspe2NvbnN0IGU9dGhpcy5wZWFrSW5kZXhlc1tzXSxpPXN0KGUqdCk7aWYoaT50aGlzLm1hZ25pdHVkZXMubGVuZ3RoKWJyZWFrO2xldCBuPTAsYT10aGlzLmZmdFNpemU7cz4wJiYobj1lLXN0KChlLXRoaXMucGVha0luZGV4ZXNbcy0xXSkvMikpLHM8dGhpcy5uYlBlYWtzLTEmJihhPWUrYWUoKHRoaXMucGVha0luZGV4ZXNbcysxXS1lKS8yKSk7Y29uc3Qgbz1uLWUsYz1hLWUsaD16KnRoaXMuaW52ZmZ0U2l6ZSooaS1lKSxmPU1hdGguY29zKGgqdGhpcy50aW1lQ3Vyc29yKSx1PU1hdGguc2luKGgqdGhpcy50aW1lQ3Vyc29yKTtmb3IobGV0IGQ9bztkPGM7ZCsrKXtjb25zdCBsPWUrZCxwPWkrZDtpZihwPj10aGlzLm1hZ25pdHVkZXMubGVuZ3RoKWJyZWFrO2NvbnN0IG09MipsLEk9bSsxLHc9dGhpcy5mcmVxQ29tcGxleEJ1ZmZlclttXSx2PXRoaXMuZnJlcUNvbXBsZXhCdWZmZXJbSV0sTT13KmYtdip1LFA9dyp1K3YqZixnPTIqcCxUPWcrMTt0aGlzLmZyZXFDb21wbGV4QnVmZmVyU2hpZnRlZFtnXSs9TSx0aGlzLmZyZXFDb21wbGV4QnVmZmVyU2hpZnRlZFtUXSs9UH19fX1yZWdpc3RlclByb2Nlc3NvcigicGhhc2Utdm9jb2Rlci1wcm9jZXNzb3IiLEllKTtjbGFzcyB3ZSBleHRlbmRzIEF1ZGlvV29ya2xldFByb2Nlc3Nvcntjb25zdHJ1Y3Rvcigpe3N1cGVyKCksdGhpcy5waGk9LUQsdGhpcy5ZMD0wLHRoaXMuWTE9MCx0aGlzLlBXPUQsdGhpcy5CPTIuMyx0aGlzLmRwaGlmPTAsdGhpcy5lbnZmPTB9c3RhdGljIGdldCBwYXJhbWV0ZXJEZXNjcmlwdG9ycygpe3JldHVyblt7bmFtZToiYmVnaW4iLGRlZmF1bHRWYWx1ZTowLG1heDpOdW1iZXIuUE9TSVRJVkVfSU5GSU5JVFksbWluOjB9LHtuYW1lOiJlbmQiLGRlZmF1bHRWYWx1ZTowLG1heDpOdW1iZXIuUE9TSVRJVkVfSU5GSU5JVFksbWluOjB9LHtuYW1lOiJmcmVxdWVuY3kiLGRlZmF1bHRWYWx1ZTo0NDAsbWluOk51bWJlci5FUFNJTE9OfSx7bmFtZToiZGV0dW5lIixkZWZhdWx0VmFsdWU6MCxtaW46TnVtYmVyLk5FR0FUSVZFX0lORklOSVRZLG1heDpOdW1iZXIuUE9TSVRJVkVfSU5GSU5JVFl9LHtuYW1lOiJwdWxzZXdpZHRoIixkZWZhdWx0VmFsdWU6MSxtaW46MCxtYXg6TnVtYmVyLlBPU0lUSVZFX0lORklOSVRZfV19cHJvY2Vzcyh0LHMsZSl7aWYodGhpcy5kaXNjb25uZWN0ZWQpcmV0dXJuITE7aWYoY3VycmVudFRpbWU8PWUuYmVnaW5bMF0pcmV0dXJuITA7aWYoY3VycmVudFRpbWU+PWUuZW5kWzBdKXJldHVybiExO2NvbnN0IGk9c1swXTtsZXQgbj0xLGE7Zm9yKGxldCBvPTA7bzwoaVswXS5sZW5ndGg/PzApO28rKyl7Y29uc3QgYz0oMS1TKGIoZS5wdWxzZXdpZHRoLG8pLC0uOTksLjk5KSkqRCxoPWIoZS5kZXR1bmUsbyksZj1ldChiKGUuZnJlcXVlbmN5LG8pLGgvMTAwKTthPWYqeipHLHRoaXMuZHBoaWYrPS4xKihhLXRoaXMuZHBoaWYpLG4qPS45OTk4LHRoaXMuZW52Zis9LjEqKG4tdGhpcy5lbnZmKSx0aGlzLkI9Mi4zKigxLTFlLTQqZiksdGhpcy5CPDAmJih0aGlzLkI9MCksdGhpcy5waGkrPXRoaXMuZHBoaWYsdGhpcy5waGk+PUQmJih0aGlzLnBoaS09eik7bGV0IHU9TWF0aC5jb3ModGhpcy5waGkrdGhpcy5CKnRoaXMuWTApO3RoaXMuWTA9LjUqKHUrdGhpcy5ZMCk7bGV0IGQ9TWF0aC5jb3ModGhpcy5waGkrdGhpcy5CKnRoaXMuWTErYyk7dGhpcy5ZMT0uNSooZCt0aGlzLlkxKTtmb3IobGV0IGw9MDtsPGkubGVuZ3RoO2wrKylpW2xdW29dPS4xNSoodS1kKSp0aGlzLmVudmZ9cmV0dXJuITB9fXJlZ2lzdGVyUHJvY2Vzc29yKCJwdWxzZS1vc2NpbGxhdG9yIix3ZSk7Y29uc3QgVHQ9e2JpdEM6ZnVuY3Rpb24ocix0LHMpe3JldHVybiByJnQ/czowfSxicjpmdW5jdGlvbihyLHQ9OCl7aWYodD4zMil0aHJvdyBuZXcgRXJyb3IoImJyKCkgU2l6ZSBjYW5ub3QgYmUgZ3JlYXRlciB0aGFuIDMyIik7bGV0IHM9MDtmb3IobGV0IGU9MDtlPHQ7ZSsrKXN8PVR0LmJpdEMociwxPDxlLDE8PHQtKGUrMSkpO3JldHVybiBzfSxzaW5mOmZ1bmN0aW9uKHIpe3JldHVybiBNYXRoLnNpbihyKkQvMTI4KX0sY29zZjpmdW5jdGlvbihyKXtyZXR1cm4gTWF0aC5jb3MocipELzEyOCl9LHRhbmY6ZnVuY3Rpb24ocil7cmV0dXJuIE1hdGgudGFuKHIqRC8xMjgpfSxyZWdHOmZ1bmN0aW9uKHIsdCl7cmV0dXJuIHQudGVzdChyLnRvU3RyaW5nKDIpKX19O2xldCBsdCxCdDtmdW5jdGlvbiBTZShyKXtpZihsdD09bnVsbCl7bHQ9T2JqZWN0LmdldE93blByb3BlcnR5TmFtZXMoTWF0aCksQnQ9bHQubWFwKGU9Pk1hdGhbZV0pO2NvbnN0IHQ9T2JqZWN0LmdldE93blByb3BlcnR5TmFtZXMoVHQpLHM9dC5tYXAoZT0+VHRbZV0pO2x0LnB1c2goImludCIsIndpbmRvdyIsLi4udCksQnQucHVzaChNYXRoLmZsb29yLGdsb2JhbFRoaXMsLi4ucyl9cmV0dXJuIG5ldyBGdW5jdGlvbiguLi5sdCwidCIsYHJldHVybiAwLAoke3J8fDB9O2ApLmJpbmQoZ2xvYmFsVGhpcywuLi5CdCl9Y2xhc3MgX2UgZXh0ZW5kcyBBdWRpb1dvcmtsZXRQcm9jZXNzb3J7Y29uc3RydWN0b3IoKXtzdXBlcigpLHRoaXMucG9ydC5vbm1lc3NhZ2U9dD0+e2xldHtjb2RlVGV4dDpzfT10LmRhdGE7Y29uc3R7Ynl0ZUJlYXRTdGFydFRpbWU6ZX09dC5kYXRhO2UhPW51bGwmJih0aGlzLnQ9MCx0aGlzLmluaXRpYWxPZmZzZXQ9TWF0aC5mbG9vcihlKSkscz1zLnRyaW0oKS5yZXBsYWNlKC9eZXZhbFwodW5lc2NhcGVcKGVzY2FwZSg/OmB8XCgnfFwoInxcKGApKC4qPykoPzpgfCdcKXwiXCl8YFwpKS5yZXBsYWNlXChcL3VcKFwuXC5cKVwvZyxbIidgXVwkMSVbIidgXVwpXClcKSQvLChpLG4pPT51bmVzY2FwZShlc2NhcGUobikucmVwbGFjZSgvdSguLikvZywiJDElIikpKSx0aGlzLmZ1bmM9U2Uocyl9LHRoaXMuaW5pdGlhbE9mZnNldD0wLHRoaXMudD1udWxsLHRoaXMuZnVuYz1udWxsfXN0YXRpYyBnZXQgcGFyYW1ldGVyRGVzY3JpcHRvcnMoKXtyZXR1cm5be25hbWU6ImJlZ2luIixkZWZhdWx0VmFsdWU6MCxtYXg6TnVtYmVyLlBPU0lUSVZFX0lORklOSVRZLG1pbjowfSx7bmFtZToiZnJlcXVlbmN5IixkZWZhdWx0VmFsdWU6NDQwLG1pbjpOdW1iZXIuRVBTSUxPTn0se25hbWU6ImRldHVuZSIsZGVmYXVsdFZhbHVlOjAsbWluOk51bWJlci5ORUdBVElWRV9JTkZJTklUWSxtYXg6TnVtYmVyLlBPU0lUSVZFX0lORklOSVRZfSx7bmFtZToiZW5kIixkZWZhdWx0VmFsdWU6MCxtYXg6TnVtYmVyLlBPU0lUSVZFX0lORklOSVRZLG1pbjowfV19cHJvY2Vzcyh0LHMsZSl7aWYodGhpcy5kaXNjb25uZWN0ZWQpcmV0dXJuITE7aWYoY3VycmVudFRpbWU8PWUuYmVnaW5bMF0pcmV0dXJuITA7aWYoY3VycmVudFRpbWU+PWUuZW5kWzBdKXJldHVybiExO3RoaXMudD09bnVsbCYmKHRoaXMudD1lLmJlZ2luWzBdKnNhbXBsZVJhdGUpO2NvbnN0IGk9c1swXSxuPTI1NipHO2ZvcihsZXQgYT0wO2E8aVswXS5sZW5ndGg7YSsrKXtjb25zdCBvPWIoZS5kZXR1bmUsYSksYz1ldChiKGUuZnJlcXVlbmN5LGEpLG8vMTAwKSxoPW4qYyp0aGlzLnQrdGhpcy5pbml0aWFsT2Zmc2V0LHU9KHRoaXMuZnVuYyhoKSYyNTUpLzEyNy41LTEsZD1TKHUqLjIsLS40LC40KTtmb3IobGV0IGw9MDtsPGkubGVuZ3RoO2wrKylpW2xdW2FdPWQ7dGhpcy50Kyt9cmV0dXJuITB9fXJlZ2lzdGVyUHJvY2Vzc29yKCJieXRlLWJlYXQtcHJvY2Vzc29yIixfZSk7Y2xhc3MgTWUgZXh0ZW5kcyBBdWRpb1dvcmtsZXRQcm9jZXNzb3J7c3RhdGljIGdldCBwYXJhbWV0ZXJEZXNjcmlwdG9ycygpe3JldHVyblt7bmFtZToiYmVnaW4iLGRlZmF1bHRWYWx1ZTowfSx7bmFtZToiZW5kIixkZWZhdWx0VmFsdWU6MH0se25hbWU6ImF0dGFjayIsZGVmYXVsdFZhbHVlOi4wMDUsbWluVmFsdWU6MH0se25hbWU6ImRlY2F5IixkZWZhdWx0VmFsdWU6LjE0LG1pblZhbHVlOjB9LHtuYW1lOiJzdXN0YWluIixkZWZhdWx0VmFsdWU6MCxtaW5WYWx1ZTowLG1heFZhbHVlOjF9LHtuYW1lOiJyZWxlYXNlIixkZWZhdWx0VmFsdWU6LjEsbWluVmFsdWU6MH0se25hbWU6ImF0dGFja0N1cnZlIixkZWZhdWx0VmFsdWU6MCxtaW5WYWx1ZTotMSxtYXhWYWx1ZToxfSx7bmFtZToiZGVjYXlDdXJ2ZSIsZGVmYXVsdFZhbHVlOjAsbWluVmFsdWU6LTEsbWF4VmFsdWU6MX0se25hbWU6InJlbGVhc2VDdXJ2ZSIsZGVmYXVsdFZhbHVlOjAsbWluVmFsdWU6LTEsbWF4VmFsdWU6MX0se25hbWU6ImRlcHRoIixkZWZhdWx0VmFsdWU6MX0se25hbWU6Im1pbiIsZGVmYXVsdFZhbHVlOi0xZTl9LHtuYW1lOiJtYXgiLGRlZmF1bHRWYWx1ZToxZTl9LHtuYW1lOiJyZXRyaWdnZXIiLGRlZmF1bHRWYWx1ZToxLG1pblZhbHVlOjAsbWF4VmFsdWU6MX1dfWNvbnN0cnVjdG9yKCl7c3VwZXIoKSx0aGlzLnZhbD0wLHRoaXMuc2VnSWR4PTAsdGhpcy5zdGF0ZT0wLHRoaXMuYmVnaW5UaW1lPTAsdGhpcy5lbmRUaW1lPTAsdGhpcy5hdHRhY2tTdGFydD0wfV93YXJwKHQscyxlPTgpe2lmKHQ9PT0wfHx0PT09MSlyZXR1cm4gdDtpZihzPjApe2NvbnN0IGk9MStlKnM7cmV0dXJuIDEtTWF0aC5wb3coMS10LGkpfWVsc2V7Y29uc3QgaT0xLWUqcztyZXR1cm4gTWF0aC5wb3codCxpKX19X2FkdmFuY2UodCxzLGUsaSl7aWYoZT09PTB8fHQ9PT1zKXRoaXMudmFsPXM7ZWxzZXtjb25zdCBuPU1hdGgubWluKDEsKGN1cnJlbnRUaW1lLXRoaXMuYmVnaW5UaW1lKS9lKSxhPXRoaXMuX3dhcnAobixpKTt0aGlzLnZhbD10KyhzLXQpKmF9fXByb2Nlc3ModCxzLGUpe2NvbnN0IGk9ZS5iZWdpblswXSxuPWUuZW5kWzBdO2lmKGN1cnJlbnRUaW1lPj1uKXJldHVybiExO2lmKGN1cnJlbnRUaW1lPD1pKXJldHVybiEwO2NvbnN0IGE9c1swXVswXSxvPWIoZS5yZXRyaWdnZXIsMCk+PS41O2khPT10aGlzLmJlZ2luVGltZSYmKHRoaXMuc3RhdGU9PT0wfHxvKSYmKHRoaXMuYmVnaW5UaW1lPWksdGhpcy5zdGF0ZT0xLHRoaXMuZW5kVGltZT1iKGUuZW5kLDApLHRoaXMuYXR0YWNrU3RhcnQ9dGhpcy52YWwpO2NvbnN0IGM9dGhpcy5lbmRUaW1lLXRoaXMuYmVnaW5UaW1lO2ZvcihsZXQgaD0wO2g8YS5sZW5ndGg7aCsrKXtjb25zdCBmPWIoZS5hdHRhY2ssaCksdT1iKGUuZGVjYXksaCksZD1iKGUuc3VzdGFpbixoKSxsPWIoZS5yZWxlYXNlLGgpLHA9YihlLmF0dGFja0N1cnZlLGgpLG09YihlLmRlY2F5Q3VydmUsaCksST1iKGUucmVsZWFzZUN1cnZlLGgpLHc9YihlLmRlcHRoLGgpLHY9YihlLm1pbixoKSxNPWIoZS5tYXgsaCksUD1be3RpbWU6TnVtYmVyLlBPU0lUSVZFX0lORklOSVRZLHN0YXJ0OjAsdGFyZ2V0OjB9LHt0aW1lOmYsc3RhcnQ6dGhpcy5hdHRhY2tTdGFydCx0YXJnZXQ6MSxjdXJ2ZTpwfSx7dGltZTpmK3Usc3RhcnQ6MSx0YXJnZXQ6ZCxjdXJ2ZTptfSx7dGltZTpjLHN0YXJ0OmQsdGFyZ2V0OmR9LHt0aW1lOmMrbCxzdGFydDpkLHRhcmdldDowLGN1cnZlOkl9XTtsZXR7dGltZTpnLHN0YXJ0OlQsdGFyZ2V0OkEsY3VydmU6Vn09UFt0aGlzLnN0YXRlXTtmb3IodGhpcy5fYWR2YW5jZShULEEsZyxWKTtjdXJyZW50VGltZS10aGlzLmJlZ2luVGltZT49ZzspdGhpcy5zdGF0ZT0odGhpcy5zdGF0ZSsxKSVQLmxlbmd0aCxnPVBbdGhpcy5zdGF0ZV0udGltZTthW2hdPVModGhpcy52YWwqdyx2LE0pfXJldHVybiEwfX1yZWdpc3RlclByb2Nlc3NvcigiZW52ZWxvcGUtcHJvY2Vzc29yIixNZSk7Y29uc3QgeD1PYmplY3QuZnJlZXplKHtOT05FOjAsQVNZTToxLE1JUlJPUjoyLEJFTkRQOjMsQkVORE06NCxCRU5ETVA6NSxTWU5DOjYsUVVBTlQ6NyxGT0xEOjgsUFdNOjksT1JCSVQ6MTAsU1BJTjoxMSxDSEFPUzoxMixQUklNRVM6MTMsQklOQVJZOjE0LEJST1dOSUFOOjE1LFJFQ0lQUk9DQUw6MTYsV09STUhPTEU6MTcsTE9HSVNUSUM6MTgsU0lHTU9JRDoxOSxGUkFDVEFMOjIwLEZMSVA6MjF9KTtmdW5jdGlvbiB4ZShyKXtyZXR1cm4gcj1yKzIxMjc5MTIyMTQrKHI8PDEyKSxyPXJeMzM0NTA3MjcwMF5yPj4+MTkscj1yKzM3NDc2MTM5Mysocjw8NSkscj1yKzM1NTA2MzUxMTZecjw8OSxyPXIrNDI1MTk5Mzc5Nysocjw8Mykscj1yXjMwNDI1OTQ1Njlecj4+PjE2LHI+Pj4wfWNvbnN0IEt0PXI9Pih4ZShyKT4+PjgpLzE2Nzc3MjE2O2Z1bmN0aW9uIHllKHIsdCl7bGV0IHM9MDtmb3IobGV0IGU9MDtlPHQ7ZSsrKXM9czw8MXxyJjEscj4+Pj0xO3JldHVybiBzfWZ1bmN0aW9uIFBlKHIpe2NvbnN0IHQ9TWF0aC5mbG9vcihyKSxzPXItdCxlPUt0KHQpLGk9S3QodCsxKTtyZXR1cm4gZSsoaS1lKSpzfWZ1bmN0aW9uIFRlKHIsdD00KXtsZXQgcz0uNSxlPTAsaT0wLG49MTtmb3IobGV0IGE9MDthPHQ7YSsrKWUrPXMqUGUocipuKSxpKz1zLHMqPS41LG4qPTI7cmV0dXJuIGUvaSoyLTF9Y29uc3QgVnQ9e307Y2xhc3MgQmUgZXh0ZW5kcyBBdWRpb1dvcmtsZXRQcm9jZXNzb3J7c3RhdGljIGdldCBwYXJhbWV0ZXJEZXNjcmlwdG9ycygpe3JldHVyblt7bmFtZToiYmVnaW4iLGRlZmF1bHRWYWx1ZTotMSxtaW46LTEsbWF4Ok51bWJlci5QT1NJVElWRV9JTkZJTklUWX0se25hbWU6ImVuZCIsZGVmYXVsdFZhbHVlOi0xLG1pbjotMSxtYXg6TnVtYmVyLlBPU0lUSVZFX0lORklOSVRZfSx7bmFtZToiZnJlcXVlbmN5IixkZWZhdWx0VmFsdWU6NDQwLG1pbjpOdW1iZXIuRVBTSUxPTn0se25hbWU6ImRldHVuZSIsZGVmYXVsdFZhbHVlOjB9LHtuYW1lOiJmcmVxc3ByZWFkIixkZWZhdWx0VmFsdWU6LjE4LG1pbjowfSx7bmFtZToicG9zaXRpb24iLGRlZmF1bHRWYWx1ZTowLG1pbjowLG1heDoxfSx7bmFtZToid2FycCIsZGVmYXVsdFZhbHVlOjAsbWluOjAsbWF4OjF9LHtuYW1lOiJ3YXJwTW9kZSIsZGVmYXVsdFZhbHVlOjB9LHtuYW1lOiJ2b2ljZXMiLGRlZmF1bHRWYWx1ZToxLG1pbjoxLGF1dG9tYXRpb25SYXRlOiJrLXJhdGUifSx7bmFtZToicGFuc3ByZWFkIixkZWZhdWx0VmFsdWU6LjcsbWluOjAsbWF4OjF9LHtuYW1lOiJwaGFzZXJhbmQiLGRlZmF1bHRWYWx1ZTowLG1pbjowLG1heDoxfV19Y29uc3RydWN0b3IodCl7c3VwZXIodCksdGhpcy5wb3J0Lm9ubWVzc2FnZT1zPT57Y29uc3R7dHlwZTplLHBheWxvYWQ6aX09cy5kYXRhfHx7fTtlPT09ImluaXRpYWxpemUiJiZ0aGlzLmluaXRpYWxpemUoaSl9LHRoaXMuaW5pdGlhbGl6ZSgpfWluaXRpYWxpemUodCl7aWYodGhpcy50YWJsZT1udWxsLHRoaXMuZnJhbWVMZW49bnVsbCx0aGlzLm51bUZyYW1lcz1udWxsLHRoaXMucGhhc2U9W10sdCE9bnVsbCYmdC5rZXkpe2NvbnN0IHM9dC5rZXk7dGhpcy5mcmFtZUxlbj10LmZyYW1lTGVuLFZ0W3NdfHwoVnRbc109dC5mcmFtZXMpLHRoaXMudGFibGU9VnRbc10sdGhpcy5udW1GcmFtZXM9dGhpcy50YWJsZS5sZW5ndGh9fV9taXJyb3IodCl7cmV0dXJuIDEtTWF0aC5hYnMoMip0LTEpfV90b0JpdHModCxzPTIsZT0xMil7Y29uc3QgaT1lKyhzLWUpKnQ7cmV0dXJue2I6aSxuOnN0KE1hdGgucG93KDIsaSkpfX1fd2FycFBoYXNlKHQscyxlKXtzd2l0Y2goZSl7Y2FzZSB4Lk5PTkU6cmV0dXJuIHQ7Y2FzZSB4LkFTWU06e2NvbnN0IGk9LjAxKy45OSpzO3JldHVybiB0PGk/LjUqdC9pOi41Ky41Kih0LWkpLygxLWkpfWNhc2UgeC5NSVJST1I6cmV0dXJuIHRoaXMuX21pcnJvcih0aGlzLl93YXJwUGhhc2UodCxzLHguQVNZTSkpO2Nhc2UgeC5CRU5EUDpyZXR1cm4gTWF0aC5wb3codCwxKzMqcyk7Y2FzZSB4LkJFTkRNOnJldHVybiBNYXRoLnBvdyh0LDEvKDErMypzKSk7Y2FzZSB4LkJFTkRNUDpyZXR1cm4gczwuNT90aGlzLl93YXJwUGhhc2UodCwxLTIqcywzKTp0aGlzLl93YXJwUGhhc2UodCwyKnMtMSwyKTtjYXNlIHguU1lOQzp7Y29uc3QgaT1NYXRoLnBvdygxNixzKioyKTtyZXR1cm4gdCppJTF9Y2FzZSB4LlFVQU5UOntjb25zdHtuOml9PXRoaXMuX3RvQml0cyhzKTtyZXR1cm4gdHQodCppKS9pfWNhc2UgeC5GT0xEOntjb25zdCBuPTErTWF0aC5tYXgoMSxzdCg3KnMpKTtyZXR1cm4gTWF0aC5hYnMoSHQobip0KS0uNSkqMn1jYXNlIHguUFdNOntjb25zdCBpPVMoLjUrLjQ5KigyKnMtMSksMCwxKTtyZXR1cm4gdDxpP3QvaSouNTouNSsodC1pKS8oMS1pKSouNX1jYXNlIHguT1JCSVQ6e2NvbnN0IGk9LjUqcztyZXR1cm4gUSh0K2kqTWF0aC5zaW4oeiozKnQpKX1jYXNlIHguU1BJTjp7Y29uc3QgaT0uNSpzLHtufT10aGlzLl90b0JpdHMocywxLDYpO3JldHVybiBRKHQraSpNYXRoLnNpbih6Km4qdCkpfWNhc2UgeC5DSEFPUzp7Y29uc3Qgbj0oMy43Ky4zKnMpKnQqKDEtdCk7cmV0dXJuIFMoKDEtcykqdCtzKm4sMCwxKX1jYXNlIHguUFJJTUVTOntjb25zdCBpPWE9PntpZihhPDIpcmV0dXJuITE7aWYoYSUyPT09MClyZXR1cm4gYT09PTI7Zm9yKGxldCBvPTM7byoqMjw9YTtvKz0yKWlmKGElbz09PTApcmV0dXJuITE7cmV0dXJuITB9O2xldHtufT10aGlzLl90b0JpdHMocywzKTtmb3IoOyFpKG4pOyluKys7cmV0dXJuIHR0KHQqbikvbn1jYXNlIHguQklOQVJZOntsZXR7YjppfT10aGlzLl90b0JpdHMocywzKTtpPXN0KGkpO2NvbnN0IG49MTw8aSxhPXR0KHQqbik7cmV0dXJuIHllKGEsaSkvbn1jYXNlIHguQlJPV05JQU46e2NvbnN0IGk9LjI1KnMqVGUoNjQqdCw0KTtyZXR1cm4gUSh0K2kpfWNhc2UgeC5SRUNJUFJPQ0FMOntjb25zdCBpPTIrNCpzLG49dCppLGE9dCsoMS10KSppLG89YT4xZS0xMj9uL2E6MDtyZXR1cm4gUyhvLDAsMSl9Y2FzZSB4LldPUk1IT0xFOntjb25zdCBpPVMoLjgqcywwLDEpLG49LjUqKDEtaSksYT0uNSooMStpKTtyZXR1cm4gdDxuP3QvbiouNTp0PmE/LjUqKDErKHQtYSkvKDEtYSkpOi41fWNhc2UgeC5MT0dJU1RJQzp7bGV0IGk9dDtjb25zdCBuPTMuNisuNCpzLGE9MStzdCgyKnMpO2ZvcihsZXQgbz0wO288YTtvKyspaT1uKmkqKDEtaSk7cmV0dXJuIFMoaSwwLDEpfWNhc2UgeC5TSUdNT0lEOntjb25zdCBpPTErMTAqcyxuPXQtLjUsYT0xLygxK01hdGguZXhwKC1pKm4pKSxvPTEvKDErTWF0aC5leHAoLjUqaSkpLGM9MS8oMStNYXRoLmV4cCgtLjUqaSkpO3JldHVybihhLW8pLyhjLW8pfWNhc2UgeC5GUkFDVEFMOntjb25zdCBpPS41Kk1hdGguc2luKHoqdCkqcztyZXR1cm4gUSh0K2kpfWNhc2UgeC5GTElQOnJldHVybiB0O2RlZmF1bHQ6cmV0dXJuIHR9fV9zYW1wbGVGcmFtZSh0LHMpe2NvbnN0IGU9dC5sZW5ndGgsaT1zKmU7bGV0IG49aXwwO24+PWUmJihuPTApO2NvbnN0IGE9aS1uLG89dFtuXTtsZXQgYz1uKzE7Yz49ZSYmKGM9MCk7Y29uc3QgaD10W2NdO3JldHVybiBvKyhoLW8pKmF9cHJvY2Vzcyh0LHMsZSl7Y29uc3QgaT1lLmJlZ2luWzBdLG49ZS5lbmRbMF0sYT1pPj0wLG89bj49MCxjPW8mJmN1cnJlbnRUaW1lPj1uKy41LGg9byYmY3VycmVudFRpbWU+PW4sZj1jdXJyZW50VGltZTw9aTtpZihjKXJldHVybiExO2lmKGh8fGZ8fCFhKXJldHVybiEwO2NvbnN0IHU9c1swXVswXSxkPXNbMF1bMV18fHNbMF1bMF07aWYoIXRoaXMudGFibGUpcmV0dXJuIHUuZmlsbCgwKSxkIT09dSYmZC5zZXQodSksITA7Y29uc3QgbD1lLnZvaWNlc1swXTtmb3IobGV0IHA9MDtwPHUubGVuZ3RoO3ArKyl7Y29uc3QgbT1iKGUuZGV0dW5lLHApLEk9YihlLmZyZXFzcHJlYWQscCksdj1TKGIoZS5wb3NpdGlvbixwKSwwLDEpKih0aGlzLm51bUZyYW1lcy0xKSxNPXZ8MCxQPXYtTSxnPVMoYihlLndhcnAscCksMCwxKSxUPWIoZS53YXJwTW9kZSxwKSxBPVMoYihlLnBoYXNlcmFuZCxwKSwwLDEpLFY9bD4xP1MoYihlLnBhbnNwcmVhZCxwKSwwLDEpOjAsTz1NYXRoLnNxcnQoLjUtLjUqViksTj1NYXRoLnNxcnQoLjUrLjUqVik7bGV0IEM9YihlLmZyZXF1ZW5jeSxwKTtDPWV0KEMsbS8xMDApO2NvbnN0IEY9MS9NYXRoLnNxcnQobCkscT1VdChsLEkpO2ZvcihsZXQgQj0wO0I8bDtCKyspe2NvbnN0IEw9KEImMSk9PTE7bGV0IEU9TyxIPU47TCYmKEU9TixIPU8pO2NvbnN0ICQ9ZXQoQyxxKEIpKSpHO3RoaXMucGhhc2VbQl09dGhpcy5waGFzZVtCXT8/TWF0aC5yYW5kb20oKSpBO2NvbnN0IFU9dGhpcy5fd2FycFBoYXNlKHRoaXMucGhhc2VbQl0sZyxUKSxLPXRoaXMuX3NhbXBsZUZyYW1lKHRoaXMudGFibGVbTV0sVSksWj10aGlzLl9zYW1wbGVGcmFtZSh0aGlzLnRhYmxlW01hdGgubWluKHRoaXMubnVtRnJhbWVzLTEsTSsxKV0sVSk7bGV0IGs9dXQoSyxaLFApO1Q9PT14LkZMSVAmJnRoaXMucGhhc2VbQl08ZyYmKGs9LWspLHVbcF0rPWsqRSpGLGRbcF0rPWsqSCpGLHRoaXMucGhhc2VbQl09USh0aGlzLnBoYXNlW0JdKyQpfX1yZXR1cm4hMH19cmVnaXN0ZXJQcm9jZXNzb3IoIndhdmV0YWJsZS1vc2NpbGxhdG9yLXByb2Nlc3NvciIsQmUpO2NsYXNzIFZlIGV4dGVuZHMgQXVkaW9Xb3JrbGV0UHJvY2Vzc29ye3N0YXRpYyBnZXQgcGFyYW1ldGVyRGVzY3JpcHRvcnMoKXtyZXR1cm5bXX1jb25zdHJ1Y3Rvcih0KXtzdXBlcigpLHRoaXMuZ2FpbkNvZWZmPXh0KC4yKSx0aGlzLmF2Z0dhaW49MTtsZXR7YXR0YWNrVGltZTpzPS4wMDMsc3VzdGFpblRpbWU6ZT0uMDgsYXR0YWNrOmk9MCxzdXN0YWluOm49MCxzZW5zaXRpdml0eTphPS4xLG1peDpvPTEsYmVnaW46Yz0wLGVuZDpoPTB9PXQucHJvY2Vzc29yT3B0aW9ucztzPVMocyw1ZS00LC4wNSksZT1TKGUsLjAxLC41KSx0aGlzLmF0dGFja0NvZWZmPXh0KHMpLHRoaXMuc3VzdGFpbkNvZWZmPXh0KGUpLHRoaXMuYXR0YWNrQW10PVMoaSwtMSwxKSx0aGlzLnN1c3RhaW5BbXQ9UyhuLC0xLDEpLHRoaXMuc2NhbGluZz0uNSs1KlMoYSwwLDEpLHRoaXMubWl4PVMobywwLDEpLHRoaXMuYmVnaW49Yyx0aGlzLmVuZD1oLHRoaXMuYXR0YWNrRW52PW5ldyBGbG9hdDMyQXJyYXkoMiksdGhpcy5zdXN0YWluRW52PW5ldyBGbG9hdDMyQXJyYXkoMil9cHJvY2Vzcyh0LHMsZSl7Y29uc3QgaT10WzBdLG49c1swXTtpZihjdXJyZW50VGltZT49dGhpcy5lbmQpcmV0dXJuITE7aWYoY3VycmVudFRpbWU8PXRoaXMuYmVnaW4pcmV0dXJuITA7Y29uc3QgYT1pLmxlbmd0aDthPnRoaXMuYXR0YWNrRW52Lmxlbmd0aCYmKHRoaXMuYXR0YWNrRW52PW5ldyBGbG9hdDMyQXJyYXkoYSksdGhpcy5zdXN0YWluRW52PW5ldyBGbG9hdDMyQXJyYXkoYSkpO2xldCBvPXRoaXMuYXZnR2Fpbjtmb3IobGV0IGM9MDtjPGE7YysrKXtsZXQgaD10aGlzLmF0dGFja0VudltjXSxmPXRoaXMuc3VzdGFpbkVudltjXTtmb3IobGV0IHU9MDt1PFk7dSsrKXtjb25zdCBkPWlbY11bdV0sbD1NYXRoLmFicyhkKTtoPXV0KGgsbCx0aGlzLmF0dGFja0NvZWZmKSxmPXV0KGYsbCx0aGlzLnN1c3RhaW5Db2VmZik7Y29uc3QgcD1TKHRoaXMuc2NhbGluZyooaC1mKS8oZisxZS02KSwtMS41LDEuNSksbT1wPjA/cDowLEk9cDwwPy1wOjAsdz1qdCh0aGlzLmF0dGFja0FtdCptKjE4KSx2PWp0KHRoaXMuc3VzdGFpbkFtdCpJKjM2KSxNPVModyp2LDAsOCk7bz11dChvLE0sdGhpcy5nYWluQ29lZmYpO2NvbnN0IFA9bz4uMDAxPzEvbzoxLGc9ZCpNKlA7bGV0IFQ9dXQoZCxnLHRoaXMubWl4KTtULz0xK01hdGguYWJzKFQpLG5bY11bdV09VH10aGlzLmF0dGFja0VudltjXT1oLHRoaXMuc3VzdGFpbkVudltjXT1mfXJldHVybiB0aGlzLmF2Z0dhaW49bywhMH19cmVnaXN0ZXJQcm9jZXNzb3IoInRyYW5zaWVudC1wcm9jZXNzb3IiLFZlKTtjbGFzcyBBZSBleHRlbmRzIEF1ZGlvV29ya2xldFByb2Nlc3Nvcntjb25zdHJ1Y3Rvcigpe3N1cGVyKCksdGhpcy5wbGF5UG9zPTA7Y29uc3QgdD0xNjt0aGlzLm91dHB1dHM9bmV3IEFycmF5KHQpLmZpbGwoMCksdGhpcy5zb3VyY2VzPW5ldyBBcnJheSh0KS5maWxsKDApLHRoaXMuZ2F0ZUVuZGVkPSExLHRoaXMuc3RhcnRlZD0hMSx0aGlzLnBvcnQub25tZXNzYWdlPXM9Pnt2YXIgaCxmO2xldHtzcmM6ZSxzY2hlbWE6e3VnZW5zOmkscmVnaXN0ZXJzOm59LHN0YXJ0OmEsZ2F0ZUVuZDpvLGVuZDpjfT1zLmRhdGE7dGhpcy5zdGFydD1hLHRoaXMuZ2F0ZUVuZD1vLHRoaXMuZW5kPWMsdGhpcy5yZWdpc3RlcnM9bmV3IEFycmF5KG4pLmZpbGwoMCksdGhpcy5zcmM9YG8uZmlsbCgwKTsgLy8gcmVzZXQgb3V0cHV0cwoke2V9YCx0aGlzLm5vZGVzPVtdO2ZvcihsZXQgdT0wO3U8aS5sZW5ndGg7dSsrKXtjb25zdCBkPWlbdV0sbD1uZS5nZXQoZC50eXBlKSxwPW5ldyBsKHUsZCxzYW1wbGVSYXRlKTtwLnR5cGU9PT0iY2MiJiYoKGY9KGg9ZC5pbnB1dHMpPT1udWxsP3ZvaWQgMDpoWzBdKSE9bnVsbCYmZi5pbmNsdWRlcygic3RydWRlbC1nYXRlIikpJiYocC5zZXRWYWx1ZSgxKSx0aGlzLmdhdGVOb2RlPXApLHRoaXMubm9kZXNbdV09cH10aGlzLmdlblNhbXBsZT1uZXcgRnVuY3Rpb24oInRpbWUiLCJub2RlcyIsImlucHV0IiwiciIsIm8iLCJzIix0aGlzLnNyYyl9fXByb2Nlc3ModCxzKXt2YXIgbyxjO2NvbnN0IGU9KG89dFswXSk9PW51bGw/dm9pZCAwOm9bMF07aWYoY3VycmVudFRpbWU+PXRoaXMuZW5kKXJldHVybiExO2lmKHRoaXMuZ2VuU2FtcGxlPT09dm9pZCAwfHxjdXJyZW50VGltZTx0aGlzLnN0YXJ0KXJldHVybiEwO3RoaXMuc3RhcnRlZD0hMCwhdGhpcy5nYXRlRW5kZWQmJmN1cnJlbnRUaW1lPnRoaXMuZ2F0ZUVuZCYmKChjPXRoaXMuZ2F0ZU5vZGUpPT1udWxsfHxjLnNldFZhbHVlKDApLHRoaXMuZ2F0ZUVuZGVkPSEwKTtjb25zdCBpPXNbMF0sbj1pWzBdLGE9aVsxXTtmb3IobGV0IGg9MDtoPFk7aCsrKXt0aGlzLmdlblNhbXBsZSh0aGlzLnBsYXlQb3MsdGhpcy5ub2RlcyxlP2VbaF06MCx0aGlzLnJlZ2lzdGVycyx0aGlzLm91dHB1dHMsdGhpcy5zb3VyY2VzKTtjb25zdCBmPXRoaXMub3V0cHV0c1swXSx1PXRoaXMub3V0cHV0c1sxXTthPyhuW2hdPWYsYVtoXT11KTpuW2hdPS41KihmK3UpLHRoaXMucGxheVBvcys9MS9zYW1wbGVSYXRlfXJldHVybiEwfX1yZXR1cm4gcmVnaXN0ZXJQcm9jZXNzb3IoImdlbmVyaWMtcHJvY2Vzc29yIixBZSksUi5XYXJwTW9kZT14LE9iamVjdC5kZWZpbmVQcm9wZXJ0eShSLFN5bWJvbC50b1N0cmluZ1RhZyx7dmFsdWU6Ik1vZHVsZSJ9KSxSfSh7fSk7Cg==";
let $t = [], In = 0;
const Ys = 4;
let DF = (e) => {
  let t = [], n = {
    get() {
      return n.lc || n.listen(() => {
      })(), n.value;
    },
    lc: 0,
    listen(r) {
      return n.lc = t.push(r), () => {
        for (let i = In + Ys; i < $t.length; )
          $t[i] === r ? $t.splice(i, Ys) : i += Ys;
        let s = t.indexOf(r);
        ~s && (t.splice(s, 1), --n.lc || n.off());
      };
    },
    notify(r, s) {
      let i = !$t.length;
      for (let u of t)
        $t.push(
          u,
          n.value,
          r,
          s
        );
      if (i) {
        for (In = 0; In < $t.length; In += Ys)
          $t[In](
            $t[In + 1],
            $t[In + 2],
            $t[In + 3]
          );
        $t.length = 0;
      }
    },
    /* It will be called on last listener unsubscribing.
       We will redefine it in onMount and onStop. */
    off() {
    },
    set(r) {
      let s = n.value;
      s !== r && (n.value = r, n.notify(s));
    },
    subscribe(r) {
      let s = n.listen(r);
      return r(n.value), s;
    },
    value: e
  };
  return n;
}, xF = (e = {}) => {
  let t = DF(e);
  return t.setKey = function(n, r) {
    let s = t.value;
    typeof r > "u" && n in t.value ? (t.value = { ...t.value }, delete t.value[n], t.notify(s, n)) : t.value[n] !== r && (t.value = {
      ...t.value,
      [n]: r
    }, t.notify(s, n));
  }, t;
};
const FF = {
  stretch: { node: "stretch", param: "pitchFactor" },
  gain: { node: "gain", param: "gain" },
  postgain: { node: "post", param: "gain" },
  pan: { node: "pan", param: "pan" },
  tremolo: { node: "tremolo", param: "frequency" },
  tremolosync: { node: "tremolo", param: "frequency" },
  tremolodepth: { node: "tremolo_gain", param: "gain" },
  tremoloskew: { node: "tremolo", param: "skew" },
  tremolophase: { node: "tremolo", param: "phase" },
  tremoloshape: { node: "tremolo", param: "shape" },
  // MODULATORS
  lfo: { node: "lfo", param: "frequency" },
  lfo_rate: { node: "lfo", param: "frequency" },
  lfo_sync: { node: "lfo", param: "frequency" },
  lfo_depth: { node: "lfo", param: "depth" },
  lfo_depthabs: { node: "lfo", param: "depth" },
  lfo_skew: { node: "lfo", param: "skew" },
  lfo_curve: { node: "lfo", param: "curve" },
  lfo_dcoffset: { node: "lfo", param: "dcoffset" },
  env: { node: "env", param: "depth" },
  env_attack: { node: "env", param: "attack" },
  env_decay: { node: "env", param: "decay" },
  env_sustain: { node: "env", param: "sustain" },
  env_release: { node: "env", param: "release" },
  bmod: { node: "bmod", param: "depth" },
  bmod_depth: { node: "bmod", param: "depth" },
  bmod_depthabs: { node: "bmod", param: "depth" },
  // LPF
  cutoff: { node: "lpf", param: "frequency" },
  resonance: { node: "lpf", param: "Q" },
  lprate: { node: "lpf_lfo", param: "rate" },
  lpsync: { node: "lpf_lfo", param: "sync" },
  lpdepth: { node: "lpf_lfo", param: "depth" },
  lpdepthfrequency: { node: "lpf_lfo", param: "depth" },
  lpshape: { node: "lpf_lfo", param: "shape" },
  lpdc: { node: "lpf_lfo", param: "dcoffset" },
  lpskew: { node: "lpf_lfo", param: "skew" },
  // HPF
  hcutoff: { node: "hpf", param: "frequency" },
  hresonance: { node: "hpf", param: "Q" },
  hprate: { node: "hpf_lfo", param: "rate" },
  hpsync: { node: "hpf_lfo", param: "sync" },
  hpdepth: { node: "hpf_lfo", param: "depth" },
  hpdepthfrequency: { node: "hpf_lfo", param: "depth" },
  hpshape: { node: "hpf_lfo", param: "shape" },
  hpdc: { node: "hpf_lfo", param: "dcoffset" },
  hpskew: { node: "hpf_lfo", param: "skew" },
  // BPF
  bandf: { node: "bpf", param: "frequency" },
  bandq: { node: "bpf", param: "Q" },
  bprate: { node: "bpf_lfo", param: "rate" },
  bpsync: { node: "bpf_lfo", param: "sync" },
  bpdepth: { node: "bpf_lfo", param: "depth" },
  bpdepthfrequency: { node: "bpf_lfo", param: "depth" },
  bpshape: { node: "bpf_lfo", param: "shape" },
  bpdc: { node: "bpf_lfo", param: "dcoffset" },
  bpskew: { node: "bpf_lfo", param: "skew" },
  vowel: { node: "vowel", param: "frequency" },
  // DISTORTION
  coarse: { node: "coarse", param: "coarse" },
  crush: { node: "crush", param: "crush" },
  shape: { node: "shape", param: "shape" },
  shapevol: { node: "shape", param: "postgain" },
  distort: { node: "distort", param: "distort" },
  distortvol: { node: "distort", param: "postgain" },
  distorttype: { node: "distort", param: "distort" },
  // COMPRESSOR
  compressor: { node: "compressor", param: "threshold" },
  compressorRatio: { node: "compressor", param: "ratio" },
  compressorKnee: { node: "compressor", param: "knee" },
  compressorAttack: { node: "compressor", param: "attack" },
  compressorRelease: { node: "compressor", param: "release" },
  // PHASER
  phaserrate: { node: "phaser_lfo", param: "frequency" },
  phasersweep: { node: "phaser_lfo", param: "depth" },
  phasercenter: { node: "phaser", param: "frequency" },
  phaserdepth: { node: "phaser", param: "Q" },
  // ORBIT EFFECTS
  delay: { node: "delay_mix", param: "gain" },
  delaytime: { node: "delay", param: "delayTime" },
  delayfeedback: { node: "delay", param: "feedback" },
  delaysync: { node: "delay", param: "delayTime" },
  dry: { node: "dry", param: "gain" },
  room: { node: "room_mix", param: "gain" },
  djf: { node: "djf", param: "value" },
  busgain: { node: "bus", param: "gain" },
  // SYNTHS
  s: { node: "source", param: "frequency" },
  detune: { node: "source", param: "freqspread" },
  wt: { node: "source", param: "position" },
  warp: { node: "source", param: "warp" },
  freq: { node: "source", param: "frequency" },
  note: { node: "source", param: "frequency" },
  wtdc: { node: "wt_lfo", param: "dc" },
  wtskew: { node: "wt_lfo", param: "skew" },
  wtrate: { node: "wt_lfo", param: "frequency" },
  wtsync: { node: "wt_lfo", param: "frequency" },
  wtdepth: { node: "wt_lfo", param: "depth" },
  warpdc: { node: "warp_lfo", param: "dc" },
  warpskew: { node: "warp_lfo", param: "skew" },
  warprate: { node: "warp_lfo", param: "frequency" },
  warpsync: { node: "warp_lfo", param: "frequency" },
  warpdepth: { node: "warp_lfo", param: "depth" },
  fmi: { node: "fm_1_gain", param: "gain" },
  fmi2: { node: "fm_2_gain", param: "gain" },
  fmi3: { node: "fm_3_gain", param: "gain" },
  fmi4: { node: "fm_4_gain", param: "gain" },
  fmi5: { node: "fm_5_gain", param: "gain" },
  fmi6: { node: "fm_6_gain", param: "gain" },
  fmi7: { node: "fm_7_gain", param: "gain" },
  fmi8: { node: "fm_8_gain", param: "gain" },
  fmh: { node: "fm_1", param: "frequency" },
  fmh2: { node: "fm_2", param: "frequency" },
  fmh3: { node: "fm_3", param: "frequency" },
  fmh4: { node: "fm_4", param: "frequency" },
  fmh5: { node: "fm_5", param: "frequency" },
  fmh6: { node: "fm_6", param: "frequency" },
  fmh7: { node: "fm_7", param: "frequency" },
  fmh8: { node: "fm_8", param: "frequency" },
  pw: { node: "source", param: "pulsewidth" },
  pwrate: { node: "pw_lfo", param: "frequency" },
  pwsweep: { node: "pw_lfo", param: "depth" },
  vib: { node: "vib", param: "frequency" },
  vibmod: { node: "vib_gain", param: "gain" },
  byteBeatStartTime: { node: "source", param: "byteBeatStartTime" },
  spread: { node: "source", param: "panspread" },
  transient: { node: "transient", param: "attack" }
};
function EF() {
  return FF;
}
const wF = (e, t) => {
  if (e?.parameters) {
    const r = e.parameters.get(t);
    if (r instanceof AudioParam)
      return r;
  }
  let n = e?.[t];
  if (n === void 0 && t === "frequency" && (n = e?.detune ?? e?.playbackRate), n instanceof AudioParam)
    return n;
}, Cc = EF(), SF = (e, t) => {
  const n = e.split("_")[0];
  return Cc[`${n}_${t}`] ?? Cc[n];
}, ta = (e, t) => e === "frequency" && t >= 30 ? { min: 20 - t, max: 24e3 - t } : { min: void 0, max: void 0 }, BF = (e, t, n) => {
  const r = Me(), s = new Float32Array(256);
  for (let o = 0; o < s.length; o++) {
    const a = o / (s.length - 1) * 2 - 1;
    s[o] = fn(a * n, t, n);
  }
  const i = new WaveShaperNode(r, { curve: s }), u = Ke(1 / n);
  return e.connect(u).connect(i), { modulator: e, toCleanup: [i, u] };
}, na = (e, t, n) => {
  const r = SF(e, n);
  if (!r)
    return bs(
      new Error(`Could not find control data for target '${e}'. It may not be modulatable.`),
      "superdough"
    ), { targetParams: [], paramName: e };
  const s = r.param, i = t[r.node] ? r.node : e, u = t[i];
  if (!u) {
    const a = Object.keys(t);
    return bs(
      new Error(`Could not connect to target '${i}' — it does not exist. Available targets: ${a.join(", ")}`),
      "superdough"
    ), { targetParams: [], paramName: s };
  }
  const o = [];
  return u.forEach((a) => {
    const c = wF(a, s);
    o.push(c);
  }), { targetParams: o, paramName: s };
}, y2 = (e, t, n) => {
  const {
    rate: r = 1,
    sync: s,
    cps: i,
    cycle: u,
    control: o = "lfo",
    subControl: a,
    fxi: c = "main",
    depth: l = 1,
    depthabs: p,
    retrig: d = 0,
    ...g
  } = t, { targetParams: C, paramName: A } = na(o, n[c], a);
  if (!C.length) return;
  let v = C[0].value;
  v = v === 0 ? 1 : v;
  const { min: k, max: G } = ta(A, v), R = p ?? l * v, w = {
    ...g,
    frequency: s !== void 0 ? s * i : r,
    time: d > 0.5 ? 0 : u / i,
    depth: R,
    min: k,
    max: G
  }, F = Zr(Me(), w);
  return n.main[`lfo_${e}`] = [F], C.forEach((B) => F.connect(B)), F;
}, b2 = (e, t, n) => {
  const { control: r, subControl: s, acurve: i, dcurve: u, rcurve: o, depth: a = 1, depthabs: c, fxi: l = "main", ...p } = t, { targetParams: d, paramName: g } = na(r, n[l], s);
  if (!d.length) return;
  let C = d[0].value;
  C = C === 0 ? 1 : C;
  const { min: A, max: v } = ta(g, C), k = c ?? a * C, G = a2(Me(), {
    ...p,
    depth: k,
    min: A,
    max: v,
    attackCurve: i,
    decayCurve: u,
    releaseCurve: o
  });
  return n.main[`env_${e}`] = [G], d.forEach((R) => G.connect(R)), G;
}, M2 = (e, t, n) => {
  const r = Me(), { control: s, subControl: i, depth: u = 1, depthabs: o, fxi: a = "main" } = e, { targetParams: c, paramName: l } = na(s, t[a], i);
  if (!c.length) return { toCleanup: [] };
  const p = n.getBus(e.bus), d = new ConstantSourceNode(r, { offset: e.dc ?? 0 });
  d.start(e.begin);
  const g = d.connect(Ke(1));
  p.connect(g);
  let C = c[0].value;
  C = C === 0 ? 1 : C;
  const { min: A, max: v } = ta(l, C), k = o ?? u * C, G = Ke(Math.sign(k) * Math.abs(k) / 0.3), R = g.connect(G), w = [];
  let F = R;
  if (A !== void 0 && v !== void 0) {
    const B = BF(R, A, v);
    F = B.modulator, w.push(...B.toCleanup);
  }
  return ln(
    r,
    () => {
      c.forEach((B) => F.connect(B));
    },
    0,
    e.begin
  ), w.push(d, g, G), { modulator: F, toCleanup: w };
}, ra = {}, su = {}, GF = (e) => ra[e];
function kF(e, t) {
  var n = 1024;
  if (e < n) return e + " B";
  var r = ["KiB", "MiB", "GiB", "TiB", "PiB", "EiB", "ZiB", "YiB"], s = -1;
  do
    e /= n, ++s;
  while (e >= n);
  return e.toFixed(1) + " " + r[s];
}
const C2 = (e, t = 0) => sa({ s: e, n: t }, Ot.get(e)[e].data.samples).then((n) => n.bufferDuration), _F = C2;
function A2(e, t) {
  const { speed: n = 1 } = e, { transpose: r, url: s, index: i, midi: u, label: o } = u2(e, t);
  let a = Math.abs(n) * Math.pow(2, r / 12);
  return { transpose: r, url: s, index: i, midi: u, label: o, playbackRate: a };
}
const P2 = async (e, t, n) => {
  let { url: r, label: s, playbackRate: i } = A2(e, t);
  n && (r = await n(r));
  const u = Me(), o = await oi(r, u, s);
  return e.unit === "c" && (i = i * o.duration), { buffer: o, playbackRate: i };
}, sa = async (e, t, n) => {
  let { buffer: r, playbackRate: s } = await P2(e, t, n);
  e.speed < 0 && (r = v2(r));
  const u = Me().createBufferSource();
  u.buffer = r, u.playbackRate.value = s;
  const { loopBegin: o = 0, loopEnd: a = 1, begin: c = 0, end: l = 1 } = e, p = u.buffer.duration, d = c * p;
  e.loop && (u.loop = !0, u.loopStart = o * p, u.loopEnd = a * p);
  const C = p / u.playbackRate.value, A = (l - c) * C;
  return { bufferSource: u, offset: d, bufferDuration: p, playbackDuration: C, sliceDuration: A };
}, oi = (e, t, n, r = 0) => {
  const s = n ? `sound "${n}:${r}"` : "sample";
  if (e = e.replace("#", "%23"), !su[e]) {
    ot(`[sampler] load ${s}..`, "load-sample", { url: e });
    const i = Date.now();
    su[e] = fetch(e).then((u) => u.arrayBuffer()).then(async (u) => {
      const o = Date.now() - i, a = kF(u.byteLength);
      ot(`[sampler] load ${s}... done! loaded ${a} in ${o}ms`, "loaded-sample", { url: e });
      const c = await t.decodeAudioData(u);
      return ra[e] = c, c;
    });
  }
  return su[e];
};
function v2(e) {
  const t = Me(), n = t.createBuffer(e.numberOfChannels, e.length, t.sampleRate);
  for (let r = 0; r < e.numberOfChannels; r++)
    n.copyToChannel(e.getChannelData(r).slice().reverse(), r, r);
  return n;
}
const XF = (e) => ra[e];
function D2(e) {
  if (e.startsWith("bubo:")) {
    const [t, n] = e.split(":");
    e = `github:Bubobubobubobubo/dough-${n}`;
  }
  return e;
}
function x2(e, t = "") {
  if (!e.startsWith("github:"))
    throw new Error('expected "github:" at the start of pseudoUrl');
  let n = e.slice(7);
  n = n.endsWith("/") ? n.slice(0, -1) : n;
  let r = n.split("/"), s = r[0], i = r.length >= 2 ? r[1] : "samples", u = r.length >= 3 ? r[2] : "main", o = r.slice(3);
  return o.push(t || ""), o = o.join("/"), `https://raw.githubusercontent.com/${s}/${i}/${u}/${o}`;
}
const F2 = (e, t, n = e._base || "") => Object.entries(e).forEach(([r, s]) => {
  if (typeof s == "string" && (s = [s]), typeof s != "object")
    throw new Error("wrong sample map format for " + r);
  n = s._base || n, n = D2(n), n.startsWith("github:") && (n = x2(n, ""));
  const i = (u) => n + u;
  Array.isArray(s) ? s = s.map(i) : s = Object.fromEntries(
    Object.entries(s).map(([u, o]) => [u, (typeof o == "string" ? [o] : o).map(i)])
  ), t(r, s);
});
let E2 = {};
function LF(e, t) {
  E2[e] = t;
}
function VF(e) {
  const t = Object.entries(E2).find(([n]) => e.startsWith(n));
  if (t)
    return t[1];
}
async function w2(e) {
  const t = VF(e);
  if (t)
    return t(e);
  if (e = D2(e), e.startsWith("github:") && (e = x2(e, "strudel.json")), e.startsWith("local:") && (e = "http://localhost:5432"), e.startsWith("shabda:")) {
    let [s, i] = e.split("shabda:");
    e = `https://shabda.ndre.gr/${i}.json?strudel=1`;
  }
  if (e.startsWith("shabda/speech")) {
    let [s, i] = e.split("shabda/speech");
    i = i.startsWith("/") ? i.substring(1) : i;
    let [u, o] = i.split(":"), a = "f", c = "en-GB";
    u && ([c, a] = u.split("/")), e = `https://shabda.ndre.gr/speech/${o}.json?gender=${a}&language=${c}&strudel=1'`;
  }
  if (typeof fetch != "function")
    return;
  const n = o2(e);
  if (typeof fetch > "u")
    return;
  const r = await fetch(e).then((s) => s.json()).catch((s) => {
    throw console.error(s), new Error(`error loading "${e}"`);
  });
  return [r, r._base || n];
}
const S2 = async (e, t = e._base || "", n = {}) => {
  if (typeof e == "string") {
    const [i, u] = await w2(e);
    return S2(i, t || u, n);
  }
  const { prebake: r, tag: s } = n;
  F2(
    e,
    (i, u) => {
      G2(i, u, { baseUrl: t, prebake: r, tag: s });
    },
    t
  );
}, Ac = [];
async function B2(e, t, n, r, s) {
  let {
    s: i,
    nudge: u = 0,
    // TODO: is this in seconds?
    cut: o,
    loop: a,
    clip: c = void 0,
    // if set, samples will be cut off when the hap ends
    n: l = 0,
    speed: p = 1,
    // sample playback speed
    duration: d
  } = t;
  if (p === 0)
    return;
  const g = Me();
  let [C, A, v, k] = Vt([t.attack, t.decay, t.sustain, t.release]);
  const { bufferSource: G, sliceDuration: R, offset: w } = await sa(t, r, s);
  if (!G) {
    ot(`[sampler] could not load "${i}:${l}"`, "error");
    return;
  }
  if (g.currentTime > e) {
    ot(`[sampler] loading sound "${i}:${l}" took too long`, "highlight"), Se(G);
    return;
  }
  const F = Gr(G.detune, t, e), B = e + u;
  G.start(B, w);
  const _ = g.createGain(), X = G.connect(_);
  c == null && a == null && t.release == null && (d = R);
  let Y = e + d;
  Lt(X.gain, C, A, v, k, 0, 1, e, Y, "linear"), Br(G.detune, t, e, Y);
  const Z = g.createGain();
  X.connect(Z), pn(G, function() {
    Se(G), F?.stop(), Se(X), Se(Z), n();
  });
  let J = Y + k + 0.01;
  G.stop(J);
  const I = (Q) => {
    G.stop(Q);
  }, z = { node: Z, nodes: { source: [G], ...F?.nodes }, stop: I };
  if (o !== void 0) {
    const Q = Ac[o];
    Q && (Q.node.gain.setValueAtTime(1, B), Q.node.gain.linearRampToValueAtTime(0, B + 0.01)), Ac[o] = z;
  }
  return z;
}
function ZF(e, t, n) {
  tn(e, (r, s, i) => B2(r, s, i, t), {
    type: "sample",
    samples: t,
    ...n
  });
}
function G2(e, t, n) {
  e.startsWith("wt_") ? ia(e, t, n) : ZF(e, t, n);
}
const vr = (e, t) => e !== void 0 && e !== t, Ku = (e) => new GainNode(e, { gain: 1, channelCount: 2, channelCountMode: "explicit" });
class RF {
  reverbNode;
  delayNode;
  output;
  summingNode;
  djfNode;
  audioContext;
  constructor(t) {
    this.audioContext = t, this.output = Ku(t), this.summingNode = Ku(t), this.summingNode.connect(this.output);
  }
  disconnect() {
    this.output.disconnect(), this.summingNode.disconnect(), this.delayNode?.disconnect(), this.reverbNode?.disconnect();
  }
  getDjf(t, n = 0) {
    return this.djfNode == null && (this.djfNode = Gt(this.audioContext, "djf-processor", { value: t }), this.summingNode.disconnect(), this.summingNode.connect(this.djfNode), this.djfNode.connect(this.output)), this.djfNode.parameters.get("value").setValueAtTime(t, n), this.djfNode;
  }
  getDelay(t = 0, n = 0.5, r) {
    return n = fn(n, 0, 0.98), this.delayNode == null && (this.delayNode = this.audioContext.createFeedbackDelay(1, t, n), this.delayNode.connect(this.summingNode), this.delayNode.start?.(r)), this.delayNode.delayTime.value !== t && this.delayNode.delayTime.setValueAtTime(t, r), this.delayNode.feedback.value !== n && this.delayNode.feedback.setValueAtTime(n, r), this.delayNode;
  }
  getReverb(t, n, r, s, i, u, o) {
    return this.reverbNode == null && (this.reverbNode = this.audioContext.createReverb(t, n, r, s, i, u, o), this.reverbNode.connect(this.summingNode)), (vr(t, this.reverbNode.duration) || vr(n, this.reverbNode.fade) || vr(r, this.reverbNode.lp) || vr(s, this.reverbNode.dim) || vr(u, this.reverbNode.irspeed) || vr(o, this.reverbNode.irbegin) || this.reverbNode.ir !== i) && this.reverbNode.generate(t, n, r, s, i, u, o), this.reverbNode;
  }
  sendReverb(t, n) {
    return Ms(t, this.reverbNode, n);
  }
  sendDelay(t, n) {
    return Ms(t, this.delayNode, n);
  }
  duck(t, n = 0, r = 0.1, s = 1) {
    const i = n, u = Math.max(r, 2e-3), o = this.output.gain;
    ln(
      this.audioContext,
      () => {
        const a = this.audioContext.currentTime, c = o.value;
        o.cancelScheduledValues(a), o.setValueAtTime(c, a);
        const l = Math.max(t, a), p = fn(1 - Math.sqrt(s), 0.01, c);
        o.exponentialRampToValueAtTime(p, l + i), o.exponentialRampToValueAtTime(1, l + i + u);
      },
      0,
      t - 0.01
    );
  }
  connectToOutput(t) {
    t.connect(this.summingNode);
  }
}
function TF(e, t, n) {
  const s = n * 2, i = t * s, u = e.length * 2, o = new ArrayBuffer(44 + u), a = new DataView(o), c = (p, d) => {
    for (let g = 0; g < d.length; g++)
      a.setUint8(p + g, d.charCodeAt(g));
  };
  c(0, "RIFF"), a.setUint32(4, 36 + u, !0), c(8, "WAVE"), c(12, "fmt "), a.setUint32(16, 16, !0), a.setUint16(20, 1, !0), a.setUint16(22, n, !0), a.setUint32(24, t, !0), a.setUint32(28, i, !0), a.setUint16(32, s, !0), a.setUint16(34, 16, !0), c(36, "data"), a.setUint32(40, u, !0);
  let l = 44;
  for (let p = 0; p < e.length; p++) {
    const d = Math.max(-1, Math.min(1, e[p]));
    a.setInt16(l, d < 0 ? d * 32768 : d * 32767, !0), l += 2;
  }
  return new Blob([o], { type: "audio/wav" });
}
class NF {
  channelMerger;
  destinationGain;
  // Recording (Bulka feature)
  recorderNode;
  recordedBuffers = [];
  isRecording = !1;
  recordingStartTime = 0;
  recordingTimerInterval = null;
  pendingFilename = null;
  constructor(t) {
    this.audioContext = t, this.initializeAudio();
  }
  initializeAudio() {
    const t = this.audioContext, n = t.destination.maxChannelCount;
    this.audioContext.destination.channelCount = n, this.channelMerger = new ChannelMergerNode(t, { numberOfInputs: t.destination.channelCount }), this.destinationGain = new GainNode(t), this.channelMerger.connect(this.destinationGain), this.destinationGain.connect(t.destination);
  }
  reset() {
    this.isRecording && this.stopRecording(), this.disconnect(), this.initializeAudio();
  }
  // --- Recording (Bulka feature): tap destinationGain, capture PCM, export WAV ---
  startRecording(t) {
    if (this.isRecording) return;
    this.recordedBuffers = [];
    const n = 4096;
    this.recorderNode = this.audioContext.createScriptProcessor(n, 2, 2), this.recorderNode.onaudioprocess = (r) => {
      if (!this.isRecording) return;
      const s = r.inputBuffer.getChannelData(0), i = r.inputBuffer.getChannelData(1), u = new Float32Array(s.length * 2);
      for (let o = 0; o < s.length; o++)
        u[o * 2] = s[o], u[o * 2 + 1] = i[o];
      this.recordedBuffers.push(u);
    }, this.destinationGain.connect(this.recorderNode), this.recorderNode.connect(this.audioContext.destination), this.isRecording = !0, this.recordingStartTime = Date.now(), t && (this.recordingTimerInterval = setInterval(() => {
      const r = Date.now() - this.recordingStartTime;
      t(r);
    }, 100));
  }
  stopRecording(t) {
    this.isRecording && (this.pendingFilename = t, this.recordingTimerInterval && (clearInterval(this.recordingTimerInterval), this.recordingTimerInterval = null), this.isRecording = !1, this.recorderNode && (this.recorderNode.disconnect(), this.destinationGain.disconnect(this.recorderNode), this.recorderNode = null), this._exportRecording());
  }
  _exportRecording() {
    if (this.recordedBuffers.length === 0) return;
    const t = this.recordedBuffers.reduce((a, c) => a + c.length, 0), n = new Float32Array(t);
    let r = 0;
    for (const a of this.recordedBuffers)
      n.set(a, r), r += a.length;
    const s = TF(n, this.audioContext.sampleRate, 2), i = URL.createObjectURL(s), u = document.createElement("a");
    u.href = i;
    const o = this.pendingFilename || `bulka_${(/* @__PURE__ */ new Date()).toISOString().replace(/[:.]/g, "-").slice(0, 19)}`;
    u.download = `${o}.wav`, document.body.appendChild(u), u.click(), document.body.removeChild(u), URL.revokeObjectURL(i), this.recordedBuffers = [], this.pendingFilename = null;
  }
  disconnect() {
    this.channelMerger.disconnect(), this.destinationGain.disconnect(), this.destinationGain = null, this.channelMerger = null;
  }
  connectToDestination = (t, n = [0, 1]) => {
    const r = new StereoPannerNode(this.audioContext);
    t.connect(r);
    const s = new ChannelSplitterNode(this.audioContext, {
      numberOfOutputs: r.channelCount
    });
    r.connect(s), n.forEach((i, u) => {
      s.connect(this.channelMerger, u % r.channelCount, i % this.audioContext.destination.channelCount);
    });
  };
}
class k2 {
  audioContext;
  output;
  nodes = {};
  buses = {};
  constructor(t) {
    this.audioContext = t, this.output = new NF(t);
  }
  reset() {
    Object.values(this.nodes).forEach((t) => {
      t.disconnect();
    }), Object.values(this.buses).forEach((t) => {
      t.disconnect();
    }), this.nodes = {}, this.buses = {}, this.output.reset();
  }
  duck(t, n, r = 0, s = 0.1, i = 1) {
    const u = [t].flat(), o = [r].flat(), a = [s].flat(), c = [i].flat();
    u.forEach((l, p) => {
      const d = this.nodes[l];
      if (d == null) {
        bs(new Error(`duck target orbit ${l} does not exist`), "superdough");
        return;
      }
      const g = o[p] ?? o[0], C = Math.max(a[p] ?? a[0], 2e-3), A = c[p] ?? c[0];
      d.duck(n, g, C, A);
    });
  }
  getOrbit(t, n) {
    return this.nodes[t] == null && (this.nodes[t] = new RF(this.audioContext), this.output.connectToDestination(this.nodes[t].output, n)), this.nodes[t];
  }
  getBus(t) {
    return this.buses[t] == null && (this.buses[t] = Ku(this.audioContext)), this.buses[t];
  }
}
const Yu = Object.freeze({
  NONE: 0,
  ASYM: 1,
  MIRROR: 2,
  BENDP: 3,
  BENDM: 4,
  BENDMP: 5,
  SYNC: 6,
  QUANT: 7,
  FOLD: 8,
  PWM: 9,
  ORBIT: 10,
  SPIN: 11,
  CHAOS: 12,
  PRIMES: 13,
  BINARY: 14,
  BROWNIAN: 15,
  RECIPROCAL: 16,
  WORMHOLE: 17,
  LOGISTIC: 18,
  SIGMOID: 19,
  FRACTAL: 20,
  FLIP: 21
}), Ou = /* @__PURE__ */ new Set();
function _2() {
  Ou.clear();
}
async function IF(e, t, n = 2048) {
  const r = `${e},${n}`;
  if (!Ou.has(r)) {
    const i = (await KF(e, t)).getChannelData(0), u = i.length, o = Math.max(1, Math.floor(u / n)), a = new Array(o);
    for (let c = 0; c < o; c++) {
      const l = c * n;
      a[c] = i.subarray(l, l + n);
    }
    return Ou.add(r), { frames: a, frameLen: n, numFrames: o, key: r };
  }
  return { frameLen: n, key: r };
}
function WF(e, t) {
  var n = 1024;
  if (e < n) return e + " B";
  var r = ["KiB", "MiB", "GiB", "TiB", "PiB", "EiB", "ZiB", "YiB"], s = -1;
  do
    e /= n, ++s;
  while (e >= n);
  return e.toFixed(1) + " " + r[s];
}
function zF(e) {
  const t = new DataView(e);
  let n = 12;
  for (; n + 8 <= t.byteLength; ) {
    const r = String.fromCharCode(t.getUint8(n), t.getUint8(n + 1), t.getUint8(n + 2), t.getUint8(n + 3)), s = t.getUint32(n + 4, !0);
    if (r === "fmt ")
      return t.getUint32(n + 12, !0);
    n += 8 + s + (s & 1);
  }
  return null;
}
async function HF(e) {
  const t = zF(e) || 44100;
  return await new OfflineAudioContext(1, 1, t).decodeAudioData(e);
}
const iu = {}, KF = (e, t) => {
  if (e = e.replace("#", "%23"), !iu[e]) {
    ot(`[wavetable] load table ${t}..`, "load-table", { url: e });
    const n = Date.now();
    iu[e] = fetch(e).then((r) => r.arrayBuffer()).then(async (r) => {
      const s = Date.now() - n, i = WF(r.byteLength);
      return ot(`[wavetable] load table ${t}... done! loaded ${i} in ${s}ms`, "loaded-table", { url: e }), await HF(r);
    });
  }
  return iu[e];
};
function X2(e, t = "") {
  if (!e.startsWith("github:"))
    throw new Error('expected "github:" at the start of pseudoUrl');
  let [n, r] = e.split("github:");
  return r = r.endsWith("/") ? r.slice(0, -1) : r, r.split("/").length === 2 && (r += "/main"), `https://raw.githubusercontent.com/${r}/${t}`;
}
const Pc = (e, t, n, r = {}) => (t = e._base || t, Object.entries(e).forEach(([s, i]) => {
  if (s === "_base") return !1;
  if (typeof i == "string" && (i = [i]), typeof i != "object")
    throw new Error("wrong json format for " + s);
  let u = t;
  u.startsWith("github:") && (u = X2(u, "")), i = i.map((o) => u + o).filter((o) => o.toLowerCase().endsWith(".wav") ? !0 : (ot(`[wavetable] skipping ${o} -- wavetables must be ".wav" format`), !1)), i.length && ia(s, i, { baseUrl: t, frameLen: n });
}));
function ia(e, t, n) {
  tn(
    e,
    (r, s, i, u) => L2(r, s, i, t, u, n?.frameLen ?? 2048),
    {
      type: "wavetable",
      tables: t,
      ...n
    }
  );
}
const YF = async (e, t, n, r = {}) => {
  if (n !== void 0) return Pc(n, e, t);
  e.startsWith("github:") && (e = X2(e, "strudel.json")), e.startsWith("local:") && (e = "http://localhost:5432");
  const s = o2(e);
  if (typeof fetch == "function" && !(typeof fetch > "u"))
    return fetch(e).then((i) => i.json()).then((i) => Pc(i, s, t, r)).catch((i) => {
      throw console.error(i), new Error(`error loading "${e}"`);
    });
};
async function L2(e, t, n, r, s, i) {
  const { s: u, n: o = 0, duration: a, clip: c } = t, l = Me(), [p, d, g, C] = Vt([t.attack, t.decay, t.sustain, t.release]);
  let { warpmode: A } = t;
  typeof A == "string" && (A = Yu[A.toUpperCase()] ?? Yu.NONE);
  const v = zn(t), { url: k, label: G } = u2(t, r), R = await IF(k, G, i);
  let w = e + a;
  c !== void 0 && (w = Math.min(e + c * a, w));
  const F = w + C, B = F + 0.01, _ = {
    begin: e,
    end: B,
    frequency: v,
    freqspread: t.detune,
    position: t.wt,
    warp: t.warp,
    warpMode: A,
    voices: Math.max(t.unison ?? 1, 1),
    panspread: t.spread,
    phaserand: t.wtphaserand ?? t.unison > 1 ? 1 : 0
  }, Y = Es("wavetable", () => new AudioWorkletNode(l, "wavetable-oscillator-processor", { outputChannelCount: [2] }));
  if (Object.entries(_).forEach(([st, ne]) => {
    const Ne = Y.parameters.get(st), De = ne !== void 0 ? ne : Ne.defaultValue;
    Ne.value = De;
  }), Y.port.postMessage({ type: "initialize", payload: R }), l.currentTime > e) {
    ot(`[wavetable] still loading sound "${u}:${o}"`, "highlight");
    return;
  }
  const Z = [t.wtattack, t.wtdecay, t.wtsustain, t.wtrelease], J = [t.warpattack, t.warpdecay, t.warpsustain, t.warprelease], I = Y.parameters, z = I.get("position"), Q = I.get("warp");
  let ye = t.wtrate;
  t.wtsync != null && (ye = s * t.wtsync);
  const ue = Hu(
    l,
    z,
    e,
    F,
    {
      offset: t.wt,
      amount: t.wtenv,
      defaultAmount: 0.5,
      values: Z,
      holdEnd: w,
      defaultValues: [0, 0.5, 0, 0.1]
    },
    {
      frequency: ye,
      depth: t.wtdepth,
      defaultDepth: 0.5,
      shape: t.wtshape,
      skew: t.wtskew,
      dcoffset: t.wtdc ?? 0
    }
  );
  let ae = t.warprate;
  t.warpsync != null && (ae = ae = s * t.warpsync);
  const se = Hu(
    l,
    Q,
    e,
    F,
    {
      offset: t.warp,
      amount: t.warpenv,
      defaultAmount: 0.5,
      values: J,
      holdEnd: w,
      defaultValues: [0, 0.5, 0, 0.1]
    },
    {
      frequency: ae,
      depth: t.warpdepth,
      defaultDepth: 0.5,
      shape: t.warpshape,
      skew: t.warpskew,
      dcoffset: t.warpdc ?? 0
    }
  ), Te = Gr(Y.parameters.get("detune"), t, e), nt = Cs(Y.parameters.get("frequency"), t, e), ht = l.createGain(), j = Y.connect(ht);
  Lt(j.gain, p, d, g, C, 0, 0.3, e, w, "linear"), Br(Y.parameters.get("detune"), t, e, w);
  const te = {
    node: j,
    nodes: {
      source: [Y],
      wt_lfo: [ue],
      warp_lfo: [se],
      ...nt?.nodes,
      ...Te?.nodes
    }
  }, xe = ln(
    l,
    () => {
      Jo(Y), Te?.stop(), nt?.stop(), Se(ue), Se(se), n();
    },
    e,
    B
  );
  return te.stop = (st) => {
    xe.stop(st);
  }, te;
}
const ua = 128, ju = "System Standard";
let oa = ua;
function V2(e) {
  oa = parseInt(e) ?? ua;
}
let aa = !1;
function Z2(e) {
  aa = e == !0;
}
const Ot = xF();
function tn(e, t, n = {}) {
  e = e.toLowerCase().replace(/\s+/g, "_"), Ot.setKey(e, { onTrigger: t, data: n });
}
let R2 = (e) => e;
function cn(e) {
  return R2(e);
}
function OF(e) {
  R2 = e;
}
function Uu(e) {
  for (const n in e)
    e[n.toLowerCase()] = e[n];
  const t = Ot.get();
  for (const n in t) {
    const [r, s] = n.split("_");
    if (!s) continue;
    const i = e[r];
    if (i) {
      if (typeof i == "string")
        t[`${i}_${s}`.toLowerCase()] = t[n];
      else if (Array.isArray(i))
        for (const u of i)
          t[`${u}_${s}`.toLowerCase()] = t[n];
    }
  }
  Ot.set({ ...t });
}
async function jF(e) {
  const n = await (await fetch(e)).json();
  Uu(n);
}
async function UF(...e) {
  switch (e.length) {
    case 1:
      return typeof e[0] == "string" ? jF(e[0]) : Uu(e[0]);
    case 2:
      return Uu({ [e[0]]: e[1] });
    default:
      throw new Error("aliasMap expects 1 or 2 arguments, received " + e.length);
  }
}
function JF(e, t) {
  if (rr(e) == null) {
    ot("soundAlias: original sound not found");
    return;
  }
  Ot.setKey(t, rr(e));
}
function rr(e) {
  return typeof e != "string" ? (console.warn(`getSound: expected string got "${e}". fall back to triangle`), Ot.get().triangle) : Ot.get()[e.toLowerCase()];
}
const T2 = async () => {
  const e = await navigator.mediaDevices.getUserMedia({ audio: !0 });
  let t;
  try {
    t = await navigator.mediaDevices.enumerateDevices();
  } finally {
    e.getTracks().forEach((r) => r.stop());
  }
  t = t.filter((r) => r.kind === "audiooutput" && r.deviceId !== "default");
  const n = /* @__PURE__ */ new Map();
  return n.set(ju, ""), t.forEach((r) => {
    n.set(r.label, r.deviceId);
  }), n;
};
let ws = {
  s: "triangle",
  gain: 0.8,
  postgain: 1,
  density: ".03",
  channels: [1, 2],
  phaserdepth: 0.75,
  shapevol: 1,
  distortvol: 1,
  distorttype: 0,
  delay: 0,
  busgain: 1,
  byteBeatExpression: "0",
  delayfeedback: 0.5,
  delaysync: 3 / 16,
  orbit: 1,
  i: 1,
  velocity: 1,
  fft: 8,
  tremolodepth: 1,
  tremolophase: 0,
  release: 0.01
};
const qF = Object.freeze({ ...ws });
function QF(e, t) {
  ws[e] = t;
}
function $F() {
  ws = { ...qF };
}
let ca = new Map(Object.entries(ws));
function la(e, t) {
  ca.set(e, t);
}
function rt(e) {
  return ca.get(e);
}
function e7(e) {
  Object.keys(e).forEach((t) => {
    la(t, e[t]);
  });
}
function N2() {
  ca = new Map(Object.entries(ws));
}
function t7(e) {
  N2(), e === "1.0" && la("fanchor", 0.5);
}
const n7 = () => Ot.set({});
let I2 = [];
function r7(e) {
  I2.push(e);
}
let Os;
function W2() {
  if (!Os) {
    const e = Me(), t = I2.concat([vF]);
    Os = Promise.all(t.map((n) => e.audioWorklet.addModule(n))).then(
      () => Os = void 0
    );
  }
  return Os;
}
let ai;
async function s7() {
  const { SalatRepl: e } = await import("./index-7k0k-Pny.js");
  return ot("[kabelsalat] ready"), ai = new e({ localScope: !0 }), ai;
}
async function ha(e = {}) {
  const {
    disableWorklets: t = !1,
    maxPolyphony: n,
    audioDeviceName: r = ju,
    multiChannelOrbits: s = !1
  } = e;
  if (V2(n), Z2(s), _2(), typeof window > "u")
    return;
  const i = Me();
  if (r != null && r != ju)
    try {
      const o = (await T2()).get(r), a = (o ?? "").length > 0;
      i.sinkId !== o && a && await i.setSinkId(o), ot(
        `[superdough] Audio Device set to ${r}, it might take a few seconds before audio plays on all output channels`
      );
    } catch {
      ot("[superdough] failed to set audio interface", "warning");
    }
  if (!i instanceof OfflineAudioContext && await i.resume(), t) {
    ot("[superdough]: AudioWorklets disabled with disableWorklets");
    return;
  }
  try {
    await W2(), ot("[superdough] AudioWorklets loaded");
  } catch (u) {
    console.warn("could not load AudioWorklet effects", u);
  }
  await s7(), ot("[superdough] ready");
}
let uu;
async function z2(e) {
  return uu || (uu = new Promise((t) => {
    document.addEventListener("mousedown", async function n() {
      document.removeEventListener("mousedown", n), await ha(e), t();
    });
  })), uu;
}
let ir;
function Ln() {
  return ir == null && (ir = new k2(Me())), ir;
}
function Ju(e) {
  return ir = e, ir;
}
function i7(e, t) {
  Ln().output.connectToDestination(e, t);
}
function u7(e) {
  const t = Ln();
  if (t?.output?.destinationGain) {
    const n = Math.max(0, Math.min(1, e));
    t.output.destinationGain.gain.value = n;
  }
}
function o7() {
  return Ln()?.output?.destinationGain?.gain?.value ?? 1;
}
function a7(e) {
  Ln()?.output?.startRecording(e);
}
function c7(e) {
  Ln()?.output?.stopRecording(e);
}
function l7() {
  return Ln()?.output?.isRecording ?? !1;
}
function h7(e, t, n = 1, r = 0.5, s = 1e3, i = 2e3) {
  const u = Me(), o = Zr(u, { frequency: n, depth: i * 2, begin: e, end: t }), a = 1;
  let c = 282;
  const l = [];
  for (let p = 0; p < a; p++) {
    const d = Es("filter", () => u.createBiquadFilter());
    d.type = "notch", d.gain.value = 1, d.frequency.value = s + c, d.Q.value = 2 - Math.min(Math.max(r * 2, 0), 1.9), o.connect(d.detune), c += 282, l.push(d);
  }
  return { filterChain: l, lfo: o };
}
function f7(e) {
  e = e ?? 0;
  const t = ["12db", "ladder", "24db"];
  return typeof e == "number" ? t[Math.floor(i2(e, t.length))] : e;
}
let Pt = {}, ur = {};
function H2(e, t = 1024, n = 0.5) {
  if (!Pt[e] || Pt[e].context != Me()) {
    const r = Me().createAnalyser();
    r.fftSize = t, r.smoothingTimeConstant = n, Pt[e] = r, ur[e] = new Float32Array(Pt[e].frequencyBinCount);
  }
  return Pt[e].fftSize !== t && (Pt[e].fftSize = t, ur[e] = new Float32Array(Pt[e].frequencyBinCount)), Pt[e];
}
function xi(e = "time", t = 1) {
  const n = {
    time: () => Pt[t]?.getFloatTimeDomainData(ur[t]),
    frequency: () => Pt[t]?.getFloatFrequencyData(ur[t])
  }[e];
  if (!n)
    throw new Error(`getAnalyzerData: ${e} not supported. use one of ${Object.keys(n).join(", ")}`);
  return n(), ur[t];
}
function K2() {
  ir?.reset(), Pt = {}, ur = {};
}
let Qr = /* @__PURE__ */ new Map();
function vc(e) {
  return (Array.isArray(e) ? e : [e]).map((t) => t - 1);
}
class p7 {
  constructor() {
    this.audioNodes = [], this.tails = [];
  }
  connect(...t) {
    return t.forEach((n) => {
      this.tails.forEach((r) => {
        r.connect(n);
      });
    }), this.tails = t, this.audioNodes.push(...t), this;
  }
  connectOne(t, n) {
    return this.tails[t].connect(n), this.tails[t] = n, this.audioNodes.push(n), this;
  }
  releaseNodes() {
    this.audioNodes.forEach((t) => Ox(t) ? Jo(t) : Se(t)), this.audioNodes = [], this.tails = [];
  }
}
const d7 = (e) => {
  if (!ai)
    throw new Error("kabelsalat not loaded");
  return ai.evaluate(e).compile({ log: !1 });
}, fa = async (e, t, n, r = 0.5, s = 0.5) => {
  const i = { main: {} }, u = Me(), o = Ln();
  let { stretch: a } = e;
  if (a != null && (t = t - 0.04), typeof e != "object")
    throw new Error(
      `expected hap.value to be an object, but got "${e}". Hint: append .note() or .s() to the end`,
      "error"
    );
  if (e.duration = n, t < u.currentTime) {
    console.warn(
      `[superdough]: cannot schedule sounds in the past (target: ${t.toFixed(2)}, now: ${u.currentTime.toFixed(2)})`
    );
    return;
  }
  let {
    s: c = rt("s"),
    bank: l,
    source: p,
    postgain: d = rt("postgain"),
    duckorbit: g,
    duckonset: C,
    duckattack: A,
    duckdepth: v,
    djf: k,
    release: G = rt("release"),
    dry: R,
    delay: w = rt("delay"),
    delayfeedback: F = rt("delayfeedback"),
    delaysync: B = rt("delaysync"),
    delaytime: _,
    orbit: X = rt("orbit"),
    bus: Y,
    busgain: Z = rt("busgain"),
    room: J,
    roomfade: I,
    roomlp: z,
    roomdim: Q,
    roomsize: ye,
    ir: ue,
    irspeed: ae,
    irbegin: se,
    i: Te = rt("i"),
    analyze: nt,
    // analyser wet
    fft: ht = rt("fft"),
    // fftSize 0 - 10
    FX: j = [],
    FXrelease: te
  } = e;
  _ = _ ?? gc(B, r);
  const xe = vc(
    aa && X > 0 ? [X * 2 - 1, X * 2] : rt("channels")
  ), st = e.channels != null ? vc(e.channels) : xe, ne = o.getOrbit(X, st);
  g != null && o.duck(g, t, C, A, v), d = cn(d), w = cn(w), Z = cn(Z);
  const Ne = t + n, De = Math.max(G, te ?? 0), Xe = Ne + De, at = Math.round(Math.random() * 1e6);
  for (let re = 0; re <= Qr.size - oa; re++) {
    const U = Qr.entries().next(), ze = U.value[1].deref(), fe = U.value[0], Re = t + 0.25;
    ze?.node?.gain?.linearRampToValueAtTime(0, Re), ze?.stop?.(Re), Qr.delete(fe);
  }
  if (["-", "~", "_"].includes(c))
    return;
  l && c && (c = `${l}_${c}`, e.s = c);
  const he = new p7();
  let Le;
  if (p)
    Le = p(t, e, n, r), i.main.source = [Le];
  else if (rr(c)) {
    const { onTrigger: re } = rr(c), ze = await re(t, e, () => ln(
      u,
      () => {
        he.releaseNodes(), Qr.delete(at);
      },
      0,
      Xe
    ), r);
    ze && (Le = ze.node, Qr.set(at, new WeakRef(ze)), i.main = { ...i.main, ...ze.nodes });
  } else
    throw new Error(`sound ${c} not found! Is it loaded?`);
  if (!Le)
    return;
  if (u.currentTime > t) {
    ot("[webaudio] skip hap: still loading", u.currentTime - t);
    return;
  }
  he.connect(Le), j = [...j, e];
  for (let [re, U] of Object.entries(j)) {
    const ze = re == j.length - 1 ? "main" : re;
    i[ze] ??= {};
    const fe = i[ze];
    let {
      gain: Re = rt("gain"),
      velocity: bt = rt("velocity"),
      shapevol: on = rt("shapevol"),
      distorttype: Zn = rt("distorttype"),
      distortvol: an = rt("distortvol"),
      tremolodepth: xt = rt("tremolodepth"),
      phaserdepth: An = rt("phaserdepth"),
      delay: Fe = rt("delay"),
      delayfeedback: Oe = rt("delayfeedback"),
      delaysync: me = rt("delaysync"),
      delaytime: Je,
      i: He = rt("i")
    } = U;
    if (Re = cn(Sn(Re, 1)), on = cn(on), an = cn(an), bt = cn(bt), xt = cn(xt), Re *= bt, Je = Je ?? gc(me, r), U.workletSrc !== void 0) {
      const pe = Gt(u, "generic-processor", {}, { outputChannelCount: [2] });
      he.connect(pe);
      const be = U.workletSrc.replace(/\bpat\[(\d+)\]/g, (Ie, _t) => U.workletInputs[_t]).replaceAll("sFreq", zn(e)).replaceAll("sGate", `cc('strudel-gate-${at}')`), { src: qe, ugens: je, registers: Ee } = d7(be);
      pe.port.postMessage({ src: qe, schema: { ugens: je, registers: Ee }, start: t, gateEnd: Ne, end: Xe });
    }
    if (U.stretch !== void 0) {
      const pe = Gt(u, "phase-vocoder-processor", { pitchFactor: U.stretch });
      he.connect(pe), fe.stretch = [pe];
    }
    if (U.transient !== void 0) {
      const pe = Gt(
        u,
        "transient-processor",
        {},
        {
          processorOptions: {
            attack: U.transient,
            sustain: U.transsustain,
            begin: t,
            end: Xe
          }
        }
      );
      he.connect(pe), fe.transient = pe;
    }
    const $n = Ke(Re);
    fe.gain = [$n], he.connect($n);
    const er = f7(e.ftype), ft = (pe) => l2(u, t, Ne, pe, r, s);
    if (U.cutoff !== void 0) {
      const be = ru(U, {
        frequency: "cutoff",
        q: "resonance",
        attack: "lpattack",
        decay: "lpdecay",
        sustain: "lpsustain",
        release: "lprelease",
        env: "lpenv",
        anchor: "fanchor",
        model: "ftype",
        drive: "drive",
        rate: "lprate",
        sync: "lpsync",
        depth: "lpdepth",
        depthfrequency: "lpdepthfrequency",
        shape: "lpshape",
        dcoffset: "lpdc",
        skew: "lpskew"
      });
      be.type = "lowpass";
      const { filter: qe, lfo: je } = ft(be);
      if (fe.lpf = [qe], fe.lpf_lfo = [je], he.connect(qe), je && he.audioNodes.push(je), er === "24db") {
        const { filter: Ee, lfo: Ie } = ft(be);
        fe.lpf.push(Ee), fe.lpf_lfo.push(Ie), he.connect(Ee), Ie && he.audioNodes.push(Ie);
      }
    }
    if (U.hcutoff !== void 0) {
      const be = ru(U, {
        frequency: "hcutoff",
        q: "hresonance",
        attack: "hpattack",
        decay: "hpdecay",
        sustain: "hpsustain",
        release: "hprelease",
        env: "hpenv",
        anchor: "fanchor",
        model: "ftype",
        drive: "drive",
        rate: "hprate",
        sync: "hpsync",
        depth: "hpdepth",
        depthfrequency: "hpdepthfrequency",
        shape: "hpshape",
        dcoffset: "hpdc",
        skew: "hpskew"
      });
      be.type = "highpass";
      const { filter: qe, lfo: je } = ft(be);
      if (fe.hpf = [qe], fe.hpf_lfo = [je], je && he.audioNodes.push(je), he.connect(qe), er === "24db") {
        const { filter: Ee, lfo: Ie } = ft(be);
        fe.hpf.push(Ee), fe.hpf_lfo.push(Ie), he.connect(Ee), Ie && he.audioNodes.push(Ie);
      }
    }
    if (U.bandf !== void 0) {
      const be = ru(U, {
        frequency: "bandf",
        q: "bandq",
        attack: "bpattack",
        decay: "bpdecay",
        sustain: "bpsustain",
        release: "bprelease",
        env: "bpenv",
        anchor: "fanchor",
        model: "ftype",
        drive: "drive",
        rate: "bprate",
        sync: "bpsync",
        depth: "bpdepth",
        depthfrequency: "bpdepthfrequency",
        shape: "bpshape",
        dcoffset: "bpdc",
        skew: "bpskew"
      });
      be.type = "bandpass";
      const { filter: qe, lfo: je } = ft(be);
      if (fe.bpf = [qe], fe.bpf_lfo = [je], he.connect(qe), je && he.audioNodes.push(je), er === "24db") {
        const { filter: Ee, lfo: Ie } = ft(be);
        fe.bpf.push(Ee), fe.bpf_lfo.push(Ie), he.connect(Ee), Ie && he.audioNodes.push(Ie);
      }
    }
    if (U.vowel !== void 0) {
      const pe = u.createVowelFilter(U.vowel);
      fe.vowel = pe.filters, he.connect(pe);
    }
    if (U.coarse !== void 0) {
      const pe = Gt(u, "coarse-processor", { coarse: U.coarse });
      fe.coarse = [pe], he.connect(pe);
    }
    if (U.crush !== void 0) {
      const pe = Gt(u, "crush-processor", { crush: U.crush });
      fe.crush = [pe], he.connect(pe);
    }
    if (U.shape !== void 0) {
      const pe = Gt(u, "shape-processor", { shape: U.shape, postgain: on });
      fe.shape = [pe], he.connect(pe);
    }
    if (U.distort !== void 0) {
      const pe = m2(U.distort, an, Zn);
      fe.distort = [pe], he.connect(pe);
    }
    let Rn = U.tremolo;
    if (U.tremolosync != null && (Rn = r * U.tremolosync), Rn !== void 0) {
      const pe = Math.max(1 - xt, 0), be = new GainNode(u, { gain: pe }), qe = s / r, je = Zr(u, {
        skew: U.tremoloskew ?? (U.tremoloshape != null ? 0.5 : 1),
        frequency: Rn,
        depth: xt,
        time: qe,
        dcoffset: 0,
        shape: U.tremoloshape,
        phaseoffset: U.tremolophase,
        min: 0,
        max: 1,
        curve: 1.5,
        begin: t,
        end: Xe
      });
      fe.tremolo = [je], fe.tremolo_gain = [be], je.connect(be.gain), he.audioNodes.push(je), he.connect(be);
    }
    if (U.compressor !== void 0) {
      const pe = c2(
        u,
        U.compressor,
        U.compressorRatio,
        U.compressorKnee,
        U.compressorAttack,
        U.compressorRelease
      );
      fe.compressor = [pe], he.connect(pe);
    }
    if (U.pan !== void 0) {
      const pe = u.createStereoPanner();
      fe.pan = [pe], pe.pan.value = 2 * U.pan - 1, he.connect(pe);
    }
    if (U.phaserrate !== void 0 && An > 0) {
      const { filterChain: pe, lfo: be } = h7(
        t,
        Xe,
        U.phaserrate,
        An,
        U.phasercenter,
        U.phasersweep
      );
      fe.phaser = [...pe], fe.phaser_lfo = [be], pe.forEach((qe) => he.connect(qe)), he.audioNodes.push(be);
    }
    if (ze !== "main" && Fe > 0 && Je > 0 && Oe > 0) {
      const pe = Ke(1);
      Oe = fn(Oe, 0, 0.98);
      const be = u.createFeedbackDelay(1, Je, Oe), qe = Ke(Fe), je = Ke(U.dry ?? 1), Ee = new GainNode(u, { gain: 1, channelCount: 2, channelCountMode: "explicit" });
      he.connect(pe).connect(je, be).connectOne(1, qe).connect(Ee), he.audioNodes.push(be.feedbackGain, be.delayGain), fe.delay = [be], fe.delay_mix = [qe];
    }
    if (ze !== "main" && U.room > 0) {
      let pe;
      if (U.ir !== void 0) {
        let _t, Xt = rr(U.ir);
        Array.isArray(Xt) ? _t = Xt.data.samples[U.i % Xt.data.samples.length] : typeof Xt == "object" && (_t = Object.values(Xt.data.samples).flat()[He % Object.values(Xt.data.samples).length]), pe = await oi(_t, u, U.ir, 0);
      }
      const be = Ke(1), qe = u.createReverb(
        U.roomsize,
        U.roomfade,
        U.roomlp,
        U.roomdim,
        pe,
        U.irspeed,
        U.irbegin
      ), je = Ke(U.room), Ee = Ke(U.dry ?? 1), Ie = new GainNode(u, { gain: 1, channelCount: 2, channelCountMode: "explicit" });
      he.connect(be).connect(Ee, qe).connectOne(1, je).connect(Ie), fe.room = [qe], fe.room_mix = [je];
    }
  }
  if (te !== void 0 && te > G) {
    const re = Ke(1);
    re.gain.setValueAtTime(1, Ne + G), re.gain.linearRampToValueAtTime(0, Xe), he.connect(re);
  }
  const At = new GainNode(u, { gain: d });
  if (i.main.post = [At], he.connect(At), w > 0 && _ > 0 && F > 0) {
    const re = ne.getDelay(_, F, t);
    i.main.delay = [re];
    const U = ne.sendDelay(At, w);
    i.main.delay_mix = [U], he.audioNodes.push(U);
  }
  if (J > 0) {
    let re;
    if (ue !== void 0) {
      let fe, Re = rr(ue);
      Array.isArray(Re) ? fe = Re.data.samples[Te % Re.data.samples.length] : typeof Re == "object" && (fe = Object.values(Re.data.samples).flat()[Te % Object.values(Re.data.samples).length]), re = await oi(fe, u, ue, 0);
    }
    const U = ne.getReverb(ye, I, z, Q, re, ae, se);
    i.main.room = [U];
    const ze = ne.sendReverb(At, J);
    i.main.room_mix = [ze], he.audioNodes.push(ze);
  }
  if (Y != null) {
    const re = o.getBus(Y), U = Ms(At, re, Z);
    he.audioNodes.push(U);
  }
  if (k != null) {
    const re = ne.getDjf(k, t);
    i.main.djf = [re];
  }
  if (nt && !(u instanceof OfflineAudioContext)) {
    const re = H2(nt, 2 ** (ht + 5)), U = Ms(At, re, 1);
    he.audioNodes.push(U);
  }
  if (R != null) {
    R = cn(R);
    const re = new GainNode(u, { gain: R });
    he.connect(re), ne.connectToOutput(re);
  } else
    ne.connectToOutput(At);
  j.forEach((re, U) => {
    const ze = U === j.length - 1 ? "main" : U;
    if (re.lfo)
      for (const fe of re.lfo.__ids) {
        const Re = re.lfo[fe];
        Re.fxi ??= ze;
        const bt = y2(
          fe,
          {
            ...Re,
            cps: r,
            cycle: s,
            begin: t,
            end: Xe
          },
          i
        );
        bt && he.audioNodes.push(bt);
      }
    if (re.env)
      for (const fe of re.env.__ids) {
        const Re = re.env[fe];
        Re.fxi ??= ze;
        const bt = b2(
          fe,
          {
            ...Re,
            begin: t,
            end: Xe
          },
          i
        );
        bt && he.audioNodes.push(bt);
      }
    if (re.bmod)
      for (const fe of re.bmod.__ids) {
        const Re = re.bmod[fe];
        Re.fxi ??= ze;
        const { toCleanup: bt } = M2({ ...Re, begin: t }, i, ir);
        he.audioNodes.push(...bt);
      }
  });
}, m7 = ["triangle", "square", "sawtooth", "sine", "user", "one"], g7 = [
  ["tri", "triangle"],
  ["sqr", "square"],
  ["saw", "sawtooth"],
  ["sin", "sine"]
];
function y7(e, t) {
  const n = e, r = new Float32Array(t);
  for (let s = 0; s < t; s++) {
    const i = s * 2 / t - 1;
    r[s] = Math.tanh(i * n);
  }
  return r;
}
function Y2() {
  [...m7].forEach((e) => {
    tn(
      e,
      (t, n, r) => {
        const [s, i, u, o] = Vt(
          [n.attack, n.decay, n.sustain, n.release],
          "linear",
          [1e-3, 0.05, 0.6, 0.01]
        ), a = Ke(0.3), c = j2(e, t, n, () => {
          Se(a), r();
        }), { node: l, nodes: p, stop: d, triggerRelease: g } = c, { duration: C } = n, A = Ke(1), v = l.connect(a).connect(A), k = t + C;
        Lt(v.gain, s, i, u, o, 0, 1, t, k, "linear");
        const G = k + o + 0.01;
        return g?.(G), d(G), {
          node: v,
          nodes: p,
          stop: (R) => {
            d(R);
          }
        };
      },
      { type: "synth", prebake: !0 }
    );
  }), tn(
    "sbd",
    (e, t, n) => {
      const { duration: r, decay: s = 0.5, pdecay: i = 0.5, penv: u = 36, clip: o } = t, a = Me(), c = 0.02, l = 1.2, p = 0.025, d = 1, g = a.createOscillator();
      g.type = "triangle", g.frequency.value = zn(t, 29), g.detune.setValueAtTime(u * 100, 0), g.detune.setValueAtTime(u * 100, e), g.detune.exponentialRampToValueAtTime(1e-3, e + i);
      const C = Ke(1);
      C.gain.setValueAtTime(1, e + c), C.gain.exponentialRampToValueAtTime(1e-3, e + c + s), g.start(e);
      const A = zu("brown", e, 2), v = Ke(1);
      v.gain.setValueAtTime(l, e), v.gain.exponentialRampToValueAtTime(1e-3, e + p);
      const k = new WaveShaperNode(a);
      k.curve = y7(2, a.sampleRate);
      const G = Ke(d);
      pn(g, () => {
        Se(g), Se(C), Se(k), Se(A.node), Se(v), Se(G), n();
      });
      const R = g.connect(k).connect(C).connect(G);
      A.node.connect(v).connect(G);
      let F = e + s + 0.01;
      return o != null && (F = Math.min(e + o * r, F)), G.gain.setValueAtTime(d, F - 0.01), G.gain.linearRampToValueAtTime(0, F), g.stop(F), A.stop(F), {
        node: R,
        nodes: { source: [g] },
        stop: (B) => {
          g.stop(B);
        }
      };
    },
    { type: "synth", prebake: !0 }
  ), tn(
    "supersaw",
    (e, t, n) => {
      const r = Me();
      let { duration: s, n: i, unison: u = 5, spread: o = 0.6, detune: a } = t;
      a = a ?? i ?? 0.18;
      const c = zn(t), [l, p, d, g] = Vt(
        [t.attack, t.decay, t.sustain, t.release],
        "linear",
        [1e-3, 0.05, 0.6, 0.01]
      ), C = e + s, A = C + g + 0.01, v = fn(u, 1, 100);
      let k = v > 1 ? fn(o, 0, 1) : 0;
      const G = {
        frequency: c,
        begin: e,
        end: A,
        freqspread: a,
        voices: v,
        panspread: k
      }, w = Es("supersaw", () => new AudioWorkletNode(r, "supersaw-oscillator", { outputChannelCount: [2] }));
      Object.entries(G).forEach(([Z, J]) => {
        const I = w.parameters.get(Z), z = J !== void 0 ? J : I.defaultValue;
        I.value = z;
      }), w.port.postMessage({ type: "initialize" });
      const F = 1 / Math.sqrt(v);
      Br(w.parameters.get("detune"), t, e, C);
      const B = Gr(w.parameters.get("detune"), t, e), _ = Cs(w.parameters.get("frequency"), t, e);
      let X = Ke(1);
      X = w.connect(X), Lt(X.gain, l, p, d, g, 0, 0.3 * F, e, C, "linear");
      let Y = ln(
        r,
        () => {
          Jo(w), n(), _?.stop(), B?.stop();
        },
        e,
        A
      );
      return {
        node: X,
        nodes: { source: [w], ..._?.nodes, ...B?.nodes },
        stop: (Z) => {
          Y.stop(Z);
        }
      };
    },
    { prebake: !0, type: "synth" }
  ), tn(
    "bytebeat",
    (e, t, n) => {
      const r = [
        "(t%255 >= t/255%255)*255",
        "(t*(t*8%60 <= 300)|(-t)*(t*4%512 < 256))+t/400",
        "t",
        "t*(t >> 10^t)",
        "t&128",
        "t&t>>8",
        "((t%255+t%128+t%64+t%32+t%16+t%127.8+t%64.8+t%32.8+t%16.8)/3)",
        "((t%64+t%63.8+t%64.15+t%64.35+t%63.5)/1.25)",
        "(t&(t>>7)-t)",
        "(sin(t*PI/128)*127+127)",
        "((t^t/2+t+64*(sin((t*PI/64)+(t*PI/32768))+64))%128*2)",
        "((t^t/2+t+64*(cos >> 0))%127.85*2)",
        "((t^t/2+t+64)%128*2)",
        "(((t * .25)^(t * .25)/100+(t * .25))%128)*2",
        "((t^t/2+t+64)%7 * 24)"
      ], { n: s = 0 } = t, i = zn(t), { byteBeatExpression: u = r[s % r.length], byteBeatStartTime: o } = t, a = Me();
      let { duration: c } = t;
      const [l, p, d, g] = Vt(
        [t.attack, t.decay, t.sustain, t.release],
        "linear",
        [1e-3, 0.05, 0.6, 0.01]
      ), C = e + c, A = C + g + 0.01;
      let v = Gt(
        a,
        "byte-beat-processor",
        {
          frequency: i,
          begin: e,
          end: A
        },
        {
          outputChannelCount: [2]
        }
      );
      v.port.postMessage({ codeText: u, byteBeatStartTime: o, frequency: i });
      let k = Ke(1);
      k = v.connect(k), Lt(k.gain, l, p, d, g, 0, 1, e, C, "linear");
      let G = ln(
        a,
        () => {
          Se(v), n();
        },
        e,
        A
      );
      return {
        node: k,
        source: v,
        stop: (R) => {
          G.stop(R);
        }
      };
    },
    { prebake: !0, type: "synth" }
  ), tn(
    "pulse",
    (e, t, n) => {
      const r = Me();
      let { pwrate: s, pwsweep: i } = t;
      i == null && (s != null ? i = 0.3 : i = 0), s == null && i != null && (s = 1);
      let { duration: u, pw: o = 0.5 } = t;
      const a = zn(t), [c, l, p, d] = Vt(
        [t.attack, t.decay, t.sustain, t.release],
        "linear",
        [1e-3, 0.05, 0.6, 0.01]
      ), g = e + u, C = g + d + 0.01;
      let A = Gt(
        r,
        "pulse-oscillator",
        {
          frequency: a,
          begin: e,
          end: C,
          pulsewidth: o
        },
        {
          outputChannelCount: [2]
        }
      );
      Br(A.parameters.get("detune"), t, e, g);
      const v = Gr(A.parameters.get("detune"), t, e), k = Cs(A.parameters.get("frequency"), t, e);
      let G = Ke(1);
      G = A.connect(G), Lt(G.gain, c, l, p, d, 0, 1, e, g, "linear");
      let R;
      i != 0 && (R = Zr(r, { frequency: s, depth: i, begin: e, end: C }), R.connect(A.parameters.get("pulsewidth")));
      let w = ln(
        r,
        () => {
          Se(A), Se(R), n(), k?.stop(), v?.stop();
        },
        e,
        C
      );
      return {
        node: G,
        nodes: { source: [A], pw_lfo: [R], ...k?.nodes, ...v?.nodes },
        stop: (F) => {
          w.stop(F);
        }
      };
    },
    { prebake: !0, type: "synth" }
  ), tn(
    "bus",
    (e, t, n) => {
      const r = Me(), [s, i, u, o] = Vt(
        [t.attack, t.decay, t.sustain, t.release],
        "linear",
        [1e-3, 0.05, 1, 0.01]
      ), a = e + t.duration, c = a + o + 0.01, l = Ln().getBus(t.n ?? 0), p = l.connect(Ke(0));
      Lt(p.gain, s, i, u, o, 0, 1, e, a, "linear");
      const d = ln(
        r,
        () => {
          l.disconnect(p), n();
        },
        e,
        c
      );
      return {
        node: p,
        nodes: { source: [l] },
        stop: (g) => {
          d.stop(g);
        }
      };
    },
    { prebake: !0, type: "input" }
  ), [...qo].forEach((e) => {
    tn(
      e,
      (t, n, r) => {
        const [s, i, u, o] = Vt(
          [n.attack, n.decay, n.sustain, n.release],
          "linear",
          [1e-3, 0.05, 0.6, 0.01]
        );
        let a, { density: c } = n;
        a = zu(e, t, c);
        let { node: l, stop: p, triggerRelease: d } = a;
        const g = Ke(0.3), { duration: C } = n;
        pn(l, () => {
          Se(l), Se(g), r();
        });
        const A = Ke(1);
        let v = l.connect(g).connect(A);
        const k = t + C;
        Lt(v.gain, s, i, u, o, 0, 1, t, k, "linear");
        const G = k + o + 0.01;
        return d?.(G), p(G), {
          node: v,
          nodes: { source: [l] },
          stop: (R) => {
            p(R);
          }
        };
      },
      { type: "synth", prebake: !0 }
    );
  }), g7.forEach(([e, t]) => Ot.set({ ...Ot.get(), [e]: Ot.get()[t] }));
}
const Dc = 2 * Math.PI;
function O2(e, t, n) {
  e = typeof e == "object" ? e : new Float32Array(e).fill(1);
  const s = e.length, i = new Float32Array(s + 1), u = new Float32Array(s + 1), o = Me(), a = o.createOscillator(), c = {
    sawtooth: (p) => [0, -1 / p],
    square: (p) => [0, p % 2 === 0 ? 0 : 1 / p],
    triangle: (p) => [p % 2 === 0 ? 0 : 1 / (p * p), 0],
    user: (p) => [0, 1]
  };
  if (!c[n])
    throw new Error(`unknown wave type ${n}`);
  for (let p = 0; p < s; p++) {
    const d = e[p], [g, C] = c[n](p + 1), A = t?.[p] ?? 0;
    let v = g * d, k = C * d;
    if (A !== 0) {
      const G = Math.cos(Dc * A), R = Math.sin(Dc * A), w = v, F = k;
      v = G * w - R * F, k = R * w + G * F;
    }
    i[p + 1] = v, u[p + 1] = k;
  }
  const l = o.createPeriodicWave(i, u);
  return a.setPeriodicWave(l), a;
}
function j2(e, t, n, r) {
  const { duration: s, noise: i = 0 } = n, u = n.partials ?? n.n;
  let o;
  if (e === "user" && !u && (ot(
    "[superdough] Synth 'user' was selected, but partials not specified. Defaulting to triangle. Use pat.partials to setup custom waveform"
  ), e = "triangle"), e = e === "user" && !u ? "triangle" : e, e === "one")
    return o = new ConstantSourceNode(Me(), { offset: 1 }), o.start(t), {
      node: o,
      nodes: { source: o },
      stop: (p) => o?.stop(p)
    };
  !u || u?.length === 0 || e === "sine" ? (o = Me().createOscillator(), o.type = e || "triangle") : o = O2(u, n.phases, e), o.frequency.value = zn(n);
  const a = Gr(o.detune, n, t);
  Br(o.detune, n, t, t + s);
  const c = Cs(o.frequency, n, t);
  let l;
  return i && (l = $x(o, i, t)), pn(o, () => {
    l?.teardown(), Se(o), Se(l?.node), r();
  }), o.start(t), {
    node: l?.node || o,
    nodes: { source: [o], ...a?.nodes, ...c?.nodes },
    stop: (p) => {
      c.stop(p), a?.stop(p), l?.stop(p), o.stop(p);
    },
    triggerRelease: (p) => {
    }
  };
}
function b7(e = 1, t = 0.05, n = 220, r = 0, s = 0, i = 0.1, u = 0, o = 1, a = 0, c = 0, l = 0, p = 0, d = 0, g = 0, C = 0, A = 0, v = 0, k = 1, G = 0, R = 0) {
  let w = Math.PI * 2, F = Me().sampleRate, B = (Te) => Te > 0 ? 1 : -1, _ = a *= 500 * w / F / F, X = n *= (1 + t * 2 * Math.random() - t) * w / F, Y = [], Z = 0, J = 0, I = 0, z = 1, Q = 0, ye = 0, ue = 0, ae, se;
  for (r = r * F + 9, G *= F, s *= F, i *= F, v *= F, c *= 500 * w / F ** 3, C *= w / F, l *= w / F, p *= F, d = d * F | 0, se = r + G + s + i + v | 0; I < se; Y[I++] = ue)
    ++ye % (A * 100 | 0) || (ue = u ? u > 1 ? u > 2 ? u > 3 ? Math.sin((Z % w) ** 3) : Math.max(Math.min(Math.tan(Z), 1), -1) : 1 - (2 * Z / w % 2 + 2) % 2 : 1 - 4 * Math.abs(Math.round(Z / w) - Z / w) : Math.sin(Z), ue = (d ? 1 - R + R * Math.sin(w * I / d) : 1) * B(ue) * Math.abs(ue) ** o * // curve 0=square, 2=pointy
    e * 1 * // envelope
    (I < r ? I / r : I < r + G ? 1 - (I - r) / G * (1 - k) : I < r + G + s ? k : I < se - v ? (se - I - v) / i * // release falloff
    k : 0), ue = v ? ue / 2 + (v > I ? 0 : (I < se - v ? 1 : (se - I) / v) * // release delay
    Y[I - v | 0] / 2) : ue), ae = (n += a += c) * // frequency
    Math.cos(C * J++), Z += ae - ae * g * (1 - (Math.sin(I) + 1) * 1e9 % 2), z && ++z > p && (n += l, X += l, z = 0), d && !(++Q % d) && (n = X, a = _, z ||= 1);
  return Y;
}
const U2 = (e, t) => {
  let {
    s: n,
    note: r = 36,
    freq: s,
    //
    zrand: i = 0,
    attack: u = 0,
    decay: o = 0,
    sustain: a = 0.8,
    release: c = 0.1,
    curve: l = 1,
    slide: p = 0,
    deltaSlide: d = 0,
    pitchJump: g = 0,
    pitchJumpTime: C = 0,
    lfo: A = 0,
    znoise: v = 0,
    zmod: k = 0,
    zcrush: G = 0,
    zdelay: R = 0,
    tremolo: w = 0,
    duration: F = 0.2,
    zzfx: B
  } = e;
  const _ = Math.max(F - u - o, 0);
  typeof r == "string" && (r = Di(r)), !s && typeof r == "number" && (s = s2(r)), n = n.replace("z_", "");
  const X = ["sine", "triangle", "sawtooth", "tan", "noise"].indexOf(n) || 0;
  l = n === "square" ? 0 : l;
  const Z = (
    /* ZZFX. */
    b7(...B || [
      0.25,
      // volume
      i,
      s,
      u,
      _,
      c,
      X,
      l,
      p,
      d,
      g,
      C,
      A,
      v,
      k,
      G,
      R,
      a,
      // sustain volume!
      o,
      w
    ])
  ), J = Me(), I = J.createBuffer(1, Z.length, J.sampleRate);
  I.getChannelData(0).set(Z);
  const z = Me().createBufferSource();
  return z.buffer = I, z.start(t), {
    node: z
  };
};
function M7() {
  ["zzfx", "z_sine", "z_sawtooth", "z_triangle", "z_square", "z_tan", "z_noise"].forEach((e) => {
    tn(
      e,
      (t, n, r) => {
        const { node: s } = U2({ s: e, ...n }, t);
        return pn(s, () => {
          Se(s), r();
        }), {
          node: s,
          nodes: { source: [s] },
          stop: () => {
          }
        };
      },
      { type: "synth", prebake: !0 }
    );
  });
}
let wr;
async function J2(e, t) {
  const n = `dsp-worklet-${Date.now()}`, r = `${t}
let __q = []; // trigger queue
class MyProcessor extends AudioWorkletProcessor {
  constructor() {
    super();
    this.t = 0;
    this.stopped = false;
    this.port.onmessage = (e) => {
      if(e.data==='stop') {
        this.stopped = true;
      } else if(e.data?.dough) {
        __q.push(e.data)
      } else {
        msg?.(e.data)
      }
    };
  }
  process(inputs, outputs, parameters) {
    const output = outputs[0];
    if(__q.length) {
      for(let i=0;i<__q.length;++i) {
        const deadline = __q[i].time-currentTime;
        if(deadline<=0) {
          trigger(__q[i].dough)
          __q.splice(i,1)
        }
      }
    }
    for (let i = 0; i < output[0].length; i++) {
      const out = dsp(this.t / sampleRate);
      output.forEach((channel) => {
        channel[i] = out;
      });
      this.t++;
    }
  return !this.stopped;
  }
}
registerProcessor('${n}', MyProcessor);
`, i = `data:text/javascript;base64,${btoa(r)}`;
  await e.audioWorklet.addModule(i);
  const u = new AudioWorkletNode(e, n);
  return { node: u, stop: () => u.port.postMessage("stop") };
}
const q2 = () => {
  wr && (wr?.stop(), wr?.node?.disconnect());
};
typeof window < "u" && window.addEventListener("message", (e) => {
  e.data === "strudel-stop" ? q2() : e.data?.dough && wr?.node.port.postMessage(e.data);
});
const C7 = async (e) => {
  const t = Me();
  q2(), wr = await J2(t, e), wr.node.connect(t.destination);
};
function Q2(e, t, n) {
  const r = Me().currentTime;
  window.postMessage({ time: t, dough: e.value, currentTime: r, duration: e.duration, cps: n });
}
const { Pattern: A7, logger: sr, repl: P7 } = Jb;
n2(sr);
const $2 = (e) => (e.ensureObjectValue(), e.value), eM = (e, t, n) => {
  const r = e.duration / n;
  return fa($2(e), t, r, n, e.whole?.begin.valueOf());
};
async function v7(e, t, n, r, s, i, u, o = void 0) {
  let a = Me();
  return await a.close(), a = new OfflineAudioContext(2, (r - n) / t * s, s), ys(a), Ju(new k2(a)), await ha({
    maxPolyphony: i,
    multiChannelOrbits: u
  }), (a.suspend === void 0 ? D7(a, e, t, n, r) : x7(a, e, t, n, r, 1)).then((c) => {
    const l = F7(c), p = new Blob([l], { type: "audio/wav" }), d = URL.createObjectURL(p), g = document.createElement("a");
    g.href = d, o = o ? `${o}.wav` : `${(/* @__PURE__ */ new Date()).toISOString()}.wav`, g.download = `${o}`, document.body.appendChild(g), g.click(), document.body.removeChild(g), URL.revokeObjectURL(d);
  }).finally(async () => {
    ys(null), Ju(null), K2();
  });
}
async function D7(e, t, n, r, s) {
  return sr("[webaudio] preloading"), await tM(t, n, r, r, s), sr("[webaudio] start rendering"), e.startRendering();
}
async function x7(e, t, n, r, s, i) {
  let u = r, o = null;
  for (sr("[webaudio] start rendering"); u <= s; ) {
    const c = u, l = Math.min(u + i, s);
    sr(`[webaudio] preloading cycles ${c} - ${l}`), await tM(t, n, r, c, l), sr(`[webaudio] rendering cycles ${c} - ${l}`), u += i;
    var a;
    u < s && (a = e.suspend((u - r - 1) / n)), o === null ? o = e.startRendering() : await e.resume(), u < s && await a;
  }
  return sr("[webaudio] finish rendering"), o;
}
async function tM(e, t, n, r, s) {
  let i = e.queryArc(r, s, { _cps: t }).sort((u, o) => u.whole.begin.valueOf() - o.whole.begin.valueOf());
  for (const u of i)
    if (u.hasOnset())
      try {
        await fa(
          $2(u),
          (u.whole.begin.valueOf() - n) / t,
          u.duration / t,
          t,
          (u.whole?.begin.valueOf() - n) / t
        );
      } catch (o) {
        bs(o, "webaudio");
      }
}
function nM(e = {}) {
  const t = e.audioContext ?? Me();
  return ys(t), e = {
    getTime: () => t.currentTime,
    onSchedule: eM,
    ...e
  }, P7(e);
}
A7.prototype.rawdsp = function() {
  return this.onSchedule(Q2, 1);
};
function F7(e, t) {
  t = t || {};
  var n = e.numberOfChannels, r = e.sampleRate, s = t.float32 ? 3 : 1, i = s === 3 ? 32 : 16, u;
  return n === 2 ? u = w7(e.getChannelData(0), e.getChannelData(1)) : u = e.getChannelData(0), E7(u, s, r, n, i);
}
function E7(e, t, n, r, s) {
  var i = s / 8, u = r * i, o = new ArrayBuffer(44 + e.length * i), a = new DataView(o);
  return js(a, 0, "RIFF"), a.setUint32(4, 36 + e.length * i, !0), js(a, 8, "WAVE"), js(a, 12, "fmt "), a.setUint32(16, 16, !0), a.setUint16(20, t, !0), a.setUint16(22, r, !0), a.setUint32(24, n, !0), a.setUint32(28, n * u, !0), a.setUint16(32, u, !0), a.setUint16(34, s, !0), js(a, 36, "data"), a.setUint32(40, e.length * i, !0), t === 1 ? B7(a, 44, e) : S7(a, 44, e), o;
}
function w7(e, t) {
  for (var n = e.length + t.length, r = new Float32Array(n), s = 0, i = 0; s < n; )
    r[s++] = e[i], r[s++] = t[i], i++;
  return r;
}
function S7(e, t, n) {
  for (var r = 0; r < n.length; r++, t += 4)
    e.setFloat32(t, n[r], !0);
}
function B7(e, t, n) {
  for (var r = 0; r < n.length; r++, t += 2) {
    var s = Math.max(-1, Math.min(1, n[r]));
    e.setInt16(t, s < 0 ? s * 32768 : s * 32767, !0);
  }
}
function js(e, t, n) {
  for (var r = 0; r < n.length; r++)
    e.setUint8(t + r, n.charCodeAt(r));
}
const pr = (e = "test-canvas", t) => {
  let { contextType: n = "2d", pixelated: r = !1, pixelRatio: s = window.devicePixelRatio } = {}, i = document.querySelector("#" + e);
  if (!i) {
    i = document.createElement("canvas"), i.id = e, i.width = window.innerWidth * s, i.height = window.innerHeight * s, i.style = "pointer-events:none;width:100%;height:100%;position:fixed;top:0;left:0", r && (i.style.imageRendering = "pixelated"), document.body.prepend(i);
    let u;
    window.addEventListener("resize", () => {
      u && clearTimeout(u), u = setTimeout(() => {
        i.width = window.innerWidth * s, i.height = window.innerHeight * s;
      }, 200);
    });
  }
  return i.getContext(n, { willReadFrequently: !0 });
};
let as = {};
function G7(e) {
  as[e] !== void 0 && (cancelAnimationFrame(as[e]), delete as[e]);
}
let Fn = {};
W.prototype.draw = function(e, t) {
  if (typeof window > "u")
    return this;
  let { id: n = 1, lookbehind: r = 0, lookahead: s = 0 } = t, i = Math.max(Xu(), 0);
  G7(n), r = Math.abs(r), Fn[n] = (Fn[n] || []).filter((c) => !c.isInFuture(i));
  let u = this.queryArc(i, i + s).filter((c) => c.hasOnset());
  Fn[n] = Fn[n].concat(u);
  let o;
  const a = () => {
    const c = Xu(), l = c + s;
    Fn[n] = Fn[n].filter((g) => g.isInNearPast(r, c));
    let p = Math.max(o || l, l - 1 / 10);
    const d = this.queryArc(p, l).filter((g) => g.hasOnset());
    Fn[n] = Fn[n].concat(d), o = l, e(Fn[n], c, l, this), as[n] = requestAnimationFrame(a);
  };
  return as[n] = requestAnimationFrame(a), this;
};
W.prototype.onPaint = function(e) {
  return this.withState((t) => (t.controls.painters || (t.controls.painters = []), t.controls.painters.push(e), t));
};
W.prototype.getPainters = function() {
  let e = [];
  return this.queryArc(0, 0, { painters: e }), e;
};
let k7 = {
  background: "#222",
  foreground: "#75baff",
  caret: "#ffcc00",
  selection: "rgba(128, 203, 196, 0.5)",
  selectionMatch: "#036dd626",
  lineHighlight: "#00000050",
  gutterBackground: "transparent",
  gutterForeground: "#8a919966"
};
function Bn() {
  return k7;
}
let xc = "#22222210";
W.prototype.animate = function({ callback: e, sync: t = !1, smear: n = 0.5 } = {}) {
  window.frame && cancelAnimationFrame(window.frame);
  const r = pr();
  let { clientWidth: s, clientHeight: i } = r.canvas;
  s *= window.devicePixelRatio, i *= window.devicePixelRatio;
  let u = n === 0 ? "99" : Number((1 - n) * 100).toFixed(0);
  u = u.length === 1 ? `0${u}` : u, xc = `#200010${u}`;
  const o = (a) => {
    let c;
    a = Math.round(a), c = this.slow(1e3).queryArc(a, a), r.fillStyle = xc, r.fillRect(0, 0, s, i), c.forEach((l) => {
      let { x: p, y: d, w: g, h: C, s: A, r: v, angle: k = 0, fill: G = "darkseagreen" } = l.value;
      if (g *= s, C *= i, v !== void 0 && k !== void 0) {
        const w = k * 2 * Math.PI, [F, B] = [(s - g) / 2, (i - C) / 2];
        p = F + Math.cos(w) * v * F, d = B + Math.sin(w) * v * B;
      } else
        p *= s - g, d *= i - C;
      const R = { ...l.value, x: p, y: d, w: g, h: C };
      r.fillStyle = G, A === "rect" ? r.fillRect(p, d, g, C) : A === "ellipse" && (r.beginPath(), r.ellipse(p + g / 2, d + C / 2, g / 2, C / 2, 0, 0, 2 * Math.PI), r.fill()), e && e(r, R, l);
    }), window.frame = requestAnimationFrame(o);
  };
  return window.frame = requestAnimationFrame(o), Ve;
};
const { x: rM, y: vG, w: DG, h: xG, angle: FG, r: EG, fill: wG, smear: SG } = Zo("x", "y", "w", "h", "angle", "r", "fill", "smear");
L("rescale", function(e, t) {
  return t.mul(rM(e).w(e).y(e).h(e));
});
L("moveXY", function(e, t, n) {
  return n.add(rM(e).y(t));
});
L("zoomIn", function(e, t) {
  const n = We(1).sub(e).div(2);
  return t.rescale(e).move(n, n);
});
const $r = (e, t, n) => e * (n - t) + t, Fc = (e) => {
  let { value: t } = e;
  typeof e.value != "object" && (t = { value: t });
  let { note: n, n: r, freq: s, s: i } = t;
  if (s)
    return po(s);
  if (n = n ?? r, typeof n == "string")
    try {
      return hn(n);
    } catch {
      return 0;
    }
  return typeof n == "number" ? n : i ? "_" + i : t;
};
W.prototype.pianoroll = function(e = {}) {
  let { cycles: t = 4, playhead: n = 0.5, overscan: r = 0, hideNegative: s = !1, ctx: i = pr(), id: u = 1 } = e, o = -t * n, a = t * (1 - n);
  const c = (l, p) => (!s || l.whole.begin >= 0) && l.isWithinTime(p + o, p + a);
  return this.draw(
    (l, p) => {
      sM({
        ...e,
        time: p,
        ctx: i,
        haps: l.filter((d) => c(d, p))
      });
    },
    {
      lookbehind: o - r,
      lookahead: a + r,
      id: u
    }
  ), this;
};
function sM({
  time: e,
  haps: t,
  cycles: n = 4,
  playhead: r = 0.5,
  flipTime: s = 0,
  flipValues: i = 0,
  hideNegative: u = !1,
  inactive: o = Bn().foreground,
  active: a = Bn().foreground,
  background: c = "transparent",
  smear: l = 0,
  playheadColor: p = Bn().foreground,
  minMidi: d = 10,
  maxMidi: g = 90,
  autorange: C = 0,
  timeframe: A,
  fold: v = 1,
  vertical: k = 0,
  labels: G = !1,
  fill: R = 1,
  fillActive: w = !1,
  strokeActive: F = !0,
  stroke: B,
  hideInactive: _ = 0,
  colorizeInactive: X = 1,
  fontFamily: Y,
  ctx: Z,
  id: J
} = {}) {
  const I = Z.canvas.width, z = Z.canvas.height;
  let Q = -n * r, ye = n * (1 - r);
  J && (t = t.filter((De) => De.hasTag(J))), A && (console.warn("timeframe is deprecated! use from/to instead"), Q = 0, ye = A);
  const ue = k ? z : I, ae = k ? I : z;
  let se = k ? [ue, 0] : [0, ue];
  const Te = ye - Q, nt = k ? [0, ae] : [ae, 0];
  let ht = g - d + 1, j = ae / ht, te = [];
  s && se.reverse(), i && nt.reverse();
  const { min: xe, max: st, values: ne } = t.reduce(
    ({ min: De, max: Xe, values: at }, he) => {
      const Le = Fc(he);
      return {
        min: Le < De ? Le : De,
        max: Le > Xe ? Le : Xe,
        values: at.includes(Le) ? at : [...at, Le]
      };
    },
    { min: 1 / 0, max: -1 / 0, values: [] }
  );
  C && (d = xe, g = st, ht = g - d + 1), te = ne.sort(
    (De, Xe) => typeof De == "number" && typeof Xe == "number" ? De - Xe : typeof De == "number" ? 1 : String(De).localeCompare(String(Xe))
  ), j = v ? ae / te.length : ae / ht, Z.fillStyle = c, Z.globalAlpha = 1, l || (Z.clearRect(0, 0, I, z), Z.fillRect(0, 0, I, z)), t.forEach((De) => {
    const Xe = De.whole.begin <= e && De.endClipped > e;
    let at = B ?? (F && Xe), he = !Xe && R || Xe && w;
    if (_ && !Xe)
      return;
    let Le = De.value?.color;
    a = Le || a, o = X && Le || o, Le = Xe ? a : o, Z.fillStyle = he ? Le : "transparent", Z.strokeStyle = Le;
    const { velocity: At = 1, gain: re = 1 } = De.value || {};
    Z.globalAlpha = At * re;
    const U = (De.whole.begin - (s ? ye : Q)) / Te, ze = $r(U, ...se);
    let fe = $r(De.duration / Te, 0, ue);
    const Re = Fc(De), bt = v ? te.indexOf(Re) / te.length : (Number(Re) - d) / ht, on = $r(bt, ...nt);
    let Zn = 0;
    const an = $r(e / Te, ...se);
    let xt;
    if (k ? xt = [
      on + 1 - (i ? j : 0),
      // x
      ue - an + ze + Zn + 1 - (s ? 0 : fe),
      // y
      j - 2,
      // width
      fe - 2
      // height
    ] : xt = [
      ze - an + Zn + 1 - (s ? fe : 0),
      // x
      on + 1 - (i ? 0 : j),
      // y
      fe - 2,
      // widith
      j - 2
      // height
    ], at && Z.strokeRect(...xt), he && Z.fillRect(...xt), G) {
      const An = De.value.note ?? De.value.s + (De.value.n ? `:${De.value.n}` : ""), { label: Fe, activeLabel: Oe } = De.value, Je = (Xe && Oe || Fe) ?? An;
      let He = k ? fe : j * 0.75;
      Z.font = `${He}px ${Y || "monospace"}`, Z.fillStyle = /* isActive &&  */
      he ? "black" : Le, Z.textBaseline = "top", Z.fillText(Je, ...xt);
    }
  }), Z.globalAlpha = 1;
  const Ne = $r(-Q / Te, ...se);
  return Z.strokeStyle = p, Z.beginPath(), k ? (Z.moveTo(0, Ne), Z.lineTo(ae, Ne)) : (Z.moveTo(Ne, 0), Z.lineTo(Ne, ae)), Z.stroke(), this;
}
function _7(e, t = {}) {
  let [n, r] = e;
  n = Math.abs(n);
  const s = r + n, i = s !== 0 ? n / s : 0;
  return { fold: 1, ...t, cycles: s, playhead: i };
}
const X7 = (e = {}) => (t, n, r, s) => sM({ ctx: t, time: n, haps: r, ..._7(s, e) });
W.prototype.punchcard = function(e) {
  return this.onPaint(X7(e));
};
W.prototype.wordfall = function(e) {
  return this.punchcard({ vertical: 1, labels: 1, stroke: 0, fillActive: 1, active: "white", ...e });
};
function L7(e, t, n, r) {
  const s = (e - 90) * Math.PI / 180;
  return [n + Math.cos(s) * t, r + Math.sin(s) * t];
}
const Ec = (e, t, n, r, s = 0) => L7((e + s) * 360, t * e, n, r);
function wc(e) {
  let {
    ctx: t,
    from: n = 0,
    to: r = 3,
    margin: s = 50,
    cx: i = 100,
    cy: u = 100,
    rotate: o = 0,
    thickness: a = s / 2,
    color: c = Bn().foreground,
    cap: l = "round",
    stretch: p = 1,
    fromOpacity: d = 1,
    toOpacity: g = 1
  } = e;
  n *= p, r *= p, o *= p, t.lineWidth = a, t.lineCap = l, t.strokeStyle = c, t.globalAlpha = d, t.beginPath();
  let [C, A] = Ec(n, s, i, u, o);
  t.moveTo(C, A);
  const v = 1 / 60;
  let k = n;
  for (; k <= r; ) {
    const [G, R] = Ec(k, s, i, u, o);
    t.globalAlpha = (k - n) / (r - n) * g, t.lineTo(G, R), k += v;
  }
  t.stroke();
}
function V7(e) {
  let {
    stretch: t = 1,
    size: n = 80,
    thickness: r = n / 2,
    cap: s = "butt",
    // round butt squar,
    inset: i = 3,
    // start angl,
    playheadColor: u = "#ffffff",
    playheadLength: o = 0.02,
    playheadThickness: a = r,
    padding: c = 0,
    steady: l = 1,
    activeColor: p = Bn().foreground,
    inactiveColor: d = Bn().gutterForeground,
    colorizeInactive: g = 0,
    fade: C = !0,
    // logSpiral = true,
    ctx: A,
    time: v,
    haps: k,
    drawTime: G,
    id: R
  } = e;
  R && (k = k.filter((I) => I.hasTag(R)));
  const [w, F] = [A.canvas.width, A.canvas.height];
  A.clearRect(0, 0, w * 2, F * 2);
  const [B, _] = [w / 2, F / 2], X = {
    margin: n / t,
    cx: B,
    cy: _,
    stretch: t,
    cap: s,
    thickness: r
  }, Y = {
    ...X,
    thickness: a,
    from: i - o,
    to: i,
    color: u
  }, [Z] = G, J = l * v;
  k.forEach((I) => {
    const z = I.whole.begin <= v && I.endClipped > v, Q = I.whole.begin - v + i, ye = I.endClipped - v + i - c, ue = I.value?.color || p, ae = g || z ? ue : d, se = C ? 1 - Math.abs((I.whole.begin - v) / Z) : 1;
    wc({
      ctx: A,
      ...X,
      from: Q,
      to: ye,
      rotate: J,
      color: ae,
      fromOpacity: se,
      toOpacity: se
    });
  }), wc({
    ctx: A,
    ...Y,
    rotate: J
  });
}
W.prototype.spiral = function(e = {}) {
  return this.onPaint((t, n, r, s) => V7({ ctx: t, time: n, haps: r, drawTime: s, ...e }));
};
const Z7 = fs(36), Sc = (e, t, n, r) => {
  r = r * Math.PI * 2;
  const s = Math.sin(r) * n + e, i = Math.cos(r) * n + t;
  return [s, i];
}, Bc = (e, t) => 0.5 - Math.log2(e / t) % 1;
function R7({
  haps: e,
  ctx: t,
  id: n,
  hapcircles: r = 1,
  circle: s = 0,
  edo: i = 12,
  root: u = Z7,
  thickness: o = 3,
  hapRadius: a = 6,
  mode: c = "flake",
  margin: l = 10
} = {}) {
  const p = c === "polygon", d = c === "flake", g = t.canvas.width, C = t.canvas.height;
  t.clearRect(0, 0, g, C);
  const A = Bn().foreground, k = Math.min(g, C) / 2 - o / 2 - a - l, G = g / 2, R = C / 2;
  if (n && (e = e.filter((F) => F.hasTag(n))), t.strokeStyle = A, t.fillStyle = A, t.globalAlpha = 1, t.lineWidth = o, s && (t.beginPath(), t.arc(G, R, k, 0, 2 * Math.PI), t.stroke()), i) {
    i = e.length >= 1 && e[0].value && e[0].value.edo ? e[0].value.edo : i, u = e.length >= 1 && e[0].value && e[0].value.root ? e[0].value.root : u;
    const F = e.length >= 1 && e[0].value && e[0].value.degreeIndexes ? e[0].value.degreeIndexes : null, B = e.length >= 1 && e[0].value && e[0].value.intLabels ? e[0].value.intLabels : null;
    t.font = "20px sans-serif";
    const _ = `${i} EDO`;
    t.fillText(_, G + k - t.measureText(_).width + 15, R + k), Array.from({ length: i }, (X, Y) => {
      const Z = Bc(u * Math.pow(2, Y / i), u), [J, I] = Sc(G, R, k, Z);
      if (t.beginPath(), F === null || F.includes(Y)) {
        if (t.globalAlpha = 1, t.arc(J, I, a, 0, 2 * Math.PI), B !== null) {
          const z = F.indexOf(Y);
          B[z] && (Z < 0.32 && Z > 0.125 ? t.fillText(B[z], J - 34, I) : Z < 0.1 && Z > -1.125 ? t.fillText(B[z], J - 7, I - 12) : t.fillText(B[z], J + 9, I));
        }
      } else
        t.globalAlpha = 0.15, t.arc(J, I, a, 0, 2 * Math.PI);
      t.fill();
    }), t.stroke();
  }
  let w = [];
  t.lineWidth = a, e.forEach((F) => {
    let B;
    try {
      B = mo(F);
    } catch {
      return;
    }
    const _ = Bc(B, u), [X, Y] = Sc(G, R, k, _), Z = F.value.color || A;
    t.strokeStyle = Z, t.fillStyle = Z;
    const { velocity: J = 1, gain: I = 1 } = F.value || {}, z = J * I;
    t.globalAlpha = z, w.push([X, Y, _, Z, z]), t.beginPath(), r && (t.moveTo(X + a, Y), t.arc(X, Y, a, 0, 2 * Math.PI), t.fill()), d && (t.moveTo(G, R), t.lineTo(X, Y)), t.stroke();
  }), t.strokeStyle = A, t.globalAlpha = 1, p && w.length && (w = w.sort((F, B) => F[2] - B[2]), t.beginPath(), t.moveTo(w[0][0], w[0][1]), w.forEach(([F, B, _, X, Y]) => {
    t.strokeStyle = X, t.globalAlpha = Y, t.lineTo(F, B);
  }), t.lineTo(w[0][0], w[0][1]), t.stroke());
}
W.prototype.pitchwheel = function(e = {}) {
  let { ctx: t = pr(), id: n = 1 } = e;
  return this.tag(n).onPaint(
    (r, s, i) => R7({
      ...e,
      ctx: t,
      haps: i.filter((u) => u.isActive(s)),
      id: n
    })
  );
};
function iM(e, {
  align: t = !0,
  color: n = "white",
  thickness: r = 3,
  scale: s = 0.25,
  pos: i = 0.75,
  trigger: u = 0,
  ctx: o = pr(),
  id: a = 1
} = {}) {
  o.lineWidth = r, o.strokeStyle = n;
  let c = o.canvas;
  if (!e) {
    o.beginPath();
    let A = i * c.height;
    o.moveTo(0, A), o.lineTo(c.width, A), o.stroke();
    return;
  }
  const l = xi("time", a);
  o.beginPath();
  const p = e.frequencyBinCount;
  let d = t ? Array.from(l).findIndex((A, v, k) => v && k[v - 1] > -u && A <= -u) : 0;
  d = Math.max(d, 0);
  const g = c.width * 1 / p;
  let C = 0;
  for (let A = d; A < p; A++) {
    const v = l[A] + 1, k = (i - s * (v - 1)) * c.height;
    A === 0 ? o.moveTo(C, k) : o.lineTo(C, k), C += g;
  }
  o.stroke();
}
function uM(e, { color: t = "white", scale: n = 0.25, pos: r = 0.75, lean: s = 0.5, min: i = -150, max: u = 0, ctx: o = pr(), id: a = 1 } = {}) {
  if (!e) {
    o.beginPath();
    let C = r * l.height;
    o.moveTo(0, C), o.lineTo(l.width, C), o.stroke();
    return;
  }
  const c = xi("frequency", a), l = o.canvas;
  o.fillStyle = t;
  const p = e.frequencyBinCount, d = l.width * 1 / p;
  let g = 0;
  for (let C = 0; C < p; C++) {
    const v = yi((c[C] - i) / (u - i), 0, 1) * n, k = v * l.height, G = (r - v * s) * l.height;
    o.fillRect(g, G, Math.max(d, 1), k), g += d;
  }
}
function oM(e = 0, t = "0,0,0", n = pr()) {
  e ? (n.fillStyle = `rgba(${t},${1 - e})`, n.fillRect(0, 0, n.canvas.width, n.canvas.height)) : n.clearRect(0, 0, n.canvas.width, n.canvas.height);
}
W.prototype.fscope = function(e = {}) {
  let t = e.id ?? 1;
  return this.analyze(t).draw(
    () => {
      oM(e.smear, "0,0,0", e.ctx), Pt[t] && uM(Pt[t], e);
    },
    { id: t }
  );
};
W.prototype.tscope = function(e = {}) {
  let t = e.id ?? 1;
  return this.analyze(t).draw(
    (n) => {
      e.color = n[0]?.value?.color || Bn().foreground, e.color, oM(e.smear, "0,0,0", e.ctx), iM(Pt[t], e);
    },
    { id: t }
  );
};
W.prototype.scope = W.prototype.tscope;
let Gc = {};
W.prototype.spectrum = function(e = {}) {
  let t = e.id ?? 1;
  return this.analyze(t).draw(
    (n) => {
      e.color = n[0]?.value?.color || Gc[t] || Bn().foreground, Gc[t] = e.color, T7(Pt[t], e);
    },
    { id: t }
  );
};
W.prototype.scope = W.prototype.tscope;
const ou = /* @__PURE__ */ new Map();
function T7(e, { thickness: t = 3, speed: n = 1, min: r = -80, max: s = 0, ctx: i = pr(), id: u = 1, color: o } = {}) {
  if (i.lineWidth = t, i.strokeStyle = o, !e)
    return;
  const a = n, c = xi("frequency", u), l = i.canvas;
  i.fillStyle = o;
  const p = e.frequencyBinCount;
  let d = ou.get(u) || i.getImageData(0, 0, l.width, l.height);
  ou.set(u, d), i.clearRect(0, 0, i.canvas.width, i.canvas.height), i.putImageData(d, -a, 0);
  let g = l.width - n;
  for (let C = 0; C < p; C++) {
    const A = yi((c[C] - r) / (s - r), 0, 1);
    i.globalAlpha = A;
    const v = Math.log(C + 1) / Math.log(p) * l.height;
    i.fillRect(g, l.height - v, a, 2);
  }
  ou.set(u, i.getImageData(0, 0, l.width, l.height));
}
const N7 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  ClockBridge: $b,
  DEFAULT_MAX_POLYPHONY: ua,
  Warpmode: Yu,
  aliasBank: UF,
  get analysers() {
    return Pt;
  },
  get analysersData() {
    return ur;
  },
  applyFM: Cs,
  applyGainCurve: cn,
  applyParameterModulators: Hu,
  cleanupOnEnd: g2,
  connectBusModulator: M2,
  connectEnvelope: b2,
  connectLFO: y2,
  connectToDestination: i7,
  createFilter: l2,
  distortionAlgorithms: $o,
  drawFrequencyScope: uM,
  drawTimeScope: iM,
  drywet: h2,
  dspWorklet: J2,
  effectSend: Ms,
  ensureMinimalOutput: uF,
  errorLogger: bs,
  expDecay: Qb,
  fetchSampleMap: w2,
  gainNode: Ke,
  getADSRValues: Vt,
  getAnalyserById: H2,
  getAnalyzerData: xi,
  getAudioContext: Me,
  getAudioContextCurrentTime: Qx,
  getAudioDevices: T2,
  getCachedBuffer: GF,
  getClockBridge: qx,
  getCompressor: c2,
  getDefaultValue: rt,
  getDistortion: m2,
  getDistortionAlgorithm: MF,
  getDur: _F,
  getDuration: C2,
  getEnvelope: a2,
  getFrequencyFromValue: zn,
  getLfo: Zr,
  getLoadedBuffer: XF,
  getMasterVolume: o7,
  getOscillator: j2,
  getParamADSR: Lt,
  getParamLfo: Qo,
  getPitchEnvelope: Br,
  getSampleBuffer: P2,
  getSampleBufferSource: sa,
  getSampleInfo: A2,
  getSound: rr,
  getSuperdoughAudioController: Ln,
  getVibratoOscillator: Gr,
  getWorklet: Gt,
  getZZFX: U2,
  initAudio: ha,
  initAudioOnFirstClick: z2,
  isRecording: l7,
  loadBuffer: oi,
  loadWorklets: W2,
  logger: ot,
  get maxPolyphony() {
    return oa;
  },
  get multiChannelOrbits() {
    return aa;
  },
  noises: qo,
  onTriggerSample: B2,
  onTriggerSynth: L2,
  onceEnded: pn,
  processSampleMap: F2,
  rawdsp: C7,
  rawdspOutput: Q2,
  registerSampleSource: G2,
  registerSamplesPrefix: LF,
  registerSound: tn,
  registerSynthSounds: Y2,
  registerWaveTable: ia,
  registerWorklet: r7,
  registerZZFXSounds: M7,
  releaseAudioNode: Se,
  renderPatternAudio: v7,
  resetDefaultValues: N2,
  resetDefaults: $F,
  resetGlobalEffects: K2,
  resetLoadedSounds: n7,
  resetSeenKeys: _2,
  reverseBuffer: v2,
  samples: S2,
  scheduleAtTime: cF,
  setAudioContext: ys,
  setDefault: QF,
  setDefaultAudioContext: e2,
  setDefaultValue: la,
  setDefaultValues: e7,
  setGainCurve: OF,
  setLogger: n2,
  setMasterVolume: u7,
  setMaxPolyphony: V2,
  setMultiChannelOrbits: Z2,
  setSuperdoughAudioController: Ju,
  setVersionDefaults: t7,
  soundAlias: JF,
  soundMap: Ot,
  startRecording: a7,
  stopRecording: c7,
  superdough: fa,
  tables: YF,
  waveformN: O2,
  webAudioTimeout: ln,
  webaudioOutput: eM,
  webaudioRepl: nM
}, Symbol.toStringTag, { value: "Module" }));
var I7 = [509, 0, 227, 0, 150, 4, 294, 9, 1368, 2, 2, 1, 6, 3, 41, 2, 5, 0, 166, 1, 574, 3, 9, 9, 7, 9, 32, 4, 318, 1, 80, 3, 71, 10, 50, 3, 123, 2, 54, 14, 32, 10, 3, 1, 11, 3, 46, 10, 8, 0, 46, 9, 7, 2, 37, 13, 2, 9, 6, 1, 45, 0, 13, 2, 49, 13, 9, 3, 2, 11, 83, 11, 7, 0, 3, 0, 158, 11, 6, 9, 7, 3, 56, 1, 2, 6, 3, 1, 3, 2, 10, 0, 11, 1, 3, 6, 4, 4, 68, 8, 2, 0, 3, 0, 2, 3, 2, 4, 2, 0, 15, 1, 83, 17, 10, 9, 5, 0, 82, 19, 13, 9, 214, 6, 3, 8, 28, 1, 83, 16, 16, 9, 82, 12, 9, 9, 7, 19, 58, 14, 5, 9, 243, 14, 166, 9, 71, 5, 2, 1, 3, 3, 2, 0, 2, 1, 13, 9, 120, 6, 3, 6, 4, 0, 29, 9, 41, 6, 2, 3, 9, 0, 10, 10, 47, 15, 343, 9, 54, 7, 2, 7, 17, 9, 57, 21, 2, 13, 123, 5, 4, 0, 2, 1, 2, 6, 2, 0, 9, 9, 49, 4, 2, 1, 2, 4, 9, 9, 330, 3, 10, 1, 2, 0, 49, 6, 4, 4, 14, 10, 5350, 0, 7, 14, 11465, 27, 2343, 9, 87, 9, 39, 4, 60, 6, 26, 9, 535, 9, 470, 0, 2, 54, 8, 3, 82, 0, 12, 1, 19628, 1, 4178, 9, 519, 45, 3, 22, 543, 4, 4, 5, 9, 7, 3, 6, 31, 3, 149, 2, 1418, 49, 513, 54, 5, 49, 9, 0, 15, 0, 23, 4, 2, 14, 1361, 6, 2, 16, 3, 6, 2, 1, 2, 4, 101, 0, 161, 6, 10, 9, 357, 0, 62, 13, 499, 13, 245, 1, 2, 9, 726, 6, 110, 6, 6, 9, 4759, 9, 787719, 239], aM = [0, 11, 2, 25, 2, 18, 2, 1, 2, 14, 3, 13, 35, 122, 70, 52, 268, 28, 4, 48, 48, 31, 14, 29, 6, 37, 11, 29, 3, 35, 5, 7, 2, 4, 43, 157, 19, 35, 5, 35, 5, 39, 9, 51, 13, 10, 2, 14, 2, 6, 2, 1, 2, 10, 2, 14, 2, 6, 2, 1, 4, 51, 13, 310, 10, 21, 11, 7, 25, 5, 2, 41, 2, 8, 70, 5, 3, 0, 2, 43, 2, 1, 4, 0, 3, 22, 11, 22, 10, 30, 66, 18, 2, 1, 11, 21, 11, 25, 71, 55, 7, 1, 65, 0, 16, 3, 2, 2, 2, 28, 43, 28, 4, 28, 36, 7, 2, 27, 28, 53, 11, 21, 11, 18, 14, 17, 111, 72, 56, 50, 14, 50, 14, 35, 39, 27, 10, 22, 251, 41, 7, 1, 17, 2, 60, 28, 11, 0, 9, 21, 43, 17, 47, 20, 28, 22, 13, 52, 58, 1, 3, 0, 14, 44, 33, 24, 27, 35, 30, 0, 3, 0, 9, 34, 4, 0, 13, 47, 15, 3, 22, 0, 2, 0, 36, 17, 2, 24, 20, 1, 64, 6, 2, 0, 2, 3, 2, 14, 2, 9, 8, 46, 39, 7, 3, 1, 3, 21, 2, 6, 2, 1, 2, 4, 4, 0, 19, 0, 13, 4, 31, 9, 2, 0, 3, 0, 2, 37, 2, 0, 26, 0, 2, 0, 45, 52, 19, 3, 21, 2, 31, 47, 21, 1, 2, 0, 185, 46, 42, 3, 37, 47, 21, 0, 60, 42, 14, 0, 72, 26, 38, 6, 186, 43, 117, 63, 32, 7, 3, 0, 3, 7, 2, 1, 2, 23, 16, 0, 2, 0, 95, 7, 3, 38, 17, 0, 2, 0, 29, 0, 11, 39, 8, 0, 22, 0, 12, 45, 20, 0, 19, 72, 200, 32, 32, 8, 2, 36, 18, 0, 50, 29, 113, 6, 2, 1, 2, 37, 22, 0, 26, 5, 2, 1, 2, 31, 15, 0, 328, 18, 16, 0, 2, 12, 2, 33, 125, 0, 80, 921, 103, 110, 18, 195, 2637, 96, 16, 1071, 18, 5, 26, 3994, 6, 582, 6842, 29, 1763, 568, 8, 30, 18, 78, 18, 29, 19, 47, 17, 3, 32, 20, 6, 18, 433, 44, 212, 63, 129, 74, 6, 0, 67, 12, 65, 1, 2, 0, 29, 6135, 9, 1237, 42, 9, 8936, 3, 2, 6, 2, 1, 2, 290, 16, 0, 30, 2, 3, 0, 15, 3, 9, 395, 2309, 106, 6, 12, 4, 8, 8, 9, 5991, 84, 2, 70, 2, 1, 3, 0, 3, 1, 3, 3, 2, 11, 2, 0, 2, 6, 2, 64, 2, 3, 3, 7, 2, 6, 2, 27, 2, 3, 2, 4, 2, 0, 4, 6, 2, 339, 3, 24, 2, 24, 2, 30, 2, 24, 2, 30, 2, 24, 2, 30, 2, 24, 2, 30, 2, 24, 2, 7, 1845, 30, 7, 5, 262, 61, 147, 44, 11, 6, 17, 0, 322, 29, 19, 43, 485, 27, 229, 29, 3, 0, 496, 6, 2, 3, 2, 1, 2, 14, 2, 196, 60, 67, 8, 0, 1205, 3, 2, 26, 2, 1, 2, 0, 3, 0, 2, 9, 2, 3, 2, 0, 2, 0, 7, 0, 5, 0, 2, 0, 2, 0, 2, 2, 2, 1, 2, 0, 3, 0, 2, 0, 2, 0, 2, 0, 2, 0, 2, 1, 2, 0, 3, 3, 2, 6, 2, 3, 2, 3, 2, 0, 2, 9, 2, 16, 6, 2, 2, 4, 2, 16, 4421, 42719, 33, 4153, 7, 221, 3, 5761, 15, 7472, 16, 621, 2467, 541, 1507, 4938, 6, 4191], W7 = "‌‍·̀-ͯ·҃-֑҇-ׇֽֿׁׂׅׄؐ-ًؚ-٩ٰۖ-ۜ۟-۪ۤۧۨ-ۭ۰-۹ܑܰ-݊ަ-ް߀-߉߫-߽߳ࠖ-࠙ࠛ-ࠣࠥ-ࠧࠩ-࡙࠭-࡛ࢗ-࢟࣊-ࣣ࣡-ःऺ-़ा-ॏ॑-ॗॢॣ०-९ঁ-ঃ়া-ৄেৈো-্ৗৢৣ০-৯৾ਁ-ਃ਼ਾ-ੂੇੈੋ-੍ੑ੦-ੱੵઁ-ઃ઼ા-ૅે-ૉો-્ૢૣ૦-૯ૺ-૿ଁ-ଃ଼ା-ୄେୈୋ-୍୕-ୗୢୣ୦-୯ஂா-ூெ-ைொ-்ௗ௦-௯ఀ-ఄ఼ా-ౄె-ైొ-్ౕౖౢౣ౦-౯ಁ-ಃ಼ಾ-ೄೆ-ೈೊ-್ೕೖೢೣ೦-೯ೳഀ-ഃ഻഼ാ-ൄെ-ൈൊ-്ൗൢൣ൦-൯ඁ-ඃ්ා-ුූෘ-ෟ෦-෯ෲෳัิ-ฺ็-๎๐-๙ັິ-ຼ່-໎໐-໙༘༙༠-༩༹༵༷༾༿ཱ-྄྆྇ྍ-ྗྙ-ྼ࿆ါ-ှ၀-၉ၖ-ၙၞ-ၠၢ-ၤၧ-ၭၱ-ၴႂ-ႍႏ-ႝ፝-፟፩-፱ᜒ-᜕ᜲ-᜴ᝒᝓᝲᝳ឴-៓៝០-៩᠋-᠍᠏-᠙ᢩᤠ-ᤫᤰ-᤻᥆-᥏᧐-᧚ᨗ-ᨛᩕ-ᩞ᩠-᩿᩼-᪉᪐-᪙᪰-᪽ᪿ-ᫎᬀ-ᬄ᬴-᭄᭐-᭙᭫-᭳ᮀ-ᮂᮡ-ᮭ᮰-᮹᯦-᯳ᰤ-᰷᱀-᱉᱐-᱙᳐-᳔᳒-᳨᳭᳴᳷-᳹᷀-᷿‌‍‿⁀⁔⃐-⃥⃜⃡-⃰⳯-⵿⳱ⷠ-〪ⷿ-゙゚〯・꘠-꘩꙯ꙴ-꙽ꚞꚟ꛰꛱ꠂ꠆ꠋꠣ-ꠧ꠬ꢀꢁꢴ-ꣅ꣐-꣙꣠-꣱ꣿ-꤉ꤦ-꤭ꥇ-꥓ꦀ-ꦃ꦳-꧀꧐-꧙ꧥ꧰-꧹ꨩ-ꨶꩃꩌꩍ꩐-꩙ꩻ-ꩽꪰꪲ-ꪴꪷꪸꪾ꪿꫁ꫫ-ꫯꫵ꫶ꯣ-ꯪ꯬꯭꯰-꯹ﬞ︀-️︠-︯︳︴﹍-﹏０-９＿･", cM = "ªµºÀ-ÖØ-öø-ˁˆ-ˑˠ-ˤˬˮͰ-ʹͶͷͺ-ͽͿΆΈ-ΊΌΎ-ΡΣ-ϵϷ-ҁҊ-ԯԱ-Ֆՙՠ-ֈא-תׯ-ײؠ-يٮٯٱ-ۓەۥۦۮۯۺ-ۼۿܐܒ-ܯݍ-ޥޱߊ-ߪߴߵߺࠀ-ࠕࠚࠤࠨࡀ-ࡘࡠ-ࡪࡰ-ࢇࢉ-ࢎࢠ-ࣉऄ-हऽॐक़-ॡॱ-ঀঅ-ঌএঐও-নপ-রলশ-হঽৎড়ঢ়য়-ৡৰৱৼਅ-ਊਏਐਓ-ਨਪ-ਰਲਲ਼ਵਸ਼ਸਹਖ਼-ੜਫ਼ੲ-ੴઅ-ઍએ-ઑઓ-નપ-રલળવ-હઽૐૠૡૹଅ-ଌଏଐଓ-ନପ-ରଲଳଵ-ହଽଡ଼ଢ଼ୟ-ୡୱஃஅ-ஊஎ-ஐஒ-கஙசஜஞடணதந-பம-ஹௐఅ-ఌఎ-ఐఒ-నప-హఽౘ-ౚౝౠౡಀಅ-ಌಎ-ಐಒ-ನಪ-ಳವ-ಹಽೝೞೠೡೱೲഄ-ഌഎ-ഐഒ-ഺഽൎൔ-ൖൟ-ൡൺ-ൿඅ-ඖක-නඳ-රලව-ෆก-ะาำเ-ๆກຂຄຆ-ຊຌ-ຣລວ-ະາຳຽເ-ໄໆໜ-ໟༀཀ-ཇཉ-ཬྈ-ྌက-ဪဿၐ-ၕၚ-ၝၡၥၦၮ-ၰၵ-ႁႎႠ-ჅჇჍა-ჺჼ-ቈቊ-ቍቐ-ቖቘቚ-ቝበ-ኈኊ-ኍነ-ኰኲ-ኵኸ-ኾዀዂ-ዅወ-ዖዘ-ጐጒ-ጕጘ-ፚᎀ-ᎏᎠ-Ᏽᏸ-ᏽᐁ-ᙬᙯ-ᙿᚁ-ᚚᚠ-ᛪᛮ-ᛸᜀ-ᜑᜟ-ᜱᝀ-ᝑᝠ-ᝬᝮ-ᝰក-ឳៗៜᠠ-ᡸᢀ-ᢨᢪᢰ-ᣵᤀ-ᤞᥐ-ᥭᥰ-ᥴᦀ-ᦫᦰ-ᧉᨀ-ᨖᨠ-ᩔᪧᬅ-ᬳᭅ-ᭌᮃ-ᮠᮮᮯᮺ-ᯥᰀ-ᰣᱍ-ᱏᱚ-ᱽᲀ-ᲊᲐ-ᲺᲽ-Ჿᳩ-ᳬᳮ-ᳳᳵᳶᳺᴀ-ᶿḀ-ἕἘ-Ἕἠ-ὅὈ-Ὅὐ-ὗὙὛὝὟ-ώᾀ-ᾴᾶ-ᾼιῂ-ῄῆ-ῌῐ-ΐῖ-Ίῠ-Ῥῲ-ῴῶ-ῼⁱⁿₐ-ₜℂℇℊ-ℓℕ℘-ℝℤΩℨK-ℹℼ-ℿⅅ-ⅉⅎⅠ-ↈⰀ-ⳤⳫ-ⳮⳲⳳⴀ-ⴥⴧⴭⴰ-ⵧⵯⶀ-ⶖⶠ-ⶦⶨ-ⶮⶰ-ⶶⶸ-ⶾⷀ-ⷆⷈ-ⷎⷐ-ⷖⷘ-ⷞ々-〇〡-〩〱-〵〸-〼ぁ-ゖ゛-ゟァ-ヺー-ヿㄅ-ㄯㄱ-ㆎㆠ-ㆿㇰ-ㇿ㐀-䶿一-ꒌꓐ-ꓽꔀ-ꘌꘐ-ꘟꘪꘫꙀ-ꙮꙿ-ꚝꚠ-ꛯꜗ-ꜟꜢ-ꞈꞋ-ꟍꟐꟑꟓꟕ-Ƛꟲ-ꠁꠃ-ꠅꠇ-ꠊꠌ-ꠢꡀ-ꡳꢂ-ꢳꣲ-ꣷꣻꣽꣾꤊ-ꤥꤰ-ꥆꥠ-ꥼꦄ-ꦲꧏꧠ-ꧤꧦ-ꧯꧺ-ꧾꨀ-ꨨꩀ-ꩂꩄ-ꩋꩠ-ꩶꩺꩾ-ꪯꪱꪵꪶꪹ-ꪽꫀꫂꫛ-ꫝꫠ-ꫪꫲ-ꫴꬁ-ꬆꬉ-ꬎꬑ-ꬖꬠ-ꬦꬨ-ꬮꬰ-ꭚꭜ-ꭩꭰ-ꯢ가-힣ힰ-ퟆퟋ-ퟻ豈-舘並-龎ﬀ-ﬆﬓ-ﬗיִײַ-ﬨשׁ-זּטּ-לּמּנּסּףּפּצּ-ﮱﯓ-ﴽﵐ-ﶏﶒ-ﷇﷰ-ﷻﹰ-ﹴﹶ-ﻼＡ-Ｚａ-ｚｦ-ﾾￂ-ￇￊ-ￏￒ-ￗￚ-ￜ", au = {
  3: "abstract boolean byte char class double enum export extends final float goto implements import int interface long native package private protected public short static super synchronized throws transient volatile",
  5: "class enum extends super const export import",
  6: "enum",
  strict: "implements interface let package private protected public static yield",
  strictBind: "eval arguments"
}, cu = "break case catch continue debugger default do else finally for function if return switch throw try var while with null true false instanceof typeof void delete new in this", z7 = {
  5: cu,
  "5module": cu + " export import",
  6: cu + " const class extends export import super"
}, H7 = /^in(stanceof)?$/, K7 = new RegExp("[" + cM + "]"), Y7 = new RegExp("[" + cM + W7 + "]");
function qu(e, t) {
  for (var n = 65536, r = 0; r < t.length; r += 2) {
    if (n += t[r], n > e)
      return !1;
    if (n += t[r + 1], n >= e)
      return !0;
  }
  return !1;
}
function Gn(e, t) {
  return e < 65 ? e === 36 : e < 91 ? !0 : e < 97 ? e === 95 : e < 123 ? !0 : e <= 65535 ? e >= 170 && K7.test(String.fromCharCode(e)) : t === !1 ? !1 : qu(e, aM);
}
function kr(e, t) {
  return e < 48 ? e === 36 : e < 58 ? !0 : e < 65 ? !1 : e < 91 ? !0 : e < 97 ? e === 95 : e < 123 ? !0 : e <= 65535 ? e >= 170 && Y7.test(String.fromCharCode(e)) : t === !1 ? !1 : qu(e, aM) || qu(e, I7);
}
var _e = function(t, n) {
  n === void 0 && (n = {}), this.label = t, this.keyword = n.keyword, this.beforeExpr = !!n.beforeExpr, this.startsExpr = !!n.startsExpr, this.isLoop = !!n.isLoop, this.isAssign = !!n.isAssign, this.prefix = !!n.prefix, this.postfix = !!n.postfix, this.binop = n.binop || null, this.updateContext = null;
};
function Wt(e, t) {
  return new _e(e, { beforeExpr: !0, binop: t });
}
var zt = { beforeExpr: !0 }, St = { startsExpr: !0 }, pa = {};
function ke(e, t) {
  return t === void 0 && (t = {}), t.keyword = e, pa[e] = new _e(e, t);
}
var M = {
  num: new _e("num", St),
  regexp: new _e("regexp", St),
  string: new _e("string", St),
  name: new _e("name", St),
  privateId: new _e("privateId", St),
  eof: new _e("eof"),
  // Punctuation token types.
  bracketL: new _e("[", { beforeExpr: !0, startsExpr: !0 }),
  bracketR: new _e("]"),
  braceL: new _e("{", { beforeExpr: !0, startsExpr: !0 }),
  braceR: new _e("}"),
  parenL: new _e("(", { beforeExpr: !0, startsExpr: !0 }),
  parenR: new _e(")"),
  comma: new _e(",", zt),
  semi: new _e(";", zt),
  colon: new _e(":", zt),
  dot: new _e("."),
  question: new _e("?", zt),
  questionDot: new _e("?."),
  arrow: new _e("=>", zt),
  template: new _e("template"),
  invalidTemplate: new _e("invalidTemplate"),
  ellipsis: new _e("...", zt),
  backQuote: new _e("`", St),
  dollarBraceL: new _e("${", { beforeExpr: !0, startsExpr: !0 }),
  // Operators. These carry several kinds of properties to help the
  // parser use them properly (the presence of these properties is
  // what categorizes them as operators).
  //
  // `binop`, when present, specifies that this operator is a binary
  // operator, and will refer to its precedence.
  //
  // `prefix` and `postfix` mark the operator as a prefix or postfix
  // unary operator.
  //
  // `isAssign` marks all of `=`, `+=`, `-=` etcetera, which act as
  // binary operators with a very low precedence, that should result
  // in AssignmentExpression nodes.
  eq: new _e("=", { beforeExpr: !0, isAssign: !0 }),
  assign: new _e("_=", { beforeExpr: !0, isAssign: !0 }),
  incDec: new _e("++/--", { prefix: !0, postfix: !0, startsExpr: !0 }),
  prefix: new _e("!/~", { beforeExpr: !0, prefix: !0, startsExpr: !0 }),
  logicalOR: Wt("||", 1),
  logicalAND: Wt("&&", 2),
  bitwiseOR: Wt("|", 3),
  bitwiseXOR: Wt("^", 4),
  bitwiseAND: Wt("&", 5),
  equality: Wt("==/!=/===/!==", 6),
  relational: Wt("</>/<=/>=", 7),
  bitShift: Wt("<</>>/>>>", 8),
  plusMin: new _e("+/-", { beforeExpr: !0, binop: 9, prefix: !0, startsExpr: !0 }),
  modulo: Wt("%", 10),
  star: Wt("*", 10),
  slash: Wt("/", 10),
  starstar: new _e("**", { beforeExpr: !0 }),
  coalesce: Wt("??", 1),
  // Keyword token types.
  _break: ke("break"),
  _case: ke("case", zt),
  _catch: ke("catch"),
  _continue: ke("continue"),
  _debugger: ke("debugger"),
  _default: ke("default", zt),
  _do: ke("do", { isLoop: !0, beforeExpr: !0 }),
  _else: ke("else", zt),
  _finally: ke("finally"),
  _for: ke("for", { isLoop: !0 }),
  _function: ke("function", St),
  _if: ke("if"),
  _return: ke("return", zt),
  _switch: ke("switch"),
  _throw: ke("throw", zt),
  _try: ke("try"),
  _var: ke("var"),
  _const: ke("const"),
  _while: ke("while", { isLoop: !0 }),
  _with: ke("with"),
  _new: ke("new", { beforeExpr: !0, startsExpr: !0 }),
  _this: ke("this", St),
  _super: ke("super", St),
  _class: ke("class", St),
  _extends: ke("extends", zt),
  _export: ke("export"),
  _import: ke("import", St),
  _null: ke("null", St),
  _true: ke("true", St),
  _false: ke("false", St),
  _in: ke("in", { beforeExpr: !0, binop: 7 }),
  _instanceof: ke("instanceof", { beforeExpr: !0, binop: 7 }),
  _typeof: ke("typeof", { beforeExpr: !0, prefix: !0, startsExpr: !0 }),
  _void: ke("void", { beforeExpr: !0, prefix: !0, startsExpr: !0 }),
  _delete: ke("delete", { beforeExpr: !0, prefix: !0, startsExpr: !0 })
}, jt = /\r\n?|\n|\u2028|\u2029/, O7 = new RegExp(jt.source, "g");
function Rr(e) {
  return e === 10 || e === 13 || e === 8232 || e === 8233;
}
function lM(e, t, n) {
  n === void 0 && (n = e.length);
  for (var r = t; r < n; r++) {
    var s = e.charCodeAt(r);
    if (Rr(s))
      return r < n - 1 && s === 13 && e.charCodeAt(r + 1) === 10 ? r + 2 : r + 1;
  }
  return -1;
}
var hM = /[\u1680\u2000-\u200a\u202f\u205f\u3000\ufeff]/, Kt = /(?:\s|\/\/.*|\/\*[^]*?\*\/)*/g, fM = Object.prototype, j7 = fM.hasOwnProperty, U7 = fM.toString, Tr = Object.hasOwn || function(e, t) {
  return j7.call(e, t);
}, kc = Array.isArray || function(e) {
  return U7.call(e) === "[object Array]";
}, _c = /* @__PURE__ */ Object.create(null);
function Hn(e) {
  return _c[e] || (_c[e] = new RegExp("^(?:" + e.replace(/ /g, "|") + ")$"));
}
function kn(e) {
  return e <= 65535 ? String.fromCharCode(e) : (e -= 65536, String.fromCharCode((e >> 10) + 55296, (e & 1023) + 56320));
}
var J7 = /(?:[\uD800-\uDBFF](?![\uDC00-\uDFFF])|(?:[^\uD800-\uDBFF]|^)[\uDC00-\uDFFF])/, As = function(t, n) {
  this.line = t, this.column = n;
};
As.prototype.offset = function(t) {
  return new As(this.line, this.column + t);
};
var Fi = function(t, n, r) {
  this.start = n, this.end = r, t.sourceFile !== null && (this.source = t.sourceFile);
};
function pM(e, t) {
  for (var n = 1, r = 0; ; ) {
    var s = lM(e, r, t);
    if (s < 0)
      return new As(n, t - r);
    ++n, r = s;
  }
}
var Qu = {
  // `ecmaVersion` indicates the ECMAScript version to parse. Must be
  // either 3, 5, 6 (or 2015), 7 (2016), 8 (2017), 9 (2018), 10
  // (2019), 11 (2020), 12 (2021), 13 (2022), 14 (2023), or `"latest"`
  // (the latest version the library supports). This influences
  // support for strict mode, the set of reserved words, and support
  // for new syntax features.
  ecmaVersion: null,
  // `sourceType` indicates the mode the code should be parsed in.
  // Can be either `"script"` or `"module"`. This influences global
  // strict mode and parsing of `import` and `export` declarations.
  sourceType: "script",
  // `onInsertedSemicolon` can be a callback that will be called when
  // a semicolon is automatically inserted. It will be passed the
  // position of the inserted semicolon as an offset, and if
  // `locations` is enabled, it is given the location as a `{line,
  // column}` object as second argument.
  onInsertedSemicolon: null,
  // `onTrailingComma` is similar to `onInsertedSemicolon`, but for
  // trailing commas.
  onTrailingComma: null,
  // By default, reserved words are only enforced if ecmaVersion >= 5.
  // Set `allowReserved` to a boolean value to explicitly turn this on
  // an off. When this option has the value "never", reserved words
  // and keywords can also not be used as property names.
  allowReserved: null,
  // When enabled, a return at the top level is not considered an
  // error.
  allowReturnOutsideFunction: !1,
  // When enabled, import/export statements are not constrained to
  // appearing at the top of the program, and an import.meta expression
  // in a script isn't considered an error.
  allowImportExportEverywhere: !1,
  // By default, await identifiers are allowed to appear at the top-level scope only if ecmaVersion >= 2022.
  // When enabled, await identifiers are allowed to appear at the top-level scope,
  // but they are still not allowed in non-async functions.
  allowAwaitOutsideFunction: null,
  // When enabled, super identifiers are not constrained to
  // appearing in methods and do not raise an error when they appear elsewhere.
  allowSuperOutsideMethod: null,
  // When enabled, hashbang directive in the beginning of file is
  // allowed and treated as a line comment. Enabled by default when
  // `ecmaVersion` >= 2023.
  allowHashBang: !1,
  // By default, the parser will verify that private properties are
  // only used in places where they are valid and have been declared.
  // Set this to false to turn such checks off.
  checkPrivateFields: !0,
  // When `locations` is on, `loc` properties holding objects with
  // `start` and `end` properties in `{line, column}` form (with
  // line being 1-based and column 0-based) will be attached to the
  // nodes.
  locations: !1,
  // A function can be passed as `onToken` option, which will
  // cause Acorn to call that function with object in the same
  // format as tokens returned from `tokenizer().getToken()`. Note
  // that you are not allowed to call the parser from the
  // callback—that will corrupt its internal state.
  onToken: null,
  // A function can be passed as `onComment` option, which will
  // cause Acorn to call that function with `(block, text, start,
  // end)` parameters whenever a comment is skipped. `block` is a
  // boolean indicating whether this is a block (`/* */`) comment,
  // `text` is the content of the comment, and `start` and `end` are
  // character offsets that denote the start and end of the comment.
  // When the `locations` option is on, two more parameters are
  // passed, the full `{line, column}` locations of the start and
  // end of the comments. Note that you are not allowed to call the
  // parser from the callback—that will corrupt its internal state.
  // When this option has an array as value, objects representing the
  // comments are pushed to it.
  onComment: null,
  // Nodes have their start and end characters offsets recorded in
  // `start` and `end` properties (directly on the node, rather than
  // the `loc` object, which holds line/column data. To also add a
  // [semi-standardized][range] `range` property holding a `[start,
  // end]` array with the same numbers, set the `ranges` option to
  // `true`.
  //
  // [range]: https://bugzilla.mozilla.org/show_bug.cgi?id=745678
  ranges: !1,
  // It is possible to parse multiple files into a single AST by
  // passing the tree produced by parsing the first file as
  // `program` option in subsequent parses. This will add the
  // toplevel forms of the parsed file to the `Program` (top) node
  // of an existing parse tree.
  program: null,
  // When `locations` is on, you can pass this to record the source
  // file in every node's `loc` object.
  sourceFile: null,
  // This value, if given, is stored in every node, whether
  // `locations` is on or off.
  directSourceFile: null,
  // When enabled, parenthesized expressions are represented by
  // (non-standard) ParenthesizedExpression nodes
  preserveParens: !1
}, Xc = !1;
function q7(e) {
  var t = {};
  for (var n in Qu)
    t[n] = e && Tr(e, n) ? e[n] : Qu[n];
  if (t.ecmaVersion === "latest" ? t.ecmaVersion = 1e8 : t.ecmaVersion == null ? (!Xc && typeof console == "object" && console.warn && (Xc = !0, console.warn(`Since Acorn 8.0.0, options.ecmaVersion is required.
Defaulting to 2020, but this will stop working in the future.`)), t.ecmaVersion = 11) : t.ecmaVersion >= 2015 && (t.ecmaVersion -= 2009), t.allowReserved == null && (t.allowReserved = t.ecmaVersion < 5), (!e || e.allowHashBang == null) && (t.allowHashBang = t.ecmaVersion >= 14), kc(t.onToken)) {
    var r = t.onToken;
    t.onToken = function(s) {
      return r.push(s);
    };
  }
  return kc(t.onComment) && (t.onComment = Q7(t, t.onComment)), t;
}
function Q7(e, t) {
  return function(n, r, s, i, u, o) {
    var a = {
      type: n ? "Block" : "Line",
      value: r,
      start: s,
      end: i
    };
    e.locations && (a.loc = new Fi(this, u, o)), e.ranges && (a.range = [s, i]), t.push(a);
  };
}
var Ps = 1, Nr = 2, da = 4, dM = 8, mM = 16, gM = 32, ma = 64, yM = 128, Ss = 256, ga = Ps | Nr | Ss;
function ya(e, t) {
  return Nr | (e ? da : 0) | (t ? dM : 0);
}
var ci = 0, ba = 1, Vn = 2, bM = 3, MM = 4, CM = 5, lt = function(t, n, r) {
  this.options = t = q7(t), this.sourceFile = t.sourceFile, this.keywords = Hn(z7[t.ecmaVersion >= 6 ? 6 : t.sourceType === "module" ? "5module" : 5]);
  var s = "";
  t.allowReserved !== !0 && (s = au[t.ecmaVersion >= 6 ? 6 : t.ecmaVersion === 5 ? 5 : 3], t.sourceType === "module" && (s += " await")), this.reservedWords = Hn(s);
  var i = (s ? s + " " : "") + au.strict;
  this.reservedWordsStrict = Hn(i), this.reservedWordsStrictBind = Hn(i + " " + au.strictBind), this.input = String(n), this.containsEsc = !1, r ? (this.pos = r, this.lineStart = this.input.lastIndexOf(`
`, r - 1) + 1, this.curLine = this.input.slice(0, this.lineStart).split(jt).length) : (this.pos = this.lineStart = 0, this.curLine = 1), this.type = M.eof, this.value = null, this.start = this.end = this.pos, this.startLoc = this.endLoc = this.curPosition(), this.lastTokEndLoc = this.lastTokStartLoc = null, this.lastTokStart = this.lastTokEnd = this.pos, this.context = this.initialContext(), this.exprAllowed = !0, this.inModule = t.sourceType === "module", this.strict = this.inModule || this.strictDirective(this.pos), this.potentialArrowAt = -1, this.potentialArrowInForAwait = !1, this.yieldPos = this.awaitPos = this.awaitIdentPos = 0, this.labels = [], this.undefinedExports = /* @__PURE__ */ Object.create(null), this.pos === 0 && t.allowHashBang && this.input.slice(0, 2) === "#!" && this.skipLineComment(2), this.scopeStack = [], this.enterScope(Ps), this.regexpState = null, this.privateNameStack = [];
}, Mn = { inFunction: { configurable: !0 }, inGenerator: { configurable: !0 }, inAsync: { configurable: !0 }, canAwait: { configurable: !0 }, allowSuper: { configurable: !0 }, allowDirectSuper: { configurable: !0 }, treatFunctionsAsVar: { configurable: !0 }, allowNewDotTarget: { configurable: !0 }, inClassStaticBlock: { configurable: !0 } };
lt.prototype.parse = function() {
  var t = this.options.program || this.startNode();
  return this.nextToken(), this.parseTopLevel(t);
};
Mn.inFunction.get = function() {
  return (this.currentVarScope().flags & Nr) > 0;
};
Mn.inGenerator.get = function() {
  return (this.currentVarScope().flags & dM) > 0 && !this.currentVarScope().inClassFieldInit;
};
Mn.inAsync.get = function() {
  return (this.currentVarScope().flags & da) > 0 && !this.currentVarScope().inClassFieldInit;
};
Mn.canAwait.get = function() {
  for (var e = this.scopeStack.length - 1; e >= 0; e--) {
    var t = this.scopeStack[e];
    if (t.inClassFieldInit || t.flags & Ss)
      return !1;
    if (t.flags & Nr)
      return (t.flags & da) > 0;
  }
  return this.inModule && this.options.ecmaVersion >= 13 || this.options.allowAwaitOutsideFunction;
};
Mn.allowSuper.get = function() {
  var e = this.currentThisScope(), t = e.flags, n = e.inClassFieldInit;
  return (t & ma) > 0 || n || this.options.allowSuperOutsideMethod;
};
Mn.allowDirectSuper.get = function() {
  return (this.currentThisScope().flags & yM) > 0;
};
Mn.treatFunctionsAsVar.get = function() {
  return this.treatFunctionsAsVarInScope(this.currentScope());
};
Mn.allowNewDotTarget.get = function() {
  var e = this.currentThisScope(), t = e.flags, n = e.inClassFieldInit;
  return (t & (Nr | Ss)) > 0 || n;
};
Mn.inClassStaticBlock.get = function() {
  return (this.currentVarScope().flags & Ss) > 0;
};
lt.extend = function() {
  for (var t = [], n = arguments.length; n--; ) t[n] = arguments[n];
  for (var r = this, s = 0; s < t.length; s++)
    r = t[s](r);
  return r;
};
lt.parse = function(t, n) {
  return new this(n, t).parse();
};
lt.parseExpressionAt = function(t, n, r) {
  var s = new this(r, t, n);
  return s.nextToken(), s.parseExpression();
};
lt.tokenizer = function(t, n) {
  return new this(n, t);
};
Object.defineProperties(lt.prototype, Mn);
var wt = lt.prototype, $7 = /^(?:'((?:\\[^]|[^'\\])*?)'|"((?:\\[^]|[^"\\])*?)")/;
wt.strictDirective = function(e) {
  if (this.options.ecmaVersion < 5)
    return !1;
  for (; ; ) {
    Kt.lastIndex = e, e += Kt.exec(this.input)[0].length;
    var t = $7.exec(this.input.slice(e));
    if (!t)
      return !1;
    if ((t[1] || t[2]) === "use strict") {
      Kt.lastIndex = e + t[0].length;
      var n = Kt.exec(this.input), r = n.index + n[0].length, s = this.input.charAt(r);
      return s === ";" || s === "}" || jt.test(n[0]) && !(/[(`.[+\-/*%<>=,?^&]/.test(s) || s === "!" && this.input.charAt(r + 1) === "=");
    }
    e += t[0].length, Kt.lastIndex = e, e += Kt.exec(this.input)[0].length, this.input[e] === ";" && e++;
  }
};
wt.eat = function(e) {
  return this.type === e ? (this.next(), !0) : !1;
};
wt.isContextual = function(e) {
  return this.type === M.name && this.value === e && !this.containsEsc;
};
wt.eatContextual = function(e) {
  return this.isContextual(e) ? (this.next(), !0) : !1;
};
wt.expectContextual = function(e) {
  this.eatContextual(e) || this.unexpected();
};
wt.canInsertSemicolon = function() {
  return this.type === M.eof || this.type === M.braceR || jt.test(this.input.slice(this.lastTokEnd, this.start));
};
wt.insertSemicolon = function() {
  if (this.canInsertSemicolon())
    return this.options.onInsertedSemicolon && this.options.onInsertedSemicolon(this.lastTokEnd, this.lastTokEndLoc), !0;
};
wt.semicolon = function() {
  !this.eat(M.semi) && !this.insertSemicolon() && this.unexpected();
};
wt.afterTrailingComma = function(e, t) {
  if (this.type === e)
    return this.options.onTrailingComma && this.options.onTrailingComma(this.lastTokStart, this.lastTokStartLoc), t || this.next(), !0;
};
wt.expect = function(e) {
  this.eat(e) || this.unexpected();
};
wt.unexpected = function(e) {
  this.raise(e ?? this.start, "Unexpected token");
};
var Ei = function() {
  this.shorthandAssign = this.trailingComma = this.parenthesizedAssign = this.parenthesizedBind = this.doubleProto = -1;
};
wt.checkPatternErrors = function(e, t) {
  if (e) {
    e.trailingComma > -1 && this.raiseRecoverable(e.trailingComma, "Comma is not permitted after the rest element");
    var n = t ? e.parenthesizedAssign : e.parenthesizedBind;
    n > -1 && this.raiseRecoverable(n, t ? "Assigning to rvalue" : "Parenthesized pattern");
  }
};
wt.checkExpressionErrors = function(e, t) {
  if (!e)
    return !1;
  var n = e.shorthandAssign, r = e.doubleProto;
  if (!t)
    return n >= 0 || r >= 0;
  n >= 0 && this.raise(n, "Shorthand property assignments are valid only in destructuring patterns"), r >= 0 && this.raiseRecoverable(r, "Redefinition of __proto__ property");
};
wt.checkYieldAwaitInDefaultParams = function() {
  this.yieldPos && (!this.awaitPos || this.yieldPos < this.awaitPos) && this.raise(this.yieldPos, "Yield expression cannot be a default value"), this.awaitPos && this.raise(this.awaitPos, "Await expression cannot be a default value");
};
wt.isSimpleAssignTarget = function(e) {
  return e.type === "ParenthesizedExpression" ? this.isSimpleAssignTarget(e.expression) : e.type === "Identifier" || e.type === "MemberExpression";
};
var ie = lt.prototype;
ie.parseTopLevel = function(e) {
  var t = /* @__PURE__ */ Object.create(null);
  for (e.body || (e.body = []); this.type !== M.eof; ) {
    var n = this.parseStatement(null, !0, t);
    e.body.push(n);
  }
  if (this.inModule)
    for (var r = 0, s = Object.keys(this.undefinedExports); r < s.length; r += 1) {
      var i = s[r];
      this.raiseRecoverable(this.undefinedExports[i].start, "Export '" + i + "' is not defined");
    }
  return this.adaptDirectivePrologue(e.body), this.next(), e.sourceType = this.options.sourceType, this.finishNode(e, "Program");
};
var Ma = { kind: "loop" }, eE = { kind: "switch" };
ie.isLet = function(e) {
  if (this.options.ecmaVersion < 6 || !this.isContextual("let"))
    return !1;
  Kt.lastIndex = this.pos;
  var t = Kt.exec(this.input), n = this.pos + t[0].length, r = this.input.charCodeAt(n);
  if (r === 91 || r === 92)
    return !0;
  if (e)
    return !1;
  if (r === 123 || r > 55295 && r < 56320)
    return !0;
  if (Gn(r, !0)) {
    for (var s = n + 1; kr(r = this.input.charCodeAt(s), !0); )
      ++s;
    if (r === 92 || r > 55295 && r < 56320)
      return !0;
    var i = this.input.slice(n, s);
    if (!H7.test(i))
      return !0;
  }
  return !1;
};
ie.isAsyncFunction = function() {
  if (this.options.ecmaVersion < 8 || !this.isContextual("async"))
    return !1;
  Kt.lastIndex = this.pos;
  var e = Kt.exec(this.input), t = this.pos + e[0].length, n;
  return !jt.test(this.input.slice(this.pos, t)) && this.input.slice(t, t + 8) === "function" && (t + 8 === this.input.length || !(kr(n = this.input.charCodeAt(t + 8)) || n > 55295 && n < 56320));
};
ie.parseStatement = function(e, t, n) {
  var r = this.type, s = this.startNode(), i;
  switch (this.isLet(e) && (r = M._var, i = "let"), r) {
    case M._break:
    case M._continue:
      return this.parseBreakContinueStatement(s, r.keyword);
    case M._debugger:
      return this.parseDebuggerStatement(s);
    case M._do:
      return this.parseDoStatement(s);
    case M._for:
      return this.parseForStatement(s);
    case M._function:
      return e && (this.strict || e !== "if" && e !== "label") && this.options.ecmaVersion >= 6 && this.unexpected(), this.parseFunctionStatement(s, !1, !e);
    case M._class:
      return e && this.unexpected(), this.parseClass(s, !0);
    case M._if:
      return this.parseIfStatement(s);
    case M._return:
      return this.parseReturnStatement(s);
    case M._switch:
      return this.parseSwitchStatement(s);
    case M._throw:
      return this.parseThrowStatement(s);
    case M._try:
      return this.parseTryStatement(s);
    case M._const:
    case M._var:
      return i = i || this.value, e && i !== "var" && this.unexpected(), this.parseVarStatement(s, i);
    case M._while:
      return this.parseWhileStatement(s);
    case M._with:
      return this.parseWithStatement(s);
    case M.braceL:
      return this.parseBlock(!0, s);
    case M.semi:
      return this.parseEmptyStatement(s);
    case M._export:
    case M._import:
      if (this.options.ecmaVersion > 10 && r === M._import) {
        Kt.lastIndex = this.pos;
        var u = Kt.exec(this.input), o = this.pos + u[0].length, a = this.input.charCodeAt(o);
        if (a === 40 || a === 46)
          return this.parseExpressionStatement(s, this.parseExpression());
      }
      return this.options.allowImportExportEverywhere || (t || this.raise(this.start, "'import' and 'export' may only appear at the top level"), this.inModule || this.raise(this.start, "'import' and 'export' may appear only with 'sourceType: module'")), r === M._import ? this.parseImport(s) : this.parseExport(s, n);
    // If the statement does not start with a statement keyword or a
    // brace, it's an ExpressionStatement or LabeledStatement. We
    // simply start parsing an expression, and afterwards, if the
    // next token is a colon and the expression was a simple
    // Identifier node, we switch to interpreting it as a label.
    default:
      if (this.isAsyncFunction())
        return e && this.unexpected(), this.next(), this.parseFunctionStatement(s, !0, !e);
      var c = this.value, l = this.parseExpression();
      return r === M.name && l.type === "Identifier" && this.eat(M.colon) ? this.parseLabeledStatement(s, c, l, e) : this.parseExpressionStatement(s, l);
  }
};
ie.parseBreakContinueStatement = function(e, t) {
  var n = t === "break";
  this.next(), this.eat(M.semi) || this.insertSemicolon() ? e.label = null : this.type !== M.name ? this.unexpected() : (e.label = this.parseIdent(), this.semicolon());
  for (var r = 0; r < this.labels.length; ++r) {
    var s = this.labels[r];
    if ((e.label == null || s.name === e.label.name) && (s.kind != null && (n || s.kind === "loop") || e.label && n))
      break;
  }
  return r === this.labels.length && this.raise(e.start, "Unsyntactic " + t), this.finishNode(e, n ? "BreakStatement" : "ContinueStatement");
};
ie.parseDebuggerStatement = function(e) {
  return this.next(), this.semicolon(), this.finishNode(e, "DebuggerStatement");
};
ie.parseDoStatement = function(e) {
  return this.next(), this.labels.push(Ma), e.body = this.parseStatement("do"), this.labels.pop(), this.expect(M._while), e.test = this.parseParenExpression(), this.options.ecmaVersion >= 6 ? this.eat(M.semi) : this.semicolon(), this.finishNode(e, "DoWhileStatement");
};
ie.parseForStatement = function(e) {
  this.next();
  var t = this.options.ecmaVersion >= 9 && this.canAwait && this.eatContextual("await") ? this.lastTokStart : -1;
  if (this.labels.push(Ma), this.enterScope(0), this.expect(M.parenL), this.type === M.semi)
    return t > -1 && this.unexpected(t), this.parseFor(e, null);
  var n = this.isLet();
  if (this.type === M._var || this.type === M._const || n) {
    var r = this.startNode(), s = n ? "let" : this.value;
    return this.next(), this.parseVar(r, !0, s), this.finishNode(r, "VariableDeclaration"), (this.type === M._in || this.options.ecmaVersion >= 6 && this.isContextual("of")) && r.declarations.length === 1 ? (this.options.ecmaVersion >= 9 && (this.type === M._in ? t > -1 && this.unexpected(t) : e.await = t > -1), this.parseForIn(e, r)) : (t > -1 && this.unexpected(t), this.parseFor(e, r));
  }
  var i = this.isContextual("let"), u = !1, o = this.containsEsc, a = new Ei(), c = this.start, l = t > -1 ? this.parseExprSubscripts(a, "await") : this.parseExpression(!0, a);
  return this.type === M._in || (u = this.options.ecmaVersion >= 6 && this.isContextual("of")) ? (t > -1 ? (this.type === M._in && this.unexpected(t), e.await = !0) : u && this.options.ecmaVersion >= 8 && (l.start === c && !o && l.type === "Identifier" && l.name === "async" ? this.unexpected() : this.options.ecmaVersion >= 9 && (e.await = !1)), i && u && this.raise(l.start, "The left-hand side of a for-of loop may not start with 'let'."), this.toAssignable(l, !1, a), this.checkLValPattern(l), this.parseForIn(e, l)) : (this.checkExpressionErrors(a, !0), t > -1 && this.unexpected(t), this.parseFor(e, l));
};
ie.parseFunctionStatement = function(e, t, n) {
  return this.next(), this.parseFunction(e, cs | (n ? 0 : $u), !1, t);
};
ie.parseIfStatement = function(e) {
  return this.next(), e.test = this.parseParenExpression(), e.consequent = this.parseStatement("if"), e.alternate = this.eat(M._else) ? this.parseStatement("if") : null, this.finishNode(e, "IfStatement");
};
ie.parseReturnStatement = function(e) {
  return !this.inFunction && !this.options.allowReturnOutsideFunction && this.raise(this.start, "'return' outside of function"), this.next(), this.eat(M.semi) || this.insertSemicolon() ? e.argument = null : (e.argument = this.parseExpression(), this.semicolon()), this.finishNode(e, "ReturnStatement");
};
ie.parseSwitchStatement = function(e) {
  this.next(), e.discriminant = this.parseParenExpression(), e.cases = [], this.expect(M.braceL), this.labels.push(eE), this.enterScope(0);
  for (var t, n = !1; this.type !== M.braceR; )
    if (this.type === M._case || this.type === M._default) {
      var r = this.type === M._case;
      t && this.finishNode(t, "SwitchCase"), e.cases.push(t = this.startNode()), t.consequent = [], this.next(), r ? t.test = this.parseExpression() : (n && this.raiseRecoverable(this.lastTokStart, "Multiple default clauses"), n = !0, t.test = null), this.expect(M.colon);
    } else
      t || this.unexpected(), t.consequent.push(this.parseStatement(null));
  return this.exitScope(), t && this.finishNode(t, "SwitchCase"), this.next(), this.labels.pop(), this.finishNode(e, "SwitchStatement");
};
ie.parseThrowStatement = function(e) {
  return this.next(), jt.test(this.input.slice(this.lastTokEnd, this.start)) && this.raise(this.lastTokEnd, "Illegal newline after throw"), e.argument = this.parseExpression(), this.semicolon(), this.finishNode(e, "ThrowStatement");
};
var tE = [];
ie.parseCatchClauseParam = function() {
  var e = this.parseBindingAtom(), t = e.type === "Identifier";
  return this.enterScope(t ? gM : 0), this.checkLValPattern(e, t ? MM : Vn), this.expect(M.parenR), e;
};
ie.parseTryStatement = function(e) {
  if (this.next(), e.block = this.parseBlock(), e.handler = null, this.type === M._catch) {
    var t = this.startNode();
    this.next(), this.eat(M.parenL) ? t.param = this.parseCatchClauseParam() : (this.options.ecmaVersion < 10 && this.unexpected(), t.param = null, this.enterScope(0)), t.body = this.parseBlock(!1), this.exitScope(), e.handler = this.finishNode(t, "CatchClause");
  }
  return e.finalizer = this.eat(M._finally) ? this.parseBlock() : null, !e.handler && !e.finalizer && this.raise(e.start, "Missing catch or finally clause"), this.finishNode(e, "TryStatement");
};
ie.parseVarStatement = function(e, t, n) {
  return this.next(), this.parseVar(e, !1, t, n), this.semicolon(), this.finishNode(e, "VariableDeclaration");
};
ie.parseWhileStatement = function(e) {
  return this.next(), e.test = this.parseParenExpression(), this.labels.push(Ma), e.body = this.parseStatement("while"), this.labels.pop(), this.finishNode(e, "WhileStatement");
};
ie.parseWithStatement = function(e) {
  return this.strict && this.raise(this.start, "'with' in strict mode"), this.next(), e.object = this.parseParenExpression(), e.body = this.parseStatement("with"), this.finishNode(e, "WithStatement");
};
ie.parseEmptyStatement = function(e) {
  return this.next(), this.finishNode(e, "EmptyStatement");
};
ie.parseLabeledStatement = function(e, t, n, r) {
  for (var s = 0, i = this.labels; s < i.length; s += 1) {
    var u = i[s];
    u.name === t && this.raise(n.start, "Label '" + t + "' is already declared");
  }
  for (var o = this.type.isLoop ? "loop" : this.type === M._switch ? "switch" : null, a = this.labels.length - 1; a >= 0; a--) {
    var c = this.labels[a];
    if (c.statementStart === e.start)
      c.statementStart = this.start, c.kind = o;
    else
      break;
  }
  return this.labels.push({ name: t, kind: o, statementStart: this.start }), e.body = this.parseStatement(r ? r.indexOf("label") === -1 ? r + "label" : r : "label"), this.labels.pop(), e.label = n, this.finishNode(e, "LabeledStatement");
};
ie.parseExpressionStatement = function(e, t) {
  return e.expression = t, this.semicolon(), this.finishNode(e, "ExpressionStatement");
};
ie.parseBlock = function(e, t, n) {
  for (e === void 0 && (e = !0), t === void 0 && (t = this.startNode()), t.body = [], this.expect(M.braceL), e && this.enterScope(0); this.type !== M.braceR; ) {
    var r = this.parseStatement(null);
    t.body.push(r);
  }
  return n && (this.strict = !1), this.next(), e && this.exitScope(), this.finishNode(t, "BlockStatement");
};
ie.parseFor = function(e, t) {
  return e.init = t, this.expect(M.semi), e.test = this.type === M.semi ? null : this.parseExpression(), this.expect(M.semi), e.update = this.type === M.parenR ? null : this.parseExpression(), this.expect(M.parenR), e.body = this.parseStatement("for"), this.exitScope(), this.labels.pop(), this.finishNode(e, "ForStatement");
};
ie.parseForIn = function(e, t) {
  var n = this.type === M._in;
  return this.next(), t.type === "VariableDeclaration" && t.declarations[0].init != null && (!n || this.options.ecmaVersion < 8 || this.strict || t.kind !== "var" || t.declarations[0].id.type !== "Identifier") && this.raise(
    t.start,
    (n ? "for-in" : "for-of") + " loop variable declaration may not have an initializer"
  ), e.left = t, e.right = n ? this.parseExpression() : this.parseMaybeAssign(), this.expect(M.parenR), e.body = this.parseStatement("for"), this.exitScope(), this.labels.pop(), this.finishNode(e, n ? "ForInStatement" : "ForOfStatement");
};
ie.parseVar = function(e, t, n, r) {
  for (e.declarations = [], e.kind = n; ; ) {
    var s = this.startNode();
    if (this.parseVarId(s, n), this.eat(M.eq) ? s.init = this.parseMaybeAssign(t) : !r && n === "const" && !(this.type === M._in || this.options.ecmaVersion >= 6 && this.isContextual("of")) ? this.unexpected() : !r && s.id.type !== "Identifier" && !(t && (this.type === M._in || this.isContextual("of"))) ? this.raise(this.lastTokEnd, "Complex binding patterns require an initialization value") : s.init = null, e.declarations.push(this.finishNode(s, "VariableDeclarator")), !this.eat(M.comma))
      break;
  }
  return e;
};
ie.parseVarId = function(e, t) {
  e.id = this.parseBindingAtom(), this.checkLValPattern(e.id, t === "var" ? ba : Vn, !1);
};
var cs = 1, $u = 2, AM = 4;
ie.parseFunction = function(e, t, n, r, s) {
  this.initFunction(e), (this.options.ecmaVersion >= 9 || this.options.ecmaVersion >= 6 && !r) && (this.type === M.star && t & $u && this.unexpected(), e.generator = this.eat(M.star)), this.options.ecmaVersion >= 8 && (e.async = !!r), t & cs && (e.id = t & AM && this.type !== M.name ? null : this.parseIdent(), e.id && !(t & $u) && this.checkLValSimple(e.id, this.strict || e.generator || e.async ? this.treatFunctionsAsVar ? ba : Vn : bM));
  var i = this.yieldPos, u = this.awaitPos, o = this.awaitIdentPos;
  return this.yieldPos = 0, this.awaitPos = 0, this.awaitIdentPos = 0, this.enterScope(ya(e.async, e.generator)), t & cs || (e.id = this.type === M.name ? this.parseIdent() : null), this.parseFunctionParams(e), this.parseFunctionBody(e, n, !1, s), this.yieldPos = i, this.awaitPos = u, this.awaitIdentPos = o, this.finishNode(e, t & cs ? "FunctionDeclaration" : "FunctionExpression");
};
ie.parseFunctionParams = function(e) {
  this.expect(M.parenL), e.params = this.parseBindingList(M.parenR, !1, this.options.ecmaVersion >= 8), this.checkYieldAwaitInDefaultParams();
};
ie.parseClass = function(e, t) {
  this.next();
  var n = this.strict;
  this.strict = !0, this.parseClassId(e, t), this.parseClassSuper(e);
  var r = this.enterClassBody(), s = this.startNode(), i = !1;
  for (s.body = [], this.expect(M.braceL); this.type !== M.braceR; ) {
    var u = this.parseClassElement(e.superClass !== null);
    u && (s.body.push(u), u.type === "MethodDefinition" && u.kind === "constructor" ? (i && this.raiseRecoverable(u.start, "Duplicate constructor in the same class"), i = !0) : u.key && u.key.type === "PrivateIdentifier" && nE(r, u) && this.raiseRecoverable(u.key.start, "Identifier '#" + u.key.name + "' has already been declared"));
  }
  return this.strict = n, this.next(), e.body = this.finishNode(s, "ClassBody"), this.exitClassBody(), this.finishNode(e, t ? "ClassDeclaration" : "ClassExpression");
};
ie.parseClassElement = function(e) {
  if (this.eat(M.semi))
    return null;
  var t = this.options.ecmaVersion, n = this.startNode(), r = "", s = !1, i = !1, u = "method", o = !1;
  if (this.eatContextual("static")) {
    if (t >= 13 && this.eat(M.braceL))
      return this.parseClassStaticBlock(n), n;
    this.isClassElementNameStart() || this.type === M.star ? o = !0 : r = "static";
  }
  if (n.static = o, !r && t >= 8 && this.eatContextual("async") && ((this.isClassElementNameStart() || this.type === M.star) && !this.canInsertSemicolon() ? i = !0 : r = "async"), !r && (t >= 9 || !i) && this.eat(M.star) && (s = !0), !r && !i && !s) {
    var a = this.value;
    (this.eatContextual("get") || this.eatContextual("set")) && (this.isClassElementNameStart() ? u = a : r = a);
  }
  if (r ? (n.computed = !1, n.key = this.startNodeAt(this.lastTokStart, this.lastTokStartLoc), n.key.name = r, this.finishNode(n.key, "Identifier")) : this.parseClassElementName(n), t < 13 || this.type === M.parenL || u !== "method" || s || i) {
    var c = !n.static && li(n, "constructor"), l = c && e;
    c && u !== "method" && this.raise(n.key.start, "Constructor can't have get/set modifier"), n.kind = c ? "constructor" : u, this.parseClassMethod(n, s, i, l);
  } else
    this.parseClassField(n);
  return n;
};
ie.isClassElementNameStart = function() {
  return this.type === M.name || this.type === M.privateId || this.type === M.num || this.type === M.string || this.type === M.bracketL || this.type.keyword;
};
ie.parseClassElementName = function(e) {
  this.type === M.privateId ? (this.value === "constructor" && this.raise(this.start, "Classes can't have an element named '#constructor'"), e.computed = !1, e.key = this.parsePrivateIdent()) : this.parsePropertyName(e);
};
ie.parseClassMethod = function(e, t, n, r) {
  var s = e.key;
  e.kind === "constructor" ? (t && this.raise(s.start, "Constructor can't be a generator"), n && this.raise(s.start, "Constructor can't be an async method")) : e.static && li(e, "prototype") && this.raise(s.start, "Classes may not have a static property named prototype");
  var i = e.value = this.parseMethod(t, n, r);
  return e.kind === "get" && i.params.length !== 0 && this.raiseRecoverable(i.start, "getter should have no params"), e.kind === "set" && i.params.length !== 1 && this.raiseRecoverable(i.start, "setter should have exactly one param"), e.kind === "set" && i.params[0].type === "RestElement" && this.raiseRecoverable(i.params[0].start, "Setter cannot use rest params"), this.finishNode(e, "MethodDefinition");
};
ie.parseClassField = function(e) {
  if (li(e, "constructor") ? this.raise(e.key.start, "Classes can't have a field named 'constructor'") : e.static && li(e, "prototype") && this.raise(e.key.start, "Classes can't have a static field named 'prototype'"), this.eat(M.eq)) {
    var t = this.currentThisScope(), n = t.inClassFieldInit;
    t.inClassFieldInit = !0, e.value = this.parseMaybeAssign(), t.inClassFieldInit = n;
  } else
    e.value = null;
  return this.semicolon(), this.finishNode(e, "PropertyDefinition");
};
ie.parseClassStaticBlock = function(e) {
  e.body = [];
  var t = this.labels;
  for (this.labels = [], this.enterScope(Ss | ma); this.type !== M.braceR; ) {
    var n = this.parseStatement(null);
    e.body.push(n);
  }
  return this.next(), this.exitScope(), this.labels = t, this.finishNode(e, "StaticBlock");
};
ie.parseClassId = function(e, t) {
  this.type === M.name ? (e.id = this.parseIdent(), t && this.checkLValSimple(e.id, Vn, !1)) : (t === !0 && this.unexpected(), e.id = null);
};
ie.parseClassSuper = function(e) {
  e.superClass = this.eat(M._extends) ? this.parseExprSubscripts(null, !1) : null;
};
ie.enterClassBody = function() {
  var e = { declared: /* @__PURE__ */ Object.create(null), used: [] };
  return this.privateNameStack.push(e), e.declared;
};
ie.exitClassBody = function() {
  var e = this.privateNameStack.pop(), t = e.declared, n = e.used;
  if (this.options.checkPrivateFields)
    for (var r = this.privateNameStack.length, s = r === 0 ? null : this.privateNameStack[r - 1], i = 0; i < n.length; ++i) {
      var u = n[i];
      Tr(t, u.name) || (s ? s.used.push(u) : this.raiseRecoverable(u.start, "Private field '#" + u.name + "' must be declared in an enclosing class"));
    }
};
function nE(e, t) {
  var n = t.key.name, r = e[n], s = "true";
  return t.type === "MethodDefinition" && (t.kind === "get" || t.kind === "set") && (s = (t.static ? "s" : "i") + t.kind), r === "iget" && s === "iset" || r === "iset" && s === "iget" || r === "sget" && s === "sset" || r === "sset" && s === "sget" ? (e[n] = "true", !1) : r ? !0 : (e[n] = s, !1);
}
function li(e, t) {
  var n = e.computed, r = e.key;
  return !n && (r.type === "Identifier" && r.name === t || r.type === "Literal" && r.value === t);
}
ie.parseExportAllDeclaration = function(e, t) {
  return this.options.ecmaVersion >= 11 && (this.eatContextual("as") ? (e.exported = this.parseModuleExportName(), this.checkExport(t, e.exported, this.lastTokStart)) : e.exported = null), this.expectContextual("from"), this.type !== M.string && this.unexpected(), e.source = this.parseExprAtom(), this.options.ecmaVersion >= 16 && (e.attributes = this.parseWithClause()), this.semicolon(), this.finishNode(e, "ExportAllDeclaration");
};
ie.parseExport = function(e, t) {
  if (this.next(), this.eat(M.star))
    return this.parseExportAllDeclaration(e, t);
  if (this.eat(M._default))
    return this.checkExport(t, "default", this.lastTokStart), e.declaration = this.parseExportDefaultDeclaration(), this.finishNode(e, "ExportDefaultDeclaration");
  if (this.shouldParseExportStatement())
    e.declaration = this.parseExportDeclaration(e), e.declaration.type === "VariableDeclaration" ? this.checkVariableExport(t, e.declaration.declarations) : this.checkExport(t, e.declaration.id, e.declaration.id.start), e.specifiers = [], e.source = null;
  else {
    if (e.declaration = null, e.specifiers = this.parseExportSpecifiers(t), this.eatContextual("from"))
      this.type !== M.string && this.unexpected(), e.source = this.parseExprAtom(), this.options.ecmaVersion >= 16 && (e.attributes = this.parseWithClause());
    else {
      for (var n = 0, r = e.specifiers; n < r.length; n += 1) {
        var s = r[n];
        this.checkUnreserved(s.local), this.checkLocalExport(s.local), s.local.type === "Literal" && this.raise(s.local.start, "A string literal cannot be used as an exported binding without `from`.");
      }
      e.source = null;
    }
    this.semicolon();
  }
  return this.finishNode(e, "ExportNamedDeclaration");
};
ie.parseExportDeclaration = function(e) {
  return this.parseStatement(null);
};
ie.parseExportDefaultDeclaration = function() {
  var e;
  if (this.type === M._function || (e = this.isAsyncFunction())) {
    var t = this.startNode();
    return this.next(), e && this.next(), this.parseFunction(t, cs | AM, !1, e);
  } else if (this.type === M._class) {
    var n = this.startNode();
    return this.parseClass(n, "nullableID");
  } else {
    var r = this.parseMaybeAssign();
    return this.semicolon(), r;
  }
};
ie.checkExport = function(e, t, n) {
  e && (typeof t != "string" && (t = t.type === "Identifier" ? t.name : t.value), Tr(e, t) && this.raiseRecoverable(n, "Duplicate export '" + t + "'"), e[t] = !0);
};
ie.checkPatternExport = function(e, t) {
  var n = t.type;
  if (n === "Identifier")
    this.checkExport(e, t, t.start);
  else if (n === "ObjectPattern")
    for (var r = 0, s = t.properties; r < s.length; r += 1) {
      var i = s[r];
      this.checkPatternExport(e, i);
    }
  else if (n === "ArrayPattern")
    for (var u = 0, o = t.elements; u < o.length; u += 1) {
      var a = o[u];
      a && this.checkPatternExport(e, a);
    }
  else n === "Property" ? this.checkPatternExport(e, t.value) : n === "AssignmentPattern" ? this.checkPatternExport(e, t.left) : n === "RestElement" && this.checkPatternExport(e, t.argument);
};
ie.checkVariableExport = function(e, t) {
  if (e)
    for (var n = 0, r = t; n < r.length; n += 1) {
      var s = r[n];
      this.checkPatternExport(e, s.id);
    }
};
ie.shouldParseExportStatement = function() {
  return this.type.keyword === "var" || this.type.keyword === "const" || this.type.keyword === "class" || this.type.keyword === "function" || this.isLet() || this.isAsyncFunction();
};
ie.parseExportSpecifier = function(e) {
  var t = this.startNode();
  return t.local = this.parseModuleExportName(), t.exported = this.eatContextual("as") ? this.parseModuleExportName() : t.local, this.checkExport(
    e,
    t.exported,
    t.exported.start
  ), this.finishNode(t, "ExportSpecifier");
};
ie.parseExportSpecifiers = function(e) {
  var t = [], n = !0;
  for (this.expect(M.braceL); !this.eat(M.braceR); ) {
    if (n)
      n = !1;
    else if (this.expect(M.comma), this.afterTrailingComma(M.braceR))
      break;
    t.push(this.parseExportSpecifier(e));
  }
  return t;
};
ie.parseImport = function(e) {
  return this.next(), this.type === M.string ? (e.specifiers = tE, e.source = this.parseExprAtom()) : (e.specifiers = this.parseImportSpecifiers(), this.expectContextual("from"), e.source = this.type === M.string ? this.parseExprAtom() : this.unexpected()), this.options.ecmaVersion >= 16 && (e.attributes = this.parseWithClause()), this.semicolon(), this.finishNode(e, "ImportDeclaration");
};
ie.parseImportSpecifier = function() {
  var e = this.startNode();
  return e.imported = this.parseModuleExportName(), this.eatContextual("as") ? e.local = this.parseIdent() : (this.checkUnreserved(e.imported), e.local = e.imported), this.checkLValSimple(e.local, Vn), this.finishNode(e, "ImportSpecifier");
};
ie.parseImportDefaultSpecifier = function() {
  var e = this.startNode();
  return e.local = this.parseIdent(), this.checkLValSimple(e.local, Vn), this.finishNode(e, "ImportDefaultSpecifier");
};
ie.parseImportNamespaceSpecifier = function() {
  var e = this.startNode();
  return this.next(), this.expectContextual("as"), e.local = this.parseIdent(), this.checkLValSimple(e.local, Vn), this.finishNode(e, "ImportNamespaceSpecifier");
};
ie.parseImportSpecifiers = function() {
  var e = [], t = !0;
  if (this.type === M.name && (e.push(this.parseImportDefaultSpecifier()), !this.eat(M.comma)))
    return e;
  if (this.type === M.star)
    return e.push(this.parseImportNamespaceSpecifier()), e;
  for (this.expect(M.braceL); !this.eat(M.braceR); ) {
    if (t)
      t = !1;
    else if (this.expect(M.comma), this.afterTrailingComma(M.braceR))
      break;
    e.push(this.parseImportSpecifier());
  }
  return e;
};
ie.parseWithClause = function() {
  var e = [];
  if (!this.eat(M._with))
    return e;
  this.expect(M.braceL);
  for (var t = {}, n = !0; !this.eat(M.braceR); ) {
    if (n)
      n = !1;
    else if (this.expect(M.comma), this.afterTrailingComma(M.braceR))
      break;
    var r = this.parseImportAttribute(), s = r.key.type === "Identifier" ? r.key.name : r.key.value;
    Tr(t, s) && this.raiseRecoverable(r.key.start, "Duplicate attribute key '" + s + "'"), t[s] = !0, e.push(r);
  }
  return e;
};
ie.parseImportAttribute = function() {
  var e = this.startNode();
  return e.key = this.type === M.string ? this.parseExprAtom() : this.parseIdent(this.options.allowReserved !== "never"), this.expect(M.colon), this.type !== M.string && this.unexpected(), e.value = this.parseExprAtom(), this.finishNode(e, "ImportAttribute");
};
ie.parseModuleExportName = function() {
  if (this.options.ecmaVersion >= 13 && this.type === M.string) {
    var e = this.parseLiteral(this.value);
    return J7.test(e.value) && this.raise(e.start, "An export name cannot include a lone surrogate."), e;
  }
  return this.parseIdent(!0);
};
ie.adaptDirectivePrologue = function(e) {
  for (var t = 0; t < e.length && this.isDirectiveCandidate(e[t]); ++t)
    e[t].directive = e[t].expression.raw.slice(1, -1);
};
ie.isDirectiveCandidate = function(e) {
  return this.options.ecmaVersion >= 5 && e.type === "ExpressionStatement" && e.expression.type === "Literal" && typeof e.expression.value == "string" && // Reject parenthesized strings.
  (this.input[e.start] === '"' || this.input[e.start] === "'");
};
var Ut = lt.prototype;
Ut.toAssignable = function(e, t, n) {
  if (this.options.ecmaVersion >= 6 && e)
    switch (e.type) {
      case "Identifier":
        this.inAsync && e.name === "await" && this.raise(e.start, "Cannot use 'await' as identifier inside an async function");
        break;
      case "ObjectPattern":
      case "ArrayPattern":
      case "AssignmentPattern":
      case "RestElement":
        break;
      case "ObjectExpression":
        e.type = "ObjectPattern", n && this.checkPatternErrors(n, !0);
        for (var r = 0, s = e.properties; r < s.length; r += 1) {
          var i = s[r];
          this.toAssignable(i, t), i.type === "RestElement" && (i.argument.type === "ArrayPattern" || i.argument.type === "ObjectPattern") && this.raise(i.argument.start, "Unexpected token");
        }
        break;
      case "Property":
        e.kind !== "init" && this.raise(e.key.start, "Object pattern can't contain getter or setter"), this.toAssignable(e.value, t);
        break;
      case "ArrayExpression":
        e.type = "ArrayPattern", n && this.checkPatternErrors(n, !0), this.toAssignableList(e.elements, t);
        break;
      case "SpreadElement":
        e.type = "RestElement", this.toAssignable(e.argument, t), e.argument.type === "AssignmentPattern" && this.raise(e.argument.start, "Rest elements cannot have a default value");
        break;
      case "AssignmentExpression":
        e.operator !== "=" && this.raise(e.left.end, "Only '=' operator can be used for specifying default value."), e.type = "AssignmentPattern", delete e.operator, this.toAssignable(e.left, t);
        break;
      case "ParenthesizedExpression":
        this.toAssignable(e.expression, t, n);
        break;
      case "ChainExpression":
        this.raiseRecoverable(e.start, "Optional chaining cannot appear in left-hand side");
        break;
      case "MemberExpression":
        if (!t)
          break;
      default:
        this.raise(e.start, "Assigning to rvalue");
    }
  else n && this.checkPatternErrors(n, !0);
  return e;
};
Ut.toAssignableList = function(e, t) {
  for (var n = e.length, r = 0; r < n; r++) {
    var s = e[r];
    s && this.toAssignable(s, t);
  }
  if (n) {
    var i = e[n - 1];
    this.options.ecmaVersion === 6 && t && i && i.type === "RestElement" && i.argument.type !== "Identifier" && this.unexpected(i.argument.start);
  }
  return e;
};
Ut.parseSpread = function(e) {
  var t = this.startNode();
  return this.next(), t.argument = this.parseMaybeAssign(!1, e), this.finishNode(t, "SpreadElement");
};
Ut.parseRestBinding = function() {
  var e = this.startNode();
  return this.next(), this.options.ecmaVersion === 6 && this.type !== M.name && this.unexpected(), e.argument = this.parseBindingAtom(), this.finishNode(e, "RestElement");
};
Ut.parseBindingAtom = function() {
  if (this.options.ecmaVersion >= 6)
    switch (this.type) {
      case M.bracketL:
        var e = this.startNode();
        return this.next(), e.elements = this.parseBindingList(M.bracketR, !0, !0), this.finishNode(e, "ArrayPattern");
      case M.braceL:
        return this.parseObj(!0);
    }
  return this.parseIdent();
};
Ut.parseBindingList = function(e, t, n, r) {
  for (var s = [], i = !0; !this.eat(e); )
    if (i ? i = !1 : this.expect(M.comma), t && this.type === M.comma)
      s.push(null);
    else {
      if (n && this.afterTrailingComma(e))
        break;
      if (this.type === M.ellipsis) {
        var u = this.parseRestBinding();
        this.parseBindingListItem(u), s.push(u), this.type === M.comma && this.raiseRecoverable(this.start, "Comma is not permitted after the rest element"), this.expect(e);
        break;
      } else
        s.push(this.parseAssignableListItem(r));
    }
  return s;
};
Ut.parseAssignableListItem = function(e) {
  var t = this.parseMaybeDefault(this.start, this.startLoc);
  return this.parseBindingListItem(t), t;
};
Ut.parseBindingListItem = function(e) {
  return e;
};
Ut.parseMaybeDefault = function(e, t, n) {
  if (n = n || this.parseBindingAtom(), this.options.ecmaVersion < 6 || !this.eat(M.eq))
    return n;
  var r = this.startNodeAt(e, t);
  return r.left = n, r.right = this.parseMaybeAssign(), this.finishNode(r, "AssignmentPattern");
};
Ut.checkLValSimple = function(e, t, n) {
  t === void 0 && (t = ci);
  var r = t !== ci;
  switch (e.type) {
    case "Identifier":
      this.strict && this.reservedWordsStrictBind.test(e.name) && this.raiseRecoverable(e.start, (r ? "Binding " : "Assigning to ") + e.name + " in strict mode"), r && (t === Vn && e.name === "let" && this.raiseRecoverable(e.start, "let is disallowed as a lexically bound name"), n && (Tr(n, e.name) && this.raiseRecoverable(e.start, "Argument name clash"), n[e.name] = !0), t !== CM && this.declareName(e.name, t, e.start));
      break;
    case "ChainExpression":
      this.raiseRecoverable(e.start, "Optional chaining cannot appear in left-hand side");
      break;
    case "MemberExpression":
      r && this.raiseRecoverable(e.start, "Binding member expression");
      break;
    case "ParenthesizedExpression":
      return r && this.raiseRecoverable(e.start, "Binding parenthesized expression"), this.checkLValSimple(e.expression, t, n);
    default:
      this.raise(e.start, (r ? "Binding" : "Assigning to") + " rvalue");
  }
};
Ut.checkLValPattern = function(e, t, n) {
  switch (t === void 0 && (t = ci), e.type) {
    case "ObjectPattern":
      for (var r = 0, s = e.properties; r < s.length; r += 1) {
        var i = s[r];
        this.checkLValInnerPattern(i, t, n);
      }
      break;
    case "ArrayPattern":
      for (var u = 0, o = e.elements; u < o.length; u += 1) {
        var a = o[u];
        a && this.checkLValInnerPattern(a, t, n);
      }
      break;
    default:
      this.checkLValSimple(e, t, n);
  }
};
Ut.checkLValInnerPattern = function(e, t, n) {
  switch (t === void 0 && (t = ci), e.type) {
    case "Property":
      this.checkLValInnerPattern(e.value, t, n);
      break;
    case "AssignmentPattern":
      this.checkLValPattern(e.left, t, n);
      break;
    case "RestElement":
      this.checkLValPattern(e.argument, t, n);
      break;
    default:
      this.checkLValPattern(e, t, n);
  }
};
var en = function(t, n, r, s, i) {
  this.token = t, this.isExpr = !!n, this.preserveSpace = !!r, this.override = s, this.generator = !!i;
}, tt = {
  b_stat: new en("{", !1),
  b_expr: new en("{", !0),
  b_tmpl: new en("${", !1),
  p_stat: new en("(", !1),
  p_expr: new en("(", !0),
  q_tmpl: new en("`", !0, !0, function(e) {
    return e.tryReadTemplateToken();
  }),
  f_stat: new en("function", !1),
  f_expr: new en("function", !0),
  f_expr_gen: new en("function", !0, !1, null, !0),
  f_gen: new en("function", !1, !1, null, !0)
}, Ir = lt.prototype;
Ir.initialContext = function() {
  return [tt.b_stat];
};
Ir.curContext = function() {
  return this.context[this.context.length - 1];
};
Ir.braceIsBlock = function(e) {
  var t = this.curContext();
  return t === tt.f_expr || t === tt.f_stat ? !0 : e === M.colon && (t === tt.b_stat || t === tt.b_expr) ? !t.isExpr : e === M._return || e === M.name && this.exprAllowed ? jt.test(this.input.slice(this.lastTokEnd, this.start)) : e === M._else || e === M.semi || e === M.eof || e === M.parenR || e === M.arrow ? !0 : e === M.braceL ? t === tt.b_stat : e === M._var || e === M._const || e === M.name ? !1 : !this.exprAllowed;
};
Ir.inGeneratorContext = function() {
  for (var e = this.context.length - 1; e >= 1; e--) {
    var t = this.context[e];
    if (t.token === "function")
      return t.generator;
  }
  return !1;
};
Ir.updateContext = function(e) {
  var t, n = this.type;
  n.keyword && e === M.dot ? this.exprAllowed = !1 : (t = n.updateContext) ? t.call(this, e) : this.exprAllowed = n.beforeExpr;
};
Ir.overrideContext = function(e) {
  this.curContext() !== e && (this.context[this.context.length - 1] = e);
};
M.parenR.updateContext = M.braceR.updateContext = function() {
  if (this.context.length === 1) {
    this.exprAllowed = !0;
    return;
  }
  var e = this.context.pop();
  e === tt.b_stat && this.curContext().token === "function" && (e = this.context.pop()), this.exprAllowed = !e.isExpr;
};
M.braceL.updateContext = function(e) {
  this.context.push(this.braceIsBlock(e) ? tt.b_stat : tt.b_expr), this.exprAllowed = !0;
};
M.dollarBraceL.updateContext = function() {
  this.context.push(tt.b_tmpl), this.exprAllowed = !0;
};
M.parenL.updateContext = function(e) {
  var t = e === M._if || e === M._for || e === M._with || e === M._while;
  this.context.push(t ? tt.p_stat : tt.p_expr), this.exprAllowed = !0;
};
M.incDec.updateContext = function() {
};
M._function.updateContext = M._class.updateContext = function(e) {
  e.beforeExpr && e !== M._else && !(e === M.semi && this.curContext() !== tt.p_stat) && !(e === M._return && jt.test(this.input.slice(this.lastTokEnd, this.start))) && !((e === M.colon || e === M.braceL) && this.curContext() === tt.b_stat) ? this.context.push(tt.f_expr) : this.context.push(tt.f_stat), this.exprAllowed = !1;
};
M.colon.updateContext = function() {
  this.curContext().token === "function" && this.context.pop(), this.exprAllowed = !0;
};
M.backQuote.updateContext = function() {
  this.curContext() === tt.q_tmpl ? this.context.pop() : this.context.push(tt.q_tmpl), this.exprAllowed = !1;
};
M.star.updateContext = function(e) {
  if (e === M._function) {
    var t = this.context.length - 1;
    this.context[t] === tt.f_expr ? this.context[t] = tt.f_expr_gen : this.context[t] = tt.f_gen;
  }
  this.exprAllowed = !0;
};
M.name.updateContext = function(e) {
  var t = !1;
  this.options.ecmaVersion >= 6 && e !== M.dot && (this.value === "of" && !this.exprAllowed || this.value === "yield" && this.inGeneratorContext()) && (t = !0), this.exprAllowed = t;
};
var Ce = lt.prototype;
Ce.checkPropClash = function(e, t, n) {
  if (!(this.options.ecmaVersion >= 9 && e.type === "SpreadElement") && !(this.options.ecmaVersion >= 6 && (e.computed || e.method || e.shorthand))) {
    var r = e.key, s;
    switch (r.type) {
      case "Identifier":
        s = r.name;
        break;
      case "Literal":
        s = String(r.value);
        break;
      default:
        return;
    }
    var i = e.kind;
    if (this.options.ecmaVersion >= 6) {
      s === "__proto__" && i === "init" && (t.proto && (n ? n.doubleProto < 0 && (n.doubleProto = r.start) : this.raiseRecoverable(r.start, "Redefinition of __proto__ property")), t.proto = !0);
      return;
    }
    s = "$" + s;
    var u = t[s];
    if (u) {
      var o;
      i === "init" ? o = this.strict && u.init || u.get || u.set : o = u.init || u[i], o && this.raiseRecoverable(r.start, "Redefinition of property");
    } else
      u = t[s] = {
        init: !1,
        get: !1,
        set: !1
      };
    u[i] = !0;
  }
};
Ce.parseExpression = function(e, t) {
  var n = this.start, r = this.startLoc, s = this.parseMaybeAssign(e, t);
  if (this.type === M.comma) {
    var i = this.startNodeAt(n, r);
    for (i.expressions = [s]; this.eat(M.comma); )
      i.expressions.push(this.parseMaybeAssign(e, t));
    return this.finishNode(i, "SequenceExpression");
  }
  return s;
};
Ce.parseMaybeAssign = function(e, t, n) {
  if (this.isContextual("yield")) {
    if (this.inGenerator)
      return this.parseYield(e);
    this.exprAllowed = !1;
  }
  var r = !1, s = -1, i = -1, u = -1;
  t ? (s = t.parenthesizedAssign, i = t.trailingComma, u = t.doubleProto, t.parenthesizedAssign = t.trailingComma = -1) : (t = new Ei(), r = !0);
  var o = this.start, a = this.startLoc;
  (this.type === M.parenL || this.type === M.name) && (this.potentialArrowAt = this.start, this.potentialArrowInForAwait = e === "await");
  var c = this.parseMaybeConditional(e, t);
  if (n && (c = n.call(this, c, o, a)), this.type.isAssign) {
    var l = this.startNodeAt(o, a);
    return l.operator = this.value, this.type === M.eq && (c = this.toAssignable(c, !1, t)), r || (t.parenthesizedAssign = t.trailingComma = t.doubleProto = -1), t.shorthandAssign >= c.start && (t.shorthandAssign = -1), this.type === M.eq ? this.checkLValPattern(c) : this.checkLValSimple(c), l.left = c, this.next(), l.right = this.parseMaybeAssign(e), u > -1 && (t.doubleProto = u), this.finishNode(l, "AssignmentExpression");
  } else
    r && this.checkExpressionErrors(t, !0);
  return s > -1 && (t.parenthesizedAssign = s), i > -1 && (t.trailingComma = i), c;
};
Ce.parseMaybeConditional = function(e, t) {
  var n = this.start, r = this.startLoc, s = this.parseExprOps(e, t);
  if (this.checkExpressionErrors(t))
    return s;
  if (this.eat(M.question)) {
    var i = this.startNodeAt(n, r);
    return i.test = s, i.consequent = this.parseMaybeAssign(), this.expect(M.colon), i.alternate = this.parseMaybeAssign(e), this.finishNode(i, "ConditionalExpression");
  }
  return s;
};
Ce.parseExprOps = function(e, t) {
  var n = this.start, r = this.startLoc, s = this.parseMaybeUnary(t, !1, !1, e);
  return this.checkExpressionErrors(t) || s.start === n && s.type === "ArrowFunctionExpression" ? s : this.parseExprOp(s, n, r, -1, e);
};
Ce.parseExprOp = function(e, t, n, r, s) {
  var i = this.type.binop;
  if (i != null && (!s || this.type !== M._in) && i > r) {
    var u = this.type === M.logicalOR || this.type === M.logicalAND, o = this.type === M.coalesce;
    o && (i = M.logicalAND.binop);
    var a = this.value;
    this.next();
    var c = this.start, l = this.startLoc, p = this.parseExprOp(this.parseMaybeUnary(null, !1, !1, s), c, l, i, s), d = this.buildBinary(t, n, e, p, a, u || o);
    return (u && this.type === M.coalesce || o && (this.type === M.logicalOR || this.type === M.logicalAND)) && this.raiseRecoverable(this.start, "Logical expressions and coalesce expressions cannot be mixed. Wrap either by parentheses"), this.parseExprOp(d, t, n, r, s);
  }
  return e;
};
Ce.buildBinary = function(e, t, n, r, s, i) {
  r.type === "PrivateIdentifier" && this.raise(r.start, "Private identifier can only be left side of binary expression");
  var u = this.startNodeAt(e, t);
  return u.left = n, u.operator = s, u.right = r, this.finishNode(u, i ? "LogicalExpression" : "BinaryExpression");
};
Ce.parseMaybeUnary = function(e, t, n, r) {
  var s = this.start, i = this.startLoc, u;
  if (this.isContextual("await") && this.canAwait)
    u = this.parseAwait(r), t = !0;
  else if (this.type.prefix) {
    var o = this.startNode(), a = this.type === M.incDec;
    o.operator = this.value, o.prefix = !0, this.next(), o.argument = this.parseMaybeUnary(null, !0, a, r), this.checkExpressionErrors(e, !0), a ? this.checkLValSimple(o.argument) : this.strict && o.operator === "delete" && PM(o.argument) ? this.raiseRecoverable(o.start, "Deleting local variable in strict mode") : o.operator === "delete" && eo(o.argument) ? this.raiseRecoverable(o.start, "Private fields can not be deleted") : t = !0, u = this.finishNode(o, a ? "UpdateExpression" : "UnaryExpression");
  } else if (!t && this.type === M.privateId)
    (r || this.privateNameStack.length === 0) && this.options.checkPrivateFields && this.unexpected(), u = this.parsePrivateIdent(), this.type !== M._in && this.unexpected();
  else {
    if (u = this.parseExprSubscripts(e, r), this.checkExpressionErrors(e))
      return u;
    for (; this.type.postfix && !this.canInsertSemicolon(); ) {
      var c = this.startNodeAt(s, i);
      c.operator = this.value, c.prefix = !1, c.argument = u, this.checkLValSimple(u), this.next(), u = this.finishNode(c, "UpdateExpression");
    }
  }
  if (!n && this.eat(M.starstar))
    if (t)
      this.unexpected(this.lastTokStart);
    else
      return this.buildBinary(s, i, u, this.parseMaybeUnary(null, !1, !1, r), "**", !1);
  else
    return u;
};
function PM(e) {
  return e.type === "Identifier" || e.type === "ParenthesizedExpression" && PM(e.expression);
}
function eo(e) {
  return e.type === "MemberExpression" && e.property.type === "PrivateIdentifier" || e.type === "ChainExpression" && eo(e.expression) || e.type === "ParenthesizedExpression" && eo(e.expression);
}
Ce.parseExprSubscripts = function(e, t) {
  var n = this.start, r = this.startLoc, s = this.parseExprAtom(e, t);
  if (s.type === "ArrowFunctionExpression" && this.input.slice(this.lastTokStart, this.lastTokEnd) !== ")")
    return s;
  var i = this.parseSubscripts(s, n, r, !1, t);
  return e && i.type === "MemberExpression" && (e.parenthesizedAssign >= i.start && (e.parenthesizedAssign = -1), e.parenthesizedBind >= i.start && (e.parenthesizedBind = -1), e.trailingComma >= i.start && (e.trailingComma = -1)), i;
};
Ce.parseSubscripts = function(e, t, n, r, s) {
  for (var i = this.options.ecmaVersion >= 8 && e.type === "Identifier" && e.name === "async" && this.lastTokEnd === e.end && !this.canInsertSemicolon() && e.end - e.start === 5 && this.potentialArrowAt === e.start, u = !1; ; ) {
    var o = this.parseSubscript(e, t, n, r, i, u, s);
    if (o.optional && (u = !0), o === e || o.type === "ArrowFunctionExpression") {
      if (u) {
        var a = this.startNodeAt(t, n);
        a.expression = o, o = this.finishNode(a, "ChainExpression");
      }
      return o;
    }
    e = o;
  }
};
Ce.shouldParseAsyncArrow = function() {
  return !this.canInsertSemicolon() && this.eat(M.arrow);
};
Ce.parseSubscriptAsyncArrow = function(e, t, n, r) {
  return this.parseArrowExpression(this.startNodeAt(e, t), n, !0, r);
};
Ce.parseSubscript = function(e, t, n, r, s, i, u) {
  var o = this.options.ecmaVersion >= 11, a = o && this.eat(M.questionDot);
  r && a && this.raise(this.lastTokStart, "Optional chaining cannot appear in the callee of new expressions");
  var c = this.eat(M.bracketL);
  if (c || a && this.type !== M.parenL && this.type !== M.backQuote || this.eat(M.dot)) {
    var l = this.startNodeAt(t, n);
    l.object = e, c ? (l.property = this.parseExpression(), this.expect(M.bracketR)) : this.type === M.privateId && e.type !== "Super" ? l.property = this.parsePrivateIdent() : l.property = this.parseIdent(this.options.allowReserved !== "never"), l.computed = !!c, o && (l.optional = a), e = this.finishNode(l, "MemberExpression");
  } else if (!r && this.eat(M.parenL)) {
    var p = new Ei(), d = this.yieldPos, g = this.awaitPos, C = this.awaitIdentPos;
    this.yieldPos = 0, this.awaitPos = 0, this.awaitIdentPos = 0;
    var A = this.parseExprList(M.parenR, this.options.ecmaVersion >= 8, !1, p);
    if (s && !a && this.shouldParseAsyncArrow())
      return this.checkPatternErrors(p, !1), this.checkYieldAwaitInDefaultParams(), this.awaitIdentPos > 0 && this.raise(this.awaitIdentPos, "Cannot use 'await' as identifier inside an async function"), this.yieldPos = d, this.awaitPos = g, this.awaitIdentPos = C, this.parseSubscriptAsyncArrow(t, n, A, u);
    this.checkExpressionErrors(p, !0), this.yieldPos = d || this.yieldPos, this.awaitPos = g || this.awaitPos, this.awaitIdentPos = C || this.awaitIdentPos;
    var v = this.startNodeAt(t, n);
    v.callee = e, v.arguments = A, o && (v.optional = a), e = this.finishNode(v, "CallExpression");
  } else if (this.type === M.backQuote) {
    (a || i) && this.raise(this.start, "Optional chaining cannot appear in the tag of tagged template expressions");
    var k = this.startNodeAt(t, n);
    k.tag = e, k.quasi = this.parseTemplate({ isTagged: !0 }), e = this.finishNode(k, "TaggedTemplateExpression");
  }
  return e;
};
Ce.parseExprAtom = function(e, t, n) {
  this.type === M.slash && this.readRegexp();
  var r, s = this.potentialArrowAt === this.start;
  switch (this.type) {
    case M._super:
      return this.allowSuper || this.raise(this.start, "'super' keyword outside a method"), r = this.startNode(), this.next(), this.type === M.parenL && !this.allowDirectSuper && this.raise(r.start, "super() call outside constructor of a subclass"), this.type !== M.dot && this.type !== M.bracketL && this.type !== M.parenL && this.unexpected(), this.finishNode(r, "Super");
    case M._this:
      return r = this.startNode(), this.next(), this.finishNode(r, "ThisExpression");
    case M.name:
      var i = this.start, u = this.startLoc, o = this.containsEsc, a = this.parseIdent(!1);
      if (this.options.ecmaVersion >= 8 && !o && a.name === "async" && !this.canInsertSemicolon() && this.eat(M._function))
        return this.overrideContext(tt.f_expr), this.parseFunction(this.startNodeAt(i, u), 0, !1, !0, t);
      if (s && !this.canInsertSemicolon()) {
        if (this.eat(M.arrow))
          return this.parseArrowExpression(this.startNodeAt(i, u), [a], !1, t);
        if (this.options.ecmaVersion >= 8 && a.name === "async" && this.type === M.name && !o && (!this.potentialArrowInForAwait || this.value !== "of" || this.containsEsc))
          return a = this.parseIdent(!1), (this.canInsertSemicolon() || !this.eat(M.arrow)) && this.unexpected(), this.parseArrowExpression(this.startNodeAt(i, u), [a], !0, t);
      }
      return a;
    case M.regexp:
      var c = this.value;
      return r = this.parseLiteral(c.value), r.regex = { pattern: c.pattern, flags: c.flags }, r;
    case M.num:
    case M.string:
      return this.parseLiteral(this.value);
    case M._null:
    case M._true:
    case M._false:
      return r = this.startNode(), r.value = this.type === M._null ? null : this.type === M._true, r.raw = this.type.keyword, this.next(), this.finishNode(r, "Literal");
    case M.parenL:
      var l = this.start, p = this.parseParenAndDistinguishExpression(s, t);
      return e && (e.parenthesizedAssign < 0 && !this.isSimpleAssignTarget(p) && (e.parenthesizedAssign = l), e.parenthesizedBind < 0 && (e.parenthesizedBind = l)), p;
    case M.bracketL:
      return r = this.startNode(), this.next(), r.elements = this.parseExprList(M.bracketR, !0, !0, e), this.finishNode(r, "ArrayExpression");
    case M.braceL:
      return this.overrideContext(tt.b_expr), this.parseObj(!1, e);
    case M._function:
      return r = this.startNode(), this.next(), this.parseFunction(r, 0);
    case M._class:
      return this.parseClass(this.startNode(), !1);
    case M._new:
      return this.parseNew();
    case M.backQuote:
      return this.parseTemplate();
    case M._import:
      return this.options.ecmaVersion >= 11 ? this.parseExprImport(n) : this.unexpected();
    default:
      return this.parseExprAtomDefault();
  }
};
Ce.parseExprAtomDefault = function() {
  this.unexpected();
};
Ce.parseExprImport = function(e) {
  var t = this.startNode();
  if (this.containsEsc && this.raiseRecoverable(this.start, "Escape sequence in keyword import"), this.next(), this.type === M.parenL && !e)
    return this.parseDynamicImport(t);
  if (this.type === M.dot) {
    var n = this.startNodeAt(t.start, t.loc && t.loc.start);
    return n.name = "import", t.meta = this.finishNode(n, "Identifier"), this.parseImportMeta(t);
  } else
    this.unexpected();
};
Ce.parseDynamicImport = function(e) {
  if (this.next(), e.source = this.parseMaybeAssign(), this.options.ecmaVersion >= 16)
    this.eat(M.parenR) ? e.options = null : (this.expect(M.comma), this.afterTrailingComma(M.parenR) ? e.options = null : (e.options = this.parseMaybeAssign(), this.eat(M.parenR) || (this.expect(M.comma), this.afterTrailingComma(M.parenR) || this.unexpected())));
  else if (!this.eat(M.parenR)) {
    var t = this.start;
    this.eat(M.comma) && this.eat(M.parenR) ? this.raiseRecoverable(t, "Trailing comma is not allowed in import()") : this.unexpected(t);
  }
  return this.finishNode(e, "ImportExpression");
};
Ce.parseImportMeta = function(e) {
  this.next();
  var t = this.containsEsc;
  return e.property = this.parseIdent(!0), e.property.name !== "meta" && this.raiseRecoverable(e.property.start, "The only valid meta property for import is 'import.meta'"), t && this.raiseRecoverable(e.start, "'import.meta' must not contain escaped characters"), this.options.sourceType !== "module" && !this.options.allowImportExportEverywhere && this.raiseRecoverable(e.start, "Cannot use 'import.meta' outside a module"), this.finishNode(e, "MetaProperty");
};
Ce.parseLiteral = function(e) {
  var t = this.startNode();
  return t.value = e, t.raw = this.input.slice(this.start, this.end), t.raw.charCodeAt(t.raw.length - 1) === 110 && (t.bigint = t.raw.slice(0, -1).replace(/_/g, "")), this.next(), this.finishNode(t, "Literal");
};
Ce.parseParenExpression = function() {
  this.expect(M.parenL);
  var e = this.parseExpression();
  return this.expect(M.parenR), e;
};
Ce.shouldParseArrow = function(e) {
  return !this.canInsertSemicolon();
};
Ce.parseParenAndDistinguishExpression = function(e, t) {
  var n = this.start, r = this.startLoc, s, i = this.options.ecmaVersion >= 8;
  if (this.options.ecmaVersion >= 6) {
    this.next();
    var u = this.start, o = this.startLoc, a = [], c = !0, l = !1, p = new Ei(), d = this.yieldPos, g = this.awaitPos, C;
    for (this.yieldPos = 0, this.awaitPos = 0; this.type !== M.parenR; )
      if (c ? c = !1 : this.expect(M.comma), i && this.afterTrailingComma(M.parenR, !0)) {
        l = !0;
        break;
      } else if (this.type === M.ellipsis) {
        C = this.start, a.push(this.parseParenItem(this.parseRestBinding())), this.type === M.comma && this.raiseRecoverable(
          this.start,
          "Comma is not permitted after the rest element"
        );
        break;
      } else
        a.push(this.parseMaybeAssign(!1, p, this.parseParenItem));
    var A = this.lastTokEnd, v = this.lastTokEndLoc;
    if (this.expect(M.parenR), e && this.shouldParseArrow(a) && this.eat(M.arrow))
      return this.checkPatternErrors(p, !1), this.checkYieldAwaitInDefaultParams(), this.yieldPos = d, this.awaitPos = g, this.parseParenArrowList(n, r, a, t);
    (!a.length || l) && this.unexpected(this.lastTokStart), C && this.unexpected(C), this.checkExpressionErrors(p, !0), this.yieldPos = d || this.yieldPos, this.awaitPos = g || this.awaitPos, a.length > 1 ? (s = this.startNodeAt(u, o), s.expressions = a, this.finishNodeAt(s, "SequenceExpression", A, v)) : s = a[0];
  } else
    s = this.parseParenExpression();
  if (this.options.preserveParens) {
    var k = this.startNodeAt(n, r);
    return k.expression = s, this.finishNode(k, "ParenthesizedExpression");
  } else
    return s;
};
Ce.parseParenItem = function(e) {
  return e;
};
Ce.parseParenArrowList = function(e, t, n, r) {
  return this.parseArrowExpression(this.startNodeAt(e, t), n, !1, r);
};
var rE = [];
Ce.parseNew = function() {
  this.containsEsc && this.raiseRecoverable(this.start, "Escape sequence in keyword new");
  var e = this.startNode();
  if (this.next(), this.options.ecmaVersion >= 6 && this.type === M.dot) {
    var t = this.startNodeAt(e.start, e.loc && e.loc.start);
    t.name = "new", e.meta = this.finishNode(t, "Identifier"), this.next();
    var n = this.containsEsc;
    return e.property = this.parseIdent(!0), e.property.name !== "target" && this.raiseRecoverable(e.property.start, "The only valid meta property for new is 'new.target'"), n && this.raiseRecoverable(e.start, "'new.target' must not contain escaped characters"), this.allowNewDotTarget || this.raiseRecoverable(e.start, "'new.target' can only be used in functions and class static block"), this.finishNode(e, "MetaProperty");
  }
  var r = this.start, s = this.startLoc;
  return e.callee = this.parseSubscripts(this.parseExprAtom(null, !1, !0), r, s, !0, !1), this.eat(M.parenL) ? e.arguments = this.parseExprList(M.parenR, this.options.ecmaVersion >= 8, !1) : e.arguments = rE, this.finishNode(e, "NewExpression");
};
Ce.parseTemplateElement = function(e) {
  var t = e.isTagged, n = this.startNode();
  return this.type === M.invalidTemplate ? (t || this.raiseRecoverable(this.start, "Bad escape sequence in untagged template literal"), n.value = {
    raw: this.value.replace(/\r\n?/g, `
`),
    cooked: null
  }) : n.value = {
    raw: this.input.slice(this.start, this.end).replace(/\r\n?/g, `
`),
    cooked: this.value
  }, this.next(), n.tail = this.type === M.backQuote, this.finishNode(n, "TemplateElement");
};
Ce.parseTemplate = function(e) {
  e === void 0 && (e = {});
  var t = e.isTagged;
  t === void 0 && (t = !1);
  var n = this.startNode();
  this.next(), n.expressions = [];
  var r = this.parseTemplateElement({ isTagged: t });
  for (n.quasis = [r]; !r.tail; )
    this.type === M.eof && this.raise(this.pos, "Unterminated template literal"), this.expect(M.dollarBraceL), n.expressions.push(this.parseExpression()), this.expect(M.braceR), n.quasis.push(r = this.parseTemplateElement({ isTagged: t }));
  return this.next(), this.finishNode(n, "TemplateLiteral");
};
Ce.isAsyncProp = function(e) {
  return !e.computed && e.key.type === "Identifier" && e.key.name === "async" && (this.type === M.name || this.type === M.num || this.type === M.string || this.type === M.bracketL || this.type.keyword || this.options.ecmaVersion >= 9 && this.type === M.star) && !jt.test(this.input.slice(this.lastTokEnd, this.start));
};
Ce.parseObj = function(e, t) {
  var n = this.startNode(), r = !0, s = {};
  for (n.properties = [], this.next(); !this.eat(M.braceR); ) {
    if (r)
      r = !1;
    else if (this.expect(M.comma), this.options.ecmaVersion >= 5 && this.afterTrailingComma(M.braceR))
      break;
    var i = this.parseProperty(e, t);
    e || this.checkPropClash(i, s, t), n.properties.push(i);
  }
  return this.finishNode(n, e ? "ObjectPattern" : "ObjectExpression");
};
Ce.parseProperty = function(e, t) {
  var n = this.startNode(), r, s, i, u;
  if (this.options.ecmaVersion >= 9 && this.eat(M.ellipsis))
    return e ? (n.argument = this.parseIdent(!1), this.type === M.comma && this.raiseRecoverable(this.start, "Comma is not permitted after the rest element"), this.finishNode(n, "RestElement")) : (n.argument = this.parseMaybeAssign(!1, t), this.type === M.comma && t && t.trailingComma < 0 && (t.trailingComma = this.start), this.finishNode(n, "SpreadElement"));
  this.options.ecmaVersion >= 6 && (n.method = !1, n.shorthand = !1, (e || t) && (i = this.start, u = this.startLoc), e || (r = this.eat(M.star)));
  var o = this.containsEsc;
  return this.parsePropertyName(n), !e && !o && this.options.ecmaVersion >= 8 && !r && this.isAsyncProp(n) ? (s = !0, r = this.options.ecmaVersion >= 9 && this.eat(M.star), this.parsePropertyName(n)) : s = !1, this.parsePropertyValue(n, e, r, s, i, u, t, o), this.finishNode(n, "Property");
};
Ce.parseGetterSetter = function(e) {
  e.kind = e.key.name, this.parsePropertyName(e), e.value = this.parseMethod(!1);
  var t = e.kind === "get" ? 0 : 1;
  if (e.value.params.length !== t) {
    var n = e.value.start;
    e.kind === "get" ? this.raiseRecoverable(n, "getter should have no params") : this.raiseRecoverable(n, "setter should have exactly one param");
  } else
    e.kind === "set" && e.value.params[0].type === "RestElement" && this.raiseRecoverable(e.value.params[0].start, "Setter cannot use rest params");
};
Ce.parsePropertyValue = function(e, t, n, r, s, i, u, o) {
  (n || r) && this.type === M.colon && this.unexpected(), this.eat(M.colon) ? (e.value = t ? this.parseMaybeDefault(this.start, this.startLoc) : this.parseMaybeAssign(!1, u), e.kind = "init") : this.options.ecmaVersion >= 6 && this.type === M.parenL ? (t && this.unexpected(), e.kind = "init", e.method = !0, e.value = this.parseMethod(n, r)) : !t && !o && this.options.ecmaVersion >= 5 && !e.computed && e.key.type === "Identifier" && (e.key.name === "get" || e.key.name === "set") && this.type !== M.comma && this.type !== M.braceR && this.type !== M.eq ? ((n || r) && this.unexpected(), this.parseGetterSetter(e)) : this.options.ecmaVersion >= 6 && !e.computed && e.key.type === "Identifier" ? ((n || r) && this.unexpected(), this.checkUnreserved(e.key), e.key.name === "await" && !this.awaitIdentPos && (this.awaitIdentPos = s), e.kind = "init", t ? e.value = this.parseMaybeDefault(s, i, this.copyNode(e.key)) : this.type === M.eq && u ? (u.shorthandAssign < 0 && (u.shorthandAssign = this.start), e.value = this.parseMaybeDefault(s, i, this.copyNode(e.key))) : e.value = this.copyNode(e.key), e.shorthand = !0) : this.unexpected();
};
Ce.parsePropertyName = function(e) {
  if (this.options.ecmaVersion >= 6) {
    if (this.eat(M.bracketL))
      return e.computed = !0, e.key = this.parseMaybeAssign(), this.expect(M.bracketR), e.key;
    e.computed = !1;
  }
  return e.key = this.type === M.num || this.type === M.string ? this.parseExprAtom() : this.parseIdent(this.options.allowReserved !== "never");
};
Ce.initFunction = function(e) {
  e.id = null, this.options.ecmaVersion >= 6 && (e.generator = e.expression = !1), this.options.ecmaVersion >= 8 && (e.async = !1);
};
Ce.parseMethod = function(e, t, n) {
  var r = this.startNode(), s = this.yieldPos, i = this.awaitPos, u = this.awaitIdentPos;
  return this.initFunction(r), this.options.ecmaVersion >= 6 && (r.generator = e), this.options.ecmaVersion >= 8 && (r.async = !!t), this.yieldPos = 0, this.awaitPos = 0, this.awaitIdentPos = 0, this.enterScope(ya(t, r.generator) | ma | (n ? yM : 0)), this.expect(M.parenL), r.params = this.parseBindingList(M.parenR, !1, this.options.ecmaVersion >= 8), this.checkYieldAwaitInDefaultParams(), this.parseFunctionBody(r, !1, !0, !1), this.yieldPos = s, this.awaitPos = i, this.awaitIdentPos = u, this.finishNode(r, "FunctionExpression");
};
Ce.parseArrowExpression = function(e, t, n, r) {
  var s = this.yieldPos, i = this.awaitPos, u = this.awaitIdentPos;
  return this.enterScope(ya(n, !1) | mM), this.initFunction(e), this.options.ecmaVersion >= 8 && (e.async = !!n), this.yieldPos = 0, this.awaitPos = 0, this.awaitIdentPos = 0, e.params = this.toAssignableList(t, !0), this.parseFunctionBody(e, !0, !1, r), this.yieldPos = s, this.awaitPos = i, this.awaitIdentPos = u, this.finishNode(e, "ArrowFunctionExpression");
};
Ce.parseFunctionBody = function(e, t, n, r) {
  var s = t && this.type !== M.braceL, i = this.strict, u = !1;
  if (s)
    e.body = this.parseMaybeAssign(r), e.expression = !0, this.checkParams(e, !1);
  else {
    var o = this.options.ecmaVersion >= 7 && !this.isSimpleParamList(e.params);
    (!i || o) && (u = this.strictDirective(this.end), u && o && this.raiseRecoverable(e.start, "Illegal 'use strict' directive in function with non-simple parameter list"));
    var a = this.labels;
    this.labels = [], u && (this.strict = !0), this.checkParams(e, !i && !u && !t && !n && this.isSimpleParamList(e.params)), this.strict && e.id && this.checkLValSimple(e.id, CM), e.body = this.parseBlock(!1, void 0, u && !i), e.expression = !1, this.adaptDirectivePrologue(e.body.body), this.labels = a;
  }
  this.exitScope();
};
Ce.isSimpleParamList = function(e) {
  for (var t = 0, n = e; t < n.length; t += 1) {
    var r = n[t];
    if (r.type !== "Identifier")
      return !1;
  }
  return !0;
};
Ce.checkParams = function(e, t) {
  for (var n = /* @__PURE__ */ Object.create(null), r = 0, s = e.params; r < s.length; r += 1) {
    var i = s[r];
    this.checkLValInnerPattern(i, ba, t ? null : n);
  }
};
Ce.parseExprList = function(e, t, n, r) {
  for (var s = [], i = !0; !this.eat(e); ) {
    if (i)
      i = !1;
    else if (this.expect(M.comma), t && this.afterTrailingComma(e))
      break;
    var u = void 0;
    n && this.type === M.comma ? u = null : this.type === M.ellipsis ? (u = this.parseSpread(r), r && this.type === M.comma && r.trailingComma < 0 && (r.trailingComma = this.start)) : u = this.parseMaybeAssign(!1, r), s.push(u);
  }
  return s;
};
Ce.checkUnreserved = function(e) {
  var t = e.start, n = e.end, r = e.name;
  if (this.inGenerator && r === "yield" && this.raiseRecoverable(t, "Cannot use 'yield' as identifier inside a generator"), this.inAsync && r === "await" && this.raiseRecoverable(t, "Cannot use 'await' as identifier inside an async function"), this.currentThisScope().inClassFieldInit && r === "arguments" && this.raiseRecoverable(t, "Cannot use 'arguments' in class field initializer"), this.inClassStaticBlock && (r === "arguments" || r === "await") && this.raise(t, "Cannot use " + r + " in class static initialization block"), this.keywords.test(r) && this.raise(t, "Unexpected keyword '" + r + "'"), !(this.options.ecmaVersion < 6 && this.input.slice(t, n).indexOf("\\") !== -1)) {
    var s = this.strict ? this.reservedWordsStrict : this.reservedWords;
    s.test(r) && (!this.inAsync && r === "await" && this.raiseRecoverable(t, "Cannot use keyword 'await' outside an async function"), this.raiseRecoverable(t, "The keyword '" + r + "' is reserved"));
  }
};
Ce.parseIdent = function(e) {
  var t = this.parseIdentNode();
  return this.next(!!e), this.finishNode(t, "Identifier"), e || (this.checkUnreserved(t), t.name === "await" && !this.awaitIdentPos && (this.awaitIdentPos = t.start)), t;
};
Ce.parseIdentNode = function() {
  var e = this.startNode();
  return this.type === M.name ? e.name = this.value : this.type.keyword ? (e.name = this.type.keyword, (e.name === "class" || e.name === "function") && (this.lastTokEnd !== this.lastTokStart + 1 || this.input.charCodeAt(this.lastTokStart) !== 46) && this.context.pop(), this.type = M.name) : this.unexpected(), e;
};
Ce.parsePrivateIdent = function() {
  var e = this.startNode();
  return this.type === M.privateId ? e.name = this.value : this.unexpected(), this.next(), this.finishNode(e, "PrivateIdentifier"), this.options.checkPrivateFields && (this.privateNameStack.length === 0 ? this.raise(e.start, "Private field '#" + e.name + "' must be declared in an enclosing class") : this.privateNameStack[this.privateNameStack.length - 1].used.push(e)), e;
};
Ce.parseYield = function(e) {
  this.yieldPos || (this.yieldPos = this.start);
  var t = this.startNode();
  return this.next(), this.type === M.semi || this.canInsertSemicolon() || this.type !== M.star && !this.type.startsExpr ? (t.delegate = !1, t.argument = null) : (t.delegate = this.eat(M.star), t.argument = this.parseMaybeAssign(e)), this.finishNode(t, "YieldExpression");
};
Ce.parseAwait = function(e) {
  this.awaitPos || (this.awaitPos = this.start);
  var t = this.startNode();
  return this.next(), t.argument = this.parseMaybeUnary(null, !0, !1, e), this.finishNode(t, "AwaitExpression");
};
var hi = lt.prototype;
hi.raise = function(e, t) {
  var n = pM(this.input, e);
  t += " (" + n.line + ":" + n.column + ")";
  var r = new SyntaxError(t);
  throw r.pos = e, r.loc = n, r.raisedAt = this.pos, r;
};
hi.raiseRecoverable = hi.raise;
hi.curPosition = function() {
  if (this.options.locations)
    return new As(this.curLine, this.pos - this.lineStart);
};
var qn = lt.prototype, sE = function(t) {
  this.flags = t, this.var = [], this.lexical = [], this.functions = [], this.inClassFieldInit = !1;
};
qn.enterScope = function(e) {
  this.scopeStack.push(new sE(e));
};
qn.exitScope = function() {
  this.scopeStack.pop();
};
qn.treatFunctionsAsVarInScope = function(e) {
  return e.flags & Nr || !this.inModule && e.flags & Ps;
};
qn.declareName = function(e, t, n) {
  var r = !1;
  if (t === Vn) {
    var s = this.currentScope();
    r = s.lexical.indexOf(e) > -1 || s.functions.indexOf(e) > -1 || s.var.indexOf(e) > -1, s.lexical.push(e), this.inModule && s.flags & Ps && delete this.undefinedExports[e];
  } else if (t === MM) {
    var i = this.currentScope();
    i.lexical.push(e);
  } else if (t === bM) {
    var u = this.currentScope();
    this.treatFunctionsAsVar ? r = u.lexical.indexOf(e) > -1 : r = u.lexical.indexOf(e) > -1 || u.var.indexOf(e) > -1, u.functions.push(e);
  } else
    for (var o = this.scopeStack.length - 1; o >= 0; --o) {
      var a = this.scopeStack[o];
      if (a.lexical.indexOf(e) > -1 && !(a.flags & gM && a.lexical[0] === e) || !this.treatFunctionsAsVarInScope(a) && a.functions.indexOf(e) > -1) {
        r = !0;
        break;
      }
      if (a.var.push(e), this.inModule && a.flags & Ps && delete this.undefinedExports[e], a.flags & ga)
        break;
    }
  r && this.raiseRecoverable(n, "Identifier '" + e + "' has already been declared");
};
qn.checkLocalExport = function(e) {
  this.scopeStack[0].lexical.indexOf(e.name) === -1 && this.scopeStack[0].var.indexOf(e.name) === -1 && (this.undefinedExports[e.name] = e);
};
qn.currentScope = function() {
  return this.scopeStack[this.scopeStack.length - 1];
};
qn.currentVarScope = function() {
  for (var e = this.scopeStack.length - 1; ; e--) {
    var t = this.scopeStack[e];
    if (t.flags & ga)
      return t;
  }
};
qn.currentThisScope = function() {
  for (var e = this.scopeStack.length - 1; ; e--) {
    var t = this.scopeStack[e];
    if (t.flags & ga && !(t.flags & mM))
      return t;
  }
};
var wi = function(t, n, r) {
  this.type = "", this.start = n, this.end = 0, t.options.locations && (this.loc = new Fi(t, r)), t.options.directSourceFile && (this.sourceFile = t.options.directSourceFile), t.options.ranges && (this.range = [n, 0]);
}, Bs = lt.prototype;
Bs.startNode = function() {
  return new wi(this, this.start, this.startLoc);
};
Bs.startNodeAt = function(e, t) {
  return new wi(this, e, t);
};
function vM(e, t, n, r) {
  return e.type = t, e.end = n, this.options.locations && (e.loc.end = r), this.options.ranges && (e.range[1] = n), e;
}
Bs.finishNode = function(e, t) {
  return vM.call(this, e, t, this.lastTokEnd, this.lastTokEndLoc);
};
Bs.finishNodeAt = function(e, t, n, r) {
  return vM.call(this, e, t, n, r);
};
Bs.copyNode = function(e) {
  var t = new wi(this, e.start, this.startLoc);
  for (var n in e)
    t[n] = e[n];
  return t;
};
var iE = "Gara Garay Gukh Gurung_Khema Hrkt Katakana_Or_Hiragana Kawi Kirat_Rai Krai Nag_Mundari Nagm Ol_Onal Onao Sunu Sunuwar Todhri Todr Tulu_Tigalari Tutg Unknown Zzzz", DM = "ASCII ASCII_Hex_Digit AHex Alphabetic Alpha Any Assigned Bidi_Control Bidi_C Bidi_Mirrored Bidi_M Case_Ignorable CI Cased Changes_When_Casefolded CWCF Changes_When_Casemapped CWCM Changes_When_Lowercased CWL Changes_When_NFKC_Casefolded CWKCF Changes_When_Titlecased CWT Changes_When_Uppercased CWU Dash Default_Ignorable_Code_Point DI Deprecated Dep Diacritic Dia Emoji Emoji_Component Emoji_Modifier Emoji_Modifier_Base Emoji_Presentation Extender Ext Grapheme_Base Gr_Base Grapheme_Extend Gr_Ext Hex_Digit Hex IDS_Binary_Operator IDSB IDS_Trinary_Operator IDST ID_Continue IDC ID_Start IDS Ideographic Ideo Join_Control Join_C Logical_Order_Exception LOE Lowercase Lower Math Noncharacter_Code_Point NChar Pattern_Syntax Pat_Syn Pattern_White_Space Pat_WS Quotation_Mark QMark Radical Regional_Indicator RI Sentence_Terminal STerm Soft_Dotted SD Terminal_Punctuation Term Unified_Ideograph UIdeo Uppercase Upper Variation_Selector VS White_Space space XID_Continue XIDC XID_Start XIDS", xM = DM + " Extended_Pictographic", FM = xM, EM = FM + " EBase EComp EMod EPres ExtPict", wM = EM, uE = wM, oE = {
  9: DM,
  10: xM,
  11: FM,
  12: EM,
  13: wM,
  14: uE
}, aE = "Basic_Emoji Emoji_Keycap_Sequence RGI_Emoji_Modifier_Sequence RGI_Emoji_Flag_Sequence RGI_Emoji_Tag_Sequence RGI_Emoji_ZWJ_Sequence RGI_Emoji", cE = {
  9: "",
  10: "",
  11: "",
  12: "",
  13: "",
  14: aE
}, Lc = "Cased_Letter LC Close_Punctuation Pe Connector_Punctuation Pc Control Cc cntrl Currency_Symbol Sc Dash_Punctuation Pd Decimal_Number Nd digit Enclosing_Mark Me Final_Punctuation Pf Format Cf Initial_Punctuation Pi Letter L Letter_Number Nl Line_Separator Zl Lowercase_Letter Ll Mark M Combining_Mark Math_Symbol Sm Modifier_Letter Lm Modifier_Symbol Sk Nonspacing_Mark Mn Number N Open_Punctuation Ps Other C Other_Letter Lo Other_Number No Other_Punctuation Po Other_Symbol So Paragraph_Separator Zp Private_Use Co Punctuation P punct Separator Z Space_Separator Zs Spacing_Mark Mc Surrogate Cs Symbol S Titlecase_Letter Lt Unassigned Cn Uppercase_Letter Lu", SM = "Adlam Adlm Ahom Anatolian_Hieroglyphs Hluw Arabic Arab Armenian Armn Avestan Avst Balinese Bali Bamum Bamu Bassa_Vah Bass Batak Batk Bengali Beng Bhaiksuki Bhks Bopomofo Bopo Brahmi Brah Braille Brai Buginese Bugi Buhid Buhd Canadian_Aboriginal Cans Carian Cari Caucasian_Albanian Aghb Chakma Cakm Cham Cham Cherokee Cher Common Zyyy Coptic Copt Qaac Cuneiform Xsux Cypriot Cprt Cyrillic Cyrl Deseret Dsrt Devanagari Deva Duployan Dupl Egyptian_Hieroglyphs Egyp Elbasan Elba Ethiopic Ethi Georgian Geor Glagolitic Glag Gothic Goth Grantha Gran Greek Grek Gujarati Gujr Gurmukhi Guru Han Hani Hangul Hang Hanunoo Hano Hatran Hatr Hebrew Hebr Hiragana Hira Imperial_Aramaic Armi Inherited Zinh Qaai Inscriptional_Pahlavi Phli Inscriptional_Parthian Prti Javanese Java Kaithi Kthi Kannada Knda Katakana Kana Kayah_Li Kali Kharoshthi Khar Khmer Khmr Khojki Khoj Khudawadi Sind Lao Laoo Latin Latn Lepcha Lepc Limbu Limb Linear_A Lina Linear_B Linb Lisu Lisu Lycian Lyci Lydian Lydi Mahajani Mahj Malayalam Mlym Mandaic Mand Manichaean Mani Marchen Marc Masaram_Gondi Gonm Meetei_Mayek Mtei Mende_Kikakui Mend Meroitic_Cursive Merc Meroitic_Hieroglyphs Mero Miao Plrd Modi Mongolian Mong Mro Mroo Multani Mult Myanmar Mymr Nabataean Nbat New_Tai_Lue Talu Newa Newa Nko Nkoo Nushu Nshu Ogham Ogam Ol_Chiki Olck Old_Hungarian Hung Old_Italic Ital Old_North_Arabian Narb Old_Permic Perm Old_Persian Xpeo Old_South_Arabian Sarb Old_Turkic Orkh Oriya Orya Osage Osge Osmanya Osma Pahawh_Hmong Hmng Palmyrene Palm Pau_Cin_Hau Pauc Phags_Pa Phag Phoenician Phnx Psalter_Pahlavi Phlp Rejang Rjng Runic Runr Samaritan Samr Saurashtra Saur Sharada Shrd Shavian Shaw Siddham Sidd SignWriting Sgnw Sinhala Sinh Sora_Sompeng Sora Soyombo Soyo Sundanese Sund Syloti_Nagri Sylo Syriac Syrc Tagalog Tglg Tagbanwa Tagb Tai_Le Tale Tai_Tham Lana Tai_Viet Tavt Takri Takr Tamil Taml Tangut Tang Telugu Telu Thaana Thaa Thai Thai Tibetan Tibt Tifinagh Tfng Tirhuta Tirh Ugaritic Ugar Vai Vaii Warang_Citi Wara Yi Yiii Zanabazar_Square Zanb", BM = SM + " Dogra Dogr Gunjala_Gondi Gong Hanifi_Rohingya Rohg Makasar Maka Medefaidrin Medf Old_Sogdian Sogo Sogdian Sogd", GM = BM + " Elymaic Elym Nandinagari Nand Nyiakeng_Puachue_Hmong Hmnp Wancho Wcho", kM = GM + " Chorasmian Chrs Diak Dives_Akuru Khitan_Small_Script Kits Yezi Yezidi", _M = kM + " Cypro_Minoan Cpmn Old_Uyghur Ougr Tangsa Tnsa Toto Vithkuqi Vith", lE = _M + " " + iE, hE = {
  9: SM,
  10: BM,
  11: GM,
  12: kM,
  13: _M,
  14: lE
}, XM = {};
function fE(e) {
  var t = XM[e] = {
    binary: Hn(oE[e] + " " + Lc),
    binaryOfStrings: Hn(cE[e]),
    nonBinary: {
      General_Category: Hn(Lc),
      Script: Hn(hE[e])
    }
  };
  t.nonBinary.Script_Extensions = t.nonBinary.Script, t.nonBinary.gc = t.nonBinary.General_Category, t.nonBinary.sc = t.nonBinary.Script, t.nonBinary.scx = t.nonBinary.Script_Extensions;
}
for (var lu = 0, Vc = [9, 10, 11, 12, 13, 14]; lu < Vc.length; lu += 1) {
  var pE = Vc[lu];
  fE(pE);
}
var ee = lt.prototype, fi = function(t, n) {
  this.parent = t, this.base = n || this;
};
fi.prototype.separatedFrom = function(t) {
  for (var n = this; n; n = n.parent)
    for (var r = t; r; r = r.parent)
      if (n.base === r.base && n !== r)
        return !0;
  return !1;
};
fi.prototype.sibling = function() {
  return new fi(this.parent, this.base);
};
var Cn = function(t) {
  this.parser = t, this.validFlags = "gim" + (t.options.ecmaVersion >= 6 ? "uy" : "") + (t.options.ecmaVersion >= 9 ? "s" : "") + (t.options.ecmaVersion >= 13 ? "d" : "") + (t.options.ecmaVersion >= 15 ? "v" : ""), this.unicodeProperties = XM[t.options.ecmaVersion >= 14 ? 14 : t.options.ecmaVersion], this.source = "", this.flags = "", this.start = 0, this.switchU = !1, this.switchV = !1, this.switchN = !1, this.pos = 0, this.lastIntValue = 0, this.lastStringValue = "", this.lastAssertionIsQuantifiable = !1, this.numCapturingParens = 0, this.maxBackReference = 0, this.groupNames = /* @__PURE__ */ Object.create(null), this.backReferenceNames = [], this.branchID = null;
};
Cn.prototype.reset = function(t, n, r) {
  var s = r.indexOf("v") !== -1, i = r.indexOf("u") !== -1;
  this.start = t | 0, this.source = n + "", this.flags = r, s && this.parser.options.ecmaVersion >= 15 ? (this.switchU = !0, this.switchV = !0, this.switchN = !0) : (this.switchU = i && this.parser.options.ecmaVersion >= 6, this.switchV = !1, this.switchN = i && this.parser.options.ecmaVersion >= 9);
};
Cn.prototype.raise = function(t) {
  this.parser.raiseRecoverable(this.start, "Invalid regular expression: /" + this.source + "/: " + t);
};
Cn.prototype.at = function(t, n) {
  n === void 0 && (n = !1);
  var r = this.source, s = r.length;
  if (t >= s)
    return -1;
  var i = r.charCodeAt(t);
  if (!(n || this.switchU) || i <= 55295 || i >= 57344 || t + 1 >= s)
    return i;
  var u = r.charCodeAt(t + 1);
  return u >= 56320 && u <= 57343 ? (i << 10) + u - 56613888 : i;
};
Cn.prototype.nextIndex = function(t, n) {
  n === void 0 && (n = !1);
  var r = this.source, s = r.length;
  if (t >= s)
    return s;
  var i = r.charCodeAt(t), u;
  return !(n || this.switchU) || i <= 55295 || i >= 57344 || t + 1 >= s || (u = r.charCodeAt(t + 1)) < 56320 || u > 57343 ? t + 1 : t + 2;
};
Cn.prototype.current = function(t) {
  return t === void 0 && (t = !1), this.at(this.pos, t);
};
Cn.prototype.lookahead = function(t) {
  return t === void 0 && (t = !1), this.at(this.nextIndex(this.pos, t), t);
};
Cn.prototype.advance = function(t) {
  t === void 0 && (t = !1), this.pos = this.nextIndex(this.pos, t);
};
Cn.prototype.eat = function(t, n) {
  return n === void 0 && (n = !1), this.current(n) === t ? (this.advance(n), !0) : !1;
};
Cn.prototype.eatChars = function(t, n) {
  n === void 0 && (n = !1);
  for (var r = this.pos, s = 0, i = t; s < i.length; s += 1) {
    var u = i[s], o = this.at(r, n);
    if (o === -1 || o !== u)
      return !1;
    r = this.nextIndex(r, n);
  }
  return this.pos = r, !0;
};
ee.validateRegExpFlags = function(e) {
  for (var t = e.validFlags, n = e.flags, r = !1, s = !1, i = 0; i < n.length; i++) {
    var u = n.charAt(i);
    t.indexOf(u) === -1 && this.raise(e.start, "Invalid regular expression flag"), n.indexOf(u, i + 1) > -1 && this.raise(e.start, "Duplicate regular expression flag"), u === "u" && (r = !0), u === "v" && (s = !0);
  }
  this.options.ecmaVersion >= 15 && r && s && this.raise(e.start, "Invalid regular expression flag");
};
function dE(e) {
  for (var t in e)
    return !0;
  return !1;
}
ee.validateRegExpPattern = function(e) {
  this.regexp_pattern(e), !e.switchN && this.options.ecmaVersion >= 9 && dE(e.groupNames) && (e.switchN = !0, this.regexp_pattern(e));
};
ee.regexp_pattern = function(e) {
  e.pos = 0, e.lastIntValue = 0, e.lastStringValue = "", e.lastAssertionIsQuantifiable = !1, e.numCapturingParens = 0, e.maxBackReference = 0, e.groupNames = /* @__PURE__ */ Object.create(null), e.backReferenceNames.length = 0, e.branchID = null, this.regexp_disjunction(e), e.pos !== e.source.length && (e.eat(
    41
    /* ) */
  ) && e.raise("Unmatched ')'"), (e.eat(
    93
    /* ] */
  ) || e.eat(
    125
    /* } */
  )) && e.raise("Lone quantifier brackets")), e.maxBackReference > e.numCapturingParens && e.raise("Invalid escape");
  for (var t = 0, n = e.backReferenceNames; t < n.length; t += 1) {
    var r = n[t];
    e.groupNames[r] || e.raise("Invalid named capture referenced");
  }
};
ee.regexp_disjunction = function(e) {
  var t = this.options.ecmaVersion >= 16;
  for (t && (e.branchID = new fi(e.branchID, null)), this.regexp_alternative(e); e.eat(
    124
    /* | */
  ); )
    t && (e.branchID = e.branchID.sibling()), this.regexp_alternative(e);
  t && (e.branchID = e.branchID.parent), this.regexp_eatQuantifier(e, !0) && e.raise("Nothing to repeat"), e.eat(
    123
    /* { */
  ) && e.raise("Lone quantifier brackets");
};
ee.regexp_alternative = function(e) {
  for (; e.pos < e.source.length && this.regexp_eatTerm(e); )
    ;
};
ee.regexp_eatTerm = function(e) {
  return this.regexp_eatAssertion(e) ? (e.lastAssertionIsQuantifiable && this.regexp_eatQuantifier(e) && e.switchU && e.raise("Invalid quantifier"), !0) : (e.switchU ? this.regexp_eatAtom(e) : this.regexp_eatExtendedAtom(e)) ? (this.regexp_eatQuantifier(e), !0) : !1;
};
ee.regexp_eatAssertion = function(e) {
  var t = e.pos;
  if (e.lastAssertionIsQuantifiable = !1, e.eat(
    94
    /* ^ */
  ) || e.eat(
    36
    /* $ */
  ))
    return !0;
  if (e.eat(
    92
    /* \ */
  )) {
    if (e.eat(
      66
      /* B */
    ) || e.eat(
      98
      /* b */
    ))
      return !0;
    e.pos = t;
  }
  if (e.eat(
    40
    /* ( */
  ) && e.eat(
    63
    /* ? */
  )) {
    var n = !1;
    if (this.options.ecmaVersion >= 9 && (n = e.eat(
      60
      /* < */
    )), e.eat(
      61
      /* = */
    ) || e.eat(
      33
      /* ! */
    ))
      return this.regexp_disjunction(e), e.eat(
        41
        /* ) */
      ) || e.raise("Unterminated group"), e.lastAssertionIsQuantifiable = !n, !0;
  }
  return e.pos = t, !1;
};
ee.regexp_eatQuantifier = function(e, t) {
  return t === void 0 && (t = !1), this.regexp_eatQuantifierPrefix(e, t) ? (e.eat(
    63
    /* ? */
  ), !0) : !1;
};
ee.regexp_eatQuantifierPrefix = function(e, t) {
  return e.eat(
    42
    /* * */
  ) || e.eat(
    43
    /* + */
  ) || e.eat(
    63
    /* ? */
  ) || this.regexp_eatBracedQuantifier(e, t);
};
ee.regexp_eatBracedQuantifier = function(e, t) {
  var n = e.pos;
  if (e.eat(
    123
    /* { */
  )) {
    var r = 0, s = -1;
    if (this.regexp_eatDecimalDigits(e) && (r = e.lastIntValue, e.eat(
      44
      /* , */
    ) && this.regexp_eatDecimalDigits(e) && (s = e.lastIntValue), e.eat(
      125
      /* } */
    )))
      return s !== -1 && s < r && !t && e.raise("numbers out of order in {} quantifier"), !0;
    e.switchU && !t && e.raise("Incomplete quantifier"), e.pos = n;
  }
  return !1;
};
ee.regexp_eatAtom = function(e) {
  return this.regexp_eatPatternCharacters(e) || e.eat(
    46
    /* . */
  ) || this.regexp_eatReverseSolidusAtomEscape(e) || this.regexp_eatCharacterClass(e) || this.regexp_eatUncapturingGroup(e) || this.regexp_eatCapturingGroup(e);
};
ee.regexp_eatReverseSolidusAtomEscape = function(e) {
  var t = e.pos;
  if (e.eat(
    92
    /* \ */
  )) {
    if (this.regexp_eatAtomEscape(e))
      return !0;
    e.pos = t;
  }
  return !1;
};
ee.regexp_eatUncapturingGroup = function(e) {
  var t = e.pos;
  if (e.eat(
    40
    /* ( */
  )) {
    if (e.eat(
      63
      /* ? */
    )) {
      if (this.options.ecmaVersion >= 16) {
        var n = this.regexp_eatModifiers(e), r = e.eat(
          45
          /* - */
        );
        if (n || r) {
          for (var s = 0; s < n.length; s++) {
            var i = n.charAt(s);
            n.indexOf(i, s + 1) > -1 && e.raise("Duplicate regular expression modifiers");
          }
          if (r) {
            var u = this.regexp_eatModifiers(e);
            !n && !u && e.current() === 58 && e.raise("Invalid regular expression modifiers");
            for (var o = 0; o < u.length; o++) {
              var a = u.charAt(o);
              (u.indexOf(a, o + 1) > -1 || n.indexOf(a) > -1) && e.raise("Duplicate regular expression modifiers");
            }
          }
        }
      }
      if (e.eat(
        58
        /* : */
      )) {
        if (this.regexp_disjunction(e), e.eat(
          41
          /* ) */
        ))
          return !0;
        e.raise("Unterminated group");
      }
    }
    e.pos = t;
  }
  return !1;
};
ee.regexp_eatCapturingGroup = function(e) {
  if (e.eat(
    40
    /* ( */
  )) {
    if (this.options.ecmaVersion >= 9 ? this.regexp_groupSpecifier(e) : e.current() === 63 && e.raise("Invalid group"), this.regexp_disjunction(e), e.eat(
      41
      /* ) */
    ))
      return e.numCapturingParens += 1, !0;
    e.raise("Unterminated group");
  }
  return !1;
};
ee.regexp_eatModifiers = function(e) {
  for (var t = "", n = 0; (n = e.current()) !== -1 && mE(n); )
    t += kn(n), e.advance();
  return t;
};
function mE(e) {
  return e === 105 || e === 109 || e === 115;
}
ee.regexp_eatExtendedAtom = function(e) {
  return e.eat(
    46
    /* . */
  ) || this.regexp_eatReverseSolidusAtomEscape(e) || this.regexp_eatCharacterClass(e) || this.regexp_eatUncapturingGroup(e) || this.regexp_eatCapturingGroup(e) || this.regexp_eatInvalidBracedQuantifier(e) || this.regexp_eatExtendedPatternCharacter(e);
};
ee.regexp_eatInvalidBracedQuantifier = function(e) {
  return this.regexp_eatBracedQuantifier(e, !0) && e.raise("Nothing to repeat"), !1;
};
ee.regexp_eatSyntaxCharacter = function(e) {
  var t = e.current();
  return LM(t) ? (e.lastIntValue = t, e.advance(), !0) : !1;
};
function LM(e) {
  return e === 36 || e >= 40 && e <= 43 || e === 46 || e === 63 || e >= 91 && e <= 94 || e >= 123 && e <= 125;
}
ee.regexp_eatPatternCharacters = function(e) {
  for (var t = e.pos, n = 0; (n = e.current()) !== -1 && !LM(n); )
    e.advance();
  return e.pos !== t;
};
ee.regexp_eatExtendedPatternCharacter = function(e) {
  var t = e.current();
  return t !== -1 && t !== 36 && !(t >= 40 && t <= 43) && t !== 46 && t !== 63 && t !== 91 && t !== 94 && t !== 124 ? (e.advance(), !0) : !1;
};
ee.regexp_groupSpecifier = function(e) {
  if (e.eat(
    63
    /* ? */
  )) {
    this.regexp_eatGroupName(e) || e.raise("Invalid group");
    var t = this.options.ecmaVersion >= 16, n = e.groupNames[e.lastStringValue];
    if (n)
      if (t)
        for (var r = 0, s = n; r < s.length; r += 1) {
          var i = s[r];
          i.separatedFrom(e.branchID) || e.raise("Duplicate capture group name");
        }
      else
        e.raise("Duplicate capture group name");
    t ? (n || (e.groupNames[e.lastStringValue] = [])).push(e.branchID) : e.groupNames[e.lastStringValue] = !0;
  }
};
ee.regexp_eatGroupName = function(e) {
  if (e.lastStringValue = "", e.eat(
    60
    /* < */
  )) {
    if (this.regexp_eatRegExpIdentifierName(e) && e.eat(
      62
      /* > */
    ))
      return !0;
    e.raise("Invalid capture group name");
  }
  return !1;
};
ee.regexp_eatRegExpIdentifierName = function(e) {
  if (e.lastStringValue = "", this.regexp_eatRegExpIdentifierStart(e)) {
    for (e.lastStringValue += kn(e.lastIntValue); this.regexp_eatRegExpIdentifierPart(e); )
      e.lastStringValue += kn(e.lastIntValue);
    return !0;
  }
  return !1;
};
ee.regexp_eatRegExpIdentifierStart = function(e) {
  var t = e.pos, n = this.options.ecmaVersion >= 11, r = e.current(n);
  return e.advance(n), r === 92 && this.regexp_eatRegExpUnicodeEscapeSequence(e, n) && (r = e.lastIntValue), gE(r) ? (e.lastIntValue = r, !0) : (e.pos = t, !1);
};
function gE(e) {
  return Gn(e, !0) || e === 36 || e === 95;
}
ee.regexp_eatRegExpIdentifierPart = function(e) {
  var t = e.pos, n = this.options.ecmaVersion >= 11, r = e.current(n);
  return e.advance(n), r === 92 && this.regexp_eatRegExpUnicodeEscapeSequence(e, n) && (r = e.lastIntValue), yE(r) ? (e.lastIntValue = r, !0) : (e.pos = t, !1);
};
function yE(e) {
  return kr(e, !0) || e === 36 || e === 95 || e === 8204 || e === 8205;
}
ee.regexp_eatAtomEscape = function(e) {
  return this.regexp_eatBackReference(e) || this.regexp_eatCharacterClassEscape(e) || this.regexp_eatCharacterEscape(e) || e.switchN && this.regexp_eatKGroupName(e) ? !0 : (e.switchU && (e.current() === 99 && e.raise("Invalid unicode escape"), e.raise("Invalid escape")), !1);
};
ee.regexp_eatBackReference = function(e) {
  var t = e.pos;
  if (this.regexp_eatDecimalEscape(e)) {
    var n = e.lastIntValue;
    if (e.switchU)
      return n > e.maxBackReference && (e.maxBackReference = n), !0;
    if (n <= e.numCapturingParens)
      return !0;
    e.pos = t;
  }
  return !1;
};
ee.regexp_eatKGroupName = function(e) {
  if (e.eat(
    107
    /* k */
  )) {
    if (this.regexp_eatGroupName(e))
      return e.backReferenceNames.push(e.lastStringValue), !0;
    e.raise("Invalid named reference");
  }
  return !1;
};
ee.regexp_eatCharacterEscape = function(e) {
  return this.regexp_eatControlEscape(e) || this.regexp_eatCControlLetter(e) || this.regexp_eatZero(e) || this.regexp_eatHexEscapeSequence(e) || this.regexp_eatRegExpUnicodeEscapeSequence(e, !1) || !e.switchU && this.regexp_eatLegacyOctalEscapeSequence(e) || this.regexp_eatIdentityEscape(e);
};
ee.regexp_eatCControlLetter = function(e) {
  var t = e.pos;
  if (e.eat(
    99
    /* c */
  )) {
    if (this.regexp_eatControlLetter(e))
      return !0;
    e.pos = t;
  }
  return !1;
};
ee.regexp_eatZero = function(e) {
  return e.current() === 48 && !Si(e.lookahead()) ? (e.lastIntValue = 0, e.advance(), !0) : !1;
};
ee.regexp_eatControlEscape = function(e) {
  var t = e.current();
  return t === 116 ? (e.lastIntValue = 9, e.advance(), !0) : t === 110 ? (e.lastIntValue = 10, e.advance(), !0) : t === 118 ? (e.lastIntValue = 11, e.advance(), !0) : t === 102 ? (e.lastIntValue = 12, e.advance(), !0) : t === 114 ? (e.lastIntValue = 13, e.advance(), !0) : !1;
};
ee.regexp_eatControlLetter = function(e) {
  var t = e.current();
  return VM(t) ? (e.lastIntValue = t % 32, e.advance(), !0) : !1;
};
function VM(e) {
  return e >= 65 && e <= 90 || e >= 97 && e <= 122;
}
ee.regexp_eatRegExpUnicodeEscapeSequence = function(e, t) {
  t === void 0 && (t = !1);
  var n = e.pos, r = t || e.switchU;
  if (e.eat(
    117
    /* u */
  )) {
    if (this.regexp_eatFixedHexDigits(e, 4)) {
      var s = e.lastIntValue;
      if (r && s >= 55296 && s <= 56319) {
        var i = e.pos;
        if (e.eat(
          92
          /* \ */
        ) && e.eat(
          117
          /* u */
        ) && this.regexp_eatFixedHexDigits(e, 4)) {
          var u = e.lastIntValue;
          if (u >= 56320 && u <= 57343)
            return e.lastIntValue = (s - 55296) * 1024 + (u - 56320) + 65536, !0;
        }
        e.pos = i, e.lastIntValue = s;
      }
      return !0;
    }
    if (r && e.eat(
      123
      /* { */
    ) && this.regexp_eatHexDigits(e) && e.eat(
      125
      /* } */
    ) && bE(e.lastIntValue))
      return !0;
    r && e.raise("Invalid unicode escape"), e.pos = n;
  }
  return !1;
};
function bE(e) {
  return e >= 0 && e <= 1114111;
}
ee.regexp_eatIdentityEscape = function(e) {
  if (e.switchU)
    return this.regexp_eatSyntaxCharacter(e) ? !0 : e.eat(
      47
      /* / */
    ) ? (e.lastIntValue = 47, !0) : !1;
  var t = e.current();
  return t !== 99 && (!e.switchN || t !== 107) ? (e.lastIntValue = t, e.advance(), !0) : !1;
};
ee.regexp_eatDecimalEscape = function(e) {
  e.lastIntValue = 0;
  var t = e.current();
  if (t >= 49 && t <= 57) {
    do
      e.lastIntValue = 10 * e.lastIntValue + (t - 48), e.advance();
    while ((t = e.current()) >= 48 && t <= 57);
    return !0;
  }
  return !1;
};
var ZM = 0, _n = 1, Yt = 2;
ee.regexp_eatCharacterClassEscape = function(e) {
  var t = e.current();
  if (ME(t))
    return e.lastIntValue = -1, e.advance(), _n;
  var n = !1;
  if (e.switchU && this.options.ecmaVersion >= 9 && ((n = t === 80) || t === 112)) {
    e.lastIntValue = -1, e.advance();
    var r;
    if (e.eat(
      123
      /* { */
    ) && (r = this.regexp_eatUnicodePropertyValueExpression(e)) && e.eat(
      125
      /* } */
    ))
      return n && r === Yt && e.raise("Invalid property name"), r;
    e.raise("Invalid property name");
  }
  return ZM;
};
function ME(e) {
  return e === 100 || e === 68 || e === 115 || e === 83 || e === 119 || e === 87;
}
ee.regexp_eatUnicodePropertyValueExpression = function(e) {
  var t = e.pos;
  if (this.regexp_eatUnicodePropertyName(e) && e.eat(
    61
    /* = */
  )) {
    var n = e.lastStringValue;
    if (this.regexp_eatUnicodePropertyValue(e)) {
      var r = e.lastStringValue;
      return this.regexp_validateUnicodePropertyNameAndValue(e, n, r), _n;
    }
  }
  if (e.pos = t, this.regexp_eatLoneUnicodePropertyNameOrValue(e)) {
    var s = e.lastStringValue;
    return this.regexp_validateUnicodePropertyNameOrValue(e, s);
  }
  return ZM;
};
ee.regexp_validateUnicodePropertyNameAndValue = function(e, t, n) {
  Tr(e.unicodeProperties.nonBinary, t) || e.raise("Invalid property name"), e.unicodeProperties.nonBinary[t].test(n) || e.raise("Invalid property value");
};
ee.regexp_validateUnicodePropertyNameOrValue = function(e, t) {
  if (e.unicodeProperties.binary.test(t))
    return _n;
  if (e.switchV && e.unicodeProperties.binaryOfStrings.test(t))
    return Yt;
  e.raise("Invalid property name");
};
ee.regexp_eatUnicodePropertyName = function(e) {
  var t = 0;
  for (e.lastStringValue = ""; RM(t = e.current()); )
    e.lastStringValue += kn(t), e.advance();
  return e.lastStringValue !== "";
};
function RM(e) {
  return VM(e) || e === 95;
}
ee.regexp_eatUnicodePropertyValue = function(e) {
  var t = 0;
  for (e.lastStringValue = ""; CE(t = e.current()); )
    e.lastStringValue += kn(t), e.advance();
  return e.lastStringValue !== "";
};
function CE(e) {
  return RM(e) || Si(e);
}
ee.regexp_eatLoneUnicodePropertyNameOrValue = function(e) {
  return this.regexp_eatUnicodePropertyValue(e);
};
ee.regexp_eatCharacterClass = function(e) {
  if (e.eat(
    91
    /* [ */
  )) {
    var t = e.eat(
      94
      /* ^ */
    ), n = this.regexp_classContents(e);
    return e.eat(
      93
      /* ] */
    ) || e.raise("Unterminated character class"), t && n === Yt && e.raise("Negated character class may contain strings"), !0;
  }
  return !1;
};
ee.regexp_classContents = function(e) {
  return e.current() === 93 ? _n : e.switchV ? this.regexp_classSetExpression(e) : (this.regexp_nonEmptyClassRanges(e), _n);
};
ee.regexp_nonEmptyClassRanges = function(e) {
  for (; this.regexp_eatClassAtom(e); ) {
    var t = e.lastIntValue;
    if (e.eat(
      45
      /* - */
    ) && this.regexp_eatClassAtom(e)) {
      var n = e.lastIntValue;
      e.switchU && (t === -1 || n === -1) && e.raise("Invalid character class"), t !== -1 && n !== -1 && t > n && e.raise("Range out of order in character class");
    }
  }
};
ee.regexp_eatClassAtom = function(e) {
  var t = e.pos;
  if (e.eat(
    92
    /* \ */
  )) {
    if (this.regexp_eatClassEscape(e))
      return !0;
    if (e.switchU) {
      var n = e.current();
      (n === 99 || IM(n)) && e.raise("Invalid class escape"), e.raise("Invalid escape");
    }
    e.pos = t;
  }
  var r = e.current();
  return r !== 93 ? (e.lastIntValue = r, e.advance(), !0) : !1;
};
ee.regexp_eatClassEscape = function(e) {
  var t = e.pos;
  if (e.eat(
    98
    /* b */
  ))
    return e.lastIntValue = 8, !0;
  if (e.switchU && e.eat(
    45
    /* - */
  ))
    return e.lastIntValue = 45, !0;
  if (!e.switchU && e.eat(
    99
    /* c */
  )) {
    if (this.regexp_eatClassControlLetter(e))
      return !0;
    e.pos = t;
  }
  return this.regexp_eatCharacterClassEscape(e) || this.regexp_eatCharacterEscape(e);
};
ee.regexp_classSetExpression = function(e) {
  var t = _n, n;
  if (!this.regexp_eatClassSetRange(e)) if (n = this.regexp_eatClassSetOperand(e)) {
    n === Yt && (t = Yt);
    for (var r = e.pos; e.eatChars(
      [38, 38]
      /* && */
    ); ) {
      if (e.current() !== 38 && (n = this.regexp_eatClassSetOperand(e))) {
        n !== Yt && (t = _n);
        continue;
      }
      e.raise("Invalid character in character class");
    }
    if (r !== e.pos)
      return t;
    for (; e.eatChars(
      [45, 45]
      /* -- */
    ); )
      this.regexp_eatClassSetOperand(e) || e.raise("Invalid character in character class");
    if (r !== e.pos)
      return t;
  } else
    e.raise("Invalid character in character class");
  for (; ; )
    if (!this.regexp_eatClassSetRange(e)) {
      if (n = this.regexp_eatClassSetOperand(e), !n)
        return t;
      n === Yt && (t = Yt);
    }
};
ee.regexp_eatClassSetRange = function(e) {
  var t = e.pos;
  if (this.regexp_eatClassSetCharacter(e)) {
    var n = e.lastIntValue;
    if (e.eat(
      45
      /* - */
    ) && this.regexp_eatClassSetCharacter(e)) {
      var r = e.lastIntValue;
      return n !== -1 && r !== -1 && n > r && e.raise("Range out of order in character class"), !0;
    }
    e.pos = t;
  }
  return !1;
};
ee.regexp_eatClassSetOperand = function(e) {
  return this.regexp_eatClassSetCharacter(e) ? _n : this.regexp_eatClassStringDisjunction(e) || this.regexp_eatNestedClass(e);
};
ee.regexp_eatNestedClass = function(e) {
  var t = e.pos;
  if (e.eat(
    91
    /* [ */
  )) {
    var n = e.eat(
      94
      /* ^ */
    ), r = this.regexp_classContents(e);
    if (e.eat(
      93
      /* ] */
    ))
      return n && r === Yt && e.raise("Negated character class may contain strings"), r;
    e.pos = t;
  }
  if (e.eat(
    92
    /* \ */
  )) {
    var s = this.regexp_eatCharacterClassEscape(e);
    if (s)
      return s;
    e.pos = t;
  }
  return null;
};
ee.regexp_eatClassStringDisjunction = function(e) {
  var t = e.pos;
  if (e.eatChars(
    [92, 113]
    /* \q */
  )) {
    if (e.eat(
      123
      /* { */
    )) {
      var n = this.regexp_classStringDisjunctionContents(e);
      if (e.eat(
        125
        /* } */
      ))
        return n;
    } else
      e.raise("Invalid escape");
    e.pos = t;
  }
  return null;
};
ee.regexp_classStringDisjunctionContents = function(e) {
  for (var t = this.regexp_classString(e); e.eat(
    124
    /* | */
  ); )
    this.regexp_classString(e) === Yt && (t = Yt);
  return t;
};
ee.regexp_classString = function(e) {
  for (var t = 0; this.regexp_eatClassSetCharacter(e); )
    t++;
  return t === 1 ? _n : Yt;
};
ee.regexp_eatClassSetCharacter = function(e) {
  var t = e.pos;
  if (e.eat(
    92
    /* \ */
  ))
    return this.regexp_eatCharacterEscape(e) || this.regexp_eatClassSetReservedPunctuator(e) ? !0 : e.eat(
      98
      /* b */
    ) ? (e.lastIntValue = 8, !0) : (e.pos = t, !1);
  var n = e.current();
  return n < 0 || n === e.lookahead() && AE(n) || PE(n) ? !1 : (e.advance(), e.lastIntValue = n, !0);
};
function AE(e) {
  return e === 33 || e >= 35 && e <= 38 || e >= 42 && e <= 44 || e === 46 || e >= 58 && e <= 64 || e === 94 || e === 96 || e === 126;
}
function PE(e) {
  return e === 40 || e === 41 || e === 45 || e === 47 || e >= 91 && e <= 93 || e >= 123 && e <= 125;
}
ee.regexp_eatClassSetReservedPunctuator = function(e) {
  var t = e.current();
  return vE(t) ? (e.lastIntValue = t, e.advance(), !0) : !1;
};
function vE(e) {
  return e === 33 || e === 35 || e === 37 || e === 38 || e === 44 || e === 45 || e >= 58 && e <= 62 || e === 64 || e === 96 || e === 126;
}
ee.regexp_eatClassControlLetter = function(e) {
  var t = e.current();
  return Si(t) || t === 95 ? (e.lastIntValue = t % 32, e.advance(), !0) : !1;
};
ee.regexp_eatHexEscapeSequence = function(e) {
  var t = e.pos;
  if (e.eat(
    120
    /* x */
  )) {
    if (this.regexp_eatFixedHexDigits(e, 2))
      return !0;
    e.switchU && e.raise("Invalid escape"), e.pos = t;
  }
  return !1;
};
ee.regexp_eatDecimalDigits = function(e) {
  var t = e.pos, n = 0;
  for (e.lastIntValue = 0; Si(n = e.current()); )
    e.lastIntValue = 10 * e.lastIntValue + (n - 48), e.advance();
  return e.pos !== t;
};
function Si(e) {
  return e >= 48 && e <= 57;
}
ee.regexp_eatHexDigits = function(e) {
  var t = e.pos, n = 0;
  for (e.lastIntValue = 0; TM(n = e.current()); )
    e.lastIntValue = 16 * e.lastIntValue + NM(n), e.advance();
  return e.pos !== t;
};
function TM(e) {
  return e >= 48 && e <= 57 || e >= 65 && e <= 70 || e >= 97 && e <= 102;
}
function NM(e) {
  return e >= 65 && e <= 70 ? 10 + (e - 65) : e >= 97 && e <= 102 ? 10 + (e - 97) : e - 48;
}
ee.regexp_eatLegacyOctalEscapeSequence = function(e) {
  if (this.regexp_eatOctalDigit(e)) {
    var t = e.lastIntValue;
    if (this.regexp_eatOctalDigit(e)) {
      var n = e.lastIntValue;
      t <= 3 && this.regexp_eatOctalDigit(e) ? e.lastIntValue = t * 64 + n * 8 + e.lastIntValue : e.lastIntValue = t * 8 + n;
    } else
      e.lastIntValue = t;
    return !0;
  }
  return !1;
};
ee.regexp_eatOctalDigit = function(e) {
  var t = e.current();
  return IM(t) ? (e.lastIntValue = t - 48, e.advance(), !0) : (e.lastIntValue = 0, !1);
};
function IM(e) {
  return e >= 48 && e <= 55;
}
ee.regexp_eatFixedHexDigits = function(e, t) {
  var n = e.pos;
  e.lastIntValue = 0;
  for (var r = 0; r < t; ++r) {
    var s = e.current();
    if (!TM(s))
      return e.pos = n, !1;
    e.lastIntValue = 16 * e.lastIntValue + NM(s), e.advance();
  }
  return !0;
};
var Ca = function(t) {
  this.type = t.type, this.value = t.value, this.start = t.start, this.end = t.end, t.options.locations && (this.loc = new Fi(t, t.startLoc, t.endLoc)), t.options.ranges && (this.range = [t.start, t.end]);
}, Be = lt.prototype;
Be.next = function(e) {
  !e && this.type.keyword && this.containsEsc && this.raiseRecoverable(this.start, "Escape sequence in keyword " + this.type.keyword), this.options.onToken && this.options.onToken(new Ca(this)), this.lastTokEnd = this.end, this.lastTokStart = this.start, this.lastTokEndLoc = this.endLoc, this.lastTokStartLoc = this.startLoc, this.nextToken();
};
Be.getToken = function() {
  return this.next(), new Ca(this);
};
typeof Symbol < "u" && (Be[Symbol.iterator] = function() {
  var e = this;
  return {
    next: function() {
      var t = e.getToken();
      return {
        done: t.type === M.eof,
        value: t
      };
    }
  };
});
Be.nextToken = function() {
  var e = this.curContext();
  if ((!e || !e.preserveSpace) && this.skipSpace(), this.start = this.pos, this.options.locations && (this.startLoc = this.curPosition()), this.pos >= this.input.length)
    return this.finishToken(M.eof);
  if (e.override)
    return e.override(this);
  this.readToken(this.fullCharCodeAtPos());
};
Be.readToken = function(e) {
  return Gn(e, this.options.ecmaVersion >= 6) || e === 92 ? this.readWord() : this.getTokenFromCode(e);
};
Be.fullCharCodeAtPos = function() {
  var e = this.input.charCodeAt(this.pos);
  if (e <= 55295 || e >= 56320)
    return e;
  var t = this.input.charCodeAt(this.pos + 1);
  return t <= 56319 || t >= 57344 ? e : (e << 10) + t - 56613888;
};
Be.skipBlockComment = function() {
  var e = this.options.onComment && this.curPosition(), t = this.pos, n = this.input.indexOf("*/", this.pos += 2);
  if (n === -1 && this.raise(this.pos - 2, "Unterminated comment"), this.pos = n + 2, this.options.locations)
    for (var r = void 0, s = t; (r = lM(this.input, s, this.pos)) > -1; )
      ++this.curLine, s = this.lineStart = r;
  this.options.onComment && this.options.onComment(
    !0,
    this.input.slice(t + 2, n),
    t,
    this.pos,
    e,
    this.curPosition()
  );
};
Be.skipLineComment = function(e) {
  for (var t = this.pos, n = this.options.onComment && this.curPosition(), r = this.input.charCodeAt(this.pos += e); this.pos < this.input.length && !Rr(r); )
    r = this.input.charCodeAt(++this.pos);
  this.options.onComment && this.options.onComment(
    !1,
    this.input.slice(t + e, this.pos),
    t,
    this.pos,
    n,
    this.curPosition()
  );
};
Be.skipSpace = function() {
  e: for (; this.pos < this.input.length; ) {
    var e = this.input.charCodeAt(this.pos);
    switch (e) {
      case 32:
      case 160:
        ++this.pos;
        break;
      case 13:
        this.input.charCodeAt(this.pos + 1) === 10 && ++this.pos;
      case 10:
      case 8232:
      case 8233:
        ++this.pos, this.options.locations && (++this.curLine, this.lineStart = this.pos);
        break;
      case 47:
        switch (this.input.charCodeAt(this.pos + 1)) {
          case 42:
            this.skipBlockComment();
            break;
          case 47:
            this.skipLineComment(2);
            break;
          default:
            break e;
        }
        break;
      default:
        if (e > 8 && e < 14 || e >= 5760 && hM.test(String.fromCharCode(e)))
          ++this.pos;
        else
          break e;
    }
  }
};
Be.finishToken = function(e, t) {
  this.end = this.pos, this.options.locations && (this.endLoc = this.curPosition());
  var n = this.type;
  this.type = e, this.value = t, this.updateContext(n);
};
Be.readToken_dot = function() {
  var e = this.input.charCodeAt(this.pos + 1);
  if (e >= 48 && e <= 57)
    return this.readNumber(!0);
  var t = this.input.charCodeAt(this.pos + 2);
  return this.options.ecmaVersion >= 6 && e === 46 && t === 46 ? (this.pos += 3, this.finishToken(M.ellipsis)) : (++this.pos, this.finishToken(M.dot));
};
Be.readToken_slash = function() {
  var e = this.input.charCodeAt(this.pos + 1);
  return this.exprAllowed ? (++this.pos, this.readRegexp()) : e === 61 ? this.finishOp(M.assign, 2) : this.finishOp(M.slash, 1);
};
Be.readToken_mult_modulo_exp = function(e) {
  var t = this.input.charCodeAt(this.pos + 1), n = 1, r = e === 42 ? M.star : M.modulo;
  return this.options.ecmaVersion >= 7 && e === 42 && t === 42 && (++n, r = M.starstar, t = this.input.charCodeAt(this.pos + 2)), t === 61 ? this.finishOp(M.assign, n + 1) : this.finishOp(r, n);
};
Be.readToken_pipe_amp = function(e) {
  var t = this.input.charCodeAt(this.pos + 1);
  if (t === e) {
    if (this.options.ecmaVersion >= 12) {
      var n = this.input.charCodeAt(this.pos + 2);
      if (n === 61)
        return this.finishOp(M.assign, 3);
    }
    return this.finishOp(e === 124 ? M.logicalOR : M.logicalAND, 2);
  }
  return t === 61 ? this.finishOp(M.assign, 2) : this.finishOp(e === 124 ? M.bitwiseOR : M.bitwiseAND, 1);
};
Be.readToken_caret = function() {
  var e = this.input.charCodeAt(this.pos + 1);
  return e === 61 ? this.finishOp(M.assign, 2) : this.finishOp(M.bitwiseXOR, 1);
};
Be.readToken_plus_min = function(e) {
  var t = this.input.charCodeAt(this.pos + 1);
  return t === e ? t === 45 && !this.inModule && this.input.charCodeAt(this.pos + 2) === 62 && (this.lastTokEnd === 0 || jt.test(this.input.slice(this.lastTokEnd, this.pos))) ? (this.skipLineComment(3), this.skipSpace(), this.nextToken()) : this.finishOp(M.incDec, 2) : t === 61 ? this.finishOp(M.assign, 2) : this.finishOp(M.plusMin, 1);
};
Be.readToken_lt_gt = function(e) {
  var t = this.input.charCodeAt(this.pos + 1), n = 1;
  return t === e ? (n = e === 62 && this.input.charCodeAt(this.pos + 2) === 62 ? 3 : 2, this.input.charCodeAt(this.pos + n) === 61 ? this.finishOp(M.assign, n + 1) : this.finishOp(M.bitShift, n)) : t === 33 && e === 60 && !this.inModule && this.input.charCodeAt(this.pos + 2) === 45 && this.input.charCodeAt(this.pos + 3) === 45 ? (this.skipLineComment(4), this.skipSpace(), this.nextToken()) : (t === 61 && (n = 2), this.finishOp(M.relational, n));
};
Be.readToken_eq_excl = function(e) {
  var t = this.input.charCodeAt(this.pos + 1);
  return t === 61 ? this.finishOp(M.equality, this.input.charCodeAt(this.pos + 2) === 61 ? 3 : 2) : e === 61 && t === 62 && this.options.ecmaVersion >= 6 ? (this.pos += 2, this.finishToken(M.arrow)) : this.finishOp(e === 61 ? M.eq : M.prefix, 1);
};
Be.readToken_question = function() {
  var e = this.options.ecmaVersion;
  if (e >= 11) {
    var t = this.input.charCodeAt(this.pos + 1);
    if (t === 46) {
      var n = this.input.charCodeAt(this.pos + 2);
      if (n < 48 || n > 57)
        return this.finishOp(M.questionDot, 2);
    }
    if (t === 63) {
      if (e >= 12) {
        var r = this.input.charCodeAt(this.pos + 2);
        if (r === 61)
          return this.finishOp(M.assign, 3);
      }
      return this.finishOp(M.coalesce, 2);
    }
  }
  return this.finishOp(M.question, 1);
};
Be.readToken_numberSign = function() {
  var e = this.options.ecmaVersion, t = 35;
  if (e >= 13 && (++this.pos, t = this.fullCharCodeAtPos(), Gn(t, !0) || t === 92))
    return this.finishToken(M.privateId, this.readWord1());
  this.raise(this.pos, "Unexpected character '" + kn(t) + "'");
};
Be.getTokenFromCode = function(e) {
  switch (e) {
    // The interpretation of a dot depends on whether it is followed
    // by a digit or another two dots.
    case 46:
      return this.readToken_dot();
    // Punctuation tokens.
    case 40:
      return ++this.pos, this.finishToken(M.parenL);
    case 41:
      return ++this.pos, this.finishToken(M.parenR);
    case 59:
      return ++this.pos, this.finishToken(M.semi);
    case 44:
      return ++this.pos, this.finishToken(M.comma);
    case 91:
      return ++this.pos, this.finishToken(M.bracketL);
    case 93:
      return ++this.pos, this.finishToken(M.bracketR);
    case 123:
      return ++this.pos, this.finishToken(M.braceL);
    case 125:
      return ++this.pos, this.finishToken(M.braceR);
    case 58:
      return ++this.pos, this.finishToken(M.colon);
    case 96:
      if (this.options.ecmaVersion < 6)
        break;
      return ++this.pos, this.finishToken(M.backQuote);
    case 48:
      var t = this.input.charCodeAt(this.pos + 1);
      if (t === 120 || t === 88)
        return this.readRadixNumber(16);
      if (this.options.ecmaVersion >= 6) {
        if (t === 111 || t === 79)
          return this.readRadixNumber(8);
        if (t === 98 || t === 66)
          return this.readRadixNumber(2);
      }
    // Anything else beginning with a digit is an integer, octal
    // number, or float.
    case 49:
    case 50:
    case 51:
    case 52:
    case 53:
    case 54:
    case 55:
    case 56:
    case 57:
      return this.readNumber(!1);
    // Quotes produce strings.
    case 34:
    case 39:
      return this.readString(e);
    // Operators are parsed inline in tiny state machines. '=' (61) is
    // often referred to. `finishOp` simply skips the amount of
    // characters it is given as second argument, and returns a token
    // of the type given by its first argument.
    case 47:
      return this.readToken_slash();
    case 37:
    case 42:
      return this.readToken_mult_modulo_exp(e);
    case 124:
    case 38:
      return this.readToken_pipe_amp(e);
    case 94:
      return this.readToken_caret();
    case 43:
    case 45:
      return this.readToken_plus_min(e);
    case 60:
    case 62:
      return this.readToken_lt_gt(e);
    case 61:
    case 33:
      return this.readToken_eq_excl(e);
    case 63:
      return this.readToken_question();
    case 126:
      return this.finishOp(M.prefix, 1);
    case 35:
      return this.readToken_numberSign();
  }
  this.raise(this.pos, "Unexpected character '" + kn(e) + "'");
};
Be.finishOp = function(e, t) {
  var n = this.input.slice(this.pos, this.pos + t);
  return this.pos += t, this.finishToken(e, n);
};
Be.readRegexp = function() {
  for (var e, t, n = this.pos; ; ) {
    this.pos >= this.input.length && this.raise(n, "Unterminated regular expression");
    var r = this.input.charAt(this.pos);
    if (jt.test(r) && this.raise(n, "Unterminated regular expression"), e)
      e = !1;
    else {
      if (r === "[")
        t = !0;
      else if (r === "]" && t)
        t = !1;
      else if (r === "/" && !t)
        break;
      e = r === "\\";
    }
    ++this.pos;
  }
  var s = this.input.slice(n, this.pos);
  ++this.pos;
  var i = this.pos, u = this.readWord1();
  this.containsEsc && this.unexpected(i);
  var o = this.regexpState || (this.regexpState = new Cn(this));
  o.reset(n, s, u), this.validateRegExpFlags(o), this.validateRegExpPattern(o);
  var a = null;
  try {
    a = new RegExp(s, u);
  } catch {
  }
  return this.finishToken(M.regexp, { pattern: s, flags: u, value: a });
};
Be.readInt = function(e, t, n) {
  for (var r = this.options.ecmaVersion >= 12 && t === void 0, s = n && this.input.charCodeAt(this.pos) === 48, i = this.pos, u = 0, o = 0, a = 0, c = t ?? 1 / 0; a < c; ++a, ++this.pos) {
    var l = this.input.charCodeAt(this.pos), p = void 0;
    if (r && l === 95) {
      s && this.raiseRecoverable(this.pos, "Numeric separator is not allowed in legacy octal numeric literals"), o === 95 && this.raiseRecoverable(this.pos, "Numeric separator must be exactly one underscore"), a === 0 && this.raiseRecoverable(this.pos, "Numeric separator is not allowed at the first of digits"), o = l;
      continue;
    }
    if (l >= 97 ? p = l - 97 + 10 : l >= 65 ? p = l - 65 + 10 : l >= 48 && l <= 57 ? p = l - 48 : p = 1 / 0, p >= e)
      break;
    o = l, u = u * e + p;
  }
  return r && o === 95 && this.raiseRecoverable(this.pos - 1, "Numeric separator is not allowed at the last of digits"), this.pos === i || t != null && this.pos - i !== t ? null : u;
};
function DE(e, t) {
  return t ? parseInt(e, 8) : parseFloat(e.replace(/_/g, ""));
}
function WM(e) {
  return typeof BigInt != "function" ? null : BigInt(e.replace(/_/g, ""));
}
Be.readRadixNumber = function(e) {
  var t = this.pos;
  this.pos += 2;
  var n = this.readInt(e);
  return n == null && this.raise(this.start + 2, "Expected number in radix " + e), this.options.ecmaVersion >= 11 && this.input.charCodeAt(this.pos) === 110 ? (n = WM(this.input.slice(t, this.pos)), ++this.pos) : Gn(this.fullCharCodeAtPos()) && this.raise(this.pos, "Identifier directly after number"), this.finishToken(M.num, n);
};
Be.readNumber = function(e) {
  var t = this.pos;
  !e && this.readInt(10, void 0, !0) === null && this.raise(t, "Invalid number");
  var n = this.pos - t >= 2 && this.input.charCodeAt(t) === 48;
  n && this.strict && this.raise(t, "Invalid number");
  var r = this.input.charCodeAt(this.pos);
  if (!n && !e && this.options.ecmaVersion >= 11 && r === 110) {
    var s = WM(this.input.slice(t, this.pos));
    return ++this.pos, Gn(this.fullCharCodeAtPos()) && this.raise(this.pos, "Identifier directly after number"), this.finishToken(M.num, s);
  }
  n && /[89]/.test(this.input.slice(t, this.pos)) && (n = !1), r === 46 && !n && (++this.pos, this.readInt(10), r = this.input.charCodeAt(this.pos)), (r === 69 || r === 101) && !n && (r = this.input.charCodeAt(++this.pos), (r === 43 || r === 45) && ++this.pos, this.readInt(10) === null && this.raise(t, "Invalid number")), Gn(this.fullCharCodeAtPos()) && this.raise(this.pos, "Identifier directly after number");
  var i = DE(this.input.slice(t, this.pos), n);
  return this.finishToken(M.num, i);
};
Be.readCodePoint = function() {
  var e = this.input.charCodeAt(this.pos), t;
  if (e === 123) {
    this.options.ecmaVersion < 6 && this.unexpected();
    var n = ++this.pos;
    t = this.readHexChar(this.input.indexOf("}", this.pos) - this.pos), ++this.pos, t > 1114111 && this.invalidStringToken(n, "Code point out of bounds");
  } else
    t = this.readHexChar(4);
  return t;
};
Be.readString = function(e) {
  for (var t = "", n = ++this.pos; ; ) {
    this.pos >= this.input.length && this.raise(this.start, "Unterminated string constant");
    var r = this.input.charCodeAt(this.pos);
    if (r === e)
      break;
    r === 92 ? (t += this.input.slice(n, this.pos), t += this.readEscapedChar(!1), n = this.pos) : r === 8232 || r === 8233 ? (this.options.ecmaVersion < 10 && this.raise(this.start, "Unterminated string constant"), ++this.pos, this.options.locations && (this.curLine++, this.lineStart = this.pos)) : (Rr(r) && this.raise(this.start, "Unterminated string constant"), ++this.pos);
  }
  return t += this.input.slice(n, this.pos++), this.finishToken(M.string, t);
};
var zM = {};
Be.tryReadTemplateToken = function() {
  this.inTemplateElement = !0;
  try {
    this.readTmplToken();
  } catch (e) {
    if (e === zM)
      this.readInvalidTemplateToken();
    else
      throw e;
  }
  this.inTemplateElement = !1;
};
Be.invalidStringToken = function(e, t) {
  if (this.inTemplateElement && this.options.ecmaVersion >= 9)
    throw zM;
  this.raise(e, t);
};
Be.readTmplToken = function() {
  for (var e = "", t = this.pos; ; ) {
    this.pos >= this.input.length && this.raise(this.start, "Unterminated template");
    var n = this.input.charCodeAt(this.pos);
    if (n === 96 || n === 36 && this.input.charCodeAt(this.pos + 1) === 123)
      return this.pos === this.start && (this.type === M.template || this.type === M.invalidTemplate) ? n === 36 ? (this.pos += 2, this.finishToken(M.dollarBraceL)) : (++this.pos, this.finishToken(M.backQuote)) : (e += this.input.slice(t, this.pos), this.finishToken(M.template, e));
    if (n === 92)
      e += this.input.slice(t, this.pos), e += this.readEscapedChar(!0), t = this.pos;
    else if (Rr(n)) {
      switch (e += this.input.slice(t, this.pos), ++this.pos, n) {
        case 13:
          this.input.charCodeAt(this.pos) === 10 && ++this.pos;
        case 10:
          e += `
`;
          break;
        default:
          e += String.fromCharCode(n);
          break;
      }
      this.options.locations && (++this.curLine, this.lineStart = this.pos), t = this.pos;
    } else
      ++this.pos;
  }
};
Be.readInvalidTemplateToken = function() {
  for (; this.pos < this.input.length; this.pos++)
    switch (this.input[this.pos]) {
      case "\\":
        ++this.pos;
        break;
      case "$":
        if (this.input[this.pos + 1] !== "{")
          break;
      // fall through
      case "`":
        return this.finishToken(M.invalidTemplate, this.input.slice(this.start, this.pos));
      case "\r":
        this.input[this.pos + 1] === `
` && ++this.pos;
      // fall through
      case `
`:
      case "\u2028":
      case "\u2029":
        ++this.curLine, this.lineStart = this.pos + 1;
        break;
    }
  this.raise(this.start, "Unterminated template");
};
Be.readEscapedChar = function(e) {
  var t = this.input.charCodeAt(++this.pos);
  switch (++this.pos, t) {
    case 110:
      return `
`;
    // 'n' -> '\n'
    case 114:
      return "\r";
    // 'r' -> '\r'
    case 120:
      return String.fromCharCode(this.readHexChar(2));
    // 'x'
    case 117:
      return kn(this.readCodePoint());
    // 'u'
    case 116:
      return "	";
    // 't' -> '\t'
    case 98:
      return "\b";
    // 'b' -> '\b'
    case 118:
      return "\v";
    // 'v' -> '\u000b'
    case 102:
      return "\f";
    // 'f' -> '\f'
    case 13:
      this.input.charCodeAt(this.pos) === 10 && ++this.pos;
    // '\r\n'
    case 10:
      return this.options.locations && (this.lineStart = this.pos, ++this.curLine), "";
    case 56:
    case 57:
      if (this.strict && this.invalidStringToken(
        this.pos - 1,
        "Invalid escape sequence"
      ), e) {
        var n = this.pos - 1;
        this.invalidStringToken(
          n,
          "Invalid escape sequence in template string"
        );
      }
    default:
      if (t >= 48 && t <= 55) {
        var r = this.input.substr(this.pos - 1, 3).match(/^[0-7]+/)[0], s = parseInt(r, 8);
        return s > 255 && (r = r.slice(0, -1), s = parseInt(r, 8)), this.pos += r.length - 1, t = this.input.charCodeAt(this.pos), (r !== "0" || t === 56 || t === 57) && (this.strict || e) && this.invalidStringToken(
          this.pos - 1 - r.length,
          e ? "Octal literal in template string" : "Octal literal in strict mode"
        ), String.fromCharCode(s);
      }
      return Rr(t) ? (this.options.locations && (this.lineStart = this.pos, ++this.curLine), "") : String.fromCharCode(t);
  }
};
Be.readHexChar = function(e) {
  var t = this.pos, n = this.readInt(16, e);
  return n === null && this.invalidStringToken(t, "Bad character escape sequence"), n;
};
Be.readWord1 = function() {
  this.containsEsc = !1;
  for (var e = "", t = !0, n = this.pos, r = this.options.ecmaVersion >= 6; this.pos < this.input.length; ) {
    var s = this.fullCharCodeAtPos();
    if (kr(s, r))
      this.pos += s <= 65535 ? 1 : 2;
    else if (s === 92) {
      this.containsEsc = !0, e += this.input.slice(n, this.pos);
      var i = this.pos;
      this.input.charCodeAt(++this.pos) !== 117 && this.invalidStringToken(this.pos, "Expecting Unicode escape sequence \\uXXXX"), ++this.pos;
      var u = this.readCodePoint();
      (t ? Gn : kr)(u, r) || this.invalidStringToken(i, "Invalid Unicode escape"), e += kn(u), n = this.pos;
    } else
      break;
    t = !1;
  }
  return e + this.input.slice(n, this.pos);
};
Be.readWord = function() {
  var e = this.readWord1(), t = M.name;
  return this.keywords.test(e) && (t = pa[e]), this.finishToken(t, e);
};
var xE = "8.14.0";
lt.acorn = {
  Parser: lt,
  version: xE,
  defaultOptions: Qu,
  Position: As,
  SourceLocation: Fi,
  getLineInfo: pM,
  Node: wi,
  TokenType: _e,
  tokTypes: M,
  keywordTypes: pa,
  TokContext: en,
  tokContexts: tt,
  isIdentifierChar: kr,
  isIdentifierStart: Gn,
  Token: Ca,
  isNewLine: Rr,
  lineBreak: jt,
  lineBreakG: O7,
  nonASCIIwhitespace: hM
};
function FE(e, t) {
  return lt.parse(e, t);
}
var EE = typeof globalThis < "u" ? globalThis : typeof window < "u" ? window : typeof global < "u" ? global : typeof self < "u" ? self : {};
function HM(e) {
  return e && e.__esModule && Object.prototype.hasOwnProperty.call(e, "default") ? e.default : e;
}
function wE(e) {
  if (e.__esModule) return e;
  var t = e.default;
  if (typeof t == "function") {
    var n = function r() {
      return this instanceof r ? Reflect.construct(t, arguments, this.constructor) : t.apply(this, arguments);
    };
    n.prototype = t.prototype;
  } else n = {};
  return Object.defineProperty(n, "__esModule", { value: !0 }), Object.keys(e).forEach(function(r) {
    var s = Object.getOwnPropertyDescriptor(e, r);
    Object.defineProperty(n, r, s.get ? s : {
      enumerable: !0,
      get: function() {
        return e[r];
      }
    });
  }), n;
}
var hu = {}, fu = {}, Zc;
function SE() {
  return Zc || (Zc = 1, function(e) {
    (function t(n) {
      var r, s, i, u, o, a;
      function c(F) {
        var B = {}, _, X;
        for (_ in F)
          F.hasOwnProperty(_) && (X = F[_], typeof X == "object" && X !== null ? B[_] = c(X) : B[_] = X);
        return B;
      }
      function l(F, B) {
        var _, X, Y, Z;
        for (X = F.length, Y = 0; X; )
          _ = X >>> 1, Z = Y + _, B(F[Z]) ? X = _ : (Y = Z + 1, X -= _ + 1);
        return Y;
      }
      r = {
        AssignmentExpression: "AssignmentExpression",
        AssignmentPattern: "AssignmentPattern",
        ArrayExpression: "ArrayExpression",
        ArrayPattern: "ArrayPattern",
        ArrowFunctionExpression: "ArrowFunctionExpression",
        AwaitExpression: "AwaitExpression",
        // CAUTION: It's deferred to ES7.
        BlockStatement: "BlockStatement",
        BinaryExpression: "BinaryExpression",
        BreakStatement: "BreakStatement",
        CallExpression: "CallExpression",
        CatchClause: "CatchClause",
        ChainExpression: "ChainExpression",
        ClassBody: "ClassBody",
        ClassDeclaration: "ClassDeclaration",
        ClassExpression: "ClassExpression",
        ComprehensionBlock: "ComprehensionBlock",
        // CAUTION: It's deferred to ES7.
        ComprehensionExpression: "ComprehensionExpression",
        // CAUTION: It's deferred to ES7.
        ConditionalExpression: "ConditionalExpression",
        ContinueStatement: "ContinueStatement",
        DebuggerStatement: "DebuggerStatement",
        DirectiveStatement: "DirectiveStatement",
        DoWhileStatement: "DoWhileStatement",
        EmptyStatement: "EmptyStatement",
        ExportAllDeclaration: "ExportAllDeclaration",
        ExportDefaultDeclaration: "ExportDefaultDeclaration",
        ExportNamedDeclaration: "ExportNamedDeclaration",
        ExportSpecifier: "ExportSpecifier",
        ExpressionStatement: "ExpressionStatement",
        ForStatement: "ForStatement",
        ForInStatement: "ForInStatement",
        ForOfStatement: "ForOfStatement",
        FunctionDeclaration: "FunctionDeclaration",
        FunctionExpression: "FunctionExpression",
        GeneratorExpression: "GeneratorExpression",
        // CAUTION: It's deferred to ES7.
        Identifier: "Identifier",
        IfStatement: "IfStatement",
        ImportExpression: "ImportExpression",
        ImportDeclaration: "ImportDeclaration",
        ImportDefaultSpecifier: "ImportDefaultSpecifier",
        ImportNamespaceSpecifier: "ImportNamespaceSpecifier",
        ImportSpecifier: "ImportSpecifier",
        Literal: "Literal",
        LabeledStatement: "LabeledStatement",
        LogicalExpression: "LogicalExpression",
        MemberExpression: "MemberExpression",
        MetaProperty: "MetaProperty",
        MethodDefinition: "MethodDefinition",
        ModuleSpecifier: "ModuleSpecifier",
        NewExpression: "NewExpression",
        ObjectExpression: "ObjectExpression",
        ObjectPattern: "ObjectPattern",
        PrivateIdentifier: "PrivateIdentifier",
        Program: "Program",
        Property: "Property",
        PropertyDefinition: "PropertyDefinition",
        RestElement: "RestElement",
        ReturnStatement: "ReturnStatement",
        SequenceExpression: "SequenceExpression",
        SpreadElement: "SpreadElement",
        Super: "Super",
        SwitchStatement: "SwitchStatement",
        SwitchCase: "SwitchCase",
        TaggedTemplateExpression: "TaggedTemplateExpression",
        TemplateElement: "TemplateElement",
        TemplateLiteral: "TemplateLiteral",
        ThisExpression: "ThisExpression",
        ThrowStatement: "ThrowStatement",
        TryStatement: "TryStatement",
        UnaryExpression: "UnaryExpression",
        UpdateExpression: "UpdateExpression",
        VariableDeclaration: "VariableDeclaration",
        VariableDeclarator: "VariableDeclarator",
        WhileStatement: "WhileStatement",
        WithStatement: "WithStatement",
        YieldExpression: "YieldExpression"
      }, i = {
        AssignmentExpression: ["left", "right"],
        AssignmentPattern: ["left", "right"],
        ArrayExpression: ["elements"],
        ArrayPattern: ["elements"],
        ArrowFunctionExpression: ["params", "body"],
        AwaitExpression: ["argument"],
        // CAUTION: It's deferred to ES7.
        BlockStatement: ["body"],
        BinaryExpression: ["left", "right"],
        BreakStatement: ["label"],
        CallExpression: ["callee", "arguments"],
        CatchClause: ["param", "body"],
        ChainExpression: ["expression"],
        ClassBody: ["body"],
        ClassDeclaration: ["id", "superClass", "body"],
        ClassExpression: ["id", "superClass", "body"],
        ComprehensionBlock: ["left", "right"],
        // CAUTION: It's deferred to ES7.
        ComprehensionExpression: ["blocks", "filter", "body"],
        // CAUTION: It's deferred to ES7.
        ConditionalExpression: ["test", "consequent", "alternate"],
        ContinueStatement: ["label"],
        DebuggerStatement: [],
        DirectiveStatement: [],
        DoWhileStatement: ["body", "test"],
        EmptyStatement: [],
        ExportAllDeclaration: ["source"],
        ExportDefaultDeclaration: ["declaration"],
        ExportNamedDeclaration: ["declaration", "specifiers", "source"],
        ExportSpecifier: ["exported", "local"],
        ExpressionStatement: ["expression"],
        ForStatement: ["init", "test", "update", "body"],
        ForInStatement: ["left", "right", "body"],
        ForOfStatement: ["left", "right", "body"],
        FunctionDeclaration: ["id", "params", "body"],
        FunctionExpression: ["id", "params", "body"],
        GeneratorExpression: ["blocks", "filter", "body"],
        // CAUTION: It's deferred to ES7.
        Identifier: [],
        IfStatement: ["test", "consequent", "alternate"],
        ImportExpression: ["source"],
        ImportDeclaration: ["specifiers", "source"],
        ImportDefaultSpecifier: ["local"],
        ImportNamespaceSpecifier: ["local"],
        ImportSpecifier: ["imported", "local"],
        Literal: [],
        LabeledStatement: ["label", "body"],
        LogicalExpression: ["left", "right"],
        MemberExpression: ["object", "property"],
        MetaProperty: ["meta", "property"],
        MethodDefinition: ["key", "value"],
        ModuleSpecifier: [],
        NewExpression: ["callee", "arguments"],
        ObjectExpression: ["properties"],
        ObjectPattern: ["properties"],
        PrivateIdentifier: [],
        Program: ["body"],
        Property: ["key", "value"],
        PropertyDefinition: ["key", "value"],
        RestElement: ["argument"],
        ReturnStatement: ["argument"],
        SequenceExpression: ["expressions"],
        SpreadElement: ["argument"],
        Super: [],
        SwitchStatement: ["discriminant", "cases"],
        SwitchCase: ["test", "consequent"],
        TaggedTemplateExpression: ["tag", "quasi"],
        TemplateElement: [],
        TemplateLiteral: ["quasis", "expressions"],
        ThisExpression: [],
        ThrowStatement: ["argument"],
        TryStatement: ["block", "handler", "finalizer"],
        UnaryExpression: ["argument"],
        UpdateExpression: ["argument"],
        VariableDeclaration: ["declarations"],
        VariableDeclarator: ["id", "init"],
        WhileStatement: ["test", "body"],
        WithStatement: ["object", "body"],
        YieldExpression: ["argument"]
      }, u = {}, o = {}, a = {}, s = {
        Break: u,
        Skip: o,
        Remove: a
      };
      function p(F, B) {
        this.parent = F, this.key = B;
      }
      p.prototype.replace = function(B) {
        this.parent[this.key] = B;
      }, p.prototype.remove = function() {
        return Array.isArray(this.parent) ? (this.parent.splice(this.key, 1), !0) : (this.replace(null), !1);
      };
      function d(F, B, _, X) {
        this.node = F, this.path = B, this.wrap = _, this.ref = X;
      }
      function g() {
      }
      g.prototype.path = function() {
        var B, _, X, Y, Z, J;
        function I(z, Q) {
          if (Array.isArray(Q))
            for (X = 0, Y = Q.length; X < Y; ++X)
              z.push(Q[X]);
          else
            z.push(Q);
        }
        if (!this.__current.path)
          return null;
        for (Z = [], B = 2, _ = this.__leavelist.length; B < _; ++B)
          J = this.__leavelist[B], I(Z, J.path);
        return I(Z, this.__current.path), Z;
      }, g.prototype.type = function() {
        var F = this.current();
        return F.type || this.__current.wrap;
      }, g.prototype.parents = function() {
        var B, _, X;
        for (X = [], B = 1, _ = this.__leavelist.length; B < _; ++B)
          X.push(this.__leavelist[B].node);
        return X;
      }, g.prototype.current = function() {
        return this.__current.node;
      }, g.prototype.__execute = function(B, _) {
        var X, Y;
        return Y = void 0, X = this.__current, this.__current = _, this.__state = null, B && (Y = B.call(this, _.node, this.__leavelist[this.__leavelist.length - 1].node)), this.__current = X, Y;
      }, g.prototype.notify = function(B) {
        this.__state = B;
      }, g.prototype.skip = function() {
        this.notify(o);
      }, g.prototype.break = function() {
        this.notify(u);
      }, g.prototype.remove = function() {
        this.notify(a);
      }, g.prototype.__initialize = function(F, B) {
        this.visitor = B, this.root = F, this.__worklist = [], this.__leavelist = [], this.__current = null, this.__state = null, this.__fallback = null, B.fallback === "iteration" ? this.__fallback = Object.keys : typeof B.fallback == "function" && (this.__fallback = B.fallback), this.__keys = i, B.keys && (this.__keys = Object.assign(Object.create(this.__keys), B.keys));
      };
      function C(F) {
        return F == null ? !1 : typeof F == "object" && typeof F.type == "string";
      }
      function A(F, B) {
        return (F === r.ObjectExpression || F === r.ObjectPattern) && B === "properties";
      }
      function v(F, B) {
        for (var _ = F.length - 1; _ >= 0; --_)
          if (F[_].node === B)
            return !0;
        return !1;
      }
      g.prototype.traverse = function(B, _) {
        var X, Y, Z, J, I, z, Q, ye, ue, ae, se, Te;
        for (this.__initialize(B, _), Te = {}, X = this.__worklist, Y = this.__leavelist, X.push(new d(B, null, null, null)), Y.push(new d(null, null, null, null)); X.length; ) {
          if (Z = X.pop(), Z === Te) {
            if (Z = Y.pop(), z = this.__execute(_.leave, Z), this.__state === u || z === u)
              return;
            continue;
          }
          if (Z.node) {
            if (z = this.__execute(_.enter, Z), this.__state === u || z === u)
              return;
            if (X.push(Te), Y.push(Z), this.__state === o || z === o)
              continue;
            if (J = Z.node, I = J.type || Z.wrap, ae = this.__keys[I], !ae)
              if (this.__fallback)
                ae = this.__fallback(J);
              else
                throw new Error("Unknown node type " + I + ".");
            for (ye = ae.length; (ye -= 1) >= 0; )
              if (Q = ae[ye], se = J[Q], !!se) {
                if (Array.isArray(se)) {
                  for (ue = se.length; (ue -= 1) >= 0; )
                    if (se[ue] && !v(Y, se[ue])) {
                      if (A(I, ae[ye]))
                        Z = new d(se[ue], [Q, ue], "Property", null);
                      else if (C(se[ue]))
                        Z = new d(se[ue], [Q, ue], null, null);
                      else
                        continue;
                      X.push(Z);
                    }
                } else if (C(se)) {
                  if (v(Y, se))
                    continue;
                  X.push(new d(se, Q, null, null));
                }
              }
          }
        }
      }, g.prototype.replace = function(B, _) {
        var X, Y, Z, J, I, z, Q, ye, ue, ae, se, Te, nt;
        function ht(j) {
          var te, xe, st, ne;
          if (j.ref.remove()) {
            for (xe = j.ref.key, ne = j.ref.parent, te = X.length; te--; )
              if (st = X[te], st.ref && st.ref.parent === ne) {
                if (st.ref.key < xe)
                  break;
                --st.ref.key;
              }
          }
        }
        for (this.__initialize(B, _), se = {}, X = this.__worklist, Y = this.__leavelist, Te = {
          root: B
        }, z = new d(B, null, null, new p(Te, "root")), X.push(z), Y.push(z); X.length; ) {
          if (z = X.pop(), z === se) {
            if (z = Y.pop(), I = this.__execute(_.leave, z), I !== void 0 && I !== u && I !== o && I !== a && z.ref.replace(I), (this.__state === a || I === a) && ht(z), this.__state === u || I === u)
              return Te.root;
            continue;
          }
          if (I = this.__execute(_.enter, z), I !== void 0 && I !== u && I !== o && I !== a && (z.ref.replace(I), z.node = I), (this.__state === a || I === a) && (ht(z), z.node = null), this.__state === u || I === u)
            return Te.root;
          if (Z = z.node, !!Z && (X.push(se), Y.push(z), !(this.__state === o || I === o))) {
            if (J = Z.type || z.wrap, ue = this.__keys[J], !ue)
              if (this.__fallback)
                ue = this.__fallback(Z);
              else
                throw new Error("Unknown node type " + J + ".");
            for (Q = ue.length; (Q -= 1) >= 0; )
              if (nt = ue[Q], ae = Z[nt], !!ae)
                if (Array.isArray(ae)) {
                  for (ye = ae.length; (ye -= 1) >= 0; )
                    if (ae[ye]) {
                      if (A(J, ue[Q]))
                        z = new d(ae[ye], [nt, ye], "Property", new p(ae, ye));
                      else if (C(ae[ye]))
                        z = new d(ae[ye], [nt, ye], null, new p(ae, ye));
                      else
                        continue;
                      X.push(z);
                    }
                } else C(ae) && X.push(new d(ae, nt, null, new p(Z, nt)));
          }
        }
        return Te.root;
      };
      function k(F, B) {
        var _ = new g();
        return _.traverse(F, B);
      }
      function G(F, B) {
        var _ = new g();
        return _.replace(F, B);
      }
      function R(F, B) {
        var _;
        return _ = l(B, function(Y) {
          return Y.range[0] > F.range[0];
        }), F.extendedRange = [F.range[0], F.range[1]], _ !== B.length && (F.extendedRange[1] = B[_].range[0]), _ -= 1, _ >= 0 && (F.extendedRange[0] = B[_].range[1]), F;
      }
      function w(F, B, _) {
        var X = [], Y, Z, J, I;
        if (!F.range)
          throw new Error("attachComments needs range information");
        if (!_.length) {
          if (B.length) {
            for (J = 0, Z = B.length; J < Z; J += 1)
              Y = c(B[J]), Y.extendedRange = [0, F.range[0]], X.push(Y);
            F.leadingComments = X;
          }
          return F;
        }
        for (J = 0, Z = B.length; J < Z; J += 1)
          X.push(R(c(B[J]), _));
        return I = 0, k(F, {
          enter: function(z) {
            for (var Q; I < X.length && (Q = X[I], !(Q.extendedRange[1] > z.range[0])); )
              Q.extendedRange[1] === z.range[0] ? (z.leadingComments || (z.leadingComments = []), z.leadingComments.push(Q), X.splice(I, 1)) : I += 1;
            if (I === X.length)
              return s.Break;
            if (X[I].extendedRange[0] > z.range[1])
              return s.Skip;
          }
        }), I = 0, k(F, {
          leave: function(z) {
            for (var Q; I < X.length && (Q = X[I], !(z.range[1] < Q.extendedRange[0])); )
              z.range[1] === Q.extendedRange[0] ? (z.trailingComments || (z.trailingComments = []), z.trailingComments.push(Q), X.splice(I, 1)) : I += 1;
            if (I === X.length)
              return s.Break;
            if (X[I].extendedRange[0] > z.range[1])
              return s.Skip;
          }
        }), F;
      }
      return n.Syntax = r, n.traverse = k, n.replace = G, n.attachComments = w, n.VisitorKeys = i, n.VisitorOption = s, n.Controller = g, n.cloneEnvironment = function() {
        return t({});
      }, n;
    })(e);
  }(fu)), fu;
}
var es = {}, pu = { exports: {} }, Rc;
function BE() {
  return Rc || (Rc = 1, function() {
    function e(u) {
      if (u == null)
        return !1;
      switch (u.type) {
        case "ArrayExpression":
        case "AssignmentExpression":
        case "BinaryExpression":
        case "CallExpression":
        case "ConditionalExpression":
        case "FunctionExpression":
        case "Identifier":
        case "Literal":
        case "LogicalExpression":
        case "MemberExpression":
        case "NewExpression":
        case "ObjectExpression":
        case "SequenceExpression":
        case "ThisExpression":
        case "UnaryExpression":
        case "UpdateExpression":
          return !0;
      }
      return !1;
    }
    function t(u) {
      if (u == null)
        return !1;
      switch (u.type) {
        case "DoWhileStatement":
        case "ForInStatement":
        case "ForStatement":
        case "WhileStatement":
          return !0;
      }
      return !1;
    }
    function n(u) {
      if (u == null)
        return !1;
      switch (u.type) {
        case "BlockStatement":
        case "BreakStatement":
        case "ContinueStatement":
        case "DebuggerStatement":
        case "DoWhileStatement":
        case "EmptyStatement":
        case "ExpressionStatement":
        case "ForInStatement":
        case "ForStatement":
        case "IfStatement":
        case "LabeledStatement":
        case "ReturnStatement":
        case "SwitchStatement":
        case "ThrowStatement":
        case "TryStatement":
        case "VariableDeclaration":
        case "WhileStatement":
        case "WithStatement":
          return !0;
      }
      return !1;
    }
    function r(u) {
      return n(u) || u != null && u.type === "FunctionDeclaration";
    }
    function s(u) {
      switch (u.type) {
        case "IfStatement":
          return u.alternate != null ? u.alternate : u.consequent;
        case "LabeledStatement":
        case "ForStatement":
        case "ForInStatement":
        case "WhileStatement":
        case "WithStatement":
          return u.body;
      }
      return null;
    }
    function i(u) {
      var o;
      if (u.type !== "IfStatement" || u.alternate == null)
        return !1;
      o = u.consequent;
      do {
        if (o.type === "IfStatement" && o.alternate == null)
          return !0;
        o = s(o);
      } while (o);
      return !1;
    }
    pu.exports = {
      isExpression: e,
      isStatement: n,
      isIterationStatement: t,
      isSourceElement: r,
      isProblematicIfStatement: i,
      trailingStatement: s
    };
  }()), pu.exports;
}
var du = { exports: {} }, Tc;
function KM() {
  return Tc || (Tc = 1, function() {
    var e, t, n, r, s, i;
    t = {
      // ECMAScript 5.1/Unicode v9.0.0 NonAsciiIdentifierStart:
      NonAsciiIdentifierStart: /[\xAA\xB5\xBA\xC0-\xD6\xD8-\xF6\xF8-\u02C1\u02C6-\u02D1\u02E0-\u02E4\u02EC\u02EE\u0370-\u0374\u0376\u0377\u037A-\u037D\u037F\u0386\u0388-\u038A\u038C\u038E-\u03A1\u03A3-\u03F5\u03F7-\u0481\u048A-\u052F\u0531-\u0556\u0559\u0561-\u0587\u05D0-\u05EA\u05F0-\u05F2\u0620-\u064A\u066E\u066F\u0671-\u06D3\u06D5\u06E5\u06E6\u06EE\u06EF\u06FA-\u06FC\u06FF\u0710\u0712-\u072F\u074D-\u07A5\u07B1\u07CA-\u07EA\u07F4\u07F5\u07FA\u0800-\u0815\u081A\u0824\u0828\u0840-\u0858\u08A0-\u08B4\u08B6-\u08BD\u0904-\u0939\u093D\u0950\u0958-\u0961\u0971-\u0980\u0985-\u098C\u098F\u0990\u0993-\u09A8\u09AA-\u09B0\u09B2\u09B6-\u09B9\u09BD\u09CE\u09DC\u09DD\u09DF-\u09E1\u09F0\u09F1\u0A05-\u0A0A\u0A0F\u0A10\u0A13-\u0A28\u0A2A-\u0A30\u0A32\u0A33\u0A35\u0A36\u0A38\u0A39\u0A59-\u0A5C\u0A5E\u0A72-\u0A74\u0A85-\u0A8D\u0A8F-\u0A91\u0A93-\u0AA8\u0AAA-\u0AB0\u0AB2\u0AB3\u0AB5-\u0AB9\u0ABD\u0AD0\u0AE0\u0AE1\u0AF9\u0B05-\u0B0C\u0B0F\u0B10\u0B13-\u0B28\u0B2A-\u0B30\u0B32\u0B33\u0B35-\u0B39\u0B3D\u0B5C\u0B5D\u0B5F-\u0B61\u0B71\u0B83\u0B85-\u0B8A\u0B8E-\u0B90\u0B92-\u0B95\u0B99\u0B9A\u0B9C\u0B9E\u0B9F\u0BA3\u0BA4\u0BA8-\u0BAA\u0BAE-\u0BB9\u0BD0\u0C05-\u0C0C\u0C0E-\u0C10\u0C12-\u0C28\u0C2A-\u0C39\u0C3D\u0C58-\u0C5A\u0C60\u0C61\u0C80\u0C85-\u0C8C\u0C8E-\u0C90\u0C92-\u0CA8\u0CAA-\u0CB3\u0CB5-\u0CB9\u0CBD\u0CDE\u0CE0\u0CE1\u0CF1\u0CF2\u0D05-\u0D0C\u0D0E-\u0D10\u0D12-\u0D3A\u0D3D\u0D4E\u0D54-\u0D56\u0D5F-\u0D61\u0D7A-\u0D7F\u0D85-\u0D96\u0D9A-\u0DB1\u0DB3-\u0DBB\u0DBD\u0DC0-\u0DC6\u0E01-\u0E30\u0E32\u0E33\u0E40-\u0E46\u0E81\u0E82\u0E84\u0E87\u0E88\u0E8A\u0E8D\u0E94-\u0E97\u0E99-\u0E9F\u0EA1-\u0EA3\u0EA5\u0EA7\u0EAA\u0EAB\u0EAD-\u0EB0\u0EB2\u0EB3\u0EBD\u0EC0-\u0EC4\u0EC6\u0EDC-\u0EDF\u0F00\u0F40-\u0F47\u0F49-\u0F6C\u0F88-\u0F8C\u1000-\u102A\u103F\u1050-\u1055\u105A-\u105D\u1061\u1065\u1066\u106E-\u1070\u1075-\u1081\u108E\u10A0-\u10C5\u10C7\u10CD\u10D0-\u10FA\u10FC-\u1248\u124A-\u124D\u1250-\u1256\u1258\u125A-\u125D\u1260-\u1288\u128A-\u128D\u1290-\u12B0\u12B2-\u12B5\u12B8-\u12BE\u12C0\u12C2-\u12C5\u12C8-\u12D6\u12D8-\u1310\u1312-\u1315\u1318-\u135A\u1380-\u138F\u13A0-\u13F5\u13F8-\u13FD\u1401-\u166C\u166F-\u167F\u1681-\u169A\u16A0-\u16EA\u16EE-\u16F8\u1700-\u170C\u170E-\u1711\u1720-\u1731\u1740-\u1751\u1760-\u176C\u176E-\u1770\u1780-\u17B3\u17D7\u17DC\u1820-\u1877\u1880-\u1884\u1887-\u18A8\u18AA\u18B0-\u18F5\u1900-\u191E\u1950-\u196D\u1970-\u1974\u1980-\u19AB\u19B0-\u19C9\u1A00-\u1A16\u1A20-\u1A54\u1AA7\u1B05-\u1B33\u1B45-\u1B4B\u1B83-\u1BA0\u1BAE\u1BAF\u1BBA-\u1BE5\u1C00-\u1C23\u1C4D-\u1C4F\u1C5A-\u1C7D\u1C80-\u1C88\u1CE9-\u1CEC\u1CEE-\u1CF1\u1CF5\u1CF6\u1D00-\u1DBF\u1E00-\u1F15\u1F18-\u1F1D\u1F20-\u1F45\u1F48-\u1F4D\u1F50-\u1F57\u1F59\u1F5B\u1F5D\u1F5F-\u1F7D\u1F80-\u1FB4\u1FB6-\u1FBC\u1FBE\u1FC2-\u1FC4\u1FC6-\u1FCC\u1FD0-\u1FD3\u1FD6-\u1FDB\u1FE0-\u1FEC\u1FF2-\u1FF4\u1FF6-\u1FFC\u2071\u207F\u2090-\u209C\u2102\u2107\u210A-\u2113\u2115\u2119-\u211D\u2124\u2126\u2128\u212A-\u212D\u212F-\u2139\u213C-\u213F\u2145-\u2149\u214E\u2160-\u2188\u2C00-\u2C2E\u2C30-\u2C5E\u2C60-\u2CE4\u2CEB-\u2CEE\u2CF2\u2CF3\u2D00-\u2D25\u2D27\u2D2D\u2D30-\u2D67\u2D6F\u2D80-\u2D96\u2DA0-\u2DA6\u2DA8-\u2DAE\u2DB0-\u2DB6\u2DB8-\u2DBE\u2DC0-\u2DC6\u2DC8-\u2DCE\u2DD0-\u2DD6\u2DD8-\u2DDE\u2E2F\u3005-\u3007\u3021-\u3029\u3031-\u3035\u3038-\u303C\u3041-\u3096\u309D-\u309F\u30A1-\u30FA\u30FC-\u30FF\u3105-\u312D\u3131-\u318E\u31A0-\u31BA\u31F0-\u31FF\u3400-\u4DB5\u4E00-\u9FD5\uA000-\uA48C\uA4D0-\uA4FD\uA500-\uA60C\uA610-\uA61F\uA62A\uA62B\uA640-\uA66E\uA67F-\uA69D\uA6A0-\uA6EF\uA717-\uA71F\uA722-\uA788\uA78B-\uA7AE\uA7B0-\uA7B7\uA7F7-\uA801\uA803-\uA805\uA807-\uA80A\uA80C-\uA822\uA840-\uA873\uA882-\uA8B3\uA8F2-\uA8F7\uA8FB\uA8FD\uA90A-\uA925\uA930-\uA946\uA960-\uA97C\uA984-\uA9B2\uA9CF\uA9E0-\uA9E4\uA9E6-\uA9EF\uA9FA-\uA9FE\uAA00-\uAA28\uAA40-\uAA42\uAA44-\uAA4B\uAA60-\uAA76\uAA7A\uAA7E-\uAAAF\uAAB1\uAAB5\uAAB6\uAAB9-\uAABD\uAAC0\uAAC2\uAADB-\uAADD\uAAE0-\uAAEA\uAAF2-\uAAF4\uAB01-\uAB06\uAB09-\uAB0E\uAB11-\uAB16\uAB20-\uAB26\uAB28-\uAB2E\uAB30-\uAB5A\uAB5C-\uAB65\uAB70-\uABE2\uAC00-\uD7A3\uD7B0-\uD7C6\uD7CB-\uD7FB\uF900-\uFA6D\uFA70-\uFAD9\uFB00-\uFB06\uFB13-\uFB17\uFB1D\uFB1F-\uFB28\uFB2A-\uFB36\uFB38-\uFB3C\uFB3E\uFB40\uFB41\uFB43\uFB44\uFB46-\uFBB1\uFBD3-\uFD3D\uFD50-\uFD8F\uFD92-\uFDC7\uFDF0-\uFDFB\uFE70-\uFE74\uFE76-\uFEFC\uFF21-\uFF3A\uFF41-\uFF5A\uFF66-\uFFBE\uFFC2-\uFFC7\uFFCA-\uFFCF\uFFD2-\uFFD7\uFFDA-\uFFDC]/,
      // ECMAScript 5.1/Unicode v9.0.0 NonAsciiIdentifierPart:
      NonAsciiIdentifierPart: /[\xAA\xB5\xBA\xC0-\xD6\xD8-\xF6\xF8-\u02C1\u02C6-\u02D1\u02E0-\u02E4\u02EC\u02EE\u0300-\u0374\u0376\u0377\u037A-\u037D\u037F\u0386\u0388-\u038A\u038C\u038E-\u03A1\u03A3-\u03F5\u03F7-\u0481\u0483-\u0487\u048A-\u052F\u0531-\u0556\u0559\u0561-\u0587\u0591-\u05BD\u05BF\u05C1\u05C2\u05C4\u05C5\u05C7\u05D0-\u05EA\u05F0-\u05F2\u0610-\u061A\u0620-\u0669\u066E-\u06D3\u06D5-\u06DC\u06DF-\u06E8\u06EA-\u06FC\u06FF\u0710-\u074A\u074D-\u07B1\u07C0-\u07F5\u07FA\u0800-\u082D\u0840-\u085B\u08A0-\u08B4\u08B6-\u08BD\u08D4-\u08E1\u08E3-\u0963\u0966-\u096F\u0971-\u0983\u0985-\u098C\u098F\u0990\u0993-\u09A8\u09AA-\u09B0\u09B2\u09B6-\u09B9\u09BC-\u09C4\u09C7\u09C8\u09CB-\u09CE\u09D7\u09DC\u09DD\u09DF-\u09E3\u09E6-\u09F1\u0A01-\u0A03\u0A05-\u0A0A\u0A0F\u0A10\u0A13-\u0A28\u0A2A-\u0A30\u0A32\u0A33\u0A35\u0A36\u0A38\u0A39\u0A3C\u0A3E-\u0A42\u0A47\u0A48\u0A4B-\u0A4D\u0A51\u0A59-\u0A5C\u0A5E\u0A66-\u0A75\u0A81-\u0A83\u0A85-\u0A8D\u0A8F-\u0A91\u0A93-\u0AA8\u0AAA-\u0AB0\u0AB2\u0AB3\u0AB5-\u0AB9\u0ABC-\u0AC5\u0AC7-\u0AC9\u0ACB-\u0ACD\u0AD0\u0AE0-\u0AE3\u0AE6-\u0AEF\u0AF9\u0B01-\u0B03\u0B05-\u0B0C\u0B0F\u0B10\u0B13-\u0B28\u0B2A-\u0B30\u0B32\u0B33\u0B35-\u0B39\u0B3C-\u0B44\u0B47\u0B48\u0B4B-\u0B4D\u0B56\u0B57\u0B5C\u0B5D\u0B5F-\u0B63\u0B66-\u0B6F\u0B71\u0B82\u0B83\u0B85-\u0B8A\u0B8E-\u0B90\u0B92-\u0B95\u0B99\u0B9A\u0B9C\u0B9E\u0B9F\u0BA3\u0BA4\u0BA8-\u0BAA\u0BAE-\u0BB9\u0BBE-\u0BC2\u0BC6-\u0BC8\u0BCA-\u0BCD\u0BD0\u0BD7\u0BE6-\u0BEF\u0C00-\u0C03\u0C05-\u0C0C\u0C0E-\u0C10\u0C12-\u0C28\u0C2A-\u0C39\u0C3D-\u0C44\u0C46-\u0C48\u0C4A-\u0C4D\u0C55\u0C56\u0C58-\u0C5A\u0C60-\u0C63\u0C66-\u0C6F\u0C80-\u0C83\u0C85-\u0C8C\u0C8E-\u0C90\u0C92-\u0CA8\u0CAA-\u0CB3\u0CB5-\u0CB9\u0CBC-\u0CC4\u0CC6-\u0CC8\u0CCA-\u0CCD\u0CD5\u0CD6\u0CDE\u0CE0-\u0CE3\u0CE6-\u0CEF\u0CF1\u0CF2\u0D01-\u0D03\u0D05-\u0D0C\u0D0E-\u0D10\u0D12-\u0D3A\u0D3D-\u0D44\u0D46-\u0D48\u0D4A-\u0D4E\u0D54-\u0D57\u0D5F-\u0D63\u0D66-\u0D6F\u0D7A-\u0D7F\u0D82\u0D83\u0D85-\u0D96\u0D9A-\u0DB1\u0DB3-\u0DBB\u0DBD\u0DC0-\u0DC6\u0DCA\u0DCF-\u0DD4\u0DD6\u0DD8-\u0DDF\u0DE6-\u0DEF\u0DF2\u0DF3\u0E01-\u0E3A\u0E40-\u0E4E\u0E50-\u0E59\u0E81\u0E82\u0E84\u0E87\u0E88\u0E8A\u0E8D\u0E94-\u0E97\u0E99-\u0E9F\u0EA1-\u0EA3\u0EA5\u0EA7\u0EAA\u0EAB\u0EAD-\u0EB9\u0EBB-\u0EBD\u0EC0-\u0EC4\u0EC6\u0EC8-\u0ECD\u0ED0-\u0ED9\u0EDC-\u0EDF\u0F00\u0F18\u0F19\u0F20-\u0F29\u0F35\u0F37\u0F39\u0F3E-\u0F47\u0F49-\u0F6C\u0F71-\u0F84\u0F86-\u0F97\u0F99-\u0FBC\u0FC6\u1000-\u1049\u1050-\u109D\u10A0-\u10C5\u10C7\u10CD\u10D0-\u10FA\u10FC-\u1248\u124A-\u124D\u1250-\u1256\u1258\u125A-\u125D\u1260-\u1288\u128A-\u128D\u1290-\u12B0\u12B2-\u12B5\u12B8-\u12BE\u12C0\u12C2-\u12C5\u12C8-\u12D6\u12D8-\u1310\u1312-\u1315\u1318-\u135A\u135D-\u135F\u1380-\u138F\u13A0-\u13F5\u13F8-\u13FD\u1401-\u166C\u166F-\u167F\u1681-\u169A\u16A0-\u16EA\u16EE-\u16F8\u1700-\u170C\u170E-\u1714\u1720-\u1734\u1740-\u1753\u1760-\u176C\u176E-\u1770\u1772\u1773\u1780-\u17D3\u17D7\u17DC\u17DD\u17E0-\u17E9\u180B-\u180D\u1810-\u1819\u1820-\u1877\u1880-\u18AA\u18B0-\u18F5\u1900-\u191E\u1920-\u192B\u1930-\u193B\u1946-\u196D\u1970-\u1974\u1980-\u19AB\u19B0-\u19C9\u19D0-\u19D9\u1A00-\u1A1B\u1A20-\u1A5E\u1A60-\u1A7C\u1A7F-\u1A89\u1A90-\u1A99\u1AA7\u1AB0-\u1ABD\u1B00-\u1B4B\u1B50-\u1B59\u1B6B-\u1B73\u1B80-\u1BF3\u1C00-\u1C37\u1C40-\u1C49\u1C4D-\u1C7D\u1C80-\u1C88\u1CD0-\u1CD2\u1CD4-\u1CF6\u1CF8\u1CF9\u1D00-\u1DF5\u1DFB-\u1F15\u1F18-\u1F1D\u1F20-\u1F45\u1F48-\u1F4D\u1F50-\u1F57\u1F59\u1F5B\u1F5D\u1F5F-\u1F7D\u1F80-\u1FB4\u1FB6-\u1FBC\u1FBE\u1FC2-\u1FC4\u1FC6-\u1FCC\u1FD0-\u1FD3\u1FD6-\u1FDB\u1FE0-\u1FEC\u1FF2-\u1FF4\u1FF6-\u1FFC\u200C\u200D\u203F\u2040\u2054\u2071\u207F\u2090-\u209C\u20D0-\u20DC\u20E1\u20E5-\u20F0\u2102\u2107\u210A-\u2113\u2115\u2119-\u211D\u2124\u2126\u2128\u212A-\u212D\u212F-\u2139\u213C-\u213F\u2145-\u2149\u214E\u2160-\u2188\u2C00-\u2C2E\u2C30-\u2C5E\u2C60-\u2CE4\u2CEB-\u2CF3\u2D00-\u2D25\u2D27\u2D2D\u2D30-\u2D67\u2D6F\u2D7F-\u2D96\u2DA0-\u2DA6\u2DA8-\u2DAE\u2DB0-\u2DB6\u2DB8-\u2DBE\u2DC0-\u2DC6\u2DC8-\u2DCE\u2DD0-\u2DD6\u2DD8-\u2DDE\u2DE0-\u2DFF\u2E2F\u3005-\u3007\u3021-\u302F\u3031-\u3035\u3038-\u303C\u3041-\u3096\u3099\u309A\u309D-\u309F\u30A1-\u30FA\u30FC-\u30FF\u3105-\u312D\u3131-\u318E\u31A0-\u31BA\u31F0-\u31FF\u3400-\u4DB5\u4E00-\u9FD5\uA000-\uA48C\uA4D0-\uA4FD\uA500-\uA60C\uA610-\uA62B\uA640-\uA66F\uA674-\uA67D\uA67F-\uA6F1\uA717-\uA71F\uA722-\uA788\uA78B-\uA7AE\uA7B0-\uA7B7\uA7F7-\uA827\uA840-\uA873\uA880-\uA8C5\uA8D0-\uA8D9\uA8E0-\uA8F7\uA8FB\uA8FD\uA900-\uA92D\uA930-\uA953\uA960-\uA97C\uA980-\uA9C0\uA9CF-\uA9D9\uA9E0-\uA9FE\uAA00-\uAA36\uAA40-\uAA4D\uAA50-\uAA59\uAA60-\uAA76\uAA7A-\uAAC2\uAADB-\uAADD\uAAE0-\uAAEF\uAAF2-\uAAF6\uAB01-\uAB06\uAB09-\uAB0E\uAB11-\uAB16\uAB20-\uAB26\uAB28-\uAB2E\uAB30-\uAB5A\uAB5C-\uAB65\uAB70-\uABEA\uABEC\uABED\uABF0-\uABF9\uAC00-\uD7A3\uD7B0-\uD7C6\uD7CB-\uD7FB\uF900-\uFA6D\uFA70-\uFAD9\uFB00-\uFB06\uFB13-\uFB17\uFB1D-\uFB28\uFB2A-\uFB36\uFB38-\uFB3C\uFB3E\uFB40\uFB41\uFB43\uFB44\uFB46-\uFBB1\uFBD3-\uFD3D\uFD50-\uFD8F\uFD92-\uFDC7\uFDF0-\uFDFB\uFE00-\uFE0F\uFE20-\uFE2F\uFE33\uFE34\uFE4D-\uFE4F\uFE70-\uFE74\uFE76-\uFEFC\uFF10-\uFF19\uFF21-\uFF3A\uFF3F\uFF41-\uFF5A\uFF66-\uFFBE\uFFC2-\uFFC7\uFFCA-\uFFCF\uFFD2-\uFFD7\uFFDA-\uFFDC]/
    }, e = {
      // ECMAScript 6/Unicode v9.0.0 NonAsciiIdentifierStart:
      NonAsciiIdentifierStart: /[\xAA\xB5\xBA\xC0-\xD6\xD8-\xF6\xF8-\u02C1\u02C6-\u02D1\u02E0-\u02E4\u02EC\u02EE\u0370-\u0374\u0376\u0377\u037A-\u037D\u037F\u0386\u0388-\u038A\u038C\u038E-\u03A1\u03A3-\u03F5\u03F7-\u0481\u048A-\u052F\u0531-\u0556\u0559\u0561-\u0587\u05D0-\u05EA\u05F0-\u05F2\u0620-\u064A\u066E\u066F\u0671-\u06D3\u06D5\u06E5\u06E6\u06EE\u06EF\u06FA-\u06FC\u06FF\u0710\u0712-\u072F\u074D-\u07A5\u07B1\u07CA-\u07EA\u07F4\u07F5\u07FA\u0800-\u0815\u081A\u0824\u0828\u0840-\u0858\u08A0-\u08B4\u08B6-\u08BD\u0904-\u0939\u093D\u0950\u0958-\u0961\u0971-\u0980\u0985-\u098C\u098F\u0990\u0993-\u09A8\u09AA-\u09B0\u09B2\u09B6-\u09B9\u09BD\u09CE\u09DC\u09DD\u09DF-\u09E1\u09F0\u09F1\u0A05-\u0A0A\u0A0F\u0A10\u0A13-\u0A28\u0A2A-\u0A30\u0A32\u0A33\u0A35\u0A36\u0A38\u0A39\u0A59-\u0A5C\u0A5E\u0A72-\u0A74\u0A85-\u0A8D\u0A8F-\u0A91\u0A93-\u0AA8\u0AAA-\u0AB0\u0AB2\u0AB3\u0AB5-\u0AB9\u0ABD\u0AD0\u0AE0\u0AE1\u0AF9\u0B05-\u0B0C\u0B0F\u0B10\u0B13-\u0B28\u0B2A-\u0B30\u0B32\u0B33\u0B35-\u0B39\u0B3D\u0B5C\u0B5D\u0B5F-\u0B61\u0B71\u0B83\u0B85-\u0B8A\u0B8E-\u0B90\u0B92-\u0B95\u0B99\u0B9A\u0B9C\u0B9E\u0B9F\u0BA3\u0BA4\u0BA8-\u0BAA\u0BAE-\u0BB9\u0BD0\u0C05-\u0C0C\u0C0E-\u0C10\u0C12-\u0C28\u0C2A-\u0C39\u0C3D\u0C58-\u0C5A\u0C60\u0C61\u0C80\u0C85-\u0C8C\u0C8E-\u0C90\u0C92-\u0CA8\u0CAA-\u0CB3\u0CB5-\u0CB9\u0CBD\u0CDE\u0CE0\u0CE1\u0CF1\u0CF2\u0D05-\u0D0C\u0D0E-\u0D10\u0D12-\u0D3A\u0D3D\u0D4E\u0D54-\u0D56\u0D5F-\u0D61\u0D7A-\u0D7F\u0D85-\u0D96\u0D9A-\u0DB1\u0DB3-\u0DBB\u0DBD\u0DC0-\u0DC6\u0E01-\u0E30\u0E32\u0E33\u0E40-\u0E46\u0E81\u0E82\u0E84\u0E87\u0E88\u0E8A\u0E8D\u0E94-\u0E97\u0E99-\u0E9F\u0EA1-\u0EA3\u0EA5\u0EA7\u0EAA\u0EAB\u0EAD-\u0EB0\u0EB2\u0EB3\u0EBD\u0EC0-\u0EC4\u0EC6\u0EDC-\u0EDF\u0F00\u0F40-\u0F47\u0F49-\u0F6C\u0F88-\u0F8C\u1000-\u102A\u103F\u1050-\u1055\u105A-\u105D\u1061\u1065\u1066\u106E-\u1070\u1075-\u1081\u108E\u10A0-\u10C5\u10C7\u10CD\u10D0-\u10FA\u10FC-\u1248\u124A-\u124D\u1250-\u1256\u1258\u125A-\u125D\u1260-\u1288\u128A-\u128D\u1290-\u12B0\u12B2-\u12B5\u12B8-\u12BE\u12C0\u12C2-\u12C5\u12C8-\u12D6\u12D8-\u1310\u1312-\u1315\u1318-\u135A\u1380-\u138F\u13A0-\u13F5\u13F8-\u13FD\u1401-\u166C\u166F-\u167F\u1681-\u169A\u16A0-\u16EA\u16EE-\u16F8\u1700-\u170C\u170E-\u1711\u1720-\u1731\u1740-\u1751\u1760-\u176C\u176E-\u1770\u1780-\u17B3\u17D7\u17DC\u1820-\u1877\u1880-\u18A8\u18AA\u18B0-\u18F5\u1900-\u191E\u1950-\u196D\u1970-\u1974\u1980-\u19AB\u19B0-\u19C9\u1A00-\u1A16\u1A20-\u1A54\u1AA7\u1B05-\u1B33\u1B45-\u1B4B\u1B83-\u1BA0\u1BAE\u1BAF\u1BBA-\u1BE5\u1C00-\u1C23\u1C4D-\u1C4F\u1C5A-\u1C7D\u1C80-\u1C88\u1CE9-\u1CEC\u1CEE-\u1CF1\u1CF5\u1CF6\u1D00-\u1DBF\u1E00-\u1F15\u1F18-\u1F1D\u1F20-\u1F45\u1F48-\u1F4D\u1F50-\u1F57\u1F59\u1F5B\u1F5D\u1F5F-\u1F7D\u1F80-\u1FB4\u1FB6-\u1FBC\u1FBE\u1FC2-\u1FC4\u1FC6-\u1FCC\u1FD0-\u1FD3\u1FD6-\u1FDB\u1FE0-\u1FEC\u1FF2-\u1FF4\u1FF6-\u1FFC\u2071\u207F\u2090-\u209C\u2102\u2107\u210A-\u2113\u2115\u2118-\u211D\u2124\u2126\u2128\u212A-\u2139\u213C-\u213F\u2145-\u2149\u214E\u2160-\u2188\u2C00-\u2C2E\u2C30-\u2C5E\u2C60-\u2CE4\u2CEB-\u2CEE\u2CF2\u2CF3\u2D00-\u2D25\u2D27\u2D2D\u2D30-\u2D67\u2D6F\u2D80-\u2D96\u2DA0-\u2DA6\u2DA8-\u2DAE\u2DB0-\u2DB6\u2DB8-\u2DBE\u2DC0-\u2DC6\u2DC8-\u2DCE\u2DD0-\u2DD6\u2DD8-\u2DDE\u3005-\u3007\u3021-\u3029\u3031-\u3035\u3038-\u303C\u3041-\u3096\u309B-\u309F\u30A1-\u30FA\u30FC-\u30FF\u3105-\u312D\u3131-\u318E\u31A0-\u31BA\u31F0-\u31FF\u3400-\u4DB5\u4E00-\u9FD5\uA000-\uA48C\uA4D0-\uA4FD\uA500-\uA60C\uA610-\uA61F\uA62A\uA62B\uA640-\uA66E\uA67F-\uA69D\uA6A0-\uA6EF\uA717-\uA71F\uA722-\uA788\uA78B-\uA7AE\uA7B0-\uA7B7\uA7F7-\uA801\uA803-\uA805\uA807-\uA80A\uA80C-\uA822\uA840-\uA873\uA882-\uA8B3\uA8F2-\uA8F7\uA8FB\uA8FD\uA90A-\uA925\uA930-\uA946\uA960-\uA97C\uA984-\uA9B2\uA9CF\uA9E0-\uA9E4\uA9E6-\uA9EF\uA9FA-\uA9FE\uAA00-\uAA28\uAA40-\uAA42\uAA44-\uAA4B\uAA60-\uAA76\uAA7A\uAA7E-\uAAAF\uAAB1\uAAB5\uAAB6\uAAB9-\uAABD\uAAC0\uAAC2\uAADB-\uAADD\uAAE0-\uAAEA\uAAF2-\uAAF4\uAB01-\uAB06\uAB09-\uAB0E\uAB11-\uAB16\uAB20-\uAB26\uAB28-\uAB2E\uAB30-\uAB5A\uAB5C-\uAB65\uAB70-\uABE2\uAC00-\uD7A3\uD7B0-\uD7C6\uD7CB-\uD7FB\uF900-\uFA6D\uFA70-\uFAD9\uFB00-\uFB06\uFB13-\uFB17\uFB1D\uFB1F-\uFB28\uFB2A-\uFB36\uFB38-\uFB3C\uFB3E\uFB40\uFB41\uFB43\uFB44\uFB46-\uFBB1\uFBD3-\uFD3D\uFD50-\uFD8F\uFD92-\uFDC7\uFDF0-\uFDFB\uFE70-\uFE74\uFE76-\uFEFC\uFF21-\uFF3A\uFF41-\uFF5A\uFF66-\uFFBE\uFFC2-\uFFC7\uFFCA-\uFFCF\uFFD2-\uFFD7\uFFDA-\uFFDC]|\uD800[\uDC00-\uDC0B\uDC0D-\uDC26\uDC28-\uDC3A\uDC3C\uDC3D\uDC3F-\uDC4D\uDC50-\uDC5D\uDC80-\uDCFA\uDD40-\uDD74\uDE80-\uDE9C\uDEA0-\uDED0\uDF00-\uDF1F\uDF30-\uDF4A\uDF50-\uDF75\uDF80-\uDF9D\uDFA0-\uDFC3\uDFC8-\uDFCF\uDFD1-\uDFD5]|\uD801[\uDC00-\uDC9D\uDCB0-\uDCD3\uDCD8-\uDCFB\uDD00-\uDD27\uDD30-\uDD63\uDE00-\uDF36\uDF40-\uDF55\uDF60-\uDF67]|\uD802[\uDC00-\uDC05\uDC08\uDC0A-\uDC35\uDC37\uDC38\uDC3C\uDC3F-\uDC55\uDC60-\uDC76\uDC80-\uDC9E\uDCE0-\uDCF2\uDCF4\uDCF5\uDD00-\uDD15\uDD20-\uDD39\uDD80-\uDDB7\uDDBE\uDDBF\uDE00\uDE10-\uDE13\uDE15-\uDE17\uDE19-\uDE33\uDE60-\uDE7C\uDE80-\uDE9C\uDEC0-\uDEC7\uDEC9-\uDEE4\uDF00-\uDF35\uDF40-\uDF55\uDF60-\uDF72\uDF80-\uDF91]|\uD803[\uDC00-\uDC48\uDC80-\uDCB2\uDCC0-\uDCF2]|\uD804[\uDC03-\uDC37\uDC83-\uDCAF\uDCD0-\uDCE8\uDD03-\uDD26\uDD50-\uDD72\uDD76\uDD83-\uDDB2\uDDC1-\uDDC4\uDDDA\uDDDC\uDE00-\uDE11\uDE13-\uDE2B\uDE80-\uDE86\uDE88\uDE8A-\uDE8D\uDE8F-\uDE9D\uDE9F-\uDEA8\uDEB0-\uDEDE\uDF05-\uDF0C\uDF0F\uDF10\uDF13-\uDF28\uDF2A-\uDF30\uDF32\uDF33\uDF35-\uDF39\uDF3D\uDF50\uDF5D-\uDF61]|\uD805[\uDC00-\uDC34\uDC47-\uDC4A\uDC80-\uDCAF\uDCC4\uDCC5\uDCC7\uDD80-\uDDAE\uDDD8-\uDDDB\uDE00-\uDE2F\uDE44\uDE80-\uDEAA\uDF00-\uDF19]|\uD806[\uDCA0-\uDCDF\uDCFF\uDEC0-\uDEF8]|\uD807[\uDC00-\uDC08\uDC0A-\uDC2E\uDC40\uDC72-\uDC8F]|\uD808[\uDC00-\uDF99]|\uD809[\uDC00-\uDC6E\uDC80-\uDD43]|[\uD80C\uD81C-\uD820\uD840-\uD868\uD86A-\uD86C\uD86F-\uD872][\uDC00-\uDFFF]|\uD80D[\uDC00-\uDC2E]|\uD811[\uDC00-\uDE46]|\uD81A[\uDC00-\uDE38\uDE40-\uDE5E\uDED0-\uDEED\uDF00-\uDF2F\uDF40-\uDF43\uDF63-\uDF77\uDF7D-\uDF8F]|\uD81B[\uDF00-\uDF44\uDF50\uDF93-\uDF9F\uDFE0]|\uD821[\uDC00-\uDFEC]|\uD822[\uDC00-\uDEF2]|\uD82C[\uDC00\uDC01]|\uD82F[\uDC00-\uDC6A\uDC70-\uDC7C\uDC80-\uDC88\uDC90-\uDC99]|\uD835[\uDC00-\uDC54\uDC56-\uDC9C\uDC9E\uDC9F\uDCA2\uDCA5\uDCA6\uDCA9-\uDCAC\uDCAE-\uDCB9\uDCBB\uDCBD-\uDCC3\uDCC5-\uDD05\uDD07-\uDD0A\uDD0D-\uDD14\uDD16-\uDD1C\uDD1E-\uDD39\uDD3B-\uDD3E\uDD40-\uDD44\uDD46\uDD4A-\uDD50\uDD52-\uDEA5\uDEA8-\uDEC0\uDEC2-\uDEDA\uDEDC-\uDEFA\uDEFC-\uDF14\uDF16-\uDF34\uDF36-\uDF4E\uDF50-\uDF6E\uDF70-\uDF88\uDF8A-\uDFA8\uDFAA-\uDFC2\uDFC4-\uDFCB]|\uD83A[\uDC00-\uDCC4\uDD00-\uDD43]|\uD83B[\uDE00-\uDE03\uDE05-\uDE1F\uDE21\uDE22\uDE24\uDE27\uDE29-\uDE32\uDE34-\uDE37\uDE39\uDE3B\uDE42\uDE47\uDE49\uDE4B\uDE4D-\uDE4F\uDE51\uDE52\uDE54\uDE57\uDE59\uDE5B\uDE5D\uDE5F\uDE61\uDE62\uDE64\uDE67-\uDE6A\uDE6C-\uDE72\uDE74-\uDE77\uDE79-\uDE7C\uDE7E\uDE80-\uDE89\uDE8B-\uDE9B\uDEA1-\uDEA3\uDEA5-\uDEA9\uDEAB-\uDEBB]|\uD869[\uDC00-\uDED6\uDF00-\uDFFF]|\uD86D[\uDC00-\uDF34\uDF40-\uDFFF]|\uD86E[\uDC00-\uDC1D\uDC20-\uDFFF]|\uD873[\uDC00-\uDEA1]|\uD87E[\uDC00-\uDE1D]/,
      // ECMAScript 6/Unicode v9.0.0 NonAsciiIdentifierPart:
      NonAsciiIdentifierPart: /[\xAA\xB5\xB7\xBA\xC0-\xD6\xD8-\xF6\xF8-\u02C1\u02C6-\u02D1\u02E0-\u02E4\u02EC\u02EE\u0300-\u0374\u0376\u0377\u037A-\u037D\u037F\u0386-\u038A\u038C\u038E-\u03A1\u03A3-\u03F5\u03F7-\u0481\u0483-\u0487\u048A-\u052F\u0531-\u0556\u0559\u0561-\u0587\u0591-\u05BD\u05BF\u05C1\u05C2\u05C4\u05C5\u05C7\u05D0-\u05EA\u05F0-\u05F2\u0610-\u061A\u0620-\u0669\u066E-\u06D3\u06D5-\u06DC\u06DF-\u06E8\u06EA-\u06FC\u06FF\u0710-\u074A\u074D-\u07B1\u07C0-\u07F5\u07FA\u0800-\u082D\u0840-\u085B\u08A0-\u08B4\u08B6-\u08BD\u08D4-\u08E1\u08E3-\u0963\u0966-\u096F\u0971-\u0983\u0985-\u098C\u098F\u0990\u0993-\u09A8\u09AA-\u09B0\u09B2\u09B6-\u09B9\u09BC-\u09C4\u09C7\u09C8\u09CB-\u09CE\u09D7\u09DC\u09DD\u09DF-\u09E3\u09E6-\u09F1\u0A01-\u0A03\u0A05-\u0A0A\u0A0F\u0A10\u0A13-\u0A28\u0A2A-\u0A30\u0A32\u0A33\u0A35\u0A36\u0A38\u0A39\u0A3C\u0A3E-\u0A42\u0A47\u0A48\u0A4B-\u0A4D\u0A51\u0A59-\u0A5C\u0A5E\u0A66-\u0A75\u0A81-\u0A83\u0A85-\u0A8D\u0A8F-\u0A91\u0A93-\u0AA8\u0AAA-\u0AB0\u0AB2\u0AB3\u0AB5-\u0AB9\u0ABC-\u0AC5\u0AC7-\u0AC9\u0ACB-\u0ACD\u0AD0\u0AE0-\u0AE3\u0AE6-\u0AEF\u0AF9\u0B01-\u0B03\u0B05-\u0B0C\u0B0F\u0B10\u0B13-\u0B28\u0B2A-\u0B30\u0B32\u0B33\u0B35-\u0B39\u0B3C-\u0B44\u0B47\u0B48\u0B4B-\u0B4D\u0B56\u0B57\u0B5C\u0B5D\u0B5F-\u0B63\u0B66-\u0B6F\u0B71\u0B82\u0B83\u0B85-\u0B8A\u0B8E-\u0B90\u0B92-\u0B95\u0B99\u0B9A\u0B9C\u0B9E\u0B9F\u0BA3\u0BA4\u0BA8-\u0BAA\u0BAE-\u0BB9\u0BBE-\u0BC2\u0BC6-\u0BC8\u0BCA-\u0BCD\u0BD0\u0BD7\u0BE6-\u0BEF\u0C00-\u0C03\u0C05-\u0C0C\u0C0E-\u0C10\u0C12-\u0C28\u0C2A-\u0C39\u0C3D-\u0C44\u0C46-\u0C48\u0C4A-\u0C4D\u0C55\u0C56\u0C58-\u0C5A\u0C60-\u0C63\u0C66-\u0C6F\u0C80-\u0C83\u0C85-\u0C8C\u0C8E-\u0C90\u0C92-\u0CA8\u0CAA-\u0CB3\u0CB5-\u0CB9\u0CBC-\u0CC4\u0CC6-\u0CC8\u0CCA-\u0CCD\u0CD5\u0CD6\u0CDE\u0CE0-\u0CE3\u0CE6-\u0CEF\u0CF1\u0CF2\u0D01-\u0D03\u0D05-\u0D0C\u0D0E-\u0D10\u0D12-\u0D3A\u0D3D-\u0D44\u0D46-\u0D48\u0D4A-\u0D4E\u0D54-\u0D57\u0D5F-\u0D63\u0D66-\u0D6F\u0D7A-\u0D7F\u0D82\u0D83\u0D85-\u0D96\u0D9A-\u0DB1\u0DB3-\u0DBB\u0DBD\u0DC0-\u0DC6\u0DCA\u0DCF-\u0DD4\u0DD6\u0DD8-\u0DDF\u0DE6-\u0DEF\u0DF2\u0DF3\u0E01-\u0E3A\u0E40-\u0E4E\u0E50-\u0E59\u0E81\u0E82\u0E84\u0E87\u0E88\u0E8A\u0E8D\u0E94-\u0E97\u0E99-\u0E9F\u0EA1-\u0EA3\u0EA5\u0EA7\u0EAA\u0EAB\u0EAD-\u0EB9\u0EBB-\u0EBD\u0EC0-\u0EC4\u0EC6\u0EC8-\u0ECD\u0ED0-\u0ED9\u0EDC-\u0EDF\u0F00\u0F18\u0F19\u0F20-\u0F29\u0F35\u0F37\u0F39\u0F3E-\u0F47\u0F49-\u0F6C\u0F71-\u0F84\u0F86-\u0F97\u0F99-\u0FBC\u0FC6\u1000-\u1049\u1050-\u109D\u10A0-\u10C5\u10C7\u10CD\u10D0-\u10FA\u10FC-\u1248\u124A-\u124D\u1250-\u1256\u1258\u125A-\u125D\u1260-\u1288\u128A-\u128D\u1290-\u12B0\u12B2-\u12B5\u12B8-\u12BE\u12C0\u12C2-\u12C5\u12C8-\u12D6\u12D8-\u1310\u1312-\u1315\u1318-\u135A\u135D-\u135F\u1369-\u1371\u1380-\u138F\u13A0-\u13F5\u13F8-\u13FD\u1401-\u166C\u166F-\u167F\u1681-\u169A\u16A0-\u16EA\u16EE-\u16F8\u1700-\u170C\u170E-\u1714\u1720-\u1734\u1740-\u1753\u1760-\u176C\u176E-\u1770\u1772\u1773\u1780-\u17D3\u17D7\u17DC\u17DD\u17E0-\u17E9\u180B-\u180D\u1810-\u1819\u1820-\u1877\u1880-\u18AA\u18B0-\u18F5\u1900-\u191E\u1920-\u192B\u1930-\u193B\u1946-\u196D\u1970-\u1974\u1980-\u19AB\u19B0-\u19C9\u19D0-\u19DA\u1A00-\u1A1B\u1A20-\u1A5E\u1A60-\u1A7C\u1A7F-\u1A89\u1A90-\u1A99\u1AA7\u1AB0-\u1ABD\u1B00-\u1B4B\u1B50-\u1B59\u1B6B-\u1B73\u1B80-\u1BF3\u1C00-\u1C37\u1C40-\u1C49\u1C4D-\u1C7D\u1C80-\u1C88\u1CD0-\u1CD2\u1CD4-\u1CF6\u1CF8\u1CF9\u1D00-\u1DF5\u1DFB-\u1F15\u1F18-\u1F1D\u1F20-\u1F45\u1F48-\u1F4D\u1F50-\u1F57\u1F59\u1F5B\u1F5D\u1F5F-\u1F7D\u1F80-\u1FB4\u1FB6-\u1FBC\u1FBE\u1FC2-\u1FC4\u1FC6-\u1FCC\u1FD0-\u1FD3\u1FD6-\u1FDB\u1FE0-\u1FEC\u1FF2-\u1FF4\u1FF6-\u1FFC\u200C\u200D\u203F\u2040\u2054\u2071\u207F\u2090-\u209C\u20D0-\u20DC\u20E1\u20E5-\u20F0\u2102\u2107\u210A-\u2113\u2115\u2118-\u211D\u2124\u2126\u2128\u212A-\u2139\u213C-\u213F\u2145-\u2149\u214E\u2160-\u2188\u2C00-\u2C2E\u2C30-\u2C5E\u2C60-\u2CE4\u2CEB-\u2CF3\u2D00-\u2D25\u2D27\u2D2D\u2D30-\u2D67\u2D6F\u2D7F-\u2D96\u2DA0-\u2DA6\u2DA8-\u2DAE\u2DB0-\u2DB6\u2DB8-\u2DBE\u2DC0-\u2DC6\u2DC8-\u2DCE\u2DD0-\u2DD6\u2DD8-\u2DDE\u2DE0-\u2DFF\u3005-\u3007\u3021-\u302F\u3031-\u3035\u3038-\u303C\u3041-\u3096\u3099-\u309F\u30A1-\u30FA\u30FC-\u30FF\u3105-\u312D\u3131-\u318E\u31A0-\u31BA\u31F0-\u31FF\u3400-\u4DB5\u4E00-\u9FD5\uA000-\uA48C\uA4D0-\uA4FD\uA500-\uA60C\uA610-\uA62B\uA640-\uA66F\uA674-\uA67D\uA67F-\uA6F1\uA717-\uA71F\uA722-\uA788\uA78B-\uA7AE\uA7B0-\uA7B7\uA7F7-\uA827\uA840-\uA873\uA880-\uA8C5\uA8D0-\uA8D9\uA8E0-\uA8F7\uA8FB\uA8FD\uA900-\uA92D\uA930-\uA953\uA960-\uA97C\uA980-\uA9C0\uA9CF-\uA9D9\uA9E0-\uA9FE\uAA00-\uAA36\uAA40-\uAA4D\uAA50-\uAA59\uAA60-\uAA76\uAA7A-\uAAC2\uAADB-\uAADD\uAAE0-\uAAEF\uAAF2-\uAAF6\uAB01-\uAB06\uAB09-\uAB0E\uAB11-\uAB16\uAB20-\uAB26\uAB28-\uAB2E\uAB30-\uAB5A\uAB5C-\uAB65\uAB70-\uABEA\uABEC\uABED\uABF0-\uABF9\uAC00-\uD7A3\uD7B0-\uD7C6\uD7CB-\uD7FB\uF900-\uFA6D\uFA70-\uFAD9\uFB00-\uFB06\uFB13-\uFB17\uFB1D-\uFB28\uFB2A-\uFB36\uFB38-\uFB3C\uFB3E\uFB40\uFB41\uFB43\uFB44\uFB46-\uFBB1\uFBD3-\uFD3D\uFD50-\uFD8F\uFD92-\uFDC7\uFDF0-\uFDFB\uFE00-\uFE0F\uFE20-\uFE2F\uFE33\uFE34\uFE4D-\uFE4F\uFE70-\uFE74\uFE76-\uFEFC\uFF10-\uFF19\uFF21-\uFF3A\uFF3F\uFF41-\uFF5A\uFF66-\uFFBE\uFFC2-\uFFC7\uFFCA-\uFFCF\uFFD2-\uFFD7\uFFDA-\uFFDC]|\uD800[\uDC00-\uDC0B\uDC0D-\uDC26\uDC28-\uDC3A\uDC3C\uDC3D\uDC3F-\uDC4D\uDC50-\uDC5D\uDC80-\uDCFA\uDD40-\uDD74\uDDFD\uDE80-\uDE9C\uDEA0-\uDED0\uDEE0\uDF00-\uDF1F\uDF30-\uDF4A\uDF50-\uDF7A\uDF80-\uDF9D\uDFA0-\uDFC3\uDFC8-\uDFCF\uDFD1-\uDFD5]|\uD801[\uDC00-\uDC9D\uDCA0-\uDCA9\uDCB0-\uDCD3\uDCD8-\uDCFB\uDD00-\uDD27\uDD30-\uDD63\uDE00-\uDF36\uDF40-\uDF55\uDF60-\uDF67]|\uD802[\uDC00-\uDC05\uDC08\uDC0A-\uDC35\uDC37\uDC38\uDC3C\uDC3F-\uDC55\uDC60-\uDC76\uDC80-\uDC9E\uDCE0-\uDCF2\uDCF4\uDCF5\uDD00-\uDD15\uDD20-\uDD39\uDD80-\uDDB7\uDDBE\uDDBF\uDE00-\uDE03\uDE05\uDE06\uDE0C-\uDE13\uDE15-\uDE17\uDE19-\uDE33\uDE38-\uDE3A\uDE3F\uDE60-\uDE7C\uDE80-\uDE9C\uDEC0-\uDEC7\uDEC9-\uDEE6\uDF00-\uDF35\uDF40-\uDF55\uDF60-\uDF72\uDF80-\uDF91]|\uD803[\uDC00-\uDC48\uDC80-\uDCB2\uDCC0-\uDCF2]|\uD804[\uDC00-\uDC46\uDC66-\uDC6F\uDC7F-\uDCBA\uDCD0-\uDCE8\uDCF0-\uDCF9\uDD00-\uDD34\uDD36-\uDD3F\uDD50-\uDD73\uDD76\uDD80-\uDDC4\uDDCA-\uDDCC\uDDD0-\uDDDA\uDDDC\uDE00-\uDE11\uDE13-\uDE37\uDE3E\uDE80-\uDE86\uDE88\uDE8A-\uDE8D\uDE8F-\uDE9D\uDE9F-\uDEA8\uDEB0-\uDEEA\uDEF0-\uDEF9\uDF00-\uDF03\uDF05-\uDF0C\uDF0F\uDF10\uDF13-\uDF28\uDF2A-\uDF30\uDF32\uDF33\uDF35-\uDF39\uDF3C-\uDF44\uDF47\uDF48\uDF4B-\uDF4D\uDF50\uDF57\uDF5D-\uDF63\uDF66-\uDF6C\uDF70-\uDF74]|\uD805[\uDC00-\uDC4A\uDC50-\uDC59\uDC80-\uDCC5\uDCC7\uDCD0-\uDCD9\uDD80-\uDDB5\uDDB8-\uDDC0\uDDD8-\uDDDD\uDE00-\uDE40\uDE44\uDE50-\uDE59\uDE80-\uDEB7\uDEC0-\uDEC9\uDF00-\uDF19\uDF1D-\uDF2B\uDF30-\uDF39]|\uD806[\uDCA0-\uDCE9\uDCFF\uDEC0-\uDEF8]|\uD807[\uDC00-\uDC08\uDC0A-\uDC36\uDC38-\uDC40\uDC50-\uDC59\uDC72-\uDC8F\uDC92-\uDCA7\uDCA9-\uDCB6]|\uD808[\uDC00-\uDF99]|\uD809[\uDC00-\uDC6E\uDC80-\uDD43]|[\uD80C\uD81C-\uD820\uD840-\uD868\uD86A-\uD86C\uD86F-\uD872][\uDC00-\uDFFF]|\uD80D[\uDC00-\uDC2E]|\uD811[\uDC00-\uDE46]|\uD81A[\uDC00-\uDE38\uDE40-\uDE5E\uDE60-\uDE69\uDED0-\uDEED\uDEF0-\uDEF4\uDF00-\uDF36\uDF40-\uDF43\uDF50-\uDF59\uDF63-\uDF77\uDF7D-\uDF8F]|\uD81B[\uDF00-\uDF44\uDF50-\uDF7E\uDF8F-\uDF9F\uDFE0]|\uD821[\uDC00-\uDFEC]|\uD822[\uDC00-\uDEF2]|\uD82C[\uDC00\uDC01]|\uD82F[\uDC00-\uDC6A\uDC70-\uDC7C\uDC80-\uDC88\uDC90-\uDC99\uDC9D\uDC9E]|\uD834[\uDD65-\uDD69\uDD6D-\uDD72\uDD7B-\uDD82\uDD85-\uDD8B\uDDAA-\uDDAD\uDE42-\uDE44]|\uD835[\uDC00-\uDC54\uDC56-\uDC9C\uDC9E\uDC9F\uDCA2\uDCA5\uDCA6\uDCA9-\uDCAC\uDCAE-\uDCB9\uDCBB\uDCBD-\uDCC3\uDCC5-\uDD05\uDD07-\uDD0A\uDD0D-\uDD14\uDD16-\uDD1C\uDD1E-\uDD39\uDD3B-\uDD3E\uDD40-\uDD44\uDD46\uDD4A-\uDD50\uDD52-\uDEA5\uDEA8-\uDEC0\uDEC2-\uDEDA\uDEDC-\uDEFA\uDEFC-\uDF14\uDF16-\uDF34\uDF36-\uDF4E\uDF50-\uDF6E\uDF70-\uDF88\uDF8A-\uDFA8\uDFAA-\uDFC2\uDFC4-\uDFCB\uDFCE-\uDFFF]|\uD836[\uDE00-\uDE36\uDE3B-\uDE6C\uDE75\uDE84\uDE9B-\uDE9F\uDEA1-\uDEAF]|\uD838[\uDC00-\uDC06\uDC08-\uDC18\uDC1B-\uDC21\uDC23\uDC24\uDC26-\uDC2A]|\uD83A[\uDC00-\uDCC4\uDCD0-\uDCD6\uDD00-\uDD4A\uDD50-\uDD59]|\uD83B[\uDE00-\uDE03\uDE05-\uDE1F\uDE21\uDE22\uDE24\uDE27\uDE29-\uDE32\uDE34-\uDE37\uDE39\uDE3B\uDE42\uDE47\uDE49\uDE4B\uDE4D-\uDE4F\uDE51\uDE52\uDE54\uDE57\uDE59\uDE5B\uDE5D\uDE5F\uDE61\uDE62\uDE64\uDE67-\uDE6A\uDE6C-\uDE72\uDE74-\uDE77\uDE79-\uDE7C\uDE7E\uDE80-\uDE89\uDE8B-\uDE9B\uDEA1-\uDEA3\uDEA5-\uDEA9\uDEAB-\uDEBB]|\uD869[\uDC00-\uDED6\uDF00-\uDFFF]|\uD86D[\uDC00-\uDF34\uDF40-\uDFFF]|\uD86E[\uDC00-\uDC1D\uDC20-\uDFFF]|\uD873[\uDC00-\uDEA1]|\uD87E[\uDC00-\uDE1D]|\uDB40[\uDD00-\uDDEF]/
    };
    function u(v) {
      return 48 <= v && v <= 57;
    }
    function o(v) {
      return 48 <= v && v <= 57 || // 0..9
      97 <= v && v <= 102 || // a..f
      65 <= v && v <= 70;
    }
    function a(v) {
      return v >= 48 && v <= 55;
    }
    n = [
      5760,
      8192,
      8193,
      8194,
      8195,
      8196,
      8197,
      8198,
      8199,
      8200,
      8201,
      8202,
      8239,
      8287,
      12288,
      65279
    ];
    function c(v) {
      return v === 32 || v === 9 || v === 11 || v === 12 || v === 160 || v >= 5760 && n.indexOf(v) >= 0;
    }
    function l(v) {
      return v === 10 || v === 13 || v === 8232 || v === 8233;
    }
    function p(v) {
      if (v <= 65535)
        return String.fromCharCode(v);
      var k = String.fromCharCode(Math.floor((v - 65536) / 1024) + 55296), G = String.fromCharCode((v - 65536) % 1024 + 56320);
      return k + G;
    }
    for (r = new Array(128), i = 0; i < 128; ++i)
      r[i] = i >= 97 && i <= 122 || // a..z
      i >= 65 && i <= 90 || // A..Z
      i === 36 || i === 95;
    for (s = new Array(128), i = 0; i < 128; ++i)
      s[i] = i >= 97 && i <= 122 || // a..z
      i >= 65 && i <= 90 || // A..Z
      i >= 48 && i <= 57 || // 0..9
      i === 36 || i === 95;
    function d(v) {
      return v < 128 ? r[v] : t.NonAsciiIdentifierStart.test(p(v));
    }
    function g(v) {
      return v < 128 ? s[v] : t.NonAsciiIdentifierPart.test(p(v));
    }
    function C(v) {
      return v < 128 ? r[v] : e.NonAsciiIdentifierStart.test(p(v));
    }
    function A(v) {
      return v < 128 ? s[v] : e.NonAsciiIdentifierPart.test(p(v));
    }
    du.exports = {
      isDecimalDigit: u,
      isHexDigit: o,
      isOctalDigit: a,
      isWhiteSpace: c,
      isLineTerminator: l,
      isIdentifierStartES5: d,
      isIdentifierPartES5: g,
      isIdentifierStartES6: C,
      isIdentifierPartES6: A
    };
  }()), du.exports;
}
var mu = { exports: {} }, Nc;
function GE() {
  return Nc || (Nc = 1, function() {
    var e = KM();
    function t(d) {
      switch (d) {
        case "implements":
        case "interface":
        case "package":
        case "private":
        case "protected":
        case "public":
        case "static":
        case "let":
          return !0;
        default:
          return !1;
      }
    }
    function n(d, g) {
      return !g && d === "yield" ? !1 : r(d, g);
    }
    function r(d, g) {
      if (g && t(d))
        return !0;
      switch (d.length) {
        case 2:
          return d === "if" || d === "in" || d === "do";
        case 3:
          return d === "var" || d === "for" || d === "new" || d === "try";
        case 4:
          return d === "this" || d === "else" || d === "case" || d === "void" || d === "with" || d === "enum";
        case 5:
          return d === "while" || d === "break" || d === "catch" || d === "throw" || d === "const" || d === "yield" || d === "class" || d === "super";
        case 6:
          return d === "return" || d === "typeof" || d === "delete" || d === "switch" || d === "export" || d === "import";
        case 7:
          return d === "default" || d === "finally" || d === "extends";
        case 8:
          return d === "function" || d === "continue" || d === "debugger";
        case 10:
          return d === "instanceof";
        default:
          return !1;
      }
    }
    function s(d, g) {
      return d === "null" || d === "true" || d === "false" || n(d, g);
    }
    function i(d, g) {
      return d === "null" || d === "true" || d === "false" || r(d, g);
    }
    function u(d) {
      return d === "eval" || d === "arguments";
    }
    function o(d) {
      var g, C, A;
      if (d.length === 0 || (A = d.charCodeAt(0), !e.isIdentifierStartES5(A)))
        return !1;
      for (g = 1, C = d.length; g < C; ++g)
        if (A = d.charCodeAt(g), !e.isIdentifierPartES5(A))
          return !1;
      return !0;
    }
    function a(d, g) {
      return (d - 55296) * 1024 + (g - 56320) + 65536;
    }
    function c(d) {
      var g, C, A, v, k;
      if (d.length === 0)
        return !1;
      for (k = e.isIdentifierStartES6, g = 0, C = d.length; g < C; ++g) {
        if (A = d.charCodeAt(g), 55296 <= A && A <= 56319) {
          if (++g, g >= C || (v = d.charCodeAt(g), !(56320 <= v && v <= 57343)))
            return !1;
          A = a(A, v);
        }
        if (!k(A))
          return !1;
        k = e.isIdentifierPartES6;
      }
      return !0;
    }
    function l(d, g) {
      return o(d) && !s(d, g);
    }
    function p(d, g) {
      return c(d) && !i(d, g);
    }
    mu.exports = {
      isKeywordES5: n,
      isKeywordES6: r,
      isReservedWordES5: s,
      isReservedWordES6: i,
      isRestrictedWord: u,
      isIdentifierNameES5: o,
      isIdentifierNameES6: c,
      isIdentifierES5: l,
      isIdentifierES6: p
    };
  }()), mu.exports;
}
var Ic;
function kE() {
  return Ic || (Ic = 1, function() {
    es.ast = BE(), es.code = KM(), es.keyword = GE();
  }()), es;
}
var ts = {}, gu = {}, Us = {}, Js = {}, Wc;
function _E() {
  if (Wc) return Js;
  Wc = 1;
  var e = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/".split("");
  return Js.encode = function(t) {
    if (0 <= t && t < e.length)
      return e[t];
    throw new TypeError("Must be between 0 and 63: " + t);
  }, Js.decode = function(t) {
    var n = 65, r = 90, s = 97, i = 122, u = 48, o = 57, a = 43, c = 47, l = 26, p = 52;
    return n <= t && t <= r ? t - n : s <= t && t <= i ? t - s + l : u <= t && t <= o ? t - u + p : t == a ? 62 : t == c ? 63 : -1;
  }, Js;
}
var zc;
function YM() {
  if (zc) return Us;
  zc = 1;
  var e = _E(), t = 5, n = 1 << t, r = n - 1, s = n;
  function i(o) {
    return o < 0 ? (-o << 1) + 1 : (o << 1) + 0;
  }
  function u(o) {
    var a = (o & 1) === 1, c = o >> 1;
    return a ? -c : c;
  }
  return Us.encode = function(a) {
    var c = "", l, p = i(a);
    do
      l = p & r, p >>>= t, p > 0 && (l |= s), c += e.encode(l);
    while (p > 0);
    return c;
  }, Us.decode = function(a, c, l) {
    var p = a.length, d = 0, g = 0, C, A;
    do {
      if (c >= p)
        throw new Error("Expected more digits in base 64 VLQ value.");
      if (A = e.decode(a.charCodeAt(c++)), A === -1)
        throw new Error("Invalid base64 digit: " + a.charAt(c - 1));
      C = !!(A & s), A &= r, d = d + (A << g), g += t;
    } while (C);
    l.value = u(d), l.rest = c;
  }, Us;
}
var yu = {}, Hc;
function Gs() {
  return Hc || (Hc = 1, function(e) {
    function t(w, F, B) {
      if (F in w)
        return w[F];
      if (arguments.length === 3)
        return B;
      throw new Error('"' + F + '" is a required argument.');
    }
    e.getArg = t;
    var n = /^(?:([\w+\-.]+):)?\/\/(?:(\w+:\w+)@)?([\w.-]*)(?::(\d+))?(.*)$/, r = /^data:.+\,.+$/;
    function s(w) {
      var F = w.match(n);
      return F ? {
        scheme: F[1],
        auth: F[2],
        host: F[3],
        port: F[4],
        path: F[5]
      } : null;
    }
    e.urlParse = s;
    function i(w) {
      var F = "";
      return w.scheme && (F += w.scheme + ":"), F += "//", w.auth && (F += w.auth + "@"), w.host && (F += w.host), w.port && (F += ":" + w.port), w.path && (F += w.path), F;
    }
    e.urlGenerate = i;
    function u(w) {
      var F = w, B = s(w);
      if (B) {
        if (!B.path)
          return w;
        F = B.path;
      }
      for (var _ = e.isAbsolute(F), X = F.split(/\/+/), Y, Z = 0, J = X.length - 1; J >= 0; J--)
        Y = X[J], Y === "." ? X.splice(J, 1) : Y === ".." ? Z++ : Z > 0 && (Y === "" ? (X.splice(J + 1, Z), Z = 0) : (X.splice(J, 2), Z--));
      return F = X.join("/"), F === "" && (F = _ ? "/" : "."), B ? (B.path = F, i(B)) : F;
    }
    e.normalize = u;
    function o(w, F) {
      w === "" && (w = "."), F === "" && (F = ".");
      var B = s(F), _ = s(w);
      if (_ && (w = _.path || "/"), B && !B.scheme)
        return _ && (B.scheme = _.scheme), i(B);
      if (B || F.match(r))
        return F;
      if (_ && !_.host && !_.path)
        return _.host = F, i(_);
      var X = F.charAt(0) === "/" ? F : u(w.replace(/\/+$/, "") + "/" + F);
      return _ ? (_.path = X, i(_)) : X;
    }
    e.join = o, e.isAbsolute = function(w) {
      return w.charAt(0) === "/" || n.test(w);
    };
    function a(w, F) {
      w === "" && (w = "."), w = w.replace(/\/$/, "");
      for (var B = 0; F.indexOf(w + "/") !== 0; ) {
        var _ = w.lastIndexOf("/");
        if (_ < 0 || (w = w.slice(0, _), w.match(/^([^\/]+:\/)?\/*$/)))
          return F;
        ++B;
      }
      return Array(B + 1).join("../") + F.substr(w.length + 1);
    }
    e.relative = a;
    var c = function() {
      var w = /* @__PURE__ */ Object.create(null);
      return !("__proto__" in w);
    }();
    function l(w) {
      return w;
    }
    function p(w) {
      return g(w) ? "$" + w : w;
    }
    e.toSetString = c ? l : p;
    function d(w) {
      return g(w) ? w.slice(1) : w;
    }
    e.fromSetString = c ? l : d;
    function g(w) {
      if (!w)
        return !1;
      var F = w.length;
      if (F < 9 || w.charCodeAt(F - 1) !== 95 || w.charCodeAt(F - 2) !== 95 || w.charCodeAt(F - 3) !== 111 || w.charCodeAt(F - 4) !== 116 || w.charCodeAt(F - 5) !== 111 || w.charCodeAt(F - 6) !== 114 || w.charCodeAt(F - 7) !== 112 || w.charCodeAt(F - 8) !== 95 || w.charCodeAt(F - 9) !== 95)
        return !1;
      for (var B = F - 10; B >= 0; B--)
        if (w.charCodeAt(B) !== 36)
          return !1;
      return !0;
    }
    function C(w, F, B) {
      var _ = v(w.source, F.source);
      return _ !== 0 || (_ = w.originalLine - F.originalLine, _ !== 0) || (_ = w.originalColumn - F.originalColumn, _ !== 0 || B) || (_ = w.generatedColumn - F.generatedColumn, _ !== 0) || (_ = w.generatedLine - F.generatedLine, _ !== 0) ? _ : v(w.name, F.name);
    }
    e.compareByOriginalPositions = C;
    function A(w, F, B) {
      var _ = w.generatedLine - F.generatedLine;
      return _ !== 0 || (_ = w.generatedColumn - F.generatedColumn, _ !== 0 || B) || (_ = v(w.source, F.source), _ !== 0) || (_ = w.originalLine - F.originalLine, _ !== 0) || (_ = w.originalColumn - F.originalColumn, _ !== 0) ? _ : v(w.name, F.name);
    }
    e.compareByGeneratedPositionsDeflated = A;
    function v(w, F) {
      return w === F ? 0 : w === null ? 1 : F === null ? -1 : w > F ? 1 : -1;
    }
    function k(w, F) {
      var B = w.generatedLine - F.generatedLine;
      return B !== 0 || (B = w.generatedColumn - F.generatedColumn, B !== 0) || (B = v(w.source, F.source), B !== 0) || (B = w.originalLine - F.originalLine, B !== 0) || (B = w.originalColumn - F.originalColumn, B !== 0) ? B : v(w.name, F.name);
    }
    e.compareByGeneratedPositionsInflated = k;
    function G(w) {
      return JSON.parse(w.replace(/^\)]}'[^\n]*\n/, ""));
    }
    e.parseSourceMapInput = G;
    function R(w, F, B) {
      if (F = F || "", w && (w[w.length - 1] !== "/" && F[0] !== "/" && (w += "/"), F = w + F), B) {
        var _ = s(B);
        if (!_)
          throw new Error("sourceMapURL could not be parsed");
        if (_.path) {
          var X = _.path.lastIndexOf("/");
          X >= 0 && (_.path = _.path.substring(0, X + 1));
        }
        F = o(i(_), F);
      }
      return u(F);
    }
    e.computeSourceURL = R;
  }(yu)), yu;
}
var bu = {}, Kc;
function OM() {
  if (Kc) return bu;
  Kc = 1;
  var e = Gs(), t = Object.prototype.hasOwnProperty, n = typeof Map < "u";
  function r() {
    this._array = [], this._set = n ? /* @__PURE__ */ new Map() : /* @__PURE__ */ Object.create(null);
  }
  return r.fromArray = function(i, u) {
    for (var o = new r(), a = 0, c = i.length; a < c; a++)
      o.add(i[a], u);
    return o;
  }, r.prototype.size = function() {
    return n ? this._set.size : Object.getOwnPropertyNames(this._set).length;
  }, r.prototype.add = function(i, u) {
    var o = n ? i : e.toSetString(i), a = n ? this.has(i) : t.call(this._set, o), c = this._array.length;
    (!a || u) && this._array.push(i), a || (n ? this._set.set(i, c) : this._set[o] = c);
  }, r.prototype.has = function(i) {
    if (n)
      return this._set.has(i);
    var u = e.toSetString(i);
    return t.call(this._set, u);
  }, r.prototype.indexOf = function(i) {
    if (n) {
      var u = this._set.get(i);
      if (u >= 0)
        return u;
    } else {
      var o = e.toSetString(i);
      if (t.call(this._set, o))
        return this._set[o];
    }
    throw new Error('"' + i + '" is not in the set.');
  }, r.prototype.at = function(i) {
    if (i >= 0 && i < this._array.length)
      return this._array[i];
    throw new Error("No element indexed by " + i);
  }, r.prototype.toArray = function() {
    return this._array.slice();
  }, bu.ArraySet = r, bu;
}
var Mu = {}, Yc;
function XE() {
  if (Yc) return Mu;
  Yc = 1;
  var e = Gs();
  function t(r, s) {
    var i = r.generatedLine, u = s.generatedLine, o = r.generatedColumn, a = s.generatedColumn;
    return u > i || u == i && a >= o || e.compareByGeneratedPositionsInflated(r, s) <= 0;
  }
  function n() {
    this._array = [], this._sorted = !0, this._last = { generatedLine: -1, generatedColumn: 0 };
  }
  return n.prototype.unsortedForEach = function(s, i) {
    this._array.forEach(s, i);
  }, n.prototype.add = function(s) {
    t(this._last, s) ? (this._last = s, this._array.push(s)) : (this._sorted = !1, this._array.push(s));
  }, n.prototype.toArray = function() {
    return this._sorted || (this._array.sort(e.compareByGeneratedPositionsInflated), this._sorted = !0), this._array;
  }, Mu.MappingList = n, Mu;
}
var Oc;
function jM() {
  if (Oc) return gu;
  Oc = 1;
  var e = YM(), t = Gs(), n = OM().ArraySet, r = XE().MappingList;
  function s(i) {
    i || (i = {}), this._file = t.getArg(i, "file", null), this._sourceRoot = t.getArg(i, "sourceRoot", null), this._skipValidation = t.getArg(i, "skipValidation", !1), this._sources = new n(), this._names = new n(), this._mappings = new r(), this._sourcesContents = null;
  }
  return s.prototype._version = 3, s.fromSourceMap = function(u) {
    var o = u.sourceRoot, a = new s({
      file: u.file,
      sourceRoot: o
    });
    return u.eachMapping(function(c) {
      var l = {
        generated: {
          line: c.generatedLine,
          column: c.generatedColumn
        }
      };
      c.source != null && (l.source = c.source, o != null && (l.source = t.relative(o, l.source)), l.original = {
        line: c.originalLine,
        column: c.originalColumn
      }, c.name != null && (l.name = c.name)), a.addMapping(l);
    }), u.sources.forEach(function(c) {
      var l = c;
      o !== null && (l = t.relative(o, c)), a._sources.has(l) || a._sources.add(l);
      var p = u.sourceContentFor(c);
      p != null && a.setSourceContent(c, p);
    }), a;
  }, s.prototype.addMapping = function(u) {
    var o = t.getArg(u, "generated"), a = t.getArg(u, "original", null), c = t.getArg(u, "source", null), l = t.getArg(u, "name", null);
    this._skipValidation || this._validateMapping(o, a, c, l), c != null && (c = String(c), this._sources.has(c) || this._sources.add(c)), l != null && (l = String(l), this._names.has(l) || this._names.add(l)), this._mappings.add({
      generatedLine: o.line,
      generatedColumn: o.column,
      originalLine: a != null && a.line,
      originalColumn: a != null && a.column,
      source: c,
      name: l
    });
  }, s.prototype.setSourceContent = function(u, o) {
    var a = u;
    this._sourceRoot != null && (a = t.relative(this._sourceRoot, a)), o != null ? (this._sourcesContents || (this._sourcesContents = /* @__PURE__ */ Object.create(null)), this._sourcesContents[t.toSetString(a)] = o) : this._sourcesContents && (delete this._sourcesContents[t.toSetString(a)], Object.keys(this._sourcesContents).length === 0 && (this._sourcesContents = null));
  }, s.prototype.applySourceMap = function(u, o, a) {
    var c = o;
    if (o == null) {
      if (u.file == null)
        throw new Error(
          `SourceMapGenerator.prototype.applySourceMap requires either an explicit source file, or the source map's "file" property. Both were omitted.`
        );
      c = u.file;
    }
    var l = this._sourceRoot;
    l != null && (c = t.relative(l, c));
    var p = new n(), d = new n();
    this._mappings.unsortedForEach(function(g) {
      if (g.source === c && g.originalLine != null) {
        var C = u.originalPositionFor({
          line: g.originalLine,
          column: g.originalColumn
        });
        C.source != null && (g.source = C.source, a != null && (g.source = t.join(a, g.source)), l != null && (g.source = t.relative(l, g.source)), g.originalLine = C.line, g.originalColumn = C.column, C.name != null && (g.name = C.name));
      }
      var A = g.source;
      A != null && !p.has(A) && p.add(A);
      var v = g.name;
      v != null && !d.has(v) && d.add(v);
    }, this), this._sources = p, this._names = d, u.sources.forEach(function(g) {
      var C = u.sourceContentFor(g);
      C != null && (a != null && (g = t.join(a, g)), l != null && (g = t.relative(l, g)), this.setSourceContent(g, C));
    }, this);
  }, s.prototype._validateMapping = function(u, o, a, c) {
    if (o && typeof o.line != "number" && typeof o.column != "number")
      throw new Error(
        "original.line and original.column are not numbers -- you probably meant to omit the original mapping entirely and only map the generated position. If so, pass null for the original mapping instead of an object with empty or null values."
      );
    if (!(u && "line" in u && "column" in u && u.line > 0 && u.column >= 0 && !o && !a && !c)) {
      if (u && "line" in u && "column" in u && o && "line" in o && "column" in o && u.line > 0 && u.column >= 0 && o.line > 0 && o.column >= 0 && a)
        return;
      throw new Error("Invalid mapping: " + JSON.stringify({
        generated: u,
        source: a,
        original: o,
        name: c
      }));
    }
  }, s.prototype._serializeMappings = function() {
    for (var u = 0, o = 1, a = 0, c = 0, l = 0, p = 0, d = "", g, C, A, v, k = this._mappings.toArray(), G = 0, R = k.length; G < R; G++) {
      if (C = k[G], g = "", C.generatedLine !== o)
        for (u = 0; C.generatedLine !== o; )
          g += ";", o++;
      else if (G > 0) {
        if (!t.compareByGeneratedPositionsInflated(C, k[G - 1]))
          continue;
        g += ",";
      }
      g += e.encode(C.generatedColumn - u), u = C.generatedColumn, C.source != null && (v = this._sources.indexOf(C.source), g += e.encode(v - p), p = v, g += e.encode(C.originalLine - 1 - c), c = C.originalLine - 1, g += e.encode(C.originalColumn - a), a = C.originalColumn, C.name != null && (A = this._names.indexOf(C.name), g += e.encode(A - l), l = A)), d += g;
    }
    return d;
  }, s.prototype._generateSourcesContent = function(u, o) {
    return u.map(function(a) {
      if (!this._sourcesContents)
        return null;
      o != null && (a = t.relative(o, a));
      var c = t.toSetString(a);
      return Object.prototype.hasOwnProperty.call(this._sourcesContents, c) ? this._sourcesContents[c] : null;
    }, this);
  }, s.prototype.toJSON = function() {
    var u = {
      version: this._version,
      sources: this._sources.toArray(),
      names: this._names.toArray(),
      mappings: this._serializeMappings()
    };
    return this._file != null && (u.file = this._file), this._sourceRoot != null && (u.sourceRoot = this._sourceRoot), this._sourcesContents && (u.sourcesContent = this._generateSourcesContent(u.sources, u.sourceRoot)), u;
  }, s.prototype.toString = function() {
    return JSON.stringify(this.toJSON());
  }, gu.SourceMapGenerator = s, gu;
}
var ns = {}, Cu = {}, jc;
function LE() {
  return jc || (jc = 1, function(e) {
    e.GREATEST_LOWER_BOUND = 1, e.LEAST_UPPER_BOUND = 2;
    function t(n, r, s, i, u, o) {
      var a = Math.floor((r - n) / 2) + n, c = u(s, i[a], !0);
      return c === 0 ? a : c > 0 ? r - a > 1 ? t(a, r, s, i, u, o) : o == e.LEAST_UPPER_BOUND ? r < i.length ? r : -1 : a : a - n > 1 ? t(n, a, s, i, u, o) : o == e.LEAST_UPPER_BOUND ? a : n < 0 ? -1 : n;
    }
    e.search = function(r, s, i, u) {
      if (s.length === 0)
        return -1;
      var o = t(
        -1,
        s.length,
        r,
        s,
        i,
        u || e.GREATEST_LOWER_BOUND
      );
      if (o < 0)
        return -1;
      for (; o - 1 >= 0 && i(s[o], s[o - 1], !0) === 0; )
        --o;
      return o;
    };
  }(Cu)), Cu;
}
var Au = {}, Uc;
function VE() {
  if (Uc) return Au;
  Uc = 1;
  function e(r, s, i) {
    var u = r[s];
    r[s] = r[i], r[i] = u;
  }
  function t(r, s) {
    return Math.round(r + Math.random() * (s - r));
  }
  function n(r, s, i, u) {
    if (i < u) {
      var o = t(i, u), a = i - 1;
      e(r, o, u);
      for (var c = r[u], l = i; l < u; l++)
        s(r[l], c) <= 0 && (a += 1, e(r, a, l));
      e(r, a + 1, l);
      var p = a + 1;
      n(r, s, i, p - 1), n(r, s, p + 1, u);
    }
  }
  return Au.quickSort = function(r, s) {
    n(r, s, 0, r.length - 1);
  }, Au;
}
var Jc;
function ZE() {
  if (Jc) return ns;
  Jc = 1;
  var e = Gs(), t = LE(), n = OM().ArraySet, r = YM(), s = VE().quickSort;
  function i(c, l) {
    var p = c;
    return typeof c == "string" && (p = e.parseSourceMapInput(c)), p.sections != null ? new a(p, l) : new u(p, l);
  }
  i.fromSourceMap = function(c, l) {
    return u.fromSourceMap(c, l);
  }, i.prototype._version = 3, i.prototype.__generatedMappings = null, Object.defineProperty(i.prototype, "_generatedMappings", {
    configurable: !0,
    enumerable: !0,
    get: function() {
      return this.__generatedMappings || this._parseMappings(this._mappings, this.sourceRoot), this.__generatedMappings;
    }
  }), i.prototype.__originalMappings = null, Object.defineProperty(i.prototype, "_originalMappings", {
    configurable: !0,
    enumerable: !0,
    get: function() {
      return this.__originalMappings || this._parseMappings(this._mappings, this.sourceRoot), this.__originalMappings;
    }
  }), i.prototype._charIsMappingSeparator = function(l, p) {
    var d = l.charAt(p);
    return d === ";" || d === ",";
  }, i.prototype._parseMappings = function(l, p) {
    throw new Error("Subclasses must implement _parseMappings");
  }, i.GENERATED_ORDER = 1, i.ORIGINAL_ORDER = 2, i.GREATEST_LOWER_BOUND = 1, i.LEAST_UPPER_BOUND = 2, i.prototype.eachMapping = function(l, p, d) {
    var g = p || null, C = d || i.GENERATED_ORDER, A;
    switch (C) {
      case i.GENERATED_ORDER:
        A = this._generatedMappings;
        break;
      case i.ORIGINAL_ORDER:
        A = this._originalMappings;
        break;
      default:
        throw new Error("Unknown order of iteration.");
    }
    var v = this.sourceRoot;
    A.map(function(k) {
      var G = k.source === null ? null : this._sources.at(k.source);
      return G = e.computeSourceURL(v, G, this._sourceMapURL), {
        source: G,
        generatedLine: k.generatedLine,
        generatedColumn: k.generatedColumn,
        originalLine: k.originalLine,
        originalColumn: k.originalColumn,
        name: k.name === null ? null : this._names.at(k.name)
      };
    }, this).forEach(l, g);
  }, i.prototype.allGeneratedPositionsFor = function(l) {
    var p = e.getArg(l, "line"), d = {
      source: e.getArg(l, "source"),
      originalLine: p,
      originalColumn: e.getArg(l, "column", 0)
    };
    if (d.source = this._findSourceIndex(d.source), d.source < 0)
      return [];
    var g = [], C = this._findMapping(
      d,
      this._originalMappings,
      "originalLine",
      "originalColumn",
      e.compareByOriginalPositions,
      t.LEAST_UPPER_BOUND
    );
    if (C >= 0) {
      var A = this._originalMappings[C];
      if (l.column === void 0)
        for (var v = A.originalLine; A && A.originalLine === v; )
          g.push({
            line: e.getArg(A, "generatedLine", null),
            column: e.getArg(A, "generatedColumn", null),
            lastColumn: e.getArg(A, "lastGeneratedColumn", null)
          }), A = this._originalMappings[++C];
      else
        for (var k = A.originalColumn; A && A.originalLine === p && A.originalColumn == k; )
          g.push({
            line: e.getArg(A, "generatedLine", null),
            column: e.getArg(A, "generatedColumn", null),
            lastColumn: e.getArg(A, "lastGeneratedColumn", null)
          }), A = this._originalMappings[++C];
    }
    return g;
  }, ns.SourceMapConsumer = i;
  function u(c, l) {
    var p = c;
    typeof c == "string" && (p = e.parseSourceMapInput(c));
    var d = e.getArg(p, "version"), g = e.getArg(p, "sources"), C = e.getArg(p, "names", []), A = e.getArg(p, "sourceRoot", null), v = e.getArg(p, "sourcesContent", null), k = e.getArg(p, "mappings"), G = e.getArg(p, "file", null);
    if (d != this._version)
      throw new Error("Unsupported version: " + d);
    A && (A = e.normalize(A)), g = g.map(String).map(e.normalize).map(function(R) {
      return A && e.isAbsolute(A) && e.isAbsolute(R) ? e.relative(A, R) : R;
    }), this._names = n.fromArray(C.map(String), !0), this._sources = n.fromArray(g, !0), this._absoluteSources = this._sources.toArray().map(function(R) {
      return e.computeSourceURL(A, R, l);
    }), this.sourceRoot = A, this.sourcesContent = v, this._mappings = k, this._sourceMapURL = l, this.file = G;
  }
  u.prototype = Object.create(i.prototype), u.prototype.consumer = i, u.prototype._findSourceIndex = function(c) {
    var l = c;
    if (this.sourceRoot != null && (l = e.relative(this.sourceRoot, l)), this._sources.has(l))
      return this._sources.indexOf(l);
    var p;
    for (p = 0; p < this._absoluteSources.length; ++p)
      if (this._absoluteSources[p] == c)
        return p;
    return -1;
  }, u.fromSourceMap = function(l, p) {
    var d = Object.create(u.prototype), g = d._names = n.fromArray(l._names.toArray(), !0), C = d._sources = n.fromArray(l._sources.toArray(), !0);
    d.sourceRoot = l._sourceRoot, d.sourcesContent = l._generateSourcesContent(
      d._sources.toArray(),
      d.sourceRoot
    ), d.file = l._file, d._sourceMapURL = p, d._absoluteSources = d._sources.toArray().map(function(B) {
      return e.computeSourceURL(d.sourceRoot, B, p);
    });
    for (var A = l._mappings.toArray().slice(), v = d.__generatedMappings = [], k = d.__originalMappings = [], G = 0, R = A.length; G < R; G++) {
      var w = A[G], F = new o();
      F.generatedLine = w.generatedLine, F.generatedColumn = w.generatedColumn, w.source && (F.source = C.indexOf(w.source), F.originalLine = w.originalLine, F.originalColumn = w.originalColumn, w.name && (F.name = g.indexOf(w.name)), k.push(F)), v.push(F);
    }
    return s(d.__originalMappings, e.compareByOriginalPositions), d;
  }, u.prototype._version = 3, Object.defineProperty(u.prototype, "sources", {
    get: function() {
      return this._absoluteSources.slice();
    }
  });
  function o() {
    this.generatedLine = 0, this.generatedColumn = 0, this.source = null, this.originalLine = null, this.originalColumn = null, this.name = null;
  }
  u.prototype._parseMappings = function(l, p) {
    for (var d = 1, g = 0, C = 0, A = 0, v = 0, k = 0, G = l.length, R = 0, w = {}, F = {}, B = [], _ = [], X, Y, Z, J, I; R < G; )
      if (l.charAt(R) === ";")
        d++, R++, g = 0;
      else if (l.charAt(R) === ",")
        R++;
      else {
        for (X = new o(), X.generatedLine = d, J = R; J < G && !this._charIsMappingSeparator(l, J); J++)
          ;
        if (Y = l.slice(R, J), Z = w[Y], Z)
          R += Y.length;
        else {
          for (Z = []; R < J; )
            r.decode(l, R, F), I = F.value, R = F.rest, Z.push(I);
          if (Z.length === 2)
            throw new Error("Found a source, but no line and column");
          if (Z.length === 3)
            throw new Error("Found a source and line, but no column");
          w[Y] = Z;
        }
        X.generatedColumn = g + Z[0], g = X.generatedColumn, Z.length > 1 && (X.source = v + Z[1], v += Z[1], X.originalLine = C + Z[2], C = X.originalLine, X.originalLine += 1, X.originalColumn = A + Z[3], A = X.originalColumn, Z.length > 4 && (X.name = k + Z[4], k += Z[4])), _.push(X), typeof X.originalLine == "number" && B.push(X);
      }
    s(_, e.compareByGeneratedPositionsDeflated), this.__generatedMappings = _, s(B, e.compareByOriginalPositions), this.__originalMappings = B;
  }, u.prototype._findMapping = function(l, p, d, g, C, A) {
    if (l[d] <= 0)
      throw new TypeError("Line must be greater than or equal to 1, got " + l[d]);
    if (l[g] < 0)
      throw new TypeError("Column must be greater than or equal to 0, got " + l[g]);
    return t.search(l, p, C, A);
  }, u.prototype.computeColumnSpans = function() {
    for (var l = 0; l < this._generatedMappings.length; ++l) {
      var p = this._generatedMappings[l];
      if (l + 1 < this._generatedMappings.length) {
        var d = this._generatedMappings[l + 1];
        if (p.generatedLine === d.generatedLine) {
          p.lastGeneratedColumn = d.generatedColumn - 1;
          continue;
        }
      }
      p.lastGeneratedColumn = 1 / 0;
    }
  }, u.prototype.originalPositionFor = function(l) {
    var p = {
      generatedLine: e.getArg(l, "line"),
      generatedColumn: e.getArg(l, "column")
    }, d = this._findMapping(
      p,
      this._generatedMappings,
      "generatedLine",
      "generatedColumn",
      e.compareByGeneratedPositionsDeflated,
      e.getArg(l, "bias", i.GREATEST_LOWER_BOUND)
    );
    if (d >= 0) {
      var g = this._generatedMappings[d];
      if (g.generatedLine === p.generatedLine) {
        var C = e.getArg(g, "source", null);
        C !== null && (C = this._sources.at(C), C = e.computeSourceURL(this.sourceRoot, C, this._sourceMapURL));
        var A = e.getArg(g, "name", null);
        return A !== null && (A = this._names.at(A)), {
          source: C,
          line: e.getArg(g, "originalLine", null),
          column: e.getArg(g, "originalColumn", null),
          name: A
        };
      }
    }
    return {
      source: null,
      line: null,
      column: null,
      name: null
    };
  }, u.prototype.hasContentsOfAllSources = function() {
    return this.sourcesContent ? this.sourcesContent.length >= this._sources.size() && !this.sourcesContent.some(function(l) {
      return l == null;
    }) : !1;
  }, u.prototype.sourceContentFor = function(l, p) {
    if (!this.sourcesContent)
      return null;
    var d = this._findSourceIndex(l);
    if (d >= 0)
      return this.sourcesContent[d];
    var g = l;
    this.sourceRoot != null && (g = e.relative(this.sourceRoot, g));
    var C;
    if (this.sourceRoot != null && (C = e.urlParse(this.sourceRoot))) {
      var A = g.replace(/^file:\/\//, "");
      if (C.scheme == "file" && this._sources.has(A))
        return this.sourcesContent[this._sources.indexOf(A)];
      if ((!C.path || C.path == "/") && this._sources.has("/" + g))
        return this.sourcesContent[this._sources.indexOf("/" + g)];
    }
    if (p)
      return null;
    throw new Error('"' + g + '" is not in the SourceMap.');
  }, u.prototype.generatedPositionFor = function(l) {
    var p = e.getArg(l, "source");
    if (p = this._findSourceIndex(p), p < 0)
      return {
        line: null,
        column: null,
        lastColumn: null
      };
    var d = {
      source: p,
      originalLine: e.getArg(l, "line"),
      originalColumn: e.getArg(l, "column")
    }, g = this._findMapping(
      d,
      this._originalMappings,
      "originalLine",
      "originalColumn",
      e.compareByOriginalPositions,
      e.getArg(l, "bias", i.GREATEST_LOWER_BOUND)
    );
    if (g >= 0) {
      var C = this._originalMappings[g];
      if (C.source === d.source)
        return {
          line: e.getArg(C, "generatedLine", null),
          column: e.getArg(C, "generatedColumn", null),
          lastColumn: e.getArg(C, "lastGeneratedColumn", null)
        };
    }
    return {
      line: null,
      column: null,
      lastColumn: null
    };
  }, ns.BasicSourceMapConsumer = u;
  function a(c, l) {
    var p = c;
    typeof c == "string" && (p = e.parseSourceMapInput(c));
    var d = e.getArg(p, "version"), g = e.getArg(p, "sections");
    if (d != this._version)
      throw new Error("Unsupported version: " + d);
    this._sources = new n(), this._names = new n();
    var C = {
      line: -1,
      column: 0
    };
    this._sections = g.map(function(A) {
      if (A.url)
        throw new Error("Support for url field in sections not implemented.");
      var v = e.getArg(A, "offset"), k = e.getArg(v, "line"), G = e.getArg(v, "column");
      if (k < C.line || k === C.line && G < C.column)
        throw new Error("Section offsets must be ordered and non-overlapping.");
      return C = v, {
        generatedOffset: {
          // The offset fields are 0-based, but we use 1-based indices when
          // encoding/decoding from VLQ.
          generatedLine: k + 1,
          generatedColumn: G + 1
        },
        consumer: new i(e.getArg(A, "map"), l)
      };
    });
  }
  return a.prototype = Object.create(i.prototype), a.prototype.constructor = i, a.prototype._version = 3, Object.defineProperty(a.prototype, "sources", {
    get: function() {
      for (var c = [], l = 0; l < this._sections.length; l++)
        for (var p = 0; p < this._sections[l].consumer.sources.length; p++)
          c.push(this._sections[l].consumer.sources[p]);
      return c;
    }
  }), a.prototype.originalPositionFor = function(l) {
    var p = {
      generatedLine: e.getArg(l, "line"),
      generatedColumn: e.getArg(l, "column")
    }, d = t.search(
      p,
      this._sections,
      function(C, A) {
        var v = C.generatedLine - A.generatedOffset.generatedLine;
        return v || C.generatedColumn - A.generatedOffset.generatedColumn;
      }
    ), g = this._sections[d];
    return g ? g.consumer.originalPositionFor({
      line: p.generatedLine - (g.generatedOffset.generatedLine - 1),
      column: p.generatedColumn - (g.generatedOffset.generatedLine === p.generatedLine ? g.generatedOffset.generatedColumn - 1 : 0),
      bias: l.bias
    }) : {
      source: null,
      line: null,
      column: null,
      name: null
    };
  }, a.prototype.hasContentsOfAllSources = function() {
    return this._sections.every(function(l) {
      return l.consumer.hasContentsOfAllSources();
    });
  }, a.prototype.sourceContentFor = function(l, p) {
    for (var d = 0; d < this._sections.length; d++) {
      var g = this._sections[d], C = g.consumer.sourceContentFor(l, !0);
      if (C)
        return C;
    }
    if (p)
      return null;
    throw new Error('"' + l + '" is not in the SourceMap.');
  }, a.prototype.generatedPositionFor = function(l) {
    for (var p = 0; p < this._sections.length; p++) {
      var d = this._sections[p];
      if (d.consumer._findSourceIndex(e.getArg(l, "source")) !== -1) {
        var g = d.consumer.generatedPositionFor(l);
        if (g) {
          var C = {
            line: g.line + (d.generatedOffset.generatedLine - 1),
            column: g.column + (d.generatedOffset.generatedLine === g.line ? d.generatedOffset.generatedColumn - 1 : 0)
          };
          return C;
        }
      }
    }
    return {
      line: null,
      column: null
    };
  }, a.prototype._parseMappings = function(l, p) {
    this.__generatedMappings = [], this.__originalMappings = [];
    for (var d = 0; d < this._sections.length; d++)
      for (var g = this._sections[d], C = g.consumer._generatedMappings, A = 0; A < C.length; A++) {
        var v = C[A], k = g.consumer._sources.at(v.source);
        k = e.computeSourceURL(g.consumer.sourceRoot, k, this._sourceMapURL), this._sources.add(k), k = this._sources.indexOf(k);
        var G = null;
        v.name && (G = g.consumer._names.at(v.name), this._names.add(G), G = this._names.indexOf(G));
        var R = {
          source: k,
          generatedLine: v.generatedLine + (g.generatedOffset.generatedLine - 1),
          generatedColumn: v.generatedColumn + (g.generatedOffset.generatedLine === v.generatedLine ? g.generatedOffset.generatedColumn - 1 : 0),
          originalLine: v.originalLine,
          originalColumn: v.originalColumn,
          name: G
        };
        this.__generatedMappings.push(R), typeof R.originalLine == "number" && this.__originalMappings.push(R);
      }
    s(this.__generatedMappings, e.compareByGeneratedPositionsDeflated), s(this.__originalMappings, e.compareByOriginalPositions);
  }, ns.IndexedSourceMapConsumer = a, ns;
}
var Pu = {}, qc;
function RE() {
  if (qc) return Pu;
  qc = 1;
  var e = jM().SourceMapGenerator, t = Gs(), n = /(\r?\n)/, r = 10, s = "$$$isSourceNode$$$";
  function i(u, o, a, c, l) {
    this.children = [], this.sourceContents = {}, this.line = u ?? null, this.column = o ?? null, this.source = a ?? null, this.name = l ?? null, this[s] = !0, c != null && this.add(c);
  }
  return i.fromStringWithSourceMap = function(o, a, c) {
    var l = new i(), p = o.split(n), d = 0, g = function() {
      var G = w(), R = w() || "";
      return G + R;
      function w() {
        return d < p.length ? p[d++] : void 0;
      }
    }, C = 1, A = 0, v = null;
    return a.eachMapping(function(G) {
      if (v !== null)
        if (C < G.generatedLine)
          k(v, g()), C++, A = 0;
        else {
          var R = p[d] || "", w = R.substr(0, G.generatedColumn - A);
          p[d] = R.substr(G.generatedColumn - A), A = G.generatedColumn, k(v, w), v = G;
          return;
        }
      for (; C < G.generatedLine; )
        l.add(g()), C++;
      if (A < G.generatedColumn) {
        var R = p[d] || "";
        l.add(R.substr(0, G.generatedColumn)), p[d] = R.substr(G.generatedColumn), A = G.generatedColumn;
      }
      v = G;
    }, this), d < p.length && (v && k(v, g()), l.add(p.splice(d).join(""))), a.sources.forEach(function(G) {
      var R = a.sourceContentFor(G);
      R != null && (c != null && (G = t.join(c, G)), l.setSourceContent(G, R));
    }), l;
    function k(G, R) {
      if (G === null || G.source === void 0)
        l.add(R);
      else {
        var w = c ? t.join(c, G.source) : G.source;
        l.add(new i(
          G.originalLine,
          G.originalColumn,
          w,
          R,
          G.name
        ));
      }
    }
  }, i.prototype.add = function(o) {
    if (Array.isArray(o))
      o.forEach(function(a) {
        this.add(a);
      }, this);
    else if (o[s] || typeof o == "string")
      o && this.children.push(o);
    else
      throw new TypeError(
        "Expected a SourceNode, string, or an array of SourceNodes and strings. Got " + o
      );
    return this;
  }, i.prototype.prepend = function(o) {
    if (Array.isArray(o))
      for (var a = o.length - 1; a >= 0; a--)
        this.prepend(o[a]);
    else if (o[s] || typeof o == "string")
      this.children.unshift(o);
    else
      throw new TypeError(
        "Expected a SourceNode, string, or an array of SourceNodes and strings. Got " + o
      );
    return this;
  }, i.prototype.walk = function(o) {
    for (var a, c = 0, l = this.children.length; c < l; c++)
      a = this.children[c], a[s] ? a.walk(o) : a !== "" && o(a, {
        source: this.source,
        line: this.line,
        column: this.column,
        name: this.name
      });
  }, i.prototype.join = function(o) {
    var a, c, l = this.children.length;
    if (l > 0) {
      for (a = [], c = 0; c < l - 1; c++)
        a.push(this.children[c]), a.push(o);
      a.push(this.children[c]), this.children = a;
    }
    return this;
  }, i.prototype.replaceRight = function(o, a) {
    var c = this.children[this.children.length - 1];
    return c[s] ? c.replaceRight(o, a) : typeof c == "string" ? this.children[this.children.length - 1] = c.replace(o, a) : this.children.push("".replace(o, a)), this;
  }, i.prototype.setSourceContent = function(o, a) {
    this.sourceContents[t.toSetString(o)] = a;
  }, i.prototype.walkSourceContents = function(o) {
    for (var a = 0, c = this.children.length; a < c; a++)
      this.children[a][s] && this.children[a].walkSourceContents(o);
    for (var l = Object.keys(this.sourceContents), a = 0, c = l.length; a < c; a++)
      o(t.fromSetString(l[a]), this.sourceContents[l[a]]);
  }, i.prototype.toString = function() {
    var o = "";
    return this.walk(function(a) {
      o += a;
    }), o;
  }, i.prototype.toStringWithSourceMap = function(o) {
    var a = {
      code: "",
      line: 1,
      column: 0
    }, c = new e(o), l = !1, p = null, d = null, g = null, C = null;
    return this.walk(function(A, v) {
      a.code += A, v.source !== null && v.line !== null && v.column !== null ? ((p !== v.source || d !== v.line || g !== v.column || C !== v.name) && c.addMapping({
        source: v.source,
        original: {
          line: v.line,
          column: v.column
        },
        generated: {
          line: a.line,
          column: a.column
        },
        name: v.name
      }), p = v.source, d = v.line, g = v.column, C = v.name, l = !0) : l && (c.addMapping({
        generated: {
          line: a.line,
          column: a.column
        }
      }), p = null, l = !1);
      for (var k = 0, G = A.length; k < G; k++)
        A.charCodeAt(k) === r ? (a.line++, a.column = 0, k + 1 === G ? (p = null, l = !1) : l && c.addMapping({
          source: v.source,
          original: {
            line: v.line,
            column: v.column
          },
          generated: {
            line: a.line,
            column: a.column
          },
          name: v.name
        })) : a.column++;
    }), this.walkSourceContents(function(A, v) {
      c.setSourceContent(A, v);
    }), { code: a.code, map: c };
  }, Pu.SourceNode = i, Pu;
}
var Qc;
function TE() {
  return Qc || (Qc = 1, ts.SourceMapGenerator = jM().SourceMapGenerator, ts.SourceMapConsumer = ZE().SourceMapConsumer, ts.SourceNode = RE().SourceNode), ts;
}
const NE = "2.1.0", IE = {
  version: NE
};
var $c;
function WE() {
  return $c || ($c = 1, function(e) {
    (function() {
      var t, n, r, s, i, u, o, a, c, l, p, d, g, C, A, v, k, G, R, w, F, B, _, X, Y, Z;
      i = SE(), u = kE(), t = i.Syntax;
      function J(h) {
        return Ee.Expression.hasOwnProperty(h.type);
      }
      function I(h) {
        return Ee.Statement.hasOwnProperty(h.type);
      }
      n = {
        Sequence: 0,
        Yield: 1,
        Assignment: 1,
        Conditional: 2,
        ArrowFunction: 2,
        Coalesce: 3,
        LogicalOR: 4,
        LogicalAND: 5,
        BitwiseOR: 6,
        BitwiseXOR: 7,
        BitwiseAND: 8,
        Equality: 9,
        Relational: 10,
        BitwiseSHIFT: 11,
        Additive: 12,
        Multiplicative: 13,
        Exponentiation: 14,
        Await: 15,
        Unary: 15,
        Postfix: 16,
        OptionalChaining: 17,
        Call: 18,
        New: 19,
        TaggedTemplate: 20,
        Member: 21,
        Primary: 22
      }, r = {
        "??": n.Coalesce,
        "||": n.LogicalOR,
        "&&": n.LogicalAND,
        "|": n.BitwiseOR,
        "^": n.BitwiseXOR,
        "&": n.BitwiseAND,
        "==": n.Equality,
        "!=": n.Equality,
        "===": n.Equality,
        "!==": n.Equality,
        is: n.Equality,
        isnt: n.Equality,
        "<": n.Relational,
        ">": n.Relational,
        "<=": n.Relational,
        ">=": n.Relational,
        in: n.Relational,
        instanceof: n.Relational,
        "<<": n.BitwiseSHIFT,
        ">>": n.BitwiseSHIFT,
        ">>>": n.BitwiseSHIFT,
        "+": n.Additive,
        "-": n.Additive,
        "*": n.Multiplicative,
        "%": n.Multiplicative,
        "/": n.Multiplicative,
        "**": n.Exponentiation
      };
      var z = 1, Q = 2, ye = 4, ue = 8, ae = 16, se = 32, Te = 64, nt = Q | ye, ht = z | Q, j = z | Q | ye, te = z, xe = ye, st = z | ye, ne = z, Ne = z | se, De = 0, Xe = z | ae, at = z | ue;
      function he() {
        return {
          indent: null,
          base: null,
          parse: null,
          comment: !1,
          format: {
            indent: {
              style: "    ",
              base: 0,
              adjustMultilineComment: !1
            },
            newline: `
`,
            space: " ",
            json: !1,
            renumber: !1,
            hexadecimal: !1,
            quotes: "single",
            escapeless: !1,
            compact: !1,
            parentheses: !0,
            semicolons: !0,
            safeConcatenation: !1,
            preserveBlankLines: !1
          },
          moz: {
            comprehensionExpressionStartsWithAssignment: !1,
            starlessGenerator: !1
          },
          sourceMap: null,
          sourceMapRoot: null,
          sourceMapWithCode: !1,
          directive: !1,
          raw: !0,
          verbatim: null,
          sourceCode: null
        };
      }
      function Le(h, y) {
        var m = "";
        for (y |= 0; y > 0; y >>>= 1, h += h)
          y & 1 && (m += h);
        return m;
      }
      function At(h) {
        return /[\r\n]/g.test(h);
      }
      function re(h) {
        var y = h.length;
        return y && u.code.isLineTerminator(h.charCodeAt(y - 1));
      }
      function U(h, y) {
        var m;
        for (m in y)
          y.hasOwnProperty(m) && (h[m] = y[m]);
        return h;
      }
      function ze(h, y) {
        var m, b;
        function D(V) {
          return typeof V == "object" && V instanceof Object && !(V instanceof RegExp);
        }
        for (m in y)
          y.hasOwnProperty(m) && (b = y[m], D(b) ? D(h[m]) ? ze(h[m], b) : h[m] = ze({}, b) : h[m] = b);
        return h;
      }
      function fe(h) {
        var y, m, b, D, V;
        if (h !== h)
          throw new Error("Numeric literal whose value is NaN");
        if (h < 0 || h === 0 && 1 / h < 0)
          throw new Error("Numeric literal whose value is negative");
        if (h === 1 / 0)
          return c ? "null" : l ? "1e400" : "1e+400";
        if (y = "" + h, !l || y.length < 3)
          return y;
        for (m = y.indexOf("."), !c && y.charCodeAt(0) === 48 && m === 1 && (m = 0, y = y.slice(1)), b = y, y = y.replace("e+", "e"), D = 0, (V = b.indexOf("e")) > 0 && (D = +b.slice(V + 1), b = b.slice(0, V)), m >= 0 && (D -= b.length - m - 1, b = +(b.slice(0, m) + b.slice(m + 1)) + ""), V = 0; b.charCodeAt(b.length + V - 1) === 48; )
          --V;
        return V !== 0 && (D -= V, b = b.slice(0, V)), D !== 0 && (b += "e" + D), (b.length < y.length || p && h > 1e12 && Math.floor(h) === h && (b = "0x" + h.toString(16)).length < y.length) && +b === h && (y = b), y;
      }
      function Re(h, y) {
        return (h & -2) === 8232 ? (y ? "u" : "\\u") + (h === 8232 ? "2028" : "2029") : h === 10 || h === 13 ? (y ? "" : "\\") + (h === 10 ? "n" : "r") : String.fromCharCode(h);
      }
      function bt(h) {
        var y, m, b, D, V, N, K, $;
        if (m = h.toString(), h.source) {
          if (y = m.match(/\/([^/]*)$/), !y)
            return m;
          for (b = y[1], m = "", K = !1, $ = !1, D = 0, V = h.source.length; D < V; ++D)
            N = h.source.charCodeAt(D), $ ? (m += Re(N, $), $ = !1) : (K ? N === 93 && (K = !1) : N === 47 ? m += "\\" : N === 91 && (K = !0), m += Re(N, $), $ = N === 92);
          return "/" + m + "/" + b;
        }
        return m;
      }
      function on(h, y) {
        var m;
        return h === 8 ? "\\b" : h === 12 ? "\\f" : h === 9 ? "\\t" : (m = h.toString(16).toUpperCase(), c || h > 255 ? "\\u" + "0000".slice(m.length) + m : h === 0 && !u.code.isDecimalDigit(y) ? "\\0" : h === 11 ? "\\x0B" : "\\x" + "00".slice(m.length) + m);
      }
      function Zn(h) {
        if (h === 92)
          return "\\\\";
        if (h === 10)
          return "\\n";
        if (h === 13)
          return "\\r";
        if (h === 8232)
          return "\\u2028";
        if (h === 8233)
          return "\\u2029";
        throw new Error("Incorrectly classified character");
      }
      function an(h) {
        var y, m, b, D;
        for (D = d === "double" ? '"' : "'", y = 0, m = h.length; y < m; ++y)
          if (b = h.charCodeAt(y), b === 39) {
            D = '"';
            break;
          } else if (b === 34) {
            D = "'";
            break;
          } else b === 92 && ++y;
        return D + h + D;
      }
      function xt(h) {
        var y = "", m, b, D, V = 0, N = 0, K, $;
        for (m = 0, b = h.length; m < b; ++m) {
          if (D = h.charCodeAt(m), D === 39)
            ++V;
          else if (D === 34)
            ++N;
          else if (D === 47 && c)
            y += "\\";
          else if (u.code.isLineTerminator(D) || D === 92) {
            y += Zn(D);
            continue;
          } else if (!u.code.isIdentifierPartES5(D) && (c && D < 32 || !c && !g && (D < 32 || D > 126))) {
            y += on(D, h.charCodeAt(m + 1));
            continue;
          }
          y += String.fromCharCode(D);
        }
        if (K = !(d === "double" || d === "auto" && N < V), $ = K ? "'" : '"', !(K ? V : N))
          return $ + y + $;
        for (h = y, y = $, m = 0, b = h.length; m < b; ++m)
          D = h.charCodeAt(m), (D === 39 && K || D === 34 && !K) && (y += "\\"), y += String.fromCharCode(D);
        return y + $;
      }
      function An(h) {
        var y, m, b, D = "";
        for (y = 0, m = h.length; y < m; ++y)
          b = h[y], D += Array.isArray(b) ? An(b) : b;
        return D;
      }
      function Fe(h, y) {
        if (!B)
          return Array.isArray(h) ? An(h) : h;
        if (y == null) {
          if (h instanceof s)
            return h;
          y = {};
        }
        return y.loc == null ? new s(null, null, B, h, y.name || null) : new s(y.loc.start.line, y.loc.start.column, B === !0 ? y.loc.source || null : B, h, y.name || null);
      }
      function Oe() {
        return A || " ";
      }
      function me(h, y) {
        var m, b, D, V;
        return m = Fe(h).toString(), m.length === 0 ? [y] : (b = Fe(y).toString(), b.length === 0 ? [h] : (D = m.charCodeAt(m.length - 1), V = b.charCodeAt(0), (D === 43 || D === 45) && D === V || u.code.isIdentifierPartES5(D) && u.code.isIdentifierPartES5(V) || D === 47 && V === 105 ? [h, Oe(), y] : u.code.isWhiteSpace(D) || u.code.isLineTerminator(D) || u.code.isWhiteSpace(V) || u.code.isLineTerminator(V) ? [h, y] : [h, A, y]));
      }
      function Je(h) {
        return [o, h];
      }
      function He(h) {
        var y;
        y = o, o += a, h(o), o = y;
      }
      function $n(h) {
        var y;
        for (y = h.length - 1; y >= 0 && !u.code.isLineTerminator(h.charCodeAt(y)); --y)
          ;
        return h.length - 1 - y;
      }
      function er(h, y) {
        var m, b, D, V, N, K, $, we;
        for (m = h.split(/\r\n|[\r\n]/), K = Number.MAX_VALUE, b = 1, D = m.length; b < D; ++b) {
          for (V = m[b], N = 0; N < V.length && u.code.isWhiteSpace(V.charCodeAt(N)); )
            ++N;
          K > N && (K = N);
        }
        for (typeof y < "u" ? ($ = o, m[1][K] === "*" && (y += " "), o = y) : (K & 1 && --K, $ = o), b = 1, D = m.length; b < D; ++b)
          we = Fe(Je(m[b].slice(K))), m[b] = B ? we.join("") : we;
        return o = $, m.join(`
`);
      }
      function ft(h, y) {
        if (h.type === "Line") {
          if (re(h.value))
            return "//" + h.value;
          var m = "//" + h.value;
          return X || (m += `
`), m;
        }
        return w.format.indent.adjustMultilineComment && /[\n\r]/.test(h.value) ? er("/*" + h.value + "*/", y) : "/*" + h.value + "*/";
      }
      function Rn(h, y) {
        var m, b, D, V, N, K, $, we, it, Pn, Tn, Rs, Ts, It;
        if (h.leadingComments && h.leadingComments.length > 0) {
          if (V = y, X) {
            for (D = h.leadingComments[0], y = [], we = D.extendedRange, it = D.range, Tn = _.substring(we[0], it[0]), It = (Tn.match(/\n/g) || []).length, It > 0 ? (y.push(Le(`
`, It)), y.push(Je(ft(D)))) : (y.push(Tn), y.push(ft(D))), Pn = it, m = 1, b = h.leadingComments.length; m < b; m++)
              D = h.leadingComments[m], it = D.range, Rs = _.substring(Pn[1], it[0]), It = (Rs.match(/\n/g) || []).length, y.push(Le(`
`, It)), y.push(Je(ft(D))), Pn = it;
            Ts = _.substring(it[1], we[1]), It = (Ts.match(/\n/g) || []).length, y.push(Le(`
`, It));
          } else
            for (D = h.leadingComments[0], y = [], G && h.type === t.Program && h.body.length === 0 && y.push(`
`), y.push(ft(D)), re(Fe(y).toString()) || y.push(`
`), m = 1, b = h.leadingComments.length; m < b; ++m)
              D = h.leadingComments[m], $ = [ft(D)], re(Fe($).toString()) || $.push(`
`), y.push(Je($));
          y.push(Je(V));
        }
        if (h.trailingComments)
          if (X)
            D = h.trailingComments[0], we = D.extendedRange, it = D.range, Tn = _.substring(we[0], it[0]), It = (Tn.match(/\n/g) || []).length, It > 0 ? (y.push(Le(`
`, It)), y.push(Je(ft(D)))) : (y.push(Tn), y.push(ft(D)));
          else
            for (N = !re(Fe(y).toString()), K = Le(" ", $n(Fe([o, y, a]).toString())), m = 0, b = h.trailingComments.length; m < b; ++m)
              D = h.trailingComments[m], N ? (m === 0 ? y = [y, a] : y = [y, K], y.push(ft(D, K))) : y = [y, Je(ft(D))], m !== b - 1 && !re(Fe(y).toString()) && (y = [y, `
`]);
        return y;
      }
      function pe(h, y, m) {
        var b, D = 0;
        for (b = h; b < y; b++)
          _[b] === `
` && D++;
        for (b = 1; b < D; b++)
          m.push(C);
      }
      function be(h, y, m) {
        return y < m ? ["(", h, ")"] : h;
      }
      function qe(h) {
        var y, m, b;
        for (b = h.split(/\r\n|\n/), y = 1, m = b.length; y < m; y++)
          b[y] = C + o + b[y];
        return b;
      }
      function je(h, y) {
        var m, b, D;
        return m = h[w.verbatim], typeof m == "string" ? b = be(qe(m), n.Sequence, y) : (b = qe(m.content), D = m.precedence != null ? m.precedence : n.Sequence, b = be(b, D, y)), Fe(b, h);
      }
      function Ee() {
      }
      Ee.prototype.maybeBlock = function(h, y) {
        var m, b, D = this;
        return b = !w.comment || !h.leadingComments, h.type === t.BlockStatement && b ? [A, this.generateStatement(h, y)] : h.type === t.EmptyStatement && b ? ";" : (He(function() {
          m = [
            C,
            Je(D.generateStatement(h, y))
          ];
        }), m);
      }, Ee.prototype.maybeBlockSuffix = function(h, y) {
        var m = re(Fe(y).toString());
        return h.type === t.BlockStatement && (!w.comment || !h.leadingComments) && !m ? [y, A] : m ? [y, o] : [y, C, o];
      };
      function Ie(h) {
        return Fe(h.name, h);
      }
      function _t(h, y) {
        return h.async ? "async" + (y ? Oe() : A) : "";
      }
      function Xt(h) {
        var y = h.generator && !w.moz.starlessGenerator;
        return y ? "*" + A : "";
      }
      function Zs(h) {
        var y = h.value, m = "";
        return y.async && (m += _t(y, !h.computed)), y.generator && (m += Xt(y) ? "*" : ""), m;
      }
      Ee.prototype.generatePattern = function(h, y, m) {
        return h.type === t.Identifier ? Ie(h) : this.generateExpression(h, y, m);
      }, Ee.prototype.generateFunctionParams = function(h) {
        var y, m, b, D;
        if (D = !1, h.type === t.ArrowFunctionExpression && !h.rest && (!h.defaults || h.defaults.length === 0) && h.params.length === 1 && h.params[0].type === t.Identifier)
          b = [_t(h, !0), Ie(h.params[0])];
        else {
          for (b = h.type === t.ArrowFunctionExpression ? [_t(h, !1)] : [], b.push("("), h.defaults && (D = !0), y = 0, m = h.params.length; y < m; ++y)
            D && h.defaults[y] ? b.push(this.generateAssignment(h.params[y], h.defaults[y], "=", n.Assignment, j)) : b.push(this.generatePattern(h.params[y], n.Assignment, j)), y + 1 < m && b.push("," + A);
          h.rest && (h.params.length && b.push("," + A), b.push("..."), b.push(Ie(h.rest))), b.push(")");
        }
        return b;
      }, Ee.prototype.generateFunctionBody = function(h) {
        var y, m;
        return y = this.generateFunctionParams(h), h.type === t.ArrowFunctionExpression && (y.push(A), y.push("=>")), h.expression ? (y.push(A), m = this.generateExpression(h.body, n.Assignment, j), m.toString().charAt(0) === "{" && (m = ["(", m, ")"]), y.push(m)) : y.push(this.maybeBlock(h.body, at)), y;
      }, Ee.prototype.generateIterationForStatement = function(h, y, m) {
        var b = ["for" + (y.await ? Oe() + "await" : "") + A + "("], D = this;
        return He(function() {
          y.left.type === t.VariableDeclaration ? He(function() {
            b.push(y.left.kind + Oe()), b.push(D.generateStatement(y.left.declarations[0], De));
          }) : b.push(D.generateExpression(y.left, n.Call, j)), b = me(b, h), b = [me(
            b,
            D.generateExpression(y.right, n.Assignment, j)
          ), ")"];
        }), b.push(this.maybeBlock(y.body, m)), b;
      }, Ee.prototype.generatePropertyKey = function(h, y) {
        var m = [];
        return y && m.push("["), m.push(this.generateExpression(h, n.Assignment, j)), y && m.push("]"), m;
      }, Ee.prototype.generateAssignment = function(h, y, m, b, D) {
        return n.Assignment < b && (D |= z), be(
          [
            this.generateExpression(h, n.Call, D),
            A + m + A,
            this.generateExpression(y, n.Assignment, D)
          ],
          n.Assignment,
          b
        );
      }, Ee.prototype.semicolon = function(h) {
        return !k && h & se ? "" : ";";
      }, Ee.Statement = {
        BlockStatement: function(h, y) {
          var m, b, D = ["{", C], V = this;
          return He(function() {
            h.body.length === 0 && X && (m = h.range, m[1] - m[0] > 2 && (b = _.substring(m[0] + 1, m[1] - 1), b[0] === `
` && (D = ["{"]), D.push(b)));
            var N, K, $, we;
            for (we = ne, y & ue && (we |= ae), N = 0, K = h.body.length; N < K; ++N)
              X && (N === 0 && (h.body[0].leadingComments && (m = h.body[0].leadingComments[0].extendedRange, b = _.substring(m[0], m[1]), b[0] === `
` && (D = ["{"])), h.body[0].leadingComments || pe(h.range[0], h.body[0].range[0], D)), N > 0 && !h.body[N - 1].trailingComments && !h.body[N].leadingComments && pe(h.body[N - 1].range[1], h.body[N].range[0], D)), N === K - 1 && (we |= se), h.body[N].leadingComments && X ? $ = V.generateStatement(h.body[N], we) : $ = Je(V.generateStatement(h.body[N], we)), D.push($), re(Fe($).toString()) || X && N < K - 1 && h.body[N + 1].leadingComments || D.push(C), X && N === K - 1 && (h.body[N].trailingComments || pe(h.body[N].range[1], h.range[1], D));
          }), D.push(Je("}")), D;
        },
        BreakStatement: function(h, y) {
          return h.label ? "break " + h.label.name + this.semicolon(y) : "break" + this.semicolon(y);
        },
        ContinueStatement: function(h, y) {
          return h.label ? "continue " + h.label.name + this.semicolon(y) : "continue" + this.semicolon(y);
        },
        ClassBody: function(h, y) {
          var m = ["{", C], b = this;
          return He(function(D) {
            var V, N;
            for (V = 0, N = h.body.length; V < N; ++V)
              m.push(D), m.push(b.generateExpression(h.body[V], n.Sequence, j)), V + 1 < N && m.push(C);
          }), re(Fe(m).toString()) || m.push(C), m.push(o), m.push("}"), m;
        },
        ClassDeclaration: function(h, y) {
          var m, b;
          return m = ["class"], h.id && (m = me(m, this.generateExpression(h.id, n.Sequence, j))), h.superClass && (b = me("extends", this.generateExpression(h.superClass, n.Unary, j)), m = me(m, b)), m.push(A), m.push(this.generateStatement(h.body, Ne)), m;
        },
        DirectiveStatement: function(h, y) {
          return w.raw && h.raw ? h.raw + this.semicolon(y) : an(h.directive) + this.semicolon(y);
        },
        DoWhileStatement: function(h, y) {
          var m = me("do", this.maybeBlock(h.body, ne));
          return m = this.maybeBlockSuffix(h.body, m), me(m, [
            "while" + A + "(",
            this.generateExpression(h.test, n.Sequence, j),
            ")" + this.semicolon(y)
          ]);
        },
        CatchClause: function(h, y) {
          var m, b = this;
          return He(function() {
            var D;
            h.param ? (m = [
              "catch" + A + "(",
              b.generateExpression(h.param, n.Sequence, j),
              ")"
            ], h.guard && (D = b.generateExpression(h.guard, n.Sequence, j), m.splice(2, 0, " if ", D))) : m = ["catch"];
          }), m.push(this.maybeBlock(h.body, ne)), m;
        },
        DebuggerStatement: function(h, y) {
          return "debugger" + this.semicolon(y);
        },
        EmptyStatement: function(h, y) {
          return ";";
        },
        ExportDefaultDeclaration: function(h, y) {
          var m = ["export"], b;
          return b = y & se ? Ne : ne, m = me(m, "default"), I(h.declaration) ? m = me(m, this.generateStatement(h.declaration, b)) : m = me(m, this.generateExpression(h.declaration, n.Assignment, j) + this.semicolon(y)), m;
        },
        ExportNamedDeclaration: function(h, y) {
          var m = ["export"], b, D = this;
          return b = y & se ? Ne : ne, h.declaration ? me(m, this.generateStatement(h.declaration, b)) : (h.specifiers && (h.specifiers.length === 0 ? m = me(m, "{" + A + "}") : h.specifiers[0].type === t.ExportBatchSpecifier ? m = me(m, this.generateExpression(h.specifiers[0], n.Sequence, j)) : (m = me(m, "{"), He(function(V) {
            var N, K;
            for (m.push(C), N = 0, K = h.specifiers.length; N < K; ++N)
              m.push(V), m.push(D.generateExpression(h.specifiers[N], n.Sequence, j)), N + 1 < K && m.push("," + C);
          }), re(Fe(m).toString()) || m.push(C), m.push(o + "}")), h.source ? m = me(m, [
            "from" + A,
            // ModuleSpecifier
            this.generateExpression(h.source, n.Sequence, j),
            this.semicolon(y)
          ]) : m.push(this.semicolon(y))), m);
        },
        ExportAllDeclaration: function(h, y) {
          return [
            "export" + A,
            "*" + A,
            "from" + A,
            // ModuleSpecifier
            this.generateExpression(h.source, n.Sequence, j),
            this.semicolon(y)
          ];
        },
        ExpressionStatement: function(h, y) {
          var m, b;
          function D(K) {
            var $;
            return K.slice(0, 5) !== "class" ? !1 : ($ = K.charCodeAt(5), $ === 123 || u.code.isWhiteSpace($) || u.code.isLineTerminator($));
          }
          function V(K) {
            var $;
            return K.slice(0, 8) !== "function" ? !1 : ($ = K.charCodeAt(8), $ === 40 || u.code.isWhiteSpace($) || $ === 42 || u.code.isLineTerminator($));
          }
          function N(K) {
            var $, we, it;
            if (K.slice(0, 5) !== "async" || !u.code.isWhiteSpace(K.charCodeAt(5)))
              return !1;
            for (we = 6, it = K.length; we < it && u.code.isWhiteSpace(K.charCodeAt(we)); ++we)
              ;
            return we === it || K.slice(we, we + 8) !== "function" ? !1 : ($ = K.charCodeAt(we + 8), $ === 40 || u.code.isWhiteSpace($) || $ === 42 || u.code.isLineTerminator($));
          }
          return m = [this.generateExpression(h.expression, n.Sequence, j)], b = Fe(m).toString(), b.charCodeAt(0) === 123 || // ObjectExpression
          D(b) || V(b) || N(b) || R && y & ae && h.expression.type === t.Literal && typeof h.expression.value == "string" ? m = ["(", m, ")" + this.semicolon(y)] : m.push(this.semicolon(y)), m;
        },
        ImportDeclaration: function(h, y) {
          var m, b, D = this;
          return h.specifiers.length === 0 ? [
            "import",
            A,
            // ModuleSpecifier
            this.generateExpression(h.source, n.Sequence, j),
            this.semicolon(y)
          ] : (m = [
            "import"
          ], b = 0, h.specifiers[b].type === t.ImportDefaultSpecifier && (m = me(m, [
            this.generateExpression(h.specifiers[b], n.Sequence, j)
          ]), ++b), h.specifiers[b] && (b !== 0 && m.push(","), h.specifiers[b].type === t.ImportNamespaceSpecifier ? m = me(m, [
            A,
            this.generateExpression(h.specifiers[b], n.Sequence, j)
          ]) : (m.push(A + "{"), h.specifiers.length - b === 1 ? (m.push(A), m.push(this.generateExpression(h.specifiers[b], n.Sequence, j)), m.push(A + "}" + A)) : (He(function(V) {
            var N, K;
            for (m.push(C), N = b, K = h.specifiers.length; N < K; ++N)
              m.push(V), m.push(D.generateExpression(h.specifiers[N], n.Sequence, j)), N + 1 < K && m.push("," + C);
          }), re(Fe(m).toString()) || m.push(C), m.push(o + "}" + A)))), m = me(m, [
            "from" + A,
            // ModuleSpecifier
            this.generateExpression(h.source, n.Sequence, j),
            this.semicolon(y)
          ]), m);
        },
        VariableDeclarator: function(h, y) {
          var m = y & z ? j : nt;
          return h.init ? [
            this.generateExpression(h.id, n.Assignment, m),
            A,
            "=",
            A,
            this.generateExpression(h.init, n.Assignment, m)
          ] : this.generatePattern(h.id, n.Assignment, m);
        },
        VariableDeclaration: function(h, y) {
          var m, b, D, V, N, K = this;
          m = [h.kind], N = y & z ? ne : De;
          function $() {
            for (V = h.declarations[0], w.comment && V.leadingComments ? (m.push(`
`), m.push(Je(K.generateStatement(V, N)))) : (m.push(Oe()), m.push(K.generateStatement(V, N))), b = 1, D = h.declarations.length; b < D; ++b)
              V = h.declarations[b], w.comment && V.leadingComments ? (m.push("," + C), m.push(Je(K.generateStatement(V, N)))) : (m.push("," + A), m.push(K.generateStatement(V, N)));
          }
          return h.declarations.length > 1 ? He($) : $(), m.push(this.semicolon(y)), m;
        },
        ThrowStatement: function(h, y) {
          return [me(
            "throw",
            this.generateExpression(h.argument, n.Sequence, j)
          ), this.semicolon(y)];
        },
        TryStatement: function(h, y) {
          var m, b, D, V;
          if (m = ["try", this.maybeBlock(h.block, ne)], m = this.maybeBlockSuffix(h.block, m), h.handlers)
            for (b = 0, D = h.handlers.length; b < D; ++b)
              m = me(m, this.generateStatement(h.handlers[b], ne)), (h.finalizer || b + 1 !== D) && (m = this.maybeBlockSuffix(h.handlers[b].body, m));
          else {
            for (V = h.guardedHandlers || [], b = 0, D = V.length; b < D; ++b)
              m = me(m, this.generateStatement(V[b], ne)), (h.finalizer || b + 1 !== D) && (m = this.maybeBlockSuffix(V[b].body, m));
            if (h.handler)
              if (Array.isArray(h.handler))
                for (b = 0, D = h.handler.length; b < D; ++b)
                  m = me(m, this.generateStatement(h.handler[b], ne)), (h.finalizer || b + 1 !== D) && (m = this.maybeBlockSuffix(h.handler[b].body, m));
              else
                m = me(m, this.generateStatement(h.handler, ne)), h.finalizer && (m = this.maybeBlockSuffix(h.handler.body, m));
          }
          return h.finalizer && (m = me(m, ["finally", this.maybeBlock(h.finalizer, ne)])), m;
        },
        SwitchStatement: function(h, y) {
          var m, b, D, V, N, K = this;
          if (He(function() {
            m = [
              "switch" + A + "(",
              K.generateExpression(h.discriminant, n.Sequence, j),
              ")" + A + "{" + C
            ];
          }), h.cases)
            for (N = ne, D = 0, V = h.cases.length; D < V; ++D)
              D === V - 1 && (N |= se), b = Je(this.generateStatement(h.cases[D], N)), m.push(b), re(Fe(b).toString()) || m.push(C);
          return m.push(Je("}")), m;
        },
        SwitchCase: function(h, y) {
          var m, b, D, V, N, K = this;
          return He(function() {
            for (h.test ? m = [
              me("case", K.generateExpression(h.test, n.Sequence, j)),
              ":"
            ] : m = ["default:"], D = 0, V = h.consequent.length, V && h.consequent[0].type === t.BlockStatement && (b = K.maybeBlock(h.consequent[0], ne), m.push(b), D = 1), D !== V && !re(Fe(m).toString()) && m.push(C), N = ne; D < V; ++D)
              D === V - 1 && y & se && (N |= se), b = Je(K.generateStatement(h.consequent[D], N)), m.push(b), D + 1 !== V && !re(Fe(b).toString()) && m.push(C);
          }), m;
        },
        IfStatement: function(h, y) {
          var m, b, D, V = this;
          return He(function() {
            m = [
              "if" + A + "(",
              V.generateExpression(h.test, n.Sequence, j),
              ")"
            ];
          }), D = y & se, b = ne, D && (b |= se), h.alternate ? (m.push(this.maybeBlock(h.consequent, ne)), m = this.maybeBlockSuffix(h.consequent, m), h.alternate.type === t.IfStatement ? m = me(m, ["else ", this.generateStatement(h.alternate, b)]) : m = me(m, me("else", this.maybeBlock(h.alternate, b)))) : m.push(this.maybeBlock(h.consequent, b)), m;
        },
        ForStatement: function(h, y) {
          var m, b = this;
          return He(function() {
            m = ["for" + A + "("], h.init ? h.init.type === t.VariableDeclaration ? m.push(b.generateStatement(h.init, De)) : (m.push(b.generateExpression(h.init, n.Sequence, nt)), m.push(";")) : m.push(";"), h.test && (m.push(A), m.push(b.generateExpression(h.test, n.Sequence, j))), m.push(";"), h.update && (m.push(A), m.push(b.generateExpression(h.update, n.Sequence, j))), m.push(")");
          }), m.push(this.maybeBlock(h.body, y & se ? Ne : ne)), m;
        },
        ForInStatement: function(h, y) {
          return this.generateIterationForStatement("in", h, y & se ? Ne : ne);
        },
        ForOfStatement: function(h, y) {
          return this.generateIterationForStatement("of", h, y & se ? Ne : ne);
        },
        LabeledStatement: function(h, y) {
          return [h.label.name + ":", this.maybeBlock(h.body, y & se ? Ne : ne)];
        },
        Program: function(h, y) {
          var m, b, D, V, N;
          for (V = h.body.length, m = [G && V > 0 ? `
` : ""], N = Xe, D = 0; D < V; ++D)
            !G && D === V - 1 && (N |= se), X && (D === 0 && (h.body[0].leadingComments || pe(h.range[0], h.body[D].range[0], m)), D > 0 && !h.body[D - 1].trailingComments && !h.body[D].leadingComments && pe(h.body[D - 1].range[1], h.body[D].range[0], m)), b = Je(this.generateStatement(h.body[D], N)), m.push(b), D + 1 < V && !re(Fe(b).toString()) && (X && h.body[D + 1].leadingComments || m.push(C)), X && D === V - 1 && (h.body[D].trailingComments || pe(h.body[D].range[1], h.range[1], m));
          return m;
        },
        FunctionDeclaration: function(h, y) {
          return [
            _t(h, !0),
            "function",
            Xt(h) || Oe(),
            h.id ? Ie(h.id) : "",
            this.generateFunctionBody(h)
          ];
        },
        ReturnStatement: function(h, y) {
          return h.argument ? [me(
            "return",
            this.generateExpression(h.argument, n.Sequence, j)
          ), this.semicolon(y)] : ["return" + this.semicolon(y)];
        },
        WhileStatement: function(h, y) {
          var m, b = this;
          return He(function() {
            m = [
              "while" + A + "(",
              b.generateExpression(h.test, n.Sequence, j),
              ")"
            ];
          }), m.push(this.maybeBlock(h.body, y & se ? Ne : ne)), m;
        },
        WithStatement: function(h, y) {
          var m, b = this;
          return He(function() {
            m = [
              "with" + A + "(",
              b.generateExpression(h.object, n.Sequence, j),
              ")"
            ];
          }), m.push(this.maybeBlock(h.body, y & se ? Ne : ne)), m;
        }
      }, U(Ee.prototype, Ee.Statement), Ee.Expression = {
        SequenceExpression: function(h, y, m) {
          var b, D, V;
          for (n.Sequence < y && (m |= z), b = [], D = 0, V = h.expressions.length; D < V; ++D)
            b.push(this.generateExpression(h.expressions[D], n.Assignment, m)), D + 1 < V && b.push("," + A);
          return be(b, n.Sequence, y);
        },
        AssignmentExpression: function(h, y, m) {
          return this.generateAssignment(h.left, h.right, h.operator, y, m);
        },
        ArrowFunctionExpression: function(h, y, m) {
          return be(this.generateFunctionBody(h), n.ArrowFunction, y);
        },
        ConditionalExpression: function(h, y, m) {
          return n.Conditional < y && (m |= z), be(
            [
              this.generateExpression(h.test, n.Coalesce, m),
              A + "?" + A,
              this.generateExpression(h.consequent, n.Assignment, m),
              A + ":" + A,
              this.generateExpression(h.alternate, n.Assignment, m)
            ],
            n.Conditional,
            y
          );
        },
        LogicalExpression: function(h, y, m) {
          return h.operator === "??" && (m |= Te), this.BinaryExpression(h, y, m);
        },
        BinaryExpression: function(h, y, m) {
          var b, D, V, N, K, $;
          return N = r[h.operator], D = h.operator === "**" ? n.Postfix : N, V = h.operator === "**" ? N : N + 1, N < y && (m |= z), K = this.generateExpression(h.left, D, m), $ = K.toString(), $.charCodeAt($.length - 1) === 47 && u.code.isIdentifierPartES5(h.operator.charCodeAt(0)) ? b = [K, Oe(), h.operator] : b = me(K, h.operator), K = this.generateExpression(h.right, V, m), h.operator === "/" && K.toString().charAt(0) === "/" || h.operator.slice(-1) === "<" && K.toString().slice(0, 3) === "!--" ? (b.push(Oe()), b.push(K)) : b = me(b, K), h.operator === "in" && !(m & z) ? ["(", b, ")"] : (h.operator === "||" || h.operator === "&&") && m & Te ? ["(", b, ")"] : be(b, N, y);
        },
        CallExpression: function(h, y, m) {
          var b, D, V;
          for (b = [this.generateExpression(h.callee, n.Call, ht)], h.optional && b.push("?."), b.push("("), D = 0, V = h.arguments.length; D < V; ++D)
            b.push(this.generateExpression(h.arguments[D], n.Assignment, j)), D + 1 < V && b.push("," + A);
          return b.push(")"), m & Q ? be(b, n.Call, y) : ["(", b, ")"];
        },
        ChainExpression: function(h, y, m) {
          n.OptionalChaining < y && (m |= Q);
          var b = this.generateExpression(h.expression, n.OptionalChaining, m);
          return be(b, n.OptionalChaining, y);
        },
        NewExpression: function(h, y, m) {
          var b, D, V, N, K;
          if (D = h.arguments.length, K = m & ye && !v && D === 0 ? st : te, b = me(
            "new",
            this.generateExpression(h.callee, n.New, K)
          ), !(m & ye) || v || D > 0) {
            for (b.push("("), V = 0, N = D; V < N; ++V)
              b.push(this.generateExpression(h.arguments[V], n.Assignment, j)), V + 1 < N && b.push("," + A);
            b.push(")");
          }
          return be(b, n.New, y);
        },
        MemberExpression: function(h, y, m) {
          var b, D;
          return b = [this.generateExpression(h.object, n.Call, m & Q ? ht : te)], h.computed ? (h.optional && b.push("?."), b.push("["), b.push(this.generateExpression(h.property, n.Sequence, m & Q ? j : st)), b.push("]")) : (!h.optional && h.object.type === t.Literal && typeof h.object.value == "number" && (D = Fe(b).toString(), D.indexOf(".") < 0 && !/[eExX]/.test(D) && u.code.isDecimalDigit(D.charCodeAt(D.length - 1)) && !(D.length >= 2 && D.charCodeAt(0) === 48) && b.push(" ")), b.push(h.optional ? "?." : "."), b.push(Ie(h.property))), be(b, n.Member, y);
        },
        MetaProperty: function(h, y, m) {
          var b;
          return b = [], b.push(typeof h.meta == "string" ? h.meta : Ie(h.meta)), b.push("."), b.push(typeof h.property == "string" ? h.property : Ie(h.property)), be(b, n.Member, y);
        },
        UnaryExpression: function(h, y, m) {
          var b, D, V, N, K;
          return D = this.generateExpression(h.argument, n.Unary, j), A === "" ? b = me(h.operator, D) : (b = [h.operator], h.operator.length > 2 ? b = me(b, D) : (N = Fe(b).toString(), K = N.charCodeAt(N.length - 1), V = D.toString().charCodeAt(0), ((K === 43 || K === 45) && K === V || u.code.isIdentifierPartES5(K) && u.code.isIdentifierPartES5(V)) && b.push(Oe()), b.push(D))), be(b, n.Unary, y);
        },
        YieldExpression: function(h, y, m) {
          var b;
          return h.delegate ? b = "yield*" : b = "yield", h.argument && (b = me(
            b,
            this.generateExpression(h.argument, n.Yield, j)
          )), be(b, n.Yield, y);
        },
        AwaitExpression: function(h, y, m) {
          var b = me(
            h.all ? "await*" : "await",
            this.generateExpression(h.argument, n.Await, j)
          );
          return be(b, n.Await, y);
        },
        UpdateExpression: function(h, y, m) {
          return h.prefix ? be(
            [
              h.operator,
              this.generateExpression(h.argument, n.Unary, j)
            ],
            n.Unary,
            y
          ) : be(
            [
              this.generateExpression(h.argument, n.Postfix, j),
              h.operator
            ],
            n.Postfix,
            y
          );
        },
        FunctionExpression: function(h, y, m) {
          var b = [
            _t(h, !0),
            "function"
          ];
          return h.id ? (b.push(Xt(h) || Oe()), b.push(Ie(h.id))) : b.push(Xt(h) || A), b.push(this.generateFunctionBody(h)), b;
        },
        ArrayPattern: function(h, y, m) {
          return this.ArrayExpression(h, y, m, !0);
        },
        ArrayExpression: function(h, y, m, b) {
          var D, V, N = this;
          return h.elements.length ? (V = b ? !1 : h.elements.length > 1, D = ["[", V ? C : ""], He(function(K) {
            var $, we;
            for ($ = 0, we = h.elements.length; $ < we; ++$)
              h.elements[$] ? (D.push(V ? K : ""), D.push(N.generateExpression(h.elements[$], n.Assignment, j))) : (V && D.push(K), $ + 1 === we && D.push(",")), $ + 1 < we && D.push("," + (V ? C : A));
          }), V && !re(Fe(D).toString()) && D.push(C), D.push(V ? o : ""), D.push("]"), D) : "[]";
        },
        RestElement: function(h, y, m) {
          return "..." + this.generatePattern(h.argument);
        },
        ClassExpression: function(h, y, m) {
          var b, D;
          return b = ["class"], h.id && (b = me(b, this.generateExpression(h.id, n.Sequence, j))), h.superClass && (D = me("extends", this.generateExpression(h.superClass, n.Unary, j)), b = me(b, D)), b.push(A), b.push(this.generateStatement(h.body, Ne)), b;
        },
        MethodDefinition: function(h, y, m) {
          var b, D;
          return h.static ? b = ["static" + A] : b = [], h.kind === "get" || h.kind === "set" ? D = [
            me(h.kind, this.generatePropertyKey(h.key, h.computed)),
            this.generateFunctionBody(h.value)
          ] : D = [
            Zs(h),
            this.generatePropertyKey(h.key, h.computed),
            this.generateFunctionBody(h.value)
          ], me(b, D);
        },
        Property: function(h, y, m) {
          return h.kind === "get" || h.kind === "set" ? [
            h.kind,
            Oe(),
            this.generatePropertyKey(h.key, h.computed),
            this.generateFunctionBody(h.value)
          ] : h.shorthand ? h.value.type === "AssignmentPattern" ? this.AssignmentPattern(h.value, n.Sequence, j) : this.generatePropertyKey(h.key, h.computed) : h.method ? [
            Zs(h),
            this.generatePropertyKey(h.key, h.computed),
            this.generateFunctionBody(h.value)
          ] : [
            this.generatePropertyKey(h.key, h.computed),
            ":" + A,
            this.generateExpression(h.value, n.Assignment, j)
          ];
        },
        ObjectExpression: function(h, y, m) {
          var b, D, V, N = this;
          return h.properties.length ? (b = h.properties.length > 1, He(function() {
            V = N.generateExpression(h.properties[0], n.Sequence, j);
          }), !b && !At(Fe(V).toString()) ? ["{", A, V, A, "}"] : (He(function(K) {
            var $, we;
            if (D = ["{", C, K, V], b)
              for (D.push("," + C), $ = 1, we = h.properties.length; $ < we; ++$)
                D.push(K), D.push(N.generateExpression(h.properties[$], n.Sequence, j)), $ + 1 < we && D.push("," + C);
          }), re(Fe(D).toString()) || D.push(C), D.push(o), D.push("}"), D)) : "{}";
        },
        AssignmentPattern: function(h, y, m) {
          return this.generateAssignment(h.left, h.right, "=", y, m);
        },
        ObjectPattern: function(h, y, m) {
          var b, D, V, N, K, $ = this;
          if (!h.properties.length)
            return "{}";
          if (N = !1, h.properties.length === 1)
            K = h.properties[0], K.type === t.Property && K.value.type !== t.Identifier && (N = !0);
          else
            for (D = 0, V = h.properties.length; D < V; ++D)
              if (K = h.properties[D], K.type === t.Property && !K.shorthand) {
                N = !0;
                break;
              }
          return b = ["{", N ? C : ""], He(function(we) {
            var it, Pn;
            for (it = 0, Pn = h.properties.length; it < Pn; ++it)
              b.push(N ? we : ""), b.push($.generateExpression(h.properties[it], n.Sequence, j)), it + 1 < Pn && b.push("," + (N ? C : A));
          }), N && !re(Fe(b).toString()) && b.push(C), b.push(N ? o : ""), b.push("}"), b;
        },
        ThisExpression: function(h, y, m) {
          return "this";
        },
        Super: function(h, y, m) {
          return "super";
        },
        Identifier: function(h, y, m) {
          return Ie(h);
        },
        ImportDefaultSpecifier: function(h, y, m) {
          return Ie(h.id || h.local);
        },
        ImportNamespaceSpecifier: function(h, y, m) {
          var b = ["*"], D = h.id || h.local;
          return D && b.push(A + "as" + Oe() + Ie(D)), b;
        },
        ImportSpecifier: function(h, y, m) {
          var b = h.imported, D = [b.name], V = h.local;
          return V && V.name !== b.name && D.push(Oe() + "as" + Oe() + Ie(V)), D;
        },
        ExportSpecifier: function(h, y, m) {
          var b = h.local, D = [b.name], V = h.exported;
          return V && V.name !== b.name && D.push(Oe() + "as" + Oe() + Ie(V)), D;
        },
        Literal: function(h, y, m) {
          var b;
          if (h.hasOwnProperty("raw") && F && w.raw)
            try {
              if (b = F(h.raw).body[0].expression, b.type === t.Literal && b.value === h.value)
                return h.raw;
            } catch {
            }
          return h.regex ? "/" + h.regex.pattern + "/" + h.regex.flags : typeof h.value == "bigint" ? h.value.toString() + "n" : h.bigint ? h.bigint + "n" : h.value === null ? "null" : typeof h.value == "string" ? xt(h.value) : typeof h.value == "number" ? fe(h.value) : typeof h.value == "boolean" ? h.value ? "true" : "false" : bt(h.value);
        },
        GeneratorExpression: function(h, y, m) {
          return this.ComprehensionExpression(h, y, m);
        },
        ComprehensionExpression: function(h, y, m) {
          var b, D, V, N, K = this;
          return b = h.type === t.GeneratorExpression ? ["("] : ["["], w.moz.comprehensionExpressionStartsWithAssignment && (N = this.generateExpression(h.body, n.Assignment, j), b.push(N)), h.blocks && He(function() {
            for (D = 0, V = h.blocks.length; D < V; ++D)
              N = K.generateExpression(h.blocks[D], n.Sequence, j), D > 0 || w.moz.comprehensionExpressionStartsWithAssignment ? b = me(b, N) : b.push(N);
          }), h.filter && (b = me(b, "if" + A), N = this.generateExpression(h.filter, n.Sequence, j), b = me(b, ["(", N, ")"])), w.moz.comprehensionExpressionStartsWithAssignment || (N = this.generateExpression(h.body, n.Assignment, j), b = me(b, N)), b.push(h.type === t.GeneratorExpression ? ")" : "]"), b;
        },
        ComprehensionBlock: function(h, y, m) {
          var b;
          return h.left.type === t.VariableDeclaration ? b = [
            h.left.kind,
            Oe(),
            this.generateStatement(h.left.declarations[0], De)
          ] : b = this.generateExpression(h.left, n.Call, j), b = me(b, h.of ? "of" : "in"), b = me(b, this.generateExpression(h.right, n.Sequence, j)), ["for" + A + "(", b, ")"];
        },
        SpreadElement: function(h, y, m) {
          return [
            "...",
            this.generateExpression(h.argument, n.Assignment, j)
          ];
        },
        TaggedTemplateExpression: function(h, y, m) {
          var b = ht;
          m & Q || (b = te);
          var D = [
            this.generateExpression(h.tag, n.Call, b),
            this.generateExpression(h.quasi, n.Primary, xe)
          ];
          return be(D, n.TaggedTemplate, y);
        },
        TemplateElement: function(h, y, m) {
          return h.value.raw;
        },
        TemplateLiteral: function(h, y, m) {
          var b, D, V;
          for (b = ["`"], D = 0, V = h.quasis.length; D < V; ++D)
            b.push(this.generateExpression(h.quasis[D], n.Primary, j)), D + 1 < V && (b.push("${" + A), b.push(this.generateExpression(h.expressions[D], n.Sequence, j)), b.push(A + "}"));
          return b.push("`"), b;
        },
        ModuleSpecifier: function(h, y, m) {
          return this.Literal(h, y, m);
        },
        ImportExpression: function(h, y, m) {
          return be([
            "import(",
            this.generateExpression(h.source, n.Assignment, j),
            ")"
          ], n.Call, y);
        }
      }, U(Ee.prototype, Ee.Expression), Ee.prototype.generateExpression = function(h, y, m) {
        var b, D;
        return D = h.type || t.Property, w.verbatim && h.hasOwnProperty(w.verbatim) ? je(h, y) : (b = this[D](h, y, m), w.comment && (b = Rn(h, b)), Fe(b, h));
      }, Ee.prototype.generateStatement = function(h, y) {
        var m, b;
        return m = this[h.type](h, y), w.comment && (m = Rn(h, m)), b = Fe(m).toString(), h.type === t.Program && !G && C === "" && b.charAt(b.length - 1) === `
` && (m = B ? Fe(m).replaceRight(/\s+$/, "") : b.replace(/\s+$/, "")), Fe(m, h);
      };
      function Ui(h) {
        var y;
        if (y = new Ee(), I(h))
          return y.generateStatement(h, ne);
        if (J(h))
          return y.generateExpression(h, n.Sequence, j);
        throw new Error("Unknown node type: " + h.type);
      }
      function Ji(h, y) {
        var m = he(), b, D;
        return y != null ? (typeof y.indent == "string" && (m.format.indent.style = y.indent), typeof y.base == "number" && (m.format.indent.base = y.base), y = ze(m, y), a = y.format.indent.style, typeof y.base == "string" ? o = y.base : o = Le(a, y.format.indent.base)) : (y = m, a = y.format.indent.style, o = Le(a, y.format.indent.base)), c = y.format.json, l = y.format.renumber, p = c ? !1 : y.format.hexadecimal, d = c ? "double" : y.format.quotes, g = y.format.escapeless, C = y.format.newline, A = y.format.space, y.format.compact && (C = A = a = o = ""), v = y.format.parentheses, k = y.format.semicolons, G = y.format.safeConcatenation, R = y.directive, F = c ? null : y.parse, B = y.sourceMap, _ = y.sourceCode, X = y.format.preserveBlankLines && _ !== null, w = y, B && (e.browser ? s = EE.sourceMap.SourceNode : s = TE().SourceNode), b = Ui(h), B ? (D = b.toStringWithSourceMap({
          file: y.file,
          sourceRoot: y.sourceMapRoot
        }), y.sourceContent && D.map.setSourceContent(
          y.sourceMap,
          y.sourceContent
        ), y.sourceMapWithCode ? D : D.map.toString()) : (D = { code: b.toString(), map: null }, y.sourceMapWithCode ? D : D.code);
      }
      Y = {
        indent: {
          style: "",
          base: 0
        },
        renumber: !0,
        hexadecimal: !0,
        quotes: "auto",
        escapeless: !0,
        compact: !0,
        parentheses: !1,
        semicolons: !1
      }, Z = he().format, e.version = IE.version, e.generate = Ji, e.attachComments = i.attachComments, e.Precedence = ze({}, n), e.browser = !1, e.FORMAT_MINIFY = Y, e.FORMAT_DEFAULTS = Z;
    })();
  }(hu)), hu;
}
var zE = WE();
const UM = /* @__PURE__ */ HM(zE);
class HE {
  constructor() {
    this.should_skip = !1, this.should_remove = !1, this.replacement = null, this.context = {
      skip: () => this.should_skip = !0,
      remove: () => this.should_remove = !0,
      replace: (t) => this.replacement = t
    };
  }
  /**
   * @template {Node} Parent
   * @param {Parent | null | undefined} parent
   * @param {keyof Parent | null | undefined} prop
   * @param {number | null | undefined} index
   * @param {Node} node
   */
  replace(t, n, r, s) {
    t && n && (r != null ? t[n][r] = s : t[n] = s);
  }
  /**
   * @template {Node} Parent
   * @param {Parent | null | undefined} parent
   * @param {keyof Parent | null | undefined} prop
   * @param {number | null | undefined} index
   */
  remove(t, n, r) {
    t && n && (r != null ? t[n].splice(r, 1) : delete t[n]);
  }
}
class KE extends HE {
  /**
   *
   * @param {SyncHandler} [enter]
   * @param {SyncHandler} [leave]
   */
  constructor(t, n) {
    super(), this.should_skip = !1, this.should_remove = !1, this.replacement = null, this.context = {
      skip: () => this.should_skip = !0,
      remove: () => this.should_remove = !0,
      replace: (r) => this.replacement = r
    }, this.enter = t, this.leave = n;
  }
  /**
   * @template {Node} Parent
   * @param {Node} node
   * @param {Parent | null} parent
   * @param {keyof Parent} [prop]
   * @param {number | null} [index]
   * @returns {Node | null}
   */
  visit(t, n, r, s) {
    if (t) {
      if (this.enter) {
        const u = this.should_skip, o = this.should_remove, a = this.replacement;
        this.should_skip = !1, this.should_remove = !1, this.replacement = null, this.enter.call(this.context, t, n, r, s), this.replacement && (t = this.replacement, this.replace(n, r, s, t)), this.should_remove && this.remove(n, r, s);
        const c = this.should_skip, l = this.should_remove;
        if (this.should_skip = u, this.should_remove = o, this.replacement = a, c) return t;
        if (l) return null;
      }
      let i;
      for (i in t) {
        const u = t[i];
        if (u && typeof u == "object")
          if (Array.isArray(u)) {
            const o = (
              /** @type {Array<unknown>} */
              u
            );
            for (let a = 0; a < o.length; a += 1) {
              const c = o[a];
              el(c) && (this.visit(c, t, i, a) || a--);
            }
          } else el(u) && this.visit(u, t, i, null);
      }
      if (this.leave) {
        const u = this.replacement, o = this.should_remove;
        this.replacement = null, this.should_remove = !1, this.leave.call(this.context, t, n, r, s), this.replacement && (t = this.replacement, this.replace(n, r, s, t)), this.should_remove && this.remove(n, r, s);
        const a = this.should_remove;
        if (this.replacement = u, this.should_remove = o, a) return null;
      }
    }
    return t;
  }
}
function el(e) {
  return e !== null && typeof e == "object" && "type" in e && typeof e.type == "string";
}
function JM(e, { enter: t, leave: n }) {
  return new KE(t, n).visit(e, null);
}
let qM = /* @__PURE__ */ new Map();
function BG(e, t) {
  qM.set(e, t);
}
function ks() {
  return qM;
}
const QM = [];
function Bi(e) {
  QM.push(e);
}
function YE() {
  return QM.flat(1 / 0);
}
function OE(e, t = {}) {
  t = {
    wrapAsync: !1,
    addReturn: !0,
    emitMiniLocations: !0,
    emitWidgets: !0,
    ...t
  };
  const { wrapAsync: n, addReturn: r, emitMiniLocations: s, emitWidgets: i } = t, u = [];
  let o = FE(e, {
    ecmaVersion: 2022,
    allowAwaitOutsideFunction: !0,
    locations: !0,
    onComment: u
  }), a = JE(u, e.length);
  const l = { options: t, input: e, miniDisableRanges: a, labels: [] }, p = YE().map((v) => v.walk?.(l));
  JM(o, {
    enter(v, k, G, R) {
      for (const w of p)
        if (w?.enter?.call(this, v, k, G, R))
          return;
      if (jE(v))
        return this.replace(UE(v));
    },
    leave(v, k, G, R) {
      for (const w of p)
        if (w?.leave?.call(this, v, k, G, R))
          return;
    }
  });
  let { body: d } = o;
  const g = {
    type: "ExpressionStatement",
    expression: {
      type: "Identifier",
      name: "silence"
    }
  };
  if (d.length ? d?.[d.length - 1]?.expression || d.push(g) : (console.warn("empty body -> fallback to silence"), d.push(g)), r) {
    const { expression: v } = d[d.length - 1];
    d[d.length - 1] = {
      type: "ReturnStatement",
      argument: v
    };
  }
  let C = UM.generate(o);
  if (n && (C = `(async ()=>{${C}})()`), !s)
    return { output: C };
  let A;
  return { options: t, input: e, miniDisableRanges: a, ...A } = l, { output: C, ...A };
}
function jE(e) {
  return e.type === "LabeledStatement";
}
function UE(e) {
  return {
    type: "ExpressionStatement",
    expression: {
      type: "CallExpression",
      callee: {
        type: "MemberExpression",
        object: e.body.expression,
        property: {
          type: "Identifier",
          name: "p"
        }
      },
      arguments: [
        {
          type: "Literal",
          value: e.label.name,
          raw: `'${e.label.name}'`
        }
      ]
    }
  };
}
function JE(e, t) {
  const n = [], r = [];
  for (const s of e) {
    const i = s.value.trim();
    if (i.startsWith("mini-off"))
      r.push(s.start);
    else if (i.startsWith("mini-on")) {
      const u = r.pop();
      n.push([u, s.end]);
    }
  }
  for (; r.length; ) {
    const s = r.pop();
    n.push([s, t]);
  }
  return n;
}
function to(e) {
  return UM.generate(e, { format: { semicolons: !1 } });
}
function qE(e) {
  if (e.type !== "CallExpression")
    return !1;
  const t = e.callee;
  return t.type === "Identifier" ? t.name === "S" : t.type === "MemberExpression" && !t.computed ? t.property?.name === "S" : !1;
}
function $M(e) {
  if (e.type !== "CallExpression")
    return !1;
  const t = e.callee;
  if (t.type !== "Identifier" || t.name !== QE())
    return !1;
  const n = e.arguments?.[0];
  return n?.type === "Literal" && typeof n.value == "string";
}
function QE() {
  return ks().get("minilang")?.name || "m";
}
function $E(e, t, n, r) {
  const s = n.get(e);
  if (!s || !s.parent)
    return t;
  const { parent: i, prop: u, index: o } = s;
  return Array.isArray(i[u]) ? i[u][o] = t : i[u] = t, n.set(t, { parent: i, prop: u, index: o }), r;
}
function tl(e) {
  if (typeof e.start == "number")
    return e.start;
  if ($M(e)) {
    const t = e.arguments?.[1];
    if (t?.type === "Literal" && typeof t.value == "number")
      return t.value;
  }
  return 0;
}
function ew(e) {
  return {
    type: "MemberExpression",
    object: { type: "Identifier", name: "pat" },
    property: { type: "Literal", value: e },
    computed: !0,
    optional: !1
  };
}
function tw(e) {
  if (qE(e)) {
    const t = e.arguments?.[0];
    if (!t)
      throw new Error("S(...) requires an argument");
    return t;
  }
  return $M(e) ? e : null;
}
function nl(e) {
  return JSON.parse(JSON.stringify(e));
}
function nw(e) {
  const t = nl(e), n = /* @__PURE__ */ new Map(), r = [];
  if (JM(t, {
    enter(o, a, c, l) {
      n.set(o, { parent: a, prop: c, index: l });
      const p = tw(o);
      p && (r.push({ node: o, patternExpr: p }), this.skip());
    }
  }), !r.length)
    return { template: to(t), patternExprs: [] };
  r.sort((o, a) => tl(o.node) - tl(a.node));
  const s = r.map(({ patternExpr: o }) => nl(o));
  let i = t;
  return r.forEach(({ node: o }, a) => {
    i = $E(o, ew(a), n, i);
  }), { template: to(i), patternExprs: s };
}
const rw = {
  walk: (e) => ({
    leave: function(t, n, r, s) {
      if (!sw(t)) return;
      let [i, ...u] = t.arguments;
      if (!i) throw new Error("K(...) requires an expression");
      iw(i) && (i = {
        type: "CallExpression",
        callee: i,
        arguments: [],
        optional: !1
      });
      const { template: o, patternExprs: a } = nw(i);
      if (a.length) {
        const d = [
          /*{ type: 'Literal', value: language },*/
          { type: "Literal", value: o },
          ...a,
          ...u
        ];
        let g = t.callee;
        return g.type === "ChainExpression" && (g = g.expression), g.type === "MemberExpression" ? this.replace({
          type: "CallExpression",
          callee: rl(g.object),
          arguments: d,
          optional: !1
        }) : this.replace({
          type: "CallExpression",
          callee: { type: "Identifier", name: "worklet" },
          arguments: d,
          optional: !1
        });
      }
      const l = [
        /*{ type: 'Literal', value: language },*/
        { type: "Literal", value: to(i) },
        ...u
      ];
      let p = t.callee;
      return p.type === "ChainExpression" && (p = p.expression), p.type === "MemberExpression" ? this.replace({
        type: "CallExpression",
        callee: rl(p.object),
        arguments: l,
        optional: !1
      }) : this.replace({
        type: "CallExpression",
        callee: { type: "Identifier", name: "worklet" },
        arguments: l,
        optional: !1
      });
    }
  })
};
Bi(rw);
function sw(e) {
  if (e.type !== "CallExpression") return !1;
  let t = e.callee;
  return t.type === "ChainExpression" && (t = t.expression), t.type === "MemberExpression" ? !t.computed && t.property?.name === "K" : t.type === "Identifier" && t.name === "K";
}
function iw(e) {
  return e.type !== "ArrowFunctionExpression" && e.type !== "FunctionExpression" || e.params.length ? !1 : e.body?.type === "BlockStatement";
}
function rl(e) {
  return {
    type: "MemberExpression",
    object: e,
    property: { type: "Identifier", name: "worklet" },
    computed: !1,
    optional: !1
  };
}
function uw(e, t) {
  function n() {
    this.constructor = e;
  }
  n.prototype = t.prototype, e.prototype = new n();
}
function cr(e, t, n, r) {
  var s = Error.call(this, e);
  return Object.setPrototypeOf && Object.setPrototypeOf(s, cr.prototype), s.expected = t, s.found = n, s.location = r, s.name = "SyntaxError", s;
}
uw(cr, Error);
function vu(e, t, n) {
  return n = n || " ", e.length > t ? e : (t -= e.length, n += n.repeat(t), e + n.slice(0, t));
}
cr.prototype.format = function(e) {
  var t = "Error: " + this.message;
  if (this.location) {
    var n = null, r;
    for (r = 0; r < e.length; r++)
      if (e[r].source === this.location.source) {
        n = e[r].text.split(/\r\n|\n|\r/g);
        break;
      }
    var s = this.location.start, i = this.location.source && typeof this.location.source.offset == "function" ? this.location.source.offset(s) : s, u = this.location.source + ":" + i.line + ":" + i.column;
    if (n) {
      var o = this.location.end, a = vu("", i.line.toString().length, " "), c = n[s.line - 1], l = s.line === o.line ? o.column : c.length + 1, p = l - s.column || 1;
      t += `
 --> ` + u + `
` + a + ` |
` + i.line + " | " + c + `
` + a + " | " + vu("", s.column - 1, " ") + vu("", p, "^");
    } else
      t += `
 at ` + u;
  }
  return t;
};
cr.buildMessage = function(e, t) {
  var n = {
    literal: function(c) {
      return '"' + s(c.text) + '"';
    },
    class: function(c) {
      var l = c.parts.map(function(p) {
        return Array.isArray(p) ? i(p[0]) + "-" + i(p[1]) : i(p);
      });
      return "[" + (c.inverted ? "^" : "") + l.join("") + "]";
    },
    any: function() {
      return "any character";
    },
    end: function() {
      return "end of input";
    },
    other: function(c) {
      return c.description;
    }
  };
  function r(c) {
    return c.charCodeAt(0).toString(16).toUpperCase();
  }
  function s(c) {
    return c.replace(/\\/g, "\\\\").replace(/"/g, '\\"').replace(/\0/g, "\\0").replace(/\t/g, "\\t").replace(/\n/g, "\\n").replace(/\r/g, "\\r").replace(/[\x00-\x0F]/g, function(l) {
      return "\\x0" + r(l);
    }).replace(/[\x10-\x1F\x7F-\x9F]/g, function(l) {
      return "\\x" + r(l);
    });
  }
  function i(c) {
    return c.replace(/\\/g, "\\\\").replace(/\]/g, "\\]").replace(/\^/g, "\\^").replace(/-/g, "\\-").replace(/\0/g, "\\0").replace(/\t/g, "\\t").replace(/\n/g, "\\n").replace(/\r/g, "\\r").replace(/[\x00-\x0F]/g, function(l) {
      return "\\x0" + r(l);
    }).replace(/[\x10-\x1F\x7F-\x9F]/g, function(l) {
      return "\\x" + r(l);
    });
  }
  function u(c) {
    return n[c.type](c);
  }
  function o(c) {
    var l = c.map(u), p, d;
    if (l.sort(), l.length > 0) {
      for (p = 1, d = 1; p < l.length; p++)
        l[p - 1] !== l[p] && (l[d] = l[p], d++);
      l.length = d;
    }
    switch (l.length) {
      case 1:
        return l[0];
      case 2:
        return l[0] + " or " + l[1];
      default:
        return l.slice(0, -1).join(", ") + ", or " + l[l.length - 1];
    }
  }
  function a(c) {
    return c ? '"' + s(c) + '"' : "end of input";
  }
  return "Expected " + o(e) + " but " + a(t) + " found.";
};
function e3(e, t) {
  t = t !== void 0 ? t : {};
  var n = {}, r = t.grammarSource, s = { start: ec }, i = ec, u = ".", o = "-", a = "0", c = ",", l = "|", p = "[", d = "]", g = "{", C = "}", A = "%", v = "<", k = ">", G = "!", R = "(", w = ")", F = "/", B = "*", _ = "?", X = ":", Y = "..", Z = "^", J = "struct", I = "target", z = "euclid", Q = "slow", ye = "rotL", ue = "rotR", ae = "fast", se = "scale", Te = "//", nt = "cat", ht = "$", j = "setcps", te = "setbpm", xe = "hush", st = /^[1-9]/, ne = /^[eE]/, Ne = /^[+\-]/, De = /^[0-9]/, Xe = /^[ \n\r\t\xA0]/, at = /^["']/, he = /^[#\--.0-9A-Z\^-_a-z~\xAA\xB5\xBA\xC0-\xD6\xD8-\xF6\xF8-\u02C1\u02C6-\u02D1\u02E0-\u02E4\u02EC\u02EE\u0370-\u0374\u0376-\u0377\u037A-\u037D\u037F\u0386\u0388-\u038A\u038C\u038E-\u03A1\u03A3-\u03F5\u03F7-\u0481\u048A-\u052F\u0531-\u0556\u0559\u0560-\u0588\u05D0-\u05EA\u05EF-\u05F2\u0620-\u064A\u066E-\u066F\u0671-\u06D3\u06D5\u06E5-\u06E6\u06EE-\u06EF\u06FA-\u06FC\u06FF\u0710\u0712-\u072F\u074D-\u07A5\u07B1\u07CA-\u07EA\u07F4-\u07F5\u07FA\u0800-\u0815\u081A\u0824\u0828\u0840-\u0858\u0860-\u086A\u08A0-\u08B4\u08B6-\u08BD\u0904-\u0939\u093D\u0950\u0958-\u0961\u0971-\u0980\u0985-\u098C\u098F-\u0990\u0993-\u09A8\u09AA-\u09B0\u09B2\u09B6-\u09B9\u09BD\u09CE\u09DC-\u09DD\u09DF-\u09E1\u09F0-\u09F1\u09FC\u0A05-\u0A0A\u0A0F-\u0A10\u0A13-\u0A28\u0A2A-\u0A30\u0A32-\u0A33\u0A35-\u0A36\u0A38-\u0A39\u0A59-\u0A5C\u0A5E\u0A72-\u0A74\u0A85-\u0A8D\u0A8F-\u0A91\u0A93-\u0AA8\u0AAA-\u0AB0\u0AB2-\u0AB3\u0AB5-\u0AB9\u0ABD\u0AD0\u0AE0-\u0AE1\u0AF9\u0B05-\u0B0C\u0B0F-\u0B10\u0B13-\u0B28\u0B2A-\u0B30\u0B32-\u0B33\u0B35-\u0B39\u0B3D\u0B5C-\u0B5D\u0B5F-\u0B61\u0B71\u0B83\u0B85-\u0B8A\u0B8E-\u0B90\u0B92-\u0B95\u0B99-\u0B9A\u0B9C\u0B9E-\u0B9F\u0BA3-\u0BA4\u0BA8-\u0BAA\u0BAE-\u0BB9\u0BD0\u0C05-\u0C0C\u0C0E-\u0C10\u0C12-\u0C28\u0C2A-\u0C39\u0C3D\u0C58-\u0C5A\u0C60-\u0C61\u0C80\u0C85-\u0C8C\u0C8E-\u0C90\u0C92-\u0CA8\u0CAA-\u0CB3\u0CB5-\u0CB9\u0CBD\u0CDE\u0CE0-\u0CE1\u0CF1-\u0CF2\u0D05-\u0D0C\u0D0E-\u0D10\u0D12-\u0D3A\u0D3D\u0D4E\u0D54-\u0D56\u0D5F-\u0D61\u0D7A-\u0D7F\u0D85-\u0D96\u0D9A-\u0DB1\u0DB3-\u0DBB\u0DBD\u0DC0-\u0DC6\u0E01-\u0E30\u0E32-\u0E33\u0E40-\u0E46\u0E81-\u0E82\u0E84\u0E87-\u0E88\u0E8A\u0E8D\u0E94-\u0E97\u0E99-\u0E9F\u0EA1-\u0EA3\u0EA5\u0EA7\u0EAA-\u0EAB\u0EAD-\u0EB0\u0EB2-\u0EB3\u0EBD\u0EC0-\u0EC4\u0EC6\u0EDC-\u0EDF\u0F00\u0F40-\u0F47\u0F49-\u0F6C\u0F88-\u0F8C\u1000-\u102A\u103F\u1050-\u1055\u105A-\u105D\u1061\u1065-\u1066\u106E-\u1070\u1075-\u1081\u108E\u10A0-\u10C5\u10C7\u10CD\u10D0-\u10FA\u10FC-\u1248\u124A-\u124D\u1250-\u1256\u1258\u125A-\u125D\u1260-\u1288\u128A-\u128D\u1290-\u12B0\u12B2-\u12B5\u12B8-\u12BE\u12C0\u12C2-\u12C5\u12C8-\u12D6\u12D8-\u1310\u1312-\u1315\u1318-\u135A\u1380-\u138F\u13A0-\u13F5\u13F8-\u13FD\u1401-\u166C\u166F-\u167F\u1681-\u169A\u16A0-\u16EA\u16EE-\u16F8\u1700-\u170C\u170E-\u1711\u1720-\u1731\u1740-\u1751\u1760-\u176C\u176E-\u1770\u1780-\u17B3\u17D7\u17DC\u1820-\u1878\u1880-\u1884\u1887-\u18A8\u18AA\u18B0-\u18F5\u1900-\u191E\u1950-\u196D\u1970-\u1974\u1980-\u19AB\u19B0-\u19C9\u1A00-\u1A16\u1A20-\u1A54\u1AA7\u1B05-\u1B33\u1B45-\u1B4B\u1B83-\u1BA0\u1BAE-\u1BAF\u1BBA-\u1BE5\u1C00-\u1C23\u1C4D-\u1C4F\u1C5A-\u1C7D\u1C80-\u1C88\u1C90-\u1CBA\u1CBD-\u1CBF\u1CE9-\u1CEC\u1CEE-\u1CF1\u1CF5-\u1CF6\u1D00-\u1DBF\u1E00-\u1F15\u1F18-\u1F1D\u1F20-\u1F45\u1F48-\u1F4D\u1F50-\u1F57\u1F59\u1F5B\u1F5D\u1F5F-\u1F7D\u1F80-\u1FB4\u1FB6-\u1FBC\u1FBE\u1FC2-\u1FC4\u1FC6-\u1FCC\u1FD0-\u1FD3\u1FD6-\u1FDB\u1FE0-\u1FEC\u1FF2-\u1FF4\u1FF6-\u1FFC\u2071\u207F\u2090-\u209C\u2102\u2107\u210A-\u2113\u2115\u2119-\u211D\u2124\u2126\u2128\u212A-\u212D\u212F-\u2139\u213C-\u213F\u2145-\u2149\u214E\u2160-\u2188\u2C00-\u2C2E\u2C30-\u2C5E\u2C60-\u2CE4\u2CEB-\u2CEE\u2CF2-\u2CF3\u2D00-\u2D25\u2D27\u2D2D\u2D30-\u2D67\u2D6F\u2D80-\u2D96\u2DA0-\u2DA6\u2DA8-\u2DAE\u2DB0-\u2DB6\u2DB8-\u2DBE\u2DC0-\u2DC6\u2DC8-\u2DCE\u2DD0-\u2DD6\u2DD8-\u2DDE\u2E2F\u3005-\u3007\u3021-\u3029\u3031-\u3035\u3038-\u303C\u3041-\u3096\u309D-\u309F\u30A1-\u30FA\u30FC-\u30FF\u3105-\u312F\u3131-\u318E\u31A0-\u31BA\u31F0-\u31FF\u3400-\u4DB5\u4E00-\u9FEF\uA000-\uA48C\uA4D0-\uA4FD\uA500-\uA60C\uA610-\uA61F\uA62A-\uA62B\uA640-\uA66E\uA67F-\uA69D\uA6A0-\uA6EF\uA717-\uA71F\uA722-\uA788\uA78B-\uA7B9\uA7F7-\uA801\uA803-\uA805\uA807-\uA80A\uA80C-\uA822\uA840-\uA873\uA882-\uA8B3\uA8F2-\uA8F7\uA8FB\uA8FD-\uA8FE\uA90A-\uA925\uA930-\uA946\uA960-\uA97C\uA984-\uA9B2\uA9CF\uA9E0-\uA9E4\uA9E6-\uA9EF\uA9FA-\uA9FE\uAA00-\uAA28\uAA40-\uAA42\uAA44-\uAA4B\uAA60-\uAA76\uAA7A\uAA7E-\uAAAF\uAAB1\uAAB5-\uAAB6\uAAB9-\uAABD\uAAC0\uAAC2\uAADB-\uAADD\uAAE0-\uAAEA\uAAF2-\uAAF4\uAB01-\uAB06\uAB09-\uAB0E\uAB11-\uAB16\uAB20-\uAB26\uAB28-\uAB2E\uAB30-\uAB5A\uAB5C-\uAB65\uAB70-\uABE2\uAC00-\uD7A3\uD7B0-\uD7C6\uD7CB-\uD7FB\uF900-\uFA6D\uFA70-\uFAD9\uFB00-\uFB06\uFB13-\uFB17\uFB1D\uFB1F-\uFB28\uFB2A-\uFB36\uFB38-\uFB3C\uFB3E\uFB40-\uFB41\uFB43-\uFB44\uFB46-\uFBB1\uFBD3-\uFD3D\uFD50-\uFD8F\uFD92-\uFDC7\uFDF0-\uFDFB\uFE70-\uFE74\uFE76-\uFEFC\uFF21-\uFF3A\uFF41-\uFF5A\uFF66-\uFFBE\uFFC2-\uFFC7\uFFCA-\uFFCF\uFFD2-\uFFD7\uFFDA-\uFFDC]/, Le = /^[@_]/, At = /^[^\n]/, re = qi("number"), U = Ge(".", !1), ze = vn([["1", "9"]], !1, !1), fe = vn(["e", "E"], !1, !1), Re = vn(["+", "-"], !1, !1), bt = Ge("-", !1), on = Ge("0", !1), Zn = vn([["0", "9"]], !1, !1), an = qi("whitespace"), xt = vn([" ", `
`, "\r", "	", " "], !1, !1), An = Ge(",", !1), Fe = Ge("|", !1), Oe = vn(['"', "'"], !1, !1), me = qi('a letter, a number, "-", "#", ".", "^", "_"'), Je = vn(["#", ["-", "."], ["0", "9"], ["A", "Z"], ["^", "_"], ["a", "z"], "~", "ª", "µ", "º", ["À", "Ö"], ["Ø", "ö"], ["ø", "ˁ"], ["ˆ", "ˑ"], ["ˠ", "ˤ"], "ˬ", "ˮ", ["Ͱ", "ʹ"], ["Ͷ", "ͷ"], ["ͺ", "ͽ"], "Ϳ", "Ά", ["Έ", "Ί"], "Ό", ["Ύ", "Ρ"], ["Σ", "ϵ"], ["Ϸ", "ҁ"], ["Ҋ", "ԯ"], ["Ա", "Ֆ"], "ՙ", ["ՠ", "ֈ"], ["א", "ת"], ["ׯ", "ײ"], ["ؠ", "ي"], ["ٮ", "ٯ"], ["ٱ", "ۓ"], "ە", ["ۥ", "ۦ"], ["ۮ", "ۯ"], ["ۺ", "ۼ"], "ۿ", "ܐ", ["ܒ", "ܯ"], ["ݍ", "ޥ"], "ޱ", ["ߊ", "ߪ"], ["ߴ", "ߵ"], "ߺ", ["ࠀ", "ࠕ"], "ࠚ", "ࠤ", "ࠨ", ["ࡀ", "ࡘ"], ["ࡠ", "ࡪ"], ["ࢠ", "ࢴ"], ["ࢶ", "ࢽ"], ["ऄ", "ह"], "ऽ", "ॐ", ["क़", "ॡ"], ["ॱ", "ঀ"], ["অ", "ঌ"], ["এ", "ঐ"], ["ও", "ন"], ["প", "র"], "ল", ["শ", "হ"], "ঽ", "ৎ", ["ড়", "ঢ়"], ["য়", "ৡ"], ["ৰ", "ৱ"], "ৼ", ["ਅ", "ਊ"], ["ਏ", "ਐ"], ["ਓ", "ਨ"], ["ਪ", "ਰ"], ["ਲ", "ਲ਼"], ["ਵ", "ਸ਼"], ["ਸ", "ਹ"], ["ਖ਼", "ੜ"], "ਫ਼", ["ੲ", "ੴ"], ["અ", "ઍ"], ["એ", "ઑ"], ["ઓ", "ન"], ["પ", "ર"], ["લ", "ળ"], ["વ", "હ"], "ઽ", "ૐ", ["ૠ", "ૡ"], "ૹ", ["ଅ", "ଌ"], ["ଏ", "ଐ"], ["ଓ", "ନ"], ["ପ", "ର"], ["ଲ", "ଳ"], ["ଵ", "ହ"], "ଽ", ["ଡ଼", "ଢ଼"], ["ୟ", "ୡ"], "ୱ", "ஃ", ["அ", "ஊ"], ["எ", "ஐ"], ["ஒ", "க"], ["ங", "ச"], "ஜ", ["ஞ", "ட"], ["ண", "த"], ["ந", "ப"], ["ம", "ஹ"], "ௐ", ["అ", "ఌ"], ["ఎ", "ఐ"], ["ఒ", "న"], ["ప", "హ"], "ఽ", ["ౘ", "ౚ"], ["ౠ", "ౡ"], "ಀ", ["ಅ", "ಌ"], ["ಎ", "ಐ"], ["ಒ", "ನ"], ["ಪ", "ಳ"], ["ವ", "ಹ"], "ಽ", "ೞ", ["ೠ", "ೡ"], ["ೱ", "ೲ"], ["അ", "ഌ"], ["എ", "ഐ"], ["ഒ", "ഺ"], "ഽ", "ൎ", ["ൔ", "ൖ"], ["ൟ", "ൡ"], ["ൺ", "ൿ"], ["අ", "ඖ"], ["ක", "න"], ["ඳ", "ර"], "ල", ["ව", "ෆ"], ["ก", "ะ"], ["า", "ำ"], ["เ", "ๆ"], ["ກ", "ຂ"], "ຄ", ["ງ", "ຈ"], "ຊ", "ຍ", ["ດ", "ທ"], ["ນ", "ຟ"], ["ມ", "ຣ"], "ລ", "ວ", ["ສ", "ຫ"], ["ອ", "ະ"], ["າ", "ຳ"], "ຽ", ["ເ", "ໄ"], "ໆ", ["ໜ", "ໟ"], "ༀ", ["ཀ", "ཇ"], ["ཉ", "ཬ"], ["ྈ", "ྌ"], ["က", "ဪ"], "ဿ", ["ၐ", "ၕ"], ["ၚ", "ၝ"], "ၡ", ["ၥ", "ၦ"], ["ၮ", "ၰ"], ["ၵ", "ႁ"], "ႎ", ["Ⴀ", "Ⴥ"], "Ⴧ", "Ⴭ", ["ა", "ჺ"], ["ჼ", "ቈ"], ["ቊ", "ቍ"], ["ቐ", "ቖ"], "ቘ", ["ቚ", "ቝ"], ["በ", "ኈ"], ["ኊ", "ኍ"], ["ነ", "ኰ"], ["ኲ", "ኵ"], ["ኸ", "ኾ"], "ዀ", ["ዂ", "ዅ"], ["ወ", "ዖ"], ["ዘ", "ጐ"], ["ጒ", "ጕ"], ["ጘ", "ፚ"], ["ᎀ", "ᎏ"], ["Ꭰ", "Ᏽ"], ["ᏸ", "ᏽ"], ["ᐁ", "ᙬ"], ["ᙯ", "ᙿ"], ["ᚁ", "ᚚ"], ["ᚠ", "ᛪ"], ["ᛮ", "ᛸ"], ["ᜀ", "ᜌ"], ["ᜎ", "ᜑ"], ["ᜠ", "ᜱ"], ["ᝀ", "ᝑ"], ["ᝠ", "ᝬ"], ["ᝮ", "ᝰ"], ["ក", "ឳ"], "ៗ", "ៜ", ["ᠠ", "ᡸ"], ["ᢀ", "ᢄ"], ["ᢇ", "ᢨ"], "ᢪ", ["ᢰ", "ᣵ"], ["ᤀ", "ᤞ"], ["ᥐ", "ᥭ"], ["ᥰ", "ᥴ"], ["ᦀ", "ᦫ"], ["ᦰ", "ᧉ"], ["ᨀ", "ᨖ"], ["ᨠ", "ᩔ"], "ᪧ", ["ᬅ", "ᬳ"], ["ᭅ", "ᭋ"], ["ᮃ", "ᮠ"], ["ᮮ", "ᮯ"], ["ᮺ", "ᯥ"], ["ᰀ", "ᰣ"], ["ᱍ", "ᱏ"], ["ᱚ", "ᱽ"], ["ᲀ", "ᲈ"], ["Ა", "Ჺ"], ["Ჽ", "Ჿ"], ["ᳩ", "ᳬ"], ["ᳮ", "ᳱ"], ["ᳵ", "ᳶ"], ["ᴀ", "ᶿ"], ["Ḁ", "ἕ"], ["Ἐ", "Ἕ"], ["ἠ", "ὅ"], ["Ὀ", "Ὅ"], ["ὐ", "ὗ"], "Ὑ", "Ὓ", "Ὕ", ["Ὗ", "ώ"], ["ᾀ", "ᾴ"], ["ᾶ", "ᾼ"], "ι", ["ῂ", "ῄ"], ["ῆ", "ῌ"], ["ῐ", "ΐ"], ["ῖ", "Ί"], ["ῠ", "Ῥ"], ["ῲ", "ῴ"], ["ῶ", "ῼ"], "ⁱ", "ⁿ", ["ₐ", "ₜ"], "ℂ", "ℇ", ["ℊ", "ℓ"], "ℕ", ["ℙ", "ℝ"], "ℤ", "Ω", "ℨ", ["K", "ℭ"], ["ℯ", "ℹ"], ["ℼ", "ℿ"], ["ⅅ", "ⅉ"], "ⅎ", ["Ⅰ", "ↈ"], ["Ⰰ", "Ⱞ"], ["ⰰ", "ⱞ"], ["Ⱡ", "ⳤ"], ["Ⳬ", "ⳮ"], ["Ⳳ", "ⳳ"], ["ⴀ", "ⴥ"], "ⴧ", "ⴭ", ["ⴰ", "ⵧ"], "ⵯ", ["ⶀ", "ⶖ"], ["ⶠ", "ⶦ"], ["ⶨ", "ⶮ"], ["ⶰ", "ⶶ"], ["ⶸ", "ⶾ"], ["ⷀ", "ⷆ"], ["ⷈ", "ⷎ"], ["ⷐ", "ⷖ"], ["ⷘ", "ⷞ"], "ⸯ", ["々", "〇"], ["〡", "〩"], ["〱", "〵"], ["〸", "〼"], ["ぁ", "ゖ"], ["ゝ", "ゟ"], ["ァ", "ヺ"], ["ー", "ヿ"], ["ㄅ", "ㄯ"], ["ㄱ", "ㆎ"], ["ㆠ", "ㆺ"], ["ㇰ", "ㇿ"], ["㐀", "䶵"], ["一", "鿯"], ["ꀀ", "ꒌ"], ["ꓐ", "ꓽ"], ["ꔀ", "ꘌ"], ["ꘐ", "ꘟ"], ["ꘪ", "ꘫ"], ["Ꙁ", "ꙮ"], ["ꙿ", "ꚝ"], ["ꚠ", "ꛯ"], ["ꜗ", "ꜟ"], ["Ꜣ", "ꞈ"], ["Ꞌ", "ꞹ"], ["ꟷ", "ꠁ"], ["ꠃ", "ꠅ"], ["ꠇ", "ꠊ"], ["ꠌ", "ꠢ"], ["ꡀ", "ꡳ"], ["ꢂ", "ꢳ"], ["ꣲ", "ꣷ"], "ꣻ", ["ꣽ", "ꣾ"], ["ꤊ", "ꤥ"], ["ꤰ", "ꥆ"], ["ꥠ", "ꥼ"], ["ꦄ", "ꦲ"], "ꧏ", ["ꧠ", "ꧤ"], ["ꧦ", "ꧯ"], ["ꧺ", "ꧾ"], ["ꨀ", "ꨨ"], ["ꩀ", "ꩂ"], ["ꩄ", "ꩋ"], ["ꩠ", "ꩶ"], "ꩺ", ["ꩾ", "ꪯ"], "ꪱ", ["ꪵ", "ꪶ"], ["ꪹ", "ꪽ"], "ꫀ", "ꫂ", ["ꫛ", "ꫝ"], ["ꫠ", "ꫪ"], ["ꫲ", "ꫴ"], ["ꬁ", "ꬆ"], ["ꬉ", "ꬎ"], ["ꬑ", "ꬖ"], ["ꬠ", "ꬦ"], ["ꬨ", "ꬮ"], ["ꬰ", "ꭚ"], ["ꭜ", "ꭥ"], ["ꭰ", "ꯢ"], ["가", "힣"], ["ힰ", "ퟆ"], ["ퟋ", "ퟻ"], ["豈", "舘"], ["並", "龎"], ["ﬀ", "ﬆ"], ["ﬓ", "ﬗ"], "יִ", ["ײַ", "ﬨ"], ["שׁ", "זּ"], ["טּ", "לּ"], "מּ", ["נּ", "סּ"], ["ףּ", "פּ"], ["צּ", "ﮱ"], ["ﯓ", "ﴽ"], ["ﵐ", "ﶏ"], ["ﶒ", "ﷇ"], ["ﷰ", "ﷻ"], ["ﹰ", "ﹴ"], ["ﹶ", "ﻼ"], ["Ａ", "Ｚ"], ["ａ", "ｚ"], ["ｦ", "ﾾ"], ["ￂ", "ￇ"], ["ￊ", "ￏ"], ["ￒ", "ￗ"], ["ￚ", "ￜ"]], !1, !1), He = Ge("[", !1), $n = Ge("]", !1), er = Ge("{", !1), ft = Ge("}", !1), Rn = Ge("%", !1), pe = Ge("<", !1), be = Ge(">", !1), qe = vn(["@", "_"], !1, !1), je = Ge("!", !1), Ee = Ge("(", !1), Ie = Ge(")", !1), _t = Ge("/", !1), Xt = Ge("*", !1), Zs = Ge("?", !1), Ui = Ge(":", !1), Ji = Ge("..", !1), h = Ge("^", !1), y = Ge("struct", !1), m = Ge("target", !1), b = Ge("euclid", !1), D = Ge("slow", !1), V = Ge("rotL", !1), N = Ge("rotR", !1), K = Ge("fast", !1), $ = Ge("scale", !1), we = Ge("//", !1), it = vn([`
`], !0, !1), Pn = Ge("cat", !1), Tn = Ge("$", !1), Rs = Ge("setcps", !1), Ts = Ge("setbpm", !1), It = Ge("hush", !1), MC = function() {
    return parseFloat(sA());
  }, CC = function(f) {
    const P = f.join("");
    return P === "." || P === "_";
  }, AC = function(f) {
    return new OA(f.join(""));
  }, PC = function(f) {
    return f;
  }, vC = function(f, P) {
    return f.arguments_.stepsPerCycle = P, f;
  }, DC = function(f) {
    return f;
  }, xC = function(f) {
    return f.arguments_.alignment = "polymeter_slowcat", f;
  }, FC = function(f) {
    return (P) => P.options_.weight = (P.options_.weight ?? 1) + (f ?? 2) - 1;
  }, EC = function(f) {
    return (P) => {
      const S = (P.options_.reps ?? 1) + (f ?? 2) - 1;
      P.options_.reps = S, P.options_.ops = P.options_.ops.filter((T) => T.type_ !== "replicate"), P.options_.ops.push({ type_: "replicate", arguments_: { amount: S } }), P.options_.weight = S;
    };
  }, wC = function(f, P, S) {
    return (T) => T.options_.ops.push({ type_: "bjorklund", arguments_: { pulse: f, step: P, rotation: S } });
  }, SC = function(f) {
    return (P) => P.options_.ops.push({ type_: "stretch", arguments_: { amount: f, type: "slow" } });
  }, BC = function(f) {
    return (P) => P.options_.ops.push({ type_: "stretch", arguments_: { amount: f, type: "fast" } });
  }, GC = function(f) {
    return (P) => P.options_.ops.push({ type_: "degradeBy", arguments_: { amount: f, seed: tu++ } });
  }, kC = function(f) {
    return (P) => P.options_.ops.push({ type_: "tail", arguments_: { element: f } });
  }, _C = function(f) {
    return (P) => P.options_.ops.push({ type_: "range", arguments_: { element: f } });
  }, XC = function(f, P) {
    const S = new UA(f, { ops: [], weight: 1, reps: 1 });
    for (const T of P)
      T(S);
    return S;
  }, LC = function(f, P) {
    return new zs(P, "fastcat", void 0, !!f);
  }, VC = function(f) {
    return { alignment: "stack", list: f };
  }, ZC = function(f) {
    return { alignment: "rand", list: f, seed: tu++ };
  }, RC = function(f) {
    return { alignment: "feet", list: f, seed: tu++ };
  }, TC = function(f, P) {
    return P && P.list.length > 0 ? new zs([f, ...P.list], P.alignment, P.seed) : f;
  }, NC = function(f, P) {
    return new zs(P ? [f, ...P.list] : [f], "polymeter");
  }, IC = function(f) {
    return f;
  }, WC = function(f) {
    return { name: "struct", args: { mini: f } };
  }, zC = function(f) {
    return { name: "target", args: { name: f } };
  }, HC = function(f, P, S) {
    return { name: "bjorklund", args: { pulse: f, step: parseInt(P) } };
  }, KC = function(f) {
    return { name: "stretch", args: { amount: f } };
  }, YC = function(f) {
    return { name: "shift", args: { amount: "-" + f } };
  }, OC = function(f) {
    return { name: "shift", args: { amount: f } };
  }, jC = function(f) {
    return { name: "stretch", args: { amount: "1/" + f } };
  }, UC = function(f) {
    return { name: "scale", args: { scale: f.join("") } };
  }, qa = function(f, P) {
    return P;
  }, JC = function(f, P) {
    return P.unshift(f), new zs(P, "slowcat");
  }, qC = function(f) {
    return f;
  }, QC = function(f, P) {
    return new jA(f.name, f.args, P);
  }, $C = function(f) {
    return f;
  }, eA = function(f) {
    return f;
  }, tA = function(f) {
    return new eu("setcps", { value: f });
  }, nA = function(f) {
    return new eu("setcps", { value: f / 120 / 2 });
  }, rA = function() {
    return new eu("hush");
  }, E = t.peg$currPos | 0, Ae = E, mr = [{ line: 1, column: 1 }], Jt = E, Ns = t.peg$maxFailExpected || [], oe = t.peg$silentFails | 0, Or;
  if (t.startRule) {
    if (!(t.startRule in s))
      throw new Error(`Can't start parsing from rule "` + t.startRule + '".');
    i = s[t.startRule];
  }
  function sA() {
    return e.substring(Ae, E);
  }
  function Qa() {
    return Qi(Ae, E);
  }
  function Ge(f, P) {
    return { type: "literal", text: f, ignoreCase: P };
  }
  function vn(f, P, S) {
    return { type: "class", parts: f, inverted: P, ignoreCase: S };
  }
  function iA() {
    return { type: "end" };
  }
  function qi(f) {
    return { type: "other", description: f };
  }
  function $a(f) {
    var P = mr[f], S;
    if (P)
      return P;
    if (f >= mr.length)
      S = mr.length - 1;
    else
      for (S = f; !mr[--S]; )
        ;
    for (P = mr[S], P = {
      line: P.line,
      column: P.column
    }; S < f; )
      e.charCodeAt(S) === 10 ? (P.line++, P.column = 1) : P.column++, S++;
    return mr[f] = P, P;
  }
  function Qi(f, P, S) {
    var T = $a(f), ce = $a(P), $e = {
      source: r,
      start: {
        offset: f,
        line: T.line,
        column: T.column
      },
      end: {
        offset: P,
        line: ce.line,
        column: ce.column
      }
    };
    return $e;
  }
  function de(f) {
    E < Jt || (E > Jt && (Jt = E, Ns = []), Ns.push(f));
  }
  function uA(f, P, S) {
    return new cr(
      cr.buildMessage(f, P),
      f,
      P,
      S
    );
  }
  function ec() {
    var f;
    return f = YA(), f;
  }
  function Dn() {
    var f, P;
    return oe++, f = E, fA(), P = Is(), P !== n ? (hA(), lA(), Ae = f, f = MC()) : (E = f, f = n), oe--, f === n && oe === 0 && de(re), f;
  }
  function oA() {
    var f;
    return e.charCodeAt(E) === 46 ? (f = u, E++) : (f = n, oe === 0 && de(U)), f;
  }
  function aA() {
    var f;
    return f = e.charAt(E), st.test(f) ? E++ : (f = n, oe === 0 && de(ze)), f;
  }
  function cA() {
    var f;
    return f = e.charAt(E), ne.test(f) ? E++ : (f = n, oe === 0 && de(fe)), f;
  }
  function lA() {
    var f, P, S, T, ce;
    if (f = E, P = cA(), P !== n) {
      if (S = e.charAt(E), Ne.test(S) ? E++ : (S = n, oe === 0 && de(Re)), S === n && (S = null), T = [], ce = gr(), ce !== n)
        for (; ce !== n; )
          T.push(ce), ce = gr();
      else
        T = n;
      T !== n ? (P = [P, S, T], f = P) : (E = f, f = n);
    } else
      E = f, f = n;
    return f;
  }
  function hA() {
    var f, P, S, T;
    if (f = E, P = oA(), P !== n) {
      if (S = [], T = gr(), T !== n)
        for (; T !== n; )
          S.push(T), T = gr();
      else
        S = n;
      S !== n ? (P = [P, S], f = P) : (E = f, f = n);
    } else
      E = f, f = n;
    return f;
  }
  function Is() {
    var f, P, S, T;
    if (f = pA(), f === n)
      if (f = E, P = aA(), P !== n) {
        for (S = [], T = gr(); T !== n; )
          S.push(T), T = gr();
        P = [P, S], f = P;
      } else
        E = f, f = n;
    return f;
  }
  function fA() {
    var f;
    return e.charCodeAt(E) === 45 ? (f = o, E++) : (f = n, oe === 0 && de(bt)), f;
  }
  function pA() {
    var f;
    return e.charCodeAt(E) === 48 ? (f = a, E++) : (f = n, oe === 0 && de(on)), f;
  }
  function gr() {
    var f;
    return f = e.charAt(E), De.test(f) ? E++ : (f = n, oe === 0 && de(Zn)), f;
  }
  function ge() {
    var f, P;
    for (oe++, f = [], P = e.charAt(E), Xe.test(P) ? E++ : (P = n, oe === 0 && de(xt)); P !== n; )
      f.push(P), P = e.charAt(E), Xe.test(P) ? E++ : (P = n, oe === 0 && de(xt));
    return oe--, P = n, oe === 0 && de(an), f;
  }
  function yr() {
    var f, P, S, T;
    return f = E, P = ge(), e.charCodeAt(E) === 44 ? (S = c, E++) : (S = n, oe === 0 && de(An)), S !== n ? (T = ge(), P = [P, S, T], f = P) : (E = f, f = n), f;
  }
  function tc() {
    var f, P, S, T;
    return f = E, P = ge(), e.charCodeAt(E) === 124 ? (S = l, E++) : (S = n, oe === 0 && de(Fe)), S !== n ? (T = ge(), P = [P, S, T], f = P) : (E = f, f = n), f;
  }
  function nc() {
    var f, P, S, T;
    return f = E, P = ge(), e.charCodeAt(E) === 46 ? (S = u, E++) : (S = n, oe === 0 && de(U)), S !== n ? (T = ge(), P = [P, S, T], f = P) : (E = f, f = n), f;
  }
  function br() {
    var f;
    return f = e.charAt(E), at.test(f) ? E++ : (f = n, oe === 0 && de(Oe)), f;
  }
  function Ws() {
    var f;
    return oe++, f = e.charAt(E), he.test(f) ? E++ : (f = n, oe === 0 && de(Je)), oe--, f === n && oe === 0 && de(me), f;
  }
  function rc() {
    var f, P, S, T;
    if (f = E, ge(), P = [], S = Ws(), S !== n)
      for (; S !== n; )
        P.push(S), S = Ws();
    else
      P = n;
    return P !== n ? (S = ge(), Ae = E, T = CC(P), T ? T = n : T = void 0, T !== n ? (Ae = f, f = AC(P)) : (E = f, f = n)) : (E = f, f = n), f;
  }
  function dA() {
    var f, P, S, T;
    return f = E, ge(), e.charCodeAt(E) === 91 ? (P = p, E++) : (P = n, oe === 0 && de(He)), P !== n ? (ge(), S = uc(), S !== n ? (ge(), e.charCodeAt(E) === 93 ? (T = d, E++) : (T = n, oe === 0 && de($n)), T !== n ? (ge(), Ae = f, f = PC(S)) : (E = f, f = n)) : (E = f, f = n)) : (E = f, f = n), f;
  }
  function mA() {
    var f, P, S, T, ce;
    return f = E, ge(), e.charCodeAt(E) === 123 ? (P = g, E++) : (P = n, oe === 0 && de(er)), P !== n ? (ge(), S = oc(), S !== n ? (ge(), e.charCodeAt(E) === 125 ? (T = C, E++) : (T = n, oe === 0 && de(ft)), T !== n ? (ce = gA(), ce === n && (ce = null), ge(), Ae = f, f = vC(S, ce)) : (E = f, f = n)) : (E = f, f = n)) : (E = f, f = n), f;
  }
  function gA() {
    var f, P, S;
    return f = E, e.charCodeAt(E) === 37 ? (P = A, E++) : (P = n, oe === 0 && de(Rn)), P !== n ? (S = Mr(), S !== n ? (Ae = f, f = DC(S)) : (E = f, f = n)) : (E = f, f = n), f;
  }
  function yA() {
    var f, P, S, T;
    return f = E, ge(), e.charCodeAt(E) === 60 ? (P = v, E++) : (P = n, oe === 0 && de(pe)), P !== n ? (ge(), S = oc(), S !== n ? (ge(), e.charCodeAt(E) === 62 ? (T = k, E++) : (T = n, oe === 0 && de(be)), T !== n ? (ge(), Ae = f, f = xC(S)) : (E = f, f = n)) : (E = f, f = n)) : (E = f, f = n), f;
  }
  function Mr() {
    var f;
    return f = rc(), f === n && (f = dA(), f === n && (f = mA(), f === n && (f = yA()))), f;
  }
  function sc() {
    var f;
    return f = bA(), f === n && (f = CA(), f === n && (f = AA(), f === n && (f = PA(), f === n && (f = MA(), f === n && (f = vA(), f === n && (f = DA(), f === n && (f = xA()))))))), f;
  }
  function bA() {
    var f, P, S;
    return f = E, ge(), P = e.charAt(E), Le.test(P) ? E++ : (P = n, oe === 0 && de(qe)), P !== n ? (S = Dn(), S === n && (S = null), Ae = f, f = FC(S)) : (E = f, f = n), f;
  }
  function MA() {
    var f, P, S;
    return f = E, ge(), e.charCodeAt(E) === 33 ? (P = G, E++) : (P = n, oe === 0 && de(je)), P !== n ? (S = Dn(), S === n && (S = null), Ae = f, f = EC(S)) : (E = f, f = n), f;
  }
  function CA() {
    var f, P, S, T, ce, $e, qt;
    return f = E, e.charCodeAt(E) === 40 ? (P = R, E++) : (P = n, oe === 0 && de(Ee)), P !== n ? (ge(), S = jr(), S !== n ? (ge(), T = yr(), T !== n ? (ge(), ce = jr(), ce !== n ? (ge(), yr(), ge(), $e = jr(), $e === n && ($e = null), ge(), e.charCodeAt(E) === 41 ? (qt = w, E++) : (qt = n, oe === 0 && de(Ie)), qt !== n ? (Ae = f, f = wC(S, ce, $e)) : (E = f, f = n)) : (E = f, f = n)) : (E = f, f = n)) : (E = f, f = n)) : (E = f, f = n), f;
  }
  function AA() {
    var f, P, S;
    return f = E, e.charCodeAt(E) === 47 ? (P = F, E++) : (P = n, oe === 0 && de(_t)), P !== n ? (S = Mr(), S !== n ? (Ae = f, f = SC(S)) : (E = f, f = n)) : (E = f, f = n), f;
  }
  function PA() {
    var f, P, S;
    return f = E, e.charCodeAt(E) === 42 ? (P = B, E++) : (P = n, oe === 0 && de(Xt)), P !== n ? (S = Mr(), S !== n ? (Ae = f, f = BC(S)) : (E = f, f = n)) : (E = f, f = n), f;
  }
  function vA() {
    var f, P, S;
    return f = E, e.charCodeAt(E) === 63 ? (P = _, E++) : (P = n, oe === 0 && de(Zs)), P !== n ? (S = Dn(), S === n && (S = null), Ae = f, f = GC(S)) : (E = f, f = n), f;
  }
  function DA() {
    var f, P, S;
    return f = E, e.charCodeAt(E) === 58 ? (P = X, E++) : (P = n, oe === 0 && de(Ui)), P !== n ? (S = Mr(), S !== n ? (Ae = f, f = kC(S)) : (E = f, f = n)) : (E = f, f = n), f;
  }
  function xA() {
    var f, P, S;
    return f = E, e.substr(E, 2) === Y ? (P = Y, E += 2) : (P = n, oe === 0 && de(Ji)), P !== n ? (S = Mr(), S !== n ? (Ae = f, f = _C(S)) : (E = f, f = n)) : (E = f, f = n), f;
  }
  function jr() {
    var f, P, S, T;
    if (f = E, P = Mr(), P !== n) {
      for (S = [], T = sc(); T !== n; )
        S.push(T), T = sc();
      Ae = f, f = XC(P, S);
    } else
      E = f, f = n;
    return f;
  }
  function Nn() {
    var f, P, S, T;
    if (f = E, e.charCodeAt(E) === 94 ? (P = Z, E++) : (P = n, oe === 0 && de(h)), P === n && (P = null), S = [], T = jr(), T !== n)
      for (; T !== n; )
        S.push(T), T = jr();
    else
      S = n;
    return S !== n ? (Ae = f, f = LC(P, S)) : (E = f, f = n), f;
  }
  function ic() {
    var f, P, S, T, ce;
    if (f = E, P = [], S = E, T = yr(), T !== n ? (ce = Nn(), ce !== n ? S = ce : (E = S, S = n)) : (E = S, S = n), S !== n)
      for (; S !== n; )
        P.push(S), S = E, T = yr(), T !== n ? (ce = Nn(), ce !== n ? S = ce : (E = S, S = n)) : (E = S, S = n);
    else
      P = n;
    return P !== n && (Ae = f, P = VC(P)), f = P, f;
  }
  function FA() {
    var f, P, S, T, ce;
    if (f = E, P = [], S = E, T = tc(), T !== n ? (ce = Nn(), ce !== n ? S = ce : (E = S, S = n)) : (E = S, S = n), S !== n)
      for (; S !== n; )
        P.push(S), S = E, T = tc(), T !== n ? (ce = Nn(), ce !== n ? S = ce : (E = S, S = n)) : (E = S, S = n);
    else
      P = n;
    return P !== n && (Ae = f, P = ZC(P)), f = P, f;
  }
  function EA() {
    var f, P, S, T, ce;
    if (f = E, P = [], S = E, T = nc(), T !== n ? (ce = Nn(), ce !== n ? S = ce : (E = S, S = n)) : (E = S, S = n), S !== n)
      for (; S !== n; )
        P.push(S), S = E, T = nc(), T !== n ? (ce = Nn(), ce !== n ? S = ce : (E = S, S = n)) : (E = S, S = n);
    else
      P = n;
    return P !== n && (Ae = f, P = RC(P)), f = P, f;
  }
  function uc() {
    var f, P, S;
    return f = E, P = Nn(), P !== n ? (S = ic(), S === n && (S = FA(), S === n && (S = EA())), S === n && (S = null), Ae = f, f = TC(P, S)) : (E = f, f = n), f;
  }
  function oc() {
    var f, P, S;
    return f = E, P = Nn(), P !== n ? (S = ic(), S === n && (S = null), Ae = f, f = NC(P, S)) : (E = f, f = n), f;
  }
  function wA() {
    var f, P, S, T;
    return f = E, ge(), P = br(), P !== n ? (ge(), S = uc(), S !== n ? (ge(), T = br(), T !== n ? (Ae = f, f = IC(S)) : (E = f, f = n)) : (E = f, f = n)) : (E = f, f = n), f;
  }
  function SA() {
    var f;
    return f = ZA(), f === n && (f = _A(), f === n && (f = VA(), f === n && (f = GA(), f === n && (f = kA(), f === n && (f = BA(), f === n && (f = LA(), f === n && (f = XA()))))))), f;
  }
  function BA() {
    var f, P, S;
    return f = E, e.substr(E, 6) === J ? (P = J, E += 6) : (P = n, oe === 0 && de(y)), P !== n ? (ge(), S = Cr(), S !== n ? (Ae = f, f = WC(S)) : (E = f, f = n)) : (E = f, f = n), f;
  }
  function GA() {
    var f, P, S, T, ce;
    return f = E, e.substr(E, 6) === I ? (P = I, E += 6) : (P = n, oe === 0 && de(m)), P !== n ? (ge(), S = br(), S !== n ? (T = rc(), T !== n ? (ce = br(), ce !== n ? (Ae = f, f = zC(T)) : (E = f, f = n)) : (E = f, f = n)) : (E = f, f = n)) : (E = f, f = n), f;
  }
  function kA() {
    var f, P, S, T;
    return f = E, e.substr(E, 6) === z ? (P = z, E += 6) : (P = n, oe === 0 && de(b)), P !== n ? (ge(), S = Is(), S !== n ? (ge(), T = Is(), T !== n ? (ge(), Is(), Ae = f, f = HC(S, T)) : (E = f, f = n)) : (E = f, f = n)) : (E = f, f = n), f;
  }
  function _A() {
    var f, P, S;
    return f = E, e.substr(E, 4) === Q ? (P = Q, E += 4) : (P = n, oe === 0 && de(D)), P !== n ? (ge(), S = Dn(), S !== n ? (Ae = f, f = KC(S)) : (E = f, f = n)) : (E = f, f = n), f;
  }
  function XA() {
    var f, P, S;
    return f = E, e.substr(E, 4) === ye ? (P = ye, E += 4) : (P = n, oe === 0 && de(V)), P !== n ? (ge(), S = Dn(), S !== n ? (Ae = f, f = YC(S)) : (E = f, f = n)) : (E = f, f = n), f;
  }
  function LA() {
    var f, P, S;
    return f = E, e.substr(E, 4) === ue ? (P = ue, E += 4) : (P = n, oe === 0 && de(N)), P !== n ? (ge(), S = Dn(), S !== n ? (Ae = f, f = OC(S)) : (E = f, f = n)) : (E = f, f = n), f;
  }
  function VA() {
    var f, P, S;
    return f = E, e.substr(E, 4) === ae ? (P = ae, E += 4) : (P = n, oe === 0 && de(K)), P !== n ? (ge(), S = Dn(), S !== n ? (Ae = f, f = jC(S)) : (E = f, f = n)) : (E = f, f = n), f;
  }
  function ZA() {
    var f, P, S, T, ce;
    if (f = E, e.substr(E, 5) === se ? (P = se, E += 5) : (P = n, oe === 0 && de($)), P !== n)
      if (ge(), S = br(), S !== n) {
        if (T = [], ce = Ws(), ce !== n)
          for (; ce !== n; )
            T.push(ce), ce = Ws();
        else
          T = n;
        T !== n ? (ce = br(), ce !== n ? (Ae = f, f = UC(T)) : (E = f, f = n)) : (E = f, f = n);
      } else
        E = f, f = n;
    else
      E = f, f = n;
    return f;
  }
  function $i() {
    var f, P, S, T;
    if (f = E, e.substr(E, 2) === Te ? (P = Te, E += 2) : (P = n, oe === 0 && de(we)), P !== n) {
      for (S = [], T = e.charAt(E), At.test(T) ? E++ : (T = n, oe === 0 && de(it)); T !== n; )
        S.push(T), T = e.charAt(E), At.test(T) ? E++ : (T = n, oe === 0 && de(it));
      P = [P, S], f = P;
    } else
      E = f, f = n;
    return f;
  }
  function RA() {
    var f, P, S, T, ce, $e, qt, Ar;
    if (f = E, e.substr(E, 3) === nt ? (P = nt, E += 3) : (P = n, oe === 0 && de(Pn)), P !== n)
      if (ge(), e.charCodeAt(E) === 91 ? (S = p, E++) : (S = n, oe === 0 && de(He)), S !== n)
        if (ge(), T = Cr(), T !== n) {
          for (ce = [], $e = E, qt = yr(), qt !== n ? (Ar = Cr(), Ar !== n ? (Ae = $e, $e = qa(T, Ar)) : (E = $e, $e = n)) : (E = $e, $e = n); $e !== n; )
            ce.push($e), $e = E, qt = yr(), qt !== n ? (Ar = Cr(), Ar !== n ? (Ae = $e, $e = qa(T, Ar)) : (E = $e, $e = n)) : (E = $e, $e = n);
          $e = ge(), e.charCodeAt(E) === 93 ? (qt = d, E++) : (qt = n, oe === 0 && de($n)), qt !== n ? (Ae = f, f = JC(T, ce)) : (E = f, f = n);
        } else
          E = f, f = n;
      else
        E = f, f = n;
    else
      E = f, f = n;
    return f;
  }
  function TA() {
    var f;
    return f = RA(), f === n && (f = wA()), f;
  }
  function Cr() {
    var f, P, S, T, ce;
    if (f = E, P = TA(), P !== n) {
      for (ge(), S = [], T = $i(); T !== n; )
        S.push(T), T = $i();
      Ae = f, f = qC(P);
    } else
      E = f, f = n;
    return f === n && (f = E, P = SA(), P !== n ? (ge(), e.charCodeAt(E) === 36 ? (S = ht, E++) : (S = n, oe === 0 && de(Tn)), S !== n ? (T = ge(), ce = Cr(), ce !== n ? (Ae = f, f = QC(P, ce)) : (E = f, f = n)) : (E = f, f = n)) : (E = f, f = n)), f;
  }
  function NA() {
    var f, P;
    return f = E, P = Cr(), P !== n && (Ae = f, P = $C(P)), f = P, f === n && (f = $i()), f;
  }
  function IA() {
    var f;
    return f = NA(), f;
  }
  function WA() {
    var f, P;
    return f = E, ge(), P = zA(), P === n && (P = HA(), P === n && (P = KA())), P !== n ? (ge(), Ae = f, f = eA(P)) : (E = f, f = n), f;
  }
  function zA() {
    var f, P, S;
    return f = E, e.substr(E, 6) === j ? (P = j, E += 6) : (P = n, oe === 0 && de(Rs)), P !== n ? (ge(), S = Dn(), S !== n ? (Ae = f, f = tA(S)) : (E = f, f = n)) : (E = f, f = n), f;
  }
  function HA() {
    var f, P, S;
    return f = E, e.substr(E, 6) === te ? (P = te, E += 6) : (P = n, oe === 0 && de(Ts)), P !== n ? (ge(), S = Dn(), S !== n ? (Ae = f, f = nA(S)) : (E = f, f = n)) : (E = f, f = n), f;
  }
  function KA() {
    var f, P;
    return f = E, e.substr(E, 4) === xe ? (P = xe, E += 4) : (P = n, oe === 0 && de(It)), P !== n && (Ae = f, P = rA()), f = P, f;
  }
  function YA() {
    var f;
    return f = IA(), f === n && (f = WA()), f;
  }
  var OA = function(f) {
    this.type_ = "atom", this.source_ = f, this.location_ = Qa();
  }, zs = function(f, P, S, T) {
    this.type_ = "pattern", this.arguments_ = { alignment: P, _steps: T }, S !== void 0 && (this.arguments_.seed = S), this.source_ = f;
  }, jA = function(f, P, S) {
    this.type_ = f, this.arguments_ = P, this.source_ = S;
  }, UA = function(f, P) {
    this.type_ = "element", this.source_ = f, this.options_ = P, this.location_ = Qa();
  }, eu = function(f, P) {
    this.type_ = "command", this.name_ = f, this.options_ = P;
  }, tu = 0;
  if (Or = i(), t.peg$library)
    return (
      /** @type {any} */
      {
        peg$result: Or,
        peg$currPos: E,
        peg$FAILED: n,
        peg$maxFailExpected: Ns,
        peg$maxFailPos: Jt
      }
    );
  if (Or !== n && E === e.length)
    return Or;
  throw Or !== n && E < e.length && de(iA()), uA(
    Ns,
    Jt < e.length ? e.charAt(Jt) : null,
    Jt < e.length ? Qi(Jt, Jt + 1) : Qi(Jt, Jt)
  );
}
const ow = [
  "start"
], t3 = 3e-4, aw = (e, t) => (n, r) => {
  const u = e.source_[r].options_?.ops, o = n.__steps_source;
  if (u)
    for (const a of u)
      switch (a.type_) {
        case "stretch": {
          const c = ["fast", "slow"], { type: l, amount: p } = a.arguments_;
          if (!c.includes(l))
            throw new Error(`mini: stretch: type must be one of ${c.join("|")} but got ${l}`);
          n = H(n)[l](t(p));
          break;
        }
        case "replicate": {
          const { amount: c } = a.arguments_;
          n = H(n), n = n._repeatCycles(c)._fast(c);
          break;
        }
        case "bjorklund": {
          a.arguments_.rotation ? n = n.euclidRot(t(a.arguments_.pulse), t(a.arguments_.step), t(a.arguments_.rotation)) : n = n.euclid(t(a.arguments_.pulse), t(a.arguments_.step));
          break;
        }
        case "degradeBy": {
          n = H(n)._degradeByWith(Et.early(t3 * a.arguments_.seed), a.arguments_.amount ?? 0.5);
          break;
        }
        case "tail": {
          const c = t(a.arguments_.element);
          n = n.fmap((l) => (p) => Array.isArray(l) ? [...l, p] : [l, p]).appLeft(c);
          break;
        }
        case "range": {
          const c = t(a.arguments_.element);
          n = H(n);
          const l = (d, g, C = 1) => Array.from(
            { length: Math.abs(g - d) / C + 1 },
            (A, v) => d < g ? d + v * C : d - v * C
          );
          n = ((d, g) => d.squeezeBind((C) => g.bind((A) => Dt(...l(C, A)))))(n, c);
          break;
        }
        default:
          console.warn(`operator "${a.type_}" not implemented`);
      }
  return n.__steps_source = n.__steps_source || o, n;
};
function Wr(e, t, n, r = 0) {
  n?.(e);
  const s = (i) => Wr(i, t, n, r);
  switch (e.type_) {
    case "pattern": {
      const i = e.source_.map((c) => s(c)).map(aw(e, s)), u = e.arguments_.alignment, o = i.filter((c) => c.__steps_source);
      let a;
      switch (u) {
        case "stack": {
          a = Qe(...i), o.length && (a._steps = nn(...o.map((c) => O(c._steps))));
          break;
        }
        case "polymeter_slowcat": {
          a = Qe(...i.map((c) => c._slow(c.__weight))), o.length && (a._steps = nn(...o.map((c) => O(c._steps))));
          break;
        }
        case "polymeter": {
          const c = e.arguments_.stepsPerCycle ? s(e.arguments_.stepsPerCycle).fmap((p) => O(p)) : We(O(i.length > 0 ? i[0].__weight : 1)), l = i.map((p) => p.fast(c.fmap((d) => d.div(p.__weight))));
          a = Qe(...l);
          break;
        }
        case "rand": {
          a = vi(Et.early(t3 * e.arguments_.seed).segment(1), i), o.length && (a._steps = nn(...o.map((c) => O(c._steps))));
          break;
        }
        case "feet": {
          a = Dt(...i);
          break;
        }
        default: {
          if (e.source_.some((l) => !!l.options_?.weight)) {
            const l = e.source_.reduce(
              (p, d) => p.add(d.options_?.weight || O(1)),
              O(0)
            );
            a = _o(
              ...e.source_.map((p, d) => [p.options_?.weight || O(1), i[d]])
            ), a.__weight = l, a._steps = l, o.length && (a._steps = a._steps.mul(nn(...o.map((p) => O(p._steps)))));
          } else
            a = Nt(...i), a._steps = i.length;
          e.arguments_._steps && (a.__steps_source = !0);
        }
      }
      return o.length && (a.__steps_source = !0), a;
    }
    case "element":
      return s(e.source_);
    case "atom": {
      if (e.source_ === "~" || e.source_ === "-")
        return Ve;
      if (!e.location_)
        return console.warn("no location for", e), e.source_;
      const i = isNaN(Number(e.source_)) ? e.source_ : Number(e.source_);
      if (r === -1)
        return We(i);
      const [u, o] = Aa(t, e, r);
      return We(i).withLoc(u, o);
    }
    case "stretch":
      return s(e.source_).slow(s(e.arguments_.amount));
    default:
      return console.warn(`node type "${e.type_}" not implemented -> returning silence`), Ve;
  }
}
const Aa = (e, t, n = 0) => {
  const { start: r, end: s } = t.location_, i = e?.split("").slice(r.offset, s.offset).join(""), [u = 0, o = 0] = i ? i.split(t.source_).map((a) => a.split("").filter((c) => c === " ").length) : [];
  return [r.offset + u + n, s.offset - o + n];
}, _s = (e, t = 0, n = e) => {
  try {
    return e3(e);
  } catch (r) {
    const s = [r.location.start.offset + t, r.location.end.offset + t], i = n.slice(0, s[0]).split(`
`).length;
    throw new Error(`[mini] parse error at line ${i}: ${r.message}`);
  }
}, n3 = (e, t, n) => {
  const r = _s(e, t, n);
  let s = [];
  return Wr(
    r,
    e,
    (i) => {
      i.type_ === "atom" && s.push(i);
    },
    -1
  ), s;
}, Pa = (e, t = 0, n) => n3(e, t, n).map((r) => Aa(e, r, t)), va = (...e) => {
  const t = e.map((n) => {
    const r = `"${n}"`, s = _s(r);
    return Wr(s, r);
  });
  return Nt(...t);
}, cw = (e, t) => {
  const n = `"${e}"`, r = _s(n);
  return Wr(r, n, null, t);
}, lw = (e) => {
  const t = _s(e);
  return Wr(t, e);
};
function hw(e) {
  return typeof e == "string" ? va(e) : H(e);
}
function r3() {
  e0(va);
}
const fw = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  StartRules: ow,
  SyntaxError: cr,
  getLeafLocation: Aa,
  getLeafLocations: Pa,
  getLeaves: n3,
  h: lw,
  m: cw,
  mini: va,
  mini2ast: _s,
  miniAllStrings: r3,
  minify: hw,
  parse: e3,
  patternifyAST: Wr
}, Symbol.toStringTag, { value: "Module" })), pw = {
  walk: (e) => ({
    enter: function(t, n, r, s) {
      if (!yw(t)) return;
      e.miniLocations ??= [];
      const { options: i, miniLocations: u } = e, { emitMiniLocations: o } = i, { name: a } = t.tag, c = ks().get(a), l = t.quasi.quasis[0].value.raw, p = t.quasi.start + 1;
      if (o) {
        const d = c.getLocations(l, p);
        u.push(...d);
      }
      return this.skip(), this.replace(bw(a, l, p));
    }
  })
}, dw = {
  walk: (e) => ({
    enter: function(t, n, r, s) {
      if (!Cw(t, "tidal")) return;
      e.miniLocations ??= [];
      const { options: i, miniLocations: u } = e, { emitMiniLocations: o } = i, a = t.quasi.quasis[0].value.raw, c = t.quasi.start + 1;
      if (o) {
        const l = Mw(a, c);
        u.push(...l);
      }
      return this.skip(), this.replace(Aw(a, c));
    }
  })
}, mw = {
  walk: (e) => ({
    enter: function(t, n, r, s) {
      if (!Pw(t, n)) return;
      e.miniLocations ??= [];
      const { options: i, input: u, miniDisableRanges: o, miniLocations: a } = e, { emitMiniLocations: c } = i;
      if (s3(t.start, o))
        return;
      const { quasis: l } = t, { raw: p } = l[0].value;
      return this.skip(), c && u3(p, t, a, u), this.replace(i3(p, t));
    }
  })
}, gw = {
  walk: (e) => ({
    enter: function(t, n, r, s) {
      if (!vw(t)) return;
      e.miniLocations ??= [];
      const { options: i, input: u, miniDisableRanges: o, miniLocations: a } = e, { emitMiniLocations: c } = i;
      if (s3(t.start, o))
        return;
      const { value: l } = t;
      return this.skip(), c && u3(l, t, a, u), this.replace(i3(l, t));
    }
  })
};
function yw(e) {
  return e.type === "TaggedTemplateExpression" && ks().has(e.tag.name);
}
function bw(e, t, n) {
  return {
    type: "CallExpression",
    callee: {
      type: "Identifier",
      name: e
    },
    arguments: [
      { type: "Literal", value: t },
      { type: "Literal", value: n }
    ],
    optional: !1
  };
}
function Mw(e, t) {
  return e.split("").reduce((n, r, s) => (r !== '"' || (!n.length || n[n.length - 1].length > 1 ? n.push([s + 1]) : n[n.length - 1].push(s)), n), []).map(([n, r]) => {
    const s = e.slice(n, r);
    return Pa(`"${s}"`, t + n - 1);
  }).flat();
}
function Cw(e, t) {
  return e.type === "TaggedTemplateExpression" && e.tag.name === t;
}
function Aw(e, t) {
  return {
    type: "CallExpression",
    callee: {
      type: "Identifier",
      name: "tidal"
    },
    arguments: [
      { type: "Literal", value: e },
      { type: "Literal", value: t }
    ],
    optional: !1
  };
}
function Pw(e, t) {
  return e.type === "TemplateLiteral" && t.type !== "TaggedTemplateExpression";
}
function s3(e, t) {
  for (const [n, r] of t)
    if (e >= n && e < r)
      return !0;
  return !1;
}
function i3(e, t) {
  const { start: n } = t, r = ks().get("minilang");
  let s = "m";
  return r && r.name && (s = r.name), {
    type: "CallExpression",
    callee: {
      type: "Identifier",
      name: s
    },
    arguments: [
      { type: "Literal", value: e },
      { type: "Literal", value: n }
    ],
    optional: !1
  };
}
const u3 = (e, t, n, r) => {
  const s = ks().get("minilang");
  if (s) {
    const i = `[${e}]`, u = s.getLocations(i, t.start);
    n.push(...u);
  } else {
    const i = Pa(`"${e}"`, t.start, r);
    n.push(...i);
  }
};
function vw(e, t, n) {
  return e.type !== "Literal" ? !1 : e.raw[0] === '"';
}
Bi([pw, dw, mw, gw]);
function Dw(e) {
  return {
    type: "AwaitExpression",
    argument: e
  };
}
const xw = {
  walk: (e) => ({
    enter: function(t, n, r, s) {
      Fw(t, n) && this.replace(Dw(t));
    }
  })
};
function Fw(e, t) {
  return e.type === "CallExpression" && e.callee.name === "samples" && t.type !== "AwaitExpression";
}
Bi(xw);
let o3 = [];
function GG(e) {
  o3.push(e);
}
const Ew = {
  walk: (e) => ({
    enter: function(t, n, r, s) {
      if (!Gw(t)) return;
      e.widgets ??= [];
      const { widgets: i, options: u } = e, { emitWidgets: o } = u, a = t.callee.property.name, c = i.filter((p) => p.type === a).length, l = {
        from: t.start,
        to: t.end,
        index: c,
        type: a,
        id: u.id
      };
      return o && i.push(l), this.replace(Xw(t, l));
    }
  })
}, ww = {
  walk: (e) => ({
    enter: function(t, n, r, s) {
      if (!Bw(t)) return;
      e.widgets ??= [], e.sliders ??= [];
      const { options: i, widgets: u, sliders: o } = e, { emitWidgets: a } = i, c = {
        from: t.arguments[0].start,
        to: t.arguments[0].end,
        value: t.arguments[0].raw,
        // don't use value!
        min: t.arguments[1]?.value ?? 0,
        max: t.arguments[2]?.value ?? 1,
        step: t.arguments[3]?.value,
        type: "slider"
      };
      return a && u.push(c), o.push(c), this.replace(kw(t));
    }
  })
}, Sw = [ww, Ew];
function Bw(e) {
  return e.type === "CallExpression" && e.callee.name === "slider";
}
function Gw(e) {
  return e.type === "CallExpression" && o3.includes(e.callee.property?.name);
}
function kw(e) {
  const t = "slider_" + e.arguments[0].start;
  return e.arguments.unshift({
    type: "Literal",
    value: t,
    raw: t
  }), e.callee.name = "sliderWithID", e;
}
function _w(e) {
  return `${e.id || ""}_widget_${e.type}_${e.index}`;
}
function Xw(e, t) {
  const n = _w(t);
  return e.arguments.unshift({
    type: "Literal",
    value: n,
    raw: n
  }), e;
}
Bi(Sw);
const qs = 2, Ft = 1, Dr = 0, Lw = ["s", "L", "M"];
class Vw {
  constructor(t, n, r, s) {
    this.stepbackup = [Ft, Ft, Dr, Ft, Ft, Ft, Dr, Ft, Ft, Ft, Dr, Ft, Ft, Ft, Dr, Ft], this.large = t, this.medium = s || t, this.small = n, this.divisions = [], this.edivisions = null, this.sequence = null, this.tonic = 1, this.mode = 1, this.max_steps = 12, this.min_steps = 3, this.setSequence(r);
  }
  hasMedium() {
    return this.step.some((t, n) => this.step[this.offset(n)] === qs);
  }
  stepSize(t) {
    return Lw[this.step[this.offset(t)]];
  }
  sequence() {
    return this.step.map((t, n) => this.stepSize(n)).join("");
  }
  stepValue(t) {
    const n = this.step[this.offset(t)];
    return n === Ft ? this.large : n === qs ? this.medium : this.small;
  }
  offset(t) {
    if (this.mode === 1)
      return t;
    {
      const n = (this.mode - 1 + t) % this.length;
      return n === 0 ? this.length : n;
    }
  }
  static setMaxSteps(t) {
    this.max_steps = t;
  }
  static setMinSteps(t) {
    this.min_steps = t;
  }
  setSequence(t) {
    if (this.sequence !== t) {
      this.sequence = t, this.length = t.length, this.step = [];
      for (let n = 0; n < t.length; n++) {
        const r = t[n];
        this.step[n] = r === "L" ? Ft : r === "M" ? qs : Dr;
      }
      this.updateEdo();
    } else
      return !1;
  }
  setLarge(t) {
    if (this.large !== t)
      this.large = t, this.updateEdo();
    else
      return !1;
  }
  setMedium(t) {
    if (this.medium !== t)
      this.medium = t, this.updateEdo();
    else
      return !1;
  }
  setSmall(t) {
    if (this.small !== t)
      this.small = t, this.updateEdo();
    else
      return !1;
  }
  setMode(t) {
    this.mode = t;
  }
  setTonic(t) {
    this.tonic = t;
  }
  changeMode(t) {
    const n = this.mode;
    return this.mode = Math.max(1, Math.min(this.mode + t, this.length)), n !== this.mode;
  }
  changeTonic(t) {
    const n = this.tonic;
    return this.tonic = Math.max(1, Math.min(this.tonic + t, this.edivisions)), n !== this.tonic;
  }
  updateEdo() {
    const t = this.edivisions;
    this.edivisions = this.step.reduce((r, s, i) => (this.divisions[i] = r, r + this.stepValue(i)), 0);
    const n = t !== this.edivisions;
    return n && (this.tonic = Math.max(1, Math.min(this.tonic, this.edivisions))), n;
  }
  changeStep(t, n) {
    const r = this.offset(n), s = this.step[r];
    this.step[r] = Math.max(Dr, Math.min(this.step[r] + t, qs)), this.stepbackup[r] = this.step[r];
    const i = s !== this.step[r];
    return i && this.updateEdo(), i;
  }
  changeLarge(t) {
    const n = this.large;
    this.setLarge(Math.max(this.small + 1, Math.min(this.large + t, this.large + 1)));
    const r = this.large !== n;
    return r && (this.large <= this.medium && this.setMedium(Math.max(this.small + 1, Math.min(this.large - 1, this.large))), this.updateEdo()), r;
  }
  changeMedium(t) {
    const n = this.medium;
    this.setMedium(Math.max(this.small + 1, Math.min(this.medium + t, this.large - 1)));
    const r = this.medium !== n;
    return r && this.updateEdo(), r;
  }
  changeSmall(t) {
    const n = this.small, r = this.small + t;
    this.hasMedium() ? this.setSmall(Math.max(1, Math.min(r, this.medium - 1))) : this.setSmall(Math.max(1, Math.min(r, this.large - 1)));
    const s = this.small !== n;
    return s && (this.small >= this.medium && this.setMedium(Math.max(this.small + 1, Math.min(this.large))), this.updateEdo()), s;
  }
  changeLength(t) {
    const n = this.length;
    t === 1 ? this.length = Math.min(this.length + 1, this.max_steps) : t === -1 && (this.length = Math.max(this.length - 1, this.min_steps));
    const r = this.length !== n;
    return r && (this.mode = 1, t === 1 ? this.step[this.length] = this.stepbackup[this.length] || Ft : t === -1 && this.length >= this.min_steps && this.step.pop(), this.updateEdo()), r;
  }
}
const mt = {};
mt.list = /* @__PURE__ */ new Map([
  [1, ["P1", "P1", "P1", 1, 1]],
  // unison P1
  [16 / 15, ["m2", "m2", "m2_5", 16, 15]],
  // minor second m2
  [15 / 14, ["A1", "A1", "A1^5_7", 15, 14]],
  // augmented unison
  [13 / 12, ["t2", "m2", "m2^13", 13, 12]],
  // tridecimal neutral second
  [12 / 11, ["N2", "M2", "M2_11", 12, 11]],
  // undecimal neutral second
  [11 / 10, ["n2", "m2", "m2^11_5", 11, 10]],
  // undecimal submajor second
  [10 / 9, ["T2", "M2", "M2^5", 10, 9]],
  // classic (whole) tone
  [9 / 8, ["M2", "M2", "M2", 9, 8]],
  // major second M2
  [8 / 7, ["S2", "M2", "M2_7", 8, 7]],
  // septimal major second
  [7 / 6, ["s3", "m3", "m3^7", 7, 6]],
  // septimal minor third
  [19 / 16, ["o3", "m3", "m3^19", 19, 16]],
  // otonal minor third
  [6 / 5, ["m3", "m3", "m3_5", 6, 5]],
  // minor third m3
  [17 / 14, ["t3", "m3", "m3^17_7", 17, 14]],
  // septendecimal supraminor third
  [11 / 9, ["n3", "m3", "m3^11", 11, 9]],
  // undecimal neutral third
  [5 / 4, ["M3", "M3", "M3^5", 5, 4]],
  // major third M3
  [9 / 7, ["S3", "M3", "M3_7", 9, 7]],
  // septimal major third SM3
  [13 / 10, ["d4", "d4", "d4^13_5", 13, 10]],
  // Barbados third
  [4 / 3, ["P4", "P4", "P4", 4, 3]],
  // perfect fourth P4
  [19 / 14, ["N4", "P4", "P4^19_7", 19, 14]],
  // undevicesimal wide fourth
  [11 / 8, ["n4", "P4", "P4^11", 11, 8]],
  // super-fourth
  [25 / 18, ["a4", "A4", "A4^5,5", 25, 18]],
  // classic augmented fourth
  [7 / 5, ["sT", "d5", "d5^7_5", 7, 5]],
  // lesser septimal tritone
  [45 / 32, ["A4", "A4", "A4^5", 45, 32]],
  // just augmented fourth
  [17 / 12, ["d5", "d5", "d5^17", 17, 12]],
  // larger septendecimal tritone
  [10 / 7, ["ST", "A4", "A4^5_7", 10, 7]],
  // greater septimal tritone
  [13 / 9, ["t5", "d5", "d5^13", 13, 9]],
  // tridecimal diminished fifth
  [3 / 2, ["P5", "P5", "P5", 3, 2]],
  // perfect fifth P5
  [14 / 9, ["s6", "M6", "m6^7", 14, 9]],
  // subminor sixth or septimal sixth
  [25 / 16, ["a5", "A5", "A5^5,5", 25, 16]],
  // classic augmented fifth
  [11 / 7, ["A5", "P5", "P5^11_7", 11, 7]],
  // undecimal minor sixth
  [8 / 5, ["m6", "m6", "m6_5", 8, 5]],
  // minor sixth m6
  [13 / 8, ["N6", "m6", "m6^13", 13, 8]],
  // tridecimal neutral sixth
  [18 / 11, ["n6", "M6", "M6_11", 18, 11]],
  // undecimal neutral sixth
  [5 / 3, ["M6", "M6", "M6^5", 5, 3]],
  // just major sixth M6
  [128 / 75, ["d7", "d7", "d7_5,5", 128, 75]],
  // diminished seventh
  [17 / 10, ["T6", "d7", "d7^17_5", 17, 10]],
  // septendecimal diminished seventh
  [12 / 7, ["S6", "M6", "M6_7", 12, 7]],
  // septimal major sixth
  [7 / 4, ["s7", "m7", "m7^7", 7, 4]],
  // septimal minor seventh
  [16 / 9, ["m7", "m7", "m7", 16, 9]],
  // lesser minor seventh
  [9 / 5, ["g7", "m7", "m7_5", 9, 5]],
  // greater just minor seventh
  [11 / 6, ["n7", "m7", "m7^11", 11, 6]],
  // undecimal neutral seventh
  [13 / 7, ["N7", "m7", "m7^13_7", 13, 7]],
  // tridecimal neutral seventh
  [15 / 8, ["M7", "M7", "M7^5", 15, 8]],
  // major seventh
  [17 / 9, ["T7", "d8", "d8^17", 17, 9]],
  // large septendecimal major seventh
  [19 / 10, ["d8", "d8", "d8^19_5", 19, 10]],
  // large undevicesimal major seventh
  [2, ["P8", "P8", "P8", 2, 1]]
  // octave P8
]);
mt.key = function(e) {
  return e == null ? "" : mt.list.get(e)?.[0] || "";
};
mt.label = function(e) {
  return e == null ? "" : mt.list.get(e)?.[1] || "";
};
mt.fjs = function(e) {
  return e == null ? "" : mt.list.get(e)?.[2] || "";
};
mt.nom = function(e) {
  return e == null ? null : mt.list.get(e)?.[3] || null;
};
mt.denom = function(e) {
  return e == null ? null : mt.list.get(e)?.[4] || null;
};
mt.nearestInterval = function(e) {
  let t = 1, n = null;
  for (const [r, s] of mt.list) {
    const i = Math.abs((r - e) / r);
    i < t && (t = i, n = r);
  }
  return t < 0.01 ? [t, n] : [null, null];
};
function Zw(e, t) {
  return e === 0 ? 1 : Math.pow(2, e / t);
}
class Rw {
  constructor(t) {
    this.scale = t, this.intLabels = [], this.intNoms = [], this.intRatios = [], this.uniqLabels = [], this.intErrors = [], this.ratios = [];
    const n = "";
    let r = 0;
    const s = {}, i = {};
    this.ratios[0] = 1;
    for (let u = 0; u < t.length; u++)
      if (r += t.stepValue(u), this.ratios[u + 1] = Zw(r, t.edivisions), u < t.length) {
        const o = mt.nearestInterval(this.ratios[u + 1]), a = o[0], c = o[1], l = mt.key(c);
        this.intLabels[u + 1] = l, this.intErrors[u + 1] = a, this.intNoms[u + 1] = c ? mt.nom(c) : 0, this.intRatios[u + 1] = c ? `${mt.nom(c)}/${mt.denom(c)}` : "", this.uniqLabels[u + 1] = n, l && l !== "P1" && l !== "P8" && (s[l] ? a < s[l] && (this.uniqLabels[i[l]] = n, this.uniqLabels[u + 1] = l, i[l] = u + 1, s[l] = a) : (this.uniqLabels[u + 1] = l, i[l] = u + 1, s[l] = a));
      }
  }
  ratio(t) {
    return this.ratios[t];
  }
  intervalLabel(t) {
    return this.intLabels[t];
  }
  intervalNominator(t) {
    return this.intNoms[t];
  }
  intervalRatio(t) {
    return this.intRatios[t];
  }
  uniqIntervalLabel(t) {
    return this.uniqLabels[t];
  }
  intervalError(t) {
    return this.intErrors[t];
  }
  nearestDegreeTo(t, n) {
    let r = 1, s = null;
    for (const [i, u] of Object.entries(this.ratios)) {
      const o = Math.abs((t - u) / t);
      o < r && (r = o, s = parseInt(i, 10));
    }
    return n == null || r < n ? s : 1;
  }
}
function Tw(e, t) {
  return e === 0 ? 1 : Math.pow(2, e / t);
}
function Nw(e, t, n, r, s) {
  let i = e * Tw(n - 1, t);
  return r < s ? i /= Math.pow(2, s - r) : r > s && (i *= Math.pow(2, r - s)), i;
}
function Iw(e, t) {
  return t * Math.pow(2, (e - 69) / 12);
}
const Ww = Math.log(2);
function zw(e, t) {
  return 12 * (Math.log(e / t) / Ww) + 69;
}
class Hw {
  constructor(t, n, r, s, i) {
    this.scale = t, this.intervals = n, this.base_freq = Iw(s, r), this.root_octave = i, this.freqs = {}, this.midis = {}, this.degrees = {}, this.octdegfreqs = {}, this.octdegmidis = {};
    let u = 0, o = null;
    for (let a = 0; a <= 8; a++) {
      this.octdegfreqs[a] = {}, this.octdegmidis[a] = {}, o = Nw(this.base_freq, t.edivisions, t.tonic, a, this.root_octave);
      for (let c = 0; c < t.length; c++)
        u = u + 1, this.freqs[u] = parseFloat((o * n.ratio(c)).toFixed(3)), this.midis[u] = parseFloat(zw(o * n.ratio(c), r).toFixed(4)), this.degrees[u] = c, this.octdegfreqs[a][c + 1] = this.freqs[u], this.octdegmidis[a][c + 1] = this.midis[u];
    }
    this.base_freq = parseFloat(this.base_freq).toFixed(4);
  }
  base_freq() {
    return this.base_freq;
  }
  degree(t) {
    return this.degrees[t];
  }
  freq(t) {
    return this.freqs[t];
  }
  octdeg(t) {
    const n = t > this.scale.length, r = this.root_octave + (n ? Math.floor((t - 1) / this.scale.length) : 0), s = n ? t % this.scale.length === 0 ? this.scale.length : t % this.scale.length : t;
    return [r, s];
  }
  octdegfreq(t, n) {
    return this.octdegfreqs[t] ? this.octdegfreqs[t][n] : null;
  }
  octdegmidi(t, n) {
    return this.octdegmidis[t] ? this.octdegmidis[t][n] : null;
  }
}
const Du = /* @__PURE__ */ new Map(), kG = L(
  "edoScale",
  function(e, t) {
    const n = e.flat().join(":");
    let r;
    if (Du.has(n))
      r = Du.get(n);
    else {
      const [s, i, u, o] = e, a = ho(s)[2] || 3, c = new Vw(u, o, i), l = new Rw(c);
      r = new Hw(c, l, 440, hn(s), a), Du.set(n, r);
    }
    return t.fmap((s) => {
      const i = typeof s == "object", u = i ? s.n : s;
      if (i && delete s.n, Un(u))
        return We(u);
      const o = (typeof u == "string" ? parseInt(u, 10) : Number.isInteger(u) ? u : Math.round(u)) + 1, [a, c] = r.octdeg(o), l = r.octdegfreq(a, c), p = r.octdegmidi(a, c), d = r.scale.edivisions, g = r.base_freq, C = r.scale.divisions, A = r.intervals.intLabels;
      return s = We(i ? { ...s, degree: c, degreeIndexes: C, intLabels: A, root: g, freq: l, edo: d } : p), s;
    }).outerJoin().withHap((s) => s.setContext({ ...s.context, scaleDefinition: e }));
  },
  !0,
  !0
  // preserve tactus
);
function Da(e) {
  return e !== null && typeof e == "object" && "name" in e && typeof e.name == "string";
}
function xa(e) {
  return e !== null && typeof e == "object" && "step" in e && typeof e.step == "number" && "alt" in e && typeof e.alt == "number" && !isNaN(e.step) && !isNaN(e.alt);
}
var a3 = [0, 2, 4, -1, 1, 3, 5], c3 = a3.map(
  (e) => Math.floor(e * 7 / 12)
);
function l3(e) {
  const { step: t, alt: n, oct: r, dir: s = 1 } = e, i = a3[t] + 7 * n;
  if (r === void 0)
    return [s * i];
  const u = r - c3[t] - 4 * n;
  return [s * i, s * u];
}
var Kw = [3, 0, 4, 1, 5, 2, 6];
function h3(e) {
  const [t, n, r] = e, s = Kw[Yw(t)], i = Math.floor((t + 1) / 7);
  if (n === void 0)
    return { step: s, alt: i, dir: r };
  const u = n + 4 * i + c3[s];
  return { step: s, alt: i, oct: u, dir: r };
}
function Yw(e) {
  const t = (e + 1) % 7;
  return t < 0 ? 7 + t : t;
}
var sl = (e, t) => Array(Math.abs(t) + 1).join(e), no = Object.freeze({
  empty: !0,
  name: "",
  num: NaN,
  q: "",
  type: "",
  step: NaN,
  alt: NaN,
  dir: NaN,
  simple: NaN,
  semitones: NaN,
  chroma: NaN,
  coord: [],
  oct: NaN
}), Ow = "([-+]?\\d+)(d{1,4}|m|M|P|A{1,4})", jw = "(AA|A|P|M|m|d|dd)([-+]?\\d+)", Uw = new RegExp(
  "^" + Ow + "|" + jw + "$"
);
function Jw(e) {
  const t = Uw.exec(`${e}`);
  return t === null ? ["", ""] : t[1] ? [t[1], t[2]] : [t[4], t[3]];
}
var il = {};
function dn(e) {
  return typeof e == "string" ? il[e] || (il[e] = qw(e)) : xa(e) ? dn($w(e)) : Da(e) ? dn(e.name) : no;
}
var ul = [0, 2, 4, 5, 7, 9, 11], f3 = "PMMPPMM";
function qw(e) {
  const t = Jw(e);
  if (t[0] === "")
    return no;
  const n = +t[0], r = t[1], s = (Math.abs(n) - 1) % 7, i = f3[s];
  if (i === "M" && r === "P")
    return no;
  const u = i === "M" ? "majorable" : "perfectable", o = "" + n + r, a = n < 0 ? -1 : 1, c = n === 8 || n === -8 ? n : a * (s + 1), l = Qw(u, r), p = Math.floor((Math.abs(n) - 1) / 7), d = a * (ul[s] + l + 12 * p), g = (a * (ul[s] + l) % 12 + 12) % 12, C = l3({ step: s, alt: l, oct: p, dir: a });
  return {
    empty: !1,
    name: o,
    num: n,
    q: r,
    step: s,
    alt: l,
    dir: a,
    type: u,
    simple: c,
    semitones: d,
    chroma: g,
    coord: C,
    oct: p
  };
}
function p3(e, t) {
  const [n, r = 0] = e, s = n * 7 + r * 12 < 0, i = t || s ? [-n, -r, -1] : [n, r, 1];
  return dn(h3(i));
}
function Qw(e, t) {
  return t === "M" && e === "majorable" || t === "P" && e === "perfectable" ? 0 : t === "m" && e === "majorable" ? -1 : /^A+$/.test(t) ? t.length : /^d+$/.test(t) ? -1 * (e === "perfectable" ? t.length : t.length + 1) : 0;
}
function $w(e) {
  const { step: t, alt: n, oct: r = 0, dir: s } = e;
  if (!s)
    return "";
  const i = t + 1 + 7 * r, u = i === 0 ? t + 1 : i, o = s < 0 ? "-" : "", a = f3[t] === "M" ? "majorable" : "perfectable";
  return o + u + eS(a, n);
}
function eS(e, t) {
  return t === 0 ? e === "majorable" ? "M" : "P" : t === -1 && e === "majorable" ? "m" : t > 0 ? sl("A", t) : sl("d", e === "perfectable" ? t : t + 1);
}
var ol = (e, t) => Array(Math.abs(t) + 1).join(e), d3 = Object.freeze({
  empty: !0,
  name: "",
  letter: "",
  acc: "",
  pc: "",
  step: NaN,
  alt: NaN,
  chroma: NaN,
  height: NaN,
  coord: [],
  midi: null,
  freq: null
}), al = /* @__PURE__ */ new Map(), tS = (e) => "CDEFGAB".charAt(e), Gi = (e) => e < 0 ? ol("b", -e) : ol("#", e), Fa = (e) => e[0] === "b" ? -e.length : e.length;
function Ze(e) {
  const t = JSON.stringify(e), n = al.get(t);
  if (n)
    return n;
  const r = typeof e == "string" ? iS(e) : xa(e) ? Ze(uS(e)) : Da(e) ? Ze(e.name) : d3;
  return al.set(t, r), r;
}
var nS = /^([a-gA-G]?)(#{1,}|b{1,}|x{1,}|)(-?\d*)\s*(.*)$/;
function Ea(e) {
  const t = nS.exec(e);
  return t ? [t[1].toUpperCase(), t[2].replace(/x/g, "##"), t[3], t[4]] : ["", "", "", ""];
}
function rS(e) {
  return Ze(h3(e));
}
var sS = (e, t) => (e % t + t) % t, xu = [0, 2, 4, 5, 7, 9, 11];
function iS(e) {
  const t = Ea(e);
  if (t[0] === "" || t[3] !== "")
    return d3;
  const n = t[0], r = t[1], s = t[2], i = (n.charCodeAt(0) + 3) % 7, u = Fa(r), o = s.length ? +s : void 0, a = l3({ step: i, alt: u, oct: o }), c = n + r + s, l = n + r, p = (xu[i] + u + 120) % 12, d = o === void 0 ? sS(xu[i] + u, 12) - 12 * 99 : xu[i] + u + 12 * (o + 1), g = d >= 0 && d <= 127 ? d : null, C = o === void 0 ? null : Math.pow(2, (d - 69) / 12) * 440;
  return {
    empty: !1,
    acc: r,
    alt: u,
    chroma: p,
    coord: a,
    freq: C,
    height: d,
    letter: n,
    midi: g,
    name: c,
    oct: o,
    pc: l,
    step: i
  };
}
function uS(e) {
  const { step: t, alt: n, oct: r } = e, s = tS(t);
  if (!s)
    return "";
  const i = s + Gi(n);
  return r || r === 0 ? i + r : i;
}
function sn(e, t) {
  const n = Ze(e), r = Array.isArray(t) ? t : dn(t).coord;
  if (n.empty || !r || r.length < 2)
    return "";
  const s = n.coord, i = s.length === 1 ? [s[0] + r[0]] : [s[0] + r[0], s[1] + r[1]];
  return rS(i).name;
}
function m3(e, t) {
  const n = e.length;
  return (r) => {
    if (!t) return "";
    const s = r < 0 ? (n - -r % n) % n : r % n, i = Math.floor(r / n), u = sn(t, [0, i]);
    return sn(u, e[s]);
  };
}
function ki(e, t) {
  const n = Ze(e), r = Ze(t);
  if (n.empty || r.empty)
    return "";
  const s = n.coord, i = r.coord, u = i[0] - s[0], o = s.length === 2 && i.length === 2 ? i[1] - s[1] : -Math.floor(u * 7 / 12), a = r.height === n.height && r.midi !== null && n.oct === r.oct && n.step > r.step;
  return p3([u, o], a).name;
}
var cl = (e, t) => Array(t + 1).join(e), oS = /^(_{1,}|=|\^{1,}|)([abcdefgABCDEFG])([,']*)$/;
function g3(e) {
  const t = oS.exec(e);
  return t ? [t[1], t[2], t[3]] : ["", "", ""];
}
function pi(e) {
  const [t, n, r] = g3(e);
  if (n === "")
    return "";
  let s = 4;
  for (let u = 0; u < r.length; u++)
    s += r.charAt(u) === "," ? -1 : 1;
  const i = t[0] === "_" ? t.replace(/_/g, "b") : t[0] === "^" ? t.replace(/\^/g, "#") : "";
  return n.charCodeAt(0) > 96 ? n.toUpperCase() + i + (s + 1) : n + i + s;
}
function y3(e) {
  const t = Ze(e);
  if (t.empty || !t.oct && t.oct !== 0)
    return "";
  const { letter: n, acc: r, oct: s } = t, i = r[0] === "b" ? r.replace(/b/g, "_") : r.replace(/#/g, "^"), u = s > 4 ? n.toLowerCase() : n, o = s === 5 ? "" : s > 4 ? cl("'", s - 5) : cl(",", 4 - s);
  return i + u + o;
}
function aS(e, t) {
  return y3(sn(pi(e), t));
}
function cS(e, t) {
  return ki(pi(e), pi(t));
}
var lS = {
  abcToScientificNotation: pi,
  scientificToAbcNotation: y3,
  tokenize: g3,
  transpose: aS,
  distance: cS
};
function hS(e, t) {
  const n = [];
  for (; t--; n[t] = t + e) ;
  return n;
}
function fS(e, t) {
  const n = [];
  for (; t--; n[t] = e - t) ;
  return n;
}
function pS(e, t) {
  return e < t ? hS(e, t - e + 1) : fS(e, e - t + 1);
}
function dS(e, t) {
  const n = t.length, r = (e % n + n) % n;
  return t.slice(r, n).concat(t.slice(0, r));
}
function mS(e) {
  return e.filter((t) => t === 0 || t);
}
function b3(e) {
  return e.map((n) => Ze(n)).filter((n) => !n.empty).sort((n, r) => n.height - r.height).map((n) => n.name);
}
function gS(e) {
  return b3(e).filter((t, n, r) => n === 0 || t !== r[n - 1]);
}
function yS(e, t = Math.random) {
  let n, r, s = e.length;
  for (; s; )
    n = Math.floor(t() * s--), r = e[s], e[s] = e[n], e[n] = r;
  return e;
}
function M3(e) {
  return e.length === 0 ? [[]] : M3(e.slice(1)).reduce((t, n) => t.concat(
    e.map((r, s) => {
      const i = n.slice();
      return i.splice(s, 0, e[0]), i;
    })
  ), []);
}
const bS = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  compact: mS,
  permutations: M3,
  range: pS,
  rotate: dS,
  shuffle: yS,
  sortedNoteNames: b3,
  sortedUniqNoteNames: gS
}, Symbol.toStringTag, { value: "Module" }));
function MS(e, t) {
  const n = [];
  for (; t--; n[t] = t + e) ;
  return n;
}
function CS(e, t) {
  const n = [];
  for (; t--; n[t] = e - t) ;
  return n;
}
function _i(e, t) {
  return e < t ? MS(e, t - e + 1) : CS(e, e - t + 1);
}
function zr(e, t) {
  const n = t.length, r = (e % n + n) % n;
  return t.slice(r, n).concat(t.slice(0, r));
}
function wa(e) {
  return e.filter((t) => t === 0 || t);
}
function AS(e, t = Math.random) {
  let n, r, s = e.length;
  for (; s; )
    n = Math.floor(t() * s--), r = e[s], e[s] = e[n], e[n] = r;
  return e;
}
function C3(e) {
  return e.length === 0 ? [[]] : C3(e.slice(1)).reduce((t, n) => t.concat(
    e.map((r, s) => {
      const i = n.slice();
      return i.splice(s, 0, e[0]), i;
    })
  ), []);
}
var PS = {
  compact: wa,
  permutations: C3,
  range: _i,
  rotate: zr,
  shuffle: AS
}, On = {
  empty: !0,
  name: "",
  setNum: 0,
  chroma: "000000000000",
  normalized: "000000000000",
  intervals: []
}, Sa = (e) => Number(e).toString(2).padStart(12, "0"), ll = (e) => parseInt(e, 2), vS = /^[01]{12}$/;
function Ba(e) {
  return vS.test(e);
}
var DS = (e) => typeof e == "number" && e >= 0 && e <= 4095, xS = (e) => e && Ba(e.chroma), hl = { [On.chroma]: On };
function Ct(e) {
  const t = Ba(e) ? e : DS(e) ? Sa(e) : Array.isArray(e) ? ZS(e) : xS(e) ? e.chroma : On.chroma;
  return hl[t] = hl[t] || VS(t);
}
var FS = Ct, A3 = (e) => Ct(e).chroma, ES = (e) => Ct(e).intervals, wS = (e) => Ct(e).setNum, SS = [
  "1P",
  "2m",
  "2M",
  "3m",
  "3M",
  "4P",
  "5d",
  "5P",
  "6m",
  "6M",
  "7m",
  "7M"
];
function BS(e) {
  const t = [];
  for (let n = 0; n < 12; n++)
    e.charAt(n) === "1" && t.push(SS[n]);
  return t;
}
function GS(e) {
  return Ct(e).intervals.map((t) => sn("C", t));
}
function kS() {
  return _i(2048, 4095).map(Sa);
}
function Ga(e, t = !0) {
  const r = Ct(e).chroma.split("");
  return wa(
    r.map((s, i) => {
      const u = zr(i, r);
      return t && u[0] === "0" ? null : u.join("");
    })
  );
}
function _S(e, t) {
  return Ct(e).setNum === Ct(t).setNum;
}
function Xi(e) {
  const t = Ct(e).setNum;
  return (n) => {
    const r = Ct(n).setNum;
    return t && t !== r && (r & t) === r;
  };
}
function Li(e) {
  const t = Ct(e).setNum;
  return (n) => {
    const r = Ct(n).setNum;
    return t && t !== r && (r | t) === r;
  };
}
function P3(e) {
  const t = Ct(e);
  return (n) => {
    const r = Ze(n);
    return t && !r.empty && t.chroma.charAt(r.chroma) === "1";
  };
}
function XS(e) {
  const t = P3(e);
  return (n) => n.filter(t);
}
var v3 = {
  get: Ct,
  chroma: A3,
  num: wS,
  intervals: ES,
  chromas: kS,
  isSupersetOf: Li,
  isSubsetOf: Xi,
  isNoteIncludedIn: P3,
  isEqual: _S,
  filter: XS,
  modes: Ga,
  notes: GS,
  // deprecated
  pcset: FS
};
function LS(e) {
  const t = e.split("");
  return t.map((n, r) => zr(r, t).join(""));
}
function VS(e) {
  const t = ll(e), n = LS(e).map(ll).filter((i) => i >= 2048).sort()[0], r = Sa(n), s = BS(e);
  return {
    empty: !1,
    name: "",
    setNum: t,
    chroma: e,
    normalized: r,
    intervals: s
  };
}
function ZS(e) {
  if (e.length === 0)
    return On.chroma;
  let t;
  const n = [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0];
  for (let r = 0; r < e.length; r++)
    t = Ze(e[r]), t.empty && (t = dn(e[r])), t.empty || (n[t.chroma] = 1);
  return n.join("");
}
var RS = [
  // ==Major==
  ["1P 3M 5P", "major", "M ^  maj"],
  ["1P 3M 5P 7M", "major seventh", "maj7 Δ ma7 M7 Maj7 ^7"],
  ["1P 3M 5P 7M 9M", "major ninth", "maj9 Δ9 ^9"],
  ["1P 3M 5P 7M 9M 13M", "major thirteenth", "maj13 Maj13 ^13"],
  ["1P 3M 5P 6M", "sixth", "6 add6 add13 M6"],
  ["1P 3M 5P 6M 9M", "sixth added ninth", "6add9 6/9 69 M69"],
  ["1P 3M 6m 7M", "major seventh flat sixth", "M7b6 ^7b6"],
  [
    "1P 3M 5P 7M 11A",
    "major seventh sharp eleventh",
    "maj#4 Δ#4 Δ#11 M7#11 ^7#11 maj7#11"
  ],
  // ==Minor==
  // '''Normal'''
  ["1P 3m 5P", "minor", "m min -"],
  ["1P 3m 5P 7m", "minor seventh", "m7 min7 mi7 -7"],
  [
    "1P 3m 5P 7M",
    "minor/major seventh",
    "m/ma7 m/maj7 mM7 mMaj7 m/M7 -Δ7 mΔ -^7 -maj7"
  ],
  ["1P 3m 5P 6M", "minor sixth", "m6 -6"],
  ["1P 3m 5P 7m 9M", "minor ninth", "m9 -9"],
  ["1P 3m 5P 7M 9M", "minor/major ninth", "mM9 mMaj9 -^9"],
  ["1P 3m 5P 7m 9M 11P", "minor eleventh", "m11 -11"],
  ["1P 3m 5P 7m 9M 13M", "minor thirteenth", "m13 -13"],
  // '''Diminished'''
  ["1P 3m 5d", "diminished", "dim ° o"],
  ["1P 3m 5d 7d", "diminished seventh", "dim7 °7 o7"],
  ["1P 3m 5d 7m", "half-diminished", "m7b5 ø -7b5 h7 h"],
  // ==Dominant/Seventh==
  // '''Normal'''
  ["1P 3M 5P 7m", "dominant seventh", "7 dom"],
  ["1P 3M 5P 7m 9M", "dominant ninth", "9"],
  ["1P 3M 5P 7m 9M 13M", "dominant thirteenth", "13"],
  ["1P 3M 5P 7m 11A", "lydian dominant seventh", "7#11 7#4"],
  // '''Altered'''
  ["1P 3M 5P 7m 9m", "dominant flat ninth", "7b9"],
  ["1P 3M 5P 7m 9A", "dominant sharp ninth", "7#9"],
  ["1P 3M 7m 9m", "altered", "alt7"],
  // '''Suspended'''
  ["1P 4P 5P", "suspended fourth", "sus4 sus"],
  ["1P 2M 5P", "suspended second", "sus2"],
  ["1P 4P 5P 7m", "suspended fourth seventh", "7sus4 7sus"],
  ["1P 5P 7m 9M 11P", "eleventh", "11"],
  [
    "1P 4P 5P 7m 9m",
    "suspended fourth flat ninth",
    "b9sus phryg 7b9sus 7b9sus4"
  ],
  // ==Other==
  ["1P 5P", "fifth", "5"],
  ["1P 3M 5A", "augmented", "aug + +5 ^#5"],
  ["1P 3m 5A", "minor augmented", "m#5 -#5 m+"],
  ["1P 3M 5A 7M", "augmented seventh", "maj7#5 maj7+5 +maj7 ^7#5"],
  [
    "1P 3M 5P 7M 9M 11A",
    "major sharp eleventh (lydian)",
    "maj9#11 Δ9#11 ^9#11"
  ],
  // ==Legacy==
  ["1P 2M 4P 5P", "", "sus24 sus4add9"],
  ["1P 3M 5A 7M 9M", "", "maj9#5 Maj9#5"],
  ["1P 3M 5A 7m", "", "7#5 +7 7+ 7aug aug7"],
  ["1P 3M 5A 7m 9A", "", "7#5#9 7#9#5 7alt"],
  ["1P 3M 5A 7m 9M", "", "9#5 9+"],
  ["1P 3M 5A 7m 9M 11A", "", "9#5#11"],
  ["1P 3M 5A 7m 9m", "", "7#5b9 7b9#5"],
  ["1P 3M 5A 7m 9m 11A", "", "7#5b9#11"],
  ["1P 3M 5A 9A", "", "+add#9"],
  ["1P 3M 5A 9M", "", "M#5add9 +add9"],
  ["1P 3M 5P 6M 11A", "", "M6#11 M6b5 6#11 6b5"],
  ["1P 3M 5P 6M 7M 9M", "", "M7add13"],
  ["1P 3M 5P 6M 9M 11A", "", "69#11"],
  ["1P 3m 5P 6M 9M", "", "m69 -69"],
  ["1P 3M 5P 6m 7m", "", "7b6"],
  ["1P 3M 5P 7M 9A 11A", "", "maj7#9#11"],
  ["1P 3M 5P 7M 9M 11A 13M", "", "M13#11 maj13#11 M13+4 M13#4"],
  ["1P 3M 5P 7M 9m", "", "M7b9"],
  ["1P 3M 5P 7m 11A 13m", "", "7#11b13 7b5b13"],
  ["1P 3M 5P 7m 13M", "", "7add6 67 7add13"],
  ["1P 3M 5P 7m 9A 11A", "", "7#9#11 7b5#9 7#9b5"],
  ["1P 3M 5P 7m 9A 11A 13M", "", "13#9#11"],
  ["1P 3M 5P 7m 9A 11A 13m", "", "7#9#11b13"],
  ["1P 3M 5P 7m 9A 13M", "", "13#9"],
  ["1P 3M 5P 7m 9A 13m", "", "7#9b13"],
  ["1P 3M 5P 7m 9M 11A", "", "9#11 9+4 9#4"],
  ["1P 3M 5P 7m 9M 11A 13M", "", "13#11 13+4 13#4"],
  ["1P 3M 5P 7m 9M 11A 13m", "", "9#11b13 9b5b13"],
  ["1P 3M 5P 7m 9m 11A", "", "7b9#11 7b5b9 7b9b5"],
  ["1P 3M 5P 7m 9m 11A 13M", "", "13b9#11"],
  ["1P 3M 5P 7m 9m 11A 13m", "", "7b9b13#11 7b9#11b13 7b5b9b13"],
  ["1P 3M 5P 7m 9m 13M", "", "13b9"],
  ["1P 3M 5P 7m 9m 13m", "", "7b9b13"],
  ["1P 3M 5P 7m 9m 9A", "", "7b9#9"],
  ["1P 3M 5P 9M", "", "Madd9 2 add9 add2"],
  ["1P 3M 5P 9m", "", "Maddb9"],
  ["1P 3M 5d", "", "Mb5"],
  ["1P 3M 5d 6M 7m 9M", "", "13b5"],
  ["1P 3M 5d 7M", "", "M7b5"],
  ["1P 3M 5d 7M 9M", "", "M9b5"],
  ["1P 3M 5d 7m", "", "7b5"],
  ["1P 3M 5d 7m 9M", "", "9b5"],
  ["1P 3M 7m", "", "7no5"],
  ["1P 3M 7m 13m", "", "7b13"],
  ["1P 3M 7m 9M", "", "9no5"],
  ["1P 3M 7m 9M 13M", "", "13no5"],
  ["1P 3M 7m 9M 13m", "", "9b13"],
  ["1P 3m 4P 5P", "", "madd4"],
  ["1P 3m 5P 6m 7M", "", "mMaj7b6"],
  ["1P 3m 5P 6m 7M 9M", "", "mMaj9b6"],
  ["1P 3m 5P 7m 11P", "", "m7add11 m7add4"],
  ["1P 3m 5P 9M", "", "madd9"],
  ["1P 3m 5d 6M 7M", "", "o7M7"],
  ["1P 3m 5d 7M", "", "oM7"],
  ["1P 3m 6m 7M", "", "mb6M7"],
  ["1P 3m 6m 7m", "", "m7#5"],
  ["1P 3m 6m 7m 9M", "", "m9#5"],
  ["1P 3m 5A 7m 9M 11P", "", "m11A"],
  ["1P 3m 6m 9m", "", "mb6b9"],
  ["1P 2M 3m 5d 7m", "", "m9b5"],
  ["1P 4P 5A 7M", "", "M7#5sus4"],
  ["1P 4P 5A 7M 9M", "", "M9#5sus4"],
  ["1P 4P 5A 7m", "", "7#5sus4"],
  ["1P 4P 5P 7M", "", "M7sus4"],
  ["1P 4P 5P 7M 9M", "", "M9sus4"],
  ["1P 4P 5P 7m 9M", "", "9sus4 9sus"],
  ["1P 4P 5P 7m 9M 13M", "", "13sus4 13sus"],
  ["1P 4P 5P 7m 9m 13m", "", "7sus4b9b13 7b9b13sus4"],
  ["1P 4P 7m 10m", "", "4 quartal"],
  ["1P 5P 7m 9m 11P", "", "11b9"]
], TS = RS;
({
  ...On
});
var ka = [], Qs = {};
function D3() {
  return ka.slice();
}
function NS(e, t, n) {
  const r = WS(e), s = {
    ...Ct(e),
    name: n || "",
    quality: r,
    intervals: e,
    aliases: t
  };
  ka.push(s), s.name && (Qs[s.name] = s), Qs[s.setNum] = s, Qs[s.chroma] = s, s.aliases.forEach((i) => IS(s, i));
}
function IS(e, t) {
  Qs[t] = e;
}
function WS(e) {
  const t = (n) => e.indexOf(n) !== -1;
  return t("5A") ? "Augmented" : t("3M") ? "Major" : t("5d") ? "Diminished" : t("3m") ? "Minor" : "Unknown";
}
TS.forEach(
  ([e, t, n]) => NS(e.split(" "), n.split(" "), t)
);
ka.sort((e, t) => e.setNum - t.setNum);
var zS = (e) => {
  const t = e.reduce((n, r) => {
    const s = Ze(r).chroma;
    return s !== void 0 && (n[s] = n[s] || Ze(r).name), n;
  }, {});
  return (n) => t[n];
};
function HS(e, t = {}) {
  const n = e.map((s) => Ze(s).pc).filter((s) => s);
  return Ze.length === 0 ? [] : qS(n, 1, t).filter((s) => s.weight).sort((s, i) => i.weight - s.weight).map((s) => s.name);
}
var Vi = {
  // 3m 000100000000
  // 3M 000010000000
  anyThirds: 384,
  // 5P 000000010000
  perfectFifth: 16,
  // 5d 000000100000
  // 5A 000000001000
  nonPerfectFifths: 40,
  anySeventh: 3
}, Zi = (e) => (t) => !!(t & e), KS = Zi(Vi.anyThirds), YS = Zi(Vi.perfectFifth), OS = Zi(Vi.anySeventh), jS = Zi(Vi.nonPerfectFifths);
function US(e) {
  const t = parseInt(e.chroma, 2);
  return KS(t) && YS(t) && OS(t);
}
function JS(e) {
  const t = parseInt(e, 2);
  return jS(t) ? e : (t | 16).toString(2);
}
function qS(e, t, n) {
  const r = e[0], s = Ze(r).chroma, i = zS(e), u = Ga(e, !1), o = [];
  return u.forEach((a, c) => {
    const l = n.assumePerfectFifth && JS(a);
    D3().filter((d) => n.assumePerfectFifth && US(d) ? d.chroma === l : d.chroma === a).forEach((d) => {
      const g = d.aliases[0], C = i(c);
      c !== s ? o.push({
        weight: 0.5 * t,
        name: `${C}${g}/${r}`
      }) : o.push({ weight: 1 * t, name: `${C}${g}` });
    });
  }), o;
}
function Xs(e) {
  return e !== null && typeof e == "object" && "name" in e && typeof e.name == "string";
}
var x3 = [0, 2, 4, 5, 7, 9, 11], F3 = ({ step: e, alt: t }) => (x3[e] + t + 120) % 12, _a = ({ step: e, alt: t, oct: n, dir: r = 1 }) => r * (x3[e] + t + 12 * (n === void 0 ? -100 : n)), E3 = (e) => {
  const t = _a(e);
  return e.oct !== void 0 && t >= -12 && t <= 115 ? t + 12 : null;
};
function Ri(e) {
  return e !== null && typeof e == "object" && "step" in e && typeof e.step == "number" && "alt" in e && typeof e.alt == "number";
}
var w3 = [0, 2, 4, -1, 1, 3, 5], S3 = w3.map(
  (e) => Math.floor(e * 7 / 12)
);
function Ti(e) {
  const { step: t, alt: n, oct: r, dir: s = 1 } = e, i = w3[t] + 7 * n;
  if (r === void 0)
    return [s * i];
  const u = r - S3[t] - 4 * n;
  return [s * i, s * u];
}
var QS = [3, 0, 4, 1, 5, 2, 6];
function Ni(e) {
  const [t, n, r] = e, s = QS[$S(t)], i = Math.floor((t + 1) / 7);
  if (n === void 0)
    return { step: s, alt: i, dir: r };
  const u = n + 4 * i + S3[s];
  return { step: s, alt: i, oct: u, dir: r };
}
function $S(e) {
  const t = (e + 1) % 7;
  return t < 0 ? 7 + t : t;
}
var fl = (e, t) => Array(Math.abs(t) + 1).join(e), ro = { empty: !0, name: "", acc: "" }, eB = "([-+]?\\d+)(d{1,4}|m|M|P|A{1,4})", tB = "(AA|A|P|M|m|d|dd)([-+]?\\d+)", nB = new RegExp(
  "^" + eB + "|" + tB + "$"
);
function Xa(e) {
  const t = nB.exec(`${e}`);
  return t === null ? ["", ""] : t[1] ? [t[1], t[2]] : [t[4], t[3]];
}
var pl = {};
function vt(e) {
  return typeof e == "string" ? pl[e] || (pl[e] = rB(e)) : Ri(e) ? vt(iB(e)) : Xs(e) ? vt(e.name) : ro;
}
var dl = [0, 2, 4, 5, 7, 9, 11], B3 = "PMMPPMM";
function rB(e) {
  const t = Xa(e);
  if (t[0] === "")
    return ro;
  const n = +t[0], r = t[1], s = (Math.abs(n) - 1) % 7, i = B3[s];
  if (i === "M" && r === "P")
    return ro;
  const u = i === "M" ? "majorable" : "perfectable", o = "" + n + r, a = n < 0 ? -1 : 1, c = n === 8 || n === -8 ? n : a * (s + 1), l = sB(u, r), p = Math.floor((Math.abs(n) - 1) / 7), d = a * (dl[s] + l + 12 * p), g = (a * (dl[s] + l) % 12 + 12) % 12, C = Ti({ step: s, alt: l, oct: p, dir: a });
  return {
    empty: !1,
    name: o,
    num: n,
    q: r,
    step: s,
    alt: l,
    dir: a,
    type: u,
    simple: c,
    semitones: d,
    chroma: g,
    coord: C,
    oct: p
  };
}
function Ls(e, t) {
  const [n, r = 0] = e, s = n * 7 + r * 12 < 0, i = t || s ? [-n, -r, -1] : [n, r, 1];
  return vt(Ni(i));
}
function sB(e, t) {
  return t === "M" && e === "majorable" || t === "P" && e === "perfectable" ? 0 : t === "m" && e === "majorable" ? -1 : /^A+$/.test(t) ? t.length : /^d+$/.test(t) ? -1 * (e === "perfectable" ? t.length : t.length + 1) : 0;
}
function iB(e) {
  const { step: t, alt: n, oct: r = 0, dir: s } = e;
  if (!s)
    return "";
  const i = t + 1 + 7 * r, u = i === 0 ? t + 1 : i, o = s < 0 ? "-" : "", a = B3[t] === "M" ? "majorable" : "perfectable";
  return o + u + uB(a, n);
}
function uB(e, t) {
  return t === 0 ? e === "majorable" ? "M" : "P" : t === -1 && e === "majorable" ? "m" : t > 0 ? fl("A", t) : fl("d", e === "perfectable" ? t : t + 1);
}
var ml = (e, t) => Array(Math.abs(t) + 1).join(e), G3 = { empty: !0, name: "", pc: "", acc: "" }, gl = /* @__PURE__ */ new Map(), La = (e) => "CDEFGAB".charAt(e), Va = (e) => e < 0 ? ml("b", -e) : ml("#", e), Za = (e) => e[0] === "b" ? -e.length : e.length;
function mn(e) {
  const t = JSON.stringify(e), n = gl.get(t);
  if (n)
    return n;
  const r = typeof e == "string" ? cB(e) : Ri(e) ? mn(lB(e)) : Xs(e) ? mn(e.name) : G3;
  return gl.set(t, r), r;
}
var oB = /^([a-gA-G]?)(#{1,}|b{1,}|x{1,}|)(-?\d*)\s*(.*)$/;
function Ii(e) {
  const t = oB.exec(e);
  return t ? [t[1].toUpperCase(), t[2].replace(/x/g, "##"), t[3], t[4]] : ["", "", "", ""];
}
function Ra(e) {
  return mn(Ni(e));
}
var aB = (e, t) => (e % t + t) % t, Fu = [0, 2, 4, 5, 7, 9, 11];
function cB(e) {
  const t = Ii(e);
  if (t[0] === "" || t[3] !== "")
    return G3;
  const n = t[0], r = t[1], s = t[2], i = (n.charCodeAt(0) + 3) % 7, u = Za(r), o = s.length ? +s : void 0, a = Ti({ step: i, alt: u, oct: o }), c = n + r + s, l = n + r, p = (Fu[i] + u + 120) % 12, d = o === void 0 ? aB(Fu[i] + u, 12) - 12 * 99 : Fu[i] + u + 12 * (o + 1), g = d >= 0 && d <= 127 ? d : null, C = o === void 0 ? null : Math.pow(2, (d - 69) / 12) * 440;
  return {
    empty: !1,
    acc: r,
    alt: u,
    chroma: p,
    coord: a,
    freq: C,
    height: d,
    letter: n,
    midi: g,
    name: c,
    oct: o,
    pc: l,
    step: i
  };
}
function lB(e) {
  const { step: t, alt: n, oct: r } = e, s = La(t);
  if (!s)
    return "";
  const i = s + Va(n);
  return r || r === 0 ? i + r : i;
}
function _r(e, t) {
  const n = mn(e), r = Array.isArray(t) ? t : vt(t).coord;
  if (n.empty || !r || r.length < 2)
    return "";
  const s = n.coord, i = s.length === 1 ? [s[0] + r[0]] : [s[0] + r[0], s[1] + r[1]];
  return Ra(i).name;
}
function Wi(e, t) {
  const n = e.length;
  return (r) => {
    if (!t)
      return "";
    const s = r < 0 ? (n - -r % n) % n : r % n, i = Math.floor(r / n), u = _r(t, [0, i]);
    return _r(u, e[s]);
  };
}
function Ta(e, t) {
  const n = mn(e), r = mn(t);
  if (n.empty || r.empty)
    return "";
  const s = n.coord, i = r.coord, u = i[0] - s[0], o = s.length === 2 && i.length === 2 ? i[1] - s[1] : -Math.floor(u * 7 / 12), a = r.height === n.height && r.midi !== null && n.midi !== null && n.step > r.step;
  return Ls([u, o], a).name;
}
var k3 = (e, t) => Array(Math.abs(t) + 1).join(e);
function Hr(e, t, n) {
  return function(...r) {
    return console.warn(`${e} is deprecated. Use ${t}.`), n.apply(this, r);
  };
}
var _3 = Hr("isNamed", "isNamedPitch", Xs);
const X3 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  accToAlt: Za,
  altToAcc: Va,
  chroma: F3,
  coordToInterval: Ls,
  coordToNote: Ra,
  coordinates: Ti,
  deprecate: Hr,
  distance: Ta,
  fillStr: k3,
  height: _a,
  interval: vt,
  isNamed: _3,
  isNamedPitch: Xs,
  isPitch: Ri,
  midi: E3,
  note: mn,
  pitch: Ni,
  stepToLetter: La,
  tokenizeInterval: Xa,
  tokenizeNote: Ii,
  tonicIntervalsTransposer: Wi,
  transpose: _r
}, Symbol.toStringTag, { value: "Module" }));
var hB = [
  ["1P 3M 5P", "major", "M ^  maj"],
  ["1P 3M 5P 7M", "major seventh", "maj7 Δ ma7 M7 Maj7 ^7"],
  ["1P 3M 5P 7M 9M", "major ninth", "maj9 Δ9 ^9"],
  ["1P 3M 5P 7M 9M 13M", "major thirteenth", "maj13 Maj13 ^13"],
  ["1P 3M 5P 6M", "sixth", "6 add6 add13 M6"],
  ["1P 3M 5P 6M 9M", "sixth added ninth", "6add9 6/9 69 M69"],
  ["1P 3M 6m 7M", "major seventh flat sixth", "M7b6 ^7b6"],
  [
    "1P 3M 5P 7M 11A",
    "major seventh sharp eleventh",
    "maj#4 Δ#4 Δ#11 M7#11 ^7#11 maj7#11"
  ],
  ["1P 3m 5P", "minor", "m min -"],
  ["1P 3m 5P 7m", "minor seventh", "m7 min7 mi7 -7"],
  [
    "1P 3m 5P 7M",
    "minor/major seventh",
    "m/ma7 m/maj7 mM7 mMaj7 m/M7 -Δ7 mΔ -^7"
  ],
  ["1P 3m 5P 6M", "minor sixth", "m6 -6"],
  ["1P 3m 5P 7m 9M", "minor ninth", "m9 -9"],
  ["1P 3m 5P 7M 9M", "minor/major ninth", "mM9 mMaj9 -^9"],
  ["1P 3m 5P 7m 9M 11P", "minor eleventh", "m11 -11"],
  ["1P 3m 5P 7m 9M 13M", "minor thirteenth", "m13 -13"],
  ["1P 3m 5d", "diminished", "dim ° o"],
  ["1P 3m 5d 7d", "diminished seventh", "dim7 °7 o7"],
  ["1P 3m 5d 7m", "half-diminished", "m7b5 ø -7b5 h7 h"],
  ["1P 3M 5P 7m", "dominant seventh", "7 dom"],
  ["1P 3M 5P 7m 9M", "dominant ninth", "9"],
  ["1P 3M 5P 7m 9M 13M", "dominant thirteenth", "13"],
  ["1P 3M 5P 7m 11A", "lydian dominant seventh", "7#11 7#4"],
  ["1P 3M 5P 7m 9m", "dominant flat ninth", "7b9"],
  ["1P 3M 5P 7m 9A", "dominant sharp ninth", "7#9"],
  ["1P 3M 7m 9m", "altered", "alt7"],
  ["1P 4P 5P", "suspended fourth", "sus4 sus"],
  ["1P 2M 5P", "suspended second", "sus2"],
  ["1P 4P 5P 7m", "suspended fourth seventh", "7sus4 7sus"],
  ["1P 5P 7m 9M 11P", "eleventh", "11"],
  [
    "1P 4P 5P 7m 9m",
    "suspended fourth flat ninth",
    "b9sus phryg 7b9sus 7b9sus4"
  ],
  ["1P 5P", "fifth", "5"],
  ["1P 3M 5A", "augmented", "aug + +5 ^#5"],
  ["1P 3m 5A", "minor augmented", "m#5 -#5 m+"],
  ["1P 3M 5A 7M", "augmented seventh", "maj7#5 maj7+5 +maj7 ^7#5"],
  [
    "1P 3M 5P 7M 9M 11A",
    "major sharp eleventh (lydian)",
    "maj9#11 Δ9#11 ^9#11"
  ],
  ["1P 2M 4P 5P", "", "sus24 sus4add9"],
  ["1P 3M 5A 7M 9M", "", "maj9#5 Maj9#5"],
  ["1P 3M 5A 7m", "", "7#5 +7 7+ 7aug aug7"],
  ["1P 3M 5A 7m 9A", "", "7#5#9 7#9#5 7alt"],
  ["1P 3M 5A 7m 9M", "", "9#5 9+"],
  ["1P 3M 5A 7m 9M 11A", "", "9#5#11"],
  ["1P 3M 5A 7m 9m", "", "7#5b9 7b9#5"],
  ["1P 3M 5A 7m 9m 11A", "", "7#5b9#11"],
  ["1P 3M 5A 9A", "", "+add#9"],
  ["1P 3M 5A 9M", "", "M#5add9 +add9"],
  ["1P 3M 5P 6M 11A", "", "M6#11 M6b5 6#11 6b5"],
  ["1P 3M 5P 6M 7M 9M", "", "M7add13"],
  ["1P 3M 5P 6M 9M 11A", "", "69#11"],
  ["1P 3m 5P 6M 9M", "", "m69 -69"],
  ["1P 3M 5P 6m 7m", "", "7b6"],
  ["1P 3M 5P 7M 9A 11A", "", "maj7#9#11"],
  ["1P 3M 5P 7M 9M 11A 13M", "", "M13#11 maj13#11 M13+4 M13#4"],
  ["1P 3M 5P 7M 9m", "", "M7b9"],
  ["1P 3M 5P 7m 11A 13m", "", "7#11b13 7b5b13"],
  ["1P 3M 5P 7m 13M", "", "7add6 67 7add13"],
  ["1P 3M 5P 7m 9A 11A", "", "7#9#11 7b5#9 7#9b5"],
  ["1P 3M 5P 7m 9A 11A 13M", "", "13#9#11"],
  ["1P 3M 5P 7m 9A 11A 13m", "", "7#9#11b13"],
  ["1P 3M 5P 7m 9A 13M", "", "13#9"],
  ["1P 3M 5P 7m 9A 13m", "", "7#9b13"],
  ["1P 3M 5P 7m 9M 11A", "", "9#11 9+4 9#4"],
  ["1P 3M 5P 7m 9M 11A 13M", "", "13#11 13+4 13#4"],
  ["1P 3M 5P 7m 9M 11A 13m", "", "9#11b13 9b5b13"],
  ["1P 3M 5P 7m 9m 11A", "", "7b9#11 7b5b9 7b9b5"],
  ["1P 3M 5P 7m 9m 11A 13M", "", "13b9#11"],
  ["1P 3M 5P 7m 9m 11A 13m", "", "7b9b13#11 7b9#11b13 7b5b9b13"],
  ["1P 3M 5P 7m 9m 13M", "", "13b9"],
  ["1P 3M 5P 7m 9m 13m", "", "7b9b13"],
  ["1P 3M 5P 7m 9m 9A", "", "7b9#9"],
  ["1P 3M 5P 9M", "", "Madd9 2 add9 add2"],
  ["1P 3M 5P 9m", "", "Maddb9"],
  ["1P 3M 5d", "", "Mb5"],
  ["1P 3M 5d 6M 7m 9M", "", "13b5"],
  ["1P 3M 5d 7M", "", "M7b5"],
  ["1P 3M 5d 7M 9M", "", "M9b5"],
  ["1P 3M 5d 7m", "", "7b5"],
  ["1P 3M 5d 7m 9M", "", "9b5"],
  ["1P 3M 7m", "", "7no5"],
  ["1P 3M 7m 13m", "", "7b13"],
  ["1P 3M 7m 9M", "", "9no5"],
  ["1P 3M 7m 9M 13M", "", "13no5"],
  ["1P 3M 7m 9M 13m", "", "9b13"],
  ["1P 3m 4P 5P", "", "madd4"],
  ["1P 3m 5P 6m 7M", "", "mMaj7b6"],
  ["1P 3m 5P 6m 7M 9M", "", "mMaj9b6"],
  ["1P 3m 5P 7m 11P", "", "m7add11 m7add4"],
  ["1P 3m 5P 9M", "", "madd9"],
  ["1P 3m 5d 6M 7M", "", "o7M7"],
  ["1P 3m 5d 7M", "", "oM7"],
  ["1P 3m 6m 7M", "", "mb6M7"],
  ["1P 3m 6m 7m", "", "m7#5"],
  ["1P 3m 6m 7m 9M", "", "m9#5"],
  ["1P 3m 5A 7m 9M 11P", "", "m11A"],
  ["1P 3m 6m 9m", "", "mb6b9"],
  ["1P 2M 3m 5d 7m", "", "m9b5"],
  ["1P 4P 5A 7M", "", "M7#5sus4"],
  ["1P 4P 5A 7M 9M", "", "M9#5sus4"],
  ["1P 4P 5A 7m", "", "7#5sus4"],
  ["1P 4P 5P 7M", "", "M7sus4"],
  ["1P 4P 5P 7M 9M", "", "M9sus4"],
  ["1P 4P 5P 7m 9M", "", "9sus4 9sus"],
  ["1P 4P 5P 7m 9M 13M", "", "13sus4 13sus"],
  ["1P 4P 5P 7m 9m 13m", "", "7sus4b9b13 7b9b13sus4"],
  ["1P 4P 7m 10m", "", "4 quartal"],
  ["1P 5P 7m 9m 11P", "", "11b9"]
], fB = hB, pB = {
  ...On,
  name: "",
  quality: "Unknown",
  intervals: [],
  aliases: []
}, Kr = [], or = {};
function Na(e) {
  return or[e] || pB;
}
var dB = Hr("ChordType.chordType", "ChordType.get", Na);
function mB() {
  return Kr.map((e) => e.name).filter((e) => e);
}
function gB() {
  return Kr.map((e) => e.aliases[0]).filter((e) => e);
}
function yB() {
  return Object.keys(or);
}
function zi() {
  return Kr.slice();
}
var bB = Hr("ChordType.entries", "ChordType.all", zi);
function MB() {
  Kr = [], or = {};
}
function L3(e, t, n) {
  const r = AB(e), s = {
    ...Ct(e),
    name: n || "",
    quality: r,
    intervals: e,
    aliases: t
  };
  Kr.push(s), s.name && (or[s.name] = s), or[s.setNum] = s, or[s.chroma] = s, s.aliases.forEach((i) => CB(s, i));
}
function CB(e, t) {
  or[t] = e;
}
function AB(e) {
  const t = (n) => e.indexOf(n) !== -1;
  return t("5A") ? "Augmented" : t("3M") ? "Major" : t("5d") ? "Diminished" : t("3m") ? "Minor" : "Unknown";
}
fB.forEach(
  ([e, t, n]) => L3(e.split(" "), n.split(" "), t)
);
Kr.sort((e, t) => e.setNum - t.setNum);
var V3 = {
  names: mB,
  symbols: gB,
  get: Na,
  all: zi,
  add: L3,
  removeAll: MB,
  keys: yB,
  entries: bB,
  chordType: dB
}, PB = [
  // Basic scales
  ["1P 2M 3M 5P 6M", "major pentatonic", "pentatonic"],
  ["1P 2M 3M 4P 5P 6M 7M", "major", "ionian"],
  ["1P 2M 3m 4P 5P 6m 7m", "minor", "aeolian"],
  // Jazz common scales
  ["1P 2M 3m 3M 5P 6M", "major blues"],
  ["1P 3m 4P 5d 5P 7m", "minor blues", "blues"],
  ["1P 2M 3m 4P 5P 6M 7M", "melodic minor"],
  ["1P 2M 3m 4P 5P 6m 7M", "harmonic minor"],
  ["1P 2M 3M 4P 5P 6M 7m 7M", "bebop"],
  ["1P 2M 3m 4P 5d 6m 6M 7M", "diminished", "whole-half diminished"],
  // Modes
  ["1P 2M 3m 4P 5P 6M 7m", "dorian"],
  ["1P 2M 3M 4A 5P 6M 7M", "lydian"],
  ["1P 2M 3M 4P 5P 6M 7m", "mixolydian", "dominant"],
  ["1P 2m 3m 4P 5P 6m 7m", "phrygian"],
  ["1P 2m 3m 4P 5d 6m 7m", "locrian"],
  // 5-note scales
  ["1P 3M 4P 5P 7M", "ionian pentatonic"],
  ["1P 3M 4P 5P 7m", "mixolydian pentatonic", "indian"],
  ["1P 2M 4P 5P 6M", "ritusen"],
  ["1P 2M 4P 5P 7m", "egyptian"],
  ["1P 3M 4P 5d 7m", "neopolitan major pentatonic"],
  ["1P 3m 4P 5P 6m", "vietnamese 1"],
  ["1P 2m 3m 5P 6m", "pelog"],
  ["1P 2m 4P 5P 6m", "kumoijoshi"],
  ["1P 2M 3m 5P 6m", "hirajoshi"],
  ["1P 2m 4P 5d 7m", "iwato"],
  ["1P 2m 4P 5P 7m", "in-sen"],
  ["1P 3M 4A 5P 7M", "lydian pentatonic", "chinese"],
  ["1P 3m 4P 6m 7m", "malkos raga"],
  ["1P 3m 4P 5d 7m", "locrian pentatonic", "minor seven flat five pentatonic"],
  ["1P 3m 4P 5P 7m", "minor pentatonic", "vietnamese 2"],
  ["1P 3m 4P 5P 6M", "minor six pentatonic"],
  ["1P 2M 3m 5P 6M", "flat three pentatonic", "kumoi"],
  ["1P 2M 3M 5P 6m", "flat six pentatonic"],
  ["1P 2m 3M 5P 6M", "scriabin"],
  ["1P 3M 5d 6m 7m", "whole tone pentatonic"],
  ["1P 3M 4A 5A 7M", "lydian #5P pentatonic"],
  ["1P 3M 4A 5P 7m", "lydian dominant pentatonic"],
  ["1P 3m 4P 5P 7M", "minor #7M pentatonic"],
  ["1P 3m 4d 5d 7m", "super locrian pentatonic"],
  // 6-note scales
  ["1P 2M 3m 4P 5P 7M", "minor hexatonic"],
  ["1P 2A 3M 5P 5A 7M", "augmented"],
  ["1P 2M 4P 5P 6M 7m", "piongio"],
  ["1P 2m 3M 4A 6M 7m", "prometheus neopolitan"],
  ["1P 2M 3M 4A 6M 7m", "prometheus"],
  ["1P 2m 3M 5d 6m 7m", "mystery #1"],
  ["1P 2m 3M 4P 5A 6M", "six tone symmetric"],
  ["1P 2M 3M 4A 5A 6A", "whole tone", "messiaen's mode #1"],
  ["1P 2m 4P 4A 5P 7M", "messiaen's mode #5"],
  // 7-note scales
  ["1P 2M 3M 4P 5d 6m 7m", "locrian major", "arabian"],
  ["1P 2m 3M 4A 5P 6m 7M", "double harmonic lydian"],
  [
    "1P 2m 2A 3M 4A 6m 7m",
    "altered",
    "super locrian",
    "diminished whole tone",
    "pomeroy"
  ],
  ["1P 2M 3m 4P 5d 6m 7m", "locrian #2", "half-diminished", "aeolian b5"],
  [
    "1P 2M 3M 4P 5P 6m 7m",
    "mixolydian b6",
    "melodic minor fifth mode",
    "hindu"
  ],
  ["1P 2M 3M 4A 5P 6M 7m", "lydian dominant", "lydian b7", "overtone"],
  ["1P 2M 3M 4A 5A 6M 7M", "lydian augmented"],
  [
    "1P 2m 3m 4P 5P 6M 7m",
    "dorian b2",
    "phrygian #6",
    "melodic minor second mode"
  ],
  [
    "1P 2m 3m 4d 5d 6m 7d",
    "ultralocrian",
    "superlocrian bb7",
    "superlocrian diminished"
  ],
  ["1P 2m 3m 4P 5d 6M 7m", "locrian 6", "locrian natural 6", "locrian sharp 6"],
  ["1P 2A 3M 4P 5P 5A 7M", "augmented heptatonic"],
  // Source https://en.wikipedia.org/wiki/Ukrainian_Dorian_scale
  [
    "1P 2M 3m 4A 5P 6M 7m",
    "dorian #4",
    "ukrainian dorian",
    "romanian minor",
    "altered dorian"
  ],
  ["1P 2M 3m 4A 5P 6M 7M", "lydian diminished"],
  ["1P 2M 3M 4A 5A 7m 7M", "leading whole tone"],
  ["1P 2M 3M 4A 5P 6m 7m", "lydian minor"],
  ["1P 2m 3M 4P 5P 6m 7m", "phrygian dominant", "spanish", "phrygian major"],
  ["1P 2m 3m 4P 5P 6m 7M", "balinese"],
  ["1P 2m 3m 4P 5P 6M 7M", "neopolitan major"],
  ["1P 2M 3M 4P 5P 6m 7M", "harmonic major"],
  ["1P 2m 3M 4P 5P 6m 7M", "double harmonic major", "gypsy"],
  ["1P 2M 3m 4A 5P 6m 7M", "hungarian minor"],
  ["1P 2A 3M 4A 5P 6M 7m", "hungarian major"],
  ["1P 2m 3M 4P 5d 6M 7m", "oriental"],
  ["1P 2m 3m 3M 4A 5P 7m", "flamenco"],
  ["1P 2m 3m 4A 5P 6m 7M", "todi raga"],
  ["1P 2m 3M 4P 5d 6m 7M", "persian"],
  ["1P 2m 3M 5d 6m 7m 7M", "enigmatic"],
  [
    "1P 2M 3M 4P 5A 6M 7M",
    "major augmented",
    "major #5",
    "ionian augmented",
    "ionian #5"
  ],
  ["1P 2A 3M 4A 5P 6M 7M", "lydian #9"],
  // 8-note scales
  ["1P 2m 2M 4P 4A 5P 6m 7M", "messiaen's mode #4"],
  ["1P 2m 3M 4P 4A 5P 6m 7M", "purvi raga"],
  ["1P 2m 3m 3M 4P 5P 6m 7m", "spanish heptatonic"],
  ["1P 2M 3m 3M 4P 5P 6M 7m", "bebop minor"],
  ["1P 2M 3M 4P 5P 5A 6M 7M", "bebop major"],
  ["1P 2m 3m 4P 5d 5P 6m 7m", "bebop locrian"],
  ["1P 2M 3m 4P 5P 6m 7m 7M", "minor bebop"],
  ["1P 2M 3M 4P 5d 5P 6M 7M", "ichikosucho"],
  ["1P 2M 3m 4P 5P 6m 6M 7M", "minor six diminished"],
  [
    "1P 2m 3m 3M 4A 5P 6M 7m",
    "half-whole diminished",
    "dominant diminished",
    "messiaen's mode #2"
  ],
  ["1P 3m 3M 4P 5P 6M 7m 7M", "kafi raga"],
  ["1P 2M 3M 4P 4A 5A 6A 7M", "messiaen's mode #6"],
  // 9-note scales
  ["1P 2M 3m 3M 4P 5d 5P 6M 7m", "composite blues"],
  ["1P 2M 3m 3M 4A 5P 6m 7m 7M", "messiaen's mode #3"],
  // 10-note scales
  ["1P 2m 2M 3m 4P 4A 5P 6m 6M 7M", "messiaen's mode #7"],
  // 12-note scales
  ["1P 2m 2M 3m 3M 4P 5d 5P 6m 6M 7m 7M", "chromatic"]
], vB = PB, DB = {
  ...On,
  intervals: [],
  aliases: []
}, Hi = [], ar = {};
function Z3() {
  return Hi.map((e) => e.name);
}
function Ki(e) {
  return ar[e] || DB;
}
var xB = Ki;
function Yr() {
  return Hi.slice();
}
var FB = Yr;
function EB() {
  return Object.keys(ar);
}
function wB() {
  Hi = [], ar = {};
}
function R3(e, t, n = []) {
  const r = { ...Ct(e), name: t, intervals: e, aliases: n };
  return Hi.push(r), ar[r.name] = r, ar[r.setNum] = r, ar[r.chroma] = r, r.aliases.forEach((s) => SB(r, s)), r;
}
function SB(e, t) {
  ar[t] = e;
}
vB.forEach(
  ([e, t, ...n]) => R3(e.split(" "), t, n)
);
var T3 = {
  names: Z3,
  get: Ki,
  all: Yr,
  add: R3,
  removeAll: wB,
  keys: EB,
  // deprecated
  entries: FB,
  scaleType: xB
}, so = {
  empty: !0,
  name: "",
  symbol: "",
  root: "",
  rootDegree: 0,
  type: "",
  tonic: null,
  setNum: NaN,
  quality: "Unknown",
  chroma: "",
  normalized: "",
  aliases: [],
  notes: [],
  intervals: []
};
function Ia(e) {
  const [t, n, r, s] = Ii(e);
  return t === "" ? ["", e] : t === "A" && s === "ug" ? ["", "aug"] : [t + n, r + s];
}
function dr(e) {
  if (e === "")
    return so;
  if (Array.isArray(e) && e.length === 2)
    return $s(e[1], e[0]);
  {
    const [t, n] = Ia(e), r = $s(n, t);
    return r.empty ? $s(e) : r;
  }
}
function $s(e, t, n) {
  const r = Na(e), s = mn(t || ""), i = mn(n || "");
  if (r.empty || t && s.empty || n && i.empty)
    return so;
  const u = Ta(s.pc, i.pc), o = r.intervals.indexOf(u) + 1;
  if (!i.empty && !o)
    return so;
  const a = Array.from(r.intervals);
  for (let d = 1; d < o; d++) {
    const g = a[0][0], C = a[0][1], A = parseInt(g, 10) + 7;
    a.push(`${A}${C}`), a.shift();
  }
  const c = s.empty ? [] : a.map((d) => _r(s, d));
  e = r.aliases.indexOf(e) !== -1 ? e : r.aliases[0];
  const l = `${s.empty ? "" : s.pc}${e}${i.empty || o <= 1 ? "" : "/" + i.pc}`, p = `${t ? s.pc + " " : ""}${r.name}${o > 1 && n ? " over " + i.pc : ""}`;
  return {
    ...r,
    name: p,
    symbol: l,
    type: r.name,
    root: i.name,
    intervals: a,
    rootDegree: o,
    tonic: s.name,
    notes: c
  };
}
var BB = Hr("Chord.chord", "Chord.get", dr);
function GB(e, t) {
  const [n, r] = Ia(e);
  return n ? _r(n, t) + r : e;
}
function kB(e) {
  const t = dr(e), n = Li(t.chroma);
  return Yr().filter((r) => n(r.chroma)).map((r) => r.name);
}
function _B(e) {
  const t = dr(e), n = Li(t.chroma);
  return zi().filter((r) => n(r.chroma)).map((r) => t.tonic + r.aliases[0]);
}
function XB(e) {
  const t = dr(e), n = Xi(t.chroma);
  return zi().filter((r) => n(r.chroma)).map((r) => t.tonic + r.aliases[0]);
}
function LB(e) {
  const { intervals: t, tonic: n } = dr(e), r = Wi(t, n);
  return (s) => s ? r(s > 0 ? s - 1 : s) : "";
}
function VB(e) {
  const { intervals: t, tonic: n } = dr(e);
  return Wi(t, n);
}
var ZB = {
  getChord: $s,
  get: dr,
  detect: HS,
  chordScales: kB,
  extended: _B,
  reduced: XB,
  tokenize: Ia,
  transpose: GB,
  degrees: LB,
  steps: VB,
  chord: BB
}, RB = [
  [
    0.125,
    "dl",
    ["large", "duplex longa", "maxima", "octuple", "octuple whole"]
  ],
  [0.25, "l", ["long", "longa"]],
  [0.5, "d", ["double whole", "double", "breve"]],
  [1, "w", ["whole", "semibreve"]],
  [2, "h", ["half", "minim"]],
  [4, "q", ["quarter", "crotchet"]],
  [8, "e", ["eighth", "quaver"]],
  [16, "s", ["sixteenth", "semiquaver"]],
  [32, "t", ["thirty-second", "demisemiquaver"]],
  [64, "sf", ["sixty-fourth", "hemidemisemiquaver"]],
  [128, "h", ["hundred twenty-eighth"]],
  [256, "th", ["two hundred fifty-sixth"]]
], TB = RB, Yi = [];
TB.forEach(
  ([e, t, n]) => OB(e, t, n)
);
var NB = {
  empty: !0,
  name: "",
  value: 0,
  fraction: [0, 0],
  shorthand: "",
  dots: "",
  names: []
};
function IB() {
  return Yi.reduce((e, t) => (t.names.forEach((n) => e.push(n)), e), []);
}
function WB() {
  return Yi.map((e) => e.shorthand);
}
var zB = /^([^.]+)(\.*)$/;
function Wa(e) {
  const [t, n, r] = zB.exec(e) || [], s = Yi.find(
    (o) => o.shorthand === n || o.names.includes(n)
  );
  if (!s)
    return NB;
  const i = jB(s.fraction, r.length), u = i[0] / i[1];
  return { ...s, name: e, dots: r, value: u, fraction: i };
}
var HB = (e) => Wa(e).value, KB = (e) => Wa(e).fraction, YB = { names: IB, shorthands: WB, get: Wa, value: HB, fraction: KB };
function OB(e, t, n) {
  Yi.push({
    empty: !1,
    dots: "",
    name: "",
    value: 1 / e,
    fraction: e < 1 ? [1 / e, 1] : [1, e],
    shorthand: t,
    names: n
  });
}
function jB(e, t) {
  const n = Math.pow(2, t);
  let r = e[0] * n, s = e[1] * n;
  const i = r;
  for (let u = 0; u < t; u++)
    r += i / Math.pow(2, u + 1);
  for (; r % 2 === 0 && s % 2 === 0; )
    r /= 2, s /= 2;
  return [r, s];
}
function UB() {
  return "1P 2M 3M 4P 5P 6m 7m".split(" ");
}
var N3 = vt, JB = (e) => vt(e).name, qB = (e) => vt(e).semitones, QB = (e) => vt(e).q, $B = (e) => vt(e).num;
function e6(e) {
  const t = vt(e);
  return t.empty ? "" : t.simple + t.q;
}
function t6(e) {
  const t = vt(e);
  if (t.empty)
    return "";
  const n = (7 - t.step) % 7, r = t.type === "perfectable" ? -t.alt : -(t.alt + 1);
  return vt({ step: n, alt: r, oct: t.oct, dir: t.dir }).name;
}
var n6 = [1, 2, 2, 3, 3, 4, 5, 5, 6, 6, 7, 7], r6 = "P m M m M P d P m M m M".split(" ");
function s6(e) {
  const t = e < 0 ? -1 : 1, n = Math.abs(e), r = n % 12, s = Math.floor(n / 12);
  return t * (n6[r] + 7 * s) + r6[r];
}
var i6 = ki, I3 = W3((e, t) => [e[0] + t[0], e[1] + t[1]]), u6 = (e) => (t) => I3(e, t), o6 = W3((e, t) => [e[0] - t[0], e[1] - t[1]]);
function a6(e, t) {
  const n = N3(e);
  if (n.empty)
    return "";
  const [r, s, i] = n.coord;
  return Ls([r + t, s, i]).name;
}
var lr = {
  names: UB,
  get: N3,
  name: JB,
  num: $B,
  semitones: qB,
  quality: QB,
  fromSemitones: s6,
  distance: i6,
  invert: t6,
  simplify: e6,
  add: I3,
  addTo: u6,
  substract: o6,
  transposeFifths: a6
};
function W3(e) {
  return (t, n) => {
    const r = vt(t).coord, s = vt(n).coord;
    if (r && s) {
      const i = e(r, s);
      return Ls(i).name;
    }
  };
}
function z3(e) {
  return +e >= 0 && +e <= 127;
}
function H3(e) {
  if (z3(e))
    return +e;
  const t = Ze(e);
  return t.empty ? null : t.midi;
}
function c6(e, t = 440) {
  return Math.pow(2, (e - 69) / 12) * t;
}
var l6 = Math.log(2), h6 = Math.log(440);
function za(e) {
  const t = 12 * (Math.log(e) - h6) / l6 + 69;
  return Math.round(t * 100) / 100;
}
var f6 = "C C# D D# E F F# G G# A A# B".split(" "), p6 = "C Db D Eb E F Gb G Ab A Bb B".split(" ");
function Qn(e, t = {}) {
  if (isNaN(e) || e === -1 / 0 || e === 1 / 0) return "";
  e = Math.round(e);
  const r = (t.sharps === !0 ? f6 : p6)[e % 12];
  if (t.pitchClass)
    return r;
  const s = Math.floor(e / 12) - 1;
  return r + s;
}
function Ha(e) {
  return e % 12;
}
function d6(e) {
  return e.split("").reduce((t, n, r) => (r < 12 && n === "1" && t.push(r), t), []);
}
function m6(e) {
  return e.map(Ha).sort((t, n) => t - n).filter((t, n, r) => n === 0 || t !== r[n - 1]);
}
function Ka(e) {
  return Array.isArray(e) ? m6(e) : d6(e);
}
function g6(e) {
  const t = Ka(e);
  return (n) => {
    const r = Ha(n);
    for (let s = 0; s < 12; s++) {
      if (t.includes(r + s)) return n + s;
      if (t.includes(r - s)) return n - s;
    }
  };
}
function K3(e, t) {
  const n = Ka(e), r = n.length;
  return (s) => {
    const i = s < 0 ? (r - -s % r) % r : s % r, u = Math.floor(s / r);
    return n[i] + u * 12 + t;
  };
}
function y6(e, t) {
  const n = K3(e, t);
  return (r) => {
    if (r !== 0)
      return n(r > 0 ? r - 1 : r);
  };
}
var b6 = {
  chroma: Ha,
  freqToMidi: za,
  isMidi: z3,
  midiToFreq: c6,
  midiToNoteName: Qn,
  pcsetNearest: g6,
  pcset: Ka,
  pcsetDegrees: y6,
  pcsetSteps: K3,
  toMidi: H3
}, M6 = ["C", "D", "E", "F", "G", "A", "B"], Y3 = (e) => e.name, O3 = (e) => e.map(Ze).filter((t) => !t.empty);
function C6(e) {
  return e === void 0 ? M6.slice() : Array.isArray(e) ? O3(e).map(Y3) : [];
}
var un = Ze, A6 = (e) => un(e).name, P6 = (e) => un(e).pc, v6 = (e) => un(e).acc, D6 = (e) => un(e).oct, x6 = (e) => un(e).midi, F6 = (e) => un(e).freq, E6 = (e) => un(e).chroma;
function j3(e) {
  return Qn(e);
}
function w6(e) {
  return Qn(za(e));
}
function S6(e) {
  return Qn(za(e), { sharps: !0 });
}
function B6(e) {
  return Qn(e, { sharps: !0 });
}
var G6 = ki, rn = sn, k6 = sn, U3 = (e) => (t) => rn(t, e), _6 = U3, J3 = (e) => (t) => rn(e, t), X6 = J3;
function di(e, t) {
  return rn(e, [t, 0]);
}
var L6 = di;
function V6(e, t) {
  return rn(e, [0, t]);
}
var Ya = (e, t) => e.height - t.height, Z6 = (e, t) => t.height - e.height;
function q3(e, t) {
  return t = t || Ya, O3(e).sort(t).map(Y3);
}
function Q3(e) {
  return q3(e, Ya).filter(
    (t, n, r) => n === 0 || t !== r[n - 1]
  );
}
var R6 = (e) => {
  const t = un(e);
  return t.empty ? "" : Qn(t.midi || t.chroma, {
    sharps: t.alt > 0,
    pitchClass: t.midi === null
  });
};
function $3(e, t) {
  const n = un(e);
  if (n.empty)
    return "";
  const r = un(
    t || Qn(n.midi || n.chroma, {
      sharps: n.alt < 0,
      pitchClass: !0
    })
  );
  if (r.empty || r.chroma !== n.chroma)
    return "";
  if (n.oct === void 0)
    return r.pc;
  const s = n.chroma - n.alt, i = r.chroma - r.alt, u = s > 11 || i < 0 ? -1 : s < 0 || i > 11 ? 1 : 0, o = n.oct + u;
  return r.pc + o;
}
var Rt = {
  names: C6,
  get: un,
  name: A6,
  pitchClass: P6,
  accidentals: v6,
  octave: D6,
  midi: x6,
  ascending: Ya,
  descending: Z6,
  distance: G6,
  sortedNames: q3,
  sortedUniqNames: Q3,
  fromMidi: j3,
  fromMidiSharps: B6,
  freq: F6,
  fromFreq: w6,
  fromFreqSharps: S6,
  chroma: E6,
  transpose: rn,
  tr: k6,
  transposeBy: U3,
  trBy: _6,
  transposeFrom: J3,
  trFrom: X6,
  transposeFifths: di,
  transposeOctaves: V6,
  trFifths: L6,
  simplify: R6,
  enharmonic: $3
}, eC = { empty: !0, name: "", chordType: "" }, yl = {};
function jn(e) {
  return typeof e == "string" ? yl[e] || (yl[e] = K6(e)) : typeof e == "number" ? jn(Oi[e] || "") : xa(e) ? I6(e) : Da(e) ? jn(e.name) : eC;
}
var T6 = jn;
function N6(e = !0) {
  return (e ? Oi : H6).slice();
}
function I6(e) {
  return jn(Gi(e.alt) + Oi[e.step]);
}
var W6 = /^(#{1,}|b{1,}|x{1,}|)(IV|I{1,3}|VI{0,2}|iv|i{1,3}|vi{0,2})([^IViv]*)$/;
function z6(e) {
  return W6.exec(e) || ["", "", "", ""];
}
var tC = "I II III IV V VI VII", Oi = tC.split(" "), H6 = tC.toLowerCase().split(" ");
function K6(e) {
  const [t, n, r, s] = z6(e);
  if (!r)
    return eC;
  const i = r.toUpperCase(), u = Oi.indexOf(i), o = Fa(n), a = 1;
  return {
    empty: !1,
    name: t,
    roman: r,
    interval: dn({ step: u, alt: o, dir: a }).name,
    acc: n,
    chordType: s,
    alt: o,
    step: u,
    major: r === i,
    oct: 0,
    dir: a
  };
}
var Y6 = {
  names: N6,
  get: jn,
  // deprecated
  romanNumeral: T6
}, Mt = Object.freeze([]), nC = {
  type: "major",
  tonic: "",
  alteration: 0,
  keySignature: ""
}, ei = {
  tonic: "",
  grades: Mt,
  intervals: Mt,
  scale: Mt,
  triads: Mt,
  chords: Mt,
  chordsHarmonicFunction: Mt,
  chordScales: Mt,
  secondaryDominants: Mt,
  secondaryDominantSupertonics: Mt,
  substituteDominantsMinorRelative: Mt,
  substituteDominants: Mt,
  substituteDominantSupertonics: Mt,
  secondaryDominantsMinorRelative: Mt
}, O6 = {
  ...nC,
  ...ei,
  type: "major",
  minorRelative: "",
  scale: Mt,
  substituteDominants: Mt,
  secondaryDominantSupertonics: Mt,
  substituteDominantsMinorRelative: Mt
}, j6 = {
  ...nC,
  type: "minor",
  relativeMajor: "",
  natural: ei,
  harmonic: ei,
  melodic: ei
}, Eu = (e, t, n = "") => t.map((r, s) => `${e[s]}${n}${r}`);
function ji(e, t, n, r, s) {
  return (i) => {
    const u = e.map((g) => jn(g).interval || ""), o = u.map((g) => rn(i, g)), a = Eu(o, n), c = o.map((g) => rn(g, "5P")).map(
      (g) => (
        // A secondary dominant is a V chord which:
        // 1. is not diatonic to the key,
        // 2. it must have a diatonic root.
        o.includes(g) && !a.includes(g + "7") ? g + "7" : ""
      )
    ), l = bl(
      c,
      t
    ), p = c.map((g) => {
      if (!g) return "";
      const C = g.slice(0, -1);
      return rn(C, "5d") + "7";
    }), d = bl(
      p,
      t
    );
    return {
      tonic: i,
      grades: e,
      intervals: u,
      scale: o,
      triads: Eu(o, t),
      chords: a,
      chordsHarmonicFunction: r.slice(),
      chordScales: Eu(o, s, " "),
      secondaryDominants: c,
      secondaryDominantSupertonics: l,
      substituteDominants: p,
      substituteDominantSupertonics: d,
      // @deprecated use secondaryDominantsSupertonic
      secondaryDominantsMinorRelative: l,
      // @deprecated use secondaryDominantsSupertonic
      substituteDominantsMinorRelative: d
    };
  };
}
var bl = (e, t) => e.map((n, r) => {
  if (!n) return "";
  const s = n.slice(0, -1), i = rn(s, "5P");
  return t[r].endsWith("m") ? i + "m7" : i + "m7b5";
}), rC = (e, t) => {
  const n = Ze(e), r = Ze(t);
  return n.empty || r.empty ? 0 : r.coord[0] - n.coord[0];
}, U6 = ji(
  "I II III IV V VI VII".split(" "),
  " m m   m dim".split(" "),
  "maj7 m7 m7 maj7 7 m7 m7b5".split(" "),
  "T SD T SD D T D".split(" "),
  "major,dorian,phrygian,lydian,mixolydian,minor,locrian".split(",")
), J6 = ji(
  "I II bIII IV V bVI bVII".split(" "),
  "m dim  m m  ".split(" "),
  "m7 m7b5 maj7 m7 m7 maj7 7".split(" "),
  "T SD T SD D SD SD".split(" "),
  "minor,locrian,major,dorian,phrygian,lydian,mixolydian".split(",")
), q6 = ji(
  "I II bIII IV V bVI VII".split(" "),
  "m dim aug m   dim".split(" "),
  "mMaj7 m7b5 +maj7 m7 7 maj7 o7".split(" "),
  "T SD T SD D SD D".split(" "),
  "harmonic minor,locrian 6,major augmented,lydian diminished,phrygian dominant,lydian #9,ultralocrian".split(
    ","
  )
), Q6 = ji(
  "I II bIII IV V VI VII".split(" "),
  "m m aug   dim dim".split(" "),
  "m6 m7 +maj7 7 7 m7b5 m7b5".split(" "),
  "T SD T SD D  ".split(" "),
  "melodic minor,dorian b2,lydian augmented,lydian dominant,mixolydian b6,locrian #2,altered".split(
    ","
  )
);
function $6(e) {
  const t = Ze(e).pc;
  if (!t) return O6;
  const n = U6(t), r = rC("C", t);
  return {
    ...n,
    type: "major",
    minorRelative: rn(t, "-3m"),
    alteration: r,
    keySignature: Gi(r)
  };
}
function e8(e) {
  const t = Ze(e).pc;
  if (!t) return j6;
  const n = rC("C", t) - 3;
  return {
    type: "minor",
    tonic: t,
    relativeMajor: rn(t, "3m"),
    alteration: n,
    keySignature: Gi(n),
    natural: J6(t),
    harmonic: q6(t),
    melodic: Q6(t)
  };
}
function t8(e) {
  return typeof e == "number" ? di("C", e) : typeof e == "string" && /^b+|#+$/.test(e) ? di("C", Fa(e)) : null;
}
var n8 = { majorKey: $6, majorTonicFromKeySignature: t8, minorKey: e8 }, r8 = dn;
function s8(e) {
  const t = dn(e);
  return t.empty ? "" : t.simple + t.q;
}
function i8(e, t) {
  const n = r8(e);
  if (n.empty) return "";
  const [r, s, i] = n.coord;
  return p3([r + t, s, i]).name;
}
var Oa = [
  [0, 2773, 0, "ionian", "", "Maj7", "major"],
  [1, 2902, 2, "dorian", "m", "m7"],
  [2, 3418, 4, "phrygian", "m", "m7"],
  [3, 2741, -1, "lydian", "", "Maj7"],
  [4, 2774, 1, "mixolydian", "", "7"],
  [5, 2906, 3, "aeolian", "m", "m7", "minor"],
  [6, 3434, 5, "locrian", "dim", "m7b5"]
], Ml = {
  ...On,
  name: "",
  alt: 0,
  modeNum: NaN,
  triad: "",
  seventh: "",
  aliases: []
}, ja = Oa.map(c8), io = {};
ja.forEach((e) => {
  io[e.name] = e, e.aliases.forEach((t) => {
    io[t] = e;
  });
});
function hr(e) {
  return typeof e == "string" ? io[e.toLowerCase()] || Ml : e && e.name ? hr(e.name) : Ml;
}
var u8 = hr;
function sC() {
  return ja.slice();
}
var o8 = sC;
function a8() {
  return ja.map((e) => e.name);
}
function c8(e) {
  const [t, n, r, s, i, u, o] = e, a = o ? [o] : [], c = Number(n).toString(2);
  return {
    empty: !1,
    intervals: Ki(s).intervals,
    modeNum: t,
    chroma: c,
    normalized: c,
    name: s,
    setNum: n,
    alt: r,
    triad: i,
    seventh: u,
    aliases: a
  };
}
function l8(e, t) {
  return hr(e).intervals.map((n) => sn(t, n));
}
function iC(e) {
  return (t, n) => {
    const r = hr(t);
    if (r.empty) return [];
    const s = zr(r.modeNum, e), i = r.intervals.map((u) => sn(n, u));
    return s.map((u, o) => i[o] + u);
  };
}
var h8 = iC(Oa.map((e) => e[4])), f8 = iC(Oa.map((e) => e[5]));
function uC(e, t) {
  const n = hr(t), r = hr(e);
  return n.empty || r.empty ? "" : s8(i8("1P", r.alt - n.alt));
}
function p8(e, t, n) {
  return sn(n, uC(e, t));
}
var d8 = {
  get: hr,
  names: a8,
  all: sC,
  distance: uC,
  relativeTonic: p8,
  notes: l8,
  triads: h8,
  seventhChords: f8,
  // deprecated
  entries: o8,
  mode: u8
};
function m8(e) {
  const [t, n, r, s] = Ea(e);
  return t === "" ? wu("", e) : t === "A" && s === "ug" ? wu("", "aug") : wu(t + n, r + s);
}
function wu(e, t) {
  const n = t.split("/");
  if (n.length === 1)
    return [e, n[0], ""];
  const [r, s, i, u] = Ea(n[1]);
  return r !== "" && i === "" && u === "" ? [e, n[0], r + s] : [e, t, ""];
}
function g8(e, t) {
  return t.map(jn).map(
    (r) => sn(e, dn(r)) + r.chordType
  );
}
function y8(e, t) {
  return t.map((n) => {
    const [r, s] = m8(n), i = ki(e, r);
    return jn(dn(i)).name + s;
  });
}
var b8 = { fromRomanNumerals: g8, toRomanNumerals: y8 };
function oC(e) {
  const t = wa(
    e.map((n) => typeof n == "number" ? n : H3(n))
  );
  return !e.length || t.length !== e.length ? [] : t.reduce(
    (n, r) => {
      const s = n[n.length - 1];
      return n.concat(_i(s, r).slice(1));
    },
    [t[0]]
  );
}
function M8(e, t) {
  return oC(e).map((n) => Qn(n, t));
}
var C8 = { numeric: oC, chromatic: M8 }, A8 = {
  empty: !0,
  name: "",
  type: "",
  tonic: null,
  setNum: NaN,
  chroma: "",
  normalized: "",
  aliases: [],
  notes: [],
  intervals: []
};
function aC(e) {
  if (typeof e != "string")
    return ["", ""];
  const t = e.indexOf(" "), n = Ze(e.substring(0, t));
  if (n.empty) {
    const s = Ze(e);
    return s.empty ? ["", e] : [s.name, ""];
  }
  const r = e.substring(n.name.length + 1).toLowerCase();
  return [n.name, r.length ? r : ""];
}
var P8 = Z3;
function gn(e) {
  const t = Array.isArray(e) ? e : aC(e), n = Ze(t[0]).name, r = Ki(t[1]);
  if (r.empty)
    return A8;
  const s = r.name, i = n ? r.intervals.map((o) => sn(n, o)) : [], u = n ? n + " " + s : s;
  return { ...r, name: u, type: s, tonic: n, notes: i };
}
var v8 = gn;
function D8(e, t = {}) {
  const n = A3(e), r = Ze(t.tonic ?? e[0] ?? ""), s = r.chroma;
  if (s === void 0)
    return [];
  const i = n.split("");
  i[s] = "1";
  const u = zr(s, i).join(""), o = Yr().find((c) => c.chroma === u), a = [];
  return o && a.push(r.name + " " + o.name), t.match === "exact" || cC(u).forEach((c) => {
    a.push(r.name + " " + c);
  }), a;
}
function x8(e) {
  const t = gn(e), n = Xi(t.chroma);
  return D3().filter((r) => n(r.chroma)).map((r) => r.aliases[0]);
}
function cC(e) {
  const t = Ba(e) ? e : gn(e).chroma, n = Li(t);
  return Yr().filter((r) => n(r.chroma)).map((r) => r.name);
}
function F8(e) {
  const t = Xi(gn(e).chroma);
  return Yr().filter((n) => t(n.chroma)).map((n) => n.name);
}
function lC(e) {
  const t = e.map((s) => Ze(s).pc).filter((s) => s), n = t[0], r = Q3(t);
  return zr(r.indexOf(n), r);
}
function E8(e) {
  const t = gn(e);
  if (t.empty)
    return [];
  const n = t.tonic ? t.notes : t.intervals;
  return Ga(t.chroma).map((r, s) => {
    const i = gn(r).name;
    return i ? [n[s], i] : ["", ""];
  }).filter((r) => r[0]);
}
function w8(e) {
  const t = Array.isArray(e) ? lC(e) : gn(e).notes, n = t.map((r) => Ze(r).chroma);
  return (r) => {
    const s = Ze(typeof r == "number" ? j3(r) : r), i = s.height;
    if (i === void 0) return;
    const u = i % 12, o = n.indexOf(u);
    if (o !== -1)
      return $3(s.name, t[o]);
  };
}
function S8(e) {
  const t = w8(e);
  return (n, r) => {
    const s = Ze(n).height, i = Ze(r).height;
    return s === void 0 || i === void 0 ? [] : _i(s, i).map(t).filter((u) => u);
  };
}
function B8(e) {
  const { intervals: t, tonic: n } = gn(e), r = m3(t, n);
  return (s) => s ? r(s > 0 ? s - 1 : s) : "";
}
function G8(e) {
  const { intervals: t, tonic: n } = gn(e);
  return m3(t, n);
}
var mi = {
  degrees: B8,
  detect: D8,
  extended: cC,
  get: gn,
  modeNames: E8,
  names: P8,
  rangeOf: S8,
  reduced: F8,
  scaleChords: x8,
  scaleNotes: lC,
  steps: G8,
  tokenize: aC,
  // deprecated
  scale: v8
}, k8 = {
  empty: !0,
  name: "",
  upper: void 0,
  lower: void 0,
  type: void 0,
  additive: []
}, _8 = ["4/4", "3/4", "2/4", "2/2", "12/8", "9/8", "6/8", "3/8"];
function X8() {
  return _8.slice();
}
var L8 = /^(\d*\d(?:\+\d)*)\/(\d+)$/, Cl = /* @__PURE__ */ new Map();
function V8(e) {
  const t = JSON.stringify(e), n = Cl.get(t);
  if (n)
    return n;
  const r = T8(Ua(e));
  return Cl.set(t, r), r;
}
function Ua(e) {
  if (typeof e == "string") {
    const [i, u, o] = L8.exec(e) || [];
    return Ua([u, o]);
  }
  const [t, n] = e, r = +n;
  if (typeof t == "number")
    return [t, r];
  const s = t.split("+").map((i) => +i);
  return s.length === 1 ? [s[0], r] : [s, r];
}
var Z8 = { names: X8, parse: Ua, get: V8 }, R8 = (e) => Math.log(e) / Math.log(2) % 1 === 0;
function T8([e, t]) {
  const n = Array.isArray(e) ? e.reduce((o, a) => o + a, 0) : e, r = t;
  if (n === 0 || r === 0)
    return k8;
  const s = Array.isArray(e) ? `${e.join("+")}/${t}` : `${e}/${t}`, i = Array.isArray(e) ? e : [], u = r === 4 || r === 2 ? "simple" : r === 8 && n % 3 === 0 ? "compound" : R8(r) ? "irregular" : "irrational";
  return {
    empty: !1,
    name: s,
    type: u,
    upper: n,
    lower: r,
    additive: i
  };
}
var N8 = X3, I8 = v3, W8 = V3, z8 = T3;
const H8 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  AbcNotation: lS,
  Array: bS,
  Chord: ZB,
  ChordDictionary: W8,
  ChordType: V3,
  Collection: PS,
  Core: X3,
  DurationValue: YB,
  Interval: lr,
  Key: n8,
  Midi: b6,
  Mode: d8,
  Note: Rt,
  PcSet: I8,
  Pcset: v3,
  Progression: b8,
  Range: C8,
  RomanNumeral: Y6,
  Scale: mi,
  ScaleDictionary: z8,
  ScaleType: T3,
  TimeSignature: Z8,
  Tonal: N8,
  accToAlt: Za,
  altToAcc: Va,
  chroma: F3,
  coordToInterval: Ls,
  coordToNote: Ra,
  coordinates: Ti,
  deprecate: Hr,
  distance: Ta,
  fillStr: k3,
  height: _a,
  interval: vt,
  isNamed: _3,
  isNamedPitch: Xs,
  isPitch: Ri,
  midi: E3,
  note: mn,
  pitch: Ni,
  stepToLetter: La,
  tokenizeInterval: Xa,
  tokenizeNote: Ii,
  tonicIntervalsTransposer: Wi,
  transpose: _r
}, Symbol.toStringTag, { value: "Module" })), K8 = ["C", "Db", "D", "Eb", "E", "F", "Gb", "G", "Ab", "A", "Bb", "B"], Y8 = ["c", "db", "d", "eb", "e", "f", "gb", "g", "ab", "a", "bb", "b"], O8 = ["C", "C#", "D", "D#", "E", "F", "F#", "G", "G#", "A", "A#", "B"], j8 = { b: -1, "#": 1 }, U8 = (e) => {
  const [t, ...n] = e.split("");
  return Y8.indexOf(t.toLowerCase()) + n.reduce((r, s) => r + j8[s], 0);
};
function J8(e) {
  const t = (e || "").match(/^([A-G][b#]*)([^/]*)[/]?([A-G][b#]*)?$/);
  return t ? t.slice(1) : [];
}
const uo = (e) => e % 12, hC = (e) => {
  let t = Number(e);
  return isNaN(t) ? lr.semitones(e) : t;
}, oo = (e, t) => {
  if (typeof e == "number")
    return e;
  if (typeof e == "string")
    return hn(e, t);
}, q8 = (e, t = !1) => {
  const n = Math.floor(e / 12) - 1;
  return (t ? O8 : K8)[e % 12] + n;
};
function Q8(e, t, n = 1) {
  e = e.map((s) => typeof s == "string" ? hn(s) : s);
  const r = Math.floor(t / e.length) * n * 12;
  return t = ct(t, e.length), e[t] + r;
}
function fC(e, t, n) {
  let r = 0, s = 1 / 0;
  return t.forEach((i, u) => {
    const o = Math.abs(i - e);
    (!n && o < s || n && o <= s) && (r = u, s = o);
  }), r;
}
let Su = {};
function $8(e, t, n, r) {
  const [s, i] = mi.tokenize(t), u = oo(s), o = uo(u);
  if (!Su[i]) {
    const { intervals: d } = mi.get(`C ${i}`);
    Su[i] = d.map(hC);
  }
  const a = Su[i];
  if (!a)
    return null;
  let c = u;
  if (n) {
    n = oo(n, 3);
    const d = uo(n), g = ct(d - o, 12), C = fC(g, a, r);
    e = e + C, c = n - g;
  }
  const l = Math.floor(e / a.length) * 12;
  return e = ct(e, a.length), a[e] + c + l;
}
let Al = {
  below: (e) => e.slice(-1)[0],
  duck: (e) => e.slice(-1)[0],
  above: (e) => e[0],
  root: (e) => e[0],
  oldabove: (e) => e[0],
  oldroot: (e) => e[0]
}, eG = {
  below: 1,
  duck: 1,
  above: -1,
  root: -1,
  oldabove: 1,
  oldroot: 1
};
function tG({ chord: e, dictionary: t, offset: n = 0, n: r, mode: s = "below", anchor: i = "c5", octaves: u = 1 }) {
  const [o, a] = J8(e), c = U8(o);
  i = oo(i?.note || i, 4);
  const l = uo(i), p = t[a].map(
    (_) => (typeof _ == "string" ? _.split(" ") : _).map(hC)
  ), d = eG[s];
  let g, C, A = p.map((_, X) => {
    const Y = Al[s](_), Z = ct((l - Y - c) * d, 12);
    return (g === void 0 || Z < g) && (g = Z, C = X), Z * d;
  });
  (s === "root" || s === "oldroot") && (C = 0);
  const v = Math.ceil(n / p.length) * 12, k = ct(C + n, p.length), G = p[k], R = Al[s](G), w = i - A[k] + v, F = G.map((_) => w - R + _);
  let B = F.map((_) => q8(_));
  return s === "duck" && (B = B.filter((_, X) => F[X] !== i)), r !== void 0 ? [Q8(B, r, u)] : B;
}
const nG = (e) => (e <= 0 ? -1 : 1) + e * 7 + "P";
function Ja(e) {
  e = e.replaceAll(":", " ");
  const t = mi.get(e), { tonic: n, empty: r } = t;
  if (r && Un(e) || r && !n)
    throw new Error(
      `Scale name ${e} is incomplete. Make sure to use ":" instead of spaces, example: .scale("C:major")`
    );
  if (r)
    throw new Error(`Invalid scale name "${e}"`);
  return t;
}
function rG(e, t) {
  e = Math.ceil(e);
  let { intervals: n, tonic: r } = Ja(t);
  r = r || "C";
  const { pc: s, oct: i = 3 } = Rt.get(r), u = Math.floor(e / n.length), o = ct(e, n.length), a = lr.add(n[o], nG(u));
  return Rt.transpose(s + i, a);
}
function Pl(e, t, n) {
  let { notes: r } = Ja(e);
  if (r = r.map((p) => Rt.get(p).pc), t = Number(t), isNaN(t))
    throw new Error(`scale offset "${t}" not a number`);
  const { pc: s, oct: i = 3 } = Rt.get(n), u = r.indexOf(s);
  if (u === -1)
    throw new Error(`note "${n}" is not in scale "${e}"`);
  let o = u, a = i, c = s;
  const l = Math.sign(t);
  for (; Math.abs(o - u) < Math.abs(t); ) {
    o += l;
    const p = ct(o, r.length);
    l < 0 && c[0] === "C" && (a += l), c = r[p], l > 0 && c[0] === "C" && (a += l);
  }
  return c + a;
}
const { transpose: _G, trans: XG } = L(["transpose", "trans"], function(t, n) {
  return n.withHap((r) => {
    const s = r.value.note ?? r.value;
    if (typeof s == "number") {
      let a;
      typeof t == "number" ? a = t : typeof t == "string" && (a = lr.semitones(t) || 0);
      const c = s + a;
      return typeof r.value == "object" ? r.withValue(() => ({ ...r.value, note: c })) : r.withValue(() => c);
    }
    if (typeof s != "string" || !Un(s))
      return gt(`[tonal] transpose: not a note "${s}"`, "warning"), r;
    const i = isNaN(Number(t)) ? String(t) : lr.fromSemitones(t);
    let u = Rt.get(s);
    if (u.oct == null) {
      u.oct = 3;
      let a = Rt.get(Rt.transpose(u, i));
      u.oct = a.oct == 3 ? void 0 : 3;
    }
    const o = Rt.transpose(u, i);
    return typeof r.value == "object" ? r.withValue(() => ({ ...r.value, note: o })) : r.withValue(() => o);
  });
}), { scaleTranspose: LG, scaleTrans: VG, strans: ZG } = L(
  ["scaleTranspose", "scaleTrans", "strans"],
  function(e, t) {
    return t.withHap((n) => {
      if (!n.context.scale)
        throw new Error("can only use scaleTranspose after .scale");
      if (typeof n.value == "object")
        return n.withValue(() => ({
          ...n.value,
          note: Pl(n.context.scale, Number(e), n.value.note)
        }));
      if (typeof n.value != "string")
        throw new Error("can only use scaleTranspose with notes");
      return n.withValue(() => Pl(n.context.scale, Number(e), n.value));
    });
  }
);
function sG(e) {
  let t = Number(e), n = 0;
  if (isNaN(t)) {
    e = String(e);
    const r = /^(-?\d+)([#bsf]*)$/.exec(e);
    if (!r)
      throw new Error(`invalid scale step "${e}", expected number or integer with optional # b suffixes`);
    t = Number(r[1]);
    const s = r[2] || "";
    n = fo(s);
  }
  return [t, n];
}
let Bu = {};
function iG(e, t, n = !0) {
  let r = typeof t == "string" ? hn(t) : t;
  if (Bu[e] === void 0) {
    const { intervals: p, tonic: d } = Ja(e), { pc: g } = Rt.get(d), A = p.concat("8P").map((k) => Rt.transpose(g + "0", k)), v = A.map(hn);
    Bu[e] = [v, A];
  }
  const [s, i] = Bu[e], u = s[0], o = Math.floor((r - u) / 12), a = s.map((p) => p + 12 * o), c = fC(r, a, n), l = i[c];
  return Rt.transpose(l, lr.fromSemitones(12 * o));
}
const RG = L(
  "scale",
  function(e, t) {
    return Array.isArray(e) && (e = e.flat().join(" ")), t.withHaps((n) => (n = n.map((r) => {
      let s = r.value;
      const i = typeof s == "object";
      s = i ? s : { n: s };
      const { note: u, n: o, value: a, ...c } = s, l = u ?? o ?? a;
      if (l === void 0)
        return gt(
          `[tonal] Invalid value format for 'scale'. Value must contain n, note, or value but received keys [${Object.keys(s).join(", ")}]`,
          "error"
        ), r;
      let p;
      if (Un(l))
        p = iG(e, l), r.value = { ...c, note: p };
      else
        try {
          const [d, g] = sG(l);
          c.anchor ? p = $8(d, e, c.anchor) : p = rG(d, e), g != 0 && (p = Rt.transpose(p, lr.fromSemitones(g)));
        } catch (d) {
          Xr(d, "tonal");
          return;
        }
      return r.value = i ? { ...c, note: p } : p, r.setContext({ ...r.context, scale: e });
    }), fr(n)));
  },
  !0,
  !0
  // preserve step count
);
var Gu = {}, tr = {}, rs = {}, vl;
function pC() {
  if (vl) return rs;
  vl = 1, rs.__esModule = !0, rs.getBestVoicing = void 0;
  function e(t) {
    var n = t.chord, r = t.range, s = t.finder, i = t.picker, u = t.lastVoicing, o = s(n, r);
    return o.length ? i(o, u) : [];
  }
  return rs.getBestVoicing = e, rs;
}
var ss = {};
const dC = /* @__PURE__ */ wE(H8);
var is = {}, Dl;
function mC() {
  if (Dl) return is;
  Dl = 1, is.__esModule = !0, is.tokenizeChord = void 0;
  function e(t) {
    var n = (t || "").match(/^([A-G][b#]*)([^\/]*)[\/]?([A-G][b#]*)?$/);
    return n ? n.slice(1) : [];
  }
  return is.tokenizeChord = e, is;
}
var xl;
function uG() {
  if (xl) return ss;
  xl = 1, ss.__esModule = !0, ss.voicingsInRange = void 0;
  var e = dC, t = gC(), n = mC();
  function r(s, i, u) {
    i === void 0 && (i = t.lefthand), u === void 0 && (u = ["D3", "A4"]);
    var o = (0, n.tokenizeChord)(s), a = o[0], c = o[1];
    if (!i[c])
      return [];
    var l = i[c].map(function(d) {
      return d.split(" ");
    }), p = e.Range.chromatic(u);
    return l.reduce(function(d, g) {
      var C = g.map(function(G) {
        return e.Interval.substract(G, g[0]);
      }), A = e.Note.transpose(a, g[0]), v = p.filter(function(G) {
        return e.Note.chroma(G) === e.Note.chroma(A);
      }).filter(function(G) {
        return e.Note.midi(e.Note.transpose(G, C[C.length - 1])) <= e.Note.midi(u[1]);
      }).map(function(G) {
        return e.Note.enharmonic(G, A);
      }), k = v.map(function(G) {
        return C.map(function(R) {
          return e.Note.transpose(G, R);
        });
      });
      return d.concat(k);
    }, []);
  }
  return ss.voicingsInRange = r, ss;
}
var Fl;
function gC() {
  return Fl || (Fl = 1, function(e) {
    var t = tr && tr.__assign || function() {
      return t = Object.assign || function(o) {
        for (var a, c = 1, l = arguments.length; c < l; c++) {
          a = arguments[c];
          for (var p in a) Object.prototype.hasOwnProperty.call(a, p) && (o[p] = a[p]);
        }
        return o;
      }, t.apply(this, arguments);
    }, n = tr && tr.__rest || function(o, a) {
      var c = {};
      for (var l in o) Object.prototype.hasOwnProperty.call(o, l) && a.indexOf(l) < 0 && (c[l] = o[l]);
      if (o != null && typeof Object.getOwnPropertySymbols == "function")
        for (var p = 0, l = Object.getOwnPropertySymbols(o); p < l.length; p++)
          a.indexOf(l[p]) < 0 && Object.prototype.propertyIsEnumerable.call(o, l[p]) && (c[l[p]] = o[l[p]]);
      return c;
    };
    e.__esModule = !0, e.dictionaryVoicing = e.dictionaryVoicingFinder = e.triads = e.guidetones = e.lefthand = void 0;
    var r = pC(), s = uG();
    e.lefthand = {
      m7: ["3m 5P 7m 9M", "7m 9M 10m 12P"],
      7: ["3M 6M 7m 9M", "7m 9M 10M 13M"],
      "^7": ["3M 5P 7M 9M", "7M 9M 10M 12P"],
      69: ["3M 5P 6A 9M"],
      m7b5: ["3m 5d 7m 8P", "7m 8P 10m 12d"],
      "7b9": ["3M 6m 7m 9m", "7m 9m 10M 13m"],
      "7b13": ["3M 6m 7m 9m", "7m 9m 10M 13m"],
      o7: ["1P 3m 5d 6M", "5d 6M 8P 10m"],
      "7#11": ["7m 9M 11A 13A"],
      "7#9": ["3M 7m 9A"],
      mM7: ["3m 5P 7M 9M", "7M 9M 10m 12P"],
      m6: ["3m 5P 6M 9M", "6M 9M 10m 12P"]
    }, e.guidetones = {
      m7: ["3m 7m", "7m 10m"],
      m9: ["3m 7m", "7m 10m"],
      7: ["3M 7m", "7m 10M"],
      "^7": ["3M 7M", "7M 10M"],
      "^9": ["3M 7M", "7M 10M"],
      69: ["3M 6M"],
      6: ["3M 6M", "6M 10M"],
      m7b5: ["3m 7m", "7m 10m"],
      "7b9": ["3M 7m", "7m 10M"],
      "7b13": ["3M 7m", "7m 10M"],
      o7: ["3m 6M", "6M 10m"],
      "7#11": ["3M 7m", "7m 10M"],
      "7#9": ["3M 7m", "7m 10M"],
      mM7: ["3m 7M", "7M 10m"],
      m6: ["3m 6M", "6M 10m"]
    }, e.triads = {
      M: ["1P 3M 5P", "3M 5P 8P", "5P 8P 10M"],
      m: ["1P 3m 5P", "3m 5P 8P", "5P 8P 10m"],
      o: ["1P 3m 5d", "3m 5d 8P", "5d 8P 10m"],
      aug: ["1P 3m 5A", "3m 5A 8P", "5A 8P 10m"]
    };
    var i = function(o) {
      return function(a, c) {
        return (0, s.voicingsInRange)(a, o, c);
      };
    };
    e.dictionaryVoicingFinder = i;
    var u = function(o) {
      var a = o.dictionary, c = o.range, l = n(o, ["dictionary", "range"]);
      return (0, r.getBestVoicing)(t(t({}, l), { range: c, finder: (0, e.dictionaryVoicingFinder)(a) }));
    };
    e.dictionaryVoicing = u;
  }(tr)), tr;
}
var us = {}, El;
function oG() {
  if (El) return us;
  El = 1, us.__esModule = !0, us.minTopNoteDiff = void 0;
  var e = dC;
  function t(n, r) {
    if (!r)
      return n[0];
    var s = function(i) {
      return Math.abs(e.Note.midi(r[r.length - 1]) - e.Note.midi(i[i.length - 1]));
    };
    return n.reduce(function(i, u) {
      return s(u) < s(i) ? u : i;
    }, n[0]);
  }
  return us.minTopNoteDiff = t, us;
}
var wl;
function aG() {
  return wl || (wl = 1, function(e) {
    e.__esModule = !0;
    var t = gC(), n = oG(), r = pC(), s = mC();
    e.default = {
      tokenizeChord: s.tokenizeChord,
      getBestVoicing: r.getBestVoicing,
      dictionaryVoicing: t.dictionaryVoicing,
      dictionaryVoicingFinder: t.dictionaryVoicingFinder,
      lefthand: t.lefthand,
      guidetones: t.guidetones,
      triads: t.triads,
      minTopNoteDiff: n.minTopNoteDiff
    };
  }(Gu)), Gu;
}
var cG = aG();
const Sl = /* @__PURE__ */ HM(cG), Fr = {
  2: ["1P 5P 8P 9M", "1P 5P 8P 9M 12P", "5P 8P 9M 12P"],
  5: ["1P 5P 8P 12P", "5P 8P 12P 15P"],
  6: ["1P 5P 6M 8P 10M", "1P 5P 8P 10M 13M", "3M 5P 8P 10M 13M", "5P 8P 10M 12P 13M"],
  7: [
    "1P 5P 7m 8P 10M",
    "1P 7m 8P 10M 12P",
    "3M 7m 8P 10M 12P",
    "3M 7m 8P 10M 14m",
    "3M 7m 10M 12P 15P",
    "7m 10M 12P 14m 15P",
    "7m 10M 12P 15P 17M"
  ],
  9: [
    "1P 5P 7m 9M 10M",
    "1P 7m 9M 10M 12P",
    "3M 7m 8P 9M 12P",
    "7m 9M 10M 14m 15P",
    "3M 7m 8P 12P 16M",
    "7m 10M 12P 15P 16M"
  ],
  11: ["1P 5P 7m 9M 11P", "5P 7m 8P 9M 11P", "7m 8P 9M 11P 12P", "7m 8P 11P 12P 16M"],
  13: ["1P 6M 7m 9M 10M", "1P 7m 9M 10M 13M", "3M 7m 8P 9M 13M", "7m 8P 9M 10M 13M", "7m 9M 10M 13M 15P"],
  69: ["1P 5P 6M 9M 10M", "1P 5P 9M 10M 13M", "3M 5P 8P 9M 13M", "5P 8P 9M 10M 13M"],
  add9: ["1P 5P 8P 9M 10M", "1P 5P 9M 10M 12P", "3M 8P 9M 10M 12P", "3M 8P 9M 12P 15P", "5P 8P 9M 12P 17M"],
  "+": [
    "1P 3M 6m 8P 10M",
    "1P 6m 8P 10M 13m",
    "3M 6m 8P 10M 13m",
    "3M 8P 10M 13m 15P",
    "6m 8P 10M 13m 15P",
    "6m 10M 13m 15P 17M"
  ],
  o: ["1P 5d 8P 10m 12d", "3m 8P 10m 12d 15P", "5d 8P 10m 12d 15P"],
  h: [
    "3m 5d 7m 8P 10m",
    "1P 5d 7m 10m 12d",
    "3m 7m 8P 10m 12d",
    "3m 7m 8P 12d 14m",
    "5d 7m 8P 10m 14m",
    "5d 8P 10m 12d 14m",
    "7m 10m 12d 14m 15P",
    "5d 8P 10m 14m 17m"
  ],
  sus: ["1P 4P 5P 8P", "1P 4P 5P 8P 11P", "5P 8P 11P 12P", "5P 8P 11P 12P 15P"],
  "^": ["1P 5P 8P 10M", "1P 5P 8P 10M 12P", "3M 5P 8P 10M 12P", "3M 8P 10M 12P 15P", "5P 8P 10M 12P 15P"],
  "-": ["1P 3m 5P 8P 10m", "1P 5P 8P 10m 12P", "3m 5P 8P 10m 12P", "5P 8P 10m 12P 15P"],
  "^7": ["1P 5P 7M 10M 12P", "1P 10M 12P 14M", "3M 8P 10M 12P 14M", "5P 8P 10M 12P 14M", "5P 8P 10M 14M 17M"],
  "-7": [
    "1P 3m 5P 7m 10m",
    "1P 5P 7m 10m 12P",
    "3m 7m 8P 10m 12P",
    "3m 7m 8P 10m 14m",
    "5P 7m 8P 10m 14m",
    "7m 10m 12P 14m 15P",
    "5P 8P 10m 14m 17m",
    "7m 10m 12P 15P 17m"
  ],
  "7sus": ["1P 5P 7m 8P 11P", "5P 8P 11P 12P 14m", "7m 8P 11P 12P 14m", "7m 11P 12P 14m 18P"],
  h7: [
    "3m 5d 7m 8P 10m",
    "1P 5d 7m 10m 12d",
    "1P 7m 10m 12d",
    "3m 7m 8P 10m 12d",
    "3m 7m 8P 12d 14m",
    "5d 7m 8P 10m 14m",
    "5d 8P 10m 12d 14m",
    "7m 10m 12d 14m 15P",
    "5d 8P 10m 14m 17m"
  ],
  o7: [
    "1P 6M 8P 10m 12d",
    "1P 6M 10m 12d 13M",
    "3m 8P 10m 12d 13M",
    "3m 8P 12d 13M 15P",
    "5d 10m 12d 13M 15P",
    "5d 10m 13M 15P 17m",
    "6M 12d 13M 15P 17m",
    "6M 12d 15P 17m 19d"
  ],
  "^9": [
    "1P 5P 7M 9M 10M",
    "1P 7M 9M 10M 12P",
    "3M 7M 8P 9M 12P",
    "3M 7M 8P 12P 16M",
    "5P 8P 10M 14M 16M",
    "7M 8P 10M 12P 16M"
  ],
  "^13": ["1P 6M 7M 9M 10M", "1P 7M 9M 10M 13M", "3M 7M 8P 9M 13M", "3M 7M 8P 13M 16M", "7M 8P 10M 13M 16M"],
  "^7#11": ["1P 5P 7M 10M 12d", "3M 7M 8P 10M 12d", "1P 7M 10M 12d 14M", "3M 7M 8P 12d 14M", "5P 8P 10M 12d 14M"],
  "^9#11": ["1P 3M 5d 7M 9M", "1P 7M 9M 10M 12d", "3M 7M 8P 9M 12d", "3M 8P 9M 12d 14M"],
  "^7#5": ["1P 6m 7M 10M 13m", "3M 7M 8P 10M 13m", "6m 7M 8P 10M 13m"],
  "-6": [
    "1P 3m 5P 6M 8P",
    "1P 5P 6M 8P 10m",
    "3m 5P 6M 8P 10m",
    "1P 5P 8P 10m 13M",
    "3m 5P 8P 10m 13M",
    "5P 8P 10m 12P 13M",
    "5P 8P 10m 13M 15P"
  ],
  "-69": [
    "1P 3m 5P 6M 9M",
    "3m 5P 6M 8P 9M",
    "3m 6M 9M 10m 12P",
    "1P 5P 9M 10m 13M",
    "3m 5P 8P 9M 13M",
    "5P 8P 9M 10m 13M",
    "5P 8P 10m 13M 16M"
  ],
  "-^7": ["1P 3m 5P 7M 10m", "1P 5P 7M 10m 12P", "3m 7M 8P 10m 12P", "5P 7M 8P 10m 14M", "5P 8P 10m 14M 17m"],
  "-^9": ["1P 3m 5P 7M 9M", "1P 7M 9M 10m 12P", "3m 7M 8P 9M 12P", "5P 8P 9M 10m 14M"],
  "-9": [
    "1P 3m 5P 7m 9M",
    "3m 5P 7m 8P 9M",
    "3m 7m 8P 9M 12P",
    "5P 8P 9M 10m 14m",
    "3m 7m 9M 12P 15P",
    "7m 10m 12P 15P 16M"
  ],
  "-add9": ["1P 2M 3m 5P 8P", "1P 3m 5P 9M", "3m 5P 8P 9M 12P", "5P 8P 9M 10m 12P"],
  "-11": [
    "1P 3m 7m 9M 11P",
    "3m 7m 8P 9M 11P",
    "1P 4P 7m 10m 12P",
    "5P 8P 11P 14m",
    "3m 7m 9M 11P 15P",
    "5P 8P 11P 14m 16M",
    "7m 10m 12P 15P 18P"
  ],
  "-7b5": [
    "3m 5d 7m 8P 10m",
    "1P 7m 10m 12d",
    "1P 5d 7m 10m 12d",
    "3m 7m 8P 10m 12d",
    "3m 7m 8P 12d 14m",
    "5d 7m 8P 10m 14m",
    "5d 8P 10m 12d 14m",
    "7m 10m 12d 14m 15P",
    "5d 8P 10m 14m 17m"
  ],
  h9: ["1P 7m 9M 10m 12d", "3m 7m 8P 9M 12d", "5d 8P 9M 10m 14m", "7m 10m 12d 15P 16M"],
  "-b6": ["1P 5P 6m 8P 10m", "1P 5P 8P 10m 13m", "3m 5P 8P 10m 13m", "5P 8P 10m 13m", "5P 8P 10m 13m 15P"],
  "-#5": ["1P 6m 8P 10m 13m", "3m 6m 8P 10m 13m", "6m 8P 10m 13m 15P"],
  "7b9": ["1P 3M 7m 9m 10M", "3M 7m 8P 9m 10M", "3M 7m 8P 9m 14m", "7m 9m 10M 14m 15P"],
  "7#9": ["1P 3M 7m 10m", "3M 7m 8P 10m 14m", "7m 10m 10M 14m 15P"],
  "7#11": ["1P 3M 7m 10M 12d", "3M 7m 8P 10M 12d", "7m 10M 12d 14m 15P"],
  "7b5": ["1P 3M 7m 10M 12d", "3M 7m 8P 10M 12d", "7m 10M 12d 14m 15P"],
  "7#5": ["1P 3M 7m 10M 13m", "3M 7m 8P 10M 13m", "3M 7m 8P 13m 14m", "7m 10M 13m 14m 15P"],
  "9#11": ["1P 7m 9M 10M 12d", "3M 7m 8P 9M 12d", "7m 10M 12d 15P 16M"],
  "9b5": ["1P 7m 9M 10M 12d", "3M 7m 8P 9M 12d", "7m 10M 12d 15P 16M"],
  "9#5": ["1P 7m 9M 10M 13m", "3M 7m 9M 10M 13m", "3M 7m 9M 13m 14m", "7m 10M 13m 14m 16M", "7m 10M 13m 16M 17M"],
  "7b13": ["1P 3M 7m 10M 13m", "3M 7m 8P 10M 13m", "3M 7m 8P 13m 14m", "7m 10M 13m 14m 15P"],
  "7#9#5": ["1P 3M 7m 10m 13m", "3M 7m 10m 13m 15P", "7m 10M 13m 15P 17m"],
  "7#9b5": ["1P 3M 7m 10m 12d", "3M 7m 10m 12d 15P", "7m 10M 12d 15P 17m"],
  "7#9#11": ["1P 3M 7m 10m 12d", "3M 7m 10m 12d 15P", "7m 10M 12d 15P 17m"],
  "7b9#11": ["1P 7m 9m 10M 12d", "3M 7m 8P 9m 12d", "7m 8P 10M 12d 16m"],
  "7b9b5": ["1P 7m 9m 10M 12d", "3M 7m 8P 9m 12d", "7m 8P 10M 12d 16m"],
  "7b9#5": ["1P 7m 9m 10M 13m", "3M 7m 8P 9m 13m", "7m 9m 10M 13m 15P"],
  "7b9#9": ["1P 3M 7m 9m 10m", "3M 7m 8P 9m 10m", "7m 8P 10M 16m 17m"],
  "7b9b13": ["1P 7m 9m 10M 13m", "3M 7m 8P 9m 13m", "7m 9m 10M 13m 15P"],
  "7alt": [
    "3M 7m 8P 9m 12d",
    "1P 7m 10m 10M 13m",
    "3M 7m 8P 10m 13m",
    "3M 7m 9m 12d 15P",
    "3M 7m 10m 13m 15P",
    "7m 10M 12d 15P 17m",
    "7m 10M 13m 15P 17m"
  ],
  "13#11": ["1P 6M 7m 10M 12d", "3M 7m 9M 12d 13M", "7m 10M 12d 13M 16M"],
  "13b9": ["1P 3M 6M 7m 9m", "1P 6M 7m 9m 10M", "3M 7m 9m 10M 13M", "3M 7m 10M 13M 16m", "7m 10M 13M 16m 17M"],
  "13#9": ["1P 3M 6M 7m 10m", "3M 7m 8P 10m 13M", "7m 10M 13M 14m 17m"],
  "7b9sus": ["1P 5P 7m 9m 11P", "5P 7m 8P 9m 11P", "7m 8P 11P 14m 16m"],
  "7susadd3": ["1P 4P 5P 7m 10M", "5P 8P 10M 11P 14m", "7m 11P 12P 15P 17M"],
  "9sus": ["1P 5P 7m 9M 11P", "5P 7m 8P 9M 11P", "7m 8P 9M 11P 12P", "7m 8P 11P 12P 16M"],
  "13sus": ["1P 4P 6M 7m 9M", "1P 7m 9M 11P 13M", "5P 7m 9M 11P 13M", "7m 9M 11P 13M 15P"],
  "7b13sus": ["1P 5P 7m 11P 13m", "5P 7m 8P 11P 13m", "7m 11P 13m 14m 15P"]
}, ls = {
  2: ["1P 5P 6M 8P 9M", "1P 5P 8P 9M 12P", "5P 8P 9M 12P 13M", "5P 8P 9M 12P 15P"],
  5: ["1P 5P 8P 12P", "1P 5P 8P 9M 12P", "5P 8P 12P 15P", "5P 8P 12P 15P 16M"],
  6: ["1P 5P 6M 9M 10M", "1P 5P 9M 10M 13M", "3M 5P 9M 10M 13M", "5P 8P 9M 10M 13M", "3M 6M 9M 12P 15P"],
  7: [
    "1P 5P 7m 8P 10M",
    "1P 7m 8P 10M 12P",
    "3M 7m 8P 10M 12P",
    "3M 7m 8P 10M 14m",
    "3M 7m 10M 12P 15P",
    "7m 10M 12P 14m 15P",
    "7m 10M 12P 15P 17M",
    "7m 10M 14m 17M 19P"
  ],
  9: [
    "1P 6M 7m 9M 10M",
    "3M 7m 9M 10M 12P",
    "1P 7m 9M 10M 13M",
    "3M 7m 9M 10M 13M",
    "3M 7m 9M 12P 15P",
    "7m 10M 12P 13M 16M",
    "7m 10M 13M 16M 17M",
    "7m 10M 13M 16M 19P"
  ],
  11: [
    "1P 4P 6M 7m 9M",
    "1P 5P 7m 9M 11P",
    "4P 6M 7m 9M 11P",
    "5P 8P 9M 11P 14m",
    "7m 9M 11P 13M 15P",
    "7m 11P 12P 14m 18P"
  ],
  13: [
    "3M 7m 9M 10M 13M",
    "3M 7m 9M 13M 15P",
    "3M 7m 10M 13M 16M",
    "7m 10M 12P 13M 16M",
    "7m 10M 13M 16M 17M",
    "7m 10M 13M 16M 19P"
  ],
  69: ["1P 5P 6M 9M 10M", "1P 5P 9M 10M 13M", "3M 5P 9M 10M 13M", "5P 8P 9M 10M 13M", "3M 6M 9M 12P 15P"],
  add9: [
    "1P 5P 8P 9M 10M",
    "1P 5P 9M 10M 12P",
    "3M 8P 9M 10M 12P",
    "3M 8P 9M 12P 15P",
    "5P 8P 9M 10M 15P",
    "5P 8P 9M 12P 17M"
  ],
  "+": [
    "1P 6m 8P 9M 10M",
    "1P 6m 8P 10M 13m",
    "3M 8P 9M 10M 13m",
    "3M 8P 10M 13m 15P",
    "6m 10M 13m 15P 16M",
    "6m 10M 13m 15P 17M"
  ],
  o: [
    "1P 6M 8P 10m 12d",
    "1P 6M 10m 12d 13M",
    "3m 8P 10m 12d 13M",
    "3m 8P 12d 13M 15P",
    "5d 10m 12d 13M 15P",
    "5d 10m 13M 15P 17m",
    "6M 12d 13M 15P 17m",
    "6M 12d 15P 17m 19d"
  ],
  h: [
    "1P 5d 7m 10m 11P",
    "3m 5d 7m 8P 11P",
    "5d 7m 8P 10m 11P",
    "1P 7m 10m 12d",
    "3m 7m 8P 12d 14m",
    "5d 8P 10m 11P 14m",
    "7m 10m 11P 12d 14m",
    "7m 10m 12d 14m 15P",
    "5d 8P 10m 14m 17m"
  ],
  sus: [
    "1P 4P 5P 8P 9M",
    "1P 4P 5P 8P 11P",
    "1P 5P 8P 9M 11P",
    "5P 8P 9M 11P 12P",
    "5P 8P 11P 12P 13M",
    "5P 8P 11P 13M 15P"
  ],
  "^": [
    "1P 3M 5P 6M 9M",
    "1P 5P 8P 10M 12P",
    "3M 5P 9M 10M 12P",
    "1P 5P 8P 10M 13M",
    "3M 8P 10M 13M 15P",
    "5P 9M 10M 12P 15P"
  ],
  "-": [
    "1P 3m 5P 8P 10m",
    "1P 3m 5P 9M 11P",
    "3m 5P 8P 9M 11P",
    "5P 8P 9M 10m 11P",
    "1P 5P 9M 10m 12P",
    "3m 5P 8P 10m 12P",
    "5P 8P 10m 12P 15P"
  ],
  "^7": [
    "1P 6M 7M 9M 10M",
    "3M 7M 9M 10M 12P",
    "1P 7M 9M 10M 13M",
    "3M 7M 9M 10M 13M",
    "3M 7M 9M 12P 13M",
    "3M 7M 9M 13M 14M",
    "3M 7M 10M 13M 16M",
    "7M 10M 13M 14M 16M",
    "7M 10M 13M 16M 17M",
    "7M 10M 13M 16M 19P"
  ],
  "-7": [
    "1P 3m 5P 7m 9M",
    "1P 3m 5P 7m 10m",
    "1P 5P 7m 10m 11P",
    "3m 7m 8P 10m 11P",
    "1P 5P 7m 10m 12P",
    "3m 7m 9M 10m 12P",
    "3m 7m 8P 10m 14m",
    "5P 7m 9M 10m 14m",
    "7m 10m 11P 14m 15P",
    "7m 10m 12P 15P 16M",
    "5P 8P 11P 14m 17m",
    "7m 10m 12P 15P 17m"
  ],
  "7sus": [
    "1P 4P 6M 7m 9M",
    "1P 5P 7m 9M 11P",
    "4P 6M 7m 9M 11P",
    "5P 8P 9M 11P 14m",
    "7m 9M 11P 13M 15P",
    "7m 11P 12P 14m 18P"
  ],
  h7: [
    "1P 5d 7m 10m 11P",
    "3m 5d 7m 8P 11P",
    "5d 7m 8P 10m 11P",
    "1P 7m 10m 12d",
    "3m 7m 8P 10m 12d",
    "3m 7m 8P 12d 14m",
    "5d 8P 10m 11P 14m",
    "7m 10m 11P 12d 14m",
    "7m 10m 12d 14m 15P",
    "5d 8P 10m 14m 17m"
  ],
  o7: [
    "1P 6M 8P 10m 12d",
    "1P 6M 10m 12d 13M",
    "3m 8P 10m 12d 13M",
    "3m 8P 12d 13M 15P",
    "5d 10m 12d 13M 15P",
    "5d 10m 13M 15P 17m",
    "6M 12d 13M 15P 17m",
    "6M 12d 15P 17m 19d"
  ],
  "^9": [
    "1P 6M 7M 9M 10M",
    "1P 7M 9M 10M 13M",
    "3M 7M 9M 10M 13M",
    "3M 7M 9M 12P 13M",
    "3M 7M 8P 9M 13M",
    "3M 7M 9M 13M 14M",
    "3M 7M 10M 13M 16M",
    "7M 10M 13M 14M 16M",
    "7M 10M 13M 16M 17M",
    "7M 10M 13M 16M 19P"
  ],
  "^13": [
    "1P 6M 7M 9M 10M",
    "1P 7M 9M 10M 13M",
    "3M 7M 9M 12P 13M",
    "3M 7M 9M 10M 13M",
    "3M 7M 8P 9M 13M",
    "3M 7M 9M 13M 14M",
    "3M 7M 10M 13M 16M",
    "7M 10M 13M 14M 16M",
    "7M 10M 13M 16M 17M",
    "7M 10M 13M 16M 19P"
  ],
  "^7#11": [
    "1P 3M 5d 7M 9M",
    "1P 7M 9M 10M 12d",
    "3M 7M 9M 10M 12d",
    "3M 7M 9M 12d 13M",
    "3M 7M 10M 12d 14M",
    "7M 10M 12d 13M 14M",
    "7M 10M 12d 13M 16M",
    "7M 10M 12d 14M 17M"
  ],
  "^9#11": [
    "1P 3M 5d 7M 9M",
    "1P 7M 9M 10M 12d",
    "3M 7M 9M 10M 12d",
    "3M 7M 9M 12d 13M",
    "3M 7M 9M 12d 14M",
    "7M 10M 12d 14M 16M",
    "7M 10M 12d 13M 16M"
  ],
  "^7#5": ["1P 6m 7M 10M 13m", "3M 7M 9M 10M 13m", "3M 7M 10M 13m 14M", "7M 10M 13m 14M 16M", "7M 10M 13m 14M 17M"],
  "-6": [
    "1P 3m 5P 6M 9M",
    "3m 5P 6M 8P 9M",
    "1P 5P 6M 10m 11P",
    "3m 5P 6M 8P 11P",
    "1P 5P 9M 10m 13M",
    "3m 5P 8P 9M 13M",
    "5P 8P 10m 11P 13M",
    "5P 8P 10m 13M 16M"
  ],
  "-69": [
    "1P 3m 5P 6M 9M",
    "3m 5P 6M 8P 9M",
    "3m 6M 9M 10m 12P",
    "1P 5P 9M 10m 13M",
    "3m 5P 8P 9M 13M",
    "5P 8P 9M 10m 13M",
    "5P 8P 10m 13M 16M"
  ],
  "-^7": [
    "1P 3m 5P 7M 9M",
    "1P 5P 7M 10m 11P",
    "3m 7M 9M 10m 11P",
    "3m 7M 9M 10m 12P",
    "3m 7M 9M 12P 14M",
    "7M 10m 11P 12P 14M",
    "7M 10m 12P 14M 16M"
  ],
  "-^9": [
    "1P 3m 5P 7M 9M",
    "1P 5P 7M 10m 11P",
    "3m 7M 9M 10m 11P",
    "3m 7M 9M 10m 12P",
    "3m 7M 9M 12P 14M",
    "7M 10m 11P 12P 14M",
    "7M 10m 12P 14M 16M"
  ],
  "-9": [
    "1P 3m 5P 7m 9M",
    "1P 3m 7m 9M 11P",
    "3m 7m 9M 10m 11P",
    "3m 7m 9M 10m 12P",
    "3m 7m 9M 10m 14m",
    "3m 7m 9M 12P 15P",
    "7m 10m 11P 14m 16M",
    "7m 10m 12P 16M 18P"
  ],
  "-add9": ["1P 2M 3m 5P 8P", "1P 3m 5P 9M", "3m 5P 8P 9M 12P", "5P 8P 9M 10m 12P"],
  "-11": [
    "3m 5P 7m 9M 11P",
    "7m 9M 10m 11P",
    "1P 4P 7m 10m 12P",
    "3m 7m 9M 11P 12P",
    "7m 9M 10m 11P 12P",
    "3m 7m 9M 11P 14m",
    "4P 10m 12P 14m",
    "5P 8P 11P 14m",
    "5P 8P 11P 14m 16M",
    "7m 10m 12P 16M 18P",
    "7m 10m 11P 16M 21m"
  ],
  "-7b5": [
    "1P 5d 7m 10m 11P",
    "3m 5d 7m 8P 11P",
    "5d 7m 8P 10m 11P",
    "1P 7m 10m 12d",
    "3m 7m 8P 10m 12d",
    "3m 7m 8P 12d 14m",
    "5d 8P 10m 11P 14m",
    "7m 10m 11P 12d 14m",
    "7m 10m 12d 14m 15P",
    "5d 8P 10m 14m 17m"
  ],
  h9: [
    "3m 5d 7m 9M 11P",
    "1P 7m 9M 10m 12d",
    "3m 7m 9M 12d 14m",
    "5d 8P 9M 10m 14m",
    "7m 10m 11P 12d 14m",
    "7m 10m 12d 14m 16M"
  ],
  "-b6": ["1P 3m 5P 6m 8P", "3m 5P 8P 11P 13m", "5P 8P 10m 11P 13m"],
  "-#5": ["1P 6m 8P 10m 13m", "3m 6m 8P 11P 13m", "6m 8P 10m 13m 15P"],
  "7b9": ["1P 3M 7m 9m 10M", "3M 7m 8P 9m 10M", "3M 7m 8P 9m 14m", "7m 9m 10M 14m 15P"],
  "7#9": ["1P 3M 7m 10m", "3M 7m 10m 10M 12P", "3M 7m 10m 12P 14m", "7m 10M 12P 14m 17m"],
  "7#11": ["1P 3M 7m 9M 12d", "3M 7m 9M 12d 13M", "7m 10M 12d 13M 16M"],
  "7b5": ["1P 3M 7m 9M 12d", "3M 7m 9M 12d 13M", "7m 10M 12d 13M 16M"],
  "7#5": ["1P 3M 7m 10M 13m", "3M 7m 8P 10M 13m", "3M 7m 8P 13m 14m", "7m 10M 13m 14m 15P", "7m 10M 13m 14m 17M"],
  "9#11": ["1P 7m 9M 10M 12d", "3M 7m 8P 9M 12d", "7m 10M 12d 15P 16M"],
  "9b5": ["1P 7m 9M 10M 12d", "3M 7m 8P 9M 12d", "7m 10M 12d 15P 16M"],
  "9#5": ["1P 7m 9M 10M 13m", "3M 7m 9M 10M 13m", "3M 7m 9M 13m 14m", "7m 10M 13m 14m 16M", "7m 10M 13m 16M 17M"],
  "7b13": ["1P 3M 7m 10M 13m", "3M 7m 8P 10M 13m", "3M 7m 8P 13m 14m", "7m 10M 13m 14m 15P", "7m 10M 13m 14m 17M"],
  "7#9#5": ["3M 7m 10m 10M 13m", "3M 7m 10m 13m 14m", "7m 10M 13m 14m 17m"],
  "7#9b5": ["3M 7m 10m 10M 12d", "3M 7m 10m 12d 14m", "7m 10M 12d 14m 17m"],
  "7#9#11": ["3M 7m 10m 10M 12d", "3M 7m 10m 12d 14m", "7m 10M 12d 14m 17m"],
  "7b9#11": ["3M 7m 9m 10M 12d", "3M 7m 9m 12d 14m", "7m 8P 10M 12d 16m", "7m 10M 12d 14m 16m"],
  "7b9b5": ["3M 7m 9m 10M 12d", "3M 7m 9m 12d 14m", "7m 8P 10M 12d 16m", "7m 10M 12d 14m 16m"],
  "7b9#5": ["1P 7m 9m 10M 13m", "3M 7m 9m 10M 13m", "3M 7m 10M 13m 16m", "7m 10M 13m 14m 16m", "7m 10M 13m 16m 17M"],
  "7b9#9": ["1P 3M 7m 9m 10m", "3M 7m 10m 13m 16m", "7m 10M 13m 16m 17m"],
  "7b9b13": ["1P 7m 9m 10M 13m", "3M 7m 9m 10M 13m", "3M 7m 10M 13m 16m", "7m 10M 13m 14m 16m", "7m 10M 13m 16m 17M"],
  "7alt": [
    "3M 7m 8P 10m 13m",
    "3M 7m 9m 12d 13m",
    "3M 7m 9m 10m 13m",
    "3M 7m 10m 13m 14m",
    "3M 7m 9m 12d 14m",
    "3M 7m 10m 13m 15P",
    "3M 7m 10m 13m 16m",
    "7m 10M 12d 14m 16m",
    "7m 10M 12d 13m 16m",
    "7m 10M 13m 15P 17m",
    "7m 10M 13m 16m 17m",
    "7m 10M 13m 16m 19d"
  ],
  "13#11": ["3M 7m 9M 12d 13M", "7m 10M 12d 13M 16M"],
  "13b9": ["3M 7m 9m 10M 13M", "3M 7m 10M 13M 16m", "7m 10M 13M 16m 17M"],
  "13#9": ["3M 7m 10m 10M 13M", "7m 10M 13M 14m 17m"],
  "7b9sus": ["1P 5P 7m 9m 11P", "5P 7m 8P 9m 11P", "7m 8P 11P 14m 16m"],
  "7susadd3": ["1P 4P 5P 7m 10M", "5P 8P 10M 11P 14m", "7m 11P 12P 15P 17M"],
  "9sus": [
    "1P 4P 6M 7m 9M",
    "1P 5P 7m 9M 11P",
    "4P 6M 7m 9M 11P",
    "5P 8P 9M 11P 14m",
    "7m 9M 11P 13M 15P",
    "7m 11P 12P 14m 18P"
  ],
  "13sus": [
    "1P 4P 6M 7m 9M",
    "1P 7m 9M 11P 13M",
    "4P 7m 9M 11P 13M",
    "7m 9M 11P 13M 15P",
    "7m 11P 13M 14m 16M",
    "7m 11P 13M 16M 18P"
  ],
  "7b13sus": ["1P 5P 7m 11P 13m", "5P 7m 8P 11P 13m", "7m 11P 13m 14m 15P"]
}, { dictionaryVoicing: lG, minTopNoteDiff: hG } = Sl.default || Sl, fG = {
  m7: ["3m 5P 7m 9M", "7m 9M 10m 12P"],
  7: ["3M 6M 7m 9M", "7m 9M 10M 13M"],
  "^7": ["3M 5P 7M 9M", "7M 9M 10M 12P"],
  69: ["3M 5P 6A 9M"],
  m7b5: ["3m 5d 7m 8P", "7m 8P 10m 12d"],
  "7b9": ["3M 6m 7m 9m", "7m 9m 10M 13m"],
  "7b13": ["3M 6m 7m 9m", "7m 9m 10M 13m"],
  o7: ["1P 3m 5d 6M", "5d 6M 8P 10m"],
  "7#11": ["7m 9M 11A 13A"],
  "7#9": ["3M 7m 9A"],
  mM7: ["3m 5P 7M 9M", "7M 9M 10m 12P"],
  m6: ["3m 5P 6M 9M", "6M 9M 10m 12P"]
}, pG = {
  m7: ["3m 7m", "7m 10m"],
  m9: ["3m 7m", "7m 10m"],
  7: ["3M 7m", "7m 10M"],
  "^7": ["3M 7M", "7M 10M"],
  "^9": ["3M 7M", "7M 10M"],
  69: ["3M 6M"],
  6: ["3M 6M", "6M 10M"],
  m7b5: ["3m 7m", "7m 10m"],
  "7b9": ["3M 7m", "7m 10M"],
  "7b13": ["3M 7m", "7m 10M"],
  o7: ["3m 6M", "6M 10m"],
  "7#11": ["3M 7m", "7m 10M"],
  "7#9": ["3M 7m", "7m 10M"],
  mM7: ["3m 7M", "7M 10m"],
  m6: ["3m 6M", "6M 10m"]
}, dG = {
  "": ["1P 3M 5P", "3M 5P 8P", "5P 8P 10M"],
  M: ["1P 3M 5P", "3M 5P 8P", "5P 8P 10M"],
  m: ["1P 3m 5P", "3m 5P 8P", "5P 8P 10m"],
  o: ["1P 3m 5d", "3m 5d 8P", "5d 8P 10m"],
  aug: ["1P 3m 5A", "3m 5A 8P", "5A 8P 10m"]
}, mG = {
  // triads
  "": ["1P 3M 5P", "3M 5P 8P", "5P 8P 10M"],
  M: ["1P 3M 5P", "3M 5P 8P", "5P 8P 10M"],
  m: ["1P 3m 5P", "3m 5P 8P", "5P 8P 10m"],
  o: ["1P 3m 5d", "3m 5d 8P", "5d 8P 10m"],
  aug: ["1P 3m 5A", "3m 5A 8P", "5A 8P 10m"],
  // sevenths chords
  m7: ["3m 5P 7m 9M", "7m 9M 10m 12P"],
  7: ["3M 6M 7m 9M", "7m 9M 10M 13M"],
  "^7": ["3M 5P 7M 9M", "7M 9M 10M 12P"],
  69: ["3M 5P 6A 9M"],
  m7b5: ["3m 5d 7m 8P", "7m 8P 10m 12d"],
  "7b9": ["3M 6m 7m 9m", "7m 9m 10M 13m"],
  "7b13": ["3M 6m 7m 9m", "7m 9m 10M 13m"],
  o7: ["1P 3m 5d 6M", "5d 6M 8P 10m"],
  "7#11": ["7m 9M 11A 13A"],
  "7#9": ["3M 7m 9A"],
  mM7: ["3m 5P 7M 9M", "7M 9M 10m 12P"],
  m6: ["3m 5P 6M 9M", "6M 9M 10m 12P"]
}, Vs = {
  lefthand: { dictionary: fG, range: ["F3", "A4"], mode: "below", anchor: "a4" },
  triads: { dictionary: dG, mode: "below", anchor: "a4" },
  guidetones: { dictionary: pG, mode: "above", anchor: "a4" },
  legacy: { dictionary: mG, mode: "below", anchor: "a4" }
};
let yC = "ireal";
const gG = (e) => yC = e, TG = (e, t) => yG(e, Vs[e].dictionary, t), yG = (e, t, n = ["F3", "A4"]) => {
  Object.assign(Vs, { [e]: { dictionary: t, range: n } });
}, bC = (e, t, n = {}) => {
  Object.assign(Vs, { [e]: { dictionary: t, ...n } });
}, bG = (e, t, n) => {
  const { dictionary: r, range: s } = Vs[t];
  return lG({
    chord: e,
    dictionary: r,
    range: s,
    picker: hG,
    lastVoicing: n
  });
};
let ti;
const NG = L("voicings", function(e, t) {
  return t.fmap((n) => (ti = bG(n, e, ti), Qe(...ti))).outerJoin();
}), IG = L("rootNotes", function(e, t) {
  return t.fmap((n) => {
    const i = (n.chord || n).match(/^([a-gA-G][b#]?).*$/)[1] + e;
    return n.chord ? { note: i } : i;
  });
}), WG = L("voicing", function(e) {
  return e.fmap((t) => {
    t = typeof t == "string" ? { chord: t } : t;
    let { dictionary: n = yC, chord: r, anchor: s, offset: i, mode: u, n: o, octaves: a, ...c } = t;
    n = typeof n == "string" ? Vs[n] : { dictionary: n, mode: "below", anchor: "c5" };
    try {
      let l = tG({ ...n, chord: r, anchor: s, offset: i, mode: u, n: o, octaves: a });
      return Qe(...l).note().set(c);
    } catch {
      return gt(`[voicing]: unknown chord "${r}"`), Ve;
    }
  }).outerJoin();
});
function ni(e, t, n) {
  n = Array.isArray(n) ? n : [n], n.forEach((r) => {
    r[t] = r[e];
  });
}
ni("^", "", [Fr, ls]);
Object.keys(Fr).forEach((e) => {
  if (e.includes("-")) {
    let t = e.replace("-", "m");
    ni(e, t, [ls, Fr]);
  }
  if (e.includes("^")) {
    let t = e.replace("^", "M");
    ni(e, t, [ls, Fr]);
  }
  if (e.includes("+")) {
    let t = e.replace("+", "aug");
    ni(e, t, [ls, Fr]);
  }
});
bC("ireal", Fr);
bC("ireal-ext", ls);
function zG() {
  ti = void 0, gG("ireal");
}
async function MG() {
  const e = ri(
    ri,
    Promise.resolve().then(() => Jb),
    Promise.resolve().then(() => fw),
    import("./index-B_rRnWLa.js"),
    import("./index-kRGr93db.js"),
    Promise.resolve().then(() => N7),
    { hush: AG, evaluate: PG }
  );
  await Promise.all([
    e,
    Y2()
    /* , registerSoundfonts() */
  ]);
}
let ao, Kn;
function CG(e = {}) {
  z2(), e.miniAllStrings !== !1 && r3();
  const { prebake: t, ...n } = e;
  return Kn = nM({ ...n, transpiler: OE }), ao = (async () => (await MG(), await t?.(), Kn))(), si(() => Kn.scheduler.now()), ii(() => Kn.scheduler.getTime()), ao;
}
window.initStrudel = CG;
W.prototype.play = function() {
  if (!Kn)
    throw new Error(".play: no repl found. Have you called initStrudel?");
  return ao.then(() => {
    Kn.setPattern(this, !0);
  }), this;
};
function AG() {
  Kn.stop();
}
async function PG(e, t = !0) {
  return Kn.evaluate(e, t);
}
export {
  $b as ClockBridge,
  Il as ClockCollator,
  Sb as Cyclist,
  ua as DEFAULT_MAX_POLYPHONY,
  Db as FXr,
  vb as FXrel,
  Pb as FXrelease,
  O as Fraction,
  Ye as Hap,
  W as Pattern,
  ow as StartRules,
  Sr as State,
  cr as SyntaxError,
  ut as TimeSpan,
  Yu as Warpmode,
  Oo as __chooseWith,
  Ko as _brandBy,
  c0 as _fitslice,
  Yo as _irand,
  jo as _keyDown,
  l0 as _match,
  ct as _mod,
  Xo as _morph,
  f0 as _polymeterListSteps,
  Tu as _retime,
  Nu as _slices,
  bh as accelerate,
  Im as activeLabel,
  jy as ad,
  ov as add,
  yG as addVoicings,
  Oy as adsr,
  UF as aliasBank,
  _x as almostAlways,
  kx as almostNever,
  Lx as always,
  vh as amp,
  Pt as analysers,
  ur as analysersData,
  Zp as analyze,
  mg as anchor,
  Fv as and,
  r5 as apply,
  Cs as applyFM,
  cn as applyGainCurve,
  a0 as applyN,
  Hu as applyParameterModulators,
  Jy as ar,
  RP as arp,
  ZP as arpWith,
  YP as arrange,
  gb as as,
  Y9 as asym,
  Np as att,
  Tp as attack,
  Bl as averageArray,
  Kx as backgroundImage,
  pv as band,
  jp as bandf,
  qp as bandq,
  Lp as bank,
  eD as base,
  Rl as base64ToUnicode,
  Ad as bbexpr,
  vd as bbst,
  N9 as beat,
  $p as begin,
  Cx as berlin,
  tg as bgain,
  tx as binary,
  nx as binaryL,
  Ib as binaryN,
  Wb as binaryNL,
  QP as bind,
  My as binshift,
  c5 as bite,
  aD as bjork,
  To as bjorklund,
  gv as blshift,
  Cb as bmod,
  dv as bor,
  Jp as bp,
  n1 as bpa,
  t1 as bpattack,
  a1 as bpd,
  Z1 as bpdc,
  o1 as bpdecay,
  _1 as bpdepth,
  L1 as bpdepthfreq,
  X1 as bpdepthfrequency,
  Jd as bpe,
  Ud as bpenv,
  Up as bpf,
  Qp as bpq,
  C1 as bpr,
  G1 as bprate,
  M1 as bprelease,
  d1 as bps,
  V1 as bpshape,
  R1 as bpskew,
  p1 as bpsustain,
  k1 as bpsync,
  P5 as brak,
  cx as brand,
  ax as brandBy,
  yv as brshift,
  $m as bus,
  eg as busgain,
  mv as bxor,
  i9 as bypass,
  Cd as byteBeatExpression,
  Pd as byteBeatStartTime,
  XP as calculateSteps,
  ps as cat,
  nb as ccn,
  rb as ccv,
  kv as ceil,
  xd as ch,
  Td as channel,
  Dd as channels,
  U9 as chebyshev,
  hx as choose,
  Yb as chooseCycles,
  fx as chooseIn,
  vi as chooseInWith,
  Pi as chooseWith,
  B9 as chop,
  fg as chord,
  Vp as chorus,
  j5 as chunk,
  q5 as chunkBack,
  s9 as chunkBackInto,
  n9 as chunkInto,
  Q5 as chunkback,
  r9 as chunkbackinto,
  t9 as chunkinto,
  yi as clamp,
  g2 as cleanupOnEnd,
  Yx as cleanupUi,
  Gy as clip,
  Wx as close,
  od as coarse,
  PP as code2hash,
  Ky as color,
  Yy as colour,
  gy as comb,
  lP as compose,
  Tv as compress,
  Nv as compressSpan,
  Tg as compressor,
  Wg as compressorAttack,
  Ng as compressorKnee,
  Ig as compressorRatio,
  zg as compressorRelease,
  Iv as compressspan,
  M2 as connectBusModulator,
  b2 as connectEnvelope,
  y2 as connectLFO,
  i7 as connectToDestination,
  hP as constant,
  b0 as contract,
  tb as control,
  rD as controls,
  _D as cosine,
  XD as cosine2,
  s5 as cpm,
  By as cps,
  wb as createClock,
  l2 as createFilter,
  Ci as createParam,
  Zo as createParams,
  ud as crush,
  Wd as ctf,
  sb as ctlNum,
  Km as ctranspose,
  H9 as cubic,
  ve as curry,
  Vy as curve,
  Nd as cut,
  Id as cutoff,
  f5 as cycleStruct,
  Nl as cycleToSeconds,
  Rx as cyclesPer,
  h5 as cyclestruct,
  Wp as dec,
  Ip as decay,
  MG as defaultPrebake,
  vx as degrade,
  Px as degradeBy,
  Ax as degradeByWith,
  zm as degree,
  om as delay,
  cm as delayfb,
  am as delayfeedback,
  dm as delaysync,
  fm as delayt,
  hm as delaytime,
  Zy as deltaSlide,
  Ug as density,
  ym as det,
  gm as detune,
  lm as dfb,
  dg as dict,
  pg as dictionary,
  K9 as diode,
  Vg as dist,
  Lg as distort,
  $o as distortionAlgorithms,
  Rg as distorttype,
  Zg as distortvol,
  lv as div,
  um as djf,
  uM as drawFrequencyScope,
  Hl as drawLine,
  iM as drawTimeScope,
  md as drive,
  m0 as drop,
  Cm as dry,
  h2 as drywet,
  Uy as ds,
  J2 as dspWorklet,
  pm as dt,
  gd as duck,
  Md as duckattack,
  yd as duckdepth,
  bd as duckonset,
  Xy as dur,
  _y as duration,
  i5 as early,
  N5 as echo,
  V5 as echoWith,
  Z5 as echowith,
  kG as edoScale,
  Ms as effectSend,
  dD as eish,
  ed as end,
  my as enhance,
  uF as ensureMinimalOutput,
  Mb as env,
  Pv as eq,
  vv as eqt,
  oD as euclid,
  hD as euclidLegato,
  fD as euclidLegatoRot,
  lD as euclidRot,
  pD as euclidish,
  cD as euclidrot,
  ri as evalScope,
  PG as evaluate,
  n5 as every,
  Qb as expDecay,
  y0 as expand,
  Jg as expression,
  g0 as extend,
  vm as fadeInTime,
  Pm as fadeOutTime,
  Am as fadeTime,
  P1 as fanchor,
  jv as fast,
  e9 as fastChunk,
  Wv as fastGap,
  Dt as fastcat,
  $5 as fastchunk,
  zv as fastgap,
  w2 as fetchSampleMap,
  Rp as fft,
  l9 as filter,
  h9 as filterWhen,
  t5 as firstOf,
  L9 as fit,
  wn as flatten,
  Bv as floor,
  L5 as flux,
  G5 as fluxBy,
  k5 as fluxby,
  Wh as fm,
  zh as fm1,
  Hh as fm2,
  Kh as fm3,
  Yh as fm4,
  Oh as fm5,
  jh as fm6,
  Uh as fm7,
  Jh as fm8,
  yf as fmatt,
  bf as fmatt1,
  Mf as fmatt2,
  Cf as fmatt3,
  Af as fmatt4,
  Pf as fmatt5,
  vf as fmatt6,
  Df as fmatt7,
  xf as fmatt8,
  af as fmattack,
  cf as fmattack1,
  lf as fmattack2,
  hf as fmattack3,
  ff as fmattack4,
  pf as fmattack5,
  df as fmattack6,
  mf as fmattack7,
  gf as fmattack8,
  Hf as fmdec,
  Kf as fmdec1,
  Yf as fmdec2,
  Of as fmdec3,
  jf as fmdec4,
  Uf as fmdec5,
  Jf as fmdec6,
  qf as fmdec7,
  Qf as fmdec8,
  Lf as fmdecay,
  Vf as fmdecay1,
  Zf as fmdecay2,
  Rf as fmdecay3,
  Tf as fmdecay4,
  Nf as fmdecay5,
  If as fmdecay6,
  Wf as fmdecay7,
  zf as fmdecay8,
  of as fme,
  qh as fmenv,
  Qh as fmenv1,
  $h as fmenv2,
  ef as fmenv3,
  tf as fmenv4,
  nf as fmenv5,
  rf as fmenv6,
  sf as fmenv7,
  uf as fmenv8,
  Dh as fmh,
  xh as fmh1,
  Fh as fmh2,
  Eh as fmh3,
  wh as fmh4,
  Sh as fmh5,
  Bh as fmh6,
  Gh as fmh7,
  kh as fmh8,
  _h as fmi,
  Xh as fmi1,
  Lh as fmi2,
  Vh as fmi3,
  Zh as fmi4,
  Rh as fmi5,
  Th as fmi6,
  Nh as fmi7,
  Ih as fmi8,
  Fp as fmrel,
  Ep as fmrel1,
  wp as fmrel2,
  Sp as fmrel3,
  Bp as fmrel4,
  Gp as fmrel5,
  kp as fmrel6,
  _p as fmrel7,
  Xp as fmrel8,
  yp as fmrelease,
  bp as fmrelease1,
  Mp as fmrelease2,
  Cp as fmrelease3,
  Ap as fmrelease4,
  Pp as fmrelease5,
  vp as fmrelease6,
  Dp as fmrelease7,
  xp as fmrelease8,
  ap as fmsus,
  cp as fmsus1,
  lp as fmsus2,
  hp as fmsus3,
  fp as fmsus4,
  pp as fmsus5,
  dp as fmsus6,
  mp as fmsus7,
  gp as fmsus8,
  $f as fmsustain,
  ep as fmsustain1,
  tp as fmsustain2,
  np as fmsustain3,
  rp as fmsustain4,
  sp as fmsustain5,
  ip as fmsustain6,
  up as fmsustain7,
  op as fmsustain8,
  Ff as fmwave,
  Ef as fmwave1,
  wf as fmwave2,
  Sf as fmwave3,
  Bf as fmwave4,
  Gf as fmwave5,
  kf as fmwave6,
  _f as fmwave7,
  Xf as fmwave8,
  Hv as focus,
  Kv as focusSpan,
  Yv as focusspan,
  O9 as fold,
  fP as fractionalArgs,
  Py as frameRate,
  vy as frames,
  ly as freeze,
  Dm as freq,
  po as freqToMidi,
  Xv as fromBipolar,
  Qg as fshift,
  $g as fshiftnote,
  ey as fshiftphase,
  A1 as ftype,
  wv as func,
  xb as fxr,
  Ah as gain,
  Ke as gainNode,
  Lr as gap,
  Zm as gat,
  Vm as gate,
  Vt as getADSRValues,
  fo as getAccidentalsOffset,
  H2 as getAnalyserById,
  xi as getAnalyzerData,
  Me as getAudioContext,
  Qx as getAudioContextCurrentTime,
  T2 as getAudioDevices,
  GF as getCachedBuffer,
  qx as getClockBridge,
  vo as getClockTime,
  c2 as getCompressor,
  ms as getControlName,
  BP as getCps,
  zl as getCurrentKeyboardState,
  rt as getDefaultValue,
  m2 as getDistortion,
  MF as getDistortionAlgorithm,
  _F as getDur,
  C2 as getDuration,
  a2 as getEnvelope,
  iP as getEventOffsetMs,
  kl as getFreq,
  mo as getFrequency,
  zn as getFrequencyFromValue,
  _P as getIsStarted,
  ks as getLanguages,
  Aa as getLeafLocation,
  Pa as getLeafLocations,
  n3 as getLeaves,
  Zr as getLfo,
  XF as getLoadedBuffer,
  o7 as getMasterVolume,
  j2 as getOscillator,
  Lt as getParamADSR,
  Qo as getParamLfo,
  GP as getPattern,
  DP as getPerformanceTimeSeconds,
  Br as getPitchEnvelope,
  cP as getPlayableNoteValue,
  YE as getPlugins,
  Yn as getRandsAtTime,
  P2 as getSampleBuffer,
  sa as getSampleBufferSource,
  A2 as getSampleInfo,
  Xb as getSchedule,
  kP as getScheduleFunc,
  rr as getSound,
  aP as getSoundIndex,
  Ln as getSuperdoughAudioController,
  Xu as getTime,
  Gr as getVibratoOscillator,
  _w as getWidgetID,
  Gt as getWorklet,
  U2 as getZZFX,
  m9 as grow,
  d9 as growlist,
  Mv as gt,
  Av as gte,
  lw as h,
  z9 as hard,
  Ym as harmonic,
  vP as hash2code,
  Cy as hbrick,
  $1 as hcutoff,
  Op as hold,
  Dy as hours,
  tm as hp,
  e1 as hpa,
  $d as hpattack,
  u1 as hpd,
  K1 as hpdc,
  i1 as hpdecay,
  I1 as hpdepth,
  z1 as hpdepthfreq,
  W1 as hpdepthfrequency,
  jd as hpe,
  Od as hpenv,
  em as hpf,
  rm as hpq,
  b1 as hpr,
  T1 as hprate,
  y1 as hprelease,
  f1 as hps,
  H1 as hpshape,
  Y1 as hpskew,
  h1 as hpsustain,
  N1 as hpsync,
  nm as hresonance,
  c9 as hsl,
  a9 as hsla,
  Uv as hurry,
  AG as hush,
  gh as i,
  xr as id,
  dy as imag,
  xD as inhabit,
  ED as inhabitmod,
  ha as initAudio,
  z2 as initAudioOnFirstClick,
  CG as initStrudel,
  $P as innerBind,
  Qv as inside,
  M5 as inv,
  b5 as invert,
  Fg as ir,
  lx as irand,
  Sg as irbegin,
  Eg as iresponse,
  wg as irspeed,
  F0 as isControlName,
  Un as isNote,
  tP as isNoteWithOctave,
  Ds as isPattern,
  l7 as isRecording,
  Ai as isaw,
  Io as isaw2,
  l5 as isobite,
  Zb as isquare,
  VD as isquare2,
  H5 as iter,
  K5 as iterBack,
  Y5 as iterback,
  TD as itri,
  ND as itri2,
  _5 as jux,
  E5 as juxBy,
  X5 as juxFlip,
  S5 as juxFlipBy,
  w5 as juxby,
  B5 as juxflipby,
  ry as kcutoff,
  iv as keep,
  uv as keepif,
  Wl as keyAlias,
  Zx as keyDown,
  ny as krush,
  Wm as label,
  e5 as lastOf,
  u0 as late,
  Ay as lbrick,
  ky as legato,
  Rm as leslie,
  bb as lfo,
  p5 as linger,
  vs as listRange,
  oi as loadBuffer,
  W2 as loadWorklets,
  mm as lock,
  Gv as log2,
  co as logKey,
  td as loop,
  k9 as loopAt,
  V9 as loopAtCps,
  nd as loopBegin,
  sd as loopEnd,
  _9 as loopat,
  Z9 as loopatcps,
  rd as loopb,
  id as loope,
  Hd as lp,
  Qd as lpa,
  qd as lpattack,
  s1 as lpd,
  S1 as lpdc,
  r1 as lpdecay,
  x1 as lpdepth,
  E1 as lpdepthfreq,
  F1 as lpdepthfrequency,
  Yd as lpe,
  Kd as lpenv,
  zd as lpf,
  im as lpq,
  g1 as lpr,
  v1 as lprate,
  m1 as lprelease,
  l1 as lps,
  w1 as lpshape,
  B1 as lpskew,
  c1 as lpsustain,
  D1 as lpsync,
  Tm as lrate,
  Nm as lsize,
  bv as lt,
  Cv as lte,
  cw as m,
  bo as mapArgs,
  jP as mask,
  oa as maxPolyphony,
  oP as midi2note,
  fs as midiToFreq,
  hb as midibend,
  qy as midichan,
  eb as midicmd,
  Qy as midimap,
  $y as midiport,
  fb as miditouch,
  va as mini,
  _s as mini2ast,
  r3 as miniAllStrings,
  hw as minify,
  xy as minutes,
  hv as mod,
  bg as mode,
  I9 as morph,
  KD as mouseX,
  zD as mouseY,
  HD as mousex,
  WD as mousey,
  Hm as mtranspose,
  cv as mul,
  aa as multiChannelOrbits,
  mh as n,
  Gl as nanFallback,
  Dv as ne,
  xv as net,
  Xx as never,
  J1 as noise,
  qo as noises,
  yh as note,
  hn as noteToMidi,
  Zt as nothing,
  ib as nrpnn,
  ub as nrpv,
  Um as nudge,
  Ht as numeralArgs,
  Tl as objectMap,
  qm as oct,
  Jm as octave,
  jm as octaveR,
  yg as octaves,
  sy as octer,
  iy as octersub,
  uy as octersubsub,
  A5 as off,
  gg as offset,
  Bx as often,
  B2 as onTriggerSample,
  L2 as onTriggerSynth,
  pn as onceEnded,
  Ix as open,
  Ev as or,
  Qm as orbit,
  db as oschost,
  mb as oscport,
  ev as outerBind,
  $v as outside,
  ng as overgain,
  rg as overshape,
  h0 as pace,
  Ll as pairs,
  F5 as palindrome,
  sg as pan,
  Lm as panchor,
  ag as panorient,
  ig as panspan,
  ug as pansplay,
  og as panwidth,
  Lo as parray,
  e3 as parse,
  Xl as parseFractional,
  yo as parseNumeral,
  J9 as partials,
  Fm as patt,
  xm as pattack,
  Wr as patternifyAST,
  Xm as pcurve,
  wm as pdec,
  Em as pdecay,
  _m as penv,
  Ub as per,
  Tx as perCycle,
  Mx as perlin,
  Nx as perx,
  Bd as ph,
  Rd as phasdp,
  Gd as phaser,
  Xd as phasercenter,
  Vd as phaserdepth,
  Sd as phaserrate,
  kd as phasersweep,
  q9 as phases,
  Ld as phc,
  Zd as phd,
  _d as phs,
  kb as pick,
  yD as pickF,
  MD as pickOut,
  vD as pickReset,
  AD as pickRestart,
  FD as pickSqueeze,
  _b as pickmod,
  bD as pickmodF,
  CD as pickmodOut,
  DD as pickmodReset,
  PD as pickmodRestart,
  wD as pickmodSqueeze,
  _l as pipe,
  Ry as pitchJump,
  Ty as pitchJumpTime,
  Ov as ply,
  z5 as plyForEach,
  W5 as plyWith,
  KP as pm,
  rv as polyBind,
  pb as polyTouch,
  bi as polymeter,
  zP as polyrhythm,
  Ph as postgain,
  fv as pow,
  HP as pr,
  km as prel,
  Gm as prelease,
  x5 as press,
  D5 as pressBy,
  F2 as processSampleMap,
  ob as progNum,
  Bm as psus,
  Sm as psustain,
  We as pure,
  Fd as pw,
  Ed as pwrate,
  wd as pwsweep,
  Et as rand,
  ox as rand2,
  rx as randL,
  px as randcat,
  zb as randrun,
  Lv as range,
  Zv as range2,
  Vv as rangex,
  Gx as rarely,
  Rv as ratio,
  C7 as rawdsp,
  Q2 as rawdspOutput,
  vg as rdim,
  py as real,
  R9 as ref,
  L as register,
  x as registerControl,
  BG as registerLanguage,
  yn as registerMultiControl,
  G2 as registerSampleSource,
  LF as registerSamplesPrefix,
  tn as registerSound,
  Y2 as registerSynthSounds,
  Bi as registerTranspilerPlugin,
  bC as registerVoicings,
  ia as registerWaveTable,
  GG as registerWidgetType,
  r7 as registerWorklet,
  M7 as registerZZFXSounds,
  H as reify,
  Yp as rel,
  Kp as release,
  Se as releaseAudioNode,
  fr as removeUndefineds,
  v7 as renderPatternAudio,
  O5 as repeatCycles,
  GD as repl,
  p9 as replicate,
  N2 as resetDefaultValues,
  $F as resetDefaults,
  K2 as resetGlobalEffects,
  n7 as resetLoadedSounds,
  _2 as resetSeenKeys,
  zG as resetVoicings,
  Bb as reset_state,
  Gb as reset_timelines,
  sm as resonance,
  o0 as rev,
  v2 as reverseBuffer,
  v5 as revv,
  xg as rfade,
  o9 as rib,
  u9 as ribbon,
  oy as ring,
  cy as ringdf,
  ay as ringf,
  Ag as rlp,
  Mg as room,
  Pg as roomdim,
  Dg as roomfade,
  Cg as roomlp,
  Bg as roomsize,
  IG as rootNotes,
  go as rotate,
  Sv as round,
  _g as rsize,
  Nb as run,
  E0 as s,
  P9 as s_add,
  b9 as s_alt,
  y9 as s_cat,
  F9 as s_contract,
  D9 as s_expand,
  x9 as s_extend,
  M9 as s_polymeter,
  v9 as s_sub,
  C9 as s_taper,
  A9 as s_taperlist,
  E9 as s_tour,
  w9 as s_zip,
  S2 as samples,
  Fs as saw,
  No as saw2,
  RG as scale,
  VG as scaleTrans,
  LG as scaleTranspose,
  cF as scheduleAtTime,
  by as scram,
  ix as scramble,
  yb as scrub,
  Fy as seconds,
  ux as seed,
  m5 as seg,
  d5 as segment,
  lg as semitone,
  i0 as seq,
  OP as seqPLoop,
  Nt as sequence,
  n0 as sequenceP,
  sv as set,
  ys as setAudioContext,
  ii as setClockTime,
  Jl as setCpsFunc,
  QF as setDefault,
  e2 as setDefaultAudioContext,
  WP as setDefaultJoin,
  la as setDefaultValue,
  e7 as setDefaultValues,
  gG as setDefaultVoicings,
  OF as setGainCurve,
  $l as setIsStarted,
  n2 as setLogger,
  u7 as setMasterVolume,
  V2 as setMaxPolyphony,
  Z2 as setMultiChannelOrbits,
  ql as setPattern,
  Ql as setScheduleFunc,
  e0 as setStringParser,
  Ju as setSuperdoughAudioController,
  si as setTime,
  t7 as setVersionDefaults,
  TG as setVoicingRange,
  Xg as shape,
  C0 as shrink,
  M0 as shrinklist,
  sx as shuffle,
  yt as signal,
  Ve as silence,
  Lb as sine,
  Wo as sine2,
  j9 as sinefold,
  Gg as size,
  D0 as slice,
  cg as slide,
  Jv as slow,
  J5 as slowChunk,
  Xn as slowcat,
  Bo as slowcatPrime,
  U5 as slowchunk,
  yy as smear,
  W9 as soft,
  MP as sol2note,
  Sx as someCycles,
  wx as someCyclesBy,
  Ex as sometimes,
  Fx as sometimesBy,
  Ey as songPtr,
  w0 as sound,
  JF as soundAlias,
  Ot as soundMap,
  ph as source,
  qv as sparsity,
  Hx as speak,
  Vo as speed,
  X9 as splice,
  Mo as splitAt,
  Mm as spread,
  Vb as square,
  LD as square2,
  SD as squeeze,
  tv as squeezeBind,
  Yg as squiz,
  dh as src,
  Qe as stack,
  s0 as stackBy,
  wo as stackCenter,
  So as stackCentre,
  Fo as stackLeft,
  r0 as stackRepeat,
  Eo as stackRight,
  a7 as startRecording,
  kD as steady,
  nv as stepBind,
  p0 as stepalt,
  kt as stepcat,
  S9 as steps,
  Om as stepsPerOctave,
  c7 as stopRecording,
  ZG as strans,
  Hg as stretch,
  G9 as striate,
  Co as stringifyValues,
  UP as struct,
  Po as strudelScope,
  I5 as stut,
  R5 as stutWith,
  T5 as stutwith,
  av as sub,
  fa as superdough,
  JP as superimpose,
  Hp as sus,
  zp as sustain,
  qg as sustainpedal,
  y5 as swing,
  g5 as swingBy,
  ab as sysex,
  lb as sysexdata,
  cb as sysexid,
  kg as sz,
  YF as tables,
  d0 as take,
  ID as time,
  _o as timeCat,
  g9 as timecat,
  mD as timeline,
  _v as toBipolar,
  ho as tokenizeNote,
  A0 as tour,
  XG as trans,
  Ab as transient,
  OE as transpiler,
  _G as transpose,
  cd as trem,
  ad as tremolo,
  hd as tremolodepth,
  pd as tremolophase,
  dd as tremoloshape,
  fd as tremoloskew,
  ld as tremolosync,
  ZD as tri,
  RD as tri2,
  ty as triode,
  fy as tsdelay,
  wy as uid,
  xx as undegrade,
  Dx as undegradeBy,
  Zl as unicodeToBase64,
  CP as uniq,
  AP as uniqsort,
  Vl as uniqsortr,
  bm as unison,
  Kg as unit,
  ex as useRNG,
  U1 as v,
  Sy as val,
  sP as valueToMidi,
  Ch as vel,
  Mh as velocity,
  O1 as vib,
  q1 as vibmod,
  j1 as vibrato,
  Q1 as vmod,
  hg as voice,
  WG as voicing,
  ni as voicingAlias,
  Vs as voicingRegistry,
  NG as voicings,
  Og as vowel,
  Y0 as warp,
  U0 as warpatt,
  j0 as warpattack,
  ih as warpdc,
  q0 as warpdec,
  J0 as warpdecay,
  rh as warpdepth,
  hh as warpenv,
  oh as warpmode,
  nh as warprate,
  th as warprel,
  eh as warprelease,
  sh as warpshape,
  uh as warpskew,
  $0 as warpsus,
  Q0 as warpsustain,
  fh as warpsync,
  O2 as waveformN,
  jg as waveloss,
  lh as wavetablePhaseRand,
  B0 as wavetablePosition,
  O0 as wavetableWarp,
  ah as wavetableWarpMode,
  mx as wchoose,
  jb as wchooseCycles,
  ln as webAudioTimeout,
  eM as webaudioOutput,
  nM as webaudioRepl,
  C5 as when,
  Vx as whenKey,
  Kb as withSeed,
  qP as withValue,
  f9 as within,
  $9 as worklet,
  gx as wrandcat,
  S0 as wt,
  _0 as wtatt,
  k0 as wtattack,
  H0 as wtdc,
  L0 as wtdec,
  X0 as wtdecay,
  W0 as wtdepth,
  G0 as wtenv,
  ch as wtphaserand,
  N0 as wtrate,
  T0 as wtrel,
  R0 as wtrelease,
  z0 as wtshape,
  K0 as wtskew,
  Z0 as wtsus,
  V0 as wtsustain,
  I0 as wtsync,
  x0 as xfade,
  hy as xsdelay,
  Wy as zcrush,
  zy as zdelay,
  P0 as zip,
  gi as zipWith,
  Iy as zmod,
  Ny as znoise,
  u5 as zoom,
  o5 as zoomArc,
  a5 as zoomarc,
  Ly as zrand,
  Hy as zzfx
};
