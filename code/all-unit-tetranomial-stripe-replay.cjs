'use strict';
const gcd=(a,b)=>{a=Math.abs(a);b=Math.abs(b);while(b)[a,b]=[b,a%b];return a};const Q=(a,b=1)=>{if(b<0){a=-a;b=-b}let g=gcd(a,b);return[a/g,b/g]},cmp=(a,b)=>Math.sign(a[0]*b[1]-b[0]*a[1]),add=(a,b)=>Q(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),sub=(a,b)=>add(a,[-b[0],b[1]]),mul=(a,k)=>Q(a[0]*k,a[1]),key=a=>a.join('/');const assert=(c,m)=>{if(!c)throw Error(m)};
function choose(n,k){let a=1;for(let i=1;i<=k;i++)a=a*(n-i+1)/i;return Math.round(a)}
const p=3,cap=24;
let stats=[],survivors=[];
for(let h=1;h<=3;h++)for(let J=p**h;2*J+1-J/(p**h)<=cap;J+=p**h){
 let P=p**h,form=[];for(let l=0;l<=J;l++)for(let m=0;m<=J-l;m++)form.push([l,m]);form.push([-1,1]); // difference r-1
 let points=new Map([['1/1',[1,1]]]);
 for(let f of form)for(let g of form)if(f[1]!==g[1]){let r=Q(g[0]-f[0],f[1]-g[1]);if(cmp(r,[1,1])>0)points.set(key(r),r)}
 let breakR=[...points.values()].sort(cmp),rs=[];
for(let i=0;i<breakR.length;i++){if(i)rs.push({r:breakR[i],type:'point'});if(i+1<breakR.length){let q=add(breakR[i],breakR[i+1]);rs.push({r:Q(q[0],q[1]*2),type:'interval'})}else rs.push({r:add(breakR[i],[1,1]),type:'unbounded'});}
 let st={h,J,ratioPoints:breakR.length,ratioCells:rs.length,topReject:0,degreeCells:0,stripReject:0,unitConflict:0,supportReject:0,survive:0,ratioSurvive:0};
 for(let {r,type} of rs){
   let val=(l,m)=>add([l,1],mul(r,m)),D=[ [1,1],r,sub(r,[1,1]) ],rows=[];
   for(let j=0;j<=J;j++){let M=new Map;for(let l=0;l<=j;l++)for(let m=0;m<=j-l;m++){let d=val(l,m),k=key(d),count=choose(j,l)*choose(j-l,m);let old=M.get(k);if(old)old.c=(old.c+count)%P;else M.set(k,{d,c:count%P});}rows.push(M);}
   if(D.some(d=>(rows[J].get(key(d))?.c??0)!==0)){st.topReject++;continue;}
   // Membership in d<e changes only at one of these finite label values.
   let C=new Map([[key(r),r]]);
   for(let M of rows)for(let {d} of M.values())if(cmp(d,r)>0)C.set(key(d),d);
   let top=[...rows[J].values()].filter(x=>x.c%p!==0);
   
   let cuts=[...C.values()].sort(cmp),cs=[];for(let i=0;i<cuts.length;i++){if(i)cs.push({e:cuts[i],etype:'point'});if(i+1<cuts.length){let q=add(cuts[i],cuts[i+1]);cs.push({e:Q(q[0],2*q[1]),etype:'interval'})}else cs.push({e:add(cuts[i],[1,1]),etype:'unbounded'});}
   let hit=0;
   for(let {e,etype} of cs){st.degreeCells++;
     let topIn=top.filter(t=>cmp(t.d,e)<0);
     if([...rows[J].values()].some(x=>cmp(x.d,e)<0&&x.c!==0&&x.c!==1)){st.stripReject++;continue}
     
     
     let N=0;for(let j=0;j<J;j++)N+=[...rows[j].values()].filter(x=>x.c!==0&&cmp(x.d,e)<0).length;N+=topIn.length;
     if(N>cap){st.supportReject++;continue}
     st.survive++;hit++;survivors.push({h,J,r,type,e,etype,N});
   }
   if(hit)st.ratioSurvive++;
 }
 stats.push(st);
}
if(typeof module!=='undefined')console.log(JSON.stringify({stats,survivors}));
