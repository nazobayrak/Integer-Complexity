console.log(JSON.stringify((()=>{
const mat=[
 [[1,1,1],[-2,-1,4],[2,-4,1]],
 [[1,0,0],[0,1,0],[0,0,5]],
 [[1,0,0],[0,1,0],[0,0,25]],
];
const mask=(r,k)=>Array.from({length:k},(_,i)=>i).filter(i=>r>>i&1);
const tuples=function*(q,k){if(!k){yield [];return;}for(let i=0;i<q;i++)for(const y of tuples(q,k-1))yield [i,...y];};
function mul(A,x,q){return A.map(rr=>((rr.reduce((t,y,i)=>t+y*x[i],0)%q)+q)%q);}
function im(A,q,columns,rows){const seen=new Set(),B=rows.map(j=>columns.map(i=>A[j][i]));for(const x of tuples(q,columns.length))seen.add(mul(B,x,q).join());return seen.size;}
function rank(A,q,m,oracle){
 const I=mask(m&7,3),J=mask(m>>3,3),I2=mask((~m)&7,3),J2=mask((~m>>3)&7,3);
 const expected=im(A,q,I,J2)*im(A,q,I2,J);
 const supports=new Map();
 for(const x of oracle){const L=[...I.map(i=>x[i]),...J.map(i=>x[3+i])].join();
  const R=[...I2.map(i=>x[i]),...J2.map(i=>x[3+i])].join();
  if(!supports.has(L))supports.set(L,[]);
  supports.get(L).push(R);
 }
 // Deduplicate adjacency rows, then check the key disjointness hypothesis directly.
 const distinct=new Map();
 for(const a of supports.values()){a.sort();distinct.set(a.join('|'),a);}
 const seen=new Set();for(const a of distinct.values())for(const y of a){if(seen.has(y))throw Error("Supports overlap");seen.add(y);}
 if(distinct.size!==expected)throw Error("Cut formula and explicit rows differ");
 return expected;
}
const log=(x,p)=>{let k=0;while(x>1){if(x%p)throw Error("not a power");x/=p;k++;}return k;};
const orders=[[0,1,2,3,4,5],[0,3,1,4,2,5],[0,4,2,3,1,5]];
const rows=[];let matched=0;
for(const [a,A] of mat.entries())for(const [q,p] of [[2,2],[4,2],[5,5],[7,7],[25,5]]){
 const oracle=[...tuples(q,3)].map(x=>[...x,...mul(A,x,q)]), rankBy=[];
 // One representative per complementary pair. The last port stays on the right.
 for(let m=1;m<32;m++){const z=rank(A,q,m,oracle);rankBy[m]=z;rankBy[63^m]=z;matched++;}
 const line=orders.map(order=>{let s=0;return order.slice(0,-1).map(i=>log(rankBy[s|=1<<i],p));});
 rows.push({a,q,p,grouped:rankBy[7],line});
}
return {matched,orders,rows};

})()));
