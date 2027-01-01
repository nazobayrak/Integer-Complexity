// Signed tropical leading-digit and unit-trinomial carry-strip controls.
'use strict';
const assert=(x,m)=>{if(!x)throw Error(m||'assertion')};
const gcd=(a,b)=>{while(b)[a,b]=[b,a%b];return a},pow=(p,h)=>BigInt(p)**BigInt(h),mod=(x,m)=>(x%m+m)%m;
function val(x,p){if(!x)return Infinity;let q=BigInt(p),v=0;while(x%q===0n){x/=q;v++;}return v;}
function eg(a,b){if(!b)return[a,1n,0n];let[g,x,y]=eg(b,a%b);return[g,y,x-(a/b)*y];}
function inv(a,m){let[g,x]=eg(a,m);assert(g===1n);return mod(x,m);}
function bin(j,l){if(l<0||l>j)return 0n;let v=1n;for(let i=1;i<=l;i++)v=v*BigInt(j-i+1)/BigInt(i);return v;}
function sparseInverse(F,u,v,p,a,b){let M=pow(p,a+b),I=inv(u,M),z=new Map([[0,v]]),out=new Map(z);for(let j=1;j<a+b;j++){let n=new Map;for(let[x,w]of z)for(let[y,c]of F){let e=x+y,r=mod((n.get(e)||0n)-w*c*I,M);if(r)n.set(e,r);else n.delete(e);}z=n;for(let[x,w]of z){let r=mod((out.get(x)||0n)+w,M);if(r)out.set(x,r);else out.delete(x);}if(!z.size)break;}return out;}
let S={profiles:0,stripChecks:0,stripForbidden:0,ratioFixtures:0,topDerived:0,tailResidueMatches:0,tailExactMatches:0,ratioRejected:0,unitCases:0,subunitCases:0};
let seed=9427;function rnd(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return(seed>>>8)%n;}
function randomUnit(p,h){let x=1n+BigInt(rnd(Number(pow(p,h)-1n)));while(x%BigInt(p)===0n)x--;return x;}
for(let run=0;run<2200;run++){let p=[2,3,5][rnd(3)],h=1+rnd(4),k=1+rnd(18),s=1+rnd(7),e=s+1+rnd(8-s),g=gcd(s,e),E=e/g,D=(e-s)/g,ell=1+Math.floor(h*s/e)+rnd(Math.max(1,h-Math.floor(h*s/e)));ell=Math.min(ell,h);let gap=ell*E-h*(s/g);if(gap<=0)continue;let w=h===ell?1n:randomUnit(p,h-ell),u=randomUnit(p,h),v=randomUnit(p,k),F=[[s,pow(p,ell)*w],[e,pow(p,h)]],G=sparseInverse(F,u,v,p,h,k),M=pow(p,h+k);S.profiles++;
for(let j=1;j<=Math.floor((h+k-1)/ell);j++)for(let l=0;l<=Math.min(j,E-1);l++){let price=h*j-(h-ell)*l,lambda=val(bin(j,l),p),V=price+lambda;if(lambda>=gap||V>=h+k)continue;let y=j*e-l*(e-s),z=G.get(y)||0n;assert(val(z,p)===V,'weighted strip');let digit=mod(v*mod((-inv(u,M))**BigInt(j),M)*w**BigInt(l)*(bin(j,l)/pow(p,lambda)),BigInt(p));assert(mod(z/pow(p,V),BigInt(p))===digit,'weighted digit');S.stripChecks++;if(V>k)S.stripForbidden++;}
}
function Rcoef(p,h,ell,u,w,s,e,j,l,k){let q=pow(p,h+k),g=gcd(s,e),E=e/g,D=(e-s)/g,price=h*j-(h-ell)*l,gap=ell*E-h*(s/g),sum=0n,U=inv(u,q);for(let m=0;price+m*gap<h+k;m++){let j0=j+m*D,l0=l+m*E;if(l0>j0)break;sum=mod(sum+mod((-U)**BigInt(j0),q)*pow(p,price+m*gap)*w**BigInt(l0)*bin(j0,l0),q);}return sum;}
for(let p of [2,3,5])for(let h=1;h<=4;h++)for(let J=1;J<=18;J++)for(let s=1;s<5;s++)for(let e=s+1;e<=8;e++)for(let ell=1;ell<=h;ell++){if(gcd(s,e)!==1)continue;let gap=ell*e-h*s;if(gap<=0)continue;let k=h*J,u=randomUnit(p,h),w=ell===h?1n:randomUnit(p,h-ell),M=pow(p,h+k),top=Rcoef(p,h,ell,u,w,s,e,J,0,k),tail=Rcoef(p,h,ell,u,w,s,e,J,1,k),v=inv(top/pow(p,k),pow(p,h));assert(val(top,p)===k);S.ratioFixtures++;if(ell===h)S.unitCases++;else S.subunitCases++;
assert(mod(v*top,M)===pow(p,k),'top fixed');S.topDerived++;
let q=pow(p,Math.min(gap,h)),W=k-h+ell,t=mod(v*tail,M),desired=pow(p,k)-pow(p,W)*w,condition=mod(BigInt(J+1)*w-pow(p,h-ell),q)===0n;
if(mod(t-desired,pow(p,W)*q)===0n){assert(condition,'ratio congruence');S.tailResidueMatches++;}else{assert(!condition,'ratio converse residual');S.ratioRejected++;}
if(t===desired){assert(condition);if(ell<h)assert(J%p===p-1);else assert(J%Number(pow(p,h))===0);S.tailExactMatches++;}
}
console.log(JSON.stringify(S));
