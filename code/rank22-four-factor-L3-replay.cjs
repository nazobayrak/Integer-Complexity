// Rank22 L3 seven even>=3 allocations. Exact necessary scalar relaxation.
const P=[1n];for(let h=1;h<=320;h++)P.push(3n*P[h-1]);
const G=(a,b)=>{while(b)[a,b]=[b,a%b];return a};
const mass=x=>{let m=0;while(x){m+=Number(x%3n);x/=3n}return m};
const M={O2:[7n,9n,3],O3:[7n,9n,5],O4:[25n,27n,9],O5:[79n,81n,17],E3:[8n,9n,4],E4:[26n,27n,6],E5:[80n,81n,10],E6:[728n,729n,18]};
const groups=[['O2','O2','E3','O5'],['O2','O3','E3','O4'],['O3','O3','O3','E3'],['O2','O2','E4','O4'],['O2','O3','O3','E4'],['O2','O2','O3','E5'],['O2','O2','O2','E6']];
const id=Number(process.argv[2]),cfg=groups[id],maxD=Math.floor((cfg.reduce((a,t)=>a*M[t][2],1)+2)/2),start=Number(process.argv[3]||7),stop=Math.min(maxD,Number(process.argv[4]||maxD));
function cap(u,h,t){if(h<(t[0]==='O'?2:1)||u<=1n||u%3n===0n||(u%2n===0n)!==(t[0]==='E'))return false;let [p,q,m]=M[t];return u*q<=p*P[h]&&mass(u)<=m}
const maps={O2:new Map,O3:new Map,E3:new Map,E4:new Map};
const floor={O2:[37n,81n],O3:[13n,27n],E3:[5n,9n],E4:[16n,27n]};
function add(t,u,h){while(h&&u%3n===0n){u/=3n;h--}let [p,q]=floor[t];let [cn,cd,cm]=M[t];if(h>= (t[0]==='O'?2:1)&&h<=maxD&&u>1n&&u%3n!==0n&&(u%2n===0n)===(t[0]==='E')&&cd*u<=cn*P[h]&&q*u>p*P[h])maps[t].set(u+','+h,{u,h,p:P[h]})}
for(let h=2;h<=maxD;h++){for(let t of ['O2','O3'])add(t,2n*P[h-1]+1n,h);for(let k=1;k<=2;k++){let j=h-k;if(j>=k)add('O3',P[h-1]+(P[k-1]+1n)*(P[j-1]+1n),h)}}
add('O2',5n,2);add('O2',13n,3);add('O3',5n,2);
if(cfg[2]==='E3'||cfg[2]==='E4'){
 add('E3',2n,1);for(let h=2;h<=maxD;h++){for(let i=2;i<=h;i++)add('E3',2n*P[h-1]+P[h-i]+1n,h);if(h>=3)add('E3',5n*P[h-2]+1n,h)}
}
if(cfg[2]==='E4'){
 for(let z of maps.E3.values())add('E4',z.u,z.h);
 for(let h=2;h<=maxD;h++)for(let u=1;u<=Math.floor(h/2);u++)for(let v=u;u+v<=h;v++)add('E4',2n*P[h-1]+(P[u-1]+1n)*(P[v-1]+1n),h);
 for(let j=2;j<=maxD+2;j++)for(let u=1;u<=2;u++)for(let v=u;v+u<=maxD+2;v++){let h=Math.max(j,u+v);add('E4',P[h-1]+P[h-j]+P[h-u-v]*(P[u-1]+1n)*(P[v-1]+1n),h)}
 add('E4',2n,1);
}
// Direct low-depth independent raw origin and digit-menu controls.
for(let h=1;h<=7;h++){
 const S2=new Set,S3=new Set,SE=new Set,S4=new Set;
 function put(S,t,n,m=h){if(n%P[m-h])return;let u=n/P[m-h],[p,q]=floor[t];if(cap(u,h,t)&&q*u>p*P[h])S.add(String(u))}
 for(let i=1;i<=h;i++)for(let j=i;j<=h;j++)for(let k=j;k<=h;k++){let n=P[h-i]+P[h-j]+P[h-k];put(S2,'O2',n);put(S3,'O3',n)}
 for(let m=h;m<=h+2;m++)for(let j=1;j<=m;j++)for(let u=1;u<=m;u++)for(let v=u;u+v<=m;v++)for(let r=0;r+u+v<=m;r++){
  let n=P[m-j]+P[m-r-u-v]*(P[u-1]+1n)*(P[v-1]+1n);put(S3,'O3',n,m)
 }
 if(cfg[2]==='E3'||cfg[2]==='E4')for(let u=2n;u<P[h];u++)if(cap(u,h,'E3')&&9n*u>5n*P[h]){SE.add(String(u));put(S4,'E4',u)}
 if(cfg[2]==='E4')for(let m=h;m<=h+2;m++)for(let j=1;j<=m;j++)for(let k=j;k<=m;k++)for(let u=1;u<=m;u++)for(let v=u;u+v<=m;v++)for(let r=0;r+u+v<=m;r++){
  let n=P[m-j]+P[m-k]+P[m-r-u-v]*(P[u-1]+1n)*(P[v-1]+1n);put(S4,'E4',n,m)
 }
 for(let [t,S] of [['O2',S2],['O3',S3],['E3',SE],['E4',S4]])if(t[0]==='O'||t==='E3'&&['E3','E4'].includes(cfg[2])||t==='E4'&&cfg[2]==='E4'){
  if([...S].sort().join(',')!==[...maps[t].values()].filter(x=>x.h===h).map(x=>String(x.u)).sort().join(','))throw Error('origin menu mismatch '+t+' '+h);
 }
}
const cmp=(a,b)=>a.u*b.p-b.u*a.p;
const lists=Object.fromEntries(Object.entries(maps).map(([t,m])=>[t,[...m.values()].sort((a,b)=>cmp(a,b)<0n?-1:cmp(a,b)>0n?1:0)]));
const byDepth=L=>L.slice().sort((a,b)=>a.h-b.h);
const [ht,et,ct,dt]=cfg,L1=byDepth(lists[ht]),L2=byDepth(lists[et]),L=lists[ct];
function lower(A,p,lo=0,hi=A.length){while(lo<hi){let m=(lo+hi)>>1;if(p(A[m]))hi=m;else lo=m+1}return lo}
function row(a,us,hs,R,strict){if(R<0n)return null;let ys=[],r=R,small=-1;
 for(let i=0;i<4;i++){let u=us[i],v=a/u,m=P[hs[i]-1];if(u<=m){if(small!==-1)throw Error('two small');small=i;continue}let x=u,b=v%u,c=0n,d=1n;while(b){let q=x/b;[x,b]=[b,x-q*b];[c,d]=[d,c-q*d]}if(x!==1n)return null;let y=(R*c%u+u)%u;if(y<(strict?1n:0n)||y>m)return null;ys[i]=y;r-=v*y}
 if(small===-1)return r===0n?ys:null;let v=a/us[small];if(r%v)return null;let y=r/v;if(y<(strict?1n:0n)||y>P[hs[small]-1])return null;ys[small]=y;return ys
}
const [vn,vd]=M[dt],[un,ud]=M[ct],minC=ct[0]==='O'?2:1,minD=dt[0]==='O'?2:1;
let S=[0,0,0,0,0,0,0,0],rows=[],pending=[];
function check(d,a){S[0]++;
 for(let H of L1){if(H.h>d-2-minC-minD)break;if(a%H.u)continue;S[1]++;let q0=a/H.u,A=H.u,X=H.p;
  for(let E of L2){if(E.h>d-H.h-minC-minD)break;if(ht===et&&cmp(E,H)>0n||q0%E.u||G(E.u,A)!==1n)continue;S[2]++;let B=E.u,Y=E.p,q=q0/B,dep=d-H.h-E.h,T=P[dep];
   if(q*ud*vd>un*vn*T)continue;
   let loN=vd*X*Y-vn*A*B,loD=vd*A*B+vn*(A*Y+B*X),upper=ct===et?E:ct===ht?H:null;
   let begin=lower(L,c=>c.u*loD>=loN*c.p&&vn*T*c.u>=vd*q*c.p),end=upper?lower(L,c=>cmp(c,upper)>0n):L.length;
   if(begin>=end)continue;S[3]++;
   const mid=lower(L,c=>c.u*c.u*T>=q*c.p*c.p,begin,end);
   const first=c=>{let v=c.u,p=c.p;return A*B*(T*v*v+q*p*p)+(A*Y+B*X)*q*v*p>=X*Y*T*v*p};
   const left=lower(L,c=>!first(c),begin,mid),right=lower(L,c=>first(c),mid,end);
   if(S[3]<=4)for(let i=begin;i<end;i++)if(first(L[i])!==(i<left||i>=right))throw Error('interval mismatch');
   for(let [i,j] of [[begin,left],[right,end]])for(;i<j;i++){let {u,h,p}=L[i];if(h>dep-minD)continue;S[4]++;if(q%u)continue;S[5]++;let v=q/u,k=dep-h;if(!cap(v,k,dt))continue;S[6]++;
    let us=[A,B,u,v],hs=[H.h,E.h,h,k];if(us.some((u,i)=>us.slice(0,i).some(v=>G(u,v)!==1n)))continue;
    let sum=us.reduce((s,u,i)=>s+a/u*P[hs[i]],0n);if(sum<P[d])throw Error('conditioned exact e3 mismatch');S[7]++;
    let y=row(a,us,hs,P[d-1],true);if(!y)continue;let rec={d,a:String(a),types:cfg,us:us.map(String),hs,y:y.map(String)};rows.push(rec);
    let cross=0n;for(let i=0;i<4;i++)for(let j=i+1;j<4;j++)cross+=a/(us[i]*us[j])*y[i]*y[j];let R=P[d-1]-3n*cross,r=row(a,us,hs,R,false);if(r)pending.push({...rec,R:String(R),r:r.map(String)});
   }
  }
 }
}
for(let d=start;d<=stop;d++){check(d,P[d-1]-1n);console.error(JSON.stringify({d,S:[...S],rows:rows.length,pending:pending.length}))}
console.log(JSON.stringify({cfg,maxD,start,stop,S,rows,pending,menu:Object.fromEntries(Object.entries(lists).map(([k,v])=>[k,v.length]))},null,2))

