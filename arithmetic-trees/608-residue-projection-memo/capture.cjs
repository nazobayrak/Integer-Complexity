function capture(code) {
 const key='const x=moduli.map(m=>testProduct(nest,Q,co,room,m));';
 if(code.split(key).length!==2)throw Error('source changed');
 const replacement='const x=moduli.map(m=>testProduct(nest,Q,co,room,m));capture([row,P,tw,pos,String(E),items],nest,Q,co,spent,room,x);';
 const out=[], ids=new Set;
 const node=(t,off,co)=>[co(1<<off).toString(),t.child.map(x=>node(x.node,off+x.at,co))];
 const add=(placement,nest,Q,co,spent,room,x)=>{const pid=JSON.stringify(placement);ids.add(pid);out.push({ordinal:out.length,pid,nest:nest.map(o=>node(o.t,o.off,co)),q:String(Q),spent,room,x});};
 let report;
 Function('capture','console',code.replace(key,replacement))(add,{log:x=>{report=JSON.parse(x);}});
 if(report.runs.length!==8||report.runs.reduce((a,b)=>a+b.counts.childJoint,0)!==85||report.runs.reduce((a,b)=>a+b.counts.modUnion,0)!==5)throw Error('baseline changed');
 return {out,placements:ids.size,report};
}
const fs=require('node:fs'),crypto=require('node:crypto');
const code=fs.readFileSync(process.argv[2],'utf8');
const hash=crypto.createHash('sha256').update(code).digest('hex');
console.error('source sha256',hash);
const t=performance.now();
const {out,placements,report}=capture(code);
console.error('capture ms, assignments, placements',performance.now()-t,out.length,placements);
console.log(JSON.stringify(out));
