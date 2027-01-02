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
function makeContext(rows,positive=[],weak=[],stats,childCap=4){
 let G=geometry(rows,positive,weak);stats.geometryTested+=G.tested;stats.geometryDead+=G.rejected;
 let low=rankAtMost2(rows.map(r=>r.v)),space=low?null:rank3space(rows.map(r=>r.v)),children=new Map,planeCache=new Map,lineCache=new Map,planeBudget=30000;
 let L=space?[...G.lines].filter(([,v])=>v).map(([k])=>({k,v:space.project(k.split(',').map(BigInt))})):[],lineMap=new Map(L.map(x=>[x.k,x.v])),Ps=space?positive.filter(space.contains).map(space.project):[],Ws=space?weak.filter(space.contains).map(space.project):[],projectedRows=space?rows.map(r=>space.project(r.v)):[];
 function planeValid(n){let pos=space.positiveRay(n),neg=space.positiveRay(n.map(x=>-x));if(!pos&&!neg)return false;for(let v of Ps){let z=dot(n,v);if(z<=0n)pos=false;if(z>=0n)neg=false;if(!pos&&!neg)return false;}for(let v of Ws){let z=dot(n,v);if(z<0n)pos=false;if(z>0n)neg=false;if(!pos&&!neg)return false;}return true;}
 function through(k){if(lineCache.has(k))return lineCache.get(k);let g=lineMap.get(k),list=[],seen=new Set;for(let h of L){if(h.k===k)continue;let n=normal(cross(g,h.v));if(!n)continue;let z=key(n);if(seen.has(z))continue;seen.add(z);if(!planeCache.has(z)){if(--planeBudget<0){lineCache.set(k,null);stats.rank3Skipped++;return null;}stats.planeGeometryTests++;if(!planeValid(n)){stats.planeGeometryDead++;planeCache.set(z,null);}else{let C=new Map,components=projectedRows.map((v,i)=>{let k=String(dot(n,v));if(!C.has(k))C.set(k,i);return C.get(k);});planeCache.set(z,components);}}let comp=planeCache.get(z);if(comp){list.push({key:z,components:comp});if(list.length>256){lineCache.set(k,null);stats.rank3Skipped++;return null;}}}lineCache.set(k,list);return list;}
 // A maximal coarsening conditional on g, using every line compatible
 // with both the positive orthant and the individual projected forms.
 const compatLines=[...G.lines].filter(([,e])=>e).map(([k,e])=>({k,e,v:k.split(',').map(BigInt)})),compatMap=new Map(compatLines.map(x=>[x.k,x])),pairCache=new Map,compatForms=[...positive.map(v=>({v:v.map(BigInt),strict:true})),...weak.map(v=>({v:v.map(BigInt),strict:false}))],neighborhood=new Map,neighborLists=new Map,doubleNeighborhood=new Map,singleData=new Map,doubleLists=new Map,doubleExact=new Map,doubleClasses=new Map,thirdCache=new Map,thirdClasses=new Map;
 function linked(k,h){if(k===h)return true;let id=k<h?k+'|'+h:h+'|'+k;if(pairCache.has(id))return pairCache.get(id);let a=compatMap.get(k).v,b=compatMap.get(h).v;stats.pairGeometryTests++;let ok=pairPositive(a,b);if(ok)ok=pairForms(a,b,compatForms);if(!ok)stats.pairGeometryDead++;pairCache.set(id,ok);return ok;}
 function neighborhoodOf(k){if(neighborhood.has(k))return neighborhood.get(k);let es=[],list=[];for(let h of compatLines)if(linked(k,h.k)){es.push(...h.e);list.push(h);}let C=lineComponents(rows.length,es);neighborhood.set(k,C);neighborLists.set(k,list);stats.pairContexts++;return C;}
 function oneLine(k){if(singleData.has(k))return singleData.get(k);neighborhoodOf(k);let C=lineComponents(rows.length,G.lines.get(k)),id=new Map,ids=C.map(x=>{if(!id.has(x))id.set(x,id.size);return id.get(x);}),edges=[];for(let h of neighborLists.get(k))if(h.k!==k)for(let e of h.e)if(ids[e.i]!==ids[e.j])edges.push({i:ids[e.i],j:ids[e.j],k:h.k,v:e.v});let R={C,ids,G:{pairs:edges}};singleData.set(k,R);return R;}
 function triple(k,h,l){if(k===l||h===l)return true;let a=compatMap.get(k).v,b=compatMap.get(h).v,c=compatMap.get(l).v;stats.tripleGeometryTests++;let R=tripleGeometry(a,b,c);if(!R.ok){stats.triplePosDead++;return false;}if(!R.pivot)stats.tripleDependent++;else if(!tripleForms(a,b,c,R.pivot,compatForms)){stats.tripleFormDead++;return false;}return true;}
 function pairID(k,h){return k<h?k+'|'+h:h+'|'+k;}
 function spanData(k,h){let g=compatMap.get(k).v,f=compatMap.get(h).v,i=g.findIndex(Boolean),j=g.findIndex((x,t)=>g[i]*f[t]!==f[i]*x),D=g[i]*f[j]-g[j]*f[i];assert(D!==0n,'two independent lines');let project=v=>{let A=v[i]*f[j]-v[j]*f[i],B=g[i]*v[j]-g[j]*v[i];return v.map((x,t)=>D*x-A*g[t]-B*f[t]);},V=rows.map(r=>project(r.v.map(BigInt))),ids=new Map,C=V.map(v=>{let k=key(v);if(!ids.has(k))ids.set(k,ids.size);return ids.get(k);});return{C,V,project,low:rankAtMost2(V)};}
 function doubleOf(k,h){let id=pairID(k,h);if(doubleNeighborhood.has(id))return doubleNeighborhood.get(id);let S=spanData(k,h),z=key(S.C),old=doubleClasses.get(z);if(old){stats.doubleClassDuplicate++;doubleNeighborhood.set(id,old.C);doubleLists.set(id,old.list);doubleExact.set(id,old.S);return old.C;}if(doubleClasses.size>=64)return null;
  // The exact partition identifies the conditioned two-space. Use all
  // admitted original lines inside it, not just the triggering basis.
  let inside=compatLines.filter(l=>S.project(l.v).every(x=>!x)).sort((a,b)=>a.k<b.k?-1:a.k>b.k?1:0);assert(inside.length>=2,'conditioned span generators');let dead=false;for(let i=0;i<inside.length&&!dead;i++)for(let j=i+1;j<inside.length;j++)if(!linked(inside[i].k,inside[j].k)){dead=true;break;}
  if(dead){doubleClasses.set(z,{C:false,list:[],S});doubleNeighborhood.set(id,false);stats.doubleSpanDead++;return false;}
  let a=inside[0].k,b=inside[1].k;neighborhoodOf(a);let es=[],list=[];for(let l of neighborLists.get(a)){let ok=true;for(let g of inside)if(g.k!==a&&!linked(g.k,l.k)){ok=false;break;}if(ok&&triple(a,b,l.k)){es.push(...l.e);list.push(l);}}
  let parts=lineComponents(rows.length,es),ids=new Map,C=parts.map(x=>{if(!ids.has(x))ids.set(x,ids.size);return ids.get(x);}),edges=[];for(let l of list)for(let e of l.e)if(S.C[e.i]!==S.C[e.j])edges.push({i:S.C[e.i],j:S.C[e.j],k:l.k,v:e.v});S.G={pairs:edges};doubleClasses.set(z,{C,list,S});doubleNeighborhood.set(id,C);doubleLists.set(id,list);doubleExact.set(id,S);stats.doubleContexts++;stats.exactDoubleContexts++;return C;}
 function exactDouble(k,h){let id=pairID(k,h);assert(doubleExact.has(id),'double span data');return doubleExact.get(id);}
 function thirdOf(k,h,l,S){let id=[k,h,l].sort().join('|');if(thirdCache.has(id))return thirdCache.get(id);let C;
  if(S.low){let f=normal(S.project(compatMap.get(l).v));assert(f,'third direction independent');let i=f.findIndex(Boolean),u=f[i],M=new Map;C=S.V.map(v=>{let z=key(v.map((x,j)=>u*x-v[i]*f[j]));if(!M.has(z))M.set(z,M.size);return M.get(z);});}
  else{if(thirdClasses.size>=32)return null;let es=[];for(let x of doubleLists.get(pairID(k,h)))if(linked(l,x.k)&&triple(k,l,x.k)&&triple(h,l,x.k))es.push(...x.e);C=lineComponents(rows.length,es);}
  let idMap=new Map;C=C.map(x=>{if(!idMap.has(x))idMap.set(x,idMap.size);return idMap.get(x);});let z=key(C);if(thirdClasses.has(z)){let R=thirdClasses.get(z);thirdCache.set(id,R);stats.thirdClassDuplicate++;return R;}if(thirdClasses.size>=32)return null;thirdClasses.set(z,C);thirdCache.set(id,C);if(S.low)stats.exactThirdContexts++;else stats.relaxedThirdContexts++;return C;}


 function child(k){if(children.has(k))return children.get(k);if(children.size>=childCap)return null;
  let g=k.split(',').map(BigInt),h=g.findIndex(Boolean),u=g[h],vectors=[...rows.map(r=>r.v),...positive,...weak].map(v=>v.map((x,j)=>u*BigInt(x)-BigInt(v[h])*g[j])),D=vectors.flat().reduce(gcd,0n)||1n;
  let V=vectors.map(v=>v.map(x=>Number(x/D)));if(V.some(v=>v.some(x=>!Number.isSafeInteger(x)))){stats.childOverflow++;return null;}
  let P=V.slice(rows.length,rows.length+positive.length),W=V.slice(rows.length+positive.length),newRows=[],C=new Map,components=V.slice(0,rows.length).map((v,i)=>{let k=key(v);if(!C.has(k)){C.set(k,newRows.length);newRows.push({v,pair:rows[i].pair});}return C.get(k);});
  let out={rows:newRows,components,ctx:makeContext(newRows,P,W,stats,0)};children.set(k,out);stats.childContexts++;return out;}
 return{rows,G,low,space,through,child,childCap,neighborhoodOf,oneLine,doubleOf,exactDouble,thirdOf};
}
function dualDisjunction(M,p,n,G){
 let A=M.map(x=>x.slice()),m=A.length,Y=Array.from({length:m},(_,i)=>{let v=new Int8Array(m);v[i]=1;return v;}),k=0;
 for(let col=0;col<n;col++){let r=k;while(r<m&&!A[r][col])r++;if(r===m)continue;[A[k],A[r]]=[A[r],A[k]];[Y[k],Y[r]]=[Y[r],Y[k]];let inv=1;while(mod(inv*A[k][col],p)!==1)inv++;if(inv!==1){for(let j=col;j<=n;j++)A[k][j]=mod(A[k][j]*inv,p);for(let j=0;j<m;j++)Y[k][j]=mod(Y[k][j]*inv,p);}
 for(let i=k+1;i<m;i++)if(A[i][col]){let c=A[i][col];for(let j=col;j<=n;j++)A[i][j]=mod(A[i][j]-c*A[k][j],p);for(let j=0;j<m;j++)Y[i][j]=mod(Y[i][j]-c*Y[k][j],p);}k++;}
 let best=null,dual=null;for(let i=k;i<m;i++)if(A[i][n]){let cand=candidates(G,Y[i]);if(best===null||cand.size<best.size){best=cand;dual=Y[i];if(!cand.size)break;}}
 if(best===null)return null;for(let j=0;j<=n;j++){let z=0;for(let i=0;i<m;i++)z=mod(z+dual[i]*M[i][j],p);assert(j<n?z===0:z!==0,'dual witness');}
 best.dualData={Y:Y.slice(k),B:Int8Array.from(A.slice(k),x=>x[n])};return best;
}
// Greedy block contraction of zero-certificate rows. Maintain an
// inconsistent quotient and return the complement of accepted line groups.
// Complete annihilator of the original coefficient matrix. For row-group
// contractions consistency is equivalent to inclusion of B in the span
// of dual-coordinate differences; fixed rows are never contracted.
function rankSpan(p,dim){let inv=Array(p).fill(0);for(let a=1;a<p;a++)for(let b=1;b<p;b++)if(a*b%p===1)inv[a]=b;
 function reduce(V,v){let x=v.slice();for(let i=0;i<dim;i++)if(x[i]&&V[i]){let c=x[i],a=V[i];for(let j=i;j<dim;j++)x[j]=(x[j]-c*a[j]+p*p)%p;}return x;}
 function insert(V,v){let x=reduce(V,v),i=x.findIndex(Boolean);if(i<0)return 0;let c=inv[x[i]];if(c!==1)for(let j=i;j<dim;j++)x[j]=x[j]*c%p;V[i]=x;return 1;}
 return{reduce,insert};}
