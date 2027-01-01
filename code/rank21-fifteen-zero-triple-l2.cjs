// Fifteen-zero L2 triple sparse-divisibility replay (canonical proof §48).
const P=[1n];for(let i=1;i<=180;i++)P.push(3n*P[i-1]);function gcd(a,b){while(b)[a,b]=[b,a%b];return a}function mass(a){let m=0;while(a){m+=Number(a%3n);a/=3n}return m}function fits(u,h,M,A,B){return u>1n&&u%2n===1n&&u%3n!==0n&&u*B<=A*P[h]&&mass(u)<=M&&u*3n>2n*P[h]}
let stats={},rows=[],shapes=new Map;
function add(key,u,h){if(u%3n===0n||u>=P[h]||u%2n!==1n)return;if(!shapes.has(key))shapes.set(key,new Map);shapes.get(key).set(u+","+h,{u,h})}
for(let h=2;h<=112;h++){
add("O4",2n*P[h-1]+1n,h);
for(let i=2;i<=h;i++)for(let j=i;j<=h;j++)add("O4",2n*P[h-1]+P[h-i]+P[h-j]+1n,h);
if(h>=3){add("O5",8n*P[h-2]+1n,h);for(let i=3;i<=h;i++)for(let j=i;j<=h;j++)add("O5",8n*P[h-2]+P[h-i]+P[h-j]+1n,h);}
if(h>=4)for(let i=4;i<=h;i++)add("O5",23n*P[h-3]+P[h-i]+1n,h);
}
let O4=[...shapes.get("O4").values()].filter(z=>fits(z.u,z.h,5,25n,27n)),O5=[...shapes.get("O5").values()].filter(z=>fits(z.u,z.h,7,79n,81n));
for(let [tag,D,M,A,B] of [["O2/O4/O7",158,21,1n,1n],["O2/O5/O6",116,11,2173n,2187n],["O4/O4/O5",88,7,79n,81n]]){
 let S=[0,0,0,0,0];stats[tag]=S;for(let d=6;d<=D;d++){let a=2n*P[d-1]-1n;let first=[];
 if(tag==="O4/O4/O5"){first=O4.filter(z=>z.h<=d-4&&a%z.u===0n);}else {for(let h=2;h<=d-4;h++){let u=2n*P[h-1]+1n;if(a%u===0n)first.push({u,h});}}
 for(let x of first){S[0]++;let q=a/x.u,remaining=d-x.h;
 let list=tag==="O2/O4/O7"?Array.from({length:Math.max(0,remaining-4)},(_,i)=>({h:i+3,u:8n*P[i+1]+1n})):tag==="O2/O5/O6"?O5:first;
 for(let y of list){if(y.h>remaining-2||y.u===x.u||tag==="O4/O4/O5"&&y.u<x.u)continue;S[1]++;if(q%y.u||gcd(x.u,y.u)!==1n)continue;S[2]++;let z=q/y.u,h=remaining-y.h;if(!fits(z,h,M,A,B)||gcd(z,x.u*y.u)!==1n)continue;S[3]++;let us=[x.u,y.u,z],hs=[x.h,y.h,h];if(us.some((u,i)=>u*P[d]<=a*P[hs[i]]))continue;S[4]++;rows.push({tag,d,us:us.map(String),hs});}
 }}
}
if(rows.length)throw Error('survivor');console.log(JSON.stringify({stats,rows,menus:[O4.length,O5.length]},null,2));
