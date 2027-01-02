'use strict';
const assert=(x,m)=>{if(!x)throw Error(m)},mod=(a,p)=>(a%p+p)%p,gcd=(a,b)=>b?gcd(b,a%b):a<0n?-a:a,key=x=>x.join(','),safe=x=>{if(!Number.isSafeInteger(x))throw Error('unsafe projected coordinate');return x;},plus=(a,b)=>a.map((x,i)=>safe(x+b[i])),minus=(a,b)=>a.map((x,i)=>safe(x-b[i]));
function normal(r){let g=r.map(BigInt).reduce(gcd,0n);if(!g)return null;let z=r.map(x=>BigInt(x)/g);if(z.find(Boolean)<0n)z=z.map(x=>-x);return z;}
function grouped(P,Q){let map=new Map;for(let i=0;i<P.length;i++)for(let j=0;j<Q.length;j++){let v=plus(P[i],Q[j]),k=key(v),g=map.get(k);if(!g){g={v,pair:[i,j],terms:[]};map.set(k,g);}g.terms.push([i,j]);}return[...map.values()];}
function matrix(rows,P,Q,coeff,p,constraints){let n=Q.length,zero=key(P[0]),top=key(plus(P.at(-1),Q.at(-1))),A=rows.map(row=>{let r=new Int8Array(n+1);for(let[i,j]of row.terms)r[j]=mod(r[j]+coeff[i],p);let k=key(row.v);if(k===zero)r[n]=1;if(k===top)r[n-1]=mod(r[n-1]-coeff.at(-1),p);return r;});
 const fixed=new Map([[0,1]]);for(let c of constraints){let v=c.digit===undefined?mod(c.factor,p):c.digit;if(c.digit===undefined){if(c.powers){for(let j=0;j<c.powers.length;j++)for(let k=0;k<c.powers[j];k++)v=mod(v*coeff[j+1],p);}else v=mod(v*coeff[c.p],p);}if(fixed.has(c.q)&&fixed.get(c.q)!==v)return null;fixed.set(c.q,v);}for(let [j,v]of fixed){let r=new Int8Array(n+1);r[j]=1;r[n]=v;A.push(r);}return A;}
// All pair filters are necessary in the positive-coordinate quotient.
function geometry(rows,positive=[],weak=[]){
 let pairs=[],lines=new Map,forms=[...positive.map(v=>({v,strict:true})),...weak.map(v=>({v,strict:false}))],par=rows.map((_,i)=>i),root=i=>par[i]===i?i:par[i]=root(par[i]),tested=0,rejected=0;
 function possible(r){let p=r.findIndex(Boolean),u=r[p];for(let {v,strict} of forms){let a=BigInt(v[p]),hasPos=false,hasNeg=false;for(let k=0;k<r.length;k++){let x=u*BigInt(v[k])-a*r[k];if(x>0n){hasPos=true;break;}if(x<0n)hasNeg=true;}if(!hasPos&&(strict||hasNeg))return false;}return true;}
 for(let i=0;i<rows.length;i++)for(let j=i+1;j<rows.length;j++){let r=normal(minus(rows[i].v,rows[j].v));if(!r||!r.some(x=>x<0n)||!r.some(x=>x>0n))continue;let k=key(r),g=lines.get(k);if(g===undefined){tested++;g=possible(r)?[]:null;lines.set(k,g);if(!g)rejected++;}if(!g)continue;let e={i,j,k,v:{left:rows[i].pair,right:rows[j].pair}};g.push(e);pairs.push(e);par[root(i)]=root(j);}
 let components=rows.map((_,i)=>root(i));return{pairs,lines,components,tested,rejected};
}
function candidates(G,y,valid=null){let map=new Map;for(let e of G.pairs)if(y[e.i]!==y[e.j]&&(!valid||valid.has(e.k)))map.set(e.k,e.v);return map;}
function rankAtMost2(vectors){let V=vectors.map(x=>x.map(BigInt)),a=V.find(x=>x.some(Boolean));if(!a)return true;let i=a.findIndex(Boolean),b=V.find(x=>x.some((v,j)=>a[i]*v!==x[i]*a[j]));if(!b)return true;let j=b.findIndex((v,j)=>a[i]*v!==b[i]*a[j]),D=a[i]*b[j]-a[j]*b[i];return V.every(x=>{let A=x[i]*b[j]-x[j]*b[i],B=a[i]*x[j]-a[j]*x[i];return x.every((v,h)=>D*v===A*a[h]+B*b[h]);});}
// Exact rank-three label coordinates; rows remain in the original quotient.
const dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0n),cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],det=(a,b,c)=>dot(a,cross(b,c));
function rank3space(vectors){
 let V=vectors.map(x=>x.map(BigInt)),a=V.find(x=>x.some(Boolean));if(!a)return null;let i=a.findIndex(Boolean),b=V.find(x=>x.some((v,j)=>a[i]*v!==x[i]*a[j]));if(!b)return null;let j=b.findIndex((v,j)=>a[i]*v!==b[i]*a[j]),D=a[i]*b[j]-a[j]*b[i];
 function in2(x){let A=x[i]*b[j]-x[j]*b[i],B=a[i]*x[j]-a[j]*x[i];return x.every((v,h)=>D*v===A*a[h]+B*b[h]);}
 let c=V.find(x=>!in2(x));if(!c)return null;let k=a.findIndex((_,h)=>det([a[i],a[j],a[h]],[b[i],b[j],b[h]],[c[i],c[j],c[h]])!==0n),coords=[i,j,k],project=x=>coords.map(i=>BigInt(x[i])),A=project(a),B=project(b),C=project(c),E=det(A,B,C);
 function contains(v){let x=v.map(BigInt),X=project(x),aa=det(X,B,C),bb=det(A,X,C),cc=det(A,B,X);return x.every((z,h)=>E*z===aa*a[h]+bb*b[h]+cc*c[h]);}
 if(!V.every(contains))return null;let columns=a.map((_,h)=>cross(B,C).map((x,q)=>(E<0n?-1n:1n)*(a[h]*x+b[h]*cross(C,A)[q]+c[h]*cross(A,B)[q]))),facetMap=new Map;for(let i=0;i<columns.length;i++)for(let j=i+1;j<columns.length;j++){let z=normal(cross(columns[i],columns[j]));if(!z)continue;let vals=columns.map(x=>dot(z,x));if(vals.every(x=>x<=0n)){z=z.map(x=>-x);vals=vals.map(x=>-x);}if(vals.every(x=>x>=0n)&&vals.some(Boolean))facetMap.set(key(z),z);}let facets=[...facetMap.values()];return{project,contains,columns,facets,positiveRay:n=>facets.every(z=>dot(z,n)>0n)};
}
function consistentOnly(M,p,n){let A=M.map(x=>x.slice()),m=A.length,k=0;for(let col=0;col<n;col++){let r=k;while(r<m&&!A[r][col])r++;if(r===m)continue;[A[k],A[r]]=[A[r],A[k]];let inv=1;while(mod(inv*A[k][col],p)!==1)inv++;for(let j=col;j<=n;j++)A[k][j]=mod(A[k][j]*inv,p);for(let i=k+1;i<m;i++)if(A[i][col]){let c=A[i][col];for(let j=col;j<=n;j++)A[i][j]=mod(A[i][j]-c*A[k][j],p);}k++;}return A.slice(k).every(x=>!x[n]);}
function coarsen(M,n,p,components){let m=components.length,G=new Map;for(let i=0;i<m;i++){let k=components[i],r=G.get(k);if(!r){r=new Int8Array(n+1);G.set(k,r);}for(let j=0;j<=n;j++)r[j]=mod(r[j]+M[i][j],p);}return[...G.values(),...M.slice(m)];}
function lineComponents(m,edges){let p=Array.from({length:m},(_,i)=>i),root=i=>p[i]===i?i:p[i]=root(p[i]);for(let e of edges)p[root(e.i)]=root(e.j);return p.map((_,i)=>root(i));}
// Context separates exact geometric row data from the field matrix, so a
// projected child may reuse its geometry across all nonzero P digit tuples.
// For independent g,h, strict feasibility of g.X=h.X=0, X>0 is
// equivalent to the columns (g_i,h_i) positively spanning R^2.
function pairPositive(g,h){let d=g.length,small=g.every(x=>x>=-67108863n&&x<=67108863n)&&h.every(x=>x>=-67108863n&&x<=67108863n);let a=small?g.map(Number):g,b=small?h.map(Number):h;
 for(let i=0;i<d;i++){if(!a[i]&&!b[i])continue;let pos=false,neg=false;for(let j=0;j<d;j++){let z=a[i]*b[j]-a[j]*b[i];if(z>0)pos=true;else if(z<0)neg=true;if(pos&&neg)break;}if(!pos||!neg)return false;}return true;
}
function pairForms(g,h,forms){let i=g.findIndex(Boolean),j=g.findIndex((x,t)=>g[i]*h[t]!==h[i]*x),D=g[i]*h[j]-g[j]*h[i];if(!D)return true;let sign=D<0n?-1n:1n;
 for(let {v,strict}of forms){let A=v[i]*h[j]-v[j]*h[i],B=g[i]*v[j]-g[j]*v[i],pos=false,neg=false;for(let k=0;k<g.length;k++){let x=sign*(D*v[k]-A*g[k]-B*h[k]);if(x>0n){pos=true;break;}if(x<0n)neg=true;}if(!pos&&(strict||neg))return false;}return true;
}
// Independent three-row strict positive kernel criterion via every
// supporting plane normal of the column cone. Dependent triples are
// already covered by the pair test of the first two rows.
function tripleGeometry(g,h,l){let V=[g,h,l],small=V.every(v=>v.every(x=>x>=-100000n&&x<=100000n)),a=small?g.map(Number):g,b=small?h.map(Number):h,c=small?l.map(Number):l,d=g.length,pivot=null;
 for(let i=0;i<d;i++)for(let j=i+1;j<d;j++){let A=b[i]*c[j]-b[j]*c[i],B=c[i]*a[j]-c[j]*a[i],C=a[i]*b[j]-a[j]*b[i];if(!A&&!B&&!C)continue;let pos=false,neg=false;
 for(let k=0;k<d;k++){let z=A*a[k]+B*b[k]+C*c[k];if(z>0){pos=true;if(!pivot)pivot=[i,j,k];}else if(z<0){neg=true;if(!pivot)pivot=[i,j,k];}if(pos&&neg)break;}
 if(pos!==neg)return{ok:false,pivot};}return{ok:true,pivot};}
