# S51 reversible rotation certificate obstruction

Builds on e7cf839e9618e103790fc8a466f6d5c98b953554 path-cost DP. Fixed ordered positive leaves, occurrence weights, local ordered addition charges; multiplication unused. Root-inclusive internal valuation caps, exact first joint multiplicative-order hit along marked leaf-to-root path with leaf depth zero.

Define graph with vertices all feasible parenthesizations and edges elementary reversible additive rotations at any subtree, requiring both endpoints feasible. Reachability equals connected component by definition; one representative per component is necessary and sufficient to generate all feasible trees via such rotations. A spanning tree of each component suffices as a finite edge certificate, but this does not give a bound on certificate size or a way to find it without enumeration. One cheapest representative per DP state need not suffice. This claim is about reconstruction of all feasible representatives (or reaching optimum from any feasible seed), not the DP's ability to return a single cheapest witness via backpointers.

Example ordered leaves [2,2,4,4], weights [1,2,3,1], mark first occurrence, c+(x,y)=1+x, c*=2 unused. Primes 5,7, orders modulo 25,49 target (20,42), caps (0,0), exact first hit 2. All roots 12. In enumeration order A=a+(b+(c+d)), B=a+((b+c)+d), C=(a+b)+(c+d), D=(a+(b+c))+d, E=((a+b)+c)+d. Graph cycle A-B-D-E-C-A. Feasible only C,D, no edge between them, both internal peaks (0,0), path length 2, first hit 2, same completed H state. Costs 20 and 22. Thus even tracking exact peaks and full marked depth does not restore connectivity. All five trees have same leaves/value/counts. No extra cost cap is needed for obstruction; imposing one cannot connect them. Proof by exhaustive five shapes (root split sizes 1+3,2+2,3+1) and explicit adjacency. Minimal leaf count: n<=2 has at most one tree, n=3 has two trees joined by a rotation, so every nonempty induced feasible subgraph connected. Four leaves is minimal by size, not label magnitude.

If intermediate trees may be infeasible, standard rotations connect all ordered parenthesizations: repeatedly rotate ((A+B)+C) to A+(B+C) at root until left child is a leaf, then recurse on right child. Root left leaf count strictly decreases in each root rotation, recursion decreases tree size. Reversibility gives paths between any pair, but this does not preserve caps, hit or cost. Here C-E-D gives a two-step bridge violating hit depth at E. A macro allowing such bridges is outside the elementary feasible graph. DP backpointers already reconstruct a minimum witness without enumeration; this counterexample does not refute them or all possible compressed certificates. No claim of disconnection for arbitrary macro rotation bases.

Executed replay:
```js
const assert=x=>{if(!x)throw Error('mismatch')};
const shapes=n=>n===1?[0]:Array.from({length:n-1},(_,i)=>i+1).flatMap(k=>shapes(k).flatMap(a=>shapes(n-k).map(b=>[a,b])));
function rot(t){if(t===0)return [];const [a,b]=t;return [...(a===0?[]:[[a[0],[a[1],b]]]),...(b===0?[]:[[[a,b[0]],b[1]]]),...rot(a).map(x=>[x,b]),...rot(b).map(x=>[a,x])]}
function ord(x,m){let y=1;for(let i=1;i<=m;i++){y=y*x%m;if(y===1)return i}return null}
const hit=x=>ord(x,25)===20&&ord(x,49)===42;
function v(x,p){let k=0;while(x%p===0){x/=p;k++}return k}
const a=[2,2,4,4],w=[1,2,3,1],m=0;
function ev(t){let i=0;function f(t){if(t===0){let j=i++,x=a[j];return {x,P:[0,0],D:j===m?0:null,t:j===m&&hit(x)?0:Infinity,c:w[j],path:j===m?[x]:[]}}let L=f(t[0]),R=f(t[1]),x=L.x+R.x,M=L.D!==null?L:R,D=M.D===null?null:M.D+1;return {x,P:[5,7].map((p,k)=>Math.max(L.P[k],R.P[k],v(x,p))),D,t:D===null?Infinity:Math.min(M.t,hit(x)?D:Infinity),c:L.c+R.c+1+L.x,path:D===null?[]:[...M.path,x]}}return f(t)}
const T=shapes(4),E=T.map(ev),adj=T.map(t=>rot(t).map(x=>T.findIndex(y=>JSON.stringify(y)===JSON.stringify(x))).sort((a,b)=>a-b));
assert(T.length===5&&JSON.stringify(adj)==='[[1,2],[0,3],[0,4],[1,4],[2,3]]');
const feasible=E.map((e,i)=>e.t===2&&e.P.every(x=>x===0)?i:-1).filter(i=>i>=0);
assert(feasible.join()==='2,3'&&E[2].c===20&&E[3].c===22&&E[2].D===2&&E[3].D===2);
assert(feasible.every(i=>adj[i].every(j=>!feasible.includes(j))));
assert(shapes(1).length===1&&shapes(2).length===1&&shapes(3).length===2&&rot(shapes(3)[0]).length===1);
console.log(JSON.stringify({E,adj,feasible,orders:[2,4,8,12].map(x=>[x,ord(x,25),ord(x,49)])}));
```
Output: {"E":[{"x":12,"P":[1,0],"D":1,"t":1,"c":18,"path":[2,12]},{"x":12,"P":[1,0],"D":1,"t":1,"c":20,"path":[2,12]},{"x":12,"P":[0,0],"D":2,"t":2,"c":20,"path":[2,4,12]},{"x":12,"P":[0,0],"D":2,"t":2,"c":22,"path":[2,8,12]},{"x":12,"P":[0,0],"D":3,"t":3,"c":24,"path":[2,4,8,12]}],"adj":[[1,2],[0,3],[0,4],[1,4],[2,3]],"feasible":[2,3],"orders":[[2,20,21],[4,10,21],[8,20,7],[12,20,42]]}

No external novelty claim or specialized complexity targets. Only this new file written.