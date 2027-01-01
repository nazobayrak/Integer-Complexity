// Four-factor, fourteen-zero L3 direct sparse-divisibility replay; see canonical frontier §45.
const P=[1n];for(let i=1;i<=220;i++)P.push(3n*P[i-1]);function gcd(a,b){while(b)[a,b]=[b,a%b];return a}function mass(a){let m=0;while(a){m+=Number(a%3n);a/=3n}return m}
const O2=[],O3=[],E3=[];
for(let h=2;h<=200;h++){for(let u of [2n*P[h-1]+1n,4n*P[h-2]+1n])O2.push({u,h});O3.push({u:5n*P[h-2]+2n,h});}
O3.push(...O2);
function row(a,us,hs){let R=P[hs.reduce((x,y)=>x+y,0)-1],y=[],r=R,small=-1;for(let i=0;i<4;i++){let u=us[i],v=a/u,max=P[hs[i]-1];if(u<=max){if(small>=0)throw Error('two small');small=i;continue}let g=u,b=v%u,c=0n,d=1n;while(b){let q=g/b;[g,b]=[b,g%b];[c,d]=[d,c-q*d]}if(g!==1n)return null;let x=(R*c%u+u)%u;if(x<1n||x>max)return null;y[i]=x;r-=v*x;}if(small<0)return r===0n?y:null;let v=a/us[small];if(r%v)return null;let x=r/v;if(x<1n||x>P[hs[small]-1])return null;y[small]=x;return y;}
const menu={O2:[7n,9n,3],O3:[7n,9n,5],O4:[25n,27n,9],E3:[8n,9n,4],E4:[26n,27n,6],E5:[80n,81n,10]};
function cap(u,h,t){let [A,B,M]=menu[t];return u>1n&&u%3n!==0n&&u*B<=A*P[h]&&mass(u)<=M&&(u%2n===0n)===(t[0]==='E')}
let stats={},rows=[];
for(let cfg of [['O2','O2','E3','O4'],['O2','O3','O3','E3'],['O2','O2','O3','E4'],['O2','O2','O2','E5']]){
 let tag=cfg.join(','),maxD=Math.floor((cfg.reduce((m,t)=>m*menu[t][2],1)+2)/2),S=[0,0,0,0,0,0];stats[tag]=[maxD,S];
 for(let d=7;d<=maxD;d++){let a=P[d-1]-1n;
 let hits={O2:O2.filter(x=>x.h<=d-5&&a%x.u===0n),O3:O3.filter(x=>x.h<=d-5&&a%x.u===0n)};
 function last(q,h,chosen){let t=cfg[3],u=q;if(h<1||h<(t[0]==='O'?2:1)||!cap(u,h,t))return;S[3]++;let us=[...chosen.map(x=>x.u),u],hs=[...chosen.map(x=>x.h),h];if(us.some((x,i)=>us.slice(0,i).some(y=>gcd(x,y)!==1n)))return;let sum=us.reduce((z,x,i)=>z+a/x*P[hs[i]],0n); if(sum<P[d])return;S[4]++;let y=row(a,us,hs);if(y){S[5]++;rows.push({tag,d,us:us.map(String),hs,y:y.map(String)})}}
 function rec(i,q,h,chosen){if(i===3){last(q,h,chosen);return}let t=cfg[i];if(t==='E3'){
 // E3 > 1/3, canonical mass <=4 even. At least one token at depth1 and one at final depth e, except h=1.
 for(let e=1;e<=h-2;e++){let vals=new Set;if(e===1)vals.add(2n);else {for(let mass0 of [2,4]){function gen(left,lo,n){if(!left){if(n%3n&&n<P[e]&&3n*n>P[e])vals.add(n);return}for(let j=lo;j<=e;j++)gen(left-1,j,n+P[e-j]);}gen(mass0-2,1,P[e-1]+1n);}}
 for(let u of vals){S[2]++;if(q%u===0n&&cap(u,e,t)&&chosen.every(z=>gcd(u,z.u)===1n))rec(i+1,q/u,h-e,[...chosen,{u,h:e}]);}}return}
 for(let z of hits[t]){if(z.h>=h||q%z.u||!cap(z.u,z.h,t)||chosen.some(o=>gcd(o.u,z.u)!==1n))continue;if(i===1&&cfg[0]===t&&z.u<chosen[0].u)continue;if(i===2&&cfg[1]===t&&z.u<chosen[1].u)continue;S[i===0?0:1]++;rec(i+1,q/z.u,h-z.h,[...chosen,z]);}}
 rec(0,a,d,[]);
 }}
if(rows.length||Object.values(stats).some(x=>x[1][3]))throw Error('scalar survivor');
console.log(JSON.stringify({stats,rows},null,2));
