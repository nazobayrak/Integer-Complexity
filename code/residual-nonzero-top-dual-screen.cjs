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
let forcedTopTests=0,forcedTopDuals=0;
function consistentOnly(M,p,n){let A=M.map(x=>x.slice()),m=A.length,k=0;for(let col=0;col<n;col++){let r=k;while(r<m&&!A[r][col])r++;if(r===m)continue;[A[k],A[r]]=[A[r],A[k]];let inv=1;while(mod(inv*A[k][col],p)!==1)inv++;for(let j=col;j<=n;j++)A[k][j]=mod(A[k][j]*inv,p);for(let i=k+1;i<m;i++)if(A[i][col]){let c=A[i][col];for(let j=col;j<=n;j++)A[i][j]=mod(A[i][j]-c*A[k][j],p);}k++;}if(!A.slice(k).every(x=>!x[n]))return false; if(k&&A[k-1][n-1]&&!A[k-1][n]&&A[k-1].slice(0,n-1).every(x=>!x)){forcedTopTests++;return false;}return true;}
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
 let top=false;if(best===null){if(!k||!A[k-1][n-1]||A[k-1][n]||A[k-1].slice(0,n-1).some(Boolean))return null;dual=Y[k-1];best=candidates(G,dual);top=true;forcedTopDuals++;}for(let j=0;j<=n;j++){let z=0;for(let i=0;i<m;i++)z=mod(z+dual[i]*M[i][j],p);assert(top?z===+(j===n-1):j<n?z===0:z!==0,'dual witness');}
 return best;
}
// Greedy block contraction of zero-certificate rows. Maintain an
// inconsistent quotient and return the complement of accepted line groups.
function compactDisjunction(M,p,n,m,G,D,stats,cap=24,goal=12){
 let by=new Map;for(let e of G.pairs){if(!by.has(e.k))by.set(e.k,[]);by.get(e.k).push(e);}let C=lineComponents(m,G.pairs.filter(e=>!D.has(e.k))),keep=new Map(D),budget=cap;
 assert(!consistentOnly(coarsen(M,n,p,C),p,n),'certificate-constant initial quotient');
 function merged(keys){let E=C.map((j,i)=>({i,j}));for(let k of keys)E.push(...(by.get(k)??[]));return lineComponents(m,E);}
 function same(A,B){let map=new Map,rev=new Map;for(let i=0;i<A.length;i++){if(map.has(A[i])&&map.get(A[i])!==B[i]||rev.has(B[i])&&rev.get(B[i])!==A[i])return false;map.set(A[i],B[i]);rev.set(B[i],A[i]);}return true;}
 function attempt(keys){if(!keys.length||keep.size<=goal||!budget)return;let N=merged(keys);if(same(C,N)){for(let k of keys)keep.delete(k);stats.compRedundant+=keys.length;return;}budget--;stats.compTests++;
  if(!consistentOnly(coarsen(M,n,p,N),p,n)){C=N;for(let k of keys)keep.delete(k);stats.compAccepted+=keys.length;return;}
  if(keys.length>1){let j=keys.length>>1;attempt(keys.slice(0,j));attempt(keys.slice(j));}}
 let keys=[...D.keys()].sort((a,b)=>(by.get(a)?.length??0)-(by.get(b)?.length??0)),mid=keys.length>>1;attempt(keys.slice(0,mid));attempt(keys.slice(mid));if(!budget&&keep.size>goal)stats.compCap++;stats.compAfter+=keep.size;if(keep.size<=goal)stats.compResolved++;return keep;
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
   let pass=false;for(let h of D.keys()){let F=ctx.doubleOf(k,h);if(F===false)continue;if(!F){stats.doubleCap++;pass=true;break;}stats.doubleFieldTests++;let id=key(F),okDouble;if(doubleFieldCache.has(id)){stats.doubleFieldCacheHits++;okDouble=doubleFieldCache.get(id);}else{stats.doubleUniqueFields++;okDouble=consistentOnly(coarsen(M,n,p,F),p,n);doubleFieldCache.set(id,okDouble);}if(okDouble){stats.doubleFieldPass++;stats.thirdCalls++;let S=ctx.exactDouble(k,h),E=dualDisjunction(coarsen(M,n,p,S.C),p,n,S.G);if(E===null){stats.exactDoubleConsistent++;pass=true;break;}if(E.size>8){stats.thirdCompCalls++;let cs={compTests:0,compAccepted:0,compRedundant:0,compCap:0,compAfter:0,compResolved:0};stats.thirdCompBefore+=E.size;E=compactDisjunction(coarsen(M,n,p,S.C),p,n,Math.max(...S.C)+1,S.G,E,cs,16,8);stats.thirdCompAfter+=E.size;stats.thirdCompTests+=cs.compTests;stats.thirdCompResolved+=cs.compResolved;if(E.size>8){stats.thirdWide++;pass=true;break;}}let ok=false;for(let l of E.keys()){let X=ctx.thirdOf(k,h,l,S);if(!X){stats.thirdCap++;ok=true;break;}stats.thirdFieldTests++;let id=key(X),v;if(thirdFieldCache.has(id)){stats.thirdFieldCacheHits++;v=thirdFieldCache.get(id);}else{stats.thirdUniqueFields++;v=consistentOnly(coarsen(M,n,p,X),p,n);thirdFieldCache.set(id,v);}if(v){stats.thirdFieldPass++;ok=true;break;}}if(ok){pass=true;break;}stats.thirdDead++;}}
   if(!pass){stats.secondDead++;continue;}stats.childUnknown++;keep.set(k,e);continue;
  }stats.childChecks++;let H=eliminate(coarsen(M,n,p,C.components),p,n,C.ctx,stats,1);if(H.consistent||H.candidates.size){keep.set(k,e);}else stats.childDead++;
 }else keep.set(k,e);}
 if(!keep.size){if(low)stats.rankDead++;if(space)stats.rank3Dead++;}
 return{consistent:false,candidates:keep};
}
function obligation(P,Q,p=3,constraints=[],positive=[],weak=[]){let startTests=forcedTopTests,startDuals=forcedTopDuals;let rows=grouped(P,Q),all=new Map,tests=0,dead=0,stats={doubleClassDuplicate:0,doubleSpanDead:0,doubleFieldCacheHits:0,doubleUniqueFields:0,thirdClassDuplicate:0,thirdFieldCacheHits:0,thirdUniqueFields:0,thirdCompCalls:0,thirdCompBefore:0,thirdCompAfter:0,thirdCompTests:0,thirdCompResolved:0,thirdCalls:0,exactDoubleContexts:0,exactDoubleConsistent:0,thirdWide:0,thirdCap:0,thirdFieldTests:0,thirdFieldPass:0,thirdDead:0,exactThirdContexts:0,relaxedThirdContexts:0,compCalls:0,compBefore:0,compAfter:0,compTests:0,compAccepted:0,compRedundant:0,compCap:0,compResolved:0,tripleGeometryTests:0,triplePosDead:0,tripleFormDead:0,tripleDependent:0,secondCalls:0,secondConsistent:0,secondWide:0,secondDead:0,doubleContexts:0,doubleCap:0,doubleFieldTests:0,doubleFieldPass:0,pairGeometryTests:0,pairGeometryDead:0,pairContexts:0,pairFieldTests:0,pairFieldDead:0,geometryTested:0,geometryDead:0,componentDead:0,lineTests:0,lineDead:0,rankDead:0,planeGeometryTests:0,planeGeometryDead:0,planeFieldTests:0,planeFieldPass:0,rank3Dead:0,rank3Skipped:0,childContexts:0,childChecks:0,childDead:0,childUnknown:0,childOverflow:0},ctx=makeContext(rows,positive,weak,stats);let coeff=[1];function rec(i){if(i===P.length){tests++;let M=matrix(rows,P,Q,coeff,p,constraints);if(!M){dead++;return false;}let r=eliminate(M,p,Q.length,ctx,stats);if(r.consistent)return true;for(let[k,v]of r.candidates)all.set(k,v);if(!r.candidates.size)dead++;return false;}
 for(let w=1;w<p;w++){coeff.push(w);let ok=rec(i+1);coeff.pop();if(ok)return true;}return false;}let ok=rec(1);return{consistent:ok,candidates:ok?[]:[...all.values()],tests,dead,forcedTopTests:forcedTopTests-startTests,forcedTopDuals:forcedTopDuals-startDuals,...stats};}
