/* Source overlap audit: 23eb4298a8a63d70e44c306e8782ed72ca9c3a16.
 * Prior: THEORY.md; integer-complexity/index.md; arithmetic-trees/index.md;
 * integer-complexity/saturated-forest-and-near-cube-gap.md §§59,62,71,80-88;
 * research-ops/consolidation-2026-12-15/general-tree-state-and-feasibility.md §§28-33.
 * This is the strict joint support/profile extension of §85 and §88,
 * not a fixed integer endpoint test. All nine necessary pairs are from §88.
 * Expected tested cells: 341626; zero passing.
 */
// Rank-19, twelve-zero, four-by-four normalized reciprocal support replay.
// Standalone JavaScript, no dependencies, exact coefficient rows, conservative integer intervals.
// The proof packet explains the exhaustive hypotheses and rational arrangement construction.
const nine=[
  {
    "L": 3,
    "n": 3,
    "h": [
      2,
      9
    ],
    "u": [
      "8",
      "14761"
    ],
    "w": [
      "1",
      "5536"
    ],
    "q": [
      "1",
      "3460"
    ],
    "gap": [
      "1",
      "1384"
    ]
  },
  {
    "L": 3,
    "n": 3,
    "h": [
      12,
      2
    ],
    "u": [
      "430214",
      "7"
    ],
    "w": [
      "43383",
      "3"
    ],
    "q": [
      "49064",
      "2"
    ],
    "gap": [
      "54745",
      "1"
    ]
  },
  {
    "L": 4,
    "n": 3,
    "h": [
      3,
      7
    ],
    "u": [
      "19",
      "2059"
    ],
    "w": [
      "8",
      "169"
    ],
    "q": [
      "4",
      "389"
    ],
    "gap": [
      "0",
      "609"
    ]
  },
  {
    "L": 4,
    "n": 3,
    "h": [
      2,
      10
    ],
    "u": [
      "5",
      "47239"
    ],
    "w": [
      "3",
      "7086"
    ],
    "q": [
      "2",
      "3779"
    ],
    "gap": [
      "1",
      "472"
    ]
  },
  {
    "L": 5,
    "n": 4,
    "h": [
      3,
      5
    ],
    "u": [
      "19",
      "224"
    ],
    "w": [
      "9",
      "9"
    ],
    "q": [
      "8",
      "8"
    ],
    "gap": [
      "7",
      "7"
    ]
  },
  {
    "L": 5,
    "n": 5,
    "h": [
      4,
      5
    ],
    "u": [
      "76",
      "163"
    ],
    "w": [
      "23",
      "37"
    ],
    "q": [
      "12",
      "27"
    ],
    "gap": [
      "1",
      "17"
    ]
  },
  {
    "L": 5,
    "n": 3,
    "h": [
      2,
      7
    ],
    "u": [
      "2",
      "2065"
    ],
    "w": [
      "3",
      "183"
    ],
    "q": [
      "2",
      "392"
    ],
    "gap": [
      "1",
      "601"
    ]
  },
  {
    "L": 5,
    "n": 3,
    "h": [
      3,
      7
    ],
    "u": [
      "19",
      "1952"
    ],
    "w": [
      "4",
      "625"
    ],
    "q": [
      "3",
      "333"
    ],
    "gap": [
      "2",
      "41"
    ]
  },
  {
    "L": 5,
    "n": 3,
    "h": [
      5,
      6
    ],
    "u": [
      "121",
      "650"
    ],
    "w": [
      "78",
      "69"
    ],
    "q": [
      "58",
      "43"
    ],
    "gap": [
      "38",
      "17"
    ]
  }
];
const sharedAssignments=(()=>{const gcd=(a,b)=>b?gcd(b,a%b):Math.abs(a),norm=r=>{let g=r.reduce(gcd,0);if(!g)return r;let a=r.map(x=>x/g);if(a.find(x=>x)<0)a=a.map(x=>-x);return a};const bits=m=>Array.from({length:4},(_,i)=>(m>>i)&1);
function rankR(R){let A=R.map(r=>r.slice()),piv=[],i=0;for(let j=0;j<4;j++){let k=A.findIndex((r,k)=>k>=i&&r[j]!==0);if(k<0)continue;[A[i],A[k]]=[A[k],A[i]];A[i]=norm(A[i]);for(let l=0;l<A.length;l++)if(l!==i&&A[l][j])A[l]=norm(A[l].map((v,m)=>v*A[i][j]-A[i][m]*A[l][j]));piv.push(j);i++}if(A.some(r=>!r.slice(0,4).some(Boolean)&&r[4]))return null;return {R:A.slice(0,i),piv}}
let count={},samples=[];function test(p){let I=[];for(let m=1;m<16;m++)if(p.every((a,i)=>a<0||!(m>>i&1)||(m>>a&1)))I.push(m);let root=p.map((_,i)=>{while(p[i]>=0)i=p[i];return i});let c={};for(let S of I.filter(m=>(m&(m-1))===0))for(let T of I.filter(m=>m!==S&&(m&S)&&root.every((r,i)=>!(m>>i&1)||r===root[Math.log2(S)])))for(let X of I.filter(m=>m!==S&&m!==T))for(let G of I.filter(m=>m!==S&&m!==T&&m!==X)){if([S,T,X,G].includes(15))continue;let b=bits(S),t=bits(T),x=bits(X),g=bits(G);let q=rankR([[...b,1],[...x.map((v,i)=>v-2*b[i]),0],[...g.map((v,i)=>v-b[i]-t[i]),0]]);if(!q)continue;let d=4-q.piv.length;c[d]=(c[d]||0)+1;samples.push({p,S,T,X,G,d,q})}count[p.join(',')]=c}
function loop(p){if(p.length===4){test(p);return}for(let i=-1;i<p.length;i++)loop([...p,i])}loop([]);return {count,samples}})();
const allAssignments=(()=>{const gcd=(a,b)=>b?gcd(b,a%b):Math.abs(a),norm=r=>{let g=r.reduce(gcd,0);if(!g)return r;let a=r.map(x=>x/g);if(a.find(x=>x)<0)a=a.map(x=>-x);return a};const bits=m=>Array.from({length:4},(_,i)=>(m>>i)&1);
function rankR(R){let A=R.map(r=>r.slice()),piv=[],i=0;for(let j=0;j<4;j++){let k=A.findIndex((r,k)=>k>=i&&r[j]!==0);if(k<0)continue;[A[i],A[k]]=[A[k],A[i]];A[i]=norm(A[i]);for(let l=0;l<A.length;l++)if(l!==i&&A[l][j])A[l]=norm(A[l].map((v,m)=>v*A[i][j]-A[i][m]*A[l][j]));piv.push(j);i++}if(A.some(r=>!r.slice(0,4).some(Boolean)&&r[4]))return null;return {R:A.slice(0,i),piv}}
let count={},samples=[];function test(p){let I=[];for(let m=1;m<16;m++)if(p.every((a,i)=>a<0||!(m>>i&1)||(m>>a&1)))I.push(m);let root=p.map((_,i)=>{while(p[i]>=0)i=p[i];return i});let c={};for(let S of I.filter(m=>(m&(m-1))===0))for(let T of I.filter(m=>m!==S&&new Set(root.filter((r,i)=>m>>i&1)).size===1))for(let X of I.filter(m=>m!==S&&m!==T))for(let G of I.filter(m=>m!==S&&m!==T&&m!==X)){if([S,T,X,G].includes(15))continue;let b=bits(S),t=bits(T),x=bits(X),g=bits(G);let q=rankR([[...b,1],[...x.map((v,i)=>v-2*b[i]),0],[...g.map((v,i)=>v-b[i]-t[i]),0]]);if(!q)continue;let d=4-q.piv.length;c[d]=(c[d]||0)+1;samples.push({p,S,T,X,G,d,q})}count[p.join(',')]=c}
function loop(p){if(p.length===4){test(p);return}for(let i=-1;i<p.length;i++)loop([...p,i])}loop([]);return {count,samples}})();
const missingAssignments=(()=>{const gcd=(a,b)=>b?gcd(b,a%b):Math.abs(a),norm=r=>{let g=r.reduce(gcd,0);if(!g)return r;let a=r.map(x=>x/g);if(a.find(x=>x)<0)a=a.map(x=>-x);return a};const bits=m=>Array.from({length:4},(_,i)=>(m>>i)&1);
function rankR(R){let A=R.map(r=>r.slice()),piv=[],i=0;for(let j=0;j<4;j++){let k=A.findIndex((r,k)=>k>=i&&r[j]!==0);if(k<0)continue;[A[i],A[k]]=[A[k],A[i]];A[i]=norm(A[i]);for(let l=0;l<A.length;l++)if(l!==i&&A[l][j])A[l]=norm(A[l].map((v,m)=>v*A[i][j]-A[i][m]*A[l][j]));piv.push(j);i++}if(A.some(r=>!r.slice(0,4).some(Boolean)&&r[4]))return null;return {R:A.slice(0,i),piv}}
let count={},samples=[];function test(p){let I=[];for(let m=1;m<16;m++)if(p.every((a,i)=>a<0||!(m>>i&1)||(m>>a&1)))I.push(m);let root=p.map((_,i)=>{while(p[i]>=0)i=p[i];return i});let c={};for(let S of I.filter(m=>(m&(m-1))===0))for(let T of I.filter(m=>m!==S&&(m&S)&&root.every((r,i)=>!(m>>i&1)||r===root[Math.log2(S)])))for(let X of I.filter(m=>m!==S&&m!==T)){if([S,T,X].includes(15))continue;let b=bits(S),t=bits(T),x=bits(X),g=b.map((v,i)=>v+t[i]);let q=rankR([[...b,1],[...x.map((v,i)=>v-2*b[i]),0]]);if(!q)continue;let d=4-q.piv.length;c[d]=(c[d]||0)+1;samples.push({p,S,T,X,G:-1,d,q})}count[p.join(',')]=c}
function loop(p){if(p.length===4){test(p);return}for(let i=-1;i<p.length;i++)loop([...p,i])}loop([]);return {count,samples}})();
const sharedGeometry=(()=>{const rows=sharedAssignments.samples;const gcd=(a,b)=>b?gcd(b,a%b):Math.abs(a),lcm=(a,b)=>Math.abs(a*b)/gcd(a,b),F=(n,d=1)=>{if(!Number.isSafeInteger(n)||!Number.isSafeInteger(d)||!d)throw Error('unsafe rational');if(d<0){n=-n;d=-d}let g=gcd(n,d);return [n/g,d/g]},cmp=(a,b)=>{let x=a[0]*b[1],y=b[0]*a[1],v=x-y;if(!Number.isSafeInteger(x)||!Number.isSafeInteger(y)||!Number.isSafeInteger(v))throw Error('comparison overflow');return v},add=(a,b)=>F(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),mul=(a,b)=>F(a[0]*b[0],a[1]*b[1]);const norm=a=>{let g=a.reduce(gcd,0);if(!g)return a;let v=a.map(x=>x/g);if(v.find(x=>x)<0)v=v.map(x=>-x);return v};
function weights(r){let q=r.q,free=[0,1,2,3].filter(i=>!q.piv.includes(i)),D=q.R.reduce((a,v,i)=>lcm(a,Math.abs(v[q.piv[i]])),1),ws=Array.from({length:4},()=>[0,0,0]);for(let i=0;i<q.R.length;i++){let v=q.R[i],j=q.piv[i],c=D/v[j];ws[j]=[-v[free[0]]*c,free.length===2?-v[free[1]]*c:0,v[4]*c]}for(let i=0;i<free.length;i++)ws[free[i]][i]=D;return {D,ws}}
function as(ws,m){let v=[0,0,0];for(let i=0;i<4;i++)if(m>>i&1)for(let j=0;j<3;j++)v[j]+=ws[i][j];return v}
function evalv(v,x,y,D){let t=add(add(mul([v[0],1],x),mul([v[1],1],y)),[v[2],1]);return F(t[0],t[1]*D)}
function sample1(C){let z=[...new Map(C.map(x=>[x.join(','),x])).values()].sort(cmp),out=z.slice();for(let i=0;i<=z.length;i++){let lo=z[i-1],hi=z[i];let x=lo&&hi?F(lo[0]*hi[1]+hi[0]*lo[1],2*lo[1]*hi[1]):lo?F(lo[0]+lo[1],lo[1]):hi?F(hi[0]-hi[1],hi[1]):[0,1];out.push(x)}return out}
let uniq=new Map,counts=[0,0,0];function test(r){let {D,ws}=weights(r),I=[];for(let m=0;m<16;m++)if(r.p.every((a,i)=>a<0||!(m>>i&1)||(m>>a&1)))I.push(m);let V=I.map(m=>as(ws,m)),vec=V.concat(ws),lines=new Map;for(let i=0;i<vec.length;i++)for(let j=0;j<i;j++){let v=norm(vec[i].map((n,k)=>n-vec[j][k]));if(v[0]||v[1])lines.set(v.join(','),v)}let LS=[...lines.values()],cuts=[];
for(let l of LS)if(l[1]===0&&l[0]!==0)cuts.push(F(-l[2],l[0]));
if(r.d===2)for(let i=0;i<LS.length;i++)for(let j=0;j<i;j++){let [a,b,c]=LS[i],[u,v,w]=LS[j],det=a*v-b*u;if(det)cuts.push(F(b*w-c*v,det))}
let xs=sample1(cuts);for(let x of xs){let ys=r.d===1?[[0,1]]:sample1(LS.filter(v=>v[1]).map(([a,b,c])=>F(-a*x[0]-c*x[1],b*x[1])));for(let y of ys){if(ws.some(v=>evalv(v,x,y,D)[0]<=0))continue;let vs=V.map(v=>evalv(v,x,y,D)),t=vs[I.indexOf(r.T)];if(cmp(t,[1,1])<=0||cmp(t,[2,1])===0||vs.slice(1).some(v=>cmp(v,[1,1])<0))continue;let top=vs[I.indexOf(15)];if([r.S,r.T,r.X,r.G].some(m=>cmp(vs[I.indexOf(m)],top)>=0))continue;
let fibers=new Map;for(let i=0;i<I.length;i++){let k=vs[i].join(',');if(!fibers.has(k))fibers.set(k,[]);fibers.get(k).push(I[i])}
let sorted=[...fibers.entries()].sort((a,b)=>cmp(a[0].split(',').map(Number),b[0].split(',').map(Number)));let fs=sorted.map(x=>x[1]),slots=[0,r.S,r.X,r.T,r.G,15].map(m=>fs.findIndex(f=>f.includes(m)));if(new Set(slots).size!==6)continue;counts[r.d]++;let key=JSON.stringify([r.p,fs,slots]);if(!uniq.has(key))uniq.set(key,{p:r.p,fs,slots,ws,D,x,y,d:r.d})
}}}
for(let r of rows)test(r);return {counts,patterns:[...uniq.values()]}})();
const allGeometry=(()=>{const rows=allAssignments.samples;const gcd=(a,b)=>b?gcd(b,a%b):Math.abs(a),lcm=(a,b)=>Math.abs(a*b)/gcd(a,b),F=(n,d=1)=>{if(!Number.isSafeInteger(n)||!Number.isSafeInteger(d)||!d)throw Error('unsafe rational');if(d<0){n=-n;d=-d}let g=gcd(n,d);return [n/g,d/g]},cmp=(a,b)=>{let x=a[0]*b[1],y=b[0]*a[1],v=x-y;if(!Number.isSafeInteger(x)||!Number.isSafeInteger(y)||!Number.isSafeInteger(v))throw Error('comparison overflow');return v},add=(a,b)=>F(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),mul=(a,b)=>F(a[0]*b[0],a[1]*b[1]);const norm=a=>{let g=a.reduce(gcd,0);if(!g)return a;let v=a.map(x=>x/g);if(v.find(x=>x)<0)v=v.map(x=>-x);return v};
function weights(r){let q=r.q,free=[0,1,2,3].filter(i=>!q.piv.includes(i)),D=q.R.reduce((a,v,i)=>lcm(a,Math.abs(v[q.piv[i]])),1),ws=Array.from({length:4},()=>[0,0,0]);for(let i=0;i<q.R.length;i++){let v=q.R[i],j=q.piv[i],c=D/v[j];ws[j]=[-v[free[0]]*c,free.length===2?-v[free[1]]*c:0,v[4]*c]}for(let i=0;i<free.length;i++)ws[free[i]][i]=D;return {D,ws}}
function as(ws,m){let v=[0,0,0];for(let i=0;i<4;i++)if(m>>i&1)for(let j=0;j<3;j++)v[j]+=ws[i][j];return v}
function evalv(v,x,y,D){let t=add(add(mul([v[0],1],x),mul([v[1],1],y)),[v[2],1]);return F(t[0],t[1]*D)}
function sample1(C){let z=[...new Map(C.map(x=>[x.join(','),x])).values()].sort(cmp),out=z.slice();for(let i=0;i<=z.length;i++){let lo=z[i-1],hi=z[i];let x=lo&&hi?F(lo[0]*hi[1]+hi[0]*lo[1],2*lo[1]*hi[1]):lo?F(lo[0]+lo[1],lo[1]):hi?F(hi[0]-hi[1],hi[1]):[0,1];out.push(x)}return out}
let uniq=new Map,counts=[0,0,0];function test(r){let {D,ws}=weights(r),I=[];for(let m=0;m<16;m++)if(r.p.every((a,i)=>a<0||!(m>>i&1)||(m>>a&1)))I.push(m);let V=I.map(m=>as(ws,m)),vec=V.concat(ws),lines=new Map;for(let i=0;i<vec.length;i++)for(let j=0;j<i;j++){let v=norm(vec[i].map((n,k)=>n-vec[j][k]));if(v[0]||v[1])lines.set(v.join(','),v)}let LS=[...lines.values()],cuts=[];
for(let l of LS)if(l[1]===0&&l[0]!==0)cuts.push(F(-l[2],l[0]));
if(r.d===2)for(let i=0;i<LS.length;i++)for(let j=0;j<i;j++){let [a,b,c]=LS[i],[u,v,w]=LS[j],det=a*v-b*u;if(det)cuts.push(F(b*w-c*v,det))}
let xs=sample1(cuts);for(let x of xs){let ys=r.d===1?[[0,1]]:sample1(LS.filter(v=>v[1]).map(([a,b,c])=>F(-a*x[0]-c*x[1],b*x[1])));for(let y of ys){if(ws.some(v=>evalv(v,x,y,D)[0]<=0))continue;let vs=V.map(v=>evalv(v,x,y,D)),t=vs[I.indexOf(r.T)];if(cmp(t,[1,1])<=0||cmp(t,[2,1])===0||vs.slice(1).some(v=>cmp(v,[1,1])<0))continue;let top=vs[I.indexOf(15)];if([r.S,r.T,r.X,r.G].some(m=>cmp(vs[I.indexOf(m)],top)>=0))continue;
let fibers=new Map;for(let i=0;i<I.length;i++){let k=vs[i].join(',');if(!fibers.has(k))fibers.set(k,[]);fibers.get(k).push(I[i])}
let sorted=[...fibers.entries()].sort((a,b)=>cmp(a[0].split(',').map(Number),b[0].split(',').map(Number)));let fs=sorted.map(x=>x[1]),slots=[0,r.S,r.X,r.T,r.G,15].map(m=>fs.findIndex(f=>f.includes(m)));if(new Set(slots).size!==6)continue;counts[r.d]++;let key=JSON.stringify([r.p,fs,slots]);if(!uniq.has(key))uniq.set(key,{p:r.p,fs,slots,ws,D,x,y,d:r.d})
}}}
for(let r of rows)test(r);return {counts,patterns:[...uniq.values()]}})();
const missingGeometry=(()=>{const rows=missingAssignments.samples;const gcd=(a,b)=>b?gcd(b,a%b):Math.abs(a),lcm=(a,b)=>Math.abs(a*b)/gcd(a,b),F=(n,d=1)=>{if(!Number.isSafeInteger(n)||!Number.isSafeInteger(d)||!d)throw Error('unsafe rational');if(d<0){n=-n;d=-d}let g=gcd(n,d);return [n/g,d/g]},cmp=(a,b)=>{let x=a[0]*b[1],y=b[0]*a[1],v=x-y;if(!Number.isSafeInteger(x)||!Number.isSafeInteger(y)||!Number.isSafeInteger(v))throw Error('comparison overflow');return v},add=(a,b)=>F(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),mul=(a,b)=>F(a[0]*b[0],a[1]*b[1]);const norm=a=>{let g=a.reduce(gcd,0);if(!g)return a;let v=a.map(x=>x/g);if(v.find(x=>x)<0)v=v.map(x=>-x);return v};
function weights(r){let q=r.q,free=[0,1,2,3].filter(i=>!q.piv.includes(i)),D=q.R.reduce((a,v,i)=>lcm(a,Math.abs(v[q.piv[i]])),1),ws=Array.from({length:4},()=>[0,0,0]);for(let i=0;i<q.R.length;i++){let v=q.R[i],j=q.piv[i],c=D/v[j];ws[j]=[-v[free[0]]*c,free.length===2?-v[free[1]]*c:0,v[4]*c]}for(let i=0;i<free.length;i++)ws[free[i]][i]=D;return {D,ws}}
function as(ws,m){let v=[0,0,0];for(let i=0;i<4;i++)if(m>>i&1)for(let j=0;j<3;j++)v[j]+=ws[i][j];return v}
function evalv(v,x,y,D){let t=add(add(mul([v[0],1],x),mul([v[1],1],y)),[v[2],1]);return F(t[0],t[1]*D)}
function sample1(C){let z=[...new Map(C.map(x=>[x.join(','),x])).values()].sort(cmp),out=z.slice();for(let i=0;i<=z.length;i++){let lo=z[i-1],hi=z[i];let x=lo&&hi?F(lo[0]*hi[1]+hi[0]*lo[1],2*lo[1]*hi[1]):lo?F(lo[0]+lo[1],lo[1]):hi?F(hi[0]-hi[1],hi[1]):[0,1];out.push(x)}return out}
let uniq=new Map,counts=[0,0,0];function test(r){let {D,ws}=weights(r),I=[];for(let m=0;m<16;m++)if(r.p.every((a,i)=>a<0||!(m>>i&1)||(m>>a&1)))I.push(m);let V=I.map(m=>as(ws,m)),gap=as(ws,r.S).map((v,i)=>v+as(ws,r.T)[i]),vec=V.concat(ws,[gap]),lines=new Map;for(let i=0;i<vec.length;i++)for(let j=0;j<i;j++){let v=norm(vec[i].map((n,k)=>n-vec[j][k]));if(v[0]||v[1])lines.set(v.join(','),v)}let LS=[...lines.values()],cuts=[];
for(let l of LS)if(l[1]===0&&l[0]!==0)cuts.push(F(-l[2],l[0]));
if(r.d===2)for(let i=0;i<LS.length;i++)for(let j=0;j<i;j++){let [a,b,c]=LS[i],[u,v,w]=LS[j],det=a*v-b*u;if(det)cuts.push(F(b*w-c*v,det))}
let xs=sample1(cuts);for(let x of xs){let ys=r.d===1?[[0,1]]:sample1(LS.filter(v=>v[1]).map(([a,b,c])=>F(-a*x[0]-c*x[1],b*x[1])));for(let y of ys){if(ws.some(v=>evalv(v,x,y,D)[0]<=0))continue;let vs=V.map(v=>evalv(v,x,y,D)),t=vs[I.indexOf(r.T)];if(cmp(t,[1,1])<=0||cmp(t,[2,1])===0||vs.slice(1).some(v=>cmp(v,[1,1])<0))continue;let top=vs[I.indexOf(15)];if([r.S,r.T,r.X].some(m=>cmp(vs[I.indexOf(m)],top)>=0))continue;
if(vs.some(v=>cmp(v,evalv(gap,x,y,D))===0))continue;let fibers=new Map;for(let i=0;i<I.length;i++){let k=vs[i].join(',');if(!fibers.has(k))fibers.set(k,[]);fibers.get(k).push(I[i])}
let sorted=[...fibers.entries()].sort((a,b)=>cmp(a[0].split(',').map(Number),b[0].split(',').map(Number)));let fs=sorted.map(x=>x[1]),slots=[0,r.S,r.X,r.T,r.G,15].map(m=>fs.findIndex(f=>f.includes(m)));if(new Set(slots).size!==6)continue;counts[r.d]++;let key=JSON.stringify([r.p,fs,slots]);if(!uniq.has(key))uniq.set(key,{p:r.p,fs,slots,ws,D,x,y,d:r.d})
}}}
for(let r of rows)test(r);return {counts,patterns:[...uniq.values()]}})();
const coeff=(()=>{const rows=nine,patAll=allGeometry.patterns,patShared=sharedGeometry.patterns,patMiss=missingGeometry.patterns;let S=10n**12n,fl=(a,b)=>a/b,ce=(a,b)=>(a+b-1n)/b;function rat(n,d){return [fl(S*n,d),ce(S*n,d)]}
function assess(P,row,side,ext){let I=P.fs.flat(),idx=new Map(I.map((m,i)=>[m,i])),p=P.p,root=p.map((_,i)=>{while(p[i]>=0)i=p[i];return i}),roots=p.map((v,i)=>v<0?i:-1).filter(x=>x>=0),masks=roots.map(r=>root.reduce((m,v,i)=>m|(v===r?1<<i:0),0));let den=3n**BigInt(row.h[side]-1),constnums=[[BigInt(row.u[side]),3n*den],[BigInt(row.w[side]),den],[BigInt(row.q[side]),den],[BigInt(row.w[side]),den],[BigInt(row.gap[side]),den],[1n,1n]];
let bounds=P.fs.map(f=>[0n,S]);for(let i=0;i<6;i++)if(P.slots[i]>=0)bounds[P.slots[i]]=rat(...constnums[i]);let lo=I.map(()=>0n),hi=I.map(()=>S),pairs=[],eq=[],fill=[];for(let a of I)for(let b of I)if(a<b)pairs.push([idx.get(a),idx.get(b),idx.get(a&b),idx.get(a|b)]);
let sigs=new Map;for(let i=0;i<I.length;i++)for(let j=i;j<I.length;j++){let a=I[i],b=I[j],ra=masks.reduce((m,k,l)=>m|((a&k)?1<<l:0),0),rb=masks.reduce((m,k,l)=>m|((b&k)?1<<l:0),0),key=[Math.min(ra,rb),Math.max(ra,rb),...masks.flatMap(k=>[Math.min(a&k,b&k),Math.max(a&k,b&k)])].join(',');if(sigs.has(key)){let [x,y]=sigs.get(key);if(i!==x||j!==y){eq.push([i,j,x,y]);eq.push([x,y,i,j])}}else sigs.set(key,[i,j])}
for(let a of I)for(let M of masks)if(a&M&&a!==(a|M))fill.push([idx.get(a),idx.get(a|M)]);
for(let [a,b,c,d] of ext){pairs.push([idx.get(a),idx.get(b),idx.get(c),idx.get(d)])}
let reason="",iterations=0;for(let iter=0;iter<100;iter++){let changed=false;function lower(i,v){if(v>lo[i]){lo[i]=v;changed=true}}function upper(i,v){if(v<hi[i]){hi[i]=v;changed=true}}
for(let j=0;j<P.fs.length;j++){let f=P.fs[j].map(m=>idx.get(m)),[l,u]=bounds[j],sl=f.reduce((a,i)=>a+lo[i],0n),su=f.reduce((a,i)=>a+hi[i],0n);if(sl>u||su<l)return 'fiber';for(let i of f){lower(i,l-su+hi[i]);upper(i,u-sl+lo[i])}}
for(let [i,j] of fill){upper(i,hi[j]);lower(j,lo[i])}
for(let [i,j,k,l] of pairs.concat(eq)){let x=lo[i]*lo[j],y=hi[k]*hi[l];if(x>y)return 'LSM';if(lo[j]>0n)upper(i,ce(y,lo[j]));if(lo[i]>0n)upper(j,ce(y,lo[i]));if(hi[l]>0n)lower(k,fl(x,hi[l]));if(hi[k]>0n)lower(l,fl(x,hi[k]))}
if(lo.some((x,i)=>x>hi[i]||hi[i]<=0n))return 'interval';for(let k=0;k<P.fs.length;k++)if(P.fs[k].length===1&&P.fs[k][0]!==0){let i=idx.get(P.fs[k][0]),a=ce(lo[i]*den,S),b=fl(hi[i]*den,S);if(a>b||b<=0n)return 'grid';lower(i,fl(a*S,den));upper(i,ce(b*S,den))}let unit=I.filter((m,i)=>lo[i]>=S);if(unit.length&&unit.reduce((a,b)=>a&b,15)===0)return 'root';if(!changed)return {lo:lo.map(String),hi:hi.map(String)}}
return {lo:lo.map(String),hi:hi.map(String),nonconverged:true}}
function choicesFor(P){let triple=[];for(let par=-1;par<4;par++){let g=P.p.map((v,i)=>v===par?i:-1).filter(i=>i>=0);if(g.length===3)triple.push([par,g])}
let choices=[[]];for(let [par,g] of triple){let anc=0;for(let v=par;v>=0;v=P.p[v])anc|=1<<v;choices=choices.flatMap(old=>g.map(k=>{let [i,j]=g.filter(x=>x!==k),a=anc|(1<<i),b=anc|(1<<j),c=anc|(1<<k),ab=a|b,ac=a|c,bc=b|c,abc=a|b|c;let ex=[];function eq(i,j,k,l){ex.push([i,j,k,l],[k,l,i,j])}eq(ac,b,bc,a);eq(abc,a,ab,ac);eq(abc,b,ab,bc);ex.push([ac,b,ab,c]);return old.concat(ex)}))}
return choices}let out=[];for(let ix=0;ix<rows.length;ix++){let row=rows[ix],n=row.n??[4,5,3,3,3][ix-4];row.n=n;let sides=[];for(let side=0;side<2;side++){let neg=BigInt(row.u[side])*BigInt(row.gap[side])<3n*BigInt(row.w[side])**2n;let pat=row.gap[side]==="0"?patMiss:neg?patShared:patAll;
let cnt={},res=[];for(let P of pat){if(P.slots[3]>n-1)continue;let opts=choicesFor(P),ok=null,errs=[];for(let ext of opts){let r=assess(P,row,side,ext);if(typeof r!=="string"){ok=r;break}else errs.push(r)}if(ok)res.push(P);else{let k=errs[0]??"none";cnt[k]=(cnt[k]||0)+1}}sides.push({cnt,res})}out.push({row,sides})}return out})();
const deduplicated=(()=>{const rr=coeff;const perms=[];function rec(a){if(a.length===4){perms.push(a);return}for(let i=0;i<4;i++)if(!a.includes(i))rec([...a,i])}rec([]);function key(P){let best=null;for(let map of perms){let p=Array(4);for(let i=0;i<4;i++)p[map[i]]=P.p[i]<0?-1:map[P.p[i]];let fs=P.fs.map(f=>f.map(m=>map.reduce((v,k,i)=>v|(m>>i&1?1<<k:0),0)).sort((a,b)=>a-b));let z=JSON.stringify([p,fs,P.slots]);if(best===null||z<best)best=z}return best}for(let x of rr)for(let side of x.sides){let m=new Map;for(let P of side.res){let k=key(P);if(!m.has(k))m.set(k,P)}side.unique=[...m.values()]}return rr;})();
const linear=(()=>{const rr=deduplicated;const gcd=(a,b)=>b?gcd(b,a%b):Math.abs(a),norm=(a,sgn=false)=>{let g=a.reduce(gcd,0);if(g)a=a.map(x=>x/g);if(sgn&&a.find(x=>x)<0)a=a.map(x=>-x);return a},sum=(a,b,m=1,n=1)=>a.map((x,i)=>{let v=m*x+n*b[i];if(!Number.isSafeInteger(v))throw Error("overflow");return v});
function comp(c,strict){let R=c.map(a=>[norm(a[0]),a[1]]),M=new Map;for(let [v,s] of R){if(v.slice(0,-1).every(x=>x===0)){if(v.at(-1)<0||v.at(-1)===0&&s)return false;continue}let k=v.join(',');M.set(k,[v,s||M.get(k)?.[1]||false])}return [...M.values()]}
function feasible(E,R){E=E.map(v=>norm(v,true));let n=4;R=comp(R);if(!R)return false;while(E.length){let i=E.findIndex(v=>v.slice(0,-1).some(Boolean));if(i<0){if(E.some(v=>v.at(-1)!==0))return false;break}let eq=E.splice(i,1)[0],j=eq.findIndex((a,i)=>i<n&&a!==0);if(eq[j]<0)eq=eq.map(x=>-x);let a=eq[j];E=E.map(v=>norm(sum(v,eq,a,-v[j]).filter((_,i)=>i!==j),true));R=comp(R.map(([v,s])=>[sum(v,eq,a,-v[j]).filter((_,i)=>i!==j),s]));if(!R)return false;n--}
while(n>0&&R.length){let best=0,bestN=Infinity;for(let j=0;j<n;j++){let p=0,q=0;for(let [v] of R){if(v[j]>0)p++;if(v[j]<0)q++}if(p*q<bestN){bestN=p*q;best=j}}
let P=R.filter(([v])=>v[best]>0),N=R.filter(([v])=>v[best]<0),Z=R.filter(([v])=>v[best]===0).map(([v,s])=>[v.filter((_,i)=>i!==best),s]);for(let [p,sp]of P)for(let [q,sq]of N)Z.push([sum(p,q,-q[best],p[best]).filter((_,i)=>i!==best),sp||sq]);R=comp(Z);if(!R)return false;n--}return true}
function prep(P,side,D){let w=P.ws.map(v=>side===0?[v[0]*D,v[1]*D,0,0,v[2]*D]:[0,0,v[0]*D,v[1]*D,v[2]*D]);let as=m=>w.reduce((a,v,i)=>m>>i&1?sum(a,v):a,[0,0,0,0,0]);let E=[],R=w.map(v=>[v,true]),pts=[];for(let f of P.fs){let v=as(f[0]);pts.push(v);for(let m of f.slice(1))E.push(sum(v,as(m),1,-1))}for(let i=1;i<pts.length;i++)R.push([sum(pts[i],pts[i-1],1,-1),true]);let t=pts[P.slots[3]],deg=pts.at(-1);return {E,R,pts,t,deg,slot:P.slots}}
let out=[];for(let item of rr){let {row,sides}=item,n=row.n,counts=[0,0,0],surv=[];for(let A of sides[0].unique)for(let B of sides[1].unique){counts[0]++;let D=A.D*B.D,a=prep(A,0,B.D),b=prep(B,1,A.D),eq=[...a.E,...b.E,sum(a.t,b.t,1,-1),sum(a.deg,b.deg,row.h[1],-row.h[0])],R=[...a.R,...b.R,[sum([0,0,0,0,(n-1)*D],a.t,1,-1),true]];
// earliest nonlattice has no more than n-2 distinct smaller lattice positions; impose all compatible assignments of early integer slots
function early(z){let e=[],idx=z.slot[3];let vals=[];function rec(pos,prev,ls){if(pos===idx){vals.push(ls);return}for(let j=prev+1;j<=n-2;j++){if(pos===1&&j!==1)continue;if(pos===z.slot[2]&&j!==2)continue;if(pos!==z.slot[2]&&j===2)continue;let v=z.pts[pos].slice();v[4]-=j*D;rec(pos+1,j,ls.concat([v]))}}rec(1,0,[]);return vals}
let ea=early(a),eb=early(b),base=[];
for(let sa of ea)for(let sb of eb){let e=eq.concat(sa,sb);if(feasible(e,R))base.push(e)}if(!base.length)continue;counts[1]++;
let pass=false,repairs=[];
outer:for(let e of base)for(let j=3;j<=n;j++)for(let ai=a.slot[3];ai<a.pts.length;ai++)for(let bi=b.slot[3];bi<b.pts.length;bi++)for(let z=1;z<=j-2;z++){let p=a.pts[ai],q=b.pts[bi],ee=sum(p,q);ee[4]-=j*D;let pa=p.slice();pa[4]-=z*D;let pb=sum([0,0,0,0,(z+1)*D],p,1,-1);if(feasible(e.concat([ee]),R.concat([[pa,true],[pb,true]]))){pass=true;repairs.push([j,ai,bi,z]);break outer}}
if(pass){counts[2]++;surv.push({A,B,repairs})}}
out.push({u:row.u,h:row.h,n,counts,surv})}return out})();
const systems=(()=>{const rr=linear;const gcd=(a,b)=>b?gcd(b,a%b):Math.abs(a),norm=(a,sgn=false)=>{let g=a.reduce(gcd,0);if(g)a=a.map(x=>x/g);if(sgn&&a.find(x=>x)<0)a=a.map(x=>-x);return a},sum=(a,b,m=1,n=1)=>a.map((x,i)=>{let v=m*x+n*b[i];if(!Number.isSafeInteger(v))throw Error("overflow");return v});
function comp(c,strict){let R=c.map(a=>[norm(a[0]),a[1]]),M=new Map;for(let [v,s] of R){if(v.slice(0,-1).every(x=>x===0)){if(v.at(-1)<0||v.at(-1)===0&&s)return false;continue}let k=v.join(',');M.set(k,[v,s||M.get(k)?.[1]||false])}return [...M.values()]}
function feasible(E,R){E=E.map(v=>norm(v,true));let n=4;R=comp(R);if(!R)return false;while(E.length){let i=E.findIndex(v=>v.slice(0,-1).some(Boolean));if(i<0){if(E.some(v=>v.at(-1)!==0))return false;break}let eq=E.splice(i,1)[0],j=eq.findIndex((a,i)=>i<n&&a!==0);if(eq[j]<0)eq=eq.map(x=>-x);let a=eq[j];E=E.map(v=>norm(sum(v,eq,a,-v[j]).filter((_,i)=>i!==j),true));R=comp(R.map(([v,s])=>[sum(v,eq,a,-v[j]).filter((_,i)=>i!==j),s]));if(!R)return false;n--}
while(n>0&&R.length){let best=0,bestN=Infinity;for(let j=0;j<n;j++){let p=0,q=0;for(let [v] of R){if(v[j]>0)p++;if(v[j]<0)q++}if(p*q<bestN){bestN=p*q;best=j}}
let P=R.filter(([v])=>v[best]>0),N=R.filter(([v])=>v[best]<0),Z=R.filter(([v])=>v[best]===0).map(([v,s])=>[v.filter((_,i)=>i!==best),s]);for(let [p,sp]of P)for(let [q,sq]of N)Z.push([sum(p,q,-q[best],p[best]).filter((_,i)=>i!==best),sp||sq]);R=comp(Z);if(!R)return false;n--}return true}
function prep(P,side,D){let w=P.ws.map(v=>side===0?[v[0]*D,v[1]*D,0,0,v[2]*D]:[0,0,v[0]*D,v[1]*D,v[2]*D]);let as=m=>w.reduce((a,v,i)=>m>>i&1?sum(a,v):a,[0,0,0,0,0]);let E=[],R=w.map(v=>[v,true]),pts=[];for(let f of P.fs){let v=as(f[0]);pts.push(v);for(let m of f.slice(1))E.push(sum(v,as(m),1,-1))}for(let i=1;i<pts.length;i++)R.push([sum(pts[i],pts[i-1],1,-1),true]);let t=pts[P.slots[3]],deg=pts.at(-1);return {E,R,pts,t,deg,slot:P.slots}}
function rref(E,n=4){let A=E.map(r=>norm(r,true)),piv=[],i=0;for(let j=0;j<n;j++){let k=A.findIndex((r,k)=>k>=i&&r[j]!==0);if(k<0)continue;[A[i],A[k]]=[A[k],A[i]];A[i]=norm(A[i],true);for(let l=0;l<A.length;l++)if(l!==i&&A[l][j])A[l]=norm(sum(A[l],A[i],A[i][j],-A[l][j]),true);piv.push(j);i++}if(A.some(r=>!r.slice(0,n).some(Boolean)&&r[n]))return null;return {R:A.slice(0,i),piv}}
let out=[];for(let item of rr){let row=item,n=row.n,counts=[0,0,0,0,0],sys=[];for(let {A,B} of item.surv){let D=A.D*B.D,a=prep(A,0,B.D),b=prep(B,1,A.D),eq=[...a.E,...b.E,sum(a.t,b.t,1,-1),sum(a.deg,b.deg,row.h[1],-row.h[0])],R=[...a.R,...b.R,[sum([0,0,0,0,(n-1)*D],a.t,1,-1),true]];
function early(z){let e=[],idx=z.slot[3];let vals=[];function rec(pos,prev,ls){if(pos===idx){vals.push(ls);return}for(let j=prev+1;j<=n-2;j++){if(pos===1&&j!==1)continue;if(pos===z.slot[2]&&j!==2)continue;if(pos!==z.slot[2]&&j===2)continue;let v=z.pts[pos].slice();v[4]-=j*D;rec(pos+1,j,ls.concat([v]))}}rec(1,0,[]);return vals}
let seen=new Set;for(let sa of early(a))for(let sb of early(b)){let e=eq.concat(sa,sb);if(!feasible(e,R))continue;for(let j=3;j<=n;j++)for(let ai=a.slot[3];ai<a.pts.length;ai++)for(let bi=b.slot[3];bi<b.pts.length;bi++)for(let z=1;z<=j-2;z++){let p=a.pts[ai],q=b.pts[bi],ee=sum(p,q);ee[4]-=j*D;let pa=p.slice();pa[4]-=z*D;let pb=sum([0,0,0,0,(z+1)*D],p,1,-1),EEE=e.concat([ee]),RR=R.concat([[pa,true],[pb,true]]);if(!feasible(EEE,RR))continue;let red=rref(EEE),dim=4-red.piv.length,key=JSON.stringify([red.R,pa,pb]);if(seen.has(key))continue;seen.add(key);counts[dim]++;sys.push({A,B,D,a:a.pts,b:b.pts,rr:red,R:RR,dim})}}
}out.push({u:row.u,h:row.h,n,counts,sys})}return out})();
const exact=(()=>{const sys=systems;const P=[1n];for(let j=1;j<=150;j++)P.push(P[j-1]*3n);
function gcd(a,b){while(b){[a,b]=[b,a%b]}return a}
function mod(a,n){return (a%n+n)%n}
function pow(a,b,n){let x=1n;while(b){if(b&1n)x=x*a%n;a=a*a%n;b>>=1n}return x}
const bases=[2n,3n,5n,7n,11n,13n,17n,19n,23n,29n,31n,37n,41n];
function prime(n){if(n<2n)return false;for(let p of bases){if(n===p)return true;if(n%p===0n)return false}if(n>=3317044064679887385961981n)throw Error('MR bound');let d=n-1n,s=0;while(d%2n===0n){s++;d/=2n}for(let a of bases){let x=pow(a,d,n);if(x===1n||x===n-1n)continue;let ok=false;for(let i=1;i<s;i++){x=x*x%n;if(x===n-1n){ok=true;break}}if(!ok)return false}return true}
function rho(n){for(let p of bases)if(n%p===0n)return p;for(let c=1n;;c++){let y=2n,r=1,q=1n,g=1n,x=0n,ys=0n;const f=v=>(v*v+c)%n;while(g===1n&&r<2**23){x=y;for(let i=0;i<r;i++)y=f(y);let k=0;while(k<r&&g===1n){ys=y;q=1n;for(let i=0;i<Math.min(128,r-k);i++){y=f(y);q=q*(x>y?x-y:y-x)%n}g=gcd(q,n);k+=128}r*=2}if(g===n){do{ys=f(ys);g=gcd(x>ys?x-ys:ys-x,n)}while(g===1n)}if(g>1n&&g<n)return g}}
function factors(n){let out=[];function rec(m){if(m===1n)return;if(prime(m)){out.push(m);return}let g=rho(m);if(m%g!==0n)throw Error('factor');rec(g);rec(m/g)}rec(n);if(out.reduce((a,b)=>a*b,1n)!==n)throw Error('product');let a=[];out.sort((a,b)=>a<b?-1:a>b?1:0);for(let p of out){let t=a.at(-1);if(t&&t[0]===p)t[1]*=p;else a.push([p,p])}return a.map(x=>x[1])}
function mass(n){let m=0;while(n){m+=Number(n%3n);n/=3n}return m}
function inv(a,n){let r=n,s=a,t=0n,u=1n;while(s){let q=r/s;[r,s]=[s,r-q*s];[t,u]=[u,t-q*u]}if(r!==1n)throw Error('not invertible');return mod(t,n)}
function row(a,u,h,R,lo){if(R<0n)return null;let x=[null,null,null],rem=R,idx=-1;for(let i=0;i<3;i++){if(u[i]>P[h[i]-1]){x[i]=mod(R*inv(a/u[i],u[i]),u[i]);if(x[i]<lo||x[i]>P[h[i]-1])return null;rem-=a/u[i]*x[i]}else{if(idx!==-1)throw Error('two small');idx=i}}if(idx===-1)return rem===0n?x:null;if(rem%(a/u[idx]))return null;x[idx]=rem/(a/u[idx]);return x[idx]>=lo&&x[idx]<=P[h[idx]-1]?x:null}
function r2(a,u,h,R,lo){if(R<0n)return null;let i=u[0]>P[h[0]-1]?0:1,j=1-i;let x=mod(R*inv(a/u[i],u[i]),u[i]);if(x<lo||x>P[h[i]-1])return null;let v=R-(a/u[i])*x;if(v%(a/u[j]))return null;let y=v/(a/u[j]);if(y<lo||y>P[h[j]-1])return null;return i===0?[x,y]:[y,x]}
const gcdN=(a,b)=>b?gcdN(b,a%b):Math.abs(a),lcmN=(a,b)=>Math.abs(a*b)/gcdN(a,b),F=(n,d=1)=>{if(!Number.isSafeInteger(n)||!Number.isSafeInteger(d)||!d)throw Error('unsafe rational');if(d<0){n=-n;d=-d}let g=gcdN(n,d);return[n/g,d/g]},cmp=(a,b)=>{let x=a[0]*b[1],y=b[0]*a[1],v=x-y;if(!Number.isSafeInteger(x)||!Number.isSafeInteger(y)||!Number.isSafeInteger(v))throw Error('comparison overflow');return v},normN=a=>{let g=a.reduce(gcdN,0);if(!g)return a;let v=a.map(x=>x/g);if(v.find(x=>x)<0)v=v.map(x=>-x);return v};
function sym(s){let r=s.rr,free=[0,1,2,3].filter(i=>!r.piv.includes(i)),D=r.R.reduce((a,v,i)=>lcmN(a,Math.abs(v[r.piv[i]])),1),ws=Array.from({length:4},()=>[0,0,0]);for(let i=0;i<r.R.length;i++){let v=r.R[i],j=r.piv[i],c=D/v[j];ws[j]=[free.length>0?-v[free[0]]*c:0,free.length>1?-v[free[1]]*c:0,-v[4]*c]}for(let i=0;i<free.length;i++)ws[free[i]][i]=D;
function aff(v){let z=[0,0,v[4]*D];for(let i=0;i<4;i++)for(let j=0;j<3;j++)z[j]+=v[i]*ws[i][j];if(z.some(x=>!Number.isSafeInteger(x)))throw Error('overflow');return z}
let A=s.a.map(aff),B=s.b.map(aff),R=s.R.map(([v,b])=>[aff(v),b]),forms=new Map,pairs=[];for(let i=0;i<A.length;i++)for(let j=0;j<B.length;j++){let v=A[i].map((x,k)=>x+B[j][k]),key=v.join(',');if(!forms.has(key))forms.set(key,{v,p:[]});forms.get(key).p.push([i,j])}return {A,B,R,forms:[...forms.values()],dim:s.dim}}
function value(v,x,y){let n=v[0]*x[0]*y[1]+v[1]*y[0]*x[1]+v[2]*x[1]*y[1];if(!Number.isSafeInteger(n))throw Error('value overflow');return n}
function valid(R,x,y){return R.every(([v,st])=>st?value(v,x,y)>0:value(v,x,y)>=0)}
function sample1(C,lo=null,hi=null){let z=[...new Map(C.filter(x=>(!lo||cmp(x,lo)>0)&&(!hi||cmp(x,hi)<0)).map(x=>[x.join(','),x])).values()].sort(cmp),out=z.slice();for(let i=0;i<=z.length;i++){let a=z[i-1]??lo,b=z[i]??hi;let x=a&&b?F(a[0]*b[1]+b[0]*a[1],2*a[1]*b[1]):a?F(a[0]+a[1],a[1]):b?F(b[0]-b[1],b[1]):[0,1];out.push(x)}return out}
function bounds1(R){let lo=null,hi=null;for(let [[a,b,c],st]of R){if(b!==0)throw Error('bounds1 unexpected b');if(a===0){if(c<0||c===0&&st)return false;continue}let x=F(-c,a);if(a>0){if(!lo||cmp(x,lo)>0)lo=x}else if(!hi||cmp(x,hi)<0)hi=x}return lo&&hi&&cmp(lo,hi)>=0?false:{lo,hi}}
function boundsX(R){let P=R.filter(([[a,b]])=>b>0),N=R.filter(([[a,b]])=>b<0),Z=R.filter(([[a,b]])=>b===0);for(let [[a,b,c],st]of P)for(let [[u,v,w],su]of N)Z.push([[a*(-v)+u*b,0,c*(-v)+w*b],st||su]);return bounds1(Z)}
function boundsY(R,x){let lo=null,hi=null;for(let [[a,b,c],st]of R){let n=a*x[0]+c*x[1];if(b===0){if(n<0||n===0&&st)return false;continue}let q=F(-n,b*x[1]);if(b>0){if(!lo||cmp(q,lo)>0)lo=q}else if(!hi||cmp(q,hi)<0)hi=q}return lo&&hi&&cmp(lo,hi)>=0?false:{lo,hi}}
function cs(z,x,y,row,Apat,Bpat){let u=row.u.map(BigInt),h=row.h,a=u[0]*u[1],R=P[h[0]+h[1]-1];let groups=new Map;for(let f of z.forms){let v=value(f.v,x,y);if(!groups.has(v))groups.set(v,[]);groups.get(v).push(...f.p)}let keys=[...groups.keys()].sort((a,b)=>a-b),A=Array(z.A.length).fill(null),B=Array(z.B.length).fill(null);A[0]=u[0];B[0]=u[1];for(let v of keys){if(v===0)continue;if(v<0)return false;let C=0n,ai=-1,bi=-1;for(let [i,j] of groups.get(v)){if(i&&j){if(A[i]===null||B[j]===null)throw Error('unknown prior');C+=A[i]*B[j]}else if(i)ai=i;else bi=j}let q=r2(a,u,h,R-3n*C,0n);if(!q)return false;if((ai<0)!==(q[0]===0n)||(bi<0)!==(q[1]===0n))return false;if(ai>=0)A[ai]=q[0];if(bi>=0)B[bi]=q[1]}
if(A.at(-1)!==P[h[0]-1]||B.at(-1)!==P[h[1]-1])return false;for(let i=0;i<2;i++){let T=i?B:A,pat=i?Bpat:Apat;let ex=[row.u[i],row.w[i],row.q[i],row.w[i],row.gap[i],P[h[i]-1]].map(BigInt);for(let j=0;j<6;j++)if(pat.slots[j]>=0&&T[pat.slots[j]]!==ex[j])return false;if(pat.slots[4]<0&&ex[4]!==0n)throw Error('missing')}return {A:A.map(String),B:B.map(String),positions:keys.length}}
function process(s,row){let z=sym(s),tested=0,ok=[];function check(x,y){if(!valid(z.R,x,y))return;tested++;let r=cs(z,x,y,row,s.A,s.B);if(r)ok.push({x,y,r})}
if(z.dim===0){check([0,1],[0,1]);return {tested,ok}}let lines=new Map;for(let i=0;i<z.forms.length;i++)for(let j=0;j<i;j++){let v=normN(z.forms[i].v.map((x,k)=>x-z.forms[j].v[k]));if(v[0]||v[1])lines.set(v.join(','),v)}if(z.dim===1){let b=bounds1(z.R);if(!b)return {tested,ok};let C=[...lines.values()].filter(v=>v[0]).map(v=>F(-v[2],v[0]));for(let x of sample1(C,b.lo,b.hi))check(x,[0,1]);return {tested,ok}}
let bx=boundsX(z.R);if(!bx)return {tested,ok};let ls=[...lines.values()];for(let [v]of z.R)if(v[0]||v[1])ls.push(normN(v));ls=[...new Map(ls.map(v=>[v.join(','),v])).values()];let cuts=[];for(let i=0;i<ls.length;i++){let [a,b,c]=ls[i];if(!b&&a)cuts.push(F(-c,a));for(let j=0;j<i;j++){let [u,v,w]=ls[j],det=a*v-b*u;if(det)cuts.push(F(b*w-c*v,det))}}let xs=sample1(cuts,bx.lo,bx.hi);for(let x of xs){let by=boundsY(z.R,x);if(!by)continue;let ys=sample1(ls.filter(v=>v[1]).map(([a,b,c])=>F(-a*x[0]-c*x[1],b*x[1])),by.lo,by.hi);for(let y of ys)check(x,y)}return {tested,ok}}
let out=[];for(let item of sys){let row=nine.find(x=>x.u.join(',')===item.u.join(','));let count=0,ok=[];for(let s of item.sys){let r=process(s,row);count+=r.tested;if(r.ok.length)ok.push({s,ok:r.ok})}out.push({u:item.u,tested:count,passing:ok.length,ok})}return out})();
const report={geometry:{shared:[sharedAssignments.samples.length,sharedGeometry.counts,sharedGeometry.patterns.length],all:[allAssignments.samples.length,allGeometry.counts,allGeometry.patterns.length],missing:[missingAssignments.samples.length,missingGeometry.counts,missingGeometry.patterns.length]},rows:nine.map((v,i)=>({u:v.u,h:v.h,individual:deduplicated[i].sides.map(s=>s.unique.length),pairCounts:linear[i].counts,systems:systems[i].counts,tested:exact[i].tested,passing:exact[i].passing}))};
if(report.rows.some(r=>r.passing!==0))throw Error('unexpected admissible coefficient profile');

console.log(JSON.stringify(report,null,2));