// Exact minimum group-weight affine dual code on a bounded effective
// dimension. Every functional has normalization h.B=1.
function minCode(p,B,D,vectors,keep,stats,goal,maxPoints=729){
 let d=B.length,R=rankSpan(p,d),V=Array(d).fill(null);R.insert(V,B);let keys=[...D.keys()],cnt=1;for(let k of keys){for(let v of vectors(k))cnt+=R.insert(V,v);if(cnt===d)break;}
 let I=V.map((v,i)=>v?i:null).filter(x=>x!==null),B0=Int8Array.from(I,i=>B[i]);d=I.length;stats.minCodeDimension=(stats.minCodeDimension??0)+d;let N=p**(d-1);if(N>maxPoints){stats.minCodeSkipped=(stats.minCodeSkipped??0)+1;return keep;}
 stats.minCodeCalls=(stats.minCodeCalls??0)+1;stats.minCodeBefore=(stats.minCodeBefore??0)+keep.size;
 let R0=rankSpan(p,d),unique=[],U=new Map,groups=[];for(let k of keys){let V=Array(d).fill(null);for(let v of vectors(k))R0.insert(V,Int8Array.from(I,i=>v[i]));let ids=V.filter(Boolean).map(v=>{let z=key(v),j=U.get(z);if(j===undefined){j=unique.length;U.set(z,j);unique.push(v);}return j;});groups.push({k,ids});}
 groups.sort((a,b)=>b.ids.length-a.ids.length);let a=B0.findIndex(Boolean),inv=1;while((inv*B0[a])%p!==1)inv++;let h=new Int8Array(d),seen=new Uint32Array(unique.length),nz=new Uint8Array(unique.length),stamp=0,best=keep,stopped=false;
 function check(){let t=1;for(let j=0;j<d;j++)if(j!==a)t-=h[j]*B0[j];h[a]=mod(t*inv,p);stamp++;stats.minCodePoints=(stats.minCodePoints??0)+1;let active=[];outer:for(let g of groups){for(let i of g.ids){if(seen[i]!==stamp){let x=0,v=unique[i];for(let j=0;j<d;j++)x+=h[j]*v[j];nz[i]=+(x%p!==0);seen[i]=stamp;}if(nz[i]){active.push(g.k);if(active.length>=best.size)return;continue outer;}}}if(active.length<best.size){let S=new Set(active);best=new Map([...D].filter(([k])=>S.has(k)));if(goal>0&&best.size<=goal)stopped=true;}}
 function rec(i){if(stopped)return;if(i===d){check();return;}if(i===a){rec(i+1);return;}for(let x=0;x<p&&!stopped;x++){h[i]=x;rec(i+1);}}
 if(best.size>0)rec(0);if(!stopped)stats.minCodeExact=(stats.minCodeExact??0)+1;else stats.minCodeEarly=(stats.minCodeEarly??0)+1;
 stats.minCodeAfter=(stats.minCodeAfter??0)+best.size;if(best.size<keep.size)stats.minCodeShrunk=(stats.minCodeShrunk??0)+1;
 return best;
}
function compactDisjunction(M,p,n,m,G,D,stats,cap=24,goal=12){
 let data=D.dualData;assert(data,'full dual basis data');let {Y,B}=data,dim=B.length,R=rankSpan(p,dim),base=Array(dim).fill(null),by=new Map,cols=Array.from({length:m},(_,i)=>Int8Array.from(Y,y=>y[i])),diff=(i,j)=>Int8Array.from(cols[i],(v,t)=>mod(v-cols[j][t],p));
 for(let e of G.pairs){if(!by.has(e.k))by.set(e.k,[]);by.get(e.k).push(e);}
 let C=lineComponents(m,G.pairs.filter(e=>!D.has(e.k)));for(let i=0;i<m;i++)if(i!==C[i])R.insert(base,diff(i,C[i]));
 assert(R.reduce(base,B).some(Boolean),'certificate-constant initial dual span');
 // Project once by the initial accepted span; residual coordinates are
 // those of its free columns, with exact equality of quotient spans.
 let free=base.map((v,i)=>v?null:i).filter(x=>x!==null),column=cols.map(c=>{let x=R.reduce(base,c);return Int8Array.from(free,i=>x[i]);}),b0=R.reduce(base,B);B=Int8Array.from(free,i=>b0[i]);dim=free.length;R=rankSpan(p,dim);base=Array(dim).fill(null);
 stats.compNullity=(stats.compNullity??0)+dim;stats.compInitialDimension=(stats.compInitialDimension??0)+Y.length;
 let keep=new Map(D),bad=new Set,budget=cap,relative=new Map;function vectors(k){if(relative.has(k))return relative.get(k);let A=(by.get(k)??[]).map(e=>Int8Array.from(column[e.i],(v,t)=>mod(v-column[e.j][t],p)));relative.set(k,A);return A;}
 function test(keys){let trial=base.slice(),n=0;for(let k of keys)for(let v of vectors(k))n+=R.insert(trial,v);
  if(!n){for(let k of keys)keep.delete(k);stats.compRedundant+=keys.length;return true;}
  stats.compTests++;if(!R.reduce(trial,B).some(Boolean)){if(keys.length===1)bad.add(keys[0]);return false;}
  base=trial;for(let k of keys)keep.delete(k);stats.compAccepted+=keys.length;stats.compRankGrowth=(stats.compRankGrowth??0)+n;return true;}
 function attempt(keys){if(!keys.length||keep.size<=goal||!budget)return;let before=stats.compTests,ok=test(keys);if(stats.compTests!==before)budget--;if(!ok&&keys.length>1){let j=keys.length>>1;attempt(keys.slice(0,j));attempt(keys.slice(j));}}
 let keys=[...D.keys()].sort((a,b)=>(by.get(a)?.length??0)-(by.get(b)?.length??0)),mid=keys.length>>1;attempt(keys.slice(0,mid));attempt(keys.slice(mid));
 // The capped block phase is followed by a complete single-block scan;
 // a rejected singleton stays rejected under every larger accepted span.
 if(keep.size>goal){stats.compFullScans=(stats.compFullScans??0)+1;for(let k of keys)if(keep.has(k)&&!bad.has(k)){let n=keep.size;test([k]);if(n>keep.size)stats.compExtra=(stats.compExtra??0)+1;if(keep.size<=goal)break;}}
 if(keep.size>goal)keep=minCode(p,B,D,vectors,keep,stats,goal);if(keep.size>goal)stats.compCap++;stats.compAfter+=keep.size;if(keep.size<=goal)stats.compResolved++;
 if(goal===0){let edges=G.pairs.filter(e=>!keep.has(e.k));assert(!consistentOnly(coarsen(M,n,p,lineComponents(m,edges)),p,n),'final rank span inconsistent');for(let k of keep.keys()){let e=[...edges,...(by.get(k)??[])];assert(consistentOnly(coarsen(M,n,p,lineComponents(m,e)),p,n),'complete scan residual inclusion minimal');}}
 return keep;
}
function eliminate(M,p,n,ctx,stats,depth=0){let {rows,G,low,space}=ctx;if(!consistentOnly(M,p,n)){}else return{consistent:true};
 if(!consistentOnly(coarsen(M,n,p,G.components),p,n)){stats.componentDead++;return{consistent:false,candidates:new Map};}
 let best=dualDisjunction(M,p,n,G);assert(best!==null,'inconsistent field');
 let keep=new Map,fieldCache=new Map,thirdFieldCache=new Map,doubleFieldCache=new Map;
 for(let [k,e]of best){if(low||space){stats.lineTests++;if(consistentOnly(coarsen(M,n,p,lineComponents(rows.length,G.lines.get(k))),p,n)){keep.set(k,e);continue;}stats.lineDead++;if(low)continue;
  let planes=ctx.through(k);if(!planes){keep.set(k,e);continue;}let ok=false;for(let X of planes){if(!fieldCache.has(X.key)){stats.planeFieldTests++;let pass=consistentOnly(coarsen(M,n,p,X.components),p,n);fieldCache.set(X.key,pass);if(pass)stats.planeFieldPass++;}if(fieldCache.get(X.key)){ok=true;break;}}if(ok)keep.set(k,e);
 }else if(depth===0&&ctx.childCap){stats.pairFieldTests++;if(!consistentOnly(coarsen(M,n,p,ctx.neighborhoodOf(k)),p,n)){stats.pairFieldDead++;continue;}let C=ctx.child(k);if(!C){
   // No expensive projected child available. Derive a second necessary
   // disjunction directly from the one-line field quotient; test its
   // members by intersecting the two positive compatibility neighborhoods.
   stats.secondCalls++;let S=ctx.oneLine(k),D=dualDisjunction(coarsen(M,n,p,S.C),p,n,S.G);
   if(D===null){stats.secondConsistent++;stats.childUnknown++;keep.set(k,e);continue;}
   if(D.size>12){stats.compCalls++;stats.compBefore+=D.size;D=compactDisjunction(coarsen(M,n,p,S.C),p,n,Math.max(...S.ids)+1,S.G,D,stats);if(D.size>12){stats.secondWide++;stats.childUnknown++;keep.set(k,e);continue;}}
   let pass=false;for(let h of D.keys()){let F=ctx.doubleOf(k,h);if(F===false)continue;if(!F){stats.doubleCap++;pass=true;break;}stats.doubleFieldTests++;let id=key(F),okDouble;if(doubleFieldCache.has(id)){stats.doubleFieldCacheHits++;okDouble=doubleFieldCache.get(id);}else{stats.doubleUniqueFields++;okDouble=consistentOnly(coarsen(M,n,p,F),p,n);doubleFieldCache.set(id,okDouble);}if(okDouble){stats.doubleFieldPass++;stats.thirdCalls++;let S=ctx.exactDouble(k,h),E=dualDisjunction(coarsen(M,n,p,S.C),p,n,S.G);if(E===null){stats.exactDoubleConsistent++;pass=true;break;}if(E.size>8){stats.thirdCompCalls++;let cs={compTests:0,compAccepted:0,compRedundant:0,compCap:0,compAfter:0,compResolved:0};stats.thirdCompBefore+=E.size;E=compactDisjunction(coarsen(M,n,p,S.C),p,n,Math.max(...S.C)+1,S.G,E,cs,16,8);stats.thirdCompAfter+=E.size;stats.thirdCompTests+=cs.compTests;stats.thirdCompResolved+=cs.compResolved;for(let k of ['minCodeDimension','minCodeSkipped','minCodeCalls','minCodeBefore','minCodePoints','minCodeExact','minCodeEarly','minCodeAfter','minCodeShrunk','compNullity','compInitialDimension','compRankGrowth','compFullScans','compExtra'])stats[k]+=cs[k]??0;if(E.size>8){stats.thirdWide++;pass=true;break;}}let ok=false;for(let l of E.keys()){let X=ctx.thirdOf(k,h,l,S);if(!X){stats.thirdCap++;ok=true;break;}stats.thirdFieldTests++;let id=key(X),v;if(thirdFieldCache.has(id)){stats.thirdFieldCacheHits++;v=thirdFieldCache.get(id);}else{stats.thirdUniqueFields++;v=consistentOnly(coarsen(M,n,p,X),p,n);thirdFieldCache.set(id,v);}if(v){stats.thirdFieldPass++;ok=true;break;}}if(ok){pass=true;break;}stats.thirdDead++;}}
   if(!pass){stats.secondDead++;continue;}stats.childUnknown++;keep.set(k,e);continue;
  }stats.childChecks++;let H=eliminate(coarsen(M,n,p,C.components),p,n,C.ctx,stats,1);if(H.consistent||H.candidates.size){keep.set(k,e);}else stats.childDead++;
 }else keep.set(k,e);}
 if(!keep.size){if(low)stats.rankDead++;if(space)stats.rank3Dead++;}
 return{consistent:false,candidates:keep};
}
function obligation(P,Q,p=3,constraints=[],positive=[],weak=[]){let rows=grouped(P,Q),all=new Map,tests=0,dead=0,stats={minCodeDimension:0,minCodeSkipped:0,minCodeCalls:0,minCodeBefore:0,minCodePoints:0,minCodeExact:0,minCodeEarly:0,minCodeAfter:0,minCodeShrunk:0,compNullity:0,compInitialDimension:0,compRankGrowth:0,compFullScans:0,compExtra:0,doubleClassDuplicate:0,doubleSpanDead:0,doubleFieldCacheHits:0,doubleUniqueFields:0,thirdClassDuplicate:0,thirdFieldCacheHits:0,thirdUniqueFields:0,thirdCompCalls:0,thirdCompBefore:0,thirdCompAfter:0,thirdCompTests:0,thirdCompResolved:0,thirdCalls:0,exactDoubleContexts:0,exactDoubleConsistent:0,thirdWide:0,thirdCap:0,thirdFieldTests:0,thirdFieldPass:0,thirdDead:0,exactThirdContexts:0,relaxedThirdContexts:0,compCalls:0,compBefore:0,compAfter:0,compTests:0,compAccepted:0,compRedundant:0,compCap:0,compResolved:0,tripleGeometryTests:0,triplePosDead:0,tripleFormDead:0,tripleDependent:0,secondCalls:0,secondConsistent:0,secondWide:0,secondDead:0,doubleContexts:0,doubleCap:0,doubleFieldTests:0,doubleFieldPass:0,pairGeometryTests:0,pairGeometryDead:0,pairContexts:0,pairFieldTests:0,pairFieldDead:0,geometryTested:0,geometryDead:0,componentDead:0,lineTests:0,lineDead:0,rankDead:0,planeGeometryTests:0,planeGeometryDead:0,planeFieldTests:0,planeFieldPass:0,rank3Dead:0,rank3Skipped:0,childContexts:0,childChecks:0,childDead:0,childUnknown:0,childOverflow:0},ctx=makeContext(rows,positive,weak,stats);let coeff=[1];function rec(i){if(i===P.length){tests++;let M=matrix(rows,P,Q,coeff,p,constraints);if(!M){dead++;return false;}let r=eliminate(M,p,Q.length,ctx,stats);if(r.consistent)return true;for(let[k,v]of r.candidates)all.set(k,v);if(!r.candidates.size)dead++;return false;}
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


// Independently verify that a compressed disjunction remains necessary
// for every actually consistent coarsening in small arbitrary affine
// systems and line-group graphs, not just the arithmetic fixtures.
let compressionFixtures=0,compressionSubsets=0,compressionConsistent=0,compressionShrunk=0,compressionStats={compCalls:0,compBefore:0,compAfter:0,compTests:0,compAccepted:0,compRedundant:0,compCap:0,compResolved:0};
for(let z=0;z<1500;z++){let m=3+rand(6),n=1+rand(4),p=3,rows=Array.from({length:m+1},()=>Int8Array.from({length:n+1},()=>rand(p))),pairs=[],E=2+rand(7);for(let k=0;k<E;k++)for(let j=0;j<1+rand(3);j++){let a=rand(m),b=rand(m);if(a===b)continue;pairs.push({i:Math.min(a,b),j:Math.max(a,b),k:String(k),v:{k}});}let G={pairs},D=dualDisjunction(rows,p,n,G);if(D===null)continue;let C=compactDisjunction(rows,p,n,m,G,D,compressionStats,24,0);if(C.size<D.size)compressionShrunk++;for(let mask=0;mask<1<<E;mask++){let ed=pairs.filter(e=>mask>>Number(e.k)&1),M=coarsen(rows,n,p,lineComponents(m,ed));compressionSubsets++;if(!consistentOnly(M,p,n))continue;compressionConsistent++;assert([...C.keys()].some(k=>mask>>Number(k)&1),'compressed disjunction lost actual coarsening');}compressionFixtures++;}


// Independent exact double-quotient partition verification: a pair of
// labels coalesces iff its difference lies in the span of the two
// original equality rows, checked by all three-row minors.
let exactDoubleControls=0,exactDoublePairs=0;
for(let z=0;z<1500;z++){let d=3+rand(5),g=Array.from({length:d},()=>BigInt(rand(15)-7)),h=Array.from({length:d},()=>BigInt(rand(15)-7)),i=g.findIndex(Boolean);if(i<0)continue;let j=g.findIndex((x,t)=>g[i]*h[t]!==h[i]*x);if(j<0)continue;let D=g[i]*h[j]-g[j]*h[i],P=Array.from({length:12},()=>Array.from({length:d},()=>BigInt(rand(21)-10)));for(let a=0;a<4;a++){let v=P[a],A=BigInt(rand(7)-3),B=BigInt(rand(7)-3);P.push(v.map((x,t)=>x+A*g[t]+B*h[t]));}
 let V=P.map(v=>{let A=v[i]*h[j]-v[j]*h[i],B=g[i]*v[j]-g[j]*v[i];return v.map((x,t)=>D*x-A*g[t]-B*h[t]);});for(let a=0;a<P.length;a++)for(let b=a+1;b<P.length;b++){let v=P[a].map((x,t)=>x-P[b][t]),dependent=true;for(let u=0;u<d;u++)for(let w=u+1;w<d;w++)for(let z=w+1;z<d;z++)if(det([g[u],g[w],g[z]],[h[u],h[w],h[z]],[v[u],v[w],v[z]]))dependent=false;assert((key(V[a])===key(V[b]))===dependent,'double quotient exact grouping');exactDoublePairs++;}exactDoubleControls++;}


// Exact span classifier on three original equality rows. Test changing
// their basis and a genuinely different span generated by supplied rows.
function project3(V,g,h,l){let d=g.length,I=null;outer:for(let i=0;i<d;i++)for(let j=i+1;j<d;j++)for(let k=j+1;k<d;k++)if(det([g[i],g[j],g[k]],[h[i],h[j],h[k]],[l[i],l[j],l[k]])){I=[i,j,k];break outer;}if(!I)return null;let a=I.map(i=>g[i]),b=I.map(i=>h[i]),c=I.map(i=>l[i]),D=det(a,b,c),M=new Map;return V.map(v=>{let x=I.map(i=>v[i]),A=det(x,b,c),B=det(a,x,c),C=det(a,b,x),z=key(v.map((u,i)=>D*u-A*g[i]-B*h[i]-C*l[i]));if(!M.has(z))M.set(z,M.size);return M.get(z);});}
let classFixtures=0,classSame=0,classDistinct=0,classRowChecks=0;
for(let z=0;z<1000;z++){let d=4+rand(4),g=Array.from({length:d},()=>BigInt(rand(17)-8)),h=Array.from({length:d},()=>BigInt(rand(17)-8)),l=Array.from({length:d},()=>BigInt(rand(17)-8)),u=Array.from({length:d},()=>BigInt(rand(17)-8)),V=[Array(d).fill(0n),g,h,l,u];for(let i=0;i<12;i++)V.push(Array.from({length:d},()=>BigInt(rand(17)-8)));let C=project3(V,g,h,l),D=project3(V,g,h,u);if(!C||!D||key(C)===key(D))continue;let A=g.map((x,i)=>x+2n*h[i]),B=h.map((x,i)=>x-3n*l[i]),E=project3(V,A,B,l);assert(key(C)===key(E),'same span canonical partition');assert(key(C)!==key(D),'different generated span');classFixtures++;classSame++;classDistinct++;let n=1+rand(5),p=3,M=Array.from({length:V.length+2},()=>Int8Array.from({length:n+1},()=>rand(p))),X=coarsen(M,n,p,C),Y=coarsen(M,n,p,E);assert(X.every((r,i)=>r.every((v,j)=>v===Y[i][j])),'same row quotient');classRowChecks+=X.length;}

let spanClassControls=0,spanClassPairs=0;for(let z=0;z<1200;z++){let d=3+rand(5),g=Array.from({length:d},()=>BigInt(rand(17)-8)),h=Array.from({length:d},()=>BigInt(rand(17)-8)),l=Array.from({length:d},()=>BigInt(rand(17)-8)),V=[Array(d).fill(0n),g,h,l,g.map((x,i)=>x+h[i])];for(let i=0;i<9;i++)V.push(Array.from({length:d},()=>BigInt(rand(17)-8)));function Q(g,h){let i=g.findIndex(Boolean);if(i<0)return null;let j=g.findIndex((x,t)=>g[i]*h[t]!==h[i]*x);if(j<0)return null;let D=g[i]*h[j]-g[j]*h[i],M=new Map;return V.map(v=>{let A=v[i]*h[j]-v[j]*h[i],B=g[i]*v[j]-g[j]*v[i],z=key(v.map((x,t)=>D*x-A*g[t]-B*h[t]));if(!M.has(z))M.set(z,M.size);return M.get(z);});}let A=Q(g,h),B=Q(h,g.map((x,i)=>x+3n*h[i])),C=Q(g,l);if(!A||!B||!C||key(A)===key(C))continue;assert(key(A)===key(B)&&key(A)!==key(C),'canonical two-space equality and distinction');spanClassControls++;spanClassPairs+=V.length*(V.length-1)/2;}

const out={spanClassControls,spanClassPairs,classFixtures,classSame,classDistinct,classRowChecks,exactDoubleControls,exactDoublePairs,compressionFixtures,compressionSubsets,compressionConsistent,compressionShrunk,compressionStats,tripleControls,triplePositiveControls,tripleWide,tripleKnown,tripleFormControls,rank5Fixtures,rank5Checks,rank5Positive,rank5Second,rank5SecondDead,rank5Double,rank5Known,pairControls,pairPositiveControls,pairWide,pairActual,controls,consistent,dual,edges,zero,known,knownFour,ratioFixtures,ratioChecks,ratioPositive,ratioRejected,ratioKnown,planeFixtures,actualEvaluations,actualPositive,actualPlanePositive,knownPlane,actualDistinctRays,planeClosed,coneFixtures,coneChecks,conePositive,coneKnown,coneFacets,rank4Fixtures,rank4Checks,rank4Positive,rank4Known,rank4ChildContexts,rank4ChildChecks,rank4ChildDead,inheritedChecks,inheritedRows};

let spanPrimeControls=0,spanSubsetControls=0,spanPrimeConsistent=0,spanPrimeMinimal=0;
for(let q of [2,3,5,7])for(let z=0;z<220;z++){let m=3+rand(6),n=1+rand(4),rows=Array.from({length:m+2},()=>Int8Array.from({length:n+1},()=>rand(q))),pairs=[],E=2+rand(7);for(let k=0;k<E;k++)for(let j=0;j<1+rand(3);j++){let a=rand(m),b=rand(m);if(a!==b)pairs.push({i:a,j:b,k:String(k),v:{k}});}let G={pairs},D=dualDisjunction(rows,q,n,G);if(!D)continue;let stats={compTests:0,compAccepted:0,compRedundant:0,compCap:0,compAfter:0,compResolved:0},C=compactDisjunction(rows,q,n,m,G,D,stats,2,0);spanPrimeControls++;spanPrimeMinimal+=C.size;for(let mask=0;mask<1<<E;mask++){let ed=pairs.filter(e=>mask>>Number(e.k)&1),X=coarsen(rows,n,q,lineComponents(m,ed)),ok=consistentOnly(X,q,n),Y=D.dualData,R=rankSpan(q,Y.B.length),B=Array(Y.B.length).fill(null);for(let e of ed)R.insert(B,Int8Array.from(Y.Y,y=>mod(y[e.i]-y[e.j],q)));assert(ok===!R.reduce(B,Y.B).some(Boolean),'exact rank vs full field consistency');if(ok){spanPrimeConsistent++;assert([...C.keys()].some(k=>mask>>Number(k)&1),'full span compaction necessary');}spanSubsetControls++;}}
let minCodeFixtures=0,minCodeSubsets=0,minCodeExactProof=0,minCodeActualShrink=0;
for(let p of [2,3,5,7])for(let z=0;z<300;z++){let m=3+rand(4),n=1+rand(4),M=Array.from({length:m+2},()=>Int8Array.from({length:n+1},()=>rand(p))),E=2+rand(7),pairs=[];for(let k=0;k<E;k++)for(let j=0;j<1+rand(3);j++){let a=rand(m),b=rand(m);if(a!==b)pairs.push({i:a,j:b,k:String(k),v:{k}});}let G={pairs},D=dualDisjunction(M,p,n,G);if(!D)continue;let Y=D.dualData.Y,B=D.dualData.B,by=new Map([...D.keys()].map(k=>[k,[]])),R=rankSpan(p,B.length),V=Array(B.length).fill(null);for(let e of pairs){let x=Int8Array.from(Y,y=>mod(y[e.i]-y[e.j],p));if(D.has(e.k))by.get(e.k).push(x);else R.insert(V,x);}let b=R.reduce(V,B),K=[...D.keys()];for(let k of K)by.set(k,by.get(k).map(x=>R.reduce(V,x)));let stats={},C=minCode(p,b,D,k=>by.get(k),D,stats,0,1e6),best=D.size;for(let mask=0;mask<1<<K.length;mask++){let keep=new Set(K.filter((_,i)=>mask>>i&1)),C0=lineComponents(m,pairs.filter(e=>!keep.has(e.k)));minCodeSubsets++;if(!consistentOnly(coarsen(M,n,p,C0),p,n))best=Math.min(best,keep.size);}assert(C.size===best,'exact min group weight vs all subsets');assert(!consistentOnly(coarsen(M,n,p,lineComponents(m,pairs.filter(e=>!C.has(e.k)))),p,n),'exact min code complement inconsistent');minCodeFixtures++;minCodeExactProof+=stats.minCodeExact??0;minCodeActualShrink+=+(C.size<D.size);}
Object.assign(out,{minCodeFixtures,minCodeSubsets,minCodeExactProof,minCodeActualShrink});
Object.assign(out,{spanPrimeControls,spanSubsetControls,spanPrimeConsistent,spanPrimeMinimal});
if(typeof module!=='undefined'){module.exports={obligation,groups:grouped,controls:out};if(typeof require!=='function'||require.main===module)console.log(JSON.stringify(out));}
