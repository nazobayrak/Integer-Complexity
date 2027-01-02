'use strict';
const {exact}=typeof require==='function'?require('./rank-seven-strict-terminal-depth-corridor-replay.cjs'):prior;
const assert=(x,m)=>{if(!x)throw Error(m)},gcd=(a,b)=>b?gcd(b,a%b):a;
const V=[],U=[];for(let a=0;a<=8;a++){V[a]=[];U[a]=[];let x=1n;for(let b=0;b<=17;b++){if(b)x=x*BigInt(a+b)/BigInt(b);let y=x,v=0;while(y%3n===0n){v++;y/=3n;}V[a][b]=v;U[a][b]=Number(y%3n)*((a+b)%2?-1:1);}}
const menus=[[1,1,2,9,5,true],[1,2,3,1,1,true],[1,2,4,1,1,true],[1,3,4,5,4,false],[1,3,5,3,2,false],[1,4,5,6,5,false],[1,4,7,5,3,false],[1,5,6,8,7,false],[1,5,7,8,6,false],[1,5,8,3,2,false],[1,5,9,14,8,false],[1,6,7,9,8,false],[1,6,8,9,7,false],[1,6,10,8,5,false],[1,6,11,9,5,false],[1,7,8,9,8,false],[1,7,9,5,4,false],[1,7,10,7,5,false],[1,7,11,3,2,false],[1,7,12,5,3,false],[1,7,13,9,5,false],[1,8,11,8,6,false],[1,8,13,8,5,false],[1,8,14,12,7,false],[1,8,15,11,6,false],[1,9,11,6,5,false],[1,9,13,10,7,false],[1,9,14,3,2,false],[1,9,16,14,8,false],[1,9,17,15,8,false],[1,10,13,9,7,false],[1,10,14,11,8,false],[1,10,16,11,7,false],[1,10,17,5,3,false],[1,10,19,15,8,false],[1,11,14,5,4,false],[1,11,15,8,6,false],[1,11,17,3,2,false],[1,11,18,8,5,false],[1,11,19,12,7,false],[1,11,20,9,5,false],[1,12,14,8,7,false],[1,12,17,7,5,false],[1,12,19,11,7,false],[1,12,22,9,5,false],[1,13,15,8,7,false],[1,13,17,9,7,false],[1,13,18,11,8,false],[1,13,20,3,2,false],[1,13,21,8,5,false],[1,13,22,5,3,false],[1,13,23,14,8,false],[1,13,24,11,6,false],[1,14,16,9,8,false],[1,14,17,6,5,false],[1,14,19,8,6,false],[1,14,23,13,8,false],[1,14,26,11,6,false],[1,15,17,9,8,false],[1,15,19,5,4,false],[1,15,23,3,2,false],[1,15,26,12,7,false],[1,15,28,13,7,false],[1,16,23,10,7,false],[1,16,26,8,5,false],[1,16,27,5,3,false],[1,16,29,9,5,false]];
function cells(L,h,q,n,k,open){let a=[];for(let d=1;d<=9;d++)for(let e=L*d;e<=(L+1)*d;e++)if(gcd(e,d)===1&&e*k>=n*d&&e*q<=h*d)a.push([e,d]);a.push([n,k],[h,q]);a.sort((a,b)=>a[0]*b[1]-a[1]*b[0]);a=a.filter((x,i)=>!i||x[0]*a[i-1][1]!==x[1]*a[i-1][0]);let out=[];for(let i=0;i<a.length;i++){let[e,d]=a[i];if(e>L*d&&e*q<h*d&&(!open||e*k>n*d))out.push({type:'point',e,d,lo:a[i],hi:a[i]});if(i+1<a.length){let[f,g]=a[i+1];out.push({type:'open',e:e+f,d:d+g,lo:a[i],hi:a[i+1]});}}return out;}
function test(e,d,q,h){let allowed=15,rows=0,certs=[];let targets=new Set();for(let a=0;a<=8;a++)for(let b=0;b<=17;b++){let T=a*e+b*d;if(T>8*e&&T<9*e)targets.add(T);}
 for(let T of [...targets].sort((a,b)=>a-b)){let best=-Infinity,top=[],unknown=false;
  for(let a=0;a*e<=T;a++){let bmax=Math.floor((T-a*e)/d);for(let b=bmax;b>=0;b--){let raw=a*h+b*q;if(raw<best)break;let val=raw-V[a][b];if(val<best)continue;if(val>best){best=val;top=[];unknown=false;}if(a*e+b*d===T)top.push([a,b,U[a][b]]);else unknown=true;}}
  if(unknown||!top.length)continue;rows++;let mask=0,digits=[];for(let w=1;w<=2;w++)for(let u=1;u<=2;u++){let sum=top.reduce((s,[a,b,c])=>s+c*(w===2&&b%2?-1:1)*(u===2&&a%2?-1:1),0),r=(sum%3+3)%3;digits.push(r);if(!r)mask|=1<<((w-1)*2+u-1);}
  if((allowed&mask)!==allowed){certs.push({T,best,top,mask,digits});allowed&=mask;if(!allowed)break;}
 }return{allowed,rows,certs};}

