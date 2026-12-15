# Dec15 S64 interval/CRT audit

Sources: 08261670a005d2148d926160dbcf7acbf27bd7d9 interval theorem; 4af91c20bed15799f2def8242d8c966f424b933f CRT caps; 98d95eeb4a2d6d3edb6d626f51e6993da3eb084c ancestor-cut firstStrict point formula (5+1)((9+3)+1)(4+7), budget 26, mod72, original grid cutoff E(26)/10=13122/10. This is a published concrete arithmetic control, not an unresolved placement. Prior S64 CRT replay only contains synthetic phase queries, and no serialized projection tables: rebuild 8 and 9 once, reuse for cap; horizon 26 rather than original full 300 (all accessed rows covered). Independent unpruned literal-one recurrence; exact equality over all 1944 joint entries. Positive child maxima suffice by monotonicity, zero sentinel empty. Counts not timings.

Natural cut profile (saved cost d, exact rational lambda), residue w retained. For fixed residue pair and total saved cost, cutoff is lambda_L lambda_R M_72(26-dL-dR,wL*wR mod72)<=13122/10. Lambda multiplication can be considered additive log but compare rational exactly. This is NOT the pinned two-coordinate fixed rectangular cap in general: envelope depends on combined cost and residue. In fact the six right profiles DO form a Pareto antichain for the natural dominance orientation (maximize saved cost, minimize lambda): sorted by increasing d=0,1,4,6,7,10, their lambda values are strictly increasing. Equivalently (-d,lambda) is an antichain under coordinatewise minimization. This alone is insufficient because the exact cutoff is not rectangular: M depends on the combined d and residue. Sorting by increasing d yields actual cutoff rows 000001 and 000001 in this control, an incidental one-interval support, with one distinct nonempty endpoint edge and rank 1 over every field; it does not prove a general endpoint rule. The residue-conditioned groups are singleton. Do not discard IDs by dominance. Sufficient restricted endpoint rule: group right by exact (d,w), sort by lambda ascending; for each left state the exact M is fixed and cutoff permits a prefix, found by exact binary search. This preserves all IDs including ties. No global rank or speed conclusion. In this chosen split all buckets singleton, so compression has no marginal benefit; this is a negative applicability/benefit control. Both CRT modes share same query setup. Projection setup charged separately, not asserted free unless already resident. No new exclusion, no 609/dyadic claim. No timings taken.

