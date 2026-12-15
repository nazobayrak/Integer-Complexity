// node replay.js; checks exact finite constructions and cap arithmetic
const got=(function replay(){
let compositions=0,paired=0,capsCases=0,tuples=0;
for(let q=1;q<=17;q++)for(let s=1;s<=q;s++){
 let minMax=q,minProd=BigInt(q);function go(n,k,ma,p){if(k===1){compositions++;minMax=Math.min(minMax,Math.max(ma,n));const w=p*BigInt(n);if(w<minProd)minProd=w;return;}
 for(let x=1;x<=n-k+1;x++)go(n-x,k-1,Math.max(ma,x),p*BigInt(x));}
 go(q,s,0,1n);if(minMax!==Math.ceil(q/s)||minProd!==BigInt(q-s+1))throw Error('compositions');paired++;
}
for(let s=1;s<=5;s++){
 function caps(a){if(a.length<s){for(let x=0;x<=4;x++)caps([...a,x]);return;}
 let reach=new Set([0]);for(const cap of a)reach=new Set([...reach].flatMap(x=>Array.from({length:cap+1},(_,i)=>x+i)));
 for(let q=1;q<=20;q++){if(reach.has(q)!==(q<=a.reduce((a,b)=>a+b,0)))throw Error('caps');capsCases++;}
 }
 caps([]);
}
const trees=[
 {e:[[0,1],[0,2],[0,3],[0,4]],p:[1,2,3,4]},
 {e:[[0,1],[0,2],[2,3],[2,4],[2,5]],p:[1,3,4,5]},
 {e:[[0,1],[1,2],[2,3]],p:[0,1,2,3]}
];
for(const {e,p} of trees)for(let q=1;q<=6;q++)for(let s=1;s<=q;s++){
 let chunks=Array.from({length:s},(_,i)=>Array.from({length:q},(_,j)=>j).filter(j=>j%s===i));
 function contract(out,labels){
  const tag=[];for(let j=0;j<p.length;j++)tag[p[j]]=out[j];
  function rec(k){if(k===e.length)return 1;
   const [a,b]=e[k],x=tag[a],y=tag[b];let n=0;
   for(const i of labels)if((x===undefined||x===i)&&(y===undefined||y===i)){
    tag[a]=tag[b]=i;n+=rec(k+1);tag[a]=x;tag[b]=y;
   }return n;
  }return rec(0);
 }
 function outputs(a){if(a.length<p.length){for(let i=0;i<q;i++)outputs([...a,i]);return;}
   const actual=chunks.reduce((x,c)=>x+contract(a,c),0),want=+(new Set(a).size===1);
   if(actual!==want)throw Error('contraction');tuples++;
 }
 outputs([]);
}
return {compositions,paired,capsCases,tuples};
})();
if(JSON.stringify(got)!=="{\"compositions\":131071,\"paired\":153,\"capsCases\":78100,\"tuples\":36603}")throw Error('different counters');
console.log(JSON.stringify(got));
