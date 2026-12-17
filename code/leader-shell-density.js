const ok = (v, t) => {
  if (!v) throw Error(String(t));
};
const C = 124n,
  Ln = 80n,
  Ld = 31n,
  K = 80;
const cmp = (a, b) => a[0] * b[1] - a[1] * b[0];
const R = (n, d = 1n) => [BigInt(n), BigInt(d)];
const M = ([a, b], [c, d]) => [a * c, b * d],
  D = ([a, b], [c, d]) => [a * d, b * c],
  A = ([a, b], [c, d]) => [a * d + b * c, b * d],
  S = (a, b) => A(a, M(R(-1), b));
const P = ([a, b], i) => [a ** BigInt(i), b ** BigInt(i)];
const min = (a, b) => (cmp(a, b) < 0n ? a : b);
const ceil = ([a, b]) => (a + b - 1n) / b;
const frac = ([a, b]) => Number((a * 10n ** 9n) / b) / 1e9;
const c = R(11264, 729n * C),
  l = R(Ln, Ld),
  E = R(6, 5),
  g = S(R(2), M(R(3), c));
ok(cmp(c, R(1, 8)) < 0n, "M1");
const qTail = D(M(M(R(13), A(R(1), R(2n * 11n * 4n ** 4n, 3n * 3n ** 4n * C))), M(E, l)), R(C));
const f = D(M(R(13072), M(E, c)), M(S(R(1), c), R(C * C)));
const scale = R(24, 23);
const z = D(
  M(M(R(7290), E), P(scale, 2)),
  M(S(R(1), M(R(4, 9n * C ** 3n), P(scale, 3))), M(g, R(C ** 3n))),
);
const old = D(R(286749), M(l, R(C * C)));
const b1 = (k) => D(M(M(R(20 * k, k - 2), P(R(k, k - 1), k)), E), M(g, R(C)));
const rr = M(R(3, 2), c);
const b3 = (k) =>
  D(M(M(M(R(20 * k, k - 2), P(R(k, k - 1), k)), E), M(rr, A(R(1), M(R(13), P(rr, 8))))), M(g, R(C)));

const small = D(R(179 * 1024, 144), M(l, R(C * C)));
const mid = D(R(5n ** 6n, 18n * 4n ** 5n), R(C)); // H4/H5 at m>=18
const later = D(R(6n ** 7n, 23n ** 2n * 4n ** 5n), R(C * C)); // H4/H6 at m>=23
const fac = (n) => {
  let b = 1n;
  for (let i = 2n; i <= n; i++) b *= i;
  return b;
};
const qExact = (k) => {
  let out = R(0);
  const m = R(23 * (k - 2), 4);
  for (let p = 3; p < k; p++)
    for (let q = 3; q <= p && q < k; q++)
      if (p + q === k || p + q === k + 1) {
        let d = p + q - 4;
        let beta = R(fac(p - 2) * fac(q - 2), fac(d + 1)),
          peak = R(BigInt(p - 2) ** BigInt(p - 2) * BigInt(q - 2) ** BigInt(q - 2), BigInt(d) ** BigInt(d));
        let denominator = R(BigInt(p) ** BigInt(p + 1) * BigInt(q) ** BigInt(q + 1));
        let term = A(beta, D(peak, m));
        if (p + q === k) term = D(term, M(R(C), m));
        out = A(out, D(term, denominator));
      }
  return D(M(R(2n * BigInt(k) ** BigInt(k + 1)), M(E, M(l, out))), R(C));
};
const B = [A(b1(4), small)];
for (let k = 5; k <= 16; k++) {
  let q = k === 16 ? qTail : qExact(k);
  B.push([b1(k), b3(k), q, ...(k === 5 ? [M(mid, small)] : [f, z, M(later, old)])].reduce(A, R(0)));
}
for (const [i, x] of B.entries()) ok(cmp(x, R(1)) < 0n, ["budget", i + 4, frac(x)]);
ok(cmp(M(l, P(R(6, 5), K - 2)), R(K ** 3)) > 0n && cmp(R(6, 5), P(R(K + 1, K), 3)) > 0n, "tail growth");
ok(
  (23n * C * BigInt(K - 2) * 5n) ** 4n > (4n * BigInt(K) * 6n) ** 4n * 3n ** 23n &&
    3n * C * BigInt(K - 1) > 11n * BigInt(K) * 3n * 2n,
  "tail endpoints",
);
// exp(4/23) < 6/5: sum terms through degree 3, then geometric bound on the tail.
const eta = R(4, 23);
ok(
  cmp(
    [
      R(1),
      eta,
      D(P(eta, 2), R(2)),
      D(P(eta, 3), R(6)),
      D(D(P(eta, 4), R(24)), S(R(1), D(eta, R(5)))),
    ].reduce(A, R(0)),
    E,
  ) < 0n,
  "e bound",
);
ok(2n ** 30n < 3n ** 19n, "small child cost");
const lowerA16 = 3n ** 11n - 432n;
ok((lowerA16 + 432n) ** 75n < 3n * lowerA16 ** 75n, "long small-addend ratio");
const u = (k, m) => R(Ln * (C * BigInt(m)) ** BigInt(k - 2), Ld * BigInt(k) ** BigInt(k + 1));
const N = 59049,
  cc = new Uint8Array(N + 1),
  base = Array(11).fill(0),
  all = Array(11).fill(0);
