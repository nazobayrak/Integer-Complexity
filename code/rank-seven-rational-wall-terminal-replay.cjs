'use strict';
const {exact}=typeof require==='function'?require('./rank-seven-strict-terminal-depth-corridor-replay.cjs'):prior;
const assert=(x,m)=>{if(!x)throw Error(m)},mod=(x,p)=>(x%p+p)%p;
function choose(n,k){let x=1n;for(let i=1;i<=k;i++)x=x*BigInt(n-i+1)/BigInt(i);return x;}
function vp(a,p){let v=0;while(a%p===0n){a/=p;v++;}return v;}
const menus=[[1,2,3,8],[1,3,5,9],[1,4,5,8],[1,5,6,9],[1,5,7,10],[1,5,8,11],[1,5,9,12],[2,1,2,0],[2,4,11,14],[2,5,11,14],[2,5,12,15],[2,5,13,16],[2,5,14,17]];
let seed=2062027,rand=n=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return(seed>>>8)%n;};
let corridors=0,openHigh=0,openFive=0,exactBound=0,integerBoundary=0,checks=0,productTop=0;
for(let q=5;q<=40;q++)for(let[L,k,n,mb]of menus){
 if((q*n+1)%k)continue;let h=(q*n+1)/k;corridors++;
 if(k===1)integerBoundary++;else{
  let A=Math.floor(mb*k/n);assert(A<=q,'boundary competitor count bound');let C=[[0,0]];for(let a=k;a<=A;a+=k){let b=mb-a*n/k;C.push([a,a/k-vp(choose(a+b,a),3n)]);}assert(Math.max(...C.map(x=>x[1]))===1&&C.filter(x=>x[1]===1).length===1,'unique extra depth');let d=3*k,e=3*n,T=mb*d,eps=1+rand(d-1),w=BigInt(1+rand(2)),u=BigInt(1+rand(2)),H=Array.from({length:T+1},()=>rand(2));H[0]=H[eps]=1;if(T>=6*e){for(let j=6*e;j<=T;j++)H[j]=0;}let X=exact([[eps,0,1n],[d,q,w],[e,h,u]],H,T,3n),loss=X.G[T]-(q*mb+1);assert(loss>=0&&X.A[T]%3n**BigInt(loss)===0n&&X.A[T]/3n**BigInt(loss)%3n!==0n,'boundary exact valuation');if(T>=6*e){let lag=T-6*e,Y=exact([[eps,0,1n],[d,q,w],[e,h,u]],Array.from({length:lag+1},(_,j)=>j===0?1:0),lag,3n),top=6*h+Y.G[lag];assert(top<=q*mb,'fractional product endpoint cannot cancel');productTop++;}exactBound++;checks++;
 }
 let d=2*k*q,e=2*n*q+1;assert(k*e>n*d&&q*e<h*d,'interior');let m=q===5?h+1:Math.floor(5*e/d)+1,T=m*d;assert(T>5*e&&T<6*e,'open terminal');let eps=1+rand(d-1),w=BigInt(1+rand(2)),u=BigInt(1+rand(2)),H=Array.from({length:T+1},()=>rand(2));H[0]=H[eps]=1;let X=exact([[eps,0,1n],[d,q,w],[e,h,u]],H,T,3n);assert(X.G[T]===q*m&&mod(X.A[T]-(-w)**BigInt(m),3n)===0n,'open corridor pure digit');if(q===5)openFive++;else openHigh++;checks++;
}
let out={corridors,openHigh,openFive,exactBound,integerBoundary,checks,productTop};if(typeof module!=='undefined')module.exports={menus,controls:out};console.log(JSON.stringify(out));
