function replay(){
 const assert=(x,m)=>{if(!x)throw Error(m)};
 const dg=(n,g)=>{let a=[];for(let h=0;n;n/=g,h++)for(let k=0;k<Number(n%g);k++)a.push(h);return a};
 let cases=0,groups=0,leaves=0,carries=0;
 for(let g of [2n,3n,5n])for(let c1=1;c1<=5;c1++)for(let c2=1;c2<=5;c2++)for(let c3=1;c3<=5;c3++)for(let e1=0;e1<=4;e1++)for(let e2=0;e2<=4;e2++)for(let e3=0;e3<=4;e3++){
  let cs=[c1,c2,c3],es=[e1,e2,e3],buckets=new Map(),S=0,n=0n;
  const push=(h,x)=>{if(!buckets.has(h))buckets.set(h,[]);buckets.get(h).push(x)};
  for(let i=0;i<3;i++){n+=BigInt(cs[i])*g**BigInt(es[i]);for(let h of dg(BigInt(cs[i]),g)){push(h+es[i],[h+es[i]]);S++;}}
  let J=0,rootPositions=[],top=Math.max(...buckets.keys());
  for(let h=0;h<=top;h++){let a=buckets.get(h)??[];while(a.length>=Number(g)){let merged=a.splice(0,Number(g)).flat();push(h+1,merged);J++;top=Math.max(top,h+1);}for(let group of a){let ds=group.map(x=>h-x),D=Math.max(...ds);assert(ds.every(d=>d>=0)&&ds.reduce((s,d)=>s+g**BigInt(D-d),0n)===g**BigInt(D),"kraft");rootPositions.push(h);groups++;leaves+=group.length;}}
  assert(rootPositions.join(",")===dg(n,g).join(","),"digits");assert(J===(S-rootPositions.length)/(Number(g)-1),"carries");cases++;carries+=J;
 }
 // Four unit digits and x0(x1+1)(x2+1): no carry. Compare chamber condition to exact enumeration.
 let chamberQueries=0,chamberHits=0;
 for(let g of [2n,3n,5n]){let found=new Set();for(let x=0;x<=8;x++)for(let y=1;y<=8;y++)for(let z=1;z<=8;z++){let n=g**BigInt(x)*(g**BigInt(y)+1n)*(g**BigInt(z)+1n);if(dg(n,g).length===4&&new Set(dg(n,g)).size===4)found.add(String(n));}
 for(let a=0;a<=3;a++)for(let b=a+1;b<=7;b++)for(let c=b+1;c<=9;c++)for(let d=c+1;d<=11;d++){let n=[a,b,c,d].reduce((s,e)=>s+g**BigInt(e),0n);let predicted=a+d===b+c&&b-a<=8&&c-a<=8;assert(found.has(String(n))===predicted,"chamber");chamberQueries++;chamberHits+=+predicted;}}
 return {cases,groups,leaves,carries,chamberQueries,chamberHits};
}
console.log(replay());
