// Complete conservative L4 scalar relaxation, z<=15. Usage: node file A|B|C [minDepth] [maxDepth].
const P=[1n];for(let h=1;h<=240;h++)P.push(3n*P[h-1]);
const G=(a,b)=>{while(b)[a,b]=[b,a%b];return a};
const mass=x=>{let m=0;while(x){m+=Number(x%3n);x/=3n}return m};
const M={O2:[7n,9n,3],O3:[7n,9n,5],O4:[25n,27n,9],O5:[79n,81n,17]};
function cap(u,h,t){if(h<2||u<=1n||u%3n===0n||u%2n!==1n)return false;let [p,q,m]=M[t];return u*q<=p*P[h]&&mass(u)<=m}
const cfg=process.argv[2]==='A'?['O2','O2','O2','O5']:process.argv[2]==='B'?['O2','O2','O3','O4']:['O2','O3','O3','O3'];
const maxD=Math.floor((cfg.reduce((a,t)=>a*M[t][2],1)+3)/2),start=Number(process.argv[3]||8),stop=Math.min(maxD,Number(process.argv[4]||maxD));
const maps={O2:new Map,O3:new Map};
function add(t,u,h){if(h<=maxD&&cap(u,h,t)&&399n*u>=145n*P[h])maps[t].set(u+','+h,{u,h,p:P[h]})}
for(let h=2;h<=maxD;h++){for(let i=1;i<=Math.min(3,h);i++){let u=P[h-1]+P[h-i]+1n;add('O2',u,h);add('O3',u,h)}
 // Complete O3 raw J=1 origin, r<=2 at this value floor.
 for(let r=0;r<=2;r++)for(let i=1;i<=Math.floor((h-r)/2);i++){let j=h-r-i;add('O3',P[h-1]+(P[i-1]+1n)*(P[j-1]+1n),h)}
 add('O3',4n*P[h-2]+1n,h);if(h===3)add('O3',11n,3)
}
const cmp=(a,b)=>a.u*b.p-b.u*a.p;
const lists=Object.fromEntries(Object.entries(maps).map(([t,m])=>[t,[...m.values()].sort((a,b)=>cmp(a,b)<0n?-1:cmp(a,b)>0n?1:0)]));
// Independent raw-origin equality through depth7, including any terminal carries.
for(let h=2;h<=7;h++){let expected=new Set,add0=u=>{if(cap(u,h,'O2')&&399n*u>=145n*P[h])expected.add(String(u))};
 for(let i=1;i<=h;i++)for(let j=i;j<=h;j++)for(let l=j;l<=h;l++)add0(P[h-i]+P[h-j]+P[h-l]);
 if([...expected].sort().join(',')!==lists.O2.filter(x=>x.h===h).map(x=>String(x.u)).sort().join(','))throw Error('O2 menu mismatch');
 for(let m=h;m<=h+2;m++)for(let j=1;j<=m;j++)for(let a=1;a<=m;a++)for(let b=a;b<=m;b++)for(let c=1;c<=m;c++)for(let d=c;d<=m;d++)for(let r=0;r+b+d<=m;r++){
 let n=P[m-j]+P[m-r-a-c]+P[m-r-a-d]+P[m-r-b-c]+P[m-r-b-d];if(n%P[m-h])continue;let u=n/P[m-h];if(cap(u,h,'O3')&&399n*u>=145n*P[h])expected.add(String(u))
 }
 if([...expected].sort().join(',')!==lists.O3.filter(x=>x.h===h).map(x=>String(x.u)).sort().join(','))throw Error('O3 origin menu mismatch');
}
const big=(t,num,den)=>lists[t].filter(x=>den*x.u>num*x.p);
const high=Object.fromEntries(['O2','O3'].map(t=>[t,big(t,cfg[3]==='O3'?5n:13n,cfg[3]==='O3'?9n:27n)]));
const byDepth=(L)=>L.slice().sort((a,b)=>a.h-b.h);
const ways=[];
if(cfg[3]!=='O3'){
 let f=cfg.slice(0,3);
 for(let H of new Set(f)){let z=f.slice();z.splice(z.indexOf(H),1);let E='O2';z.splice(z.indexOf(E),1);let C=z[0];ways.push({H,E,C,D:cfg[3],L1:byDepth(high[H]),L2:byDepth(lists[E]),ordered:E===C})}
}else{
 // Orient all four sorted by normalized constant, with third >13/27.
 const rec=(a,rest)=>{if(!rest.length){const [H,E,C,D]=a;ways.push({H,E,C,D,L1:byDepth(high[H]),L2:byDepth(high[E]),ordered:true});return}for(let t of new Set(rest)){let q=rest.slice();q.splice(q.indexOf(t),1);rec([...a,t],q)}};rec([],cfg);
}
function lower(A,p,lo=0,hi=A.length){while(lo<hi){let m=(lo+hi)>>1;if(p(A[m]))hi=m;else lo=m+1}return lo}
function row(a,us,hs,R,strict){if(R<0n)return null;let ys=[],r=R,small=-1;
 for(let i=0;i<4;i++){let u=us[i],v=a/u,m=P[hs[i]-1];if(u<=m){if(small!==-1)throw Error('two small');small=i;continue}let x=u,b=v%u,c=0n,d=1n;while(b){let q=x/b;[x,b]=[b,x%b];[c,d]=[d,c-q*d]}if(x!==1n)return null;let y=(R*c%u+u)%u;if(y<(strict?1n:0n)||y>m)return null;ys[i]=y;r-=v*y}
 if(small===-1)return r===0n?ys:null;let v=a/us[small];if(r%v)return null;let y=r/v;if(y<(strict?1n:0n)||y>P[hs[small]-1])return null;ys[small]=y;return ys
}
let S=[0,0,0,0,0,0,0,0],rows=[],pending=[],depths=[];
let prod=cfg.reduce((z,t)=>[z[0]*M[t][0],z[1]*M[t][1]],[1n,1n]);
function check(d,a){if(a<=0n||a*prod[1]>P[d]*prod[0])return;S[0]++;
 for(let {H:ht,E:et,C:ct,D:dt,L1,L2,ordered} of ways){let [vn,vd]=M[dt];let L=lists[ct];
 for(let H of L1){if(H.h>d-6)break;if(a%H.u)continue;S[1]++;let q0=a/H.u;
  let A=H.u,X=H.p;
  for(let E of L2){if(E.h>d-H.h-4)break;if(cmp(E,H)>0n||q0%E.u||G(E.u,A)!==1n)continue;S[2]++;let B=E.u,Y=E.p,q=q0/B,dep=d-H.h-E.h,T=P[dep];
   if(q*9n*vd>7n*vn*T)continue;
   let loN=vd*X*Y-vn*A*B,loD=vd*A*B+vn*(A*Y+B*X),upper=ordered?E:H;
   let begin=lower(L,c=>c.u*loD>=loN*c.p&&vn*T*c.u>=vd*q*c.p&&(dt!=='O3'||cfg[3]!=='O3'||27n*c.u>13n*c.p)),end=lower(L,c=>cmp(c,upper)>0n);
   if(begin>=end)continue;S[3]++;
   const mid=lower(L,c=>c.u*c.u*T>=q*c.p*c.p,begin,end);
   const first=c=>{let v=c.u,p=c.p;return A*B*(T*v*v+q*p*p)+(A*Y+B*X)*q*v*p>=X*Y*T*v*p};
   const left=lower(L,c=>!first(c),begin,mid),right=lower(L,c=>first(c),mid,end);
   if(S[3]<=4)for(let i=begin;i<end;i++)if(first(L[i])!==(i<left||i>=right))throw Error('interval mismatch');
   for(let [i,j] of [[begin,left],[right,end]])for(;i<j;i++){let {u,h,p}=L[i];if(h>dep-2)continue;S[4]++;if(q%u)continue;S[5]++;let v=q/u,k=dep-h;if(!cap(v,k,dt)||(cfg[3]==='O3'&&v*p>u*P[k]))continue;S[6]++;
    let us=[A,B,u,v],hs=[H.h,E.h,h,k];if(us.some((u,i)=>us.slice(0,i).some(v=>G(u,v)!==1n)))continue;
    let sum=us.reduce((s,u,i)=>s+a/u*P[hs[i]],0n);if(sum<P[d])throw Error('conditioned exact e3 mismatch');S[7]++;
    let y=row(a,us,hs,P[d-1],true);if(!y)continue;let rec={d,a:String(a),types:[ht,et,ct,dt],us:us.map(String),hs,y:y.map(String)};rows.push(rec);
    let cross=0n;for(let i=0;i<4;i++)for(let j=i+1;j<4;j++)cross+=a/(us[i]*us[j])*y[i]*y[j];let R=P[d-1]-3n*cross,r=row(a,us,hs,R,false);if(r)pending.push({...rec,R:String(R),r:r.map(String)});
   }
  }
 }
 }
}
for(let d=start;d<=stop;d++){
 for(let j=2;j<=d;j++)check(d,P[d-1]-P[d-j]-1n);
 if(cfg[3]==='O5')check(d,4n*P[d-2]-1n);
 depths.push(d);console.error(JSON.stringify({d,S:[...S],rows:rows.length,pending:pending.length}));
}
console.log(JSON.stringify({cfg,maxD,start,stop,S,rows,pending,menu:Object.fromEntries(Object.entries(lists).map(([k,v])=>[k,v.length])),ways:ways.map(x=>[x.H,x.E,x.C,x.D,x.L1.length,x.L2.length])},null,2))

