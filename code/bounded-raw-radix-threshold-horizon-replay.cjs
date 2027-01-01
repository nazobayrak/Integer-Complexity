/* Exact finite comparison horizon for bounded raw reciprocal token words. */
function gcd(a,b){while(b)[a,b]=[b,a%b];return a}
function mass(n,B){let s=0;while(n){s+=Number(n%B);n/=B}return s}
function horizon(B,T,A,Q){B=BigInt(B);A=BigInt(A);Q=BigInt(Q);if(!(0n<A&&A<Q&&T>=1))throw Error("domain");
 let K=0,r=A,s=0;for(;;){r*=B;let x=r/Q;r%=Q;K++;s+=Number(x);
  if(r===0n){let k=K;K+=Math.floor(T/(Number(B)-1))+1;let J=0,p=1n;while(p*B<=BigInt(T)){p*=B;J++}return {K,L:K+J,kind:"terminating",k};}
  if(s>T){let J=0,p=1n;while(p*B<=BigInt(T)){p*=B;J++}return {K,L:K+J,kind:"mass-witness"};}
 }}
// If a terminating threshold first exceeds T before its last digit, the
// nonterminating branch of the algorithm is still valid: it uses only a
// digit-mass witness, not nontermination itself.
function sign(n){return n<0n?-1:n>0n?1:0}
function compare(B,ds,A,Q,H=horizon(B,ds.length,A,Q)){B=BigInt(B);A=BigInt(A);Q=BigInt(Q);let u=0n,tail=0;for(let d of ds){if(d<=H.L)u+=B**BigInt(H.L-d);else tail++}
 let a=sign(Q*u-A*B**BigInt(H.L));return a||!!tail&&1||0;
}
function direct(B,ds,A,Q){B=BigInt(B);let h=Math.max(...ds),u=0n;for(let d of ds)u+=B**BigInt(h-d);return sign(BigInt(Q)*u-BigInt(A)*B**BigInt(h))}
let seed=103103;function rnd(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%n}
let S={exhaustive:0,random:0,clipped:0,equalPrefix:0,terminating:0,massWitness:0,maxL:0};
function test(B,ds,A,Q){let H=horizon(B,ds.length,A,Q);if(ds.some(x=>x>H.L))S.clipped++;if(H.kind==="terminating")S.terminating++;else S.massWitness++;S.maxL=Math.max(S.maxL,H.L);let p=compare(B,ds,A,Q,H),d=direct(B,ds,A,Q);if(p!==d)throw Error(JSON.stringify({B,ds,A,Q,H,p,d}));if(p===1&&ds.some(x=>x>H.L)&&compare(B,ds.filter(x=>x<=H.L).length?ds.filter(x=>x<=H.L):[H.L+1],A,Q,H)===0)S.equalPrefix++}
for(let B=2;B<=5;B++)for(let T=1;T<=5;T++){let ds=[];function rec(start){if(ds.length===T){for(let Q=2;Q<=15;Q++)for(let A=1;A<Q;A++){if(gcd(BigInt(A),BigInt(Q))!==1n)continue;test(B,ds,A,Q);S.exhaustive++;}return}for(let d=start;d<=8;d++){ds.push(d);rec(d);ds.pop()}}rec(1)}
for(let i=0;i<25000;i++){let B=2+rnd(9),T=1+rnd(50),Q=2+rnd(150),A=1+rnd(Q-1);let ds=Array.from({length:T},()=>1+rnd(450));if(i%5===0){Q=B;A=1;ds[0]=1;}test(B,ds,A,Q);S.random++}
console.log(JSON.stringify(S));