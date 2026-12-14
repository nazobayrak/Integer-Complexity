'use strict';
const useSym=!process.argv.includes('--ordered'), timingStart=process.hrtime.bigint();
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

const n=pow3[200]-ph(2,200),b=607, N3=n**3n, d0=digit(n);
assert(ph(10,15)<ph(9,16),'unit add cutoff charge >0.6');assert((ph(3,16)-ph(2,16))**300n>ph(3,4799),'trial defect less than 6.01');
const W=[2,5,7,11,13],cost=[2,5,6,8,8];
const costs16=[0,1,2,3,4,5,5,6,6,6,7,8,7,8,8,8,8];
assert(costs16.every((c,n)=>C[n]===c),'exact small atom costs');
const memo=new Map;
function dsmax(t){const k=t.join(',');if(memo.has(k))return memo.get(k);let z=digit(t.reduce((p,x,i)=>p*ph(W[i],x),1n));for(let i=0;i<t.length;i++)if(t[i]){const v=t.slice();v[i]--;z=Math.max(z,dsmax(v));}memo.set(k,z);return z;}
function census(M){
 const P=W.filter(x=>x<=M), R=[];
 const Q=BigInt(M+1),U=BigInt(M), num2=BigInt(2*(M-1)),den2=Q;
 const base3=[1n];for(let i=1;i<=640;i++)base3.push(base3.at(-1)*3n);
 const ok=(c,x,y)=>c<=b?base3[b-c]*x>=N3*y:x>=N3*y*base3[c-b];
 let all=0,top=0;
 function rec(j,t,c,p){
  if(j===P.length){
   for(let a=0;a<=12;a++){if(!ok(c+a,p*Q**BigInt(3*a),U**BigInt(3*a)))break;
    for(let h=0;h+a<=12;h++){if(!ok(c+a,p*Q**BigInt(3*a)*den2**BigInt(3*h),U**BigInt(3*a)*num2**BigInt(3*h)))break;
     all++;let k=dsmax(t)*2**(a+h);top=Math.max(top,k);if(k>=d0)R.push([t,a,h,dsmax(t)]);
    }}
   return;
  }
  for(let i=0;c+i*cost[j]<=b;i++){const np=p*ph(P[j],3*i),nc=c+i*cost[j];if(!ok(nc,np,1n))break;const v=t.slice();v[j]=i;rec(j+1,v,nc,np);}
 }
 rec(0,[0,0,0,0,0],0,1n);return {M,all,top,rows:R};
}

 // General mixed-atom all-unit forest parity screen.
 // Every singleton additive component 1+U of an odd target requires a
 // distinct factor 2 in U. Other components have at most 1+2^(e-1) terms.
 // This holds regardless of odd atom multiplicities or component size.
 // Nonunit rows are retained without structural pruning.
 function parts(a,m=a){if(!a)return [[]];return Array.from({length:Math.min(a,m)},(_,i)=>i+1).flatMap(e=>parts(a-e,e).map(t=>[e,...t]));}
 function bound([t,a,h,m]){if(h)return m*2**(a+h);return Math.max(...parts(a).map(p=>2**Math.min(p.filter(e=>e===1).length,t[0])*p.filter(e=>e>1).reduce((z,e)=>z*(2**(e-1)+1),1)*m));}
 const out=census(16), frontier=out.rows.map(r=>({r,bound:bound(r)})).filter(x=>x.bound>=d0);
 assert(out.all===22799&&out.rows.length===297&&frontier.length===236,'census mismatch');
 console.log(JSON.stringify({budget:b,digit:d0,all:out.all,crude:out.rows.length,frontier},null,2));
