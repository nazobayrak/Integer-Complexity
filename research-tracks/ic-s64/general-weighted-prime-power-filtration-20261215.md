# General weighted prime-power filtration

Fixed finite alphabet of integer labels with nonnegative integer weights; binary +,* with fixed nonnegative integer costs alpha,beta; unrestricted leaf reuse, no sharing or shape restrictions. D_q(r) is min weight of a tree evaluating to r mod p^q, infinity if absent. Context substitution preserves full congruence and weakly lowers additive cost, so one cheapest representative per full residue suffices for minimum-cost objective. Initialize infinity, seed leaves, relax sums/products with child costs plus operation toll; stop at fixed point. Finite states and nonnegative integer costs ensure finitely many strict decreases after first finite discovery. Every finite update has a witness; structural induction at closure proves no tree cheaper than table. Zero weights allowed. This does not preserve all witnesses, exact values, bounded height, leaf inventories, or independent operation-count resources unless encoded in state. 

Projection identity D_q(r)=min_{j=0..p-1} D_{q+1}(r+j p^q). Thus projection is exact for lower-level cost, not inverse lifting. For truncated valuation cost, min over residues divisible by p^k gives cost of v_p>=k; exact valuation k<q uses residues divisible by p^k but not p^{k+1}. Zero residue only says v_p>=q (including zero). At addition, unequal valuations give min, equal valuations need normalized unit cancellation; at multiplication valuations add truncated at q. For unit residues u, multiplicative order mod p^q determines power orbit, but power tree cost depends on grammar and operation costs; order alone does not determine addition or lifting.

Counterexample: p=3, alphabets A={(2,1),(5,4)} and B={(2,1),(8,4)}, addition cost 2, multiplication cost 1. Same weighted projected alphabet mod3, same entire D_1, distinct D_2. Even a single alphabet can lose useful lift information by choosing one cheapest mod3 representative. Replay below compares exact closure to independent cost-layer reachability through 30, both alphabets mod3,9,27. No literal-one complexity, special targets, timing or external theory claims.

Results:
```json
{
  "A": [
    [
      2,
      1
    ],
    [
      5,
      4
    ]
  ],
  "B": [
    [
      2,
      1
    ],
    [
      8,
      4
    ]
  ],
  "p": 3,
  "add": 2,
  "mul": 1,
  "lowA": {
    "d": [
      6,
      3,
      1
    ],
    "ids": [
      "((2*2)+2)",
      "(2*2)",
      "2"
    ],
    "rounds": 3
  },
  "lowB": {
    "d": [
      6,
      3,
      1
    ],
    "ids": [
      "((2*2)+2)",
      "(2*2)",
      "2"
    ],
    "rounds": 3
  },
  "highA": {
    "d": [
      9,
      6,
      1,
      8,
      3,
      4,
      6,
      7,
      5
    ],
    "ids": [
      "((2*2)+5)",
      "(2*5)",
      "2",
      "(2*(2+(2*2)))",
      "(2*2)",
      "5",
      "(2+(2*2))",
      "(2+5)",
      "(2*(2*2))"
    ],
    "rounds": 2
  },
  "highB": {
    "d": [
      9,
      7,
      1,
      8,
      3,
      8,
      6,
      6,
      4
    ],
    "ids": [
      "((2*8)+2)",
      "(2+8)",
      "2",
      "(2*(2+(2*2)))",
      "(2*2)",
      "((2*2)*8)",
      "(2+(2*2))",
      "(2*8)",
      "8"
    ],
    "rounds": 2
  },
  "checks": 6,
  "oracleChecks": 78,
  "oracleHorizon": 30
}
```
Replay (Node):
```js
function replay(){
const solve=(A,m,add,mul)=>{let d=Array(m).fill(Infinity),ids=Array(m).fill(null),rounds=0;for(let [a,w] of A){let r=(a%m+m)%m;if(w<d[r]){d[r]=w;ids[r]=String(a)}}let change=true;while(change){change=false;rounds++;for(let i=0;i<m;i++)for(let j=0;j<m;j++)if(Number.isFinite(d[i]+d[j]))for(let [r,c,op] of [[(i+j)%m,add,"+"],[i*j%m,mul,"*"]]){let w=d[i]+d[j]+c;if(w<d[r]){d[r]=w;ids[r]="("+ids[i]+op+ids[j]+")";change=true}}}return {d,ids,rounds}};
const A=[[2,1],[5,4]],B=[[2,1],[8,4]],p=3,add=2,mul=1;
const a=solve(A,3,add,mul),b=solve(B,3,add,mul),x=solve(A,9,add,mul),y=solve(B,9,add,mul);
let checks=0;for(let k=0;k<2;k++){let low=[a,b][k],hi=[x,y][k];for(let r=0;r<3;r++){if(low.d[r]!==Math.min(...hi.d.filter((_,j)=>j%3===r)))throw Error("projection");checks++}}
if(a.d.join()!=b.d.join()||x.d.join()===y.d.join())throw Error("counterexample");
function oracle(A,m,H){let rows=Array.from({length:H+1},()=>new Set());for(let [v,w] of A)if(w<=H)rows[w].add((v%m+m)%m);for(let t=0;t<=H;t++)for(let [c,op] of [[add,(a,b)=>a+b],[mul,(a,b)=>a*b]])for(let i=0;i<=t-c;i++)for(let a of rows[i])for(let b of rows[t-c-i])rows[t].add(op(a,b)%m);return Array.from({length:m},(_,r)=>rows.findIndex(s=>s.has(r)))}
let oracleChecks=0;for(let alphabet of [A,B])for(let m of [3,9,27]){let d=solve(alphabet,m,add,mul).d,o=oracle(alphabet,m,30);for(let r=0;r<m;r++){if(o[r]!== (d[r]<=30?d[r]:-1))throw Error("oracle");oracleChecks++}}
return {A,B,p,add,mul,lowA:a,lowB:b,highA:x,highB:y,checks,oracleChecks,oracleHorizon:30}}
console.log(JSON.stringify(replay(),null,2));
```
