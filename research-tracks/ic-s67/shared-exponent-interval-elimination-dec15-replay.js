"use strict";
function replay(){
  const assert=(v,msg)=>{if(!v)throw Error(msg)};
  const range=(a,b)=>Array.from({length:Math.max(0,b-a+1)},(_,i)=>a+i);
  const mod=(a,m)=>((a%m)+m)%m;
  const cut=(n,L,C)=>range(1,n).map(d=>L.reduce((s,l,j)=>s+Math.min(C[j],d*l),0));
  function interval(k,t,m,K,A,B){
    let sorted=k.slice().sort((a,b)=>b-a),P=0,lo=A;
    for(let d=1;d<=k.length;d++){P+=sorted[d-1];lo=Math.max(lo,Math.ceil((d*t+m*P-K[d-1])/d))}
    return [lo,Math.min(B,t+m*sorted.at(-1))];
  }
  function decision(t,m,K,A,B){
    if(A>B)return {wrap:false,plain:false,any:false};
    let h0=Math.min(m-1,...K.map((v,i)=>Math.floor(v/(i+1))));
    let h1=Math.min(m-1,...K.map((v,i)=>Math.floor((v-m)/(i+1))));
    let low=Math.ceil((A-t)/m),high=Math.floor((B+h0-t)/m);
    let any=h0>=0&&low<=high;
    let outer=any&&(low<0||high>0);
    let inner=h1>=0&&Math.max(A,t-h1)<=Math.min(B,t);
    let un=interval(Array(K.length).fill(0),t,m,K,A,B);
    return {wrap:outer||inner,plain:un[0]<=un[1],any};
  }
  function direct(n,L,C,t,m,e){
    const out=new Set(),rem=C.slice(),ks=[];
    function row(a){
      if(a===n){out.add(ks.join(","));return;}
      for(let x=0;x<=Math.min(L[0],rem[0]);x++)for(let y=0;y<=Math.min(L[1],rem[1]);y++){
        let s=e+x+y-t;
        if(s%m)continue;
        rem[0]-=x;rem[1]-=y;ks.push(s/m);row(a+1);ks.pop();rem[0]+=x;rem[1]+=y;
      }
    }
    row(0);return out;
  }
  let instances=0,exponentBlocks=0,vectors=0,intervalMembership=0,domainChecks=0;
  for(let n of [1,2,3])for(let L of [[1,2],[2,3]])for(let C of [[0,n*L[1]],[n*L[0],0],[n*L[0],n*L[1]],[n*L[0]-1,n*L[1]-1]])for(let t=-2;t<=8;t++)for(let m=2;m<=5;m++){
    let K=cut(n,L,C),A=0,B=12,sets=range(A,B).map(e=>direct(n,L,C,t,m,e));
    instances++;exponentBlocks+=sets.length;
    let lo=Math.ceil((A-t)/m),hi=Math.floor((B+L[0]+L[1]-t)/m),k=[];
    function scan(){
      if(k.length<n){for(let z=lo;z<=hi;z++){k.push(z);scan();k.pop()}return}
      let [a,b]=interval(k,t,m,K,A,B),key=k.join(",");vectors++;
      for(let e=A;e<=B;e++){assert((e>=a&&e<=b)===sets[e-A].has(key),"fixed interval");intervalMembership++}
    }
    scan();
    let zero=Array(n).fill(0).join(",");
    for(let a=A;a<=B;a++)for(let b=a;b<=B;b++){
      let any=false,plain=false,wrap=false;
      for(let e=a;e<=b;e++)for(let key of sets[e-A]){any=true;if(key===zero)plain=true;else wrap=true}
      let pred=decision(t,m,K,a,b);
      assert(pred.any===any&&pred.plain===plain&&pred.wrap===wrap,"global decision");domainChecks++;
    }
  }
  const K=cut(2,[4,3],[5,3]),t=6,m=5;
  assert(K.join()==="7,8","cuts");
  let endpoints=[];
  for(let e=0;e<=12;e++){let d=direct(2,[4,3],[5,3],t,m,e);endpoints.push({e,kmin:Math.ceil((e-t)/m),r:mod(t-e,m),plain:d.has("0,0"),wrap:[...d].some(k=>k!=="0,0")})}
  assert(interval([1,0],t,m,K,0,12).join()==="5,6","mixed interval");
  assert(!decision(t,m,K,2,Math.floor(9/2)).wrap&&decision(t,m,K,2,Math.floor(10/2)).wrap,"first cap");
  assert(!direct(2,[4,3],[5,3],t,m,7).has("1,0")&&direct(2,[4,3],[5,3],t,m,7).has("1,1"),"minimum switch");
  const powers=[1,3,9,5,4],pow=e=>powers[mod(e,5)];
  for(let [e,X,ks] of [[2,[[3,1],[2,2]],[0,0]],[5,[[3,3],[1,0]],[1,0]],[6,[[3,2],[0,0]],[1,0]],[7,[[3,1],[2,2]],[1,1]]]){
    assert(X.every((r,a)=>r[0]>=0&&r[0]<=4&&r[1]>=0&&r[1]<=3&&e+r[0]+r[1]===6+5*ks[a]&&pow(e-4)*pow(r[0])*pow(r[1])%11===9),"prime witness");
    assert(X[0][0]+X[1][0]<=5&&X[0][1]+X[1][1]<=3,"private caps");
  }
  return {instances,exponentBlocks,vectors,intervalMembership,domainChecks,endpoints};
}
console.log(JSON.stringify(replay(),null,2));