function tripleForms(g,h,l,pivot,forms){if(!pivot)return true;let v=x=>pivot.map(i=>x[i]),a=v(g),b=v(h),c=v(l),D=det(a,b,c),sign=D<0n?-1n:1n;assert(D!==0n,'triple pivot');
 for(let {v:u,strict}of forms){let x=v(u),A=det(x,b,c),B=det(a,x,c),C=det(a,b,x),pos=false,neg=false;for(let j=0;j<g.length;j++){let y=sign*(D*u[j]-A*g[j]-B*h[j]-C*l[j]);if(y>0n){pos=true;break;}if(y<0n)neg=true;}if(!pos&&(strict||neg))return false;}return true;}
// Exact small-rank nonnegative kernel extreme rays. Sparse supports
// contain at most rank+1 columns. Enumerate independent cofactors.
function tripleRays(V){let d=V[0].length,small=V.every(v=>v.every(x=>x>=-3000n&&x<=3000n)),A=small?V.map(v=>v.map(Number)):V,zero=small?0:0n,one=small?1:1n,neg=x=>-x,R=[],seen=new Set;
 function D(i,j,k){return A[0][i]*(A[1][j]*A[2][k]-A[1][k]*A[2][j])-A[0][j]*(A[1][i]*A[2][k]-A[1][k]*A[2][i])+A[0][k]*(A[1][i]*A[2][j]-A[1][j]*A[2][i]);}
 function ray(I,w){if(w.some(x=>x>0)&&w.some(x=>x<0)||!w.some(Boolean))return;if(w.some(x=>x<0))w=w.map(neg);for(let row of A){let n=zero;for(let k=0;k<I.length;k++)n+=row[I[k]]*w[k];if(n)return;}let ids=[],ww=[];for(let k=0;k<I.length;k++)if(w[k]){ids.push(I[k]);ww.push(BigInt(w[k]));}let z=ww.reduce(gcd,0n);ww=ww.map(x=>x/z);let id=key(ids)+'|'+key(ww);if(seen.has(id))return;seen.add(id);R.push({I:ids,w:ww});}
 for(let i=0;i<d;i++){if(A.every(v=>!v[i]))ray([i],[one]);for(let j=i+1;j<d;j++){let v=A.find(x=>x[i]||x[j]);if(v)ray([i,j],[v[j],-v[i]]);for(let k=j+1;k<d;k++){let w=null;for(let a=0;a<3&&!w;a++)for(let b=a+1;b<3&&!w;b++){let u=A[a],v=A[b],x=[u[j]*v[k]-u[k]*v[j],u[k]*v[i]-u[i]*v[k],u[i]*v[j]-u[j]*v[i]];if(x.some(Boolean))w=x;}if(w)ray([i,j,k],w);for(let l=k+1;l<d;l++)ray([i,j,k,l],[D(j,k,l),-D(i,k,l),D(i,j,l),-D(i,j,k)]);}}}return R;
}
function formRays(V,forms,stats){let R=tripleRays(V),strict=[],small=R.every(r=>r.w.every(x=>x<=1000000000n))&&forms.every(f=>f.v.every(x=>x>=-1000000n&&x<=1000000n));stats.rayContexts++;stats.rayGenerators+=R.length;
 let weights=small?R.map(r=>r.w.map(Number)):R.map(r=>r.w);for(let {v,strict:s}of forms){let u=small?v.map(Number):v,Z=R.map((r,j)=>r.I.reduce((n,i,k)=>n+u[i]*weights[j][k],small?0:0n)),pos=Z.some(x=>x>0),neg=Z.some(x=>x<0);stats.rayFormTests++;if(!pos&&(s||neg)){stats.raySingleDead++;return false;}if(s)strict.push(Z);}
 // Necessary joint positivity of any two strict forms: a positive
 // vector in their 2-D image cone needs one ++ ray or complementary
 // rays with strict positive determinant margin. Zero-slope edge
 // cases included by nonpositive other coordinate.
 for(let i=0;i<strict.length;i++)for(let j=i+1;j<strict.length;j++){let a=strict[i],b=strict[j],ok=a.some((x,k)=>x>0&&b[k]>0);if(ok)continue;stats.rayPairTests++;let P=[],Q=[];for(let k=0;k<R.length;k++){if(a[k]>0&&b[k]<=0)P.push(k);if(a[k]<=0&&b[k]>0)Q.push(k);}outer:for(let p of P)for(let q of Q)if(BigInt(a[p])*BigInt(b[q])>BigInt(a[q])*BigInt(b[p])){ok=true;break outer;}if(!ok){stats.rayPairDead++;return false;}}
 return true;}
