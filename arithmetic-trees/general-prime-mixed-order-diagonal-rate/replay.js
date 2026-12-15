'use strict';
function residues(b,M,d){
 let a=[],x=1;
 for(let i=0;i<d;i++){a.push(x);x=x*b%M;}
 if(x!==1||new Set(a).size!==d)throw Error('bad order');return a;
}
function digits(k,m){
 return m.map(d=>{const a=k%d;k=Math.floor(k/d);return a;});
}
let triples=0,totalOrders=0;
for(const menu of [[[8,3,2],[5,2,4],[27,4,9]],[[9,4,3],[13,3,3],[5,4,2]],[[16,5,4],[17,4,4],[49,8,7]]]){
 const d=menu.map(a=>a[2]),M=menu.reduce((z,a)=>z*a[0],1),D=d.reduce((a,b)=>a*b,1);
 const u=menu.map(([m,g,o])=>residues(g,m,o));
 const labels=Array.from({length:D},(_,i)=>{
   const a=digits(i,d),wanted=a.map((k,j)=>u[j][k]);
   for(let x=1;x<=M;x++)if(menu.every(([m],j)=>x%m===wanted[j]))return {a,x};
   throw Error('CRT');
 });
 if(new Set(labels.map(z=>z.x)).size!==D)throw Error('duplicate label');
 for(const a of labels)for(const b of labels)for(const c of labels){
   const expected=d.every((m,j)=>(a.a[j]+b.a[j]+c.a[j])%m===0);
   if(((a.x*b.x*c.x)%M===1)!==expected)throw Error('wrong CRT tensor');
   triples++;
 }
 totalOrders+=D;
}
function gamma(m){
 let a=0,b=1;
 function z(x){let w=1,S=0,L=0;for(let i=0;i<m;i++,w*=x){S+=w;L+=i*w;}return [S,L/S];}
 for(let i=0;i<72;i++){const t=(a+b)/2;if(z(t)[1]<(m-1)/3)a=t;else b=t;}
 const t=(a+b)/2;return z(t)[0]*t**(-(m-1)/3);
}
const rates={size:72,char2:9*gamma(2)*gamma(4),char3:8*gamma(9)};
console.log(JSON.stringify({triples,totalOrders,rates:Object.fromEntries(Object.entries(rates).map(([k,v])=>[k,v.toFixed(6)]))}));
