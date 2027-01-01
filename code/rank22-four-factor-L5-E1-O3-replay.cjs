/* Rank22 four-factor L5 E1/O3^3 high-constant and exact residual-origin catalogue. Usage node file.cjs O3 [startDepth] [endDepth]. */
const fs=require('node:fs'),path=require('node:path'),crypto=require('node:crypto'),vm=require('node:vm');
let b=fs.readFileSync(path.join(__dirname,'rank21-fourteen-zero-four-factor-l4-l7.cjs'));if(crypto.createHash('sha1').update('blob '+b.length+'\0').update(b).digest('hex')!=='3d90e9d9771ef1947853902dd45bafee95dafc9b')throw Error('pin');
let old=b.toString('utf8');let a=old.indexOf('function runL567()'),e=old.indexOf('function runO3',a),s=old.slice(a,e),L=5,cfg=['E1','O3','O3','O3'];s=s.replaceAll('h<=85','h<=160').replace('O4:[25n,27n,9]','O4:[25n,27n,9],O5:[79n,81n,17]');
let start=s.indexOf('for(let [L,cfg] of '),end=s.indexOf('){',start);
s=s.slice(0,start)+'for(let [L,cfg] of '+JSON.stringify([[L,cfg]])+s.slice(end);
let rangeStart=Number(process.argv[3]||7),rangeStop=Number(process.argv[4]||127);
s=s.replace('for(let d=7;d<=maxD;d++)','for(let d='+rangeStart+';d<=Math.min(maxD,'+rangeStop+');d++)').replace('gen(d-1,m,0n);\n }}','gen(d-1,m,0n);\n }console.error(JSON.stringify({d,tag,S:[...S],rows:rows.length}));}');
s=s.replace('function check(d,b)',`const high=[];for(let h=2;h<=130;h++)high.push({u:2n*P[h-1]+1n,h});high.push({u:17n,h:3});
function check(d,b)`);
s=s.replace('rec(0,a,d,[]);',`for(let H of high){if(H.h>d-5||a%H.u)continue; S[1]++;let q=a/H.u;
 for(let E of lists[0]){if(E.h>d-H.h-4||q%E.u||gcd(E.u,H.u)!==1n)continue;S[2]++;
  let A=H.u,B=E.u,X=P[H.h],Y=P[E.h],Q=q/E.u,T=P[d-H.h-E.h];
  if(Q*81n>49n*T)continue;
  if(A*B*(49n*T+81n*Q)+63n*(A*Y+B*X)*Q<63n*X*Y*T)continue;S[3]++;
  pending.push({d,b:String(b),q:String(Q),h:d-H.h-E.h,u:[String(A),String(B)],hs:[H.h,E.h]});
 }
}`);
let z=vm.runInNewContext(s+'\nrunL567()',{console});