function makeContext(rows,positive=[],weak=[],stats,childCap=4){
 let G=geometry(rows,positive,weak);stats.geometryTested+=G.tested;stats.geometryDead+=G.rejected;
 let low=rankAtMost2(rows.map(r=>r.v)),space=low?null:rank3space(rows.map(r=>r.v)),children=new Map,planeCache=new Map,lineCache=new Map,planeBudget=30000;
 let L=space?[...G.lines].filter(([,v])=>v).map(([k])=>({k,v:space.project(k.split(',').map(BigInt))})):[],lineMap=new Map(L.map(x=>[x.k,x.v])),Ps=space?positive.filter(space.contains).map(space.project):[],Ws=space?weak.filter(space.contains).map(space.project):[],projectedRows=space?rows.map(r=>space.project(r.v)):[];
 function planeValid(n){let pos=space.positiveRay(n),neg=space.positiveRay(n.map(x=>-x));if(!pos&&!neg)return false;for(let v of Ps){let z=dot(n,v);if(z<=0n)pos=false;if(z>=0n)neg=false;if(!pos&&!neg)return false;}for(let v of Ws){let z=dot(n,v);if(z<0n)pos=false;if(z>0n)neg=false;if(!pos&&!neg)return false;}return true;}
 function through(k){if(lineCache.has(k))return lineCache.get(k);let g=lineMap.get(k),list=[],seen=new Set;for(let h of L){if(h.k===k)continue;let n=normal(cross(g,h.v));if(!n)continue;let z=key(n);if(seen.has(z))continue;seen.add(z);if(!planeCache.has(z)){if(--planeBudget<0){lineCache.set(k,null);stats.rank3Skipped++;return null;}stats.planeGeometryTests++;if(!planeValid(n)){stats.planeGeometryDead++;planeCache.set(z,null);}else{let C=new Map,components=projectedRows.map((v,i)=>{let k=String(dot(n,v));if(!C.has(k))C.set(k,i);return C.get(k);});planeCache.set(z,components);}}let comp=planeCache.get(z);if(comp){list.push({key:z,components:comp});if(list.length>256){lineCache.set(k,null);stats.rank3Skipped++;return null;}}}lineCache.set(k,list);return list;}
 // A maximal coarsening conditional on g, using every line compatible
 // with both the positive orthant and the individual projected forms.
 const compatLines=[...G.lines].filter(([,e])=>e).map(([k,e])=>({k,e,v:k.split(',').map(BigInt)})),compatMap=new Map(compatLines.map(x=>[x.k,x])),pairCache=new Map,compatForms=[...positive.map(v=>({v:v.map(BigInt),strict:true})),...weak.map(v=>({v:v.map(BigInt),strict:false}))],neighborhood=new Map,neighborLists=new Map,doubleNeighborhood=new Map,singleData=new Map;
 function linked(k,h){if(k===h)return true;let id=k<h?k+'|'+h:h+'|'+k;if(pairCache.has(id))return pairCache.get(id);let a=compatMap.get(k).v,b=compatMap.get(h).v;stats.pairGeometryTests++;let ok=pairPositive(a,b);if(ok)ok=pairForms(a,b,compatForms);if(!ok)stats.pairGeometryDead++;pairCache.set(id,ok);return ok;}
 function neighborhoodOf(k){if(neighborhood.has(k))return neighborhood.get(k);let es=[],list=[];for(let h of compatLines)if(linked(k,h.k)){es.push(...h.e);list.push(h);}let C=lineComponents(rows.length,es);neighborhood.set(k,C);neighborLists.set(k,list);stats.pairContexts++;return C;}
 function oneLine(k){if(singleData.has(k))return singleData.get(k);neighborhoodOf(k);let C=lineComponents(rows.length,G.lines.get(k)),id=new Map,ids=C.map(x=>{if(!id.has(x))id.set(x,id.size);return id.get(x);}),edges=[];for(let h of neighborLists.get(k))if(h.k!==k)for(let e of h.e)if(ids[e.i]!==ids[e.j])edges.push({i:ids[e.i],j:ids[e.j],k:h.k,v:e.v});let R={C,ids,G:{pairs:edges}};singleData.set(k,R);return R;}
 function triple(k,h,l){if(k===l||h===l)return true;let a=compatMap.get(k).v,b=compatMap.get(h).v,c=compatMap.get(l).v;stats.tripleGeometryTests++;let R=tripleGeometry(a,b,c);if(!R.ok){stats.triplePosDead++;return false;}if(!R.pivot)stats.tripleDependent++;else if(!tripleForms(a,b,c,R.pivot,compatForms)){stats.tripleFormDead++;return false;}else if(!formRays([a,b,c],compatForms,stats)){stats.tripleRayDead++;return false;}return true;}
 function doubleOf(k,h){let id=k<h?k+'|'+h:h+'|'+k;if(doubleNeighborhood.has(id))return doubleNeighborhood.get(id);if(doubleNeighborhood.size>=64)return null;neighborhoodOf(k);let es=[];for(let l of neighborLists.get(k))if(linked(h,l.k)&&triple(k,h,l.k))es.push(...l.e);let C=lineComponents(rows.length,es);doubleNeighborhood.set(id,C);stats.doubleContexts++;return C;}

 function child(k){if(children.has(k))return children.get(k);if(children.size>=childCap)return null;
  let g=k.split(',').map(BigInt),h=g.findIndex(Boolean),u=g[h],vectors=[...rows.map(r=>r.v),...positive,...weak].map(v=>v.map((x,j)=>u*BigInt(x)-BigInt(v[h])*g[j])),D=vectors.flat().reduce(gcd,0n)||1n;
  let V=vectors.map(v=>v.map(x=>Number(x/D)));if(V.some(v=>v.some(x=>!Number.isSafeInteger(x)))){stats.childOverflow++;return null;}
  let P=V.slice(rows.length,rows.length+positive.length),W=V.slice(rows.length+positive.length),newRows=[],C=new Map,components=V.slice(0,rows.length).map((v,i)=>{let k=key(v);if(!C.has(k)){C.set(k,newRows.length);newRows.push({v,pair:rows[i].pair});}return C.get(k);});
  let out={rows:newRows,components,ctx:makeContext(newRows,P,W,stats,0)};children.set(k,out);stats.childContexts++;return out;}
 return{rows,G,low,space,through,child,childCap,neighborhoodOf,oneLine,doubleOf};
}
function dualDisjunction(M,p,n,G){
 let A=M.map(x=>x.slice()),m=A.length,Y=Array.from({length:m},(_,i)=>{let v=new Int8Array(m);v[i]=1;return v;}),k=0;
 for(let col=0;col<n;col++){let r=k;while(r<m&&!A[r][col])r++;if(r===m)continue;[A[k],A[r]]=[A[r],A[k]];[Y[k],Y[r]]=[Y[r],Y[k]];let inv=1;while(mod(inv*A[k][col],p)!==1)inv++;if(inv!==1){for(let j=col;j<=n;j++)A[k][j]=mod(A[k][j]*inv,p);for(let j=0;j<m;j++)Y[k][j]=mod(Y[k][j]*inv,p);}
 for(let i=k+1;i<m;i++)if(A[i][col]){let c=A[i][col];for(let j=col;j<=n;j++)A[i][j]=mod(A[i][j]-c*A[k][j],p);for(let j=0;j<m;j++)Y[i][j]=mod(Y[i][j]-c*Y[k][j],p);}k++;}
 let best=null,dual=null;for(let i=k;i<m;i++)if(A[i][n]){let cand=candidates(G,Y[i]);if(best===null||cand.size<best.size){best=cand;dual=Y[i];if(!cand.size)break;}}
 if(best===null)return null;for(let j=0;j<=n;j++){let z=0;for(let i=0;i<m;i++)z=mod(z+dual[i]*M[i][j],p);assert(j<n?z===0:z!==0,'dual witness');}
 return best;
}
function eliminate(M,p,n,ctx,stats,depth=0){let {rows,G,low,space}=ctx;if(!consistentOnly(M,p,n)){}else return{consistent:true};
 if(!consistentOnly(coarsen(M,n,p,G.components),p,n)){stats.componentDead++;return{consistent:false,candidates:new Map};}
 let best=dualDisjunction(M,p,n,G);assert(best!==null,'inconsistent field');
 let keep=new Map,fieldCache=new Map;
 for(let [k,e]of best){if(low||space){stats.lineTests++;if(consistentOnly(coarsen(M,n,p,lineComponents(rows.length,G.lines.get(k))),p,n)){keep.set(k,e);continue;}stats.lineDead++;if(low)continue;
  let planes=ctx.through(k);if(!planes){keep.set(k,e);continue;}let ok=false;for(let X of planes){if(!fieldCache.has(X.key)){stats.planeFieldTests++;let pass=consistentOnly(coarsen(M,n,p,X.components),p,n);fieldCache.set(X.key,pass);if(pass)stats.planeFieldPass++;}if(fieldCache.get(X.key)){ok=true;break;}}if(ok)keep.set(k,e);
 }else if(depth===0&&ctx.childCap){stats.pairFieldTests++;if(!consistentOnly(coarsen(M,n,p,ctx.neighborhoodOf(k)),p,n)){stats.pairFieldDead++;continue;}let C=ctx.child(k);if(!C){
   // No expensive projected child available. Derive a second necessary
   // disjunction directly from the one-line field quotient; test its
   // members by intersecting the two positive compatibility neighborhoods.
   stats.secondCalls++;let S=ctx.oneLine(k),D=dualDisjunction(coarsen(M,n,p,S.C),p,n,S.G);
   if(D===null){stats.secondConsistent++;stats.childUnknown++;keep.set(k,e);continue;}
   if(D.size>12){stats.secondWide++;stats.childUnknown++;keep.set(k,e);continue;}
   let pass=false;for(let h of D.keys()){let F=ctx.doubleOf(k,h);if(!F){stats.doubleCap++;pass=true;break;}stats.doubleFieldTests++;if(consistentOnly(coarsen(M,n,p,F),p,n)){stats.doubleFieldPass++;pass=true;break;}}
   if(!pass){stats.secondDead++;continue;}stats.childUnknown++;keep.set(k,e);continue;
  }stats.childChecks++;let H=eliminate(coarsen(M,n,p,C.components),p,n,C.ctx,stats,1);if(H.consistent||H.candidates.size){keep.set(k,e);}else stats.childDead++;
 }else keep.set(k,e);}
 if(!keep.size){if(low)stats.rankDead++;if(space)stats.rank3Dead++;}
 return{consistent:false,candidates:keep};
}
function obligation(P,Q,p=3,constraints=[],positive=[],weak=[]){let rows=grouped(P,Q),all=new Map,tests=0,dead=0,stats={tripleRayDead:0,rayContexts:0,rayGenerators:0,rayFormTests:0,raySingleDead:0,rayPairTests:0,rayPairDead:0,tripleGeometryTests:0,triplePosDead:0,tripleFormDead:0,tripleDependent:0,secondCalls:0,secondConsistent:0,secondWide:0,secondDead:0,doubleContexts:0,doubleCap:0,doubleFieldTests:0,doubleFieldPass:0,pairGeometryTests:0,pairGeometryDead:0,pairContexts:0,pairFieldTests:0,pairFieldDead:0,geometryTested:0,geometryDead:0,componentDead:0,lineTests:0,lineDead:0,rankDead:0,planeGeometryTests:0,planeGeometryDead:0,planeFieldTests:0,planeFieldPass:0,rank3Dead:0,rank3Skipped:0,childContexts:0,childChecks:0,childDead:0,childUnknown:0,childOverflow:0},ctx=makeContext(rows,positive,weak,stats);let coeff=[1];function rec(i){if(i===P.length){tests++;let M=matrix(rows,P,Q,coeff,p,constraints);if(!M){dead++;return false;}let r=eliminate(M,p,Q.length,ctx,stats);if(r.consistent)return true;for(let[k,v]of r.candidates)all.set(k,v);if(!r.candidates.size)dead++;return false;}
 for(let w=1;w<p;w++){coeff.push(w);let ok=rec(i+1);coeff.pop();if(ok)return true;}return false;}let ok=rec(1);return{consistent:ok,candidates:ok?[]:[...all.values()],tests,dead,...stats};}
