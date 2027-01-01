/* Exact clipped orthant / free-dimension controls for positive affine reciprocal templates. */
function sgn(x){return x<0n?-1:x>0n?1:0}
function compare(B,terms,g,A,Q){let e=terms.map(t=>t[0]+t.slice(1).reduce((a,c,i)=>a+c*g[i],0));if(!e.length)return -1;let H=Math.max(...e),b=BigInt(B),u=0n;for(let x of e)u+=b**BigInt(H-x);return sgn(BigInt(Q)*u-BigInt(A)*b**BigInt(H))}
function horizon(B,T,A,Q){let b=BigInt(B),a=BigInt(A),q=BigInt(Q),r=a,K=0,s=0;while(1){r*=b;s+=Number(r/q);r%=q;K++;if(!r){K+=Math.floor(T/(B-1))+1;break}if(s>T)break}let J=0,p=1;while(p*B<=T){p*=B;J++}return K+J}
function maskTest(B,terms,n,S,A,Q,strict){let survivors=terms.filter(t=>t.slice(1).every((x,i)=>x===0||!(S>>i&1))),c=compare(B,survivors,Array(n).fill(0),A,Q);return c>0||c===0&&(!strict||survivors.length<terms.length)}
function pop(x){let n=0;while(x){n+=x&1;x>>=1}return n}
let seed=98212;function rnd(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%n}
let S={templates:0,clipped:0,directionTests:0,fullCellChecks:0,graphChecks:0,maxL:0};
for(let z=0;z<2200;z++){let B=2+rnd(5),n=1+rnd(4),T=1+rnd(9),terms=[];for(let j=0;j<T;j++)terms.push([1+rnd(5),...Array.from({length:n},()=>rnd(3))]);for(let i=0;i<n;i++)if(terms.every(t=>!t[i+1]))terms[0][i+1]=1;
 let Q=2+rnd(30),A=1+rnd(Q-1);if(z%3===0){Q=B**(1+rnd(3));A=1+rnd(Q-1)}let L=horizon(B,T,A,Q);S.maxL=Math.max(S.maxL,L);S.templates++;
 for(let j=0;j<40;j++){let g=Array.from({length:n},()=>rnd(100));let c=g.map(x=>Math.min(x,L+1));if(compare(B,terms,g,A,Q)!==compare(B,terms,c,A,Q))throw Error("clipping");S.clipped++}
 for(let m=0;m<1<<n;m++){let g=Array.from({length:n},(_,i)=>m>>i&1?L+1:0),s=compare(B,terms,g,A,Q);for(let strict of [false,true])if(maskTest(B,terms,n,m,A,Q,strict)!==(strict?s>0:s>=0))throw Error("direction");S.directionTests+=2}
 if(n<=2&&L<=18){let best=[-1,-1];function rec(g){if(g.length<n){for(let x=0;x<=L+1;x++)rec([...g,x]);return}let c=compare(B,terms,g,A,Q),r=g.filter(x=>x===L+1).length;if(c>=0)best[0]=Math.max(best[0],r);if(c>0)best[1]=Math.max(best[1],r);S.fullCellChecks++}rec([]);let b=[-1,-1];for(let m=0;m<1<<n;m++)for(let s=0;s<2;s++)if(maskTest(B,terms,n,m,A,Q,!!s))b[s]=Math.max(b[s],pop(m));if(String(b)!==String(best))throw Error("dimension")}
}
for(let n=2;n<=8;n++)for(let z=0;z<80;z++){let edges=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)if(rnd(5)<3)edges.push([i,j]);let k=2+rnd(n-1),A=k*(k-1)/2,Q=1;while(Q<=Math.max(A,edges.length))Q*=2;let c=Math.log2(Q),terms=edges.map(([i,j])=>[c,...Array.from({length:n},(_,v)=>+(v===i||v===j))]);let clique=false,dir=false;for(let m=0;m<1<<n;m++){if(pop(m)===k){let e=edges.filter(([i,j])=>(m>>i&1)&&(m>>j&1)).length;if(e===A)clique=true}if(pop(m)>=n-k&&maskTest(2,terms,n,m,A,Q,false))dir=true}if(clique!==dir)throw Error("clique");S.graphChecks++}
console.log(JSON.stringify(S));