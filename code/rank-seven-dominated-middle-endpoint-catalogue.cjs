'use strict';
const gcd=(a,b)=>b?gcd(b,a%b):a;
function stripes(p,M){
 const mod=x=>(x%p+p)%p,rows=[];let comparisons=0;
 for(let J=1;J<M;J++)for(let L=1;L<M;L++){let q=J+1,pow=1;while(q%p===0){pow*=p;q/=p;}if(pow<=L)continue;
 for(let K=0;K<=L;K++){if(K===1)continue;for(let w=1;w<p;w++)for(let v=K?1:0;v<(K?p:1);v++){
  let inv=[1];for(let t=1;t<=L;t++)inv[t]=mod(-w*inv[t-1]-v*(inv[t-K]??0));let power=Array(L+1).fill(0);power[0]=1;let terms=[],pos=Array(L+1).fill(0);pos[0]=1;
  for(let k=0;k<=J;k++){let next=Array(L+1).fill(0),ps=Array(L+1).fill(0);for(let i=0;i<=L;i++)for(let j=0;j+i<=L;j++)next[i+j]=mod(next[i+j]+power[i]*inv[j]);for(let i=0;i<=L;i++){ps[i]=mod(ps[i]+pos[i]);if(i+1<=L)ps[i+1]=mod(ps[i+1]+w*pos[i]);if(K&&i+K<=L)ps[i+K]=mod(ps[i+K]+v*pos[i]);}power=next;pos=ps;
   for(let t=0;t<=L;t++){let c=0;for(let i=0;i<=t;i++)c=mod(c+power[i]*pos[t-i]);if(c!==(t===0?1:0))throw Error('stripe inverse mismatch');comparisons++;if(power[t])terms.push([k,t]);}}
  if(terms.length<=M)rows.push({J,L,K,w,v,terms,count:terms.length});
 }}}
 const patterns=[...new Map(rows.map(x=>[[x.J,x.L,x.K,JSON.stringify(x.terms)].join(','),x])).values()];return {rows,patterns,comparisons};
}
function edgeCatalogue(p,M){
 const mod=x=>(x%p+p)%p,rows=[];let profiles=0,prefixes=0;
 for(let K=2;K<M;K++)for(let D=2;D<=M;D++)for(let E=K*D+1;E<=K*M;E++)if(gcd(D,E)===1)
 for(let w=1;w<p;w++)for(let v=1;v<p;v++)for(let u=1;u<p;u++){
  profiles++;let q=[0],pending=new Map([[D,w],[K*D,v],[E,u]]);
  for(let count=1;count<M;count++){if(!pending.size)throw Error('finite inverse');let F=Math.min(...pending.keys()),c=mod(-pending.get(F));pending.delete(F);q.push(F);
   for(let[a,b]of[[D,w],[K*D,v],[E,u]]){let t=F+a,d=mod((pending.get(t)??0)+b*c);if(d)pending.set(t,d);else pending.delete(t);}prefixes++;
   if(F>E&&pending.size===1&&pending.has(F+E))rows.push({K,D,E,F,w,v,u,edge:q.slice(1),count:q.length});}
 }
 const patterns=[...new Map(rows.map(x=>[[x.K,x.D,x.E,x.F,...x.edge].join(','),x])).values()];return {rows,patterns,profiles,prefixes};
}
const M=24,p=3,S=stripes(p,M),E=edgeCatalogue(p,M);
if(S.patterns.length!==19||E.patterns.length!==2||E.rows.length!==4)throw Error('unexpected catalogue');
let controls=0,matches=0;
for(let p of [2,3,5])for(let M=3;M<=5;M++){
 const mod=x=>(x%p+p)%p,expected=new Set(edgeCatalogue(p,M).rows.map(x=>[x.K,x.D,x.E,x.F,x.w,x.v,x.u].join(','))),found=new Set;
 for(let K=2;K<M;K++)for(let D=2;D<=M;D++)for(let E=K*D+1;E<=K*M;E++)if(gcd(D,E)===1)for(let w=1;w<p;w++)for(let v=1;v<p;v++)for(let u=1;u<p;u++){
  const Q=[1];let nz=1;for(let F=1;F<=(M-1)*E;F++){Q[F]=mod(-w*(Q[F-D]??0)-v*(Q[F-K*D]??0)-u*(Q[F-E]??0));if(!Q[F])continue;if(++nz>M)break;if(F<=E)continue;controls++;let H=Array(F+E+1).fill(0);for(let[a,b]of[[0,1],[D,w],[K*D,v],[E,u]])for(let i=0;i<=F;i++)H[a+i]=mod(H[a+i]+b*Q[i]);if(H[0]===1&&H[F+E]&&H.slice(1,-1).every(c=>!c)){found.add([K,D,E,F,w,v,u].join(','));matches++;}}
 }
 if(found.size!==expected.size||[...found].some(k=>!expected.has(k)))throw Error('edge dense mismatch');
}
let validControls=0;for(let x of E.rows){const mod=t=>(t%3+3)%3,Q=[1];for(let t=1;t<=x.F;t++)Q[t]=mod(-x.w*(Q[t-x.D]??0)-x.v*(Q[t-x.K*x.D]??0)-x.u*(Q[t-x.E]??0));let H=Array(x.E+x.F+1).fill(0);for(let[a,b]of[[0,1],[x.D,x.w],[x.K*x.D,x.v],[x.E,x.u]])for(let i=0;i<=x.F;i++)H[a+i]=mod(H[a+i]+b*Q[i]);if(!H[x.E+x.F]||H.slice(1,-1).some(Boolean)||Q.filter(Boolean).length!==x.count)throw Error('actual equal-profile dense product');validControls++;}
const out={p,M,validControls,strict:S.patterns,equal:E.patterns,strictRows:S.rows.length,strictControls:S.comparisons,equalRows:E.rows.length,equalProfiles:E.profiles,equalPrefixes:E.prefixes,controls,matches};
if(typeof module!=='undefined'){module.exports=out;if(typeof require!=='function'||require.main===module)console.log(JSON.stringify(out));}
