'use strict';
const gcd=(a,b)=>{a=Math.abs(a);b=Math.abs(b);while(b)[a,b]=[b,a%b];return a},assert=(x,m)=>{if(!x)throw Error(m)};
const mod=(a,M)=>((a%M)+M)%M;
function inv(a,M){let b=M,x=1,y=0;while(b){let q=Math.floor(a/b);[a,b]=[b,a%b];[x,y]=[y,x-q*y]}assert(a===1,'unit inverse');return mod(x,M)}
function choose(n,k){let a=1;for(let i=1;i<=k;i++)a=a*(n-i+1)/i;return Math.round(a)}
function rows(J){let M=J+1,R=new Map;for(let a=-M;a<=M;a++)for(let b=-M;b<=M;b++)for(let c=-M;c<=M;c++){
 if(Math.max(0,a)+Math.max(0,b)+Math.max(0,c)>M||Math.max(0,-a)+Math.max(0,-b)+Math.max(0,-c)>M)continue;
 let v=[a,b,c],g=v.reduce(gcd,0);if(!g)continue;let t=[a+b+c,b+c,c];if(!t.some(x=>x>0)||!t.some(x=>x<0))continue;v=v.map(x=>x/g*Math.sign(v.find(x=>x)));R.set(v.join(','),v)
 }return [...R.values()]}
function oneRow(r,J){let p=r.findIndex(x=>x),V=[];for(let i=0;i<3;i++){let w=[0,0,0];w[i]=1;V.push(w.map((x,j)=>r[p]*x-w[p]*r[j]))}let bound=(J+1)*Math.max(...V.flat().map(Math.abs)),B=2*bound+1;return V.map(w=>w.reduce((z,x)=>z*B+x,0))}
function words(J,u){let M=3**(J+1),factor=mod(-3*inv(u,M),M),pow=1,W=[];
 for(let j=0;j<=J;j++){for(let l=0;l<=j;l++)for(let m=0;m<=j-l;m++){let n=j-l-m,c=mod(pow*choose(j,l)*choose(j-l,m),M);if(c)W.push({l,m,n,c})}pow=mod(pow*factor,M)}
 return W;
}
let all=[],seed=40131,rnd=n=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return(seed>>>8)%n};
for(let J of [3,6,9]){
 let R=rows(J),set=new Map,st={J,rows:R.length,pairs:R.length*(R.length-1)/2,numeric:0,genericTests:0,lineTests:0,numericTests:0,supportReject:0,valuationReject:0,topResidueReject:0,prefixReject:0,fullReject:0,valid:0,replace44:0,highValid:0,maxWidth:0,coverageChecks:0,rank0Controls:0,rank1Controls:0,rank2Controls:0},valid=[];
 for(let i=0;i<R.length;i++)for(let j=i+1;j<R.length;j++){
  let [a,b,c]=R[i],[d,e,f]=R[j],w=[b*f-c*e,c*d-a*f,a*e-b*d];if(w[0]<0)w=w.map(x=>-x);if(!(w[0]>0&&w[0]<w[1]&&w[1]<w[2]))continue;
  let g=w.reduce(gcd,0);w=w.map(x=>x/g);set.set(w.join(','),w);
 }
 st.numeric=set.size;
 // Independent equality-pattern coverage on weights outside the cofactor range too.
 for(let z=0;z<900;z++){let w=z<300?[1+rnd(12),1+rnd(12),1+rnd(12)]:[1+rnd(2000),1+rnd(2000),1+rnd(2000)];w.sort((a,b)=>a-b);if(w[0]===w[1]||w[1]===w[2])continue;let g=w.reduce(gcd,0);w=w.map(x=>x/g);let rr=R.filter(r=>r.reduce((s,x,i)=>s+x*w[i],0)===0),code;
 if(rr.length===0){let B=2*(J+1)+1;code=[1,B,B*B];st.rank0Controls++;}else if(rr.length===1){code=oneRow(rr[0],J);st.rank1Controls++;}else{assert(set.has(w.join(',')),'rank-two cofactor coverage');code=w;st.rank2Controls++;}
 let M1=new Map,M2=new Map;for(let a=0;a<=J+1;a++)for(let b=0;b<=J+1-a;b++)for(let c=0;c<=J+1-a-b;c++){let v=[a,b,c],x=v.reduce((s,k,i)=>s+k*w[i],0),y=v.reduce((s,k,i)=>s+k*code[i],0);assert(!M1.has(x)||M1.get(x)===y,'actual-to-form');assert(!M2.has(y)||M2.get(y)===x,'form-to-actual');M1.set(x,y);M2.set(y,x);}st.coverageChecks++;
 }
 const test=(w,u,W,kind,desc)=>{
   st[kind+'Tests']++;let M=3**(J+1),K=3**J,F=new Map;
   for(let {l,m,n,c} of W){let k=l*w[0]+m*w[1]+n*w[2];F.set(k,mod((F.get(k)||0)+c,M))}
   let L=[...F].filter(([k,c])=>c!==0);if(L.length>24){st.supportReject++;return}
   let D=[];for(let [k,c] of L){let a=c,v=0;while(a%3===0){a/=3;v++;}if(v>J){st.valuationReject++;return}D.push({k,c,a,v});}
   let top=F.get(J*w[2]);if(!top||top%K!==0){st.topResidueReject++;return}
   let v0=inv(top/K,3),vs=[v0];
   // At first-prefix precision, test every residue cap; then lift to full J digits.
   for(let m=1;m<=J;m++){
    if(m>1)vs=vs.flatMap(v=>[v,v+3**(m-1),v+2*3**(m-1)]);
    vs=vs.filter(v=>D.every(({a,v:b})=>mod(v*a,3**Math.min(m,J+1-b))<=3**(J-b)));
    st.maxWidth=Math.max(st.maxWidth,vs.length);if(!vs.length){st.prefixReject++;return}
   }
   for(let v of vs){
    let G=new Map(D.map(({k,c})=>[k,mod(c*v,M)]));let H=new Map;
    for(let [x,c] of [[0,u],[w[0],3],[w[1],3],[w[2],3]])for(let [y,b] of G)H.set(x+y,(H.get(x+y)||0)+c*b);
    if(H.get(0)!==u*v||[...H].some(([k,c])=>k!==0&&c!==M)){st.fullReject++;continue}
    st.valid++;let N=H.size;if(N<=44)st.replace44++;else st.highValid++;
    valid.push({kind,desc,u,v,N,support:G.size});
   }
 };
 for(let u of [1,2]){
  let W=words(J,u),B=2*(J+1)+1;test([1,B,B*B],u,W,'generic',null);
  for(let r of R)test(oneRow(r,J),u,W,'line',r);
  for(let w of set.values())test(w,u,W,'numeric',w);
 }
 all.push({st,valid});
}
if(typeof module!=='undefined')console.log(JSON.stringify(all));
