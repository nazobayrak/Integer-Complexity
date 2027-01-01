"use strict";
// Exact low-zero rooted forest atom coefficient controls.
function replay(){
 let cases=0,accepted=0,checks=0,e1=0,e2=0,chain2=0,max1=0,max2=0;
 for(let r of [2,3])for(let z of [1,2]){let n=r+z,D=3**(2*n);
  function parents(p){if(p.length===n){for(let mask=1;mask<1<<n;mask+=2){let zeros=0;for(let i=0;i<n;i++)zeros+=mask>>i&1;if(zeros!==z)continue;let sub=Array.from({length:n},(_,i)=>1<<i);for(let i=n-1;i>=1;i--)sub[p[i]]|=sub[i];if(sub.some((m,i)=>(mask>>i&1)&&!(m&~mask)))continue;
   let pos=Array.from({length:n},(_,i)=>i).filter(i=>!(mask>>i&1));
   for(let wmask=0;wmask<1<<r;wmask++){let w=Array(n).fill(0);pos.forEach((i,j)=>w[i]=1+(wmask>>j&1));
    let ideals=[];for(let I=0;I<1<<n;I++){if(p.some((j,i)=>j>=0&&(I>>i&1)&&!(I>>j&1)))continue;let ex=0,B=[];for(let i=0;i<n;i++){if(I>>i&1)ex+=w[i];else if(p[i]<0||I>>p[i]&1)B.push(i)}ideals.push([ex,B])}
    function labs(a){if(a.length<n){for(let d=(mask>>a.length&1?1:0);d<=2;d++)labs([...a,d]);return}cases++;let C=new Map;for(let[e,B]of ideals){let k=B.reduce((s,i)=>s+a[i],0);C.set(e,(C.get(e)||0)+3**(2*n-k))}if([...C.values()].some(v=>v>D))return;
     let c=C.get(0),u=c;if(!c||c>=D)return;while(u%3===0)u/=3;if(u%2!==0) return;
     let s=Math.min(...[...C.keys()].filter(x=>x>0)),x=C.get(s);if(x===D)return;accepted++;if(z===1)e1++;else e2++;if(r===2)chain2++;
     let cap=z===1||r===2?2:7,den=z===1||r===2?3:9;if(x*den>cap*D)throw Error("atom price violation");checks++;
     if(z===1||r===2)max1=Math.max(max1,x/D);else max2=Math.max(max2,x/D)
    }labs([])
   }
  }return}for(let i=0;i<p.length;i++)parents([...p,i])}
  parents([-1])
 }
 return{cases,accepted,checks,e1,e2,chain2,max1,max2}
}
console.log(JSON.stringify(replay()));
