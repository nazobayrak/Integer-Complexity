'use strict';
const {exact}=typeof require==='function'?require('./rank-seven-strict-terminal-depth-corridor-replay.cjs'):prior;
const assert=(x,m)=>{if(!x)throw Error(m)},gcd=(a,b)=>b?gcd(b,a%b):a,mod=(x,p)=>(x%p+p)%p;
function bin(n,k){let x=1n;for(let i=1;i<=k;i++)x=x*BigInt(n-i+1)/BigInt(i);return x;}
function vp(x){let v=0;while(x%3n===0n){x/=3n;v++;}return v;}
let pairs=[];for(let k=1;k<=8;k++)for(let n=k;n<2*k;n++)for(let c=1;c<=2;c++){let d=gcd(k,n);if(c%d||c+vp(bin(9-k+n,8-k))>2)continue;let row=[k/d,n/d,c/d];if(row[0]===row[1])continue;if(!pairs.some(x=>x.join()===row.join()))pairs.push(row);}
function cert(k,n,c){for(let m=8*n+1;m<9*n;m++){let A=Math.floor(m/n),row=[];if(A!==8)throw Error('safe terminal');for(let a=0;a<=A;a++)if((m-a*n)%k===0){let b=(m-a*n)/k,B=bin(a+b,a),v=vp(B);row.push([a,b,c*a-k*v,(-1n)**BigInt(a+b)*B/3n**BigInt(v)]);}if(!row.length)continue;let G=Math.max(...row.map(x=>x[2]));if(G<0)continue;let top=row.filter(x=>x[2]===G),digits=[];for(let w=1n;w<=2n;w++)for(let u=1n;u<=2n;u++)digits.push(Number(mod(top.reduce((s,[a,b,_,z])=>s+z*u**BigInt(a)*w**BigInt(b),0n),3n)));if(digits.every(Boolean))return{m,G,digits};}return null;}
assert(pairs.length===31&&pairs.every(([k,n,c])=>cert(k,n,c)),'complete primitive terminal table');
let seed=2122027,rand=n=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return(seed>>>8)%n;},boundary=0,open=0;
for(let q=17;q<=32;q++)for(let[k,n,c]of pairs){if((q*n+c)%k)continue;let h=(q*n+c)/k,C=cert(k,n,c),d=2*k,e=2*n,T=2*C.m,eps=1+rand(d-1),w=BigInt(1+rand(2)),u=BigInt(1+rand(2)),H=Array.from({length:T+1},()=>rand(2));H[0]=H[eps]=1;let X=exact([[eps,0,1n],[d,q,w],[e,h,u]],H,T,3n),depth=(q*C.m+C.G)/k,loss=X.G[T]-depth;assert(Number.isInteger(depth)&&loss>=0&&X.A[T]%3n**BigInt(loss)===0n&&mod(X.A[T]/3n**BigInt(loss),3n)===BigInt(C.digits[(Number(w)-1)*2+Number(u)-1]),'exact primitive terminal');boundary++;
 d=2*k*q;e=2*n*q+1;assert(k*e>n*d&&q*e<h*d,'open ray');let m=Math.floor(8*e/d)+1;T=m*d;assert(T<9*e,'safe terminal');eps=1+rand(d-1);H=Array.from({length:T+1},()=>rand(2));H[0]=H[eps]=1;X=exact([[eps,0,1n],[d,q,w],[e,h,u]],H,T,3n);assert(X.G[T]===m*q&&mod(X.A[T]-(-w)**BigInt(m),3n)===0n,'open pure grid');open++;
}
let out={rays:pairs.length,boundary,open,certificates:pairs.map(([k,n,c])=>({k,n,c,...cert(k,n,c)}))};if(typeof module!=='undefined')module.exports={pairs,cert,controls:out};console.log(JSON.stringify(out));
