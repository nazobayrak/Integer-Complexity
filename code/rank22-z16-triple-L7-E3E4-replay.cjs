const P=[1n];for(let h=1;h<=60;h++)P.push(3n*P[h-1]);const G=(a,b)=>{while(b)[a,b]=[b,a%b];return a};
const DIG=Uint8Array.from({length:59049},(_,i)=>{let m=0;while(i){m+=i%3;i=Math.floor(i/3)}return m});const mass=x=>{let m=0;while(x){m+=DIG[Number(x%59049n)];x/=59049n}return m};
const groups=[{L:7,cfg:['E3','O2','O4'],M:108,lo:[[29n,54n],[5n,27n],[1n,3n]]},{L:7,cfg:['O2','E3','O4'],M:108,lo:[[29n,54n],[8n,27n],[1n,3n]]},{L:7,cfg:['O3','O3','E3'],M:100,lo:[[5n,9n],[1n,3n],[4n,9n]]},{L:7,cfg:['O2','O3','E4'],M:90,lo:[[7n,27n],[7n,27n],[4n,9n]]}];
const caps={E1:[4n,9n,2],O2:[7n,9n,3],O4:[25n,27n,9],O3:[7n,9n,5],E3:[8n,9n,4],E4:[26n,27n,6]};
function row(a,us,hs,R,strict){if(R<0n)return null;let ys=[],r=R,small=-1;
 for(let i=0;i<3;i++){let u=us[i],v=a/u,m=P[hs[i]-1];if(u<=m){if(small>=0)throw Error('two small');small=i;continue}let x=u,b=v%u,c=0n,d=1n;while(b){let q=x/b;[x,b]=[b,x-q*b];[c,d]=[d,c-q*d]}if(x!==1n)return null;let y=(R*c%u+u)%u;if(y<(strict?1n:0n)||y>m-(strict?1n:0n))return null;ys[i]=y;r-=v*y}
 if(small<0)return r===0n?ys:null;let v=a/us[small],m=P[hs[small]-1];if(r%v)return null;let y=r/v;if(y<(strict?1n:0n)||y>m-(strict?1n:0n))return null;ys[small]=y;return ys
}
function menu(t,lo,maxH){let [ln,ld]=lo,[cn,cd,cm]=caps[t],S=new Map;
 function add(u,h){while(h&&u%3n===0n){u/=3n;h--}if(h<2||h>maxH||u<=3n||u%3n===0n||(u%2n===0n)!==(t[0]==='E')||cd*u>cn*P[h]||ld*u<=ln*P[h]||mass(u)>cm)return;S.set(u+','+h,{u,h,p:P[h]})}
 for(let h=2;h<=maxH;h++){
  if(t==='E1')add(P[h-1]+1n,h);
  if(t==='O2'){for(let i=1;i<=h;i++)add(P[h-1]+P[h-i]+1n,h);if(h>=3)add(2n*P[h-2]+1n,h)}
  if(t==='O3'){
   for(let i=1;i<=h;i++)add(P[h-1]+P[h-i]+1n,h);
   for(let r=0;r<=h-2;r++)for(let i=1;i<=Math.floor((h-r)/2);i++){let j=h-r-i;add(P[h-1]+(P[i-1]+1n)*(P[j-1]+1n),h)}
   add(4n*P[h-2]+1n,h)
  }
  if(t==='O4'&&ln===1n){
   for(let i=1;i<=h;i++)add(P[h-1]+P[h-i]+1n,h);
   for(let i=1;i<=h;i++)for(let j=i;j<=h;j++)for(let k=j;k<=h;k++)add(P[h-1]+P[h-i]+P[h-j]+P[h-k]+1n,h)
  }
  if(t==='E3'||t==='E4'){add(P[h-1]+1n,h);for(let i=1;i<=h;i++)for(let j=i;j<=h;j++)add(P[h-1]+P[h-i]+P[h-j]+1n,h)}
  if(t==='O4'&&ln===7n)for(let m of [5,7]){
   // 2 first thirds and at least one ninth; final terminal at h.
   let base=2n*P[h-1]+P[h-2]+1n;
   function rec(n,left,k){if(!left){if(mass(n)===m)add(n,h);return}for(let j=k;j<=h;j++)rec(n+P[h-j],left-1,j)}
   rec(base,m-4,2)
  }
 }
 if(t==='O4'&&ln===1n){
  let H=maxH+3;
  // raw7 origin: one primitive plus scaled normalized three-token times two-token.
  for(let j=1;j<=H;j++)for(let r=0;r<=(j===1?H-2:0);r++)for(let u=1;u<=H;u++)for(let v=u;v+r+1<=H;v++)for(let w=1;v+w+r<=H;w++){
   let h=Math.max(j,r+v+w),a=P[h-j]+P[h-r-v-w]*(P[v-1]+P[v-u]+1n)*(P[w-1]+1n);add(a,h)
  }
  // raw9 origin: one first-third plus unscaled product of three two-token factors.
  for(let u=1;3*u<=H;u++)for(let v=u;u+2*v<=H;v++)for(let w=v;u+v+w<=H;w++)for(let r=0;r+u+v+w<=H;r++){let h=r+u+v+w;add(P[h-1]+(P[u-1]+1n)*(P[v-1]+1n)*(P[w-1]+1n),h)}add(11n,3)
 }
 if(t==='O3'){let H=maxH+2;for(let j=2;j<=H;j++)for(let u=1;u<=2;u++)for(let v=u;u+v<=H;v++){let h=Math.max(j,u+v);add(P[h-j]+P[h-u-v]*(P[u-1]+1n)*(P[v-1]+1n),h)}}
 if(t==='E4'){
 let H=maxH+2;
 for(let k=1;k<=H;k++)for(let u=1;u*2<=H;u++)for(let v=u;u+v<=H;v++)for(let r=0;r+u+v<=H;r++){let h=Math.max(k,r+u+v);add(P[h-1]+P[h-k]+P[h-r-u-v]*(P[u-1]+1n)*(P[v-1]+1n),h)}
 for(let j=2;j<=H;j++)for(let k=j;k<=H;k++)for(let v=1;v+1<=H;v++){let h=Math.max(k,v+1);add(P[h-j]+P[h-k]+2n*P[h-v-1]*(P[v-1]+1n),h)}
}
if(t==='O4'||t==='O3'||t==='E4')for(let h=2;h<=5;h++){
 let W=new Set;function check(n,m=h){if(n%P[m-h])return;let u=n/P[m-h];if(u>3n&&u%3n!==0n&&(u%2n===0n)===(t[0]==='E')&&cd*u<=cn*P[h]&&ld*u>ln*P[h]&&mass(u)<=cm)W.add(String(u))}
 if(t==='O4'){
 for(let m of [3,5]){function gen(n,left,i){if(!left){check(n);return}for(let j=i;j<=h;j++)gen(n+P[h-j],left-1,j)}gen(0n,m,1)}
 for(let m=h;m<=h+3;m++)for(let j=1;j<=m;j++)for(let r=0;r+2<=m;r++){for(let u=1;u<=m;u++)for(let v=u;v+r+1<=m;v++)for(let w=1;v+w+r<=m;w++)check(P[m-j]+P[m-r-v-w]*(P[v-1]+P[v-u]+1n)*(P[w-1]+1n),m);for(let u=1;3*u+r<=m;u++)for(let v=u;u+2*v+r<=m;v++)for(let w=v;u+v+w+r<=m;w++)check(P[m-j]+P[m-r-u-v-w]*(P[u-1]+1n)*(P[v-1]+1n)*(P[w-1]+1n),m)}
 }else if(t==='O3'){for(let i=1;i<=h;i++)for(let j=i;j<=h;j++)for(let k=j;k<=h;k++)check(P[h-i]+P[h-j]+P[h-k]);for(let m=h;m<=h+2;m++)for(let j=1;j<=m;j++)for(let u=1;u<=m;u++)for(let v=u;u+v<=m;v++)for(let r=0;r+u+v<=m;r++)check(P[m-j]+P[m-r-u-v]*(P[u-1]+1n)*(P[v-1]+1n),m)}
 else{for(let u=4n;u<P[h];u++)if(mass(u)<=4)check(u);for(let m=h;m<=h+2;m++)for(let j=1;j<=m;j++)for(let k=j;k<=m;k++)for(let u=1;u<=m;u++)for(let v=u;u+v<=m;v++)for(let r=0;r+u+v<=m;r++)check(P[m-j]+P[m-k]+P[m-r-u-v]*(P[u-1]+1n)*(P[v-1]+1n),m)}
 let got=[...S.values()].filter(x=>x.h===h).map(x=>String(x.u));if([...W].sort().join(',')!==got.sort().join(','))throw Error('origin menu mismatch '+t+' '+h)
}
return [...S.values()].sort((a,b)=>a.h-b.h)
}
for(let {L,cfg,M,lo} of groups.filter((x,i)=>process.argv[2]==null||i===Number(process.argv[2]))){
 let maxD=Math.floor((M+L-1)/2),lists=cfg.map((t,i)=>menu(t,lo[i],maxD-4)),bins=Array.from({length:maxD+1},()=>[]);for(let C of lists[2])bins[C.h].push(C);for(let B of bins)B.sort((a,b)=>a.u<b.u?-1:a.u>b.u?1:0);let S=[0,0,0,0,0,0,0,0],rows=[],pending=[];
 for(let A of lists[0])for(let B of lists[1]){if((cfg[2]!=='E4'&&A.u*B.p<B.u*A.p)||A.h===B.h||G(A.u,B.u)!==1n||A.h+B.h+2>maxD)continue;let [n0,d0]=caps[cfg[2]];if(d0*(A.u*B.p+B.u*A.p)+n0*A.p*B.p<=2n*d0*A.p*B.p)continue;S[0]++;
 let Q=A.p*B.p,N=2n*Q-A.u*B.p-B.u*A.p;
 let floor=(x,y)=>x/y; // use exact integer minimum numerator at each depth, including grouped bounds.
 for(let h=2;h<=maxD-A.h-B.h;h++){if(h===A.h||h===B.h)continue;
  let p=P[h],min=N*p/Q+1n;
  for(let [n,v] of [[Q-A.u*B.u,Q],[(A.p-A.u)*B.p,A.p*B.u],[(B.p-B.u)*A.p,B.p*A.u]]){let m=(n*p+v-1n)/v;if(m>min)min=m}
  let list=bins[h],l=0,r=list.length;while(l<r){let m=(l+r)>>1;if(list[m].u<min)l=m+1;else r=m}
 for(let i=l;i<list.length;i++){let C=list[i],d=A.h+B.h+h;if(C.h===A.h||C.h===B.h||cfg[1]===cfg[2]&&C.h<=B.h||cfg[0]===cfg[2]&&C.h<=A.h||A.h+B.h===C.h||A.h+C.h===B.h||B.h+C.h===A.h)continue;S[1]++;
 if(G(A.u,C.u)!==1n||G(B.u,C.u)!==1n)continue;S[2]++;
 let a=A.u*B.u*C.u,b=P[d]-a,us=[A.u,B.u,C.u],hs=[A.h,B.h,C.h];if(b<=0n||mass(b)>L||mass(b)%2!==L%2)continue;S[3]++;
 if(A.u*B.p*C.p+B.u*A.p*C.p+C.u*A.p*B.p<=2n*P[d])continue;S[4]++;
 // exact atom subgroup lower bounds using the integer coefficient grid.
 let y=row(a,us,hs,P[d-1],true);if(!y)continue;S[5]++;
 if(y.some((v,i)=>3n*(a/us[i])*v<(P[hs[i]]-us[i])*P[d-hs[i]]))continue;S[6]++;
 let cross=0n;for(let i=0;i<3;i++)for(let j=i+1;j<3;j++)cross+=a/(us[i]*us[j])*y[i]*y[j];let r=row(a,us,hs,P[d-1]-3n*cross,false);if(!r)continue;S[7]++;rows.push({d,b:String(b),us:us.map(String),hs,y:y.map(String),r:r.map(String)});pending.push(rows.at(-1));
 }}
 }
 let result={L,cfg,maxD,menu:lists.map(x=>x.length),S,rows,pending},expected=[{"L":7,"cfg":["E3","O2","O4"],"maxD":57,"menu":[1429,1481,757117],"S":[58189,18787632,15990990,72,72,3,1,0],"rows":[],"pending":[]},{"L":7,"cfg":["O2","E3","O4"],"maxD":57,"menu":[53,26182,757117],"S":[55091,16161612,13596699,46,46,2,1,0],"rows":[],"pending":[]},{"L":7,"cfg":["O3","O3","E3"],"maxD":53,"menu":[95,11276,2351],"S":[20430,145909,124125,17,17,0,0,0],"rows":[],"pending":[]},{"L":7,"cfg":["O2","O3","E4"],"maxD":48,"menu":[989,8405,35578],"S":[31200,1167069,981288,54,54,4,0,0],"rows":[],"pending":[]}],hit=expected.find(x=>x.cfg.join(',')===cfg.join(','));if(JSON.stringify(result)!==JSON.stringify(hit))throw Error('completed group mismatch '+JSON.stringify(result));console.log(JSON.stringify(result))
}
