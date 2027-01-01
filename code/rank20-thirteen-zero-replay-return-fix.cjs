/* Rank-20 thirteen-zero nonsymmetric five-profile replay.
 * Source audit 92fc603409975893a7740d59dbb5490a259e85a9. Reuse both prior canonical algorithms, not copies.
 * Exact five-row atlas: integer-complexity/thirteen-zero-rank-six-frontier.md §16.
 */
const fs=require("node:fs"),path=require("node:path"),vm=require("node:vm"),crypto=require("node:crypto");
function readPinned(file,blob){const s=fs.readFileSync(path.join(__dirname,file),"utf8");const hash=crypto.createHash("sha1").update("blob "+Buffer.byteLength(s)+"\0").update(s).digest("hex");if(hash!==blob)throw Error("Pinned source changed: "+file);return s;}
const prior=readPinned("rank19-four-by-four-replay.cjs","5082e2d66d2e34bbe2f4a0a9ace7ec647199aac8");
const completion=readPinned("rank20-one-side-completion.cjs","c60261258ee9aca6c76af9c06ed6f33b1d35b800");
const nine=[
  {
    "L": 5,
    "h": [
      3,
      8
    ],
    "u": [
      "26",
      "5131"
    ],
    "w": [
      "9",
      "495"
    ],
    "q": [
      "6",
      "573"
    ],
    "gap": [
      "3",
      "651"
    ],
    "n": 5,
    "rr": "24723"
  },
  {
    "L": 5,
    "h": [
      6,
      10
    ],
    "u": [
      "244",
      "58805"
    ],
    "w": [
      "243",
      "243"
    ],
    "q": [
      "240",
      "240"
    ],
    "gap": [
      "237",
      "237"
    ],
    "n": 4,
    "rr": "10668159"
  },
  {
    "L": 4,
    "h": [
      3,
      8
    ],
    "u": [
      "19",
      "6215"
    ],
    "w": [
      "8",
      "491"
    ],
    "q": [
      "6",
      "525"
    ],
    "gap": [
      "4",
      "559"
    ],
    "n": 5,
    "rr": "21195"
  },
  {
    "L": 3,
    "h": [
      4,
      21
    ],
    "u": [
      "80",
      "7017153607"
    ],
    "w": [
      "23",
      "1512937544"
    ],
    "q": [
      "15",
      "909744273"
    ],
    "gap": [
      "7",
      "306551002"
    ],
    "n": 4,
    "rr": "128919401703"
  },
  {
    "L": 3,
    "h": [
      61,
      3
    ],
    "u": [
      "120480134045351315251152596516",
      "19"
    ],
    "w": [
      "28534768589688469401588774413",
      "5"
    ],
    "q": [
      "18689439076287184637297910036",
      "3"
    ],
    "gap": [
      "8844109562885899873007045659",
      "1"
    ],
    "n": 4,
    "rr": "515847840294045013943464636095"
  }
];
const atlasStart=prior.indexOf("const sharedAssignments="),atlasEnd=prior.indexOf("const linear=");
if(atlasStart<0||atlasEnd<=atlasStart)throw Error("prior atlas markers");
const atlas=vm.runInNewContext("const nine="+JSON.stringify(nine)+";\n"+prior.slice(atlasStart,atlasEnd).replace("10n**12n","3n**100n")+"\n({nine,deduplicated})",{console});
const setupStart=completion.indexOf("const setup=(()=>"),setupEnd=completion.indexOf("const aggregate=");
if(setupStart<0||setupEnd<=setupStart)throw Error("completion markers");
const text=v=>console.log(JSON.stringify(v));
const result=vm.runInNewContext(completion.slice(setupStart,setupEnd).replace("}out})();","}return out})();")+"\n({setup,report})",{atlas,text,console});
const aggregate={regions:0,steps:0,split:0,maxB:0,survivors:0,truncated:0};
for(const row of result.report)for(const s of row.sides){for(const key of ["regions","steps","split","truncated"])aggregate[key]+=s.counts[key];aggregate.maxB=Math.max(aggregate.maxB,s.counts.maxB);aggregate.survivors+=s.surv.length;}
if(aggregate.regions!==2841||aggregate.steps!==11429||aggregate.split!==1378||aggregate.maxB!==9||aggregate.survivors||aggregate.truncated)throw Error("replay mismatch "+JSON.stringify(aggregate));
console.log(JSON.stringify({aggregate,initial:result.setup.map(r=>r.sides.map(s=>s.cnt)),rows:result.report.map(r=>({u:r.row.u,sides:r.sides.map(s=>({counts:s.counts,reasons:s.reasons}))}))},null,2));