const Emax = (k) =>
  k < 2
    ? BigInt(k)
    : k % 3 === 0
      ? 3n ** BigInt(k / 3)
      : k % 3 === 1
        ? 4n * 3n ** BigInt((k - 4) / 3)
        : 2n * 3n ** BigInt((k - 2) / 3);
const pow3 = Array.from({ length: 1000 }, (_, i) => 3n ** BigInt(i));
cc[1] = 1;
for (let n = 2; n <= N; n++) {
  let v = cc[n - 1] + 1;
  for (let a = 2; a * a <= n; a++)
    if (n % a === 0) {
      const q = cc[a] + cc[n / a];
      if (q < v) v = q;
    }
  // Any improving split has one child with cost <= floor((v-1)/2).
  const t = Math.min(n - 1, Number(Emax((v - 1) >> 1)));
  for (let a = 1; a <= t; a++) {
    const q = cc[a] + cc[n - a];
    if (q < v) v = q;
  }
  cc[n] = v;
}
let shell = 1,
  end = 3;
for (let n = 2; n <= N; n++) {
  if (n > end) {
    shell++;
    end *= 3;
  }
  const a = 25 * cc[n] - 24,
    b = 25 * cc[n] - 36,
    z = BigInt(n) ** 75n;
  if (a >= 0 && pow3[a] >= z && (b < 0 || pow3[b] < z)) {
    all[shell]++;
    if (n % 3 !== 0 || cc[n] < cc[n / 3] + 3) base[shell]++;
  }
}
ok(JSON.stringify(base.slice(1)) === "[0,0,4,14,18,19,18,16,16,15]", "exact base");
ok(JSON.stringify(all.slice(5)) === "[36,55,73,89,105,120]", "all-integer cross-check");
for (let m = 1; m <= 11; m++) ok(cmp(u(3, m), R(m <= 10 ? base[m] : 15)) >= 0n, "base " + m);
const HM = Array.from({ length: K }, () => new Map());
const U = (k, m) => {
  if (m < 1 || 3 * (k - 1) > 11 * m) return 0n;
  if (k <= 2) return 5n;
  if (k === 3) return BigInt(m <= 10 ? base[m] : 15);
  if (!HM[k].has(m)) HM[k].set(m, ceil(u(k, m)));
  return HM[k].get(m);
};
const ZFAC = [1n],
  ZPOW = [0n],
  ZG = [0n];
