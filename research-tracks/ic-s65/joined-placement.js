const N=3n**200n-2n**200n, B=194;
const p=e=>3n**BigInt(e), d=x=>{let s=0;while(x){s+=Number(x%3n);x/=3n}return s};
const val=e=>e.slice(0,5).reduce((z,x)=>z*(1n+2n*p(x)),1n)*(p(e[5])+20n*p(e[6]));
const lower=[3,3,3,3,3,1,0],terms=[];
for(let mask=0;mask<32;mask++)for(let j=5;j<=6;j++){const slots=[j];for(let i=0;i<5;i++)if(mask>>i&1)slots.push(i);terms.push({slots,c:2n**BigInt(slots.length-1)*(j===6?20n:1n)});}
function phases(l,H){let r=[[]];for(const x of l)r=r.flatMap(a=>Array.from({length:Math.max(0,H-x)+1},(_,i)=>[...a,x+i]));return r;}
function run(H){
 const m=p(H),left=phases(lower.slice(0,5),H),right=phases(lower.slice(5),H),buckets=new Map();
 for(const e of right){const r=(p(e[0])+20n*p(e[1]))%m; if(!buckets.has(r))buckets.set(r,[]);buckets.get(r).push(e);}
 const joined=[],raw=[];for(const a of left){let x=a.reduce((z,e)=>z*(1n+2n*p(e)),1n)%m;for(const [r,es] of buckets)if(x*r%m===N%m)for(const b of es){const e=[...a,...b];if(e.reduce((s,v)=>s+v,0)<=B)joined.push(e);}}
 for(const a of left)for(const b of right){const e=[...a,...b];if(e.reduce((s,v)=>s+v,0)<=B&&val(e)%m===N%m)raw.push(e);}
 if(JSON.stringify(joined.map(x=>x.join(',')).sort())!==JSON.stringify(raw.map(x=>x.join(',')).sort()))throw Error('join');
 return {H,left:left.length,right:right.length,matches:joined.map(e=>{
 let A=0n,D=0;for(const t of terms){const s=t.slots.reduce((z,i)=>z+e[i],0);if(s<H)A+=t.c*p(s);else D+=d(t.c);}
 const U=(N-A)/m,carry=U>=0n&&d(U)<=D;let max=val(e),spare=B-e.reduce((s,v)=>s+v,0);
 for(let i=0;i<7;i++)if(e[i]>=H){const f=e.slice();f[i]+=spare;const v=val(f);if(v>max)max=v;}
 const frozenW=e[5]<H&&e[6]<H, cutoff=!frozenW||p(e[5])+20n*p(e[6])>45n;
 return {id:e.join(','),A:String(A),D,highDigits:U>=0n?d(U):null,carry,mag:max>=N,cutoff,max:String(max)};
 })};
}
const results=[3,4].map(run);if(d(N)!==291||terms.reduce((s,t)=>s+d(t.c),0)!==327||results.some(r=>r.matches.some(x=>x.carry&&x.mag&&x.cutoff)))throw Error('unexpected');
console.log(JSON.stringify({B,results}));