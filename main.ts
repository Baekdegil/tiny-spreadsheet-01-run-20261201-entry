import{mkdirSync,readdirSync,readFileSync,writeFileSync}from'node:fs';
const{MAKEFUN_INPUT_DIR:I='/input',MAKEFUN_OUTPUT_DIR:W='/output'}=process.env;
const J=v=>v&&typeof v.e=='string',F=Math.floor,th=c=>{throw{e:c}};
const at=s=>[s.charCodeAt(0)-64,+s.slice(1)];
const K=/(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?\d+(?::\$?[A-Z]\$?\d+)?)|([A-Za-z_]\w*)|(<>|<=|>=|[-+*/^&=<>%(),]))/gy;
function P(s){const t=[...s.matchAll(K)],ns=[];let i=0;
const o=v=>t[i]?.[5]===v,b=(n,p)=>()=>{let a=n();while(p.includes(t[i]?.[5]))a=['b',t[i++][5],a,n()];return a},r=()=>{const x=t[i++];
if(x[1])return['l',+x[1]];if(x[2])return['l',x[2].slice(1,-1).replaceAll('""','"')];
if(x[3]){const[a,c]=x[3].replaceAll('$','').split(':').map(at);if(!c){ns.push(a);return['r',a[0],a[1],a[0],a[1]]}const q=[a[0],a[1],c[0],c[1]];ns.push(q);return['g',...q]}
if(x[4]){const w=x[4].toUpperCase();if(o('(')){i++;const a=[];while(!o(')')){a.push(e());o(',')&&i++}i++;return['f',w,a]}return{TRUE:['l',true],FALSE:['l',false]}[w]||['m',w]}
const y=e();i++;return y},u=()=>o('-')||o('+')?['u',t[i++][5],u()]:r(),q=()=>{let a=u();for(;o('%');i++)a=['p',a];return a},e=b(b(b(b(b(q,'^'),'*/'),'+-'),'&'),'=<><><=>=');const y=e();y.ns=ns;return y}
const N=/^\s*([+-]?(?:\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
const n=v=>typeof v=='number'?v:v===null?0:typeof v=='boolean'?+v:(m=>m?+m[1]/(m[2]?100:1):th('#VALUE!'))(N.exec(v));
const s=v=>{if(J(v))throw v;return typeof v=='string'?v:v===null?'':typeof v=='boolean'?v?'TRUE':'FALSE':''+ +v.toPrecision(15)};
const B=v=>typeof v=='boolean'?v:v===null?false:typeof v=='number'?v!==0:{TRUE:true,FALSE:false}[v.toUpperCase()]??th('#VALUE!');
const R=v=>+{number:0,string:1,boolean:2}[typeof v];
const z=(a,b)=>a===null?b===null?0:[0,'',false][R(b)]:a;
const O=(a,b)=>{a=z(a,b);b=z(b,a);const x=R(a),y=R(b);if(x!==y)return x<y?-1:1;if(x===1)a=a.toLowerCase(),b=b.toLowerCase();return a<b?-1:+(a>b)};
const L=(v,l,t)=>{let f=-1;const y=R(v);for(let k=0;k<l.length;k++){const x=l[k];if(x===null||J(x)||R(x)!==y)continue;const o=O(x,v);if(t===0&&o===0)return k;if(t!==0){if(t===1?o<=0:o>=0)f=k;else break}}return f};
function G(t){const M={},A=[];
for(const L of t.split('\n')){if(!L)continue;const[R,s]=L.split('\t'),[c,r]=at(R),x={c,r,ref:R};
if(s[0]=='='){x.a=P(s.slice(1));A.push(x)}else x.v=s[0]=="'"?s.slice(1):{TRUE:true,FALSE:false}[s]??(/^-?\d+(\.\d+)?$/.test(s)?+s:s);M[r*32+c]=x}
const Y=new Set();
const dp=f=>{const o=[];for(const n of f.a.ns){if(n.length==2){const g=M[n[1]*32+n[0]];if(g&&g.a)o.push(g)}else for(const g of A)if(g.c>=n[0]&&g.c<=n[2]&&g.r>=n[1]&&g.r<=n[3])o.push(g)}return o};
const cy=f=>{const s=new Set([f]),q=[f];while(q.length){const w=q.pop();for(const g of dp(w)){if(g===f)return 1;if(!s.has(g))q.push(g),s.add(g);}}return 0};
for(const f of A)if(cy(f))Y.add(f);
const g=(c,r)=>{const x=M[r*32+c];if(!x)return null;if(!x.a)return x.v;if(Y.has(x))return{e:'#CIRC!'};try{return x.v??=e(x.a)??0}catch(er){return x.v=er}};
const U=n=>'gr'.includes(n[0])?n.slice(1):null;
const X=q=>{const o=[];for(let r=q[1];r<=q[3];r++)for(let c=q[0];c<=q[2];c++)o.push(g(c,r));return o};
const h=a=>{const o=[];for(const d of a){const q=U(d);if(q){for(const v of X(q)){if(J(v))throw v;if(typeof v=='number')o.push(v)}}else o.push(n(e(d)))}return o};
const wh=a=>Math.trunc(n(e(a)));
const rq=n=>{const q=U(n);if(!q)th('#VALUE!');return q};
const sd=(a,l)=>{const t=s(e(a[0]));const y=a.length==2?wh(a[1]):1;if(y<0)th('#VALUE!');return l?t.slice(0,y):y===0?'':t.slice(-y)};
const pt=(a,k)=>{let y=F(n(e(a[0])));const t=new Date((y-25569)*864e5);return t['getUTC'+['FullYear','Month','Date'][k]]()+(k==1)};
const S={SUM:a=>h(a).reduce((s,v)=>s+v,0),
AVERAGE:a=>{const x=h(a);return x.reduce((s,v)=>s+v,0)/(x.length||th('#DIV/0!'))},
MIN:a=>{const x=h(a);return x.length?Math.min(...x):0},
MAX:a=>{const x=h(a);return x.length?Math.max(...x):0},
COUNT:a=>{let k=0;for(const d of a){const q=U(d);if(q){for(const v of X(q))if(typeof v=='number')k++}else{let v;try{v=e(d)}catch{}k+=typeof v=='number'||typeof v=='boolean'||typeof v=='string'&&N.test(v)?1:0}}return k},
IF:a=>{const c=B(e(a[0]));return c?e(a[1]):a.length==3?e(a[2]):false},
VLOOKUP:a=>{const v=e(a[0]);if(v===null)th('#N/A');const q=rq(a[1]);const c=wh(a[2]),p=a.length==4?B(e(a[3])):true;if(c<1)th('#VALUE!');if(c>q[2]-q[0]+1)th('#REF!');const k=L(v,X([q[0],q[1],q[0],q[3]]),p?1:0);if(k<0)th('#N/A');return g(q[0]+c-1,q[1]+k)},
INDEX:a=>{const q=rq(a[0]);let r=wh(a[1]),c=1;if(a.length==3)c=wh(a[2]);else if(q[1]==q[3]&&q[2]>q[0])c=r,r=1;if(r<1||c<1)th('#VALUE!');if(r>q[3]-q[1]+1||c>q[2]-q[0]+1)th('#REF!');return g(q[0]+c-1,q[1]+r-1)},
MATCH:a=>{const v=e(a[0]);if(v===null)th('#N/A');const q=rq(a[1]);let t=1;if(a.length==3)t=Math.sign(wh(a[2]));if(q[1]!=q[3]&&q[0]!=q[2])th('#N/A');const k=L(v,X(q),t);if(k<0)th('#N/A');return k+1},
CONCAT:a=>{let o='';for(const d of a){const q=U(d);for(const v of q?X(q):[e(d)])o+=s(v)}return o},
LEFT:a=>sd(a,1),RIGHT:a=>sd(a,0),
LEN:a=>s(e(a[0])).length,
DATE:a=>{const[y,m,d]=a.map(wh);const o=y*12+m-1,yy=F(o/12),t=new Date(0);t.setUTCFullYear(yy,o-yy*12,1);const x=t/864e5+25569+d-1;if(!(x>=61&&x<=2958465))th('#NUM!');return x},
YEAR:a=>pt(a,0),MONTH:a=>pt(a,1),DAY:a=>pt(a,2)};
function b(op,a,c){if(op=='&')return s(a)+s(c);
if('=<>'.includes(op[0])){const o=O(a,c);return{'=':o==0,'<>':o!=0,'<':o<0,'>':o>0,'<=':o<=0,'>=':o>=0}[op]}
const x=n(a),y=n(c);
if(op=='^'){if(x===0&&y===0)th('#NUM!');const p=x**y;if(p!==p)th('#NUM!');return p}
if(op==='/'){if(y===0)th('#DIV/0!');return x/y}
return op=='+'?x+y:op=='-'?x-y:x*y}
function e(n2){switch(n2[0]){
case'l':return n2[1];
case'r':{const v=g(n2[1],n2[2]);if(J(v))throw v;return v}
case'g':th('#VALUE!');
case'm':th('#NAME?');
case'u':{const v=e(n2[2]);return n2[1]=='+'?v:-n(v)||0}
case'p':return n(e(n2[1]))/100;
case'f':{const v=(S[n2[1]]||th('#NAME?'))(n2[2]);if(J(v))throw v;return v}
default:return b(n2[1],e(n2[2]),e(n2[3]))}}
const f=v=>J(v)?v.e:typeof v=='boolean'?(v?'TRUE':'FALSE'):typeof v=='string'?'"'+v+'"':v===null?'0':''+(v||0);
return A.map(x=>x.ref+'\t'+f(g(x.c,x.r))+'\n').join('')}
for(const d of readdirSync(I)){mkdirSync(W+'/'+d,{recursive:true});writeFileSync(W+'/'+d+'/values.txt',G(readFileSync(I+'/'+d+'/workbook.txt','utf8')))}
