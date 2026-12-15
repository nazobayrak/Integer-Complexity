function det(A){
  A=A.map(r=>r.map(BigInt)); let d=1n,sgn=1n,n=A.length;
  for(let k=0;k<n-1;k++){
    let i=A.findIndex((r,i)=>i>=k&&r[k]!==0n); if(i<0)return 0n;
    if(i!==k){[A[i],A[k]]=[A[k],A[i]];sgn=-sgn;}
    let q=A[k][k];
    for(i=k+1;i<n;i++){
      for(let j=k+1;j<n;j++){
        let b=q*A[i][j]-A[i][k]*A[k][j];
        if(b%d)throw Error('non-exact division');
        A[i][j]=b/d;
      }
      A[i][k]=0n;
    }
    d=q;
  }
  return sgn*A[n-1][n-1];
}
function rank(A,p){
  A=A.map(r=>r.slice()); let k=0;
  for(let j=0;j<A[0].length;j++){
    let i=A.findIndex((r,i)=>i>=k&&r[j]%p!==0); if(i<0)continue;
    [A[i],A[k]]=[A[k],A[i]]; let inv=1;
    while((inv*A[k][j])%p!==1)inv++;
    for(i=k+1;i<A.length;i++){
      let f=A[i][j]*inv%p;
      A[i]=A[i].map((x,l)=>(x-f*A[k][l]+p*p)%p);
    }
    k++;
  }
  return k;
}
function masks(ms,Q){
  let P=[],R=[],offset=0,H=ms.reduce((s,m)=>s+m+2,0)-1;
  for(let m of ms){
    let n=m+1,u=offset,v=H-offset-n;
    P.push([u,v]);
    for(let i=1;i<=n;i++){
      let q=[u+i,v+n+1-i];P.push(q);R.push(q);
    }
    R.push([u+n,v+n]);offset+=n+1;
  }
  let Y=Array.from({length:H+1},(_,j)=>1n+Q*BigInt(H+1-j));
  let N=Y.reduce((u,x)=>u*x,1n+Q*BigInt(R.length+1));
  let X=R.map(([i,j],k)=>[N/Y[j]+Q*BigInt(k),H+1-i]);
  let V=P.map(([a,b])=>[Y[b],a+1]);
  if(new Set(X.map(([x])=>x)).size!==X.length||new Set(V.map(([y])=>y)).size!==V.length)throw Error('duplicates');
  let A=X.map(([x,cx])=>V.map(([y,cy])=>+(cx+cy+1<=H+3&&x*y>=N&&x*y%Q===1n)));
  R.forEach(([i,j],r)=>P.forEach(([a,b],c)=>{
    if(A[r][c]!==+(a<=i&&b<=j))throw Error('lift');
  }));
  let d=det(A); if((d<0n?-d:d)!==ms.reduce((u,m)=>u*BigInt(m),1n))throw Error('determinant');
  for(let p of [2,3,5,7,11,13]){
    if(rank(A,p)!==A.length-ms.filter(m=>m%p===0).length)throw Error('rank');
  }
  return {A,N:N.toString(),X:X.map(([x,c])=>[x.toString(),c]),Y:V.map(([y,c])=>[y.toString(),c])};
}
const fixtures=[...Array.from({length:19},(_,i)=>[i+2]),[2,4,8],[3,9],[2,3,5],[6,12]];
for(let Q of [4n,25n,45n,49n])for(let ms of fixtures)masks(ms,Q);
let checked=0,seed=9;
function random(n){seed=(Math.imul(1664525,seed)+1013904223)>>>0;return seed%n;}
const subsets=Array.from({length:6},()=>[]);
for(let m=1;m<64;m++){
  let s=Array.from({length:6},(_,i)=>i).filter(i=>m>>i&1);
  subsets[s.length-1].push(s);
}
for(let t=0;t<100;t++){
  let P=[],R=Array.from({length:6},()=>[random(11),random(11)]);
  for(let c=0;c<2;c++){
    let a=0,b=0;
    for(let k=0;k<3;k++){a+=1+random(3);b+=1+random(3);P.push([a,b]);}
  }
  let A=R.map(([i,j])=>P.map(([a,b])=>+(a<=i&&b<=j)));
  for(let S of subsets)for(let I of S)for(let J of S){
    let d=det(I.map(i=>J.map(j=>A[i][j])));
    if(d>1n||d<-1n)throw Error('width two');
    checked++;
  }
}
console.log(JSON.stringify({lifts:4*fixtures.length,checked,example:masks([3],25n)}));
