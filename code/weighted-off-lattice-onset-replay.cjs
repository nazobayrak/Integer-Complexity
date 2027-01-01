function onset(factors,q){
  let st=Array.from({length:2*q},()=>[Infinity,0n]);st[0]=[0,1n];
  for(let F of factors){let mm=Array.from({length:q},()=>[Infinity,0n]);for(let [e,c]of F){if(c<=0n||e<0||!Number.isSafeInteger(e))throw Error("domain");let r=e%q;if(e<mm[r][0])mm[r]=[e,c];else if(e===mm[r][0])mm[r][1]+=c}
    let nx=Array.from({length:2*q},()=>[Infinity,0n]);for(let i=0;i<2*q;i++)if(st[i][1])for(let j=0;j<q;j++)if(mm[j][1]){let k=(i%q+j)%q+((i>=q||j!==0)?q:0),e=st[i][0]+mm[j][0],c=st[i][1]*mm[j][1];if(e<nx[k][0])nx[k]=[e,c];else if(e===nx[k][0])nx[k][1]+=c}st=nx;
  }return st[q]
}
function direct(factors,q){let a=new Map([[0,1n]]),b=new Map([[0,1n]]);for(let F of factors){let A=new Map,B=new Map;for(let [i,c]of a)for(let [j,d]of F)A.set(i+j,(A.get(i+j)||0n)+c*d);for(let [i,c]of b)for(let [j,d]of F)if(j%q===0)B.set(i+j,(B.get(i+j)||0n)+c*d);a=A;b=B}let n=Infinity,c=0n;for(let [i,v]of a)if(i%q===0&&v>(b.get(i)||0n)&&i<n){n=i;c=v-(b.get(i)||0n)}return [n,c]}
let seed=172917,rand=n=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%n},checks=0,finite=0,absent=0,orderChecks=0;
function test(F,q){let a=onset(F,q),b=direct(F,q);if(a[0]!==b[0]||a[1]!==b[1])throw Error("mismatch");checks++;if(a[1])finite++;else absent++}
for(let q=2;q<=12;q++)for(let i=0;i<1200;i++){let F=Array.from({length:2+rand(5)},()=>{let a=[[0,BigInt(1+rand(4))]];for(let j=0,n=1+rand(7);j<n;j++)a.push([1+rand(4*q),BigInt(1+rand(5))]);return a});test(F,q)}
for(let q=2;q<=14;q++)for(let m=1;m<=q+2;m++){let F=Array.from({length:m},(_,i)=>[[0,1n],[q*(i+1)+1,BigInt(i+2)],[q*(i+4)+1,3n]]);let z=onset(F,q),n=m<q?Infinity:q*(q*(q+1)/2)+q,c=m<q?0n:Array.from({length:q},(_,i)=>BigInt(i+2)).reduce((a,b)=>a*b,1n);if(z[0]!==n||z[1]!==c)throw Error("order");orderChecks++;test(F,q)}
const result={checks,finite,absent,orderChecks};if(typeof text==="function")text(result);else console.log(result);
