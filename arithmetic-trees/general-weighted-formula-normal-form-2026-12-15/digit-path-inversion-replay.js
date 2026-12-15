function replay(){
 const digit=(n,g)=>{let a=[],s=0n;for(let j=0;n;j++,n/=g){let d=n%g;if(d){a.push(j);s+=d;}}return {a,s:Number(s)}};
 const templates=[
 {p:[-1],A:[1],s:[0]},
 {p:[-1,0],A:[1,2],s:[0,1]},
 {p:[-1,0,0],A:[2,1,3],s:[0,2,1]},
 {p:[-1,0,1,1],A:[1,2,1,2],s:[0,1,2,3]},
 {p:[-1,0,0,2],A:[3,1,2,1],s:[0,2,1,2]}
 ];
 function terms(T){let out=[];for(let mask=1;mask<2**T.p.length;mask+=2){let c=1n,ok=true;for(let i=0;i<T.p.length;i++){let yes=mask>>i&1;if(yes&&i&&!(mask>>T.p[i]&1)){ok=false;break;}if(yes)c*=BigInt(T.A[i]);else if(mask>>T.p[i]&1 && i)c*=BigInt(T.s[i]);}if(ok)out.push({mask,c});}return out;}
 function ev(T,e,g){let a=T.A.map((x,i)=>BigInt(x)*g**BigInt(e[i]));for(let i=a.length-1;i>0;i--)a[T.p[i]]*=a[i]+BigInt(T.s[i]);return a[0];}
 function path(T,i){let m=0;while(i>=0){m|=1<<i;i=T.p[i];}return m;}
 function inv(T,ts,n,g,cap,menu){let D=digit(n,g),S=ts.reduce((s,t)=>s+digit(t.c,g).s,0),J=(S-D.s)/(Number(g)-1);if(J<0||!Number.isInteger(J))return [];
 let e=[],cum=[],ans=[];
 const C=T.p.map((_,i)=>{let t=ts.find(t=>t.mask===path(T,i)),l=digit(t.c,g).a[0],P=new Set;for(let j of D.a)for(let z=0;z<=J;z++)if(j-l-z>=0)P.add(j-l-z);return [...P].sort((a,b)=>a-b)});
 function rec(i){if(i===T.p.length){if(ev(T,e,g)===n)ans.push(e.join(","));return;}for(let c of C[i]){let x=c-(i?cum[T.p[i]]:0);if(x<0||x>cap||!menu(x))continue;if(x===0&&T.A[i]===1&&!T.p.includes(i))continue;cum[i]=c;e[i]=x;rec(i+1);}}
 rec(0);return ans.sort();
 }
 let cases=0,solutions=0,negative=0,termChecks=0;
 for(let g of [2n,3n,5n])for(let T of templates){let ts=terms(T),N=T.p.length;for(let mode of [0,1]){let menu=e=>mode===0||e!==1,cap=4,M=new Map;
 function rec(e){if(e.length===N){if(e.some((x,i)=>x===0&&T.A[i]===1&&!T.p.includes(i)))return;let n=ev(T,e,g),sum=ts.reduce((s,t)=>s+t.c*g**BigInt(e.reduce((z,x,i)=>z+((t.mask>>i&1)?x:0),0)),0n);if(n!==sum)throw Error("terms");termChecks++;if(!M.has(n))M.set(n,[]);M.get(n).push(e.join(","));return;}for(let x=0;x<=cap;x++)if(menu(x))rec([...e,x]);}
 rec([]);for(let [n,expected] of M){let a=inv(T,ts,n,g,cap,menu);if(a.join(";")!==expected.sort().join(";"))throw Error("inverse "+n);cases++;solutions+=a.length;}
 for(let n=1n;n<=100n;n++)if(!M.has(n)){if(inv(T,ts,n,g,cap,menu).length)throw Error("false positive");negative++;}
 }}
 return {cases,solutions,negative,termChecks};
}
console.log(replay());
