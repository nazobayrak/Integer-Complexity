'use strict';
const fs=require('fs'),assert=require('assert/strict'), crypto=require('crypto');
const H=399;
function rows(file,M,T){const a=fs.readFileSync(file,'utf8').trim().split('\n').map(l=>l.trim().split(/\s+/).map(BigInt));assert(a.every(r=>r.length===M));return a;}
function table(m,T=399){const a=rows('t'+m+'.txt',m,T);assert.equal(a.length,(T+1)*2);return [a.slice(0,T+1),a.slice(T+1)];}
function excluded(n,t,m,tab){if(t<1||t>=tab[0].length)return false;const r=Number(n%BigInt(m)),hi=tab[0][t][r],lo=tab[1][t][r];return n>hi||(n<hi&&n>lo);}
function brute(m,T){const [hi,lo]=table(m,T), K=[new Set(),new Set([1n])];for(let t=2;t<=T;t++){const s=new Set(K[t-1]);for(let i=1;i*2<=t;i++)for(const a of K[i])for(const b of K[t-i]){s.add(a+b);s.add(a*b);}K.push(s);}
for(let t=0;t<=T;t++){const A=Array.from({length:m},()=>[]);for(const v of K[t])A[Number(v%BigInt(m))].push(v);for(let r=0;r<m;r++){A[r].sort((a,b)=>a>b?-1:1);assert.equal(hi[t][r],A[r][0]??0n);assert.equal(lo[t][r],A[r][1]??0n);}}return K[T].size;}
if(process.argv[2]==='brute'){console.log(JSON.stringify([7,16,27].map(m=>[m,brute(m,19)])));process.exit();}
const M=[128,243],d=M.map(m=>table(m));
for(let j=0;j<M.length;j++){const m=M[j],base=rows('m'+m+'.txt',m,399);assert.equal(base.length,400);assert.deepEqual(d[j][0],base);
for(let t=0;t<=H;t++)for(let r=0;r<m;r++){const l=d[j][1][t][r];assert(l===0n||l<base[t][r]&&l%BigInt(m)===BigInt(r));if(t)assert(l>=d[j][1][t-1][r]);}}
const matrix=fs.readFileSync('root-matrix-large.json');assert.equal(crypto.createHash('sha256').update(matrix).digest('hex'),'2643cbab1db10380355471c959dbb19c5e854a31d5512d9644eaea4b51986b32');
const C=[0,1];for(let i=2;i<=1458;i++){let b=i;for(let j=1;2*j<=i;j++)b=Math.min(b,C[j]+C[i-j]);for(let j=2;j*j<=i;j++)if(i%j===0)b=Math.min(b,C[j]+C[i/j]);C[i]=b;}
const o=[];let mC=[0,0],both=0;
for(const {k,large} of JSON.parse(matrix).items){const n=2n**BigInt(k),p=[];for(const a of large){const b=2*k-1-C[a],x=n-BigInt(a),hit=M.map((m,j)=>excluded(x,b,m,d[j]));for(let j=0;j<M.length;j++)if(hit[j])mC[j]++;if(hit.every(Boolean))both++;if(hit.some(Boolean))p.push([a,b,hit]);}o.push([k,large.length,p]);}
console.log(JSON.stringify({mC,both,total:o.reduce((s,x)=>s+x[2].length,0),rows:o.filter(v=>v[2].length),k200:o.at(-1)}));
