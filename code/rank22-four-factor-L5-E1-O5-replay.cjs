/* Rank22 four-factor L5 E1/O5 high-first exact scalar census; source-pinned extension of §46. Usage: node this.cjs E1FAST [startDepth] [endDepth] */
const fs=require('node:fs'),path=require('node:path'),crypto=require('node:crypto'),vm=require('node:vm');
let b=fs.readFileSync(path.join(__dirname,'rank21-fourteen-zero-four-factor-l4-l7.cjs'));if(crypto.createHash('sha1').update('blob '+b.length+'\0').update(b).digest('hex')!=='3d90e9d9771ef1947853902dd45bafee95dafc9b')throw Error('pin');
let old=b.toString('utf8');let a=old.indexOf('function runL567()'),e=old.indexOf('function runO3',a),s=old.slice(a,e),L=5,cfg=process.argv[2]==='E4'?['O2','O2','O2','E4']:['E1','O2','O2','O5'];s=s.replaceAll('h<=85','h<=160').replace('O4:[25n,27n,9]','O4:[25n,27n,9],O5:[79n,81n,17]');
let start=s.indexOf('for(let [L,cfg] of '),end=s.indexOf('){',start);
s=s.slice(0,start)+'for(let [L,cfg] of '+JSON.stringify([[L,cfg]])+s.slice(end);
let rangeStart=Number(process.argv[3]||7),rangeStop=Number(process.argv[4]||155);
s=s.replace('for(let d=7;d<=maxD;d++)','for(let d='+rangeStart+';d<=Math.min(maxD,'+rangeStop+');d++)').replace('gen(d-1,m,0n);\n }}','gen(d-1,m,0n);\n }console.error(JSON.stringify({d,tag,S:[...S],rows:rows.length}));}');
if(process.argv[2]==='E1FAST'){
s=s.replace('function check(d,b)',`const high=lists[1].filter(x=>81n*x.u>37n*P[x.h]), all=lists[1].slice().sort((a,b)=>{let q=a.u*P[b.h]-b.u*P[a.h];return q>0n?-1:q<0n?1:0});
function check(d,b)`);
s=s.replace('rec(0,a,d,[]);',`for(let H of high){if(H.h>d-5||a%H.u)continue; S[1]++;let q=a/H.u;
 for(let E of lists[0]){if(E.h>d-H.h-4||q%E.u||gcd(E.u,H.u)!==1n)continue;S[2]++;let rem=q/E.u,dep=d-H.h-E.h;
  let Ae=E.u,Be=P[E.h],Ah=H.u,Bh=P[H.h];
  let loN=81n*Be*Bh-79n*Ae*Ah,loD=81n*Ae*Ah+79n*(Ae*Bh+Ah*Be);
  if(loN<=0n)throw Error('bad bound');
  let prodN=a,prodD=P[d];
  for(let O of all){if(O.u*loD<loN*P[O.h])break;
   if(O.h>dep-2||O.u*Bh>Ah*P[O.h]||rem%O.u||gcd(O.u,H.u)!==1n||gcd(O.u,E.u)!==1n)continue;
   if(O.u*Ah*Ae*79n*prodD<prodN*P[O.h]*Bh*Be*81n)continue;
   let f=[H,O].sort((x,y)=>x.u<y.u?-1:x.u>y.u?1:0);
   last(rem/O.u,dep-O.h,[E,...f]);
  }
 }
}`);
}
let z=vm.runInNewContext(s+'\nrunL567()',{console});
const P=[1n];for(let i=1;i<=220;i++)P.push(3n*P[i-1]);
function gcd(a,b){while(b)[a,b]=[b,a%b];return a}
function row(a,us,hs,R){if(R<0n)return null;let y=[],r=R,small=-1;for(let i=0;i<4;i++){let u=us[i],v=a/u,max=P[hs[i]-1];if(u<=max){if(small>=0)throw Error('two small');small=i;continue}let g=u,b=v%u,c=0n,d=1n;while(b){let q=g/b;[g,b]=[b,g%b];[c,d]=[d,c-q*d]}if(g!==1n)return null;let x=(R*c%u+u)%u;if(x<0n||x>max)return null;y[i]=x;r-=v*x;}if(small<0)return r===0n?y:null;let v=a/us[small];if(r%v)return null;let x=r/v;if(x<0n||x>P[hs[small]-1])return null;y[small]=x;return y;}
let pending=[];for(let r of z.rows){let u=r.us.map(BigInt),y=r.y.map(BigInt),a=u.reduce((p,q)=>p*q,1n),R=P[r.d-1],cross=0n;for(let i=0;i<4;i++)for(let j=i+1;j<4;j++)cross+=a/(u[i]*u[j])*y[i]*y[j];let q=row(a,u,r.hs,R-3n*cross);if(q)pending.push({...r,q:q.map(String),residual:String(R-3n*cross)})}
if(L===7&&(JSON.stringify(z.stats)!==JSON.stringify({"7:E1,O2,O2,O3":[48,[436582,800801,633534,14,8,0]]})||z.rows.length||pending.length))throw Error("L7 mismatch");
if(process.argv[2]==="E4"&&(JSON.stringify(z.stats)!==JSON.stringify({"5:O2,O2,O2,E4":[83,[98482,93771,58177,1,1,0]]})||z.rows.length||pending.length))throw Error("E4 mismatch");
console.log(JSON.stringify({stats:z.stats,rows:z.rows,pending},null,2));

// All ranges here were independently completed; a whole-range run also asserts their sum.
const expected=[[7,32,[5395,2540,6964,15,11,2]],[33,64,[38192,17628,48140,1,0,0]],[65,80,[41624,19558,53700,0,0,0]],[81,96,[62104,28480,77805,0,0,0]],[97,108,[62482,28941,78885,0,0,0]],[109,119,[70895,33243,90740,0,0,0]],[120,129,[76910,35635,97877,0,0,0]],[130,138,[80220,36933,99743,0,0,0]],[139,146,[80668,37739,104554,0,0,0]],[147,151,[55130,24513,67285,0,0,0]],[152,155,[46815,22525,61259,0,0,0]]];
const cases=[{"tag":"5:E1,O2,O2,O5","d":12,"b":"357211","us":["2","7","19","655"],"hs":[1,2,3,6],"y":["1","1","4","107"]},{"tag":"5:E1,O2,O2,O5","d":23,"b":"66248903621","us":["2","7","118099","16871"],"hs":[1,2,11,9],"y":["1","1","22143","4971"]}];
if(process.argv[2]==='E1FAST'){
 const hit=rangeStart===7&&rangeStop===155?[7,155,[620435,287735,786952,16,11,2]]:expected.find(([a,b])=>a===rangeStart&&b===rangeStop);
 if(hit){const got=z.stats['5:E1,O2,O2,O5'][1];const wantRows=cases.filter(x=>x.d>=rangeStart&&x.d<=rangeStop);if(JSON.stringify(got)!==JSON.stringify(hit[2])||JSON.stringify(z.rows)!==JSON.stringify(wantRows)||pending.length)throw Error('completed E1/O5 census mismatch');}
}