for (let i = 1; i <= K; i++) {
  ZFAC[i] = ZFAC[i - 1] * BigInt(i);
  ZPOW[i] = BigInt(i) ** BigInt(i);
  ZG[i] = ZPOW[i] * BigInt(i);
}
let prodBeta = 0;
const overlap = (i, j, m) => {
  const p = i - 2,
    q = j - 2,
    d = p + q,
    M = BigInt(m + 1);
  const I = ZFAC[p] * ZFAC[q],
    J = ZPOW[p] * ZPOW[q],
    df = ZFAC[d + 1],
    dd = ZPOW[d];
  const numer = 2n * Ln * Ln * (C * M) ** BigInt(d) * (M * I * dd + J * df);
  const denom = Ld * Ld * ZG[i] * ZG[j] * df * dd;
  return (numer + denom - 1n) / denom;
};
const PR = Array.from({ length: K }, () => [0n]);
function cum(k, m) {
  const R = PR[k];
  while (R.length <= m) {
    const n = R.length;
    R.push(R[n - 1] + U(k, n));
  }
  return R[m];
}
let trivial = 0,
  pass = 0,
  mx = [R(0)];
for (let k = 4; k < K; k++)
  for (let m = 1; 4 * m < 23 * (k - 2); m++)
    if (3 * (k - 1) <= 11 * m) {
      if (cmp(u(k, m), R(2n * 3n ** BigInt(m - 1))) >= 0n) {
        trivial++;
        continue;
      }
      let bmax = k <= 6 ? 1n : Emax(Math.floor((24 * k + 95) / 50));
      const low = 3n ** BigInt(m - 1) - 16n * bmax;
      const cap = low > 0n && (low + 16n * bmax) ** 75n < 3n * low ** 75n ? k - 2 : k - 1;

      let prod = 0n;
      for (let i = 1; i < k; i++)
        for (const j of [k - i, k + 1 - i])
          if (j >= 1 && j <= i) {
            if (k >= 24 && j >= 3) {
              prod += overlap(i, j, m);
              prodBeta++;
              continue;
            }
            for (let s = 1; s <= m; s++)
              for (const t of [m - s, m + 1 - s]) if (t >= 1 && t <= m) prod += U(i, s) * U(j, t);
          }
      const lmax = k <= 6 ? 1 : Math.floor((24 * k + 95) / 50),
        shellA = [0n, 0n, 0n];
      let count = 0n;
      const lowShell = Math.max(1, m - 4);
      for (let m1 = lowShell; m1 <= m; m1++) count += 17n;
      shellA[1] = shellA[2] = count;
      for (let p = 3; p <= cap; p++) {
        for (let m1 = lowShell; m1 <= m; m1++) count += cum(p, m1);
        shellA[p] = count;
      }
      let add = 0n;
      if (cap === k - 2) {
        for (let ell = 1; ell <= lmax; ell++) {
          const p = Math.min(cap, Math.ceil((24 * k + 2 - 50 * ell) / 24));
          if (p >= 1) add += Emax(ell) * shellA[p];
        }
      } else add = bmax * shellA[cap];
      const ubound = prod + 5n * add;
      ok(cmp(R(ubound), u(k, m)) < 0n, ["finite", k, m, String(ubound)]);
      const rr = D(R(ubound), u(k, m));
      if (cmp(rr, mx[0]) > 0n) mx = [rr, k, m];
      pass++;
    }
const beta = R(83, 500),
  [p, b] = beta;
ok((C * b) ** p < 3n ** b * p ** p, "density");
console.log({
  prodBeta,
  budgets: B.map(frac),
  base,
  all,
  trivial,
  pass,
  worst: [frac(mx[0]), ...mx.slice(1)],
  beta: [String(p), String(b)],
});

// Bracket the unique beta with beta log_3(C/beta) = 1.
const below = (p, b) => (C * b) ** p < 3n ** b * p ** p;
ok(below(16606n, 100000n) && (C * 100000n) ** 16607n > 3n ** 100000n * 16607n ** 16607n, "critical beta");
ok(trivial === 16237 && pass === 179 && prodBeta === 2056, "short-shell coverage");
ok(cmp(mx[0], R(976, 1000)) < 0n && mx[1] === 4 && mx[2] === 8, "worst short shell");
B.forEach((value, i) => ok(cmp(value, R(i === 12 ? 988 : 797, 1000)) < 0n, "long margin"));