function fixed(P,Q,coeff,p,z){let rows=grouped(P,Q),M=matrix(rows,P,Q,coeff,p,[]);let r=new Int8Array(Q.length+1);r[Q.length-1]=1;r[Q.length]=z;M.push(r);return consistentOnly(M,p,Q.length);}

// Independent full-vector and all-small-coarsening oracle, including
// consistent systems whose only solutions have zero top coefficient.
let seed=1872027,rand=n=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return(seed>>>8)%n;};
function brute(M,p,n,requireTop){for(let z=0;z<p**n;z++){let y=z,x=[];for(let j=0;j<n;j++){x.push(y%p);y=Math.floor(y/p);}if(requireTop&&!x[n-1])continue;if(M.every(r=>mod(r[n]-x.reduce((s,v,i)=>s+v*r[i],0),p)===0))return true;}return false;}
let fixtures=0,checks=0,topOnly=0,topCerts=0,admitted=0,coarsenChecks=0;
for(let z=0;z<1700;z++){let p=[2,3,5,7][rand(4)],n=1+rand(p>3?3:5),m=2+rand(5),f=rand(3),M=Array.from({length:m+f},()=>Int8Array.from({length:n+1},()=>rand(p)));
 if(z%4===0){M=M.map(r=>{r[n]=0;return r;});}if(z%7===0){M[m-1].fill(0);M[m-1][n-1]=1;}
 let pairs=[];for(let i=0;i<m;i++)for(let j=i+1;j<m;j++){let k=String(rand(5));pairs.push({i,j,k,v:{i,j}});}
 let G={pairs},a=consistentOnly(M,p,n),b=brute(M,p,n,true);assert(a===b,'exact nonzero top oracle');checks++;
 if(!a){let D=dualDisjunction(M,p,n,G);assert(D!==null,'necessary certificate');if(brute(M,p,n,false)){topOnly++;topCerts++;}
 for(let mask=0;mask<32;mask++){let E=pairs.filter(e=>mask>>Number(e.k)&1),A=coarsen(M,n,p,lineComponents(m,E)),yes=brute(A,p,n,true);assert(consistentOnly(A,p,n)===yes,'coarsened affine top oracle');if(yes){admitted++;assert([...D.keys()].some(k=>mask>>Number(k)&1),'lost nonzero top completion');}coarsenChecks++;}}
 fixtures++;}
let binomialKnown=0;for(let p of [2,3,5,7])for(let z=0;z<25;z++){let d=1+rand(5),f=1+rand(7),w=1+rand(p-1),P=[[0],[d]],Q=Array.from({length:f+1},(_,i)=>[i*d]),M=matrix(grouped(P,Q),P,Q,[1,w],p,[]);assert(consistentOnly(M,p,Q.length),'known geometric binomial cofactor');binomialKnown++;}
let out={fixtures,checks,topOnly,topCerts,admitted,coarsenChecks,binomialKnown};
if(typeof module!=='undefined'){module.exports={obligation,groups:grouped,controls:out};if(typeof require!=='function'||require.main===module)console.log(JSON.stringify(out));}
