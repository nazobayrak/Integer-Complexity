# IC S24 — full modular distinctness, quantitative gap obstruction

Pinned inputs: b0dcd62bb62d5331da2f88baa65e07c08961a819, research-tracks/ic-s21/noninvertible-period-profile-2026-12-14.md; f7846d49a4a79c4681e5bd32c840f82081afd6c1, shared-circuits/four-copy-parity-grounded-k4-minus-three-2026-12-14.md.

n=4, r=1008. Paths 01,02,03,12,13,23 have effective weights 3,4,4,4,4,5 and ports (2,3),(3,1),(1,2),(0,3),(2,0),(0,1). Ground is first internal vertex of 01 (actual length 4); outer signs (0,1,0,0), virtual ground sign 1. All path parities zero. Smith factors (1,1,1008) inherited from S21 (unit adjugate entry). Solvability iff 1008 divides 72L, i.e. 14 divides L. All solutions H=(-m-55k,-m+k,-2m+72k,0), m=L/14, k=0..1007. Hence 71 spacings, 71568 parameter pairs.

The replay below retains core occurrences except incoming paired ports, retains internal occurrences except incoming port b, skips ground and adds outgoing target L. Incoming target 0 is represented by core 0 port 2. These are exactly 65 representatives of the intended equivalence classes: 22*4+2 occurrences minus 25 edge identifications. Each edge uses disjoint occurrences, so distinct representatives certify all pairwise cluster inequalities.

Results: 388 distinct configurations at L=14; 28656 across all spacings. Maximum minimum circular gap is 7. Thus none meets the source's quantitative gap >= L (or its sufficient large-gap lifting proof). This is not an obstruction to mere distinctness, nor a proof that no alternative lifting argument exists.

Example L=14,k=260: H=(819,259,574,0) mod 1008; P=(434,154,406,182). Target 16385. Independently checked all 25 edges have matching coordinates, opposite signs and exactly their intended two occurrences; 40 singleton clusters remain, all independently completable in the source model. Core signs all zero; internal signs on 01 at j=2,3 are 0,1; on 02 and 03 all zero; on 12 and 13 at j=1,2,3 are 1,0,1; on 23 all zero. Sorted representative residues:
0,14,35,63,70,84,119,154,161,168,175,182,196,217,224,231,238,245,273,308,329,350,378,399,406,413,427,434,441,476,483,490,497,518,532,539,588,595,623,630,644,665,672,686,693,728,735,749,756,777,784,812,833,847,854,889,917,924,931,938,966,973,980,994,1001.
All 2080 unordered representative pairs distinct; circular gap 7. The 130 signed terms after singleton completion do not meet the original sufficient gap proof. No global even extremality or stronger lifting claim.

Replay (JavaScript):
```js
const E=[[0,1,2,3],[0,2,3,1],[0,3,1,2],[1,2,0,3],[1,3,2,0],[2,3,0,1]], w=[3,4,4,4,4,5],r=1008;
const md=x=>(x%r+r)%r;
let count=0,first=0,max=0;
for(let L=14;L<r;L+=14)for(let k=0;k<r;k++){
 let m=L/14,H=[-m-55*k,-m+k,-2*m+72*k,0],d=E.map(([u,v,a,b])=>H[a]-H[b]),P=[-H[2],-H[2]+3*d[0]+L,-H[2]+4*d[1],-H[2]+4*d[2]];
 if(E.some(([u,v],e)=>md(P[v]-P[u]-w[e]*d[e]-(e===0?L:0))))throw Error('cycle');
 let S=[...P.flatMap((p,u)=>H.flatMap((h,i)=>E.some(([a,b,c,e])=>b===u&&e===i)?[]:[p+h])),L];
 for(let e=0;e<6;e++){let [u,v,a,b]=E[e];for(let j=e===0?2:1;j<w[e]+(e===0);j++)for(let i=0;i<4;i++)if(i!==b)S.push(P[u]+j*d[e]+H[i]+(e===0?L-d[e]:0));}
 if(S.length!==65)throw Error('count');
 let A=[...new Set(S.map(md))].sort((a,b)=>a-b);
 if(A.length===65){count++;if(L===14)first++;let gap=Math.min(r+A[0]-A.at(-1),...A.slice(1).map((x,i)=>x-A[i]));max=Math.max(max,gap);}
}
if(count!==28656||first!==388||max!==7)throw Error('result');
console.log({count,first,max});
```
