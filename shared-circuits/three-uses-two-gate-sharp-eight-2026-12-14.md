# Three uses of a two-gate helper: sharp determinant eight

Independent scheduled synthesis | 2026-12-14 UTC. Using the forest and two-colored matching proof from the ordinary [IC-S03 project note](https://github.com/nazobayrak/Integer-Complexity/blob/207b66dc7429de4611753be56179713c2214a882/research-tracks/ic-s03/three-use-determinant.md), I obtain the exact upper bound **8** for one output, a single two-gate tree helper reused exactly three times, and no other reuse. A genuine cancellation-cluster matrix attains the bound.

## Independent upper-bound verifier

In IC-S03's reduction a nonzero minor selecting h helper wire columns yields n=h+1 starts in *each* of three copies, two directed matching edges from copy 1 for each start, and 2n−1 potential components after contracting the original path forest. The earlier endpoint argument applies: if a contracted helper vertex contains neither the helper root nor a source leaf, its three copies make a disconnected matching component (each of its reduced potentials is isolated from the original path-forest rows). Thus h≤3 for a two-gate binary helper, and n≤4. Every potential component touches an endpoint when the matching multigraph is connected, so enumerate all partitions of the 3n labeled endpoints into 2n−1 nonempty blocks, ignoring only disconnected graphs (determinant zero).

Instead of evaluating the expanded determinant directly, take any spanning tree of the two-color multigraph. Its reduced incidence minor is ±1. The graph has two extra edges. Subtract each extra edge's signed tree path incidence row; after eliminating the reduced incidence part, the residual determinant is the 2×2 determinant of the two extra edges' color counts minus the signed path counts, respectively. This is an independent exact evaluator. The restricted-growth-string enumeration, with copy 1 labeled first, is exhaustive.

| n | Partitions | Connected partitions | Maximum magnitude | Attaining partitions |
|---:|---:|---:|---:|---:|
| 2 | 90 | 84 | 3 | 2 |
| 3 | 6,951 | 5,913 | 5 | 18 |
| 4 | 627,396 | 482,544 | 8 | 72 |

The n=3 row reproduces the project's separately enumerated sharp result for one helper gate. n=1 corresponds to no selected helper wires, so the ordinary network bound is one. The table proves an upper bound for real minors without assuming all abstract partitions can occur.

## Genuine witness

Let (P_i=2^{iD}) with D=80. Build H=P₂+P₃+P₇ in two gates, then G₁=H+P₁₁, G₂=H+P₁ and G₃=H−1. Evaluate the following from left to right, one gate per displayed binary operation after the three G gates:
`P₁₄ + G₁ + P₈ + P₆ − 2^D G₂ − 2^(4D) G₃`.
There are ten gates in all, every intermediate is positive, H alone has multiple outgoing uses, and the output is P₁₄. The shifts a=D and b=4D outgoing from G₂ and G₃, and x=2D,y=3D,z=7D on the three leaves of H, are the selected columns.

After subtracting the target term, there are exact opposite-sign pairs at exponents D times 2,3,4,6,7,8,11,14, and no other terms. The gap D=80 is larger than the cluster threshold g=13. Take the rows from exponents 2D,3D,7D,4D,11D in that order:
```
[ -1,  0,  1,  0,  0 ]
[ -1,  0, -1,  1,  0 ]
[  0, -1,  0, -1,  1 ]
[ -1,  1,  0, -1,  0 ]
[  0, -1,  0,  0, -1 ]
```
Their determinant is +8. These are genuine clusters, not parent-choice feasibility claims on a modulus or a statement about the minimum gates for P₁₄ (which is a free shift). For this topology, the Mersenne lifting period can use lcm(1,…,8)=840 rather than 720720 from the bound 16.

## Replay and open scope

Executed the two JavaScript snippets below: the first checks every abstract endpoint partition in the three bounded rows; the second, written as a function body, verifies the genuine witness and the earlier t=1 determinant. No claim for sharpness with t≥3, multiple helpers, or shared nodes within the helper. No Drive or shared index edits.

~~~js

function enumBound(n){
const V=2*n-1, L=3*n, labels=new Int8Array(L);
let max=0,witness,hits=0,count=0,connected=0;
const hist={};
function evalcase(){
 count++;const pa=new Int8Array(V);for(let i=0;i<V;i++)pa[i]=i;
 const root=i=>{while(i!==pa[i])i=pa[i];return i;};
 const adj=Array.from({length:V},()=>[]),more=[];
 for(let col=0;col<2;col++)for(let i=0;i<n;i++){
   const a=labels[i],b=labels[(col+1)*n+i];
   const A=root(a),B=root(b);
   if(A===B){more.push([a,b,col]);if(more.length>2)return;}
   else{pa[B]=A;adj[a].push([b,col,1]);adj[b].push([a,col,-1]);}
 }
 connected++;
 function coeff(a,b,col){
  const seen=new Uint8Array(V),stack=[[a,0,0]];seen[a]=1;
  while(stack.length){const [u,x,y]=stack.pop();if(u===b)return [(col===0?1:0)-x,(col===1?1:0)-y];for(const [v,c,s] of adj[u])if(!seen[v]){seen[v]=1;stack.push([v,x+(c===0?s:0),y+(c===1?s:0)]);}}
  throw Error('not connected');
 }
 if(more.length!==2)throw Error('bad cycle rank');
 const [a,b]=coeff(...more[0]),[c,d]=coeff(...more[1]);
 const q=Math.abs(a*d-b*c);hist[q]=(hist[q]??0)+1;
 if(q>max){max=q;witness=Array.from(labels);hits=0;}
 if(q===max)hits++;
}
function dfs(i,num){
 if(num+L-i<V)return;
 if(i===L){evalcase();return;}
 for(let j=0;j<Math.min(num+1,V);j++){labels[i]=j;dfs(i+1,Math.max(num,j+1));}
}
dfs(1,1);return {n,V,L,max,hits,count,connected,witness,hist};
}
console.log([2,3,4].map(enumBound));
~~~

~~~js

const A=(u)=>{if(!u)throw Error('check failed');};
function det(M){
 if(M.length===0)return 1;
 return M[0].reduce((d,x,i)=>d+((i%2)?-1:1)*x*det(M.slice(1).map(r=>r.filter((_,j)=>i!==j))),0);
}
const D=80,P=i=>1n<<BigInt(i*D);
const H=P(2)+P(3)+P(7),G1=H+P(11),G2=H+P(1),G3=H-1n;
const T=P(14),F1=T+G1,F2=F1+P(8),F3=F2+P(6),F4=F3-P(1)*G2,F5=F4-P(4)*G3;
A(G2>0n&&G3>0n&&F4>0n&&F5===T);
const pars=[1,4,2,3,7];
const plus=[[0,0,1,0,0],[0,0,0,1,0],[0,0,0,0,1]];
const terms=[];
for(const x of plus)for(const [i,sgn] of [[-1,1],[0,-1],[1,-1]]){
 const v=x.slice();if(i!==-1)v[i]++;
 terms.push([v.reduce((t,p,i)=>t+p*pars[i],0),sgn,v]);
}
const unit=i=>pars.map((_,j)=>Number(j===i)),zero=pars.map(()=>0);
terms.push([11,1,zero],[2,-1,unit(0)],[4,1,unit(1)],[8,1,zero],[6,1,zero],[14,1,zero],[14,-1,zero]);
const rows=[];
for(const ex of [2,3,7,4,11,8,6,14]){
 const both=terms.filter(x=>x[0]===ex);A(both.length===2&&both[0][1]+both[1][1]===0);
 const p=both.find(x=>x[1]===1)[2],m=both.find(x=>x[1]===-1)[2];
 rows.push(p.map((a,i)=>a-m[i]));
}
A(terms.length===16);
const g=(2**10+(14*D+1)).toString(2).length+1;A(D>g);
const major=rows.slice(0,5);A(Math.abs(det(major))===8);
const m1=[[-1,0,1,0],[-1,0,-1,1],[1,-1,0,1],[0,1,0,1]];A(det(m1)===5);
return {major,det:det(major),g};
~~~

Next: prove a sharp analytic bound depending on n using the two types of cores (theta graph or a pair of cycles) and constraints on shared tails. The finite sequence 3,5,8 alone does not identify the general law.
