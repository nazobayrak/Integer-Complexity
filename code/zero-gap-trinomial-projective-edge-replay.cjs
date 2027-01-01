// Exact projective residual order, forest geometry, mod-27 all-depth reverse lift.
'use strict';
function edgeAtlas(){
const gcd=(a,b)=>{while(b)[a,b]=[b,a%b];return a};
function ord(E,S,u,w,cap){let R=new Uint8Array(E),head=0,nn=1;R[0]=1;for(let n=1;n<=cap;n++){head=head?head-1:E-1;let c=R[head];if(c){let t=(3-u*c%3)%3;if(!t)nn--;R[head]=t;let j=head+S;if(j>=E)j-=E;let a=R[j],b=(a+3-w*c%3)%3;if(a&&!b)nn--;if(!a&&b)nn++;R[j]=b;}
if(nn===1&&R[head])return [n,R[head]];}return null;}
function divide(E,S,u,w,n,c){let H=new Uint8Array(n+1);H[n]=1;H[0]=(3-c)%3;let Q=new Uint8Array(n-E+1),count=0;for(let i=n;i>=E;i--){let x=H[i];if(!x)continue;Q[i-E]=x;count++;H[i]=0;H[i-E]=(H[i-E]+3-u*x%3)%3;H[i-E+S]=(H[i-E+S]+3-w*x%3)%3;}if(H.some(Boolean))throw Error('division');return {count,Q};}
let stats={profiles:0,projectiveHits:0,allMultiples:0,supportReject:0,remain:0,integerRemain:0,nonintegerRemain:0},rows=[],Es={},hist={};
for(let E=3;E<=188;E++)for(let S=Math.max(1,E-94);S<=Math.min(94,E-1);S++){if(gcd(E,S)!==1)continue;for(let u=1;u<=2;u++)for(let w=1;w<=2;w++){stats.profiles++;let z=ord(E,S,u,w,48*E);if(!z)continue;let [n,c]=z;stats.projectiveHits++;hist[E]=(hist[E]||0)+1;let {count,Q}=divide(E,S,u,w,n,c);for(let r=1;r*n<=48*E;r++){stats.allMultiples++;if(r*count>48){stats.supportReject++;continue;}let F=r*n-E;if(F<=0)throw Error('short');let C=c===1||r%2===0?1:2,V=(3-C*u%3)%3;stats.remain++;if(F%E===0)stats.integerRemain++;else stats.nonintegerRemain++;rows.push({E,S,u,w,F,V,n,c,count,r,edge:r*count});Es[E]=(Es[E]||0)+1;}}}
return {stats,Es,hist,rows};
}
function integerCheck(){
const gcd=(a,b)=>{while(b)[a,b]=[b,a%b];return a};
function remstep(R,E,S,u,w,p){ // multiply by X^E ≡ -u -w X^S
 let N=Array(E+S).fill(0);for(let i=0;i<E;i++)if(R[i]){N[i]=(N[i]+p-u*R[i]%p)%p;N[i+S]=(N[i+S]+p-w*R[i]%p)%p;}
 for(let i=N.length-1;i>=E;i--)if(N[i]){let v=N[i];N[i-E]=(N[i-E]+p-u*v%p)%p;N[i-E+S]=(N[i-E+S]+p-w*v%p)%p;N[i]=0;}return N.slice(0,E);
}
let stats={profiles:0,orderHits:0,ratioHits:0,edgeSupportRejected:0,remain:0},orderHist={},rows=[],Es={};
for(let E=3;E<=188;E++)for(let S=Math.max(1,E-94);S<=Math.min(94,E-1);S++){if(gcd(E,S)!==1)continue;for(let u=1;u<3;u++)for(let w=1;w<3;w++){stats.profiles++;let R=Array(E).fill(0);R[0]=1;let n0=0,const0=0;for(let n=1;n<=48;n++){R=remstep(R,E,S,u,w,3);if(R.slice(1).every(x=>!x)){n0=n;const0=R[0];break;}}if(!n0)continue;stats.orderHits++;orderHist[n0]=(orderHist[n0]||0)+1;
for(let n=Math.max(1,Math.ceil(2/n0))*n0;n<=48;n+=n0){stats.ratioHits++;let J=n-1,V=(3- (const0**(n/n0)%3)*u%3)%3;if(!V)throw Error('zero v'); // divide X^(E*n)+uV by trinomial
 let H=Array(E*n+1).fill(0);H[0]=u*V%3;H[H.length-1]=1;let Q=Array(E*J+1).fill(0);for(let i=H.length-1;i>=E;i--){let v=H[i];if(!v)continue;Q[i-E]=v;H[i]=0;H[i-E]=(H[i-E]+3-u*v%3)%3;H[i-E+S]=(H[i-E+S]+3-w*v%3)%3;}if(H.some(Boolean))throw Error('division');let count=Q.filter(Boolean).length;if(count>48){stats.edgeSupportRejected++;continue;}stats.remain++;rows.push({E,S,u,w,J,V,n0,count});Es[E]=(Es[E]||0)+1;}
}}
return {stats,orderHist,Es,rows};
}
function geom(rows){
let groups=new Map;
for(let r of rows){let {E,S,u,w,F,V}=r,N=F+E,H=new Uint8Array(N+1),Q=new Uint8Array(F+1);H[0]=u*V%3;H[N]=1;for(let i=N;i>=E;i--){let z=H[i];if(!z)continue;Q[i-E]=z;H[i]=0;H[i-E]=(H[i-E]+3-u*z%3)%3;H[i-E+S]=(H[i-E+S]+3-w*z%3)%3;}let edgeReq=[...Q.keys()].filter(i=>Q[i]),req=edgeReq.slice();if(E%S!==0&&!req.includes(E))req.push(E);req.sort((a,b)=>a-b);let key=[E,S,F,req.join(',')].join(';');if(!groups.has(key))groups.set(key,{E,S,F,req,edgeReq,rows:[]});groups.get(key).rows.push({...r,Q:[...Q]});}
let summary=[],S0={groups:groups.size,nodes:0,leaves:0,prelim:0,high:0,closedGroups:0,remain:0};
function solve(G){let {E,S,F,req,edgeReq}=G,stats={E,S,F,edge:req.length,nodes:0,leaves:0,prelim:0,high:0,remain:0,profiles:G.rows.length},samples=[],records=[],seen=new Set;
function rec(par,weight,path,II,all,last,total){stats.nodes++;
 let count=par.length;if(II.length*2**(6-count)<Math.max(22,req.length))return;
 let present=new Uint8Array(F+1);for(let v of all)present[v]=1;
 let bound=F;
 for(let x of req)if(!present[x]){bound=Math.min(bound,x);break;}
 for(let x of all)if(x>0&&(x<S||!present[x-S]&&(x<E||!present[x-E]))){bound=Math.min(bound,x);}
 if(bound<last)return;
 if(count===6){stats.leaves++;if(total!==F||par.every(x=>x<0)||req.some(x=>!present[x])||all.some(x=>x>0&&!present[x-S]&&!present[x-E]))return;
 if(all.length<22||!present[S]||(!present[E]&&!present[E-S]))return;stats.prelim++;
 let H=new Uint8Array(F+E+1),hs=0;for(let x of all)for(let y of [0,S,E])if(++H[x+y]===1)hs++;if(hs<=44)return;stats.high++;
 // A has only one unit (top). A B unit must be an isolated shifted row; on-edge positive indices except top subunit.
 let p=0;for(let x of all)if(x>0&&H[x+E]===1&&(!edgeReq.includes(x)||x===F))p++;
 let cap=Math.floor((3*all.length+p+1)/2);
 stats.remain++;records.push({par,weight,II,all,hs,p,cap});if(samples.length<4)samples.push({par,weight,all:all.length,hs,p,cap});return;}
 let seenY=new Uint8Array(F+1),cand=[];for(let x of all)for(let a of [S,E]){let y=x+a;if(y<last||y>bound||y>F||seenY[y])continue;seenY[y]=1;cand.push(y);}cand.sort((a,b)=>a-b);
 for(let y of cand)for(let j=-1;j<count;j++){let w=y-(j<0?0:path[j]);if(w<1||total+w+5-count>F)continue;if(count===5&&total+w!==F)continue;
 // canonical ordering for equal paths by parent, sufficient up to relabelling? leave unrestricted.
 let J=II.slice(),newall=all.slice(),set=new Set(newall);for(let [m,x] of II)if(j<0||(m>>j&1)){J.push([m|1<<count,x+w]);if(!set.has(x+w)){set.add(x+w);newall.push(x+w);}}if(newall.some(x=>x>F))continue;
 newall.sort((a,b)=>a-b);rec([...par,j],[...weight,w],[...path,y],J,newall,y,total+w);}
}
rec([],[],[],[[0,0]],[0],0,0);return {stats,samples,records,profiles:G.rows};}
let L=[...groups.values()].sort((a,b)=>b.req.length-a.req.length||a.F-b.F);for(let G of L){let r=solve(G);summary.push(r);for(let k of ['nodes','leaves','prelim','high','remain'])S0[k]+=r.stats[k];if(!r.stats.remain)S0.closedGroups++;}
return {S0,summary};}
function reverseLift(R){
let stats={profiles:0,mod9Trials:0,mod9Reject:0,mod9Remaining:0,mod27Trials:0,mod27Reject:0,remaining:0},survivors=[];
for(let group of R.summary)for(let rec of group.records)for(let row of group.profiles){stats.profiles++;let HH=new Set(rec.all.flatMap(x=>[x,x+row.S,x+row.E])),need=Array.from({length:row.F+row.E},(_,j)=>rec.all.includes(row.F-j)),E=row.E,D=E-row.S,F=row.F;
function test(u,w,H,m){let M=3n**BigInt(m),z=H===0?0n:3n**BigInt(H),Z=1n,vals=[];if(H!==0&&(u>=z**BigInt(E)||w>=z**BigInt(D)))return false;for(let j=0;j<F+E;j++){let v=(HH.has(F+E-j)?Z:0n);if(j>=D)v-=w*vals[j-D];if(j>=E)v-=u*vals[j-E];v=(v%M+M)%M;vals.push(v);if(!need[j]&&v!==0n)return false;if(H&&need[j]&&H*j<m){let cap=z**BigInt(j);if(v===0n||v>cap)return false;}if(j===F&&v%3n!==BigInt(row.V))return false;Z=(Z*z)%M;}return true;}
let pass=[];for(let i=0;i<3;i++)for(let j=0;j<3;j++)for(let H of [1,0]){stats.mod9Trials++;let u=BigInt(row.u+3*i),w=BigInt(row.w+3*j);if(test(u,w,H,2))pass.push({u,w,H});}
if(!pass.length){stats.mod9Reject++;continue;}stats.mod9Remaining++;
let pass27=[];for(let q of pass)for(let i=0;i<3;i++)for(let j=0;j<3;j++)for(let H of q.H?[q.H]:[2,0]){stats.mod27Trials++;let u=q.u+BigInt(9*i),w=q.w+BigInt(9*j);if(test(u,w,H,3))pass27.push({u,w,H});}
if(!pass27.length){stats.mod27Reject++;continue;}stats.remaining++;survivors.push({row,rec,pass27});
}return {stats,survivors};}
let a=edgeAtlas(),i=integerCheck(),g=geom(a.rows),r=reverseLift(g);
const sig=(E,S,u,w,J,V,edge)=>[E,S,u,w,J,V,edge].join(',');
let set=new Set(a.rows.filter(x=>x.F%x.E===0).map(x=>sig(x.E,x.S,x.u,x.w,x.F/x.E,x.V,x.edge)));
if(set.size!==i.rows.length||!i.rows.every(x=>set.has(sig(x.E,x.S,x.u,x.w,x.J,x.V,x.count))))throw Error('independent integer ratio mismatch');
if(JSON.stringify({edge:a.stats,Ea:a.Es,integer:i.stats,geometry:g.S0,lift:r.stats})!=="{\"edge\":{\"profiles\":21608,\"projectiveHits\":60,\"allMultiples\":288,\"supportReject\":196,\"remain\":92,\"integerRemain\":24,\"nonintegerRemain\":68},\"Ea\":{\"3\":56,\"4\":28,\"9\":4,\"10\":4},\"integer\":{\"profiles\":21608,\"orderHits\":20,\"ratioHits\":76,\"edgeSupportRejected\":52,\"remain\":24},\"geometry\":{\"groups\":46,\"nodes\":326224,\"leaves\":109702,\"prelim\":17506,\"high\":146,\"closedGroups\":37,\"remain\":146},\"lift\":{\"profiles\":292,\"mod9Trials\":5256,\"mod9Reject\":238,\"mod9Remaining\":54,\"mod27Trials\":8262,\"mod27Reject\":54,\"remaining\":0}}")throw Error('exact count mismatch');console.log(JSON.stringify({edge:a.stats,Ea:a.Es,integer:i.stats,geometry:g.S0,lift:r.stats}));if(r.survivors.length)throw Error('residual geometry');