const text = console.log;
function replay(){
const pow=(a,k)=>BigInt(a)**BigInt(k);
const configs=[
{A:[[1,1]],a:0,m:0},
{A:[[1,2],[4,3],[9,7]],a:1,m:2},
{A:[[1,1],[2,3],[7,5]],a:0,m:1}
];
for(const {A,a,m} of configs){
 const w=Math.min(...A.map(x=>x[1])), M=Math.max(...A.map(x=>x[0]));
 let b=1,k=1,H=20;
 function blocks(i,r,s,c){if(i===A.length){if(r&&pow(s,k)>pow(b,c+(r-1)*a+m)){b=s;k=c+(r-1)*a+m;}return;}
 for(let j=0;j<=H-r;j++)blocks(i+1,r+j,s+j*A[i][0],c+j*A[i][1]);}
 blocks(0,0,0,0);
 if(!(H>=3&&pow(H*M,k)<pow(b,H*w)))throw Error("horizon");
 let t=0;while(pow(b,t)<pow(2,2*k))t++;
 let B=1;while(pow(B,k)<pow(b,t-1+m))B++;
 let N=2;while(pow(b,w)*pow(N,2*k)<pow(N+2*B,2*k))N++;
 const max=1000, W=Array(max+1).fill(Infinity), R=Array(max+1);
 for(let n=1;n<=max;n++){
 for(const [v,c] of A)if(v===n&&c<W[n]){W[n]=c;R[n]=["leaf"];}
 for(let x=1;x<=Math.floor(n/2);x++){let y=n-x,c=W[x]+W[y]+a;if(c<W[n]){W[n]=c;R[n]=["+",x,y];}}
 for(let x=2;x*x<=n;x++)if(n%x===0){let y=n/x,c=W[x]+W[y]+m;if(c<W[n]){W[n]=c;R[n]=["*",x,y];}}
 if(pow(b,W[n]+m)<pow(n,k))throw Error("growth");
 }
 let qmax=0, checked=0;
 function extract(n){let [op,x,y]=R[n];
 if(n<N||op==="leaf")return {num:pow(b,W[n]+m),den:pow(n,k),K:W[n]+m,q:0};
 if(op==="*"){let X=extract(x),Y=extract(y);return {num:X.num*Y.num,den:X.den*Y.den,K:X.K+Y.K,q:X.q+Y.q};}
 const t=W[x]+a; if(pow(b,t)*pow(y,2*k)<pow(n,2*k))throw Error("half charge");
 const Y=extract(y);return {num:Y.num*pow(b,t)*pow(y,k),den:Y.den*pow(n,k),K:Y.K+t,q:Y.q+1};
 }
 for(let n=1;n<=max;n++){const E=extract(n);if(E.K!==W[n]+m||E.num*pow(n,k)!==E.den*pow(b,W[n]+m))throw Error("ledger");qmax=Math.max(qmax,E.q);checked++;}
 text({A,a,m,b,k,H,B,N,checked,qmax});
}}
replay();
