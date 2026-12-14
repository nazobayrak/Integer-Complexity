const M=45,C=[0,1];for(let n=2;n<=M;n++){let v=n;for(let a=1;2*a<=n;a++)v=Math.min(v,C[a]+C[n-a]);for(let a=2;a*a<=n;a++)if(n%a===0)v=Math.min(v,C[a]+C[n/a]);C[n]=v}
const atoms=Array.from({length:M-1},(_,i)=>i+2).filter(n=>n!==3&&!Array.from({length:Math.floor(Math.sqrt(n))-1},(_,i)=>i+2).some(d=>n%d===0&&C[d]+C[n/d]===C[n]));
const S=10000, P=(b,e)=>BigInt(b)**BigInt(e);
// certify the floor weights exactly. b = numerator/denominator of factor in defect = log_3 b.
function weight(c,p,q){const R=P(3,c*S)*P(q,3*S),D=P(p,3*S);let w=Math.floor(S*(c-3*Math.log(p/q)/Math.log(3)));while(P(3,w)*D>R)w--;while(P(3,w+1)*D<=R)w++;return w}
const w=atoms.map(p=>weight(C[p],p,1)), W=weight(1,M+1,M);
function cap(e,margin=100){const E=e*S+margin;let B=0, n=0;function rec(i,x,b){if(i===atoms.length){const a=Math.floor(b/W);const sum=Array.from(x.toString(3),Number).reduce((a,b)=>a+b,0);B=Math.max(B,sum*2**a); n++;return}for(let y=x,cur=b;cur>=0;y*=BigInt(atoms[i]),cur-=w[i])rec(i+1,y,cur)}rec(0,1n,E);return [e,B,n]}
const t=[cap(0,1000),cap(1)];for(let e=2;e<=10;e++)t.push(cap(e)); const want=[1,8,16,32,80,160,320,640,1280,2560,5120];if(t.some(([e,B])=>B!==want[e]))throw Error('unexpected cap');if(3n*728n**300n<=729n**300n||3n*80n**30n<=81n**30n)throw Error('ratio');
const rows=[];
for(let j=0;j<=12;j++){
 const L=2**j,e=j-2;
 // Minimum endpoint: exact ratios and independent witness.
 const T=3n**BigInt(L);
 let witness=2n,cost=2;
 for(let i=0;i<j;i++){witness*=1n+3n**BigInt(2**i);cost+=1+3*2**i;}
 if(witness!==T-1n||cost!==3*L+j-1)throw Error('witness');
 if(j<2){
  if((T-1n)**3n<=3n**BigInt(3*L+e))throw Error('growth threshold');
 }else if(t[e][1]>=2*L)throw Error('digit threshold');
 const k=Math.max(200,L),d=3n**BigInt(k-L),N=3n**BigInt(k)-d;
 if(witness*d!==N||[...N.toString(3)].reduce((s,x)=>s+Number(x),0)!==2*L)throw Error('endpoint or digit floor');
 rows.push({j,L,k,excluded:3*k+j-2,witness:cost+3*(k-L)});
}
console.log(JSON.stringify({caps:t,rows},null,2));
