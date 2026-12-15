"use strict";
const assert=require("node:assert/strict");
const q=37,n=9, old=[0,9,0,2,9,2];
const gcd=(a,b)=>b?gcd(b,a%b):a;
const fraction=(a,b)=>{if(!b)return "infinity";const g=gcd(a,b);return (a/g)+"/"+(b/g);};
const pop=x=>{let n=0;while(x){x&=x-1;n++;}return n;};
function candidates(k){
 const out=[];
 function rec(s,lo){if(s.length===k){out.push(s);return}for(let a=lo;a<=Math.floor((q-1)/3);a++){const t=[...s,a];if(t.every(x=>t.every(y=>t.every(z=>(x===y&&y===z)||(x+y+z)%3||!t.includes((x+y+z)/3)))))rec(t,a+1);}}
 rec([],0);
 return out.filter(a=>a[0]===0);
}
function hist(S){
 const m=x=>(x%q+q)%q, H=Array.from({length:S.length+1},()=>new Uint16Array(q**3));
 for(const a of S)for(const b of S)for(const c of S){
  const u=n*(a+b+c),v=(-n-1)*a-n*b+(3*n+1)*c,w=(n+1)*a+(-3*n-1)*b+n*c;
  for(const x of S)for(const y of S)for(const z of S){
   const j=(m(3*n*x-u)*q+m(n*y-v))*q+m(-n*z-w), s=new Set([a,b,c,x,y,z]).size;
   H[s][j]++;
  }
 }
 assert.equal(H[1][0],S.length);
 for(let sz=2;sz<H.length;sz++)assert.equal(H[sz][0],0);
 return H;
}
let coverStates=0;
function cover(m,k,w){
 if(m<k)return 0;
 const T=Array.from({length:1<<m},(_,i)=>i).filter(v=>pop(v)===k);
 const M=(1<<T.length)-1;
 let D=Array(M+1).fill(1e6);D[0]=0;
 for(let f=1;f<(1<<m);f++)if(pop(f)>=2&&pop(f)<=k){
  const z=T.reduce((h,v,i)=>h|((v&f)===f?1<<i:0),0);
  const E=D.slice();
  for(let a=0;a<=M;a++){E[a|z]=Math.min(E[a|z],D[a]+w[pop(f)]);coverStates++;}
  D=E;
 }
 return D[M];
}
const H5=candidates(5).map(hist),H4=hist([0,1,6,7]),spec=[
 {m:4,k:2,w:[0,3,1,0,0,0],need:6},
 {m:4,k:3,w:[0,3,2,1,0,0],need:4},
 {m:5,k:2,w:[0,4,1,0,0,0],need:10},
 {m:5,k:3,w:[0,4,2,1,0,0],need:8},
 {m:5,k:4,w:[0,3,2,2,1,0],need:4},
];

