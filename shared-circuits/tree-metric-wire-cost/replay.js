// Node 18+. Port labels are x0,x1,x2,y0,y1,y2.
const got=(function replay(){
const W=[[1,1,1],[-2,-1,4],[2,-4,1]], I=[[1,0,0],[0,1,0],[0,0,1]];
const masks=[...Array(64).keys()], ports=[0,1,2,3,4,5], bit=(m,i)=>m>>i&1;
const choose=(ls,r)=>!r?[[]]:ls.flatMap((x,i)=>choose(ls.slice(i+1),r-1).map(t=>[x,...t]));
const det=A=>A.length===1?A[0][0]:A[0].reduce((s,x,j)=>s+(-1)**j*x*det(A.slice(1).map(l=>l.filter((_,k)=>k!==j))),0);
function inv(M, rows, cols,p){
 let before=0,out=[];
 for(let j=1;j<=Math.min(rows.length,cols.length);j++){
  let v=Infinity;for(const s of choose(rows,j))for(const t of choose(cols,j)){
   let d=Math.abs(det(s.map(i=>t.map(k=>M[i][k]))));if(!d)continue;
   let n=0;while(d%p===0){d/=p;n++;}v=Math.min(v,n);
  }
  if(!Number.isFinite(v))break;out.push(v-before);before=v;
 }return out;
}
function image(M, rows, cols,p){const vals=new Set();
 function rec(j,v){if(j===cols.length){vals.add(v.join(','));return;}
  for(let x=0;x<p;x++)rec(j+1,v.map((y,i)=>((y+x*M[rows[i]][cols[j]])%p+p)%p));
 }rec(0,rows.map(()=>0));return vals.size;}
const modes={
 star:[[0],[1],[2],[3],[4],[5]],
 threePairs:[[0],[1],[2],[3],[4],[5],[0,1],[2,3],[4,5]],
 caterpillar:[[0],[1],[2],[3],[4],[5],[0,1],[0,1,2],[4,5]],
 line:[[0],[0,1],[0,1,2],[0,1,2,3],[0,1,2,3,4]],
};
function splits(m){let xs=[0,1,2].filter(i=>bit(m,i)),ys=[0,1,2].filter(i=>bit(m,i+3));return[[[0,1,2].filter(i=>!ys.includes(i)),xs],[ys,[0,1,2].filter(i=>!xs.includes(i))]];}
const out={},perms=choose(ports,6).flatMap(()=>{function rec(a){return a.length===6?[a]:ports.filter(x=>!a.includes(x)).flatMap(x=>rec([...a,x]));}return rec([]);});let checks=0;
for(const p of [5,7]){
 const boundary=[W,I].map(M=>masks.map(m=>{
  const cs=splits(m),v=cs.flatMap(([r,c])=>inv(M,r,c,p));
  const product=cs.reduce((z,[r,c])=>z*image(M,r,c,p),1);
  if(p**v.filter(x=>x===0).length!==product)throw Error('cut image');checks++;return v;
 }));
 out[p]={maxFiniteValuation:Math.max(...boundary.flat(2))};
 for(const [name,S] of Object.entries(modes)){let best={};for(const k of [1,2,3]){
  const total=(v,pms)=>S.reduce((z,s)=>z+boundary[v][s.reduce((m,i)=>m|(1<<pms[i]),0)].reduce((u,x)=>u+Math.max(0,k-x),0),0);
  const costs=perms.map(x=>total(0,x)),lo=Math.min(...costs),hi=Math.max(...costs);
  best[k]={lo,hi,minimizers:costs.filter(x=>x===lo).length,hidesInTotal:perms.filter((x,i)=>total(1,x)===costs[i]).length};
 }out[p][name]=best;}
}
return {checks,placements:perms.length,out};
})();
if(JSON.stringify(got)!=="{\"checks\":256,\"placements\":720,\"out\":{\"5\":{\"maxFiniteValuation\":1,\"star\":{\"1\":{\"lo\":6,\"hi\":6,\"minimizers\":720,\"hidesInTotal\":720},\"2\":{\"lo\":12,\"hi\":12,\"minimizers\":720,\"hidesInTotal\":720},\"3\":{\"lo\":18,\"hi\":18,\"minimizers\":720,\"hidesInTotal\":720}},\"threePairs\":{\"1\":{\"lo\":10,\"hi\":12,\"minimizers\":48,\"hidesInTotal\":240},\"2\":{\"lo\":22,\"hi\":24,\"minimizers\":48,\"hidesInTotal\":192},\"3\":{\"lo\":34,\"hi\":36,\"minimizers\":48,\"hidesInTotal\":192}},\"caterpillar\":{\"1\":{\"lo\":10,\"hi\":13,\"minimizers\":16,\"hidesInTotal\":208},\"2\":{\"lo\":23,\"hi\":26,\"minimizers\":16,\"hidesInTotal\":144},\"3\":{\"lo\":36,\"hi\":39,\"minimizers\":16,\"hidesInTotal\":144}},\"line\":{\"1\":{\"lo\":6,\"hi\":9,\"minimizers\":16,\"hidesInTotal\":208},\"2\":{\"lo\":15,\"hi\":18,\"minimizers\":16,\"hidesInTotal\":144},\"3\":{\"lo\":24,\"hi\":27,\"minimizers\":16,\"hidesInTotal\":144}}},\"7\":{\"maxFiniteValuation\":1,\"star\":{\"1\":{\"lo\":6,\"hi\":6,\"minimizers\":720,\"hidesInTotal\":720},\"2\":{\"lo\":12,\"hi\":12,\"minimizers\":720,\"hidesInTotal\":720},\"3\":{\"lo\":18,\"hi\":18,\"minimizers\":720,\"hidesInTotal\":720}},\"threePairs\":{\"1\":{\"lo\":12,\"hi\":12,\"minimizers\":720,\"hidesInTotal\":384},\"2\":{\"lo\":24,\"hi\":24,\"minimizers\":720,\"hidesInTotal\":384},\"3\":{\"lo\":36,\"hi\":36,\"minimizers\":720,\"hidesInTotal\":384}},\"caterpillar\":{\"1\":{\"lo\":12,\"hi\":13,\"minimizers\":72,\"hidesInTotal\":216},\"2\":{\"lo\":25,\"hi\":26,\"minimizers\":72,\"hidesInTotal\":216},\"3\":{\"lo\":38,\"hi\":39,\"minimizers\":72,\"hidesInTotal\":216}},\"line\":{\"1\":{\"lo\":8,\"hi\":9,\"minimizers\":72,\"hidesInTotal\":216},\"2\":{\"lo\":17,\"hi\":18,\"minimizers\":72,\"hidesInTotal\":216},\"3\":{\"lo\":26,\"hi\":27,\"minimizers\":72,\"hidesInTotal\":216}}}}}")throw Error('count mismatch');
console.log(JSON.stringify(got,null,2));
