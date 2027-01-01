/* Rank22 L5 E3/O3 two-stage replay; node file.cjs E3 [startDepth] [endDepth]. */
const fs=require('node:fs'),path=require('node:path'),crypto=require('node:crypto'),vm=require('node:vm');
let b=fs.readFileSync(path.join(__dirname,'rank21-fourteen-zero-four-factor-l4-l7.cjs'));if(crypto.createHash('sha1').update('blob '+b.length+'\0').update(b).digest('hex')!=='3d90e9d9771ef1947853902dd45bafee95dafc9b')throw Error('pin');
let old=b.toString('utf8');let a=old.indexOf('function runL567()'),e=old.indexOf('function runO3',a),s=old.slice(a,e),L=5,cfg=['O2','O2','O3','E3'];s=s.replaceAll('h<=85','h<=160').replace('O4:[25n,27n,9]','O4:[25n,27n,9],O5:[79n,81n,17]');
let start=s.indexOf('for(let [L,cfg] of '),end=s.indexOf('){',start);
s=s.slice(0,start)+'for(let [L,cfg] of '+JSON.stringify([[L,cfg]])+s.slice(end);
let rangeStart=Number(process.argv[3]||7),rangeStop=Number(process.argv[4]||92);
s=s.replace('for(let d=7;d<=maxD;d++)','for(let d='+rangeStart+';d<=Math.min(maxD,'+rangeStop+');d++)').replace('gen(d-1,m,0n);\n }}','gen(d-1,m,0n);\n }console.error(JSON.stringify({d,tag,S:[...S],rows:rows.length}));}');
s=s.replace('function check(d,b)',`const high=lists[0].filter(x=>81n*x.u>37n*P[x.h]), all=lists[1].slice().sort((a,b)=>{let q=a.u*P[b.h]-b.u*P[a.h];return q>0n?-1:q<0n?1:0});
function check(d,b)`);
s=s.replace('rec(0,a,d,[]);',`for(let H of high){if(H.h>d-5||a%H.u)continue; S[1]++;let q=a/H.u;
 for(let O of all){if(O.h>d-H.h-3||O.u*P[H.h]>H.u*P[O.h]||q%O.u||gcd(O.u,H.u)!==1n)continue;S[2]++;
  let A=H.u,B=O.u,X=P[H.h],Y=P[O.h],Q=q/O.u,T=P[d-H.h-O.h];
  // remaining product w=Q/T, E3<=8/9 and O3<=7/9, check fixed-product cap and conditioned e3 endpoint maxima.
  if(Q*81n>56n*T)continue;
  // AB(8/9+9w/8)+(A+B)w, multiplied by 72XYT; alternate 7/9+9w/7 by63XYT.
  let z=A*B*(64n*T+81n*Q)+72n*(A*Y+B*X)*Q>=72n*X*Y*T;
  let v=A*B*(49n*T+81n*Q)+63n*(A*Y+B*X)*Q>=63n*X*Y*T;
  if(!z&&!v)continue;S[3]++;
  pending.push({d,b:String(b),q:String(Q),h:d-H.h-O.h,u:[String(A),String(B)],hs:[H.h,O.h]});
 }
}`);
let z=vm.runInNewContext(s+'\nrunL567()',{console});


