const assert=require('node:assert/strict');
const n=43,W=[[n,n,n],[-n-1,-n,3*n+1],[n+1,-3*n-1,n]];
const pick=(a,k)=>k===0?[[]]:a.flatMap((v,i)=>pick(a.slice(i+1),k-1).map(z=>[v,...z]));
const det=a=>a.length===0?1:a[0].reduce((s,v,i)=>s+(i%2?-1:1)*v*det(a.slice(1).map(r=>r.filter((_,j)=>j!==i))),0);
const vg=(d,p)=>{if(!d)return Infinity;let j=0;while(d%p===0){d/=p;j++;}return j;};
const set=(m,k=3)=>Array.from({length:k},(_,i)=>i).filter(i=>(m>>i)&1);
function ps(I,J,p){let last=0,out=[];for(let d=1;d<=Math.min(I.length,J.length);d++){let v=Infinity;for(const a of pick(J,d))for(const b of pick(I,d))v=Math.min(v,vg(det(a.map(i=>b.map(j=>W[i][j]))),p));if(v===Infinity)break;out.push(v-last);last=v;}return out;}
const vals=(m,p)=>[...ps(set(m&7),set((~m>>3)&7),p),...ps(set(~m&7),set((m>>3)&7),p)];
const perm=a=>!a.length?[[]]:a.flatMap((x,i)=>perm(a.filter((_,j)=>j!==i)).map(t=>[x,...t]));
const orders=perm([0,1,2,3,4,5]);const V=[5,7].map(p=>Array.from({length:64},(_,m)=>vals(m,p)));
const profiles=orders.map(o=>{let m=0;let cuts=o.slice(0,-1).map(i=>m|=1<<i);return V.map(v=>cuts.flatMap(c=>v[c]));});
assert.equal(det(W),1301825);
assert.deepEqual(V.map(v=>Math.max(...v.flat())),[2,1]);
assert(profiles.every(v=>v.every(z=>z.length===9)));
const wins=[];
for(let j=0;j<2;j++){let H=Math.max(...V[j].flat());for(let k=1;k<=H;k++){
 let costs=profiles.map(v=>v[j].reduce((s,x)=>s+Math.max(0,k-x),0));
 let min=Math.min(...costs),ids=costs.map((c,i)=>c===min?i:-1).filter(i=>i>=0);
 let expected=j===0?(k===1?[8,216]:[16,72]):[8,72];
 assert.deepEqual([min,ids.length],expected);
 // independent subset shortest path and tied count
 let w=V[j].map(v=>v.reduce((s,a)=>s+Math.max(0,k-a),0)),d=Array(64).fill(Infinity),cnt=Array(64).fill(0);d[0]=0;cnt[0]=1;
 for(let m=1;m<64;m++)for(let i of set(m,6)){let u=m^(1<<i),t=d[u]+w[m];if(t<d[m]){d[m]=t;cnt[m]=cnt[u]}else if(t===d[m])cnt[m]+=cnt[u]}
 assert.deepEqual([d[63],cnt[63]],expected);
 wins.push(ids);console.log({p:[5,7][j],k,min,count:ids.length});
}}
assert.deepEqual(wins[1],wins[2]);assert(wins[1].every(i=>wins[0].includes(i)));assert(wins[1].includes(0));
console.log('common',wins[1].length,orders[0],profiles[0]);
