/* Exact representation-defect algebraic threshold and parameter tuple counts. */
function gcd(a,b){while(b)[a,b]=[b,a%b];return a}
function sign(n){return n<0n?-1:n>0n?1:0}
function pow3(n){return 3n**BigInt(n)}
function mass(n){let t=0;while(n){t+=Number(n%3n);n/=3n}return t}
// Compare a/3^k with 3^{-u/v}; all quantities positive, and u,v>0.
function cmp(a,k,u,v){return sign(a**BigInt(v)*pow3(u)-pow3(k*v))}
function horizon(T,u,v){let p=0n,k=0,m=0;while(1){k++;let a=p*3n;for(let d=2;d>=0;d--){if(cmp(a+BigInt(d),k,u,v)<=0){p=a+BigInt(d);m+=d;break}}let q=cmp(p,k,u,v);if(q===0){k+=Math.floor(T/2)+1;break}if(m>T)break}let J=0,j=1;while(j*3<=T){j*=3;J++}return k+J}
function evalF(terms,g,s,u,v){if(!terms.length)return -1;let d=terms.map(([a,m])=>g.reduce((r,x,i)=>r+((m>>i&1)?0:x),0));let h=s+Math.max(...d),a=terms.reduce((r,t,j)=>r+BigInt(t[0])*pow3(h-s-d[j]),0n);return cmp(a,h,u,v)}
function choose(n,k){if(n<k||n<0)return 0n;let z=1n;for(let i=1;i<=k;i++)z=z*BigInt(n-k+i)/BigInt(i);return z}
function pop(x){let n=0;while(x){n+=x&1;x>>=1}return n}
let seed=31831;function rnd(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%n}
let S={templates:0,clipping:0,dimension:0,tupleCounts:0,maxL:0};
for(let z=0;z<800;z++){
 let n=1+rnd(3),terms=[];for(let m=0;m<1<<n;m++)if(m===(1<<n)-1||rnd(5)<3)terms.push([1+rnd(12),m]);let s=1,sum=terms.reduce((a,t)=>a+t[0],0);while(pow3(s)<=BigInt(sum))s++;let T=terms.reduce((a,t)=>a+mass(BigInt(t[0])),0),u=1+rnd(5),v=1+rnd(4),L=horizon(T,u,v);S.maxL=Math.max(S.maxL,L);S.templates++;
 for(let k=0;k<40;k++){let g=Array.from({length:n},()=>rnd(80)),h=g.map(x=>Math.min(x,L+1));if(evalF(terms,g,s,u,v)!==evalF(terms,h,s,u,v))throw Error("clipped sign");S.clipping++}
 for(let q=0;q<1<<n;q++){let g=Array.from({length:n},(_,i)=>q>>i&1?L+1:0),a=evalF(terms,g,s,u,v),surv=terms.filter(t=>(t[1]&q)===q),b=evalF(surv,Array(n).fill(0),s,u,v);if((a>=0)!==(b>=0)||(a>0)!==(b>0||b===0&&surv.length<terms.length))throw Error("dimension");S.dimension+=2}
 if(n<=2&&L<=22){let cells=[[],[]];function rec(g){if(g.length<n){for(let x=0;x<=L+1;x++)rec([...g,x]);return}let a=evalF(terms,g,s,u,v),h=g.reduce((a,b)=>a+b,0),r=g.filter(x=>x===L+1).length;if(a>=0)cells[0].push([h,r]);if(a>0)cells[1].push([h,r])}rec([]);
 for(let H of [0,L,2*L+3]){let brute=[0n,0n];function grid(g,left){if(g.length===n){let a=evalF(terms,g,s,u,v);if(a>=0)brute[0]++;if(a>0)brute[1]++;return}for(let x=0;x<=left;x++)grid([...g,x],left-x)}grid([],H);for(let k=0;k<2;k++){let c=cells[k].reduce((a,[h,r])=>a+choose(H-h+r,r),0n);if(c!==brute[k])throw Error("binomial count");S.tupleCounts++}}
 }
}
console.log(JSON.stringify(S));