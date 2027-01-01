/* Rank22 final L5 E1/O2/O3/O4 exact high-band and quadratic residual census. Usage node file.cjs LAST [startDepth] [endDepth]. */
const fs=require('node:fs'),path=require('node:path'),crypto=require('node:crypto'),vm=require('node:vm');
let b=fs.readFileSync(path.join(__dirname,'rank21-fourteen-zero-four-factor-l4-l7.cjs'));if(crypto.createHash('sha1').update('blob '+b.length+'\0').update(b).digest('hex')!=='3d90e9d9771ef1947853902dd45bafee95dafc9b')throw Error('pin');
let old=b.toString('utf8');let a=old.indexOf('function runL567()'),e=old.indexOf('function runO3',a),s=old.slice(a,e),L=5,cfg=['E1','O2','O3','O4'];s=s.replaceAll('h<=85','h<=160').replace('O4:[25n,27n,9]','O4:[25n,27n,9],O5:[79n,81n,17]');
let start=s.indexOf('for(let [L,cfg] of '),end=s.indexOf('){',start);
s=s.slice(0,start)+'for(let [L,cfg] of '+JSON.stringify([[L,cfg]])+s.slice(end);
let rangeStart=Number(process.argv[3]||7),rangeStop=Number(process.argv[4]||137);
s=s.replace('for(let d=7;d<=maxD;d++)','for(let d='+rangeStart+';d<=Math.min(maxD,'+rangeStop+');d++)').replace('gen(d-1,m,0n);\n }}','gen(d-1,m,0n);\n }console.error(JSON.stringify({d,tag,S:[...S],rows:rows.length}));}');
s=s.replace('function check(d,b)',`const highs=[[],[]],seen=[new Set,new Set];function highadd(t,u,h){let key=u+','+h;if(u%3n&&27n*u>13n*P[h]&&9n*u<=7n*P[h]&&!seen[t].has(key)){seen[t].add(key);highs[t].push({u,h,t})}}
for(let h=2;h<=137;h++){for(let t=0;t<2;t++)highadd(t,2n*P[h-1]+1n,h);for(let j=1;j<=2;j++){let k=h-j;if(k>=j)highadd(1,P[h-1]+(P[j-1]+1n)*(P[k-1]+1n),h)}}for(let t=0;t<2;t++)highadd(t,5n,2);
const high=highs.flat();function check(d,b)`);
s=s.replace('rec(0,a,d,[]);',`for(let H of high){if(H.h>d-5||a%H.u)continue; S[1]++;let q=a/H.u;
 for(let E of lists[0]){if(E.h>d-H.h-4||q%E.u||gcd(E.u,H.u)!==1n)continue;S[2]++;
  let A=H.u,B=E.u,X=P[H.h],Y=P[E.h],Q=q/E.u,T=P[d-H.h-E.h];
  if(Q*243n>175n*T)continue;
  let z=A*B*(625n*T+729n*Q)+675n*(A*Y+B*X)*Q>=675n*X*Y*T;
  let v=A*B*(49n*T+81n*Q)+63n*(A*Y+B*X)*Q>=63n*X*Y*T;
  if(!z&&!v)continue;S[3]++;
  pending.push({d,b:String(b),q:String(Q),h:d-H.h-E.h,u:[String(A),String(B)],hs:[H.h,E.h],high:H.t});
 }
}`);
let z=vm.runInNewContext(s+'\nrunL567()',{console});


