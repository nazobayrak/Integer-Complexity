# S51 path-cost interval DP (Dec 15)

Source: S51 equal-peaks first-hit note at 9dfa394b35fa5fd04f0e734458502691f99a638e. Fixed ordered positive leaf labels a_i and declared occurrence weights w_i, additive binary parenthesizations only, marked occurrence m. Local addition charge c(x,y) is any fixed finite nonnegative function of ordered operand values; separately declared multiplication charge is unused. Root-inclusive internal valuation caps v_p<=B_p and v_r<=B_r at every internal node. Leaves excluded from caps (can separately test leaves if desired). Hit predicate J(x) is fixed exact pair of multiplicative orders at prime-power moduli, nonunits fail. Leaf depth 0, bottom-up. Require finite exact first hit h>=0. No literal-one complexity.

Interval value S(i,j)=sum of leaves in half-open interval is independent of shape. Hence both root cap and hit predicate and split charge can be determined without storing numerical values or peaks. For fixed caps, reject any internal interval whose sum violates either cap. Unmarked intervals need just minimum cost U. Marked interval states: H (first hit already occurred exactly at h), or P_d (no hit yet, marked path length d<h). Reject all other states: a first hit at wrong depth cannot be undone, and absence of hit at depth >=h cannot be repaired. No separate depth in H: future ancestors never change the first hit. Thus at most h+1 states for marked interval, one for unmarked; sufficient target-specific compression of the generic (D,tau) pair. Not a universal information-theoretic minimality claim: states can merge further for a fixed instance with restricted possible continuations.

Base leaf cost w_i. Unmarked U; marked H if J(a_i) and h=0, pending P_0 if not J(a_i) and h>0, otherwise impossible. For split k, combine minimum costs plus c(S(i,k),S(k,j)). If unmarked both children U -> U; otherwise exactly one marked child. H -> H; P_d -> H if parent hits and d+1=h; P_d -> P_(d+1) if parent does not hit and d+1<h; reject otherwise. Check parent caps regardless of state. Take min for each state over splits. Answer H at full interval, infinity if absent. Store backpointer if witness desired.

Proof by induction on interval length. Every parenthesization has unique split, child states computed exactly, and parent sum/cost determined by split. All valid child combinations with same state are interchangeable under every allowed ancestor continuation: pending states know exactly the next hit depth, H already has immutable correct first hit, U contains no mark. Replacing child by cheaper same state preserves all constraints. Conversely each finite candidate combines realizable child trees, so no spurious minimum. Complexity O(n^3*(h+1)) time, O(n^2*(h+1)) space since at most one marked child; for h>n-1 immediate infeasibility. Prefix sums give constant-time interval sums in arithmetic-operation model; precompute predicates per interval (bit complexity and modular order cost extra). Can omit unmarked states on marked intervals and vice versa. For h=0 only H needed. For infinity target just one marked no-hit state with reject on any hit.

Necessity in a continuation sense: different pending depths d<e<h respond differently to a continuation of h-e ancestors whose first hit is at its last node: P_e accepts, P_d hits too soon. H differs from pending on empty continuation (accept vs reject). This is a minimal automaton over arbitrary binary hit/no-hit continuation words, not a claim all such words occur in every additive instance or all depths reachable in each interval. Fixed interval values/caps may eliminate states; do not claim absolute smallest across restricted grammars.

Strict cost/peak-only pruning failure: previous ordered leaves [5,6,6], mark middle, p=5,r=7, moduli 25,49, J orders (20,42), caps (0,0), h=2, declared weights [2,3,3]. Change declared addition rate to c(x,y)=1+x (ordered local cost, positive); multiplication rate 2 unused. Right 5+(6+6) cost 8+7+6=21, peaks (0,0), first hit 1. Left (5+6)+6 cost 8+6+12=26, peaks (0,0), first hit 2. Both value 17, same path length 2, same operation counts, internal order peaks (20,42). Cost/peak-only dominance deletes unique feasible answer of cost 26. This is a strict failure even if retaining ties. The target-aware DP discards wrong hits immediately. A generic cost/peak-only scheme that checks exact first hit only after pruning is invalid.

