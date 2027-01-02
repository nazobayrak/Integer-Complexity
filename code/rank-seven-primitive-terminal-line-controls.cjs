'use strict';
// §228 primitive terminal depth-lattice catalogue controls.
const source=typeof require==='function'?require('fs').readFileSync(require('path').join(__dirname,'rank-seven-primitive-terminal-line-support-replay.cjs'),'utf8'):wrapperSource;
const {largerLines,ratioCell}=new Function(source.slice(source.indexOf('function largerLines('),source.indexOf('let stats={unitStrictProfiles:'))+';return{largerLines,ratioCell};')();
const {candidates}=typeof require==='function'?require('./rank-seven-strict-middle-larger-terminal-replay.cjs'):scalarInput;
const lines=largerLines(20),assert=(x,m)=>{if(!x)throw Error(m)};let seed=2282027,rand=n=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return(seed>>>8)%n;},checked=0;
for(let f=0;f<18000;f++){let d=1+rand(14),z=d+1+rand(19*d),e=z+1+rand(z),q=1+rand(30),l=Math.floor(q*z/d)+1+rand(4),h=Math.floor(l*e/z)+1,rows=candidates(d,z,e,q,l,h);if(!rows.length)continue;let first=rows.filter(x=>x.t===rows[0].t);if(rows[0].t!==2*e+z&&first.length===1)continue;if(z===2*d&&e===4*d)continue;let k=Math.ceil(z/d)-1,high=e>d+z;assert(lines.some(line=>line[0]*e+line[1]*d+line[2]*z===0&&ratioCell(line,k,high,true)),'retained candidate line coverage');checked++;}
let grid=lines.filter(([a,b,c])=>4*a+b+2*c===0&&a!==0),rejected=grid.filter(line=>!ratioCell(line,1,true,true));
assert(lines.length===387&&!lines.some(x=>x.join(',')==='1,-2,-1'),'primitive menu');assert(grid.length===6&&rejected.length===3,'grid cell prefilter');
let out={lines:lines.length,checked,gridLines:grid.length,rejected:rejected.length};if(typeof module!=='undefined')module.exports=out;console.log(JSON.stringify(out));