/* Rank-20 thirteen-zero nonsymmetric five-profile replay.
 * Source audit 92fc603409975893a7740d59dbb5490a259e85a9. Reuse both prior canonical algorithms, not copies.
 * Exact five-row atlas: integer-complexity/thirteen-zero-rank-six-frontier.md §16.
 */
const fs=require("node:fs"),path=require("node:path"),vm=require("node:vm"),crypto=require("node:crypto");
function readPinned(file,blob){const s=fs.readFileSync(path.join(__dirname,file),"utf8");const hash=crypto.createHash("sha1").update("blob "+Buffer.byteLength(s)+"\0").update(s).digest("hex");if(hash!==blob)throw Error("Pinned source changed: "+file);return s;}
const prior=readPinned("rank19-four-by-four-replay.cjs","5082e2d66d2e34bbe2f4a0a9ace7ec647199aac8");
const completion=readPinned("rank20-one-side-completion.cjs","c60261258ee9aca6c76af9c06ed6f33b1d35b800");
const nine=[{"L":7,"h":[3,5],"u":["1","242"],"w":["9","9"],"q":["8","8"],"gap":["7","7"],"n":4,"rr":"159"}];
const atlasStart=prior.indexOf("const sharedAssignments="),atlasEnd=prior.indexOf("const linear=");
if(atlasStart<0||atlasEnd<=atlasStart)throw Error("prior atlas markers");
const atlas=vm.runInNewContext("const nine="+JSON.stringify(nine)+";\n"+prior.slice(atlasStart,atlasEnd).replace("10n**12n","3n**100n")+"\n({nine,deduplicated})",{console});
const setupStart=completion.indexOf("const setup=(()=>"),setupEnd=completion.indexOf("const aggregate=");
if(setupStart<0||setupEnd<=setupStart)throw Error("completion markers");
const text=v=>console.log(JSON.stringify(v));
const result=vm.runInNewContext(completion.slice(setupStart,setupEnd).replace("}out})();","}return out})();")+"\n({setup,report})",{atlas,text,console});
const aggregate={regions:0,steps:0,split:0,maxB:0,survivors:0,truncated:0};
for(const row of result.report)for(const s of row.sides){for(const key of ["regions","steps","split","truncated"])aggregate[key]+=s.counts[key];aggregate.maxB=Math.max(aggregate.maxB,s.counts.maxB);aggregate.survivors+=s.surv.length;}
if(aggregate.regions!==171||aggregate.steps!==986||aggregate.split!==58||aggregate.maxB!==8||aggregate.survivors||aggregate.truncated||result.report[0].sides[1].counts.regions!==145)throw Error("pure-four mismatch");
console.log(JSON.stringify({aggregate,initial:result.setup.map(r=>r.sides.map(s=>s.cnt)),rows:result.report.map(r=>({u:r.row.u,sides:r.sides.map(s=>({counts:s.counts,reasons:s.reasons,surv:s.surv}))}))},null,2));
