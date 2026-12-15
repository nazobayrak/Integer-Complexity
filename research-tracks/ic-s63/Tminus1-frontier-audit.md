# S63 — even T−1 product frontier, no marginal gain

Pinned inputs: 6f7de7f9ea5a5a54b94f1492fc9f90bf30b922d2 dyadic-certificates/IC-141-factor5199-add-three/results.json (blockers row for T−1, trial 232), README.md and replay.py; a39475b27f5a20ed8d21541dd23c0a59849bec54 research-tracks/ic-s63/valuation-price-optimal.md. Use audited S63 rational price, not linear extrapolation. N=T−1=1063846660765168474360135184758151440, v2(N)=4.

For each pinned tuple (a,t,u), t=232-L(a), u=232-L(N/a), where L is existing combined magnitude, exact-small, residue and inherited proof screen. The admissible allocations of the full trial are left budget i in [232-t,u] and right budget 232-i. These are screen-admissible, not claimed constructive. Replacing each L by max(L,S63) gives exactly the same interval in all 14 cases.

|Root ID a|v2(a),v2(N/a)|Existing left,right|S63 left,right|Left allocation interval (old=new)|
|---|---|---|---|---|
|2|1,3|2,229|2,225|2..3|
|4|2,2|4,227|4,223|4..5|
|5|0,4|5,227|5,223|5..5|
|8|3,1|6,225|6,221|6..7|
|10|1,3|7,225|7,221|7..7|
|13|0,4|8,224|8,220|8..8|
|16|4,0|8,223|8,219|8..9|
|20|2,2|9,223|9,219|9..9|
|26|1,3|10,222|10,218|10..10|
|40|3,1|11,221|11,217|11..11|
|52|2,2|12,220|12,216|12..12|
|80|4,0|13,219|13,215|13..13|
|104|3,1|14,218|14,214|14..14|
|208|4,0|16,216|16,212|16..16|

Every smaller operand price equals its existing bound, and every cofactor price is exactly four leaves weaker than its existing bound. All 14 roots and all 18 full-budget allocations survive unchanged. No added exclusions. No assertion about other roots, sums, or exponent 141.

## Replay

Save the pinned results.json locally; run this Node.js code with its path as the argument. All comparisons use BigInt; no rounded logarithms. The original results are imported, not independently regenerated from the seven residue tables. This is a matched marginal comparison conditional on those pinned screens; it does not purport to replay their full proof chain.

```js
const fs=require('fs'), j=JSON.parse(fs.readFileSync(process.argv[2],'utf8'));
const N=1063846660765168474360135184758151440n,B=232;
const rows=j.blockers.find(x=>x[0]===String(N)&&x[1]===B)[2].P;
const ids=[2,4,5,8,10,13,16,20,26,40,52,80,104,208];
if(JSON.stringify(rows.map(x=>x[0]))!==JSON.stringify(ids))throw Error('IDs');
function price(n){
 let x=n,v=0;while(x%2n===0n){x/=2n;v++}
 let u=9n**BigInt(v),w=8n**BigInt(v);
 if(v>=10){let t=2n**BigInt(v);u=3n*(t-1n)**3n;w=t**3n}
 let s=1;while(3n**BigInt(s)*w<n**3n*u)s++;
 return [v,s];
}
let count=0,after=0,excluded=0;
for(const [a,t,u] of rows){
 let x=BigInt(a),y=N/x;if(x*y!==N)throw Error('factor');
 let [v,p]=price(x),[w,q]=price(y);
 let l=B-t,r=B-u,L=Math.max(l,p),R=Math.max(r,q);
 if(v+w!==4||p!==l||q!==r-4)throw Error('matched bound');
 count+=Math.max(0,B-r-l+1);after+=Math.max(0,B-R-L+1);
 if(L+R>B)excluded++;
 console.log({a,y:String(y),v:[v,w],old:[l,r],price:[p,q],new:[L,R],left:[L,B-R]});
}
if(count!==18||after!==18||excluded!==0)throw Error('result');
console.log({roots:rows.length,count,after,excluded});
```

Executed equivalent exact-integer comparison on all 14 pinned tuples in this turn. No Codex, Drive, shared index edits or new chats. Only this S63 file written.
