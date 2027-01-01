// Exact symbolic rank-two closure and independent raw unit-position cross-check.
'use strict';
function templates(filter){
let counts={nodes:0,leaves:0,formHigh:0,unitPattern:0,rawOK:0},out=[];const S=[1,0,0],G=[0,1,0],T=[0,0,1],Z=[0,0,0],add=(x,y)=>[x[0]+y[0],x[1]+y[1],x[2]+y[2]],K=x=>x.join(","),AA=[Z,S,G,T,add(S,T),add(G,T)],AP=AA.slice(1);
function B(V,I){let U=[Z];for(let x of I)U=U.concat(U.map(y=>add(x,y)));return U.flatMap(x=>V?[x,add(x,S),add(x,V)]:[x,add(x,S)])}
function rec(V,I,L){counts.nodes++;if(V&&I.length===2){counts.leaves++;let b=B(V,I),H=AA.flatMap(x=>b.map(y=>add(x,y))),m=new Map;for(let x of H){let k=K(x);m.set(k,(m.get(k)||0)+1)}if(m.size<=44)return;counts.formHigh++;let f=add(add(V,I[0]),I[1]),f2=add(add(S,I[0]),I[1]),pats=[[S,G,add(S,T),add(G,T)],[T,add(S,T),add(G,T)]],ok=pats.map(p=>p.every(x=>m.get(K(add(x,f)))===1&&m.get(K(add(x,f2)))===1));if(filter&&!ok.some(Boolean))return;counts.unitPattern++;out.push({V,I,L,H:[...m.keys()].map(x=>x.split(",").map(Number)),ok});return;}let c=[...new Map(B(V,I).flatMap(x=>AP.map(y=>add(x,y))).map(x=>[K(x),x])).values()];for(let x of c){if(!V)rec(x,I,[...L,x]);if(I.length<2)rec(V,[...I,x],[...L,x]);}}
rec(null,[],[]);return {counts,out}}