const expected={"0":{"cfg":["O2","O2","E3","O5"],"maxD":307,"start":7,"stop":307,"S":[301,259,156,58,376204,205,1,1],"rows":[],"pending":[],"menu":{"O2":308,"O3":916,"E3":47277,"E4":0}},"1":{"cfg":["O2","O3","E3","O4"],"maxD":271,"start":7,"stop":271,"S":[265,228,296,107,378628,291,0,0],"rows":[],"pending":[],"menu":{"O2":272,"O3":808,"E3":36855,"E4":0}},"2":{"cfg":["O3","O3","O3","E3"],"maxD":251,"start":7,"stop":251,"S":[245,212,117,13,13,0,0,0],"rows":[],"pending":[],"menu":{"O2":252,"O3":748,"E3":0,"E4":0}},"3":{"cfg":["O2","O2","E4","O4"],"maxD":244,"start":7,"stop":244,"S":[238,204,123,85,3872578,260,0,0],"rows":[],"pending":[],"menu":{"O2":245,"O3":727,"E3":29889,"E4":1248113}},"4":{"cfg":["O2","O3","O3","E4"],"maxD":226,"start":7,"stop":226,"S":[220,189,242,32,3629,13,0,0],"rows":[],"pending":[],"menu":{"O2":227,"O3":673,"E3":0,"E4":0}},"5":{"cfg":["O2","O2","O3","E5"],"maxD":226,"start":7,"stop":226,"S":[220,189,112,18,1839,11,0,0],"rows":[],"pending":[],"menu":{"O2":227,"O3":673,"E3":0,"E4":0}},"6":{"cfg":["O2","O2","O2","E6"],"maxD":244,"start":7,"stop":244,"S":[238,204,123,18,2262,6,0,0],"rows":[],"pending":[],"menu":{"O2":245,"O3":727,"E3":0,"E4":0}}};const rec=expected[id];if(start===7&&stop===maxD&&(JSON.stringify(S)!==JSON.stringify(rec.S)||rows.length||pending.length||JSON.stringify(Object.fromEntries(Object.entries(lists).map(([k,v])=>[k,v.length])))!==JSON.stringify(rec.menu)))throw Error('L3 completed census mismatch');
