 "use strict";
const assert=(x,m)=>{if(!x)throw Error(m)};
function sig(n,p,q){let v=0;while(n%p===0n){n/=p;v++}return [v,String(n%p**BigInt(q))]}
function row(e){let s=2n**BigInt(e),x=s+3n,y=s+2n,z=x+y;return {e,children:[sig(x,3n,1),sig(y,3n,1)],sum:String(z),residue:String(z%9n),valuation:sig(z,3n,1)[0],cost:10}}
let rows=[1,3].map(row);assert(JSON.stringify(rows[0].children)===JSON.stringify(rows[1].children),"signature");assert(rows[0].residue==="0"&&rows[1].residue==="3","lift");
let checks=0,orderChecks=0,contexts=0;
for(let p of [2n,3n,5n,7n])for(let q=1;q<=3;q++){let m=p**BigInt(q+1);
for(let x=1n;x<=40n;x++)for(let y=1n;y<=40n;y++){let [v,u]=sig(x,p,q+1),[w,t]=sig(y,p,q+1);let same=x%m===y%m;let predicted=v>=q+1&&w>=q+1||v===w&&v<q+1&&BigInt(u)%p**BigInt(q+1-v)===BigInt(t)%p**BigInt(q+1-v);assert(same===predicted,"valuation signature");checks++;
for(let z=1n;z<=20n;z++){assert(((x+z)%m===(y+z)%m)===same,"translation");contexts++}}
for(let a=2n;a<=8n;a++)if(a%p){let ord=1,r=a%m;while(r!==1n){r=r*a%m;ord++}for(let e=0;e<=12;e++)for(let f=0;f<=12;f++){assert((a**BigInt(e)%m===a**BigInt(f)%m)===((e-f)%ord===0),"order");orderChecks++}}
}
assert((1n+1n)%9n!==0n&&(2n+1n)%9n!==0n,"fixed target failure equivalence");
assert((3n+6n)%9n===0n&&(6n+3n)%9n===0n,"compensating children");
console.log(JSON.stringify({rows,checks,contexts,orderChecks},null,2));
