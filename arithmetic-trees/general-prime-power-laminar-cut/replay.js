"use strict";
const ok=x=>{if(!x)throw Error("mismatch")};
const mod=(x,m)=>(x%m+m)%m;
const gcd=(a,b)=>b?gcd(b,a%b):a;
function inv(a,m){let x=1,y=0,b=m;while(b){let t=Math.floor(a/b);[a,b]=[b,a%b];[x,y]=[y,x-t*y]}ok(a===1);return mod(x,m)}
function det(M){
 if(!M.length)return 1;
 return M[0].reduce((z,x,i)=>z+(-1)**i*x*det(M.slice(1).map(r=>r.filter((_,j)=>j!==i))),0);
}
function row(A,B,C,D,x,R,m){
 const a=mod(A*x+C,m),b=mod(R-B*x-D,m),g=gcd(a,m);
 if(b%g)return null;
 const M=m/g;if(M===1)return [1,0];
 return [M,mod(b/g*inv(a/g,M),M)];
}
let seed=17911;const rng=n=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)>>>9)%n;
let rows=0,tests=0,minors=0;const make=()=>[1+rng(80),1+rng(22)];
for(let i=0;i<420;i++){
 const p=[2,3,5,7][i%4],q=1+rng(4),m=p**q;
 const X=Array.from({length:3+rng(20)},make),Y=Array.from({length:3+rng(23)},make);
 const [a,b,c,d,e,f]=Array.from({length:6},()=>1+rng(10)),R=rng(m);
 // Model a multiplications-above context with positive affine child factors.
 const A=a*c*e,B=a*d*e,C=b*c*e,D=b*d*e+f;
 const Z=new Map(), P=Array.from({length:q+1},(_,i)=>p**i);
 for(const [y,w] of Y)for(const z of P){const k=z+':'+(y%z);Z.set(k,Math.min(Z.get(k)??Infinity,w));}
 const S=[],table=[];
 for(const [x,w] of X){
  const r=row(A,B,C,D,x,R,m), L=Y.map(([y])=>mod(A*x*y+B*x+C*y+D,m)===R?1:0);
  L.forEach((v,j)=>{ok(v===+(!!r&&Y[j][0]%r[0]===r[1]));tests++});
  const optimum=Math.min(...Y.map(([_,v],j)=>L[j]?v+w:Infinity));
  ok(optimum===(r?w+(Z.get(r.join(':'))??Infinity):Infinity));
  S.push(optimum);table.push(L);rows++;
 }
 for(let k=0;k<9;k++){
  const n=1+rng(Math.min(5,X.length,Y.length));
  const ix=Array.from({length:n},()=>rng(X.length)),iy=Array.from({length:n},()=>rng(Y.length));
  ok(Math.abs(det(ix.map(x=>iy.map(y=>table[x][y]))))<=1);minors++;
 }
}
const C=[14,9,5].map(x=>[5,9,14].map(y=>+(((x+1)*(y+1))%30===0)));
ok(det(C)===-2);
console.log(JSON.stringify({templates:420,rows,tests,minors,composite:C,det:det(C)}));
