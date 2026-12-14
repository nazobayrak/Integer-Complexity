'use strict';
const assert=(z,m)=>{if(!z)throw Error(m);};
const N=3500,ph=(p,e)=>BigInt(p)**BigInt(e),C=[0,1];
for(let i=2;i<=N;i++){let c=i;for(let j=1;2*j<=i;j++)c=Math.min(c,C[j]+C[i-j]);for(let j=2;j*j<=i;j++)if(i%j===0)c=Math.min(c,C[j]+C[i/j]);C[i]=c;}
assert(C[2]===2&&C[5]===5&&C[6]===5&&C[7]===6&&C[4]===4,'small atom cost');
const pow3=Array.from({length:12500},(_,j)=>3n**BigInt(j));
const pow8=Array.from({length:50},(_,i)=>8n**BigInt(3*i));
const pow7=Array.from({length:50},(_,i)=>7n**BigInt(3*i));
const pow5=Array.from({length:50},(_,i)=>5n**BigInt(3*i));
const pow4=Array.from({length:50},(_,i)=>4n**BigInt(3*i));
function digit(x){let s=0;while(x){s+=Number(x%3n);x/=3n;}return s;}
function affordable(n3,b,c,w,v=1n){
 return b>=c ? pow3[b-c]*w>=n3*v : w>=n3*v*pow3[c-b];
}
const M=new Map;
function monom(u,v,w){
 const k=[u,v,w].join('/');if(M.has(k))return M.get(k);
 let m=digit(ph(2,u)*ph(5,v)*ph(7,w));
 if(u)m=Math.max(m,monom(u-1,v,w));if(v)m=Math.max(m,monom(u,v-1,w));if(w)m=Math.max(m,monom(u,v,w-1));M.set(k,m);return m;
}
function needed(s,m){let a=0;while(m<s){a++;m*=2;}return a;}
function check(n3,s,b,mode){
 let count=0;
 for(let u=0;u*2<=b;u++){
 const p8=8n**BigInt(u);if(!affordable(n3,b,2*u,p8))break;
 if(mode<2){const a=needed(s,mode===0?1+2*u:monom(u,0,0));count++;if(a<=b-1&&affordable(n3,b,2*u+a,p8*pow5[a],pow4[a]))return [true,count];continue;}
 for(let v=0;2*u+5*v<=b;v++){
 const p85=p8*125n**BigInt(v), c=2*u+5*v;if(!affordable(n3,b,c,p85))break;
 for(let w=0;c+6*w<=b;w++){
 const p857=p85*343n**BigInt(w), d=c+6*w;if(!affordable(n3,b,d,p857))break;
 const a=needed(s,monom(u,v,w));count++;
 if(a<=b-1&&affordable(n3,b,d+a,p857*pow8[a],pow7[a]))return [true,count];
 }
 }
 }
 return [false,count];
}

const n=pow3[200]-ph(2,200),s=digit(n);
const valuation=(n,p)=>{let i=0;while(n%p===0n){i++;n/=p;}return i};

const tcMemo=new Map;
function termCap(A,u){
 const key=A+':'+u;if(tcMemo.has(key))return tcMemo.get(key);
 if(!A)return 1;
 let t=0;
 for(let e=1;e<=A;e++)if(e>1||u>0)t=Math.max(t,(2**(e-1)+1)*termCap(A-e,u-(e===1?1:0)));
 tcMemo.set(key,t);return t;
}

const shapes=new Map;
function partitionCaps(A,u){
 const key=A+':'+u;if(shapes.has(key))return shapes.get(key);
 const out=[];
 function rec(rem,hi,es){
 if(!rem){const q=es.filter(e=>e===1).length;if(q>u)return;
  const caps=es.map(e=>2**(e-1)+1), T=caps.reduce((a,b)=>a*b,1);
  const h=Math.max(...es.map((e,i)=>2**(e-1)*(T/caps[i])));
  out.push({T,Q:q,h});return;
 }
 for(let e=1;e<=Math.min(rem,hi);e++)rec(rem-e,e,[...es,e]);
 }
 rec(A,A,[]);shapes.set(key,out);return out;
}
const math=(budget)=>{
 const cap=budget-600+1, rows=[];
 function charged(u,v,w,a,h){const c=2*u+5*v+6*w+a;return affordable(n**3n,budget,c,(ph(2,u)*ph(5,v)*ph(7,w))**3n*ph(10,3*a)*ph(5,3*h),ph(9,3*a)*ph(8,3*h));}
 if((budget>=600)&&!(ph(3,300*16-1)<(ph(3,16)-ph(2,16))**300n))throw Error('defect slack');
 for(let u=0;u<=10*cap;u++){if(!charged(u,0,0,0,0))break;
 for(let v=0;v+u<=10*cap;v++){if(!charged(u,v,0,0,0))break;
 for(let w=0;u+v+w<=10*cap;w++){if(!charged(u,v,w,0,0))break;
 for(let a=0;a<=2*cap;a++){if(!charged(u,v,w,a,0))break;
 for(let h=0;h<=2*cap-a;h++){if(!charged(u,v,w,a,h))break;
 const m=monom(u,v,w), A=a+h;
 if(m*2**A>=s)rows.push([u,v,w,a,h,m]);
 }}}}}
 const moments=rows.map(([u,v,w,a,h,m])=>{
  const A=a+h,tc=termCap(A,u);let best=m*tc, coefficients=[0,0,0,m,1];
  if(A===0)return {base:[u,v,w,a,h,m],best,tc,coefficients};
  const vals=[];for(let i=0;i<=u;i++)for(let j=0;j<=v;j++)for(let k=0;k<=w;k++)vals.push([i,j,k,digit(ph(2,i)*ph(5,j)*ph(7,k))]);
  const Q=4, W=[valuation(n,2n),valuation(n,5n),valuation(n,7n)];
  for(let x=0;x<=12;x++)for(let y=0;y<=(v>W[1]?12:0);y++)for(let z=0;z<=(w?12:0);z++){
   let b0=Q;for(const [i,j,k,v0] of vals)b0=Math.max(b0,Q*v0-x*i-y*j-z*k);
   const twiceAvg=x*(u+Math.min(u,W[0]))+y*(v+Math.min(v,W[1]))+z*(w+Math.min(w,W[2]));
   const old=Math.floor((b0*tc+twiceAvg*2**(A-1))/Q);let newMax=0;
   for(const {T,Q:single,h} of partitionCaps(A,u)){
     const c2=single*T/2+(u-single)*h;
     const c5=Math.min(v,W[1])*T+(v-Math.min(v,W[1]))*h;
     const c7=Math.min(w,W[2])*T+(w-Math.min(w,W[2]))*h;
     newMax=Math.max(newMax,Math.floor((b0*T+x*c2+y*c5+z*c7)/Q));
   }
   const qu=Math.min(old,newMax);
   if(qu<best){best=qu;coefficients=[x,y,z,b0,Q];}
  }
  return {base:[u,v,w,a,h,m],best,coefficients};
 });
 return {budget,rows:rows.length,excluded:moments.filter(r=>r.best<s).length,survivors:moments.filter(r=>r.best>=s)};
};
console.log(JSON.stringify({digits:s,valuations:[2n,5n,7n].map(p=>valuation(n,p)),test:[605,606].map(math)}));
