'use strict';
// Exact open interval cover and last finite inverse cases.
{
// Exact open forbidden-slope interval cover and finite last trinomial cases.
'use strict';
const assert=(x,m)=>{if(!x)throw Error(m||'assert')};
const gcd=(a,b)=>{while(b)[a,b]=[b,a%b];return a},cmp=(a,b)=>a[0]*b[1]-b[0]*a[1],red=(a,b)=>{let g=gcd(a,b);return[a/g,b/g]},luc=(m,l)=>{while(m||l){if(m%3+l%3>=3)return false;m=Math.floor(m/3);l=Math.floor(l/3);}return true};
function cover(J,E){let I=[],P=new Map([['0,1',[0,1]],['1,1',[1,1]]]);for(let l=1;l<E;l++)for(let m=0;m<=J;m++)if(luc(m,l)){let a=[J-m,l],b=[J+1-m,l];if(cmp(a,[1,1])<0&&cmp(b,[0,1])>0){I.push([a,b]);for(let x of [a,b])if(cmp(x,[0,1])>0&&cmp(x,[1,1])<0){let r=red(...x);P.set(r.join(','),r)}}}
let p=[...P.values()].sort(cmp),uncovered=[],inside=x=>I.some(([a,b])=>cmp(a,x)<0&&cmp(x,b)<0);for(let i=0;i<p.length;i++){if(i&&i<p.length-1&&!inside(p[i]))uncovered.push(p[i].join('/'));if(i+1<p.length){let a=p[i],b=p[i+1],m=[a[0]*b[1]+b[0]*a[1],2*a[1]*b[1]];if(!inside(m))uncovered.push('('+a.join('/')+','+b.join('/')+')');}}
return {intervals:I.length,breakpoints:p.length,uncovered};}
let coverRows=[2,5,8,11].map(J=>({J,...cover(J,11)}));assert(JSON.stringify(coverRows.map(x=>x.uncovered))===JSON.stringify([[],[],['1/3','2/3'],[]]));assert(cover(8,14).uncovered.length===0);
const bin=(n,k)=>{let r=1n;for(let i=1;i<=k;i++)r=r*BigInt(n-i+1)/BigInt(i);return r;},v3=x=>{let v=0;while(x%3n===0n){x/=3n;v++;}return v;};
let stats={possible:0,forbidden:0,remain:0},rows=[];
for(let E=11;E<=13;E++)for(let S=1;S<E;S++)if(gcd(S,E)===1)for(let h of [3,6])for(let ell of [h/3,2*h/3]){let q=h-ell,d=ell*E-h*S;if(d<=0||(q>=3&&d>2))continue;stats.possible++;let bad=false;for(let l=0;l<E;l++)for(let m=0;m<=8;m++){let W=h*m+ell*l,v=v3(bin(m+l,l));if(v<d&&8*h<W+v&&W+v<9*h)bad=true;}if(bad){stats.forbidden++;continue;}stats.remain++;rows.push([E,S,h,ell]);}
assert(JSON.stringify(rows)===JSON.stringify([[11,7,3,2],[13,4,3,1]]));
console.log(JSON.stringify({coverRows,cover14:cover(8,14),stats,rows}));
}
{
// Signed tropical leading-digit and unit-trinomial carry-strip controls.
'use strict';
const assert=(x,m)=>{if(!x)throw Error(m||'assertion')};
const gcd=(a,b)=>{while(b)[a,b]=[b,a%b];return a},pow=(p,h)=>BigInt(p)**BigInt(h),mod=(x,m)=>(x%m+m)%m;
function val(x,p){if(!x)return Infinity;let q=BigInt(p),v=0;while(x%q===0n){x/=q;v++;}return v;}
function eg(a,b){if(!b)return[a,1n,0n];let[g,x,y]=eg(b,a%b);return[g,y,x-(a/b)*y];}
function inv(a,m){let[g,x]=eg(a,m);assert(g===1n);return mod(x,m);}
function bin(j,l){if(l<0||l>j)return 0n;let v=1n;for(let i=1;i<=l;i++)v=v*BigInt(j-i+1)/BigInt(i);return v;}
function sparseInverse(F,u,v,p,a,b){let M=pow(p,a+b),I=inv(u,M),z=new Map([[0,v]]),out=new Map(z);for(let j=1;j<a+b;j++){let n=new Map;for(let[x,w]of z)for(let[y,c]of F){let e=x+y,r=mod((n.get(e)||0n)-w*c*I,M);if(r)n.set(e,r);else n.delete(e);}z=n;for(let[x,w]of z){let r=mod((out.get(x)||0n)+w,M);if(r)out.set(x,r);else out.delete(x);}if(!z.size)break;}return out;}
function finiteLast(){let stats={profiles:0,valuationReject:0,supportReject:0,small:0,slotReject:0,numerator:0,coefReject:0,productReject:0,remaining:0},rem=[];for(let [E,S,h,ell]of [[11,7,3,2],[13,4,3,1]]){let q=h-ell,J=8,k=h*J,F=J*E,M=pow(3,h+k),K=pow(3,k);for(let u=1n;u<pow(3,h);u++)if(u%3n)for(let w=1n;w<pow(3,q);w++)if(w%3n){stats.profiles++;let R=sparseInverse([[S,pow(3,ell)*w],[E,pow(3,h)]],u,1n,3,h,k);if([...R.values()].some(x=>val(x,3)>k)){stats.valuationReject++;continue;}let bs=[...R.keys()];if(bs.length>48||bs.some(n=>n>F)||!R.has(F)){stats.supportReject++;continue;}let HH=new Map;for(let y of bs)for(let a of [0,S,E])HH.set(y+a,(HH.get(y+a)||0)+1);let units=bs.filter(y=>val(R.get(y),3)===k);if(HH.size<=44||Math.floor((3*bs.length+units.length+1)/2)<=44){stats.small++;continue;}if(units.some(y=>HH.get(y+E)!==1)||[...HH].some(([y,z])=>y>0&&z===1&&!units.includes(y-E))){stats.slotReject++;continue;}
let rj=j=>{let z=R.get(j*E)||0n;assert(val(z,3)===h*j);return z/pow(3,h*j);},v=inv(rj(J),pow(3,h));for(let m=1;m<J;m++){let r=rj(J-m),b=mod(v*r,pow(3,h*m));assert(b>0n);v=mod(b*inv(r,pow(3,h*(m+1))),pow(3,h*(m+1)));}stats.numerator++;
let G=new Map;for(let[y,z]of R){let w=mod(v*z,M);if(w>K){G=null;break;}G.set(y,w);}if(!G){stats.coefReject++;continue;}
let P=new Map;for(let[y,z]of G)for(let[a,b]of [[0,u],[S,pow(3,ell)*w],[E,pow(3,h)]])P.set(y+a,(P.get(y+a)||0n)+z*b);if(![...P].every(([y,z])=>y===0?z===u*v:z===M)){stats.productReject++;continue;}stats.remaining++;rem.push({E,S,h,ell,u:String(u),w:String(w),v:String(v)});}}
return {stats,rem}}
let ans=finiteLast();if(JSON.stringify(ans)!=="{\"stats\":{\"profiles\":144,\"valuationReject\":144,\"supportReject\":0,\"small\":0,\"slotReject\":0,\"numerator\":0,\"coefReject\":0,\"productReject\":0,\"remaining\":0},\"rem\":[]}")throw Error('finite inverse count mismatch');console.log(JSON.stringify(ans));
}
