# IC-S04: four-use determinant quotient and finite bound
Base: shared-circuits/three-copy-determinant-exact-endpoint-parity-2026-12-14.md at 7d22572a78cec0a8c4f0c252704b735ae5dcac56; main has identical blob 35239ca4aa5c6e03f68cea2666801285b701ded1. Also read main research-tracks/ic-s03/three-use-determinant.md and shared-circuits/three-copy-determinant-quadratic-order-2026-12-14.md.

For h>0 selected helper wires unfold four copies, append 3h equalities relative to copy one, contract unselected wires and use unimodular vertex potentials. Original independent endpoint rows form a forest; contracting it leaves 3h+1 components. Write q_v^j=p(v_1)-p(v_j), j=2,3,4, including root. Append three color indicators to these rows. Subtract each color root row from its other rows and expand on indicators to recover the extended determinant up to sign. The quotient has n=h+1 matching triples, 3n edges, 3n-2 vertices; common tails imply equal outgoing counts of all three colors at every vertex. Rank forces connectivity, hence cycle rank three. As in S03, an unexposed contracted helper vertex (neither root nor source leaf) yields an isolated matching component, so n<=t+2. Indicator expansion gives n^3; h=0 is network-only and bounded by one.

Improvement: remove bridges, suppress degree-two vertices, treating isolated cycles as one closed path each. A connected suppressed component of rank r>=2 has minimum degree three and at most 3(r-1) paths, so total rank three gives at most six paths. Let C be cyclic edge count, O=3n-C, L_i path lengths, a_i=(x_i,y_i,z_i) signed color counts, s_i=x_i+y_i+z_i. At internal vertices with equal consecutive traversal signs exactly one cyclic edge is outgoing, requiring two distinct outside outgoing edges by balance. Charges disjoint. Half-adjacent-sign identity gives sum |s_i|<=O/2+6 (endpoint correction at most one per path; isolated cycles none). Transform colors to (s,x-y,y-z), determinant magnitude 3. Last two coordinates of unsigned single edges are (1,0),(-1,1),(0,-1); all pair determinants <=1, so path pair determinants <=L_j L_k. Fundamental cycle-path matrix is totally unimodular (network matrix); Cauchy-Binet and expansion on s give 3|det Q|<=sum_i |s_i| sum_{j<k, j,k!=i} L_j L_k <= (O/2+6) C^2/2. Hence |det Q|<=C^2(3n+12-C)/12 <=(n+4)^3/3 by maximizing the relaxed cubic. Combined bound min((t+2)^3,floor((t+6)^3/3)), strict improvement for t>=8. Not claimed sharp.

t=1: h<=1 bounded by 8 via indicator expansion; h=2 enumerate all S(12,7)=627396 restricted-growth partitions of 12 matching endpoints into seven blocks. This covers abstract quotients, not necessarily realizable path minors. Executed exact integer JS below; histogram 0:302532,1:202404,2:87336,3:19836,4:11136,5:2376,6:1440,7:264,8:72. Maximum 8, example [0,1,2,1,3,4,3,2,5,5,6,0]. Thus genuine D_1<=8; attainment not established. No minimum-adder or literal-one inference.

Replay:
```js
let hist={},count=0,best=0,example;
function rec(a,m){
 if(a.length===12){
 if(m!==6)return;count++;
 let par=Array.from({length:7},(_,i)=>i),adj=Array.from({length:7},()=>[]),extra=[];
 function root(i){while(par[i]!==i)i=par[i];return i}
 for(let c=0;c<3;c++)for(let i=0;i<3;i++){
 let u=a[i],v=a[3+3*c+i],r=root(u),s=root(v);
 if(r!==s){par[r]=s;adj[u].push([v,c,1]);adj[v].push([u,c,-1])}else extra.push([u,v,c])
 }
 let d=0;
 if(extra.length===3){
 let p=Array.from({length:7},()=>[0,0,0]);
 function dfs(u,f){for(let [v,c,s] of adj[u])if(v!==f){p[v]=p[u].slice();p[v][c]+=s;dfs(v,u)}}
 dfs(0,-1);
 let [x,y,z]=extra.map(([u,v,c])=>p[u].map((q,j)=>q-p[v][j]+(j===c?1:0)));
 d=Math.abs(x[0]*(y[1]*z[2]-y[2]*z[1])-x[1]*(y[0]*z[2]-y[2]*z[0])+x[2]*(y[0]*z[1]-y[1]*z[0]));
 }
 hist[d]=(hist[d]||0)+1;if(d>best){best=d;example=a.slice()}return
 }
 if(m+12-a.length<6)return;
 for(let j=0;j<=Math.min(6,m+1);j++)rec([...a,j],Math.max(m,j))
}
rec([0],0);console.log({count,hist,best,example});
```
All entries bounded by 9, determinant arithmetic exact in Number. Disconnected graphs assigned zero by rank. Next: test the 72 extremal partitions for actual path and signed cancellation realization. No Drive or index changes.