function solve34(R){
const gcd=(a,b)=>{a=Math.abs(a);b=Math.abs(b);while(b)[a,b]=[b,a%b];return a},G3=v=>gcd(gcd(v[0],v[1]),v[2]),K=x=>x.join(","),sub=(x,y)=>x.map((v,i)=>v-y[i]),cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0);
let highRows=[];let S={templates:R.out.length,differences:0,pairs:0,primitive:0,ordered:0,geometries:0,predecessor:0,high:0,mandatory:0,unitCap:0,remaining:0},geom=new Set(),res=[],caps={};
function check(w,Z){
let [s,g,t]=w,v=dot(Z.V,w),I=Z.I.map(x=>dot(x,w)),L=Z.L.map(x=>dot(x,w));if(g<=s||t<=s||g-s===s||v<=s||I.some(x=>x<=s)||v-s===s||v===g||L.some((x,j)=>j&&x<L[j-1]))return;S.ordered++;
let key=[s,g,t,v,...I].join(",");if(geom.has(key))return;geom.add(key);S.geometries++;
let A=[0,s,g,t,s+t,g+t];if(new Set(A).size!==6)return;let B=new Map;for(let mask=0;mask<4;mask++){let z=I.reduce((a,x,i)=>a+((mask>>i&1)?x:0),0);for(let j=0;j<3;j++){let x=z+[0,s,v][j],r={j,mask:mask*2+(j?1:0)};if(!B.has(x))B.set(x,[]);B.get(x).push(r);}}
let bs=[...B.keys()],n=bs.length;if(n<10)return;if(bs.some(x=>x>0&&!A.slice(1).some(y=>B.has(x-y))))return;let aset=new Set(A);if(A.some(x=>x>0&&!bs.some(y=>y>0&&aset.has(x-y))))return;S.predecessor++;
let H=new Map;for(let x of A)for(let y of bs)H.set(x+y,(H.get(x+y)||0)+1);if(H.size<=44)return;S.high++;highRows.push({w,v,I});
let ptns=[[s,g,s+t,g+t],[t,s+t,g+t]],f=v+I[0]+I[1],f0=s+I[0]+I[1],best=0,mode=[];
for(let p of ptns){let ok=y=>y>0&&p.every(x=>H.get(x+y)===1);if(!ok(f)||!ok(f0))continue;if(B.get(f).length!==1||B.get(f0).length!==1)continue;let raw=[0,0,0],collision=0;for(let [x,rows] of B){if(!ok(x))continue;if(rows.length>1){collision++;continue}let r=rows[0];if(r.j){let y=x+(r.j===1?v-s:s-v);if(B.get(y)?.length!==1||!ok(y))continue;}for(let j=0;j<3;j++)if(r.mask>>j&1)raw[j]++;}
let pb=Math.min(n-1,Math.max(...raw)+collision),cap=Math.min(H.size,Math.floor((6*n+p.length*pb+1)/2));best=Math.max(best,cap);mode.push([p.length,pb,cap]);}
if(!mode.length){S.mandatory++;return;}caps[best]=(caps[best]||0)+1;if(best<=44){S.unitCap++;return}S.remaining++;res.push({w,v,I,n,supp:H.size,mode});
}
for(let Z of R.out){let M=new Map,H=Z.H;for(let i=1;i<H.length;i++)for(let j=0;j<i;j++){let a=sub(H[i],H[j]);if(!a.some(x=>x>0)||!a.some(x=>x<0))continue;let d=G3(a),q=a.map(x=>x/d);if(q.find(x=>x)<0)q=q.map(x=>-x);M.set(K(q),q)}let d=[...M.values()];S.differences+=d.length;let seen=new Set;for(let i=1;i<d.length;i++)for(let j=0;j<i;j++){S.pairs++;let v=cross(d[i],d[j]);if(v.every(x=>x<0))v=v.map(x=>-x);if(!v.every(x=>x>0))continue;let gcd=G3(v);v=v.map(x=>x/gcd);if(v[0]>968||v[1]-v[0]>968||v[2]>968||v[1]<=v[0]||v[2]<=v[0])continue;let k=K(v);if(seen.has(k))continue;seen.add(k);S.primitive++;check(v,Z);}}
return {S,caps,res,highRows};}
function checkRaw(row){let [s,g,t]=row.w,{v,I}=row;let a=[0,s,g,t,s+t,g+t],b=[];for(let i=0;i<4;i++){let z=(i&1?I[0]:0)+(i&2?I[1]:0);b.push(z,z+s,z+v);}let freq={};for(let x of a)for(let y of b)freq[x+y]=(freq[x+y]||0)+1;
let top=v+I[0]+I[1],child=s+I[0]+I[1],patterns=[[s,g,s+t,g+t],[t,s+t,g+t]];
return patterns.every(P=>P.some(x=>freq[x+top]!==1||freq[x+child]!==1));}
const filtered=templates(true),full=templates(false),F=solve34(filtered),U=solve34(full);
if(JSON.stringify(F.S)!==JSON.stringify({"templates":192,"differences":9481,"pairs":245158,"primitive":11569,"ordered":6586,"geometries":6036,"predecessor":540,"high":0,"mandatory":0,"unitCap":0,"remaining":0}))throw Error('filtered mismatch');
if(JSON.stringify(U.S)!==JSON.stringify({"templates":4069,"differences":179628,"pairs":4181984,"primitive":267929,"ordered":133489,"geometries":102904,"predecessor":13129,"high":131,"mandatory":131,"unitCap":0,"remaining":0}))throw Error('full mismatch');
if(!U.highRows.every(checkRaw))throw Error('independent mandatory unit failure');
let cases=[];for(let m=3;m<=6;m++)for(let n=3;n<=12;n++){let p=Math.min(m-1,4+6-m),q=Math.min(n-1,8+12-n);if(Math.floor((m*n+p*q+1)/2)>44)cases.push([m,n,p,q]);let refined=Math.min(p,m===6?2:3);if(Math.floor((m*n+refined*q+1)/2)>44)throw Error('unit-count reduction');}
console.log(JSON.stringify({filtered:F.S,full:U.S,rawChecked:U.highRows.length,cases}));
