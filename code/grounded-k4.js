// Full-system grounded K4 certificates. See shared-circuits/grounded-k4.md.
const assert = require("node:assert/strict");
const E = [];
for (let u = 0; u < 4; u++)
  for (let v = u + 1; v < 4; v++) {
    let [a, b] = [0, 1, 2, 3].filter((x) => x !== u && x !== v);
    let p = [u, v, a, b],
      i = 0;
    for (let j = 0; j < 4; j++) for (let k = j + 1; k < 4; k++) i += p[j] > p[k];
    if (i % 2) [a, b] = [b, a];
    E.push({ u, v, a, b });
  }
// Spanning trees use the complementary ports (a,b), not the path endpoints.
const T = [];
for (let i = 0; i < 6; i++)
  for (let j = i + 1; j < 6; j++)
    for (let k = j + 1; k < 6; k++) {
      const U = new Set([0]);
      for (let z = 0; z < 4; z++)
        for (const l of [i, j, k]) {
          let { a: u, b: v } = E[l];
          if (U.has(u) || U.has(v)) U.add(u).add(v);
        }
      if (U.size === 4) T.push([i, j, k]);
    }
const parity = (a, g, n, s) => {
  let p = E.map(({ a: x, b: y }, i) => {
    let z = ((s >> x) ^ (s >> y)) & 1;
    return (((n + a[i] + (i === g)) & 1) * (1 ^ z)) ^ (i === g ? z : 0);
  });
  return (p[0] ^ p[1] ^ p[3]) + (p[0] ^ p[2] ^ p[4]) + (p[1] ^ p[2] ^ p[5]) === 0;
};

const cyc = [
  [1, -1, 0, 1, 0, 0],
  [1, 0, -1, 0, 1, 0],
  [0, 1, -1, 0, 0, 1],
];
const det = (M) =>
  M[0][0] * (M[1][1] * M[2][2] - M[1][2] * M[2][1]) -
  M[0][1] * (M[1][0] * M[2][2] - M[1][2] * M[2][0]) +
  M[0][2] * (M[1][0] * M[2][1] - M[1][1] * M[2][0]);
const matrix = (n, A) =>
  cyc.map((c) =>
    [0, 1, 2].map((j) => c.reduce((z, x, i) => z + x * (n + A[i]) * ((E[i].a === j) - (E[i].b === j)), 0)),
  );
function build(n, A, g) {
  const W = matrix(n, A),
    dd = det(W),
    f = det(matrix(2, A)) > 0 ? 1 : -1,
    D = f * dd;
  const H = [
    ...[0, 1, 2].map((j) => f * det(W.map((r, i) => r.map((x, k) => (k === j ? -cyc[i][g] : x))))),
    0,
  ];
  const es = E.map((e, i) => ({ ...e, m: n + A[i] + (i === g), d: H[e.a] - H[e.b] }));
  const diff = es.map((e, i) => (n + A[i]) * e.d + (i === g ? D : 0));
  const P = [0, diff[0], diff[1], diff[2]];
  let off = P[es[g].u] + H[es[g].a];
  for (let i = 0; i < 4; i++) P[i] -= off;
  if (es.some((e, i) => P[e.v] - P[e.u] !== diff[i])) throw Error("cycle");
  return { H, D, E: es, P };
}
function lines(n, A, g) {
  const { H, D, E: es, P } = build(n, A, g);
  const ret = [];
  for (let u = 0; u < 4; u++)
    for (let i = 0; i < 4; i++)
      if (!es.some((e) => e.v === u && e.b === i)) ret.push([P[u] + H[i], 0, 0, 0, "c" + u + i]);
  ret.push([D, 0, 0, 0, "target_L"]);
  for (const [k, e] of es.entries())
    for (let i = 0; i < 4; i++)
      if (i !== e.b)
        ret.push([
          P[e.u] + H[i] + (k === g ? D - e.d : 0),
          e.d,
          k === g ? 2 : 1,
          e.m - 1,
          `${e.u}${e.v}:${i}`,
        ]);
  return ret;
}
const minors = (n, A) => {
  let w = matrix(n, A),
    v = [];
  for (let i = 0; i < 3; i++)
    for (let j = 0; j < 3; j++) {
      let [a, b] = w.filter((_, k) => k !== i).map((r) => r.filter((_, k) => k !== j));
      v.push(a[0] * b[1] - a[1] * b[0]);
    }
  return v;
};