Replay executed in full below; compares independent exhaustive tree enumeration with DP for every mark, h=0..n-1 and five cap pairs on six fixed ordered leaf arrays of sizes 3..7. Counts: 720 queries. Enumeration counts repeated across queries, not distinct trees. Exact small integer arithmetic. No arbitrary cost family computational claim; theorem covers local costs. No external novelty claim.

```js
const assert=(x)=>{if(!x)throw Error('mismatch')};
function ord(x,m){let y=1;for(let i=1;i<=m;i++){y=y*x%m;if(y===1)return i}return null}
function v(x,p){let k=0;while(x%p===0){x/=p;k++}return k}
const hit=x=>ord(x,25)===20&&ord(x,49)===42;
const charge=(x,y)=>1+x;
function run(a,w,m,h,cap){
 const n=a.length,S=[0];for(const x of a)S.push(S.at(-1)+x);
 const sum=(l,r)=>S[r]-S[l],marked=(l,r)=>l<=m&&m<r;
 const ok=x=>v(x,5)<=cap[0]&&v(x,7)<=cap[1];
 const memo=new Map();
 function dp(l,r){
  const key=l+':'+r;if(memo.has(key))return memo.get(key);
  const M=new Map(),put=(s,c)=>{if(c<(M.get(s)??Infinity))M.set(s,c)};
  if(r-l===1){
   if(!marked(l,r))put('U',w[l]);
   else if(hit(a[l])){if(h===0)put('H',w[l]);}
   else if(h>0)put(0,w[l]);
  }else if(ok(sum(l,r))){
   for(let k=l+1;k<r;k++)for(const [s,c] of dp(l,k))for(const [t,d] of dp(k,r)){
    let z=s==='U'?t:s;
    if(z!=='U'&&z!=='H'){
     const j=z+1;
     if(hit(sum(l,r))){if(j!==h)continue;z='H';}
     else {if(j>=h)continue;z=j;}
    }
    put(z,c+d+charge(sum(l,k),sum(k,r)));
   }
  }
  memo.set(key,M);return M;
 }
 function enumerate(l,r){
  if(r-l===1)return [{c:w[l],D:marked(l,r)?0:null,t:marked(l,r)&&hit(a[l])?0:Infinity,P:[0,0]}];
  const out=[];
  for(let k=l+1;k<r;k++)for(const L of enumerate(l,k))for(const R of enumerate(k,r)){
   const x=sum(l,r),M=L.D!==null?L:R,D=M.D===null?null:M.D+1;
   out.push({c:L.c+R.c+charge(sum(l,k),sum(k,r)),D,t:D===null?Infinity:Math.min(M.t,hit(x)?D:Infinity),P:[0,1].map(i=>Math.max(L.P[i],R.P[i],v(x,[5,7][i])))});
  }return out;
 }
 const E=enumerate(0,n),expected=Math.min(Infinity,...E.filter(x=>x.t===h&&x.P.every((p,i)=>p<=cap[i])).map(x=>x.c));
 const actual=dp(0,n).get('H')??Infinity;assert(actual===expected);
 return {actual,E};
}
let queries=0, feasible=0,trees=0;
for(const a of [[5,6,6],[3,13,30],[2,3,4,5],[6,5,7,12,3],[3,8,6,5,9,4],[2,6,5,8,3,7,4]]){
 const w=a.map((x,i)=>1+i%3);
 for(let m=0;m<a.length;m++)for(let h=0;h<a.length;h++)for(const cap of [[0,0],[1,0],[0,1],[1,1],[2,2]]){
  const r=run(a,w,m,h,cap);queries++;trees+=r.E.length;if(Number.isFinite(r.actual))feasible++;
 }
}
const fail=run([5,6,6],[2,3,3],1,2,[0,0]);assert(fail.actual===26&&fail.E.some(x=>x.c===21&&x.t===1));
console.log({queries,feasible,trees,failure:fail});
```

Executed output summary: {"queries":720,"feasible":158,"trees":42230,"failure":{"actual":26,"E":[{"c":21,"D":2,"t":1,"P":[0,0]},{"c":26,"D":2,"t":2,"P":[0,0]}]}}.
