'use strict';
const assert=require('node:assert/strict');
const N=3n**200n-2n**200n;
for(const c of [2176n,6272n])for(const m of [2n,4n,8n]){
 const p=[...new Set([1n%m,3n%m])];
 const s=new Set();
 for(const x of p)for(const u of p)for(const v of p)for(const w of p)for(const y of p)for(const z of p)s.add((1n+c*x*(1n+u)*(1n+v)*(1n+w))*(1n+y*(1n+z))%m);
 assert.equal(s.has(N%m),m<8n);
 console.log(String(c),String(m),[...s].map(String).sort());
}