Results:
```json
{
  "B": 26,
  "cutoff": "13122/10",
  "tableChecks": 1944,
  "pa": {
    "pairs": 6465,
    "adds": 6465,
    "muls": 6465,
    "skips": 0
  },
  "pb": {
    "pairs": 7829,
    "adds": 7829,
    "muls": 7829,
    "skips": 0
  },
  "base": {
    "pairs": 94130,
    "adds": 94130,
    "muls": 94130,
    "skips": 0
  },
  "cap": {
    "pairs": 94130,
    "adds": 73848,
    "muls": 54054,
    "skips": 60358
  },
  "profiles": [
    {
      "id": "J0C0",
      "d": 0,
      "w": 71,
      "lambda": [
        "1",
        "1"
      ]
    },
    {
      "id": "J0C1",
      "d": 6,
      "w": 52,
      "lambda": [
        "11",
        "4"
      ]
    },
    {
      "id": "J1C0",
      "d": 1,
      "w": 60,
      "lambda": [
        "13",
        "12"
      ]
    },
    {
      "id": "J1C1",
      "d": 7,
      "w": 48,
      "lambda": [
        "143",
        "48"
      ]
    },
    {
      "id": "J2C0",
      "d": 4,
      "w": 27,
      "lambda": [
        "13",
        "9"
      ]
    },
    {
      "id": "J2C1",
      "d": 10,
      "w": 36,
      "lambda": [
        "143",
        "36"
      ]
    }
  ],
  "rows": [
    {
      "id": "A0J0C0",
      "d": 0,
      "residue": 66,
      "budget": 26,
      "M": "5610",
      "bound": [
        "5610",
        "1"
      ],
      "ok": false
    },
    {
      "id": "A0J0C1",
      "d": 6,
      "residue": 24,
      "budget": 20,
      "M": "960",
      "bound": [
        "10560",
        "4"
      ],
      "ok": false
    },
    {
      "id": "A0J1C0",
      "d": 1,
      "residue": 0,
      "budget": 25,
      "M": "7776",
      "bound": [
        "101088",
        "12"
      ],
      "ok": false
    },
    {
      "id": "A0J1C1",
      "d": 7,
      "residue": 0,
      "budget": 19,
      "M": "864",
      "bound": [
        "123552",
        "48"
      ],
      "ok": false
    },
    {
      "id": "A0J2C0",
      "d": 4,
      "residue": 18,
      "budget": 22,
      "M": "2106",
      "bound": [
        "27378",
        "9"
      ],
      "ok": false
    },
    {
      "id": "A0J2C1",
      "d": 10,
      "residue": 0,
      "budget": 16,
      "M": "288",
      "bound": [
        "41184",
        "36"
      ],
      "ok": true
    },
    {
      "id": "A1J0C0",
      "d": 1,
      "residue": 67,
      "budget": 25,
      "M": "3667",
      "bound": [
        "22002",
        "5"
      ],
      "ok": false
    },
    {
      "id": "A1J0C1",
      "d": 7,
      "residue": 44,
      "budget": 19,
      "M": "476",
      "bound": [
        "31416",
        "20"
      ],
      "ok": false
    },
    {
      "id": "A1J1C0",
      "d": 2,
      "residue": 12,
      "budget": 24,
      "M": "3900",
      "bound": [
        "304200",
        "60"
      ],
      "ok": false
    },
    {
      "id": "A1J1C1",
      "d": 8,
      "residue": 24,
      "budget": 18,
      "M": "456",
      "bound": [
        "391248",
        "240"
      ],
      "ok": false
    },
    {
      "id": "A1J2C0",
      "d": 5,
      "residue": 63,
      "budget": 21,
      "M": "1215",
      "bound": [
        "94770",
        "45"
      ],
      "ok": false
    },
    {
      "id": "A1J2C1",
      "d": 11,
      "residue": 36,
      "budget": 15,
      "M": "180",
      "bound": [
        "154440",
        "180"
      ],
      "ok": true
    }
  ],
  "hits": [
    "A0J2C1",
    "A1J2C1"
  ],
  "best": {
    "id": "A1J2C1",
    "n": "154440",
    "z": "180"
  },
  "groups": 6,
  "groupQueries": 12,
  "comparisons": 12,
  "nonempty": 2
}
```
Replay:
```js
function replay(){
const B=26,m=72,cutN=13122n,cutD=10n;
function table(m,pa=null,pb=null){let D=[Array(m).fill(0n)],pairs=0,adds=0,muls=0,skips=0;for(let t=1;t<=B;t++){let R=D[t-1].slice();if(t===1)R[1]=1n;let caps=pa?R.map((_,r)=>{let a=pa.D[t][r%8],b=pb.D[t][r%9];return a<b?a:b}):null;for(let a=1;a<=t-a;a++)for(let j=0;j<m;j++)if(D[a][j])for(let k=0;k<m;k++)if(D[t-a][k]){pairs++;let x=D[a][j],y=D[t-a][k],r=(j+k)%m,s=j*k%m;if(!caps||R[r]<caps[r]){adds++;if(x+y>R[r])R[r]=x+y}else skips++;if(!caps||R[s]<caps[s]){muls++;if(x*y>R[s])R[s]=x*y}else skips++}D.push(R)}return {D,pairs,adds,muls,skips}}
let pa=table(8),pb=table(9),base=table(72),cap=table(72,pa,pb);for(let t=0;t<=B;t++)for(let r=0;r<m;r++)if(base.D[t][r]!==cap.D[t][r])throw Error("table mismatch");
const A=[{id:"A0",d:0,w:6,n:1n,z:1n},{id:"A1",d:1,w:5,n:6n,z:5n}],C=[{id:"C0",d:0,w:11,n:1n,z:1n},{id:"C1",d:6,w:4,n:11n,z:4n}],J=[{id:"J0",d:0,w:13,n:1n,z:1n},{id:"J1",d:1,w:12,n:13n,z:12n},{id:"J2",d:4,w:9,n:13n,z:9n}];
const combine=(a,b)=>({id:a.id+b.id,d:a.d+b.d,w:a.w*b.w%m,n:a.n*b.n,z:a.z*b.z});
let L=A,R=J.flatMap(a=>C.map(b=>combine(a,b)));
let rows=[],hits=[],best=null;for(let l of L)for(let r of R){let x=combine(l,r),e=cap.D[B-x.d][x.w],n=x.n*e,z=x.z,ok=n*cutD<=cutN*z;rows.push({id:x.id,d:x.d,residue:x.w,budget:B-x.d,M:String(e),bound:[String(n),String(z)],ok});if(ok)hits.push(x.id);if(!best||n*best.z<best.n*z)best={id:x.id,n,z}}
let groups=new Map();for(let r of R){let key=r.d+","+r.w;if(!groups.has(key))groups.set(key,[]);groups.get(key).push(r)}let endpointHits=[],groupQueries=0,comparisons=0,nonempty=0;for(let l of L)for(let G of groups.values()){groupQueries++;G.sort((a,b)=>a.n*b.z<b.n*a.z?-1:a.n*b.z>b.n*a.z?1:0);let e=cap.D[B-l.d-G[0].d][l.w*G[0].w%m],lo=0,hi=G.length;while(lo<hi){let mid=(lo+hi)>>1,r=G[mid];comparisons++;if(l.n*r.n*e*cutD<=cutN*l.z*r.z)lo=mid+1;else hi=mid}if(lo)nonempty++;for(let r of G.slice(0,lo))endpointHits.push(l.id+r.id)}
if(hits.sort().join()!=endpointHits.sort().join())throw Error("IDs");
let profiles=R.map(r=>({id:r.id,d:r.d,w:r.w,lambda:[String(r.n),String(r.z)]}));const stats=({D,...x})=>x;return {B,cutoff:"13122/10",tableChecks:(B+1)*m,pa:stats(pa),pb:stats(pb),base:stats(base),cap:stats(cap),profiles,rows,hits,best:{id:best.id,n:String(best.n),z:String(best.z)},groups:groups.size,groupQueries,comparisons,nonempty}
}
console.log(JSON.stringify(replay(),null,2));
```
