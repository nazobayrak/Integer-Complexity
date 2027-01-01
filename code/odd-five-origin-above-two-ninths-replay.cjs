function O5origins(H,emit){const prod=(r,a,b)=>a.flatMap(x=>b.map(y=>r+x+y)),pair=(r,g,p)=>[r,r+g,r+p,r+g+p],star=(r,G)=>G.reduce((a,g)=>[...a,...a.map(x=>x+g)],[r]);
// raw7 O4 primitive plus 3x2
for(let j=1;j<=H;j++)for(let r=2;r<=H&&(j===1||r===2);r++)for(let l=0;r+l<=H;l++)for(let g=0;g<=l;g++)for(let p=0;r+l+p<=H;p++)emit([j,...prod(r,[0,g,l],[0,p])],7);
// raw7 O5 three primitives plus 2x2
for(let j=1;j<=H;j++)for(let l=j;l<=H;l++)for(let p=l;p<=H;p++)for(let r=2;r<=H&&(j<=2||r===2);r++)for(let g=0;r+2*g<=H;g++)for(let q=g;r+g+q<=H;q++)emit([j,l,p,...pair(r,g,q)],7);
// raw9 O4 star
for(let r=3;r<=H;r++)for(let g=0;r+3*g<=H;g++)for(let p=g;r+g+2*p<=H;p++)for(let q=p;r+g+p+q<=H;q++)emit([1,...star(r,[g,p,q])],9);
// raw9 O5 four-token chain times singleton
for(let j=1;j<=H;j++)for(let r=2;r<=H&&(j===1||r<=3);r++)for(let l=0;r+l<=H;l++)for(let g=0;g<=l;g++)for(let q=l;r+q<=H;q++)for(let p=0;r+q+p<=H;p++)emit([j,...prod(r,[0,g,l,q],[0,p])],9);
// raw11 O5 odd3 fork times singleton
for(let j=1;j<=H;j++)for(let J=2;J<=H;J++)for(let R=3;R<=H;R++){if(j>1&&J>3&&R>3)continue;for(let p=0;J+p<=H&&R+p<=H;p++)for(let g=0;R+p+2*g<=H;g++)for(let l=g;R+p+g+l<=H;l++)emit([j,J,J+p,...star(R,[p,g,l])],11)}
// raw13 O5 three-token x two x two
for(let j=1;j<=H;j++)for(let r=3;r<=H&&(j===1||r===3);r++)for(let l=0;r+l<=H;l++)for(let g=0;g<=l;g++)for(let p=0;r+l+2*p<=H;p++)for(let q=p;r+l+p+q<=H;q++)emit([j,...prod(r,[0,g,l],star(0,[p,q]))],13);
// raw17 O5 four singleton star
for(let r=4;r<=H;r++)for(let g=0;r+4*g<=H;g++)for(let l=g;r+g+3*l<=H;l++)for(let p=l;r+g+l+2*p<=H;p++)for(let q=p;r+g+l+p+q<=H;q++)emit([1,...star(r,[g,l,p,q])],17);
}
function O5grid(D){let P=[1n];for(let i=1;i<=D+6;i++)P.push(3n*P[i-1]);let E=P[D],A=[],F=[],key=(n,t)=>n+","+t,add=(m,n,t)=>m.set(key(n,t),[n,t]);let z0=new Map;for(let j=0;j<=D;j++)add(z0,P[D-j],1);A[0]=z0;F[0]=z0;for(let z=1;z<=5;z++){let a=new Map,f=new Map;for(let [n,t]of F[z-1].values())for(let j=1;j<=D;j++){let m=n+P[D-j];if(m<=E)add(a,m,t+1)}A[z]=a;for(let i=1;i<=z;i++)for(let [n,t]of A[i].values())for(let [m,s]of F[z-i].values()){let v=n*m;if(v%E===0n&&v/E<=E)add(f,v/E,t*s)}F[z]=f}
function mass(n){let m=0;while(n){m+=Number(n%3n);n/=3n}return m}let actual={},menu={};for(let m of [7,9,11,13,15,17]){actual[m]=new Set;menu[m]=new Set}for(let z=1;z<=5;z++)for(let [n,t]of A[z].values()){let m=mass(n);if(n<E&&9n*n>2n*E&&actual[m]&&n%2n)actual[m].add(String(n))}
let H=D+5,EH=P[H];O5origins(H,(ds,T)=>{if(ds.length!==T)throw Error("raw count");let u=ds.reduce((s,e)=>s+P[H-e],0n);if(u>=EH||u*E%EH!==0n)return;let n=u*E/EH,m=mass(n);if(menu[m]&&9n*n>2n*E)menu[m].add(String(n))});for(let m of [7,9,11,13,15,17])for(let n of actual[m])if(!menu[m].has(n))throw Error("missing "+D+" "+m+" "+n);return {D,actual:Object.values(actual).map(x=>x.size),menu:Object.values(menu).map(x=>x.size),A5:A[5].size}
}
let r=[5,6,7,8,9].map(O5grid);if(typeof text==="function")text(r);else console.log(JSON.stringify(r,null,2));
