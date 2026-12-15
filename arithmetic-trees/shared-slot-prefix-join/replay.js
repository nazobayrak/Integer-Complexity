// Node 18+; exact BigInt values. Deterministic counters on stdout.
const replay = function replay(){
const pow=e=>3n**BigInt(e);
const mod=(x,n)=>((x%n)+n)%n;
const slot=i=>({i}), con=c=>({c:BigInt(c)}), gate=(o,l,r)=>({o,l,r});
const P=(l,r)=>gate("*",l,r), A=(l,r)=>gate("+",l,r);
const [s,x,y,u,v]=[0,1,2,3,4].map(slot);
function evaluate(t,e){if(t.c!==undefined)return t.c;if(t.i!==undefined)return pow(e[t.i]);const a=evaluate(t.l,e),b=evaluate(t.r,e);return t.o==="+"?a+b:a*b;}
function expand(t){if(t.c!==undefined)return [[t.c,[0,0,0,0,0]]];if(t.i!==undefined)return [[1n,[0,1,2,3,4].map(i=>+(i===t.i))]];const l=expand(t.l),r=expand(t.r);return t.o==="+"?[...l,...r]:l.flatMap(([c,e])=>r.map(([d,f])=>[c*d,e.map((z,i)=>z+f[i])]));}
function digit3(x){let d=0;for(;x;x/=3n)d+=Number(x%3n);return d;}
function carry(terms,e,h,t){let low=0n,mass=0;for(const [c,a] of terms){const z=a.reduce((sum,x,i)=>sum+x*e[i],0);if(z<h)low+=c*pow(z);else mass+=digit3(c);}
const m=pow(h),b=t/m-low/m;return low%m===t%m&&b>=0n&&digit3(b)<=mass;}
function phases(choices,visit,e=[]){if(!choices.length)return visit(e);for(const z of choices[0])phases(choices.slice(1),visit,[...e,z]);}
function exact(t,e,h,b){let out=0n;function step(i,k,a){if(i===e.length){let z=evaluate(t,a);if(z>out)out=z;return;}for(let j=0;j<=(e[i]===h?k:0);j++)step(i+1,k-j,[...a,e[i]+j]);}step(0,b,[]);return out;}
function fold(t,e,h,q){if(t.c!==undefined)return [t.c,0n,t.c];if(t.i!==undefined){const v=pow(e[t.i]),b=e[t.i]===h;return [v,t.i&&b?v*(q-1n):0n,!t.i&&b?v*q:v];}
const [a,d,c]=fold(t.l,e,h,q),[b,f,g]=fold(t.r,e,h,q),max=(n,m)=>n>m?n:m;
return t.o==="+"?[a+b,max(d,f),c+g]:[a*b,max(d*b,a*f),c*g];}
const forms=[
 A(P(A(s,x),A(s,y)),P(A(s,u),A(v,con(1)))),
 P(A(A(P(s,x),y),s),A(P(s,u),A(v,con(2)))),
 A(P(s,A(x,y)),P(P(s,s),A(u,v))),
 P(A(A(s,x),P(s,y)),A(A(s,u),v))
];
const totals={rows:0,positive:0,rawPhaseVisits:0,localPhaseVisits:0,residueQueries:0,peakBucketRows:0,prefix:0,carry:0,pass:0};let baseMs=0,joinMs=0;
for(let i=0;i<forms.length;i++)for(let h=1;h<=4;h++)for(let k=0;k<12;k++){
 const t=forms[i],terms=expand(t),m=pow(h), budgetFloor=2*h+2+(k%4);
 const lo=Array.from({length:5},(_,j)=>(k*7+i+j*3)%(Math.min(h,2)+1));
 const B=Math.max(budgetFloor,lo.reduce((a,b)=>a+b,0));
 const sets=lo.map(z=>Array.from({length:h-z+1},(_,j)=>z+j));
 const actual=evaluate(t,lo), nt= actual+BigInt(k%3===0?0:k%3===1?1:3)*(k%2?1n:m);
 totals.rows++;
 const raw=[],joint=[];let rt=Date.now();
 function finish(dst,e,remain){const id=e.join(",");dst.push([id,'prefix']);if(!carry(terms,e,h,nt))return;let val;
 if(dst===raw)val=exact(t,e,h,remain);else{const [v,d,s]=fold(t,e,h,pow(remain));val=v+d>s?v+d:s;}
 dst.push([id,val.toString(),val>=nt]);}
 const sum=e=>e.reduce((a,b)=>a+b,0);
 phases(sets,e=>{totals.rawPhaseVisits++;let r=B-sum(e);if(r>=0&&mod(evaluate(t,e),m)===nt%m)finish(raw,e,r);});
 baseMs+=Date.now()-rt;rt=Date.now();
 for(const ex of sets[0]){
  const right=new Map();let stored=0;phases(sets.slice(3),ef=>{totals.localPhaseVisits++;const rz=mod(evaluate(t.r,[ex,0,0,...ef]),m);let bucket=right.get(rz);if(!bucket)right.set(rz,bucket=[]);bucket.push(ef);stored++;});totals.peakBucketRows=Math.max(totals.peakBucketRows,stored);
  phases(sets.slice(1,3),ef=>{totals.localPhaseVisits++;const lz=mod(evaluate(t.l,[ex,...ef,0,0]),m);
   function bucket(br){for(const f of br??[]){const e=[ex,...ef,...f],r=B-sum(e);if(r>=0)finish(joint,e,r);}}
   if(t.o==="+"){totals.residueQueries++;bucket(right.get(mod(nt-lz,m)));}
   else for(const [z,br] of right){totals.residueQueries++;if(lz*z%m===nt%m)bucket(br);}
  });
 }
 joinMs+=Date.now()-rt;
 const sort=a=>JSON.stringify(a.map(x=>JSON.stringify(x)).sort());
 if(sort(raw)!==sort(joint))throw Error("different named phase or maximum "+[i,h,k]);
 if(k%3===0){totals.positive++;if(!joint.some(x=>x[2]===true))throw Error("lost positive");}
 totals.prefix+=joint.filter(x=>x.length===2).length;totals.carry+=joint.filter(x=>x.length===3).length;totals.pass+=joint.filter(x=>x[2]===true).length;
}
return {totals,baseMs,joinMs};
};
const runs = Array.from({length:8},()=>replay());
const expected = {"rows":192,"positive":64,"rawPhaseVisits":95760,"localPhaseVisits":11520,"residueQueries":28084,"peakBucketRows":25,"prefix":2547,"carry":2074,"pass":2046};
for (const r of runs) if (JSON.stringify(r.totals)!==JSON.stringify(expected)) throw Error('counter mismatch');
console.log(JSON.stringify(expected));
console.error('Same-order warm diagnostic timing only (raw/join ms):',runs.slice(1).map(x=>[x.baseMs,x.joinMs]));
