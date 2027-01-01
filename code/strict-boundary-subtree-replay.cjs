'use strict';
// Refine §149 without repeating its quotient implementation.
const prior=typeof require==='function'?require('./omitted-frontier-strictness-replay.cjs'):prior149Module;
const {screen}=typeof require==='function'?require('./first-fractional-reverse-closure-replay.cjs'):replayModule;
const roots=p=>p.reduce((z,x,i)=>z|(x<0?1<<i:0),0);
const ideals=p=>Array.from({length:1<<p.length},(_,m)=>m).filter(m=>p.every((v,i)=>v<0||!(m>>i&1)||(m>>v&1)));
const boundary=(p,U)=>p.map((v,i)=>i).filter(i=>(U>>i&1)&&(p[i]<0||!(U>>p[i]&1)));
function subtrees(p,U){return boundary(p,U).map(i=>p.reduce((s,_,j)=>{let k=j;while(k>=0&&k!==i)k=p[k];return s|(k===i?1<<j:0)},0));}
function alternatives(p,w,g,leaf){if(w===g)return [null];let top=(1<<p.length)-1;return ideals(p).map(m=>top^m).filter(x=>x!==w&&(x&w)!==x&&(x&w)!==w&&(!leaf||!(x&roots(p))));}
function forbid(p,U){let need=0;for(let i of boundary(p,U)){if(p[i]>=0)need|=1<<p[i];for(let j=0;j<p.length;j++)if(p[j]===p[i]&&!(U>>j&1))need|=1<<j;}return ideals(p).filter(I=>!(I&U)&&(I&need)===need);}
let stats={inputShapes:0,inputModes:0,inputFractionBranches:0,inputStrictBranches:0,inputCollisionBranches:0,singleSubtreeBranches:0,singleCollisionBranches:0,singleCollisionRemoved:0,singleCollisionRetained:0,additionalForbidden:0,oldCollisionRemoved:0,oldStrictRemoved:0,oldFractionRemoved:0},out={},atlas={};
for(let [shape,data] of Object.entries(prior.atlas)){let {A,B,kept}=data,p=A.length+'+'+B.length,z=out[p]??={inputShapes:0,inputModes:0,remainingShapes:0,remainingModes:0,remainingLeafBranches:0,remainingFractionBranches:0,remainingStrictGroups:0,remainingOldCollisions:0,remainingSubtreeCollisions:0};stats.inputShapes++;z.inputShapes++;let modes=[];
 for(let mode of kept){let {R,S,branches}=mode;stats.inputModes++;z.inputModes++;let bb=[];
  for(let b of branches){let fr=[];
   for(let f of b.fr){stats.inputFractionBranches++;let group=[];
    for(let g of f.strict){stats.inputStrictBranches++;let coll=[];
     for(let q of g.collisions){stats.inputCollisionBranches++;let sub=[];
      for(let u of subtrees(A,g.u))for(let v of subtrees(B,g.v)){stats.singleSubtreeBranches++;
        let F0=new Set([...forbid(A,f.U),...forbid(A,g.u)]),G0=new Set([...forbid(B,f.V),...forbid(B,g.v)]),F=new Set([...F0,...forbid(A,u)]),G=new Set([...G0,...forbid(B,v)]);stats.additionalForbidden+=F.size+G.size-F0.size-G0.size;
        for(let u2 of alternatives(A,u,g.u,b.leaf))for(let v2 of alternatives(B,v,g.v,b.leaf)){stats.singleCollisionBranches++;let more=[];if(q.u2!==null)more.push({side:'A',m:g.u,n:q.u2});if(q.v2!==null)more.push({side:'B',m:g.v,n:q.v2});if(u2!==null)more.push({side:'A',m:u,n:u2});if(v2!==null)more.push({side:'B',m:v,n:v2});
          let c;if(u===g.u&&v===g.v)c=q.cap;else c=screen(A,B,R,S,b.leaf,f.U,f.V,F,G,more);
          if(c>44){stats.singleCollisionRetained++;z.remainingSubtreeCollisions++;sub.push({u,v,u2,v2,cap:Math.min(c,q.cap)});}else stats.singleCollisionRemoved++;
        }
      }
      if(sub.length){coll.push({...q,sub});z.remainingOldCollisions++;}else stats.oldCollisionRemoved++;
     }
     if(coll.length){group.push({...g,collisions:coll});z.remainingStrictGroups++;}else stats.oldStrictRemoved++;
    }
    if(group.length){fr.push({...f,strict:group});z.remainingFractionBranches++;}else stats.oldFractionRemoved++;
   }
   if(fr.length){bb.push({leaf:b.leaf,fr});z.remainingLeafBranches++;}
  }
  if(bb.length){modes.push({...mode,branches:bb});z.remainingModes++;}
 }
 if(modes.length){z.remainingShapes++;atlas[shape]={A,B,kept:modes};}
}
const result={stats,out,atlas};
if(typeof module!=='undefined'){module.exports=result;if(typeof require!=='function'||require.main===module)console.log(JSON.stringify(result));}
