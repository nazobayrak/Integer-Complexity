
function check(reg){
 const A=(x,m='assert')=>{if(!x)throw Error(m);};
 const {K0,L,classes}=reg,Q=3n**BigInt(K0);
 const rays=[
  [[2,3],[3,4],[8,9],[1,1]],
  [[3,4],[8,9],[1,1],[4,3]],
  [[4,3],[3,2],[16,9],[2,1]],
 ];
 const g=(a,b)=>b?g(b,a%b):a;
 const rat=(a,b)=>{const d=g(a,b);return [String(a/d),String(b/d)].join('/');};
 const pow=r=>3n**BigInt(r);
 const exact=[];
 for(const I of classes)for(const [p,q] of rays[I.s]){
  // All chosen targets have denominators dividing a power of 3 except the quarters:
  // carry inequalities in denominator q, rather than rounding the target.
  const P=BigInt(p),D=BigInt(q),Qp=P*Q;
  const above=[],below=[];
  function candidates(w,c=0n){
   if(D*(w+c)>Qp)above.push([w,c]);
   if(D*(w+c)<Qp){A(!c,'moving predecessor');below.push(w);}
  }
  for(const x of I.finiteMonomials)candidates(BigInt(x));
  for(const [w,f,a] of I.terms){
   const W=BigInt(w),F=BigInt(f),top=K0-L;
   if(D*W>=Qp){candidates(W,F*pow(a));continue;}
   const delta=Qp-D*W;
   A(D*F*pow(a)<=delta,'low endpoint may change');
   let lp=null,up=null;
   for(let r=a;r<=top;r++){
    const d=D*F*pow(r);
    if(d<delta)lp=r;
    if(d>delta&&up===null)up=r;
   }
   // If no predecessor witnessed at K0, a new r smaller than a could emerge a later K.
   // Require that predecessor at reference scale is already inside the lower endpoint,
   // unless no r at all can ever be less (which does not occur for these rays).
   A(lp!==null,'missing stable predecessor');
   candidates(W+F*pow(lp));
   if(up!==null)candidates(W+F*pow(up));
  }
  const prev=below.length?below.reduce((a,b)=>a>b?a:b):null;
  let next=null;
  if(above.length){
   above.sort((a,b)=>a[0]===b[0]?(a[1]<b[1]?-1:a[1]>b[1]?1:0):(a[0]<b[0]?-1:1));
   next=above[0];
   for(const n of above)A(next[0]+next[1]<=n[0]+n[1],'later crossing');
  }
  const threshold=8n*[3n,4n,6n][I.s]*Q/3n;
  if(prev!==null)A(15n*prev>threshold,'outside exact band');
  let checks=0;
  for(let K=K0;K<=K0+25;K++){
   const d=pow(K-K0), ref=d*Qp;
   let l=null,r=null;
   function test(n){if(D*n<ref&&(l===null||n>l))l=n;if(D*n>ref&&(r===null||n<r))r=n;}
   for(const m of I.finiteMonomials)test(BigInt(m)*d);
   for(const [w,f,a] of I.terms)for(let j=a;j<=K-L;j++)test(BigInt(w)*d+BigInt(f)*pow(j));
   A((prev===null?null:prev*d)===l,'predecessor mismatch');
   A((next===null?null:next[0]*d+next[1])===r,'successor mismatch');
   checks++;
  }
  exact.push({s:I.s,ray:rat(P,D),prev:prev===null?null:rat(prev,Q),next:next===null?null:[rat(next[0],Q),String(next[1])],checks});
 }
 return exact;
}

console.log(JSON.stringify(check(require('../exact-eight-fifteenths-shell/results.json')),null,2));
