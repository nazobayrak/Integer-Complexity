'use strict';
// Exact finite controls for rank-seven small-child regrouping.
// No almost-unit feasibility is inferred from these arbitrary forest fixtures.
const assert=(c,m)=>{if(!c)throw Error(m)};
const parts=(n,min=1)=>n===0?[[]]:Array.from({length:Math.max(0,n-min+1)},(_,j)=>j+min).flatMap(k=>parts(n-k,k).map(p=>[k,...p]));
const allowed=parts(8,2).filter(p=>p.length>=2);
assert(JSON.stringify(allowed.filter(p=>p[0]>=3))===JSON.stringify([[3,5],[4,4]]),'partitions');
function forest(n,par=[],fn){if(par.length===n){fn(par);return;}for(let j=-1;j<par.length;j++)forest(n,[...par,j],fn);}
let forests=0,nonanti=0,maxNonanti=0,groupings=0,rawPairs=0,gridChecks=0;
forest(6,[],par=>{
  forests++;
  const ideals=[];
  for(let m=0;m<64;m++)if(par.every((q,i)=>q<0||!(m>>i&1)||(m>>q&1)))ideals.push(m);
  if(par.some(q=>q>=0)){nonanti++;maxNonanti=Math.max(maxNonanti,ideals.length);assert(ideals.length<=48,'order ideal cap');}
  const roots=par.map((q,i)=>q<0?i:-1).filter(i=>i>=0);
  const root=par.map((q,i)=>{while(q>=0){i=q;q=par[i]}return i});
  const exp=m=>root.reduce((a,_,i)=>a+((m>>i&1)?1+(i%3):0),0);
  for(let g=1;g<(1<<roots.length)-1;g++){
    let S=0;for(let i=0;i<6;i++)if(g>>roots.indexOf(root[i])&1)S|=1<<i;
    let L=ideals.filter(m=>(m&~S)===0),R=ideals.filter(m=>(m&S)===0);
    let seen=new Set,counts=new Map,expected=new Map;
    for(const m of ideals)expected.set(exp(m),(expected.get(exp(m))||0)+1);
    for(let l of L)for(let r of R){assert(!(l&r),'disjoint');let m=l|r;assert(!seen.has(m),'bijection');seen.add(m);let e=exp(l)+exp(r);assert(e===exp(m),'exponent');counts.set(e,(counts.get(e)||0)+1);rawPairs++;}
    assert(seen.size===ideals.length&&ideals.every(m=>seen.has(m)),'ideal preservation');assert([...expected].every(([e,c])=>counts.get(e)===c)&&counts.size===expected.size,'fiber preservation');
    // Scaled positive coefficient grids: primitive constant, 3-divisible others.
    // Distinct denominator depths are not required for the grouping operation.
    const h=BigInt(2+g%3),k=BigInt(2+roots.length%3);
    const F=new Map([[0,2n]]),G=new Map([[0,1n]]);
    for(const m of L.slice(1)){let e=exp(m);F.set(e,(F.get(e)||0n)+3n);}
    for(const m of R.slice(1)){let e=exp(m);G.set(e,(G.get(e)||0n)+3n);}
    F.set(Math.max(...F.keys()),3n**h);G.set(Math.max(...G.keys()),3n**k);
    const H=new Map;for(const [x,a] of F)for(const [y,b] of G)H.set(x+y,(H.get(x+y)||0n)+a*b);
    assert(H.get(0)%3n!==0n,'reduced constant');for(const [e,c] of H)if(e)assert(c%3n===0n,'positive grid');
    assert(H.get(Math.max(...H.keys()))===3n**(h+k),'monic product');gridChecks+=H.size;
    groupings++;
  }
});
assert(forests===720&&nonanti===719&&maxNonanti===48,'forest census');
const result={partitions:allowed,remaining:allowed.filter(p=>p[0]>=3),forests,nonanti,maxNonanti,groupings,rawPairs,gridChecks};
if(typeof module!=='undefined')console.log(JSON.stringify(result));
