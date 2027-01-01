// Exact all-depth strict Newton gap rank-seven 2+6 screens.
'use strict';
// Signed tropical leading-digit and unit-trinomial carry-strip controls.
'use strict';
const assert=(x,m)=>{if(!x)throw Error(m||'assertion')};
const gcd=(a,b)=>{while(b)[a,b]=[b,a%b];return a},pow=(p,h)=>BigInt(p)**BigInt(h),mod=(x,m)=>(x%m+m)%m;
function val(x,p){if(!x)return Infinity;let q=BigInt(p),v=0;while(x%q===0n){x/=q;v++;}return v;}
function eg(a,b){if(!b)return[a,1n,0n];let[g,x,y]=eg(b,a%b);return[g,y,x-(a/b)*y];}
function inv(a,m){let[g,x]=eg(a,m);assert(g===1n);return mod(x,m);}
function bin(j,l){if(l<0||l>j)return 0n;let v=1n;for(let i=1;i<=l;i++)v=v*BigInt(j-i+1)/BigInt(i);return v;}
function sparseInverse(F,u,v,p,a,b){let M=pow(p,a+b),I=inv(u,M),z=new Map([[0,v]]),out=new Map(z);for(let j=1;j<a+b;j++){let n=new Map;for(let[x,w]of z)for(let[y,c]of F){let e=x+y,r=mod((n.get(e)||0n)-w*c*I,M);if(r)n.set(e,r);else n.delete(e);}z=n;for(let[x,w]of z){let r=mod((out.get(x)||0n)+w,M);if(r)out.set(x,r);else out.delete(x);}if(!z.size)break;}return out;}
function unitAtlas(){
let stats={profiles:0,valuationReject:0,supportReject:0,small:0,unitSlotReject:0,ratioDigitReject:0,prefixNodes:0,maxPrefixWidth:0,emptyAtPrefix:0,fullVTrials:0,scalarReject:0,guarded:0,exactPass:0,remain:0},rows=[];
for(let h of [1,2])for(let J=h===1?3:9;J<=23;J+=h===1?3:9){let k=h*J,M=pow(3,h+k),K=pow(3,k);for(let E=3;E<=(h===2?3:188);E++)for(let S=Math.max(1,E-94);S<=Math.min(94,E-1);S++){if(gcd(S,E)!==1)continue;let F=J*E;for(let uu=1;uu<Number(pow(3,h));uu++){if(uu%3===0)continue;let u=BigInt(uu);stats.profiles++;let U=inv(u,M),R=new Map([[0,1n]]),c=1n;
for(let j=1;j<=J;j++){c=mod(-c*pow(3,h)*U,M);for(let l=0;l<=j;l++){let y=j*E-l*(E-S),z=mod((R.get(y)||0n)+c*bin(j,l),M);if(z)R.set(y,z);else R.delete(y);}}
if([...R.values()].some(z=>val(z,3)>k)){stats.valuationReject++;continue;}let bs=[...R.keys()];if(bs.length>48||!bs.includes(F)||bs.some(x=>x>F)){stats.supportReject++;continue;}let HH=new Map;for(let y of bs)for(let a of [0,S,E])HH.set(y+a,(HH.get(y+a)||0)+1);let units=bs.filter(x=>val(R.get(x),3)===k);
if(HH.size<=44||Math.floor((3*bs.length+2*units.length+1)/2)<=44){stats.small++;continue;}let can=new Set(units);if(units.some(y=>HH.get(y+S)!==1||HH.get(y+E)!==1)||[...HH].some(([y,num])=>y>0&&num===1&&!can.has(y-S)&&!can.has(y-E))){stats.unitSlotReject++;continue;}
let v0=inv(R.get(F)/K,pow(3,h));if(units.some(y=>mod(v0*(R.get(y)/K),pow(3,h))!==1n)){stats.ratioDigitReject++;continue;}
let constraints=[...R].map(([y,z])=>{let v0=val(z,3);return {y,w:v0,c:z/pow(3,v0),cap:pow(3,k-v0),prec:h+k-v0}}).sort((a,b)=>b.w-a.w);
let states=[v0],guard=false;
for(let m=h+1;m<=k;m++){let step=pow(3,m-1),next=[];for(let a of states)for(let i=0;i<3;i++){let v=a+BigInt(i)*step;stats.prefixNodes++;if(constraints.every(t=>mod(v*t.c,pow(3,Math.min(m,t.prec)))<=t.cap))next.push(v);}states=next;stats.maxPrefixWidth=Math.max(stats.maxPrefixWidth,states.length);if(!states.length){stats.emptyAtPrefix++;break;}if(states.length>100000){guard=true;break;}}
if(guard){stats.guarded++;rows.push({h,J,E,S,u:uu,guard:true,states:states.length});continue;}
let pass=0;for(let v of states){stats.fullVTrials++;if(v<=0n||v>=K)continue;let G=new Map;for(let [y,r]of R){let z=mod(v*r,M);if(z>K){G=null;break;}G.set(y,z);}if(!G)continue;let H=new Map;for(let [y,z]of G)for(let [a,c]of [[0,u],[S,pow(3,h)],[E,pow(3,h)]])H.set(y+a,(H.get(y+a)||0n)+z*c);if([...H].every(([y,z])=>y===0?z===u*v:z===M)){pass++;stats.exactPass++;}}
if(pass){stats.remain++;rows.push({h,J,E,S,u:uu,pass});}else stats.scalarReject++;
}}}
return {stats,rows};}
function sweepStrict(Emax=20,maxNodes=5e7,rangeJ=null){
const gcd=(a,b)=>{while(b)[a,b]=[b,a%b];return a},luc=(j,l)=>{while(j||l){if(l%3>j%3)return false;j=Math.floor(j/3);l=Math.floor(l/3)}return true};
let cases=[],stats={cases:0,nodes:0,leaves:0,prelim:0,high:0,unitReject:0,remaining:0,closed:0,earlyReject:0},records=[],byJ={};for(let J=2;J<=23;J++){if(J%3===1||rangeJ&&!rangeJ.includes(J))continue;let unit=J%3===0;for(let E=3;E<=Emax;E++){let pairs=[];for(let j=0;j<=J;j++)for(let l=0;l<=Math.min(j,E-1);l++)if(luc(j,l))pairs.push([j,l]);if(pairs.length>48)continue;for(let S=Math.max(1,E-94);S<=Math.min(94,E-1);S++)if(gcd(S,E)===1){let F=J*E,req=pairs.map(([j,l])=>j*E-l*(E-S)).sort((a,b)=>a-b),mandatoryUnits=unit?pairs.filter(([j,l])=>j===J).map(([j,l])=>j*E-l*(E-S)):[F],reqNonunit=new Set(req.filter(x=>!mandatoryUnits.includes(x))),forbid=new Set;
if(unit)for(let y of mandatoryUnits)for(let z of [y+S,y+E,y+E-S,y-E+S])if(z>=0&&z<=F)forbid.add(z);
if(unit&&req.some(x=>forbid.has(x))){stats.earlyReject++;continue;}
cases.push({J,E,S,F,unit,req,mandatoryUnits,reqNonunit,forbid});}}}
function solve(G){
let {J,E,S,F,unit,req,mandatoryUnits,reqNonunit,forbid}=G,record=[],N={nodes:0,leaves:0,prelim:0,high:0,unitReject:0,remaining:0};
function rec(par,weight,path,II,all,last,total){
N.nodes++;let count=par.length;if(II.length*2**(6-count)<Math.max(22,req.length))return;
let present=new Uint8Array(F+1);for(let v of all){if(forbid.has(v))return;present[v]=1;}
let bound=F;for(let x of req)if(!present[x]){bound=Math.min(bound,x);break;}
for(let x of all)if(x>0&&(x<S||!present[x-S]&&(x<E||!present[x-E]))){bound=Math.min(bound,x);break;}
if(bound<last)return;
if(count===6){N.leaves++;if(total!==F||par.every(x=>x<0)||req.some(x=>!present[x])||all.some(x=>x>0&&!present[x-S]&&!present[x-E]))return;if(all.length<22||!present[S]||(!present[E]&&!present[E-S]))return;N.prelim++;
let HH=new Uint8Array(F+E+1),hs=0;for(let x of all)for(let y of [0,S,E])if(++HH[x+y]===1)hs++;if(hs<=44)return;N.high++;
let au=unit?[S,E]:[E],M=new Map;for(let [mask,y]of II){if(!M.has(y))M.set(y,[]);M.get(y).push(mask);}let can=new Set;for(let y of all)if(y>0&&!reqNonunit.has(y)&&au.every(a=>HH[y+a]===1))can.add(y);
if(mandatoryUnits.some(y=>!can.has(y))){N.unitReject++;return;}
for(let x=1;x<HH.length;x++)if(HH[x]===1&&!au.some(a=>can.has(x-a))){N.unitReject++;return;}
let rawRoots=par.map((p,i)=>p<0?i:-1).filter(i=>i>=0),p=0,coll=0;for(let y of can){if(M.get(y).length>1)coll++;}
for(let i of rawRoots){p=Math.max(p,[...can].filter(y=>M.get(y).length===1&&(M.get(y)[0]>>i&1)).length);}p+=coll;let cap=Math.floor((3*all.length+au.length*p+1)/2);if(cap<=44){N.unitReject++;return;}
N.remaining++;record.push({par,weight,all:all.slice(),hs,p,cap});return;}
let seenY=new Uint8Array(F+1),cand=[];for(let x of all)for(let a of [S,E]){let y=x+a;if(y<last||y>bound||y>F||seenY[y]||forbid.has(y))continue;seenY[y]=1;cand.push(y);}cand.sort((a,b)=>a-b);
for(let y of cand)for(let j=-1;j<count;j++){let w=y-(j<0?0:path[j]);if(w<1||total+w+5-count>F)continue;if(count===5&&total+w!==F)continue;
let II2=II.slice(),all2=all.slice(),set=new Set(all2),bad=false;for(let [m,x]of II)if(j<0||(m>>j&1)){if(forbid.has(x+w)){bad=true;break;}II2.push([m|1<<count,x+w]);if(!set.has(x+w)){set.add(x+w);all2.push(x+w);}}if(bad||all2.some(x=>x>F))continue;
all2.sort((a,b)=>a-b);rec([...par,j],[...weight,w],[...path,y],II2,all2,y,total+w);}}
rec([],[],[],[[0,0]],[0],0,0);return {N,record};}
for(let G of cases){let r=solve(G);stats.cases++;for(let k of ['nodes','leaves','prelim','high','unitReject','remaining'])stats[k]+=r.N[k];if(!r.N.remaining)stats.closed++;else records.push({J:G.J,E:G.E,S:G.S,unit:G.unit,...r.N,record:r.record});byJ[G.J]=(byJ[G.J]||0)+r.N.remaining;}
return {stats,totalCases:cases.length,byJ,records};}
function thin(R){
let stats={profiles:0,states:0,closed:0,remaining:0,byLevel:{}},rem=[];
function test(G,rec,u,w,H,r,m){let M=3n**BigInt(m),E=G.E,S=G.S,D=E-S,F=G.J*E,P0=Math.floor(r*S/E),h=H<0?null:H*E+r,q=h===null?null:h-(H*S+P0+1);
if(h===0)return false;if(q!==null&&(q<1||u>=3n**BigInt(h)||w>=3n**BigInt(q)))return false;
let vals=[];for(let j=0;j<F+E;j++){let mj=H<0?(j===0?0:m):H*j+Math.floor(r*j/E),v=rec.HH[j]?(mj>=m?0n:3n**BigInt(mj)):0n;
if(j>=D){let a=Math.floor(r*j/E)-Math.floor(r*(j-D)/E)-r+P0+1;if(a<0)throw Error('negative');if(a<m)v-=w*3n**BigInt(a)*vals[j-D];}
if(j>=E)v-=u*vals[j-E];v=(v%M+M)%M;vals.push(v);
if(!rec.need[j]&&v!==0n)return false;if(rec.need[j]&&mj<m){let cap=3n**BigInt(mj);if(v===0n||v>cap)return false;}if(j===F&&v%3n!==((-u)**BigInt(G.J)%3n+3n)%3n)return false;}return true;}
for(let G of R.records){for(let rec0 of G.record){let F=G.J*G.E,n=F+G.E,HH=Array(n).fill(false),need=Array(n).fill(false);for(let x of rec0.all){need[F-x]=true;for(let a of [0,G.S,G.E])if(n-x-a<n)HH[n-x-a]=true;}let rec={...rec0,HH,need};stats.profiles++;
let states=[];for(let r=0;r<G.E;r++)if([1,2].includes((G.E-r*G.S%G.E)%G.E))for(let H of [0,-1])for(let u of [1n,2n])for(let w of [1n,2n]){stats.states++;if(test(G,rec,u,w,H,r,1))states.push({u,w,H,r});}let counts=[states.length];
for(let m=2;m<=7&&states.length;m++){let step=3n**BigInt(m-1),next=[];for(let z of states)for(let H of z.H>=0?[z.H]:[m-1,-1])for(let i=0;i<3;i++)for(let j=0;j<3;j++){let u=z.u+BigInt(i)*step,w=z.w+BigInt(j)*step;stats.states++;if(test(G,rec,u,w,H,z.r,m))next.push({u,w,H,r:z.r});}states=next;counts.push(states.length);if(states.length>100000)break;}
if(states.length){stats.remaining++;rem.push({J:G.J,E:G.E,S:G.S,par:rec.par,weight:rec.weight,counts,states:states.slice(0,4).map(x=>[String(x.u),String(x.w),x.H,x.r])});}else{stats.closed++;stats.byLevel[counts.length]=(stats.byLevel[counts.length]||0)+1;}}
}return {stats,rem};}
function qSmall(R){
const gcd=(a,b)=>{a=a<0n?-a:a;b=b<0n?-b:b;while(b)[a,b]=[b,a%b];return a},v3=x=>{if(!x)return Infinity;let n=0;while(x%3n===0n){x/=3n;n++;}return n;},pwr=n=>3n**BigInt(n);
let stats={profiles:0,xChoices:0,polynomialReject:0,maxH:0,hCases:0,ratioReject:0,liftStates:0,exactTrials:0,remaining:0},rem=[];
function poly(G,rec,q,w){let E=G.E,D=E-G.S,F=G.J*E,M=F+E,HH=Array(M).fill(false),need=Array(M).fill(false);for(let x of rec.all){need[F-x]=true;for(let a of [0,G.S,G.E])if(M-x-a<M)HH[M-x-a]=true;}let P=[],Z=[],b=pwr(q*(D-1))*w,c=pwr(q*E),scale=1n;for(let j=0;j<M;j++){let z=[HH[j]?scale:0n];if(j>=D)for(let i=0;i<P[j-D].length;i++)z[i]=(z[i]||0n)-b*P[j-D][i];if(j>=E)for(let i=0;i<P[j-E].length;i++)z[i+1]=(z[i+1]||0n)-c*P[j-E][i];z=Array.from({length:z.length},(_,i)=>z[i]||0n);while(z.length&&!z[z.length-1])z.pop();P.push(z);if(!need[j]&&z.length){let d=z.reduce(gcd,0n);Z.push(z.map(x=>x/d));}scale*=pwr(q);}
return {Z,HH,need};}
for(let G of R.records)for(let rec of G.record){stats.profiles++;for(let q=1;q<=2;q++)for(let w=1n;w<pwr(q);w++)if(w%3n){stats.xChoices++;let z=poly(G,rec,q,w);let hmax=Math.min(...z.Z.map(p=>v3(p[p.length-1])));if(!Number.isFinite(hmax))throw Error('no missing polynomial');if(hmax===0){stats.polynomialReject++;continue;}stats.maxH=Math.max(stats.maxH,hmax);
for(let h=q+1;h<=hmax;h++){let d=h*(G.E-G.S)-q*G.E;if(d<=0)continue;stats.hCases++;if(((BigInt(G.J+1)*w-pwr(q))%pwr(Math.min(d,h)))!==0n){stats.ratioReject++;continue;}
let E=G.E,D=E-G.S,F=G.J*E,r=h%E,H=Math.floor(h/E),ell=h-q,P0=Math.floor(r*G.S/E),c=ell-H*G.S-P0;
function test(u,m){let M=pwr(m),vals=[];if(u>=pwr(h))return false;for(let j=0;j<F+E;j++){let mj=Math.floor(h*j/E),v=z.HH[j]?(mj>=m?0n:pwr(mj)):0n;if(j>=D){let a=mj-Math.floor(h*(j-D)/E)-q;if(a<0)throw Error('neg');if(a<m)v-=w*pwr(a)*vals[j-D];}if(j>=E)v-=u*vals[j-E];v=(v%M+M)%M;vals.push(v);if(!z.need[j]&&v!==0n)return false;if(z.need[j]&&mj<m&&(v===0n||v>pwr(mj)))return false;if(j===F&&v%3n!==((-u)**BigInt(G.J)%3n+3n)%3n)return false;}return true;}
let states=[1n,2n].filter(u=>test(u,1));for(let m=2;m<=h&&states.length;m++){let step=pwr(m-1),next=[];for(let u of states)for(let i=0;i<3;i++){let v=u+BigInt(i)*step;stats.liftStates++;if(test(v,m))next.push(v);}states=next;if(states.length>200000)throw Error('unclosed scalar lift');}
for(let u of states){stats.exactTrials++;if(z.Z.some(P=>{let d=P.length-1,sum=0n;for(let i=0;i<P.length;i++)sum+=P[i]*u**BigInt(i)*pwr(h*(d-i));return sum!==0n;}))continue;stats.remaining++;rem.push({E:G.E,S:G.S,J:G.J,h,q,w:String(w),u:String(u)});}
}}}return {stats,rem}}

