/* Rank22 four-factor L6/L7 cap relaxation; source-pinned extension of §46. */
const fs=require('node:fs'),path=require('node:path'),crypto=require('node:crypto'),vm=require('node:vm');
let b=fs.readFileSync(path.join(__dirname,'rank21-fourteen-zero-four-factor-l4-l7.cjs'));if(crypto.createHash('sha1').update('blob '+b.length+'\0').update(b).digest('hex')!=='3d90e9d9771ef1947853902dd45bafee95dafc9b')throw Error('pin');
let old=b.toString('utf8');let a=old.indexOf('function runL567()'),e=old.indexOf('function runO3',a),s=old.slice(a,e),L=5,cfg=process.argv[2]==='E4'?['O2','O2','O2','E4']:['E1','O2','O2','O5'];s=s.replaceAll('h<=85','h<=160').replace('O4:[25n,27n,9]','O4:[25n,27n,9],O5:[79n,81n,17]');
let start=s.indexOf('for(let [L,cfg] of '),end=s.indexOf('){',start);
s=s.slice(0,start)+'for(let [L,cfg] of '+JSON.stringify([[L,cfg]])+s.slice(end);
let z=vm.runInNewContext(s+'\nrunL567()',{console});
const P=[1n];for(let i=1;i<=220;i++)P.push(3n*P[i-1]);
function gcd(a,b){while(b)[a,b]=[b,a%b];return a}
function row(a,us,hs,R){if(R<0n)return null;let y=[],r=R,small=-1;for(let i=0;i<4;i++){let u=us[i],v=a/u,max=P[hs[i]-1];if(u<=max){if(small>=0)throw Error('two small');small=i;continue}let g=u,b=v%u,c=0n,d=1n;while(b){let q=g/b;[g,b]=[b,g%b];[c,d]=[d,c-q*d]}if(g!==1n)return null;let x=(R*c%u+u)%u;if(x<0n||x>max)return null;y[i]=x;r-=v*x;}if(small<0)return r===0n?y:null;let v=a/us[small];if(r%v)return null;let x=r/v;if(x<0n||x>P[hs[small]-1])return null;y[small]=x;return y;}
let pending=[];for(let r of z.rows){let u=r.us.map(BigInt),y=r.y.map(BigInt),a=u.reduce((p,q)=>p*q,1n),R=P[r.d-1],cross=0n;for(let i=0;i<4;i++)for(let j=i+1;j<4;j++)cross+=a/(u[i]*u[j])*y[i]*y[j];let q=row(a,u,r.hs,R-3n*cross);if(q)pending.push({...r,q:q.map(String),residual:String(R-3n*cross)})}
if(L===7&&(JSON.stringify(z.stats)!==JSON.stringify({"7:E1,O2,O2,O3":[48,[436582,800801,633534,14,8,0]]})||z.rows.length||pending.length))throw Error("L7 mismatch");
if(process.argv[2]==="E4"&&(JSON.stringify(z.stats)!==JSON.stringify({"5:O2,O2,O2,E4":[83,[98482,93771,58177,1,1,0]]})||z.rows.length||pending.length))throw Error("E4 mismatch");
console.log(JSON.stringify({stats:z.stats,rows:z.rows,pending},null,2));
