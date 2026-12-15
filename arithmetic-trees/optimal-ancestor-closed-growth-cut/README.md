# Three-state optimization of exact growth cuts

The [shared-slot leading-face cut product](https://github.com/nazobayrak/Integer-Complexity/blob/85e3cff74a8389cba1490535d27fa50278c93758/arithmetic-trees/shared-slot-leading-face-cut-product/README.md) used the exposed sites of a coherent label set. For a scalar value or uniform shell bound we can instead choose **any ancestor-closed set of additive sites**. This can do strictly better, and its optimum needs only three states per tree node. It does not identify a residue face; keep the full coherent label interface wherever residues or downstream witness IDs are needed.

An additive site has the form $P_v+c_v$ with constant addend of stated positive cost $a_v$. Cutting the site deletes $c_v$. If a set of sites $D$ is ancestor-closed among addition nodes, an uncut sum has no cut descendants. The exact original/trimmed ratio is then the product of $1+c_v/P_v$ over the chosen sites, by the same local cancellation and product recursion. Write $\lambda_v=1+c_v/L_v$ for a simultaneous lower bound $L_v$ on the original predecessor throughout the cell. For total saved cost $d=\sum_{v\in D}a_v$ and original budget at most $b$, the exact-screen value for this choice is
$$
 E(b-d)\prod_{v\in D}\lambda_v.
$$
No selected addend contains another selectable site. The preprint's shared indices motivate tracking coherent labels, but this scalar-only optimization does not use the geometric tensor theorem or assign any cost to physical wire reuse.

## Three-state proof

Temporarily use $\bar E(1)=4/3$ and $\bar E(k)=E(k)$ for every $k\ge2$, so $\bar E(k+3)=3\bar E(k)$ for all $k\ge1$. In each state keep the minimum normalized multiplier $q=\prod\lambda_v/3^{\lfloor d/3\rfloor}$ for a fixed $r=d\bmod3$. The final objective in that state is $q\bar E(b-r)$. When two independent subtrees combine their residues $r_1,r_2$, multiply normalized multipliers and divide by 3 exactly if $r_1+r_2\ge3$. This depends on the two residues alone, not on their full saved costs. Hence taking one minimum per residue is sufficient. The same carry rule attaches the cost and factor of a cut root. At an addition node choose either no cut at all there, or cut the node and combine with any child state. At a product node combine the two three-state tables. Constant leaves have just the empty state. The recurrence uses a bounded number of exact rational comparisons and combinations at each node, hence linear arithmetic operation count on the input tree, with no claim about integer bit complexity.

The temporary growth formula can overstate only the case $b-d=1$. All addend costs are positive and the all-cut set is admissible; therefore at most the all-cut set has saved cost $b-1$. Compute its true objective separately when that case occurs. This returns the exact optimum of the original screen even when a normalized representative for its residue was different. The whole argument assumes the trimmed expression retains at least one paid leaf, as the positive grammar does.

## Matched exact replay

On 433 factored templates, compare against **370,011** explicitly enumerated ancestor-closed cuts. All optima and all intermediate residue minima at the root agree; 12 inputs exercise the one-leaf exception. The recurrence examines **22,095** candidate states (it retains at most three per node); these counts are not timing measurements. The cell lower vector and the direct exact-value controls use the same templates. Compared with exhausting only globally coherent exponent-label cuts, the arbitrary ancestor-closed optimum is strictly stronger in 70 templates. It yields one additional exclusion at each of fractions 3/4, 4/5, and 9/10 in this test set, and none at 1/2, 3/5, or 2/3.

For the concrete strict control $(9x+1)(x+3)$ at $x=1$, stated budget 11, the coherent label cut deletes both addends or neither; its best bound is $160/3$. Cut just the left addend instead: pay budget 10, multiply $E(10)=36$ by $10/9$, and obtain the exact scalar bound 40. This does not certify any new integer-complexity value or dyadic exponent.

Save as `replay.js` and run `node replay.js`.

```js
const pow=i=>3n**BigInt(i);
function E(k){if(k===1)return [1n,1n];if(k%3===0)return [pow(k/3),1n];if(k%3===1)return [4n*pow((k-4)/3),1n];return [2n*pow((k-2)/3),1n];}
const Ebar=k=>k===1?[4n,3n]:E(k);
const lt=(a,b)=>a[0]*b[1]<b[0]*a[1],same=(a,b)=>!lt(a,b)&&!lt(b,a);
const empty=[0,1n,1n], mul=([a,n,d],[b,m,e])=>[a+b,n*m,d*e];
function score([d,n,z],b,bar=false){const [u,v]=(bar?Ebar:E)(b-d);return [n*u,z*v];}
function normalized([d,n,z]){return [n,z*pow(Math.floor(d/3))];}
let seed=7812,site=0;
const rnd=n=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return (seed>>>12)%n;};
const costs=[0,1,2,3,4,5,5,6,6,6];
function gen(n,s){
 if(n===0){const c=1+rnd(9);return ['c',c,costs[c]];}
 if(n>1&&rnd(3)!==0){const k=1+rnd(n-1);return ['*',gen(k,s),gen(n-k,s)];}
 const c=1+rnd(9);return ['+',gen(n-1,s),rnd(s),1+rnd(2),c,costs[c],site++];
}
function bind(T,start,end){
 const [m,a,b,i,c,d,id]=T;
 if(m==='c')return {op:m,V:BigInt(a),W:BigInt(a),b,mask:0,all:empty};
 if(m==='*'){
  const l=bind(a,start,end),r=bind(b,start,end);
  return {op:m,l,r,V:l.V*r.V,W:l.W*r.W,b:l.b+r.b,mask:l.mask|r.mask,all:mul(l.all,r.all)};
 }
 const v=bind(a,start,end),q=v.V*pow(start[b]*i),u=v.W*pow(end[b]*i),B=BigInt(c);
 const down=[d,q+B,q];
 return {op:m,l:v,id,V:q+B,W:u+B,b:v.b+3*end[b]*i+d,mask:v.mask|(1<<b),down,all:mul(down,v.all)};
}
function optimize(t,ct){
 const best=[undefined,undefined,undefined];
 function put(v){const r=v[0]%3;ct.dpCandidates++;if(!best[r]||lt(normalized(v),normalized(best[r])))best[r]=v;}
 if(t.op==='c'){put(empty);return best;}
 if(t.op==='+'){
  put(empty);for(const z of optimize(t.l,ct))if(z)put(mul(t.down,z));return best;
 }
 const a=optimize(t.l,ct),b=optimize(t.r,ct);
 for(const i of a)if(i)for(const j of b)if(j)put(mul(i,j));
 return best;
}
function full(t){
 if(t.op==='c')return [empty];
 if(t.op==='+')return [empty,...full(t.l).map(d=>mul(t.down,d))];
 const a=full(t.l),b=full(t.r);return a.flatMap(i=>b.map(j=>mul(i,j)));
}
function label(t,i){
 if(!(t.mask&i)||t.op==='c')return empty;
 if(t.op==='+')return mul(t.down,label(t.l,i));
 return mul(label(t.l,i),label(t.r,i));
}
function best(A){return A.reduce((u,v)=>lt(v,u)?v:u);}
const grid=[[1n,2n],[3n,5n],[2n,3n],[3n,4n],[4n,5n],[9n,10n]],gridExtra=grid.map(()=>0);
const ctr={trees:0,bruteCuts:0,dpCandidates:0,oneCost:0,strictLabel:0,extraHalf:0};
function check(T,start,end,s,isMain){
 const t=bind(T,start,end),c=t.b,A=full(t),D=optimize(t,ctr),B=A.map(z=>score(z,c));
 for(let j=0;j<3;j++){const group=A.filter(v=>v[0]%3===j);if(!group.length){if(D[j])throw Error('empty residue');continue;}
  if(!same(normalized(D[j]),best(group.map(normalized))))throw Error('residue optimum');}
 const out=D.filter(Boolean).map(z=>score(z,c,true));
 if(c-t.all[0]===1){out.push(score(t.all,c));ctr.oneCost++;}
 const opt=best(out);if(!same(opt,best(B))||opt[0]<opt[1]*t.W)throw Error('failed bound');
 const L=best(Array.from({length:1<<s},(_,i)=>score(label(t,i),c)));
 if(lt(opt,L))ctr.strictLabel++;
 const H=E(c);if(2n*opt[0]*H[1]<opt[1]*H[0]&&2n*L[0]*H[1]>=L[1]*H[0])ctr.extraHalf++;
 for(let k=0;k<grid.length;k++){const [a,b]=grid[k];if(b*opt[0]*H[1]<=a*H[0]*opt[1]&&b*L[0]*H[1]>a*H[0]*L[1])gridExtra[k]++;}
 ctr.trees++;ctr.bruteCuts+=A.length;
 if(isMain&&(!same(opt,[40n,1n])||!same(L,[160n,3n])))throw Error('strict control');
}
check(['*',['+',['c',9,6],0,1,1,1,0],['+',['c',1,1],0,1,3,3,1]],[0],[0],1,true);
for(let k=0;k<420;k++){
 const s=2+rnd(5),T=gen(4+rnd(12),s);
 const start=Array.from({length:s},()=>k%11===0?0:rnd(3));
 const end=start.map(x=>x+(k%3?rnd(3):0));
 check(T,start,end,s,false);
}
for(let k=1;k<=12;k++){let T=['c',1,1];for(let j=0;j<k;j++)T=['+',T,0,1,1,1,j];check(T,[0],[0],1,false);}
console.log(JSON.stringify({ctr,gridExtra}));
```
