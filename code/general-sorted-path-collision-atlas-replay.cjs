// General sorted-path collision atlas: exact integer matching controls.
'use strict';
const assert=(v,m)=>{if(!v)throw Error(m||'assertion')};
const add=(x,y)=>x.map((v,i)=>v+y[i]),sub=(x,y)=>x.map((v,i)=>v-y[i]),dot=(x,y)=>x.reduce((s,v,i)=>s+v*y[i],0),key=x=>x.join(','),zero=n=>Array(n).fill(0),bits=(m,n)=>Array.from({length:n},(_,i)=>m>>i&1);
const ideals=p=>Array.from({length:1<<p.length},(_,m)=>m).filter(m=>p.every((v,i)=>v<0||!(m>>i&1)||(m>>v&1)));
const path=(p,v)=>{let m=0;for(let i=v;i>=0;i=p[i])m|=1<<i;return m};
function sumForm(I,T,a){let q=zero(a);for(let i=0;i<T.length;i++)if(I>>i&1)q=add(q,T[i]);return q}
function rank(M,n){let A=M.map(r=>r.map(BigInt)),r=0;const gcd=(x,y)=>{x=x<0n?-x:x;y=y<0n?-y:y;while(y)[x,y]=[y,x%y];return x};for(let k=0;k<n&&r<A.length;k++){let j=r;while(j<A.length&&!A[j][k])j++;if(j===A.length)continue;[A[j],A[r]]=[A[r],A[j]];for(let i=r+1;i<A.length;i++)if(A[i][k]){let v=A[i][k],u=A[r][k];for(let l=k;l<n;l++)A[i][l]=u*A[i][l]-v*A[r][l];let d=A[i].reduce(gcd,0n);if(d>1n)for(let l=k;l<n;l++)A[i][l]/=d;}r++;}return r;}
let seed=19650219;function rnd(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return(seed>>>8)%n;}let stats={fixtures:0,valid:0,paths:0,collisionRows:0,rankChecks:0,representativeChecks:0,smallerRepresentatives:0,templateNodes:0,templateLeaves:0,bruteNumeric:0,atlasNumeric:0};
function fixture(A,B,x,y){
let a=A.length,b=B.length,IA=ideals(A),IB=ideals(B),av=IA.map(I=>dot(bits(I,a),x)),bv=IB.map(I=>dot(bits(I,b),y));stats.fixtures++;
if(bv.some(v=>v>0&&!av.some(u=>u>0&&bv.includes(v-u))))return;stats.valid++;
let pv=B.map((_,i)=>dot(bits(path(B,i),b),y)),ord=B.map((_,i)=>i).sort((i,j)=>pv[i]-pv[j]||i-j);
let T=Array.from({length:b},()=>zero(a)),done=0,ker=[];
for(let v of ord){let P=path(B,v),par=P^(1<<v),found=false;for(let J of IB){if(J&~done)continue;for(let i=1;i<IA.length;i++){if(dot(bits(J,b),y)+av[i]!==pv[v])continue;T[v]=add(bits(IA[i],a),sub(sumForm(J,T,a),sumForm(par,T,a)));let row=[...bits(IA[i],a),...sub(bits(J,b),bits(P,b))];assert(dot(T[v],x)===y[v]);assert(dot(row,[...x,...y])===0);assert(bits(J,b).every((z,i)=>!z||(done>>i&1)));ker.push(row);found=true;break;}if(found)break;}assert(found,'missing predecessor');done|=1<<v;stats.paths++;}
let S=0;for(let v of ord){let h=Math.max(...T[v].map(Math.abs));assert(h<=S+1);S+=h;}assert(S<=2**b-1);assert(rank(ker,a+b)===b);let raw=[],map=new Map,R=[],E=[];
for(let I of IA)for(let J of IB){let f=add(bits(I,a),sumForm(J,T,a)),rawId=[...bits(I,a),...bits(J,b)],val=dot(rawId,[...x,...y]);assert(dot(f,x)===val);raw.push({f,rawId,val});if(map.has(val)){let p=map.get(val);R.push(sub(rawId,p.rawId));E.push(sub(f,p.f));}else map.set(val,{f,rawId});}
for(let i=0;i<a;i++)assert(Math.max(...raw.map(r=>r.f[i]))-Math.min(...raw.map(r=>r.f[i]))<=2**b);
assert(rank(R,a+b)===b+rank(E,a),'projection rank mismatch');stats.rankChecks++;stats.collisionRows+=R.length;
if(a<=3&&stats.representativeChecks<500){stats.representativeChecks++;let w0=x.reduce((s,v)=>s+v,0),best=w0,ori=raw.map(r=>r.val),order=ori.map((_,i)=>i).sort((i,j)=>ori[i]-ori[j]);function ok(w){if(T.some(t=>dot(t,w)<=0))return false;let z=raw.map(r=>dot(r.f,w));for(let i=1;i<order.length;i++){let l=order[i-1],r=order[i];if(Math.sign(ori[r]-ori[l])!==Math.sign(z[r]-z[l]))return false;}return true;}function rec(w,s){if(s>=best)return;if(w.length===a){if(ok(w))best=s;return}for(let j=1;j<=5;j++)rec([...w,j],s+j);}rec([],0);if(best<w0)stats.smallerRepresentatives++;}
}
for(let k=0;k<4000;k++){let a=2+rnd(3),b=2+rnd(4),A=Array.from({length:a},(_,i)=>rnd(i+1)-1),B=Array.from({length:b},(_,i)=>rnd(i+1)-1),x=A.map(()=>1+rnd(5)),y=B.map(()=>1+rnd(5));fixture(A,B,x,y);}
for(let A of [[-1,-1],[-1,0]])for(let B of [[-1,-1],[-1,0],[-1,-1,-1],[-1,0,-1]]){let a=A.length,b=B.length,IA=ideals(A),IB=ideals(B),atlas=new Set,brute=new Set;
function accept(x,y){let av=IA.map(I=>dot(bits(I,a),x)),bv=IB.map(I=>dot(bits(I,b),y));return !bv.some(v=>v>0&&!av.some(u=>u>0&&bv.includes(v-u)));}
function rec(T,done,ord){stats.templateNodes++;if(ord.length===b){stats.templateLeaves++;for(let x1=1;x1<=4;x1++)for(let x2=1;x2<=4;x2++){let x=[x1,x2],y=T.map(t=>dot(t,x));if(y.some(v=>v<1||v>4))continue;let pv=B.map((_,v)=>dot(bits(path(B,v),b),y));if(ord.some((v,i)=>i&&pv[v]<pv[ord[i-1]]))continue;if(accept(x,y))atlas.add(key([...x,...y]));}return;}for(let v=0;v<b;v++){if(done>>v&1||B[v]>=0&&!(done>>B[v]&1))continue;let par=path(B,v)^(1<<v),cand=new Map;for(let J of IB){if(J&~done)continue;for(let I of IA.slice(1)){let t=add(bits(I,a),sub(sumForm(J,T,a),sumForm(par,T,a)));cand.set(key(t),t);}}for(let t of cand.values()){let W=T.slice();W[v]=t;rec(W,done|(1<<v),[...ord,v]);}}}
rec(Array.from({length:b},()=>zero(a)),0,[]);
function direct(z){if(z.length===a+b){if(accept(z.slice(0,a),z.slice(a)))brute.add(key(z));return}for(let i=1;i<=4;i++)direct([...z,i]);}direct([]);
assert(atlas.size===brute.size&&[...brute].every(k=>atlas.has(k)),'numeric atlas mismatch');stats.bruteNumeric+=brute.size;stats.atlasNumeric+=atlas.size;}
console.log(JSON.stringify(stats));