const expected={"A":{"s":[26768,10965,3105,92,13249,3,0,0],"rows":[],"pending":[],"chunks":[[116,155,[5420,2229,664,25,3084,2,0,0]],[156,195,[7020,2865,823,18,2994,1,0,0]],[196,231,[7686,3117,856,31,6149,0,0,0]],[36,75,[2220,921,258,7,288,0,0,0]],[76,115,[3820,1567,429,9,697,0,0,0]],[8,35,[602,266,75,2,37,0,0,0]]],"menu":{"O2":689,"O3":27253},"covered":true},"B":{"s":[20685,19243,5390,76,689,10,0,0],"rows":[],"pending":[],"chunks":[[116,155,[5380,5015,1453,26,181,1,0,0]],[156,195,[6980,6474,1833,19,203,3,0,0]],[196,204,[1791,1696,474,9,18,1,0,0]],[36,75,[2180,2015,550,8,73,3,0,0]],[76,115,[3780,3491,930,11,187,2,0,0]],[8,35,[574,552,150,3,27,0,0,0]]],"menu":{"O2":608,"O3":21313},"covered":true},"C":{"s":[17745,20082,1435,8,8,2,0,0],"rows":[],"pending":[],"chunks":[[116,155,[5380,6159,468,2,2,0,0,0]],[156,189,[5831,6543,428,2,2,0,0,0]],[36,75,[2180,2452,184,2,2,0,0,0]],[76,115,[3780,4251,301,2,2,2,0,0]],[8,35,[574,677,54,0,0,0,0,0]]],"menu":{"O2":563,"O3":18328},"covered":true}};
const name=process.argv[2],rec=expected[name];if(rec){const slice=start===8&&stop===maxD?rec.s:rec.chunks.find(([a,b])=>a===start&&b===stop)?.[2];if(slice&&(JSON.stringify(S)!==JSON.stringify(slice)||rows.length||pending.length||JSON.stringify(Object.fromEntries(Object.entries(lists).map(([k,v])=>[k,v.length])))!==JSON.stringify(rec.menu)))throw Error('L4 completed slice mismatch');}