function fixed(P,Q,coeff,p,z){let rows=grouped(P,Q),M=matrix(rows,P,Q,coeff,p,[]);let r=new Int8Array(Q.length+1);r[Q.length-1]=1;r[Q.length]=z;M.push(r);return consistentOnly(M,p,Q.length);}
let seed=172027;const rand=n=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return(seed>>>8)%n;};
let controls=0,consistent=0,dual=0,edges=0,zero=0,known=0;
for(let z=0;z<1000;z++){let e=2+rand(5),f=e+1+rand(5),P=[[0,0]],Q=[[0,0]];for(let i=0;i<2;i++){let v=[rand(e),rand(e)];if(v.some(Boolean)&&!P.some(x=>key(x)===key(v)))P.push(v);}P.push([e,e]);for(let i=0;i<5;i++){let v=[rand(f),rand(f)];if(v.some(Boolean))Q.push(v);}Q.push([f,f]);let R=obligation(P,Q),exists=false,c=[1];function rec(i){if(i===P.length){for(let z of [1,2])if(fixed(P,Q,c,3,z))exists=true;return;}for(let v of [1,2]){c.push(v);rec(i+1);c.pop();}}rec(1);assert(exists===R.consistent,'top coefficient elimination');controls++;consistent+=Number(exists);if(!exists){dual++;edges+=R.candidates.length;if(!R.candidates.length)zero++;}}
for(let z=0;z<100;z++){let d=1+rand(4),n=2+rand(5),P=[[0],[d]],Q=Array.from({length:n+1},(_,i)=>[i*d]);let R=obligation(P,Q,3,[{q:1,p:1,factor:-1}]);assert(R.consistent,'known essential residue');known++;}

