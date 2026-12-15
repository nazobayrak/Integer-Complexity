# Reuse six lower-horizon proof packs below the eight open product roots

The [six-closure packet](https://github.com/nazobayrak/Integer-Complexity/tree/8bf0e1b0b8cc186ce0caa4ca5fbc6474fa4891fe/dyadic-certificates/IC-141-six-lower-horizon-closures) reduces the R−2 frontier at parent trial 259 from fourteen to eight. This pass reuses its independently replayed closure rows on the **complements** of those eight surviving product roots, not on the parent roots themselves. The baseline uses maximum at-most budgets from the [four-modulus light census](https://github.com/nazobayrak/Integer-Complexity/blob/3c53ab86210d4e900d8ca8b93b3473ece9a52d7a/dyadic-certificates/IC-141-fourteen-root-light-census/README.md), deliberately a superset of the stronger live frontiers.

| R−2 smaller factor | Complement trial | Light product IDs before → after | Budget allocations before → after | Additive IDs unchanged |
|---:|---:|---:|---:|---:|
| 3 | 256 | 15 → 14 | 80 → 56 | 11 |
| 7 | 253 | 15 → 13 | 75 → 50 | 10 |
| 21 | 250 | 7 → 6 | 32 → 20 | 9 |
| 197 | 242 | 15 → 11 | 49 → 31 | 5 |
| 591 | 239 | 7 → 5 | 20 → 12 | 5 |
| 1379 | 236 | 7 → 5 | 17 → 10 | 3 |
| 1733 | 236 | 15 → 14 | 47 → 33 | 5 |
| 12131 | 231 | 7 → 7 | 24 → 17 | 4 |

On the complete matched light census, product IDs fall **88→75**, budget allocations **344→229**. These must **not** be counted as 13 closures relative to the strongest certificate: some may already be absent there. The 13 are exact removals relative to the pinned light baseline. None of the eight parent root IDs is closed, and no additive budget is strengthened by these imports. Highest fully verified exponent stays 140.

To replay, first verify all six named packs in the [six-closure packet](https://github.com/nazobayrak/Integer-Complexity/tree/8bf0e1b0b8cc186ce0caa4ca5fbc6474fa4891fe/dyadic-certificates/IC-141-six-lower-horizon-closures). Then save the code below as `reuse.js` and run `node reuse.js path/to/six-closure-packet`. Parent R−2 factors are certified by recursive Lucas witnesses, and every complementary proper product is enumerated from those factors. Only rows with the exact same integer target and excluded budget at least the demanded budget are reused. The JSON output records the exact factor pair, previous and surviving allocation lists, and the matching certificate and cutoff for any imported row. The four-modulus baseline and small-cost table are independently regenerated.

```js
const targets=[["3","1843646263106036966066114275185876447253"],["7","790134112759730128314048975079661334537"],["21","263378037586576709438016325026553778179"],["197","28075831417858430955321537185571722547"],["591","9358610472619476985107179061857240849"],["1379","4010833059694061565045933883653103221"],["1733","3191539982295505423080405554274454323"],["12131","455934283185072203297200793467779189"],["4664509977443441","1185749160375801915617199"],["13993529932330323","395249720125267305205733"],["32651569842104087","169392737196543130802457"],["97954709526312261","56464245732181043600819"],["918908465556357877","6019031270943156932067"],["2756725396669073631","2006343756981052310689"]];const B=259,P=[1n],E=[0n,1n];for(let b=1;b<=B;b++)P.push(3n*P.at(-1));for(let b=2;b<=B;b++)E.push(b%3===0?P[b/3]:b%3===1?4n*P[(b-4)/3]:2n*P[(b-2)/3]);
const ms=[8,27,32,64];const tabs=ms.map(m=>{const D=[[],Array(m).fill(0n)];D[1][1]=1n;for(let b=2;b<B;b++){const R=D[b-1].slice();for(let i=1;i<=b-i;i++){const x=D[i],y=D[b-i];for(let a=0;a<m;a++)if(x[a])for(let c=0;c<m;c++)if(y[c]){let j=(a+c)%m,n=x[a]+y[c];if(n>R[j])R[j]=n;j=a*c%m;n=x[a]*y[c];if(n>R[j])R[j]=n;}}D.push(R);}return D;});
const pass=(n,b)=>b>0&&n<=E[b]&&ms.every((m,i)=>n<=tabs[i][b][Number(n%BigInt(m))]);
const S=2000,C=[0,1];for(let n=2;n<=S;n++){let v=n;for(let i=1;i<=n/2;i++)v=Math.min(v,C[i]+C[n-i]);for(let i=2;i*i<=n;i++)if(n%i===0)v=Math.min(v,C[i]+C[n/i]);C.push(v);}
const ok=(n,b)=>n<=BigInt(S)?b>=C[Number(n)]:pass(n,b);
function add(n,b){let t=0n;for(let i=1;i<=b-i;i++)if(E[i]+E[b-i]>=n&&E[i]>t)t=E[i];if(t>n/2n)t=n/2n;
 if(t>BigInt(S))return [String(t),null];
 let ids=[];for(let a=1;a<=t;a++)if(ok(n-BigInt(a),b-C[a]))ids.push(a);
 return [String(t),ids];
}
const N=5530938789318110898198342825557629341759n;
const dir=process.argv[2];if(!dir)throw Error('pass the six-closure packet directory');
const files=["pack4664509977443441.json","pack13993529932330323.json","pack32651569842104087.json","pack97954709526312261.json","pack918908465556357877.json","pack2756725396669073631.json"];const imports=new Map();
for(const p of files){
 const j=require('node:fs').readFileSync(require('node:path').join(dir,p),'utf8').replace(/(?<![\w"])\d+(?![\w"])/g,s=>s.length>12?'"'+s+'"':s);
 for(const [x,b] of JSON.parse(j).proof){const s=String(x);if(!imports.has(s)||imports.get(s)[1]<b)imports.set(s,[p,b]);}}
const witnesses={"1433":[["2","2","2","179"],"3"],"1511":[["2","5","151"],"11"],"1733":[["2","2","433"],"2"],"3023":[["2","1511"],"5"],"4519":[["2","3","3","251"],"3"],"7549":[["2","2","3","17","37"],"2"],"18077":[["2","2","4519"],"2"],"27697":[["2","2","2","2","3","577"],"5"],"329591":[["2","5","23","1433"],"13"],"3145399":[["2","3","29","18077"],"3"],"264213517":[["2","2","3","7","3145399"],"6"],"4664509977443441":[["2","2","2","2","5","73","3023","264213517"],"3"],"165389807681234219":[["2","7549","10954418312441"],"2"],"10954418312441":[["2","2","2","5","273860457811"],"3"],"273860457811":[["2","3","5","27697","329591"],"2"]};
const pgcd=(a,b)=>b?pgcd(b,a%b):a<0n?-a:a;
function ppow(a,e,p){let r=1n;for(;e;e>>=1n,a=a*a%p)if(e&1n)r=r*a%p;return r;}
const pCache=new Map();
function checkPrime(p){
 if(pCache.has(p))return pCache.get(p);
 if(p<=1000n){if(p<2n)return false;for(let z=2n;z*z<=p;z++)if(p%z===0n)return false;return true;}
 const [list,base]=witnesses[p]??[[],0],F=list.map(BigInt),a=BigInt(base);
 const yes=F.every(q=>q<p&&checkPrime(q))&&F.reduce((v,q)=>v*q,1n)===p-1n&&ppow(a,p-1n,p)===1n&&F.every(q=>pgcd(ppow(a,(p-1n)/q,p)-1n,p)===1n);
 pCache.set(p,yes);return yes;
}
const result=targets.slice(0,8).map(([ds,es])=>{
 const x=BigInt(ds),y=BigInt(es);let a=[];for(let b=1;b<B;b++)if(ok(x,b)&&ok(y,B-b))a.push(b);
 const cap=B-a[0];const ar=add(y,cap)[1];
 const matches=ar.map(i=>[i,String(y-BigInt(i)),cap-C[i],imports.get(String(y-BigInt(i)))]).filter(r=>r[3]&&r[3][1]>=r[2]);
 const primes=[3n,7n,197n,1733n,4664509977443441n,165389807681234219n];if(!primes.every(checkPrime)||primes.reduce((i,j)=>i*j,1n)!==N)throw Error("factor source");
 let div=[1n];for(const p of primes)if(y%p===0n)div.push(...div.map(v=>v*p));
 if(div.at(-1)!==y)throw Error("cofactor incomplete");
 let ps=[];for(const q of div)if(q>1n&&q*q<=y&&y%q===0n){const r=y/q,aq=[];for(let t=1;t<cap;t++)if(ok(q,t)&&ok(r,cap-t))aq.push(t);if(aq.length){
 let m=[imports.get(String(q)),imports.get(String(r))];
 let left=aq.filter(t=>(!m[0]||m[0][1]<t)&&(!m[1]||m[1][1]<cap-t));
 ps.push([String(q),String(r),aq,left,m]);
 }}
 return {ds,es,cap,ar,matches,at:imports.get(es),products:ps.length,allocs:ps.reduce((s,t)=>s+t[2].length,0),matched:ps.filter(t=>t[2].length!==t[3].length)};
});console.log(JSON.stringify(result));
```
