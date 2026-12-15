// S67 exact synchronized support replay, no dependencies.
const trees=[['*',['+','s','x'],['+','s','y']],['+',['+','s','x'],['+','s','y']],['+',['*','s','x'],['*','s','y']],['*',['+',['*','s','s'],'x'],['+','s','y']]];
function evalT(t,a){if(typeof t==='string')return 3n**BigInt(a[t]);let u=evalT(t[1],a),v=evalT(t[2],a);return t[0]==='+'?u+v:u*v}
function rows(t,e,B,lo){if(typeof t==='string'){if(t==='s')return [{b:0,v:3n**BigInt(e),a:{}}];return Array.from({length:Math.max(0,B-lo[t]+1)},(_,i)=>{let k=i+lo[t];return {b:k,v:3n**BigInt(k),a:{[t]:k}}})}let out=[];for(let l of rows(t[1],e,B,lo))for(let r of rows(t[2],e,B,lo))if(l.b+r.b<=B)out.push({b:l.b+r.b,v:t[0]==='+'?l.v+r.v:l.v*r.v,a:{...l.a,...r.a}});return out}
let cases=0,witnesses=0,residueChecks=0;
for(let t of trees)for(let B=0;B<=8;B++)for(let lo of [{s:0,x:0,y:0},{s:1,x:2,y:0},{s:2,x:0,y:1}]){
let a=[],b=[];for(let e=lo.s;e<=B;e++){for(let r of rows(t,e,B-e,lo))a.push([e,r.a.x,r.a.y,String(r.v)].join(':'));for(let x=lo.x;x<=B-e;x++)for(let y=lo.y;y<=B-e-x;y++)b.push([e,x,y,String(evalT(t,{s:e,x,y}))].join(':'))}if(a.sort().join('|')!==b.sort().join('|'))throw Error('witness mismatch');cases++;witnesses+=a.length;
for(let m of [9n,18n,27n]){let proj=z=>z.map(w=>{let [e,x,y,v]=w.split(':');return [e,Number(x)+Number(y),String(BigInt(v)%m),v].join(':')}).sort().join('|');if(proj(a)!==proj(b))throw Error('residue mismatch');residueChecks++}}
for(let op of ['+','*']){let values=[0,1,2,3].map(e=>{let v=3n**BigInt(e)+1n;return op==='+'?2n*v:v*v});let mixed=op==='+'?38n:280n;if(values.includes(mixed)||10n%18n!==28n%18n)throw Error('negative control')}
console.log({cases,witnesses,residueChecks});
