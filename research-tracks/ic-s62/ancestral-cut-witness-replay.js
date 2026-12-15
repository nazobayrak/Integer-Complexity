const dig=n=>{let d=0n;for(;n;n/=3n)d+=n%3n;return d};
const s=3n,t=27n,Q=10416n,H=1,m=3n;
const factors=[[s,1n],[t,4n],[s,1n],[t,1n]];
function evalCut(mask){let terms=[1n],coeff=[1n],exps=[0];for(let i=0;i<4;i++){let [x,c]=factors[i],e=i%2?3:1;let v=[[1n,e]];if(!(mask>>i&1))v.push([c,0]);let nc=[],ne=[];for(let j=0;j<coeff.length;j++)for(let [d,z] of v){nc.push(coeff[j]*d);ne.push(exps[j]+z)}coeff=nc;exps=ne}let W=0n,A=0n,D=0n;for(let j=0;j<coeff.length;j++){let x=coeff[j]*3n**BigInt(exps[j]);W+=x;if(exps[j]<H)A+=x;else D+=dig(coeff[j])}let U=Q/m-A/m;return {mask,W,A,D,r:W%m,carry:W%m===Q%m&&U>=0n&&dig(U)<=D,exact:W===Q}}
let rows=Array.from({length:16},(_,i)=>evalCut(i));let a=rows[1],b=rows[2];if(a.W!==Q||!a.carry||b.carry||a.r!==b.r||!(31n*3n<4n*27n))throw Error('counterexample');
let M=[Array(3).fill(0n)];for(let k=1;k<=35;k++){let r=M[k-1].slice();if(k===1)r[1]=1n;for(let i=1;i<k;i++)for(let x of M[i])for(let y of M[k-i])if(x&&y)for(let z of [x+y,x*y])if(z>r[Number(z%3n)])r[Number(z%3n)]=z;M.push(r)}
let U1=[4n*M[34][0],3n],U2=[31n*M[31][0],27n];if(U2[0]*U1[1]>U1[0]*U2[1])throw Error('bound');
console.log(JSON.stringify({rows,Q,digit:dig(Q/3n),U1,U2},(_,x)=>typeof x==='bigint'?String(x):x));