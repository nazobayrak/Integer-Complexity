"use strict";
const gcd=(a,b)=>b?gcd(b,a%b):a,mod=(a,m)=>(a%m+m)%m;
function rank(A,p){A=A.map(r=>r.slice());let h=0;for(let j=0;j<(A[0]?.length||0)&&h<A.length;j++){let i=h;while(i<A.length&&!mod(A[i][j],p))i++;if(i===A.length)continue;[A[i],A[h]]=[A[h],A[i]];let inv=1;while(mod(inv*A[h][j],p)!==1)inv++;for(i=h+1;i<A.length;i++){let c=mod(A[i][j]*inv,p);if(c)for(let k=j;k<A[i].length;k++)A[i][k]=mod(A[i][k]-c*A[h][k],p)}h++}return h}
let stats={cases:0,entries:0,rankChecks:0,strictCountRank:0},example=[];
for(let [M,G,L] of [[1080,787,36],[585,94,6],[13328,9269,28],[25,2,20],[7,2,3],[5,1,1]]){
let labels=[],x=1n;for(let a=0;a<L;a++){labels.push(x);x=x*BigInt(G)%BigInt(M)}if(x!==1n||new Set(labels).size!==L)throw Error("orbit");
for(let mode=0;mode<3;mode++){let w1=a=>mode===0?1:(a*7+3)%11,w2=a=>mode===0?1:(a*a+5)%13,w3=a=>mode===0?1:(a*3+2)%9,K=2*4;
for(let t=0;t<L;t++)for(let B of [0,8,11,16,23,40]){let A=Array.from({length:L},(_,a)=>Array.from({length:L},(_,c)=>+(labels[a]*labels[a]*labels[c]%BigInt(M)===labels[t]&&K+w1(a)+w2(a)+w3(c)<=B)));let n=0,cols=new Set();for(let a=0;a<L;a++){let c=mod(t-2*a,L),ok=K+w1(a)+w2(a)+w3(c)<=B;for(let j=0;j<L;j++){if(A[a][j]!==+(ok&&j===c))throw Error("support");if(A[a][j]){n++;cols.add(j)}}}let d=gcd(2,L),r=0;for(let c=0;c<L;c++){let min=Infinity;for(let a=0;a<L;a++)if(mod(2*a+c-t,L)===0)min=Math.min(min,w1(a)+w2(a));r+=+(K+w3(c)+min<=B)}if(r!==cols.size)throw Error("fiber");for(let p of [2,3,5,37]){if(rank(A,p)!==r)throw Error("rank");stats.rankChecks++}if(B===40&&(n!==L||r!==L/d))throw Error("uncapped");stats.cases++;stats.entries+=L*L;stats.strictCountRank+=+(n>r);if(M===1080&&mode===0&&t===0&&B===40)example.push({L,t,B,n,r})}
}}
console.log(JSON.stringify({stats,example}));