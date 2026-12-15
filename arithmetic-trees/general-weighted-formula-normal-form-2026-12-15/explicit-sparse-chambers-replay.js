function replay(){
 const assert=(x,m)=>{if(!x)throw Error(m)},pow=(a,b)=>BigInt(a)**BigInt(b);
 const ds=n=>{let a=[];for(let j=0;n;n/=3n,j++){let d=Number(n%3n);if(d)a.push([j,d]);}return a};
 const cap=(u,v,w,H)=>{let L=2*u+5*v+6*w,n=pow(2,u)*pow(5,v)*pow(7,w),k=3*L-H;return k<=0||pow(3,k)<=n**9n};
 const widths={},count={},T=[];
 for(let u=0;u<=18;u++)for(let v=0;v<=3;v++)for(let w=0;w<=2;w++){
  let L=2*u+5*v+6*w,A=pow(2,u)*pow(5,v)*pow(7,w);
  if(cap(u,v,w,6))T.push({type:"constant",cs:[A],cost:L});
  for(let i=0;i<=u;i++)for(let j=0;j<=v;j++)for(let k=0;k<=w;k++){
   let a=pow(2,i)*pow(5,j)*pow(7,k);
   for(let c of [1,2])if(cap(u,v,w,c===1?4:2))T.push({type:"one+"+c,cs:[a*BigInt(c),A],cost:L+c});
   if(!cap(u,v,w,2))continue;
   for(let x=0;x<=u-i;x++)for(let y=0;y<=v-j;y++)for(let z=0;z<=w-k;z++){
    let b=pow(2,x)*pow(5,y)*pow(7,z),d=A/(a*b);
    T.push({type:"nested",cs:[a,a*b,A],cost:L+2});T.push({type:"product",cs:[a,a*b,a*d,A],cost:L+2});
   }
  }
 }
 let W=0,example;
 for(let t of T){count[t.type]=(count[t.type]??0)+1;let digits=t.cs.map(ds),S=digits.flat().reduce((s,[j,d])=>s+d,0),J=(S-4)/2;if(J<0||!Number.isInteger(J))continue;let width=Math.max(...digits.map(a=>a.at(-1)[0]-a[0][0]+J));widths[t.type]=Math.max(widths[t.type]??0,width);if(width>W){W=width;example={type:t.type,cs:t.cs.map(String),S,J}}}
 assert(W===15,"width");assert(!cap(19,0,0,6)&&!cap(0,4,0,6)&&!cap(0,0,3,6),"atom cap");
 let N=10000,C=Array(N+1).fill(Infinity);C[1]=1;
 for(let n=2;n<=N;n++){for(let x=1;x<=Math.floor(n/2);x++)C[n]=Math.min(C[n],C[x]+C[n-x]);for(let x=2;x*x<=n;x++)if(n%x===0)C[n]=Math.min(C[n],C[x]+C[n/x]);}
 let three=0,four=0,rect=0,hist={},nonrectSavings=[];
 for(let n=1;n<=N;n++){let d=ds(BigInt(n));if(d.some(a=>a[1]!==1))continue;let m=d.length,t=d.at(-1)[0],p=d.map(a=>a[0]);if(m===3){assert(C[n]===3*t+2,"three");three++}if(m===4){four++;let r=p[0]+p[3]===p[1]+p[2];if(r){rect++;assert(C[n]===3*t+2,"rect");}else if(C[n]<3*t+3)nonrectSavings.push({n,p,c:C[n]-3*t});hist[C[n]-3*t]=(hist[C[n]-3*t]??0)+1;}}
 return {count,widths,W,example,three,four,rect,hist,nonrectSavings};
}
console.log(replay());
