'use strict';

const q=37,n=9,m=x=>(x%q+q)%q;
const inv=x=>Array.from({length:q-1},(_,i)=>i+1).find(y=>m(x*y)===1);
const xs=inv(3*n),ys=inv(n),zs=inv(-n);
function clean(S){
 const T=new Set(S);
 for(const a of S)for(const b of S)for(const c of S){
  if(a===b&&b===c)continue;
  const x=m(xs*n*(a+b+c)),y=m(ys*((-n-1)*a-n*b+(3*n+1)*c)),z=m(zs*((n+1)*a+(-3*n-1)*b+n*c));
  if(T.has(x)&&T.has(y)&&T.has(z))return false;
 }return true;
}
const counts={},first={},failed={};
function dfs(S,j){
 const k=S.length;counts[k]=(counts[k]??0)+1;if(!first[k])first[k]=S;
 for(let i=j;i<q;i++){const T=[...S,i];if(clean(T))dfs(T,i+1);else failed[k+1]=(failed[k+1]??0)+1;}
}
dfs([0,1],2);
const pairs=new Map();
for(let bits=1;bits<63;bits++){
 const [a,b,c,x,y,z]=Array.from({length:6},(_,i)=>bits>>i&1);
 const vals=[m(3*n*x-n*(a+b+c)),m(n*y-((-n-1)*a-n*b+(3*n+1)*c)),m(-n*z-((n+1)*a+(-3*n-1)*b+n*c))];
 if(vals.every(x=>x===0))throw Error('dirty pair');
 const l=inv(vals.find(x=>x!==0)),key=vals.map(x=>m(x*l)).join(',');
 pairs.set(key,(pairs.get(key)??0)+1);
}


const check=(q,msg='check')=>{if(!q)throw Error(msg);};
check(clean([0,1]));
check(Math.max(...Object.values(Object.fromEntries(pairs)))===6 && pairs.get('1,36,1')===6);
check([...pairs.values()].reduce((a,b)=>a+b,0)===62);
check(counts[7]===126 && counts[8]===undefined);
const all=[];
for(let n=2;n<=7;n++)for(let j=1;j<n;j++){
 const den=chooseD(n,j);
 const numA=n*(n-1), denA=12*den, numB=n*j, denB=den;
 all.push({n,j,den,numA,denA,numB,denB});
}
function chooseD(n,j){
 const T=j*(2*n-j-1)/2;
 check(T===Math.min(...Array.from({length:n+1},(_,d)=>d*j+(n-d)*(n-d-1)/2)));
 return T;
}
const active=[6,5,4,3,2,1].map(j=>all.find(x=>x.n===7&&x.j===j));
const knots=[[0,1],[1,30],[1,10],[1,4],[2,3],[5,2]];
function cmp(a,b,[u,v]){
 const L=(a.numA*a.denB*v+a.numB*a.denA*u)*b.denA*b.denB;
 const R=(b.numA*b.denB*v+b.numB*b.denA*u)*a.denA*a.denB;return L-R;
}
let inequalities=0;
for(let i=0;i<active.length;i++){
 if(i>0)check(cmp(active[i-1],active[i],knots[i])===0);
 for(const L of all)for(const t of knots.slice(i,i+2)){check(cmp(active[i],L,t)<=0);inequalities++;}
}
for(const L of all){check(active.at(-1).numB*L.denB<=L.numB*active.at(-1).denB);inequalities++;}
console.log(JSON.stringify({counts,first,failed,pairPatterns:[...pairs].sort((a,b)=>b[1]-a[1]),knots,active,inequalities},null,2));
