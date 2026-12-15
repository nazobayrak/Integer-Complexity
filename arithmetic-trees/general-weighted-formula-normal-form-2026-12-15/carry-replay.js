function check(){
let cases=0,sharp=0;
for(let b=2;b<=7;b++){
 for(let r=1;r<=4;r++){
  function rec(i,n,H,zero){if(i===r){if(!zero)return;let j=0,v=n;while(v%BigInt(b)===0n){v/=BigInt(b);j++;}if((b-1)*j>H-1)throw Error("carry");cases++;return;}
  for(let c=1;c<=3;c++)for(let e=0;e<=4;e++)rec(i+1,n+BigInt(c)*BigInt(b)**BigInt(e),H+c,zero||e===0);}
  rec(0,0n,0,false);
 }
 for(let j=1;j<=30;j++){let n=BigInt(b),H=b;for(let i=1;i<j;i++){n+=BigInt(b-1)*BigInt(i===0?0:1)*BigInt(b)**BigInt(i);H+=b-1;}if(n!==BigInt(b)**BigInt(j)||H!==1+(b-1)*j)throw Error("sharp");sharp++;}
}
return {cases,sharp};
}
console.log(check());
