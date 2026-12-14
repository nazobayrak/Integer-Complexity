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
const A=[[0n,0n,0n],[0n,1n,0n]];for(let b=2;b<=35;b++){const R=A[b-1].slice();for(let j=1;2*j<=b;j++)for(let a=0;a<3;a++)for(let c=0;c<3;c++){const x=A[j][a],y=A[b-j][c];if(!x||!y)continue;if(x+y>R[(a+c)%3])R[(a+c)%3]=x+y;if(x*y>R[a*c%3])R[a*c%3]=x*y;}A.push(R);}

function tcap(A,q){
 const a=[1];
 for(let j=1;j<=A;j++){let x=0; for(let m=2;m<=j;m++) x=Math.max(x,(2**(m-1)+1)*a[j-m]);a.push(x);}
 let r=0;for(let t=0;t<=Math.min(A,q);t++)r=Math.max(r,(2**t)*a[A-t]);return r;
}
function val2(n){let t=0;while(n%2n===0n){t++;n/=2n;}return t;}
function screen(x,s,b,refine){
 const n3=x**3n,t=val2(x);
 let ops=0,pass=false;
 top: for(let u=0;u*2<=b;u++){
 const p8=8n**BigInt(u);if(!affordable(n3,b,2*u,p8))break;
 for(let v=0;2*u+5*v<=b;v++){
 const p85=p8*125n**BigInt(v), c=2*u+5*v;if(!affordable(n3,b,c,p85))break;
 for(let w=0;c+6*w<=b;w++){
 const p857=p85*343n**BigInt(w), d=c+6*w;if(!affordable(n3,b,d,p857))break;
 const m=monom(u,v,w);
 for(let A=needed(s,m); A<=b-d;A++){
 ops++;
 if(!affordable(n3,b,d+A,p857*pow8[A],pow7[A]))break;
 if(s<=m*(refine?tcap(A,u+t):2**A)){pass=true;break top;}
 }
 }
 }
 }
 return {pass,ops};
}
const rows={smallEven:{},smallOdd:{},complementEven:{},complementOdd:{}, gapOdd:{}};
function rec(key,x,b,label=null){
 const n3=x**3n,s=digit(x),a=screen(x,s,b,false),z=screen(x,s,b,true),r=rows[key];
 assert(!z.pass||a.pass,'not a refinement');
 if(label===true){assert(z.pass,'false negative '+x+' '+b);r.controls=(r.controls||0)+1;return;}
 r.n=(r.n||0)+1;r.baseline=(r.baseline||0)+Number(!a.pass);r.refined=(r.refined||0)+Number(!z.pass);r.operations=(r.operations||[0,0]).map((x,i)=>x+(i?z.ops:a.ops));
 if(a.pass&&!z.pass){r.increment??=[];r.increment.push([x.toString(),b,...(label??[])]);}
}
for(let n=2;n<=N;n++){
 const key=n%2?'smallOdd':'smallEven',x=BigInt(n),s=digit(x);rec(key,x,C[n],true);
 for(let b=1;b<C[n];b++) if(x<=A[b][n%3]&&BigInt(s)*x**18n<=pow3[6*b])rec(key,x,b);
}
for(let k=16;k<=90;k++){
 for(let d=1;d<=20;d++){const x=pow3[k]-BigInt(d);for(let e=3;e<=5;e++)rec(x%2n===0n?'complementEven':'complementOdd',x,3*k+e,[k,d,e]);}
 const x=pow3[k]-2n**BigInt(k);for(let e=3;e<=5;e++)rec('gapOdd',x,3*k+e,[k,e]);
}
console.log(JSON.stringify(rows));