function residual(input){
const P=[1n];for(let h=1;h<=170;h++)P.push(3n*P[h-1]);
const G=(a,b)=>{while(b)[a,b]=[b,a%b];return a};
const mass=x=>{let m=0;while(x){m+=Number(x%3n);x/=3n}return m};
function cap(u,h,t){if(h<(t==='E3'?1:2)||u<=1n||u%3n===0n)return false;let [p,q,m,par]=t==='E3'?[8n,9n,4,0n]:[7n,9n,5,1n];return u*q<=p*P[h]&&mass(u)<=m&&u%2n===par}
let cat=Array.from({length:93},()=>[]);
for(let h=1;h<=90;h++){let S=new Set;function add(u){if(cap(u,h,'E3')&&1323n*u>=386n*P[h])S.add(u)}
 add(P[h-1]+1n);if(h===3)add(8n);
 for(let i=1;i<=h;i++)for(let j=i;j<=h;j++){if(i===1&&j===1||i===h||j===h&&i===h)continue;let u=P[h-1]+P[h-i]+P[h-j]+1n;if(mass(u)===4)add(u)}
 cat[h]=[...S]
}
for(let h=1;h<=7;h++){let expected=[];for(let u=2n;u<P[h];u++)if(cap(u,h,'E3')&&1323n*u>=386n*P[h])expected.push(String(u));if(expected.sort().join(',')!==cat[h].map(String).sort().join(','))throw Error('E3 menu mismatch '+h);}
let S=[0,0,0,0,0,0],rows=[],pending=[];
function row(a,us,hs,R,strict){if(R<0n)return null;let ys=[],r=R,small=-1;
 for(let i=0;i<4;i++){let u=us[i],v=a/u,m=P[hs[i]-1];if(u<=m){if(small!==-1)throw Error('two small');small=i;continue}let x=u,b=v%u,c=0n,d=1n;while(b){let q=x/b;[x,b]=[b,x%b];[c,d]=[d,c-q*d]}if(x!==1n)return null;let y=(R*c%u+u)%u;if(y<(strict?1n:0n)||y>m)return null;ys[i]=y;r-=v*y}
 if(small===-1)return r===0n?ys:null;let v=a/us[small];if(r%v)return null;let y=r/v;if(y<(strict?1n:0n)||y>P[hs[small]-1])return null;ys[small]=y;return ys
}
for(let z of input.pending){
 let [A,B]=z.u.map(BigInt),[ha,hb]=z.hs,X=P[ha],Y=P[hb],q=BigInt(z.q),T=P[z.h],a=P[z.d]-BigInt(z.b);S[0]++;
 let loN=9n*X*Y-7n*A*B,loD=9n*A*B+7n*(A*Y+B*X);
 for(let h=1;h<=z.h-2;h++)for(let u of cat[h]){if(u*loD<loN*P[h]||7n*T*u<9n*q*P[h])continue;S[1]++;if(q%u)continue;S[2]++;let v=q/u,k=z.h-h;if(!cap(v,k,'O3'))continue;S[3]++;
 let us=[A,B,u,v],hs=[ha,hb,h,k];if(us.some((u,i)=>us.slice(0,i).some(v=>G(u,v)!==1n)))continue;let sum=us.reduce((s,u,i)=>s+a/u*P[hs[i]],0n);if(sum<P[z.d])continue;S[4]++;
 let y=row(a,us,hs,P[z.d-1],true);if(!y)continue;S[5]++;let rec={d:z.d,b:z.b,us:us.map(String),hs,y:y.map(String)};rows.push(rec);
 let cross=0n;for(let i=0;i<4;i++)for(let j=i+1;j<4;j++)cross+=a/(us[i]*us[j])*y[i]*y[j];
 let R=P[z.d-1]-3n*cross,r=row(a,us,hs,R,false);if(r)pending.push({...rec,R:String(R),r:r.map(String)});
 }
}
return {S,rows,pending,menu:cat.reduce((a,b)=>a+b.length,0)};

}
const result=residual(z),expected=[[31,50,[16330,7682,4565,345,0,0],[345,21806,185,0,0,0]],[51,70,[36330,16737,10266,708,0,0],[708,63880,229,0,0,0]],[7,30,[4460,2091,1239,112,0,0],[112,2290,60,7,6,0]],[71,92,[72610,33812,21529,1540,0,0],[1540,185185,500,0,0,0]]];
const hit=rangeStart===7&&rangeStop>=92?[7,92,[129730,60322,37599,2705,0,0],[2705,273161,974,7,6,0]]:expected.find(([a,b])=>a===rangeStart&&b===rangeStop);if(hit&&(JSON.stringify(hit[2])!==JSON.stringify(z.stats['5:O2,O2,O3,E3'][1])||JSON.stringify(hit[3])!==JSON.stringify(result.S)||result.rows.length||result.pending.length||result.menu!==125492))throw Error('completed census mismatch');
console.log(JSON.stringify({stage:z.stats,conditioned:z.pending.length,residual:result},null,2));
