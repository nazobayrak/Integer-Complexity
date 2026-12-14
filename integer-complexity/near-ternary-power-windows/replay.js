
"use strict";
const C=[0,1];for(let n=2;n<=45;n++){let v=n;for(let x=1;2*x<=n;x++)v=Math.min(v,C[x]+C[n-x]);for(let x=2;x*x<=n;x++)if(n%x===0)v=Math.min(v,C[x]+C[n/x]);C.push(v);}
const P=(p,e)=>BigInt(p)**BigInt(e), s3=n=>{let s=0;while(n){s+=Number(n%3n);n/=3n;}return s;};
function cap(A,q){const d=[1];for(let j=1;j<=A;j++){let v=0;for(let m=2;m<=j;m++)v=Math.max(v,(2**(m-1)+1)*d[j-m]);d.push(v);}
 let v=0;for(let j=0;j<=Math.min(A,q);j++)v=Math.max(v,(2**j)*d[A-j]);return v;}
const result=[];
for(const M of [7,16,45]){
 const atoms=[];
 for(let n=2;n<=M;n++){let product=false;for(let d=2;d*d<=n;d++)if(n%d===0&&C[d]+C[n/d]===C[n])product=true;
 if(!product&&n!==3)atoms.push(n);}
 if(atoms.some(p=>{for(let d=2;d*d<=p;d++)if(p%d===0)return true;return false;}))throw Error("not prime");
 const pow3=[], pm=new Map();const p3=e=>pow3[e]??(pow3[e]=P(3,e));
 const digitMax=(j,x)=>{const key=j.join(",");if(pm.has(key))return pm.get(key); let m=s3(x);
 for(let i=0;i<j.length;i++)if(j[i]){j[i]--;m=Math.max(m,digitMax(j,x/BigInt(atoms[i])));j[i]++;}
 pm.set(key,m);return m;};
 for(let e=2;e<=6;e++){
 const lhs=p3(100*e+1),q=Array.from({length:2*e+1},(_,a)=>[P(M+1,300*a),P(M,300*a)]);
 const seek=[0,0,0,0];let states=0;
 const counts=atoms.map(()=>0);
 function visit(i,c,x,x300){
 if(i===atoms.length){
  const m=digitMax(counts,x);
  for(let a=0;a<q.length;a++){
   if(lhs*x300*q[a][0]<p3(100*(c+a))*q[a][1])break;
   states++;
   seek[0]=Math.max(seek[0],m*2**a);
   for(let v=0;v<=2;v++)seek[v+1]=Math.max(seek[v+1],m*cap(a,counts[0]+v));
  }
  return;
 }
 const p=BigInt(atoms[i]),p300=p**300n,d=C[atoms[i]];
 for(let j=0;;j++,c+=d,x*=p,x300*=p300){
  if(lhs*x300<p3(100*c))break;
  counts[i]=j;visit(i+1,c,x,x300);
 }
 counts[i]=0;
 }
 visit(0,0,1n,1n); result.push({M,atoms,e,states,ceilings:seek});
 }
}

const d3=n=>Array.from(n.toString(3),Number).reduce((a,b)=>a+b,0);
if(3n*728n**300n<=729n**300n)throw Error("uniform near-power defect");
if((3n**16n-2n**16n)**300n<=3n**4799n||2n**11n>=3n**7n)throw Error("gap thresholds");
const s=[0];for(let k=1;k<=2300;k++)s[k]=d3(3n**BigInt(k)-2n**BigInt(k));
const gap=result.map(({M,e,ceilings:[B]})=>{
 const analytic=Math.max(16,Math.floor(11*(B+2)/8)+1);
 if(analytic>s.length)throw Error("finite bound smaller than needed");
 let first=analytic;for(let k=analytic-1;k>=16&&s[k]>B;k--)first=k;
 let excluded=0;for(let k=16;k<=500;k++)excluded+=Number(s[k]>B);
 return {M,e,B,analytic,first,excludedAt16To500:excluded,windowL:Math.max(6,Math.floor(B/2)+1)};
 });
const all={caps:result,gap,s200:s[200]};
console.log(JSON.stringify(all));