// effective offsets, ground path, sign mask, first n, stride, count,
// linear and constant determinant coefficients, carry certificate
const families = [
  [[-1, 0, 0, 1, 1, -1], 1, 4, 2, 2, 100, -5, 1, [17, 76625, 187, 36.625]],
  [[-1, 0, 0, 0, 1, 0], 1, 5, 3, 2, 100, -3, 0, [14, 41913, 387, 35.5]],
  [[-1, 0, 1, 1, 0, 0], 1, 1, 2, 1, 99, -2, -1, [13, 39957, 341, 36.75]],
  [[0, 0, 0, 0, 1, 1], 0, 3, 1, 2, 100, 3, 0, [20, 101697, 467, 51]],
  [[0, 0, 1, 1, 0, 1], 1, 4, 1, 1, 100, 10, 1, [37, 133761, 248, 53.875]],
  [[0, 1, 1, 1, 2, 0], 0, 1, 1, 1, 160, 30, 7, [124, 1437705, 502, 82.5]],
];
const sum = (a) => a.reduce((x, y) => x + y, 0);
function checkFamily([A, g, mask, start, stride, count, B, C, expected]) {
  const S = sum(A);
  const sign = [0, 1, 2, 3].map((i) => (mask >> i) & 1);
  // Four samples determine the cubic determinant and quadratic minor identities.
  for (let n = 0; n <= 3; n++) {
    assert.equal(det(matrix(n, A)), 16 * n ** 3 + 8 * S * n * n + B * n + C);
    const m = [null, ...minors(n, A)];
    switch (S) {
      case 0:
        assert.equal(B === -3 ? -m[6] - m[8] : -2 * m[3] + m[7] + m[8], 1);
        break;
      case 1:
        assert.equal(-2 * m[5] - 3 * m[9], 1);
        break;
      case 2:
        assert.equal(m[9], n);
        assert.equal(m[1], 8 * n * n + 6 * n + 1);
        break;
      case 3:
        assert.equal(2 * m[5] + m[9], 1);
        break;
      case 5:
        assert.equal(2 * m[9] - m[5], 1);
        break;
    }
  }
  assert(parity(A, g, start, mask) && parity(A, g, start + stride, mask));
  const scale = S === 1 || S === 3 ? 1 : 2;
  // Solve each track coincidence by two base-n carries and affine equations.
  const ns = [0, 1, 2, 3].map((n) => lines(n, A, g));
  const fit = (f) => {
    const [a, b, c, d] = f,
      A = (d - 3 * c + 3 * b - a) / 6,
      B = (c - 2 * b + a - 6 * A) / 2;
    const ans = [a, b - a - A - B, B, A];
    assert(ans.every(Number.isInteger));
    return ans;
  };

  // Pairwise shift differences have constant nonzero sign on the tail.
  // Expand the quadratic in n-2, checking the signs coefficientwise.
  for (let i = 0; i < 4; i++)
    for (let j = 0; j < i; j++) {
      const [a, b, c] = fit(
        [2, 3, 4, 5].map((n) => {
          const { H } = build(n, A, g);
          return H[i] - H[j];
        }),
      );
      assert(a !== 0 && a * b >= 0 && a * c >= 0);
    }
  const tr = ns[0].map((_, i) => ({
    P: fit(ns.map((r) => r[i][0])),
    S: fit(ns.map((r) => r[i][1])).slice(0, 3),
    l: ns[0][i][2],
    u: ns[0][i][3],
    rate: ns[1][i][3] - ns[0][i][3],
    name: ns[0][i][4],
  }));
  const det2 = (a, b, c, d) => a * d - b * c;
  const abs = Math.abs;
  let threshold = 4,
    cases = 0,
    consistent = 0,
    bounds = 0;
  function roots(a, b) {
    if (a === 0) return b === 0;
    threshold = Math.max(threshold, Math.floor(abs(b / a)) + 1);
    return false;
  }
  function robust(lin) {
    const [a, b] = lin;
    if (a > 0) {
      threshold = Math.max(threshold, Math.floor(abs(b / a)) + 1);
      return true;
    }
    return a === 0 && b > 0;
  }
  function check(U, V) {
    let [i, j] = [U.S, V.S.map((x) => -x)],
      P = U.P.map((x, k) => x - V.P[k]);
    let lim = [
      [U.rate, U.l, U.u],
      [V.rate, V.l, V.u],
    ];
    if (i.every((x, k) => x === -j[k]) && i.some(Boolean)) {
      j = [0, 0, 0];
      lim = [
        [1, U.l - V.u, U.u - V.l, -1],
        [0, 0, 0],
      ]; /* all nonconstant lines have rate one */
    }
    if (i.every((x) => x === 0)) {
      [i, j] = [j, i];
      lim.reverse();
    }
    const r1 = Array.from({ length: 3 }, (_, k) => k).find((k) => i[k] !== 0);
    if (r1 === undefined) {
      let m = P.findLastIndex(Boolean);
      if (m < 0) {
        assert.fail("coincident points");
      }
      if (m) threshold = Math.max(threshold, 1 + P.slice(0, m).reduce((a, b) => a + abs(b), 0));
      return;
    }
    const r2 = Array.from({ length: 3 }, (_, k) => k).find((k) => det2(i[r1], j[r1], i[k], j[k]) !== 0);
    const max0 = scale * (abs(i[0]) + abs(j[0])) + abs(P[0]) + 1;
    const max1 = scale * (abs(i[1]) + abs(j[1])) + abs(P[1]) + max0 + 1;
    for (let c0 = -max0; c0 <= max0; c0++)
      for (let c1 = -max1; c1 <= max1; c1++) {
        cases++;
        const A = [c0, c1, -P[3]],
          B = [-P[0], -P[1] - c0, -P[2] - c1];
        let X, Y, dd;
        if (r2 === undefined) {
          assert(j.every((x) => x === 0));
          dd = i[r1];
          X = [A[r1], B[r1]];
          Y = [0, 0];
        } else {
          dd = det2(i[r1], j[r1], i[r2], j[r2]);
          X = [det2(A[r1], j[r1], A[r2], j[r2]), det2(B[r1], j[r1], B[r2], j[r2])];
          Y = [det2(i[r1], A[r1], i[r2], A[r2]), det2(i[r1], B[r1], i[r2], B[r2])];
        }
        if (dd < 0) {
          dd = -dd;
          X = X.map((x) => -x);
          Y = Y.map((x) => -x);
        }
        let works = true;
        for (let k = 0; k < 3; k++)
          if (!roots(i[k] * X[0] + j[k] * Y[0] - dd * A[k], i[k] * X[1] + j[k] * Y[1] - dd * B[k])) {
            works = false;
            break;
          }
        if (!works) continue;
        consistent++;
        let bound = false;
        for (let r = 0; r < 2; r++) {
          const Z = r === 0 ? X : Y,
            [s, lo, up, ls = 0] = lim[r];
          if (robust([dd * ls - Z[0], dd * lo - Z[1]]) || robust([Z[0] - dd * s, Z[1] - dd * up]))
            bound = true;
        }
        if (bound) {
          bounds++;
          continue;
        }

        assert.fail("unresolved track pair " + U.name + " " + V.name);
      }
  }
  for (let a = 0; a < tr.length; a++) for (let b = a + 1; b < tr.length; b++) check(tr[a], tr[b]);
  assert.equal(tr.length, 29);
  for (const t of tr) assert(t.rate <= 1 && t.u <= scale - 1);
  const envelope = Math.max(
    ...tr.map(
      (o) =>
        o.P.reduce((v, c, k) => v + Math.abs(c) / 2 ** (3 - k), 0) +
        ((scale + 1) / 2) * o.S.reduce((v, c, k) => v + Math.abs(c) / 2 ** (2 - k), 0),
    ),
  );
  assert.deepEqual([threshold, cases, consistent, envelope], expected);
  assert.equal(bounds, consistent);
  assert(start + stride * count >= threshold);
  // Independently enumerate the actual modular occurrences throughout the prefix.
  const ok = (b) => {
    if (!b) throw Error("finite check");
  };
  function witness(n) {
    const { H, D, E, P } = build(n, A, g);
    let d = BigInt(D),
      L = 1000n * d + 1n,
      r = 10000n * d * L + 1n;
    let inv = (1n - r) / d;
    const md = (x) => ((x % r) + r) % r;
    const residue = (p) => md(L * BigInt(p) * inv);
    const ground = "g";
    const V = new Map([[ground, [0, 1]]]);
    for (let i = 0; i < 4; i++) V.set("c" + i, [P[i], null]);
    let edges = [];
    for (const e of E) {
      let names = ["c" + e.u];
      const special = e === E[g];
      for (let j = 1; j < e.m; j++) {
        const name = special && j === 1 ? ground : e.u + ":" + e.v + ":" + j;
        names.push(name);
        if (name !== ground) V.set(name, [P[e.u] + j * e.d + (special ? D - e.d : 0), null]);
      }
      names.push("c" + e.v);
      for (let j = 1; j < names.length; j++) edges.push([names[j - 1], names[j], e.a, e.b]);
    }
    const adj = new Map([...V.keys()].map((k) => [k, []]));
    for (const [u, v, a, b] of edges) {
      const parity = 1 ^ (u === ground ? 0 : sign[a]) ^ (v === ground ? 0 : sign[b]);
      adj.get(u).push([v, parity]);
      adj.get(v).push([u, parity]);
    }
    let todo = [ground];
    for (const u of todo)
      for (const [v, parity] of adj.get(u)) {
        const w = V.get(u)[1] ^ parity;
        if (V.get(v)[1] === null) {
          V.get(v)[1] = w;
          todo.push(v);
        } else ok(V.get(v)[1] === w);
      }
    const point = (v, i) => residue(V.get(v)[0] + H[i]);
    const t0 = "T0",
      t1 = "T1";
    const clusters = new Map([
      [0n, [[t0, 1]]],
      [L, [[t1, 1]]],
    ]);
    for (const [v, [p, s]] of V)
      if (v !== ground)
        for (let i = 0; i < 4; i++) {
          const o = point(v, i);
          clusters.set(o, [...(clusters.get(o) ?? []), [v + "/" + i, s ^ sign[i]]]);
        }
    const wanted = new Map();
    for (const [u, v, a, b] of edges) {
      const x = u === ground ? L : point(u, a),
        y = v === ground ? 0n : point(v, b);
      ok(x === y && !wanted.has(x));
      wanted.set(x, new Set([u === ground ? t1 : u + "/" + a, v === ground ? t0 : v + "/" + b]));
    }
    for (const [o, rows] of clusters) {
      const w = wanted.get(o);
      if (w) ok(rows.length === 2 && rows[0][1] !== rows[1][1] && rows.every((x) => w.has(x[0])));
      else ok(rows.length === 1 && rows[0][0] !== t0 && rows[0][0] !== t1);
    }
    const sorted = [...clusters.keys()].sort((a, b) => (a < b ? -1 : a > b ? 1 : 0));
    let gap = r - sorted.at(-1) + sorted[0];
    for (let k = 1; k < sorted.length; k++)
      if (sorted[k] - sorted[k - 1] < gap) gap = sorted[k] - sorted[k - 1];
    ok(gap === L && clusters.size === 18 * n + 3 * S - 7 && wanted.size === 6 * n + S + 1);
    return [n, clusters.size, D];
  }
  for (let i = 0; i < count; i++) witness(start + i * stride);
  console.log({ S, start, stride, count, threshold, cases, consistent, envelope });
}
families.forEach(checkFamily);
function isGround(id, g) {
  return id.startsWith(E[g].u + "" + E[g].v + ":") || id.startsWith("target");
}
function witnessCollision(A, g, n0) {
  const S = lines(n0, A, g).filter((x) => !isGround(x[4], g));
  const V = new Map();
  let col = [];
  for (const [p, s, l, h, name] of S)
    for (let j = l; j <= Math.min(h, l + 2); j++) {
      const v = p + s * j;
      if (!V.has(v)) V.set(v, []);
      for (const [other, k] of V.get(v)) col.push([name, j, other, k]);
      V.get(v).push([name, j]);
    }
  return col;
}
function persistent(A, g, [id, j, other, k]) {
  return [4, 5, 6, 7].every((n) => {
    const a = lines(n, A, g).find((x) => x[4] === id),
      b = lines(n, A, g).find((x) => x[4] === other);
    return (
      a && b && a[0] + a[1] * j === b[0] + b[1] * k && a[2] <= j && j <= a[3] && b[2] <= k && k <= b[3]
    );
  });
}

