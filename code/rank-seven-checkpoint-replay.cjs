'use strict';
// Source-replay shortcut: a checked snapshot contains ONLY affected chain shapes;
// all other shapes are represented by their explicitly unchanged counts.
// Usage: node code/rank-seven-checkpoint-replay.cjs tables/rank-seven-three-chain-checkpoint.json code/<next-wrapper>.cjs
const fs=require('fs'),path=require('path'),assert=(x,m)=>{if(!x)throw Error(m)};
function run(snapshot,wrapperPath){
 const snap=typeof snapshot==='string'?JSON.parse(fs.readFileSync(snapshot,'utf8')):snapshot;
 assert(snap.schema===1&&snap.scope==='three-chain-only','checkpoint schema');
 assert(Object.keys(snap.atlas).length===snap.affectedTotals.shapes,'affected shapes');
 let modes=0,fractionBranches=0;for(let x of Object.values(snap.atlas)){assert(x.A.length===3&&x.A.every((v,i)=>v===i-1),'chain scope');modes+=x.kept.length;for(let m of x.kept)for(let b of m.branches)fractionBranches+=b.fr.length;}
 assert(modes===snap.affectedTotals.modes&&fractionBranches===snap.affectedTotals.fractionBranches,'checkpoint counts');
 for(let k of ['shapes','modes','fractionBranches'])assert(snap.globalTotals[k]===snap.affectedTotals[k]+snap.nonaffectedTotals[k],'global tally');
 const source=fs.readFileSync(path.join(__dirname,'first-fractional-reverse-closure-replay.cjs'),'utf8'),marker=source.indexOf('\nlet result={},atlas={};');
 assert(marker>=0,'screen-only marker');
 const lazy=name=>({obligation:(...args)=>require(name).obligation(...args)});
 const moduleScreen={};new Function('require','module','replayInput','dualInput','jointDualInput','planeDualInput','childDualInput','pairDualInput','secondDualInput','tripleDualInput','rayDualInput','compactDualInput','thirdDualInput','canonicalDualInput','spanDualInput','rankCompactDualInput','minCodeDualInput','nonzeroTopDualInput',source.slice(0,marker)+'\nmodule.exports={screen};')(undefined,moduleScreen,{atlas:{}},lazy('./residual-top-free-dual-screen.cjs'),lazy('./residual-joint-positive-dual-screen.cjs'),lazy('./residual-rank-three-plane-dual-screen.cjs'),lazy('./residual-targeted-quotient-dual-screen.cjs'),lazy('./residual-pair-compatible-dual-screen.cjs'),lazy('./residual-second-certificate-neighborhood-screen.cjs'),lazy('./residual-triple-positive-neighborhood-screen.cjs'),lazy('./residual-kernel-ray-form-screen.cjs'),lazy('./residual-compact-dual-disjunction-screen.cjs'),lazy('./residual-third-certificate-quotient-screen.cjs'),lazy('./residual-canonical-triple-quotient-screen.cjs'),lazy('./residual-canonical-double-span-screen.cjs'),lazy('./residual-incremental-dual-span-screen.cjs'),lazy('./residual-minimum-group-code-screen.cjs'),lazy('./residual-nonzero-top-dual-screen.cjs'));
 const wrapper=fs.readFileSync(wrapperPath,'utf8'),priorName=wrapper.match(/const prior=typeof require==='function'\?require\('\.\/[^']+'\):([A-Za-z0-9_]+);/)?.[1];
 assert(priorName,'prior source binding');
 const module={};let vars={[priorName]:{atlas:snap.atlas,totals:snap.affectedTotals},replayModule:moduleScreen.exports,...snap.menus,gapCatalogueInput:require('../tables/rank-seven-primitive-gap-queue-catalogue-189.json'),dominatedCatalogueInput:require('../tables/rank-seven-dominated-endpoint-catalogue-191.json'),indexedCatalogueInput:require('../tables/rank-seven-nontrivial-index-catalogue-192.json')};
 new Function('require','module','console',...Object.keys(vars),wrapper)(undefined,module,{log(){}},...Object.values(vars));
 const r=module.exports,globalTotals=Object.fromEntries(Object.entries(r.totals).map(([k,v])=>[k,v+snap.nonaffectedTotals[k]]));
 return{stats:r.stats,affectedTotals:r.totals,globalTotals,atlas:r.atlas,nonaffectedTotals:snap.nonaffectedTotals};
}
module.exports={run};if(require.main===module)console.log(JSON.stringify(run(process.argv[2],process.argv[3])));