let seed=21282027,rand=n=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return(seed>>>8)%n;};
function bin(n,k){let x=1n;for(let i=1;i<=k;i++)x=x*BigInt(n-i+1)/BigInt(i);return x;}function vp(n){let v=0;while(n%3n===0n){n/=3n;v++;}return v;}
let generated=[[1,1,2,9,5,true],[1,2,3,1,1,true],[1,2,4,1,1,true]];for(let q=3;q<=16;q++)for(let h=q+1;h<=2*q;h++){let ks=[];for(let k=1;k<=8;k++)for(let c=1;c<=2;c++){let n=(k*h-c)/q;if(Number.isInteger(n)&&n>=k&&n<2*k&&c+vp(bin(9-k+n,8-k))<=2)ks.push([n,k]);}if(ks.length){ks.sort((a,b)=>a[0]*b[1]-a[1]*b[0]);generated.push([1,q,h,...ks[0],ks[0][0]===ks[0][1]]);}}
assert(JSON.stringify(generated)===JSON.stringify(menus),'complete finite menus');
let results=[],checks=0;for(let[L,q,h,n,k,open]of menus){let all=cells(L,h,q,n,k,open),kept=[],rows=0;for(let z of all){let x=test(z.e,z.d,q,h);rows+=x.rows;if(x.allowed)kept.push({...z,allowed:x.allowed});for(let cert of x.certs){let d=2*z.d,e=2*z.e,T=2*cert.T,eps=1+rand(d-1);for(let w=1;w<=2;w++)for(let u=1;u<=2;u++){let H=Array.from({length:T+1},()=>rand(2));H[0]=H[eps]=1;let X=exact([[eps,0,1n],[d,q,BigInt(w)],[e,h,BigInt(u)]],H,T,3n),scale=3n**BigInt(X.G[T]-cert.best);assert(X.A[T]%scale===0n&&Number((X.A[T]/scale%3n+3n)%3n)===cert.digits[(w-1)*2+u-1],'exact terminal mask');checks++;}}}results.push({q,h,n,k,total:all.length,rows,kept});}
let survive=results.filter(x=>x.kept.length);assert(survive.map(x=>[x.q,x.h].join(',')).join(';')==='2,3;2,4;3,4;3,5;4,5;5,8','finite survivors');
let q2Rows=0,q3Half=0,q3Quarter=0,q4Fifth=0,q5Half=0;
function run(d,e,q,h,eps,w,u,kind){let T=8*e+eps,H=Array.from({length:T+1},()=>rand(2));H[0]=H[eps]=1;let X=exact([[eps,0,1n],[d,q,w],[e,h,u]],H,T,3n),B=1n,D=8*h;const Hs=s=>s<0?0n:BigInt(H[s]);
 if(kind===1){q2Rows++;}
 if(kind===2){q3Half++;}
 if(kind===3){let g=d/4;B+=Hs(eps-2*g)+u*Hs(eps-3*g);q3Quarter++;}
 if(kind===4){let g=d/5,v3=Hs(eps-3*g),v4=Hs(eps-4*g);if(v3||v4){D++;B=-v4;}else B+=Hs(eps-2*g);q4Fifth++;}
 if(kind===5){B-=u*Hs(eps-d/2);q5Half++;}
 let sc=3n**BigInt(X.G[T]-D);assert(X.A[T]%sc===0n&&(X.A[T]/sc%3n+3n)%3n===(B%3n+3n)%3n,'unit terminal digit');
}
for(let d=3;d<=30;d++)for(let h of [3,4])for(let e=d+1;e*(h===3?3:2)<=(h===3?4:3)*d;e++)for(let eps=1;eps<d;eps+=Math.max(1,Math.floor(d/5)))run(d,e,2,h,eps,BigInt(1+rand(2)),BigInt(1+rand(2)),1);
for(let g=1;g<=15;g++)for(let [q,h,k,n,kind]of [[3,5,2,3,2],[3,4,4,5,3],[4,5,5,6,4],[5,8,2,3,5]])for(let eps=1;eps<k*g;eps++)run(k*g,n*g,q,h,eps,kind===3?2n:kind===4?BigInt(1+rand(2)):1n,kind===4?1n:BigInt(1+rand(2)),kind);
let out={menus:menus.length,cells:results.reduce((s,x)=>s+x.total,0),rows:results.reduce((s,x)=>s+x.rows,0),checks,q2Rows,q3Half,q3Quarter,q4Fifth,q5Half,survive:survive.map(x=>({q:x.q,h:x.h,cells:x.kept.length}))};if(typeof module!=='undefined')module.exports={test,cells,controls:out};console.log(JSON.stringify(out));