// Enumerate the smaller boxes proved by the variance bound. Set --legacy
// to cross-check the original larger boxes with the same polynomial tests.
function checkBox([S, low, high, oldLow, oldHigh, oldCount, count, B0, C0, first, exceptions]) {
  const legacy = process.argv.includes("--legacy");
  if (legacy) {
    low = oldLow;
    high = oldHigh;
  }
  let total = 0,
    exceptional = 0,
    candidates = 0,
    grounds = 0;
  function visit(A, r) {
    if (A.length < 6) {
      const left = 5 - A.length;
      for (let z = low; z <= high; z++)
        if (low * left <= r - z && r - z <= high * left) visit([...A, z], r - z);
      return;
    }
    assert.equal(r, 0);
    total++;
    let B = 0,
      C = 0;
    for (const [i, j, k] of T) {
      B += A[i] * A[j] + A[i] * A[k] + A[j] * A[k];
      C += A[i] * A[j] * A[k];
    }
    assert(det(matrix(0, A)) === C);
    assert(det(matrix(1, A)) === 16 + 8 * S + B + C);
    if (B > B0 || first * (B - B0) + C - C0 > 0) {
      exceptional++;
      if (S === 0) assert(A.every((x) => x === 0));
      else if (S === 1 || S === 5) assert(A.every((x) => x === 1 || x === 0));
      else if (S === 2) {
        assert.equal(B, 4);
        assert.equal(C, 0);
        assert(A.every((x) => x === 0 || x === 1) && A.every((x, i) => x === A[5 - i]));
        assert(minors(-0.5, A).every((x) => x === 0));
      } else assert.fail("unexpected determinant exception");
      return;
    }
    if (S !== 0 || (B <= -5 && 2 * (B + 5) + C - 1 <= 0)) return;
    candidates++;
    for (let g = 0; g < 6; g++) {
      if (![...Array(16).keys()].some((s) => parity(A, g, 0, s))) continue;
      grounds++;
      assert(witnessCollision(A, g, 4).some((c) => persistent(A, g, c)));
      if (A.every((x) => 2 + x > 0)) assert(witnessCollision(A, g, 2).length);
    }
  }
  visit([], S);
  assert.equal(total, legacy ? oldCount : count);
  assert.equal(exceptional, exceptions);
  if (S === 0) assert.deepEqual([candidates, grounds], [36, 96]);
  console.log({ S, total, exceptional, candidates, grounds });
}
assert.equal(T.length, 16);
[
  [0, -3, 3, -5, 5, 88913, 9331, -3, 0, 2, 1],
  [1, -3, 3, -5, 5, 88242, 9156, -2, -1, 2, 6],
  [2, -2, 2, -3, 4, 17892, 1506, 3, 0, 1, 3],
  [3, -1, 2, -2, 3, 4332, 580, 10, 1, 1, 0],
  [5, -2, 3, -3, 5, 32292, 3906, 30, 7, 1, 6],
].forEach(checkBox);