let knownFour=0;
for(let [d,j,e,f] of [[3,4,5,19],[6,8,9,17],[9,12,13,27],[4,5,7,19],[3,5,6,34]])for(let w of [1,2])for(let v of [1,2])for(let u of [1,2]){
 let Q=[1];for(let t=1;t<=f;t++)Q[t]=mod(-w*(Q[t-d]??0)-v*(Q[t-j]??0)-u*(Q[t-e]??0),3);let H=Array(e+f+1).fill(0);for(let[a,b]of[[0,1],[d,w],[j,v],[e,u]])for(let t=0;t<=f;t++)H[t+a]=mod(H[t+a]+b*Q[t],3);if(!H.at(-1)||H.slice(1,-1).some(Boolean))continue;
 let supp=Q.map((v,i)=>v?[i]:null).filter(Boolean),constraints=[{q:supp.findIndex(x=>x[0]===d),powers:[1,0,0],factor:-1},{q:supp.findIndex(x=>x[0]===j),powers:[0,1,0],factor:-1}];
 if(e!==6||d!==3)constraints.push({q:supp.findIndex(x=>x[0]===e),powers:[0,0,1],factor:-1});
 assert(constraints.every(x=>x.q>=1)&&obligation([[0],[d],[j],[e]],supp,3,constraints).consistent,'known four-letter residual');knownFour++;
}

let ratioFixtures=0,ratioChecks=0,ratioPositive=0,ratioRejected=0,ratioKnown=0;
function ratioCheck(P,Q,constraints=[],positive=[],weak=[]){
 let rows=grouped(P,Q),G=geometry(rows,positive,weak),R=obligation(P,Q,3,constraints,positive,weak),ratios=new Map;
 for(let i=0;i<rows.length;i++)for(let j=i+1;j<rows.length;j++){let [a,b]=minus(rows[i].v,rows[j].v);if(a*b>=0)continue;let g=Number(gcd(BigInt(Math.abs(a)),BigInt(Math.abs(b)))),x=Math.abs(b)/g,y=Math.abs(a)/g;ratios.set(x+'/'+y,[x,y]);}
 let x=1,y=1;while(ratios.has(x+'/'+y))x++;ratios.set(x+'/'+y,[x,y]);let saw=false;
 const dot=(v,w)=>v[0]*w[0]+v[1]*w[1];
 for(let w of ratios.values()){if(positive.some(v=>dot(v,w)<=0)||weak.some(v=>dot(v,w)<0))continue;ratioChecks++;let PP=P.map(v=>[dot(v,w)]),QQ=Q.map(v=>[dot(v,w)]),rr=grouped(PP,QQ),yes=false,C=[1];
 function rec(i){if(i===P.length){let M=matrix(rr,PP,QQ,C,3,constraints);return !!M&&consistentOnly(M,3,Q.length);}for(let x of [1,2]){C.push(x);let k=rec(i+1);C.pop();if(k)return true;}return false;}
 yes=rec(1);if(!yes)continue;saw=true;ratioPositive++;assert(R.consistent||R.candidates.some(e=>dot(plus(P[e.left[0]],Q[e.left[1]]),w)===dot(plus(P[e.right[0]],Q[e.right[1]]),w)),'actual ratio lost');}
 ratioFixtures++;if(!saw)ratioRejected++;assert(saw===true||!R.consistent,'current solution has no generic positive ratio');return saw;
}
for(let z=0;z<360;z++){let e=3+rand(6),f=e+1+rand(5),P=[[0,0],[1+rand(e-1),1+rand(e-1)],[e,e]],Q=[[0,0]];for(let j=0;j<4;j++)Q.push([rand(f),rand(f)]);Q.push([f,f]);let pos=[P[1],minus(P[2],P[1])];if(z%2)pos.push([1,-1]);let weak=z%3===0?[[2,-1]]:[];ratioCheck(P,Q,[],pos,weak);}
for(let n=2;n<8;n++)for(let z=0;z<15;z++){let P=[[0,0],[1,1]],Q=[[0,0]];for(let j=1;j<=n;j++){let k=rand(2*j+1);Q.push([k,2*j-k]);}assert(ratioCheck(P,Q,[{q:1,p:1,factor:-1}],[[1,1]],[]),'known positive ratio');ratioKnown++;}


