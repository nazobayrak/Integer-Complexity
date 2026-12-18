"use strict";
const assert = require("node:assert/strict");
function* all(n, mn = 2) {
  if (n >= mn) yield [n];
  for (let d = mn; d * d <= n; d++) if (n % d === 0) for (const J of all(n / d, d)) yield [d, ...J];
}
function splits(n, J) {
  const ids = new Set();
  for (let s = 1; s < 1 << (J.length - 1); s++) {
    let d = 1;
    for (let i = 0; i < J.length; i++) if ((s >> i) & 1) d *= J[i];
    ids.add(Math.min(d, n / d));
  }
  return ids;
}
const data = {
  nMax: 4096,
  partitions: 0,
  strictCube: 0,
  strictPairs: 0,
  uniqueHead: 0,
  sameCube: 0,
  nonHeadAtEquality: 0,
};
for (let n = 4; n <= data.nMax; n++)
  for (const J of all(n))
    if (J.length >= 2) {
      data.partitions++;
      const S = splits(n, J),
        D = Math.max(...S),
        heads = J.filter((x) => x > D);
      let M = 1;
      for (const a of S) for (const b of S) if (n % (a * b) === 0) M = Math.max(M, a * b);
      if (n > D * M) {
        data.strictPairs++;
        data.uniqueHead++;
        assert.equal(heads.length, 1);
        assert.ok(S.has(n / heads[0]));
      }
      if (n > D ** 3) {
        data.strictCube++;
        assert.equal(heads.length, 1);
        assert.ok(n / heads[0] <= D);
      }
      if (n === D ** 3) {
        data.sameCube++;
        if (heads.length === 0) data.nonHeadAtEquality++;
      }
    }
for (let D = 2; D <= 64; D++) assert.equal(Math.max(...splits(D ** 3, [D, D, D])), D);
console.log(JSON.stringify(data, null, 2));