let a=unitAtlas(),g=sweepStrict(10),b=thin(g),c=qSmall(g);
if(JSON.stringify(a.stats)!=="{\"profiles\":75652,\"valuationReject\":0,\"supportReject\":43216,\"small\":21640,\"unitSlotReject\":14,\"ratioDigitReject\":0,\"prefixNodes\":32349,\"maxPrefixWidth\":1,\"emptyAtPrefix\":10782,\"fullVTrials\":0,\"scalarReject\":10782,\"guarded\":0,\"exactPass\":0,\"remain\":0}")throw Error('unit atlas mismatch');
if(JSON.stringify(g.stats)!=="{\"cases\":248,\"nodes\":784239,\"leaves\":185169,\"prelim\":15436,\"high\":608,\"unitReject\":151,\"remaining\":457,\"closed\":233,\"earlyReject\":22}")throw Error('geometry mismatch');
if(JSON.stringify(b.stats)!=="{\"profiles\":457,\"states\":76837,\"closed\":457,\"remaining\":0,\"byLevel\":{\"1\":273,\"2\":92,\"3\":60,\"4\":3,\"5\":29}}")throw Error('thin lift mismatch');
if(JSON.stringify(c.stats)!=="{\"profiles\":457,\"xChoices\":3656,\"polynomialReject\":1,\"maxH\":42,\"hCases\":26112,\"ratioReject\":24124,\"liftStates\":46470,\"exactTrials\":0,\"remaining\":0}")throw Error('small q mismatch');
console.log(JSON.stringify({unit:a.stats,geometry:g.stats,thin:b.stats,smallQ:c.stats}));