function controls(D){
let P=[1n];for(let i=1;i<=D+2;i++)P.push(3n*P[i-1]);let E=P[D],A=[],F=[],key=(n,t)=>n+","+t,add=(m,n,t)=>m.set(key(n,t),[n,t]);let z0=new Map;for(let j=0;j<=D;j++)add(z0,P[D-j],1);A[0]=z0;F[0]=z0;for(let z=1;z<=6;z++){let a=new Map,f=new Map;for(let [n,t]of F[z-1].values())for(let j=1;j<=D;j++){let m=n+P[D-j];if(m<=E)add(a,m,t+1)}A[z]=a;for(let i=1;i<=z;i++)for(let [n,t]of A[i].values())for(let [m,s]of F[z-i].values()){let v=n*m;if(v%E===0n&&v/E<=E)add(f,v/E,t*s)}F[z]=f}
function mass(n){let m=0;while(n){m+=Number(n%3n);n/=3n}return m}let actual5=new Set,checks6=0;for(let z=1;z<=6;z++)for(let [n,t]of A[z].values()){let m=mass(n);if(z<=5&&n<E&&3n*n>2n*E&&m===7&&n%2n)actual5.add(String(n));if(n<E&&m===13&&n%2n){checks6++;if(3n*n>2n*E)throw Error("mass13 high")}}
let H=D+1,E2=P[H],menu=new Set;function test(n){if(n%E2===0n)return;let scaled=n*E;if(scaled%E2)return;let x=scaled/E2;if(x<E&&3n*x>2n*E&&mass(x)===7)menu.add(String(x))}
for(let l=1;l<=H;l++)for(let p=l;p<=H;p++)for(let r=2;r<=H&&(l===1||r===2);r++)for(let g=0;r+2*g<=H;g++)for(let q=g;r+g+q<=H;q++)test(P[H-1]+P[H-l]+P[H-p]+P[H-r-g-q]*(P[g]+1n)*(P[q]+1n));
for(let g=2;g<=H;g++)for(let l=g+1;l+1<=H;l++)test(P[H-1]+2n*(2n*P[H-2]+P[H-g-1]+P[H-l-1]));
for(let z of actual5)if(!menu.has(z))throw Error("missing high O5 "+z);
return {D,A:A.map(x=>x.size),F:F.map(x=>x.size),high5:actual5.size,checkedMass13:checks6,menu:menu.size}
}
let result=[3,4,5,6,7,8,9].map(controls);if(typeof text==="function")text(result);else console.log(JSON.stringify(result,null,2));
