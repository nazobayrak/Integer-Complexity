// Fourteen-zero four-factor lengths L4..7 direct replay; exact rational limits and sparse words.
function runL4(){
const P=[1n];for(let i=1;i<=220;i++)P.push(3n*P[i-1]);function gcd(a,b){while(b)[a,b]=[b,a%b];return a}function mass(a){let m=0;while(a){m+=Number(a%3n);a/=3n}return m}
const O2=[],O3=[];let seen=new Set;function add(list,u,h){let k=u+","+h;if(!seen.has(k)&&u%3n!==0n&&u<P[h]){seen.add(k);list.push({u,h})}}
for(let h=2;h<=123;h++)for(let i=1;i<=h;i++)add(O2,P[h-1]+P[h-i]+1n,h);
seen=new Set;for(let x of O2)add(O3,x.u,x.h);
for(let h=2;h<=123;h++){add(O3,4n*P[h-2]+1n,h);for(let j=1;j<=Math.floor(h/2);j++){let k=h-j;add(O3,P[h-1]+(P[j-1]+1n)*(P[k-1]+1n),h)}}
add(O3,13n,3);
function row(a,us,hs){let R=P[hs.reduce((x,y)=>x+y,0)-1],y=[],r=R,small=-1;for(let i=0;i<4;i++){let u=us[i],v=a/u,max=P[hs[i]-1];if(u<=max){if(small>=0)throw Error('two small');small=i;continue}let g=u,b=v%u,c=0n,d=1n;while(b){let q=g/b;[g,b]=[b,g%b];[c,d]=[d,c-q*d]}if(g!==1n)return null;let x=(R*c%u+u)%u;if(x<1n||x>max)return null;y[i]=x;r-=v*x;}if(small<0)return r===0n?y:null;let v=a/us[small];if(r%v)return null;let x=r/v;if(x<1n||x>P[hs[small]-1])return null;y[small]=x;return y;}
const menu={O2:[7n,9n,3],O3:[7n,9n,5],O4:[25n,27n,9],E3:[8n,9n,4],E4:[26n,27n,6],E5:[80n,81n,10]};
function cap(u,h,t){let [A,B,M]=menu[t];return u>1n&&u%3n!==0n&&u*B<=A*P[h]&&mass(u)<=M&&(u%2n===0n)===(t[0]==='E')}
let stats={},rows=[];
for(let cfg of [['O2','O2','O2','O4'],['O2','O2','O3','O3']]){
 let tag=cfg.join(','),maxD=Math.floor((cfg.reduce((m,t)=>m*menu[t][2],1)+3)/2),S=[0,0,0,0,0,0];stats[tag]=[maxD,S];
 for(let d=8;d<=maxD;d++)for(let j=2;j<=d;j++){let a=P[d-1]-P[d-j]-1n;S[0]++;
 let hits=O2.filter(x=>x.h<=d-6&&a%x.u===0n);
 function last(q,h,chosen){let t=cfg[3],u=q;if(h<2||!cap(u,h,t))return;S[3]++;let us=[...chosen.map(x=>x.u),u],hs=[...chosen.map(x=>x.h),h];if(us.some((x,i)=>us.slice(0,i).some(y=>gcd(x,y)!==1n)))return;let sum=us.reduce((z,x,i)=>z+a/x*P[hs[i]],0n); if(sum<P[d])return;S[4]++;let y=row(a,us,hs);rows.push({tag,d,j,us:us.map(String),hs,y:y?.map(String)});if(y)S[5]++;}
 function rec(i,q,h,chosen){if(i===3){last(q,h,chosen);return}let t=cfg[i];
 for(let z of t==='O2'?hits:O3){if(z.h>h-2*(3-i)||q%z.u||!cap(z.u,z.h,t)||chosen.some(o=>gcd(o.u,z.u)!==1n))continue;if(i>0&&cfg[i-1]===t&&z.u<chosen[i-1].u)continue;S[i===0?1:2]++;rec(i+1,q/z.u,h-z.h,[...chosen,z]);}}
 rec(0,a,d,[]);
 }}
return ({stats,rows,menu:[O2.length,O3.length]});
}
function runL567(){
const P=[1n];for(let i=1;i<=220;i++)P.push(3n*P[i-1]);function gcd(a,b){while(b)[a,b]=[b,a%b];return a}function mass(a){let m=0;while(a){m+=Number(a%3n);a/=3n}return m}
const O2=[],E1=[];let keys=new Set;function add(list,u,h){let k=u+","+h;if(!keys.has(k)&&u%3n!==0n&&u<P[h]&&u>1n){keys.add(k);list.push({u,h})}}
for(let h=2;h<=85;h++)for(let i=1;i<=h;i++)add(O2,P[h-1]+P[h-i]+1n,h);
for(let h=3;h<=85;h++)add(O2,2n*P[h-2]+1n,h);
keys=new Set;for(let h=1;h<=85;h++)add(E1,P[h-1]+1n,h);add(E1,2n,2);
function row(a,us,hs){let R=P[hs.reduce((x,y)=>x+y,0)-1],y=[],r=R,small=-1;for(let i=0;i<4;i++){let u=us[i],v=a/u,max=P[hs[i]-1];if(u<=max){if(small>=0)throw Error('two small');small=i;continue}let g=u,b=v%u,c=0n,d=1n;while(b){let q=g/b;[g,b]=[b,g%b];[c,d]=[d,c-q*d]}if(g!==1n)return null;let x=(R*c%u+u)%u;if(x<1n||x>max)return null;y[i]=x;r-=v*x;}if(small<0)return r===0n?y:null;let v=a/us[small];if(r%v)return null;let x=r/v;if(x<1n||x>P[hs[small]-1])return null;y[small]=x;return y;}
const menu={O2:[7n,9n,3],O3:[7n,9n,5],O4:[25n,27n,9],E3:[8n,9n,4],E4:[26n,27n,6],E5:[80n,81n,10]};
function cap(u,h,t){let [A,B,M]=menu[t];return u>1n&&u%3n!==0n&&u*B<=A*P[h]&&mass(u)<=M&&(u%2n===0n)===(t[0]==='E')}
menu.E1=[2n,3n,2];
function rat(n,d=1n){let g=gcd(n,d);return [n/g,d/g]}function mul(x,y){return rat(x[0]*y[0],x[1]*y[1])}function plus(x,y){return rat(x[0]*y[1]+y[0]*x[1],x[1]*y[1])}function sub(x,y){return rat(x[0]*y[1]-y[0]*x[1],x[1]*y[1])}function div(x,y){return rat(x[0]*y[1],x[1]*y[0])}function cmp(x,y){return x[0]*y[1]-y[0]*x[1]}
let stats={},rows=[],pending=[];
for(let [L,cfg] of [[5,['E1','O2','O2','O4']],[5,['E1','O2','O3','O3']],[5,['O2','O2','O2','E3']],[6,['O2','O2','O2','O2']],[7,['E1','O2','O2','O2']]]){
 let tag=L+':'+cfg.join(','),maxD=Math.floor((cfg.reduce((m,t)=>m*menu[t][2],1)+L-1)/2),S=[0,0,0,0,0,0];stats[tag]=[maxD,S];
 let C=cfg.map(t=>menu[t].slice(0,2)),mins=[],lo=null,hi=C.reduce(mul,[1n,1n]);for(let i=0;i<4;i++){let [a,b,c]=C.filter((_,j)=>i!==j),u=mul(mul(a,b),c),v=plus(plus(mul(a,b),mul(a,c)),mul(b,c));let m=div(sub([1n,1n],u),v);mins.push(m);let low=mul(m,u);if(!lo||cmp(low,lo)<0)lo=low}
 const lists=cfg.map((t,i)=>(t==='E1'?E1:O2).filter(x=>cap(x.u,x.h,t)&&cmp([x.u,P[x.h]],mins[i])>=0));
 function check(d,b){let a=P[d]-b;if(a<=0n)return;S[0]++;
 function last(q,h,chosen){let t=cfg[3],u=q;if(h<(t[0]==='O'?2:1)||!cap(u,h,t)||cmp([u,P[h]],mins[3])<0)return;S[3]++;let us=[...chosen.map(x=>x.u),u],hs=[...chosen.map(x=>x.h),h];if(us.some((x,i)=>us.slice(0,i).some(y=>gcd(x,y)!==1n)))return;let sum=us.reduce((z,x,i)=>z+a/x*P[hs[i]],0n);if(sum<P[d])return;S[4]++;let y=row(a,us,hs);if(y){S[5]++;rows.push({tag,d,b:String(b),us:us.map(String),hs,y:y.map(String)})}}
 function rec(i,q,h,chosen){if(i===3){last(q,h,chosen);return}let t=cfg[i];if(t==='O3'){pending.push({tag,d,b:String(b),q:String(q),h,chosen:chosen.map(z=>({u:String(z.u),h:z.h}))});return}
 for(let z of lists[i]){if(z.h>h-((cfg[3][0]==='O'?2:1)+2*(2-i))||q%z.u||chosen.some(o=>gcd(o.u,z.u)!==1n))continue;if(i>0&&cfg[i-1]===t&&z.u<chosen[i-1].u)continue;S[i===0?1:2]++;rec(i+1,q/z.u,h-z.h,[...chosen,z]);}}
 rec(0,a,d,[]);
 }
 for(let d=7;d<=maxD;d++){let bmin=P[d]-P[d]*hi[0]/hi[1],bmax=P[d]-(P[d]*lo[0]+lo[1]-1n)/lo[1];for(let m=L%2?1:2;m<=L;m+=2){if(2*d+1-m>cfg.reduce((n,t)=>n*menu[t][2],1))continue;
 function gen(j,left,b){if(j===0){if(left===1||left===2){let v=b+BigInt(left);if(v>=bmin&&v<=bmax)check(d,v)}return}if(left<1||left>2*(j+1)||b+BigInt(left)*P[j]<bmin||b+1n>bmax)return;for(let x=0;x<=Math.min(2,left-1);x++){let v=b+BigInt(x)*P[j];if(v<=bmax)gen(j-1,left-x,v)}}gen(d-1,m,0n);
 }}
}
return ({stats,rows,pending});
}
function runO3(INPUT){
const P=[1n];for(let i=1;i<=220;i++)P.push(3n*P[i-1]);function gcd(a,b){while(b)[a,b]=[b,a%b];return a}function mass(a){let m=0;while(a){m+=Number(a%3n);a/=3n}return m}
const O2=[],O3=[],E3=[];
for(let h=2;h<=200;h++){for(let u of [2n*P[h-1]+1n,4n*P[h-2]+1n])O2.push({u,h});O3.push({u:5n*P[h-2]+2n,h});}
O3.push(...O2);
function row(a,us,hs){let R=P[hs.reduce((x,y)=>x+y,0)-1],y=[],r=R,small=-1;for(let i=0;i<4;i++){let u=us[i],v=a/u,max=P[hs[i]-1];if(u<=max){if(small>=0)throw Error('two small');small=i;continue}let g=u,b=v%u,c=0n,d=1n;while(b){let q=g/b;[g,b]=[b,g%b];[c,d]=[d,c-q*d]}if(g!==1n)return null;let x=(R*c%u+u)%u;if(x<1n||x>max)return null;y[i]=x;r-=v*x;}if(small<0)return r===0n?y:null;let v=a/us[small];if(r%v)return null;let x=r/v;if(x<1n||x>P[hs[small]-1])return null;y[small]=x;return y;}
const menu={O2:[7n,9n,3],O3:[7n,9n,5],O4:[25n,27n,9],E3:[8n,9n,4],E4:[26n,27n,6],E5:[80n,81n,10]};
function cap(u,h,t){let [A,B,M]=menu[t];return u>1n&&u%3n!==0n&&u*B<=A*P[h]&&mass(u)<=M&&(u%2n===0n)===(t[0]==='E')}
let L=new Map;for(let h=2;h<=37;h++){let seen=new Set;for(let m of [3,5]){function gen(n,left,j){if(left===0){if(n%3n!==0n&&cap(n,h,'O3')&&3n*n>P[h])seen.add(n);return}for(let t=j;t<=h;t++)gen(n+P[h-t],left-1,t)}gen(P[h-1]+1n,m-2,1)}L.set(h,[...seen])}
let cnt=[0,0,0,0,0],rows=[];
for(let r of INPUT){let d=r.d,a=P[d]-BigInt(r.b),q=BigInt(r.q),h=r.h,base=r.chosen.map(x=>BigInt(x.u)),baseH=r.chosen.map(x=>x.h);for(let e=2;e<=Math.floor(h/2);e++)for(let u of L.get(e)){cnt[0]++;if(q%u)continue;let v=q/u,k=h-e;cnt[1]++;if(!cap(v,k,'O3')||3n*v<=P[k]||e===k&&v<u)continue;cnt[2]++;let us=[...base,u,v],hs=[...baseH,e,k];if(us.some((x,i)=>us.slice(0,i).some(y=>gcd(x,y)!==1n))||us.reduce((z,x,i)=>z+a/x*P[hs[i]],0n)<P[d])continue;cnt[3]++;let y=row(a,us,hs);if(y){cnt[4]++;rows.push({d,b:r.b,us:us.map(String),hs,y:y.map(String)})}}}
return ({cnt,rows,n:[...L.values()].reduce((a,b)=>a+b.length,0)});
}

const P=[1n];for(let i=1;i<=100;i++)P.push(3n*P[i-1]);const L4=runL4(),later=runL567();const pending=later.pending.filter(x=>{let q=BigInt(x.q),D=P[x.h],A=BigInt(x.chosen[0].u),B=BigInt(x.chosen[1].u),E=P[x.chosen[0].h],F=P[x.chosen[1].h];if(q%2n===0n||q*81n>49n*D)return false;return A*B*(49n*D+81n*q)+63n*(A*F+B*E)*q>=63n*E*F*D;});
const O3=runO3(pending);
if(L4.rows.length||O3.rows.length||later.rows.length!==1)throw Error("unexpected scalar list");
let r=later.rows[0],u=r.us.map(BigInt),y=r.y.map(BigInt),a=u.reduce((p,q)=>p*q,1n),R=P[r.d-1],cross=0n;for(let i=0;i<4;i++)for(let j=i+1;j<4;j++)cross+=a/(u[i]*u[j])*y[i]*y[j];if(R-3n*cross>=0n)throw Error("second row not excluded");
console.log(JSON.stringify({L4,later:{stats:later.stats,rows:later.rows,pending:later.pending.length},filtered:pending.length,O3,secondResidual:String(R-3n*cross)},null,2));
