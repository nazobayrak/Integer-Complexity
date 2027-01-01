// Signed tropical leading-digit and unit-trinomial carry-strip controls.
'use strict';
const assert=(x,m)=>{if(!x)throw Error(m||'assertion')};
const gcd=(a,b)=>{while(b)[a,b]=[b,a%b];return a},pow=(p,h)=>BigInt(p)**BigInt(h),mod=(x,m)=>(x%m+m)%m;
function val(x,p){if(!x)return Infinity;let q=BigInt(p),v=0;while(x%q===0n){x/=q;v++;}return v;}
function eg(a,b){if(!b)return[a,1n,0n];let[g,x,y]=eg(b,a%b);return[g,y,x-(a/b)*y];}
function inv(a,m){let[g,x]=eg(a,m);assert(g===1n);return mod(x,m);}
function bin(j,l){if(l<0||l>j)return 0n;let v=1n;for(let i=1;i<=l;i++)v=v*BigInt(j-i+1)/BigInt(i);return v;}
function sparseInverse(F,u,v,p,a,b){let M=pow(p,a+b),I=inv(u,M),z=new Map([[0,v]]),out=new Map(z);for(let j=1;j<a+b;j++){let n=new Map;for(let[x,w]of z)for(let[y,c]of F){let e=x+y,r=mod((n.get(e)||0n)-w*c*I,M);if(r)n.set(e,r);else n.delete(e);}z=n;for(let[x,w]of z){let r=mod((out.get(x)||0n)+w,M);if(r)out.set(x,r);else out.delete(x);}if(!z.size)break;}return out;}
let stats={genericFixtures:0,leadingChecks:0,cancellations:0,unitCases:0,stripChecks:0,forbiddenStrip:0,tailCases:0,tailRejected:0,digitChecks:0,lucasChecks:0,rank6PriceChecks:0};
let seed=90457;function rnd(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return(seed>>>8)%n;}
for(let q=0;q<1000;q++){let p=[2,3,5,7][rnd(4)],a=1+rnd(4),b=1+rnd(6),u=BigInt(1+rnd(Number(pow(p,a)-1n))),v=BigInt(1+rnd(Number(pow(p,b)-1n)));while(u%BigInt(p)===0n)u--;while(v%BigInt(p)===0n)v--;let m=new Map;for(let i=0;i<1+rnd(5);i++)m.set(1+rnd(9),pow(p,1+rnd(a))*BigInt(1+rnd(p-1)));let F=[...m],Z=sparseInverse(F,u,v,p,a,b),w=Array(100).fill(Infinity),sig=Array(100).fill(0n),P=BigInt(p);w[0]=0;sig[0]=1n;for(let y=1;y<w.length;y++){for(let[x,c]of F)if(x<=y){let t=w[y-x]+val(c,p);if(t<w[y]){w[y]=t;sig[y]=0n;}if(Number.isFinite(t)&&t===w[y])sig[y]=mod(sig[y]-sig[y-x]*(c/pow(p,val(c,p)))*inv(u%P,P),P);}if(w[y]>=a+b)continue;let z=Z.get(y)||0n;if(sig[y]){assert(val(z,p)===w[y],'leading val');assert(mod(z/pow(p,w[y]),P)===mod(v*sig[y],P),'leading digit');stats.leadingChecks++;}else{assert(val(z,p)>w[y]);stats.cancellations++;}}stats.genericFixtures++;}
for(let p of [2,3,5])for(let h=1;h<=4;h++)for(let k=1;k<=24;k++)for(let s=1;s<=5;s++)for(let e=s+1;e<=8;e++){if(gcd(s,e)!==1)continue;let u=pow(p,h)-1n,v=pow(p,k)-1n,F=[[s,pow(p,h)],[e,pow(p,h)]],G=sparseInverse(F,u,v,p,h,k),J=Math.floor(k/h),delta=e-s,count=1,forced=1;
for(let j=1;j<=J;j++)for(let l=0;l<=Math.min(j,e-1);l++){let N=bin(j,l),lambda=val(N,p),y=j*e-l*delta,z=G.get(y)||0n,V=h*j+lambda;
if(lambda===0)count++;if(lambda<h*delta&&V<h+k){assert(val(z,p)===V,'strip val');let want=mod(v*mod((-inv(u,pow(p,h+k)))**BigInt(j),pow(p,h+k))*(N/pow(p,lambda)),BigInt(p));assert(mod(z/pow(p,V),BigInt(p))===want,'strip digit');stats.stripChecks++;if(V>k)stats.forbiddenStrip++;else forced++;}
}
assert(count>=1+2*J-Math.floor(J/p));assert(forced>=count);stats.lucasChecks++;
if(k%h===0&&J>0){stats.tailCases++;let f=J*e,z=G.get(f-delta)||0n;if(J%Number(pow(p,h))!==0){assert(z!==0n,'tail zero');stats.tailRejected++;}
let vJ=val(BigInt(J),p);if(vJ>=h&&h>=2){let ell=Number(pow(p,vJ-h+1));if(ell<e&&ell<=J){let y=J*e-ell*delta;assert(val(G.get(y)||0n,p)===k+h-1);stats.digitChecks++;}}}
if(p===3&&e>=3){let q=1+2*J;assert(count>=q);stats.rank6PriceChecks++;}
stats.unitCases++;}
console.log(JSON.stringify(stats));
