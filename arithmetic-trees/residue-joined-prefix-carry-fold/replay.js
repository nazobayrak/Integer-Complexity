
const max=(x,y)=>x>y?x:y;
const digit=x=>{let s=0n;for(;x>0n;x/=3n)s+=x%3n;return s;};
const pow=Array.from({length:256},(_,i)=>3n**BigInt(i));
const gcd=(a,b)=>{while(b)[a,b]=[b,a%b];return a;};
function inv(a,m){let x=1,y=0,M=m;while(m){let t=Math.floor(a/m);[a,m]=[m,a%m];[x,y]=[y,x-t*y];}if(a!==1)throw Error("inverse");return (x%M+M)%M;}
function slots(t){return typeof t==='number'?[t]:typeof t==='string'?[]:t.slice(1).flatMap(slots);}
function evalTree(t,x){if(!Array.isArray(t))return typeof t==='number'?x[t]:BigInt(t);return t.slice(1).reduce((a,k)=>t[0]==='+'?a+evalTree(k,x):a*evalTree(k,x),t[0]==='+'?0n:1n);}
function expand(t){
 if(!Array.isArray(t))return typeof t==='number'?[[1n,[t]]]:[[BigInt(t),[]]];
 if(t[0]==='+')return t.slice(1).flatMap(expand);
 return t.slice(1).reduce((w,t)=>w.flatMap(([c,u])=>expand(t).map(([d,v])=>[c*d,[...u,...v]])),[[1n,[]]]);
}
function fold(t,x,b){
 if(!Array.isArray(t))return typeof t==='number'?[x[t],b[t]]:[BigInt(t),0n];
 let a=t[0]==='+'?0n:1n,d=0n;
 for(const child of t.slice(1)){
  const [u,v]=fold(child,x,b);
  if(t[0]==='+'){a+=u;d=max(d,v);}else{d=max(d*u,a*v);a*=u;}
 }
 return [a,d];
}
function setup(row,H){
 const n=BigInt(row.Q),m=pow[H],M=Number(m), target=Number(n%m), tree=row.tree, l=slots(tree[1]),r=slots(tree[2]);
 const L=[...new Set(l)],R=[...new Set(r)], all=[...L,...R].sort((a,b)=>a-b);
 if(tree.length!==3 || all.some((v,i)=>v!==i)||all.length!==row.low.length)throw Error('binary top/slots');
 const phases=row.low.map(lo=>lo>=H?[lo]:Array.from({length:H-lo+1},(_,i)=>lo+i));
 const terms=expand(tree).map(([c,s])=>[c,s,digit(c)]);
 return {n,m,M,target,tree,L,R,all,phases,terms,H,room:row.room,repeat:l.length+r.length!==all.length};
}
function run(s,fast){
 const {n,m,M,target,tree,L,R,all,phases,terms,H,room,repeat}=s;
 const e=Array(all.length), prefix=[],carry=[],win=[];
 const count={rawVectors:0,localVectors:0,joinQueries:0,joinedVectors:0,terminalChecks:0,naiveVertexEvals:0,foldEvals:0,peakRightRecords:0};
 function enumBy(I,i,c,put){
   if(i===I.length){put(c);return;}
   for(const w of phases[I[i]])if(c+w<=room){e[I[i]]=w;enumBy(I,i+1,c+w,put);}
 }
 function exact(sp,modKnown=false){
  let A=0n,D=0n;
  for(const [c,sl,w] of terms){
    let z=0;for(const i of sl)z+=e[i];
    if(z<H)A+=c*pow[z];else D+=w;
  }
  if(Number(A%m)!==target){if(modKnown)throw Error('bad join');return;}
  count.terminalChecks++;
  const id=e.join(',');prefix.push(id);
  const U=n/m-A/m;
  if(U<0n||digit(U)>D)return;
  const base=e.map(x=>pow[x]),spare=room-sp;
  const boosts=base.map((x,i)=>e[i]>=H?x*(pow[spare]-1n):0n);
  let best;
  if(fast&&!repeat){const [v,d]=fold(tree,base,boosts);best=v+d;count.foldEvals++;}
  else {
    best=evalTree(tree,base);count.naiveVertexEvals++;
    for(const i of all)if(boosts[i]){const w=base[i];base[i]+=boosts[i];best=max(best,evalTree(tree,base));base[i]=w;count.naiveVertexEvals++;}
  }
  carry.push(id+':'+best);if(best>=n)win.push(id);
 }
 if(!fast)enumBy(all,0,0,c=>{count.rawVectors++;exact(c);});
 else{
  const X=Array(all.length);
  function local(I,t){for(const i of I)X[i]=pow[e[i]]%m;return Number(evalTree(t,X)%m);}
  const right=new Map();
  enumBy(R,0,0,c=>{
    count.localVectors++;const res=local(R,tree[2]);
    if(!right.has(res))right.set(res,[]);
    right.get(res).push([c,R.map(i=>e[i])]);count.peakRightRecords++;
  });
  const cached=new Map();
  function matching(a){
   if(cached.has(a))return cached.get(a);
   let hits=[];
   if(tree[0]==='+'){count.joinQueries++;hits=[right.get((target-a+M)%M)??[]];}
   else{
    const g=gcd(a,M);
    if(target%g===0){
      const t=M/g;const k=t===1?0:(inv(a/g,t)*(target/g))%t;
      if(g<=right.size){for(let j=0;j<g;j++){count.joinQueries++;const v=right.get(k+j*t);if(v)hits.push(v);}}
      else for(const [z,v] of right){count.joinQueries++;if(z%t===k)hits.push(v);}
    }else count.joinQueries++;
   }
   cached.set(a,hits);return hits;
  }
  enumBy(L,0,0,c=>{
    count.localVectors++;const a=local(L,tree[1]);
    for(const bucket of matching(a))for(const [w,u] of bucket){
      if(c+w>room)continue;
      R.forEach((i,j)=>e[i]=u[j]);count.joinedVectors++;exact(c+w,true);
    }
  });
 }
 return {states:[prefix.sort(),carry.sort(),win.sort()],count};
}
function benchmark(real){
 const prep=Date.now();
 const cases=real.flatMap((r,i)=>[3,4,5,6].map(H=>({row:setup(r,H),id:'R'+i+':'+H})));
 const families=[['+',['*','2',0],['*','2',1]],['*',['+','1',0],['+','2',1]],
 ['*',['+',['*',0,0],'2'],['+','1',1]],['+',['*','3',0],['*','6',1]]];
 const samples=[];
 for(let i=0;i<families.length;i++)for(let B=2;B<=6;B++)for(let H=1;H<=3;H++){
   const tree=families[i], lo=[0,0],w=evalTree(tree,[3n,pow[B-1]]);
   for(const Q of ['6','9','13',String(w)])samples.push({row:setup({tree,low:lo,room:B,Q},H),id:'S'+i+':'+B+':'+H+':'+Q,positive:BigInt(Q)===w});
 }
 const build=Date.now()-prep;
 const agg=(a,b)=>{for(const [k,x] of Object.entries(b))a[k]=k==='peakRightRecords'?Math.max(a[k]??0,x):(a[k]??0)+x;};
 function audit(cases){
  const raw={},join={};let p=0,q=0,w=0;
  for(const c of cases){const a=run(c.row,false),b=run(c.row,true);
    if(JSON.stringify(a.states)!==JSON.stringify(b.states)|| (c.positive&&!b.states[2].length))throw Error('mismatch '+c.id);
    agg(raw,a.count);agg(join,b.count);p+=a.states[0].length;q+=a.states[1].length;w+=a.states[2].length;
  }return {cases:cases.length,p,q,w,raw,join};
 }
 let out={real:audit(cases),synthetic:audit(samples)};
 let sink=0;const median=a=>a.sort((x,y)=>x-y)[a.length>>1];
 const time=(cs,fast,reps)=>{const t=Date.now();for(let i=0;i<reps;i++)for(const x of cs)sink+=run(x.row,fast).states[0].length;return Date.now()-t;};
 const timings={compileMillis:build};
 for(const [name,cs,k] of [['real',cases,1],['synthetic',samples,6]]){
  time(cs,false,1);time(cs,true,1);
  const a=[],b=[];for(let i=0;i<7;i++)if(i%2){b.push(time(cs,true,k));a.push(time(cs,false,k));}else{a.push(time(cs,false,k));b.push(time(cs,true,k));}
  timings[name]={rawMedianMs:median(a),joinedMedianMs:median(b),sweeps:k};
 }
 return {out,timings,sink};
}

