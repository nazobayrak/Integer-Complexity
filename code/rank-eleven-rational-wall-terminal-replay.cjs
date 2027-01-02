'use strict';
const {exact}=typeof require==='function'?require('./rank-seven-strict-terminal-depth-corridor-replay.cjs'):prior;
const assert=(x,m)=>{if(!x)throw Error(m)},gcd=(a,b)=>b?gcd(b,a%b):a,mod=(x,p)=>(x%p+p)%p;
function bin(n,k){let x=1n;for(let i=1;i<=k;i++)x=x*BigInt(n-i+1)/BigInt(i);return x;}
function vp(x){let v=0;while(x%3n===0n){x/=3n;v++;}return v;}
let pairs=[];for(let k=1;k<=11;k++)for(let n=k;n<2*k;n++)if(gcd(n,k)===1&&bin(12-k+n,11-k)%3n!==0n)pairs.push([k,n]);
function cert(k,n,q){for(let m=Math.floor(11*n/k)+1;m*k<14*n;m++){let A=Math.floor(m*k/n);if(A>q||Math.floor(A/k)*k>=12)continue;let row=[[0,m,0,(-1n)**BigInt(m)]];for(let a=k;a<=A;a+=k){let b=m-a*n/k,B=bin(a+b,a),v=vp(B);row.push([a,b,a/k-v,(-1n)**BigInt(a+b)*B/3n**BigInt(v)]);}let g=Math.max(...row.map(x=>x[2]));if(g===0&&A===q)continue;let top=row.filter(r=>r[2]===g),digits=[];for(let w=1n;w<=2n;w++)for(let u=1n;u<=2n;u++)digits.push(mod(top.reduce((s,[a,b,_,c])=>s+c*u**BigInt(a)*w**BigInt(b),0n),3n));if(digits.every(Boolean))return{m,A,g,digits:digits.map(Number)};}return null;}
assert(pairs.length===26&&pairs.every(([k,n])=>cert(k,n,14)),'all uniform exact rays');
for(let q of [12,13])for(let[k,n]of pairs)if((q*n+1)%k===0)assert(cert(k,n,q),'borderline certificate');
let seed=2082027,rand=n=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return(seed>>>8)%n;};
let rows=0,open=0,topRows=0,boundary=0;
for(let q=12;q<=32;q++)for(let[k,n]of pairs){if((q*n+1)%k)continue;let h=(q*n+1)/k,C=cert(k,n,q);assert(C,'exact ray');let d=2*k,e=2*n,T=C.m*d,eps=1+rand(d-1),w=BigInt(1+rand(2)),u=BigInt(1+rand(2)),H=Array.from({length:T+1},(_,i)=>i<12*e?rand(2):0);H[0]=H[eps]=1;let X=exact([[eps,0,1n],[d,q,w],[e,h,u]],H,T,3n),depth=C.m*q+C.g,loss=X.G[T]-depth;assert(loss>=0&&X.A[T]%3n**BigInt(loss)===0n&&mod(X.A[T]/3n**BigInt(loss),3n)===BigInt(C.digits[(Number(w)-1)*2+Number(u)-1]),'exact-ray grid digit');if(T>=12*e){let lag=T-12*e,Y=exact([[eps,0,1n],[d,q,w],[e,h,u]],Array.from({length:lag+1},(_,i)=>i?0:1),lag,3n);assert(12*h+Y.G[lag]<depth,'full product endpoint strictly lower');topRows++;}boundary++;rows++;
 d=2*k*q;e=2*n*q+1;assert(k*e>n*d&&q*e<h*d,'open corridor');let m=Math.floor(11*e/d)+1;T=m*d;assert(T<12*e,'safe integral prefix');eps=1+rand(d-1);H=Array.from({length:T+1},()=>rand(2));H[0]=H[eps]=1;X=exact([[eps,0,1n],[d,q,w],[e,h,u]],H,T,3n);assert(X.G[T]===m*q&&mod(X.A[T]-(-w)**BigInt(m),3n)===0n,'open pure-grid nonzero');open++;rows++;
}
let out={rays:pairs.length,rows,open,boundary,topRows,certificates:pairs.map(([k,n])=>({k,n,...cert(k,n,14)}))};if(typeof module!=='undefined')module.exports={pairs,cert,controls:out};console.log(JSON.stringify(out));