function residual(input){
const P=[1n];for(let h=1;h<=180;h++)P.push(3n*P[h-1]);const G=(a,b)=>{while(b)[a,b]=[b,a%b];return a};
const mass=x=>{let m=0;while(x){m+=Number(x%3n);x/=3n}return m};
function cap(u,h,t){if(h<2||u<=1n||u%3n===0n||u%2n!==1n)return false;let [p,q,m]=t===2?[25n,27n,9]:[7n,9n,t===0?3:5];return u*q<=p*P[h]&&mass(u)<=m}
let maps=[new Map,new Map];function add(t,u,h){while(h&&u%3n===0n){u/=3n;h--}if(h<=135&&cap(u,h,t)&&1353n*u>=379n*P[h])maps[t].set(u+','+h,{u,h,p:P[h]})}
for(let h=2;h<=135;h++)for(let i=1;i<=h;i++){let u=P[h-1]+P[h-i]+1n;add(0,u,h);add(1,u,h)}
// raw-five j=1: first primitive at 1, scaled two two-token factors.
for(let h=2;h<=135;h++)for(let i=1;i<=Math.floor(h/2);i++)for(let j=i;i+j<=h;j++)add(1,P[h-1]+(P[i-1]+1n)*(P[j-1]+1n),h);
// raw-five j>=2: r=0; at least one normalized factor has u<=2.
for(let j=2;j<=137;j++)for(let u=1;u<=2;u++)for(let v=u;v+u<=137;v++){let d=Math.max(j,u+v);add(1,P[d-j]+P[d-u-v]*(P[u-1]+1n)*(P[v-1]+1n),d)}
const lists=maps.map(M=>[...M.values()].sort((a,b)=>{let q=a.u*b.p-b.u*a.p;return q<0n?-1:q>0n?1:0}));
// Match low-depth actual origin catalogues independently.
for(let h=2;h<=7;h++){let expected=new Set,add0=u=>{if(cap(u,h,0)&&1353n*u>=379n*P[h])expected.add(String(u))};
 for(let i=1;i<=h;i++)for(let j=i;j<=h;j++)for(let l=j;l<=h;l++)add0(P[h-i]+P[h-j]+P[h-l]);
 if([...expected].sort().join(',')!==lists[0].filter(x=>x.h===h).map(x=>String(x.u)).sort().join(','))throw Error('O2 menu mismatch');
 for(let m=h;m<=h+2;m++)for(let j=1;j<=m;j++)for(let a=1;a<=m;a++)for(let b=a;b<=m;b++)for(let c=1;c<=m;c++)for(let d=c;d<=m;d++)for(let r=0;r+b+d<=m;r++){
 let n=P[m-j]+P[m-r-a-c]+P[m-r-a-d]+P[m-r-b-c]+P[m-r-b-d];if(n%P[m-h])continue;let u=n/P[m-h];if(cap(u,h,1)&&1353n*u>=379n*P[h])expected.add(String(u))
 }
 if([...expected].sort().join(',')!==lists[1].filter(x=>x.h===h).map(x=>String(x.u)).sort().join(','))throw Error('O3 origin menu mismatch');
}
function lower(A,p,lo=0,hi=A.length){while(lo<hi){let m=(lo+hi)>>1;if(p(A[m]))hi=m;else lo=m+1}return lo}
let S=[0,0,0,0,0,0,0],rows=[],pending=[];
function row(a,us,hs,R,strict){if(R<0n)return null;let ys=[],r=R,small=-1;
 for(let i=0;i<4;i++){let u=us[i],v=a/u,m=P[hs[i]-1];if(u<=m){if(small!==-1)throw Error('two small');small=i;continue}let x=u,b=v%u,c=0n,d=1n;while(b){let q=x/b;[x,b]=[b,x%b];[c,d]=[d,c-q*d]}if(x!==1n)return null;let y=(R*c%u+u)%u;if(y<(strict?1n:0n)||y>m)return null;ys[i]=y;r-=v*y}
 if(small===-1)return r===0n?ys:null;let v=a/us[small];if(r%v)return null;let y=r/v;if(y<(strict?1n:0n)||y>P[hs[small]-1])return null;ys[small]=y;return ys
}
for(let z of input.pending){
 let [A,B]=z.u.map(BigInt),[ha,hb]=z.hs,X=P[ha],Y=P[hb],q=BigInt(z.q),T=P[z.h],a=P[z.d]-BigInt(z.b);S[0]++;
 let loN=27n*X*Y-25n*A*B,loD=27n*A*B+25n*(A*Y+B*X),L=lists[1-z.high];
 let start=lower(L,c=>c.u*loD>=loN*c.p&&25n*T*c.u>=27n*q*c.p);let end=lower(L,c=>c.u*X>A*c.p);
 if(start>=end)continue;S[1]++;
 const mid=lower(L,c=>c.u*c.u*T>=q*c.p*c.p,start,end);
 const first=c=>{let v=c.u,p=c.p;return A*B*(T*v*v+q*p*p)+(A*Y+B*X)*q*v*p>=X*Y*T*v*p};
 const left=lower(L,c=>!first(c),start,mid),right=lower(L,c=>first(c),mid,end);
 if(S[1]<=4){for(let j=start;j<end;j++)if(first(L[j])!==(j<left||j>=right))throw Error('quadratic interval mismatch')}
 for(let [i,j] of [[start,left],[right,end]])for(;i<j;i++){let {u,h}=L[i];if(h>z.h-2)continue;S[2]++;if(q%u)continue;S[3]++;let v=q/u,k=z.h-h;if(!cap(v,k,2))continue;S[4]++;
 let us=[A,B,u,v],hs=[ha,hb,h,k];if(us.some((u,i)=>us.slice(0,i).some(v=>G(u,v)!==1n)))continue;let sum=us.reduce((s,u,i)=>s+a/u*P[hs[i]],0n);if(sum<P[z.d])throw Error('conditioned exact e3 mismatch');S[5]++;
 let y=row(a,us,hs,P[z.d-1],true);if(!y)continue;S[6]++;let rec={d:z.d,b:z.b,us:us.map(String),hs,y:y.map(String),high:z.high};rows.push(rec);
 let cross=0n;for(let i=0;i<4;i++)for(let j=i+1;j<4;j++)cross+=a/(us[i]*us[j])*y[i]*y[j];
 let R=P[z.d-1]-3n*cross,r=row(a,us,hs,R,false);if(r)pending.push({...rec,R:String(R),r:r.map(String)});
 }
}
return {S,rows,pending,menu:lists.map(x=>x.length)};

}
const result=residual(z),expected=[[105,117,[79443,78026,211996,32506,0,0],[32506,23327,225937,5862,0,0,0]],[118,128,[82577,79929,222770,33816,0,0],[33816,24371,233567,6204,0,0,0]],[129,137,[79022,77815,208858,31891,0,0],[31891,22922,229215,5178,0,0,0]],[33,50,[15351,15035,40998,6759,0,0],[6759,4731,39595,1206,0,0,0]],[51,70,[36310,35420,96564,15356,0,0],[15356,10884,99303,2629,0,0,0]],[7,32,[5395,5240,14336,2589,0,0],[2589,1766,12072,441,20,11,2]],[71,90,[64310,62653,170864,26678,0,0],[26678,19023,175053,4593,0,0,0]],[91,104,[65961,64162,177721,27369,0,0],[27369,19701,183546,4833,0,0,0]]];
const cases=[{"d":12,"b":"357211","us":["7","2","19","655"],"hs":[2,1,3,6],"y":["1","1","4","107"],"high":0},{"d":12,"b":"357211","us":["7","2","19","655"],"hs":[2,1,3,6],"y":["1","1","4","107"],"high":1}];
const hit=rangeStart===7&&rangeStop>=137?[7,137,[428369,418280,1144107,176964,0,0],[176964,126725,1198288,30946,20,11,2]]:expected.find(([a,b])=>a===rangeStart&&b===rangeStop);if(hit&&(JSON.stringify(hit[2])!==JSON.stringify(z.stats['5:E1,O2,O3,O4'][1])||JSON.stringify(hit[3])!==JSON.stringify(result.S)||JSON.stringify(result.rows)!==JSON.stringify(cases.filter(x=>x.d>=rangeStart&&x.d<=rangeStop))||result.pending.length||JSON.stringify(result.menu)!==JSON.stringify([9179,216476])))throw Error('completed census mismatch');
console.log(JSON.stringify({stage:z.stats,conditioned:z.pending.length,residual:result},null,2));