const r=benchmark([{"Q":"265613988875874769338781322035779625222295408394404220432612869397929888379099189211591863742625","room":191,"low":[0,4,4,4,0,4],"spare":175,"max":"135887939957688219460259176487764457653476029054189720498776025938609865342147544565418960971859","tree":["*",["+","1",["*","9472",0,["+","1",["*","1",1]],["+","1",["*","1",2]],["+","1",["*","1",3]]]],["+","1",["*","1",4,["+","1",["*","1",5]]]]],"P":[4,2],"tw":[8,0,0,0,0,0],"pos":[0],"E":"1","spent":0,"blocks":[{"A":4,"off":0,"t":{"masks":[0,1,3,5,7,9,11,13,15],"child":[{"at":1,"A":1,"node":{"masks":[0,1],"child":[]}},{"at":2,"A":1,"node":{"masks":[0,1],"child":[]}},{"at":3,"A":1,"node":{"masks":[0,1],"child":[]}}]}},{"A":2,"off":4,"t":{"masks":[0,1,3],"child":[{"at":1,"A":1,"node":{"masks":[0,1],"child":[]}}]}}]},{"Q":"265613988875874769338781322035779625222295408394404220432612869397929888379099189211591863742625","room":192,"low":[0,4,4,4,0,4],"spare":176,"max":"186176654956682899179107940433822518911429629516608026375317528211234454062873915258547794949285","tree":["*",["+","1",["*","2176",0,["+","1",["*","1",1]],["+","1",["*","1",2]],["+","1",["*","1",3]]]],["+","1",["*","2",4,["+","1",["*","1",5]]]]],"P":[4,2],"tw":[7,0,0,0,1,0],"pos":[0],"E":"1","spent":0,"blocks":[{"A":4,"off":0,"t":{"masks":[0,1,3,5,7,9,11,13,15],"child":[{"at":1,"A":1,"node":{"masks":[0,1],"child":[]}},{"at":2,"A":1,"node":{"masks":[0,1],"child":[]}},{"at":3,"A":1,"node":{"masks":[0,1],"child":[]}}]}},{"A":2,"off":4,"t":{"masks":[0,1,3],"child":[{"at":1,"A":1,"node":{"masks":[0,1],"child":[]}}]}}]},{"Q":"265613988875874769338781322035779625222295408394404220432612869397929888379099189211591863742625","room":192,"low":[0,4,4,3,0,4],"spare":177,"max":"188447101968349763803243403122039866703032429876566660843309205384542191307543109347066670497363","tree":["*",["+","1",["*","2176",0,["+","1",["*","1",1]],["+","1",["*","1",2]],["+","1",["*","2",3]]]],["+","1",["*","1",4,["+","1",["*","1",5]]]]],"P":[4,2],"tw":[7,0,0,1,0,0],"pos":[0],"E":"1","spent":0,"blocks":[{"A":4,"off":0,"t":{"masks":[0,1,3,5,7,9,11,13,15],"child":[{"at":1,"A":1,"node":{"masks":[0,1],"child":[]}},{"at":2,"A":1,"node":{"masks":[0,1],"child":[]}},{"at":3,"A":1,"node":{"masks":[0,1],"child":[]}}]}},{"A":2,"off":4,"t":{"masks":[0,1,3],"child":[{"at":1,"A":1,"node":{"masks":[0,1],"child":[]}}]}}]},{"Q":"265613988875874769338781322035779625222295408394404220432612869397929888379099189211591863742625","room":192,"low":[0,4,3,4,0,4],"spare":177,"max":"188447101968349763803243403122039866703032429876566660843309205384542191307543109347066670497363","tree":["*",["+","1",["*","2176",0,["+","1",["*","1",1]],["+","1",["*","2",2]],["+","1",["*","1",3]]]],["+","1",["*","1",4,["+","1",["*","1",5]]]]],"P":[4,2],"tw":[7,0,1,0,0,0],"pos":[0],"E":"1","spent":0,"blocks":[{"A":4,"off":0,"t":{"masks":[0,1,3,5,7,9,11,13,15],"child":[{"at":1,"A":1,"node":{"masks":[0,1],"child":[]}},{"at":2,"A":1,"node":{"masks":[0,1],"child":[]}},{"at":3,"A":1,"node":{"masks":[0,1],"child":[]}}]}},{"A":2,"off":4,"t":{"masks":[0,1,3],"child":[{"at":1,"A":1,"node":{"masks":[0,1],"child":[]}}]}}]},{"Q":"265613988875874769338781322035779625222295408394404220432612869397929888379099189211591863742625","room":192,"low":[0,3,4,4,0,4],"spare":177,"max":"188447101968349763803243403122039866703032429876566660843309205384542191307543109347066670497363","tree":["*",["+","1",["*","2176",0,["+","1",["*","2",1]],["+","1",["*","1",2]],["+","1",["*","1",3]]]],["+","1",["*","1",4,["+","1",["*","1",5]]]]],"P":[4,2],"tw":[7,1,0,0,0,0],"pos":[0],"E":"1","spent":0,"blocks":[{"A":4,"off":0,"t":{"masks":[0,1,3,5,7,9,11,13,15],"child":[{"at":1,"A":1,"node":{"masks":[0,1],"child":[]}},{"at":2,"A":1,"node":{"masks":[0,1],"child":[]}},{"at":3,"A":1,"node":{"masks":[0,1],"child":[]}}]}},{"A":2,"off":4,"t":{"masks":[0,1,3],"child":[{"at":1,"A":1,"node":{"masks":[0,1],"child":[]}}]}}]},{"Q":"265613988875874769338781322035779625222295408394404220432612869397929888379099189211591863742625","room":192,"low":[0,4,4,4,0,4],"spare":176,"max":"187304998320056734931708594618269928116953445453072317444258846564029814390527696563145054312531","tree":["*",["+","1",["*","4352",0,["+","1",["*","1",1]],["+","1",["*","1",2]],["+","1",["*","1",3]]]],["+","1",["*","1",4,["+","1",["*","1",5]]]]],"P":[4,2],"tw":[8,0,0,0,0,0],"pos":[0],"E":"1","spent":0,"blocks":[{"A":4,"off":0,"t":{"masks":[0,1,3,5,7,9,11,13,15],"child":[{"at":1,"A":1,"node":{"masks":[0,1],"child":[]}},{"at":2,"A":1,"node":{"masks":[0,1],"child":[]}},{"at":3,"A":1,"node":{"masks":[0,1],"child":[]}}]}},{"A":2,"off":4,"t":{"masks":[0,1,3],"child":[{"at":1,"A":1,"node":{"masks":[0,1],"child":[]}}]}}]},{"Q":"265613988875874769338781322035779625222295408394404220432612869397929888379099189211591863742625","room":191,"low":[0,4,4,4,0,4],"spare":175,"max":"178875609664263961956397825122692224052157879339486142988050174163735063707467095052330234363045","tree":["*",["+","1",["*","6272",0,["+","1",["*","1",1]],["+","1",["*","1",2]],["+","1",["*","1",3]]]],["+","1",["*","2",4,["+","1",["*","1",5]]]]],"P":[4,2],"tw":[7,0,0,0,1,0],"pos":[0,0],"E":"1","spent":0,"blocks":[{"A":4,"off":0,"t":{"masks":[0,1,3,5,7,9,11,13,15],"child":[{"at":1,"A":1,"node":{"masks":[0,1],"child":[]}},{"at":2,"A":1,"node":{"masks":[0,1],"child":[]}},{"at":3,"A":1,"node":{"masks":[0,1],"child":[]}}]}},{"A":2,"off":4,"t":{"masks":[0,1,3],"child":[{"at":1,"A":1,"node":{"masks":[0,1],"child":[]}}]}}]},{"Q":"265613988875874769338781322035779625222295408394404220432612869397929888379099189211591863742625","room":191,"low":[0,4,4,3,0,4],"spare":176,"max":"181057019538218400516841701038822617028403707136309144731806883604756223020972791333456212830803","tree":["*",["+","1",["*","6272",0,["+","1",["*","1",1]],["+","1",["*","1",2]],["+","1",["*","2",3]]]],["+","1",["*","1",4,["+","1",["*","1",5]]]]],"P":[4,2],"tw":[7,0,0,1,0,0],"pos":[0,0],"E":"1","spent":0,"blocks":[{"A":4,"off":0,"t":{"masks":[0,1,3,5,7,9,11,13,15],"child":[{"at":1,"A":1,"node":{"masks":[0,1],"child":[]}},{"at":2,"A":1,"node":{"masks":[0,1],"child":[]}},{"at":3,"A":1,"node":{"masks":[0,1],"child":[]}}]}},{"A":2,"off":4,"t":{"masks":[0,1,3],"child":[{"at":1,"A":1,"node":{"masks":[0,1],"child":[]}}]}}]},{"Q":"265613988875874769338781322035779625222295408394404220432612869397929888379099189211591863742625","room":191,"low":[0,4,3,4,0,4],"spare":176,"max":"181057019538218400516841701038822617028403707136309144731806883604756223020972791333456212830803","tree":["*",["+","1",["*","6272",0,["+","1",["*","1",1]],["+","1",["*","2",2]],["+","1",["*","1",3]]]],["+","1",["*","1",4,["+","1",["*","1",5]]]]],"P":[4,2],"tw":[7,0,1,0,0,0],"pos":[0,0],"E":"1","spent":0,"blocks":[{"A":4,"off":0,"t":{"masks":[0,1,3,5,7,9,11,13,15],"child":[{"at":1,"A":1,"node":{"masks":[0,1],"child":[]}},{"at":2,"A":1,"node":{"masks":[0,1],"child":[]}},{"at":3,"A":1,"node":{"masks":[0,1],"child":[]}}]}},{"A":2,"off":4,"t":{"masks":[0,1,3],"child":[{"at":1,"A":1,"node":{"masks":[0,1],"child":[]}}]}}]},{"Q":"265613988875874769338781322035779625222295408394404220432612869397929888379099189211591863742625","room":191,"low":[0,3,4,4,0,4],"spare":176,"max":"181057019538218400516841701038822617028403707136309144731806883604756223020972791333456212830803","tree":["*",["+","1",["*","6272",0,["+","1",["*","2",1]],["+","1",["*","1",2]],["+","1",["*","1",3]]]],["+","1",["*","1",4,["+","1",["*","1",5]]]]],"P":[4,2],"tw":[7,1,0,0,0,0],"pos":[0,0],"E":"1","spent":0,"blocks":[{"A":4,"off":0,"t":{"masks":[0,1,3,5,7,9,11,13,15],"child":[{"at":1,"A":1,"node":{"masks":[0,1],"child":[]}},{"at":2,"A":1,"node":{"masks":[0,1],"child":[]}},{"at":3,"A":1,"node":{"masks":[0,1],"child":[]}}]}},{"A":2,"off":4,"t":{"masks":[0,1,3],"child":[{"at":1,"A":1,"node":{"masks":[0,1],"child":[]}}]}}]},{"Q":"265613988875874769338781322035779625222295408394404220432612869397929888379099189211591863742625","room":191,"low":[0,4,4,4,0,4],"spare":175,"max":"179959704268289804150072963456769146622170957396089089309189872188969821669330531992041326692435","tree":["*",["+","1",["*","12544",0,["+","1",["*","1",1]],["+","1",["*","1",2]],["+","1",["*","1",3]]]],["+","1",["*","1",4,["+","1",["*","1",5]]]]],"P":[4,2],"tw":[8,0,0,0,0,0],"pos":[0,0],"E":"1","spent":0,"blocks":[{"A":4,"off":0,"t":{"masks":[0,1,3,5,7,9,11,13,15],"child":[{"at":1,"A":1,"node":{"masks":[0,1],"child":[]}},{"at":2,"A":1,"node":{"masks":[0,1],"child":[]}},{"at":3,"A":1,"node":{"masks":[0,1],"child":[]}}]}},{"A":2,"off":4,"t":{"masks":[0,1,3],"child":[{"at":1,"A":1,"node":{"masks":[0,1],"child":[]}}]}}]}]);
console.log(JSON.stringify({out:r.out,sink:r.sink}));
console.error(JSON.stringify(r.timings));
