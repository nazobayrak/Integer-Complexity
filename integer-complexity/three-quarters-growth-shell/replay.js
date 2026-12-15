// node replay.js
const got=(function go(){
const E=b=>b===1?1n:b%3===0?3n**BigInt(b/3):b%3===1?4n*3n**BigInt((b-4)/3):2n*3n**BigInt((b-2)/3);
const H=[new Set(),new Set([1n])],F=[new Set(),new Set([1n])];
for(let b=2;b<=200;b++){
 const z=new Set(),w=new Set(),add=(x)=>{if(4n*x>3n*E(b))z.add(x)};
 for(let i=1;i<=b-i;i++){
  if(b<=8)for(const a of F[i])for(const c of F[b-i]){w.add(a+c);w.add(a*c);}
  else {
   if(4n*(E(i)+E(b-i))>3n*E(b)){if(i!==1)throw Error('unexpected additive');add(E(b-1)+1n);}
   for(const a of H[i])for(const c of H[b-i])add(a*c);
  }
 }
 if(b<=8)for(const v of w)add(v);
 H.push(z);F.push(w);
}
function v3(x){let r=0;while(x%3n===0n){x/=3n;r++;}return [x.toString(),r];}
const types=[];
for(let b=1;b<=8;b++)for(const n of H[b])if(n**3n!==3n**BigInt(b)){
 if(100n**3n*n**3n>97n**3n*3n**BigInt(b))throw Error('small ratio');
 types.push([b,n]);
}
const prefixes=[];
function gen(lo,b,n){prefixes.push([b,n]);for(let i=lo;i<types.length;i++){let [d,z]=types[i],t=n*z,f=b+d;if(27n*t**3n>8n*3n**BigInt(f))gen(i,f,t);}}
gen(0,0,1n);
let total=0,max=0;
for(let b=9;b<=200;b++){
 let c=new Set();
 function push(d,n){if(d<=b&&(b-d)%3===0){let w=n*3n**BigInt((b-d)/3);if(4n*w>3n*E(b))c.add(w);}}
 for(const [d,n] of prefixes){push(d,n);for(let j=3;d+3*j+1<=b;j++)push(d+3*j+1,n*(3n**BigInt(j)+1n));}
 if(c.size!==H[b].size||[...c].some(x=>!H[b].has(x)))throw Error('grammar '+b);
 total+=c.size;max=Math.max(max,c.size);
}
return {types:types.length,prefixes:prefixes.length,total,max,through:200};
})();
if(JSON.stringify(got)!=="{\"types\":13,\"prefixes\":1860,\"total\":2908,\"max\":68,\"through\":200}")throw Error('audit mismatch');
console.log(JSON.stringify(got));