const exact={
  "2": {
    "scale": 30,
    "q": [
      60,
      7
    ],
    "threshold": "7/2",
    "primal": [
      4,
      1,
      0,
      2,
      0,
      0,
      0
    ],
    "dual": [
      [
        13033,
        1
      ],
      [
        15625,
        2
      ],
      [
        22697,
        4
      ]
    ],
    "boxWeights": [
      4,
      1,
      0,
      2,
      0,
      0,
      0
    ]
  },
  "3": {
    "scale": 8,
    "q": [
      385,
      51
    ],
    "threshold": "408/385",
    "primal": [
      59,
      42,
      59,
      52,
      42,
      52,
      0
    ],
    "dual": [
      [
        13366,
        39
      ],
      [
        16032,
        31
      ],
      [
        22697,
        32
      ],
      [
        29362,
        32
      ],
      [
        36027,
        31
      ],
      [
        38693,
        39
      ]
    ],
    "boxWeights": [
      59,
      42,
      59,
      52,
      42,
      52,
      0
    ]
  },
  "4": {
    "scale": 4,
    "q": [
      13232,
      1101
    ],
    "threshold": "1101/3308",
    "primal": [
      120,
      136,
      120,
      112,
      136,
      112,
      365
    ],
    "dual": [
      [
        9367,
        22132
      ],
      [
        16032,
        2461
      ],
      [
        24030,
        16432
      ],
      [
        28029,
        13744
      ],
      [
        36027,
        5821
      ],
      [
        38693,
        6888
      ],
      [
        42692,
        22804
      ]
    ],
    "boxWeights": [
      30,
      34,
      30,
      28,
      34,
      28,
      365
    ]
  }
};
const robust=[
  {
    "t": [
      0,
      1
    ],
    "q": [
      13232,
      1101
    ],
    "primal": [
      120,
      136,
      120,
      112,
      136,
      112,
      365
    ],
    "dual": [
      [
        9367,
        22132
      ],
      [
        16032,
        2461
      ],
      [
        24030,
        16432
      ],
      [
        28029,
        13744
      ],
      [
        36027,
        5821
      ],
      [
        38693,
        6888
      ],
      [
        42692,
        22804
      ]
    ]
  },
  {
    "t": [
      56,
      79
    ],
    "q": [
      1808,
      79
    ],
    "primal": [
      0,
      28,
      0,
      16,
      28,
      16,
      5
    ],
    "dual": [
      [
        9367,
        44
      ],
      [
        16032,
        3
      ],
      [
        24030,
        32
      ],
      [
        28029,
        32
      ],
      [
        36027,
        3
      ],
      [
        42692,
        44
      ]
    ]
  },
  {
    "t": [
      17,
      19
    ],
    "q": [
      488,
      19
    ],
    "primal": [
      0,
      13,
      0,
      6,
      13,
      6,
      0
    ],
    "dual": [
      [
        9367,
        11
      ],
      [
        24030,
        8
      ],
      [
        28029,
        8
      ],
      [
        42692,
        11
      ]
    ]
  }
];
const sum=a=>a.reduce((x,y)=>x+BigInt(y),0n);
const dot=(a,b)=>a.reduce((s,x,i)=>s+BigInt(x)*BigInt(b[i]),0n);
let syndromeChecks=0,dualRows=0;const result={};
function game(k){
 const f4=spec.find(x=>x.m===4&&x.k===k)??{m:4,k:4,w:[0,1,1,1,1,0],need:1};
 const f5=spec.find(x=>x.m===5&&x.k===k);
 for(const {_m,m,need,w} of [f4,f5])for(let d=0;d<=m;d++)assert.ok(d*w[1]+cover(m-d,k,w)>=need);
 const f=[...H5.map(h=>[h,f5]),[H4,f4]],L=f4.need*f5.need/gcd(f4.need,f5.need);
 const A=Array.from({length:q**3},(_,j)=>f.map(([h,d])=>h.reduce((s,z,sz)=>s+(sz>=2?d.w[sz]*z[j]:0),0)*L/d.need));
 const D=f.map(([h,d])=>d.m*d.w[1]*L/d.need);
 return {L,A,D};
}
function check(G,t,r,choice=r.primal){
 const [a,b]=t,[n,d]=r.q,N=BigInt(n),Q=BigInt(d),P=sum(choice),Z=sum(r.dual.map(x=>x[1])),{L,A,D}=G;
 assert.ok(P>0n&&Z>0n&&choice.every(x=>x>=0)&&r.dual.every(([j,x])=>j>0&&j<A.length&&x>=0));
 for(let j=1;j<A.length;j++){
  const val=BigInt(b)*dot(choice,A[j])+BigInt(a)*dot(choice,D);
  assert.ok(val*Q<=N*BigInt(b)*P);syndromeChecks++;
 }
 for(let i=0;i<D.length;i++){
  const val=r.dual.reduce((c,[j,x])=>c+BigInt(x)*BigInt(b*A[j][i]+a*D[i]),0n);
  assert.ok(val*Q>=N*BigInt(b)*Z);dualRows++;
 }
}
const G4=game(4);
for(const k of [2,3,4]){
 const G=k===4?G4:game(k),g=exact[k];
 assert.equal(g.scale,G.L);
 check(G,[0,1],g);
 const m=Math.min(...G.D);
 if(k<4)assert.equal(dot(g.primal,G.D),sum(g.primal)*BigInt(m));
 result[k]={exactSupportThreshold:g.threshold,normalizedDiagFloor:m,scale:G.L};
}
for(const a of robust)check(G4,a.t,a);
const choices=[exact[4].primal,robust[1].primal,robust[2].primal];
// Each outer strategy pays the exact game value on both adjacent endpoints.
check(G4,robust[1].t,robust[1],choices[0]);
check(G4,robust[2].t,robust[2],choices[1]);
assert.equal(dot(choices[2],G4.D),15n*sum(choices[2]));
const affine=[];
for(const P of choices){
 let mx=0n;for(let j=1;j<G4.A.length;j++){const w=dot(P,G4.A[j]);if(w>mx)mx=w;}
 affine.push([fraction(Number(mx),Number(sum(P))),fraction(Number(dot(P,G4.D)),Number(sum(P)))]);
}
assert.deepEqual(affine,[["13232/1101","16880/1101"],["1136/93","1400/93"],["233/19","15/1"]]);
console.log(JSON.stringify({result,affine,breakpoints:robust.slice(1).map(x=>fraction(...x.t)),syndromeChecks,dualRows,coverStates},null,2));
