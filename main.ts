import{readdirSync,readFileSync,writeFileSync,mkdirSync}from"node:fs";
let I=process.env.MAKEFUN_INPUT_DIR||"/input",O=process.env.MAKEFUN_OUTPUT_DIR||"/output";
for(let d of readdirSync(I).sort()){
let p=readFileSync(I+"/"+d+"/program.bin"),q=readFileSync(I+"/"+d+"/input.bin"),s=new Int32Array(256),t=0,c=new Int32Array(64),u=0,m=new Int32Array(256),o=new Uint8Array(65536),l=0,j=0,h=0,pc=0,e=0;
try{for(;;){
if(h==1e6)throw 10;
if(pc<0||pc>=p.length)throw 9;
let y=p[pc],f=y==1?1:y==2?4:y>47&&y<52?2:0;
if(!(y<8||y>15&&y<35&&y!=31||y>47&&y<53||y>63&&y<66||y>79&&y<84))throw 5;
h++;let n=pc+1+f;if(n>p.length)throw 9;pc=n;
let A=y==7?3:y==23||y==27?1:y>4&&y<7||y==65||y>15&&y<35?2:y<5&&y>2||y>48&&y<51||y==64||y>79&&y^82?1:0;
let B=y>5&&y<8?3:y>3&&y<6?2:y>0&&y<3||y==64||y==82||y>15&&y<35?1:0;
if(t<A)throw 2;
if(t-A+B>256)throw 3;
if(y==0)break;
if(y<3){s[t++]=y==1?(p[n-1]<<24)>>24:p[n-4]|p[n-3]<<8|p[n-2]<<16|p[n-1]<<24}
else if(y==3)t--;
else if(y==4){s[t]=s[t-1];t++}
else if(y==5){let v=s[t-1];s[t-1]=s[t-2];s[t-2]=v}
else if(y==6){s[t]=s[t-2];t++}
else if(y==7){let v=s[t-3];s[t-3]=s[t-2];s[t-2]=s[t-1];s[t-1]=v}
else if(y==23)s[t-1]=-s[t-1]|0;
else if(y==27)s[t-1]=~s[t-1];
else if(y>15&&y<35){let b=s[t-1],a=s[t-2],r;
if((y==19||y==20||y==21||y==22)&&!b)throw 4;
r=y==16?a+b|0:y==17?a-b|0:y==18?Math.imul(a,b):y==19?(a/b)|0:y==20?a%b|0:y==21?Math.floor((a>>>0)/(b>>>0))|0:y==22?(a>>>0)%(b>>>0)|0:y==24?a&b:y==25?a|b:y==26?a^b:y==28?a<<(b&31):y==29?a>>(b&31):y==30?(a>>>(b&31))|0:y==32?a==b?1:0:y==33?a<b?1:0:(a>>>0)<(b>>>0)?1:0;
t-=2;s[t++]=r}
else if(y>47&&y<51){let g=((p[n-2]|p[n-1]<<8)<<16)>>16,v=0;if(y>48)v=s[--t];if(y==48||y==49&&!v||y==50&&v)pc=n+g}
else if(y==51){if(u==64)throw 7;c[u++]=n;pc=p[n-2]|p[n-1]<<8}
else if(y==52){if(!u)throw 8;pc=c[--u]}
else if(y==64){let a=s[t-1];if(a<0||a>255)throw 6;s[t-1]=m[a]}
else if(y==65){let a=s[t-1];if(a<0||a>255)throw 6;m[a]=s[t-2];t-=2}
else if(y==80){let w=""+s[t-1];if(l+w.length>65536)throw 11;t--;for(let k=0;k<w.length;k++)o[l++]=w.charCodeAt(k)}
else if(y==81){if(l>65535)throw 11;o[l++]=s[--t]&255}
else if(y==82)s[t++]=j<q.length?q[j++]:-1;
else{e=s[--t]&255;break}
}}catch(x){e=x}
mkdirSync(O+"/"+d,{recursive:true});
writeFileSync(O+"/"+d+"/stdout.bin",o.slice(0,l));
writeFileSync(O+"/"+d+"/exit.txt",e+"\n");
}
