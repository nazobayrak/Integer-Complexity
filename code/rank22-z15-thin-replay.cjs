/* Fifteen-zero scale2/3 complete thin-ray menu replay, extending §44. */
const fs=require("node:fs"),path=require("node:path"),vm=require("node:vm"),crypto=require("node:crypto");
function pin(name,sha){let b=fs.readFileSync(path.join(__dirname,name));if(crypto.createHash("sha1").update("blob "+b.length+"\0").update(b).digest("hex")!==sha)throw Error("dependency mismatch "+name);return b.toString("utf8")}
let base=pin("rank21-fifteen-zero-binary-l6.cjs","a316c71441e99c8aa310b0fe0632a6cb2afe9df3"),cp=pin("reciprocal-cap-e10-o11-replay.cjs","3b439f9333bf754a2a8593ba6912414c29dfa13d"),T=new Function(new Function(cp.slice(0,cp.indexOf("\nconst fs=require("))+"\nreturn build("+JSON.stringify(base)+");")())();
let s=pin("rank21-planar-thin-replay.cjs","c039af5d74cc4eb8f236e84c6f6995911eaba57c");
const start=s.indexOf("const raw=")+10,end=s.indexOf(",O=Object",start),raw=JSON.parse(s.slice(start,end));
Object.assign(raw.O,T.O);Object.assign(raw.E,T.E);
s=s.slice(0,start)+JSON.stringify(raw)+s.slice(end);
s=s.replace("i<=1000","i<=3000").replaceAll("L<=12","L<=14").replace("14-L","15-L").replace("mb>12","mb>14").replace("if(L>=9)continue;","").replace("Math.max(...modes.map(x=>x.M))","modes.reduce((m,x)=>Math.max(m,x.M),0)").replace("let modes=mm,Dmax","let modes=mm.filter(x=>x.i!==0&&x.j!==0),Dmax");
if(process.argv[2]==="--menu"){s=s.slice(0,s.indexOf("let lowCnt"))+"console.log(JSON.stringify(Object.fromEntries(Object.entries(menu).map(([L,M])=>[L,[M.length,M.reduce((a,x)=>Math.max(a,x.M),0)]]))))";}else{s=s.replace("if(highRows.length||modularRows.some(r=>r.counts.at(-1)!==0))throw Error(\"survivor\");","");}
if(process.argv[2]==="--menu"){vm.runInNewContext(s,{console});}else{let out=[];vm.runInNewContext(s,{console:{log:x=>out.push(x)}});let r=JSON.parse(out.at(-1));if(String(r.lowCnt)!=="13120,306,44,0"||r.rows.length!==19||String(r.highCnt)!=="1462537,1697930,6,0"||r.highRows.length||r.modularRows.some(x=>x.counts.at(-1)!==0))throw Error("unexpected exact thin replay");console.log(JSON.stringify(r,null,2));}
