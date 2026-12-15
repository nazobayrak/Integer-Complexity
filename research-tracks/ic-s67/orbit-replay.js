const trees=[(s,x,y)=>(s+x)*(s+y),(s,x,y)=>s*x+s*y,(s,x,y)=>(s*s+x)*(s+y),(s,x,y)=>(1n+s*x)*(1n+47n*s*y)];
function orbit(b,m,l){let r=b**BigInt(l)%m,a=[],seen=new Map();while(!seen.has(r)){seen.set(r,a.length);a.push({e:l+a.length,r,p:0});r=r*b%m}let k=seen.get(r),p=a.length-k;for(let i=k;i<a.length;i++)a[i].p=p;return a}
function put(a,r,v){if(v>(a.get(r)||0n))a.set(r,v)}
let checks=0,cells=0,alloc=0,strict=0;
for(let b of [2n,3n])for(let m of [2n,4n,9n,12n,18n,27n,64n])for(let B=0;B<=8;B++)for(let f of trees)for(let low of [[0,0,0],[1,2,0]]){
let A=new Map(),C=new Map(),un=0n;
for(let i=low[0];i<=B;i++)for(let j=low[1];j<=B-i;j++)for(let k=low[2];k<=B-i-j;k++){let v=f(...[i,j,k].map(e=>b**BigInt(e)));put(A,v%m,v);if(v>un)un=v;alloc++}
let os=low.map(l=>orbit(b,m,l));
for(let s of os[0])for(let x of os[1])for(let y of os[2]){let z=[s,x,y],sp=z.reduce((a,c)=>a+c.e,0);if(sp>B)continue;let a=z.map(c=>b**BigInt(c.e)),v=f(...a),r=v%m,best=v;for(let i=0;i<3;i++)if(z[i].p){let t=a.slice();t[i]*=b**BigInt(z[i].p*Math.floor((B-sp)/z[i].p));let w=f(...t);if(w%m!==r)throw Error('phase');if(w>best)best=w}put(C,r,best);cells++}
for(let r=0n;r<m;r++){let v=A.get(r)||0n,w=C.get(r)||0n;if(v!==w)throw Error('max');if(v&&v+m<=un)strict++;checks++}
}
console.log({checks,cells,alloc,strict});