function residual(input){
const P=[1n];for(let h=1;h<=180;h++)P.push(3n*P[h-1]);
const G=(a,b)=>{while(b)[a,b]=[b,a%b];return a};
const mass=x=>{let m=0;while(x){m+=Number(x%3n);x/=3n}return m};
function cap(u,h){return h>=2&&u>1n&&u%3n!==0n&&u%2n===1n&&9n*u<=7n*P[h]&&399n*u>=145n*P[h]&&mass(u)<=5}
let cat=Array.from({length:64},()=>[]);
for(let h=2;h<=63;h++){let S=new Set;function add(u){if(cap(u,h))S.add(u)}
 for(let i=1;i<=h;i++)add(P[h-1]+P[h-i]+1n);
 for(let j=1;j<=Math.floor(h/2);j++)for(let k=j;k+j<=h;k++)add(P[h-1]+(P[j-1]+1n)*(P[k-1]+1n));
 add(4n*P[h-2]+1n);if(h===3)add(11n);
 cat[h]=[...S]
}
// Exhaustive relaxed raw origins using two independently scaled two-token children.
// Include all raw denominators through h+2: at most two ternary carries can shorten depth.
for(let h=2;h<=7;h++){let S=new Set;for(let j=1;j<=h;j++)for(let k=j;k<=h;k++)for(let l=k;l<=h;l++){let u=P[h-j]+P[h-k]+P[h-l];if(cap(u,h))S.add(u)}
 for(let m=h;m<=h+2;m++)for(let j=1;j<=m;j++)for(let a=1;a<=m;a++)for(let b=a;b<=m;b++)for(let c=1;c<=m;c++)for(let d=c;d<=m;d++)for(let r=0;r+b+d<=m;r++){
  let n=P[m-j]+P[m-r-a-c]+P[m-r-a-d]+P[m-r-b-c]+P[m-r-b-d];if(n%P[m-h])continue;let u=n/P[m-h];if(cap(u,h))S.add(u)
 }
 if([...S].map(String).sort().join(',')!==cat[h].map(String).sort().join(','))throw Error('O3 origin mismatch at '+h)
}
let S=[0,0,0,0,0,0],rows=[],pending=[];
function row(a,us,hs,R,strict){if(R<0n)return null;let ys=[],r=R,small=-1;
 for(let i=0;i<4;i++){let u=us[i],v=a/u,m=P[hs[i]-1];if(u<=m){if(small!==-1)throw Error('two small');small=i;continue}let x=u,b=v%u,c=0n,d=1n;while(b){let q=x/b;[x,b]=[b,x%b];[c,d]=[d,c-q*d]}if(x!==1n)return null;let y=(R*c%u+u)%u;if(y<(strict?1n:0n)||y>m)return null;ys[i]=y;r-=v*y}
 if(small===-1)return r===0n?ys:null;let v=a/us[small];if(r%v)return null;let y=r/v;if(y<(strict?1n:0n)||y>P[hs[small]-1])return null;ys[small]=y;return ys
}
for(let z of input.pending){
 let [A,B]=z.u.map(BigInt),[ha,hb]=z.hs,X=P[ha],Y=P[hb],q=BigInt(z.q),T=P[z.h],a=P[z.d]-BigInt(z.b);S[0]++;
 let loN=9n*X*Y-7n*A*B,loD=9n*A*B+7n*(A*Y+B*X);
 for(let h=2;h<=Math.floor(z.h/2);h++)for(let u of cat[h]){if(u*X>A*P[h]||u*loD<loN*P[h]||7n*T*u<9n*q*P[h])continue;S[1]++;if(q%u)continue;S[2]++;let v=q/u,k=z.h-h;if(!cap(v,k)||v*X>A*P[k]||h===k&&v<u)continue;S[3]++;
 let us=[A,B,u,v],hs=[ha,hb,h,k];if(us.some((u,i)=>us.slice(0,i).some(v=>G(u,v)!==1n)))continue;let sum=us.reduce((s,u,i)=>s+a/u*P[hs[i]],0n);if(sum<P[z.d])continue;S[4]++;
 let y=row(a,us,hs,P[z.d-1],true);if(!y)continue;S[5]++;let rec={d:z.d,b:z.b,us:us.map(String),hs,y:y.map(String)};rows.push(rec);
 let cross=0n;for(let i=0;i<4;i++)for(let j=i+1;j<4;j++)cross+=a/(us[i]*us[j])*y[i]*y[j];
 let R=P[z.d-1]-3n*cross,r=row(a,us,hs,R,false);if(r)pending.push({...rec,R:String(R),r:r.map(String)});
 }
}
return {S,rows,pending,menu:cat.reduce((a,b)=>a+b.length,0)};

}
const result=residual(z),expected=[[111,127,[3995,1140,2090,837,0,0],[837,40442,185,0,0,0]],[33,50,[1440,427,792,313,0,0],[313,4794,80,0,0,0]],[51,70,[2360,686,1223,502,0,0],[502,12168,107,0,0,0]],[7,32,[936,284,493,206,0,0],[206,1447,34,2,1,0]],[71,90,[3160,899,1666,668,0,0],[668,20831,150,0,0,0]],[91,110,[3960,1159,2187,861,0,0],[861,34835,209,0,0,0]]];
const hit=rangeStart===7&&rangeStop>=127?[7,127,[15851,4595,8451,3387,0,0],[3387,114517,765,2,1,0]]:expected.find(([a,b])=>a===rangeStart&&b===rangeStop);if(hit&&(JSON.stringify(hit[2])!==JSON.stringify(z.stats['5:E1,O3,O3,O3'][1])||JSON.stringify(hit[3])!==JSON.stringify(result.S)||result.rows.length||result.pending.length||result.menu!==2137))throw Error('completed census mismatch');
console.log(JSON.stringify({stage:z.stats,conditioned:z.pending.length,residual:result},null,2));
