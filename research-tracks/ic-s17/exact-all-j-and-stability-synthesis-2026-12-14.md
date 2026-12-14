# Exact ternary extraction costs for all j≥2

Swarm synthesis, 2026-12-14 UTC. For Q_j=11+32·3^(j−1), N_j=3 Q_j, **for every j≥2**,

    C(Q_j) = 3j+10 if j≠4, and C(Q_4)=21;
    C(3^r N_j) = 3(r+j)+12 for every r≥0;
    C_st(Q_j)=3j+9.

Thus j=4 is the only exception to nonextractability of 3 in N_j. Q_4=875 is itself stable; all other Q_j first stabilize after one multiplication by 3. The ordinary finite prefix is from [IC-S17](https://github.com/nazobayrak/Integer-Complexity/blob/a432527ef57e0768da33f6c7cb9e3ad599bea6ad/research-tracks/ic-s17/finite-quotient-prefix.md) and independently replayed below. The [pinned charged-addition theorem](https://github.com/nazobayrak/Integer-Complexity/blob/cb77168eb93d4d2442667f2d5b7615eb1c731605/dyadic-theory/arithmetic-structure-and-proofs-effective-ternary-family-2026-12-14.md) covers j≥26 for the quotient and j≥8 for uniform stability. This note fills the remaining uniform-stability prefix j=2,…,7, without a cutoff on r.

If a saving for 3^r N_j existed, defect would be below 1.54. Use the same traversal with threshold 24: zero or one large addition, the latter necessarily with child 1; all terminals have size ≤27 and strip pure ternary factors efficiently. The nonternary terminal products have defect sum below 1.54 (zero case) or .66 (one case), and each region separately meets the indicated bound. Enumerate the permitted terminal products with their least witnessed profile cost using the exact rule n^300>3^(100c−h) for defect <h/100 (an exponent <0 makes the test automatic). Keeping cheaper witnessed products enlarges the safe allowance; discarding literal-one cost from an empty multiplier is also safe. The finiteness follows from the pinned terminal size/defect bound and the exact terminal atom computation. The two profile catalogues have sizes 57 and 8.

For zero large sums the prime-to-three product must be Q_j, with profile cost at most 3j+8, obtained from the saving budget 3(r+j)+11 by removing 3(r+1) ones for the external ternary power. For one sum write 3^r N_j=3^e D(E3^u+1), with D,E nonternary terminal products, each coprime to 3. If u>0 then v3(E3^u+1)=0, so Q_j=D(E3^u+1), and the profile cost C_D+C_E+3u+1 must be at most 3j+8. Recover u and E by stripping Q_j/D−1. If u=0 then v=v3(E+1) may be positive; one instead checks Q_j=D(E+1)/3^v and C_D+C_E+1−3v≤3j+8. This covers any r uniformly: e=r+1−v if the equality holds, and relaxing e≥0 cannot omit a saving. In each shape impose inner child ≥24 as required. None of the six targets admits a budget-compatible profile.

The replay below also independently inverts the quotient prefix using the benign overcover of region defects separately, and omitting the outer-child lower bound in the nested case only. The exception at j=4 has two constructive cost-21 hits (including 875=5³·7). There is no saving below 21 in the complete overcover; the standard read-once expression gives 3j+10 elsewhere. No inference is made about any other affine family. No Drive or shared-index edits.

~~~js
const C=[0,1];for(let n=2;n<=27;n++){let k=n;for(let i=1;i*2<=n;i++)k=Math.min(k,C[i]+C[n-i]);for(let i=2;i*i<=n;i++)if(n%i===0)k=Math.min(k,C[i]+C[n/i]);C.push(k);}
const below=(v,c,h)=>100*c-h<0||v**300n>3n**BigInt(100*c-h);
function prof(h){const p=new Map([[1n,0]]),q=[1n];while(q.length){const v=q.pop(),cost=p.get(v);for(let a=2;a<=27;a++)if(a%3){const z=v*BigInt(a),c=cost+C[a];if(c<(p.get(z)??Infinity)&&below(z,c,h)){p.set(z,c);q.push(z);}}}return p;}
function strip(x){let e=0;while(x%3n===0n){x/=3n;e++;}return[x,e];}
const stable=[prof(154),prof(66)];let fs=[];
for(let j=2;j<=7;j++){
 const q=11n+32n*3n**BigInt(j-1),B=3*j+8,hits=[];
 if((stable[0].get(q)??Infinity)<=B)hits.push(['zero',Number(q),stable[0].get(q)]);
 for(const [d,cd] of stable[1])if(q%d===0n){
  const z=q/d;
  for(const [x,cx] of stable[1]){
   if(x>=24n){const [v,e]=strip(x+1n);if(z===v&&cd+cx+1-3*e<=B)hits.push(['one-u0',Number(d),Number(x),e]);}
   if(z-1n<24n)continue;
   const [v,u]=strip(z-1n);if(u>0&&x===v&&cd+cx+3*u+1<=B)hits.push(['one-u+',Number(d),Number(x),u]);
  }
 }
 fs.push([j,Number(q),hits]);
}
console.log({profile:stable.map(p=>p.size),checked:fs});
const P=new Map([254,166,77,78].map(h=>[h,prof(h)]));
let exception=[];
for(let j=2;j<=25;j++){
 const q=11n+32n*3n**BigInt(j-1),B=3*j+9;let best=Infinity,hits=0;
 const rec=c=>{if(c<=B){best=Math.min(best,c);hits++;}};
 const p0=P.get(254);if(p0.has(q))rec(p0.get(q));
 for(const [b,h] of [[1n,166],[2n,77]]){
  const p=P.get(h);
  for(const [d,cd] of p)if(q%d===0n&&q/d-b>=24n){
   const [m,u]=strip(q/d-b);if(p.has(m))rec(cd+p.get(m)+3*u+Number(b));
  }
 }
 const p=P.get(78);
 for(const [d,cd] of p)if(q%d===0n){
  const z=q/d;
  for(const [e,ce] of p)for(let a=e,u=0;a<z;a*=3n,u++){
   if(a<24n)continue;
   for(const nest of [false,true]){
    const zz=nest?z-1n:z;
    if(zz%(a+1n)!==0n)continue;
    const b=zz/(a+1n)-(nest?0n:1n);
    if(b<=0n||(!nest&&b<24n))continue;
    const [m,v]=strip(b);
    if(p.has(m))rec(cd+ce+p.get(m)+3*(u+v)+2);
   }
  }
 }
 if(hits)exception.push([j,best,hits]);
}
if(fs.some(r=>r[2].length)||JSON.stringify(exception)!=='[[4,21,2]]')throw Error('finite-prefix mismatch');
console.log({quotientProfile:[...P.values()].map(x=>x.size),exception,range:[2,25]});
~~~
