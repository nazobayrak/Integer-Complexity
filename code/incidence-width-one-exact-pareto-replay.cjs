"use strict";
// One-exact mixed-direction Pareto cover for explicit support incidence decomposition; finite controls.
function replay(){
 let seed=5939821;function rnd(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return(seed>>>8)%n}
 const zvec=()=>[0n,0n,0n,0n,0n],plus=(a,b)=>a.map((v,i)=>v+b[i]);
 const cost=()=>Array.from({length:5},(_,i)=>rnd(5)===0?0n:BigInt(rnd(400))+(rnd(3)===0?1n<<BigInt(30+rnd(75)):0n));
 function pop(x){let k=0;while(x){x&=x-1;k++}return k}
 function make(n){
  let c=Math.min(n,2),edges=[0,0],V=Array.from({length:n},cost),W=[cost(),cost()],nodes=[];
  function add(op,a=null,p=null,q=null){nodes.push({op,a,p,q});return nodes.length-1}
  function core(){let p=add("leaf");for(let i=0;i<c;i++)p=add("iv",i,p);for(let j=0;j<2;j++)p=add("ih",j,p);return p}
  let root=core();for(let j=0;j<2;j++)for(let i=0;i<c;i++)if(rnd(2)){edges[j]|=1<<i;root=add("edge",[i,j],root)}
  for(let start=c;start<n;start+=2){let end=Math.min(n,start+2),p=core(),loc=[];
   for(let i=start;i<end;i++)p=add("iv",i,p);
   for(let k=0;k<2;k++){let j=edges.length;edges.push(0);W.push(cost());loc.push(j);p=add("ih",j,p);for(let i=0;i<end;i++)if((i<c||i>=start)&&rnd(3)){edges[j]|=1<<i;p=add("edge",[i,j],p)}}
   for(let j=0;j<2;j++)for(let i=start;i<end;i++)if(rnd(3)){edges[j]|=1<<i;p=add("edge",[i,j],p)}
   for(let j of loc)p=add("fh",j,p);for(let i=start;i<end;i++)p=add("fv",i,p);root=add("join",null,root,p)
  }
  for(let j=0;j<2;j++)root=add("fh",j,root);for(let i=0;i<c;i++)root=add("fv",i,root);return{n,edges,V,W,nodes,root}
 }
 function measure(z,x){let u=zvec();for(let i=0;i<z.n;i++)if(x>>i&1)u=plus(u,z.V[i]);for(let j=0;j<z.edges.length;j++)if((x&z.edges[j])===z.edges[j])u=plus(u,z.W[j]);return u}
 function dp(z,q){
  let T=[],states=0,pairs=0;
  function bucket(v){if(v===0n)return"z";let e=v.toString(2).length-1,p=1n<<BigInt(e);return e+":"+String(BigInt(q)*(v-p)/p)}
  for(let node of z.nodes){let M=new Map;
   function put(s){let key=[s.x,s.h,s.k,...s.v.slice(1).map(bucket)].join(",");let a=M.get(key);if(!a||s.v[0]<a.v[0])M.set(key,s)}
   let{op,a,p,q:other}=node;if(op==="leaf")put({x:0,h:0,k:0,v:zvec(),w:0});
   else if(op==="join"){for(let s of T[p])for(let t of T[other])if(s.x===t.x){pairs++;put({x:s.x,h:s.h&t.h,k:s.k+t.k,v:plus(s.v,t.v),w:s.w|t.w})}}
   else for(let s of T[p]){
    if(op==="iv"){put(s);put({...s,x:s.x|(1<<a),w:s.w|(1<<a)})}
    else if(op==="ih")put({...s,h:s.h|(1<<a)});
    else if(op==="edge"){let[i,j]=a;put({...s,h:s.x>>i&1?s.h:s.h&~(1<<j)})}
    else if(op==="fv"){let selected=s.x>>a&1;put({...s,x:s.x&~(1<<a),k:s.k+selected,v:selected?plus(s.v,z.V[a]):s.v})}
    else if(op==="fh")put({...s,h:s.h&~(1<<a),v:s.h>>a&1?plus(s.v,z.W[a]):s.v});
    else throw Error(op)
   }
   T.push([...M.values()]);states+=M.size
  }
  return{reps:T[z.root],states,pairs}
 }
 function covers(a,b,e){
  if(a[0]>b[0])return false;
  for(let j=1;j<=2;j++)if(BigInt(e)*a[j]>BigInt(e+1)*b[j])return false;
  for(let j=3;j<=4;j++)if(BigInt(e+1)*a[j]<BigInt(e)*b[j])return false;
  return true
 }
 let cases=0,subsets=0,coverage=0,witnesses=0,states=0,pairs=0,maxNodes=0;
 for(let t=0;t<400;t++){let z=make(1+rnd(8)),all=Array.from({length:1<<z.n},(_,x)=>({x,k:pop(x),v:measure(z,x)}));subsets+=all.length;maxNodes=Math.max(maxNodes,z.nodes.length);
  for(let e of[2,10,50]){let r=dp(z,2*z.nodes.length*e);states+=r.states;pairs+=r.pairs;let by=Array.from({length:z.n+1},()=>[]);
   for(let s of r.reps){if(s.x||s.h||pop(s.w)!==s.k||measure(z,s.w).some((v,i)=>v!==s.v[i]))throw Error("witness");witnesses++;by[s.k].push(s.v)}
   for(let a of all){if(!by[a.k].some(b=>covers(b,a.v,e)))throw Error("Pareto coverage");coverage++}
  }cases++
 }
 let lowerBound=0,hardness=0,hardSubsets=0;
 for(let n=2;n<=14;n++){let k=n>>1,M=1n<<BigInt(n),A=new Set;for(let x=0;x<1<<n;x++)if(pop(x)===k){let c=BigInt(x),d=BigInt(k)*M-c;if(c+d!==BigInt(k)*M)throw Error("sum");A.add(String(c));lowerBound++}if(A.size!==Number((()=>{let N=1n;for(let i=1;i<=k;i++)N=N*BigInt(n-i+1)/BigInt(i);return N})()))throw Error("distinct")}
 for(let t=0;t<400;t++){let n=1+rnd(6),a=Array.from({length:n},()=>1+rnd(12)),b=rnd(40),M=Math.max(...a)+1;
  let ok=false,got=false;for(let x=0;x<1<<n;x++){let s=0;for(let i=0;i<n;i++)if(x>>i&1)s+=a[i];if(s===b)ok=true}
  if(b<=n*M)for(let x=0;x<1<<(2*n);x++)if(pop(x)===n){let s=0;for(let i=0;i<n;i++)if(x>>i&1)s+=a[i];let o=n*M-s;hardSubsets++;if(s<=b&&o<=n*M-b)got=true}
  else if(b>n*M)got=false;
  if(ok!==got)throw Error("two-budget reduction");hardness++
 }
 return{cases,subsets,coverage,witnesses,states,pairs,maxNodes,lowerBound,hardness,hardSubsets}
}
console.log(JSON.stringify(replay()));
function switchReplay(){
 let seed=38728;function rnd(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return(seed>>>8)%n}
 function pop(x){let k=0;while(x){x&=x-1;k++}return k}
 let cases=0,subsets=0,yes=0,no=0,baseline=0;
 for(let t=0;t<400;t++){let n=1+rnd(5),a=Array.from({length:n},()=>1+rnd(20)),M=Math.max(...a)+1,T=rnd(n*M+1),K=Math.max(1,T),r=n+1,p=2*n,b=2*n+1,cap1=K+T,cap2=K+n*M-T;
  let w1=[...a,...Array(n).fill(0),K,T+1],w2=[...a.map(v=>M-v),...Array(n).fill(M),K,0];
  let orig=false;for(let x=0;x<1<<n;x++)if(a.reduce((s,v,i)=>s+(x>>i&1?v:0),0)===T)orig=true;
  let opt=0,feasible0=false;for(let x=0;x<1<<(2*n+2);x++)if(pop(x)===r){subsets++;let c1=w1.reduce((s,v,i)=>s+(x>>i&1?v:0),0),c2=w2.reduce((s,v,i)=>s+(x>>i&1?v:0),0);if(c1<=cap1&&c2<=cap2){if(x>>p&1){if(x>>b&1)throw Error("switch plus backup");opt=1}else feasible0=true}}
  if(!feasible0||!!opt!==orig)throw Error("switch feasibility/opt");baseline++;cases++;if(orig)yes++;else no++;
 }
 return {cases,subsets,yes,no,baseline}
}
console.log(JSON.stringify(switchReplay()));
