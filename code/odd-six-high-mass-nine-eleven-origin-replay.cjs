function odd6Origins(H,emit){
// All reduced high M9/11 odd-six origins; raw exponents <=H. Supersets tested by canonical normalization.
const pair=(r,g,p)=>[r,r+g,r+p,r+g+p],prod=(r,a,b)=>a.flatMap(x=>b.map(y=>r+x+y)),star=(r,g,p,q)=>[r,r+g,r+p,r+q,r+g+p,r+g+q,r+p+q,r+g+p+q];
// T9: three primitives and a 3x2 product.
for(let l=1;l<=H;l++)for(let p=l;p<=H;p++)for(let r=2;r<=H&&(l===1||r===2);r++)for(let q=0;r+q<=H;q++)for(let g=0;g<=q;g++)for(let t=0;r+q+t<=H;t++)emit([1,l,p,...prod(r,[0,g,q],[0,t])],9);
// T11 chain, two primitives + 3x3.
for(let j=1;j<=H;j++)for(let l=j;l<=H;l++)for(let r=2;r<=H&&(j===1&&l===1||r===2);r++)for(let p=0;r+p<=H;p++)for(let g=0;g<=p;g++)for(let q=p;r+p+q<=H;q++)for(let t=0;t<=q;t++){if(p===q&&g>t||j>1&&(g!==0||t!==0))continue;emit([j,l,...prod(r,[0,g,p],[0,t,q])],11)}
// T11 chain, three primitives plus three singleton product.
for(let l=2;l<=H;l++)for(let r=3;r<=H;r++)for(let g=0;r+3*g<=H;g++)for(let p=g;r+g+2*p<=H;p++)for(let q=p;r+g+p+q<=H;q++)emit([1,1,l,...star(r,g,p,q)],11);
// T11 product (4 odd raw5,1), only M9 after one carry.
for(let j=1;j<=H;j++)for(let g=2;g+1<=H;g++)for(let p=g;p+1<=H;p++)for(let q=p;q+1<=H;q++)emit([j,2,2,2,2,g+1,g+1,p+1,p+1,q+1,q+1],11);
// T13 product E4 raw6 times singleton; leading2 or4, both child initial depths1.
for(let j=1;j<=H;j++)for(let l=1;l<=H;l++)for(let q=1;q<=H;q++){if(l>1&&q>1)continue;for(let r=2;r+q<=H&&(l===1&&q===1||r===2);r++)for(let g=0;r+q+2*g<=H;g++)for(let p=g;r+q+g+p<=H;p++){let b=[1,l,...pair(r,g,p)],ds=[j,...b.map(x=>x+1),...b.map(x=>x+q)];if(Math.max(...ds)<=H)emit(ds,13)}}
// T13 product E3 raw4 times O2 raw3; leading4 or leading2 with depth2 anchor.
for(let j=1;j<=H;j++)for(let g=2;g+1<=H;g++)for(let l=g;l+1<=H;l++)for(let p=2;p+1<=H;p++){
 for(let [a,b]of [[[1,1,g,l],[1,1,p]],[[1,1,g,l],[1,2,p]],[[1,2,g,l],[1,1,p]]]){let ds=[j,...prod(0,a,b)];if(Math.max(...ds)<=H)emit(ds,13)}
}
// T15 only M9, one anchored fork shape.
for(let j=1;j<=H;j++)for(let g=1;3+g<=H;g++)for(let p=1;3+g+p<=H;p++){let a=[0,0,g],b=[0,p];let v=prod(3,a,b);emit([j,2,2,...v,...v],15)}
for(let j=1;j<=H;j++)for(let l=3;l+4<=H;l++){let v=prod(3,[0,1,l],[0,1]);emit([j,2,2,...v,...v],15)}
}
function odd6Grid(D){let P=[1n];for(let i=1;i<=D+4;i++)P.push(3n*P[i-1]);let E=P[D],A=[],F=[],key=(n,t)=>n+","+t,add=(m,n,t)=>m.set(key(n,t),[n,t]);let z0=new Map;for(let j=0;j<=D;j++)add(z0,P[D-j],1);A[0]=z0;F[0]=z0;for(let z=1;z<=6;z++){let a=new Map,f=new Map;for(let [n,t]of F[z-1].values())for(let j=1;j<=D;j++){let m=n+P[D-j];if(m<=E)add(a,m,t+1)}A[z]=a;for(let i=1;i<=z;i++)for(let [n,t]of A[i].values())for(let [m,s]of F[z-i].values()){let v=n*m;if(v%E===0n&&v/E<=E)add(f,v/E,t*s)}F[z]=f}
function mass(n){let m=0;while(n){m+=Number(n%3n);n/=3n}return m}let actual={9:new Set,11:new Set},menu={9:new Set,11:new Set};for(let z=1;z<=6;z++)for(let [n,t]of A[z].values()){let m=mass(n);if(n<E&&3n*n>2n*E&&actual[m]&&n%2n)actual[m].add(String(n))}
let H=D+3,EH=P[H];odd6Origins(H,(ds,T)=>{if(ds.length!==T)throw Error("raw count");let u=ds.reduce((s,e)=>s+P[H-e],0n);if(u>=EH||u*E%EH!==0n)return;let n=u*E/EH,m=mass(n);if(menu[m]&&3n*n>2n*E)menu[m].add(String(n))});
for(let m of [9,11])for(let n of actual[m])if(!menu[m].has(n))throw Error("missing "+D+" "+m+" "+n);
return {D,actual:[...Object.values(actual)].map(x=>x.size),menu:[...Object.values(menu)].map(x=>x.size),A6:A[6].size}
}
function odd6OriginsAt(H,emit){
const pair=(r,g,p)=>[r,r+g,r+p,r+g+p],prod=(r,a,b)=>a.flatMap(x=>b.map(y=>r+x+y)),star=(r,g,p,q)=>[r,r+g,r+p,r+q,r+g+p,r+g+q,r+p+q,r+g+p+q];
// T9, product deepest J with either p=H (J<=H) or J=H and p<H.
for(let r=2;r<=H;r++)for(let q=0;r+q<=H;q++)for(let t=0;r+q+t<=H;t++){let J=r+q+t;for(let g=0;g<=q;g++){
 for(let l=1;l<=H&&(l===1||r===2);l++)emit([1,l,H,...prod(r,[0,g,q],[0,t])],9);
 if(J===H)for(let p=1;p<H;p++)for(let l=1;l<=p&&(l===1||r===2);l++)emit([1,l,p,...prod(r,[0,g,q],[0,t])],9)
}}
// T11 two primitives + 3x3.
for(let r=2;r<=H;r++)for(let p=0;r+p<=H;p++)for(let q=p;r+p+q<=H;q++){let J=r+p+q;for(let g=0;g<=p;g++)for(let t=0;t<=q;t++){if(p===q&&g>t)continue;
 if(r===2||H===1)for(let j=1;j<=H;j++)if(j===1||g===0&&t===0)emit([j,H,...prod(r,[0,g,p],[0,t,q])],11);
 if(J===H){if(r>2){if(H>1)emit([1,1,...prod(r,[0,g,p],[0,t,q])],11)}else for(let l=1;l<H;l++)for(let j=1;j<=l;j++)if(j===1||g===0&&t===0)emit([j,l,...prod(r,[0,g,p],[0,t,q])],11)}
}}
// T11 three primitives, two initial thirds, star.
for(let r=3;r<=H;r++)for(let g=0;r+3*g<=H;g++)for(let p=g;r+g+2*p<=H;p++)for(let q=p;r+g+p+q<=H;q++){let J=r+g+p+q;emit([1,1,H,...star(r,g,p,q)],11);if(J===H)for(let l=2;l<H;l++)emit([1,1,l,...star(r,g,p,q)],11)}
// T11 odd-four raw five times singleton.
for(let g=2;g+1<=H;g++)for(let p=g;p+1<=H;p++)for(let q=p;q+1<=H;q++){let b=[2,2,2,2,g+1,g+1,p+1,p+1,q+1,q+1];emit([H,...b],11);if(q+1===H)for(let j=1;j<H;j++)emit([j,...b],11)}
// T13 E4 raw6 times singleton.
for(let l=1;l<=H;l++)for(let q=1;q<=H;q++){if(l>1&&q>1)continue;for(let r=2;r+q<=H&&(l===1&&q===1||r===2);r++)for(let g=0;r+q+2*g<=H;g++)for(let p=g;r+q+g+p<=H;p++){let b=[1,l,...pair(r,g,p)],v=[...b.map(x=>x+1),...b.map(x=>x+q)],J=Math.max(...v);if(J>H)continue;emit([H,...v],13);if(J===H)for(let j=1;j<H;j++)emit([j,...v],13)}}
// T13 E3 raw4 times O2 raw3.
for(let g=2;g+1<=H;g++)for(let l=g;l+1<=H;l++)for(let p=2;l+p<=H;p++){for(let [a,b]of [[[1,1,g,l],[1,1,p]],[[1,1,g,l],[1,2,p]],[[1,2,g,l],[1,1,p]]]){let v=prod(0,a,b),J=Math.max(...v);if(J>H)continue;emit([H,...v],13);if(J===H)for(let j=1;j<H;j++)emit([j,...v],13)}}
// T15 specific family.
for(let g=1;3+g<=H;g++)for(let p=1;3+g+p<=H;p++){let v=prod(3,[0,0,g],[0,p]),b=[2,2,...v,...v];emit([H,...b],15);if(3+g+p===H)for(let j=1;j<H;j++)emit([j,...b],15)}
for(let l=3;l+4<=H;l++){let v=prod(3,[0,1,l],[0,1]),b=[2,2,...v,...v];emit([H,...b],15);if(l+4===H)for(let j=1;j<H;j++)emit([j,...b],15)}
}
let result=[5,6,7,8,9].map(D=>{let x=odd6Grid(D),a=new Set,b=new Set,k=(ds,t)=>t+":"+ds.slice().sort((x,y)=>x-y).join(",");odd6Origins(D,(ds,t)=>{if(Math.max(...ds)===D)a.add(k(ds,t))});odd6OriginsAt(D,(ds,t)=>{if(Math.max(...ds)!==D)throw Error("H");b.add(k(ds,t))});if(a.size!==b.size||[...a].some(x=>!b.has(x)))throw Error("split");return{...x,rawBoundary:a.size}});if(typeof text==="function")text(result);else console.log(JSON.stringify(result,null,2));
