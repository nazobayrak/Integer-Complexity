"use strict";
// Incidence-width budgeted support FPTAS; finite exact fixture tests.
function replay(){
 let seed=192081;function rnd(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%n}
 function pop(x){let k=0;while(x){x&=x-1;k++}return k}
 function make(n){
   // Core variables 0,1 (where available), core hyperedges n,n+1. Branch-local variables/edges.
   let c=Math.min(n,2),edges=[0,0],cost=Array.from({length:n},(_,i)=>BigInt(rnd(20))+(i%3===0?1n<<70n:0n)),weight=[BigInt(rnd(500)),1n+BigInt(rnd(400))];
   for(let j=0;j<2;j++)for(let i=0;i<c;i++)if(rnd(2))edges[j]|=1<<i;
   let nodes=[];function add(op,a=null,p=null,q=null){nodes.push({op,a,p,q});return nodes.length-1}
   function newCore(){let p=add("leaf");for(let i=0;i<c;i++)p=add("iv",i,p);for(let j=0;j<2;j++)p=add("ih",j,p);return p}
   let root=newCore();
   for(let j=0;j<2;j++)for(let i=0;i<c;i++)if(edges[j]>>i&1)root=add("edge",[i,j],root);
   for(let start=c;start<n;start+=2){let end=Math.min(n,start+2),p=newCore(),loc=[];
     for(let i=start;i<end;i++)p=add("iv",i,p);
     for(let j=0;j<2;j++){let id=edges.length;edges.push(0);weight.push(j===0?(1n<<82n)+BigInt(rnd(300)):BigInt(rnd(500)));loc.push(id);p=add("ih",id,p);
       for(let i=0;i<end;i++)if((i<c||i>=start)&&rnd(3)!==0){edges[id]|=1<<i;p=add("edge",[i,id],p)}}
     for(let j=0;j<2;j++)for(let i=start;i<end;i++)if(rnd(3)){edges[j]|=1<<i;p=add("edge",[i,j],p)}
     for(let j of loc)p=add("fh",j,p);
     for(let i=start;i<end;i++)p=add("fv",i,p);
     root=add("join",null,root,p)
   }
   for(let j=0;j<2;j++)root=add("fh",j,root);for(let i=0;i<c;i++)root=add("fv",i,root);
   return {n,edges,cost,weight,nodes,root}
 }
 function measure(z,x){return [z.cost.reduce((s,c,i)=>s+(x>>i&1?c:0n),0n),z.edges.reduce((s,e,j)=>s+((x&e)===e?z.weight[j]:0n),0n)]}
 function dp(z,cap,q,exact=false){
   let T=[],kept=0,merges=0;function bucket(v){if(v===0n)return "z";let e=v.toString(2).length-1,p=1n<<BigInt(e);return e+":"+String(BigInt(q)*(v-p)/p)}
   for(let node of z.nodes){let M=new Map;
     function put(s){if(s.c>cap)return;let key=s.x+","+s.h+","+s.k+","+(exact?s.v.toString():bucket(s.v));let a=M.get(key);if(!a||s.c<a.c||(s.c===a.c&&s.v>a.v))M.set(key,s)}
     let {op,a,p,q:child}=node;
     if(op==="leaf")put({x:0,h:0,k:0,c:0n,v:0n,w:0});
     else if(op==="join"){for(let s of T[p])for(let t of T[child])if(s.x===t.x){merges++;put({x:s.x,h:s.h&t.h,k:s.k+t.k,c:s.c+t.c,v:s.v+t.v,w:s.w|t.w})}}
     else for(let s of T[p]){
       if(op==="iv"){put(s);put({...s,x:s.x|(1<<a),w:s.w|(1<<a)})}
       else if(op==="ih")put({...s,h:s.h|(1<<a)})
       else if(op==="edge"){let [i,j]=a;put({...s,h:s.x>>i&1?s.h:s.h&~(1<<j)})}
       else if(op==="fv"){let sel=s.x>>a&1;put({...s,x:s.x&~(1<<a),k:s.k+sel,c:s.c+(sel?z.cost[a]:0n)})}
       else if(op==="fh")put({...s,h:s.h&~(1<<a),v:s.v+(s.h>>a&1?z.weight[a]:0n)})
       else throw Error(op)
     }
     T.push([...M.values()]);kept+=M.size;
   }
   let best=Array(z.n+1).fill(null);for(let s of T[z.root]){if(s.x||s.h)throw Error("root");if(!best[s.k]||s.v>best[s.k].v)best[s.k]=s}
   return {best,kept,merges}
 }
 let fixtures=0,subsetChecks=0,witnessChecks=0,states=0,merges=0,zero=0,absent=0,maxNodes=0;
 for(let t=0;t<500;t++){
   let n=1+rnd(8),z=make(n),cap=z.cost.reduce((a,c)=>a+c,0n)*BigInt(rnd(11))/10n, opt=Array(n+1).fill(null);
   maxNodes=Math.max(maxNodes,z.nodes.length);
   for(let x=0;x<1<<n;x++){let[c,v]=measure(z,x);subsetChecks++;let k=pop(x);if(c<=cap&&(opt[k]===null||v>opt[k]))opt[k]=v}
   for(let e of [2,10,50]){let q=z.nodes.length*e,{best,kept,merges:m}=dp(z,cap,q);states+=kept;merges+=m;
     for(let k=0;k<=n;k++){let a=best[k];witnessChecks++;if(opt[k]===null){absent++;if(a)throw Error("false feasible");continue}if(!a)throw Error("lost feasible");
       let[c,v]=measure(z,a.w);if(c!==a.c||v!==a.v||c>cap||pop(a.w)!==k||v>opt[k]||BigInt(e)*v<BigInt(e-1)*opt[k])throw Error("witness");if(v===0n)zero++;
     }
   }fixtures++;
 }
 return {fixtures,subsetChecks,witnessChecks,states,merges,zero,absent,maxNodes}
}
console.log(JSON.stringify(replay()));
