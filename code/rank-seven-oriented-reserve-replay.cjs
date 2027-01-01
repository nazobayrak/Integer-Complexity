'use strict';
// §154 uses the larger-side two-fraction reserve and mandatory comparable units on every disjunction.
// A surviving witness is only a relaxation witness; other pair choices remain possible.
const prior=typeof require==='function'?require('./larger-factor-fractional-reserve-replay.cjs'):prior153Module;
const {screen}=typeof require==='function'?require('./first-fractional-reverse-closure-replay.cjs'):replayModule;
const roots=p=>p.reduce((z,x,i)=>z|(x<0?1<<i:0),0),ideals=p=>Array.from({length:1<<p.length},(_,m)=>m).filter(m=>p.every((v,i)=>v<0||!(m>>i&1)||(m>>v&1)));
const boundary=(p,U)=>p.map((v,i)=>i).filter(i=>(U>>i&1)&&(p[i]<0||!(U>>p[i]&1)));
function st(p,i){return p.reduce((s,_,j)=>{let k=j;while(k>=0&&k!==i)k=p[k];return s|(k===i?1<<j:0)},0)}
function pairs(p,u,U,leaf){if(u===U)return [[null,null]];let W=p.map((_,i)=>st(p,i)).filter(w=>!(w!==u&&(w&u)===u)&&(!leaf||!(w&roots(p))));let R=[];for(let i=0;i<W.length;i++)for(let j=i+1;j<W.length;j++)if(!(W[i]&W[j]))R.push([W[i],W[j]]);return R;}
function forbid(p,U){let need=0;for(let i of boundary(p,U)){if(p[i]>=0)need|=1<<p[i];for(let j=0;j<p.length;j++)if(p[j]===p[i]&&!(U>>j&1))need|=1<<j;}return ideals(p).filter(I=>!(I&U)&&(I&need)===need)}
let stats={inputShapes:0,inputModes:0,inputSubtreeCollisions:0,noPairRequired:0,eligiblePairChoices:0,pairChecks:0,pairFailed:0,subtreeRejected:0,subtreeRetained:0},out={},atlas={};
for(let [shape,data] of Object.entries(prior.atlas)){let {A,B,kept,possibleLargerSides}=data;let p=A.length+'+'+B.length,z=out[p]??={remainingShapes:0,remainingModes:0,remainingLeafBranches:0,remainingFractionBranches:0,remainingStrictGroups:0,remainingOldCollisions:0,remainingSubtreeCollisions:0};stats.inputShapes++;let modes=[];
 for(let mode of kept){let {R,S,branches}=mode;stats.inputModes++;let bb=[];
  for(let b of branches){let fr=[];
   for(let f of b.fr){let gg=[];
    for(let g of f.strict){let cc=[];
     for(let q of g.collisions){let ss=[];
      for(let x of q.sub){stats.inputSubtreeCollisions++;
       let aa=pairs(A,x.u,f.U,b.leaf),bb0=pairs(B,x.v,f.V,b.leaf),wit=null;
       stats.eligiblePairChoices+=aa.length*bb0.length;
       if(x.u===f.U&&x.v===f.V)stats.noPairRequired++;
       outer:for(let [a1,a2] of aa)for(let [b1,b2] of bb0){stats.pairChecks++;
         let F=new Set([...forbid(A,f.U),...forbid(A,g.u),...forbid(A,x.u)]),G=new Set([...forbid(B,f.V),...forbid(B,g.v),...forbid(B,x.v)]);
         let more=[],ineq=[];if(q.u2!==null)more.push({side:'A',m:g.u,n:q.u2});if(q.v2!==null)more.push({side:'B',m:g.v,n:q.v2});if(x.u2!==null)more.push({side:'A',m:x.u,n:x.u2});if(x.v2!==null)more.push({side:'B',m:x.v,n:x.v2});
         if(a1!==null){for(let i of [...forbid(A,a1),...forbid(A,a2)])F.add(i);more.push({side:'A',m:a1,n:a2});ineq.push({side:'A',m:a1,n:x.u});}
         if(b1!==null){for(let i of [...forbid(B,b1),...forbid(B,b2)])G.add(i);more.push({side:'B',m:b1,n:b2});ineq.push({side:'B',m:b1,n:x.v});}
         let c=screen(A,B,R,S,b.leaf,f.U,f.V,F,G,more,ineq,{reserve:true,sides:possibleLargerSides,...(A.length===3&&A.every((v,i)=>v===i-1)?{A:2}:{})});
         if(c>44){wit={A:a1===null?null:[a1,a2],B:b1===null?null:[b1,b2]};break outer;}stats.pairFailed++;
       }
       if(wit){stats.subtreeRetained++;z.remainingSubtreeCollisions++;ss.push({...x,earliestPairRelaxationWitness:wit});}else stats.subtreeRejected++;
      }
      if(ss.length){cc.push({...q,sub:ss});z.remainingOldCollisions++;}
     }
     if(cc.length){gg.push({...g,collisions:cc});z.remainingStrictGroups++;}
    }
    if(gg.length){fr.push({...f,strict:gg});z.remainingFractionBranches++;}
   }
   if(fr.length){bb.push({leaf:b.leaf,fr});z.remainingLeafBranches++;}
  }
  if(bb.length){modes.push({...mode,branches:bb});z.remainingModes++;}
 }
 if(modes.length){z.remainingShapes++;atlas[shape]={A,B,kept:modes,possibleLargerSides};}
}
const totals=Object.values(atlas).reduce((s,v)=>{s.shapes++;s.modes+=v.kept.length;for(let m of v.kept)for(let b of m.branches)s.fractionBranches+=b.fr.length;return s},{shapes:0,modes:0,fractionBranches:0});
function comparableControls(){
 let forests=0,idealsChecked=0,universal=0,collisionWitnesses=0,cutChecks=0;
 for(let n=1;n<=6;n++){
  function visit(p){if(p.length<n){for(let j=-1;j<p.length;j++)visit([...p,j]);return;}
   forests++;let I=ideals(p);for(let m of I){idealsChecked++;
    let comparable=I.every(v=>(v&m)===v||(v&m)===m),cut=true;
    for(let i=0;i<n;i++)if(m>>i&1)for(let j=0;j<n;j++)if(!(m>>j&1)){let k=j;while(k>=0&&k!==i)k=p[k];if(k!==i)cut=false;}
    if(comparable!==cut)throw Error('ordinal cut');cutChecks++;
    if(comparable){universal++;let W=p.map((_,i)=>1+i);let sum=v=>W.reduce((s,x,i)=>s+((v>>i&1)?x:0),0);if(I.some(v=>v!==m&&sum(v)===sum(m)))throw Error('comparable collision');}
    else{let v=I.find(v=>(v&m)!==v&&(v&m)!==m),a=m&~v,b=v&~m,pc=x=>{let c=0;while(x){x&=x-1;c++}return c;};let W=p.map((_,i)=>a>>i&1?pc(b):b>>i&1?pc(a):1),sum=v=>W.reduce((s,x,i)=>s+((v>>i&1)?x:0),0);if(sum(v)!==sum(m))throw Error('incomparable collision');collisionWitnesses++;}
   }
  }visit([]);
 }return {forests,idealsChecked,universal,collisionWitnesses,cutChecks};
}
const result={stats,out,atlas,totals,controls:comparableControls()};
if(typeof module!=='undefined'){module.exports=result;if(typeof require!=='function'||require.main===module)console.log(JSON.stringify(result));}
