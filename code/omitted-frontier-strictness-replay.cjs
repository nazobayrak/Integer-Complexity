'use strict';
// Exact continuation using the canonical first-fractional quotient screen.
const previous=typeof require==='function'?require('./first-fractional-reverse-closure-replay.cjs'):replayModule;
const {screen,result:prior}=previous;
const roots=p=>p.reduce((z,x,i)=>z|(x<0?1<<i:0),0);
const ideals=p=>Array.from({length:1<<p.length},(_,m)=>m).filter(m=>p.every((v,i)=>v<0||!(m>>i&1)||(m>>v&1)));
function boundaries(p,U){return p.map((v,i)=>i).filter(i=>(U>>i&1)&&(p[i]<0||!(U>>p[i]&1)));}
function omitGroups(p,U){let groups=new Map;for(let i of boundaries(p,U)){let m=0;for(let j=0;j<p.length;j++){let k=j;while(k>=0&&k!==i)k=p[k];if(k===i)m|=1<<j;}groups.set(p[i],(groups.get(p[i])||0)|m)}return [...groups.values()];}
function alternatives(p,w,U,leaf){if(w===U)return [null];let top=(1<<p.length)-1;return ideals(p).map(m=>top^m).filter(x=>x!==w&&(x&w)!==x&&(x&w)!==w&&(!leaf||!(x&roots(p))));}
function forbid(p,U){let need=0;for(let i of boundaries(p,U)){if(p[i]>=0)need|=1<<p[i];for(let j=0;j<p.length;j++)if(p[j]===p[i]&&!(U>>j&1))need|=1<<j;}
 return new Set(ideals(p).filter(I=>!(I&U)&&(I&need)===need));}
let stats={shapes:0,modes:0,fractionBranches:0,subbranches:0,subbranchesRemoved:0,fullBranchRemoved:0,additionalForbidden:0,retainedSubbranches:0,collisionBranches:0,collisionRemoved:0,collisionRetained:0},out={},atlas={};
for(let [shape,data] of Object.entries(prior.atlas)){let {A,B,kept}=data,p=A.length+'+'+B.length,z=out[p]??={inputShapes:0,inputModes:0,remainingShapes:0,remainingModes:0,remainingLeafBranches:0,remainingFractionBranches:0,remainingStrictSubbranches:0};stats.shapes++;z.inputShapes++;let modes=[];
 for(let mode of kept){let {R,S,cap,branches}=mode;stats.modes++;z.inputModes++;let bb=[];
  for(let b of branches){let fr=[];
   for(let f of b.fr){stats.fractionBranches++;let F0=forbid(A,f.U),G0=forbid(B,f.V),choices=[];
    for(let u of omitGroups(A,f.U))for(let v of omitGroups(B,f.V)){stats.subbranches++;let F=new Set([...F0,...forbid(A,u)]),G=new Set([...G0,...forbid(B,v)]);
     stats.additionalForbidden+=F.size+G.size-2;
     let collisions=[];
     for(let u2 of alternatives(A,u,f.U,b.leaf))for(let v2 of alternatives(B,v,f.V,b.leaf)){
       stats.collisionBranches++;let more=[];if(u2!==null)more.push({side:'A',m:u,n:u2});if(v2!==null)more.push({side:'B',m:v,n:v2});
       let c=screen(A,B,R,S,b.leaf,f.U,f.V,F,G,more);
       if(c>44){stats.collisionRetained++;collisions.push({u2,v2,cap:Math.min(c,f.cap)})}else stats.collisionRemoved++;
     }
     if(collisions.length){stats.retainedSubbranches++;z.remainingStrictSubbranches++;choices.push({u,v,collisions});}else stats.subbranchesRemoved++;
    }
    if(choices.length){fr.push({...f,strict:choices});z.remainingFractionBranches++;}else stats.fullBranchRemoved++;
   }
   if(fr.length){bb.push({leaf:b.leaf,fr});z.remainingLeafBranches++;}
  }
  if(bb.length){modes.push({...mode,branches:bb});z.remainingModes++;}
 }
 if(modes.length){z.remainingShapes++;atlas[shape]={A,B,kept:modes};}
}
// Independent coefficient controls: explicit collected raw polynomial of a
// supplied forest (zero/positive vertices), compare ratio and group products.
const gcd=(a,b)=>{while(b)[a,b]=[b,a%b];return a};
const Q=(a,b=1n)=>{let g=gcd(a,b);return[a/g,b/g]},mul=(a,b)=>Q(a[0]*b[0],a[1]*b[1]),add=(a,b)=>Q(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),eq=(a,b)=>a[0]*b[1]===b[0]*a[1],less=(a,b)=>a[0]*b[1]<b[0]*a[1],one=[1n,1n];
let seed=8131,rnd=n=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return(seed>>>8)%n};
const controls={forests:0,omissions:0,groupProducts:0,ratioChecks:0,capped:0,strictChecks:0,primeDepthChecks:0};
function prod(A,B){let C=new Map;for(let [x,a] of A)for(let [y,b] of B){let k=x|y,c=mul(a,b);C.set(k,C.has(k)?add(C.get(k),c):c)}return C}
for(let rep=0;rep<1400;rep++){
 let n=2+rnd(8),p=Array.from({length:n},(_,i)=>rnd(i+1)-1),ch=p.map((_,i)=>p.map((v,j)=>v===i?j:-1).filter(j=>j>=0)),pos=ch.map(c=>!c.length||rnd(3)>0),ids=pos.map((b,i)=>b?i:-1).filter(i=>i>=0);
 let b=p.map(()=>rep%2===0?Q(1n,3n**BigInt(rnd(4))):Q(BigInt(1+rnd(5)),BigInt(1+rnd(8))));
 let sk=ids.map(i=>{let j=p[i];while(j>=0&&!pos[j])j=p[j];return ids.indexOf(j)});
 function tree(i){let H=new Map([[0,one]]);for(let j of ch[i])H=prod(H,tree(j));if(pos[i])H=new Map([...H].map(([k,c])=>[k|1<<ids.indexOf(i),c]));H.set(0,H.has(0)?add(H.get(0),b[i]):b[i]);return H;}
 let H=new Map([[0,one]]);for(let i=0;i<n;i++)if(p[i]<0)H=prod(H,tree(i));
 let top=(1<<ids.length)-1,cap=[...H.values()].every(c=>!less(one,c));controls.forests++;if(cap)controls.capped++;
 for(let I of H.keys()){let U=top^I;if(!U)continue;controls.omissions++;let d=H.get(I),part=omitGroups(sk,U).reduce((a,w)=>mul(a,H.get(top^w)),one);if(!eq(d,part))throw Error('group coefficient');controls.groupProducts++;
 if(rep%2===0&&cap){let dep=a=>{let v=0,x=a[1];while(x%3n===0n){x/=3n;v++}if(x!==1n)throw Error('prime grid');return v;};let j=omitGroups(sk,U).reduce((s,w)=>s+dep(H.get(top^w)),0);if(j!==dep(d))throw Error('depth add');controls.primeDepthChecks++;}
 for(let J of forbid(sk,U)){let c=H.get(J),e=H.get(J|U);if(!c||!e||!eq(c,mul(d,e)))throw Error('omission ratio');controls.ratioChecks++;if(cap&&less(d,one)){if(!less(c,one))throw Error('strict propagation');controls.strictChecks++;}}
 }
}
const result={stats,out,atlas,controls};
if(typeof module!=='undefined'){module.exports=result;if(typeof require!=='function'||require.main===module)console.log(JSON.stringify(result));}
