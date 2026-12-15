# Fourteen-root live census after six child-reuse closures

The [six verified closures](https://github.com/nazobayrak/Integer-Complexity/blob/07044548a9ecbdaa4d7ac2a1149ba22b58914a4a/dyadic-certificates/IC-141-six-child-reuse-closures/README.md) leave 14 product roots from the [inherited R−2 census](https://github.com/nazobayrak/Integer-Complexity/blob/6f7de7f9ea5a5a54b94f1492fc9f90bf30b922d2/dyadic-certificates/IC-141-factor5199-add-three/results.json). None of the exact rows in those six new packets hits either immediate operand of the remaining fourteen roots. This audit computes a restartable **light** screen at parent budget 259: exact small costs through 2,000, scalar growth, and exact at-most maxima modulo 8,27,32,64. No stronger pinned proof is discarded; these are supersets of the stronger live frontiers.

| Smaller divisor | Divisor budgets surviving the light screen | Maximum complementary budget | Complement's smaller additive IDs at that budget |
|---:|---|---:|---|
| 3 | 3–10 | 256 | 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 12 |
| 7 | 6–12 | 253 | 1, 2, 3, 4, 5, 6, 7, 8, 9, 10 |
| 21 | 9–15 | 250 | 1, 2, 3, 4, 5, 6, 7, 8, 9 |
| 197 | 17–22 | 242 | 1, 2, 3, 4, 6 |
| 591 | 20–24 | 239 | 1, 2, 3, 4, 5 |
| 1379 | 23–27 | 236 | 1, 2, 3 |
| 1733 | 23–28 | 236 | 1, 2, 3, 4, 6 |
| 12131 | 28–33 | 231 | 1, 2, 3, 4 |
| 4664509977443441 | 101–105 | 158 | 1, 2, 3, 4, 5, 6 |
| 13993529932330323 | 104–108 | 155 | 1, 2, 3, 4, 5 |
| 32651569842104087 | 107–111 | 152 | 1, 2, 3, 4 |
| 97954709526312261 | 109–114 | 150 | 1, 2, 3, 4, 5, 6 |
| 918908465556357877 | 115–120 | 144 | 1, 2, 3, 4, 5, 6 |
| 2756725396669073631 | 118–123 | 141 | 1, 2, 3, 4, 5, 6 |

Every row gives the exact product pair and complete light-screen allocation list. There are 83 budget allocations, and none of the 14 parent roots is closed by this screen. All complementary additive caps are at most 18. The 1379 branch has only three complementary additive root IDs but a high budget; the six large-divisor branches have substantially lower complement budgets and are natural candidates for independently replayable work. Additive IDs say nothing about proper-product work; prioritize after checking certified factorizations and existing S58/S61 or shared descendants. No new dyadic exponent.

## Replay
Save as replay.js and run node replay.js. All large IDs are strings converted directly to BigInt. It independently checks each product, exact small-cost recurrence, the four residue envelopes, and the inclusive additive cap.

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
const results=targets.map(([d,e])=>{const x=BigInt(d),y=BigInt(e);if(x*y!==N)throw Error('identifier');let a=[];for(let b=1;b<B;b++)if(ok(x,b)&&ok(y,B-b))a.push(b);if(!a.length)return [d,[],null,null];return [d,a,add(x,a.at(-1)),add(y,B-a[0])];});
console.log(JSON.stringify(results));
```