let planeFixtures=0,actualEvaluations=0,actualPositive=0,actualPlanePositive=0,knownPlane=0,actualDistinctRays=0,planeClosed=0;
function planeCheck(P,Q,positive,known=false){let R=obligation(P,Q,3,[],positive,[]),rows=grouped(P,Q),ratios=new Map,lines=new Map;
 for(let i=0;i<rows.length;i++)for(let j=i+1;j<rows.length;j++){let r=normal(minus(rows[i].v,rows[j].v));if(r&&r.some(x=>x>0n)&&r.some(x=>x<0n))lines.set(key(r),r);}
 let L=[...lines.values()];function add(v){let n=normal(v);if(!n||n.some(x=>x<=0n))return;ratios.set(key(n),n);}
 for(let i=0;i<L.length;i++)for(let j=i+1;j<L.length;j++)add(cross(L[i],L[j]));actualDistinctRays+=ratios.size;for(let a=1;a<=3;a++)for(let b=1;b<=3;b++)for(let c=1;c<=3;c++)add([BigInt(a),BigInt(b),BigInt(c)]);
 let saw=false;for(let w of ratios.values()){if(positive.some(v=>dot(v.map(BigInt),w)<=0n))continue;actualEvaluations++;let PP=P.map(v=>[Number(dot(v.map(BigInt),w))]),QQ=Q.map(v=>[Number(dot(v.map(BigInt),w))]),rr=grouped(PP,QQ),C=[1];function rec(i){if(i===P.length){let M=matrix(rr,PP,QQ,C,3,[]);return !!M&&consistentOnly(M,3,Q.length);}for(let a of [1,2]){C.push(a);let r=rec(i+1);C.pop();if(r)return true;}return false;}
 if(!rec(1))continue;saw=true;actualPositive++;let Z=L.filter(v=>dot(v,w)===0n);if(Z.some(x=>Z.some(y=>cross(x,y).some(Boolean))))actualPlanePositive++;
 assert(R.consistent||R.candidates.some(e=>dot(plus(P[e.left[0]],Q[e.left[1]]).map(BigInt),w)===dot(plus(P[e.right[0]],Q[e.right[1]]).map(BigInt),w)),'positive rank-three evaluation lost');}
 if(known){assert(saw,'known rank-three geometry');knownPlane++;}if(!R.consistent&&!R.candidates.length)planeClosed++;planeFixtures++;
}
for(let z=0;z<70;z++){let P=[[0,0,0],[1+rand(3),1+rand(3),1+rand(3)],[4,4,4]],Q=[[0,0,0]];for(let j=0;j<3;j++)Q.push([rand(6),rand(6),rand(6)]);Q.push([6,6,6]);planeCheck(P,Q,[[1,0,0],[0,1,0],[0,0,1]]);}
for(let z=0;z<40;z++){let P=[[0,0,0],[1,1,1]],Q=[[0,0,0]];for(let j=1;j<=4;j++){let a=rand(3*j+1),b=rand(3*j-a+1);Q.push([a,b,3*j-a-b]);}planeCheck(P,Q,[[1,0,0],[0,1,0],[0,0,1]],true);}

let coneFixtures=0,coneChecks=0,conePositive=0,coneKnown=0,coneFacets=0;
const cmp=(a,b)=>a[0]*b[1]-b[0]*a[1];
function independentPositiveCone(cols,n){let U=cols.reduce((v,c)=>v.map((x,i)=>x+c[i]),[0n,0n,0n]);for(let i=0;i<cols.length;i++)for(let j=i+1;j<cols.length;j++)for(let k=j+1;k<cols.length;k++){let A=cols[i],B=cols[j],C=cols[k],D=det(A,B,C);if(!D)continue;let S=D<0n?-1n:1n,aa=[det(n,B,C),det(A,n,C),det(A,B,n)].map(x=>S*x),bb=[det(U,B,C),det(A,U,C),det(A,B,U)].map(x=>S*x),lo=[0n,1n],hi=null,ok=true;for(let h=0;h<3;h++){if(bb[h]===0n){if(aa[h]<0n){ok=false;break;}}else if(bb[h]>0n){let f=[aa[h],bb[h]];if(!hi||cmp(f,hi)<0n)hi=f;}else{let f=[-aa[h],-bb[h]];if(cmp(f,lo)>0n)lo=f;}}if(ok&&(!hi||(hi[0]>0n&&cmp(hi,lo)>=0n)))return true;}return false;}
for(let z=0;z<400;z++){let n=3+rand(5),V=Array.from({length:3},()=>Array.from({length:n},()=>rand(9)-4)),S=rank3space(V);if(!S)continue;coneFixtures++;coneFacets+=S.facets.length;for(let t=0;t<8;t++){let x=Array.from({length:3},()=>BigInt(rand(13)-6));let a=S.positiveRay(x),b=independentPositiveCone(S.columns,x);assert(a===b,'independent conic basis');coneChecks++;conePositive+=+a;}let u=S.columns.reduce((s,v)=>{let x=BigInt(1+rand(5));return s.map((y,i)=>y+x*v[i]);},[0n,0n,0n]);assert(S.positiveRay(u)&&independentPositiveCone(S.columns,u),'known strict-positive evaluation');coneKnown++;}

let rank4Fixtures=0,rank4Checks=0,rank4Positive=0,rank4Known=0,rank4ChildContexts=0,rank4ChildChecks=0,rank4ChildDead=0;
function rank4Check(P,Q,known=false){let positive=Array.from({length:4},(_,i)=>Array.from({length:4},(_,j)=>+(i===j))),R=obligation(P,Q,3,[],positive),saw=false;rank4ChildContexts+=R.childContexts;rank4ChildChecks+=R.childChecks;rank4ChildDead+=R.childDead;
 for(let mask=0;mask<16;mask++){let v=Array.from({length:4},(_,i)=>BigInt(1+(mask>>i&1))),PP=P.map(x=>[Number(dot(x.map(BigInt),v))]),QQ=Q.map(x=>[Number(dot(x.map(BigInt),v))]),rows=grouped(PP,QQ),C=[1];function rec(i){if(i===P.length){let M=matrix(rows,PP,QQ,C,3,[]);return !!M&&consistentOnly(M,3,Q.length);}for(let w of [1,2]){C.push(w);let r=rec(i+1);C.pop();if(r)return true;}return false;}rank4Checks++;if(!rec(1))continue;saw=true;rank4Positive++;assert(R.consistent||R.candidates.some(e=>dot(plus(P[e.left[0]],Q[e.left[1]]).map(BigInt),v)===dot(plus(P[e.right[0]],Q[e.right[1]]).map(BigInt),v)),'rank-four positive child lost');}
 if(known){assert(saw,'known four-coordinate geometry');rank4Known++;}rank4Fixtures++;}
