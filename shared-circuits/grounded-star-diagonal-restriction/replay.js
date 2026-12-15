// node replay.js; exact integer evaluations in the tested range.
const got=(function replay(){
function gcd(a,b){while(b)[a,b]=[b,a%b];return Math.abs(a);}
function sphere(q,n,d,m){
 const base=3*m, buckets=new Map();
 function walk(j,v,p,w){if(j===d){if(3*v<q){const a=buckets.get(w)??[];a.push(v);buckets.set(w,a);}return;}
 for(let i=0;i<m;i++)walk(j+1,v+i*p,p*base,w+i*i);}
 walk(0,0,1,0);
 return [...buckets.values()].sort((a,b)=>b.length-a.length)[0];
}
const rows=[];let xTriples=0,diagonal=0,fullTuples=0;
for(const n of [1,43])for(const [q,d,m] of [[25,2,2],[49,2,3],[125,2,5],[343,3,3],[625,3,4],[2401,4,3],[15625,4,5],[117649,5,4]]){
 if(gcd(n,q)!==1)throw Error('nonunit');
 const W=[[n,n,n],[-n-1,-n,3*n+1],[n+1,-3*n-1,n]],S=sphere(q,n,d,m);
 const mod=x=>((x%q)+q)%q;
 const outs=W.map(r=>{const k=r.reduce((a,b)=>a+b,0);return new Map(S.map(x=>[mod(k*x),x]));});
 if(outs.some(x=>x.size!==S.length))throw Error('noninjective');
 for(const a of S)for(const b of S)for(const c of S){
  const y=W.map(([u,v,w],j)=>outs[j].get(mod(u*a+v*b+w*c)));
  const exists=y.every(x=>x!==undefined), equal=(a===b&&b===c);
  if(exists!==equal||exists&&y.some(t=>t!==a))throw Error('not diagonal');xTriples++;if(equal)diagonal++;
 }
 if(S.length<=5)for(const a of S)for(const b of S)for(const c of S)for(const u of S)for(const v of S)for(const w of S){
  const xx=[a,b,c],yy=[u,v,w];
  const actual=W.every((r,i)=>mod(r.reduce((sum,z,j)=>sum+z*(xx[j]-yy[i]),0))===0);
  if(actual!==xx.concat(yy).every(x=>x===a))throw Error('pointwise');fullTuples++;
 }
 rows.push([n,q,d,m,S.length]);
}
return {rows,xTriples,diagonal,fullTuples};
})();
if(JSON.stringify(got)!=="{\"rows\":[[1,25,2,2,2],[1,49,2,3,2],[1,125,2,5,2],[1,343,3,3,4],[1,625,3,4,4],[1,2401,4,3,8],[1,15625,4,5,15],[1,117649,5,4,40],[43,25,2,2,2],[43,49,2,3,2],[43,125,2,5,2],[43,343,3,3,4],[43,625,3,4,4],[43,2401,4,3,8],[43,15625,4,5,15],[43,117649,5,4,40]],\"xTriples\":136078,\"diagonal\":154,\"fullTuples\":16768}")throw Error('different counters');
console.log(JSON.stringify(got));
