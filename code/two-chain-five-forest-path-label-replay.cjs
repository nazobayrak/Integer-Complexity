// Exact sorted path-label enumeration for the normalized 2+5 forest shape.
'use strict';
function run(){
const gcd=(a,b)=>{while(b)[a,b]=[b,a%b];return a}, add=(a,b)=>[a[0]+b[0],a[1]+b[1]], key=a=>a.join(","), cmp=(a,b)=>a[0]*b[1]-b[0]*a[1], zero=[0,0],steps=[[1,0],[0,1]], out=new Set(),survivors=new Set();
let high=[],caps={};let S={topbad:0,childbad:0,nodes:0,leaves:0,ratios:0,geometries:0,pred:0,highSupport:0,unitCap:0,remain:0};
function partial(U,G,T){let a=[zero];for(let t of T)a=a.concat(a.map(x=>add(x,t)));let b=a.slice();if(U)b.push(...a.map(x=>add(x,U)));if(G)b.push(...a.map(x=>add(x,G)));return b}
function bound(lo,hi,a,b){let x=a[0]-b[0],y=a[1]-b[1];if(!y)return x>=0?[lo,hi]:null;let r=y>0?[-x,y]:[x,-y];if(y>0){if(cmp(r,lo)>0)lo=r;}else if(cmp(r,hi)<0)hi=r;return cmp(lo,hi)<=0?[lo,hi]:null}
function check(s,e,u,g,t){
let k=[s,e,u,g,...t].join(",");if(out.has(k))return;out.add(k);S.geometries++;
if(!(s<e&&u>=s&&g>u&&t.every(x=>x>=s)))return;
let rs=[];for(let mask=0;mask<8;mask++){let z=t.reduce((a,x,i)=>a+((mask>>i&1)?x:0),0);for(let j=0;j<3;j++)rs.push({p:z+[0,u,g][j],mask:mask*2+(j?1:0),j,iso:mask})}
let B=new Map;for(let r of rs){if(!B.has(r.p))B.set(r.p,[]);B.get(r.p).push(r)}let n=B.size;if(n<22||!B.has(s))return;let bkeys=[...B.keys()];if(bkeys.some(x=>x>0&&!B.has(x-s)&&!B.has(x-e)))return;if(!B.has(e)&&e%s!==0)return; // e can be decomposable only if multiple s
S.pred++;let H=new Map;for(let x of bkeys)for(let a of [0,s,e])H.set(x+a,(H.get(x+a)||0)+1);if(H.size<=44)return;S.highSupport++;
let f=Math.max(...bkeys),d=g-u;
const good=x=>!B.has(x+s)&&!B.has(x+e)&&!B.has(x+e-s)&&!B.has(x-e+s);
if(!good(f))S.topbad++;else if(!good(f-d))S.childbad++;else throw Error('unclosed mandatory unit pair '+k);
let possible=x=>x>0&&H.get(x+s)===1&&H.get(x+e)===1;
let raw=[0,0,0,0],coll=0;for(let [x,L] of B){if(!possible(x))continue;if(L.length>1){coll++;continue;}let r=L[0];if(r.j){let y=x+(r.j===1?g-u:u-g);if(B.get(y)?.length!==1||!possible(y))continue;}
for(let i=0;i<4;i++)if(r.mask>>i&1)raw[i]++;}
let p=Math.min(n-1,Math.max(...raw)+coll);let cap=Math.min(H.size,Math.floor((3*n+2*p+1)/2));high.push(k+';'+n+','+p+','+cap);caps[cap]=(caps[cap]||0)+1;if(cap<=44){S.unitCap++;return;}S.remain++;survivors.add(k+";"+n+","+p+","+cap);
}
function rec(U,G,T,last,lo,hi){S.nodes++;if((U?1:0)+(G?1:0)+T.length===5){S.leaves++;let F=partial(U,G,T),H=[...new Map(F.flatMap(x=>[x,add(x,steps[0]),add(x,steps[1])]).map(x=>[key(x),x])).values()];let seen=new Set();for(let i=0;i<H.length;i++)for(let j=0;j<i;j++){let a=H[i][0]-H[j][0],b=H[j][1]-H[i][1];if(a*b<=0)continue;if(a<0){a=-a;b=-b;}let d=gcd(a,b);a/=d;b/=d;if(a<=b||b>46||a-b>46||cmp([a,b],lo)<0||cmp([a,b],hi)>0)continue;let k=a+","+b;if(seen.has(k))continue;seen.add(k);S.ratios++;let v=x=>x[0]*b+x[1]*a;check(b,a,v(U),v(G),T.map(v));}return}
let F=partial(U,G,T),candidates=[...new Map(F.flatMap(x=>steps.map(y=>add(x,y))).map(x=>[key(x),x])).values()];
for(let v of candidates){let w=bound(lo,hi,v,last);if(!w)continue;if(!U)rec(v,null,T,v,...w);else if(!G)rec(U,v,T,v,...w);if(T.length<3)rec(U,G,[...T,v],v,...w);}
}
rec(null,null,[],zero,[1,1],[47,1]);return {S,caps,high,survivors:[...survivors]};
}
let result=run();
if(JSON.stringify(result.S)!==JSON.stringify({topbad:69,childbad:213,nodes:71439,leaves:66427,ratios:181330,geometries:103932,pred:11816,highSupport:282,unitCap:282,remain:0}))throw Error(JSON.stringify(result.S));
console.log(JSON.stringify({S:result.S,caps:result.caps}));