for(let z=0;z<100;z++){let P=[[0,0,0,0],[1+rand(3),1+rand(3),1+rand(3),1+rand(3)],[4,4,4,4]],Q=[[0,0,0,0]];for(let i=0;i<4;i++)Q.push(Array.from({length:4},()=>rand(6)));Q.push([6,6,6,6]);rank4Check(P,Q);}
for(let z=0;z<50;z++){let P=[[0,0,0,0],[1,1,1,1]],Q=[[0,0,0,0]];for(let j=1;j<=4;j++){let a=rand(4*j+1),b=rand(4*j-a+1),c=rand(4*j-a-b+1);Q.push([a,b,c,4*j-a-b-c]);}rank4Check(P,Q,true);}

let inheritedChecks=0,inheritedRows=0;
for(let z=0;z<500;z++){let P=[[0,0,0,0],[1+rand(4),1+rand(4),1+rand(4),1+rand(4)],[5,5,5,5]],Q=[[0,0,0,0]];for(let j=0;j<4;j++)Q.push(Array.from({length:4},()=>rand(7)));Q.push([7,7,7,7]);let rows=grouped(P,Q),G=geometry(rows),lines=[...G.lines].filter(([,v])=>v);if(!lines.length)continue;let [k,edges]=lines[rand(lines.length)],g=k.split(',').map(BigInt),h=g.findIndex(Boolean),u=g[h],all=[...P,...Q].map(v=>v.map((x,j)=>u*BigInt(x)-BigInt(v[h])*g[j])),D=all.flat().reduce(gcd,0n)||1n,PP=all.slice(0,P.length).map(v=>v.map(x=>Number(x/D))),QQ=all.slice(P.length).map(v=>v.map(x=>Number(x/D))),R=grouped(PP,QQ),coeff=[1,1+rand(2),1+rand(2)],constraints=[{q:1,p:1,factor:-1}],M=matrix(rows,P,Q,coeff,3,constraints),N=matrix(R,PP,QQ,coeff,3,constraints),C=coarsen(M,Q.length,3,lineComponents(rows.length,edges));let ks=x=>x.map(v=>Array.from(v).join(',')).sort().join('|');assert(ks(C)===ks(N),'inherited matrix coarsening');inheritedChecks++;inheritedRows+=C.length;}

// Independent rational feasibility oracle by positive kernel coordinates.
// Extreme rays of the nonnegative kernel of two equations have support
// at most three. Their union must cover every coordinate.
function pairOracle(g,h){let d=g.length,cover=Array(d).fill(false),set=(ids,w)=>{if(w.every(x=>x>=0n)||w.every(x=>x<=0n))for(let t=0;t<ids.length;t++)if(w[t])cover[ids[t]]=true;},det2=(i,j)=>g[i]*h[j]-g[j]*h[i];
 for(let i=0;i<d;i++)if(!g[i]&&!h[i])cover[i]=true;
 for(let i=0;i<d;i++)for(let j=i+1;j<d;j++){if(det2(i,j)===0n){if(g[i]||g[j])set([i,j],[g[j],-g[i]]);else if(h[i]||h[j])set([i,j],[h[j],-h[i]]);}for(let k=j+1;k<d;k++)set([i,j,k],[det2(j,k),-det2(i,k),det2(i,j)]);}
 return cover.every(Boolean);
}
let pairControls=0,pairPositiveControls=0,pairWide=0,pairActual=0;
for(let z=0;z<18000;z++){let d=3+rand(6),g=Array.from({length:d},()=>BigInt(rand(19)-9)),h=Array.from({length:d},()=>BigInt(rand(19)-9));if(z%3===0){let v=Array.from({length:d-1},()=>BigInt(1+rand(5)));g[d-1]=-dot(g.slice(0,-1),v);h[d-1]=-dot(h.slice(0,-1),v);if(g.some((x,i)=>h.some((y,j)=>x*y!==g[j]*h[i]))){assert(pairPositive(g,h),'known positive null vector');pairActual++;}}
 if(!g.some((x,i)=>h.some((y,j)=>x*y!==g[j]*h[i])))continue;if(z%7===0){g=g.map(x=>x*100000000000000003n);h=h.map(x=>x*100000000000000007n);pairWide++;}let a=pairPositive(g,h),b=pairOracle(g,h);assert(a===b,'independent positive pair kernel oracle');pairControls++;pairPositiveControls+=+a;}


// Rank-five evaluations exercise the graph-only fallback when projected
// rank-four children cannot close the entire field disjunction.
let rank5Fixtures=0,rank5Checks=0,rank5Positive=0,rank5Second=0,rank5SecondDead=0,rank5Double=0,rank5Known=0;
for(let z=0;z<120;z++){let known=z>=80,d=5,P=[[0,0,0,0,0]],Q=[[0,0,0,0,0]];
 if(!known){P.push(Array.from({length:d},()=>1+rand(3)),Array(d).fill(4));for(let i=0;i<4;i++)Q.push(Array.from({length:d},()=>rand(6)));Q.push(Array(d).fill(6));}
 else{P.push(Array(d).fill(1));for(let j=1;j<=4;j++){let n=d*j,v=[];for(let i=0;i<d-1;i++){let a=rand(n+1);v.push(a);n-=a;}Q.push([...v,n]);}}
 let R=obligation(P,Q,3,[],Array.from({length:d},(_,i)=>Array.from({length:d},(_,j)=>+(i===j))));rank5Second+=R.secondCalls;rank5SecondDead+=R.secondDead;rank5Double+=R.doubleFieldTests;let saw=false;
 for(let mask=0;mask<32;mask++){let X=Array.from({length:d},(_,i)=>BigInt(1+(mask>>i&1))),PP=P.map(x=>[Number(dot(x.map(BigInt),X))]),QQ=Q.map(x=>[Number(dot(x.map(BigInt),X))]),rows=grouped(PP,QQ),C=[1];let ok=false;function rec(i){if(i===P.length){let M=matrix(rows,PP,QQ,C,3,[]);return !!M&&consistentOnly(M,3,Q.length);}for(let w of [1,2]){C.push(w);let t=rec(i+1);C.pop();if(t)return true;}return false;}ok=rec(1);rank5Checks++;if(!ok)continue;saw=true;rank5Positive++;assert(R.consistent||R.candidates.some(e=>dot(plus(P[e.left[0]],Q[e.left[1]]).map(BigInt),X)===dot(plus(P[e.right[0]],Q[e.right[1]]).map(BigInt),X)),'rank-five second disjunction lost solution');}
 if(known){assert(saw,'known rank-five embedding');rank5Known++;}rank5Fixtures++;
}


