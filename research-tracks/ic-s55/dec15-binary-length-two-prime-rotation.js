'use strict';
// S55 binary-length weighted two-odd-prime rotation. Run with Node.js.
// Prior e007e25fd082091957c9a49ca2d93c31b10ae9b1; cone baseline d59d795e76b68b4d561692e4fb1f65e43837a4c4.
// Model: leaf weight ell(x)=floor(log2 x)+1; add fee alpha, mult fee mu.
// Product of nonempty fixed menu has actual charge sum augmented atom costs minus mu.
// Not unrestricted expression optimization (a new output leaf is not in this menu).
//
// Unit-fee obstruction: p=5,r=3,s=6, leaves 2,4,c,d with
// c=5^(h-1)3^k(25m-u), d=5^(h-1)3^k*u, m,u positive 15-units, 25m>u.
// Both last leaves >=5^(h-1)3^k>=2^(2(h-1)+k). Hence C>=4h+2k+7
// at alpha=mu=1. Fixed baseline leaves 75,45 have augmented prices 8,7,
// vectors (2,1),(1,2), lambda=(3,2). New vector (h+1,k+1), old (h,k).
// New reduced cost >=h+2>=4 for h>=2, old >=h+7.
// Quotient Z/3 by coordinate sum, slack class2 costs min(3,2)=2,
// all shortest slack prices (0,4,2). Neither rotation changes distances.
// Thus common shifted-cone eventual prices coincide, not necessarily boundary prices.
//
// Positive fixed-fee family: alpha=1,mu=7; baseline costs 14,13,
// lambda=(5,4), lattice unchanged. k=0,u=1, d=5^(h-1), c=d(25m-1).
// Require m=1 mod15 and choose ell(c)=L=5h-12-ell(d).
// Integer interval for m: (2^(L-1)+d)/(25d) <= m < (2^L+d)/(25d).
// Width=2^(L-1)/(25d) >= (32/25)^h / 2^14 >15 for h>=64
// (ell(d) implies 2^ell(d)<=2d; exact 32^64>15*2^14*25^64).
// Thus it contains a positive integer m=1 mod15; L positive from same inequality.
// Then U=6c+d=5^h(30m-1), B=6(c+d)=6*5^(h+1)*m.
// B-U=5^h, valuations (h,0),(h+1,1) at (5,3).
// Both actual atom charges ell(c)+ell(d)+5+2*alpha+mu=5h+2;
// augmented C=5h+9. Old reduced cost9, new0. Slack min4;
// L_U=(0,8,4). L_B=L_U if h+2=0 mod3, else (0,0,0).
// Common shifted-cone prices use lambda dot target + quotient distances.
// Infinite explicit targets Q=(h+1,1)+n(3,3), n>=h+2.
// New B + n of each baseline atom. Old add t=(-Qsum mod3) to second coordinate,
// cover with (2(x)-(y+t))/3 copies of A, (2(y+t)-x)/3 copies of D.
// Both nonnegative integers for n>=h+2, old cost 5x+4y+4t.
// Actual price difference 4t (subtract same mu); for h=2 mod3, t=2, gap8.
// Baseline lambda optimal for continuous covering LP on common tight cone;
// not asserted outside it. Each h is a separate finite matched menu.
const assert=(x,m)=>{if(!x)throw Error(m)};
const ell=x=>{assert(x>0n,'positive');return x.toString(2).length;};
const v=(x,p)=>{let j=0;assert(x>0n,'positive');while(x%p===0n){x/=p;j++;}return j;};
const mod=x=>(x%3+3)%3,ceil=(a,b)=>(a+b-1n)/b;
const leaf=x=>({x}),op=(o,l,r)=>({o,l,r});
function evaluate(t,alpha,mu){if(!t.o)return {x:t.x,w:ell(t.x),leaves:[t.x],ops:[]};const a=evaluate(t.l,alpha,mu),b=evaluate(t.r,alpha,mu);return {x:t.o==='+'?a.x+b.x:a.x*b.x,w:a.w+b.w+(t.o==='+'?alpha:mu),leaves:[...a.leaves,...b.leaves],ops:[...a.ops,t.o,...b.ops]};}
const same=(a,b)=>a.length===b.length&&a.every((x,i)=>x===b[i]);
function menu(h,k,m,u,mu){const d0=5n**BigInt(h-1)*3n**BigInt(k),c=d0*(25n*m-u),d=d0*u;assert(m%3n&&m%5n&&u%3n&&u%5n,'units');const X=op('+',leaf(2n),leaf(4n)),U=evaluate(op('+',op('*',X,leaf(c)),leaf(d)),1,mu),B=evaluate(op('*',X,op('+',leaf(c),leaf(d))),1,mu);
 assert(same(U.leaves,B.leaves)&&same(U.ops,B.ops)&&U.w===B.w,'matched cost');
 assert(B.x-U.x===5n**BigInt(h)*3n**BigInt(k)*u&&v(B.x-U.x,5n)===h,'depth');
 const atom=t=>({d:[v(t.x,5n),v(t.x,3n)],cost:t.w+mu});
 const A=atom(evaluate(leaf(75n),1,mu)),D=atom(evaluate(leaf(45n),1,mu)),old=atom(U),next=atom(B);
 assert(same(old.d,[h,k])&&same(next.d,[h+1,k+1]),'valuations');
 return {U,B,old,next,menus:[[A,D,old],[A,D,next]]};
}
function graph(menu,lambda){const edges=[...menu,{d:[-1,0],cost:0},{d:[0,-1],cost:0}],dist=[0,Infinity,Infinity],z=[[0,0],null,null],used=new Set;for(let i=0;i<3;i++){const j=[0,1,2].filter(x=>!used.has(x)).sort((a,b)=>dist[a]-dist[b])[0];used.add(j);for(const a of edges){const k=mod(j+a.d[0]+a.d[1]),w=a.cost-lambda[0]*a.d[0]-lambda[1]*a.d[1];assert(w>=0,'dual');if(dist[j]+w<dist[k]){dist[k]=dist[j]+w;z[k]=[z[j][0]+a.d[0],z[j][1]+a.d[1]];}}}return {dist,z};}
function exact(menu,X,Y){const H=Array.from({length:X+1},()=>Array(Y+1).fill(Infinity));H[0][0]=0;for(let x=0;x<=X;x++)for(let y=0;y<=Y;y++){if(!x&&!y)continue;for(const a of menu){const i=Math.max(0,x-a.d[0]),j=Math.max(0,y-a.d[1]);if(i!==x||j!==y)H[x][y]=Math.min(H[x][y],a.cost+H[i][j]);}}return H;}
let obstruction=0,positive=0,changed=0,unchanged=0,checks=0,coneChecks=0,common=0;const examples=[];
function audit(data,lambda,X,Y){const G=data.menus.map(m=>graph(m,lambda)),H=data.menus.map(m=>exact(m,X,Y));for(let x=0;x<=X;x++)for(let y=0;y<=Y;y++){if(!x&&!y)continue;let both=true;const j=mod(x+y);for(let i=0;i<2;i++){const g=G[i],z=g.z[j],dx=x-z[0],dy=y-z[1],a=2*dx-dy,b=2*dy-dx,lb=lambda[0]*x+lambda[1]*y+g.dist[j],price=H[i][x][y];assert(a%3===0&&b%3===0&&price>=lb,'bound');if(a>=0&&b>=0){assert(price===lb,'cone');coneChecks++;}else both=false;checks++;}if(both){assert(H[0][x][y]-H[1][x][y]===G[0].dist[j]-G[1].dist[j],'matched gap');common++;}assert(H[1][x][y]<=H[0][x][y],'dominance');}return {G,H};}
for(let h=2;h<=16;h++)for(let k=0;k<=3;k++)for(const m of [1n,7n,31n])for(const u of [1n,2n,7n]){
 const data=menu(h,k,m,u,1);assert(data.next.cost>=4*h+2*k+7,'bit bound');const {G}=audit(data,[3,2],20,20);assert(G.every(g=>same(g.dist,[0,4,2])),'unit obstruction');obstruction++;
}
assert(32n**64n>15n*2n**14n*25n**64n,'interval width');
for(let h=64;h<=96;h++){
 const d=5n**BigInt(h-1),L=5*h-12-ell(d),lo=ceil(2n**BigInt(L-1)+d,25n*d),m=lo+(1n-lo%15n+15n)%15n,c=d*(25n*m-1n);
 assert(ell(c)===L&&m%15n===1n,'binary length tune');
 const data=menu(h,0,m,1n,7);assert(data.old.cost===5*h+9&&data.next.cost===data.old.cost,'calibration');
 const n=h+2,x=h+1+3*n,y=1+3*n,t=mod(-h-2),a=(2*x-y-t)/3,b=(2*(y+t)-x)/3;
 assert(Number.isInteger(a)&&Number.isInteger(b)&&a>=0&&b>=0&&2*a+b===x&&a+2*b===y+t,'witness');
 const {G,H}=audit(data,[5,4],x,y);assert(same(G[0].dist,[0,8,4])&&same(G[1].dist,t?[0,0,0]:[0,8,4]),'quotient');
 const costs=[14*a+13*b,27*n+data.next.cost];assert(costs[0]===5*x+4*y+4*t&&costs[1]===5*x+4*y&&H[0][x][y]===costs[0]&&H[1][x][y]===costs[1],'exact witness');
 if(t)changed++;else unchanged++;positive++;
 if(h<=66)examples.push({h,m,L,leaves:data.U.leaves,weights:data.U.leaves.map(ell),outputs:[data.U.x,data.B.x],vectors:[data.old.d,data.next.d],atomActual:data.U.w,atomAugmented:data.old.cost,quotient:G.map(g=>g.dist),target:[x,y],oldCounts:[a,b,0],newCounts:[n,n,1],actual:costs.map(x=>x-7)});
}
console.log(JSON.stringify({obstruction,positive,changed,unchanged,checks,coneChecks,common,examples},(_,x)=>typeof x==='bigint'?String(x):x,2));