// Independent extreme-ray oracle for a rank-three nonnegative kernel:
// supports of minimal nonnegative dependencies have size at most four.
function tripleOracle(V){let d=V[0].length,cover=Array(d).fill(false);function combinations(n,k,fn){function rec(a,i){if(a.length===k){fn(a);return;}for(let j=i;j<=n-k+a.length;j++)rec([...a,j],j+1);}rec([],0);}
 function determinant(A){if(!A.length)return 1n;if(A.length===1)return A[0][0];let s=0n;for(let i=0;i<A.length;i++)s+=(i%2?-1n:1n)*A[0][i]*determinant(A.slice(1).map(v=>v.filter((_,j)=>j!==i)));return s;}
 for(let n=1;n<=Math.min(4,d);n++)combinations(d,n,I=>{combinations(3,n-1,J=>{let w=I.map((_,i)=>(i%2?-1n:1n)*determinant(J.map(j=>I.filter((_,k)=>k!==i).map(k=>V[j][k]))));if(!w.some(Boolean)||!(w.every(x=>x>=0n)||w.every(x=>x<=0n)))return;if(V.some(row=>I.reduce((s,k,i)=>s+row[k]*w[i],0n)!==0n))return;for(let i=0;i<n;i++)if(w[i])cover[I[i]]=true;});});return cover.every(Boolean);}
let tripleControls=0,triplePositiveControls=0,tripleWide=0,tripleKnown=0,tripleFormControls=0;
for(let z=0;z<10000;z++){let d=4+rand(5),V=Array.from({length:3},()=>Array.from({length:d},()=>BigInt(rand(19)-9))),X=null;if(z%3===0){X=Array.from({length:d},(_,i)=>BigInt(i===d-1?1:1+rand(5)));for(let v of V)v[d-1]=-dot(v.slice(0,-1),X.slice(0,-1));}
 if(z%7===0){V=V.map((v,i)=>v.map(x=>x*(100000000000000003n+BigInt(2*i))));tripleWide++}
 let R=tripleGeometry(...V);if(!R.pivot)continue;assert(R.ok===tripleOracle(V),'independent triple kernel oracle');tripleControls++;triplePositiveControls+=+R.ok;
 if(X){assert(R.ok,'known positive triple');tripleKnown++;let forms=[];for(let j=0;j<6;j++){let u=Array.from({length:d},()=>BigInt(rand(15)-7)),v=dot(u,X);if(v<0n)u=u.map(x=>-x);forms.push({v:u,strict:v!==0n});}assert(tripleForms(...V,R.pivot,forms),'known triple form evaluation');tripleFormControls+=forms.length;}}


// Direct positive-vector checks for projected forms and independent
// exact two-form image feasibility by ratios of complementary rays.
let rayFixtures=0,rayKnown=0,rayReject=0,rayCover=0,rayTestStats={rayContexts:0,rayGenerators:0,rayFormTests:0,raySingleDead:0,rayPairTests:0,rayPairDead:0};
for(let z=0;z<3000;z++){let d=4+rand(5),V=Array.from({length:3},()=>Array.from({length:d},()=>BigInt(rand(17)-8))),X=null;if(z%2===0){X=Array.from({length:d},(_,i)=>BigInt(i===d-1?1:1+rand(5)));for(let v of V)v[d-1]=-dot(v.slice(0,-1),X.slice(0,-1));}
 let T=tripleGeometry(...V);if(!T.ok||!T.pivot)continue;let R=tripleRays(V),cover=Array(d).fill(false);for(let r of R)for(let i of r.I)cover[i]=true;assert(cover.every(Boolean),'positive triple extreme ray cover');rayCover+=d;let forms=Array.from({length:4},()=>{let v=Array.from({length:d},()=>BigInt(rand(15)-7)),s=true;if(X){let y=dot(v,X);if(y<0n)v=v.map(x=>-x);s=y!==0n;}return{v,strict:s};});let ok=formRays(V,forms,rayTestStats);if(X){assert(ok,'known common positive forms');rayKnown++;}if(!ok)rayReject++;rayFixtures++;}


// Independent test of the strict two-form image cone. For a pair of
// rays solve two exact rational inequalities for a convex weight in [0,1].
function strictPairOracle(a,b){let cmp=(x,y)=>x[0]*y[1]-y[0]*x[1];for(let i=0;i<a.length;i++)for(let j=i;j<a.length;j++){let L=[0n,1n],U=[1n,1n],ls=false,us=false,ok=true;for(let v of [a,b]){let k=v[i]-v[j],c=v[j];if(!k){if(c<=0n){ok=false;break;}continue;}if(k>0n){let x=[-c,k],r=cmp(x,L);if(r>=0n){L=x;ls=true;}}else{let x=[c,-k],r=cmp(x,U);if(r<=0n){U=x;us=true;}}}let r=cmp(L,U);if(ok&&(r<0n||r===0n&&!ls&&!us))return true;}return false;}
let pairImageControls=0,pairImagePositive=0;for(let z=0;z<12000;z++){let n=1+rand(9),a=Array.from({length:n},()=>BigInt(rand(25)-12)),b=Array.from({length:n},()=>BigInt(rand(25)-12));if(z%7===0){a=a.map(x=>x*100000000000000003n);b=b.map(x=>x*100000000000000007n);}let ok=a.some((x,i)=>x>0n&&b[i]>0n);if(!ok)for(let p=0;p<n;p++)if(a[p]>0n&&b[p]<=0n)for(let q=0;q<n;q++)if(a[q]<=0n&&b[q]>0n&&a[p]*b[q]>a[q]*b[p])ok=true;assert(ok===strictPairOracle(a,b),'independent two-form positivity interval');pairImageControls++;pairImagePositive+=+ok;}

const out={pairImageControls,pairImagePositive,rayFixtures,rayKnown,rayReject,rayCover,rayTestStats,tripleControls,triplePositiveControls,tripleWide,tripleKnown,tripleFormControls,rank5Fixtures,rank5Checks,rank5Positive,rank5Second,rank5SecondDead,rank5Double,rank5Known,pairControls,pairPositiveControls,pairWide,pairActual,controls,consistent,dual,edges,zero,known,knownFour,ratioFixtures,ratioChecks,ratioPositive,ratioRejected,ratioKnown,planeFixtures,actualEvaluations,actualPositive,actualPlanePositive,knownPlane,actualDistinctRays,planeClosed,coneFixtures,coneChecks,conePositive,coneKnown,coneFacets,rank4Fixtures,rank4Checks,rank4Positive,rank4Known,rank4ChildContexts,rank4ChildChecks,rank4ChildDead,inheritedChecks,inheritedRows};
if(typeof module!=='undefined'){module.exports={obligation,groups:grouped,controls:out};if(typeof require!=='function'||require.main===module)console.log(JSON.stringify(out));}
