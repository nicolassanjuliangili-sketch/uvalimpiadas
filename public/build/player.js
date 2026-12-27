var Nn=n=>{if(n<=0)return 0;let t=24/.6;return n<t?33*n+.3*n*n:33*t+.3*t*t+57*(n-t)},T0=n=>()=>{n|=0,n=n+1831565813|0;let t=Math.imul(n^n>>>15,1|n);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296},Vs=new Map;function Ws(n){if(Vs.has(n))return Vs.get(n);let t=T0(n),e=[],i=62,s=46;for(let a=0;a<160;a++){let o=Math.max(19.6,30.5-a*.45),l=a>11&&a%5===2&&!e[a-1].twin,c=!l&&a>6&&t()<Math.min(.55,.2+a*.012)?{a:4+t()*Math.min(6,2+a*.12),w:1.6+t()*1.1,p:t()*6}:null,h=(c?c.a:0)+7+o/2,u=l?8:Math.min(32,17+a*1.2),d=(t()<.5?-1:1)*u*(l?t():.35+t()*.65),p=s+d;(p<h||p>91-h)&&(p=s-d),p=Math.max(h,Math.min(91-h,p)),a&&(i+=l?25:45+Math.min(11,a*.3)),e.push({i:a,x:i,c:p,gap:c?o+1.5:o,mv:c,twin:l}),s=p}let r={g:e};return Vs.set(n,r),Vs.size>6&&Vs.delete(Vs.keys().next().value),r}var Yr=(n,t)=>n.mv?n.c+Math.sin(t*n.mv.w+n.mv.p)*n.mv.a:n.c,Uh={NECK:2.9,BODY:6.2,NL:15},Dh=()=>({a:1,y:46,v:0,t:0,fly:!1,dead:!1,g:0,scores:[],far:0,st:{flaps:0}});function Mo(n,t,e,i=()=>{}){if(n.dead){n.v+=262*t,n.y+=n.v*t;return}if(!n.fly)return;n.t+=t,n.v=Math.min(105,n.v+262*t),n.y+=n.v*t;let s=Nn(n.t),{NECK:r,BODY:a,NL:o}=Uh;for(n.y<3.3&&(n.y=3.3,n.v=Math.max(0,n.v));e.g[n.g].x+r<s;)n.g++,i("gate");let l=n.y>91-3.3;for(let c=Math.max(0,n.g-1);c<=n.g+1;c++){let h=e.g[c],u=Math.abs(h.x-s);if(u>a+3.3)continue;let d=Math.abs(n.y-Yr(h,n.t))-h.gap/2;(d+3.3>0&&u<r+3.3*.72||d+3.3>o&&u<a+3.3*.72)&&(l=!0)}l&&To(n,i)}function To(n,t=()=>{}){n.dead||!n.fly||(n.dead=!0,n.fly=!1,n.v=-62,n.scores.push(n.g),n.far=Math.max(n.far,Nn(n.t)),t("crash"))}function So(n,t=()=>{}){n.dead||(n.fly=!0,n.v=-73,n.st.flaps++,t("flap"))}function Nh(n){return n.a>=3?!1:(n.a++,n.y=46,n.v=0,n.t=0,n.g=0,n.dead=!1,n.fly=!1,!0)}var hn=(n,t,e)=>(n=+n,Number.isFinite(n)?Math.max(t,Math.min(e,n)):0),rf=n=>n.length?Math.max(...n):0,wo=class{constructor({ids:t,bots:e=[],seed:i,startAt:s,now:r,emit:a}){Object.assign(this,{seed:i,startAt:s,now:r,emit:a,bots:new Set(e)}),this.traps=new Map,this.k=new Map(t.map(o=>[o,{id:o,y:46,v:0,a:1,t0:0,t:0,g:0,scores:[],far:0,st:null,end:!1,fin:0}]))}time(){return(this.now()-this.startAt)/1e3}pos(t,e){let i=this.k.get(t);if(!i||i.end||!Array.isArray(e))return;let s=hn(e[2],1,3)|0;s<=i.scores.length||(i.y=hn(e[0],-20,140),i.v=hn(e[1],-200,200),i.a=s,i.t0=hn(e[3],0,2e5)|0,i.g=hn(e[4],0,159)|0,i.t=hn(e[5],this.now()-1e3,this.now()+50))}handle(t,e){let i=this.k.get(t);if(i){if(e.t==="p")this.pos(t,e.k);else if(e.t==="crash"&&!i.end){let s=hn(e.a,1,3)|0;for(;i.scores.length<s-1;)i.scores.push(0);if(i.scores.length>=s)return;let r=hn(e.g,0,159)|0,a=hn(e.d,0,Nn(this.time()+1));i.scores.push(a<Ws(this.seed).g[Math.max(0,r-1)].x-2?0:r),i.far=Math.max(i.far,a),i.st=e.st||null,i.t0=0,i.end=s>=3,this.emit({t:"fx",f:"crash",id:t,a:s,d:Math.round(a),y:hn(e.y,0,100),end:i.end})}}}order(){let t=e=>Math.max(rf(e.scores),e.end?0:e.g);return[...this.k.values()].sort((e,i)=>t(i)-t(e)||i.far-e.far||i.scores.reduce((s,r)=>s+r,0)-e.scores.reduce((s,r)=>s+r,0))}snap(){return{t:"s",T:this.now(),k:[...this.k.values()].map(t=>[t.id,+t.y.toFixed(1),Math.round(t.v),t.end?0:t.a,t.t0,t.t])}}over(t,e){let i=this.time(),s=this.k.size>this.bots.size,r=[...this.k.values()].filter(a=>!a.end&&(!s||!this.bots.has(a.id))&&(this.bots.has(a.id)||e(a.id)));return i>120+1.5?!0:r.length?(this.doneAt=0,!1):(this.doneAt||=t+2600,t>this.doneAt)}result(){let t=(i,s)=>+(i.st&&i.st[s])||0,e=i=>i.scores.filter(s=>!s).length;return{rows:this.order().map(i=>{let s=Math.max(rf(i.scores),i.end?0:i.g);return{id:i.id,ok:i.scores.length>0||i.g>0,n:s,txt:`${s} ${s===1?"obst\xE1culo":"obst\xE1culos"}`,tries:i.scores}}),last:"Despeg\xF3 tres veces, que ya es algo",pool:[["Colibr\xED","# aleteos",i=>t(i,"flaps"),30],["De menos a m\xE1s","Mejor\xF3 # obst\xE1culos del primer intento al \xFAltimo",i=>i.scores.length===3?i.scores[2]-i.scores[0]:0,3],["Se vino abajo","Hizo # menos en el \xFAltimo que en el primero",i=>i.scores.length===3?i.scores[0]-i.scores[2]:0,3],["Cero patatero","Despegues sin pasar ni una botella: #",e,1],["Reloj suizo","# obst\xE1culos sumando los tres intentos",i=>i.scores.reduce((s,r)=>s+r,0),10]]}}},Eo=class{constructor(t,e,{now:i,startAt:s,send:r}){this.C=Ws(t),this.now=i,this.startAt=s,this.send=r,this.b=e.map(({id:a},o)=>({id:a,k:Dh(),t0:0,wait:.2+Math.random()*1.2,err:0,et:0,cd:0,skill:(o*.618+Math.random()*.35)%1}))}fx(){}step(t){let e=(this.now()-this.startAt)/1e3;if(!(e<0))for(let i of this.b){let s=i.k;if(s.end)continue;if(e>120&&s.fly&&To(s,()=>this.crash(i)),s.dead||!s.fly){if(s.dead&&Mo(s,t,this.C),(i.wait-=t)>0||e>120)continue;if(s.dead&&!Nh(s)){s.end=!0;continue}So(s),i.t0=Math.round(e*1e3)}if(Mo(s,t,this.C,l=>{l==="crash"&&this.crash(i)}),!s.fly)continue;(i.et-=t)<0&&(i.et=.35+Math.random()*.6,i.err=(Math.random()-.5)*(5.5+s.g*.42)*(2.1-1.35*i.skill));let r=this.C.g[s.g],a=Nn(s.t),o=Yr(r,s.t+.08)+4.6+i.err;i.cd-=t,s.y>o&&s.v>-14&&i.cd<=0&&(r.x-a<40||s.y>52)&&(So(s),i.cd=.1)}}crash(t){t.wait=1.5+Math.random(),this.send(t.id,{t:"crash",a:t.k.a,g:t.k.scores.at(-1),d:Math.round(Nn(t.k.t)*10)/10,y:Math.round(t.k.y),st:t.k.st})}pack(){let t=Math.round(this.now());return this.b.filter(e=>!e.k.end&&!e.k.dead).map(({id:e,k:i,t0:s})=>[e,+i.y.toFixed(1),Math.round(i.v),i.a,i.fly?Math.max(1,s):0,i.g,t])}};var jr=(n,t,e=7,i=2)=>`<circle cx="${n}" cy="${t}" r="${e}" fill="#fff"/><circle cx="${n+i}" cy="${t+1}" r="${e*.55}" fill="#1b1512"/>`,dn=(n=50,t=13,e,i)=>jr(50-t,n,e,i)+jr(50+t,n,e,i),$r=(n=66,t=12,e="#1b1512")=>`<path d="M${50-t} ${n}q${t} ${t*1.1} ${t*2} 0" fill="none" stroke="${e}" stroke-width="4" stroke-linecap="round"/>`,Ao=(n=63,t=13)=>`<path d="M${50-t} ${n}h${t*2}q-2 ${t*1.2} -${t} ${t*1.2}t-${t} -${t*1.2}z" fill="#5a1420"/><path d="M${50-t+2} ${n}h${t*2-4}v4h-${t*2-4}z" fill="#fff"/>`,af=(n=62,t="#ff6b5e")=>`<circle cx="26" cy="${n}" r="5" fill="${t}" opacity=".5"/><circle cx="74" cy="${n}" r="5" fill="${t}" opacity=".5"/>`,Ro=[{name:"Uva",bg:"#2f6b3c",art:`<path d="M50 22q-2-10 6-16" stroke="#7a4a22" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M52 18q14-14 28-4q-12 12-28 4z" fill="#6fae3a"/><circle cx="50" cy="56" r="35" fill="#c4e05a"/><ellipse cx="36" cy="37" rx="9" ry="5" fill="#eef9b0" transform="rotate(-32 36 37)"/>${dn(54)}${Ao(66)}`},{name:"Gamba",bg:"#0f6c7a",art:`<path d="M36 26Q22 2 8 12M62 26Q78 0 92 14" stroke="#d8452e" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M50 18c26 0 34 20 32 42S64 92 44 90c10-6 10-10 6-14C28 76 18 62 18 48S30 18 50 18z" fill="#ff7a59"/><path d="M80 48q-10 6-24 4M80 62q-10 4-22 0M74 76q-8 0-16-6" stroke="#d8452e" stroke-width="4" fill="none" stroke-linecap="round"/>${jr(34,42,8,-2)}${jr(54,38,8,-2)}<path d="M28 58q10 8 20 0" stroke="#5a1420" stroke-width="4" fill="none" stroke-linecap="round"/>`},{name:"Corcho",bg:"#7b2436",art:`<path d="M24 34q0-20 26-20t26 20l-8 12H32z" fill="#e2b47c"/><path d="M32 46h36l6 40q-24 10-48 0z" fill="#d19a5b"/><path d="M30 44h40" stroke="#a9743a" stroke-width="4"/><g fill="#a9743a"><circle cx="40" cy="26" r="2.5"/><circle cx="60" cy="24" r="2"/><circle cx="34" cy="78" r="2.5"/><circle cx="66" cy="74" r="2.5"/></g>${dn(56,11,7,0)}${$r(70,9)}`},{name:"Polvor\xF3n",bg:"#a63d6f",art:`<path d="M10 44l14 6-14 14zM90 44l-14 6 14 14z" fill="#fff3d6"/><rect x="18" y="26" width="64" height="56" rx="26" fill="#f7dfb0"/><path d="M24 38q26-16 52 0" stroke="#fff8e6" stroke-width="7" fill="none" stroke-linecap="round"/><g fill="#c98d4b"><circle cx="34" cy="74" r="2"/><circle cx="66" cy="72" r="2.4"/><circle cx="52" cy="78" r="2"/></g>${dn(52,12)}${af(62)}${$r(63,8)}`},{name:"Aceituna",bg:"#c94f2c",art:`<ellipse cx="50" cy="54" rx="31" ry="37" fill="#7d9a34"/><ellipse cx="50" cy="20" rx="10" ry="7" fill="#e2422f"/><ellipse cx="36" cy="34" rx="7" ry="4" fill="#b8cf70" transform="rotate(-35 36 34)"/>${dn(50,12)}<path d="M31 40l12 4M69 40l-12 4" stroke="#35430f" stroke-width="4" stroke-linecap="round"/>${$r(68,9)}`},{name:"Turr\xF3n",bg:"#e0a92e",art:`<rect x="17" y="20" width="66" height="66" rx="9" fill="#8a4a24"/><rect x="17" y="20" width="66" height="14" rx="7" fill="#fff0d0"/><g fill="#f1cf94"><ellipse cx="29" cy="74" rx="6" ry="4"/><ellipse cx="73" cy="78" rx="6" ry="4" transform="rotate(-30 73 78)"/><ellipse cx="72" cy="42" rx="5" ry="3"/></g>${dn(53,13)}${Ao(66,11)}`},{name:"Rosc\xF3n",bg:"#3d4fa3",art:`<circle cx="50" cy="52" r="36" fill="#dd9a4c"/><path d="M20 38a36 36 0 0 1 60 0l-8 4a26 26 0 0 0-44 0z" fill="#fff4dc"/><g><circle cx="30" cy="28" r="5" fill="#e2422f"/><circle cx="50" cy="20" r="5" fill="#5fae48"/><circle cx="70" cy="28" r="5" fill="#f28a1e"/></g>${dn(54,13)}<circle cx="50" cy="72" r="7" fill="#5a1420"/>`},{name:"Burbuja",bg:"#174f73",art:`<circle cx="50" cy="52" r="36" fill="#9fdcee"/><path d="M24 44a28 28 0 0 1 18-20" stroke="#fff" stroke-width="7" fill="none" stroke-linecap="round"/><circle cx="83" cy="20" r="7" fill="#9fdcee"/><circle cx="93" cy="36" r="4" fill="#9fdcee"/>${dn(52,13,8)}${$r(68,8)}${af(66,"#ff9ec0")}`},{name:"Croqueta",bg:"#2d7d6b",art:`<rect x="22" y="14" width="56" height="76" rx="28" fill="#c97a26"/><g fill="#eaa94c"><circle cx="34" cy="30" r="3"/><circle cx="52" cy="22" r="3"/><circle cx="68" cy="34" r="3"/><circle cx="30" cy="66" r="3"/><circle cx="70" cy="70" r="3"/><circle cx="50" cy="82" r="3"/><circle cx="60" cy="40" r="2"/></g>${dn(48,11)}${Ao(62,10)}`},{name:"Carb\xF3n",bg:"#d9d2c3",art:`<path d="M28 22l26-10 26 18 8 32-18 24-36 4-22-22 2-28z" fill="#2c2a33"/><path d="M28 22l14 14 38-6M42 36l-8 20" stroke="#4d4a58" stroke-width="4" fill="none"/>${dn(54,13,8)}<path d="M38 74q12-9 24 0" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round"/>`},{name:"Mandarina",bg:"#5b3a8c",art:`<circle cx="50" cy="56" r="34" fill="#ff9326"/><path d="M50 24q-10-16-26-10q6 14 26 10z" fill="#4c9a3c"/><g fill="#d96f0c"><circle cx="28" cy="70" r="2"/><circle cx="72" cy="72" r="2"/><circle cx="64" cy="34" r="2"/></g>${jr(37,52)}<path d="M57 53q7-7 14 0" stroke="#1b1512" stroke-width="4" fill="none" stroke-linecap="round"/>${$r(66,12)}`},{name:"Campana",bg:"#1f7f8e",art:`<circle cx="50" cy="84" r="8" fill="#b57a10"/><path d="M50 12c22 0 26 20 27 38l10 24q-37 12-74 0l10-24c1-18 5-38 27-38z" fill="#f4c23c"/><path d="M34 26q-6 8-6 20" stroke="#fff0b8" stroke-width="6" fill="none" stroke-linecap="round"/>${dn(48,12)}${Ao(60,10)}`}],Bn=n=>`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" width="256" height="256"><circle cx="50" cy="50" r="50" fill="${Ro[n].bg}"/><g transform="translate(9 9) scale(.82)">${Ro[n].art}</g></svg>`,On=n=>"data:image/svg+xml;charset=utf-8,"+encodeURIComponent(n),of=["#e4412f","#f2b632","#3fa7d6","#7fc241","#f277a8","#ff8330","#8f6be0","#20b39a","#f5efe0","#c23b78","#4c66d9","#a3642f"],Io=[{name:"Rojos",c:"#e4412f"},{name:"Dorados",c:"#f2b632"},{name:"Azules",c:"#3fa7d6"},{name:"Verdes",c:"#7fc241"}],ii=n=>n.team>=0?Io[n.team].c:of[n.n%of.length],Fn=(n,t)=>`<path d="${n}" fill="${t}" stroke="#fff" stroke-width="4" stroke-linejoin="round" paint-order="stroke"/>`,A0={cava:`${Fn("M32 5l22 22v13L32 19 10 40V27z","#ffd23f")}${Fn("M32 25l22 22v13L32 39 10 60V47z","#ff7a2f")}`,uva:'<circle cx="32" cy="34" r="23" fill="none" stroke="#fff" stroke-width="9"/><circle cx="32" cy="34" r="23" fill="none" stroke="#1b1512" stroke-width="4"/><path d="M32 2v16M32 50v14M0 34h16M48 34h16" stroke="#fff" stroke-width="9"/><path d="M32 4v13M32 51v11M2 34h13M49 34h13" stroke="#1b1512" stroke-width="4"/><circle cx="32" cy="35" r="12.5" fill="#b6dc3c"/><ellipse cx="27.5" cy="30" rx="4" ry="2.4" fill="#f3fbc4" transform="rotate(-35 27.500 30)"/><path d="M32 23q0-6 6-7" stroke="#6a3f1c" stroke-width="3.5" fill="none" stroke-linecap="round"/>',turron:`${Fn("M8 47q-6-9 5-11 2-9 12-6 7-7 15-1 11-3 12 7 11 3 5 12-3 8-12 6-7 7-15 2-9 5-13-2-7 1-9-7z","#8a4a24")}<path d="M16 26l17-9 16 8-17 9z" fill="#fff0d0"/><path d="M16 26l16 8v13l-16-8z" fill="#c9884c"/><path d="M32 34l17-9v13l-17 9z" fill="#a9693d"/><g fill="#fff0d0"><circle cx="22" cy="35" r="2.4"/><circle cx="28" cy="41" r="2"/><circle cx="41" cy="36" r="2.4"/></g><path d="M9 14l5 6M32 5v7M55 14l-5 6" stroke="#fff" stroke-width="4.5" stroke-linecap="round"/>`,confeti:`${Fn("M3 33q13-18 29-18t29 18q-13 18-29 18T3 33z","#fff")}<circle cx="32" cy="33" r="12" fill="#2b2a33"/><circle cx="36" cy="29" r="3.5" fill="#fff"/><path d="M9 58L55 8" stroke="#fff" stroke-width="13" stroke-linecap="round"/><path d="M9 58L55 8" stroke="#e4412f" stroke-width="7" stroke-linecap="round"/><g><rect x="8" y="9" width="8" height="8" fill="#ffd23f" transform="rotate(20 12 13)"/><rect x="50" y="48" width="8" height="8" fill="#5ec8ff" transform="rotate(35 54 52)"/><circle cx="26" cy="7" r="4" fill="#ff8ac0"/><circle cx="38" cy="58" r="4" fill="#8fe04a"/></g>`,burbuja:`${Fn("M32 4l23 8v18q0 20-23 31Q9 50 9 30V12z","#38b6ff")}<path d="M32 10l17 6v14q0 15-17 24z" fill="#1d8fe0"/><path d="M17 19v10q0 7 5 13" stroke="#d9f5ff" stroke-width="5" fill="none" stroke-linecap="round"/>`,campana:`${Fn("M5 55q0-7 7-7h30q9 0 9-9V24q0-7 6-7t6 7q0 7-1 12-3 21-20 21H8q-3 0-3-2z","#f4c26a")}<circle cx="25" cy="32" r="20" fill="#e4572f" stroke="#fff" stroke-width="4"/><path d="M25 33q0-5 5-4 6 2 3 9-5 7-13 3-9-7-3-17 8-9 18-3" fill="none" stroke="#ffd9a8" stroke-width="4" stroke-linecap="round"/><path d="M54 19l-3-11M60 19l3-11" stroke="#fff" stroke-width="5" stroke-linecap="round"/><path d="M54 19l-3-11M60 19l3-11" stroke="#c98d3a" stroke-width="2.5" stroke-linecap="round"/><circle cx="57" cy="25" r="2.4" fill="#1b1512"/>`,cohete:`<g transform="rotate(45 32 32)">${Fn("M25 48q7 22 14 0z","#ffd23f")}${Fn("M20 32L8 47v8l14-6zM44 32l12 15v8l-14-6z","#c92f20")}${Fn("M32-3q15 12 13 33 0 12-4 20H23q-4-8-4-20Q17 9 32-3z","#ff5140")}<path d="M32-3q9 7 12 18H20q3-11 12-18z" fill="#fff"/><circle cx="32" cy="27" r="7" fill="#7fd0ff" stroke="#fff" stroke-width="3"/></g>`},lf=n=>`<svg xmlns="http://www.w3.org/2000/svg" viewBox="-3 -3 70 70">${A0[n]||""}</svg>`,Zr=(()=>{let n="",t=0;return[3,4,3,2].forEach((e,i)=>{for(let s=0;s<e;s++){let r=50+(s-(e-1)/2)*19.5,a=36+i*16.3;n+=`<g class="g" style="--i:${t++}"><circle cx="${r}" cy="${a}" r="10.6" fill="#c4e05a"/><ellipse cx="${r-3.6}" cy="${a-4}" rx="3.4" ry="1.9" fill="#f3fbc4" transform="rotate(-35 ${r-3.6} ${a-4})"/></g>`}}),`<svg xmlns="http://www.w3.org/2000/svg" viewBox="8 0 86 98"><path d="M50 30Q48 14 58 6" stroke="#a9743a" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M54 20q18-20 36-6q-14 18-36 6z" fill="#6fae3a"/>${n}</svg>`})(),un=(n,t)=>n.ph&&n.ph!==!0&&t?`/api/r/${t}/photo?id=${n.id}&v=${n.ph}`:n.photo||On(Bn(n.av||0)),Co=new Map;function qs(n){return Co.has(n)||Co.set(n,new Promise((t,e)=>{let i=new Image;i.onload=()=>t(i),i.onerror=()=>{Co.delete(n),e()},i.src=n})),Co.get(n)}var $e=n=>{let t=document.createElement("template");return t.innerHTML=n.trim(),t.content.firstElementChild},Oe=n=>String(n).replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t]),Po=n=>{let t=Math.floor(n/6e4),e=n%6e4/1e3;return(t?t+":"+e.toFixed(2).padStart(5,"0"):e.toFixed(2)).replace(".",",")};var Kf=0,Sd=1,Qf=2;var za=1,ec=2,Tr=3,hs=0,ri=1,ke=2,Ds=0,Ar=1,ka=2,wd=3,Ed=4,tp=5;var Ns=100,ep=101,ip=102,np=103,sp=104,rp=200,ap=201,op=202,lp=203,Td=204,Ad=205,cp=206,hp=207,dp=208,up=209,fp=210,pp=211,mp=212,gp=213,xp=214,ml=0,gl=1,xl=2,dr=3,_l=4,vl=5,yl=6,bl=7,ic=0,_p=1,vp=2,Sn=0,Cd=1,Rd=2,Id=3,Pd=4,Ld=5,Ud=6,Dd=7;var Nd=300,jn=301,ds=302,Ha=303,Ga=304,Zi=1e3,mn=1001,Ml=1002,De=1003,nc=1004;var Fd=1005;var mi=1006,yp=1007;var Fs=1008;var Si=1009,Bd=1010,Od=1011,Cr=1012,sc=1013,nn=1014,_i=1015,sn=1016,rc=1017,ac=1018,Bs=1020,zd=35902,kd=35899,Hd=1021,Gd=1022,rn=1023,xn=1026,wn=1027,oc=1028,lc=1029,us=1030,cc=1031;var hc=1033,Va=33776,Wa=33777,qa=33778,Xa=33779,dc=35840,uc=35841,fc=35842,pc=35843,mc=36196,gc=37492,xc=37496,_c=37488,vc=37489,Ya=37490,yc=37491,bc=37808,Mc=37809,Sc=37810,wc=37811,Ec=37812,Tc=37813,Ac=37814,Cc=37815,Rc=37816,Ic=37817,Pc=37818,Lc=37819,Uc=37820,Dc=37821,Nc=36492,Fc=36494,Bc=36495,Oc=36283,zc=36284,$a=36285,kc=36286;var ha=2300,Sl=2301,fl=2302,dd=2303,ud=2400,fd=2401,pd=2402;var bp=3200;var ja=0,Mp=1,an="",We="srgb",da="srgb-linear",ua="linear",ge="srgb";var pl=7680;var Sp=519,wp=512,Ep=513,Tp=514,Vd=515,Ap=516,Cp=517,Wd=518,qd=519,Xd=35044,Za=35048;var Yd="300 es",Bi=2e3,ur=2001;function C0(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}var R0={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(R0.Float16Array=Float16Array);function I0(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function fa(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Rp(){let n=fa("canvas");return n.style.display="block",n}var cf={},fr=null;function pa(...n){let t="THREE."+n.shift();fr?fr("log",t,...n):console.log(t,...n)}function Ip(n){let t=n[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=n[1];e&&e.isStackTrace?n[0]+=" "+e.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Gt(...n){n=Ip(n);let t="THREE."+n.shift();if(fr)fr("warn",t,...n);else{let e=n[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...n)}}function Ht(...n){n=Ip(n);let t="THREE."+n.shift();if(fr)fr("error",t,...n);else{let e=n[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...n)}}function gn(...n){let t=n.join(" ");t in cf||(cf[t]=!0,Gt(...n))}function Pp(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var Lp={[ml]:ml,[xl]:yl,[_l]:_l,[dr]:vl,[gl]:gl,[yl]:xl,[bl]:bl,[vl]:dr},_n=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},li=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Fh=Math.PI/180,wl=180/Math.PI;function fs(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(li[n&255]+li[n>>8&255]+li[n>>16&255]+li[n>>24&255]+"-"+li[t&255]+li[t>>8&255]+"-"+li[t>>16&15|64]+li[t>>24&255]+"-"+li[e&63|128]+li[e>>8&255]+"-"+li[e>>16&255]+li[e>>24&255]+li[i&255]+li[i>>8&255]+li[i>>16&255]+li[i>>24&255]).toLowerCase()}function te(n,t,e){return Math.max(t,Math.min(e,n))}function P0(n,t){return(n%t+t)%t}function Bh(n,t,e){return(1-e)*n+e*t}function Hc(n){return Math.pow(2,Math.floor(Math.log2(n)))}function Gc(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Up(n,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return n;let e=Gc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/e,-1)}function Dp(n,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return n;let e=Gc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*e)}var Qd=class Qd{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=te(this.x,t.x,e.x),this.y=te(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=te(this.x,t,e),this.y=te(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(te(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(te(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*i-a*s+t.x,this.y=r*s+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Qd.prototype.isVector2=!0;var st=Qd,Ci=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,a,o){let l=i[s+0],c=i[s+1],h=i[s+2],u=i[s+3],d=r[a+0],p=r[a+1],m=r[a+2],x=r[a+3];if(u!==x||l!==d||c!==p||h!==m){let f=l*d+c*p+h*m+u*x;f<0&&(d=-d,p=-p,m=-m,x=-x,f=-f);let g=1-o;if(f<.9995){let v=Math.acos(f),y=Math.sin(v);g=Math.sin(g*v)/y,o=Math.sin(o*v)/y,l=l*g+d*o,c=c*g+p*o,h=h*g+m*o,u=u*g+x*o}else{l=l*g+d*o,c=c*g+p*o,h=h*g+m*o,u=u*g+x*o;let v=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=v,c*=v,h*=v,u*=v}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,s,r,a){let o=i[s],l=i[s+1],c=i[s+2],h=i[s+3],u=r[a],d=r[a+1],p=r[a+2],m=r[a+3];return t[e]=o*m+h*u+l*p-c*d,t[e+1]=l*m+h*d+c*u-o*p,t[e+2]=c*m+h*p+o*d-l*u,t[e+3]=h*m-o*u-l*d-c*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(s/2),u=o(r/2),d=l(i/2),p=l(s/2),m=l(r/2);switch(a){case"XYZ":this._x=d*h*u+c*p*m,this._y=c*p*u-d*h*m,this._z=c*h*m+d*p*u,this._w=c*h*u-d*p*m;break;case"YXZ":this._x=d*h*u+c*p*m,this._y=c*p*u-d*h*m,this._z=c*h*m-d*p*u,this._w=c*h*u+d*p*m;break;case"ZXY":this._x=d*h*u-c*p*m,this._y=c*p*u+d*h*m,this._z=c*h*m+d*p*u,this._w=c*h*u-d*p*m;break;case"ZYX":this._x=d*h*u-c*p*m,this._y=c*p*u+d*h*m,this._z=c*h*m-d*p*u,this._w=c*h*u+d*p*m;break;case"YZX":this._x=d*h*u+c*p*m,this._y=c*p*u+d*h*m,this._z=c*h*m-d*p*u,this._w=c*h*u-d*p*m;break;case"XZY":this._x=d*h*u-c*p*m,this._y=c*p*u-d*h*m,this._z=c*h*m+d*p*u,this._w=c*h*u+d*p*m;break;default:Gt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],u=e[10],d=i+o+u;if(d>0){let p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(h-l)*p,this._y=(r-c)*p,this._z=(a-s)*p}else if(i>o&&i>u){let p=2*Math.sqrt(1+i-o-u);this._w=(h-l)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+c)/p}else if(o>u){let p=2*Math.sqrt(1+o-i-u);this._w=(r-c)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(l+h)/p}else{let p=2*Math.sqrt(1+u-i-o);this._w=(a-s)/p,this._x=(r+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(te(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-i*c,this._z=r*h+a*c+i*l-s*o,this._w=a*h-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(i=-i,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},tu=class tu{constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(hf.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(hf.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*i),h=2*(o*e-r*s),u=2*(r*i-a*e);return this.x=e+l*c+a*u-o*h,this.y=i+l*h+o*c-r*u,this.z=s+l*u+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=te(this.x,t.x,e.x),this.y=te(this.y,t.y,e.y),this.z=te(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=te(this.x,t,e),this.y=te(this.y,t,e),this.z=te(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(te(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Oh.copy(this).projectOnVector(t),this.sub(Oh)}reflect(t){return this.sub(Oh.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(te(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};tu.prototype.isVector3=!0;var L=tu,Oh=new L,hf=new Ci,eu=class eu{constructor(t,e,i,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,c)}set(t,e,i,s,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],h=i[4],u=i[7],d=i[2],p=i[5],m=i[8],x=s[0],f=s[3],g=s[6],v=s[1],y=s[4],b=s[7],S=s[2],M=s[5],_=s[8];return r[0]=a*x+o*v+l*S,r[3]=a*f+o*y+l*M,r[6]=a*g+o*b+l*_,r[1]=c*x+h*v+u*S,r[4]=c*f+h*y+u*M,r[7]=c*g+h*b+u*_,r[2]=d*x+p*v+m*S,r[5]=d*f+p*y+m*M,r[8]=d*g+p*b+m*_,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-i*r*h+i*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=h*a-o*c,d=o*l-h*r,p=c*r-a*l,m=e*u+i*d+s*p;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/m;return t[0]=u*x,t[1]=(s*c-h*i)*x,t[2]=(o*i-s*a)*x,t[3]=d*x,t[4]=(h*e-s*l)*x,t[5]=(s*r-o*e)*x,t[6]=p*x,t[7]=(i*l-c*e)*x,t[8]=(a*e-i*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return gn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(zh.makeScale(t,e)),this}rotate(t){return gn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(zh.makeRotation(-t)),this}translate(t,e){return gn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(zh.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}};eu.prototype.isMatrix3=!0;var Yt=eu,zh=new Yt,df=new Yt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),uf=new Yt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function L0(){let n={enabled:!0,workingColorSpace:da,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===ge&&(s.r=Wn(s.r),s.g=Wn(s.g),s.b=Wn(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ge&&(s.r=hr(s.r),s.g=hr(s.g),s.b=hr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===an?ua:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[da]:{primaries:t,whitePoint:i,transfer:ua,toXYZ:df,fromXYZ:uf,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:We},outputColorSpaceConfig:{drawingBufferColorSpace:We}},[We]:{primaries:t,whitePoint:i,transfer:ge,toXYZ:df,fromXYZ:uf,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:We}}}),n}var le=L0();function Wn(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function hr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Xs,El=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{Xs===void 0&&(Xs=fa("canvas")),Xs.width=t.width,Xs.height=t.height;let s=Xs.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=Xs}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=fa("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Wn(r[a]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Wn(e[i]/255)*255):e[i]=Wn(e[i]);return{data:e,width:t.width,height:t.height}}else return Gt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},U0=0,pr=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:U0++}),this.uuid=fs(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(kh(s[a].image)):r.push(kh(s[a]))}else r=kh(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function kh(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?El.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Gt("Texture: Unable to serialize Texture."),{})}var D0=0,Hh=new L,gi=class n extends _n{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=mn,s=mn,r=mi,a=Fs,o=rn,l=Si,c=n.DEFAULT_ANISOTROPY,h=an){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:D0++}),this.uuid=fs(),this.name="",this.source=new pr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new st(0,0),this.repeat=new st(1,1),this.center=new st(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Yt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Hh).x}get height(){return this.source.getSize(Hh).y}get depth(){return this.source.getSize(Hh).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){Gt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Gt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Nd)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Zi:t.x=t.x-Math.floor(t.x);break;case mn:t.x=t.x<0?0:1;break;case Ml:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Zi:t.y=t.y-Math.floor(t.y);break;case mn:t.y=t.y<0?0:1;break;case Ml:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};gi.DEFAULT_IMAGE=null;gi.DEFAULT_MAPPING=Nd;gi.DEFAULT_ANISOTROPY=1;var iu=class iu{constructor(t=0,e=0,i=0,s=1){this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*i+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=te(t.w,-1,1);this.w=2*Math.acos(e);let i=Math.sqrt(1-e*e);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/i,this.y=t.y/i,this.z=t.z/i),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,l=t.elements,c=l[0],h=l[4],u=l[8],d=l[1],p=l[5],m=l[9],x=l[2],f=l[6],g=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-x)<.01&&Math.abs(m-f)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+x)<.1&&Math.abs(m+f)<.1&&Math.abs(c+p+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let y=(c+1)/2,b=(p+1)/2,S=(g+1)/2,M=(h+d)/4,_=(u+x)/4,w=(m+f)/4;return y>b&&y>S?y<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(y),s=M/i,r=_/i):b>S?b<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(b),i=M/s,r=w/s):S<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(S),i=_/r,s=w/r),this.set(i,s,r,e),this}let v=Math.sqrt((f-m)*(f-m)+(u-x)*(u-x)+(d-h)*(d-h));return Math.abs(v)<.001&&(v=1),this.x=(f-m)/v,this.y=(u-x)/v,this.z=(d-h)/v,this.w=Math.acos((c+p+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=te(this.x,t.x,e.x),this.y=te(this.y,t.y,e.y),this.z=te(this.z,t.z,e.z),this.w=te(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=te(this.x,t,e),this.y=te(this.y,t,e),this.z=te(this.z,t,e),this.w=te(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(te(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};iu.prototype.isVector4=!0;var Se=iu,Tl=class extends _n{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:mi,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new Se(0,0,t,e),this.scissorTest=!1,this.viewport=new Se(0,0,t,e),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new gi({width:t,height:e,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:mi,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=i,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=i),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new pr(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ri=class extends Tl{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},ma=class extends gi{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=De,this.minFilter=De,this.wrapR=mn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Al=class extends gi{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=De,this.minFilter=De,this.wrapR=mn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var tc=class tc{constructor(t,e,i,s,r,a,o,l,c,h,u,d,p,m,x,f){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,c,h,u,d,p,m,x,f)}set(t,e,i,s,r,a,o,l,c,h,u,d,p,m,x,f){let g=this.elements;return g[0]=t,g[4]=e,g[8]=i,g[12]=s,g[1]=r,g[5]=a,g[9]=o,g[13]=l,g[2]=c,g[6]=h,g[10]=u,g[14]=d,g[3]=p,g[7]=m,g[11]=x,g[15]=f,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new tc().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,s=1/Ys.setFromMatrixColumn(t,0).length(),r=1/Ys.setFromMatrixColumn(t,1).length(),a=1/Ys.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let d=a*h,p=a*u,m=o*h,x=o*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=p+m*c,e[5]=d-x*c,e[9]=-o*l,e[2]=x-d*c,e[6]=m+p*c,e[10]=a*l}else if(t.order==="YXZ"){let d=l*h,p=l*u,m=c*h,x=c*u;e[0]=d+x*o,e[4]=m*o-p,e[8]=a*c,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=p*o-m,e[6]=x+d*o,e[10]=a*l}else if(t.order==="ZXY"){let d=l*h,p=l*u,m=c*h,x=c*u;e[0]=d-x*o,e[4]=-a*u,e[8]=m+p*o,e[1]=p+m*o,e[5]=a*h,e[9]=x-d*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let d=a*h,p=a*u,m=o*h,x=o*u;e[0]=l*h,e[4]=m*c-p,e[8]=d*c+x,e[1]=l*u,e[5]=x*c+d,e[9]=p*c-m,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let d=a*l,p=a*c,m=o*l,x=o*c;e[0]=l*h,e[4]=x-d*u,e[8]=m*u+p,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=p*u+m,e[10]=d-x*u}else if(t.order==="XZY"){let d=a*l,p=a*c,m=o*l,x=o*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=d*u+x,e[5]=a*h,e[9]=p*u-m,e[2]=m*u-p,e[6]=o*h,e[10]=x*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(N0,t,F0)}lookAt(t,e,i){let s=this.elements;return Ti.subVectors(t,e),Ti.lengthSq()===0&&(Ti.z=1),Ti.normalize(),es.crossVectors(i,Ti),es.lengthSq()===0&&(Math.abs(i.z)===1?Ti.x+=1e-4:Ti.z+=1e-4,Ti.normalize(),es.crossVectors(i,Ti)),es.normalize(),Lo.crossVectors(Ti,es),s[0]=es.x,s[4]=Lo.x,s[8]=Ti.x,s[1]=es.y,s[5]=Lo.y,s[9]=Ti.y,s[2]=es.z,s[6]=Lo.z,s[10]=Ti.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],h=i[1],u=i[5],d=i[9],p=i[13],m=i[2],x=i[6],f=i[10],g=i[14],v=i[3],y=i[7],b=i[11],S=i[15],M=s[0],_=s[4],w=s[8],R=s[12],A=s[1],P=s[5],O=s[9],N=s[13],z=s[2],q=s[6],U=s[10],D=s[14],k=s[3],H=s[7],X=s[11],tt=s[15];return r[0]=a*M+o*A+l*z+c*k,r[4]=a*_+o*P+l*q+c*H,r[8]=a*w+o*O+l*U+c*X,r[12]=a*R+o*N+l*D+c*tt,r[1]=h*M+u*A+d*z+p*k,r[5]=h*_+u*P+d*q+p*H,r[9]=h*w+u*O+d*U+p*X,r[13]=h*R+u*N+d*D+p*tt,r[2]=m*M+x*A+f*z+g*k,r[6]=m*_+x*P+f*q+g*H,r[10]=m*w+x*O+f*U+g*X,r[14]=m*R+x*N+f*D+g*tt,r[3]=v*M+y*A+b*z+S*k,r[7]=v*_+y*P+b*q+S*H,r[11]=v*w+y*O+b*U+S*X,r[15]=v*R+y*N+b*D+S*tt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],u=t[6],d=t[10],p=t[14],m=t[3],x=t[7],f=t[11],g=t[15],v=l*p-c*d,y=o*p-c*u,b=o*d-l*u,S=a*p-c*h,M=a*d-l*h,_=a*u-o*h;return e*(x*v-f*y+g*b)-i*(m*v-f*S+g*M)+s*(m*y-x*S+g*_)-r*(m*b-x*M+f*_)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-i*(r*h-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=t[9],d=t[10],p=t[11],m=t[12],x=t[13],f=t[14],g=t[15],v=e*o-i*a,y=e*l-s*a,b=e*c-r*a,S=i*l-s*o,M=i*c-r*o,_=s*c-r*l,w=h*x-u*m,R=h*f-d*m,A=h*g-p*m,P=u*f-d*x,O=u*g-p*x,N=d*g-p*f,z=v*N-y*O+b*P+S*A-M*R+_*w;if(z===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let q=1/z;return t[0]=(o*N-l*O+c*P)*q,t[1]=(s*O-i*N-r*P)*q,t[2]=(x*_-f*M+g*S)*q,t[3]=(d*M-u*_-p*S)*q,t[4]=(l*A-a*N-c*R)*q,t[5]=(e*N-s*A+r*R)*q,t[6]=(f*b-m*_-g*y)*q,t[7]=(h*_-d*b+p*y)*q,t[8]=(a*O-o*A+c*w)*q,t[9]=(i*A-e*O-r*w)*q,t[10]=(m*M-x*b+g*v)*q,t[11]=(u*b-h*M-p*v)*q,t[12]=(o*R-a*P-l*w)*q,t[13]=(e*P-i*R+s*w)*q,t[14]=(x*y-m*S-f*v)*q,t[15]=(h*S-u*y+d*v)*q,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+i,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,a){return this.set(1,i,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,u=o+o,d=r*c,p=r*h,m=r*u,x=a*h,f=a*u,g=o*u,v=l*c,y=l*h,b=l*u,S=i.x,M=i.y,_=i.z;return s[0]=(1-(x+g))*S,s[1]=(p+b)*S,s[2]=(m-y)*S,s[3]=0,s[4]=(p-b)*M,s[5]=(1-(d+g))*M,s[6]=(f+v)*M,s[7]=0,s[8]=(m+y)*_,s[9]=(f-v)*_,s[10]=(1-(d+x))*_,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),e.identity(),this;let a=Ys.set(s[0],s[1],s[2]).length(),o=Ys.set(s[4],s[5],s[6]).length(),l=Ys.set(s[8],s[9],s[10]).length();r<0&&(a=-a),qi.copy(this);let c=1/a,h=1/o,u=1/l;return qi.elements[0]*=c,qi.elements[1]*=c,qi.elements[2]*=c,qi.elements[4]*=h,qi.elements[5]*=h,qi.elements[6]*=h,qi.elements[8]*=u,qi.elements[9]*=u,qi.elements[10]*=u,e.setFromRotationMatrix(qi),i.x=a,i.y=o,i.z=l,this}makePerspective(t,e,i,s,r,a,o=Bi,l=!1){let c=this.elements,h=2*r/(e-t),u=2*r/(i-s),d=(e+t)/(e-t),p=(i+s)/(i-s),m,x;if(l)m=r/(a-r),x=a*r/(a-r);else if(o===Bi)m=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===ur)m=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,s,r,a,o=Bi,l=!1){let c=this.elements,h=2/(e-t),u=2/(i-s),d=-(e+t)/(e-t),p=-(i+s)/(i-s),m,x;if(l)m=1/(a-r),x=a/(a-r);else if(o===Bi)m=-2/(a-r),x=-(a+r)/(a-r);else if(o===ur)m=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=m,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}};tc.prototype.isMatrix4=!0;var ce=tc,Ys=new L,qi=new ce,N0=new L(0,0,0),F0=new L(1,1,1),es=new L,Lo=new L,Ti=new L,ff=new ce,pf=new Ci,Ji=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin(te(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-te(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(te(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-te(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(te(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-te(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:Gt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return ff.makeRotationFromQuaternion(t),this.setFromRotationMatrix(ff,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return pf.setFromEuler(this),this.setFromQuaternion(pf,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ji.DEFAULT_ORDER="XYZ";var ga=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},B0=0,mf=new L,$s=new Ci,zn=new ce,Uo=new L,Jr=new L,O0=new L,z0=new Ci,gf=new L(1,0,0),xf=new L(0,1,0),_f=new L(0,0,1),vf={type:"added"},k0={type:"removed"},js={type:"childadded",child:null},Gh={type:"childremoved",child:null},Vh=!0,Wh=!0,ze=class n extends _n{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:B0++}),this.uuid=fs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new L,e=new Ji,i=new Ci,s=new L(1,1,1);function r(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ce},normalMatrix:{value:new Yt}}),this.matrix=new ce,this.matrixWorld=new ce,this.matrixAutoUpdate=Vh,this.matrixWorldAutoUpdate=Wh,this.matrixWorldNeedsUpdate=!1,this.layers=new ga,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return $s.setFromAxisAngle(t,e),this.quaternion.multiply($s),this}rotateOnWorldAxis(t,e){return $s.setFromAxisAngle(t,e),this.quaternion.premultiply($s),this}rotateX(t){return this.rotateOnAxis(gf,t)}rotateY(t){return this.rotateOnAxis(xf,t)}rotateZ(t){return this.rotateOnAxis(_f,t)}translateOnAxis(t,e){return mf.copy(t).applyQuaternion(this.quaternion),this.position.add(mf.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(gf,t)}translateY(t){return this.translateOnAxis(xf,t)}translateZ(t){return this.translateOnAxis(_f,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(zn.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Uo.copy(t):Uo.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Jr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?zn.lookAt(Jr,Uo,this.up):zn.lookAt(Uo,Jr,this.up),this.quaternion.setFromRotationMatrix(zn),s&&(zn.extractRotation(s.matrixWorld),$s.setFromRotationMatrix(zn),this.quaternion.premultiply($s.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Ht("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(vf),js.child=t,this.dispatchEvent(js),js.child=null):Ht("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(k0),Gh.child=t,this.dispatchEvent(Gh),Gh.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),zn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),zn.multiply(t.parent.matrixWorld)),t.applyMatrix4(zn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(vf),js.child=t,this.dispatchEvent(js),js.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Jr,t,O0),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Jr,z0,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*s,r[13]+=i-r[1]*e-r[5]*i-r[9]*s,r[14]+=s-r[2]*e-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}return i}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),u=a(t.shapes),d=a(t.skeletons),p=a(t.animations),m=a(t.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),p.length>0&&(i.animations=p),m.length>0&&(i.nodes=m)}return i.object=s,i;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return gn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Vh}static set DEFAULT_MATRIX_AUTO_UPDATE(t){gn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Vh=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return gn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Wh}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){gn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Wh=t}};ze.DEFAULT_UP=new L(0,1,0);var je=class extends ze{constructor(){super(),this.isGroup=!0,this.type="Group"}},H0={type:"move"},mr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new je,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new je,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new je,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let x of t.hand.values()){let f=e.getJointPose(x,i),g=this._getHandJoint(c,x);f!==null&&(g.matrix.fromArray(f.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=f.radius),g.visible=f!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),p=.02,m=.005;c.inputState.pinching&&d>p+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=p-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(H0)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new je;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},Np={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Xi={h:0,s:0,l:0},Ss={h:0,s:0,l:0};function qh(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var Ft=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=We){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,le.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=le.workingColorSpace){return this.r=t,this.g=e,this.b=i,le.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=le.workingColorSpace){if(t=P0(t,1),e=te(e,0,1),i=te(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,a=2*i-r;this.r=qh(a,r,t+1/3),this.g=qh(a,r,t),this.b=qh(a,r,t-1/3)}return le.colorSpaceToWorking(this,s),this}setStyle(t,e=We){function i(r){r!==void 0&&parseFloat(r)<1&&Gt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Gt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Gt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=We){let i=Np[t.toLowerCase()];return i!==void 0?this.setHex(i,e):Gt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Wn(t.r),this.g=Wn(t.g),this.b=Wn(t.b),this}copyLinearToSRGB(t){return this.r=hr(t.r),this.g=hr(t.g),this.b=hr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=We){return le.workingToColorSpace(ci.copy(this),t),Math.round(te(ci.r*255,0,255))*65536+Math.round(te(ci.g*255,0,255))*256+Math.round(te(ci.b*255,0,255))}getHexString(t=We){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=le.workingColorSpace){le.workingToColorSpace(ci.copy(this),e);let i=ci.r,s=ci.g,r=ci.b,a=Math.max(i,s,r),o=Math.min(i,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case i:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-i)/u+2;break;case r:l=(i-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=le.workingColorSpace){return le.workingToColorSpace(ci.copy(this),e),t.r=ci.r,t.g=ci.g,t.b=ci.b,t}getStyle(t=We){le.workingToColorSpace(ci.copy(this),t);let e=ci.r,i=ci.g,s=ci.b;return t!==We?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(Xi),this.setHSL(Xi.h+t,Xi.s+e,Xi.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Xi),t.getHSL(Ss),Xi.s===0&&(Xi.h=Ss.h),Ss.s===0&&(Ss.h=Xi.h);let i=Bh(Xi.h,Ss.h,e),s=Bh(Xi.s,Ss.s,e),r=Bh(Xi.l,Ss.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ci=new Ft;Ft.NAMES=Np;var Rs=class n{constructor(t,e=1,i=1e3){this.isFog=!0,this.name="",this.color=new Ft(t),this.near=e,this.far=i}clone(){return new n(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Is=class extends ze{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ji,this.environmentIntensity=1,this.environmentRotation=new Ji,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Yi=new L,kn=new L,Xh=new L,Hn=new L,Zs=new L,Js=new L,yf=new L,Yh=new L,$h=new L,jh=new L,Zh=new Se,Jh=new Se,Kh=new Se,gr=class n{constructor(t=new L,e=new L,i=new L){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),Yi.subVectors(t,e),s.cross(Yi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){Yi.subVectors(s,e),kn.subVectors(i,e),Xh.subVectors(t,e);let a=Yi.dot(Yi),o=Yi.dot(kn),l=Yi.dot(Xh),c=kn.dot(kn),h=kn.dot(Xh),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let d=1/u,p=(c*l-o*h)*d,m=(a*h-o*l)*d;return r.set(1-p-m,m,p)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,Hn)===null?!1:Hn.x>=0&&Hn.y>=0&&Hn.x+Hn.y<=1}static getInterpolation(t,e,i,s,r,a,o,l){return this.getBarycoord(t,e,i,s,Hn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Hn.x),l.addScaledVector(a,Hn.y),l.addScaledVector(o,Hn.z),l)}static getInterpolatedAttribute(t,e,i,s,r,a){return Zh.setScalar(0),Jh.setScalar(0),Kh.setScalar(0),Zh.fromBufferAttribute(t,e),Jh.fromBufferAttribute(t,i),Kh.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Zh,r.x),a.addScaledVector(Jh,r.y),a.addScaledVector(Kh,r.z),a}static isFrontFacing(t,e,i,s){return Yi.subVectors(i,e),kn.subVectors(t,e),Yi.cross(kn).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Yi.subVectors(this.c,this.b),kn.subVectors(this.a,this.b),Yi.cross(kn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,a,o;Zs.subVectors(s,i),Js.subVectors(r,i),Yh.subVectors(t,i);let l=Zs.dot(Yh),c=Js.dot(Yh);if(l<=0&&c<=0)return e.copy(i);$h.subVectors(t,s);let h=Zs.dot($h),u=Js.dot($h);if(h>=0&&u<=h)return e.copy(s);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(i).addScaledVector(Zs,a);jh.subVectors(t,r);let p=Zs.dot(jh),m=Js.dot(jh);if(m>=0&&p<=m)return e.copy(r);let x=p*c-l*m;if(x<=0&&c>=0&&m<=0)return o=c/(c-m),e.copy(i).addScaledVector(Js,o);let f=h*m-p*u;if(f<=0&&u-h>=0&&p-m>=0)return yf.subVectors(r,s),o=(u-h)/(u-h+(p-m)),e.copy(s).addScaledVector(yf,o);let g=1/(f+x+d);return a=x*g,o=d*g,e.copy(i).addScaledVector(Zs,a).addScaledVector(Js,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},vn=class{constructor(t=new L(1/0,1/0,1/0),e=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint($i.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint($i.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=$i.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,$i):$i.fromBufferAttribute(r,a),$i.applyMatrix4(t.matrixWorld),this.expandByPoint($i);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Do.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Do.copy(i.boundingBox)),Do.applyMatrix4(t.matrixWorld),this.union(Do)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,$i),$i.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Kr),No.subVectors(this.max,Kr),Ks.subVectors(t.a,Kr),Qs.subVectors(t.b,Kr),tr.subVectors(t.c,Kr),!Qh(G0,Ks,Qs,tr,No)))return!1;is.subVectors(Qs,Ks),ns.subVectors(tr,Qs),ws.subVectors(Ks,tr);let e=[0,-is.z,is.y,0,-ns.z,ns.y,0,-ws.z,ws.y,is.z,0,-is.x,ns.z,0,-ns.x,ws.z,0,-ws.x,-is.y,is.x,0,-ns.y,ns.x,0,-ws.y,ws.x,0];return Qh(e,Ks,Qs,tr,No)?(Fo.crossVectors(is,ns),e=[Fo.x,Fo.y,Fo.z],Qh(e,Ks,Qs,tr,No)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,$i).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize($i).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Gn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Gn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Gn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Gn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Gn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Gn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Gn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Gn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Gn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Gn=[new L,new L,new L,new L,new L,new L,new L,new L],$i=new L,Do=new vn,Ks=new L,Qs=new L,tr=new L,is=new L,ns=new L,ws=new L,Kr=new L,No=new L,Fo=new L,Es=new L,G0=[1,0,0,0,1,0,0,0,1];function Qh(n,t,e,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){Es.fromArray(n,r);let o=s.x*Math.abs(Es.x)+s.y*Math.abs(Es.y)+s.z*Math.abs(Es.z),l=t.dot(Es),c=e.dot(Es),h=i.dot(Es);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Ve=new L,Bo=new st,V0=0,Me=class extends _n{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:V0++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Xd,this.updateRanges=[],this.gpuType=_i,this.version=0,this._normalizationScale=t!==void 0?Gc(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Bo.fromBufferAttribute(this,e),Bo.applyMatrix3(t),this.setXY(e,Bo.x,Bo.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Ve.fromBufferAttribute(this,e),Ve.applyMatrix3(t),this.setXYZ(e,Ve.x,Ve.y,Ve.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Ve.fromBufferAttribute(this,e),Ve.applyMatrix4(t),this.setXYZ(e,Ve.x,Ve.y,Ve.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Ve.fromBufferAttribute(this,e),Ve.applyNormalMatrix(t),this.setXYZ(e,Ve.x,Ve.y,Ve.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Ve.fromBufferAttribute(this,e),Ve.transformDirection(t),this.setXYZ(e,Ve.x,Ve.y,Ve.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Up(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Dp(t,this.array)}};var xr=class extends Me{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var _r=class extends Me{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var Ot=class extends Me{constructor(t,e,i){super(new Float32Array(t),e,i)}},W0=new vn,Qr=new L,td=new L,yn=class{constructor(t=new L,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):W0.setFromPoints(t).getCenter(i);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Qr.subVectors(t,this.center);let e=Qr.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(Qr,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(td.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Qr.copy(t.center).add(td)),this.expandByPoint(Qr.copy(t.center).sub(td))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},q0=0,Fi=new ce,ed=new ze,er=new L,Ai=new vn,ta=new vn,fn=new L,Oo=new L,zo=new L,ue=class n extends _n{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:q0++}),this.uuid=fs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(C0(t)?_r:xr)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Yt().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Fi.makeRotationFromQuaternion(t),this.applyMatrix4(Fi),this}rotateX(t){return Fi.makeRotationX(t),this.applyMatrix4(Fi),this}rotateY(t){return Fi.makeRotationY(t),this.applyMatrix4(Fi),this}rotateZ(t){return Fi.makeRotationZ(t),this.applyMatrix4(Fi),this}translate(t,e,i){return Fi.makeTranslation(t,e,i),this.applyMatrix4(Fi),this}scale(t,e,i){return Fi.makeScale(t,e,i),this.applyMatrix4(Fi),this}lookAt(t){return ed.lookAt(t),ed.updateMatrix(),this.applyMatrix4(ed.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(er).negate(),this.translate(er.x,er.y,er.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Ot(i,3))}else{let i=Math.min(t.length,e.count);for(let s=0;s<i;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Gt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new vn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ht("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];Ai.setFromBufferAttribute(r),this.morphTargetsRelative?(Oo.addVectors(this.boundingBox.min,Ai.min),zo.addVectors(this.boundingBox.max,Ai.max),this.boundingBox.expandByPoint(Oo),this.boundingBox.expandByPoint(zo)):(this.boundingBox.expandByPoint(Ai.min),this.boundingBox.expandByPoint(Ai.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ht('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new yn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ht("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(t){let i=this.boundingSphere.center;if(Ai.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];ta.setFromBufferAttribute(o),this.morphTargetsRelative?(Oo.addVectors(Ai.min,ta.min),zo.addVectors(Ai.max,ta.max),Ai.expandByPoint(Oo),Ai.expandByPoint(zo)):(Ai.expandByPoint(ta.min),Ai.expandByPoint(ta.max))}Ai.getCenter(i);let s=0;for(let r=0,a=t.count;r<a;r++)fn.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(fn));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)fn.fromBufferAttribute(o,c),l&&(er.fromBufferAttribute(t,c),fn.add(er)),s=Math.max(s,i.distanceToSquared(fn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Ht('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Ht("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new Me(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(i.count);for(let R=0;R<i.count;R++)o[R]=new L,l[R]=new L;let h=new L,u=new L,d=new L,p=new st,m=new st,x=new st,f=new L,g=new L;function v(R,A,P){c[R]=c[A]=c[P]=1,h.fromBufferAttribute(i,R),u.fromBufferAttribute(i,A),d.fromBufferAttribute(i,P),p.fromBufferAttribute(r,R),m.fromBufferAttribute(r,A),x.fromBufferAttribute(r,P),u.sub(h),d.sub(h),m.sub(p),x.sub(p);let O=1/(m.x*x.y-x.x*m.y);isFinite(O)&&(f.copy(u).multiplyScalar(x.y).addScaledVector(d,-m.y).multiplyScalar(O),g.copy(d).multiplyScalar(m.x).addScaledVector(u,-x.x).multiplyScalar(O),o[R].add(f),o[A].add(f),o[P].add(f),l[R].add(g),l[A].add(g),l[P].add(g))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let R=0,A=y.length;R<A;++R){let P=y[R],O=P.start,N=P.count;for(let z=O,q=Math.min(t.count,O+N);z<q;z+=3)v(t.getX(z+0),t.getX(z+1),t.getX(z+2))}let b=new L,S=new L,M=new L,_=new L;function w(R){M.fromBufferAttribute(s,R),_.copy(M);let A=o[R];b.copy(A),b.sub(M.multiplyScalar(M.dot(A))).normalize(),b.lengthSq()===0&&(Math.abs(_.x)<.9?b.set(1,0,0):b.set(0,1,0),b.crossVectors(_,b).normalize()),S.crossVectors(_,A);let O=S.dot(l[R])<0?-1:1;a.setXYZW(R,b.x,b.y,b.z,O)}for(let R=0,A=i.count;R<A;++R)c[R]&&w(R);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new Me(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let d=0,p=i.count;d<p;d++)i.setXYZ(d,0,0,0);let s=new L,r=new L,a=new L,o=new L,l=new L,c=new L,h=new L,u=new L;if(t)for(let d=0,p=t.count;d<p;d+=3){let m=t.getX(d+0),x=t.getX(d+1),f=t.getX(d+2);s.fromBufferAttribute(e,m),r.fromBufferAttribute(e,x),a.fromBufferAttribute(e,f),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(i,m),l.fromBufferAttribute(i,x),c.fromBufferAttribute(i,f),o.add(h),l.add(h),c.add(h),i.setXYZ(m,o.x,o.y,o.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(f,c.x,c.y,c.z)}else for(let d=0,p=e.count;d<p;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),a.fromBufferAttribute(e,d+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)fn.fromBufferAttribute(t,e),fn.normalize(),t.setXYZ(e,fn.x,fn.y,fn.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h),p=0,m=0;for(let x=0,f=l.length;x<f;x++){o.isInterleavedBufferAttribute?p=l[x]*o.data.stride+o.offset:p=l[x]*h;for(let g=0;g<h;g++)d[m++]=c[p++]}return new Me(d,h,u)}if(this.index===null)return Gt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,i);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let d=c[h],p=t(d,i);l.push(p)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let p=c[u];h.push(p.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,p=u.length;d<p;d++)h.push(u[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},xa=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Xd,this.updateRanges=[],this.version=0,this.uuid=fs()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[i+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=bf(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let i=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(i,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=bf(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let i={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}};function bf(n){return n.buffer._uuid===void 0&&(n.buffer._uuid=fs()),n.byteOffset===0&&n.byteLength===n.buffer.byteLength?n.buffer._uuid:n.buffer._uuid+":"+n.byteOffset+":"+n.byteLength}var pi=new L,vr=class n{constructor(t,e,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=s,this._normalizationScale=t!==void 0?Gc(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)pi.fromBufferAttribute(this,e),pi.applyMatrix4(t),this.setXYZ(e,pi.x,pi.y,pi.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)pi.fromBufferAttribute(this,e),pi.applyNormalMatrix(t),this.setXYZ(e,pi.x,pi.y,pi.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)pi.fromBufferAttribute(this,e),pi.transformDirection(t),this.setXYZ(e,pi.x,pi.y,pi.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){pa("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Me(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new n(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){pa("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Up(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Dp(t,this.data.array)}},id=new L,X0=new L,Y0=new Yt,ji=class{constructor(t=new L(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=id.subVectors(i,e).cross(X0.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let s=t.delta(id),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||Y0.getNormalMatrix(t),s=this.coplanarPoint(id).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},$0=0,Oi=class extends _n{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:$0++}),this.uuid=fs(),this.name="",this.type="Material",this.blending=Ar,this.side=hs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Td,this.blendDst=Ad,this.blendEquation=Ns,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ft(0,0,0),this.blendAlpha=0,this.depthFunc=dr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Sp,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=pl,this.stencilZFail=pl,this.stencilZPass=pl,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){Gt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Gt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Ft().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new ji().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new st().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new st().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},bn=class extends Oi{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ft(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},ir,ea=new L,nr=new L,sr=new L,rr=new st,ia=new st,Fp=new ce,ko=new L,na=new L,Ho=new L,Mf=new st,nd=new st,Sf=new st,qn=class extends ze{constructor(t=new bn){if(super(),this.isSprite=!0,this.type="Sprite",ir===void 0){ir=new ue;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new xa(e,5);ir.setIndex([0,1,2,0,2,3]),ir.setAttribute("position",new vr(i,3,0,!1)),ir.setAttribute("uv",new vr(i,2,3,!1))}this.geometry=ir,this.material=t,this.center=new st(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&Ht('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),nr.setFromMatrixScale(this.matrixWorld),Fp.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),sr.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&nr.multiplyScalar(-sr.z);let i=this.material.rotation,s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));let a=this.center;Go(ko.set(-.5,-.5,0),sr,a,nr,s,r),Go(na.set(.5,-.5,0),sr,a,nr,s,r),Go(Ho.set(.5,.5,0),sr,a,nr,s,r),Mf.set(0,0),nd.set(1,0),Sf.set(1,1);let o=t.ray.intersectTriangle(ko,na,Ho,!1,ea);if(o===null&&(Go(na.set(-.5,.5,0),sr,a,nr,s,r),nd.set(0,1),o=t.ray.intersectTriangle(ko,Ho,na,!1,ea),o===null))return;let l=t.ray.origin.distanceTo(ea);l<t.near||l>t.far||e.push({distance:l,point:ea.clone(),uv:gr.getInterpolation(ea,ko,na,Ho,Mf,nd,Sf,new st),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this.count=t.count,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e.object.count=this.count,e}};function Go(n,t,e,i,s,r){rr.subVectors(n,e).addScalar(.5).multiply(i),s!==void 0?(ia.x=r*rr.x-s*rr.y,ia.y=s*rr.x+r*rr.y):ia.copy(rr),n.copy(t),n.x+=ia.x,n.y+=ia.y,n.applyMatrix4(Fp)}var Vn=new L,sd=new L,Vo=new L,Wo=new L,yr=class{constructor(t=new L,e=new L(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Vn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Vn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Vn.copy(this.origin).addScaledVector(this.direction,e),Vn.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){sd.copy(t).add(e).multiplyScalar(.5),Vo.copy(e).sub(t).normalize(),Wo.copy(this.origin).sub(sd);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Vo),o=Wo.dot(this.direction),l=-Wo.dot(Vo),c=Wo.lengthSq(),h=Math.abs(1-a*a),u,d,p,m;if(h>0)if(u=a*l-o,d=a*o-l,m=r*h,u>=0)if(d>=-m)if(d<=m){let x=1/h;u*=x,d*=x,p=u*(u+a*d+2*o)+d*(a*u+d+2*l)+c}else d=r,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*l)+c;else d<=-m?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-l),r),p=-u*u+d*(d+2*l)+c):d<=m?(u=0,d=Math.min(Math.max(-r,-l),r),p=d*(d+2*l)+c):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-l),r),p=-u*u+d*(d+2*l)+c);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(sd).addScaledVector(Vo,d),p}intersectSphere(t,e){if(t.radius<0)return null;Vn.subVectors(t.center,this.origin);let i=Vn.dot(this.direction),s=Vn.dot(Vn)-i*i,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(i=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(i=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),h>=0?(r=(t.min.y-d.y)*h,a=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,a=(t.min.y-d.y)*h),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(o=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,Vn)!==null}intersectTriangle(t,e,i,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,u=t.x-a.x,d=t.y-a.y,p=t.z-a.z,m=e.x-a.x,x=e.y-a.y,f=e.z-a.z,g=i.x-a.x,v=i.y-a.y,y=i.z-a.z,b=Math.abs(l),S=Math.abs(c),M=Math.abs(h),_,w,R,A,P,O,N,z,q,U,D,k;if(b>=S&&b>=M?(R=l,O=u,q=m,k=g,l>=0?(_=c,w=h,A=d,P=p,N=x,z=f,U=v,D=y):(_=h,w=c,A=p,P=d,N=f,z=x,U=y,D=v)):S>=M?(R=c,O=d,q=x,k=v,c>=0?(_=h,w=l,A=p,P=u,N=f,z=m,U=y,D=g):(_=l,w=h,A=u,P=p,N=m,z=f,U=g,D=y)):(R=h,O=p,q=f,k=y,h>=0?(_=l,w=c,A=u,P=d,N=m,z=x,U=g,D=v):(_=c,w=l,A=d,P=u,N=x,z=m,U=v,D=g)),R===0)return null;let H=_/R,X=w/R,tt=1/R,bt=A-H*O,Lt=P-X*O,$=N-H*q,gt=z-X*q,Et=U-H*k,Dt=D-X*k,xt=Et*gt-Dt*$,Nt=bt*Dt-Lt*Et,Ce=$*Lt-gt*bt;if(s){if(xt<0||Nt<0||Ce<0)return null}else if((xt<0||Nt<0||Ce<0)&&(xt>0||Nt>0||Ce>0))return null;let zt=xt+Nt+Ce;if(zt===0)return null;let Qt=tt*(xt*O+Nt*q+Ce*k);return(zt>0?Qt<0:Qt>0)?null:this.at(Qt/zt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Pe=class extends Oi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ft(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ji,this.combine=ic,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},wf=new ce,Ts=new yr,qo=new yn,Ef=new L,Xo=new L,Yo=new L,$o=new L,Tf=new L,Af=new L,Cf=new L,jo=new st,Zo=new st,Jo=new st,rd=new Se,Ko=new Se,Rf=new L,Qo=new L,Bt=class extends ze{constructor(t=new ue,e=new Pe){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,i){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],o=s.morphTargetsRelative;i.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(a&&l){Ko.setScalar(0);for(let c=0,h=a.length;c<h;c++){let u=l[c];u!==0&&(rd.fromBufferAttribute(a[c],e),o?Ko.addScaledVector(rd,u):Ko.addScaledVector(rd.sub(i),u))}i.add(Ko)}return i}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),qo.copy(i.boundingSphere),qo.applyMatrix4(r),Ts.copy(t.ray).recast(t.near),!(qo.containsPoint(Ts.origin)===!1&&(Ts.intersectSphere(qo,Ef)===null||Ts.origin.distanceToSquared(Ef)>(t.far-t.near)**2))&&(wf.copy(r).invert(),Ts.copy(t.ray).applyMatrix4(wf),!(i.boundingBox!==null&&Ts.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Ts)))}_computeIntersections(t,e,i){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,x=d.length;m<x;m++){let f=d[m],g=a[f.materialIndex],v=Math.max(f.start,p.start),y=Math.min(o.count,Math.min(f.start+f.count,p.start+p.count));for(let b=v,S=y;b<S;b+=3){let M=o.getX(b),_=o.getX(b+1),w=o.getX(b+2);s=tl(this,g,t,i,c,h,u,M,_,w),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=f.materialIndex,e.push(s))}}else{let m=Math.max(0,p.start),x=Math.min(o.count,p.start+p.count);for(let f=m,g=x;f<g;f+=3){let v=o.getX(f),y=o.getX(f+1),b=o.getX(f+2);s=tl(this,a,t,i,c,h,u,v,y,b),s&&(s.faceIndex=Math.floor(f/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let m=0,x=d.length;m<x;m++){let f=d[m],g=a[f.materialIndex],v=Math.max(f.start,p.start),y=Math.min(l.count,Math.min(f.start+f.count,p.start+p.count));for(let b=v,S=y;b<S;b+=3){let M=b,_=b+1,w=b+2;s=tl(this,g,t,i,c,h,u,M,_,w),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=f.materialIndex,e.push(s))}}else{let m=Math.max(0,p.start),x=Math.min(l.count,p.start+p.count);for(let f=m,g=x;f<g;f+=3){let v=f,y=f+1,b=f+2;s=tl(this,a,t,i,c,h,u,v,y,b),s&&(s.faceIndex=Math.floor(f/3),e.push(s))}}}};function j0(n,t,e,i,s,r,a,o){let l;if(t.side===ri?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,t.side===hs,o),l===null)return null;Qo.copy(o),Qo.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(Qo);return c<e.near||c>e.far?null:{distance:c,point:Qo.clone(),object:n}}function tl(n,t,e,i,s,r,a,o,l,c){n.getVertexAttribute("position",o,Xo),n.getVertexAttribute("position",l,Yo),n.getVertexAttribute("position",c,$o);let h=j0(n,t,e,i,Xo,Yo,$o,Rf);if(h){let u=new L;gr.getBarycoord(Rf,Xo,Yo,$o,u),s&&(n.getVertexAttribute("uv",o,jo),n.getVertexAttribute("uv",l,Zo),n.getVertexAttribute("uv",c,Jo),h.uv=new st().addScaledVector(jo,u.x).addScaledVector(Zo,u.y).addScaledVector(Jo,u.z)),r&&(n.getVertexAttribute("uv1",o,jo),n.getVertexAttribute("uv1",l,Zo),n.getVertexAttribute("uv1",c,Jo),h.uv1=new st().addScaledVector(jo,u.x).addScaledVector(Zo,u.y).addScaledVector(Jo,u.z)),a&&(n.getVertexAttribute("normal",o,Tf),n.getVertexAttribute("normal",l,Af),n.getVertexAttribute("normal",c,Cf),h.normal=new L().addScaledVector(Tf,u.x).addScaledVector(Af,u.y).addScaledVector(Cf,u.z),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new L,materialIndex:0};gr.getNormal(Xo,Yo,$o,d.normal),h.face=d,h.barycoord=u}return h}var _a=class extends gi{constructor(t=null,e=1,i=1,s,r,a,o,l,c=De,h=De,u,d){super(null,a,o,l,c,h,s,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Xn=class extends Me{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},ar=new ce,If=new ce,el=[],Pf=new vn,Z0=new ce,sa=new Bt,ra=new yn,Ki=class extends Bt{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Xn(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,Z0)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new vn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,ar),Pf.copy(t.boundingBox).applyMatrix4(ar),this.boundingBox.union(Pf)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new yn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,ar),ra.copy(t.boundingSphere).applyMatrix4(ar),this.boundingSphere.union(ra)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,a=t*r+1;for(let o=0;o<i.length;o++)i[o]=s[a+o]}raycast(t,e){let i=this.matrixWorld,s=this.count;if(sa.geometry=this.geometry,sa.material=this.material,sa.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ra.copy(this.boundingSphere),ra.applyMatrix4(i),t.ray.intersectsSphere(ra)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,ar),If.multiplyMatrices(i,ar),sa.matrixWorld=If,sa.raycast(t,el);for(let a=0,o=el.length;a<o;a++){let l=el[a];l.instanceId=r,l.object=this,e.push(l)}el.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Xn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new _a(new Float32Array(s*this.count),s,this.count,oc,_i));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<i.length;c++)a+=i[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;return r[l]=o,r.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},As=new yn,J0=new st(.5,.5),il=new L,rs=class{constructor(t=new ji,e=new ji,i=new ji,s=new ji,r=new ji,a=new ji){this.planes=[t,e,i,s,r,a]}set(t,e,i,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Bi,i=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],u=r[5],d=r[6],p=r[7],m=r[8],x=r[9],f=r[10],g=r[11],v=r[12],y=r[13],b=r[14],S=r[15];if(s[0].setComponents(c-a,p-h,g-m,S-v).normalize(),s[1].setComponents(c+a,p+h,g+m,S+v).normalize(),s[2].setComponents(c+o,p+u,g+x,S+y).normalize(),s[3].setComponents(c-o,p-u,g-x,S-y).normalize(),i)s[4].setComponents(l,d,f,b).normalize(),s[5].setComponents(c-l,p-d,g-f,S-b).normalize();else if(s[4].setComponents(c-l,p-d,g-f,S-b).normalize(),e===Bi)s[5].setComponents(c+l,p+d,g+f,S+b).normalize();else if(e===ur)s[5].setComponents(l,d,f,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),As.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),As.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(As)}intersectsSprite(t){As.center.set(0,0,0);let e=J0.distanceTo(t.center);return As.radius=.7071067811865476+e,As.applyMatrix4(t.matrixWorld),this.intersectsSphere(As)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(il.x=s.normal.x>0?t.max.x:t.min.x,il.y=s.normal.y>0?t.max.y:t.min.y,il.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(il)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Lf=new ce,Cl=class n{constructor(){this.coordinateSystem=Bi,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,i=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Lf.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new rs),i[s].setFromProjectionMatrix(Lf,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,i=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new rs),e[s].copy(i[s]);return this._count=t._count,this}clone(){return new n().copy(this)}};var br=class extends Oi{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ft(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Rl=new L,Il=new L,Uf=new ce,aa=new yr,nl=new yn,ad=new L,Df=new L,Pl=class extends ze{constructor(t=new ue,e=new br){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[0];for(let s=1,r=e.count;s<r;s++)Rl.fromBufferAttribute(e,s-1),Il.fromBufferAttribute(e,s),i[s]=i[s-1],i[s]+=Rl.distanceTo(Il);t.setAttribute("lineDistance",new Ot(i,1))}else Gt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),nl.copy(i.boundingSphere),nl.applyMatrix4(s),nl.radius+=r,t.ray.intersectsSphere(nl)===!1)return;Uf.copy(s).invert(),aa.copy(t.ray).applyMatrix4(Uf);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=this.isLineSegments?2:1,h=i.index,d=i.attributes.position;if(h!==null){let p=Math.max(0,a.start),m=Math.min(h.count,a.start+a.count);for(let x=p,f=m-1;x<f;x+=c){let g=h.getX(x),v=h.getX(x+1),y=sl(this,t,aa,l,g,v,x);y&&e.push(y)}if(this.isLineLoop){let x=h.getX(m-1),f=h.getX(p),g=sl(this,t,aa,l,x,f,m-1);g&&e.push(g)}}else{let p=Math.max(0,a.start),m=Math.min(d.count,a.start+a.count);for(let x=p,f=m-1;x<f;x+=c){let g=sl(this,t,aa,l,x,x+1,x);g&&e.push(g)}if(this.isLineLoop){let x=sl(this,t,aa,l,m-1,p,m-1);x&&e.push(x)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function sl(n,t,e,i,s,r,a){let o=n.geometry.attributes.position;if(Rl.fromBufferAttribute(o,s),Il.fromBufferAttribute(o,r),e.distanceSqToSegment(Rl,Il,ad,Df)>i)return;ad.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(ad);if(!(c<t.near||c>t.far))return{distance:c,point:Df.clone().applyMatrix4(n.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:n}}var Nf=new L,Ff=new L,va=class extends Pl{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[];for(let s=0,r=e.count;s<r;s+=2)Nf.fromBufferAttribute(e,s),Ff.fromBufferAttribute(e,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+Nf.distanceTo(Ff);t.setAttribute("lineDistance",new Ot(i,1))}else Gt("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Qi=class extends Oi{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ft(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Bf=new ce,md=new yr,rl=new yn,al=new L,Mn=class extends ze{constructor(t=new ue,e=new Qi){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),rl.copy(i.boundingSphere),rl.applyMatrix4(s),rl.radius+=r,t.ray.intersectsSphere(rl)===!1)return;Bf.copy(s).invert(),md.copy(t.ray).applyMatrix4(Bf);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=i.index,u=i.attributes.position;if(c!==null){let d=Math.max(0,a.start),p=Math.min(c.count,a.start+a.count);for(let m=d,x=p;m<x;m++){let f=c.getX(m);al.fromBufferAttribute(u,f),Of(al,f,l,s,t,e,this)}}else{let d=Math.max(0,a.start),p=Math.min(u.count,a.start+a.count);for(let m=d,x=p;m<x;m++)al.fromBufferAttribute(u,m),Of(al,m,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Of(n,t,e,i,s,r,a){let o=md.distanceSqToPoint(n);if(o<e){let l=new L;md.closestPointToPoint(n,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var ya=class extends gi{constructor(t=[],e=jn,i,s,r,a,o,l,c,h){super(t,e,i,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},zi=class extends gi{constructor(t,e,i,s,r,a,o,l,c){super(t,e,i,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Yn=class extends gi{constructor(t,e,i=nn,s,r,a,o=De,l=De,c,h=xn,u=1){if(h!==xn&&h!==wn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:u};super(d,s,r,a,o,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new pr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},ba=class extends Yn{constructor(t,e=nn,i=jn,s,r,a=De,o=De,l,c=xn){let h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,i,s,r,a,o,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Ma=class extends gi{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},hi=class n extends ue{constructor(t=1,e=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],d=0,p=0;m("z","y","x",-1,-1,i,e,t,a,r,0),m("z","y","x",1,-1,i,e,-t,a,r,1),m("x","z","y",1,1,t,i,e,s,a,2),m("x","z","y",1,-1,t,i,-e,s,a,3),m("x","y","z",1,-1,t,e,i,s,r,4),m("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new Ot(c,3)),this.setAttribute("normal",new Ot(h,3)),this.setAttribute("uv",new Ot(u,2));function m(x,f,g,v,y,b,S,M,_,w,R){let A=b/_,P=S/w,O=b/2,N=S/2,z=M/2,q=_+1,U=w+1,D=0,k=0,H=new L;for(let X=0;X<U;X++){let tt=X*P-N;for(let bt=0;bt<q;bt++){let Lt=bt*A-O;H[x]=Lt*v,H[f]=tt*y,H[g]=z,c.push(H.x,H.y,H.z),H[x]=0,H[f]=0,H[g]=M>0?1:-1,h.push(H.x,H.y,H.z),u.push(bt/_),u.push(1-X/w),D+=1}}for(let X=0;X<w;X++)for(let tt=0;tt<_;tt++){let bt=d+tt+q*X,Lt=d+tt+q*(X+1),$=d+(tt+1)+q*(X+1),gt=d+(tt+1)+q*X;l.push(bt,Lt,gt),l.push(Lt,$,gt),k+=6}o.addGroup(p,k,R),p+=k,d+=D}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},$n=class n extends ue{constructor(t=1,e=1,i=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:i,radialSegments:s,heightSegments:r},e=Math.max(0,e),i=Math.max(1,Math.floor(i)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let a=[],o=[],l=[],c=[],h=e/2,u=Math.PI/2*t,d=e,p=2*u+d,m=i*2+r,x=s+1,f=new L,g=new L;for(let v=0;v<=m;v++){let y=0,b=0,S=0,M=0;if(v<=i){let R=v/i,A=R*Math.PI/2;b=-h-t*Math.cos(A),S=t*Math.sin(A),M=-t*Math.cos(A),y=R*u}else if(v<=i+r){let R=(v-i)/r;b=-h+R*e,S=t,M=0,y=u+R*d}else{let R=(v-i-r)/i,A=R*Math.PI/2;b=h+t*Math.sin(A),S=t*Math.cos(A),M=t*Math.sin(A),y=u+d+R*u}let _=Math.max(0,Math.min(1,y/p)),w=0;v===0?w=-.5/s:v===m&&(w=.5/s);for(let R=0;R<=s;R++){let A=R/s,P=A*Math.PI*2,O=Math.sin(P),N=Math.cos(P);g.x=-S*N,g.y=b,g.z=S*O,o.push(g.x,g.y,g.z),f.set(-S*N,M,S*O),f.normalize(),l.push(f.x,f.y,f.z),c.push(A+w,_)}if(v>0){let R=(v-1)*x;for(let A=0;A<s;A++){let P=R+A,O=R+A+1,N=v*x+A,z=v*x+A+1;a.push(P,O,N),a.push(O,z,N)}}}this.setIndex(a),this.setAttribute("position",new Ot(o,3)),this.setAttribute("normal",new Ot(l,3)),this.setAttribute("uv",new Ot(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},Ps=class n extends ue{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],l=[],c=new L,h=new st;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){let p=i+u/e*s;c.x=t*Math.cos(p),c.y=t*Math.sin(p),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[d]/t+1)/2,h.y=(a[d+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Ot(a,3)),this.setAttribute("normal",new Ot(o,3)),this.setAttribute("uv",new Ot(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Ne=class n extends ue{constructor(t=1,e=1,i=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],p=[],m=0,x=[],f=i/2,g=0;v(),a===!1&&(t>0&&y(!0),e>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new Ot(u,3)),this.setAttribute("normal",new Ot(d,3)),this.setAttribute("uv",new Ot(p,2));function v(){let b=new L,S=new L,M=0,_=(e-t)/i;for(let w=0;w<=r;w++){let R=[],A=w/r,P=A*(e-t)+t;for(let O=0;O<=s;O++){let N=O/s,z=N*l+o,q=Math.sin(z),U=Math.cos(z);S.x=P*q,S.y=-A*i+f,S.z=P*U,u.push(S.x,S.y,S.z),b.set(q,_,U).normalize(),d.push(b.x,b.y,b.z),p.push(N,1-A),R.push(m++)}x.push(R)}for(let w=0;w<s;w++)for(let R=0;R<r;R++){let A=x[R][w],P=x[R+1][w],O=x[R+1][w+1],N=x[R][w+1];(t>0||R!==0)&&(h.push(A,P,N),M+=3),(e>0||R!==r-1)&&(h.push(P,O,N),M+=3)}c.addGroup(g,M,0),g+=M}function y(b){let S=m,M=new st,_=new L,w=0,R=b===!0?t:e,A=b===!0?1:-1;for(let O=1;O<=s;O++)u.push(0,f*A,0),d.push(0,A,0),p.push(.5,.5),m++;let P=m;for(let O=0;O<=s;O++){let z=O/s*l+o,q=Math.cos(z),U=Math.sin(z);_.x=R*U,_.y=f*A,_.z=R*q,u.push(_.x,_.y,_.z),d.push(0,A,0),M.x=q*.5+.5,M.y=U*.5*A+.5,p.push(M.x,M.y),m++}for(let O=0;O<s;O++){let N=S+O,z=P+O;b===!0?h.push(z,z+1,N):h.push(z+1,z,N),w+=3}c.addGroup(g,w,b===!0?1:2),g+=w}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},tn=class n extends Ne{constructor(t=1,e=1,i=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,i,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new n(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Ll=class n extends ue{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};let r=[],a=[];o(s),c(i),h(),this.setAttribute("position",new Ot(r,3)),this.setAttribute("normal",new Ot(r.slice(),3)),this.setAttribute("uv",new Ot(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(v){let y=new L,b=new L,S=new L;for(let M=0;M<e.length;M+=3)p(e[M+0],y),p(e[M+1],b),p(e[M+2],S),l(y,b,S,v)}function l(v,y,b,S){let M=S+1,_=[];for(let w=0;w<=M;w++){_[w]=[];let R=v.clone().lerp(b,w/M),A=y.clone().lerp(b,w/M),P=M-w;for(let O=0;O<=P;O++)O===0&&w===M?_[w][O]=R:_[w][O]=R.clone().lerp(A,O/P)}for(let w=0;w<M;w++)for(let R=0;R<2*(M-w)-1;R++){let A=Math.floor(R/2);R%2===0?(d(_[w][A+1]),d(_[w+1][A]),d(_[w][A])):(d(_[w][A+1]),d(_[w+1][A+1]),d(_[w+1][A]))}}function c(v){let y=new L;for(let b=0;b<r.length;b+=3)y.x=r[b+0],y.y=r[b+1],y.z=r[b+2],y.normalize().multiplyScalar(v),r[b+0]=y.x,r[b+1]=y.y,r[b+2]=y.z}function h(){let v=new L;for(let y=0;y<r.length;y+=3){v.x=r[y+0],v.y=r[y+1],v.z=r[y+2];let b=f(v)/2/Math.PI+.5,S=g(v)/Math.PI+.5;a.push(b,1-S)}m(),u()}function u(){for(let v=0;v<a.length;v+=6){let y=a[v+0],b=a[v+2],S=a[v+4],M=Math.max(y,b,S),_=Math.min(y,b,S);M>.9&&_<.1&&(y<.2&&(a[v+0]+=1),b<.2&&(a[v+2]+=1),S<.2&&(a[v+4]+=1))}}function d(v){r.push(v.x,v.y,v.z)}function p(v,y){let b=v*3;y.x=t[b+0],y.y=t[b+1],y.z=t[b+2]}function m(){let v=new L,y=new L,b=new L,S=new L,M=new st,_=new st,w=new st;for(let R=0,A=0;R<r.length;R+=9,A+=6){v.set(r[R+0],r[R+1],r[R+2]),y.set(r[R+3],r[R+4],r[R+5]),b.set(r[R+6],r[R+7],r[R+8]),M.set(a[A+0],a[A+1]),_.set(a[A+2],a[A+3]),w.set(a[A+4],a[A+5]),S.copy(v).add(y).add(b).divideScalar(3);let P=f(S);x(M,A+0,v,P),x(_,A+2,y,P),x(w,A+4,b,P)}}function x(v,y,b,S){S<0&&v.x===1&&(a[y]=v.x-1),b.x===0&&b.z===0&&(a[y]=S/2/Math.PI+.5)}function f(v){return Math.atan2(v.z,-v.x)}function g(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.vertices,t.indices,t.radius,t.detail)}};var Ii=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Gt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)i=this.getPoint(a/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let i=this.getLengths(),s=0,r=i.length,a;e?a=e:a=t*i[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=i[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===a)return s/(r-1);let h=i[s],d=i[s+1]-h,p=(a-h)/d;return(s+p)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new st:new L);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){let i=new L,s=[],r=[],a=[],o=new L,l=new ce;for(let p=0;p<=t;p++){let m=p/t;s[p]=this.getTangentAt(m,new L)}r[0]=new L,a[0]=new L;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=c&&(c=h,i.set(1,0,0)),u<=c&&(c=u,i.set(0,1,0)),d<=c&&i.set(0,0,1),o.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let p=1;p<=t;p++){if(r[p]=r[p-1].clone(),a[p]=a[p-1].clone(),o.crossVectors(s[p-1],s[p]),o.length()>Number.EPSILON){o.normalize();let m=Math.acos(te(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(l.makeRotationAxis(o,m))}a[p].crossVectors(s[p],r[p])}if(e===!0){let p=Math.acos(te(r[0].dot(r[t]),-1,1));p/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(p=-p);for(let m=1;m<=t;m++)r[m].applyMatrix4(l.makeRotationAxis(s[m],p*m)),a[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},Mr=class extends Ii{constructor(t=0,e=0,i=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new st){let i=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,p=c-this.aY;l=d*h-p*u+this.aX,c=d*u+p*h+this.aY}return i.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Ul=class extends Mr{constructor(t,e,i,s,r,a){super(t,e,i,i,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function $d(){let n=0,t=0,e=0,i=0;function s(r,a,o,l){n=r,t=o,e=-3*r+3*a-2*o-l,i=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,u){let d=(a-r)/c-(o-r)/(c+h)+(o-a)/h,p=(o-a)/h-(l-a)/(h+u)+(l-o)/u;d*=h,p*=h,s(a,o,d,p)},calc:function(r){let a=r*r,o=a*r;return n+t*r+e*a+i*o}}}var zf=new L,kf=new L,od=new $d,ld=new $d,cd=new $d,Dl=class extends Ii{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new L){let i=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(kf.subVectors(s[0],s[1]).add(s[0]),c=kf);let u=s[o%r],d=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(zf.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=zf),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,m=Math.pow(c.distanceToSquared(u),p),x=Math.pow(u.distanceToSquared(d),p),f=Math.pow(d.distanceToSquared(h),p);x<1e-4&&(x=1),m<1e-4&&(m=x),f<1e-4&&(f=x),od.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,m,x,f),ld.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,m,x,f),cd.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,m,x,f)}else this.curveType==="catmullrom"&&(od.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),ld.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),cd.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return i.set(od.calc(l),ld.calc(l),cd.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new L().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Hf(n,t,e,i,s){let r=(i-t)*.5,a=(s-e)*.5,o=n*n,l=n*o;return(2*e-2*i+r+a)*l+(-3*e+3*i-2*r-a)*o+r*n+e}function K0(n,t){let e=1-n;return e*e*t}function Q0(n,t){return 2*(1-n)*n*t}function tg(n,t){return n*n*t}function la(n,t,e,i){return K0(n,t)+Q0(n,e)+tg(n,i)}function eg(n,t){let e=1-n;return e*e*e*t}function ig(n,t){let e=1-n;return 3*e*e*n*t}function ng(n,t){return 3*(1-n)*n*n*t}function sg(n,t){return n*n*n*t}function ca(n,t,e,i,s){return eg(n,t)+ig(n,e)+ng(n,i)+sg(n,s)}var Sa=class extends Ii{constructor(t=new st,e=new st,i=new st,s=new st){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new st){let i=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(ca(t,s.x,r.x,a.x,o.x),ca(t,s.y,r.y,a.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Nl=class extends Ii{constructor(t=new L,e=new L,i=new L,s=new L){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new L){let i=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(ca(t,s.x,r.x,a.x,o.x),ca(t,s.y,r.y,a.y,o.y),ca(t,s.z,r.z,a.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},wa=class extends Ii{constructor(t=new st,e=new st){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new st){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new st){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Fl=class extends Ii{constructor(t=new L,e=new L){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new L){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new L){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ea=class extends Ii{constructor(t=new st,e=new st,i=new st){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new st){let i=e,s=this.v0,r=this.v1,a=this.v2;return i.set(la(t,s.x,r.x,a.x),la(t,s.y,r.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Bl=class extends Ii{constructor(t=new L,e=new L,i=new L){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new L){let i=e,s=this.v0,r=this.v1,a=this.v2;return i.set(la(t,s.x,r.x,a.x),la(t,s.y,r.y,a.y),la(t,s.z,r.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ta=class extends Ii{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new st){let i=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return i.set(Hf(o,l.x,c.x,h.x,u.x),Hf(o,l.y,c.y,h.y,u.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new st().fromArray(s))}return this}},gd=Object.freeze({__proto__:null,ArcCurve:Ul,CatmullRomCurve3:Dl,CubicBezierCurve:Sa,CubicBezierCurve3:Nl,EllipseCurve:Mr,LineCurve:wa,LineCurve3:Fl,QuadraticBezierCurve:Ea,QuadraticBezierCurve3:Bl,SplineCurve:Ta}),Ol=class extends Ii{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new gd[i](e,t))}return this}getPoint(t,e){let i=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let a=s[r]-i,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let i=0,s=this.curves.length;i<s;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],i;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];i&&i.equals(h)||(e.push(h),i=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(new gd[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Aa=class extends Ol{constructor(t){super(),this.type="Path",this.currentPoint=new st,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let i=new wa(this.currentPoint.clone(),new st(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,s){let r=new Ea(this.currentPoint.clone(),new st(t,e),new st(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(t,e,i,s,r,a){let o=new Sa(this.currentPoint.clone(),new st(t,e),new st(i,s),new st(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),i=new Ta(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,i,s,r,a),this}absarc(t,e,i,s,r,a){return this.absellipse(t,e,i,i,s,r,a),this}ellipse(t,e,i,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,i,s,r,a,o,l),this}absellipse(t,e,i,s,r,a,o,l){let c=new Mr(t,e,i,s,r,a,o,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Sr=class extends Aa{constructor(t){super(t),this.uuid=fs(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let i=0,s=this.holes.length;i<s;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(new Aa().fromJSON(s))}return this}};function rg(n,t,e=2){let i=t&&t.length,s=i?t[0]*e:n.length,r=Bp(n,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(i&&(r=hg(n,t,r,e)),n.length>80*e){o=n[0],l=n[1];let h=o,u=l;for(let d=e;d<s;d+=e){let p=n[d],m=n[d+1];p<o&&(o=p),m<l&&(l=m),p>h&&(h=p),m>u&&(u=m)}c=Math.max(h-o,u-l),c=c!==0?32767/c:0}return Ca(r,a,e,o,l,c,0),a}function Bp(n,t,e,i,s){let r;if(s===bg(n,t,e,i)>0)for(let a=t;a<e;a+=i)r=Gf(a/i|0,n[a],n[a+1],r);else for(let a=e-i;a>=t;a-=i)r=Gf(a/i|0,n[a],n[a+1],r);return r&&wr(r,r.next)&&(Ia(r),r=r.next),r}function Ls(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(wr(e,e.next)||Ue(e.prev,e,e.next)===0)){if(Ia(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function Ca(n,t,e,i,s,r,a){if(!n)return;!a&&r&&mg(n,i,s,r);let o=n;for(;n.prev!==n.next;){let l=n.prev,c=n.next;if(r?og(n,i,s,r):ag(n)){t.push(l.i,n.i,c.i),Ia(n),n=c.next,o=c.next;continue}if(n=c,n===o){a?a===1?(n=lg(Ls(n),t),Ca(n,t,e,i,s,r,2)):a===2&&cg(n,t,e,i,s,r):Ca(Ls(n),t,e,i,s,r,1);break}}}function ag(n){let t=n.prev,e=n,i=n.next;if(Ue(t,e,i)>=0)return!1;let s=t.x,r=e.x,a=i.x,o=t.y,l=e.y,c=i.y,h=Math.min(s,r,a),u=Math.min(o,l,c),d=Math.max(s,r,a),p=Math.max(o,l,c),m=i.next;for(;m!==t;){if(m.x>=h&&m.x<=d&&m.y>=u&&m.y<=p&&oa(s,o,r,l,a,c,m.x,m.y)&&Ue(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function og(n,t,e,i){let s=n.prev,r=n,a=n.next;if(Ue(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,u=r.y,d=a.y,p=Math.min(o,l,c),m=Math.min(h,u,d),x=Math.max(o,l,c),f=Math.max(h,u,d),g=xd(p,m,t,e,i),v=xd(x,f,t,e,i),y=n.prevZ,b=n.nextZ;for(;y&&y.z>=g&&b&&b.z<=v;){if(y.x>=p&&y.x<=x&&y.y>=m&&y.y<=f&&y!==s&&y!==a&&oa(o,h,l,u,c,d,y.x,y.y)&&Ue(y.prev,y,y.next)>=0||(y=y.prevZ,b.x>=p&&b.x<=x&&b.y>=m&&b.y<=f&&b!==s&&b!==a&&oa(o,h,l,u,c,d,b.x,b.y)&&Ue(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;y&&y.z>=g;){if(y.x>=p&&y.x<=x&&y.y>=m&&y.y<=f&&y!==s&&y!==a&&oa(o,h,l,u,c,d,y.x,y.y)&&Ue(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;b&&b.z<=v;){if(b.x>=p&&b.x<=x&&b.y>=m&&b.y<=f&&b!==s&&b!==a&&oa(o,h,l,u,c,d,b.x,b.y)&&Ue(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function lg(n,t){let e=n;do{let i=e.prev,s=e.next.next;!wr(i,s)&&zp(i,e,e.next,s)&&Ra(i,s)&&Ra(s,i)&&(t.push(i.i,e.i,s.i),Ia(e),Ia(e.next),e=n=s),e=e.next}while(e!==n);return Ls(e)}function cg(n,t,e,i,s,r){let a=n;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&_g(a,o)){let l=kp(a,o);a=Ls(a,a.next),l=Ls(l,l.next),Ca(a,t,e,i,s,r,0),Ca(l,t,e,i,s,r,0);return}o=o.next}a=a.next}while(a!==n)}function hg(n,t,e,i){let s=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*i,l=r<a-1?t[r+1]*i:n.length,c=Bp(n,o,l,i,!1);c===c.next&&(c.steiner=!0),s.push(xg(c))}s.sort(dg);for(let r=0;r<s.length;r++)e=ug(s[r],e);return e}function dg(n,t){let e=n.x-t.x;if(e===0&&(e=n.y-t.y,e===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=i-s}return e}function ug(n,t){let e=fg(n,t);if(!e)return t;let i=kp(e,n);return Ls(i,i.next),Ls(e,e.next)}function fg(n,t){let e=t,i=n.x,s=n.y,r=-1/0,a;if(wr(n,e))return e;do{if(wr(n,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let u=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=i&&u>r&&(r=u,a=e.x<e.next.x?e:e.next,u===i))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;e=a;do{if(i>=e.x&&e.x>=l&&i!==e.x&&Op(s<c?i:r,s,l,c,s<c?r:i,s,e.x,e.y)){let u=Math.abs(s-e.y)/(i-e.x);Ra(e,n)&&(u<h||u===h&&(e.x>a.x||e.x===a.x&&pg(a,e)))&&(a=e,h=u)}e=e.next}while(e!==o);return a}function pg(n,t){return Ue(n.prev,n,t.prev)<0&&Ue(t.next,n,n.next)<0}function mg(n,t,e,i){let s=n;do s.z===0&&(s.z=xd(s.x,s.y,t,e,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,gg(s)}function gg(n){let t,e=1;do{let i=n,s;n=null;let r=null;for(t=0;i;){t++;let a=i,o=0;for(let c=0;c<e&&(o++,a=a.nextZ,!!a);c++);let l=e;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||i.z<=a.z)?(s=i,i=i.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=a}r.nextZ=null,e*=2}while(t>1);return n}function xd(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function xg(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function Op(n,t,e,i,s,r,a,o){return(s-a)*(t-o)>=(n-a)*(r-o)&&(n-a)*(i-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(i-o)}function oa(n,t,e,i,s,r,a,o){return!(n===a&&t===o)&&Op(n,t,e,i,s,r,a,o)}function _g(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!vg(n,t)&&(Ra(n,t)&&Ra(t,n)&&yg(n,t)&&(Ue(n.prev,n,t.prev)||Ue(n,t.prev,t))||wr(n,t)&&Ue(n.prev,n,n.next)>0&&Ue(t.prev,t,t.next)>0)}function Ue(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function wr(n,t){return n.x===t.x&&n.y===t.y}function zp(n,t,e,i){let s=ll(Ue(n,t,e)),r=ll(Ue(n,t,i)),a=ll(Ue(e,i,n)),o=ll(Ue(e,i,t));return!!(s!==r&&a!==o||s===0&&ol(n,e,t)||r===0&&ol(n,i,t)||a===0&&ol(e,n,i)||o===0&&ol(e,t,i))}function ol(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function ll(n){return n>0?1:n<0?-1:0}function vg(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&zp(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function Ra(n,t){return Ue(n.prev,n,n.next)<0?Ue(n,t,n.next)>=0&&Ue(n,n.prev,t)>=0:Ue(n,t,n.prev)<0||Ue(n,n.next,t)<0}function yg(n,t){let e=n,i=!1,s=(n.x+t.x)/2,r=(n.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function kp(n,t){let e=_d(n.i,n.x,n.y),i=_d(t.i,t.x,t.y),s=n.next,r=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function Gf(n,t,e,i){let s=_d(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function Ia(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function _d(n,t,e){return{i:n,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function bg(n,t,e,i){let s=0;for(let r=t,a=e-i;r<e;r+=i)s+=(n[a]-n[r])*(n[r+1]+n[a+1]),a=r;return s}var vd=class{static triangulate(t,e,i=2){return rg(t,e,i)}},Cs=class n{static area(t){let e=t.length,i=0;for(let s=e-1,r=0;r<e;s=r++)i+=t[s].x*t[r].y-t[r].x*t[s].y;return i*.5}static isClockWise(t){return n.area(t)<0}static triangulateShape(t,e){let i=[],s=[],r=[];Vf(t),Wf(i,t);let a=t.length;e.forEach(Vf);for(let l=0;l<e.length;l++)s.push(a),a+=e[l].length,Wf(i,e[l]);let o=vd.triangulate(i,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function Vf(n){let t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function Wf(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}var Pa=class n extends ue{constructor(t=new Sr([new st(.5,.5),new st(-.5,.5),new st(-.5,-.5),new st(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let i=this,s=[],r=[];for(let o=0,l=t.length;o<l;o++){let c=t[o];a(c)}this.setAttribute("position",new Ot(s,3)),this.setAttribute("uv",new Ot(r,2)),this.computeVertexNormals();function a(o){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,p=e.bevelThickness!==void 0?e.bevelThickness:.2,m=e.bevelSize!==void 0?e.bevelSize:p-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,f=e.bevelSegments!==void 0?e.bevelSegments:3,g=e.extrudePath,v=e.UVGenerator!==void 0?e.UVGenerator:Mg,y,b=!1,S,M,_,w;if(g){y=g.getSpacedPoints(h),b=!0,d=!1;let Q=g.isCatmullRomCurve3?g.closed:!1;S=g.computeFrenetFrames(h,Q),M=new L,_=new L,w=new L}d||(f=0,p=0,m=0,x=0);let R=o.extractPoints(c),A=R.shape,P=R.holes;!Cs.isClockWise(A)&&(A=A.reverse());for(let Q=0,ct=P.length;Q<ct;Q++){let at=P[Q];Cs.isClockWise(at)&&(P[Q]=at.reverse())}function N(Q){let at=10000000000000001e-36,wt=Q[0];for(let pt=1;pt<=Q.length;pt++){let $t=pt%Q.length,Pt=Q[$t],ie=Pt.x-wt.x,ae=Pt.y-wt.y,pe=ie*ie+ae*ae,B=Math.max(Math.abs(Pt.x),Math.abs(Pt.y),Math.abs(wt.x),Math.abs(wt.y)),He=at*B*B;if(pe<=He){Q.splice($t,1),pt--;continue}wt=Pt}}N(A),P.forEach(N);let z=P.length,q=A;for(let Q=0;Q<z;Q++){let ct=P[Q];A=A.concat(ct)}function U(Q,ct,at){return ct||Ht("ExtrudeGeometry: vec does not exist"),Q.clone().addScaledVector(ct,at)}let D=A.length;function k(Q,ct,at){let wt,pt,$t,Pt=Q.x-ct.x,ie=Q.y-ct.y,ae=at.x-Q.x,pe=at.y-Q.y,B=Pt*Pt+ie*ie,He=Pt*pe-ie*ae;if(Math.abs(He)>Number.EPSILON){let ne=Math.sqrt(B),ye=Math.sqrt(ae*ae+pe*pe),ot=ct.x-ie/ne,Fe=ct.y+Pt/ne,kt=at.x-pe/ye,Xt=at.y+ae/ye,C=((kt-ot)*pe-(Xt-Fe)*ae)/(Pt*pe-ie*ae);wt=ot+Pt*C-Q.x,pt=Fe+ie*C-Q.y;let E=wt*wt+pt*pt;if(E<=2)return new st(wt,pt);$t=Math.sqrt(E/2)}else{let ne=!1;Pt>Number.EPSILON?ae>Number.EPSILON&&(ne=!0):Pt<-Number.EPSILON?ae<-Number.EPSILON&&(ne=!0):Math.sign(ie)===Math.sign(pe)&&(ne=!0),ne?(wt=-ie,pt=Pt,$t=Math.sqrt(B)):(wt=Pt,pt=ie,$t=Math.sqrt(B/2))}return new st(wt/$t,pt/$t)}let H=[];for(let Q=0,ct=q.length,at=ct-1,wt=Q+1;Q<ct;Q++,at++,wt++)at===ct&&(at=0),wt===ct&&(wt=0),H[Q]=k(q[Q],q[at],q[wt]);let X=[],tt,bt=H.concat();for(let Q=0,ct=z;Q<ct;Q++){let at=P[Q];tt=[];for(let wt=0,pt=at.length,$t=pt-1,Pt=wt+1;wt<pt;wt++,$t++,Pt++)$t===pt&&($t=0),Pt===pt&&(Pt=0),tt[wt]=k(at[wt],at[$t],at[Pt]);X.push(tt),bt=bt.concat(tt)}let Lt;if(f===0)Lt=Cs.triangulateShape(q,P);else{let Q=[],ct=[];for(let at=0;at<f;at++){let wt=at/f,pt=p*Math.cos(wt*Math.PI/2),$t=m*Math.sin(wt*Math.PI/2)+x;for(let Pt=0,ie=q.length;Pt<ie;Pt++){let ae=U(q[Pt],H[Pt],$t);Nt(ae.x,ae.y,-pt),wt===0&&Q.push(ae)}for(let Pt=0,ie=z;Pt<ie;Pt++){let ae=P[Pt];tt=X[Pt];let pe=[];for(let B=0,He=ae.length;B<He;B++){let ne=U(ae[B],tt[B],$t);Nt(ne.x,ne.y,-pt),wt===0&&pe.push(ne)}wt===0&&ct.push(pe)}}Lt=Cs.triangulateShape(Q,ct)}let $=Lt.length,gt=m+x;for(let Q=0;Q<D;Q++){let ct=d?U(A[Q],bt[Q],gt):A[Q];b?(_.copy(S.normals[0]).multiplyScalar(ct.x),M.copy(S.binormals[0]).multiplyScalar(ct.y),w.copy(y[0]).add(_).add(M),Nt(w.x,w.y,w.z)):Nt(ct.x,ct.y,0)}for(let Q=1;Q<=h;Q++)for(let ct=0;ct<D;ct++){let at=d?U(A[ct],bt[ct],gt):A[ct];b?(_.copy(S.normals[Q]).multiplyScalar(at.x),M.copy(S.binormals[Q]).multiplyScalar(at.y),w.copy(y[Q]).add(_).add(M),Nt(w.x,w.y,w.z)):Nt(at.x,at.y,u/h*Q)}for(let Q=f-1;Q>=0;Q--){let ct=Q/f,at=p*Math.cos(ct*Math.PI/2),wt=m*Math.sin(ct*Math.PI/2)+x;for(let pt=0,$t=q.length;pt<$t;pt++){let Pt=U(q[pt],H[pt],wt);Nt(Pt.x,Pt.y,u+at)}for(let pt=0,$t=P.length;pt<$t;pt++){let Pt=P[pt];tt=X[pt];for(let ie=0,ae=Pt.length;ie<ae;ie++){let pe=U(Pt[ie],tt[ie],wt);b?Nt(pe.x,pe.y+y[h-1].y,y[h-1].x+at):Nt(pe.x,pe.y,u+at)}}}Et(),Dt();function Et(){let Q=s.length/3;if(d){let ct=0,at=D*ct;for(let wt=0;wt<$;wt++){let pt=Lt[wt];Ce(pt[2]+at,pt[1]+at,pt[0]+at)}ct=h+f*2,at=D*ct;for(let wt=0;wt<$;wt++){let pt=Lt[wt];Ce(pt[0]+at,pt[1]+at,pt[2]+at)}}else{for(let ct=0;ct<$;ct++){let at=Lt[ct];Ce(at[2],at[1],at[0])}for(let ct=0;ct<$;ct++){let at=Lt[ct];Ce(at[0]+D*h,at[1]+D*h,at[2]+D*h)}}i.addGroup(Q,s.length/3-Q,0)}function Dt(){let Q=s.length/3,ct=0;xt(q,ct),ct+=q.length;for(let at=0,wt=P.length;at<wt;at++){let pt=P[at];xt(pt,ct),ct+=pt.length}i.addGroup(Q,s.length/3-Q,1)}function xt(Q,ct){let at=Q.length;for(;--at>=0;){let wt=at,pt=at-1;pt<0&&(pt=Q.length-1);for(let $t=0,Pt=h+f*2;$t<Pt;$t++){let ie=D*$t,ae=D*($t+1),pe=ct+wt+ie,B=ct+pt+ie,He=ct+pt+ae,ne=ct+wt+ae;zt(pe,B,He,ne)}}}function Nt(Q,ct,at){l.push(Q),l.push(ct),l.push(at)}function Ce(Q,ct,at){Qt(Q),Qt(ct),Qt(at);let wt=s.length/3,pt=v.generateTopUV(i,s,wt-3,wt-2,wt-1);he(pt[0]),he(pt[1]),he(pt[2])}function zt(Q,ct,at,wt){Qt(Q),Qt(ct),Qt(wt),Qt(ct),Qt(at),Qt(wt);let pt=s.length/3,$t=v.generateSideWallUV(i,s,pt-6,pt-3,pt-2,pt-1);he($t[0]),he($t[1]),he($t[3]),he($t[1]),he($t[2]),he($t[3])}function Qt(Q){s.push(l[Q*3+0]),s.push(l[Q*3+1]),s.push(l[Q*3+2])}function he(Q){r.push(Q.x),r.push(Q.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return Sg(e,i,t)}static fromJSON(t,e){let i=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=e[t.shapes[r]];i.push(o)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new gd[s.type]().fromJSON(s)),new n(i,t.options)}},Mg={generateTopUV:function(n,t,e,i,s){let r=t[e*3],a=t[e*3+1],o=t[i*3],l=t[i*3+1],c=t[s*3],h=t[s*3+1];return[new st(r,a),new st(o,l),new st(c,h)]},generateSideWallUV:function(n,t,e,i,s,r){let a=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[i*3],h=t[i*3+1],u=t[i*3+2],d=t[s*3],p=t[s*3+1],m=t[s*3+2],x=t[r*3],f=t[r*3+1],g=t[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new st(a,1-l),new st(c,1-u),new st(d,1-m),new st(x,1-g)]:[new st(o,1-l),new st(h,1-u),new st(p,1-m),new st(f,1-g)]}};function Sg(n,t,e){if(e.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];e.shapes.push(r.uuid)}else e.shapes.push(n.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var as=class n extends Ll{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}},Us=class n extends ue{constructor(t=[new st(0,-.5),new st(.5,0),new st(0,.5)],e=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:s},e=Math.floor(e),s=te(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],h=1/e,u=new L,d=new st,p=new L,m=new L,x=new L,f=0,g=0;for(let v=0;v<=t.length-1;v++)switch(v){case 0:f=t[v+1].x-t[v].x,g=t[v+1].y-t[v].y,p.x=g*1,p.y=-f,p.z=g*0,x.copy(p),p.normalize(),l.push(p.x,p.y,p.z);break;case t.length-1:x.normalize(),l.push(x.x,x.y,x.z);break;default:f=t[v+1].x-t[v].x,g=t[v+1].y-t[v].y,p.x=g*1,p.y=-f,p.z=g*0,m.copy(p),p.x+=x.x,p.y+=x.y,p.z+=x.z,p.normalize(),l.push(p.x,p.y,p.z),x.copy(m)}for(let v=0;v<=e;v++){let y=i+v*h*s,b=Math.sin(y),S=Math.cos(y);for(let M=0;M<=t.length-1;M++){u.x=t[M].x*b,u.y=t[M].y,u.z=t[M].x*S,a.push(u.x,u.y,u.z),d.x=v/e,d.y=M/(t.length-1),o.push(d.x,d.y);let _=l[3*M+0]*b,w=l[3*M+1],R=l[3*M+0]*S;c.push(_,w,R)}}for(let v=0;v<e;v++)for(let y=0;y<t.length-1;y++){let b=y+v*t.length,S=b,M=b+t.length,_=b+t.length+1,w=b+1;r.push(S,M,w),r.push(_,w,M)}this.setIndex(r),this.setAttribute("position",new Ot(a,3)),this.setAttribute("uv",new Ot(o,2)),this.setAttribute("normal",new Ot(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.points,t.segments,t.phiStart,t.phiLength)}};var si=class n extends ue{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(i),l=Math.floor(s),c=o+1,h=l+1,u=t/o,d=e/l,p=[],m=[],x=[],f=[];for(let g=0;g<h;g++){let v=g*d-a;for(let y=0;y<c;y++){let b=y*u-r;m.push(b,-v,0),x.push(0,0,1),f.push(y/o),f.push(1-g/l)}}for(let g=0;g<l;g++)for(let v=0;v<o;v++){let y=v+c*g,b=v+c*(g+1),S=v+1+c*(g+1),M=v+1+c*g;p.push(y,b,M),p.push(b,S,M)}this.setIndex(p),this.setAttribute("position",new Ot(m,3)),this.setAttribute("normal",new Ot(x,3)),this.setAttribute("uv",new Ot(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}};var bi=class n extends ue{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new L,d=new L,p=[],m=[],x=[],f=[];for(let g=0;g<=i;g++){let v=[],y=g/i,b=a+y*o,S=t*Math.cos(b),M=Math.sqrt(t*t-S*S),_=0;g===0&&a===0?_=.5/e:g===i&&l===Math.PI&&(_=-.5/e);for(let w=0;w<=e;w++){let R=w/e,A=s+R*r;u.x=-M*Math.cos(A),u.y=S,u.z=M*Math.sin(A),m.push(u.x,u.y,u.z),d.copy(u).normalize(),x.push(d.x,d.y,d.z),f.push(R+_,1-y),v.push(c++)}h.push(v)}for(let g=0;g<i;g++)for(let v=0;v<e;v++){let y=h[g][v+1],b=h[g][v],S=h[g+1][v],M=h[g+1][v+1];(g!==0||a>0)&&p.push(y,b,M),(g!==i-1||l<Math.PI)&&p.push(b,S,M)}this.setIndex(p),this.setAttribute("position",new Ot(m,3)),this.setAttribute("normal",new Ot(x,3)),this.setAttribute("uv",new Ot(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var en=class n extends ue{constructor(t=1,e=.4,i=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},i=Math.floor(i),s=Math.floor(s);let l=[],c=[],h=[],u=[],d=new L,p=new L,m=new L;for(let x=0;x<=i;x++){let f=a+x/i*o;for(let g=0;g<=s;g++){let v=g/s*r;p.x=(t+e*Math.cos(f))*Math.cos(v),p.y=(t+e*Math.cos(f))*Math.sin(v),p.z=e*Math.sin(f),c.push(p.x,p.y,p.z),d.x=t*Math.cos(v),d.y=t*Math.sin(v),m.subVectors(p,d).normalize(),h.push(m.x,m.y,m.z),u.push(g/s),u.push(x/i)}}for(let x=1;x<=i;x++)for(let f=1;f<=s;f++){let g=(s+1)*x+f-1,v=(s+1)*(x-1)+f-1,y=(s+1)*(x-1)+f,b=(s+1)*x+f;l.push(g,v,b),l.push(v,y,b)}this.setIndex(l),this.setAttribute("position",new Ot(c,3)),this.setAttribute("normal",new Ot(h,3)),this.setAttribute("uv",new Ot(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function Os(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];if(qf(s))s.isRenderTargetTexture?(Gt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone();else if(Array.isArray(s))if(qf(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][i]=r}else t[e][i]=s.slice();else t[e][i]=s}}return t}function di(n){let t={};for(let e=0;e<n.length;e++){let i=Os(n[e]);for(let s in i)t[s]=i[s]}return t}function qf(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function wg(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function jd(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:le.workingColorSpace}var Hp={clone:Os,merge:di},Eg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Tg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Mi=class extends Oi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Eg,this.fragmentShader=Tg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Os(t.uniforms),this.uniformsGroups=wg(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let s=t.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=e[s.value]||null;break;case"c":this.uniforms[i].value=new Ft().setHex(s.value);break;case"v2":this.uniforms[i].value=new st().fromArray(s.value);break;case"v3":this.uniforms[i].value=new L().fromArray(s.value);break;case"v4":this.uniforms[i].value=new Se().fromArray(s.value);break;case"m3":this.uniforms[i].value=new Yt().fromArray(s.value);break;case"m4":this.uniforms[i].value=new ce().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},zl=class extends Mi{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var xi=class extends Oi{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ft(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ft(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ja,this.normalScale=new st(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ji,this.combine=ic,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},kl=class extends Oi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=bp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Hl=class extends Oi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},Pi=class extends Oi{constructor(t){super(),this.isMeshMatcapMaterial=!0,this.defines={MATCAP:""},this.type="MeshMatcapMaterial",this.color=new Ft(16777215),this.matcap=null,this.map=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ja,this.normalScale=new st(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={MATCAP:""},this.color.copy(t.color),this.matcap=t.matcap,this.map=t.map,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.alphaMap=t.alphaMap,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.flatShading=t.flatShading,this.fog=t.fog,this}};function or(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function cl(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var os=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];i:{t:{let a;e:{n:if(!(t<s)){for(let o=i+2;;){if(s===void 0){if(t<r)break n;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=e[++i],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=e[--i-1],t>=r)break t}a=i,i=0;break e}break i}for(;i<a;){let o=i+a>>>1;t<e[o]?a=o:i=o+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=i[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Gl=class extends os{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ud,endingEnd:ud}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case fd:r=t,o=2*e-i;break;case pd:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case fd:a=t,l=2*i-e;break;case pd:a=1,l=i+s[1]-s[0];break;default:a=t-1,l=e}let c=(i-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,p=this._weightNext,m=(i-e)/(s-e),x=m*m,f=x*m,g=-d*f+2*d*x-d*m,v=(1+d)*f+(-1.5-2*d)*x+(-.5+d)*m+1,y=(-1-p)*f+(1.5+p)*x+.5*m,b=p*f-p*x;for(let S=0;S!==o;++S)r[S]=g*a[h+S]+v*a[c+S]+y*a[l+S]+b*a[u+S];return r}},Vl=class extends os{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(i-e)/(s-e),u=1-h;for(let d=0;d!==o;++d)r[d]=a[c+d]*u+a[l+d]*h;return r}},Wl=class extends os{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},ql=class extends os{interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,u=this.outTangents;if(!h||!u){let m=(i-e)/(s-e),x=1-m;for(let f=0;f!==o;++f)r[f]=a[c+f]*x+a[l+f]*m;return r}let d=o*2,p=t-1;for(let m=0;m!==o;++m){let x=a[c+m],f=a[l+m],g=p*d+m*2,v=u[g],y=u[g+1],b=t*d+m*2,S=h[b],M=h[b+1],_=Cg(i,e,v,S,s);r[m]=Gp(_,x,y,M,f)}return r}};function Gp(n,t,e,i,s){let r=1-n;return r*r*r*t+3*r*r*n*e+3*r*n*n*i+n*n*n*s}function Ag(n,t,e,i,s){let r=1-n;return 3*r*r*(e-t)+6*r*n*(i-e)+3*n*n*(s-i)}function Cg(n,t,e,i,s){let r=(n-t)/(s-t);for(let a=0;a<8;a++){let o=Gp(r,t,e,i,s)-n;if(Math.abs(o)<1e-10)break;let l=Ag(r,t,e,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var Li=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=or(e,this.TimeBufferType),this.values=or(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:or(t.times,Array),values:or(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s),cl(t.settings)&&(i.settings={inTangents:or(t.settings.inTangents,Array),outTangents:or(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Wl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Vl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Gl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new ql(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case ha:e=this.InterpolantFactoryMethodDiscrete;break;case Sl:e=this.InterpolantFactoryMethodLinear;break;case fl:e=this.InterpolantFactoryMethodSmooth;break;case dd:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Gt("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ha;case this.InterpolantFactoryMethodLinear:return Sl;case this.InterpolantFactoryMethodSmooth:return fl;case this.InterpolantFactoryMethodBezier:return dd}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t;cl(this.settings)&&(Xf(this.settings.inTangents,t),Xf(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t;cl(this.settings)&&(Yf(this.settings.inTangents,t),Yf(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<t;)++r;for(;a!==-1&&i[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Ht("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(Ht("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){Ht("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){Ht("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&I0(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Ht("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===fl,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let u=o*i,d=u-i,p=u+i;for(let m=0;m!==i;++m){let x=e[u+m];if(x!==e[d+m]||x!==e[p+m]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let u=o*i,d=a*i;for(let p=0;p!==i;++p)e[d+p]=e[u+p]}++a}}if(r>0){t[a]=t[r];for(let o=r*i,l=a*i,c=0;c!==i;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,cl(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Xf(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]+=t}function Yf(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]*=t}Li.prototype.ValueTypeName="";Li.prototype.TimeBufferType=Float32Array;Li.prototype.ValueBufferType=Float32Array;Li.prototype.DefaultInterpolation=Sl;var ls=class extends Li{constructor(t,e,i){super(t,e,i)}};ls.prototype.ValueTypeName="bool";ls.prototype.ValueBufferType=Array;ls.prototype.DefaultInterpolation=ha;ls.prototype.InterpolantFactoryMethodLinear=void 0;ls.prototype.InterpolantFactoryMethodSmooth=void 0;var Xl=class extends Li{constructor(t,e,i,s){super(t,e,i,s)}};Xl.prototype.ValueTypeName="color";var Yl=class extends Li{constructor(t,e,i,s){super(t,e,i,s)}};Yl.prototype.ValueTypeName="number";var $l=class extends os{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-e)/(s-e),c=t*o;for(let h=c+o;c!==h;c+=4)Ci.slerpFlat(r,0,a,c-o,a,c,l);return r}},La=class extends Li{constructor(t,e,i,s){super(t,e,i,s)}InterpolantFactoryMethodLinear(t){return new $l(this.times,this.values,this.getValueSize(),t)}};La.prototype.ValueTypeName="quaternion";La.prototype.InterpolantFactoryMethodSmooth=void 0;var cs=class extends Li{constructor(t,e,i){super(t,e,i)}};cs.prototype.ValueTypeName="string";cs.prototype.ValueBufferType=Array;cs.prototype.DefaultInterpolation=ha;cs.prototype.InterpolantFactoryMethodLinear=void 0;cs.prototype.InterpolantFactoryMethodSmooth=void 0;var jl=class extends Li{constructor(t,e,i,s){super(t,e,i,s)}};jl.prototype.ValueTypeName="vector";var Zl=class{constructor(t,e,i){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let p=c[u],m=c[u+1];if(p.global&&(p.lastIndex=0),p.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Vp=new Zl,Jl=class{constructor(t){this.manager=t!==void 0?t:Vp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Jl.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ua=class extends ze{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Ft(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Da=class extends Ua{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ze.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ft(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},hd=new ce,$f=new L,jf=new L,Kl=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new st(512,512),this.mapType=Si,this.map=null,this.mapPass=null,this.matrix=new ce,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new rs,this._frameExtents=new st(1,1),this._viewportCount=1,this._viewports=[new Se(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;$f.setFromMatrixPosition(t.matrixWorld),e.position.copy($f),jf.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(jf),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,i,s){hd.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),i.setFromProjectionMatrix(hd,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===ur||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(hd)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},hl=new L,dl=new Ci,pn=new L,Na=class extends ze{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ce,this.projectionMatrix=new ce,this.projectionMatrixInverse=new ce,this.coordinateSystem=Bi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(hl,dl,pn),pn.x===1&&pn.y===1&&pn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(hl,dl,pn.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){let s=super.updateWorldMatrix(t,e,i);return this.matrixWorld.decompose(hl,dl,pn),pn.x===1&&pn.y===1&&pn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(hl,dl,pn.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},ss=new L,Zf=new st,Jf=new st,ni=class extends Na{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=wl*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Fh*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return wl*2*Math.atan(Math.tan(Fh*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){ss.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ss.x,ss.y).multiplyScalar(-t/ss.z),ss.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(ss.x,ss.y).multiplyScalar(-t/ss.z)}getViewSize(t,e){return this.getViewBounds(t,Zf,Jf),e.subVectors(Jf,Zf)}setViewOffset(t,e,i,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Fh*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Fa=class extends Na{constructor(t=-1,e=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,a=i+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},yd=class extends Kl{constructor(){super(new Fa(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ba=class extends Ua{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ze.DEFAULT_UP),this.updateMatrix(),this.target=new ze,this.shadow=new yd}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Oa=class extends ue{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var lr=-90,cr=1,Er=class extends ze{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new ni(lr,cr,t,e);s.layers=this.layers,this.add(s);let r=new ni(lr,cr,t,e);r.layers=this.layers,this.add(r);let a=new ni(lr,cr,t,e);a.layers=this.layers,this.add(a);let o=new ni(lr,cr,t,e);o.layers=this.layers,this.add(o);let l=new ni(lr,cr,t,e);l.layers=this.layers,this.add(l);let c=new ni(lr,cr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===Bi)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===ur)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let x=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let f=!1;t.isWebGLRenderer===!0?f=t.state.buffers.depth.getReversed():f=t.reversedDepthBuffer,t.setRenderTarget(i,0,s),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,1,s),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,2,s),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,3,s),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(i,4,s),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),i.texture.mipmapsAutoUpdate=x,t.setRenderTarget(i,5,s),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,d,p),t.xr.enabled=m,i.texture.needsPMREMUpdate=!0}},Ql=class extends ni{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Zd="\\[\\]\\.:\\/",Rg=new RegExp("["+Zd+"]","g"),Jd="[^"+Zd+"]",Ig="[^"+Zd.replace("\\.","")+"]",Pg=/((?:WC+[\/:])*)/.source.replace("WC",Jd),Lg=/(WCOD+)?/.source.replace("WCOD",Ig),Ug=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Jd),Dg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Jd),Ng=new RegExp("^"+Pg+Lg+Ug+Dg+"$"),Fg=["material","materials","bones","map"],ul=["__proto__","constructor","prototype"],bd=class{constructor(t,e,i){let s=i||Ie.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},Ie=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Rg,"")}static parseTrackName(t){let e=Ng.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);Fg.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=i(o.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Gt("PropertyBinding: No target node found for track: "+this.path+".");return}if(ul.includes(i)||ul.includes(e.objectIndex)||ul.includes(s)||ul.includes(r)){Ht("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){Ht("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Ht("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Ht("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Ht("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Ht("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){Ht("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){Ht("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;Ht("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Ht("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Ht("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){Ht("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ie.Composite=bd;Ie.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ie.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ie.prototype.GetterByBindingType=[Ie.prototype._getValue_direct,Ie.prototype._getValue_array,Ie.prototype._getValue_arrayElement,Ie.prototype._getValue_toArray];Ie.prototype.SetterByBindingTypeAndVersioning=[[Ie.prototype._setValue_direct,Ie.prototype._setValue_direct_setNeedsUpdate,Ie.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ie.prototype._setValue_array,Ie.prototype._setValue_array_setNeedsUpdate,Ie.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ie.prototype._setValue_arrayElement,Ie.prototype._setValue_arrayElement_setNeedsUpdate,Ie.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ie.prototype._setValue_fromArray,Ie.prototype._setValue_fromArray_setNeedsUpdate,Ie.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Gb=new Float32Array(1);var nu=class nu{constructor(t,e,i,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=i,r[3]=s,this}};nu.prototype.isMatrix2=!0;var Md=nu;function Kd(n,t,e,i){let s=Bg(i);switch(e){case Hd:return n*t;case oc:return n*t/s.components*s.byteLength;case lc:return n*t/s.components*s.byteLength;case us:return n*t*2/s.components*s.byteLength;case cc:return n*t*2/s.components*s.byteLength;case Gd:return n*t*3/s.components*s.byteLength;case rn:return n*t*4/s.components*s.byteLength;case hc:return n*t*4/s.components*s.byteLength;case Va:case Wa:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case qa:case Xa:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case uc:case pc:return Math.max(n,16)*Math.max(t,8)/4;case dc:case fc:return Math.max(n,8)*Math.max(t,8)/2;case mc:case gc:case _c:case vc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case xc:case Ya:case yc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case bc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Mc:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case Sc:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case wc:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case Ec:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case Tc:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case Ac:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case Cc:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case Rc:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case Ic:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case Pc:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case Lc:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case Uc:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case Dc:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case Nc:case Fc:case Bc:return Math.ceil(n/4)*Math.ceil(t/4)*16;case Oc:case zc:return Math.ceil(n/4)*Math.ceil(t/4)*8;case $a:case kc:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Bg(n){switch(n){case Si:case Bd:return{byteLength:1,components:1};case Cr:case Od:case sn:return{byteLength:2,components:1};case rc:case ac:return{byteLength:2,components:4};case nn:case sc:case _i:return{byteLength:4,components:1};case zd:case kd:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Gt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function dm(){let n=null,t=!1,e=null,i=null;function s(r,a){i=n.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&n!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function Vg(n){let t=new WeakMap;function e(l,c){let h=l.array,u=l.usage,d=h.byteLength,p=n.createBuffer();n.bindBuffer(c,p),n.bufferData(c,h,u),l.onUploadCallback();let m;if(h instanceof Float32Array)m=n.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)m=n.HALF_FLOAT;else if(h instanceof Uint16Array)m=n.UNSIGNED_SHORT;else if(h instanceof Int16Array)m=n.SHORT;else if(h instanceof Uint32Array)m=n.UNSIGNED_INT;else if(h instanceof Int32Array)m=n.INT;else if(h instanceof Int8Array)m=n.BYTE;else if(h instanceof Uint8Array)m=n.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)m=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:p,type:m,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:d}}function i(l,c,h){let u=c.array,d=c.updateRanges;if(n.bindBuffer(h,l),d.length===0)n.bufferSubData(h,0,u);else{d.sort(s);let p=0;for(let m=1;m<d.length;m++){let x=d[p],f=d[m];f.start<=x.start+x.count+1?x.count=Math.max(x.count,f.start+f.count-x.start):(++p,d[p]=f)}d.length=p+1;for(let m=0,x=d.length;m<x;m++){let f=d[m];n.bufferSubData(h,f.start*u.BYTES_PER_ELEMENT,u,f.start,f.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(n.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let u=t.get(l);(!u||u.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}var Wg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,qg=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,Xg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Yg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,$g=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,jg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Zg=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,Jg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Kg=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,Qg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,tx=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,ex=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,ix=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,nx=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,sx=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,rx=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,ax=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,ox=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,lx=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,cx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,hx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,dx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,ux=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,fx=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,px=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,mx=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,gx=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,xx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,_x=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,vx="gl_FragColor = linearToOutputTexel( gl_FragColor );",yx=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,bx=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,Mx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Sx=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,wx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Ex=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Tx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Ax=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Cx=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Rx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Ix=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Px=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Lx=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Ux=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Dx=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,Nx=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,Fx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Bx=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Ox=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,zx=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,kx=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,Hx=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,Gx=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Vx=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Wx=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,qx=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,Xx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Yx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,$x=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,jx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Zx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Jx=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Kx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,Qx=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,t_=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,e_=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,i_=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,n_=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,s_=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,r_=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,a_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,o_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,l_=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,c_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,h_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,d_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,u_=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,f_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,p_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,m_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,g_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,x_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,__=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,v_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,y_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,b_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,M_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,S_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,w_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,E_=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,T_=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,A_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,C_=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,R_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,I_=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,P_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,L_=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,U_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,D_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,N_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,F_=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,B_=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,O_=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,z_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,k_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,H_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,G_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,V_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,W_=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,q_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,X_=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Y_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,$_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,j_=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,Z_=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,J_=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,K_=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,Q_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,tv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ev=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,iv=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,nv=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,sv=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,rv=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,av=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,ov=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,lv=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,cv=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,hv=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,dv=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,uv=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,fv=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,pv=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,mv=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,gv=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,xv=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,_v=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,vv=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,yv=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,bv=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Mv=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Jt={alphahash_fragment:Wg,alphahash_pars_fragment:qg,alphamap_fragment:Xg,alphamap_pars_fragment:Yg,alphatest_fragment:$g,alphatest_pars_fragment:jg,aomap_fragment:Zg,aomap_pars_fragment:Jg,batching_pars_vertex:Kg,batching_vertex:Qg,begin_vertex:tx,beginnormal_vertex:ex,bsdfs:ix,iridescence_fragment:nx,bumpmap_pars_fragment:sx,clipping_planes_fragment:rx,clipping_planes_pars_fragment:ax,clipping_planes_pars_vertex:ox,clipping_planes_vertex:lx,color_fragment:cx,color_pars_fragment:hx,color_pars_vertex:dx,color_vertex:ux,common:fx,defaultnormal_vertex:px,displacementmap_pars_vertex:mx,displacementmap_vertex:gx,emissivemap_fragment:xx,emissivemap_pars_fragment:_x,colorspace_fragment:vx,colorspace_pars_fragment:yx,envmap_fragment:bx,envmap_common_pars_fragment:Mx,envmap_pars_fragment:Sx,envmap_pars_vertex:wx,envmap_physical_pars_fragment:Nx,envmap_vertex:Ex,fog_vertex:Tx,fog_pars_vertex:Ax,fog_fragment:Cx,fog_pars_fragment:Rx,gradientmap_pars_fragment:Ix,lightmap_pars_fragment:Px,lights_lambert_fragment:Lx,lights_lambert_pars_fragment:Ux,lights_pars_begin:Dx,lights_toon_fragment:Fx,lights_toon_pars_fragment:Bx,lights_phong_fragment:Ox,lights_phong_pars_fragment:zx,lights_physical_fragment:kx,lights_physical_pars_fragment:Hx,lights_fragment_begin:Gx,lights_fragment_maps:Vx,lights_fragment_end:Wx,lightprobes_pars_fragment:qx,logdepthbuf_fragment:Xx,logdepthbuf_pars_fragment:Yx,logdepthbuf_pars_vertex:$x,logdepthbuf_vertex:jx,map_fragment:Zx,map_pars_fragment:Jx,map_particle_fragment:Kx,map_particle_pars_fragment:Qx,metalnessmap_fragment:t_,metalnessmap_pars_fragment:e_,morphinstance_vertex:i_,morphcolor_vertex:n_,morphnormal_vertex:s_,morphtarget_pars_vertex:r_,morphtarget_vertex:a_,normal_fragment_begin:o_,normal_fragment_maps:l_,normal_pars_fragment:c_,normal_pars_vertex:h_,normal_vertex:d_,normalmap_pars_fragment:u_,clearcoat_normal_fragment_begin:f_,clearcoat_normal_fragment_maps:p_,clearcoat_pars_fragment:m_,iridescence_pars_fragment:g_,opaque_fragment:x_,packing:__,premultiplied_alpha_fragment:v_,project_vertex:y_,dithering_fragment:b_,dithering_pars_fragment:M_,roughnessmap_fragment:S_,roughnessmap_pars_fragment:w_,shadowmap_pars_fragment:E_,shadowmap_pars_vertex:T_,shadowmap_vertex:A_,shadowmask_pars_fragment:C_,skinbase_vertex:R_,skinning_pars_vertex:I_,skinning_vertex:P_,skinnormal_vertex:L_,specularmap_fragment:U_,specularmap_pars_fragment:D_,tonemapping_fragment:N_,tonemapping_pars_fragment:F_,transmission_fragment:B_,transmission_pars_fragment:O_,uv_pars_fragment:z_,uv_pars_vertex:k_,uv_vertex:H_,worldpos_vertex:G_,background_vert:V_,background_frag:W_,backgroundCube_vert:q_,backgroundCube_frag:X_,cube_vert:Y_,cube_frag:$_,depth_vert:j_,depth_frag:Z_,distance_vert:J_,distance_frag:K_,equirect_vert:Q_,equirect_frag:tv,linedashed_vert:ev,linedashed_frag:iv,meshbasic_vert:nv,meshbasic_frag:sv,meshlambert_vert:rv,meshlambert_frag:av,meshmatcap_vert:ov,meshmatcap_frag:lv,meshnormal_vert:cv,meshnormal_frag:hv,meshphong_vert:dv,meshphong_frag:uv,meshphysical_vert:fv,meshphysical_frag:pv,meshtoon_vert:mv,meshtoon_frag:gv,points_vert:xv,points_frag:_v,shadow_vert:vv,shadow_frag:yv,sprite_vert:bv,sprite_frag:Mv},Qa=class extends Ri{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new ya(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new hi(5,5,5),r=new Mi({name:"CubemapFromEquirect",uniforms:Os(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:ri,blending:Ds});r.uniforms.tEquirect.value=e;let a=new Bt(s,r),o=e.minFilter;return e.minFilter===Fs&&(e.minFilter=mi),new Er(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,s);t.setRenderTarget(r)}},qc=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Er(1,10,null),this._boxMesh=new Bt(new hi(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let i;return t.mapping===jn||t.mapping===ds?(this._cubemapMaterial===null&&(this._cubemapMaterial=qp(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Wp(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=t,this.render(e,0,i),e}render(t,e,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=qp(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Wp(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Xc(n,t,e){return new Qa(n,{minFilter:Fs,generateMipmaps:t,type:sn,colorSpace:da,depthBuffer:e})}function Pr(n,t,e){return new Mi({name:n,uniforms:t,vertexShader:Jt.cube_vert,fragmentShader:e,side:ri,blending:Ds,depthTest:!1,depthWrite:!1})}function Wp(n){return Pr(n+"EquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function qp(n){return Pr(n+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Sv=256,Xp=256,wv=512,au=class{constructor(t){this._cubeMapGenerator=new qc(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,i=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(Hc(6/r),16),Sv),o=Math.min(2*a,Xp),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);i!==null&&i.width!==a&&(i.dispose(),i=null),i===null&&(i=Xc(a,!1,!1),i.texture.minFilter=mi);let u=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=Ev());let d=this._blurMaterial.uniforms;return d.envMap.value=u.texture,d.falloff.value=-.5/(h*h),d.level.value=Math.log2(u.width/o),d.sourceSize.value=o,d.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===jn||t.mapping===ds?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(Hc(s),Xp),wv);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Xc(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function Ev(){return Pr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var yt={common:{diffuse:{value:new Ft(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Yt},alphaMap:{value:null},alphaMapTransform:{value:new Yt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Yt}},envmap:{envMap:{value:null},envMapRotation:{value:new Yt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Yt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Yt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Yt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Yt},normalScale:{value:new st(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Yt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Yt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Yt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Yt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ft(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Ft(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Yt},alphaTest:{value:0},uvTransform:{value:new Yt}},sprite:{diffuse:{value:new Ft(16777215)},opacity:{value:1},center:{value:new st(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Yt},alphaMap:{value:null},alphaMapTransform:{value:new Yt},alphaTest:{value:0}}},Tn={basic:{uniforms:di([yt.common,yt.specularmap,yt.envmap,yt.aomap,yt.lightmap,yt.fog]),vertexShader:Jt.meshbasic_vert,fragmentShader:Jt.meshbasic_frag},lambert:{uniforms:di([yt.common,yt.specularmap,yt.envmap,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.fog,yt.lights,{emissive:{value:new Ft(0)},envMapIntensity:{value:1}}]),vertexShader:Jt.meshlambert_vert,fragmentShader:Jt.meshlambert_frag},phong:{uniforms:di([yt.common,yt.specularmap,yt.envmap,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.fog,yt.lights,{emissive:{value:new Ft(0)},specular:{value:new Ft(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Jt.meshphong_vert,fragmentShader:Jt.meshphong_frag},standard:{uniforms:di([yt.common,yt.envmap,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.roughnessmap,yt.metalnessmap,yt.fog,yt.lights,{emissive:{value:new Ft(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Jt.meshphysical_vert,fragmentShader:Jt.meshphysical_frag},toon:{uniforms:di([yt.common,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.gradientmap,yt.fog,yt.lights,{emissive:{value:new Ft(0)}}]),vertexShader:Jt.meshtoon_vert,fragmentShader:Jt.meshtoon_frag},matcap:{uniforms:di([yt.common,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.fog,{matcap:{value:null}}]),vertexShader:Jt.meshmatcap_vert,fragmentShader:Jt.meshmatcap_frag},points:{uniforms:di([yt.points,yt.fog]),vertexShader:Jt.points_vert,fragmentShader:Jt.points_frag},dashed:{uniforms:di([yt.common,yt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Jt.linedashed_vert,fragmentShader:Jt.linedashed_frag},depth:{uniforms:di([yt.common,yt.displacementmap]),vertexShader:Jt.depth_vert,fragmentShader:Jt.depth_frag},normal:{uniforms:di([yt.common,yt.bumpmap,yt.normalmap,yt.displacementmap,{opacity:{value:1}}]),vertexShader:Jt.meshnormal_vert,fragmentShader:Jt.meshnormal_frag},sprite:{uniforms:di([yt.sprite,yt.fog]),vertexShader:Jt.sprite_vert,fragmentShader:Jt.sprite_frag},background:{uniforms:{uvTransform:{value:new Yt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Jt.background_vert,fragmentShader:Jt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Yt}},vertexShader:Jt.backgroundCube_vert,fragmentShader:Jt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Jt.cube_vert,fragmentShader:Jt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Jt.equirect_vert,fragmentShader:Jt.equirect_frag},distance:{uniforms:di([yt.common,yt.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Jt.distance_vert,fragmentShader:Jt.distance_frag},shadow:{uniforms:di([yt.lights,yt.fog,{color:{value:new Ft(0)},opacity:{value:1}}]),vertexShader:Jt.shadow_vert,fragmentShader:Jt.shadow_frag}};Tn.physical={uniforms:di([Tn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Yt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Yt},clearcoatNormalScale:{value:new st(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Yt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Yt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Yt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Yt},sheen:{value:0},sheenColor:{value:new Ft(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Yt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Yt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Yt},transmissionSamplerSize:{value:new st},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Yt},attenuationDistance:{value:0},attenuationColor:{value:new Ft(0)},specularColor:{value:new Ft(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Yt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Yt},anisotropyVector:{value:new st},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Yt}}]),vertexShader:Jt.meshphysical_vert,fragmentShader:Jt.meshphysical_frag};var Vc={r:0,b:0,g:0},Tv=new ce,um=new Yt;um.set(-1,0,0,0,1,0,0,0,1);function Av(n,t,e,i,s,r){let a=new Ft(0),o=s===!0?0:1,l,c,h=null,u=0,d=null,p=new WeakMap,m=null;function x(S){let M=S.isScene===!0?S.background:null;if(M&&M.isTexture){let _=M.mapping;(_===jn||_===ds||_===Ha||_===Ga)&&S.backgroundBlurriness>0&&M.isPMREMTexture===!1?M=f(S):M=t.get(M)}return M}function f(S){let M=S.background,_=p.get(S);_===void 0&&(_={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){_.texture.removeEventListener("dispose",_.onTextureDispose),_.texture=null,_.renderTarget.dispose(),_.renderTarget=null}},p.set(S,_));let w=S.backgroundBlurriness;if(_.texture!==M||_.version!==M.pmremVersion||_.blurriness!==w){let R=M.image;if(!(R&&(M.isCubeTexture===!0?R.length===6&&R.includes(void 0)===!1:R.height>0)))return null;m===null&&(m=new au(n)),_.renderTarget=m.fromTexture(M,w,_.renderTarget),_.texture!==M&&(_.texture!==null&&_.texture.removeEventListener("dispose",_.onTextureDispose),M.addEventListener("dispose",_.onTextureDispose),_.texture=M),_.version=M.pmremVersion,_.blurriness=w}return _.renderTarget.texture}function g(S){let M=!1,_=x(S);_===null?y(a,o):_&&_.isColor&&(y(_,1),M=!0);let w=n.xr.getEnvironmentBlendMode();w==="additive"?e.buffers.color.setClear(0,0,0,1,r):w==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(n.autoClear||M)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function v(S,M){let _=x(M);_&&_.isCubeTexture?(c===void 0&&(c=new Bt(new hi(1,1,1),new Mi({name:"BackgroundCubeMaterial",uniforms:Os(Tn.backgroundCube.uniforms),vertexShader:Tn.backgroundCube.vertexShader,fragmentShader:Tn.backgroundCube.fragmentShader,side:ri,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(w,R,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=_,c.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Tv.makeRotationFromEuler(M.backgroundRotation)).transpose(),_.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(um),c.material.toneMapped=le.getTransfer(_.colorSpace)!==ge,(h!==_||u!==_.version||d!==n.toneMapping)&&(c.material.needsUpdate=!0,h=_,u=_.version,d=n.toneMapping),c.layers.enableAll(),S.unshift(c,c.geometry,c.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new Bt(new si(2,2),new Mi({name:"BackgroundMaterial",uniforms:Os(Tn.background.uniforms),vertexShader:Tn.background.vertexShader,fragmentShader:Tn.background.fragmentShader,side:hs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=le.getTransfer(_.colorSpace)!==ge,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(h!==_||u!==_.version||d!==n.toneMapping)&&(l.material.needsUpdate=!0,h=_,u=_.version,d=n.toneMapping),l.layers.enableAll(),S.unshift(l,l.geometry,l.material,0,0,null))}function y(S,M){S.getRGB(Vc,jd(n)),e.buffers.color.setClear(Vc.r,Vc.g,Vc.b,M,r)}function b(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),p=new WeakMap,m!==null&&(m.dispose(),m=null)}return{getClearColor:function(){return a},setClearColor:function(S,M=1){a.set(S),o=M,y(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(S){o=S,y(a,o)},render:g,addToRenderList:v,dispose:b}}function Cv(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=d(null),r=s,a=!1;function o(P,O,N,z,q){let U=!1,D=u(P,z,N,O);r!==D&&(r=D,c(r.object)),U=p(P,z,N,q),U&&m(P,z,N,q),q!==null&&t.update(q,n.ELEMENT_ARRAY_BUFFER),(U||a)&&(a=!1,b(P,O,N,z),q!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(q).buffer))}function l(){return n.createVertexArray()}function c(P){return n.bindVertexArray(P)}function h(P){return n.deleteVertexArray(P)}function u(P,O,N,z){let q=z.wireframe===!0,U=i[O.id];U===void 0&&(U={},i[O.id]=U);let D=P.isInstancedMesh===!0?P.id:0,k=U[D];k===void 0&&(k={},U[D]=k);let H=k[N.id];H===void 0&&(H={},k[N.id]=H);let X=H[q];return X===void 0&&(X=d(l()),H[q]=X),X}function d(P){let O=[],N=[],z=[];for(let q=0;q<e;q++)O[q]=0,N[q]=0,z[q]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:O,enabledAttributes:N,attributeDivisors:z,object:P,attributes:{},index:null}}function p(P,O,N,z){let q=r.attributes,U=O.attributes,D=0,k=N.getAttributes();for(let H in k)if(k[H].location>=0){let tt=q[H],bt=U[H];if(bt===void 0&&(H==="instanceMatrix"&&P.instanceMatrix&&(bt=P.instanceMatrix),H==="instanceColor"&&P.instanceColor&&(bt=P.instanceColor)),tt===void 0||tt.attribute!==bt||bt&&tt.data!==bt.data)return!0;D++}return r.attributesNum!==D||r.index!==z}function m(P,O,N,z){let q={},U=O.attributes,D=0,k=N.getAttributes();for(let H in k)if(k[H].location>=0){let tt=U[H];tt===void 0&&(H==="instanceMatrix"&&P.instanceMatrix&&(tt=P.instanceMatrix),H==="instanceColor"&&P.instanceColor&&(tt=P.instanceColor));let bt={};bt.attribute=tt,tt&&tt.data&&(bt.data=tt.data),q[H]=bt,D++}r.attributes=q,r.attributesNum=D,r.index=z}function x(){let P=r.newAttributes;for(let O=0,N=P.length;O<N;O++)P[O]=0}function f(P){g(P,0)}function g(P,O){let N=r.newAttributes,z=r.enabledAttributes,q=r.attributeDivisors;N[P]=1,z[P]===0&&(n.enableVertexAttribArray(P),z[P]=1),q[P]!==O&&(n.vertexAttribDivisor(P,O),q[P]=O)}function v(){let P=r.newAttributes,O=r.enabledAttributes;for(let N=0,z=O.length;N<z;N++)O[N]!==P[N]&&(n.disableVertexAttribArray(N),O[N]=0)}function y(P,O,N,z,q,U,D){D===!0?n.vertexAttribIPointer(P,O,N,q,U):n.vertexAttribPointer(P,O,N,z,q,U)}function b(P,O,N,z){x();let q=z.attributes,U=N.getAttributes(),D=O.defaultAttributeValues;for(let k in U){let H=U[k];if(H.location>=0){let X=q[k];if(X===void 0&&(k==="instanceMatrix"&&P.instanceMatrix&&(X=P.instanceMatrix),k==="instanceColor"&&P.instanceColor&&(X=P.instanceColor)),X!==void 0){let tt=X.normalized,bt=X.itemSize,Lt=t.get(X);if(Lt===void 0)continue;let $=Lt.buffer,gt=Lt.type,Et=Lt.bytesPerElement,Dt=gt===n.INT||gt===n.UNSIGNED_INT||X.gpuType===sc;if(X.isInterleavedBufferAttribute){let xt=X.data,Nt=xt.isInterleavedBuffer===!0?xt.stride:xt.itemSize,Ce=X.offset;if(xt.isInstancedInterleavedBuffer||xt.isInstancedBufferAttribute){for(let zt=0;zt<H.locationSize;zt++)g(H.location+zt,xt.meshPerAttribute);P.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=xt.meshPerAttribute*xt.count)}else for(let zt=0;zt<H.locationSize;zt++)f(H.location+zt);n.bindBuffer(n.ARRAY_BUFFER,$);for(let zt=0;zt<H.locationSize;zt++)y(H.location+zt,bt/H.locationSize,gt,tt,Nt*Et,(Ce+bt/H.locationSize*zt)*Et,Dt)}else{if(X.isInstancedBufferAttribute){for(let xt=0;xt<H.locationSize;xt++)g(H.location+xt,X.meshPerAttribute);P.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=X.meshPerAttribute*X.count)}else for(let xt=0;xt<H.locationSize;xt++)f(H.location+xt);n.bindBuffer(n.ARRAY_BUFFER,$);for(let xt=0;xt<H.locationSize;xt++)y(H.location+xt,bt/H.locationSize,gt,tt,bt*Et,bt/H.locationSize*xt*Et,Dt)}}else if(D!==void 0){let tt=D[k];if(tt!==void 0)switch(tt.length){case 2:n.vertexAttrib2fv(H.location,tt);break;case 3:n.vertexAttrib3fv(H.location,tt);break;case 4:n.vertexAttrib4fv(H.location,tt);break;default:n.vertexAttrib1fv(H.location,tt)}}}}v()}function S(){R();for(let P in i){let O=i[P];for(let N in O){let z=O[N];for(let q in z){let U=z[q];for(let D in U)h(U[D].object),delete U[D];delete z[q]}}delete i[P]}}function M(P){if(i[P.id]===void 0)return;let O=i[P.id];for(let N in O){let z=O[N];for(let q in z){let U=z[q];for(let D in U)h(U[D].object),delete U[D];delete z[q]}}delete i[P.id]}function _(P){for(let O in i){let N=i[O];for(let z in N){let q=N[z];if(q[P.id]===void 0)continue;let U=q[P.id];for(let D in U)h(U[D].object),delete U[D];delete q[P.id]}}}function w(P){for(let O in i){let N=i[O],z=P.isInstancedMesh===!0?P.id:0,q=N[z];if(q!==void 0){for(let U in q){let D=q[U];for(let k in D)h(D[k].object),delete D[k];delete q[U]}delete N[z],Object.keys(N).length===0&&delete i[O]}}}function R(){A(),a=!0,r!==s&&(r=s,c(r.object))}function A(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:R,resetDefaultState:A,dispose:S,releaseStatesOfGeometry:M,releaseStatesOfObject:w,releaseStatesOfProgram:_,initAttributes:x,enableAttribute:f,disableUnusedAttributes:v}}function Rv(n,t,e){let i;function s(l){i=l}function r(l,c){n.drawArrays(i,l,c),e.update(c,i,1)}function a(l,c,h){h!==0&&(n.drawArraysInstanced(i,l,c,h),e.update(c,i,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let d=0;for(let p=0;p<h;p++)d+=c[p];e.update(d,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Iv(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let _=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(_){return!(_!==rn&&i.convert(_)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(_){let w=_===sn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(_!==Si&&_!==_i&&!w&&i.convert(_)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(_){if(_==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(Gt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&Gt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&Gt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let p=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),m=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),f=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),g=n.getParameter(n.MAX_VERTEX_ATTRIBS),v=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),y=n.getParameter(n.MAX_VARYING_VECTORS),b=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),S=n.getParameter(n.MAX_SAMPLES),M=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:p,maxVertexTextures:m,maxTextureSize:x,maxCubemapSize:f,maxAttributes:g,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:b,maxSamples:S,samples:M}}function Pv(n){let t=this,e=null,i=0,s=!1,r=!1,a=new ji,o=new Yt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let p=u.length!==0||d||i!==0||s;return s=d,i=u.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,p){let m=u.clippingPlanes,x=u.clipIntersection,f=u.clipShadows,g=n.get(u);if(!s||m===null||m.length===0||r&&!f)r?h(null):c();else{let v=r?0:i,y=v*4,b=g.clippingState||null;l.value=b,b=h(m,d,y,p);for(let S=0;S!==y;++S)b[S]=e[S];g.clippingState=b,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(u,d,p,m){let x=u!==null?u.length:0,f=null;if(x!==0){if(f=l.value,m!==!0||f===null){let g=p+x*4,v=d.matrixWorldInverse;o.getNormalMatrix(v),(f===null||f.length<g)&&(f=new Float32Array(g));for(let y=0,b=p;y!==x;++y,b+=4)a.copy(u[y]).applyMatrix4(v,o),a.normal.toArray(f,b),f[b+3]=a.constant}l.value=f,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,f}}var Yp=256,Lv=3,Uv=20,fm=256,pm=16,Dv=3,Nv=new L,Fv=new Ft,Yc=class n{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new qc(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,s=100,r={}){let{size:a=256,position:o=Nv}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,d=l.autoClearColor,p=l.autoClearDepth,m=l.autoClearStencil,x=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(t.background=l.getClearColor(Fv));let f=new Er(i,s,h);return f.position.copy(o),f.update(l,t),l.autoClear=u,l.autoClearColor=d,l.autoClearDepth=p,l.autoClearStencil=m,t.background=x,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Yp,Hc(t))}_fromTexture(t,e){t.mapping===jn||t.mapping===ds?this._setSize(t.image.length===0?Yp:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,e=Xc(t,!1,!1),i=Math.log2(t)-Lv;for(let s=0;s<=i;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Xc(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Bv(),this._integrationMaterial=Ov());let e=this._cubeSize,i=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/pm);for(let a=0;a<=i;a++){let o=n.lodToRoughness(a,i);if(a>i-Dv)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(fm*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=zv());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,i),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,i)}};function Bv(){return Pr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${fm}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Ov(){return Pr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:pm}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function zv(){return Pr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Uv}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function kv(n){let t=new WeakMap,e=new WeakMap,i=null;function s(d,p=!1){return d==null?null:p?a(d):r(d)}function r(d){if(d&&d.isTexture){let p=d.mapping;if(p===Ha||p===Ga)if(t.has(d)){let m=t.get(d).texture;return o(m,d.mapping)}else{let m=d.image;if(m&&m.height>0){let x=new Qa(m.height);return x.fromEquirectangularTexture(n,d),t.set(d,x),d.addEventListener("dispose",c),o(x.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let p=d.mapping,m=p===Ha||p===Ga,x=p===jn||p===ds;if(m||x){let f=e.get(d),g=f!==void 0?f.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==g)return i===null&&(i=new Yc(n)),f=m?i.fromEquirectangular(d,f):i.fromCubemap(d,f),f.texture.pmremVersion=d.pmremVersion,e.set(d,f),f.texture;if(f!==void 0)return f.texture;{let v=d.image;return m&&v&&v.height>0||x&&v&&l(v)?(i===null&&(i=new Yc(n)),f=m?i.fromEquirectangular(d):i.fromCubemap(d),f.texture.pmremVersion=d.pmremVersion,e.set(d,f),d.addEventListener("dispose",h),f.texture):null}}}return d}function o(d,p){return p===Ha?d.mapping=jn:p===Ga&&(d.mapping=ds),d}function l(d){let p=0,m=6;for(let x=0;x<m;x++)d[x]!==void 0&&p++;return p===m}function c(d){let p=d.target;p.removeEventListener("dispose",c);let m=t.get(p);m!==void 0&&(t.delete(p),m.dispose())}function h(d){let p=d.target;p.removeEventListener("dispose",h);let m=e.get(p);m!==void 0&&(e.delete(p),m.dispose())}function u(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:u}}function Hv(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s=n.getExtension(i);return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&gn("WebGLRenderer: "+i+" extension not supported."),s}}}function Gv(n,t,e,i){let s={},r=new WeakMap,a=new FinalizationRegistry(m=>delete s[m]);function o(m){l(m.target)}function l(m){m.index!==null&&t.remove(m.index);for(let f in m.attributes)t.remove(m.attributes[f]);m.removeEventListener("dispose",o),delete s[m.id],a.unregister(m);let x=r.get(m);x&&(t.remove(x),r.delete(m)),i.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,e.memory.geometries--}function c(m,x){return s[x.id]!==void 0||(x.addEventListener("dispose",o),s[x.id]=new WeakRef(x),a.register(x,x.id,x),e.memory.geometries++),x}function h(m){let x=m.attributes;for(let f in x)t.update(x[f],n.ARRAY_BUFFER)}function u(m){let x=m.index,f=m.attributes.position,g=0;if(f===void 0)return;let v=x!==null?x.count:f.count-1,y=f.count>=65535?_r:xr,b=new y(Math.ceil(v/3)*6,1),S=b.array;if(x!==null){let _=x.array;g=x.version;for(let w=0,R=0;w<v;w+=3){let A=_[w+0],P=_[w+1],O=_[w+2];S[R++]=A,S[R++]=P,S[R++]=P,S[R++]=O,S[R++]=O,S[R++]=A}}else{g=f.version;for(let _=0,w=0;_<v;_+=3){let R=_+0,A=_+1,P=_+2;S[w++]=R,S[w++]=A,S[w++]=A,S[w++]=P,S[w++]=P,S[w++]=R}}b.version=g;let M=r.get(m);M&&t.remove(M),r.set(m,b)}function d(m){let x=r.get(m);if(x){let f=m.index;f!==null&&x.version<f.version&&u(m)}else u(m);return r.get(m)}function p(){for(let m in s){let x=s[m].deref();x!==void 0&&l(x)}}return{get:c,update:h,getWireframeAttribute:d,dispose:p}}function Vv(n,t,e){let i;function s(u){i=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function l(u,d){n.drawElements(i,d,r,u*a),e.update(d,i,1)}function c(u,d,p){p!==0&&(n.drawElementsInstanced(i,d,r,u*a,p),e.update(d,i,p))}function h(u,d,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,u,0,p);let x=0;for(let f=0;f<p;f++)x+=d[f];e.update(x,i,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function Wv(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(e.calls++,a){case n.TRIANGLES:e.triangles+=o*(r/3);break;case n.LINES:e.lines+=o*(r/2);break;case n.LINE_STRIP:e.lines+=o*(r-1);break;case n.LINE_LOOP:e.lines+=o*r;break;case n.POINTS:e.points+=o*r;break;default:Ht("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function qv(n,t,e){let i=new WeakMap,s=new Se;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,d=i.get(o);if(d===void 0||d.count!==u){let R=function(){_.dispose(),i.delete(o),o.removeEventListener("dispose",R)};d!==void 0&&d.texture.dispose();let p=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,f=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],v=o.morphAttributes.color||[],y=0;p===!0&&(y=1),m===!0&&(y=2),x===!0&&(y=3);let b=o.attributes.position.count*y,S=1;b>t.maxTextureSize&&(S=Math.ceil(b/t.maxTextureSize),b=t.maxTextureSize);let M=new Float32Array(b*S*4*u),_=new ma(M,b,S,u);_.type=_i,_.needsUpdate=!0;let w=y*4;for(let A=0;A<u;A++){let P=f[A],O=g[A],N=v[A],z=b*S*4*A;for(let q=0;q<P.count;q++){let U=q*w;p===!0&&(s.fromBufferAttribute(P,q),M[z+U+0]=s.x,M[z+U+1]=s.y,M[z+U+2]=s.z,M[z+U+3]=0),m===!0&&(s.fromBufferAttribute(O,q),M[z+U+4]=s.x,M[z+U+5]=s.y,M[z+U+6]=s.z,M[z+U+7]=0),x===!0&&(s.fromBufferAttribute(N,q),M[z+U+8]=s.x,M[z+U+9]=s.y,M[z+U+10]=s.z,M[z+U+11]=N.itemSize===4?s.w:1)}}d={count:u,texture:_,size:new st(b,S)},i.set(o,d),o.addEventListener("dispose",R)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,e);else{let p=0;for(let x=0;x<c.length;x++)p+=c[x];let m=o.morphTargetsRelative?1:1-p;l.getUniforms().setValue(n,"morphTargetBaseInfluence",m),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:r}}function Xv(n,t,e,i,s){let r=new WeakMap;function a(c){let h=s.render.frame,u=c.geometry,d=t.get(c,u);if(r.get(d)!==h&&(t.update(d),r.set(d,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let p=c.skeleton;r.get(p)!==h&&(p.update(),r.set(p,h))}return d}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var Yv={[Cd]:"LINEAR_TONE_MAPPING",[Rd]:"REINHARD_TONE_MAPPING",[Id]:"CINEON_TONE_MAPPING",[Pd]:"ACES_FILMIC_TONE_MAPPING",[Ud]:"AGX_TONE_MAPPING",[Dd]:"NEUTRAL_TONE_MAPPING",[Ld]:"CUSTOM_TONE_MAPPING"};function $v(n,t,e,i,s,r){let a=new Ri(t,e,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new ue;h.setAttribute("position",new Ot([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Ot([0,2,0,0,2,0],2));let u=new zl({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),d=new Bt(h,u),p=new Fa(-1,1,1,-1,0,1),m=null,x=null,f=!1,g,v=null,y=[],b=!1,S=performance.now();this.setSize=function(M,_){a.setSize(M,_),o!==null&&o.setSize(M,_),l!==null&&l.setSize(M,_);for(let w=0;w<y.length;w++){let R=y[w];R.setSize&&R.setSize(M,_)}},this.setEffects=function(M){y=M,b=y.length>0&&y[0].isRenderPass===!0;let _=a.width,w=a.height;y.length>0&&o===null&&(o=new Ri(_,w,{type:sn,depthBuffer:!1,stencilBuffer:!1}),l=new Ri(_,w,{type:sn,depthBuffer:!1,stencilBuffer:!1}));let R=s===!0&&y.some(A=>A.needsDepthTexture===!0);R!==(a.depthTexture!==null)&&(R===!0&&c===null&&(c=new Yn(_,w),r===!0&&(c.format=wn,c.type=Bs)),a.dispose(),a.depthTexture=R?c:null,a.resolveDepthBuffer=R,a.storeMultisampledDepthBuffer=R);for(let A=0;A<y.length;A++){let P=y[A];P.setSize&&P.setSize(_,w),R&&P.needsDepthTexture===!0&&P.setDepthTexture&&P.setDepthTexture(c)}},this.begin=function(M,_){if(f||M.toneMapping===Sn&&y.length===0)return!1;if(v=_,_!==null){let w=_.width,R=_.height;(a.width!==w||a.height!==R)&&this.setSize(w,R)}return b===!1&&M.setRenderTarget(a),g=M.toneMapping,M.toneMapping=Sn,!0},this.hasRenderPass=function(){return b},this.end=function(M){M.toneMapping=g,f=!0;let _=performance.now(),w=(_-S)/1e3;S=_;let R=a,A=o;for(let P=0;P<y.length;P++){let O=y[P];O.enabled!==!1&&(O.render(M,A,R,w),O.needsSwap!==!1&&(R=A,A=A===o?l:o))}if(m!==M.outputColorSpace||x!==M.toneMapping){m=M.outputColorSpace,x=M.toneMapping,u.defines={},le.getTransfer(m)===ge&&(u.defines.SRGB_TRANSFER="");let P=Yv[x];P&&(u.defines[P]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=R.texture,M.setRenderTarget(v),M.render(d,p),v=null,f=!1},this.isCompositing=function(){return f},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),u.dispose()}}var mm=new gi,gm=new Yn(1,1),xm=new ba(1),_m=new ma,vm=new Al,ym=new ya,$p=[],jp=[],Zp=new Float32Array(16),Jp=new Float32Array(9),Kp=new Float32Array(4);function Lr(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=$p[s];if(r===void 0&&(r=new Float32Array(s),$p[s]=r),t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,n[a].toArray(r,o)}return r}function Ze(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function Je(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function $c(n,t){let e=jp[t];e===void 0&&(e=new Int32Array(t),jp[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function jv(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function Zv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ze(e,t))return;n.uniform2fv(this.addr,t),Je(e,t)}}function Jv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ze(e,t))return;n.uniform3fv(this.addr,t),Je(e,t)}}function Kv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ze(e,t))return;n.uniform4fv(this.addr,t),Je(e,t)}}function Qv(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ze(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),Je(e,t)}else{if(Ze(e,i))return;Kp.set(i),n.uniformMatrix2fv(this.addr,!1,Kp),Je(e,i)}}function t1(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ze(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),Je(e,t)}else{if(Ze(e,i))return;Jp.set(i),n.uniformMatrix3fv(this.addr,!1,Jp),Je(e,i)}}function e1(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ze(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),Je(e,t)}else{if(Ze(e,i))return;Zp.set(i),n.uniformMatrix4fv(this.addr,!1,Zp),Je(e,i)}}function i1(n,t){let e=this.cache;t=Number(t),e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function n1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ze(e,t))return;n.uniform2iv(this.addr,t),Je(e,t)}}function s1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ze(e,t))return;n.uniform3iv(this.addr,t),Je(e,t)}}function r1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ze(e,t))return;n.uniform4iv(this.addr,t),Je(e,t)}}function a1(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function o1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ze(e,t))return;n.uniform2uiv(this.addr,t),Je(e,t)}}function l1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ze(e,t))return;n.uniform3uiv(this.addr,t),Je(e,t)}}function c1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ze(e,t))return;n.uniform4uiv(this.addr,t),Je(e,t)}}function jc(n){return n.version===0&&(n.compareFunction=qd,n.needsUpdate=!0),n}function h1(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=jc(gm):r=mm,e.setTexture2D(t||r,s)}function d1(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||vm,s)}function u1(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=jc(xm):r=ym,e.setTextureCube(t||r,s)}function f1(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||_m,s)}function p1(n){switch(n){case 5126:return jv;case 35664:return Zv;case 35665:return Jv;case 35666:return Kv;case 35674:return Qv;case 35675:return t1;case 35676:return e1;case 5124:case 35670:return i1;case 35667:case 35671:return n1;case 35668:case 35672:return s1;case 35669:case 35673:return r1;case 5125:return a1;case 36294:return o1;case 36295:return l1;case 36296:return c1;case 35678:case 36198:case 36298:case 36306:case 35682:return h1;case 35679:case 36299:case 36307:return d1;case 35680:case 36300:case 36308:case 36293:return u1;case 36289:case 36303:case 36311:case 36292:return f1}}function m1(n,t){n.uniform1fv(this.addr,t)}function g1(n,t){let e=Lr(t,this.size,2);n.uniform2fv(this.addr,e)}function x1(n,t){let e=Lr(t,this.size,3);n.uniform3fv(this.addr,e)}function _1(n,t){let e=Lr(t,this.size,4);n.uniform4fv(this.addr,e)}function v1(n,t){let e=Lr(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function y1(n,t){let e=Lr(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function b1(n,t){let e=Lr(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function M1(n,t){n.uniform1iv(this.addr,t)}function S1(n,t){n.uniform2iv(this.addr,t)}function w1(n,t){n.uniform3iv(this.addr,t)}function E1(n,t){n.uniform4iv(this.addr,t)}function T1(n,t){n.uniform1uiv(this.addr,t)}function A1(n,t){n.uniform2uiv(this.addr,t)}function C1(n,t){n.uniform3uiv(this.addr,t)}function R1(n,t){n.uniform4uiv(this.addr,t)}function I1(n,t,e){let i=this.cache,s=t.length,r=$c(e,s);Ze(i,r)||(n.uniform1iv(this.addr,r),Je(i,r));let a;this.type===n.SAMPLER_2D_SHADOW?a=jc(gm):a=mm;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function P1(n,t,e){let i=this.cache,s=t.length,r=$c(e,s);Ze(i,r)||(n.uniform1iv(this.addr,r),Je(i,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||vm,r[a])}function L1(n,t,e){let i=this.cache,s=t.length,r=$c(e,s);Ze(i,r)||(n.uniform1iv(this.addr,r),Je(i,r));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=jc(xm):a=ym;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function U1(n,t,e){let i=this.cache,s=t.length,r=$c(e,s);Ze(i,r)||(n.uniform1iv(this.addr,r),Je(i,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||_m,r[a])}function D1(n){switch(n){case 5126:return m1;case 35664:return g1;case 35665:return x1;case 35666:return _1;case 35674:return v1;case 35675:return y1;case 35676:return b1;case 5124:case 35670:return M1;case 35667:case 35671:return S1;case 35668:case 35672:return w1;case 35669:case 35673:return E1;case 5125:return T1;case 36294:return A1;case 36295:return C1;case 36296:return R1;case 35678:case 36198:case 36298:case 36306:case 35682:return I1;case 35679:case 36299:case 36307:return P1;case 35680:case 36300:case 36308:case 36293:return L1;case 36289:case 36303:case 36311:case 36292:return U1}}var ou=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=p1(e.type)}},lu=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=D1(e.type)}},cu=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],i)}}},su=/(\w+)(\])?(\[|\.)?/g;function Qp(n,t){n.seq.push(t),n.map[t.id]=t}function N1(n,t,e){let i=n.name,s=i.length;for(su.lastIndex=0;;){let r=su.exec(i),a=su.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Qp(e,c===void 0?new ou(o,n,t):new lu(o,n,t));break}else{let u=e.map[o];u===void 0&&(u=new cu(o),Qp(e,u)),e=u}}}var Rr=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);N1(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&i.push(a)}return i}};function tm(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var F1=37297,B1=0;function O1(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}var em=new Yt;function z1(n){le._getMatrix(em,le.workingColorSpace,n);let t=`mat3( ${em.elements.map(e=>e.toFixed(4))} )`;switch(le.getTransfer(n)){case ua:return[t,"LinearTransferOETF"];case ge:return[t,"sRGBTransferOETF"];default:return Gt("WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function im(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+O1(n.getShaderSource(t),o)}else return r}function k1(n,t){let e=z1(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var H1={[Cd]:"Linear",[Rd]:"Reinhard",[Id]:"Cineon",[Pd]:"ACESFilmic",[Ud]:"AgX",[Dd]:"Neutral",[Ld]:"Custom"};function G1(n,t){let e=H1[t];return e===void 0?(Gt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Wc=new L;function V1(){le.getLuminanceCoefficients(Wc);let n=Wc.x.toFixed(4),t=Wc.y.toFixed(4),e=Wc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function W1(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ka).join(`
`)}function q1(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function X1(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:n.getAttribLocation(t,a),locationSize:o}}return e}function Ka(n){return n!==""}function nm(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function sm(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Y1=/^[ \t]*#include +<([\w\d./]+)>/gm;function hu(n){return n.replace(Y1,$1)}function $1(n,t){let e=Jt[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return hu(e)}var j1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function rm(n){return n.replace(j1,Z1)}function Z1(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function am(n){let t=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?t+=`
#define HIGH_PRECISION`:n.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var J1={[za]:"SHADOWMAP_TYPE_PCF",[Tr]:"SHADOWMAP_TYPE_VSM"};function K1(n){return J1[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Q1={[ds]:"ENVMAP_MODE_REFRACTION"};function ty(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":Q1[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var ey={[ic]:"ENVMAP_BLENDING_MULTIPLY",[_p]:"ENVMAP_BLENDING_MIX",[vp]:"ENVMAP_BLENDING_ADD"};function iy(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":ey[n.combine]||"ENVMAP_BLENDING_NONE"}function ny(n,t,e,i){let s=n.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=K1(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=ty(e),u=iy(e),d=W1(e),p=q1(r),m=s.createProgram(),x,f,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(Ka).join(`
`),x.length>0&&(x+=`
`),f=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(Ka).join(`
`),f.length>0&&(f+=`
`)):(x=[am(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ka).join(`
`),f=[am(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Sn?"#define TONE_MAPPING":"",e.toneMapping!==Sn?Jt.tonemapping_pars_fragment:"",e.toneMapping!==Sn?G1("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Jt.colorspace_pars_fragment,k1("linearToOutputTexel",e.outputColorSpace),V1(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ka).join(`
`)),a=hu(a),a=nm(a,e),a=sm(a,e),o=hu(o),o=nm(o,e),o=sm(o,e),a=rm(a),o=rm(o),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,x=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,f=["#define varying in",e.glslVersion===Yd?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Yd?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);let v=g+x+a,y=g+f+o,b=tm(s,s.VERTEX_SHADER,v),S=tm(s,s.FRAGMENT_SHADER,y);s.attachShader(m,b),s.attachShader(m,S),e.index0AttributeName!==void 0?s.bindAttribLocation(m,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function M(A){if(n.debug.checkShaderErrors){let P=s.getProgramInfoLog(m)||"",O=s.getShaderInfoLog(b)||"",N=s.getShaderInfoLog(S)||"",z=P.trim(),q=O.trim(),U=N.trim(),D=!0,k=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(D=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,m,b,S);else{let H=im(s,b,"vertex"),X=im(s,S,"fragment");Ht("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+z+`
`+H+`
`+X)}else z!==""?Gt("WebGLProgram: Program Info Log:",z):(q===""||U==="")&&(k=!1);k&&(A.diagnostics={runnable:D,programLog:z,vertexShader:{log:q,prefix:x},fragmentShader:{log:U,prefix:f}})}s.deleteShader(b),s.deleteShader(S),_=new Rr(s,m),w=X1(s,m)}let _;this.getUniforms=function(){return _===void 0&&M(this),_};let w;this.getAttributes=function(){return w===void 0&&M(this),w};let R=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=s.getProgramParameter(m,F1)),R},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=B1++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=S,this}var sy=0,du=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new uu(t),e.set(t,i)),i}},uu=class{constructor(t){this.id=sy++,this.code=t,this.usedTimes=0}};function ry(n){return n===us||n===Ya||n===$a}function ay(n,t,e,i,s,r){let a=new ga,o=new du,l=new Set,c=[],h=new Map,u=i.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(_){return l.add(_),_===0?"uv":`uv${_}`}function m(_,w,R,A,P,O){let N=A.fog,z=P.geometry,q=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?A.environment:null,U=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,D=t.get(_.envMap||q,U),k=d[_.type],H=i.precision;_.precision!==null&&(H=i.getMaxPrecision(_.precision),H!==_.precision&&Gt("WebGLProgram.getParameters:",_.precision,"not supported, using",H,"instead."));let X=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,tt=X!==void 0?X.length:0,bt=0;z.morphAttributes.position!==void 0&&(bt=1),z.morphAttributes.normal!==void 0&&(bt=2),z.morphAttributes.color!==void 0&&(bt=3);let Lt,$,gt,Et;if(k){let vt=Tn[k];Lt=vt.vertexShader,$=vt.fragmentShader}else{Lt=_.vertexShader,$=_.fragmentShader;let vt=o.getVertexShaderStage(_),Zt=o.getFragmentShaderStage(_);o.update(_,vt,Zt),gt=vt.id,Et=Zt.id}let Dt=n.getRenderTarget(),xt=n.state.buffers.depth.getReversed(),Nt=P.isInstancedMesh===!0,Ce=P.isBatchedMesh===!0,zt=!!_.map,Qt=!!_.matcap,he=!!D,Q=he&&D.isPMREMTexture===!0,ct=!!_.aoMap,at=!!_.lightMap,wt=!!_.bumpMap&&_.wireframe===!1,pt=!!_.normalMap,$t=!!_.displacementMap,Pt=!!_.emissiveMap,ie=!!_.metalnessMap,ae=!!_.roughnessMap,pe=_.anisotropy>0,B=_.clearcoat>0,He=_.diffuseRoughness>0,ne=_.dispersion>0,ye=_.retroreflectivity>0,ot=_.iridescence>0,Fe=_.sheen>0,kt=_.transmission>0,Xt=pe&&!!_.anisotropyMap,C=B&&!!_.clearcoatMap,E=B&&!!_.clearcoatNormalMap,G=B&&!!_.clearcoatRoughnessMap,et=He&&!!_.diffuseRoughnessMap,K=ot&&!!_.iridescenceMap,lt=ot&&!!_.iridescenceThicknessMap,dt=Fe&&!!_.sheenColorMap,Z=Fe&&!!_.sheenRoughnessMap,J=!!_.specularMap,ht=!!_.specularColorMap,Tt=!!_.specularIntensityMap,I=kt&&!!_.transmissionMap,j=kt&&!!_.thicknessMap,it=!!_.gradientMap,rt=!!_.alphaMap,mt=_.alphaTest>0,_t=!!_.alphaHash,Vt=!!_.extensions,nt=Sn;_.toneMapped&&(Dt===null||Dt.isXRRenderTarget===!0)&&(nt=n.toneMapping);let jt=Q?D.isCompressedCubeTexture?D.image[0].mipmaps:D.mipmaps:null,It={shaderID:k,shaderType:_.type,shaderName:_.name,vertexShader:Lt,fragmentShader:$,defines:_.defines,customVertexShaderID:gt,customFragmentShaderID:Et,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:H,batching:Ce,batchingColor:Ce&&P._colorsTexture!==null,instancing:Nt,instancingColor:Nt&&P.instanceColor!==null,instancingMorph:Nt&&P.morphTexture!==null,outputColorSpace:Dt===null?n.outputColorSpace:Dt.isXRRenderTarget===!0?Dt.texture.colorSpace:le.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:zt,matcap:Qt,envMap:he,envMapMode:he&&D.mapping,envMapPMREM:Q,envMapMaxLod:Q?jt.length-1:null,envMapSize:Q?jt[0].width:null,aoMap:ct,lightMap:at,bumpMap:wt,normalMap:pt,displacementMap:$t,emissiveMap:Pt,normalMapObjectSpace:pt&&_.normalMapType===Mp,normalMapTangentSpace:pt&&_.normalMapType===ja,packedNormalMap:pt&&_.normalMapType===ja&&ry(_.normalMap.format),metalnessMap:ie,roughnessMap:ae,anisotropy:pe,anisotropyMap:Xt,clearcoat:B,clearcoatMap:C,clearcoatNormalMap:E,clearcoatRoughnessMap:G,diffuseRoughness:He,diffuseRoughnessMap:et,dispersion:ne,retroreflection:ye,iridescence:ot,iridescenceMap:K,iridescenceThicknessMap:lt,sheen:Fe,sheenColorMap:dt,sheenRoughnessMap:Z,specularMap:J,specularColorMap:ht,specularIntensityMap:Tt,transmission:kt,transmissionMap:I,thicknessMap:j,gradientMap:it,opaque:_.transparent===!1&&_.blending===Ar&&_.alphaToCoverage===!1,alphaMap:rt,alphaTest:mt,alphaHash:_t,combine:_.combine,mapUv:zt&&p(_.map.channel),aoMapUv:ct&&p(_.aoMap.channel),lightMapUv:at&&p(_.lightMap.channel),bumpMapUv:wt&&p(_.bumpMap.channel),normalMapUv:pt&&p(_.normalMap.channel),displacementMapUv:$t&&p(_.displacementMap.channel),emissiveMapUv:Pt&&p(_.emissiveMap.channel),metalnessMapUv:ie&&p(_.metalnessMap.channel),roughnessMapUv:ae&&p(_.roughnessMap.channel),anisotropyMapUv:Xt&&p(_.anisotropyMap.channel),clearcoatMapUv:C&&p(_.clearcoatMap.channel),clearcoatNormalMapUv:E&&p(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:G&&p(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:et&&p(_.diffuseRoughnessMap.channel),iridescenceMapUv:K&&p(_.iridescenceMap.channel),iridescenceThicknessMapUv:lt&&p(_.iridescenceThicknessMap.channel),sheenColorMapUv:dt&&p(_.sheenColorMap.channel),sheenRoughnessMapUv:Z&&p(_.sheenRoughnessMap.channel),specularMapUv:J&&p(_.specularMap.channel),specularColorMapUv:ht&&p(_.specularColorMap.channel),specularIntensityMapUv:Tt&&p(_.specularIntensityMap.channel),transmissionMapUv:I&&p(_.transmissionMap.channel),thicknessMapUv:j&&p(_.thicknessMap.channel),alphaMapUv:rt&&p(_.alphaMap.channel),vertexTangents:!!z.attributes.tangent&&(pt||pe),vertexNormals:!!z.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,pointsUvs:P.isPoints===!0&&!!z.attributes.uv&&(zt||rt),fog:!!N,useFog:_.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||z.attributes.normal===void 0&&pt===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:xt,skinning:P.isSkinnedMesh===!0,hasPositionAttribute:z.attributes.position!==void 0,morphTargets:z.morphAttributes.position!==void 0,morphNormals:z.morphAttributes.normal!==void 0,morphColors:z.morphAttributes.color!==void 0,morphTargetsCount:tt,morphTextureStride:bt,numSunLights:w.sun.length,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numSunLightShadows:w.sunShadowMap.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbeGrids:O.filter(vt=>vt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:n.shadowMap.enabled&&R.length>0,shadowMapType:n.shadowMap.type,toneMapping:nt,decodeVideoTexture:zt&&_.map.isVideoTexture===!0&&le.getTransfer(_.map.colorSpace)===ge,decodeVideoTextureEmissive:Pt&&_.emissiveMap.isVideoTexture===!0&&le.getTransfer(_.emissiveMap.colorSpace)===ge,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===ke,flipSided:_.side===ri,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:Vt&&_.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Vt&&_.extensions.multiDraw===!0||Ce)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return It.vertexUv1s=l.has(1),It.vertexUv2s=l.has(2),It.vertexUv3s=l.has(3),l.clear(),It}function x(_){let w=[];if(_.shaderID?w.push(_.shaderID):(w.push(_.customVertexShaderID),w.push(_.customFragmentShaderID)),_.defines!==void 0)for(let R in _.defines)w.push(R),w.push(_.defines[R]);return _.isRawShaderMaterial===!1&&(f(w,_),g(w,_)),w.push(_.customProgramCacheKey),w.join()}function f(_,w){_.push(w.precision),_.push(w.outputColorSpace),_.push(w.envMapMode),_.push(w.envMapPMREM),_.push(w.envMapMaxLod),_.push(w.envMapSize),_.push(w.mapUv),_.push(w.alphaMapUv),_.push(w.lightMapUv),_.push(w.aoMapUv),_.push(w.bumpMapUv),_.push(w.normalMapUv),_.push(w.displacementMapUv),_.push(w.emissiveMapUv),_.push(w.metalnessMapUv),_.push(w.roughnessMapUv),_.push(w.anisotropyMapUv),_.push(w.clearcoatMapUv),_.push(w.clearcoatNormalMapUv),_.push(w.clearcoatRoughnessMapUv),_.push(w.diffuseRoughnessMapUv),_.push(w.iridescenceMapUv),_.push(w.iridescenceThicknessMapUv),_.push(w.sheenColorMapUv),_.push(w.sheenRoughnessMapUv),_.push(w.specularMapUv),_.push(w.specularColorMapUv),_.push(w.specularIntensityMapUv),_.push(w.transmissionMapUv),_.push(w.thicknessMapUv),_.push(w.combine),_.push(w.fogExp2),_.push(w.sizeAttenuation),_.push(w.morphTargetsCount),_.push(w.numSunLights),_.push(w.numDirLights),_.push(w.numPointLights),_.push(w.numSpotLights),_.push(w.numSpotLightMaps),_.push(w.numHemiLights),_.push(w.numRectAreaLights),_.push(w.numSunLightShadows),_.push(w.numDirLightShadows),_.push(w.numPointLightShadows),_.push(w.numSpotLightShadows),_.push(w.numSpotLightShadowsWithMaps),_.push(w.numLightProbeGrids),_.push(w.shadowMapType),_.push(w.toneMapping),_.push(w.numClippingPlanes),_.push(w.numClipIntersection),_.push(w.depthPacking)}function g(_,w){a.disableAll(),w.instancing&&a.enable(0),w.instancingColor&&a.enable(1),w.instancingMorph&&a.enable(2),w.matcap&&a.enable(3),w.envMap&&a.enable(4),w.normalMapObjectSpace&&a.enable(5),w.normalMapTangentSpace&&a.enable(6),w.clearcoat&&a.enable(7),w.iridescence&&a.enable(8),w.alphaTest&&a.enable(9),w.vertexColors&&a.enable(10),w.vertexAlphas&&a.enable(11),w.vertexUv1s&&a.enable(12),w.vertexUv2s&&a.enable(13),w.vertexUv3s&&a.enable(14),w.vertexTangents&&a.enable(15),w.anisotropy&&a.enable(16),w.alphaHash&&a.enable(17),w.batching&&a.enable(18),w.dispersion&&a.enable(19),w.retroreflection&&a.enable(24),w.diffuseRoughness&&a.enable(25),w.batchingColor&&a.enable(20),w.gradientMap&&a.enable(21),w.packedNormalMap&&a.enable(22),w.vertexNormals&&a.enable(23),_.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reversedDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.decodeVideoTextureEmissive&&a.enable(20),w.alphaToCoverage&&a.enable(21),w.numLightProbeGrids>0&&a.enable(22),w.hasPositionAttribute&&a.enable(23),_.push(a.mask)}function v(_){let w=d[_.type],R;if(w){let A=Tn[w];R=Hp.clone(A.uniforms)}else R=_.uniforms;return R}function y(_,w){let R=h.get(w);return R!==void 0?++R.usedTimes:(R=new ny(n,w,_,s),c.push(R),h.set(w,R)),R}function b(_){if(--_.usedTimes===0){let w=c.indexOf(_);c[w]=c[c.length-1],c.pop(),h.delete(_.cacheKey),_.destroy()}}function S(_){o.remove(_)}function M(){o.dispose()}return{getParameters:m,getProgramCacheKey:x,getUniforms:v,acquireProgram:y,releaseProgram:b,releaseShaderCache:S,programs:c,dispose:M}}function oy(){let n=new WeakMap;function t(a){return n.has(a)}function e(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,l){n.get(a)[o]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function ly(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.materialVariant!==t.materialVariant?n.materialVariant-t.materialVariant:n.z!==t.z?n.z-t.z:n.id-t.id}function om(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function lm(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function a(d){let p=0;return d.isInstancedMesh&&(p+=2),d.isSkinnedMesh&&(p+=1),p}function o(d,p,m,x,f,g){let v=n[t];return v===void 0?(v={id:d.id,object:d,geometry:p,material:m,materialVariant:a(d),groupOrder:x,renderOrder:d.renderOrder,z:f,group:g},n[t]=v):(v.id=d.id,v.object=d,v.geometry=p,v.material=m,v.materialVariant=a(d),v.groupOrder=x,v.renderOrder=d.renderOrder,v.z=f,v.group=g),t++,v}function l(d,p,m,x,f,g,v){v.reversedDepth===!0&&(f=-f);let y=o(d,p,m,x,f,g);m.transmission>0?i.push(y):m.transparent===!0?s.push(y):e.push(y)}function c(d,p,m,x,f,g){let v=o(d,p,m,x,f,g);m.transmission>0?i.unshift(v):m.transparent===!0?s.unshift(v):e.unshift(v)}function h(d,p){e.length>1&&e.sort(d||ly),i.length>1&&i.sort(p||om),s.length>1&&s.sort(p||om)}function u(){for(let d=t,p=n.length;d<p;d++){let m=n[d];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:u,sort:h}}function cy(){let n=new WeakMap;function t(i,s){let r=n.get(i),a;return r===void 0?(a=new lm,n.set(i,[a])):s>=r.length?(a=new lm,r.push(a)):a=r[s],a}function e(){n=new WeakMap}return{get:t,dispose:e}}function hy(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new L,color:new Ft};break;case"SpotLight":e={position:new L,direction:new L,color:new Ft,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new L,color:new Ft,distance:0,decay:0};break;case"HemisphereLight":e={direction:new L,skyColor:new Ft,groundColor:new Ft};break;case"RectAreaLight":e={color:new Ft,position:new L,halfWidth:new L,halfHeight:new L};break}return n[t.id]=e,e}}}function dy(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new st};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new st};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new st,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var uy=0;function fy(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function py(n){let t=new hy,e=dy(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new L,r=new ce,a=new ce;function o(c){let h=0,u=0,d=0,p=0,m=0,x=0,f=0,g=0,v=0,y=0,b=0,S=0,M=0,_=0,w=0,R=0;c.sort(fy);for(let P=0,O=c.length;P<O;P++){let N=c[P],z=N.color,q=N.intensity,U=N.distance,D=null;if(N.shadow&&N.shadow.map&&(N.shadow.map.texture.format===us?D=N.shadow.map.texture:D=N.shadow.map.depthTexture||N.shadow.map.texture),N.isAmbientLight)h+=z.r*q,u+=z.g*q,d+=z.b*q;else if(N.isSunLight){let k=t.get(N);if(k.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let H=N.shadow,X=e.get(N);X.shadowIntensity=H.intensity,X.shadowBias=H.bias,X.shadowNormalBias=H.normalBias,X.shadowRadius=H.radius,X.shadowMapSize.copy(H.mapSize).multiply(H.getFrameExtents()),i.sunShadow[m]=X,i.sunShadowMap[m]=D;let tt=H.getViewportCount();for(let bt=0;bt<tt;bt++)i.sunShadowMatrix[x+bt]=H.getMatrix(bt),i.sunShadowCascade[x+bt]=H._cascadeData[bt];x+=tt,m++}i.sun[p]=k,p++}else if(N.isDirectionalLight){let k=t.get(N);if(k.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let H=N.shadow,X=e.get(N);X.shadowIntensity=H.intensity,X.shadowBias=H.bias,X.shadowNormalBias=H.normalBias,X.shadowRadius=H.radius,X.shadowMapSize=H.mapSize,i.directionalShadow[f]=X,i.directionalShadowMap[f]=D,i.directionalShadowMatrix[f]=N.shadow.matrix,S++}i.directional[f]=k,f++}else if(N.isSpotLight){let k=t.get(N);k.position.setFromMatrixPosition(N.matrixWorld),k.color.copy(z).multiplyScalar(q),k.distance=U,k.coneCos=Math.cos(N.angle),k.penumbraCos=Math.cos(N.angle*(1-N.penumbra)),k.decay=N.decay,i.spot[v]=k;let H=N.shadow;if(N.map&&(i.spotLightMap[w]=N.map,w++,H.updateMatrices(N),N.castShadow&&R++),i.spotLightMatrix[v]=H.matrix,N.castShadow){let X=e.get(N);X.shadowIntensity=H.intensity,X.shadowBias=H.bias,X.shadowNormalBias=H.normalBias,X.shadowRadius=H.radius,X.shadowMapSize=H.mapSize,i.spotShadow[v]=X,i.spotShadowMap[v]=D,_++}v++}else if(N.isRectAreaLight){let k=t.get(N);k.color.copy(z).multiplyScalar(q),k.halfWidth.set(N.width*.5,0,0),k.halfHeight.set(0,N.height*.5,0),i.rectArea[y]=k,y++}else if(N.isPointLight){let k=t.get(N);if(k.color.copy(N.color).multiplyScalar(N.intensity),k.distance=N.distance,k.decay=N.decay,N.castShadow){let H=N.shadow,X=e.get(N);X.shadowIntensity=H.intensity,X.shadowBias=H.bias,X.shadowNormalBias=H.normalBias,X.shadowRadius=H.radius,X.shadowMapSize=H.mapSize,X.shadowCameraNear=H.camera.near,X.shadowCameraFar=H.camera.far,i.pointShadow[g]=X,i.pointShadowMap[g]=D,i.pointShadowMatrix[g]=N.shadow.matrix,M++}i.point[g]=k,g++}else if(N.isHemisphereLight){let k=t.get(N);k.skyColor.copy(N.color).multiplyScalar(q),k.groundColor.copy(N.groundColor).multiplyScalar(q),i.hemi[b]=k,b++}}y>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=yt.LTC_FLOAT_1,i.rectAreaLTC2=yt.LTC_FLOAT_2):(i.rectAreaLTC1=yt.LTC_HALF_1,i.rectAreaLTC2=yt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=d;let A=i.hash;(A.sunLength!==p||A.directionalLength!==f||A.pointLength!==g||A.spotLength!==v||A.rectAreaLength!==y||A.hemiLength!==b||A.numSunShadows!==m||A.numDirectionalShadows!==S||A.numPointShadows!==M||A.numSpotShadows!==_||A.numSpotMaps!==w)&&(i.sun.length=p,i.directional.length=f,i.spot.length=v,i.rectArea.length=y,i.point.length=g,i.hemi.length=b,i.sunShadow.length=m,i.sunShadowMap.length=m,i.sunShadowMatrix.length=x,i.sunShadowCascade.length=x,i.directionalShadow.length=S,i.directionalShadowMap.length=S,i.directionalShadowMatrix.length=S,i.pointShadow.length=M,i.pointShadowMap.length=M,i.pointShadowMatrix.length=M,i.spotShadow.length=_,i.spotShadowMap.length=_,i.spotLightMatrix.length=_+w-R,i.spotLightMap.length=w,i.numSpotLightShadowsWithMaps=R,A.sunLength=p,A.directionalLength=f,A.pointLength=g,A.spotLength=v,A.rectAreaLength=y,A.hemiLength=b,A.numSunShadows=m,A.numDirectionalShadows=S,A.numPointShadows=M,A.numSpotShadows=_,A.numSpotMaps=w,i.version=uy++)}function l(c,h){let u=0,d=0,p=0,m=0,x=0,f=0,g=h.matrixWorldInverse;for(let v=0,y=c.length;v<y;v++){let b=c[v];if(b.isSunLight){let S=i.sun[u];S.direction.setFromMatrixPosition(b.matrixWorld),S.direction.transformDirection(g),u++}else if(b.isDirectionalLight){let S=i.directional[d];S.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(g),d++}else if(b.isSpotLight){let S=i.spot[m];S.position.setFromMatrixPosition(b.matrixWorld),S.position.applyMatrix4(g),S.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(g),m++}else if(b.isRectAreaLight){let S=i.rectArea[x];S.position.setFromMatrixPosition(b.matrixWorld),S.position.applyMatrix4(g),a.identity(),r.copy(b.matrixWorld),r.premultiply(g),a.extractRotation(r),S.halfWidth.set(b.width*.5,0,0),S.halfHeight.set(0,b.height*.5,0),S.halfWidth.applyMatrix4(a),S.halfHeight.applyMatrix4(a),x++}else if(b.isPointLight){let S=i.point[p];S.position.setFromMatrixPosition(b.matrixWorld),S.position.applyMatrix4(g),p++}else if(b.isHemisphereLight){let S=i.hemi[f];S.direction.setFromMatrixPosition(b.matrixWorld),S.direction.transformDirection(g),f++}}}return{setup:o,setupView:l,state:i}}function cm(n){let t=new py(n),e=[],i=[],s=[];function r(u){h.camera=u,e.length=0,i.length=0,s.length=0}function a(u){u.isLightProbeGrid?s.push(u):e.push(u)}function o(u){i.push(u)}function l(){t.setup(e),s.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function c(u){t.setupView(e,u)}let h={lightsArray:e,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function my(n){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new cm(n),t.set(s,[o])):r>=a.length?(o=new cm(n),a.push(o)):o=a[r],o}function i(){t=new WeakMap}return{get:e,dispose:i}}var gy=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,xy=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,_y=[new L(1,0,0),new L(-1,0,0),new L(0,1,0),new L(0,-1,0),new L(0,0,1),new L(0,0,-1)],vy=[new L(0,-1,0),new L(0,-1,0),new L(0,0,1),new L(0,0,-1),new L(0,-1,0),new L(0,-1,0)],hm=new ce,Ja=new L,ru=new L;function yy(n,t,e){let i=new rs,s=new st,r=new st,a=new Se,o=new kl,l=new Hl,c={},h=e.maxTextureSize,u={[hs]:ri,[ri]:hs,[ke]:ke},d=new Mi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new st},radius:{value:4}},vertexShader:gy,fragmentShader:xy}),p=d.clone();p.defines.HORIZONTAL_PASS=1;let m=new ue;m.setAttribute("position",new Me(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Bt(m,d),f=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=za;let g=this.type;this.render=function(M,_,w){if(f.enabled===!1||f.autoUpdate===!1&&f.needsUpdate===!1||M.length===0)return;this.type===ec&&(Gt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=za);let R=n.getRenderTarget(),A=n.getActiveCubeFace(),P=n.getActiveMipmapLevel(),O=n.state;O.setBlending(Ds),O.buffers.depth.getReversed()===!0?O.buffers.color.setClear(0,0,0,0):O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);let N=g!==this.type;N&&_.traverse(function(z){z.material&&(Array.isArray(z.material)?z.material.forEach(q=>q.needsUpdate=!0):z.material.needsUpdate=!0)});for(let z=0,q=M.length;z<q;z++){let U=M[z],D=U.shadow;if(D===void 0){Gt("WebGLShadowMap:",U,"has no shadow.");continue}if(D.autoUpdate===!1&&D.needsUpdate===!1)continue;s.copy(D.mapSize);let k=D.getFrameExtents();s.multiply(k),r.copy(D.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/k.x),s.x=r.x*k.x,D.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/k.y),s.y=r.y*k.y,D.mapSize.y=r.y));let H=n.state.buffers.depth.getReversed();if(D.camera._reversedDepth=H,D.map===null||N===!0){if(D.map!==null&&(D.map.depthTexture!==null&&(D.map.depthTexture.dispose(),D.map.depthTexture=null),D.map.dispose()),this.type===Tr){if(U.isPointLight){Gt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}D.map=new Ri(s.x,s.y,{format:us,type:sn,minFilter:mi,magFilter:mi,generateMipmaps:!1}),D.map.texture.name=U.name+".shadowMap",D.map.depthTexture=new Yn(s.x,s.y,_i),D.map.depthTexture.name=U.name+".shadowMapDepth",D.map.depthTexture.format=xn,D.map.depthTexture.compareFunction=null,D.map.depthTexture.minFilter=De,D.map.depthTexture.magFilter=De}else U.isPointLight?(D.map=new Qa(s.x),D.map.depthTexture=new ba(s.x,nn)):(D.map=new Ri(s.x,s.y),D.map.depthTexture=new Yn(s.x,s.y,nn)),D.map.depthTexture.name=U.name+".shadowMap",D.map.depthTexture.format=xn,this.type===za?(D.map.depthTexture.compareFunction=H?Wd:Vd,D.map.depthTexture.minFilter=mi,D.map.depthTexture.magFilter=mi):(D.map.depthTexture.compareFunction=null,D.map.depthTexture.minFilter=De,D.map.depthTexture.magFilter=De);D.camera.updateProjectionMatrix()}D.map.isWebGLCubeRenderTarget!==!0&&(D.map.width!==s.x||D.map.height!==s.y)&&D.map.setSize(s.x,s.y);let X=D.map.isWebGLCubeRenderTarget?6:D.getViewportCount();U.isPointLight!==!0&&D.updateMatrices(U,w);let tt=(D.camera.layers.mask&4294967294)!==0?D.camera.layers:w.layers;for(let bt=0;bt<X;bt++){let Lt=D.getCamera(bt);if(U.isPointLight){let $=D.camera,gt=D.matrix,Et=U.distance||$.far;Et!==$.far&&($.far=Et,$.updateProjectionMatrix()),Ja.setFromMatrixPosition(U.matrixWorld),$.position.copy(Ja),ru.copy($.position),ru.add(_y[bt]),$.up.copy(vy[bt]),$.lookAt(ru),$.updateMatrixWorld(),gt.makeTranslation(-Ja.x,-Ja.y,-Ja.z),hm.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse),D._frustum.setFromProjectionMatrix(hm,$.coordinateSystem,$.reversedDepth)}if(D.map.isWebGLCubeRenderTarget)n.setRenderTarget(D.map,bt),n.clear();else{bt===0&&(n.setRenderTarget(D.map),n.clear());let $=D.getViewport(bt);a.set(r.x*$.x,r.y*$.y,r.x*$.z,r.y*$.w),O.viewport(a)}i=D.getFrustum(bt),b(_,w,Lt,U,tt,this.type)}D.isPointLightShadow!==!0&&this.type===Tr&&v(D,w),D.needsUpdate=!1}g=this.type,f.needsUpdate=!1,n.setRenderTarget(R,A,P)};function v(M,_){let w=t.update(x);d.defines.VSM_SAMPLES!==M.blurSamples&&(d.defines.VSM_SAMPLES=M.blurSamples,p.defines.VSM_SAMPLES=M.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),M.mapPass===null?M.mapPass=new Ri(s.x,s.y,{format:us,type:sn}):(M.mapPass.width!==M.map.width||M.mapPass.height!==M.map.height)&&M.mapPass.setSize(M.map.width,M.map.height),d.uniforms.shadow_pass.value=M.map.depthTexture,d.uniforms.resolution.value.set(M.map.width,M.map.height),d.uniforms.radius.value=M.radius,n.setRenderTarget(M.mapPass),n.clear(),n.renderBufferDirect(_,null,w,d,x,null),p.uniforms.shadow_pass.value=M.mapPass.texture,p.uniforms.resolution.value.set(M.map.width,M.map.height),p.uniforms.radius.value=M.radius,n.setRenderTarget(M.map),n.clear(),n.renderBufferDirect(_,null,w,p,x,null)}function y(M,_,w,R){let A=null,P=w.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(P!==void 0)A=P;else if(A=w.isPointLight===!0?l:o,n.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){let O=A.uuid,N=_.uuid,z=c[O];z===void 0&&(z={},c[O]=z);let q=z[N];q===void 0&&(q=A.clone(),z[N]=q,_.addEventListener("dispose",S)),A=q}if(A.visible=_.visible,A.wireframe=_.wireframe,R===Tr?A.side=_.shadowSide!==null?_.shadowSide:_.side:A.side=_.shadowSide!==null?_.shadowSide:u[_.side],A.alphaMap=_.alphaMap,A.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,A.map=_.map,A.clipShadows=_.clipShadows,A.clippingPlanes=_.clippingPlanes,A.clipIntersection=_.clipIntersection,A.displacementMap=_.displacementMap,A.displacementScale=_.displacementScale,A.displacementBias=_.displacementBias,A.wireframeLinewidth=_.wireframeLinewidth,A.linewidth=_.linewidth,w.isPointLight===!0&&A.isMeshDistanceMaterial===!0){let O=n.properties.get(A);O.light=w}return A}function b(M,_,w,R,A,P){if(M.visible===!1)return;if(M.layers.test(A)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&P===Tr)&&(!M.frustumCulled||M.intersectsFrustum(i))){M.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,M.matrixWorld);let z=t.update(M),q=M.material;if(Array.isArray(q)){let U=z.groups;for(let D=0,k=U.length;D<k;D++){let H=U[D],X=q[H.materialIndex];if(X&&X.visible){let tt=y(M,X,R,P);M.onBeforeShadow(n,M,_,w,z,tt,H),n.renderBufferDirect(w,null,z,tt,M,H),M.onAfterShadow(n,M,_,w,z,tt,H)}}}else if(q.visible){let U=y(M,q,R,P);M.onBeforeShadow(n,M,_,w,z,U,null),n.renderBufferDirect(w,null,z,U,M,null),M.onAfterShadow(n,M,_,w,z,U,null)}}let N=M.children;for(let z=0,q=N.length;z<q;z++)b(N[z],_,w,R,A,P)}function S(M){M.target.removeEventListener("dispose",S);for(let w in c){let R=c[w],A=M.target.uuid;A in R&&(R[A].dispose(),delete R[A])}}}function by(n,t){function e(){let I=!1,j=new Se,it=null,rt=new Se(0,0,0,0);return{setMask:function(mt){it!==mt&&!I&&(n.colorMask(mt,mt,mt,mt),it=mt)},setLocked:function(mt){I=mt},setClear:function(mt,_t,Vt,nt,jt){jt===!0&&(mt*=nt,_t*=nt,Vt*=nt),j.set(mt,_t,Vt,nt),rt.equals(j)===!1&&(n.clearColor(mt,_t,Vt,nt),rt.copy(j))},reset:function(){I=!1,it=null,rt.set(-1,0,0,0)}}}function i(){let I=!1,j=!1,it=null,rt=null,mt=null;return{setReversed:function(_t){if(j!==_t){let Vt=t.get("EXT_clip_control");_t?Vt.clipControlEXT(Vt.LOWER_LEFT_EXT,Vt.ZERO_TO_ONE_EXT):Vt.clipControlEXT(Vt.LOWER_LEFT_EXT,Vt.NEGATIVE_ONE_TO_ONE_EXT),j=_t;let nt=mt;mt=null,this.setClear(nt)}},getReversed:function(){return j},setTest:function(_t){_t?xt(n.DEPTH_TEST):Nt(n.DEPTH_TEST)},setMask:function(_t){it!==_t&&!I&&(n.depthMask(_t),it=_t)},setFunc:function(_t){if(j&&(_t=Lp[_t]),rt!==_t){switch(_t){case ml:n.depthFunc(n.NEVER);break;case gl:n.depthFunc(n.ALWAYS);break;case xl:n.depthFunc(n.LESS);break;case dr:n.depthFunc(n.LEQUAL);break;case _l:n.depthFunc(n.EQUAL);break;case vl:n.depthFunc(n.GEQUAL);break;case yl:n.depthFunc(n.GREATER);break;case bl:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}rt=_t}},setLocked:function(_t){I=_t},setClear:function(_t){mt!==_t&&(mt=_t,j&&(_t=1-_t),n.clearDepth(_t))},reset:function(){I=!1,it=null,rt=null,mt=null,j=!1}}}function s(){let I=!1,j=null,it=null,rt=null,mt=null,_t=null,Vt=null,nt=null,jt=null;return{setTest:function(It){I||(It?xt(n.STENCIL_TEST):Nt(n.STENCIL_TEST))},setMask:function(It){j!==It&&!I&&(n.stencilMask(It),j=It)},setFunc:function(It,vt,Zt){(it!==It||rt!==vt||mt!==Zt)&&(n.stencilFunc(It,vt,Zt),it=It,rt=vt,mt=Zt)},setOp:function(It,vt,Zt){(_t!==It||Vt!==vt||nt!==Zt)&&(n.stencilOp(It,vt,Zt),_t=It,Vt=vt,nt=Zt)},setLocked:function(It){I=It},setClear:function(It){jt!==It&&(n.clearStencil(It),jt=It)},reset:function(){I=!1,j=null,it=null,rt=null,mt=null,_t=null,Vt=null,nt=null,jt=null}}}let r=new e,a=new i,o=new s,l={},c=new WeakMap,h={},u={},d={},p=new WeakMap,m=[],x=null,f=!1,g=null,v=null,y=null,b=null,S=null,M=null,_=null,w=new Ft(0,0,0),R=0,A=!1,P=null,O=null,N=null,z=null,q=null,U=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),D=!1,k=0,H=n.getParameter(n.VERSION);H.indexOf("WebGL")!==-1?(k=parseFloat(/^WebGL (\d)/.exec(H)[1]),D=k>=1):H.indexOf("OpenGL ES")!==-1&&(k=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),D=k>=2);let X=null,tt={},bt=n.getParameter(n.SCISSOR_BOX),Lt=n.getParameter(n.VIEWPORT),$=new Se().fromArray(bt),gt=new Se().fromArray(Lt);function Et(I,j,it,rt){let mt=new Uint8Array(4),_t=n.createTexture();n.bindTexture(I,_t),n.texParameteri(I,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(I,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Vt=0;Vt<it;Vt++)I===n.TEXTURE_3D||I===n.TEXTURE_2D_ARRAY?n.texImage3D(j,0,n.RGBA,1,1,rt,0,n.RGBA,n.UNSIGNED_BYTE,mt):n.texImage2D(j+Vt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,mt);return _t}let Dt={};Dt[n.TEXTURE_2D]=Et(n.TEXTURE_2D,n.TEXTURE_2D,1),Dt[n.TEXTURE_CUBE_MAP]=Et(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Dt[n.TEXTURE_2D_ARRAY]=Et(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Dt[n.TEXTURE_3D]=Et(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),xt(n.DEPTH_TEST),a.setFunc(dr),pt(!1),$t(Sd),xt(n.CULL_FACE),at(Ds);function xt(I){h[I]!==!0&&(n.enable(I),h[I]=!0)}function Nt(I){h[I]!==!1&&(n.disable(I),h[I]=!1)}function Ce(I,j){return I===n.FRAMEBUFFER?d[n.DRAW_FRAMEBUFFER]===j&&d[n.READ_FRAMEBUFFER]===j?!1:(n.bindFramebuffer(n.FRAMEBUFFER,j),d[n.DRAW_FRAMEBUFFER]=j,d[n.READ_FRAMEBUFFER]=j,!0):d[I]===j?!1:(n.bindFramebuffer(I,j),d[I]=j,!0)}function zt(I){return I===n.FRAMEBUFFER&&(I=n.DRAW_FRAMEBUFFER),d[I]||null}function Qt(I,j){let it=m,rt=!1;if(I){it=p.get(j),it===void 0&&(it=[],p.set(j,it));let mt=I.textures;if(it.length!==mt.length||it[0]!==n.COLOR_ATTACHMENT0){for(let _t=0,Vt=mt.length;_t<Vt;_t++)it[_t]=n.COLOR_ATTACHMENT0+_t;it.length=mt.length,rt=!0}}else it[0]!==n.BACK&&(it[0]=n.BACK,rt=!0);rt&&n.drawBuffers(it)}function he(I){return x!==I?(n.useProgram(I),x=I,!0):!1}let Q={[Ns]:n.FUNC_ADD,[ep]:n.FUNC_SUBTRACT,[ip]:n.FUNC_REVERSE_SUBTRACT};Q[np]=n.MIN,Q[sp]=n.MAX;let ct={[rp]:n.ZERO,[ap]:n.ONE,[op]:n.SRC_COLOR,[Td]:n.SRC_ALPHA,[fp]:n.SRC_ALPHA_SATURATE,[dp]:n.DST_COLOR,[cp]:n.DST_ALPHA,[lp]:n.ONE_MINUS_SRC_COLOR,[Ad]:n.ONE_MINUS_SRC_ALPHA,[up]:n.ONE_MINUS_DST_COLOR,[hp]:n.ONE_MINUS_DST_ALPHA,[pp]:n.CONSTANT_COLOR,[mp]:n.ONE_MINUS_CONSTANT_COLOR,[gp]:n.CONSTANT_ALPHA,[xp]:n.ONE_MINUS_CONSTANT_ALPHA};function at(I,j,it,rt,mt,_t,Vt,nt,jt,It){if(I===Ds){f===!0&&(Nt(n.BLEND),f=!1);return}if(f===!1&&(xt(n.BLEND),f=!0),I!==tp){if(I!==g||It!==A){if((v!==Ns||S!==Ns)&&(n.blendEquation(n.FUNC_ADD),v=Ns,S=Ns),It)switch(I){case Ar:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case ka:n.blendFunc(n.ONE,n.ONE);break;case wd:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Ed:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:Ht("WebGLState: Invalid blending: ",I);break}else switch(I){case Ar:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case ka:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case wd:Ht("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Ed:Ht("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ht("WebGLState: Invalid blending: ",I);break}y=null,b=null,M=null,_=null,w.set(0,0,0),R=0,g=I,A=It}return}mt=mt||j,_t=_t||it,Vt=Vt||rt,(j!==v||mt!==S)&&(n.blendEquationSeparate(Q[j],Q[mt]),v=j,S=mt),(it!==y||rt!==b||_t!==M||Vt!==_)&&(n.blendFuncSeparate(ct[it],ct[rt],ct[_t],ct[Vt]),y=it,b=rt,M=_t,_=Vt),(nt.equals(w)===!1||jt!==R)&&(n.blendColor(nt.r,nt.g,nt.b,jt),w.copy(nt),R=jt),g=I,A=!1}function wt(I,j){I.side===ke?Nt(n.CULL_FACE):xt(n.CULL_FACE);let it=I.side===ri;j&&(it=!it),pt(it),I.blending===Ar&&I.transparent===!1?at(Ds):at(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),a.setFunc(I.depthFunc),a.setTest(I.depthTest),a.setMask(I.depthWrite),r.setMask(I.colorWrite);let rt=I.stencilWrite;o.setTest(rt),rt&&(o.setMask(I.stencilWriteMask),o.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),o.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass)),ie(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?xt(n.SAMPLE_ALPHA_TO_COVERAGE):Nt(n.SAMPLE_ALPHA_TO_COVERAGE)}function pt(I){P!==I&&(I?n.frontFace(n.CW):n.frontFace(n.CCW),P=I)}function $t(I){I!==Kf?(xt(n.CULL_FACE),I!==O&&(I===Sd?n.cullFace(n.BACK):I===Qf?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Nt(n.CULL_FACE),O=I}function Pt(I){I!==N&&(D&&n.lineWidth(I),N=I)}function ie(I,j,it){I?(xt(n.POLYGON_OFFSET_FILL),(z!==j||q!==it)&&(z=j,q=it,a.getReversed()&&(j=-j,it=-it),n.polygonOffset(j,it))):Nt(n.POLYGON_OFFSET_FILL)}function ae(I){I?xt(n.SCISSOR_TEST):Nt(n.SCISSOR_TEST)}function pe(I){I===void 0&&(I=n.TEXTURE0+U-1),X!==I&&(n.activeTexture(I),X=I)}function B(I,j,it){it===void 0&&(X===null?it=n.TEXTURE0+U-1:it=X);let rt=tt[it];rt===void 0&&(rt={type:void 0,texture:void 0},tt[it]=rt),(rt.type!==I||rt.texture!==j)&&(X!==it&&(n.activeTexture(it),X=it),n.bindTexture(I,j||Dt[I]),rt.type=I,rt.texture=j)}function He(){let I=tt[X];I!==void 0&&I.type!==void 0&&(n.bindTexture(I.type,null),I.type=void 0,I.texture=void 0)}function ne(){try{n.compressedTexImage2D(...arguments)}catch(I){Ht("WebGLState:",I)}}function ye(){try{n.compressedTexImage3D(...arguments)}catch(I){Ht("WebGLState:",I)}}function ot(){try{n.texSubImage2D(...arguments)}catch(I){Ht("WebGLState:",I)}}function Fe(){try{n.texSubImage3D(...arguments)}catch(I){Ht("WebGLState:",I)}}function kt(){try{n.compressedTexSubImage2D(...arguments)}catch(I){Ht("WebGLState:",I)}}function Xt(){try{n.compressedTexSubImage3D(...arguments)}catch(I){Ht("WebGLState:",I)}}function C(){try{n.texStorage2D(...arguments)}catch(I){Ht("WebGLState:",I)}}function E(){try{n.texStorage3D(...arguments)}catch(I){Ht("WebGLState:",I)}}function G(){try{n.texImage2D(...arguments)}catch(I){Ht("WebGLState:",I)}}function et(){try{n.texImage3D(...arguments)}catch(I){Ht("WebGLState:",I)}}function K(I){return u[I]!==void 0?u[I]:n.getParameter(I)}function lt(I,j){u[I]!==j&&(n.pixelStorei(I,j),u[I]=j)}function dt(I){$.equals(I)===!1&&(n.scissor(I.x,I.y,I.z,I.w),$.copy(I))}function Z(I){gt.equals(I)===!1&&(n.viewport(I.x,I.y,I.z,I.w),gt.copy(I))}function J(I,j){let it=c.get(j);it===void 0&&(it=new WeakMap,c.set(j,it));let rt=it.get(I);rt===void 0&&(rt=n.getUniformBlockIndex(j,I.name),n.uniformBlockBinding(j,rt,rt),it.set(I,rt))}function ht(I,j,it){let mt=c.get(j).get(I);l[mt]!==it&&(n.bindBufferBase(n.UNIFORM_BUFFER,mt,it),l[mt]=it)}function Tt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),h={},u={},X=null,tt={},d={},l={},p=new WeakMap,m=[],x=null,f=!1,g=null,v=null,y=null,b=null,S=null,M=null,_=null,w=new Ft(0,0,0),R=0,A=!1,P=null,O=null,N=null,z=null,q=null,$.set(0,0,n.canvas.width,n.canvas.height),gt.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:xt,disable:Nt,bindFramebuffer:Ce,getBoundFramebuffer:zt,drawBuffers:Qt,useProgram:he,setBlending:at,setMaterial:wt,setFlipSided:pt,setCullFace:$t,setLineWidth:Pt,setPolygonOffset:ie,setScissorTest:ae,activeTexture:pe,bindTexture:B,unbindTexture:He,compressedTexImage2D:ne,compressedTexImage3D:ye,texImage2D:G,texImage3D:et,pixelStorei:lt,getParameter:K,updateUBOMapping:J,uniformBlockBinding:ht,texStorage2D:C,texStorage3D:E,texSubImage2D:ot,texSubImage3D:Fe,compressedTexSubImage2D:kt,compressedTexSubImage3D:Xt,scissor:dt,viewport:Z,reset:Tt}}function My(n,t,e,i,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new st,h=new WeakMap,u=new Set,d,p=new WeakMap,m=new Set,x=new FinalizationRegistry(C=>m.delete(C)),f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(C,E){return f?new OffscreenCanvas(C,E):fa("canvas")}function v(C,E,G){let et=1,K=Xt(C);if((K.width>G||K.height>G)&&(et=G/Math.max(K.width,K.height)),et<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let lt=Math.floor(et*K.width),dt=Math.floor(et*K.height);d===void 0&&(d=g(lt,dt));let Z=E?g(lt,dt):d;return Z.width=lt,Z.height=dt,Z.getContext("2d").drawImage(C,0,0,lt,dt),Gt("WebGLRenderer: Texture has been resized from ("+K.width+"x"+K.height+") to ("+lt+"x"+dt+")."),Z}else return"data"in C&&Gt("WebGLRenderer: Image in DataTexture is too big ("+K.width+"x"+K.height+")."),C;return C}function y(C){return C.type===_i&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:C.generateMipmaps}function b(C){n.generateMipmap(C)}function S(C){return C.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?n.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function M(C,E,G,et,K,lt=!1){if(C!==null){if(n[C]!==void 0)return n[C];Gt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let dt;et&&(dt=t.get("EXT_texture_norm16"),dt||Gt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Z=E;if(E===n.RED&&(G===n.FLOAT&&(Z=n.R32F),G===n.HALF_FLOAT&&(Z=n.R16F),G===n.UNSIGNED_BYTE&&(Z=n.R8),G===n.UNSIGNED_SHORT&&dt&&(Z=dt.R16_EXT),G===n.SHORT&&dt&&(Z=dt.R16_SNORM_EXT)),E===n.RED_INTEGER&&(G===n.UNSIGNED_BYTE&&(Z=n.R8UI),G===n.UNSIGNED_SHORT&&(Z=n.R16UI),G===n.UNSIGNED_INT&&(Z=n.R32UI),G===n.BYTE&&(Z=n.R8I),G===n.SHORT&&(Z=n.R16I),G===n.INT&&(Z=n.R32I)),E===n.RG&&(G===n.FLOAT&&(Z=n.RG32F),G===n.HALF_FLOAT&&(Z=n.RG16F),G===n.UNSIGNED_BYTE&&(Z=n.RG8),G===n.UNSIGNED_SHORT&&dt&&(Z=dt.RG16_EXT),G===n.SHORT&&dt&&(Z=dt.RG16_SNORM_EXT)),E===n.RG_INTEGER&&(G===n.UNSIGNED_BYTE&&(Z=n.RG8UI),G===n.UNSIGNED_SHORT&&(Z=n.RG16UI),G===n.UNSIGNED_INT&&(Z=n.RG32UI),G===n.BYTE&&(Z=n.RG8I),G===n.SHORT&&(Z=n.RG16I),G===n.INT&&(Z=n.RG32I)),E===n.RGB_INTEGER&&(G===n.UNSIGNED_BYTE&&(Z=n.RGB8UI),G===n.UNSIGNED_SHORT&&(Z=n.RGB16UI),G===n.UNSIGNED_INT&&(Z=n.RGB32UI),G===n.BYTE&&(Z=n.RGB8I),G===n.SHORT&&(Z=n.RGB16I),G===n.INT&&(Z=n.RGB32I)),E===n.RGBA_INTEGER&&(G===n.UNSIGNED_BYTE&&(Z=n.RGBA8UI),G===n.UNSIGNED_SHORT&&(Z=n.RGBA16UI),G===n.UNSIGNED_INT&&(Z=n.RGBA32UI),G===n.BYTE&&(Z=n.RGBA8I),G===n.SHORT&&(Z=n.RGBA16I),G===n.INT&&(Z=n.RGBA32I)),E===n.RGB&&(G===n.UNSIGNED_SHORT&&dt&&(Z=dt.RGB16_EXT),G===n.SHORT&&dt&&(Z=dt.RGB16_SNORM_EXT),G===n.UNSIGNED_INT_5_9_9_9_REV&&(Z=n.RGB9_E5),G===n.UNSIGNED_INT_10F_11F_11F_REV&&(Z=n.R11F_G11F_B10F)),E===n.RGBA){let J=lt?ua:le.getTransfer(K);G===n.FLOAT&&(Z=n.RGBA32F),G===n.HALF_FLOAT&&(Z=n.RGBA16F),G===n.UNSIGNED_BYTE&&(Z=J===ge?n.SRGB8_ALPHA8:n.RGBA8),G===n.UNSIGNED_SHORT&&dt&&(Z=dt.RGBA16_EXT),G===n.SHORT&&dt&&(Z=dt.RGBA16_SNORM_EXT),G===n.UNSIGNED_SHORT_4_4_4_4&&(Z=n.RGBA4),G===n.UNSIGNED_SHORT_5_5_5_1&&(Z=n.RGB5_A1)}return(Z===n.R16F||Z===n.R32F||Z===n.RG16F||Z===n.RG32F||Z===n.RGBA16F||Z===n.RGBA32F)&&t.get("EXT_color_buffer_float"),Z}function _(C,E){let G;return C?E===null||E===nn||E===Bs?G=n.DEPTH24_STENCIL8:E===_i?G=n.DEPTH32F_STENCIL8:E===Cr&&(G=n.DEPTH24_STENCIL8,Gt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===nn||E===Bs?G=n.DEPTH_COMPONENT24:E===_i?G=n.DEPTH_COMPONENT32F:E===Cr&&(G=n.DEPTH_COMPONENT16),G}function w(C,E){return y(C)===!0||C.isFramebufferTexture&&C.minFilter!==De&&C.minFilter!==mi?Math.log2(Math.max(E.width,E.height))+1:C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?E.mipmaps.length:1}function R(C){let E=new WeakRef(C);i.get(C).__ref=E,m.add(E),x.register(C,E,E)}function A(C){let E=i.get(C).__ref;E!==void 0&&(m.delete(E),x.unregister(E))}function P(C){N(C.target)}function O(C){z(C.target)}function N(C){C.removeEventListener("dispose",P),A(C),U(C),C.isVideoTexture&&h.delete(C),C.isHTMLTexture&&u.delete(C)}function z(C){C.removeEventListener("dispose",O),A(C),k(C)}function q(){for(let C of m){let E=C.deref();E!==void 0&&(E.isRenderTarget===!0?z(E):N(E))}m.clear(),u.clear()}function U(C){let E=i.get(C);if(E.__webglInit===void 0)return;let G=C.source,et=p.get(G);if(et){let K=et[E.__cacheKey];K.usedTimes--,K.usedTimes===0&&D(C),Object.keys(et).length===0&&p.delete(G)}i.remove(C)}function D(C){let E=i.get(C);n.deleteTexture(E.__webglTexture);let G=C.source,et=p.get(G);delete et[E.__cacheKey],a.memory.textures--}function k(C){let E=i.get(C);E.__depthDisposeCallback&&E.__depthDisposeCallback();let G=C.depthTexture;if(G&&G.renderTarget===C&&N(G),C.isWebGLCubeRenderTarget)for(let K=0;K<6;K++){if(Array.isArray(E.__webglFramebuffer[K]))for(let lt=0;lt<E.__webglFramebuffer[K].length;lt++)n.deleteFramebuffer(E.__webglFramebuffer[K][lt]);else n.deleteFramebuffer(E.__webglFramebuffer[K]);E.__webglDepthbuffer&&n.deleteRenderbuffer(E.__webglDepthbuffer[K])}else{if(Array.isArray(E.__webglFramebuffer))for(let K=0;K<E.__webglFramebuffer.length;K++)n.deleteFramebuffer(E.__webglFramebuffer[K]);else n.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&n.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&n.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let K=0;K<E.__webglColorRenderbuffer.length;K++)E.__webglColorRenderbuffer[K]&&n.deleteRenderbuffer(E.__webglColorRenderbuffer[K]);E.__webglDepthRenderbuffer&&n.deleteRenderbuffer(E.__webglDepthRenderbuffer)}let et=C.textures;for(let K=0,lt=et.length;K<lt;K++){let dt=i.get(et[K]);dt.__webglTexture&&(n.deleteTexture(dt.__webglTexture),a.memory.textures--),i.remove(et[K])}i.remove(C)}let H=0;function X(){H=0}function tt(){return H}function bt(C){H=C}function Lt(){let C=H;return C>=s.maxTextures&&Gt("WebGLTextures: Trying to use "+(C+1)+" texture units while this GPU supports only "+s.maxTextures),H+=1,C}function $(C){let E=[];return E.push(C.wrapS),E.push(C.wrapT),E.push(C.wrapR||0),E.push(C.magFilter),E.push(C.minFilter),E.push(C.anisotropy),E.push(C.internalFormat),E.push(C.format),E.push(C.type),E.push(C.generateMipmaps),E.push(C.mipmapsAutoUpdate),E.push(C.premultiplyAlpha),E.push(C.flipY),E.push(C.unpackAlignment),E.push(C.colorSpace),E.join()}function gt(C,E){let G=i.get(C);if(C.isVideoTexture&&Fe(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&G.__version!==C.version){let et=C.image;if(et===null)Gt("WebGLRenderer: Texture marked for update but no image data found.");else if(et.complete===!1)Gt("WebGLRenderer: Texture marked for update but image is incomplete");else{at(G,C,E);return}}else C.isExternalTexture&&(G.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,G.__webglTexture,n.TEXTURE0+E)}function Et(C,E){let G=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&G.__version!==C.version){at(G,C,E);return}else C.isExternalTexture&&(G.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(n.TEXTURE_2D_ARRAY,G.__webglTexture,n.TEXTURE0+E)}function Dt(C,E){let G=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&G.__version!==C.version){at(G,C,E);return}e.bindTexture(n.TEXTURE_3D,G.__webglTexture,n.TEXTURE0+E)}function xt(C,E){let G=i.get(C);if(C.version>0&&G.__version!==C.version){wt(G,C,E);return}e.bindTexture(n.TEXTURE_CUBE_MAP,G.__webglTexture,n.TEXTURE0+E)}let Nt={[Zi]:n.REPEAT,[mn]:n.CLAMP_TO_EDGE,[Ml]:n.MIRRORED_REPEAT},Ce={[De]:n.NEAREST,[nc]:n.NEAREST_MIPMAP_NEAREST,[Fd]:n.NEAREST_MIPMAP_LINEAR,[mi]:n.LINEAR,[yp]:n.LINEAR_MIPMAP_NEAREST,[Fs]:n.LINEAR_MIPMAP_LINEAR},zt={[wp]:n.NEVER,[qd]:n.ALWAYS,[Ep]:n.LESS,[Vd]:n.LEQUAL,[Tp]:n.EQUAL,[Wd]:n.GEQUAL,[Ap]:n.GREATER,[Cp]:n.NOTEQUAL};function Qt(C,E){let G=E.magFilter,et=E.minFilter;if(E.type===_i&&E.format!==xn&&E.format!==wn&&t.has("OES_texture_float_linear")===!1&&((G!==De||et!==De&&et!==nc)&&gn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),G=De,et=et!==De&&et!==mi&&E.mipmaps.length>0?nc:De),n.texParameteri(C,n.TEXTURE_WRAP_S,Nt[E.wrapS]),n.texParameteri(C,n.TEXTURE_WRAP_T,Nt[E.wrapT]),(C===n.TEXTURE_3D||C===n.TEXTURE_2D_ARRAY)&&n.texParameteri(C,n.TEXTURE_WRAP_R,Nt[E.wrapR]),n.texParameteri(C,n.TEXTURE_MAG_FILTER,Ce[G]),n.texParameteri(C,n.TEXTURE_MIN_FILTER,Ce[et]),E.compareFunction&&(n.texParameteri(C,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(C,n.TEXTURE_COMPARE_FUNC,zt[E.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===De||E.minFilter!==Fd&&E.minFilter!==Fs||E.type===_i&&t.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||i.get(E).__currentAnisotropy){let K=t.get("EXT_texture_filter_anisotropic");n.texParameterf(C,K.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,s.getMaxAnisotropy())),i.get(E).__currentAnisotropy=E.anisotropy}}}function he(C,E){let G=!1;C.__webglInit===void 0&&(C.__webglInit=!0,E.addEventListener("dispose",P),R(E));let et=E.source,K=p.get(et);K===void 0&&(K={},p.set(et,K));let lt=$(E);if(lt!==C.__cacheKey){K[lt]===void 0&&(K[lt]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,G=!0),K[lt].usedTimes++;let dt=K[C.__cacheKey];dt!==void 0&&(K[C.__cacheKey].usedTimes--,dt.usedTimes===0&&D(E)),C.__cacheKey=lt,C.__webglTexture=K[lt].texture}return G}function Q(C,E,G){return Math.floor(Math.floor(C/G)/E)}function ct(C,E,G,et){let lt=C.updateRanges;if(lt.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,E.width,E.height,G,et,E.data);else{lt.sort((Tt,I)=>Tt.start-I.start);let dt=0;for(let Tt=1;Tt<lt.length;Tt++){let I=lt[dt],j=lt[Tt],it=I.start+I.count,rt=Q(j.start,E.width,4),mt=Q(I.start,E.width,4);j.start<=it+1&&rt===mt&&Q(j.start+j.count-1,E.width,4)===rt?I.count=Math.max(I.count,j.start+j.count-I.start):(++dt,lt[dt]=j)}lt.length=dt+1;let Z=e.getParameter(n.UNPACK_ROW_LENGTH),J=e.getParameter(n.UNPACK_SKIP_PIXELS),ht=e.getParameter(n.UNPACK_SKIP_ROWS);e.pixelStorei(n.UNPACK_ROW_LENGTH,E.width);for(let Tt=0,I=lt.length;Tt<I;Tt++){let j=lt[Tt],it=Math.floor(j.start/4),rt=Math.ceil(j.count/4),mt=it%E.width,_t=Math.floor(it/E.width),Vt=rt,nt=1;e.pixelStorei(n.UNPACK_SKIP_PIXELS,mt),e.pixelStorei(n.UNPACK_SKIP_ROWS,_t),e.texSubImage2D(n.TEXTURE_2D,0,mt,_t,Vt,nt,G,et,E.data)}C.clearUpdateRanges(),e.pixelStorei(n.UNPACK_ROW_LENGTH,Z),e.pixelStorei(n.UNPACK_SKIP_PIXELS,J),e.pixelStorei(n.UNPACK_SKIP_ROWS,ht)}}function at(C,E,G){let et=n.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(et=n.TEXTURE_2D_ARRAY),E.isData3DTexture&&(et=n.TEXTURE_3D);let K=he(C,E),lt=E.source;e.bindTexture(et,C.__webglTexture,n.TEXTURE0+G);let dt=i.get(lt);if(lt.version!==dt.__version||K===!0){if(e.activeTexture(n.TEXTURE0+G),(typeof ImageBitmap<"u"&&E.image instanceof ImageBitmap)===!1){let nt=le.getPrimaries(le.workingColorSpace),jt=E.colorSpace===an?null:le.getPrimaries(E.colorSpace),It=E.colorSpace===an||nt===jt?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,E.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,It)}e.pixelStorei(n.UNPACK_ALIGNMENT,E.unpackAlignment);let J=v(E.image,!1,s.maxTextureSize);J=kt(E,J);let ht=r.convert(E.format,E.colorSpace),Tt=r.convert(E.type),I=M(E.internalFormat,ht,Tt,E.normalized,E.colorSpace,E.isVideoTexture);Qt(et,E);let j,it=E.mipmaps,rt=E.isVideoTexture!==!0,mt=dt.__version===void 0||K===!0,_t=lt.dataReady,Vt=w(E,J);if(E.isDepthTexture)I=_(E.format===wn,E.type),mt&&(rt?e.texStorage2D(n.TEXTURE_2D,1,I,J.width,J.height):e.texImage2D(n.TEXTURE_2D,0,I,J.width,J.height,0,ht,Tt,null));else if(E.isDataTexture)if(it.length>0){rt&&mt&&e.texStorage2D(n.TEXTURE_2D,Vt,I,it[0].width,it[0].height);for(let nt=0,jt=it.length;nt<jt;nt++)j=it[nt],rt?_t&&e.texSubImage2D(n.TEXTURE_2D,nt,0,0,j.width,j.height,ht,Tt,j.data):e.texImage2D(n.TEXTURE_2D,nt,I,j.width,j.height,0,ht,Tt,j.data);E.generateMipmaps=!1}else rt?(mt&&e.texStorage2D(n.TEXTURE_2D,Vt,I,J.width,J.height),_t&&ct(E,J,ht,Tt)):e.texImage2D(n.TEXTURE_2D,0,I,J.width,J.height,0,ht,Tt,J.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){rt&&mt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Vt,I,it[0].width,it[0].height,J.depth);for(let nt=0,jt=it.length;nt<jt;nt++)if(j=it[nt],E.format!==rn)if(ht!==null)if(rt){if(_t)if(E.layerUpdates.size>0){let It=Kd(j.width,j.height,E.format,E.type);for(let vt of E.layerUpdates){let Zt=j.data.subarray(vt*It/j.data.BYTES_PER_ELEMENT,(vt+1)*It/j.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,nt,0,0,vt,j.width,j.height,1,ht,Zt)}}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,nt,0,0,0,j.width,j.height,J.depth,ht,j.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,nt,I,j.width,j.height,J.depth,0,j.data,0,0);else Gt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else rt?_t&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,nt,0,0,0,j.width,j.height,J.depth,ht,Tt,j.data):e.texImage3D(n.TEXTURE_2D_ARRAY,nt,I,j.width,j.height,J.depth,0,ht,Tt,j.data);E.layerUpdates.size>0&&E.clearLayerUpdates()}else{rt&&mt&&e.texStorage2D(n.TEXTURE_2D,Vt,I,it[0].width,it[0].height);for(let nt=0,jt=it.length;nt<jt;nt++)j=it[nt],E.format!==rn?ht!==null?rt?_t&&e.compressedTexSubImage2D(n.TEXTURE_2D,nt,0,0,j.width,j.height,ht,j.data):e.compressedTexImage2D(n.TEXTURE_2D,nt,I,j.width,j.height,0,j.data):Gt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):rt?_t&&e.texSubImage2D(n.TEXTURE_2D,nt,0,0,j.width,j.height,ht,Tt,j.data):e.texImage2D(n.TEXTURE_2D,nt,I,j.width,j.height,0,ht,Tt,j.data)}else if(E.isDataArrayTexture)if(rt){if(mt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Vt,I,J.width,J.height,J.depth),_t)if(E.layerUpdates.size>0){let nt=Kd(J.width,J.height,E.format,E.type);for(let jt of E.layerUpdates){let It=J.data.subarray(jt*nt/J.data.BYTES_PER_ELEMENT,(jt+1)*nt/J.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,jt,J.width,J.height,1,ht,Tt,It)}E.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,J.width,J.height,J.depth,ht,Tt,J.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,I,J.width,J.height,J.depth,0,ht,Tt,J.data);else if(E.isData3DTexture)rt?(mt&&e.texStorage3D(n.TEXTURE_3D,Vt,I,J.width,J.height,J.depth),_t&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,J.width,J.height,J.depth,ht,Tt,J.data)):e.texImage3D(n.TEXTURE_3D,0,I,J.width,J.height,J.depth,0,ht,Tt,J.data);else if(E.isFramebufferTexture){if(mt)if(rt)e.texStorage2D(n.TEXTURE_2D,Vt,I,J.width,J.height);else{let nt=J.width,jt=J.height;for(let It=0;It<Vt;It++)e.texImage2D(n.TEXTURE_2D,It,I,nt,jt,0,ht,Tt,null),nt>>=1,jt>>=1}}else if(E.isHTMLTexture){if(typeof n.texElementSubImage2D=="function"){let nt=n.canvas;if(nt.getAttribute("content")!=="drawable"&&nt.setAttribute("content","drawable"),J.hasAttribute("drawable")||J.setAttribute("drawable",""),J.parentNode!==nt){nt.appendChild(J),u.add(E),nt.onpaint=Zt=>{let Ge=Zt.changedElements;for(let Vi of u)Ge.includes(Vi.image)&&(Vi.needsUpdate=!0)},nt.requestPaint();return}let jt;try{jt=nt.getElementImageDefaultSize(J)}catch(Zt){if(Zt.name!=="InvalidStateError")throw Zt;nt.requestPaint();return}let It=Math.ceil(jt.width),vt=Math.ceil(jt.height);if(It===0||vt===0)return;(mt||C.__width!==It||C.__height!==vt)&&(e.texImage2D(n.TEXTURE_2D,0,n.RGBA8,It,vt,0,n.RGBA,n.UNSIGNED_BYTE,null),C.__width=It,C.__height=vt),n.texElementSubImage2D(n.TEXTURE_2D,0,0,0,J,{width:It,height:vt}),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(it.length>0){if(rt&&mt){let nt=Xt(it[0]);e.texStorage2D(n.TEXTURE_2D,Vt,I,nt.width,nt.height)}for(let nt=0,jt=it.length;nt<jt;nt++)j=it[nt],rt?_t&&e.texSubImage2D(n.TEXTURE_2D,nt,0,0,ht,Tt,j):e.texImage2D(n.TEXTURE_2D,nt,I,ht,Tt,j);E.generateMipmaps=!1}else if(rt){if(mt){let nt=Xt(J);e.texStorage2D(n.TEXTURE_2D,Vt,I,nt.width,nt.height)}_t&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,ht,Tt,J)}else e.texImage2D(n.TEXTURE_2D,0,I,ht,Tt,J);y(E)&&E.mipmapsAutoUpdate===!0&&b(et),dt.__version=lt.version,E.onUpdate&&E.onUpdate(E)}C.__version=E.version}function wt(C,E,G){if(E.image.length!==6)return;let et=he(C,E),K=E.source;e.bindTexture(n.TEXTURE_CUBE_MAP,C.__webglTexture,n.TEXTURE0+G);let lt=i.get(K);if(K.version!==lt.__version||et===!0){e.activeTexture(n.TEXTURE0+G);let dt=le.getPrimaries(le.workingColorSpace),Z=E.colorSpace===an?null:le.getPrimaries(E.colorSpace),J=E.colorSpace===an||dt===Z?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,E.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),e.pixelStorei(n.UNPACK_ALIGNMENT,E.unpackAlignment),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,J);let ht=E.isCompressedTexture||E.image[0].isCompressedTexture,Tt=E.image[0]&&E.image[0].isDataTexture,I=[];for(let vt=0;vt<6;vt++)!ht&&!Tt?I[vt]=v(E.image[vt],!0,s.maxCubemapSize):I[vt]=Tt?E.image[vt].image:E.image[vt],I[vt]=kt(E,I[vt]);let j=I[0],it=r.convert(E.format,E.colorSpace),rt=r.convert(E.type),mt=M(E.internalFormat,it,rt,E.normalized,E.colorSpace),_t=E.isVideoTexture!==!0,Vt=lt.__version===void 0||et===!0,nt=K.dataReady,jt=w(E,j);Qt(n.TEXTURE_CUBE_MAP,E);let It;if(E.isDepthTexture){if(mt=_(E.format===wn,E.type),Vt)if(_t)e.texStorage2D(n.TEXTURE_CUBE_MAP,1,mt,j.width,j.height);else for(let vt=0;vt<6;vt++)e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,mt,j.width,j.height,0,it,rt,null)}else if(ht){_t&&Vt&&e.texStorage2D(n.TEXTURE_CUBE_MAP,jt,mt,j.width,j.height);for(let vt=0;vt<6;vt++){It=I[vt].mipmaps;for(let Zt=0;Zt<It.length;Zt++){let Ge=It[Zt];E.format!==rn?it!==null?_t?nt&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Zt,0,0,Ge.width,Ge.height,it,Ge.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Zt,mt,Ge.width,Ge.height,0,Ge.data):Gt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):_t?nt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Zt,0,0,Ge.width,Ge.height,it,rt,Ge.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Zt,mt,Ge.width,Ge.height,0,it,rt,Ge.data)}}}else{if(It=E.mipmaps,_t&&Vt){It.length>0&&jt++;let vt=Xt(I[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,jt,mt,vt.width,vt.height)}for(let vt=0;vt<6;vt++)if(Tt){_t?nt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,0,0,I[vt].width,I[vt].height,it,rt,I[vt].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,mt,I[vt].width,I[vt].height,0,it,rt,I[vt].data);for(let Zt=0;Zt<It.length;Zt++){let Vi=It[Zt].image[vt].image;_t?nt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Zt+1,0,0,Vi.width,Vi.height,it,rt,Vi.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Zt+1,mt,Vi.width,Vi.height,0,it,rt,Vi.data)}}else{_t?nt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,0,0,it,rt,I[vt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,mt,it,rt,I[vt]);for(let Zt=0;Zt<It.length;Zt++){let Ge=It[Zt];_t?nt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Zt+1,0,0,it,rt,Ge.image[vt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Zt+1,mt,it,rt,Ge.image[vt])}}}y(E)&&E.mipmapsAutoUpdate===!0&&b(n.TEXTURE_CUBE_MAP),lt.__version=K.version,E.onUpdate&&E.onUpdate(E)}C.__version=E.version}function pt(C,E,G,et,K,lt){let dt=r.convert(G.format,G.colorSpace),Z=r.convert(G.type),J=M(G.internalFormat,dt,Z,G.normalized,G.colorSpace),ht=i.get(E),Tt=i.get(G);if(Tt.__renderTarget=E,!ht.__hasExternalTextures){let I=Math.max(1,E.width>>lt),j=Math.max(1,E.height>>lt);K===n.TEXTURE_3D||K===n.TEXTURE_2D_ARRAY?e.texImage3D(K,lt,J,I,j,E.depth,0,dt,Z,null):e.texImage2D(K,lt,J,I,j,0,dt,Z,null)}e.bindFramebuffer(n.FRAMEBUFFER,C),ot(E)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,et,K,Tt.__webglTexture,0,ye(E)):(K===n.TEXTURE_2D||K>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&K<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,et,K,Tt.__webglTexture,lt),e.bindFramebuffer(n.FRAMEBUFFER,null)}function $t(C,E,G){if(n.bindRenderbuffer(n.RENDERBUFFER,C),E.depthBuffer){let et=E.depthTexture,K=et&&et.isDepthTexture?et.type:null,lt=_(E.stencilBuffer,K),dt=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;ot(E)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ye(E),lt,E.width,E.height):G?n.renderbufferStorageMultisample(n.RENDERBUFFER,ye(E),lt,E.width,E.height):n.renderbufferStorage(n.RENDERBUFFER,lt,E.width,E.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,dt,n.RENDERBUFFER,C)}else{let et=E.textures;for(let K=0;K<et.length;K++){let lt=et[K],dt=r.convert(lt.format,lt.colorSpace),Z=r.convert(lt.type),J=M(lt.internalFormat,dt,Z,lt.normalized,lt.colorSpace);ot(E)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ye(E),J,E.width,E.height):G?n.renderbufferStorageMultisample(n.RENDERBUFFER,ye(E),J,E.width,E.height):n.renderbufferStorage(n.RENDERBUFFER,J,E.width,E.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Pt(C,E,G){let et=E.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(n.FRAMEBUFFER,C),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let K=i.get(E.depthTexture);K.__renderTarget=E;let lt=et?E.depthTexture.image[0]:E.depthTexture.image;(!K.__webglTexture||lt.width!==E.width||lt.height!==E.height)&&(lt.width=E.width,lt.height=E.height,E.depthTexture.needsUpdate=!0),et?xt(E.depthTexture,0):gt(E.depthTexture,0);let dt=K.__webglTexture,Z=ye(E),J=et?n.TEXTURE_CUBE_MAP_POSITIVE_X+G:n.TEXTURE_2D,ht=E.depthTexture.format===wn?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(E.depthTexture.format===xn)ot(E)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ht,J,dt,0,Z):n.framebufferTexture2D(n.FRAMEBUFFER,ht,J,dt,0);else if(E.depthTexture.format===wn)ot(E)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ht,J,dt,0,Z):n.framebufferTexture2D(n.FRAMEBUFFER,ht,J,dt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ie(C){let E=i.get(C),G=C.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==C.depthTexture){let et=C.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),et){let K=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,et.removeEventListener("dispose",K)};et.addEventListener("dispose",K),E.__depthDisposeCallback=K}E.__boundDepthTexture=et}if(C.depthTexture&&!E.__autoAllocateDepthBuffer)if(G)for(let et=0;et<6;et++)Pt(E.__webglFramebuffer[et],C,et);else C.texture.mipmaps.length>0?Pt(E.__webglFramebuffer[0],C,0):Pt(E.__webglFramebuffer,C,0);else if(G){E.__webglDepthbuffer=[];for(let et=0;et<6;et++)if(e.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer[et]),E.__webglDepthbuffer[et]===void 0)E.__webglDepthbuffer[et]=n.createRenderbuffer(),$t(E.__webglDepthbuffer[et],C,!1);else{let K=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,lt=E.__webglDepthbuffer[et];n.bindRenderbuffer(n.RENDERBUFFER,lt),n.framebufferRenderbuffer(n.FRAMEBUFFER,K,n.RENDERBUFFER,lt)}}else if(C.texture.mipmaps.length>0?e.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=n.createRenderbuffer(),$t(E.__webglDepthbuffer,C,!1);else{let K=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,lt=E.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,lt),n.framebufferRenderbuffer(n.FRAMEBUFFER,K,n.RENDERBUFFER,lt)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function ae(C,E,G){let et=i.get(C);E!==void 0&&pt(et.__webglFramebuffer,C,C.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),G!==void 0&&ie(C)}function pe(C){let E=C.texture,G=i.get(C),et=i.get(E);C.addEventListener("dispose",O),R(C);let K=C.textures,lt=C.isWebGLCubeRenderTarget===!0,dt=K.length>1;if(dt||(et.__webglTexture===void 0&&(et.__webglTexture=n.createTexture()),et.__version=E.version,a.memory.textures++),lt){G.__webglFramebuffer=[];for(let Z=0;Z<6;Z++)if(E.mipmaps.length>0){G.__webglFramebuffer[Z]=[];for(let J=0;J<E.mipmaps.length;J++)G.__webglFramebuffer[Z][J]=n.createFramebuffer()}else G.__webglFramebuffer[Z]=n.createFramebuffer()}else{if(E.mipmaps.length>0){G.__webglFramebuffer=[];for(let Z=0;Z<E.mipmaps.length;Z++)G.__webglFramebuffer[Z]=n.createFramebuffer()}else G.__webglFramebuffer=n.createFramebuffer();if(dt)for(let Z=0,J=K.length;Z<J;Z++){let ht=i.get(K[Z]);ht.__webglTexture===void 0&&(ht.__webglTexture=n.createTexture(),a.memory.textures++)}if(C.samples>0&&ot(C)===!1){G.__webglMultisampledFramebuffer=n.createFramebuffer(),G.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let Z=0;Z<K.length;Z++){let J=K[Z];G.__webglColorRenderbuffer[Z]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,G.__webglColorRenderbuffer[Z]);let ht=r.convert(J.format,J.colorSpace),Tt=r.convert(J.type),I=M(J.internalFormat,ht,Tt,J.normalized,J.colorSpace,C.isXRRenderTarget===!0),j=ye(C);n.renderbufferStorageMultisample(n.RENDERBUFFER,j,I,C.width,C.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Z,n.RENDERBUFFER,G.__webglColorRenderbuffer[Z])}n.bindRenderbuffer(n.RENDERBUFFER,null),C.depthBuffer&&(G.__webglDepthRenderbuffer=n.createRenderbuffer(),$t(G.__webglDepthRenderbuffer,C,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(lt){e.bindTexture(n.TEXTURE_CUBE_MAP,et.__webglTexture),Qt(n.TEXTURE_CUBE_MAP,E);for(let Z=0;Z<6;Z++)if(E.mipmaps.length>0)for(let J=0;J<E.mipmaps.length;J++)pt(G.__webglFramebuffer[Z][J],C,E,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,J);else pt(G.__webglFramebuffer[Z],C,E,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0);y(E)?b(n.TEXTURE_CUBE_MAP):E.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),e.unbindTexture()}else if(dt){for(let Z=0,J=K.length;Z<J;Z++){let ht=K[Z],Tt=i.get(ht),I=n.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(I=C.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(I,Tt.__webglTexture),Qt(I,ht),pt(G.__webglFramebuffer,C,ht,n.COLOR_ATTACHMENT0+Z,I,0),y(ht)&&b(I)}e.unbindTexture()}else{let Z=n.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(Z=C.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(Z,et.__webglTexture),Qt(Z,E),E.mipmaps.length>0)for(let J=0;J<E.mipmaps.length;J++)pt(G.__webglFramebuffer[J],C,E,n.COLOR_ATTACHMENT0,Z,J);else pt(G.__webglFramebuffer,C,E,n.COLOR_ATTACHMENT0,Z,0);y(E)?b(Z):E.mipmaps.length>0&&n.texParameteri(Z,n.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),e.unbindTexture()}C.depthBuffer&&ie(C)}function B(C){let E=C.textures;for(let G=0,et=E.length;G<et;G++){let K=E[G];if(y(K)&&K.mipmapsAutoUpdate===!0){let lt=S(C),dt=i.get(K).__webglTexture;e.bindTexture(lt,dt),b(lt),e.unbindTexture()}}}let He=[];function ne(C){if(C.samples>0){if(ot(C)===!1){let E=C.textures,G=C.width,et=C.height,K=n.COLOR_BUFFER_BIT,lt=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,dt=i.get(C),Z=E.length>1;if(Z)for(let ht=0;ht<E.length;ht++)e.bindFramebuffer(n.FRAMEBUFFER,dt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ht,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,dt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ht,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,dt.__webglMultisampledFramebuffer),C.texture.mipmaps.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,dt.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,dt.__webglFramebuffer);for(let ht=0;ht<E.length;ht++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(K|=n.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(K|=n.STENCIL_BUFFER_BIT)),Z){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,dt.__webglColorRenderbuffer[ht]);let Tt=i.get(E[ht]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Tt,0)}n.blitFramebuffer(0,0,G,et,0,0,G,et,K,n.NEAREST),l===!0&&(He.length=0,He.push(n.COLOR_ATTACHMENT0+ht),C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&He.push(lt),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,He))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),Z)for(let ht=0;ht<E.length;ht++){e.bindFramebuffer(n.FRAMEBUFFER,dt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ht,n.RENDERBUFFER,dt.__webglColorRenderbuffer[ht]);let Tt=i.get(E[ht]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,dt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ht,n.TEXTURE_2D,Tt,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,dt.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&l){let E=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[E])}}}function ye(C){return Math.min(s.maxSamples,C.samples)}function ot(C){let E=i.get(C);return C.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function Fe(C){let E=a.render.frame;h.get(C)!==E&&(h.set(C,E),C.update())}function kt(C,E){let G=C.colorSpace,et=C.format,K=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||G!==da&&G!==an&&(le.getTransfer(G)===ge?(et!==rn||K!==Si)&&Gt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ht("WebGLTextures: Unsupported texture color space:",G)),E}function Xt(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=Lt,this.resetTextureUnits=X,this.getTextureUnits=tt,this.setTextureUnits=bt,this.setTexture2D=gt,this.setTexture2DArray=Et,this.setTexture3D=Dt,this.setTextureCube=xt,this.rebindTextures=ae,this.setupRenderTarget=pe,this.updateRenderTargetMipmap=B,this.updateMultisampleRenderTarget=ne,this.setupDepthRenderbuffer=ie,this.setupFrameBufferTexture=pt,this.useMultisampledRTT=ot,this.dispose=q}function Sy(n,t){function e(i,s=an){let r,a=le.getTransfer(s);if(i===Si)return n.UNSIGNED_BYTE;if(i===rc)return n.UNSIGNED_SHORT_4_4_4_4;if(i===ac)return n.UNSIGNED_SHORT_5_5_5_1;if(i===zd)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===kd)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Bd)return n.BYTE;if(i===Od)return n.SHORT;if(i===Cr)return n.UNSIGNED_SHORT;if(i===sc)return n.INT;if(i===nn)return n.UNSIGNED_INT;if(i===_i)return n.FLOAT;if(i===sn)return n.HALF_FLOAT;if(i===Hd)return n.ALPHA;if(i===Gd)return n.RGB;if(i===rn)return n.RGBA;if(i===xn)return n.DEPTH_COMPONENT;if(i===wn)return n.DEPTH_STENCIL;if(i===oc)return n.RED;if(i===lc)return n.RED_INTEGER;if(i===us)return n.RG;if(i===cc)return n.RG_INTEGER;if(i===hc)return n.RGBA_INTEGER;if(i===Va||i===Wa||i===qa||i===Xa)if(a===ge)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Va)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Wa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===qa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Xa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Va)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Wa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===qa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Xa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===dc||i===uc||i===fc||i===pc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===dc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===uc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===fc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===pc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===mc||i===gc||i===xc||i===_c||i===vc||i===Ya||i===yc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===mc||i===gc)return a===ge?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===xc)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===_c)return r.COMPRESSED_R11_EAC;if(i===vc)return r.COMPRESSED_SIGNED_R11_EAC;if(i===Ya)return r.COMPRESSED_RG11_EAC;if(i===yc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===bc||i===Mc||i===Sc||i===wc||i===Ec||i===Tc||i===Ac||i===Cc||i===Rc||i===Ic||i===Pc||i===Lc||i===Uc||i===Dc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===bc)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Mc)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Sc)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===wc)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Ec)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Tc)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Ac)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Cc)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Rc)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Ic)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Pc)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Lc)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Uc)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Dc)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Nc||i===Fc||i===Bc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===Nc)return a===ge?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Fc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Bc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Oc||i===zc||i===$a||i===kc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===Oc)return r.COMPRESSED_RED_RGTC1_EXT;if(i===zc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===$a)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===kc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Bs?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var wy=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Ey=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,fu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new Ma(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new Mi({vertexShader:wy,fragmentShader:Ey,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Bt(new si(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},pu=class extends _n{constructor(t,e){super();let i=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,p=null,m=null,x=typeof XRWebGLBinding<"u",f=new fu,g={},v=e.getContextAttributes(),y=null,b=null,S=[],M=[],_=new st,w=null,R=null,A=new ni;A.viewport=new Se;let P=new ni;P.viewport=new Se;let O=[A,P],N=new Ql,z=null,q=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let gt=S[$];return gt===void 0&&(gt=new mr,S[$]=gt),gt.getTargetRaySpace()},this.getControllerGrip=function($){let gt=S[$];return gt===void 0&&(gt=new mr,S[$]=gt),gt.getGripSpace()},this.getHand=function($){let gt=S[$];return gt===void 0&&(gt=new mr,S[$]=gt),gt.getHandSpace()};function U($){let gt=M.indexOf($.inputSource);if(gt===-1)return;let Et=S[gt];Et!==void 0&&(Et.update($.inputSource,$.frame,c||a),Et.dispatchEvent({type:$.type,data:$.inputSource}))}function D(){s.removeEventListener("select",U),s.removeEventListener("selectstart",U),s.removeEventListener("selectend",U),s.removeEventListener("squeeze",U),s.removeEventListener("squeezestart",U),s.removeEventListener("squeezeend",U),s.removeEventListener("end",D),s.removeEventListener("inputsourceschange",k);for(let $=0;$<S.length;$++){let gt=M[$];gt!==null&&(M[$]=null,S[$].disconnect(gt))}z=null,q=null,f.reset();for(let $ in g)delete g[$];if(t.setRenderTarget(y),p=null,d=null,u=null,s=null,b=null,Lt.stop(),i.isPresenting=!1,t.setPixelRatio(w),t.setSize(_.width,_.height,!1),R!==null){let $=R.camera;$.fov=R.fov,$.zoom=R.zoom,$.updateProjectionMatrix(),R=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){r=$,i.isPresenting===!0&&Gt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){o=$,i.isPresenting===!0&&Gt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function($){c=$},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function($){if(s=$,s!==null){if(y=t.getRenderTarget(),s.addEventListener("select",U),s.addEventListener("selectstart",U),s.addEventListener("selectend",U),s.addEventListener("squeeze",U),s.addEventListener("squeezestart",U),s.addEventListener("squeezeend",U),s.addEventListener("end",D),s.addEventListener("inputsourceschange",k),v.xrCompatible!==!0&&await e.makeXRCompatible(),w=t.getPixelRatio(),t.getSize(_),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let Et=null,Dt=null,xt=null;v.depth&&(xt=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Et=v.stencil?wn:xn,Dt=v.stencil?Bs:nn);let Nt={colorFormat:e.RGBA8,depthFormat:xt,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(Nt),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),b=new Ri(d.textureWidth,d.textureHeight,{format:rn,type:Si,depthTexture:new Yn(d.textureWidth,d.textureHeight,Dt,void 0,void 0,void 0,void 0,void 0,void 0,Et),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let Et={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,e,Et),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),b=new Ri(p.framebufferWidth,p.framebufferHeight,{format:rn,type:Si,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Lt.setContext(s),Lt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return f.getDepthTexture()};function k($){for(let gt=0;gt<$.removed.length;gt++){let Et=$.removed[gt],Dt=M.indexOf(Et);Dt>=0&&(M[Dt]=null,S[Dt].disconnect(Et))}for(let gt=0;gt<$.added.length;gt++){let Et=$.added[gt],Dt=M.indexOf(Et);if(Dt===-1){for(let Nt=0;Nt<S.length;Nt++)if(Nt>=M.length){M.push(Et),Dt=Nt;break}else if(M[Nt]===null){M[Nt]=Et,Dt=Nt;break}if(Dt===-1)break}let xt=S[Dt];xt&&xt.connect(Et)}}function H($,gt){gt===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(gt.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(s===null)return;let gt=$.near,Et=$.far;f.texture!==null&&(f.depthNear>0&&(gt=f.depthNear),f.depthFar>0&&(Et=f.depthFar)),N.near=P.near=A.near=gt,N.far=P.far=A.far=Et,(z!==N.near||q!==N.far)&&(s.updateRenderState({depthNear:N.near,depthFar:N.far}),z=N.near,q=N.far),N.layers.mask=$.layers.mask|6,A.layers.mask=N.layers.mask&-5,P.layers.mask=N.layers.mask&-3;let Dt=$.parent,xt=N.cameras;H(N,Dt);for(let Nt=0;Nt<xt.length;Nt++)H(xt[Nt],Dt);N.projectionMatrix.copy(A.projectionMatrix),N.projectionMatrixInverse.copy(A.projectionMatrixInverse),R===null&&$.isPerspectiveCamera&&(R={camera:$,fov:$.fov,zoom:$.zoom}),X($,N,Dt)};function X($,gt,Et){Et===null?$.matrix.copy(gt.matrixWorld):($.matrix.copy(Et.matrixWorld),$.matrix.invert(),$.matrix.multiply(gt.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(gt.projectionMatrix),$.projectionMatrixInverse.copy(gt.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=wl*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return N},this.getFoveation=function(){if(!(d===null&&p===null))return l},this.setFoveation=function($){l=$,d!==null&&(d.fixedFoveation=$),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=$)},this.hasDepthSensing=function(){return f.texture!==null},this.getDepthSensingMesh=function(){return f.getMesh(N)},this.getCameraTexture=function($){return g[$]};let tt=null;function bt($,gt){if(h=gt.getViewerPose(c||a),m=gt,h!==null){let Et=h.views;p!==null&&(t.setRenderTargetFramebuffer(b,p.framebuffer),t.setRenderTarget(b));let Dt=!1;Et.length!==N.cameras.length&&(N.cameras.length=0,Dt=!0);for(let zt=0;zt<Et.length;zt++){let Qt=Et[zt],he=null;if(p!==null)he=p.getViewport(Qt);else{let ct=u.getViewSubImage(d,Qt);he=ct.viewport,zt===0&&(t.setRenderTargetTextures(b,ct.colorTexture,ct.depthStencilTexture),t.setRenderTarget(b))}let Q=O[zt];Q===void 0&&(Q=new ni,Q.layers.enable(zt),Q.viewport=new Se,O[zt]=Q),Q.matrix.fromArray(Qt.transform.matrix),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.projectionMatrix.fromArray(Qt.projectionMatrix),Q.projectionMatrixInverse.copy(Q.projectionMatrix).invert(),Q.viewport.set(he.x,he.y,he.width,he.height),zt===0&&(N.matrix.copy(Q.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),Dt===!0&&N.cameras.push(Q)}let xt=s.enabledFeatures;if(xt&&xt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){u=i.getBinding();let zt=u.getDepthInformation(Et[0]);zt&&zt.isValid&&zt.texture&&f.init(zt,s.renderState)}if(xt&&xt.includes("camera-access")&&x){t.state.unbindTexture(),u=i.getBinding();for(let zt=0;zt<Et.length;zt++){let Qt=Et[zt].camera;if(Qt){let he=g[Qt];he||(he=new Ma,g[Qt]=he);let Q=u.getCameraImage(Qt);he.sourceTexture=Q}}}}for(let Et=0;Et<S.length;Et++){let Dt=M[Et],xt=S[Et];Dt!==null&&xt!==void 0&&xt.update(Dt,gt,c||a)}tt&&tt($,gt),gt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:gt}),m=null}let Lt=new dm;Lt.setAnimationLoop(bt),this.setAnimationLoop=function($){tt=$},this.dispose=function(){}}},Ty=new ce,bm=new Yt;bm.set(-1,0,0,0,1,0,0,0,1);function Ay(n,t){function e(f,g){f.matrixAutoUpdate===!0&&f.updateMatrix(),g.value.copy(f.matrix)}function i(f,g){g.color.getRGB(f.fogColor.value,jd(n)),g.isFog?(f.fogNear.value=g.near,f.fogFar.value=g.far):g.isFogExp2&&(f.fogDensity.value=g.density)}function s(f,g,v,y,b){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(f,g):g.isMeshLambertMaterial?(r(f,g),g.envMap&&(f.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(f,g),u(f,g)):g.isMeshPhongMaterial?(r(f,g),h(f,g),g.envMap&&(f.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(f,g),d(f,g),g.isMeshPhysicalMaterial&&p(f,g,b)):g.isMeshMatcapMaterial?(r(f,g),m(f,g)):g.isMeshDepthMaterial?r(f,g):g.isMeshDistanceMaterial?(r(f,g),x(f,g)):g.isMeshNormalMaterial?r(f,g):g.isLineBasicMaterial?(a(f,g),g.isLineDashedMaterial&&o(f,g)):g.isPointsMaterial?l(f,g,v,y):g.isSpriteMaterial?c(f,g):g.isShadowMaterial?(f.color.value.copy(g.color),f.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(f,g){f.opacity.value=g.opacity,g.color&&f.diffuse.value.copy(g.color),g.emissive&&f.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(f.map.value=g.map,e(g.map,f.mapTransform)),g.alphaMap&&(f.alphaMap.value=g.alphaMap,e(g.alphaMap,f.alphaMapTransform)),g.bumpMap&&(f.bumpMap.value=g.bumpMap,e(g.bumpMap,f.bumpMapTransform),f.bumpScale.value=g.bumpScale,g.side===ri&&(f.bumpScale.value*=-1)),g.normalMap&&(f.normalMap.value=g.normalMap,e(g.normalMap,f.normalMapTransform),f.normalScale.value.copy(g.normalScale),g.side===ri&&f.normalScale.value.negate()),g.displacementMap&&(f.displacementMap.value=g.displacementMap,e(g.displacementMap,f.displacementMapTransform),f.displacementScale.value=g.displacementScale,f.displacementBias.value=g.displacementBias),g.emissiveMap&&(f.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,f.emissiveMapTransform)),g.specularMap&&(f.specularMap.value=g.specularMap,e(g.specularMap,f.specularMapTransform)),g.alphaTest>0&&(f.alphaTest.value=g.alphaTest);let v=t.get(g),y=v.envMap,b=v.envMapRotation;y&&(f.envMap.value=y,f.envMapRotation.value.setFromMatrix4(Ty.makeRotationFromEuler(b)).transpose(),y.isCubeTexture&&y.isRenderTargetTexture===!1&&f.envMapRotation.value.premultiply(bm),f.reflectivity.value=g.reflectivity,f.ior.value=g.ior,f.refractionRatio.value=g.refractionRatio),g.lightMap&&(f.lightMap.value=g.lightMap,f.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,f.lightMapTransform)),g.aoMap&&(f.aoMap.value=g.aoMap,f.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,f.aoMapTransform))}function a(f,g){f.diffuse.value.copy(g.color),f.opacity.value=g.opacity,g.map&&(f.map.value=g.map,e(g.map,f.mapTransform))}function o(f,g){f.dashSize.value=g.dashSize,f.totalSize.value=g.dashSize+g.gapSize,f.scale.value=g.scale}function l(f,g,v,y){f.diffuse.value.copy(g.color),f.opacity.value=g.opacity,f.size.value=g.size*v,f.scale.value=y*.5,g.map&&(f.map.value=g.map,e(g.map,f.uvTransform)),g.alphaMap&&(f.alphaMap.value=g.alphaMap,e(g.alphaMap,f.alphaMapTransform)),g.alphaTest>0&&(f.alphaTest.value=g.alphaTest)}function c(f,g){f.diffuse.value.copy(g.color),f.opacity.value=g.opacity,f.rotation.value=g.rotation,g.map&&(f.map.value=g.map,e(g.map,f.mapTransform)),g.alphaMap&&(f.alphaMap.value=g.alphaMap,e(g.alphaMap,f.alphaMapTransform)),g.alphaTest>0&&(f.alphaTest.value=g.alphaTest)}function h(f,g){f.specular.value.copy(g.specular),f.shininess.value=Math.max(g.shininess,1e-4)}function u(f,g){g.gradientMap&&(f.gradientMap.value=g.gradientMap)}function d(f,g){f.metalness.value=g.metalness,g.metalnessMap&&(f.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,f.metalnessMapTransform)),f.roughness.value=g.roughness,g.roughnessMap&&(f.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,f.roughnessMapTransform)),g.envMap&&(f.envMapIntensity.value=g.envMapIntensity)}function p(f,g,v){f.ior.value=g.ior,g.diffuseRoughness>0&&(f.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(f.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,f.diffuseRoughnessMapTransform))),g.sheen>0&&(f.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),f.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(f.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,f.sheenColorMapTransform)),g.sheenRoughnessMap&&(f.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,f.sheenRoughnessMapTransform))),g.clearcoat>0&&(f.clearcoat.value=g.clearcoat,f.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(f.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,f.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(f.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,f.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(f.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,f.clearcoatNormalMapTransform),f.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===ri&&f.clearcoatNormalScale.value.negate())),g.dispersion>0&&(f.dispersion.value=g.dispersion),g.retroreflectivity>0&&(f.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(f.iridescence.value=g.iridescence,f.iridescenceIOR.value=g.iridescenceIOR,f.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,f.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(f.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,f.iridescenceMapTransform)),g.iridescenceThicknessMap&&(f.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,f.iridescenceThicknessMapTransform))),g.transmission>0&&(f.transmission.value=g.transmission,f.transmissionSamplerMap.value=v.texture,f.transmissionSamplerSize.value.set(v.width,v.height),g.transmissionMap&&(f.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,f.transmissionMapTransform)),f.thickness.value=g.thickness,g.thicknessMap&&(f.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,f.thicknessMapTransform)),f.attenuationDistance.value=g.attenuationDistance,f.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(f.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(f.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,f.anisotropyMapTransform))),f.specularIntensity.value=g.specularIntensity,f.specularColor.value.copy(g.specularColor),g.specularColorMap&&(f.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,f.specularColorMapTransform)),g.specularIntensityMap&&(f.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,f.specularIntensityMapTransform))}function m(f,g){g.matcap&&(f.matcap.value=g.matcap)}function x(f,g){let v=t.get(g).light;f.referencePosition.value.setFromMatrixPosition(v.matrixWorld),f.nearDistance.value=v.shadow.camera.near,f.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Cy(n,t,e,i){let s={},r={};function a(v,y){let b=y.program;i.uniformBlockBinding(v,b,s[v.id])}function o(v,y){let b=s[v.id];b===void 0&&(m(v),b=l(v),s[v.id]=b,v.addEventListener("dispose",f));let S=y.program;i.updateUBOMapping(v,S);let M=t.render.frame;r[v.id]!==M&&(c(v),r[v.id]=M)}function l(v){let y=n.createBuffer(),b=v.__size,S=v.usage;return n.bindBuffer(n.UNIFORM_BUFFER,y),n.bufferData(n.UNIFORM_BUFFER,b,S),n.bindBuffer(n.UNIFORM_BUFFER,null),y}function c(v){let y=s[v.id],b=v.uniforms,S=v.__cache;n.bindBuffer(n.UNIFORM_BUFFER,y);for(let M=0,_=b.length;M<_;M++){let w=b[M];if(Array.isArray(w))for(let R=0,A=w.length;R<A;R++)h(w[R],M,R,S);else h(w,M,0,S)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(v,y,b,S){if(d(v,y,b,S)===!0){let M=v.__offset,_=v.value;if(Array.isArray(_)){let w=0;for(let R=0;R<_.length;R++){let A=_[R],P=x(A,!0);u(A,v.__data,w),w+=P.storage/Float32Array.BYTES_PER_ELEMENT}}else u(_,v.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,M,v.__data)}}function u(v,y,b){typeof v=="number"||typeof v=="boolean"?y[b]=v:v.isMatrix3?(y[b]=v.elements[0],y[b+1]=v.elements[1],y[b+2]=v.elements[2],y[b+3]=0,y[b+4]=v.elements[3],y[b+5]=v.elements[4],y[b+6]=v.elements[5],y[b+7]=0,y[b+8]=v.elements[6],y[b+9]=v.elements[7],y[b+10]=v.elements[8],y[b+11]=0):ArrayBuffer.isView(v)?y.set(v.subarray(0,y.length-b),b):v.toArray(y,b)}function d(v,y,b,S){let M=v.value,_=y+"_"+b;if(Array.isArray(M)){S[_]===void 0&&(S[_]=[]);let w=S[_],R=!1;for(let A=0;A<M.length;A++)p(M[A],w,A)===!0&&(R=!0);return R}return p(M,S,_)}function p(v,y,b){if(y[b]===void 0)return typeof v=="number"||typeof v=="boolean"?y[b]=v:ArrayBuffer.isView(v)?y[b]=v.slice():y[b]=v.clone(),!0;{let S=y[b];if(typeof v=="number"||typeof v=="boolean"){if(S!==v)return y[b]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(S.equals(v)===!1)return S.copy(v),!0}}return!1}function m(v){let y=v.uniforms,b=0,S=16;for(let _=0,w=y.length;_<w;_++){let R=Array.isArray(y[_])?y[_]:[y[_]];for(let A=0,P=R.length;A<P;A++){let O=R[A],N=Array.isArray(O.value)?O.value:[O.value],z=Array.isArray(y[_])||Array.isArray(O.value),q=b;for(let D=0,k=N.length;D<k;D++){let H=N[D],X=x(H,z),tt=b%S,bt=tt%X.boundary,Lt=tt+bt;b+=bt,Lt!==0&&S-Lt<X.storage&&(b+=S-Lt),D===0&&(q=b),b+=X.storage}let U=O.type==="int"?Int32Array:O.type==="uint"?Uint32Array:Float32Array;O.__data=new U((b-q)/Float32Array.BYTES_PER_ELEMENT),O.__offset=q}}let M=b%S;return M>0&&(b+=S-M),v.__size=b,v.__cache={},this}function x(v,y){let b={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(b.boundary=4,b.storage=4):v.isVector2?(b.boundary=8,b.storage=8):v.isVector3||v.isColor?(b.boundary=16,b.storage=12):v.isVector4?(b.boundary=16,b.storage=16):v.isMatrix3?(b.boundary=16,b.storage=48):v.isMatrix4?(b.boundary=16,b.storage=64):v.isTexture?Gt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(b.boundary=16,b.storage=v.byteLength):Gt("WebGLRenderer: Unsupported uniform value type.",v),y===!0&&(b.boundary=16,b.storage=Math.ceil(b.storage/16)*16),b}function f(v){let y=v.target;y.removeEventListener("dispose",f),n.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function g(){for(let v in s)n.deleteBuffer(s[v]);s={},r={}}return{bind:a,update:o,dispose:g}}var Ry=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),En=null;function Iy(){return En===null&&(En=new _a(Ry,16,16,us,sn),En.name="DFG_LUT",En.minFilter=mi,En.magFilter=mi,En.wrapS=mn,En.wrapT=mn,En.generateMipmaps=!1,En.needsUpdate=!0),En}var Ir=class{constructor(t={}){let{canvas:e=Rp(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:p=Si}=t;this.isWebGLRenderer=!0;let m;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=i.getContextAttributes().alpha}else m=a;let x=p,f=new Set([hc,cc,lc]),g=new Set([Si,nn,Cr,Bs,rc,ac]),v=new Uint32Array(4),y=new Int32Array(4),b={textures:[],min:[],max:[],resolution:[],intensity:[]},S=null,M=null,_=[],w=[],R=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Sn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let A=this,P=!1,O=null,N=null,z=null,q=null;this._outputColorSpace=We;let U=0,D=0,k=null,H=-1,X=null,tt=new Se,bt=new Se,Lt=null,$=new Ft(0),gt=0,Et=e.width,Dt=e.height,xt=1,Nt=null,Ce=null,zt=new Se(0,0,Et,Dt),Qt=new Se(0,0,Et,Dt),he=!1,Q=new rs,ct=new Cl,at=!1,wt=!1,pt=new ce,$t=new L,Pt=new Se,ie={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ae=!1;function pe(){return k===null?xt:1}let B=i;function He(T,F){return e.getContext(T,F)}let ne,ye,ot,Fe,kt,Xt,C,E,G,et,K,lt,dt,Z,J,ht,Tt,I,j,it,rt,mt,_t;try{let T={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",jt,!1),e.addEventListener("webglcontextrestored",It,!1),e.addEventListener("webglcontextcreationerror",vt,!1),B===null){let F="webgl2";if(B=He(F,T),B===null)throw He(F)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Vt()}catch(T){throw e.removeEventListener("webglcontextlost",jt,!1),e.removeEventListener("webglcontextrestored",It,!1),e.removeEventListener("webglcontextcreationerror",vt,!1),Ht("WebGLRenderer: "+T.message),T}function Vt(){ne=new Hv(B),ne.init(),rt=new Sy(B,ne),ye=new Iv(B,ne,t,rt),ot=new by(B,ne),ye.reversedDepthBuffer&&d&&ot.buffers.depth.setReversed(!0),N=B.createFramebuffer(),z=B.createFramebuffer(),q=B.createFramebuffer(),Fe=new Wv(B),kt=new oy,Xt=new My(B,ne,ot,kt,ye,rt,Fe),C=new kv(A),E=new Vg(B),mt=new Cv(B,E),G=new Gv(B,E,Fe,mt),et=new Xv(B,G,E,mt,Fe),I=new qv(B,ye,Xt),J=new Pv(kt),K=new ay(A,C,ne,ye,mt,J),lt=new Ay(A,kt),dt=new cy,Z=new my(ne),Tt=new Av(A,C,ot,et,m,l),ht=new yy(A,et,ye),_t=new Cy(B,Fe,ye,ot),j=new Rv(B,ne,Fe),it=new Vv(B,ne,Fe),Fe.programs=K.programs,A.capabilities=ye,A.extensions=ne,A.properties=kt,A.renderLists=dt,A.shadowMap=ht,A.state=ot,A.info=Fe}x!==Si&&(R=new $v(x,e.width,e.height,o,s,r));let nt=new pu(A,B);this.xr=nt,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){let T=ne.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=ne.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return xt},this.setPixelRatio=function(T){T===void 0||T===xt||(xt=T,this.setSize(Et,Dt,!1))},this.getSize=function(T){return T.set(Et,Dt)},this.setSize=function(T,F,Y=!0){if(nt.isPresenting){Gt("WebGLRenderer: Can't change size while VR device is presenting.");return}Et=T,Dt=F,e.width=Math.floor(T*xt),e.height=Math.floor(F*xt),Y===!0&&(e.style.width=T+"px",e.style.height=F+"px"),R!==null&&R.setSize(e.width,e.height),this.setViewport(0,0,T,F)},this.getDrawingBufferSize=function(T){return T.set(Et*xt,Dt*xt).floor()},this.setDrawingBufferSize=function(T,F,Y){Et=T,Dt=F,xt=Y,e.width=Math.floor(T*Y),e.height=Math.floor(F*Y),R!==null&&R.setSize(e.width,e.height),this.setViewport(0,0,T,F)},this.setEffects=function(T){if(x===Si){Ht("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(T){for(let F=0;F<T.length;F++)if(T[F].isOutputPass===!0){Gt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}R.setEffects(T||[])},this.getCurrentViewport=function(T){return T.copy(tt)},this.getViewport=function(T){return T.copy(zt)},this.setViewport=function(T,F,Y,V){T.isVector4?zt.set(T.x,T.y,T.z,T.w):zt.set(T,F,Y,V),ot.viewport(tt.copy(zt).multiplyScalar(pe()).round())},this.getScissor=function(T){return T.copy(Qt)},this.setScissor=function(T,F,Y,V){T.isVector4?Qt.set(T.x,T.y,T.z,T.w):Qt.set(T,F,Y,V),ot.scissor(bt.copy(Qt).multiplyScalar(pe()).round())},this.getScissorTest=function(){return he},this.setScissorTest=function(T){ot.setScissorTest(he=T)},this.setOpaqueSort=function(T){Nt=T},this.setTransparentSort=function(T){Ce=T},this.getClearColor=function(T){return T.copy(Tt.getClearColor())},this.setClearColor=function(){Tt.setClearColor(...arguments)},this.getClearAlpha=function(){return Tt.getClearAlpha()},this.setClearAlpha=function(){Tt.setClearAlpha(...arguments)},this.clear=function(T=!0,F=!0,Y=!0){let V=0;if(T){let W=!1;if(k!==null){let ut=k.texture.format;W=f.has(ut)}if(W){let ut=k.texture.type,At=g.has(ut),ft=Tt.getClearColor(),Mt=Tt.getClearAlpha(),Ut=ft.r,qt=ft.g,oe=ft.b;At?(v[0]=Ut,v[1]=qt,v[2]=oe,v[3]=Mt,B.clearBufferuiv(B.COLOR,0,v)):(y[0]=Ut,y[1]=qt,y[2]=oe,y[3]=Mt,B.clearBufferiv(B.COLOR,0,y))}else V|=B.COLOR_BUFFER_BIT}F&&(V|=B.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Y&&(V|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),V!==0&&B.clear(V)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(T){T.setRenderer(this),O=T},this.dispose=function(){e.removeEventListener("webglcontextlost",jt,!1),e.removeEventListener("webglcontextrestored",It,!1),e.removeEventListener("webglcontextcreationerror",vt,!1),R!==null&&R.dispose(),Tt.dispose(),dt.dispose(),Z.dispose(),Xt.dispose(),kt.dispose(),C.dispose(),et.dispose(),G.dispose(),mt.dispose(),_t.dispose(),K.dispose(),nt.dispose(),nt.removeEventListener("sessionstart",$u),nt.removeEventListener("sessionend",ju),ys.stop()};function jt(T){T.preventDefault(),pa("WebGLRenderer: Context Lost."),P=!0}function It(){pa("WebGLRenderer: Context Restored."),P=!1;let T=Fe.autoReset,F=ht.enabled,Y=ht.autoUpdate,V=ht.needsUpdate,W=ht.type;Vt(),Fe.autoReset=T,ht.enabled=F,ht.autoUpdate=Y,ht.needsUpdate=V,ht.type=W}function vt(T){Ht("WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function Zt(T){let F=T.target;F.removeEventListener("dispose",Zt),Ge(F)}function Ge(T){Vi(T),kt.remove(T)}function Vi(T){let F=kt.get(T).programs;F!==void 0&&(F.forEach(function(Y){K.releaseProgram(Y)}),(T.isShaderMaterial||T.isNodeMaterial)&&K.releaseShaderCache(T))}this.renderBufferDirect=function(T,F,Y,V,W,ut){F===null&&(F=ie);let At=W.isMesh&&W.matrixWorld.determinantAffine()<0,ft=S0(T,F,Y,V,W);ot.setMaterial(V,At);let Mt=Y.index,Ut=1;if(V.wireframe===!0){if(Mt=G.getWireframeAttribute(Y),Mt===void 0)return;Ut=2}let qt=Y.drawRange,oe=Y.attributes.position,Rt=qt.start*Ut,se=(qt.start+qt.count)*Ut;ut!==null&&(Rt=Math.max(Rt,ut.start*Ut),se=Math.min(se,(ut.start+ut.count)*Ut)),Mt!==null?(Rt=Math.max(Rt,0),se=Math.min(se,Mt.count)):oe!=null&&(Rt=Math.max(Rt,0),se=Math.min(se,oe.count));let Be=se-Rt;if(Be<0||Be===1/0)return;mt.setup(W,V,ft,Y,Mt);let Te,be=j;if(Mt!==null&&(Te=E.get(Mt),be=it,be.setIndex(Te)),W.isMesh)V.wireframe===!0?(ot.setLineWidth(V.wireframeLinewidth*pe()),be.setMode(B.LINES)):be.setMode(B.TRIANGLES);else if(W.isLine){let ai=V.linewidth;ai===void 0&&(ai=1),ot.setLineWidth(ai*pe()),W.isLineSegments?be.setMode(B.LINES):W.isLineLoop?be.setMode(B.LINE_LOOP):be.setMode(B.LINE_STRIP)}else W.isPoints?be.setMode(B.POINTS):W.isSprite&&be.setMode(B.TRIANGLES);if(W.isBatchedMesh)if(ne.get("WEBGL_multi_draw"))be.renderMultiDraw(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount);else{let ai=W._multiDrawStarts,Ct=W._multiDrawCounts,fi=W._multiDrawCount,me=Mt?E.get(Mt).bytesPerElement:1,bs=kt.get(V).currentProgram.getUniforms();for(let oi=0;oi<fi;oi++)bs.setValue(B,"_gl_DrawID",oi),be.render(ai[oi]/me,Ct[oi])}else if(W.isInstancedMesh)be.renderInstances(Rt,Be,W.count);else if(Y.isInstancedBufferGeometry){let ai=Y._maxInstanceCount!==void 0?Y._maxInstanceCount:1/0,Ct=Math.min(Y.instanceCount,ai);be.renderInstances(Rt,Be,Ct)}else be.render(Rt,Be)};function Yu(T,F,Y,V){O!==null&&T.isNodeMaterial&&O.setObject(V,T),at===!0&&J.setState(T,Y,!1),T.transparent===!0&&T.side===ke&&T.forceSinglePass===!1?(T.side=ri,T.needsUpdate=!0,Xr(T,F,V),T.side=hs,T.needsUpdate=!0,Xr(T,F,V),T.side=ke):Xr(T,F,V)}this.compile=function(T,F,Y=null){Y===null&&(Y=T),O!==null&&O.renderStart(T,F,Y),M=Z.get(Y),M.init(F),w.push(M),Y.traverseVisible(function(W){W.isLight&&W.layers.test(F.layers)&&(M.pushLight(W),W.castShadow&&M.pushShadow(W))}),T!==Y&&T.traverseVisible(function(W){W.isLight&&W.layers.test(F.layers)&&(M.pushLight(W),W.castShadow&&M.pushShadow(W))}),M.setupLights(),O!==null&&O.updateLights(M.state.lightsArray),wt=this.localClippingEnabled,at=J.init(this.clippingPlanes,wt),at===!0&&J.setGlobalState(this.clippingPlanes,F),O!==null&&ht.render(M.state.shadowsArray,Y,F);let V=new Set;return T.traverse(function(W){if(!(W.isMesh||W.isPoints||W.isLine||W.isSprite))return;let ut=W.material;if(ut)if(Array.isArray(ut))for(let At=0;At<ut.length;At++){let ft=ut[At];Yu(ft,Y,F,W),V.add(ft)}else Yu(ut,Y,F,W),V.add(ut)}),M=w.pop(),O!==null&&O.renderEnd(),V},this.compileAsync=function(T,F,Y=null){let V=this.compile(T,F,Y);return new Promise(W=>{function ut(){if(V.forEach(function(At){let Mt=kt.get(At).currentProgram;(Mt===void 0||Mt.isReady())&&V.delete(At)}),V.size===0){W(T);return}setTimeout(ut,10)}ne.get("KHR_parallel_shader_compile")!==null?ut():setTimeout(ut,10)})};let Ph=null;function b0(T){Ph&&Ph(T)}function $u(){ys.stop()}function ju(){ys.start()}let ys=new dm;ys.setAnimationLoop(b0),typeof self<"u"&&ys.setContext(self),this.setAnimationLoop=function(T){Ph=T,nt.setAnimationLoop(T),T===null?ys.stop():ys.start()},nt.addEventListener("sessionstart",$u),nt.addEventListener("sessionend",ju),this.render=function(T,F){if(F!==void 0&&F.isCamera!==!0){Ht("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;O!==null&&O.renderStart(T,F);let Y=nt.enabled===!0&&nt.isPresenting===!0,V=R!==null&&(k===null||Y)&&R.begin(A,k);if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),nt.enabled===!0&&nt.isPresenting===!0&&(R===null||R.isCompositing()===!1)&&(nt.cameraAutoUpdate===!0&&nt.updateCamera(F),F=nt.getCamera()),T.isScene===!0&&T.onBeforeRender(A,T,F,k),M=Z.get(T,w.length),M.init(F),M.state.textureUnits=Xt.getTextureUnits(),w.push(M),pt.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),F.isArrayCamera?ct.setFromArrayCamera(F):Q.setFromProjectionMatrix(pt,Bi,F.reversedDepth),wt=this.localClippingEnabled,at=J.init(this.clippingPlanes,wt),S=dt.get(T,_.length),S.init(),_.push(S),this.info.render.frame++,nt.enabled===!0&&nt.isPresenting===!0){let At=A.xr.getDepthSensingMesh();At!==null&&Lh(At,F,-1/0,A.sortObjects)}Lh(T,F,0,A.sortObjects),S.finish(),O!==null&&O.updateLights(M.state.lightsArray),A.sortObjects===!0&&S.sort(Nt,Ce),ae=nt.enabled===!1||nt.isPresenting===!1||nt.hasDepthSensing()===!1,ae&&Tt.addToRenderList(S,T),this.info.autoReset===!0&&this.info.reset(),at===!0&&J.beginShadows();let W=M.state.shadowsArray;if(ht.render(W,T,F),at===!0&&J.endShadows(),(V&&R.hasRenderPass())===!1){let At=S.opaque,ft=S.transmissive;if(M.setupLights(),F.isArrayCamera){let Mt=F.cameras;if(ft.length>0)for(let Ut=0,qt=Mt.length;Ut<qt;Ut++){let oe=Mt[Ut];Ju(At,ft,T,oe)}ae&&Tt.render(T);for(let Ut=0,qt=Mt.length;Ut<qt;Ut++){let oe=Mt[Ut];Zu(S,T,oe,oe.viewport)}}else ft.length>0&&Ju(At,ft,T,F),ae&&Tt.render(T),Zu(S,T,F)}k!==null&&D===0&&(Xt.updateMultisampleRenderTarget(k),Xt.updateRenderTargetMipmap(k)),V&&R.end(A),T.isScene===!0&&T.onAfterRender(A,T,F),mt.resetDefaultState(),H=-1,X=null,w.pop(),w.length>0?(M=w[w.length-1],Xt.setTextureUnits(M.state.textureUnits),at===!0&&J.setGlobalState(A.clippingPlanes,M.state.camera)):M=null,_.pop(),_.length>0?S=_[_.length-1]:S=null,O!==null&&O.renderEnd()};function Lh(T,F,Y,V){if(T.visible===!1)return;if(T.layers.test(F.layers)){if(T.isGroup)Y=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(F);else if(T.isLight)M.pushLight(T),T.castShadow&&M.pushShadow(T);else if(T.isSprite){let At=F.isArrayCamera?ct:Q;if(!T.frustumCulled||T.intersectsFrustum(At)){V&&Pt.setFromMatrixPosition(T.matrixWorld).applyMatrix4(pt);let ft=et.update(T),Mt=T.material;Mt.visible&&S.push(T,ft,Mt,Y,Pt.z,null,F)}}else if(T.isMesh||T.isLine||T.isPoints){let At=F.isArrayCamera?ct:Q;if(!T.frustumCulled||T.intersectsFrustum(At)){let ft=et.update(T),Mt=T.material;if(V&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),Pt.copy(T.boundingSphere.center)):(ft.boundingSphere===null&&ft.computeBoundingSphere(),Pt.copy(ft.boundingSphere.center)),Pt.applyMatrix4(T.matrixWorld).applyMatrix4(pt)),Array.isArray(Mt)){let Ut=ft.groups;for(let qt=0,oe=Ut.length;qt<oe;qt++){let Rt=Ut[qt],se=Mt[Rt.materialIndex];se&&se.visible&&S.push(T,ft,se,Y,Pt.z,Rt,F)}}else Mt.visible&&S.push(T,ft,Mt,Y,Pt.z,null,F)}}}let ut=T.children;for(let At=0,ft=ut.length;At<ft;At++)Lh(ut[At],F,Y,V)}function Zu(T,F,Y,V){let{opaque:W,transmissive:ut,transparent:At}=T;M.setupLightsView(Y),at===!0&&J.setGlobalState(A.clippingPlanes,Y),V&&ot.viewport(tt.copy(V)),W.length>0&&yo(W,F,Y),ut.length>0&&yo(ut,F,Y),At.length>0&&yo(At,F,Y),ot.buffers.depth.setTest(!0),ot.buffers.depth.setMask(!0),ot.buffers.color.setMask(!0),ot.setPolygonOffset(!1)}function Ju(T,F,Y,V){if((Y.isScene===!0?Y.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[V.id]===void 0){let Rt=ne.has("EXT_color_buffer_half_float")||ne.has("EXT_color_buffer_float");M.state.transmissionRenderTarget[V.id]=new Ri(1,1,{generateMipmaps:!0,type:Rt?sn:Si,minFilter:Fs,samples:Math.max(4,ye.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:le.workingColorSpace})}let ut=M.state.transmissionRenderTarget[V.id],At=V.viewport||tt;ut.setSize(At.z*A.transmissionResolutionScale,At.w*A.transmissionResolutionScale);let ft=A.getRenderTarget(),Mt=A.getActiveCubeFace(),Ut=A.getActiveMipmapLevel();A.setRenderTarget(ut),A.getClearColor($),gt=A.getClearAlpha(),gt<1&&A.setClearColor(16777215,.5),A.clear(),ae&&Tt.render(Y);let qt=A.toneMapping;A.toneMapping=Sn;let oe=V.viewport;if(V.viewport!==void 0&&(V.viewport=void 0),M.setupLightsView(V),at===!0&&J.setGlobalState(A.clippingPlanes,V),yo(T,Y,V),Xt.updateMultisampleRenderTarget(ut),Xt.updateRenderTargetMipmap(ut),ne.has("WEBGL_multisampled_render_to_texture")===!1){let Rt=!1;for(let se=0,Be=F.length;se<Be;se++){let Te=F[se],{object:be,geometry:ai,material:Ct,group:fi}=Te;if(Ct.side===ke&&be.layers.test(V.layers)){let me=Ct.side;Ct.side=ri,Ct.needsUpdate=!0,Ku(be,Y,V,ai,Ct,fi),Ct.side=me,Ct.needsUpdate=!0,Rt=!0}}Rt===!0&&(Xt.updateMultisampleRenderTarget(ut),Xt.updateRenderTargetMipmap(ut))}A.setRenderTarget(ft,Mt,Ut),A.setClearColor($,gt),oe!==void 0&&(V.viewport=oe),A.toneMapping=qt}function yo(T,F,Y){let V=F.isScene===!0?F.overrideMaterial:null;for(let W=0,ut=T.length;W<ut;W++){let At=T[W],{object:ft,geometry:Mt,group:Ut}=At,qt=At.material;qt.allowOverride===!0&&V!==null&&(qt=V),ft.layers.test(Y.layers)&&Ku(ft,F,Y,Mt,qt,Ut)}}function Ku(T,F,Y,V,W,ut){O!==null&&W.isNodeMaterial&&O.setObject(T,W),T.onBeforeRender(A,F,Y,V,W,ut),T.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),W.onBeforeRender(A,F,Y,V,T,ut),W.transparent===!0&&W.side===ke&&W.forceSinglePass===!1?(W.side=ri,W.needsUpdate=!0,A.renderBufferDirect(Y,F,V,W,T,ut),W.side=hs,W.needsUpdate=!0,A.renderBufferDirect(Y,F,V,W,T,ut),W.side=ke):A.renderBufferDirect(Y,F,V,W,T,ut),T.onAfterRender(A,F,Y,V,W,ut)}function Qu(T){let F=0;for(let Y of T)Y.texture!==null&&F++;return F}function Xr(T,F,Y){F.isScene!==!0&&(F=ie);let V=kt.get(T),W=M.state.lights,ut=M.state.shadowsArray,At=W.state.version,ft=K.getParameters(T,W.state,ut,F,Y,M.state.lightProbeGridArray),Mt=K.getProgramCacheKey(ft),Ut=V.programs;V.environment=T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial?F.environment:null,V.fog=F.fog;let qt=T.isMeshStandardMaterial||T.isMeshLambertMaterial&&!T.envMap||T.isMeshPhongMaterial&&!T.envMap;V.envMap=C.get(T.envMap||V.environment,qt),V.envMapRotation=V.environment!==null&&T.envMap===null?F.environmentRotation:T.envMapRotation,Ut===void 0&&(T.addEventListener("dispose",Zt),Ut=new Map,V.programs=Ut,V.programVariants=new Map);let oe=Ut.get(Mt);if(oe!==void 0){if(V.currentProgram===oe&&V.lightsStateVersion===At)return ef(T,ft),oe}else ft.uniforms=K.getUniforms(T),O!==null&&T.isNodeMaterial&&O.build(T,Y,ft),T.onBeforeCompile(ft,A),oe=K.acquireProgram(ft,Mt),Ut.set(Mt,oe),V.uniforms=ft.uniforms;let Rt=V.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Rt.clippingPlanes=J.uniform),ef(T,ft),V.needsLights=E0(T),V.lightsStateVersion=At,V.needsLights&&(Rt.ambientLightColor.value=W.state.ambient,Rt.sunLights.value=W.state.sun,Rt.sunLightShadows.value=W.state.sunShadow,Rt.directionalLights.value=W.state.directional,Rt.directionalLightShadows.value=W.state.directionalShadow,Rt.spotLights.value=W.state.spot,Rt.spotLightShadows.value=W.state.spotShadow,Rt.rectAreaLights.value=W.state.rectArea,Rt.ltc_1.value=W.state.rectAreaLTC1,Rt.ltc_2.value=W.state.rectAreaLTC2,Rt.pointLights.value=W.state.point,Rt.pointLightShadows.value=W.state.pointShadow,Rt.hemisphereLights.value=W.state.hemi,Rt.sunShadowMatrix.value=W.state.sunShadowMatrix,Rt.sunShadowCascade.value=W.state.sunShadowCascade,Rt.directionalShadowMatrix.value=W.state.directionalShadowMatrix,Rt.spotLightMatrix.value=W.state.spotLightMatrix,Rt.spotLightMap.value=W.state.spotLightMap,Rt.pointShadowMatrix.value=W.state.pointShadowMatrix),V.numLightProbeGrids=Qu(M.state.lightProbeGridArray),V.currentProgram=oe,V.uniformsList=null,oe}function M0(T,F,Y,V,W){let ut=kt.get(T),At=ut.currentProgram.id+","+V+","+W,ft=ut.programVariants.get(At);return ft===void 0?(ft=Xr(T,F,Y),ut.programVariants.set(At,ft)):(ut.currentProgram=ft,ut.uniformsList=null,ut.outputColorSpace=V,ut.toneMapping=W),ft}function tf(T){if(T.uniformsList===null){let F=T.currentProgram.getUniforms();T.uniformsList=Rr.seqWithValue(F.seq,T.uniforms)}return T.uniformsList}function ef(T,F){let Y=kt.get(T);Y.outputColorSpace=F.outputColorSpace,Y.batching=F.batching,Y.batchingColor=F.batchingColor,Y.instancing=F.instancing,Y.instancingColor=F.instancingColor,Y.instancingMorph=F.instancingMorph,Y.skinning=F.skinning,Y.morphTargets=F.morphTargets,Y.morphNormals=F.morphNormals,Y.morphColors=F.morphColors,Y.morphTargetsCount=F.morphTargetsCount,Y.numClippingPlanes=F.numClippingPlanes,Y.numIntersection=F.numClipIntersection,Y.vertexAlphas=F.vertexAlphas,Y.vertexTangents=F.vertexTangents,Y.toneMapping=F.toneMapping}function S0(T,F,Y,V,W){F.isScene!==!0&&(F=ie),Xt.resetTextureUnits();let ut=F.fog,At=V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial?F.environment:null,ft=k===null?A.outputColorSpace:k.isXRRenderTarget===!0?k.texture.colorSpace:le.workingColorSpace,Mt=V.isMeshStandardMaterial||V.isMeshLambertMaterial&&!V.envMap||V.isMeshPhongMaterial&&!V.envMap,Ut=C.get(V.envMap||At,Mt),qt=V.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,oe=!!Y.attributes.tangent&&(!!V.normalMap||V.anisotropy>0),Rt=!!Y.morphAttributes.position,se=!!Y.morphAttributes.normal,Be=!!Y.morphAttributes.color,Te=Sn;V.toneMapped&&(k===null||k.isXRRenderTarget===!0)&&(Te=A.toneMapping);let be=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,ai=be!==void 0?be.length:0,Ct=kt.get(V),fi=M.state.lights;if(at===!0&&(wt===!0||T!==X)){let Re=T===X&&V.id===H;J.setState(V,T,Re)}let me=!1,bs=!1;V.version===Ct.__version?Ct.needsLights&&Ct.lightsStateVersion!==fi.state.version||W.isBatchedMesh&&Ct.batching===!1||!W.isBatchedMesh&&Ct.batching===!0||W.isBatchedMesh&&Ct.batchingColor===!0&&W._colorsTexture===null||W.isBatchedMesh&&Ct.batchingColor===!1&&W._colorsTexture!==null||W.isInstancedMesh&&Ct.instancing===!1||!W.isInstancedMesh&&Ct.instancing===!0||W.isSkinnedMesh&&Ct.skinning===!1||!W.isSkinnedMesh&&Ct.skinning===!0||W.isInstancedMesh&&Ct.instancingColor===!0&&W.instanceColor===null||W.isInstancedMesh&&Ct.instancingColor===!1&&W.instanceColor!==null||W.isInstancedMesh&&Ct.instancingMorph===!0&&W.morphTexture===null||W.isInstancedMesh&&Ct.instancingMorph===!1&&W.morphTexture!==null||Ct.envMap!==Ut||V.fog===!0&&Ct.fog!==ut||Ct.numClippingPlanes!==void 0&&(Ct.numClippingPlanes!==J.numPlanes||Ct.numIntersection!==J.numIntersection)||Ct.vertexAlphas!==qt||Ct.vertexTangents!==oe||Ct.morphTargets!==Rt||Ct.morphNormals!==se||Ct.morphColors!==Be||Ct.morphTargetsCount!==ai||Ct.numLightProbeGrids!==Qu(M.state.lightProbeGridArray)?me=!0:(Ct.outputColorSpace!==ft||Ct.toneMapping!==Te)&&(bs=!0):(me=!0,Ct.__version=V.version);let oi=Ct.currentProgram;(me===!0||bs===!0)&&(oi=bs===!0?M0(V,F,W,ft,Te):Xr(V,F,W),O&&V.isNodeMaterial&&O.onUpdateProgram(V,oi,Ct));let bo=!1,ts=!1,Ms=!1,de=oi.getUniforms(),ti=Ct.uniforms;if(ot.useProgram(oi.program)&&(bo=!0,ts=!0,Ms=!0),V.id!==H&&(H=V.id,ts=!0),bo||X!==T){ot.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),de.setValue(B,"projectionMatrix",T.projectionMatrix),de.setValue(B,"viewMatrix",T.matrixWorldInverse);let Ye=de.map.cameraPosition;Ye!==void 0&&Ye.setValue(B,$t.setFromMatrixPosition(T.matrixWorld)),ye.logarithmicDepthBuffer&&de.setValue(B,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(V.isMeshPhongMaterial||V.isMeshToonMaterial||V.isMeshLambertMaterial||V.isMeshBasicMaterial||V.isMeshStandardMaterial||V.isShaderMaterial)&&de.setValue(B,"isOrthographic",T.isOrthographicCamera===!0),X!==T&&(X=T,ts=!0,Ms=!0)}if(Ct.needsLights&&(fi.state.sunShadowMap.length>0&&de.setValue(B,"sunShadowMap",fi.state.sunShadowMap,Xt),fi.state.directionalShadowMap.length>0&&de.setValue(B,"directionalShadowMap",fi.state.directionalShadowMap,Xt),fi.state.spotShadowMap.length>0&&de.setValue(B,"spotShadowMap",fi.state.spotShadowMap,Xt),fi.state.pointShadowMap.length>0&&de.setValue(B,"pointShadowMap",fi.state.pointShadowMap,Xt)),W.isSkinnedMesh){de.setOptional(B,W,"bindMatrix"),de.setOptional(B,W,"bindMatrixInverse");let Re=W.skeleton;Re&&(Re.boneTexture===null&&Re.computeBoneTexture(),de.setValue(B,"boneTexture",Re.boneTexture,Xt))}W.isBatchedMesh&&(de.setOptional(B,W,"batchingTexture"),de.setValue(B,"batchingTexture",W._matricesTexture,Xt),de.setOptional(B,W,"batchingIdTexture"),de.setValue(B,"batchingIdTexture",W._indirectTexture,Xt),de.setOptional(B,W,"batchingColorTexture"),W._colorsTexture!==null&&de.setValue(B,"batchingColorTexture",W._colorsTexture,Xt));let Wi=Y.morphAttributes;if((Wi.position!==void 0||Wi.normal!==void 0||Wi.color!==void 0)&&I.update(W,Y,oi),(ts||Ct.receiveShadow!==W.receiveShadow)&&(Ct.receiveShadow=W.receiveShadow,de.setValue(B,"receiveShadow",W.receiveShadow)),(V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial)&&V.envMap===null&&F.environment!==null&&(ti.envMapIntensity.value=F.environmentIntensity),ti.dfgLUT!==void 0&&(ti.dfgLUT.value=Iy()),ts){if(de.setValue(B,"toneMappingExposure",A.toneMappingExposure),Ct.needsLights&&w0(ti,Ms),ut&&V.fog===!0&&lt.refreshFogUniforms(ti,ut),lt.refreshMaterialUniforms(ti,V,xt,Dt,M.state.transmissionRenderTarget[T.id]),Ct.needsLights&&Ct.numLightProbeGrids>0){let Re=b,Ye=0;for(let cn of M.state.lightProbeGridArray)cn.texture!==null&&(Re.textures[Ye]=cn.texture,Re.min[Ye]=cn.boundingBox.min,Re.max[Ye]=cn.boundingBox.max,Re.resolution[Ye]=cn.resolution,Re.intensity[Ye]=cn.intensity,Ye++);for(let cn in Re)Re[cn].length=Ye;ti.probesSH.value=Re.textures,ti.probesMin.value=Re.min,ti.probesMax.value=Re.max,ti.probesResolution.value=Re.resolution,ti.probesIntensity.value=Re.intensity}Rr.upload(B,tf(Ct),ti,Xt)}if(V.isShaderMaterial&&V.uniformsNeedUpdate===!0&&(Rr.upload(B,tf(Ct),ti,Xt),V.uniformsNeedUpdate=!1),V.isSpriteMaterial&&de.setValue(B,"center",W.center),de.setValue(B,"modelViewMatrix",W.modelViewMatrix),de.setValue(B,"normalMatrix",W.normalMatrix),de.setValue(B,"modelMatrix",W.matrixWorld),V.uniformsGroups!==void 0){let Re=V.uniformsGroups;for(let Ye=0,cn=Re.length;Ye<cn;Ye++){let sf=Re[Ye];_t.update(sf,oi),_t.bind(sf,oi)}}return oi}function w0(T,F){T.ambientLightColor.needsUpdate=F,T.sunLights.needsUpdate=F,T.sunLightShadows.needsUpdate=F,T.directionalLights.needsUpdate=F,T.directionalLightShadows.needsUpdate=F,T.pointLights.needsUpdate=F,T.pointLightShadows.needsUpdate=F,T.spotLights.needsUpdate=F,T.spotLightShadows.needsUpdate=F,T.rectAreaLights.needsUpdate=F,T.hemisphereLights.needsUpdate=F}function E0(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return U},this.getActiveMipmapLevel=function(){return D},this.getRenderTarget=function(){return k},this.setRenderTargetTextures=function(T,F,Y){let V=kt.get(T);V.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,V.__autoAllocateDepthBuffer===!1&&(V.__useRenderToTexture=!1),kt.get(T.texture).__webglTexture=F,kt.get(T.depthTexture).__webglTexture=V.__autoAllocateDepthBuffer?void 0:Y,V.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,F){let Y=kt.get(T);Y.__webglFramebuffer=F,Y.__useDefaultFramebuffer=F===void 0},this.setRenderTarget=function(T,F=0,Y=0){k=T,U=F,D=Y;let V=null,W=!1,ut=!1;if(T){let ft=kt.get(T);if(ft.__useDefaultFramebuffer!==void 0){ot.bindFramebuffer(B.FRAMEBUFFER,ft.__webglFramebuffer),tt.copy(T.viewport),bt.copy(T.scissor),Lt=T.scissorTest,ot.viewport(tt),ot.scissor(bt),ot.setScissorTest(Lt),H=-1;return}else if(ft.__webglFramebuffer===void 0)Xt.setupRenderTarget(T);else if(ft.__hasExternalTextures)Xt.rebindTextures(T,kt.get(T.texture).__webglTexture,kt.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let qt=T.depthTexture;if(ft.__boundDepthTexture!==qt){if(qt!==null&&kt.has(qt)&&(T.width!==qt.image.width||T.height!==qt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Xt.setupDepthRenderbuffer(T)}}let Mt=T.texture;(Mt.isData3DTexture||Mt.isDataArrayTexture||Mt.isCompressedArrayTexture)&&(ut=!0);let Ut=kt.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Ut[F])?V=Ut[F][Y]:V=Ut[F],W=!0):T.samples>0&&Xt.useMultisampledRTT(T)===!1?V=kt.get(T).__webglMultisampledFramebuffer:Array.isArray(Ut)?V=Ut[Y]:V=Ut,tt.copy(T.viewport),bt.copy(T.scissor),Lt=T.scissorTest}else tt.copy(zt).multiplyScalar(xt).round(),bt.copy(Qt).multiplyScalar(xt).round(),Lt=he;if(Y!==0&&(V=N),ot.bindFramebuffer(B.FRAMEBUFFER,V)&&ot.drawBuffers(T,V),ot.viewport(tt),ot.scissor(bt),ot.setScissorTest(Lt),W){let ft=kt.get(T.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+F,ft.__webglTexture,Y)}else if(ut){let ft=F;for(let Mt=0;Mt<T.textures.length;Mt++){let Ut=kt.get(T.textures[Mt]);B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0+Mt,Ut.__webglTexture,Y,ft)}}else if(T!==null&&Y!==0){let ft=kt.get(T.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,ft.__webglTexture,Y)}H=-1};function nf(T){let F=kt.get(T);return(F.__readFormat!==T.format||F.__readType!==T.type)&&(F.__readFormat=T.format,F.__readType=T.type,F.__formatReadable=ye.textureFormatReadable(T.format),F.__typeReadable=ye.textureTypeReadable(T.type)),F}this.readRenderTargetPixels=function(T,F,Y,V,W,ut,At,ft=0){if(!(T&&T.isWebGLRenderTarget)){Ht("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Mt=kt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&At!==void 0&&(Mt=Mt[At]),Array.isArray(Mt)&&(Mt=Mt[0]),Mt){let Ut=ot.getBoundFramebuffer(B.READ_FRAMEBUFFER);ot.bindFramebuffer(B.READ_FRAMEBUFFER,Mt);try{let qt=T.textures[ft],oe=qt.format,Rt=qt.type;T.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+ft);let se=nf(qt);if(se.__formatReadable===!1){Ht("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(se.__typeReadable===!1){Ht("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=T.width-V&&Y>=0&&Y<=T.height-W&&B.readPixels(F,Y,V,W,rt.convert(oe),rt.convert(Rt),ut)}finally{ot.bindFramebuffer(B.READ_FRAMEBUFFER,Ut)}}},this.readRenderTargetPixelsAsync=async function(T,F,Y,V,W,ut,At,ft=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Mt=kt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&At!==void 0&&(Mt=Mt[At]),Array.isArray(Mt)&&(Mt=Mt[0]),Mt)if(F>=0&&F<=T.width-V&&Y>=0&&Y<=T.height-W){let Ut=ot.getBoundFramebuffer(B.READ_FRAMEBUFFER);ot.bindFramebuffer(B.READ_FRAMEBUFFER,Mt);let qt=T.textures[ft],oe=qt.format,Rt=qt.type;T.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+ft);let se=nf(qt);if(se.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(se.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Be=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,Be),B.bufferData(B.PIXEL_PACK_BUFFER,ut.byteLength,B.STREAM_READ),B.readPixels(F,Y,V,W,rt.convert(oe),rt.convert(Rt),0),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),ot.bindFramebuffer(B.READ_FRAMEBUFFER,Ut);let Te=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await Pp(B,Te,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,Be),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,ut),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),B.deleteBuffer(Be),B.deleteSync(Te),ut}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,F=null,Y=0){let V=Math.pow(2,-Y),W=Math.floor(T.image.width*V),ut=Math.floor(T.image.height*V),At=F!==null?F.x:0,ft=F!==null?F.y:0;Xt.setTexture2D(T,0),ot.activeTexture(B.TEXTURE0),B.copyTexSubImage2D(B.TEXTURE_2D,Y,0,0,At,ft,W,ut),ot.unbindTexture()},this.copyTextureToTexture=function(T,F,Y=null,V=null,W=0,ut=0){let At,ft,Mt,Ut,qt,oe,Rt,se,Be,Te=T.isCompressedTexture?T.mipmaps[ut]:T.image;if(Y!==null)At=Y.max.x-Y.min.x,ft=Y.max.y-Y.min.y,Mt=Y.isBox3?Y.max.z-Y.min.z:1,Ut=Y.min.x,qt=Y.min.y,oe=Y.isBox3?Y.min.z:0;else{let de=Math.pow(2,-W);At=Math.floor(T.width*de),ft=Math.floor(T.height*de),T.isDataArrayTexture?Mt=Te.depth:T.isData3DTexture?Mt=Math.floor(Te.depth*de):Mt=1,Ut=0,qt=0,oe=0}V!==null?(Rt=V.x,se=V.y,Be=V.z):(Rt=0,se=0,Be=0);let be=rt.convert(F.format),ai=rt.convert(F.type),Ct;F.isData3DTexture?(Xt.setTexture3D(F,0),Ct=B.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(Xt.setTexture2DArray(F,0),Ct=B.TEXTURE_2D_ARRAY):(Xt.setTexture2D(F,0),Ct=B.TEXTURE_2D),ot.activeTexture(B.TEXTURE0),ot.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,F.flipY),ot.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),ot.pixelStorei(B.UNPACK_ALIGNMENT,F.unpackAlignment);let fi=ot.getParameter(B.UNPACK_ROW_LENGTH),me=ot.getParameter(B.UNPACK_IMAGE_HEIGHT),bs=ot.getParameter(B.UNPACK_SKIP_PIXELS),oi=ot.getParameter(B.UNPACK_SKIP_ROWS),bo=ot.getParameter(B.UNPACK_SKIP_IMAGES);ot.pixelStorei(B.UNPACK_ROW_LENGTH,Te.width),ot.pixelStorei(B.UNPACK_IMAGE_HEIGHT,Te.height),ot.pixelStorei(B.UNPACK_SKIP_PIXELS,Ut),ot.pixelStorei(B.UNPACK_SKIP_ROWS,qt),ot.pixelStorei(B.UNPACK_SKIP_IMAGES,oe);let ts=T.isDataArrayTexture||T.isData3DTexture,Ms=F.isDataArrayTexture||F.isData3DTexture;if(T.isDepthTexture){let de=kt.get(T),ti=kt.get(F),Wi=kt.get(de.__renderTarget),Re=kt.get(ti.__renderTarget);ot.bindFramebuffer(B.READ_FRAMEBUFFER,Wi.__webglFramebuffer),ot.bindFramebuffer(B.DRAW_FRAMEBUFFER,Re.__webglFramebuffer);for(let Ye=0;Ye<Mt;Ye++)ts&&(B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,kt.get(T).__webglTexture,W,oe+Ye),B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,kt.get(F).__webglTexture,ut,Be+Ye)),B.blitFramebuffer(Ut,qt,Ut+At,qt+ft,Rt,se,Rt+At,se+ft,B.DEPTH_BUFFER_BIT,B.NEAREST);ot.bindFramebuffer(B.READ_FRAMEBUFFER,null),ot.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else if(W!==0||T.isRenderTargetTexture||kt.has(T)){let de=kt.get(T),ti=kt.get(F);ot.bindFramebuffer(B.READ_FRAMEBUFFER,z),ot.bindFramebuffer(B.DRAW_FRAMEBUFFER,q);for(let Wi=0;Wi<Mt;Wi++)ts?B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,de.__webglTexture,W,oe+Wi):B.framebufferTexture2D(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,de.__webglTexture,W),Ms?B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,ti.__webglTexture,ut,Be+Wi):B.framebufferTexture2D(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,ti.__webglTexture,ut),W!==0?B.blitFramebuffer(Ut,qt,Ut+At,qt+ft,Rt,se,Rt+At,se+ft,B.COLOR_BUFFER_BIT,B.NEAREST):Ms?B.copyTexSubImage3D(Ct,ut,Rt,se,Be+Wi,Ut,qt,At,ft):B.copyTexSubImage2D(Ct,ut,Rt,se,Ut,qt,At,ft);ot.bindFramebuffer(B.READ_FRAMEBUFFER,null),ot.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else Ms?T.isDataTexture||T.isData3DTexture?B.texSubImage3D(Ct,ut,Rt,se,Be,At,ft,Mt,be,ai,Te.data):F.isCompressedArrayTexture?B.compressedTexSubImage3D(Ct,ut,Rt,se,Be,Te.width,Te.height,Mt,be,Te.data):B.texSubImage3D(Ct,ut,Rt,se,Be,At,ft,Mt,be,ai,Te):T.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,ut,Rt,se,At,ft,be,ai,Te.data):T.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,ut,Rt,se,Te.width,Te.height,be,Te.data):B.texSubImage2D(B.TEXTURE_2D,ut,Rt,se,At,ft,be,ai,Te);ot.pixelStorei(B.UNPACK_ROW_LENGTH,fi),ot.pixelStorei(B.UNPACK_IMAGE_HEIGHT,me),ot.pixelStorei(B.UNPACK_SKIP_PIXELS,bs),ot.pixelStorei(B.UNPACK_SKIP_ROWS,oi),ot.pixelStorei(B.UNPACK_SKIP_IMAGES,bo),ut===0&&F.generateMipmaps===!0&&F.mipmapsAutoUpdate===!0&&B.generateMipmap(Ct),ot.unbindTexture()},this.initRenderTarget=function(T){kt.get(T).__webglFramebuffer===void 0&&Xt.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?Xt.setTextureCube(T,0):T.isData3DTexture?Xt.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?Xt.setTexture2DArray(T,0):Xt.setTexture2D(T,0),ot.unbindTexture()},this.resetState=function(){U=0,D=0,k=null,ot.reset(),mt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Bi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=le._getDrawingBufferColorSpace(t),e.unpackColorSpace=le._getUnpackColorSpace()}};function fe(n,t=!1){let e=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},a={},o=n[0].morphTargetsRelative,l=new ue;l.morphTargetsRelative=o;let c=0;for(let h=0;h<n.length;++h){let u=n[h],d=0,p=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let m in u.attributes){if(!i.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+m+'" attribute exists among all geometries, or in none of them.'),null;r[m]===void 0&&(r[m]=[]),r[m].push(u.attributes[m]),d++}if(d!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let m in u.morphAttributes){if(!s.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(u.morphAttributes[m].length!==n[0].morphAttributes[m].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+m+'" morph attribute.'),null;a[m]===void 0&&(a[m]=[]),a[m].push(u.morphAttributes[m]),p++}if(p!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let m;if(e)m=u.index.count;else if(u.attributes.position!==void 0)m=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,m,h),c+=m}}if(e){let h=0,u=[];for(let d=0;d<n.length;++d){let p=n[d].index;for(let m=0;m<p.count;++m)u.push(p.getX(m)+h);h+=n[d].attributes.position.count}l.setIndex(u)}for(let h in r){let u=Mm(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in a){let u=a[h][0].length;if(u!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let d=0;d<u;++d){let p=[];for(let x=0;x<a[h].length;++x)p.push(a[h][x][d]);let m=Mm(p);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(m)}}}return l}function Mm(n){let t,e,i,s=-1,r=0;for(let c=0;c<n.length;++c){let h=n[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let u=h.isInterleavedBufferAttribute?_i:h.gpuType;if(s===-1&&(s=u),s!==u)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let a=new t(r),o=new Me(a,e,i),l=0;for(let c=0;c<n.length;++c){let h=n[c];if(h.isInterleavedBufferAttribute){let u=l/e;for(let d=0,p=h.count;d<p;d++)for(let m=0;m<e;m++){let x=h.getComponent(d,m);o.setComponent(d+u,m,x)}}else a.set(h.array,l);l+=h.count*e}return s!==void 0&&(o.gpuType=s),o}var Py=new Float64Array(1),B2=new Int32Array(Py.buffer);var to=new L;function ki(n,t,e,i,s,r){let a=2*Math.PI*s/4,o=Math.max(r-2*s,0),l=Math.PI/4;to.copy(t),to[i]=0,to.normalize();let c=.5*a/(a+o),h=1-to.angleTo(n)/l;return Math.sign(to[e])===1?h*c:o/(a+o)+c+c*(1-h)}var Zc=class n extends hi{constructor(t=1,e=1,i=1,s=2,r=.1){let a=s*2+1;if(r=Math.min(t/2,e/2,i/2,r),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:i,segments:s,radius:r},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let l=new L,c=new L,h=new L(t,e,i).divideScalar(2).subScalar(r),u=this.attributes.position.array,d=this.attributes.normal.array,p=this.attributes.uv.array,m=u.length/6,x=new L,f=.5/a;for(let g=0,v=0;g<u.length;g+=3,v+=2)switch(l.fromArray(u,g),c.copy(l),c.x-=Math.sign(c.x)*f,c.y-=Math.sign(c.y)*f,c.z-=Math.sign(c.z)*f,c.normalize(),u[g+0]=h.x*Math.sign(l.x)+c.x*r,u[g+1]=h.y*Math.sign(l.y)+c.y*r,u[g+2]=h.z*Math.sign(l.z)+c.z*r,d[g+0]=c.x,d[g+1]=c.y,d[g+2]=c.z,Math.floor(g/m)){case 0:x.set(1,0,0),p[v+0]=ki(x,c,"z","y",r,i),p[v+1]=1-ki(x,c,"y","z",r,e);break;case 1:x.set(-1,0,0),p[v+0]=1-ki(x,c,"z","y",r,i),p[v+1]=1-ki(x,c,"y","z",r,e);break;case 2:x.set(0,1,0),p[v+0]=1-ki(x,c,"x","z",r,t),p[v+1]=ki(x,c,"z","x",r,i);break;case 3:x.set(0,-1,0),p[v+0]=1-ki(x,c,"x","z",r,t),p[v+1]=1-ki(x,c,"z","x",r,i);break;case 4:x.set(0,0,1),p[v+0]=1-ki(x,c,"x","y",r,t),p[v+1]=1-ki(x,c,"y","x",r,e);break;case 5:x.set(0,0,-1),p[v+0]=ki(x,c,"x","y",r,t),p[v+1]=1-ki(x,c,"y","x",r,e);break}}static fromJSON(t){return new n(t.width,t.height,t.depth,t.segments,t.radius)}};var eo=[{id:"uvas",name:"Avenida de las Uvas",tag:"Salto del puente, t\xFAnel de luces y uvas gigantes",theme:"city",len:880,off:46,pts:[[90,0,-122],[20,0,-128],[-60,0,-122],[-120,0,-94],[-142,0,-40],[-120,2,8],[-70,6,24],[-20,9,16],[30,9,4],[80,6,-4],[126,2,14],[146,0,62],[116,0,108],[58,0,116],[18,0,86],[4,0,40],[-2,0,0],[-6,0,-38],[18,0,-72],[62,0,-74],[108,0,-62],[156,0,-78],[150,0,-122]],ft:[{t:"gap",at:[3,9,11],len:17},{t:"tunnel",at:[66,0,-74],len:62},{t:"roll",at:[-138,0,-62]},{t:"roll",at:[138,0,86],ph:2},{t:"ramp",at:[-66,0,-121],d:4.6},{t:"ramp",at:[62,0,116],d:-4.6}]},{id:"turron",name:"Puerto del Turr\xF3n",tag:"Subida al pico, salto del barranco y bolas de nieve",theme:"snow",len:860,off:40,pts:[[-70,0,104],[0,0,110],[76,1,104],[130,4,70],[124,8,24],[84,11,-2],[70,13,-40],[106,15,-74],[94,16,-120],[40,16,-132],[-20,10,-128],[-78,7,-112],[-114,5,-72],[-84,3,-34],[-34,2,-28],[-20,2,10],[-58,1,34],[-108,1,24],[-146,0,54],[-120,0,96]],ft:[{t:"gap",at:[8,13,-131],len:18},{t:"roll",at:[-62,2,-30]},{t:"roll",at:[-88,1,28],ph:3},{t:"roll",at:[128,6,46],ph:1},{t:"ramp",at:[70,1,105],d:4.6},{t:"ramp",at:[-96,6,-96],d:-4.6}]},{id:"cava",name:"Muelle del Cava",tag:"Vuelo en botella y gr\xFAas que se balancean",theme:"harbor",len:940,off:44,pts:[[-100,0,90],[-20,0,98],[60,0,92],[126,1,74],[150,3,20],[122,4,-30],[74,4,-46],[42,3,-84],[70,2,-122],[50,2,-150],[0,2,-150],[-60,2,-142],[-112,2,-120],[-138,1,-74],[-104,1,-38],[-56,1,-32],[-42,0,6],[-84,0,30],[-134,0,40],[-142,0,74]],ft:[{t:"cannon",at:[30,2,-152],to:[-84,2,-134]},{t:"pend",at:[144,2,-2]},{t:"pend",at:[-80,1,-33],ph:2},{t:"ramp",at:[58,0,92],d:-4.6},{t:"ramp",at:[66,4,-50],d:4.6}]}],Ly=(n,t,e,i,s)=>.5*(2*t+(e-n)*s+(2*n-5*t+4*e-i)*s*s+(3*t-n-3*e+i)*s*s*s);function gu(n,t){let e=n.length,i=[0];for(let o=0;o<e;o++){let l=n[o],c=n[(o+1)%e];i.push(i[o]+Math.hypot(c[0]-l[0],c[2]-l[2]))}let s=i[e],r=[],a=0;for(let o=0;o<t;o++){let l=s*o/t;for(;i[a+1]<l;)a++;let c=n[a],h=n[(a+1)%e],u=(l-i[a])/(i[a+1]-i[a]||1);r.push([c[0]+(h[0]-c[0])*u,c[1]+(h[1]-c[1])*u,c[2]+(h[2]-c[2])*u])}return{out:r,L:s}}var Sm=(n,t,e,i)=>{let s=n[(t-1+e)%e],r=n[t],a=n[(t+1)%e],o=(r[0]-s[0])/i,l=(r[2]-s[2])/i,c=(a[0]-r[0])/i,h=(a[2]-r[2])/i;return(o*h-l*c)/i},xu=new Map;function io(n,t=!1){let e=n+t;if(xu.has(e))return xu.get(e);let i=eo.find(y=>y.id===n)||eo[0],s=[],r=i.pts,a=r.length;for(let y=0;y<a;y++)for(let b=0;b<24;b++){let S=[0,1,2].map(M=>Ly(r[(y-1+a)%a][M],r[y][M],r[(y+1)%a][M],r[(y+2)%a][M],b/24));t&&(S[0]=-S[0]),S[1]=Math.max(0,S[1]),s.push(S)}let o=i.len,l=gu(s,o),c=o/l.L;s=l.out.map(y=>[y[0]*c,y[1],y[2]*c]);for(let y=0;y<400;y++){let b=0;for(let S=0;S<o;S++)b=Math.max(b,Math.abs(Sm(s,S,o,1)));if(y>12&&b<1/19)break;s=s.map((S,M)=>{let _=s[(M-1+o)%o],w=s[(M+1)%o];return S.map((R,A)=>R*.4+(_[A]+w[A])*.3)}),y%10===9&&(l=gu(s,o),c=o/l.L,s=l.out.map(S=>[S[0]*c,S[1],S[2]*c]))}l=gu(s,o),c=o/l.L,s=l.out.map(y=>[y[0]*c,y[1]+.35,y[2]*c]),s=s.map((y,b)=>s[(b+i.off)%o]);let h=s.map((y,b)=>Sm(s,b,o,1));for(let y=0;y<6;y++)h=h.map((b,S)=>(h[(S-1+o)%o]+2*b+h[(S+1)%o])/4);let u=s.map((y,b)=>{let S=s[(b-1+o)%o],M=s[(b+1)%o],_=M[0]-S[0],w=M[2]-S[2],R=Math.hypot(_,w);return[_/R,(M[1]-S[1])/R,w/R]}),d={id:i.id,name:i.name,tag:i.tag,theme:i.theme,mirror:t,L:o,p:s,tan:u,k:h},p=t?-1:1,m=y=>{let b=0,S=1e9;return s.forEach((M,_)=>{let w=(M[0]-y[0]*p)**2+(M[2]-y[2])**2+((M[1]-y[1])*4)**2;w<S&&(S=w,b=_)}),b};d.ramps=[],d.gaps=[],d.obst=[],d.tunnel=null,d.cannon=null;let x=[[o-26,o+16]];for(let y of i.ft){let b=m(y.at);if(y.t==="gap")d.gaps.push({a:b-y.len/2,b:b+y.len/2}),d.ramps.push({s:b-y.len/2,d:0,w:8+4.6,len:9,h:2,big:!0}),x.push([b-34,b+46]);else if(y.t==="ramp")d.ramps.push({s:b,d:y.d*p,w:2.7,len:6,h:1.5}),x.push([b-14,b+30]);else if(y.t==="cannon"){let S=m(y.to);S<b&&(S+=o),d.cannon={a:b,b:S,h:17},d.gaps.push({a:b+24,b:S-5}),x.push([b-14,S+24])}else y.t==="tunnel"?d.tunnel={a:b-y.len/2,b:b+y.len/2}:(d.obst.push({t:y.t,s:b,r:y.t==="roll"?2.5:2.3,ph:y.ph||0,id:d.obst.length}),x.push([b-9,b+9]))}d.inGap=y=>{let b=Le(y,o);return d.gaps.some(S=>Le(b-S.a,o)<S.b-S.a)};let f=y=>x.some(([b,S])=>Le(y-b,o)<S-b),g=y=>{let b=f(y%o)?50:0;for(let S=-6;S<14;S++)b+=Math.abs(h[(y+S+o)%o]);return b},v=(y,b)=>{let S=y,M=1e9;for(let _=Math.round(y);_<b;_++){let w=g(_%o);w<M&&(M=w,S=_)}return S%o};return d.boxes=[],[.1,.32,.55,.78].forEach(y=>{let b=v(o*y,o*(y+.12));[-6,-2,2,6].forEach(S=>d.boxes.push({s:b,d:S}))}),d.pads=[[.03,-4],[.24,4.5],[.46,-4],[.68,4],[.88,0]].map(([y,b])=>({s:v(o*y,o*(y+.07)),d:b*p})),xu.set(e,d),d}var Le=(n,t)=>(n%t+t)%t;function _e(n,t,e,i={}){let s=Le(t,n.L),r=Math.floor(s),a=s-r,o=(r+1)%n.L,l=n.p[r%n.L],c=n.p[o],h=n.tan[r%n.L],u=n.tan[o],d=h[0]+(u[0]-h[0])*a,p=h[2]+(u[2]-h[2])*a,m=Math.hypot(d,p)||1;return d/=m,p/=m,i.tx=d,i.tz=p,i.ty=h[1]+(u[1]-h[1])*a,i.x=l[0]+(c[0]-l[0])*a-p*e,i.y=l[1]+(c[1]-l[1])*a,i.z=l[2]+(c[2]-l[2])*a+d*e,i}var wm=(n,t)=>n.k[Math.floor(Le(t,n.L))%n.L],Ur=n=>({s:-5-Math.floor(n/4)*4.2-n%4*.7,d:[-5.4,-1.8,1.8,5.4][n%4]});function Em(n,t,e){for(let i of n.ramps){let s=Le(t-i.s+i.len,n.L);if(s<=i.len&&Math.abs(e-i.d)<i.w)return{r:i,y:i.h*s/i.len}}return null}function Dr(n,t,e={}){let i=t/1e3+n.ph;if(n.t==="roll")e.d=Math.sin(i*.95)*7.6,e.y=0,e.a=-e.d/n.r;else{let s=Math.sin(i*1.25)*.95;e.d=Math.sin(s)*11,e.y=11*(1-Math.cos(s))+.2,e.a=s}return e}var Tm=27,ve={BOOST:1,SHIELD:2,SPIN:4,DRIFTL:8,DRIFTR:16,FIN:32,OFF:64,ROCKET:128,SLOW:256,TRICK:512},Am=21,Jc={},Qc=(n,t)=>({s:n,d:t,h:0,v:0,st:0,drift:0,hold:0,charge:0,boost:0,spin:0,slow:0,rocket:0,shield:0,safe:0,y:0,vy:0,air:0,trick:0,fall:0,can:null,lock:!1,was:!1,item:null,roll:0,off:!1,boxT:{},padT:0,bumpT:0,fin:!1,stats:{wall:0,off:0,drift:0,boxes:0,turbo:0,hurt:0,trick:0,fall:0}});function th(n,t,e,i,s,r=1,a=()=>{},o=1,l=!1){for(let y of["boost","spin","slow","rocket","shield","safe","padT","bumpT"])n[y]>0&&(n[y]=Math.max(0,n[y]-e));let c=wm(i,n.s),h=n.rocket>0||n.fin;if(n.spin>0&&(t=0),h&&(t=0,o=1,l=!1),n.fall>0){if(n.fall-=e,n.vy-=Am*1.4*e,n.y+=n.vy*e,n.v*=1-e,n.s+=n.v*e,n.fall<=0){let y=i.gaps.find(b=>Le(n.s-b.a+25,i.L)<b.b-b.a+50)||{b:n.s};n.s+=Le(y.b+5-n.s+i.L/2,i.L)-i.L/2,n.d=0,n.h=0,n.v=9,n.y=4,n.vy=0,n.air=.01,n.fall=0,n.safe=2,a("back")}return}let u=i.cannon;if(u&&!n.can&&n.v>2&&n.y<3&&Le(n.s-u.a,i.L)<3&&(n.can={s:n.s,d:n.d,y:n.y},n.drift=0,n.spin=0,a("cannon")),n.can){let y=u.b-u.a,b=Math.min(1,(n.s-n.can.s)/y),S=M=>1-Math.exp(-e*M);n.v+=(56-n.v)*S(3),n.s+=n.v*e,n.d+=(0-n.d)*S(2.5)+t*e*5,n.d=Math.max(-6,Math.min(6,n.d)),n.h+=(t*.25-n.h)*S(6),n.y=Math.sin(Math.PI*Math.pow(b,.85))*u.h,n.air=1,n.was=l,b>=1&&(n.can=null,n.y=0,n.vy=0,n.air=0,ps(n,1.1),a("land"));return}let d=l&&!n.was;if(n.was=l,n.y>.5&&n.air&&d&&!n.trick&&!n.spin&&(n.trick=1,n.lock=!0,n.stats.trick++,a("trick")),l||(n.lock=!1),(n.lock||n.air)&&(l=!1),o<0&&n.v>.5&&(l=!0),n.st+=(t-n.st)*Math.min(1,e*15),!n.drift&&l&&o>0&&Math.abs(t)>.15&&n.v>11&&!n.spin&&!n.off&&!n.air&&(n.drift=Math.sign(t),n.charge=0,a("drift")),n.drift){let y=n.charge;n.charge+=e*(.7+.45*Math.abs(t)),n.stats.drift+=e,y<.6&&n.charge>=.6&&a("spark1"),y<1.5&&n.charge>=1.5&&a("spark2"),(!l||o<=0||n.spin||n.air||n.v<9)&&(n.charge>.6&&o>0&&!n.spin&&(ps(n,n.charge>1.5?1.35:.75),a("mini")),n.drift=0,n.charge=0,o>0&&(n.lock=l)),o>0&&(l=!1)}l&&o>0&&Math.abs(t)>.15&&!n.drift&&(l=n.v>13),n.off=!n.air&&Math.abs(n.d)>8+.4;let p=Tm*r;n.rocket>0?p*=1.6:n.boost>0?p*=1.36:(n.off&&(p*=.62),n.drift&&(p*=.97)),n.slow>0&&!n.rocket&&(p*=.62),n.fin&&(p=Tm*.62);let m=n.boost>0||n.rocket>0;!m&&!n.fin&&(p*=Math.max(0,o)),n.spin>0?n.v+=(Math.min(3,Math.max(0,n.v))-n.v)*Math.min(1,e*4):l&&!n.rocket?(n.boost=0,n.v=n.v>0?Math.max(0,n.v-40*e):Math.min(0,n.v+40*e)):o<0?n.v=Math.max(-9*Math.min(1,-o*1.2),n.v-15*e):n.v<0?n.v=Math.min(0,n.v+(o>0?34:14)*e):n.v<p?n.v=Math.min(p,n.v+(m?46:17)*e):n.v=Math.max(p,n.v-(n.air?1:o>.05||m?20:11)*e),n.off&&(n.stats.off+=e);let x=n.v*Math.cos(n.h)/Math.max(.35,1-n.d*c)*e;if(h)n.h+=(-n.d*.05-n.h)*Math.min(1,e*5);else{let y=Math.max(-.7,Math.min(1,n.v/12)),b=Math.min(1,Math.abs(n.v)/9),S=n.drift?n.drift*(.7+.6*Math.max(-1,Math.min(1,n.st*n.drift))):n.st*1.45;n.h+=S*y*e*(n.air?.45:1)-c*x*.5,n.h-=n.h*e*b*(n.drift?.15:2.8-2.4*Math.min(1,Math.abs(t)*2.5))}if(n.h=Math.max(-.95,Math.min(.95,n.h)),n.d+=n.v*Math.sin(n.h)*e,Math.abs(n.d)>11.8){let y=Math.sign(n.d);n.d=y*11.8,n.h*y>0&&(!n.bumpT&&n.h*y>.12&&(n.v*=.72,n.stats.wall++,n.bumpT=.6,a("wall")),n.h=-y*.1)}let f=n.s;n.s=Math.max(-32,n.s+x);let g=Em(i,n.s,n.d);if(n.air){n.vy-=Am*e,n.y+=n.vy*e;let y=g?g.y:0;if(n.y<=y&&n.vy<0){if(!g&&i.inGap(n.s)){Cm(n,a);return}n.y=y,n.vy=0,n.air=0,n.trick?(ps(n,1),n.trick=0,a("perfect")):a("land")}}else if(g)n.y=g.y,n.on=g.r;else if(n.on){let y=n.on;n.on=null,x>0&&n.v>(y.big?7:9)&&n.y>y.h*.45?(n.air=1,n.vy=y.big?9.6:3.4+n.v*.17,y.big&&(n.v=Math.max(n.v,25)),n.drift=0,n.charge=0,a("jump")):(n.air=1,n.vy=0)}else if(i.inGap(n.s)){Cm(n,a);return}for(let y of i.obst){let b=Le(n.s-y.s+6,i.L)-6;if(Math.abs(b)<y.r+1.1&&(Dr(y,s,Jc),Math.abs(n.d-Jc.d)<y.r+.7&&n.y<Jc.y+y.r*2&&Jc.y<n.y+2)){let S=zs(n);S&&a(S==="ok"?"smash":"saved")}}if(n.fin||n.y>1.6)return;let v=(y,b)=>Le(y-f+b,i.L)<x+2*b;if(!n.padT){for(let y of i.pads)if(Math.abs(n.d-y.d)<2.7&&v(y.s,1.8)){ps(n,.95),n.padT=1,n.stats.turbo++,a("pad");break}}i.boxes.forEach((y,b)=>{Math.abs(n.d-y.d)<1.75&&v(y.s,1.3)&&!(n.boxT[b]>s)&&(n.boxT[b]=s+3500,n.stats.boxes++,a("box"),!n.item&&!n.roll&&(n.roll=s+1100))})}function Cm(n,t){n.fall=1.25,n.vy=Math.min(0,n.vy),n.air=1,n.drift=0,n.boost=0,n.rocket=0,n.trick=0,n.stats.fall++,t("fall")}var ps=(n,t)=>{n.boost=Math.max(n.boost,t)},no=n=>(n.boost>0?ve.BOOST:0)|(n.shield>0?ve.SHIELD:0)|(n.spin>0?ve.SPIN:0)|(n.drift<0?ve.DRIFTL:n.drift>0?ve.DRIFTR:0)|(n.fin?ve.FIN:0)|(n.off?ve.OFF:0)|(n.rocket>0?ve.ROCKET:0)|(n.slow>0?ve.SLOW:0)|(n.trick?ve.TRICK:0);function zs(n){return n.rocket>0||n.safe>0||n.fin||n.can||n.fall>0?null:n.shield>0?(n.shield=0,n.safe=.8,"shield"):(n.spin=1.15,n.safe=2.6,n.boost=0,n.drift=0,n.charge=0,n.stats.hurt++,"ok")}var eh=(n,t)=>t?.985:1+Math.min(.09,Math.max(0,n-8)/900);var Rm=new L,Im=new Ci,Pm=new Ji(0,0,0,"YXZ"),_u=new L(1,1,1),vu=new ce,ih=new ce,nh=new ce().makeScale(0,0,0),ee=(n,t,e=0)=>{n=n.index?n.toNonIndexed():n;let i=n.attributes.position.count,s=new Float32Array(i*3),r=new Ft(t),a=new Float32Array(i).fill(e);for(let o=0;o<i;o++)r.toArray(s,o*3);return n.setAttribute("color",new Me(s,3)),n.setAttribute("tint",new Me(a,1)),n.deleteAttribute("uv"),n},Lm=(n,t,e,i,s,r,a,o=2)=>new Zc(n,t,e,o,i).translate(s,r,a),Um=(n,t,e,i,s,r=1,a=1,o=0)=>{let l=n.attributes.position;for(let c=0;c<l.count;c++){let h=Math.max(0,Math.min(1,(l.getZ(c)-t)/(e-t)));l.setX(c,l.getX(c)*(i+(s-i)*h)),l.setY(c,o+(l.getY(c)-o)*(r+(a-r)*h))}return n.computeVertexNormals(),n},Uy=(n,t,e,i=8)=>{let s=new L().subVectors(t,n),r=new Ne(e,e,s.length(),i);return r.applyQuaternion(new Ci().setFromUnitVectors(new L(0,1,0),s.clone().normalize())),r.translate((n.x+t.x)/2,(n.y+t.y)/2,(n.z+t.z)/2)},Dm=(n,t,e)=>new L(n,t,e),Nr="#25242d",bu="#d5dbe2",ks="#fff4dc",Fm="#ffc93c";function Mu(n,t,e){if(e>1)return fe([ee(new Ne(n,n,t,12).rotateZ(Math.PI/2),Nr),ee(new Ne(n*.55,n*.55,t*1.03,8).rotateZ(Math.PI/2),bu)]);let i=t/2,s=e?14:26,r=[[.55,-i],[.86,-i],[.97,-i*.72],[1,-i*.3],[1,i*.3],[.97,i*.72],[.86,i],[.55,i]].map(([o,l])=>new st(o*n,l)),a=[ee(new Us(r,s).rotateZ(Math.PI/2),Nr),ee(new Ne(n*.56,n*.56,t*.82,s).rotateZ(Math.PI/2),bu),ee(new Ne(n*.2,n*.2,t*1.06,8).rotateZ(Math.PI/2),Fm)];for(let o=0;o<5;o++)a.push(ee(new hi(t*.94,n*.5,n*.13).translate(0,n*.32,0).rotateX(o/5*6.283),"#8d949e"));return fe(a)}var Bm=[[-1.03,.43,-1.2,.43,.44],[1.03,.43,-1.2,.43,.44],[-1.12,.54,1.12,.54,.62],[1.12,.54,1.12,.54,.62]];function Om(n){let t=n?1:3,e=[],i=n>1?(s,r,a,o,l,c,h)=>Math.min(s,r,a)<.33?new hi(s,r,a).translate(l,c,h):Lm(s,r,a,o,l,c,h,1):Lm;e.push(ee(i(1.75,.16,3.5,.07,0,.3,0,t),Nr)),e.push(ee(Um(i(1.28,.5,1.75,.2,0,.58,-1.12,t),-2,-.25,.62,1.05,.62,1.12,.34),"#fff",1)),e.push(ee(Um(i(.36,.06,1.7,.03,0,.86,-1.1,t),-2,-.25,.7,1.1,1,1).rotateX(.115).translate(0,-.075,0),ks)),e.push(ee(i(2,.2,.3,.1,0,.34,-2.02,t),ks),ee(i(1.2,.12,.34,.06,0,.5,-2.02,t),"#fff",1));for(let s of[-1,1])e.push(ee(i(.5,.42,1.35,.19,s*.86,.5,0,t),"#fff",1),ee(i(.1,.1,1.05,.05,s*1.1,.58,0,t),ks)),e.push(ee(new Ne(.15,.19,.95,n?8:14).rotateX(1.25).translate(s*.36,.82,1.72),bu),ee(new Ne(.11,.11,.04,8).rotateX(1.25).translate(s*.36,.975,2.17),"#3a3036")),e.push(ee(new bi(.13,n?6:12,n?5:8).translate(s*.4,.66,-1.83),Fm)),e.push(ee(i(.09,.55,.3,.04,s*.55,1.12,1.55,t),Nr)),e.push(ee(Uy(Dm(s*.42,1.36,.32),Dm(s*.3,1.12,-.34),.1,n?6:10),"#fff",1),ee(new bi(.15,n?6:12,n?5:8).translate(s*.27,1.12,-.38),ks));return e.push(ee(i(1.1,.95,.3,.14,0,.98,.92,t).rotateX(-.1),Nr),ee(i(.9,.5,.75,.14,0,.66,1.38,t),"#4b4a57")),e.push(ee(i(1.95,.1,.48,.05,0,1.42,1.62,t),"#fff",1),ee(i(.09,.32,.56,.04,-.98,1.45,1.62,t),ks),ee(i(.09,.32,.56,.04,.98,1.45,1.62,t),ks)),e.push(ee(new en(.27,.05,n?5:8,n?10:20).rotateX(-.45).translate(0,1.08,-.44),Nr)),e.push(ee(new $n(.36,.42,n?4-n:6,n?8:16).translate(0,1.18,.4),"#fff",1),ee(new Ne(.24,.28,.14,12).translate(0,1.66,.38),ks)),e}var Nm=n=>fe([...Om(n),...Bm.map(([t,e,i,s,r])=>Mu(s,r,n).translate(t,e,i))]),Dy,zm=()=>Dy||={fleet:Nm(1),far:Nm(2),hero:fe(Om(!1)),wf:Mu(.43,.44),wr:Mu(.54,.62),flame:fe([-1,1].flatMap(n=>[ee(new tn(.24,1.5,8).rotateX(Math.PI/2).translate(n*.36,1,2.9),"#ff8a1e"),ee(new tn(.13,1,8).rotateX(Math.PI/2).translate(n*.36,1,2.68),"#fff2b0")])),bub:new bi(2.5,20,14).translate(0,1.4,0),sh:new si(4.6,5.8).rotateX(-Math.PI/2)},sh;function Ny(){if(sh)return sh;let n=document.createElement("canvas");n.width=n.height=256;let t=n.getContext("2d"),e=t.createLinearGradient(0,0,0,256);return e.addColorStop(0,"#ffffff"),e.addColorStop(.45,"#d2d2d8"),e.addColorStop(.62,"#8f8c9c"),e.addColorStop(1,"#4e4a60"),t.fillStyle=e,t.fillRect(0,0,256,256),e=t.createRadialGradient(92,66,2,92,66,70),e.addColorStop(0,"rgba(255,255,255,1)"),e.addColorStop(.28,"rgba(255,255,255,.75)"),e.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=e,t.fillRect(0,0,256,256),e=t.createRadialGradient(128,128,96,128,128,128),e.addColorStop(0,"rgba(255,220,190,0)"),e.addColorStop(1,"rgba(255,220,190,.5)"),t.fillStyle=e,t.fillRect(0,0,256,256),sh=new zi(n),sh}function oh(n={},t=null){let e=new Pi({matcap:Ny(),vertexColors:!0,...n});return e.onBeforeCompile=i=>{i.uniforms.uT={value:t||new Ft("#fff")},i.vertexShader=i.vertexShader.replace("#include <common>",`#include <common>
attribute float tint;
uniform vec3 uT;`).replace("#include <color_vertex>",`vColor = vec4(1.0);
#ifdef USE_INSTANCING_COLOR
 vec3 tc = instanceColor.rgb;
#else
 vec3 tc = uT;
#endif
 vColor.rgb = color * mix(vec3(1.0), tc, tint);`),i.fragmentShader=i.fragmentShader.replace("vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;","vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb * 1.35 + smoothstep(.9, 1.0, matcapColor.g) * .5;")},e.customProgramCacheKey=()=>"kart"+(n.transparent?"t":""),e}var yu,km=()=>{if(yu)return yu;let n=document.createElement("canvas");n.width=n.height=128;let t=n.getContext("2d"),e=t.createRadialGradient(64,64,14,64,64,62);return e.addColorStop(0,"rgba(0,0,0,.62)"),e.addColorStop(.6,"rgba(0,0,0,.34)"),e.addColorStop(1,"rgba(0,0,0,0)"),t.fillStyle=e,t.fillRect(0,0,128,128),yu=new zi(n)},ms=192,gs=264;function Fr(n,t,e,i,s){n.clearRect(t,e,ms,gs),n.save(),n.translate(t,e),n.scale(.75,.75),n.save(),n.beginPath(),n.arc(128,224,118,0,7),n.fillStyle="#fff",n.fill(),n.beginPath(),n.arc(128,224,112,0,7),n.fillStyle=i,n.fill(),n.beginPath(),n.arc(128,224,101,0,7),n.clip(),s&&n.drawImage(s,27,123,202,202),n.restore(),n.save(),n.translate(128,122),n.rotate(-.12),n.beginPath(),n.moveTo(0,-104),n.lineTo(54,8),n.quadraticCurveTo(0,28,-54,8),n.closePath(),n.fillStyle=i,n.fill(),n.save(),n.clip(),n.strokeStyle="rgba(255,244,220,.95)",n.lineWidth=13;for(let r=-1;r<4;r++)n.beginPath(),n.moveTo(-60,-60+r*34),n.lineTo(60,-92+r*34),n.stroke();n.restore(),n.strokeStyle="#fff",n.lineWidth=5,n.lineJoin="round",n.stroke(),n.restore(),n.beginPath(),n.arc(114,21,18,0,7),n.fillStyle="#fff4dc",n.fill(),n.restore()}var lh=(n,t)=>qs(un(n,t)).catch(()=>qs(On(Bn(n.av||0)))),Fy=`attribute vec3 iPos; attribute vec4 iInfo; varying vec2 vUv; uniform vec2 uGrid; uniform float uSize;
void main(){ float c = mod(iInfo.x, uGrid.x), r = floor(iInfo.x / uGrid.x); vUv = vec2((c + uv.x) / uGrid.x, 1.0 - (r + 1.0 - uv.y) / uGrid.y);
 vec4 mv = viewMatrix * vec4(iPos, 1.0); vec2 q = position.xy * vec2(1.85 / iInfo.z, 2.55 * iInfo.z) * uSize * iInfo.w; float s = sin(iInfo.y), k = cos(iInfo.y); mv.xy += vec2(q.x * k - q.y * s, q.x * s + q.y * k); gl_Position = projectionMatrix * mv; }`,By=`uniform sampler2D map; uniform float uA; varying vec2 vUv; void main(){ vec4 c = texture2D(map, vUv); if (c.a < .4) discard; gl_FragColor = vec4(c.rgb, uA); #include <colorspace_fragment>
}`.replace("uA); #include",`uA);
#include`),rh=class{constructor(t,e,{code:i,big:s,opacity:r=1}){let a=this.n=Math.max(1,e.length),o=zm(),l=r<1,c=s?o.fleet:o.far;this.i=new Map(e.map((y,b)=>[y.id,b])),this.m=[];let h=(y,b,S=0)=>{let M=new Ki(y,b,a);M.frustumCulled=!1,M.renderOrder=S,M.instanceMatrix.setUsage(Za);for(let _=0;_<a;_++)M.setMatrixAt(_,nh);return t.add(M),this.m.push(M),M};this.sh=h(o.sh,new Pe({map:km(),transparent:!0,depthWrite:!1,opacity:l?.5:1}),1),l&&(this.pre=h(c,new Pe({colorWrite:!1,transparent:!0}),2)),this.body=h(c,oh(l?{transparent:!0,opacity:r,depthWrite:!1}:{}),3),this.pre&&(this.pre.instanceMatrix=this.body.instanceMatrix);let u=new Ft;e.forEach((y,b)=>this.body.setColorAt(b,u.set(ii(y)))),this.fl=h(o.flame,new Pe({vertexColors:!0,transparent:l,opacity:l?.7:1}),4),this.bub=h(o.bub,new Pe({color:"#8fe0ff",transparent:!0,opacity:l?.16:.3,depthWrite:!1}),6);let d=Math.min(a,8),p=Math.ceil(a/d),m=document.createElement("canvas");m.width=d*ms,m.height=p*gs;let x=m.getContext("2d"),f=this.tex=new zi(m);f.colorSpace=We,f.anisotropy=2,e.forEach((y,b)=>{let S=M=>{Fr(x,b%d*ms,Math.floor(b/d)*gs,ii(y),M),clearTimeout(this.up),this.up=setTimeout(()=>{f.needsUpdate=!0},60)};S(),lh(y,i).then(S).catch(()=>{})});let g=new si(1,1),v=new Oa;v.index=g.index,v.setAttribute("position",g.attributes.position),v.setAttribute("uv",g.attributes.uv),v.instanceCount=a,this.hp=new Xn(new Float32Array(a*3),3).setUsage(Za),this.hi=new Xn(new Float32Array(a*4),4).setUsage(Za),v.setAttribute("iPos",this.hp),v.setAttribute("iInfo",this.hi),this.head=new Bt(v,new Mi({vertexShader:Fy,fragmentShader:By,transparent:l,uniforms:{map:{value:f},uGrid:{value:new st(d,p)},uSize:{value:1},uA:{value:l?Math.min(1,r+.22):1}}})),this.head.frustumCulled=!1,this.head.renderOrder=5,t.add(this.head)}set(t,e,i,s){let r=this.i.get(t);if(r==null)return;if(e.hide){for(let l of this.m)l!==this.pre&&l.setMatrixAt(r,nh);this.hi.setXYZW(r,r,0,1,0);return}vu.compose(Rm.set(i.x,i.y+e.lift,i.z),Im.setFromEuler(Pm.set(e.pitch,e.ry,e.roll)),_u.set(1,1,1)),this.body.setMatrixAt(r,vu);let o=e.hy<-.2?0:Math.max(.45,1-e.hy*.05);ih.compose(Rm.set(i.x,e.gy+.12,i.z),Im.setFromEuler(Pm.set(Math.atan(i.ty),e.ry,0)),_u.set(o,1,o)),_u.set(1,1,1),this.sh.setMatrixAt(r,ih),e.hot?this.fl.setMatrixAt(r,ih.copy(vu).multiply(new ce().makeScale(e.rk?1.5:1,1,1+(e.rk?.35:.05)+Math.random()*.16))):this.fl.setMatrixAt(r,nh),e.sh?this.bub.setMatrixAt(r,ih.makeScale(1,1,1).setPosition(i.x,i.y,i.z)):this.bub.setMatrixAt(r,nh),this.hp.setXYZ(r,i.x+e.bx*.3,i.y+2.62+e.lift,i.z+e.bz*.3),this.hi.setXYZW(r,r,e.hr,e.sq,1)}flush(){for(let t of this.m)t!==this.pre&&(t.instanceMatrix.needsUpdate=!0);this.hp.needsUpdate=this.hi.needsUpdate=!0}},ah=class{constructor(t,e,i){let s=zm(),r=ii(e),a=oh({},new Ft(r));this.g=new je,this.b=new je,this.b.rotation.order="YXZ",this.g.add(this.b),this.b.add(new Bt(s.hero,a)),this.w=Bm.map(([h,u,d],p)=>{let m=new je,x=new Bt(p<2?s.wf:s.wr,a);return m.position.set(h,u,d),m.add(x),this.b.add(m),{s:m,m:x}}),this.sh=new Bt(s.sh,new Pe({map:km(),transparent:!0,depthWrite:!1})),this.sh.rotation.order="YXZ",this.sh.position.y=.11,this.sh.renderOrder=1,this.g.add(this.sh),this.fl=new Bt(s.flame,new Pe({vertexColors:!0})),this.b.add(this.fl),this.bub=new Bt(s.bub,new Pe({color:"#8fe0ff",transparent:!0,opacity:.3,depthWrite:!1})),this.bub.renderOrder=6,this.g.add(this.bub);let o=document.createElement("canvas");o.width=ms,o.height=gs;let l=o.getContext("2d"),c=new zi(o);c.colorSpace=We,Fr(l,0,0,r),lh(e,i).then(h=>{Fr(l,0,0,r,h),c.needsUpdate=!0}).catch(()=>{}),this.head=new qn(new bn({map:c,alphaTest:.4})),this.g.add(this.head),t.add(this.g),this.spin=0}set(t,e,i,s,r){this.g.visible=!t.hide,this.g.position.set(e.x,e.y,e.z),this.b.position.y=t.lift,this.b.rotation.set(t.pitch,t.ry,t.roll),this.sh.rotation.set(Math.atan(e.ty),t.ry,0),this.sh.position.y=.12-t.hy,this.sh.visible=t.hy>-.2,this.sh.scale.setScalar(Math.max(.45,1-t.hy*.05)),this.spin=(this.spin+s*i*1.4)%6.283,this.w.forEach(({s:a,m:o},l)=>{o.rotation.x=-this.spin,l<2&&(a.rotation.y=-(r||0)*.5)}),this.fl.visible=t.hot,t.hot&&this.fl.scale.set(t.rk?1.5:1,1,1+(t.rk?.35:.05)+Math.random()*.16),this.bub.visible=t.sh,this.head.scale.set(1.6/t.sq,2.2*t.sq,1),this.head.material.rotation=t.hr,this.head.position.set(t.bx*.3,2.5+t.lift,t.bz*.3)}};function Hm(n,t,e,i,s){let r=t.fl|0,a=r&ve.DRIFTL?-1:r&ve.DRIFTR?1:0,o=h=>1-Math.exp(-i*h);n.yaw+=((t.h||0)+a*.19-n.yaw)*o(9),n.rl+=((a?-a*.05:-(t.st||0)*.05)-n.rl)*o(9),r&ve.SPIN?n.spin+=i*13:n.spin&&(n.spin=n.spin%6.283+i*13,n.spin>=6.283&&(n.spin=0)),n.ry=Math.atan2(-e.tx,-e.tz)-n.yaw-n.spin;let l=t.y||0,c=i>0?(l-(n.py??l))/i:0;return n.py=l,n.tilt=(n.tilt||0)+(Math.max(-.5,Math.min(.5,c*.035))-(n.tilt||0))*o(8),r&ve.TRICK?n.flip=Math.min(1,(n.flip||0)+i*1.9):n.flip=0,n.pitch=Math.atan(e.ty)+n.tilt,n.roll=n.rl+(r&ve.OFF?Math.sin(s*38+n.bob)*.04:0),n.flip&&(n.roll+=n.flip*6.283),n.lift=(n.flip?Math.sin(n.flip*Math.PI)*.9:0)+Math.abs(Math.sin(s*15+n.bob))*.035+(r&ve.SPIN?Math.abs(Math.sin(n.spin))*.5:0),n.sq=1+Math.sin(s*9+n.bob)*.03,n.hr=-n.yaw*.22+(r&ve.SPIN?Math.sin(n.spin*2)*.5:0),n.hot=!!(r&(ve.BOOST|ve.ROCKET)),n.rk=!!(r&ve.ROCKET),n.sh=!!(r&ve.SHIELD),n.bx=-e.tx*1.25,n.bz=-e.tz*1.25,n.dr=a,n}var Oy={city:{sky:["#0b1a3a","#28397a","#e07a5a"],fog:"#43467a",fogD:[100,350],ground:"#1d434a",road:"#3a3d52",side:"#24564a",curb:["#e4412f","#fff4dc"],wall:"#f2c14e",wall2:"#e4412f",skirt:"#4b4f6b",sun:["#ffe2b8",2],amb:["#a4b4ff","#4a6a60",2.1],stars:!0},snow:{sky:["#3f9fd0","#9fdcf0","#fff1dc"],fog:"#d9eef2",fogD:[110,380],ground:"#eef6f7",road:"#7a6a72",side:"#fbf4ea",curb:["#c8324a","#ffffff"],wall:"#8a4a24",wall2:"#f1cf94",skirt:"#a9693d",sun:["#fff6e0",2.4],amb:["#d8f2ff","#e8dccb",1.8]},harbor:{sky:["#4a2a6e","#e8596a","#ffc46b"],fog:"#f08a6a",fogD:[120,420],ground:"#1f6f86",road:"#5b4a5e",side:"#d9a066",curb:["#fff4dc","#1f7f8e"],wall:"#fff4dc",wall2:"#e4412f",skirt:"#7a4a3a",sun:["#ffd09a",2.3],amb:["#ffc0b0","#4a5a80",1.7]}},xs=n=>new Ft(n),Cn=(n,t)=>{n=n.index?n.toNonIndexed():n;let e=n.attributes.position.count,i=new Float32Array(e*3),s=xs(t);for(let r=0;r<e;r++)s.toArray(i,r*3);return n.setAttribute("color",new Me(i,3)),n.deleteAttribute("uv"),n},Ke=(n,t,e,i,s,r,a,o=0)=>{let l=new hi(n,t,e);return o&&l.rotateX(o),l.translate(i,s,r),Cn(l,a)},we=(n,t,e,i,s,r,a,o=10,l)=>{let c=new Ne(n,t,e,o);return l&&c.rotateZ(Math.PI/2),c.translate(i,s,r),Cn(c,a)},Ae=(n,t,e,i,s,r=1)=>{let a=new as(n,r);return a.translate(t,e,i),Cn(a,s)};var Su=n=>()=>(n=n*16807%2147483647)/2147483647,ei=(n,t,e)=>{let i=document.createElement("canvas");i.width=n,i.height=t,e(i.getContext("2d"),n,t);let s=new zi(i);return s.colorSpace=We,s};function Br(n,t,e,i,s,r,a,o,l=0){let c=n.L;o&&(o=c/Math.round(c/o));let h=[],u=[],d=[],p=[],m={};for(let g=0;g<=c;g++){let v=g%c;_e(n,v,0,m);let y=typeof e=="function"?e(m.y,v):m.y+e,b=typeof s=="function"?s(m.y,v):m.y+s;if(h.push(m.x-m.tz*t,y,m.z+m.tx*t,m.x-m.tz*i,b,m.z+m.tx*i),r){let S=xs(r(v));u.push(S.r,S.g,S.b,S.r,S.g,S.b)}if(l?d.push(-l*g/o,l<0?1:0,-l*g/o,l<0?0:1):o&&d.push(0,g/o,1,g/o),g<c&&!n.inGap(g)&&!n.inGap(g+1)){let S=g*2;p.push(S,S+1,S+2,S+1,S+3,S+2)}}let x=new ue;x.setAttribute("position",new Ot(h,3)),r&&x.setAttribute("color",new Ot(u,3)),o&&x.setAttribute("uv",new Ot(d,2)),x.setIndex(p),x.computeVertexNormals();let f=new Bt(x,a);return f.matrixAutoUpdate=!1,f}function zy(n,t){return ei(512,112,e=>{e.font='800 60px "Figtree Variable", sans-serif';let i=Math.min(490,e.measureText(n).width+56);e.fillStyle="rgba(14,42,34,.9)",e.beginPath(),e.roundRect(256-i/2,12,i,86,43),e.fill(),e.fillStyle=t,e.beginPath(),e.arc(256-i/2+28,55,10,0,7),e.fill(),e.fillStyle="#fff4dc",e.textAlign="center",e.textBaseline="middle",e.fillText(n,266,58,i-50)})}var ch=class n{constructor(t,e,{code:i="",big:s=!1,dpr:r=2}={}){this.T=e,this.code=i,this.big=s,this.karts=new Map,this.fc=0,this.th=Oy[e.theme];let a=this.r=new Ir({canvas:t,antialias:!0,powerPreference:"high-performance"});this.maxPR=Math.min(devicePixelRatio||1,r),this.pr=this.maxPR,a.setPixelRatio(this.pr),this.scene=new Is,this.cam=new ni(70,1,.3,900),this.tmp={},this.v=new L,this.look=new L,this.stat=[],this.build(),this.sc(new Bt(fe(this.stat),this.vc)).receiveShadow=!0,this.stat=null,this.parts(),this.resize(),a.compile(this.scene,this.cam)}resize(){let t=this.r.domElement,e=t.clientWidth||innerWidth,i=t.clientHeight||innerHeight;e===this.w&&i===this.hh||(this.w=e,this.hh=i,this.r.setSize(e,i,!1),this.cam.aspect=e/i,this.cam.updateProjectionMatrix())}people(t,e){let i=t.find(s=>s.id===e);i&&(this.hero=new ah(this.scene,i,this.code)),this.fleet=new rh(this.scene,t.filter(s=>s!==i),{code:this.code,big:this.big,opacity:this.big?1:.38});for(let s of t){let r={p:s,c:ii(s),spin:0,yaw:0,rl:0,bob:Math.random()*9};this.karts.set(s.id,r),this.big&&this.label(r)}this.big&&(this.fleet.body.castShadow=!0,this.gm.castShadow=!0,this.fleet.sh.material.opacity=.45),this.r.compile(this.scene,this.cam)}streaks(t,e){if(!this.sl){let a=new Float32Array(204),o=new ue;o.setAttribute("position",new Me(a,3)),this.sl=new va(o,new br({color:"#ffffff",transparent:!0,opacity:0,fog:!1,depthTest:!1})),this.sl.frustumCulled=!1,this.sl.renderOrder=9,this.sl.q=Array.from({length:34},()=>({a:Math.random()*6.28,r:1.5+Math.random()*1.6,z:Math.random()*14})),this.cam.add(this.sl),this.scene.add(this.cam)}let i=this.sl.material;if(i.opacity+=((t?.55:0)-i.opacity)*Math.min(1,e*8),this.sl.visible=i.opacity>.02,!this.sl.visible)return;let s=this.sl.geometry.attributes.position;this.sl.q.forEach((r,a)=>{r.z-=e*38,r.z<1&&(r.z=14,r.a=Math.random()*6.28);let o=Math.cos(r.a)*r.r,l=Math.sin(r.a)*r.r*1.5;s.setXYZ(a*2,o,l,-r.z),s.setXYZ(a*2+1,o,l,-r.z-1.7)}),s.needsUpdate=!0}near(t){let e=this.T.L;this.cm.visible=Le(t+110,e)<175||Le(t-this.ms+110,e)<150}sc(t){return t.matrixAutoUpdate=!1,t.updateMatrix(),this.scene.add(t),t}pace(t){t>.4||(this.ft=(this.ft||16)*.95+t*1e3*.05,!(++this.fc<70||this.lock)&&(this.fc=0,this.try&&(this.ft>this.try*.9&&(this.pr=this.old,this.lock=!0,this.r.setPixelRatio(this.pr)),this.try=0),this.ft>20&&this.pr>1&&!this.lock&&(this.old=this.pr,this.try=this.ft,this.pr=Math.max(1,this.pr*.78),this.r.setPixelRatio(this.pr))))}build(){let t=this.T,e=this.th,i=this.scene,s=Su(77+t.L);i.fog=new Rs(e.fog,...e.fogD);let r=new bi(700,24,14),a=r.attributes.position,o=[],[l,c,h]=e.sky.map(xs);for(let U=0;U<a.count;U++){let D=a.getY(U)/700,k=new Ft;D>.34?k.copy(c).lerp(l,Math.min(1,(D-.34)*1.8)):k.copy(h).lerp(c,Math.max(0,(D+.02)/.36)),o.push(k.r,k.g,k.b)}if(r.setAttribute("color",new Ot(o,3)),this.sky=new Bt(r,new Pe({vertexColors:!0,side:ri,fog:!1,depthWrite:!1})),this.sky.renderOrder=-1,i.add(this.sky),e.stars){let U=[];for(let k=0;k<420;k++){let H=s()*6.28,X=.18+s()*.8,tt=Math.sqrt(1-X*X);U.push(Math.cos(H)*tt*640,X*640,Math.sin(H)*tt*640)}let D=new ue;D.setAttribute("position",new Ot(U,3)),this.stars=new Mn(D,new Qi({color:"#fff4dc",size:2.2,sizeAttenuation:!1,fog:!1})),i.add(this.stars)}i.add(new Da(...e.amb));let u=new Ba(...e.sun);u.position.set(-60,90,40),i.add(u),this.sun=u,this.big&&(this.r.shadowMap.enabled=!0,this.r.shadowMap.type=ec,u.castShadow=!0,u.shadow.mapSize.set(2048,2048),Object.assign(u.shadow.camera,{left:-48,right:48,top:48,bottom:-48,near:10,far:260}),u.shadow.bias=-.0012,i.add(u.target));let d=new Bt(new Ps(700,40).rotateX(-Math.PI/2),new xi({map:this.floor(s)}));d.position.y=t.theme==="harbor"?-2.2:-.05,i.add(d);let p=d.position.y,m=new xi({vertexColors:!0,side:ke});this.vc=m;let x=ei(512,512,U=>{U.fillStyle=e.road,U.fillRect(0,0,512,512);for(let D=0;D<5200;D++){U.fillStyle=`rgba(${s()>.5?"255,255,255":"0,0,0"},${s()*.075})`;let k=1+s()*3;U.fillRect(s()*512,s()*512,k,k)}for(let[D,k]of[[150,44],[362,44]]){let H=U.createLinearGradient(D-k,0,D+k,0);H.addColorStop(0,"rgba(0,0,0,0)"),H.addColorStop(.5,"rgba(0,0,0,.2)"),H.addColorStop(1,"rgba(0,0,0,0)"),U.fillStyle=H,U.fillRect(D-k,0,k*2,512)}U.fillStyle="rgba(255,244,220,.92)",U.beginPath(),U.roundRect(249,20,14,210,7),U.fill(),U.fillRect(12,0,9,512),U.fillRect(491,0,9,512)});x.wrapT=Zi,x.anisotropy=8,this.sc(Br(t,-8,0,8,0,null,new xi({map:x,side:ke}),14)).receiveShadow=!0;let f=U=>e.curb[Math.floor(U/3)%2],g=U=>xs(e.side).offsetHSL(0,0,Math.floor(U/8)%2?.025:0),v=U=>Math.floor(U/6)%4?e.wall:e.wall2,y=11.8+1.1,b=ei(1024,64,U=>{[["UVALIMPIADAS","#e4412f","#fff4dc"],["\xA1FELIZ 2027!","#fff4dc","#a92619"],["12 UVAS, 12 VUELTAS","#1f6b43","#d8f07a"],["CAVA & TURR\xD3N","#f2b632","#4a2408"]].forEach(([k,H,X],tt)=>{U.fillStyle=H,U.fillRect(tt*256,0,256,64),U.fillStyle=X,U.fillRect(tt*256,0,256,5),U.fillRect(tt*256,59,256,5),U.font='30px "Bowlby One", sans-serif',U.textAlign="center",U.textBaseline="middle",U.fillText(k,tt*256+128,34,226)})});b.wrapS=b.wrapT=Zi,b.anisotropy=8;let S=new xi({map:b,side:ke});for(let U of[-1,1]){let D=(k,H,X,tt,bt)=>this.stat.push((U>0?Br(t,k,H,X,tt,bt,m):Br(t,-X,tt,-k,H,bt,m)).geometry.toNonIndexed());D(8-.05,.02,8+.3,.14,f),D(8+.3,.14,8+1.05,.02,f),D(8+1.05,.02,y,.02,g),U<0&&i.add(Br(t,-y,1.05,-y,-.02,null,S,34,-1),Br(t,y,-.02,y,1.05,null,S,34,1)),D(y,1.05,y+.35,1.05,()=>e.wall2),D(y+.35,1.05,y+.35,k=>k>4?k-1.3:p-.5,()=>e.skirt)}this.stat.push(Br(t,y+.35,U=>U>4?U-1.3:p,-y-.35,U=>U>4?U-1.3:p,()=>e.skirt,m).geometry.toNonIndexed());let M=(U,D)=>{let k=1e9;for(let H=0;H<t.L;H+=3){let X=t.p[H];k=Math.min(k,(X[0]-U)**2+(X[2]-D)**2)}return Math.sqrt(k)},_=[];for(let U=0;U<t.L;U+=16)if(t.p[U][1]>4&&!t.inGap(U))for(let D of[-1,1]){let k=_e(t,U,D*(y-.5)),H=!0;for(let X=0;X<t.L;X+=2)Math.abs(t.p[X][1]-k.y)>4&&Math.hypot(t.p[X][0]-k.x,t.p[X][2]-k.z)<y+2&&(H=!1);H&&_.push(we(.9,1.2,k.y-p,k.x,(k.y+p)/2-.6,k.z,e.skirt,8))}this.stat.push(..._);let w=ei(256,64,U=>{for(let D=0;D<16;D++)for(let k=0;k<4;k++)U.fillStyle=(D+k)%2?"#1b1512":"#fff4dc",U.fillRect(D*16,k*16,16,16)}),R=(U,D,k,H=0)=>(_e(t,D,k,this.tmp),U.position.set(this.tmp.x,this.tmp.y+H,this.tmp.z),U.rotation.y=Math.atan2(-this.tmp.tx,-this.tmp.tz),U);i.add(R(new Bt(new si(16,3.4).rotateX(-Math.PI/2),new xi({map:w})),0,0,.05));let A=(U,D,k,H)=>{let X=new je,tt=y+.8;X.add(new Bt(fe([we(.55,.7,11,-tt,5,0,k),we(.55,.7,11,tt,5,0,k),Ke(tt*2+2,3.6,.8,0,11.2,0,k),Ae(1,-tt-1,13.6,0,H),Ae(1,tt+1,13.6,0,H)]),m));let bt=ei(1024,150,Lt=>{Lt.fillStyle=k,Lt.fillRect(0,0,1024,150),Lt.fillStyle=H,Lt.font='104px "Bowlby One", sans-serif',Lt.textAlign="center",Lt.textBaseline="middle",Lt.fillText(D,512,82,980)});for(let Lt of[0,Math.PI]){let $=new Bt(new si(tt*2,3.5),new Pe({map:bt,fog:!1}));$.position.set(0,11.2,Lt?-.42:.42),$.rotation.y=Lt,X.add($)}i.add(R(X,U,0))};A(0,"UVALIMPIADAS","#e4412f","#fff4dc");let P=t.L*.5|0,O=U=>t.inGap(U)||t.ramps.some(D=>Le(U-D.s+18,t.L)<60)||t.obst.some(D=>Le(U-D.s+16,t.L)<32)||t.tunnel&&Le(U-t.tunnel.a+8,t.L)<t.tunnel.b-t.tunnel.a+16||t.cannon&&Le(U-t.cannon.a+24,t.L)<t.cannon.b-t.cannon.a+48;for(;O(P);)P++;this.ms=P,this.hard=O,A(P,"\xA1FELIZ 2027!","#0e2a22","#c4e05a");let N=["#ffd45e","#ff6b5e","#8fe07a","#7fd0ff","#ff9ec0"],z=[];for(let U=30;U<t.L;U+=42){if(Math.abs(U-P)<14||O(U))continue;let D=_e(t,U,-y,{}),k=_e(t,U,y,{}),H=!1;for(let X=0;X<t.L;X+=2)t.p[X][1]-D.y>5&&Math.hypot(t.p[X][0]-(D.x+k.x)/2,t.p[X][2]-(D.z+k.z)/2)<26&&(H=!0);if(!H){for(let X of[D,k])z.push(we(.16,.22,9.4,X.x,X.y+4.4,X.z,"#4a3a34",6));for(let X=1;X<12;X++){let tt=X/12;z.push(Ae(.27,D.x+(k.x-D.x)*tt,D.y+9-Math.sin(tt*Math.PI)*1.7,D.z+(k.z-D.z)*tt,N[X%5],1))}}}this.sc(new Bt(fe(z),new Pe({vertexColors:!0}))),this.crowd(s,y),this.features(y,p,R,s),this.decor(s,M,p),t.theme==="snow"&&this.clouds(s,"#ffffff"),t.theme==="harbor"&&this.clouds(s,"#ffb38a"),this.padTex=ei(128,128,U=>{U.fillStyle="#ff5a2c",U.fillRect(0,0,128,128),U.fillStyle="#ffe27a";for(let D of[0,64])U.beginPath(),U.moveTo(8,D+52),U.lineTo(64,D+8),U.lineTo(120,D+52),U.lineTo(120,D+28+24-24),U.lineTo(64,D-16),U.lineTo(8,D+28),U.fill()}),this.padTex.wrapT=Zi,this.padTex.repeat.set(1,1.5);for(let U of t.pads){let D=R(new Bt(new si(4.6,6).rotateX(-Math.PI/2),new Pe({map:this.padTex})),U.s,U.d,.08);_e(t,U.s,0,this.tmp),D.rotation.order="YXZ",D.rotation.x=Math.atan(this.tmp.ty),i.add(D)}let q=fe([Ke(1.75,1.6,1.75,0,0,0,"#ffffff"),Ke(1.95,.42,1.95,0,.78,0,"#ffffff"),Ke(.44,2.06,1.99,0,.02,0,"#fff4dc"),Ke(1.99,2.06,.44,0,.02,0,"#fff4dc"),Ae(.36,-.34,1.26,0,"#ffe08a",1),Ae(.36,.34,1.26,0,"#ffe08a",1)]);this.gm=new Ki(q,m,t.boxes.length),this.gm.frustumCulled=!1,i.add(this.gm),this.gp=t.boxes.map((U,D)=>(_e(t,U.s,U.d,this.tmp),this.gm.setColorAt(D,xs(["#ff4a36","#ffc22e","#2fb4ff","#7ed83a"][D%4])),{x:this.tmp.x,y:this.tmp.y+1.75,z:this.tmp.z,on:1,z0:1})),this.go=new ze,this.traps=new Map,this.trapG=fe([Ke(2,.5,2,0,.25,0,"#8a4a24"),Ke(2.02,.16,2.02,0,.56,0,"#fff0d0"),Ae(.24,.5,.62,.3,"#f1cf94",0),Ae(.24,-.4,.62,-.5,"#f1cf94",0),we(1.7,1.9,.08,0,.05,0,"#b0703a",12)]),this.shots=[]}inst(t,e,i=this.vc){if(!e.length)return;let s=new Ki(t,i,e.length),r=new ze;return e.forEach((a,o)=>{r.position.set(a.x,a.y||0,a.z),r.rotation.y=a.r||0,r.scale.set(a.s||1,a.h||a.s||1,a.s||1),r.updateMatrix(),s.setMatrixAt(o,r.matrix),a.c&&s.setColorAt(o,xs(a.c))}),s.frustumCulled=!1,this.scene.add(s),s}decor(t,e,i){let s=this.T.gaps.map(l=>{let c=_e(this.T,(l.a+l.b)/2,0,{}),h=this.T.cannon&&l.a>this.T.cannon.a;return{m:c,l:(l.b-l.a)/2+(h?34:38),w:h?52:33}}),r=l=>!s.some(({m:c,l:h,w:u})=>{let d=l.x-c.x,p=l.z-c.z;return Math.abs(d*c.tx+p*c.tz)<h&&Math.abs(-d*c.tz+p*c.tx)<u}),a=this.T,o=(l,c,h,u=0)=>{let d=[],p=0;for(;d.length<l&&p++<l*30;){let m=t()*a.L,x=(t()>.5?1:-1)*(c+t()*(h-c)),f=_e(a,m,x,{});r(f)&&e(f.x,f.z)>c-1&&!d.some(g=>Math.hypot(g.x-f.x,g.z-f.z)<u)&&d.push({x:f.x,z:f.z,y:i,r:Math.atan2(-f.tx,-f.tz)})}return d};if(a.theme==="city"){let l=ei(128,256,m=>{m.fillStyle="#fff",m.fillRect(0,0,128,256);for(let x=0;x<6;x++)for(let f=0;f<12;f++)m.fillStyle=t()>.45?"#ffe09a":"#2c3158",m.fillRect(8+x*20,8+f*21,12,13)}),c=o(74,25,80,13).map(m=>({...m,s:9+t()*4,h:14+t()*34,c:["#7a5a8c","#a8576a","#4c6a94","#c08a5a","#5a8a86"][t()*5|0]}));c.forEach(m=>m.y=m.h/2-1);let h=new hi(1,1,1),u=[];for(let m=0;m<24;m++){let x=h.attributes.position.getY(m)<0?.42:1.1;u.push(x*.95,x*.92,x)}h.setAttribute("color",new Ot(u,3)),this.inst(h,c,new xi({map:l,vertexColors:!0,emissive:"#6a5648",emissiveMap:l})),this.inst(fe([Ke(1.12,.02,1.12,0,.505,0,"#fff4dc"),Ke(.5,.06,.4,.1,.53,.1,"#e4412f")]),c),this.inst(fe([we(.3,.4,2.4,0,1.2,0,"#6b4530",6),Ae(2,0,3.8,0,"#2f7a4a"),Ae(1.4,.9,5,.3,"#3f9a55")]),o(46,15,23,6).map(m=>({...m,s:.9+t()*.5})));let d=[we(.35,.5,3,0,13.6,0,"#7a4a22",6)],p=[[4,11],[6,9],[5,6.6],[3,4.4],[1,2.4]];for(let[m,x]of p)for(let f=0;f<m;f++){let g=f/m*6.28+x,v=m>1?.5+m*.33:0;d.push(Ae(1.55,Math.cos(g)*v,x,Math.sin(g)*v,f%2?"#c4e05a":"#aacb3e"))}this.inst(fe(d),o(9,17,24,30).map(m=>({...m,s:1+t()*.5})))}else if(a.theme==="snow"){let l=fe([we(.35,.45,1.6,0,.8,0,"#6b4530",6),we(0,2.3,3,0,2.8,0,"#2d7d6b",8),we(0,1.8,2.6,0,4.4,0,"#36927c",8),we(0,1.2,2.2,0,5.9,0,"#fff",8)]);this.inst(l,o(150,15,80,5).map(d=>({...d,s:.9+t()*1.1})));let c=[Ke(9,3,6,0,1.5,0,"#a9693d"),Ke(9.1,.7,6.1,0,3.2,0,"#fff6e2")];for(let d=0;d<16;d++){let p=Ae(.5,(t()-.5)*8,.5+t()*2,(t()>.5?1:-1)*3,"#f4d9a4",0);c.push(p)}this.inst(fe(c),o(16,22,50,16).map(d=>({...d,r:t()*6,s:1+t()*.9})));let h=[];for(let d=0;d<14;d++){let p=d>8?(d-8)/5*Math.PI:0;h.push(Ae(.62,d>8?1.5-Math.cos(p)*1.5:0,d>8?7.4+Math.sin(p)*1.5:.4+d*.82,0,d%2?"#e4412f":"#fff"))}this.inst(fe(h),o(22,14.5,17,16));let u=[];for(let d=0;d<22;d++){let p=d/22*6.28+t()*.2,m=250+t()*80;u.push({x:Math.cos(p)*m,z:Math.sin(p)*m,y:0,s:60+t()*50,h:50+t()*70,r:t()*6})}this.inst(fe([we(0,1,1,0,.5,0,"#a9d3df",6),we(0,.42,.42,0,.8,0,"#fff",6)]),u)}else{let l=[we(.25,.42,7,0,3.5,0,"#8a5a3a",6)];for(let m=0;m<7;m++){let x=new tn(.7,4.6,4);x.scale(1,1,.25),x.rotateX(Math.PI/2+.5),x.translate(0,6.6,1.9),x.rotateY(m/7*6.28),l.push(Cn(x,m%2?"#2f8a5a":"#3fa76a"))}let c=o(56,15,22,7).map(m=>({...m,s:.9+t()*.5}));this.inst(fe(l),c),this.inst(we(3.2,4,2,0,.4,0,"#e3b475",10),c.map(m=>({...m,s:1})));let h=fe([we(2.4,2.4,9,0,4.5,0,"#1f5a3c",14),we(1,2.4,3.4,0,10.7,0,"#1f5a3c",14),we(.95,1,4.4,0,14.6,0,"#1f5a3c",12),we(1.1,1.05,2.8,0,16,0,"#f2c14e",12),we(2.46,2.46,4,0,5,0,"#fff4dc",14),we(2.5,2.5,.5,0,6.4,0,"#e4412f",14)]);this.inst(h,o(16,19,34,18).map(m=>({...m,s:1+t()*.7})));let u=fe([Ke(5,5,12,0,2.5,0,"#ffffff"),Ke(5.1,.3,12.1,0,5,0,"#dddddd")]);this.inst(u,o(40,24,52,13).flatMap(m=>{let x=1+t()*3|0;return[...Array(x)].map((f,g)=>({...m,y:i+g*5.2,c:["#e4412f","#1f7f8e","#f2b632","#5b3a8c","#e8e0cc"][t()*5|0]}))}));let d=fe([Ke(4,1.6,11,0,.6,0,"#fff4dc"),Ke(4.1,.5,11.1,0,1.3,0,"#e4412f"),Ke(2.6,2,3,0,2.4,1.5,"#fff"),we(.12,.16,11,0,7,-1,"#6b4530",6),(()=>{let m=new ue;return m.setAttribute("position",new Ot([0,12,-1,0,3,-1,0,3,5],3)),m.computeVertexNormals(),Cn(m,"#f2c14e")})()]);this.boats=this.inst(d,o(22,55,130,24).map(m=>({...m,s:1+t(),r:t()*6})));let p=new Bt(new Ps(62,40),new Pe({color:"#fff0b0",fog:!1}));p.position.set(-420,70,-460),p.lookAt(0,20,0),this.scene.add(p)}}floor(t){let e=this.T.theme,i=ei(256,256,s=>{if(s.fillStyle=this.th.ground,s.fillRect(0,0,256,256),e==="harbor"){s.lineCap="round";for(let r=0;r<46;r++){let a=t()*256,o=t()*256,l=12+t()*34;s.strokeStyle=`rgba(${t()>.45?"190,240,240":"8,60,80"},${.12+t()*.22})`,s.lineWidth=2+t()*3;for(let[c,h]of[[0,0],[256,0],[-256,0]])s.beginPath(),s.moveTo(a+c,o+h),s.quadraticCurveTo(a+c+l/2,o+h-7,a+c+l,o+h),s.stroke()}}else if(e==="snow")for(let r=0;r<60;r++)s.fillStyle=`rgba(150,190,215,${t()*.16})`,s.beginPath(),s.ellipse(t()*256,t()*256,8+t()*26,5+t()*12,t(),0,7),s.fill();else{s.strokeStyle="rgba(255,255,255,.07)",s.lineWidth=3;for(let r=0;r<8;r++)for(let a=0;a<8;a++)s.fillStyle=`rgba(${t()>.5?"255,255,255":"0,0,0"},${t()*.07})`,s.fillRect(r*32,a*32,32,32),s.strokeRect(r*32,a*32,32,32)}});return i.wrapS=i.wrapT=Zi,i.repeat.set(70,70),i.anisotropy=4,e==="harbor"&&(this.water=i),i}features(t,e,i,s){let r=this.T,a=this.scene,o={},l=ei(256,128,f=>{f.fillStyle="#1b1512",f.fillRect(0,0,256,128),f.fillStyle="#ffc22e";for(let g=-1;g<5;g++)f.beginPath(),f.moveTo(g*64,128),f.lineTo(g*64+64,0),f.lineTo(g*64+96,0),f.lineTo(g*64+32,128),f.fill()}),c=ei(256,256,f=>{f.fillStyle="#e4412f",f.fillRect(0,0,256,256),f.fillStyle="#fff4dc";for(let g of[18,100,182])f.beginPath(),f.moveTo(30,g+56),f.lineTo(128,g),f.lineTo(226,g+56),f.lineTo(226,g+26+56-26),f.lineTo(226,g+56),f.lineTo(196,g+64),f.lineTo(128,g+28),f.lineTo(60,g+64),f.fill()}),h=(f,g)=>{let v=f.big?9:6,y=f.big?t-.2:f.w,b=[],S=[],M=(A,P,O)=>(_e(r,A,P,o),[o.x,o.y+O,o.z]),_=(A,P,O,N,z)=>{b.push(...A,...P,...O,...P,...N,...O),S.push(...z||[0,0,1,0,0,1,1,0,1,1,0,1])};for(let A=0;A<v;A++){let P=A/v,O=(A+1)/v,N=f.s-f.len*(1-P),z=f.s-f.len*(1-O),q=f.d-y,U=f.d+y,D=f.big?3:1;_(M(N,q,f.h*P+.06),M(N,U,f.h*P+.06),M(z,q,f.h*O+.06),M(z,U,f.h*O+.06),[0,P,D,P,0,O,D,P,D,O,0,O]);for(let k of[q,U])_(M(N,k,0),M(z,k,0),M(N,k,f.h*P+.06),M(z,k,f.h*O+.06),Array(12).fill(.02))}_(M(f.s,f.d-y,-.1),M(f.s,f.d+y,-.1),M(f.s,f.d-y,f.h+.06),M(f.s,f.d+y,f.h+.06),Array(12).fill(.02));let w=new ue;w.setAttribute("position",new Ot(b,3)),w.setAttribute("uv",new Ot(S,2)),w.computeVertexNormals(),g.wrapS=Zi;let R=this.sc(new Bt(w,new xi({map:g,side:ke,emissive:"#ffffff",emissiveMap:g,emissiveIntensity:.35})));R.receiveShadow=!0};for(let f of r.ramps)h(f,c);for(let f of r.gaps)for(let[g,v]of[[Math.floor(f.a),-1],[Math.ceil(f.b)+1,1]]){_e(r,g,0,o);let y=o.y>4?1.7:o.y-e+.4,b=new Bt(new si(t*2+.7,y),new xi({map:l.clone(),side:ke,emissive:"#7a5a10",emissiveIntensity:.5}));b.material.map.wrapS=Zi,b.material.map.repeat.set(7,1),i(b,g,0,-y/2+.03),a.add(b)}if(r.cannon){let f=new je,g=new xi({color:"#2c8a55",transparent:!0,opacity:.5,side:ke,depthWrite:!1}),v=M=>new xi({side:ke,...M}),y=(M,_,w,R,A)=>{let P=new Bt(new Ne(M,_,w,28,1,!0).rotateX(-Math.PI/2),A);return P.position.z=R,f.add(P),P};y(t,t,15,-6,g),y(6.2,t,8,-17.5,g),y(5.6,6.2,7,-25,v({color:"#f2c14e"})),y(6.6,6.6,1.6,-28.6,v({color:"#d99a24"})),y(t+.15,t+.15,1,1.5,v({color:"#f2c14e"}));let b=ei(1024,256,M=>{M.fillStyle="#fff4dc",M.fillRect(0,0,1024,256),M.fillStyle="#a92619",M.fillRect(0,14,1024,12),M.fillRect(0,230,1024,12),M.font='120px "Bowlby One", sans-serif',M.textAlign="center",M.textBaseline="middle";for(let _ of[256,768])M.fillText("\xA1DESCORCHE!",_,134,480)}),S=new Bt(new Ne(t+.12,t+.12,6.4,40,1,!0).rotateY(Math.PI/2).rotateZ(Math.PI/2).rotateY(Math.PI/2),v({map:b}));S.position.z=-6,f.add(S),i(f,r.cannon.a+2,0,1.6),f.rotateX(.13),a.add(f),this.bottle=f}if(this.ob=r.obst.map(f=>{let g=new je,v;f.t==="roll"?r.theme==="snow"?v=fe([Ae(f.r,0,0,0,"#ffffff",2),...[...Array(12)].map(()=>{let M=new L(s()-.5,s()-.5,s()-.5).setLength(f.r*.93);return Ae(.55,M.x,M.y,M.z,"#c9e3ef",0)})]):v=fe([Ae(f.r,0,0,0,"#b9d940",3),Ae(f.r*.32,-.9,1.6,.9,"#ecf7b0",1),we(.24,.36,1.8,0,f.r+.6,0,"#7a4a22",7),(()=>{let M=new as(1,1);return M.scale(1.5,.22,.7),M.rotateZ(.35),M.translate(1.4,f.r+.75,0),Cn(M,"#5fae48")})(),...[-1,1].flatMap(M=>[Ae(.55,M*.85,.35,f.r*.86,"#ffffff",1),Ae(.27,M*.85,.3,f.r*1.06,"#1b1512",1)])]):v=fe([Ae(f.r,0,0,0,"#e4412f",3),(()=>{let M=new en(f.r+.02,.24,6,30).rotateX(Math.PI/2);return Cn(M,"#f2c14e")})(),we(.5,.6,.8,0,f.r+.2,0,"#f2c14e",10)]);let y=new Bt(v,this.vc);y.castShadow=this.big,g.add(y);let b=null;if(f.t==="pend"){b=new Bt(new Ne(.13,.13,10,6).translate(0,5,0),new Pe({color:"#3a2a24"})),g.add(b);let M=new Bt(fe([we(.6,.8,15.5,-t-1.2,7,0,"#e08a1e",8),we(.6,.8,15.5,t+1.2,7,0,"#e08a1e",8),Ke(t*2+5,1.5,1.5,0,14.6,0,"#f2a93a"),Ke(3,1.2,2.2,0,13.6,0,"#4a3a34")]),this.vc);i(M,f.s,0),a.add(M)}let S=new Bt(new Ps(f.r,20).rotateX(-Math.PI/2),new Pe({color:"#000",transparent:!0,opacity:.34,depthWrite:!1}));return g.add(S),a.add(g),_e(r,f.s,0,o),{o:f,g,m:y,sh:S,rope:b,ry:Math.atan2(-o.tx,-o.tz)}}),r.tunnel){this.rings=[];let f=["#ff5a7a","#ffc22e","#5ad0ff","#8fe04a"];for(let g=0,v=r.tunnel.a;v<r.tunnel.b;v+=4.6,g++){let y=new Bt(n.ring||=new en(t+.6,.34,6,26,Math.PI),new Pe({color:f[g%4],fog:!1}));i(y,v,0,.2),y.scale.y=.8,a.add(y),this.rings.push({m:y,i:g,c:new Ft(f[g%4])})}}let u=ei(256,128,f=>{f.fillStyle="#e4412f",f.fillRect(0,0,256,128),f.strokeStyle="#fff4dc",f.lineWidth=26,f.lineJoin="miter";for(let g of[40,120,200])f.beginPath(),f.moveTo(g-16,14),f.lineTo(g+26,64),f.lineTo(g-16,114),f.stroke()}),d=[],p=[];for(let f=0;f<r.L;f+=6){let g=r.k[f];if(Math.abs(g)<.026||r.inGap(f)||this.hard(f))continue;let v=_e(r,f,-Math.sign(g)*(t+.9),{});(g>0?p:d).push({x:v.x,y:v.y+2.3,z:v.z,r:Math.atan2(-v.tx,-v.tz)+Math.sign(g)*.35})}let m=f=>{let g=new si(4.4,2.1);if(f){let v=g.attributes.uv;for(let y=0;y<v.count;y++)v.setX(y,1-v.getX(y))}return g},x=new Pe({map:u,side:ke});this.inst(m(!1),p,x),this.inst(m(!0),d,x)}animate(t,e){this.water&&this.water.offset.set(t*.012,Math.sin(t*.4)*.02);for(let i of this.ob){let s=Dr(i.o,e,this.oq||={}),r=_e(this.T,i.o.s,s.d,this.tmp);if(i.g.position.set(r.x,r.y+s.y+i.o.r,r.z),i.sh.position.y=-s.y-i.o.r+.12,i.m.rotation.set(0,i.ry,0),i.rope){let a=i.rope;a.position.y=i.o.r*.9,a.rotation.order="YXZ",a.rotation.set(0,i.ry,s.a),i.m.rotation.order="YXZ",i.m.rotation.z=s.a}else this.T.theme==="snow"?(i.m.rotation.order="YXZ",i.m.rotation.z=s.a):(i.m.position.y=Math.abs(Math.sin(t*4))*.3,i.m.rotation.set(0,i.ry,Math.sin(t*4)*.16))}if(this.rings)for(let i of this.rings){let s=.35+.9*Math.pow(Math.max(0,Math.sin(t*5-i.i*.55)),2);i.m.material.color.copy(i.c).multiplyScalar(s)}}crowd(t,e){let i=this.T,s=fe([(()=>{let l=new $n(.42,.75,2,6);return l.translate(0,.8,0),Cn(l,"#ffffff")})(),Cn(new bi(.36,7,5).translate(0,1.85,0),"#f0b98c"),(()=>{let l=new tn(.24,.6,7);return l.translate(0,2.42,0),Cn(l,"#fff4dc")})()]),r=[];for(let[l,c]of[[-46,44],[this.ms-20,this.ms+20]])for(let h=l;h<c;h+=1.15)for(let u of[-1,1])for(let d=0;d<(this.big?3:2);d++){if(t()<.18)continue;let p=_e(i,h+t()*.5,u*(e+1.4+d*1.35),{});p.y>4||i.inGap(h)||r.push({x:p.x,y:p.y+.1+d*.5,z:p.z,r:Math.atan2(p.tx*0-p.tz*-u,p.tx*-u),s:.92+t()*.2,c:["#e4412f","#f2b632","#3fa7d6","#7fc241","#f277a8","#8f6be0","#20b39a"][t()*7|0]})}let a=new xi({vertexColors:!0});this.cu={value:0},a.onBeforeCompile=l=>{l.uniforms.uTime=this.cu,l.vertexShader=l.vertexShader.replace("#include <common>",`#include <common>
uniform float uTime;`).replace("#include <begin_vertex>",`#include <begin_vertex>
 transformed.y += abs(sin(uTime * 5.5 + instanceMatrix[3].x * 1.7 + instanceMatrix[3].z * 2.3)) * .42;`)},this.cm=this.inst(s,r,a);let o=[];for(let[l,c]of[[-46,44],[this.ms-20,this.ms+20]])for(let h=l;h<c;h+=6)for(let u of[-1,1]){let d=_e(i,h+3,u*(e+2.9),{});if(d.y>4||i.inGap(h+3))continue;let p=Ke(4.6,1.1,6.2,0,-.55,0,"#6b4a3a");p.rotateY(Math.atan2(-d.tx,-d.tz)),p.translate(d.x,d.y,d.z),o.push(p)}o.length&&this.stat.push(...o)}clouds(t,e){let i=fe([Ae(5,0,0,0,e,2),Ae(3.8,5,-.6,.6,e,2),Ae(3.4,-5,-.8,0,e,2),Ae(2.8,8.5,-1.6,0,e,1),Ae(2.4,-8,-1.6,.4,e,1)]),s=[];for(let r=0;r<16;r++){let a=t()*6.28,o=230+t()*130;s.push({x:Math.cos(a)*o,z:Math.sin(a)*o,y:75+t()*75,r:-a,s:2.2+t()*2.6,h:1.4+t()*1.2})}this.inst(i,s,new Pe({vertexColors:!0,fog:!1}))}parts(){let t=this.N=this.big?900:380;this.pp=new Float32Array(t*3).fill(-999),this.pc=new Float32Array(t*3),this.pv=Array.from({length:t},()=>({l:0})),this.pi=0;let e=new ue;e.setAttribute("position",new Me(this.pp,3)),e.setAttribute("color",new Me(this.pc,3)),this.pts=new Mn(e,new Qi({size:.5,map:ei(32,32,s=>{s.fillStyle="#fff",s.beginPath(),s.arc(16,16,15,0,7),s.fill()}),alphaTest:.4,vertexColors:!0})),this.pts.frustumCulled=!1,this.scene.add(this.pts);let i=new ue;this.fN=this.big?700:260,this.fp=new Float32Array(this.fN*3).fill(-999),this.fc2=new Float32Array(this.fN*3),this.fv=Array.from({length:this.fN},()=>({l:0})),this.fi=0,i.setAttribute("position",new Me(this.fp,3)),i.setAttribute("color",new Me(this.fc2,3)),this.fire=new Mn(i,new Qi({size:this.big?5:4,sizeAttenuation:!1,vertexColors:!0,transparent:!0,fog:!1,depthWrite:!1,blending:ka})),this.fire.frustumCulled=!1,this.scene.add(this.fire),this.nextFire=1}puff(t,e,i,s,r=6,a=4,o=4,l=.6){let c=xs(s);for(let h=0;h<r;h++){let u=this.pi=(this.pi+1)%this.N,d=this.pv[u];d.l=d.m=l*(.6+Math.random()*.7),d.x=(Math.random()-.5)*a,d.y=Math.random()*o,d.z=(Math.random()-.5)*a,this.pp.set([t,e,i],u*3),this.pc.set([c.r,c.g,c.b],u*3)}}burst(t,e,i){let s=xs(["#ffd45e","#ff6b5e","#8fe07a","#7fd0ff","#ff9ec0"][Math.random()*5|0]);for(let r=0;r<(this.big?64:34);r++){let a=this.fi=(this.fi+1)%this.fN,o=this.fv[a],l=Math.random()*6.28,c=Math.acos(2*Math.random()-1),h=26+Math.random()*8;o.l=o.m=1.5+Math.random()*.5,o.x=Math.sin(c)*Math.cos(l)*h,o.y=Math.cos(c)*h,o.z=Math.sin(c)*Math.sin(l)*h,o.c=s,this.fp.set([t,e,i],a*3)}}label(t){let e=t.lab=new qn(new bn({map:zy(t.p.name,t.c),depthTest:!this.big,transparent:!0}));return e.scale.set(5.2,1.14,1),e.renderOrder=8,this.scene.add(e),e}setKart(t,e,i,s,r=!1){let a=this.karts.get(t);if(!a)return;let o=_e(this.T,e.s,e.d,this.tmp),l=e.fl|0,c=e.y||0;if(a.gy=o.y,a.hy=c,o.y+=c,a.x=o.x,a.y=o.y,a.z=o.z,a.s=e.s,a.hide=r,Hm(a,e,o,i,s),l&ve.SLOW&&(o.x+=Math.sin(s*50)*.08),this.hero&&!this.fleet.i.has(t)?this.hero.set(a,o,i,e.v||0,e.st):this.fleet.set(t,a,o,s),a.lab&&a.lab.position.set(o.x,o.y+(a.ly||4.7),o.z),r||c>.3||c<0)return;let h=o.x-o.tx*1.5,u=o.z-o.tz*1.5;if(a.dr&&Math.random()<i*45)for(let p of[-1,1])this.puff(h-o.tz*p*1.1,o.y+.25,u+o.tx*p*1.1,e.hot===2?"#ffd23f":e.hot?"#4fd0ff":"#fff4dc",e.hot?2:1,3.4,3.4,.36);l&ve.OFF&&e.v>8&&Math.random()<i*24&&this.puff(h,o.y+.3,u,this.th.side,2,3,3.4,.5),l&ve.ROCKET&&Math.random()<i*50&&this.puff(h,o.y+.9,u,"#ff8330",3,3,2,.5)}trap(t){if(this.traps.has(t.id))return;let e=_e(this.T,t.s,t.d,this.tmp),i=new Bt(this.trapG,this.vc);i.position.set(e.x,e.y+.02,e.z),i.rotation.y=t.id,this.scene.add(i),this.traps.set(t.id,i)}untrap(t){let e=this.traps.get(t);e&&(this.puff(e.position.x,e.position.y+.5,e.position.z,"#a9693d",14,9,7),this.scene.remove(e),this.traps.delete(t))}shot(t){n.uv||=fe([Ae(.75,0,0,0,"#c4e05a"),Ae(.25,.3,.5,.2,"#f3fbc4",0),we(.07,.09,.5,0,.9,0,"#7a4a22",5)]);let e=new Bt(n.uv,this.vc);this.scene.add(e),this.shots.push({...t,g:e})}boxVisible(t,e){this.gp[t].on=e?1:0}tick(t,e,i,s){this.padTex.offset.y=-e*1.6,this.gp.forEach((a,o)=>{a.z0+=(a.on-a.z0)*Math.min(1,t*14);let l=this.go;l.position.set(a.x,a.y+Math.sin(e*2.4+o*.8)*.22,a.z),l.rotation.set(.12,e*1.5+o,0),l.scale.setScalar(Math.max(.001,a.z0)),l.updateMatrix(),this.gm.setMatrixAt(o,l.matrix)}),this.gm.instanceMatrix.needsUpdate=!0,this.cu&&(this.cu.value=e),this.animate(e,i);for(let a=this.shots.length-1;a>=0;a--){let o=this.shots[a],l=(i-o.at)/(o.hit-o.at);if(l>=1){this.scene.remove(o.g),this.shots.splice(a,1),this.puff(o.g.position.x,o.g.position.y,o.g.position.z,"#c4e05a",14,9,8);continue}let c=o.to&&s(o.to),h=Math.max(0,l),u=c?c.s:o.s+60,d=c?c.d:0,p=_e(this.T,o.s+2+(u-o.s-2)*h,o.d+(d-o.d)*h*h,this.tmp);o.g.position.set(p.x,p.y+1+Math.abs(Math.sin(e*9))*1.1,p.z),o.g.rotation.x+=t*12,Math.random()<t*30&&this.puff(p.x,p.y+1,p.z,"#aacb3e",1,1,1,.4)}let r=!1;for(let a=0;a<this.N;a++){let o=this.pv[a];if(o.l<=0)continue;r=!0,o.l-=t,o.y-=14*t;let l=a*3;if(o.l<=0){this.pp[l+1]=-999;continue}this.pp[l]+=o.x*t,this.pp[l+1]+=o.y*t,this.pp[l+2]+=o.z*t}if((r||this.anyP)&&(this.pts.geometry.attributes.position.needsUpdate=!0,this.pts.geometry.attributes.color.needsUpdate=!0),this.anyP=r,this.T.theme!=="snow"){if((this.nextFire-=t)<0){this.nextFire=this.party?.35:1+Math.random()*1.6;let a=Math.random()*6.28,o=230;this.burst(Math.cos(a)*o,95+Math.random()*60,Math.sin(a)*o)}for(let a=0;a<this.fN;a++){let o=this.fv[a];if(o.l<=0)continue;o.l-=t;let l=a*3;if(o.l<=0){this.fp[l+1]=-999;continue}o.y-=9*t;let c=1-t*.9;o.x*=c,o.y*=c,o.z*=c,this.fp[l]+=o.x*t,this.fp[l+1]+=o.y*t,this.fp[l+2]+=o.z*t;let h=Math.min(1,o.l/o.m*1.5);this.fc2[l]=o.c.r*h,this.fc2[l+1]=o.c.g*h,this.fc2[l+2]=o.c.b*h}this.fire.geometry.attributes.position.needsUpdate=!0,this.fire.geometry.attributes.color.needsUpdate=!0}}camAt(t,e,i,s,r,a,o,l=0){this.cam.position.set(t,e,i),this.cam.lookAt(s,r,a),l&&this.cam.rotateZ(l),o&&Math.abs(o-this.cam.fov)>.05&&(this.cam.fov=o,this.cam.updateProjectionMatrix())}light(t,e,i){this.sun.target.position.set(t,e,i),this.sun.position.set(t-60,e+95,i+40)}render(){this.fleet?.flush(),this.sky.position.copy(this.cam.position),this.sky.position.y=0,this.stars&&this.stars.position.copy(this.sky.position),this.r.render(this.scene,this.cam)}dispose(){this.r.setAnimationLoop(null),this.scene.traverse(t=>{t.isInstancedMesh&&t.dispose();let e=t.material;e&&(e.map?.dispose?.(),e.dispose?.())}),this.r.dispose(),this.r.forceContextLoss?.()}},hh=class{constructor(){this.m=new Map}push(t){for(let[e,i,s,r,a,o,l=0]of t.k){let c=this.m.get(e);c||this.m.set(e,c={s:i,d:s,h:r,v:a,y:l,fl:o,cs:i,T:0}),Object.assign(c,{ts:i,td:s,th:r,tv:a,ty:l,fl:o,T:t.T})}}step(t,e){for(let i of this.m.values()){let s=Math.min(.45,Math.max(0,(e-i.T)/1e3)),r=i.ts+i.tv*s,a=r-i.s;Math.abs(a)>14?i.s=r:i.s+=i.tv*t+a*Math.min(1,t*6),i.d+=(i.td-i.d)*Math.min(1,t*8),i.h+=(i.th-i.h)*Math.min(1,t*10),i.v=i.tv,i.y+=((i.ty||0)-i.y)*Math.min(1,t*11),!i.ty&&Math.abs(i.y)<.05&&(i.y=0)}}get(t){return this.m.get(t)}};var dh=n=>50-n,wi=n=>new Ft(n),Or=210,ky=2*Math.atan(50/Or)*180/Math.PI,Hy=[{a:"#4a5fd0",b:"#f08fb0",c:"#ffdba6",cl:"#fff0e2",f:"#f9bda6",s:"#fff1c0",g:1,st:0,y:30},{a:"#2a2478",b:"#b4489a",c:"#ff9a72",cl:"#f6b3cc",f:"#d8739c",s:"#ffb27a",g:1,st:.25,y:2},{a:"#050a28",b:"#1c2c78",c:"#5c62c4",cl:"#96a2ea",f:"#3f4aa0",s:"#eef0ff",g:.3,st:1,y:34},{a:"#2a86cc",b:"#8fd6ea",c:"#fff2bd",cl:"#ffffff",f:"#cdebf0",s:"#fffbe0",g:1,st:0,y:24}],wu=Hy.map(n=>({...n,a:wi(n.a),b:wi(n.b),c:wi(n.c),cl:wi(n.cl),f:wi(n.f),s:wi(n.s)})),Gy,Vy,Wm=n=>{let t=ei(256,256,n);return t.colorSpace=an,t},so=()=>Gy||=Wm(n=>{let t=n.createLinearGradient(0,0,0,256);t.addColorStop(0,"#fff"),t.addColorStop(.3,"#f6eff6"),t.addColorStop(.56,"#cfbfe0"),t.addColorStop(1,"#7f6fb4"),n.fillStyle=t,n.fillRect(0,0,256,256),t=n.createRadialGradient(96,60,4,96,60,120),t.addColorStop(0,"rgba(255,255,255,.95)"),t.addColorStop(1,"rgba(255,255,255,0)"),n.fillStyle=t,n.fillRect(0,0,256,256)}),Gm=()=>Vy||=Wm(n=>{let t=n.createLinearGradient(0,0,256,0);t.addColorStop(0,"#e9fff2"),t.addColorStop(.07,"#8d9a92"),t.addColorStop(.2,"#c4cfc8"),t.addColorStop(.27,"#ffffff"),t.addColorStop(.34,"#ffffff"),t.addColorStop(.4,"#b0bcb4"),t.addColorStop(.72,"#5c6660"),t.addColorStop(.9,"#8c9a92"),t.addColorStop(1,"#f4fff9"),n.fillStyle=t,n.fillRect(0,0,256,256),t=n.createLinearGradient(0,0,0,256),t.addColorStop(0,"rgba(255,255,255,.35)"),t.addColorStop(.5,"rgba(255,255,255,0)"),t.addColorStop(1,"rgba(0,0,30,.3)"),n.fillStyle=t,n.fillRect(0,0,256,256)}),Vm=(n,t=.55)=>(n.onBeforeCompile=e=>{e.fragmentShader=e.fragmentShader.replace("vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;",`vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb * 1.3 + smoothstep(.86, 1.0, matcapColor.g) * ${t.toFixed(2)};`)},n.customProgramCacheKey=()=>"gl"+t,n);function Wy(n,t){return ei(512,384,e=>{n&&(e.translate(512,384),e.rotate(Math.PI)),e.fillStyle=t[0],e.fillRect(0,0,512,384),e.strokeStyle=t[1],e.lineWidth=7,e.strokeRect(150,20,212,344),e.lineWidth=2.5,e.strokeRect(162,32,188,320),e.fillStyle=t[1],e.textAlign="center",e.textBaseline="middle",e.font='52px "Bowlby One", sans-serif',e.fillText("CAVA",256,92,170),e.font='800 22px "Figtree Variable", sans-serif',e.fillText("GRAN RESERVA",256,134,166);let i=[[3,0],[4,1],[3,2],[2,3]];for(let[s,r]of i)for(let a=0;a<s;a++)e.beginPath(),e.arc(256+(a-(s-1)/2)*23,180+r*20,11,0,7),e.fillStyle=r%2?"#a9c93e":"#c4e05a",e.fill();e.fillStyle=t[1],e.font='50px "Bowlby One", sans-serif',e.fillText("2027",256,306,170)})}var qy,Xy=()=>qy||=(()=>{let{NECK:n,BODY:t,NL:e}=Uh,i=(a,o)=>new st(a,o),s=(a,o=34)=>new Us(a,o),r=[];for(let a=0;a<=12;a++){let o=a/12,l=o*o*(3-2*o);r.push(i(n*.92+(t-n*.92)*l,-e*.78-o*e*.72))}return{glass:s([i(n*.92,-e*.45),...r,i(t,-120)]),foil:s([i(0,.02),i(n*.8,0),i(n*1.14,-.35),i(n*1.2,-1),i(n*1.14,-1.8),i(n*.98,-2.2),i(n*.96,-e*.5),i(n*1.06,-e*.52),i(n*1.06,-e*.57),i(n*.93,-e*.6)]),label:new Ne(t+.06,t+.06,19,40,1,!0,0,Math.PI*2).rotateY(Math.PI).translate(0,-e*1.5-14,0),ring:new Ne(t+.1,t+.1,1,40,1,!0).translate(0,-e*1.5-3.4,0)}})(),Yy,$y=()=>Yy||=(()=>{let n=[ee(new $n(1.75,3.4,6,18).rotateZ(Math.PI/2),"#dba56a"),ee(new Ne(1.95,1.95,.8,20).rotateZ(Math.PI/2).translate(1.5,0,0),"#c48a4e"),ee(new bi(1.7,18,10,0,6.3,0,1.4).rotateZ(-Math.PI/2).translate(2.25,0,0),"#ffc93c"),ee(new en(1.82,.13,6,22).rotateY(Math.PI/2).translate(-.2,0,0),"#fff4dc"),ee(new en(1.82,.13,6,22).rotateY(Math.PI/2).translate(-1.4,0,0),"#fff4dc")];for(let[i,s,r]of[[-.8,.9,1.45],[.5,-.8,1.55],[-2.2,-.5,1.5],[-.1,1.3,1.1]])n.push(ee(new bi(.2,6,5).translate(i,s,r),"#a9743a"));n.push(ee(new Ne(.62,.95,1.1,14).rotateZ(-Math.PI/2).translate(-3.9,0,0),"#d5dbe2"));let t=new Sr;t.moveTo(0,0),t.quadraticCurveTo(.4,2.6,-1.6,4.9),t.quadraticCurveTo(-3.1,4.6,-2.8,3.4),t.quadraticCurveTo(-3.9,3.1,-3.3,1.9),t.quadraticCurveTo(-3.7,.9,-2.4,0),t.closePath();let e=new Pa(t,{depth:.3,bevelEnabled:!0,bevelSize:.16,bevelThickness:.14,bevelSegments:2,curveSegments:8}).translate(1.1,0,-.15);return{body:fe(n),wing:ee(e,"#ffffff",0),tip:ee(e.clone().scale(.74,.66,1.25).translate(-.05,.1,0),"#ffffff",1)}})(),uh=class{constructor(t,e,{code:i="",tv:s=!1}={}){this.C=Ws(e),this.tv=s,this.code=i,this.k=new Map,this.t=0,this.X=0,this.cy=0,this.sh=0,this.sg=0;let r=this.rnd=Su(31),a=this.r=new Ir({canvas:t,antialias:!0,powerPreference:"high-performance"});this.max=Math.min(devicePixelRatio||1,s?1.75:2),this.pr=this.max,a.setPixelRatio(this.pr),this.fc=0;let o=this.scene=new Is;this.cam=new ni(ky,1,40,1500),o.fog=new Rs("#f9bda6",Or+10,Or+620),this.u={a:{value:wi("#000")},b:{value:wi("#000")},c:{value:wi("#000")},sun:{value:new st(.7,.6)},s:{value:wi("#fff")},g:{value:1},asp:{value:1}};let l=new Bt(new si(2,2),new Mi({depthWrite:!1,depthTest:!1,uniforms:this.u,vertexShader:"varying vec2 v; void main(){ v = uv; gl_Position = vec4(position.xy, 1., 1.); }",fragmentShader:`varying vec2 v; uniform vec3 a, b, c, s; uniform vec2 sun; uniform float g, asp; void main(){ float h = v.y; vec3 k = mix(c, b, smoothstep(.12, .52, h)); k = mix(k, a, smoothstep(.46, 1.02, h)); vec2 q = (v - sun) * vec2(asp, 1.); float d = length(q); k += s * (exp(-d * 3.2) * .42 * g + exp(-d * 11.) * .35 * g); k = mix(k, s, smoothstep(.083, .078, d)); gl_FragColor = vec4(k, 1.);
#include <colorspace_fragment>
}`}));l.frustumCulled=!1,l.renderOrder=-10,o.add(l);let c=[];for(let u=0;u<260;u++)c.push((r()-.5)*1500,r()*420-30,-900);let h=new ue;h.setAttribute("position",new Ot(c,3)),this.stars=new Mn(h,new Qi({color:"#fff4dc",size:s?3:2.6*Math.min(2,devicePixelRatio||1)*.6,sizeAttenuation:!1,fog:!1,transparent:!0,opacity:0,depthWrite:!1})),o.add(this.stars),this.clouds(r),this.balloons(r),this.bottles(),this.particles(),this.resize(),this.mood(0,1)}resize(){let t=this.r.domElement,e=t.clientWidth||innerWidth,i=t.clientHeight||innerHeight;e===this.w&&i===this.h||(this.w=e,this.h=i,this.r.setSize(e,i,!1),this.cam.aspect=e/i,this.cam.updateProjectionMatrix(),this.W=100*e/i,this.u.asp.value=e/i,this.off=this.tv?this.W*.12:this.W*.235)}pace(t){t>.4||(this.ft=(this.ft||16)*.95+t*50,!(++this.fc<70||this.lock)&&(this.fc=0,this.try&&(this.ft>this.try*.9&&(this.pr=this.old,this.lock=!0,this.r.setPixelRatio(this.pr)),this.try=0),this.ft>20&&this.pr>1&&!this.lock&&(this.old=this.pr,this.try=this.ft,this.pr=Math.max(1,this.pr*.78),this.r.setPixelRatio(this.pr))))}clouds(t){let e=new as(1,3),i=[[this.tv?92:46,-34,13,-47,6,7,12,.72],[this.tv?70:40,-150,-50,-48,12,15,26,.7],[this.tv?70:44,-420,-190,-62,24,34,64,.5]];this.cl=i.map(([r,a,o,l,c,h,u,d],p)=>{let m=new Pi({matcap:so()}),x=new Ki(e,m,r);x.frustumCulled=!1;let f=(Or-a)/Or*(this.tv?100:46)+u*1.6,g=f*2,v=Array.from({length:r},(y,b)=>({x:(b+t())/r*g,y:l+(t()-.6)*c,z:a+t()*(o-a),s:h+t()*(u-h),w:1.15+t()*.9,fl:d,a:t()*6}));return this.scene.add(x),{im:x,q:v,P:g,half:f,L:p}});let s=[];for(let r=0;r<22;r++)s.push({x:r/22*1100+t()*26,h:70+t()*100,w:62+t()*60,z:-460-t()*70});this.mt={q:s,P:1100,half:420,im:new Ki((()=>{let r=new tn(1,1,9,5).translate(0,.5,0),a=r.attributes.position;for(let l=0;l<a.count;l++){let c=a.getY(l),h=Math.atan2(a.getZ(l),a.getX(l)),u=1+Math.sin(h*3+c*7)*.13+Math.sin(h*5-c*4)*.07;a.setX(l,a.getX(l)*u),a.setZ(l,a.getZ(l)*u)}let o=r.toNonIndexed();return o.computeVertexNormals(),o})(),new Pi({matcap:so(),color:"#8d7fc0"}),s.length)},this.mt.im.frustumCulled=!1,this.scene.add(this.mt.im),this.o=new ze}balloons(t){let e=[["#e4412f","#fff4dc"],["#f2b632","#a92619"],["#3fa7d6","#fff4dc"],["#7fc241","#f2c14e"],["#f277a8","#8f6be0"]];this.ba=e.map(([i,s],r)=>{let a=new bi(8,24,16),o=a.attributes.position;for(let x=0;x<o.count;x++){let f=o.getY(x);if(f<0){let g=1+f/8*.42*Math.min(1,-f/5);o.setX(x,o.getX(x)*g),o.setZ(x,o.getZ(x)*g),o.setY(x,f*1.28)}}let l=a.toNonIndexed();l.computeVertexNormals();let c=[],h=wi(i),u=wi(s);for(let x=0;x<l.attributes.position.count;x+=3){let f=l.attributes.position.getX(x)+l.attributes.position.getX(x+1)+l.attributes.position.getX(x+2),g=l.attributes.position.getZ(x)+l.attributes.position.getZ(x+1)+l.attributes.position.getZ(x+2),v=Math.floor((Math.atan2(g,f)+Math.PI)/6.2832*12)%2?h:u;for(let y=0;y<3;y++)c.push(v.r,v.g,v.b)}l.setAttribute("color",new Ot(c,3)),l.deleteAttribute("uv");let d=new hi(3,2.4,3).translate(0,-15,0).toNonIndexed();d.deleteAttribute("uv");let p=[];for(let x=0;x<d.attributes.position.count;x++)p.push(.35,.2,.1);d.setAttribute("color",new Ot(p,3));let m=new Bt(fe([l,d]),new Pi({matcap:so(),vertexColors:!0}));return m.scale.setScalar(.8+t()*.8),this.scene.add(m),{m,x:r*118+t()*50,y:-6+t()*36,z:-110-t()*170,a:t()*6,P:590}})}bottles(){let t=Xy(),e=[["#1f7a48",["#fff4dc","#a92619"]],["#b52c48",["#ffe9ec","#7b1a30"]],["#2a6fb0",["#eef8ff","#1b3f78"]]],i=Vm(new Pi({matcap:Gm(),color:"#f6bb35",side:ke}),.35);this.mt3=e.map(([s,r])=>({gl:Vm(new Pi({matcap:Gm(),color:s}),.5),l:[!1,!0].map(a=>new Pi({matcap:so(),map:Wy(a,r)})),r:new Pi({matcap:so(),color:r[1]})})),this.bp=Array.from({length:this.tv?10:5},()=>{let s=r=>{let a=new je,o=new Bt(t.glass),l=new Bt(t.label),c=new Bt(t.ring),h=new Bt(t.ring);return h.position.y=-21.2,a.add(o,new Bt(t.foil,i),l,c,h),r&&(a.rotation.x=Math.PI),this.scene.add(a),{q:a,set:u=>{let d=this.mt3[u];o.material=d.gl,l.material=d.l[r?1:0],c.material=h.material=d.r}}};return{d:s(!1),u:s(!0),i:-1}})}particles(){let t=this.N=this.tv?700:300;this.pp=new Float32Array(t*3).fill(-9999),this.pc=new Float32Array(t*3),this.pv=Array.from({length:t},()=>({l:0})),this.pi=0;let e=new ue;e.setAttribute("position",new Me(this.pp,3)),e.setAttribute("color",new Me(this.pc,3)),this.pts=new Mn(e,new Qi({size:2,map:ei(32,32,i=>{i.fillStyle="#fff",i.beginPath(),i.arc(16,16,15,0,7),i.fill()}),alphaTest:.4,vertexColors:!0,fog:!1})),this.pts.frustumCulled=!1,this.scene.add(this.pts)}puff(t,e,i,s=10,r=26,{vx:a=0,vy:o=0,g:l=60,l:c=.7,z:h=3}={}){for(let u=0;u<s;u++){let d=this.pi=(this.pi+1)%this.N,p=this.pv[d],m=Math.random()*6.28,x=r*(.25+Math.random()),f=wi(i[Math.random()*i.length|0]);p.l=c*(.5+Math.random()*.8),p.x=Math.cos(m)*x+a,p.y=Math.sin(m)*x+o,p.g=l,this.pp.set([t,dh(e),h+(Math.random()-.5)*5],d*3),this.pc.set([f.r,f.g,f.b],d*3)}}mood(t,e){this.sg+=(t/11-this.sg)*e;let i=Math.min(wu.length-1.001,Math.max(0,this.sg)),s=Math.floor(i),r=i-s,a=r*r*(3-2*r),o=wu[s],l=wu[s+1],c=(h,u)=>h.copy(o[u]).lerp(l[u],a);c(this.u.a.value,"a"),c(this.u.b.value,"b"),c(this.u.c.value,"c"),c(this.u.s.value,"s"),c(this.scene.fog.color,"f"),this.u.g.value=o.g+(l.g-o.g)*a,this.night=o.st+(l.st-o.st)*a,this.stars.material.opacity=this.night,this.u.sun.value.set(.74,(62+o.y+(l.y-o.y)*a)/124);for(let h of this.cl)c(h.im.material.color,"cl");this.mt.im.material.color.copy(this.scene.fog.color).lerp(this.u.a.value,.38);for(let h of this.ba)c(h.m.material.color,"cl")}add(t,{ghost:e=!1}={}){let i=ii(t),s=$y(),r=new je,a=e?{transparent:!0,opacity:.34}:{},o=oh(a,wi(i)),l=new Bt(s.body,o);r.add(l);let c=[1,-1].map(x=>{let f=new je;return f.add(new Bt(s.wing,o),new Bt(s.tip,o)),f.position.set(-1.7,.6,x*1.5),r.add(f),f}),h=document.createElement("canvas");h.width=ms,h.height=gs;let u=h.getContext("2d"),d=new zi(h);d.colorSpace=We,d.anisotropy=4,Fr(u,0,0,i),lh(t,this.code).then(x=>{Fr(u,0,0,i,x),d.needsUpdate=!0}).catch(()=>{});let p=new Bt(new si(7.4,7.4*gs/ms).translate(0,7.4*gs/ms*.135,0),new Pe({map:d,transparent:!0,alphaTest:e?.05:.3,opacity:e?.5:1,fog:!1,depthWrite:!e}));p.position.set(.5,1.5,6.5),p.renderOrder=e?1:3,r.add(p),l.position.y=c[0].position.y=c[1].position.y=-2,l.scale.setScalar(.86),e&&r.traverse(x=>{x.material&&(x.renderOrder||=1)}),this.scene.add(r);let m={p:t,c:i,G:r,h:p,W:c,cv:h,r:0,f:Math.random()*6};return this.k.set(t.id,m),m}label(t,e){let i=ei(512,110,r=>{r.font='800 58px "Figtree Variable", sans-serif',r.textAlign="center",r.textBaseline="middle",r.lineWidth=13,r.lineJoin="round",r.strokeStyle="rgba(20,20,60,.85)",r.strokeText(e,256,56,490),r.fillStyle="#fff4dc",r.fillText(e,256,56,490)}),s=new qn(new bn({map:i,fog:!1,depthTest:!1}));s.scale.set(19,4.1,1),s.position.set(0,-6.6,4),s.renderOrder=6,t.G.add(s)}bird(t,e,i,s,r,{idle:a=!1,dead:o=!1,show:l=!0}={}){let c=this.k.get(t);if(!c||(c.G.visible=l&&i<135,!c.G.visible))return;let h=s<6&&!a&&!o;c.f+=r*(h?40:a?15:11);let u=Math.sin(c.f)*(h?.85:.42)+(h?.1:.5);if(c.W[0].rotation.x=u,c.W[1].rotation.x=-u,o)c.r-=r*11;else{let d=a?0:Math.max(-.95,Math.min(.42,-s/105));c.r+=(d-c.r)*(1-Math.exp(-r*(s<0?22:9)))}c.G.position.set(e,dh(i),0),c.G.rotation.z=c.r,!o&&!a&&Math.random()<r*(h?46:16)&&this.puff(e-4.2,i+2.4+Math.sin(-c.r)*3,["#ffffff","#fff4dc","#ffe9b0"],1,5,{vx:14,vy:-12,g:8,l:.55,z:0})}frame(t,e,i,s,r,a=()=>0){this.t+=s,this.X=t,this.resize(),this.mood(r,1-Math.exp(-s*1.4));let o=t+this.off,l=this.o;this.cy+=(e-this.cy)*(1-Math.exp(-s*4)),this.sh=Math.max(0,this.sh-s*2.2);let c=this.sh*this.sh;this.cam.position.set(o+Math.sin(this.t*71)*c*2.6,this.cy*.1+Math.cos(this.t*83)*c*2.6,Or),this.cam.lookAt(o+Math.sin(this.t*71)*c*2.6,this.cy*.02,0),this.stars.position.x=o*.985,this.stars.material.size=this.stars.material.size;let h=(x,f,g,v)=>{let y=x-v+g;return v-g+(y%f+f)%f};for(let{im:x,q:f,P:g,half:v,L:y}of this.cl)f.forEach((b,S)=>{let M=h(b.x+this.t*(y+1)*.8,g,v,o);l.position.set(M,b.y+Math.sin(this.t*.7+b.a)*.5,b.z),l.rotation.set(0,b.a,0),l.scale.set(b.s*b.w,b.s*b.fl,b.s),l.updateMatrix(),x.setMatrixAt(S,l.matrix)}),x.instanceMatrix.needsUpdate=!0;this.mt.q.forEach((x,f)=>{l.position.set(h(x.x,this.mt.P,this.mt.half+130,o),-96,x.z),l.rotation.set(0,f*1.7,0),l.scale.set(x.w,x.h,x.w*.7),l.updateMatrix(),this.mt.im.setMatrixAt(f,l.matrix)}),this.mt.im.instanceMatrix.needsUpdate=!0;for(let x of this.ba)x.m.position.set(h(x.x-this.t*2,x.P,x.P/2,o),x.y+Math.sin(this.t*.5+x.a)*4,x.z),x.m.rotation.set(0,this.t*.2+x.a,Math.sin(this.t*.4+x.a)*.06);let u=o-this.W/2-14,d=o+this.W/2+14,p=0;for(let x of this.C.g){if(x.x<u)continue;if(x.x>d||p>=this.bp.length)break;let f=this.bp[p++],g=Yr(x,a(x)),v=x.mv?1:x.twin||this.C.g[x.i+1]?.twin?2:0;f.i!==x.i&&(f.i=x.i,f.d.set(v),f.u.set(v)),f.d.q.visible=f.u.q.visible=!0;let y=f.hop=Math.max(0,this.hit?.i===x.i?1-(this.t-this.hit.t)*3:0);f.d.q.position.set(x.x,dh(g+x.gap/2)-y*.6,0),f.u.q.position.set(x.x,dh(g-x.gap/2)+y*.6,0),f.d.q.rotation.y=.14,f.u.q.rotation.y=-.14,Math.random()<s*5&&this.puff(x.x,g+x.gap/2-.4,["#ffffff","#fff4dc"],1,2,{vy:9,g:-3,l:1,z:0})}for(;p<this.bp.length;p++){let x=this.bp[p];x.i=-1,x.d.q.visible=x.u.q.visible=!1}if(this.night>.5&&Math.random()<s*1.5){let x=o+(Math.random()-.5)*this.W*1.1,f=8+Math.random()*34,g=["#ffd45e","#ff6b7e","#8fe07a","#7fd0ff","#ff9ee0"][Math.random()*5|0];this.puff(x,f,[g,g,"#ffffff"],this.tv?46:26,30,{g:20,l:1.1,z:-60})}let m=this.pp;for(let x=0;x<this.N;x++){let f=this.pv[x];if(f.l<=0)continue;f.l-=s;let g=x*3;if(f.l<=0){m[g+1]=-9999;continue}f.y-=f.g*s,m[g]+=f.x*s,m[g+1]+=f.y*s}this.pts.geometry.attributes.position.needsUpdate=!0,this.pts.geometry.attributes.color.needsUpdate=!0,this.r.render(this.scene,this.cam)}dispose(){this.scene.traverse(t=>{t.isInstancedMesh&&t.dispose();let e=t.material;e&&!e.isDead&&(e.isDead=!0,e.map?.dispose?.(),e.dispose?.())}),this.r.dispose(),this.r.forceContextLoss?.()}};var Qe,ro,Eu,jy=!1;var Tu;function fh(){if(!Qe){let n=window.AudioContext||window.webkitAudioContext;if(!n)return;Qe=new n,ro=Qe.createGain();let t=Qe.createDynamicsCompressor();ro.connect(t).connect(Qe.destination),Eu=Qe.createGain(),Eu.gain.value=.32,Eu.connect(ro),Tu=Qe.createBuffer(1,Qe.sampleRate,Qe.sampleRate);let e=Tu.getChannelData(0);for(let i=0;i<e.length;i++)e[i]=Math.random()*2-1}Qe.state!=="running"&&Qe.resume().catch(()=>{})}var _s=n=>440*2**((n-69)/12);function xe(n,t,e,i="square",s=.12,r=null,a=ro){let o=Qe.createOscillator(),l=Qe.createGain();o.type=i,o.frequency.setValueAtTime(n,t),r&&o.frequency.exponentialRampToValueAtTime(r,t+e),l.gain.setValueAtTime(1e-4,t),l.gain.linearRampToValueAtTime(s,t+.008),l.gain.exponentialRampToValueAtTime(8e-4,t+e),o.connect(l).connect(a),o.start(t),o.stop(t+e+.02)}function Ui(n,t,e=.2,i=3e3,s="highpass",r=ro){let a=Qe.createBufferSource(),o=Qe.createGain(),l=Qe.createBiquadFilter();a.buffer=Tu,l.type=s,l.frequency.value=i,o.gain.setValueAtTime(e,n),o.gain.exponentialRampToValueAtTime(8e-4,n+t),a.connect(l).connect(o).connect(r),a.start(n,Math.random()*.5),a.stop(n+t)}function Wt(n){if(!Qe||jy||Qe.state!=="running")return;let t=Qe.currentTime+.005;({beep:()=>xe(440,t,.22,"square",.16),go:()=>{xe(880,t,.6,"square",.16),xe(1318,t,.6,"triangle",.16)},box:()=>[76,79,84].forEach((e,i)=>xe(_s(e),t+i*.05,.12,"square",.07)),got:()=>[72,84].forEach((e,i)=>xe(_s(e),t+i*.09,.2,"triangle",.2)),pad:()=>{xe(220,t,.4,"sawtooth",.12,900),Ui(t,.35,.12,1200)},mini:()=>{xe(330,t,.25,"sawtooth",.09,990),Ui(t,.2,.08,2e3)},cava:()=>{xe(160,t,.08,"sine",.5,700),Ui(t+.04,.5,.18,4e3)},wall:()=>{xe(110,t,.16,"square",.18,50),Ui(t,.12,.2,500,"lowpass")},hurt:()=>{[70,66,62,57].forEach((e,i)=>xe(_s(e),t+i*.09,.14,"sawtooth",.12)),Ui(t,.2,.2,800,"lowpass")},block:()=>{xe(1200,t,.25,"sine",.2,2400)},uva:()=>xe(900,t,.35,"triangle",.2,250),warn:()=>{xe(1046,t,.09,"square",.12),xe(1046,t+.14,.09,"square",.12)},trap:()=>xe(200,t,.18,"sine",.35,70),confeti:()=>{Ui(t,.6,.2,2500),[84,88,91].forEach((e,i)=>xe(_s(e),t+i*.06,.2,"triangle",.1))},campana:()=>[1,2.01,2.99,4.2].forEach((e,i)=>xe(220*e,t,2.2/(i+1),"sine",.3/(i+1))),cohete:()=>{xe(120,t,1.2,"sawtooth",.16,700),Ui(t,1.2,.18,900)},lap:()=>[79,83,86].forEach((e,i)=>xe(_s(e),t+i*.08,.2,"square",.09)),spark1:()=>xe(1400,t,.08,"square",.05),spark2:()=>xe(2e3,t,.1,"square",.06),join:()=>{xe(_s(72+Math.floor(Math.random()*5)*2),t,.14,"triangle",.25),xe(_s(84),t+.08,.16,"triangle",.18)},flap:()=>xe(300,t,.1,"triangle",.16,560),gate:()=>xe(988,t,.07,"square",.035),uvita:()=>{xe(1046,t,.07,"square",.07),xe(1568,t+.06,.12,"square",.07)},puff:()=>Ui(t,.16,.12,900,"bandpass"),wind:()=>{Ui(t,1.9,.26,700,"bandpass"),xe(260,t,1.6,"sine",.07,520)},fin:()=>[67,72,76,79,84].forEach((e,i)=>xe(_s(e),t+i*.1,i===4?.7:.14,"square",.1)),drum:()=>{for(let e=0;e<22;e++)Ui(t+e*.055,.05,.04+e*.008,900,"bandpass");Ui(t+1.25,.9,.35,5e3)},boom:()=>{Ui(t,.9,.35,260,"lowpass"),Ui(t+.1,.7,.07,5e3)}}[n]||(()=>{}))()}var qm=n=>{try{navigator.vibrate?.(n)}catch{}},Zy=n=>n.length?Math.max(...n):0,Xm=["#ffffff","#fff4dc","#ffe9b0"];var Au=class{constructor(){this.m=new Map}push(t,e){for(let[i,s,r,a,o,l]of t){let c=this.m.get(i);if(c||this.m.set(i,c={b:[],a:0,t0:0,dead:0}),!a){c.end=!0;continue}(c.a!==a||!c.t0&&o)&&c.a!==a&&(c.dead=0,c.b=[]),c.a=a,c.dead||(c.t0=o);let h=(l-e)/1e3;l&&(!c.b.length||h>c.b[c.b.length-1][0])&&(c.b.push([h,s,r]),c.b.length>24&&c.b.shift())}}at(t,e){let i=this.m.get(t);if(!i)return null;if(i.dead){let o=e-i.dt;return o>1.3?null:{x:i.dx+o*9,y:i.dy-62*o+131*o*o,v:60,dead:!0,a:i.a}}if(i.end)return null;if(!i.t0)return{x:0,y:46,v:0,idle:!0,a:i.a};let s=i.b,r=46,a=0;if(s.length){let o=s.length-1;if(e>=s[o][0]){let l=Math.min(.3,e-s[o][0]);r=s[o][1]+s[o][2]*l+131*l*l,a=s[o][2]+262*l}else{for(;o>0&&s[o-1][0]>e;)o--;let l=s[Math.max(0,o-1)],c=s[o],h=c[0]>l[0]?Math.max(0,(e-l[0])/(c[0]-l[0])):0;r=l[1]+(c[1]-l[1])*h,a=l[2]+(c[2]-l[2])*h}}return{x:Nn(e-i.t0/1e3),y:Math.min(r,90),v:a,t:e-i.t0/1e3,a:i.a}}crash(t,e){let i=this.m.get(t.id);i&&(i.dead=1,i.dt=e,i.dx=t.d,i.dy=t.y,t.end&&(i.end=!0))}},ao=class{constructor(t,{race:e,players:i,me:s,now:r,send:a,code:o,onEnd:l,debug:c}){Object.assign(this,{race:e,me:s,now:r,send:a,onEnd:l}),this.P=new Map(i.map(u=>[u.id,u])),this.C=Ws(e.seed),this.b=Dh(),this.ids=e.ids.filter(u=>this.P.has(u)),this.spect=!e.ids.includes(s),this.tr=new Au,this.acc=0,this.count=9,this.last=performance.now(),this.t0=0,this.wait=0,this.X=0,this.root=$e('<div class="race fly"><canvas class="gl"></canvas><div class="sc" hidden><b>0</b></div><div class="try"></div><div class="tm" hidden></div><div class="toast"></div><div class="big"></div><div class="flash"></div><div class="tap"><b></b><svg viewBox="0 0 60 60"><circle cx="30" cy="30" r="12"/><circle cx="30" cy="30" r="24" class="o"/></svg><span>Toca para volar</span></div><div class="card" hidden></div><div class="done" hidden></div><div class="fps" hidden></div><div class="rot"><b>Gira el m\xF3vil</b><span>Se juega en vertical</span></div></div>'),t.append(this.root),this.q=u=>this.root.querySelector(u),this.w=new uh(this.q(".gl"),e.seed,{code:o});for(let u of this.ids)u!==s&&this.w.add(this.P.get(u),{ghost:!0});this.spect||this.w.add(this.P.get(s)),this.w.r.compile(this.w.scene,this.w.cam),c&&this.debug(),this.pips(),this.spect&&(this.q(".tap").hidden=!0,this.final("Entras en la pr\xF3xima prueba"));let h=u=>{u.target.closest(".done button,.quit")||(u.preventDefault(),this.tap())};this.root.addEventListener("pointerdown",h);for(let u of["touchstart","touchmove"])this.root.addEventListener(u,d=>{d.target.closest(".done button,.quit")||d.preventDefault()},{passive:!1});this.root.addEventListener("contextmenu",u=>u.preventDefault()),this.kd=u=>{(u.key===" "||u.key==="ArrowUp")&&!u.repeat&&(u.preventDefault(),this.tap())},addEventListener("keydown",this.kd),this.w.r.setAnimationLoop(()=>this.frame())}debug(){this.dbg=!this.dbg,this.q(".fps").hidden=!this.dbg}destroy(){this.dead=!0,removeEventListener("keydown",this.kd),this.w.r.setAnimationLoop(null),this.w.dispose(),this.root.remove()}time(){return(this.now()-this.race.startAt)/1e3}tap(){let t=this.b,e=this.time();if(!(this.spect||this.fin||e<0||e>120)){if(t.dead){if(this.wait>0||!Nh(t))return;this.X=0,this.ready();return}t.fly||(this.t0=Math.max(1,Math.round(e*1e3)),this.acc=0,this.q(".tap").hidden=!0,this.q(".sc").hidden=!1,this.q(".sc b").textContent="0"),this.pend=!0,Wt("flap")}}ready(){this.q(".card").hidden=!0,this.q(".sc").hidden=!0;let t=this.q(".tap");t.hidden=!1,t.firstChild.textContent=this.b.a===3?"\xDAltimo intento":`Intento ${this.b.a}`,this.idle=0,this.pips()}pips(){let t=this.b;this.q(".try").innerHTML=this.spect?"":Array.from({length:3},(e,i)=>`<i class="${i<t.scores.length?"no":i===t.a-1?"on":""}">${i<t.scores.length?t.scores[i]:""}</i>`).join("")}toast(t,e=""){let i=this.q(".toast"),s=$e(`<div class="${e}">${t}</div>`);for(i.prepend(s);i.children.length>1;)i.lastChild.remove();setTimeout(()=>s.remove(),1700)}big(t,e=""){this.q(".big").innerHTML=t?`<div class="${e}">${t}</div>`:""}msg(t){if(t.t==="s"){if(this.tr.push(t.k.filter(e=>e[0]!==this.me),this.race.startAt),!this.sync&&!this.spect){this.sync=!0;let e=t.k.find(i=>i[0]===this.me);if(e&&this.time()>1.5&&!this.b.scores.length&&(e[3]===0||e[3]>1)){let i=e[3]===0?3:e[3]-1;this.b.scores=this.race.mine?.length===i?[...this.race.mine]:Array(i).fill(0),e[3]===0?(this.b.dead=!0,this.b.y=200,this.final("Ya has hecho tus tres intentos")):(this.b.a=e[3],this.ready())}}}else t.t==="fx"&&t.f==="crash"&&t.id!==this.me&&this.tr.crash(t,this.time())}ev=t=>{let e=this.b,i=this.w;if(t==="flap")i.puff(this.X-2.5,e.y+4,Xm,9,13,{vy:-34,g:30,l:.5,z:1});else if(t==="gate"){let s=this.q(".sc b");s.textContent=e.g,s.className="",s.offsetWidth,s.className="up",Wt("gate"),qm(12);let r=Math.max(0,...e.scores);e.scores.length&&e.g===r+1&&r>0&&(this.toast("\xA1Tu mejor marca!","good"),Wt("uvita")),i.puff(this.X,e.y-3,["#ffd23f","#fff4dc"],7,24,{g:20})}else if(t==="crash"){Wt("hurt"),Wt("cava"),qm([160,50,220]),i.sh=1,i.hit={i:this.near(),t:i.t},i.puff(this.X,e.y,[...Xm,"#ffd23f",ii(this.P.get(this.me))],46,58,{l:1.1});let s=this.q(".flash");s.className="flash",s.offsetWidth,s.className="flash on",this.wait=.75,this.pips(),this.lastCrash={t:"crash",a:e.a,g:e.g,d:Math.round(Nn(e.t)*10)/10,y:Math.round(e.y),st:e.st},this.send(this.lastCrash),this.lastG=e.g,e.scores.length>=3?setTimeout(()=>!this.dead&&this.final("\xA1Tres de tres!"),900):setTimeout(()=>!this.dead&&e.dead&&this.card(),420)}};near(){let t=this.C.g[Math.max(0,this.b.g-1)],e=this.C.g[this.b.g];return Math.abs(e.x-this.X)<Math.abs(t.x-this.X)?e.i:t.i}card(){if(this.time()>120)return;let t=this.b,e=this.q(".card"),i=this.lastG;this.q(".sc").hidden=!0,e.hidden=!1,e.innerHTML=`<small>${i===0?"Ni una":i<5?"Se puede mejorar":i<12?"Nada mal":i<22?"\xA1Qu\xE9 vuelo!":"\xA1Barbaridad!"}</small><b>${i}</b><p>${3-t.scores.length===1?"Te queda un intento":`Te quedan ${3-t.scores.length} intentos`}</p><span>Toca para seguir</span>`}final(t){if(this.fin)return;this.fin=!0;let e=this.b,i=this.q(".done");for(let r of[".card",".tap",".sc",".try",".tm"])this.q(r).hidden=!0;i.hidden=!1;let s=Zy(e.scores);i.innerHTML=`<small>${Oe(t)}</small>${this.spect?"":`<b>${s}</b><p>${s===1?"obst\xE1culo":"obst\xE1culos"} en tu mejor vuelo</p><div class="tr">${e.scores.map(r=>`<i class="${r===s?"on":""}">${r}</i>`).join("")}</div>`}${this.onEnd?'<button class="btn" data-a="again">Otra vez</button><button class="btn alt" data-a="exit">Salir</button>':'<p class="tv">Mira la tele: a\xFAn queda gente volando</p>'}`,this.onEnd&&(i.onclick=r=>{let a=r.target.dataset?.a;a&&this.onEnd(a)}),this.spect||Wt("fin")}frame(){if(this.dead)return;let t=performance.now(),e=(t-this.last)/1e3,i=Math.min(.1,e);this.last=t;let s=this.time(),r=this.b,a=this.w,o=Math.max(0,Math.ceil(-s));o!==this.count&&(o<=3&&o>0&&(this.big(o),Wt("beep")),o<=0&&this.count>0&&this.count<9&&(this.big("\xA1YA!","go"),Wt("go"),setTimeout(()=>this.big(""),600)),this.count=Math.max(0,o),o>0?this.q(".tap b").textContent="Tres intentos":!this.spect&&!r.fly&&!r.dead&&this.ready()),this.wait=Math.max(0,this.wait-e),s>0&&!r.fly&&!r.dead&&!this.fin&&!this.spect&&(this.idle=(this.idle||0)+i)>7&&this.tap(),r.dead&&!this.fin&&!this.wait&&(this.dw=(this.dw||0)+i)>6&&(this.dw=0,this.tap()),r.dead||(this.dw=0);let l=1/120;if(r.dead&&this.wait>.62&&(l=0),l)for(this.acc=Math.min(.12,this.acc+i);this.acc>=l;)this.acc-=l,this.pend&&(this.pend=!1,So(r,this.ev)),Mo(r,l,this.C,this.ev),r.fly&&(this.X=Nn(r.t));!this.spect&&!this.fin&&s>120&&(r.fly&&To(r,this.ev),this.lim||(this.lim=!0,setTimeout(()=>!this.dead&&this.final("\xA1Tiempo!"),900)));let c=this.now();!this.spect&&!r.dead&&!this.fin&&s>-1&&c-(this.ls||0)>95&&(this.ls=c,this.send({t:"p",k:[+r.y.toFixed(1),Math.round(r.v),r.a,r.fly?this.t0:0,r.g,Math.round(c)]}));let h=this.fin||this.spect?this.follow(s,i):null,u=h?h.x:this.X,d=h?50-h.y:50-(r.dead?Math.min(70,r.y):r.y);for(let g of this.ids){if(g===this.me)continue;let v=this.tr.at(g,s-.2);a.bird(g,v?v.x:0,v?v.y:200,v?v.v:0,i,{idle:v?.idle,dead:v?.dead,show:!!v&&Math.abs(v.x-u)<75&&!(v.idle&&!this.fin)})}this.spect||a.bird(this.me,this.X,!r.fly&&!r.dead?46+Math.sin(t/260)*1.5:r.y,r.v,i,{idle:!r.fly&&!r.dead,dead:r.dead});let p=r.fly||r.dead?r.t:0,m=h?.t??p;a.frame(u,d,s,i,h?this.C.g.findIndex(g=>g.x>u):r.g,()=>m),a.pace(e);let x=120-s,f=this.q(".tm");if(x<30&&s>0&&!this.fin){f.hidden=!1;let g=Math.max(0,Math.ceil(x))+" s";f.textContent!==g&&(f.textContent=g)}this.dbg&&(this.q(".fps").textContent=`${Math.round(1e3/(a.ft||16))} fps \xB7 x${a.pr.toFixed(2)}${this.ping?" \xB7 "+Math.round(this.ping())+" ms":""}`)}follow(t,e){let i=null;for(let a of this.ids){if(a===this.me)continue;let o=this.tr.at(a,t-.2);o&&!o.dead&&!o.idle&&(!i||o.x>i.x)&&(i=o)}let s=this.fc||={x:this.X,y:46},r=i?i.x:s.x;return s.x+=(r-s.x)*(Math.abs(r-s.x)>160?1:1-Math.exp(-e*6)),i&&(s.y+=(i.y-s.y)*e*5),{x:s.x,y:s.y,t:i?i.t:0}}};function Ym(n,t,{n:e=4,onExit:i}){let s=["Paquita","Turbo","Curro","Lola","Chispas"],r=s.slice(0,e).map((b,S)=>({id:"b"+S,name:b,av:(S*5+3+(t.av||0))%12,n:S+1,team:-1,bot:!0})),a=[...r,{...t,id:"me",n:0,team:-1}],o=a.map(b=>b.id),l=Math.random()*1e9|0,c=Date.now()+3300,h=()=>Date.now(),u,d=new wo({ids:o,bots:r.map(b=>b.id),seed:l,startAt:c,now:h,emit:b=>u.msg(b)}),p=new Eo(l,r,{now:h,startAt:c,send:(b,S)=>d.handle(b,S)}),m={},x=m.stop=()=>{clearInterval(v),u.destroy()};m.view=u=new ao(n,{race:{seed:l,startAt:c,ids:o},players:a,me:"me",now:h,send:b=>d.handle("me",b),onEnd:b=>{x(),i(b==="again")}});let f=Date.now(),g=0,v=setInterval(()=>{let b=Date.now(),S=Math.min(.3,(b-f)/1e3);for(f=b;S>0;){let M=Math.min(S,.016666666666666666);p.step(M),S-=M}p.pack().forEach(([M,..._])=>d.pos(M,_)),++g%3===0&&u.msg(d.snap())},33),y=$e('<button class="quit" aria-label="Salir">\xD7</button>');return y.onclick=()=>{x(),i()},u.root.append(y),m}var Jy=[["eiffel","Torre Eiffel, Par\xEDs","Francia","FR",48.85908,2.29287,5760,"5/5a/Mapillary_%284jQnB8XkNUM3E59wDzG1Io%29_%28Harsake%29_2024-06-10_06H23M43S000.jpg","Harsake","CC BY-SA 4.0","En verano el hierro se dilata y la torre crece unos 15 cent\xEDmetros."],["louvre","Louvre, Par\xEDs","Francia","FR",48.86169,2.33342,12864,"d/d6/Louvre_panosphere_20200303.jpg","Daniel Kraft","CC BY-SA 3.0","Antes de ser museo fue fortaleza y palacio de los reyes de Francia."],["londres","Puente de Westminster, Londres","Reino Unido","GB",51.50076,-.12121,12750,"6/6f/Westminster_Bridge_panosphere_20250522.jpg","Domob","CC BY-SA 4.0","Big Ben es el nombre de la campana, no el de la torre."],["roma","Coliseo, Roma","Italia","IT",41.89,12.49115,7680,"b/b8/Mapillary_%28cbpvK42wjRoZV3Tri0Iaxy%29_%28mapconcierge%29_2025-03-06_07H17M12S505.jpg","mapconcierge","CC BY-SA 4.0","Cab\xEDan unas 50.000 personas y la entrada era gratis."],["vaticano","Plaza de San Pedro","Ciudad del Vaticano","VA",41.90206,12.45747,7680,"c/c8/Mapillary_%28mapconcierge%29_2025-04-21_14H36M30S514_%282112408869182068_at_m2eOt8RdrXv9nx3oSl6ZgJ_with_RICOH_RICOH_THETA_X%29.jpg","mapconcierge","CC BY-SA 4.0","Es la plaza principal del pa\xEDs m\xE1s peque\xF1o del mundo."],["venecia","Plaza de San Marcos, Venecia","Italia","IT",45.43428,12.33846,16384,"4/43/Piazza_san_marco_%E2%80%93_Panorama_%28Greg_Zaal_and_Rico_Cilliers_via_Poly_Haven%29.jpg","Greg Zaal y Rico Cilliers","CC0","La ciudad se reparte en m\xE1s de cien islas unidas por puentes."],["berlin","Puerta de Brandeburgo, Berl\xEDn","Alemania","DE",52.51631,13.37809,7296,"4/40/2024-03-19_192645_Berlin_Brandenburger_Tor.jpg","Tim Rademacher","CC BY-SA 4.0","Durante casi treinta a\xF1os qued\xF3 encerrada junto al Muro."],["bruselas","Grand-Place, Bruselas","B\xE9lgica","BE",50.84668,4.35269,8704,"6/6a/Grand-Place%2C_Brussels%2C_photosphere.jpg","Sdkb","CC BY-SA 4.0","Cada dos veranos la cubren con una alfombra de flores gigante."],["santorini","Imerovigli, Santorini","Grecia","GR",36.43105,25.42463,1e4,"b/b3/Imerovigli_Panoramic_360_View_-_Santorini.jpg","Anna Tsolidou","CC BY-SA 4.0","La bah\xEDa es el cr\xE1ter de un volc\xE1n que se hundi\xF3 en el mar."],["reikiavik","Hallgr\xEDmskirkja, Reikiavik","Islandia","IS",64.14251,-21.92743,5760,"d/d3/Hallgr%C3%ADmskirkja_Reykjavik_Iceland_360_degree_panorama_2026-02-08_08-00-31_1.jpg","G. Edward Johnson","CC BY 4.0","La fachada imita las columnas de basalto de los volcanes."],["geysir","G\xE9iser Strokkur","Islandia","IS",64.31276,-20.30035,5760,"8/8d/Strokkur_Geysir_Iceland_360_degree_panorama_2026-02-06_07-59-00_1.jpg","G. Edward Johnson","CC BY 4.0","La palabra g\xE9iser viene de aqu\xED: de Geysir, su vecino."],["alpes","Gornergrat, frente al Cervino","Suiza","CH",45.98219,7.78225,19218,"4/48/Gornergrat_360_Grad_Panorama.jpg","Daniel Reust","CC BY-SA 4.0","Se llega en un tren cremallera que sube hasta los 3.089 metros."],["bombay","Puerta de la India, Bombay","India","IN",18.9225,72.8341,6528,"b/bc/Pano-20230403-Gateway-of-India.jpg","Fuzheado","CC BY-SA 4.0","Se levant\xF3 para recordar la visita del rey Jorge V en 1911."],["katmandu","Swayambhunath, Katmand\xFA","Nepal","NP",27.71626,85.28392,8704,"4/4e/Swayambhunath_Area_01_360.jpg","Acharya Bipin","CC BY-SA 4.0","Lo llaman el templo de los monos, y se entiende al llegar."],["ruta66","Roy\u2019s Motel, Ruta 66","Estados Unidos","US",34.55858,-115.74333,5760,"0/07/360_degree_panorama_Roys_Motel_Amboy_CA_2026-04-05_12-43-59_1.jpg","G. Edward Johnson","CC BY 4.0","Est\xE1 en Amboy, un pueblo casi vac\xEDo del desierto de Mojave."],["washington","Monumento a Lincoln, Washington","Estados Unidos","US",38.8892,-77.05007,6720,"e/ed/Lincoln_Memorial_Interior%2C_360_degrees_%28acf47c1c-9601-4b1b-9225-cf25f6a89bf9%29.jpg","NPS","dominio p\xFAblico","En esta escalinata dijo Martin Luther King que ten\xEDa un sue\xF1o."],["canon","Gran Ca\xF1\xF3n del Colorado","Estados Unidos","US",36.04419,-111.82615,5376,"8/8a/Grand_Canyon_National_Park-_Desert_View_Point_and_Watchtower.jpg","Grand Canyon NPS","CC BY 2.0","Mide unos 446 kil\xF3metros de largo."],["niagara","Cataratas del Ni\xE1gara","Canad\xE1","CA",43.0796,-79.07825,5760,"e/e9/360_photo_between_Horseshoe_and_American_Falls_Niagara_Falls_Canada_2025-09-06_19-12-46_1.jpg","G. Edward Johnson","CC BY 4.0","El agua hace de frontera entre Canad\xE1 y Estados Unidos."],["mexico","Z\xF3calo, Ciudad de M\xE9xico","M\xE9xico","MX",19.43275,-99.13332,12e3,"b/b4/Panorama_esf%C3%A9rico_de_la_Plaza_de_la_Constituci%C3%B3n_de_la_Ciudad_de_M%C3%A9xico.jpg","ProtoplasmaKid","CC BY-SA 4.0","Debajo est\xE1n los restos de Tenochtitlan, la capital azteca."],["teotihuacan","Pir\xE1mides de Teotihuac\xE1n","M\xE9xico","MX",19.69899,-98.84415,6528,"0/06/Teotihuacan_Mexico_20251126_panorama_360.jpg","Fuzheado","CC0","Cuando llegaron los aztecas ya llevaba siglos abandonada."],["iguazu","Cataratas del Iguaz\xFA","Brasil y Argentina","BR",-25.69098,-54.43704,7168,"f/f5/Cataratas_do_Igua%C3%A7u_-_Panorama_360.jpg","Ricardo de Sampaio Dagnino","CC BY-SA 4.0","Son unos 275 saltos de agua en fila."],["cabo","Monta\xF1a de la Mesa, Ciudad del Cabo","Sud\xE1frica","ZA",-33.95855,18.40561,16384,"d/da/Table_mountain_1_%E2%80%93_Panorama_%28Greg_Zaal_and_Rico_Cilliers_via_Poly_Haven%29.jpg","Greg Zaal y Rico Cilliers","CC0","A la nube que la cubre la llaman el mantel."],["muralla","Gran Muralla, Mutianyu","China","CN",40.4329,116.57,8192,"b/b7/Mutianyu_%E2%80%93_Panorama_%28Greg_Zaal_via_Poly_Haven%29.jpg","Greg Zaal","CC0","Est\xE1s dentro de una de sus torres de vigilancia."],["shanghai","El Bund, Shangh\xE1i","China","CN",31.24168,121.48601,16384,"8/88/Shanghai_bund_%E2%80%93_Panorama_%28Greg_Zaal_via_Poly_Haven%29.jpg","Greg Zaal","CC0","Los rascacielos de enfrente eran campos y almacenes hasta los noventa."],["pekin","Puerta de Zhengyang, Pek\xEDn","China","CN",39.90098,116.39789,16384,"3/3d/Zhengyang_gate_%E2%80%93_Panorama_%28Greg_Zaal_via_Poly_Haven%29.jpg","Greg Zaal","CC0","Est\xE1 al sur de Tiananm\xE9n, en el eje de la Ciudad Prohibida."],["tokio","Shinjuku, Tokio","Jap\xF3n","JP",35.69186,139.70128,4992,"3/3d/360_panorama_-_Japan_-_Shinjuku_Station_-_east_exit_-_Nov_1_2016.jpg","nesnad","CC BY-SA 3.0","Es la estaci\xF3n con m\xE1s viajeros del mundo."],["retiro","Parque del Retiro, Madrid","Espa\xF1a","ES",40.41721,-3.6831,5760,"f/fc/360_panorama_Monument_to_Alfonso_XII_Madrid_2026-08-15_04-29-59_1.jpg","G. Edward Johnson","CC BY 4.0","El monumento que mira al estanque es el de Alfonso XII."],["sol","Puerta del Sol, Madrid","Espa\xF1a","ES",40.4169,-3.70262,5660,"4/4b/Mapillary_%28brnojom78tgxkhnpwfg7n9%29_%28ccossio%29_2017-05-19_05H27M24S000.jpg","ccossio","CC BY-SA 4.0","En Nochevieja, de aqu\xED salen las doce campanadas."],["moscu","Catedral de San Basilio, Mosc\xFA","Rusia","RU",55.75278,37.62367,5760,"0/05/Mapillary_%28maxfromh%29_2020-07-01_05H16M14S000_%28266815358527665_at_qc19xszhiv5ttybu453get_with_GoPro_GoPro_Max%29.jpg","maxfromh","CC BY-SA 4.0","La mand\xF3 construir Iv\xE1n el Terrible en el siglo XVI."],["amsterdam","Canales de \xC1msterdam","Pa\xEDses Bajos","NL",52.37463,4.88807,8e3,"3/33/Mapillary_%28MOhnWRiMH9YywAA_l23Ydg%29_%28amsterdam%29_2016-08-17_05H57M48S454.jpg","amsterdam","CC BY-SA 4.0","Tiene m\xE1s de mil puentes y m\xE1s bicis que habitantes."],["bangkok","Columpio Gigante, Bangkok","Tailandia","TH",13.752,100.50132,7680,"7/76/Mapillary_%28JIgtm4r7flTEpoxc28sjDG%29_%28mapconcierge%29_2024-12-18_02H00M32S034.jpg","mapconcierge","CC BY-SA 4.0","Los valientes se columpiaban en \xE9l para atrapar una bolsa de monedas."],["habana","Gran Teatro, La Habana","Cuba","CU",23.13627,-82.35962,5660,"a/a7/Mapillary_16H47M30S000_La_Habana_cu_%28_0ELnhDot6i_VZAi5SR1sA%2C_469586530822344%29_%28gyllen%29_2016-12-20.jpg","gyllen","CC BY-SA 4.0","Es la sede del Ballet Nacional de Cuba, al lado del Capitolio."],["times","Times Square, Nueva York","Estados Unidos","US",40.75851,-73.98558,5760,"7/74/Mapillary_%2850GnIhPjvNzgDSRtlBMafH%29_%28CartographDots%29_2022-06-28_12H31M20S000.jpg","CartographDots","CC BY-SA 4.0","En Nochevieja baja aqu\xED una bola luminosa, seis horas m\xE1s tarde que en Espa\xF1a."],["machu","Machu Picchu","Per\xFA","PE",-13.16339,-72.54451,4096,"b/b0/Mapillary_%2838thnbClp0kOZUc5WNDfYK%29_%28jaderbavaresco%29_2023-12-29_09H43M52S178_%287324758794221145_via_GoPro_GoPro_Max%29.jpg","jaderbavaresco","CC BY-SA 4.0","Las piedras encajan sin cemento."],["everest","Campo base del Everest","Nepal","NP",28.00443,86.85711,7680,"8/84/Mapillary_%28gallimaps%29_2024-04-30_06H50M25S000_%281133332504454607_at_rRikwTcQ7W9zA8F5x4SpIe_with_Labpano_Pilot_Era%29.jpg","gallimaps","CC BY-SA 4.0","Est\xE1 a m\xE1s de 5.300 metros: aqu\xED falta la mitad del aire."]],gh=Jy.map(([n,t,e,i,s,r,a,o,l,c,h])=>({k:n,n:t,c:e,cc:i,la:s,lo:r,w:a,u:o,by:l,lic:c,fact:h})),Zn=Object.fromEntries(gh.map(n=>[n.k,n])),$m="https://upload.wikimedia.org/wikipedia/commons/",jm=(n,t)=>{let e=Zn[n];return e&&(t?`${$m}thumb/${e.u}/${t}px-${e.u.slice(5)}`:$m+e.u)},mh=Math.PI/180,Ky=(n,t,e,i)=>{let s=Math.sin((e-n)*mh/2)**2+Math.cos(n*mh)*Math.cos(e*mh)*Math.sin((i-t)*mh/2)**2;return 12742*Math.asin(Math.min(1,Math.sqrt(s)))},Ru=n=>n==null?0:Math.min(5e3,Math.round(5e3*Math.exp(-Math.max(0,n-25)/2e3))),Zm=n=>n<1?"en el sitio exacto":`a ${Di(n<100?Math.round(n):Math.round(n/10)*10)} km`,Di=n=>String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g,n<1e4?"":".");function Jm(n,t=Math.random){let e=[],i=new Set,s=()=>{let r=gh.map(a=>a.k).filter(a=>!e.includes(a)&&!n.includes(a));for(let a=r.length-1;a>0;a--){let o=t()*(a+1)|0;[r[a],r[o]]=[r[o],r[a]]}n.push(...r)};for(;e.length<5;){let r=n.findIndex(o=>Zn[o]&&!i.has(Zn[o].cc));r<0&&(s(),r=n.findIndex(o=>Zn[o]&&!i.has(Zn[o].cc)));let a=n.splice(r,1)[0];i.add(Zn[a].cc),e.push(a)}return e}var Cu=(n,t,e)=>Math.max(t,Math.min(e,Number.isFinite(+n)?+n:0)),kr=class{static LOOK=45e3;static BY=Zn;static SHOW=1e4;constructor({ids:t,bots:e=[],places:i,startAt:s,now:r,emit:a,keep:o,save:l}){if(Object.assign(this,{places:i,startAt:s,now:r,emit:a,save:l,bots:new Set(e)}),this.traps=new Map,this.look=this.constructor.LOOK,this.k=new Map(t.map((c,h)=>[c,{id:c,km:[],ms:[],g:null,ok:!1,skill:(h*.618+.3)%1,fin:0}])),o){this.i=o.i,this.ph=o.ph,this.from=o.from,this.until=o.until;for(let[c,h,u,d,p]of o.k){let m=this.k.get(c);m&&Object.assign(m,{km:h,ms:u,g:d,ok:p})}}else this.i=0,this.ph="look",this.from=s,this.until=s+this.look;this.plan()}dump(){return{i:this.i,ph:this.ph,from:this.from,until:this.until,k:[...this.k.values()].map(t=>[t.id,t.km,t.ms,t.g,t.ok])}}get P(){return this.constructor.BY[this.places[this.i]]}plan(){for(let t of this.bots){let e=this.k.get(t);if(!e||e.ok)continue;let i=Math.random()<.3+e.skill*.6?this.P:gh[Math.random()*gh.length|0],s=(1.2-e.skill)*9*Math.random(),r=Math.random()*6.3;e.at=this.from+6e3+Math.random()*22e3,e.pg=[Cu(i.la+Math.sin(r)*s,-55,75),i.lo+Math.cos(r)*s]}}pos(){}handle(t,e){let i=this.k.get(t);if(!i||e.t!=="pin"||e.i!==this.i||this.ph!=="look"||i.ok||this.now()<this.from)return;let s=this.read(e);s&&(i.g=s,e.ok&&(i.ok=!0,i.at2=this.now(),this.dirty=!0))}read(t){return[+Cu(t.la,-85,85).toFixed(4),+(((Cu(t.lo,-1e4,1e4)+180)%360+360)%360-180).toFixed(4)]}pts(t){return Ru(t)}tot(t){return t.km.reduce((e,i)=>e+this.pts(i),0)}order(){return[...this.k.values()].sort((t,e)=>this.tot(e)-this.tot(t)||t.ms.reduce((i,s)=>i+s,0)-e.ms.reduce((i,s)=>i+s,0))}snap(t){let e=this.now();if(!t&&!this.dirty&&e-(this.ls||0)<1e3)return null;this.ls=e,this.dirty=!1;let i={t:"s",T:e,i:this.i,ph:this.ph,from:this.from,until:this.until,k:[...this.k.values()].filter(s=>s.ok||this.ph==="show").map(s=>s.id)};return this.ph==="show"&&(i.g=[...this.k.values()].filter(s=>s.g).map(s=>[s.id,...s.g,+s.km[this.i].toFixed(this.dec??1)])),i}err(t,e){return Ky(...t,e.la,e.lo)}close(){let t=this.P;for(let e of this.k.values()){for(!e.g&&this.bots.has(e.id)&&(e.g=e.pg);e.km.length<this.i;)e.km.push(null),e.ms.push(this.look);e.km[this.i]=e.g?this.err(e.g,t):null,e.ms[this.i]=e.ok&&e.at2?e.at2-this.from:this.look}}over(t,e){if(this.ph==="look"){for(let a of this.bots){let o=this.k.get(a);o&&!o.ok&&o.at&&t>o.at&&(o.g=o.pg,o.ok=!0,o.at2=t,this.dirty=!0)}let i=[...this.k.values()],s=i.filter(a=>!this.bots.has(a.id)),r=(s.length?s:i).filter(a=>!a.ok&&(this.bots.has(a.id)||e(a.id)));t>this.from+3e3&&!r.length&&(this.until=Math.min(this.until,t+900)),t>=this.until+(r.length?400:0)&&(this.close(),this.ph="show",this.from=t,this.until=t+this.constructor.SHOW,this.dirty=!0,this.save?.())}else if(t>=this.until){if(this.i>=this.places.length-1)return!0;this.i++,this.ph="look",this.from=t+700,this.until=this.from+this.look;for(let i of this.k.values())i.g=null,i.ok=!1,i.at=i.at2=0;this.plan(),this.dirty=!0,this.save?.()}return!1}result(){this.ph==="look"&&[...this.k.values()].some(r=>r.g)&&this.close();let t=r=>r.km.filter(a=>a!=null),e=Math.max(1,...[...this.k.values()].map(r=>r.km.length)),i=r=>Math.round(this.tot(r)/(50*e)),s=r=>r.reduce((a,o)=>a+o,0);return{rows:this.order().map(r=>({id:r.id,ok:t(r).length>0,n:`${i(r)}\xA0%`,txt:`${i(r)}\xA0% de punter\xEDa`,dl:"Error en cada sitio",dist:r.km.map(a=>a==null?"sin marcar":`${Di(a<100?a:Math.round(a/10)*10)} km`)})),last:"Que otro conduzca a la vuelta",pool:[["Chincheta de oro","Clav\xF3 # a menos de 100 km",r=>t(r).filter(a=>a<100).length,1,r=>r===1?"un sitio":`${r} sitios`],["Br\xFAjula rota","Fall\xF3 un sitio por # km",r=>Math.round(Math.max(0,...t(r))),7e3,Di],["Taxista nato","Contest\xF3 en # segundos de media",r=>t(r).length===e&&e>1?60-s(r.ms)/e/1e3:0,25,r=>Math.round(60-r)],["Hasta el \xFAltimo segundo","Se lo pens\xF3 # segundos de media",r=>t(r).length?Math.round(s(r.ms)/r.ms.length/1e3):0,25],["Kil\xF3metros gratis","# km de error entre todos los sitios",r=>Math.round(s(t(r))),12e3,Di]]}}};var Hr=new Map,Qy=n=>new Promise(t=>setTimeout(t,n));async function tb(n,t){for(let e=0;e<4;e++){try{let i=await fetch(e%2?jm(n,t):`/api/geo/${n}/${t}`);if(i.ok)return await createImageBitmap(await i.blob())}catch{}await Qy(500*e)}throw Error("foto")}function oo(n,t){let e=n+t;if(!Hr.has(e)){let i=tb(n,t);i.catch(()=>Hr.delete(e)),Hr.set(e,i)}return Hr.get(e)}function Iu(n=[]){for(let[t,e]of Hr)n.some(i=>t.startsWith(i))||(Hr.delete(t),e.then(i=>i.close?.(),()=>{}))}var eb=`#version 300 es
precision highp float;in vec2 p;out vec4 o;uniform sampler2D t;uniform vec4 v;uniform float a;
void main(){vec3 d=normalize(vec3(p.x*v.w*v.z,p.y*v.z,-1.));float c=cos(v.y),s=sin(v.y);d=vec3(d.x,d.y*c-d.z*s,d.y*s+d.z*c);float l=atan(d.x,-d.z)+v.x;o=vec4(texture(t,vec2(l*.15915494+.5,.5-asin(clamp(d.y,-1.,1.))*.31830989)).rgb*a,1.);}`,xh=class{constructor(t,{fov:e=74,spin:i=0,touch:s=!0,onLook:r}={}){Object.assign(this,{cv:t,fov:e,spin:i,yaw:0,pitch:0,vy:0,vp:0,a:0,ready:!1,dirty:!0,onLook:r});let a=this.g=t.getContext("webgl2",{antialias:!1,alpha:!1,powerPreference:"high-performance"});if(!a)return;let o=(h,u)=>{let d=a.createShader(h);return a.shaderSource(d,u),a.compileShader(d),d},l=a.createProgram();a.attachShader(l,o(a.VERTEX_SHADER,`#version 300 es
out vec2 p;void main(){p=vec2((gl_VertexID<<1)&2,gl_VertexID&2)*2.-1.;gl_Position=vec4(p,0.,1.);}`)),a.attachShader(l,o(a.FRAGMENT_SHADER,eb)),a.linkProgram(l),a.useProgram(l),this.uv=a.getUniformLocation(l,"v"),this.ua=a.getUniformLocation(l,"a"),this.max=a.getParameter(a.MAX_TEXTURE_SIZE);let c=a.createTexture();a.bindTexture(a.TEXTURE_2D,c);for(let[h,u]of[[a.TEXTURE_WRAP_S,a.REPEAT],[a.TEXTURE_WRAP_T,a.CLAMP_TO_EDGE],[a.TEXTURE_MIN_FILTER,a.LINEAR],[a.TEXTURE_MAG_FILTER,a.LINEAR]])a.texParameteri(a.TEXTURE_2D,h,u);s&&this.touch()}async show(t,e=0,i=0){if(this.k=t,this.ready=!1,this.a=0,this.yaw=e,this.pitch=0,this.vy=this.vp=0,this.dirty=!0,!!this.g)for(let s of i?[1920,3840,0]:[1920,3840])try{let r=await oo(t,s);if(this.k!==t||this.dead||r.width>this.max)return;let a=this.g;a.texImage2D(a.TEXTURE_2D,0,a.RGB,a.RGB,a.UNSIGNED_BYTE,r),this.ready=!0,this.dirty=!0}catch{if(this.k!==t)return}}touch(){let t=this.cv,e=new Map,i=0,s=0,r=()=>2*Math.tan(this.fov*Math.PI/360)/t.clientHeight;t.addEventListener("pointerdown",o=>{try{t.setPointerCapture(o.pointerId)}catch{}e.set(o.pointerId,[o.clientX,o.clientY]),i=0,this.held=!0,this.vy=this.vp=0}),t.addEventListener("pointermove",o=>{let l=e.get(o.pointerId);if(!l)return;let c=performance.now(),h=Math.max(.008,(c-s)/1e3);s=c;let u=r()/e.size,d=(o.clientX-l[0])*u,p=(o.clientY-l[1])*u;if(this.turn(-d,p),e.size===1&&(this.vy=this.vy*.5-d/h*.5,this.vp=this.vp*.5+p/h*.5),e.set(o.pointerId,[o.clientX,o.clientY]),e.size===2){let[m,x]=[...e.values()],f=Math.hypot(m[0]-x[0],m[1]-x[1]);i&&this.zoom(i/f),i=f}this.spin=0,this.onLook?.()});let a=o=>{e.delete(o.pointerId),i=0,e.size||(this.held=!1,performance.now()-s>80&&(this.vy=this.vp=0))};t.addEventListener("pointerup",a),t.addEventListener("pointercancel",a),t.addEventListener("wheel",o=>{o.preventDefault(),this.zoom(1+Math.sign(o.deltaY)*.08)},{passive:!1})}zoom(t){this.fov=Math.max(28,Math.min(100,this.fov*t)),this.dirty=!0}turn(t,e){this.yaw+=t,this.pitch=Math.max(-1.45,Math.min(1.45,this.pitch+e)),this.dirty=!0}frame(t){let e=this.g,i=this.cv;if(!e)return;let s=Math.min(2,devicePixelRatio||1),r=Math.round(i.clientWidth*s),a=Math.round(i.clientHeight*s);if(!(!r||!a)){if((i.width!==r||i.height!==a)&&(i.width=r,i.height=a,this.dirty=!0),!this.held&&Math.abs(this.vy)+Math.abs(this.vp)>.01){this.turn(this.vy*t,this.vp*t);let o=Math.exp(-t*4.5);this.vy*=o,this.vp*=o}this.spin&&(this.yaw+=this.spin*t,this.dirty=!0),this.ready&&this.a<1&&(this.a=Math.min(1,this.a+t*3),this.dirty=!0),!this.ready&&this.a&&(this.a=0,this.dirty=!0),this.dirty&&(this.dirty=!1,e.viewport(0,0,r,a),e.uniform4f(this.uv,this.yaw,this.pitch,Math.tan(this.fov*Math.PI/360),r/a),e.uniform1f(this.ua,this.a),e.drawArrays(e.TRIANGLES,0,3))}}dispose(){this.dead=!0,this.g?.getExtension("WEBGL_lose_context")?.loseContext()}};var Rn=Math.PI*2,ib=["#fbe9bd","#dfe79b","#f6cf92","#f3bfae","#cfe0b4"],nb="#8fc7cf",Km,Pu=()=>Km||=fetch("/world.json").then(n=>n.json()).catch(n=>{throw Km=null,n}),Hs=n=>(n+180)/360,Vr=n=>.5-Math.log(Math.tan(Math.PI/4+Math.max(-85,Math.min(85,n))*Math.PI/360))/Rn,sb=n=>(Math.atan(Math.exp((.5-n)*Rn))*2-Math.PI/2)*180/Math.PI,Gr=(n,t,e)=>Math.max(t,Math.min(e,n));function Qm(n,t){let e=new Path2D,i=[9e9,9e9,-9e9,-9e9];for(let s of n){let r=0,a=0;for(let o=0;o<s.length;o+=2){r+=s[o],a+=s[o+1];let l=Hs(r/t)*4096,c=Vr(a/t)*4096;o?e.lineTo(l,c):e.moveTo(l,c),l<i[0]&&(i[0]=l),c<i[1]&&(i[1]=c),l>i[2]&&(i[2]=l),c>i[3]&&(i[3]=c)}e.closePath()}return{p:e,b:i}}var _h,t0,rb=n=>{_h||(_h=n.C.map(t=>({cc:t[0],n:t[1],x:Hs(t[2])*4096,y:Vr(t[3])*4096,a:Math.sqrt(t[4]),c:ib[t[5]],lo:Qm(t[6],20),hr:t[7]})).sort((t,e)=>e.a-t.a),t0=n.T.map(t=>({n:t[0],x:Hs(t[1])*4096,y:Vr(t[2])*4096,r:t[3],cap:t[4]})).sort((t,e)=>e.r-t.r))},vh=class n{constructor(t,{pick:e=null,big:i=1,small:s=1}={}){Object.assign(this,{cv:t,pick:e,big:i,small:s,x:.53,y:.4,z:0,marks:[],target:null,dirty:!0,t:0}),this.c=t.getContext("2d"),Pu().then(r=>{rb(r),this.ok=!0,this.dirty=!0},()=>{}),e&&this.touch()}size(){let t=this.cv,e=Math.min(2,devicePixelRatio||1),i=t.clientWidth,s=t.clientHeight;if(i&&(this.W!==i||this.H!==s||this.r!==e)){let r=this.W;if(this.W=i,this.H=s,this.r=e,t.width=Math.round(i*e),t.height=Math.round(s*e),(!r||!this.z)&&(this.z=this.min()),this.lim(),this.dirty=!0,this.refit){let a=this.refit;this.fit(...a)}}return i>0}min(){return Math.max(this.W*this.small,this.H/.62)}lim(){this.z=Gr(this.z,this.min(),9e4);let t=this.H/2/this.z;this.y=t*2>.7?.41:Gr(this.y,.06+t,.76-t),this.x-=Math.floor(this.x)}home(){this.an=null,this.refit=null,this.x=.53,this.y=.4,this.W&&(this.z=this.min(),this.lim()),this.dirty=!0}to(t,e,i,s=.9){this.an={x0:this.x,y0:this.y,z0:this.z,x:this.x+((t-this.x+1.5)%1+1)%1-.5,y:e,z:i,t:0,d:s}}fit(t,e=[40,40,40,40],i=7e3,s=1.1){if(this.refit=[t,e,i,0],!this.W||!t.length)return;let r=Hs(t[0][1]),a=9,o=9,l=-9,c=-9;for(let[p,m]of t){let x=Hs(m);x+=Math.round(r-x);let f=Vr(p);a=Math.min(a,x),l=Math.max(l,x),o=Math.min(o,f),c=Math.max(c,f)}let h=this.W-e[1]-e[3],u=this.H-e[0]-e[2],d=Gr(Math.min(h/Math.max(1e-6,l-a),u/Math.max(1e-6,c-o)),Math.min(this.min(),1e9),i);this.to((a+l)/2+(e[1]-e[3])/2/d,(o+c)/2+(e[2]-e[0])/2/d,d,s),s||(Object.assign(this,{x:this.an.x,y:this.an.y,z:d}),this.an=null,this.lim())}zoom(t,e=this.W/2,i=this.H/2){this.an=this.refit=null;let s=Gr(this.z*t,this.min(),9e4),r=this.x+(e-this.W/2)/this.z,a=this.y+(i-this.H/2)/this.z;this.z=s,this.x=r-(e-this.W/2)/s,this.y=a-(i-this.H/2)/s,this.lim(),this.dirty=!0}step(t){this.refit=null,this.to(this.x,this.y,Gr(this.z*t,this.min(),9e4),.3)}at(t,e){return[sb(this.y+(e-this.H/2)/this.z),((this.x+(t-this.W/2)/this.z)%1+1)%1*360-180]}touch(){let t=this.cv,e=new Map,i=0,s=0,r=0,a=!1,o=[0,0],l=0,c=0,h=d=>{let p=t.getBoundingClientRect();return[d.clientX-p.left,d.clientY-p.top]};t.addEventListener("pointerdown",d=>{try{t.setPointerCapture(d.pointerId)}catch{}e.size?a=!0:(s=0,a=!1,r=performance.now()),e.set(d.pointerId,h(d)),i=0,this.an=this.gl=null}),t.addEventListener("pointermove",d=>{let p=e.get(d.pointerId);if(!p)return;let m=h(d),x=m[0]-p[0],f=m[1]-p[1];if(s+=Math.hypot(x,f),e.set(d.pointerId,m),s<7&&!a){e.set(d.pointerId,m),this.x-=0;return}let g=1/this.z/e.size,v=performance.now(),y=Math.max(8,v-l);if(l=v,this.refit=null,this.x-=x*g,this.y-=f*g,o=[o[0]*.5-x/y*.5,o[1]*.5-f/y*.5],e.size===2){let[b,S]=[...e.values()],M=Math.hypot(b[0]-S[0],b[1]-S[1]);i&&this.zoom(M/i,(b[0]+S[0])/2,(b[1]+S[1])/2),i=M}this.lim(),this.dirty=!0});let u=d=>{let p=e.get(d.pointerId);if(!p||(e.delete(d.pointerId),i=0,e.size))return;let m=performance.now();if(d.type==="pointerup"&&!a&&s<7&&m-r<600)if(m-c<280){c=0;let[x,f]=this.at(...p);this.to(Hs(f),Vr(x),Math.min(9e4,this.z*2.6),.35)}else c=m,this.pick(...this.at(...p));else!a&&m-l<60&&(this.gl=o);o=[0,0]};t.addEventListener("pointerup",u),t.addEventListener("pointercancel",u),t.addEventListener("wheel",d=>{d.preventDefault(),this.zoom(Math.exp(-d.deltaY*(d.ctrlKey?.01:.0022)),...h(d))},{passive:!1})}spread(){let t=this.marks.filter(a=>a.im||a.dot===void 0),e=this.big*(t.some(a=>a.name)?58:42);for(let a of t)a.dx=0,a.dy=0;if(t.length<2)return;let i=t.map(a=>[this.sx(a.lo),this.sy(a.la)]),s=this.z,r=this.target&&[this.sx(this.target.lo),this.sy(this.target.la)];for(let a=0;a<60;a++)for(let o=0;o<t.length;o++){for(let l=o+1;l<t.length;l++){let c=t[o],h=t[l],u=i[o][0]+c.dx-i[l][0]-h.dx,d=i[o][1]+c.dy-i[l][1]-h.dy,p=Math.hypot(u,d);if(p>=e)continue;if(p<.5){let x=(o*7+l*3)%12/12*Rn;u=Math.cos(x),d=Math.sin(x),p=1}let m=(e-p)/2/p*.6;c.dx+=u*m,c.dy+=d*m,h.dx-=u*m,h.dy-=d*m}if(r){let l=t[o],c=i[o][0]+l.dx-r[0],h=i[o][1]+l.dy-e*.55-r[1]+e*.4,u=Math.hypot(c,h)||1;if(u<e*1.05){let d=(e*1.05-u)/u*.5;l.dx+=(c||1)*d,l.dy+=h*d}}}}sx(t){let e=Hs(t)-this.x;return e-=Math.round(e),this.W/2+e*this.z}sy(t){return this.H/2+(Vr(t)-this.y)*this.z}frame(t){if(!this.size())return;this.t+=t;let e=this.an;if(e){e.t=Math.min(1,e.t+t/e.d);let s=e.t<.5?4*e.t**3:1-(2-2*e.t)**3/2,r=e.z0*(e.z/e.z0)**s,a=Math.abs(e.z-e.z0)<1?s:(1/e.z0-1/r)/(1/e.z0-1/e.z);this.z=r,this.x=e.x0+(e.x-e.x0)*a,this.y=e.y0+(e.y-e.y0)*a,this.lim(),this.dirty=!0,e.t>=1&&(this.an=null,this.spread())}if(this.gl){this.x+=this.gl[0]/this.z*t*1e3,this.y+=this.gl[1]/this.z*t*1e3;let s=Math.exp(-t*6);this.gl=[this.gl[0]*s,this.gl[1]*s],Math.hypot(...this.gl)<.02&&(this.gl=null),this.lim(),this.dirty=!0}for(let s of this.marks)s.u<1&&(s.u=Math.min(1,s.u+Math.max(0,t-(s.w>0?t:0))*3.2),s.w>0&&(s.w-=t),this.dirty=!0);let i=this.target;i&&(i.w>0?i.w-=t:i.u=Math.min(1,(i.u||0)+t*2.4),this.dirty=!0),this.dirty&&(this.dirty=!1,this.draw())}draw(){let{c:t,W:e,H:i,r:s,z:r,big:a}=this;if(t.setTransform(s,0,0,s,0,0),t.fillStyle=nb,t.fillRect(0,0,e,i),!this.ok)return;let o=r/4096,l=r>2600,c=(this.x-e/2/r)*4096,h=(this.x+e/2/r)*4096,u=(this.y-i/2/r)*4096,d=(this.y+i/2/r)*4096,p=[];for(let x=Math.floor(c/4096)-1;x<=Math.floor(h/4096);x++)p.push(x);t.lineJoin="round";for(let x of p){t.setTransform(s*o,0,0,s*o,(x*4096-c)*o*s,-u*o*s),t.lineWidth=(l?1:.7)/o,t.strokeStyle="rgba(94,84,52,.55)";for(let f of _h){let g=f.lo.b,v=x*4096;if(g[0]+v>h||g[2]+v<c||g[1]>d||g[3]<u)continue;let y=l?f.hi||=Qm(f.hr,100):f.lo;t.fillStyle=f.c,t.fill(y.p),t.stroke(y.p)}}t.setTransform(s,0,0,s,0,0),this.labels(p,o,c,u);let m=this.target;if(m&&m.u>0)for(let x of this.marks){if(x.u<1||x.noline)continue;let[f,g]=[this.sx(x.lo),this.sy(x.la)],v=this.sx(m.lo),y=this.sy(m.la),b=m.lo-x.lo;b-=Math.round(b/360)*360,v=f+b/360*r;let S=Math.min(1,m.u);t.beginPath(),t.moveTo(v,y),t.lineTo(v+(f-v)*S,y+(g-y)*S),t.lineWidth=2.4*a,t.setLineDash([7*a,6*a]),t.strokeStyle=x.c||"#1b1512",t.stroke(),t.setLineDash([])}for(let x of this.marks)this.pin(x);m&&m.u>0&&this.star(m)}pin(t){if(!(t.u>0))return;let{c:e,big:i}=this,s=t.u,r=1+2.2*(s-1)**3+1.2*(s-1)**2,a=this.sx(t.lo),o=this.sy(t.la);if(t.dot!==void 0){e.beginPath(),e.arc(a,o,5*i,0,Rn),e.fillStyle=t.c,e.fill(),e.lineWidth=1.5*i,e.strokeStyle="#fff",e.stroke();return}let l=(t.r||18)*i*Math.max(.01,r),c=a+(t.dx||0),h=o+(t.dy||0)-l*1.5-(1-s)*60*i;e.beginPath(),e.arc(a,o,3.2*i,0,Rn),e.fillStyle="#1b1512",e.fill(),e.beginPath();let u=Math.atan2(o-h,a-c),d=.62;e.moveTo(c+Math.cos(u-d)*l,h+Math.sin(u-d)*l),e.lineTo(a,o),e.lineTo(c+Math.cos(u+d)*l,h+Math.sin(u+d)*l),e.fillStyle=t.c,e.fill(),e.beginPath(),e.arc(c,h,l,0,Rn),e.fillStyle=t.c,e.fill(),e.lineWidth=1.4*i,e.strokeStyle="rgba(27,21,18,.55)",e.stroke(),t.im&&(e.save(),e.beginPath(),e.arc(c,h,l*.86,0,Rn),e.clip(),e.drawImage(t.im,c-l*.86,h-l*.86,l*1.72,l*1.72),e.restore()),t.name&&(e.font=`800 ${13*i}px "Figtree Variable",sans-serif`,e.textAlign="center",e.lineWidth=4*i,e.lineJoin="round",e.strokeStyle="rgba(255,250,235,.95)",e.strokeText(t.name,c,h-l-5*i),e.fillStyle="#1b1512",e.fillText(t.name,c,h-l-5*i))}star(t){let{c:e,big:i}=this,s=t.u,r=this.sx(t.lo),a=this.sy(t.la),o=1+2.7*(s-1)**3+1.7*(s-1)**2,l=this.t*.9%1;s>=1&&(e.beginPath(),e.arc(r,a,(12+26*l)*i,0,Rn),e.lineWidth=3*i,e.strokeStyle=`rgba(228,65,47,${.75*(1-l)})`,e.stroke());let c=16*i*Math.max(.01,o);e.beginPath(),e.arc(r,a,c,0,Rn),e.fillStyle="#e4412f",e.fill(),e.lineWidth=3*i,e.strokeStyle="#fff",e.stroke(),e.beginPath();for(let h=0;h<10;h++){let u=h*Math.PI/5-Math.PI/2,d=c*(h%2?.28:.66);e.lineTo(r+Math.cos(u)*d,a+Math.sin(u)*d)}e.closePath(),e.fillStyle="#ffd23f",e.fill()}labels(t,e,i,s){let{c:r,W:a,H:o,big:l}=this,c=[],h=this.z/l,u=(m,x,f,g)=>{if(m<-f||x<0||m>a+f||x>o)return!0;for(let v of c)if(Math.abs(v[0]-m)*2<v[2]+f&&Math.abs(v[1]-x)*2<v[3]+g)return!0;return c.push([m,x,f,g]),!1};r.textAlign="center",r.textBaseline="middle",r.lineJoin="round";let d=(m,x,f,g,v,y)=>{let b=y*l;r.font=`${g} ${b}px "Figtree Variable",sans-serif`;let S=(d.m[m]??=r.measureText(m).width/b)*b;return u(x,f,S+8*l,b*1.15)?!1:(r.lineWidth=3*l,r.strokeStyle="rgba(255,250,235,.85)",r.strokeText(m,x,f),r.fillStyle=v,r.fillText(m,x,f),!0)};d.m=n.m||={};for(let m of t)for(let x of _h){if(!x.n)continue;let f=x.a*h/360;if(f<17&&h<22e3&&(x.a>1||f<7))break;f>900||d(x.n,(x.x+m*4096-i)*e,(x.y-s)*e,800,"#3a3322",Gr(9+f/16,10,17))}if(h<1500){r.textBaseline="alphabetic";return}let p=72-6.2*Math.log2(h/1500);for(let m of t)for(let x of t0){if(x.r<p)break;let f=(x.x+m*4096-i)*e,g=(x.y-s)*e;f<-40||f>a+40||g<0||g>o||d(x.n,f,g-9*l,x.cap?700:600,"#5d2417",x.cap?12.5:11.5)&&(r.beginPath(),r.arc(f,g,(x.cap?3:2.3)*l,0,Rn),r.fillStyle=x.cap?"#a92619":"#5d2417",r.fill())}r.textBaseline="alphabetic"}};var Lu=n=>{try{navigator.vibrate?.(n)}catch{}},ob=(n,t)=>n%628/100+t*2.1,e0=(n,t,e)=>{let i={c:ii(n),u:0,...e};return qs(un(n,t)).catch(()=>qs(On(Bn(n.av||0)))).then(s=>{i.im=s,i.map&&(i.map.dirty=!0)},()=>{}),i},Uu=n=>{Pu().catch(()=>{}),oo(n[0],1920).catch(()=>{})},lb=n=>`Foto: ${Oe(n.by)}, ${n.lic}, Wikimedia Commons`,lo=class{constructor(t,{race:e,players:i,me:s,now:r,send:a,code:o,onEnd:l}){Object.assign(this,{race:e,me:s,now:r,send:a,code:o,onEnd:l}),this.P=new Map(i.map(d=>[d.id,d])),this.spect=!e.ids.includes(s),this.i=-1,this.ph="",this.count=9,this.last=performance.now(),this.km=[],this.root=$e(`<div class="race geo"><canvas class="pan"></canvas><div class="gtop"><div class="pips">${e.places.map(()=>"<i></i>").join("")}</div><b class="gt" hidden></b></div><div class="ghint">Arrastra para mirar alrededor</div><div class="gload" hidden>Cargando la foto\u2026</div>
      <section class="gmap"><canvas></canvas><button class="ex" aria-label="Ampliar o reducir el mapa"><svg viewBox="0 0 40 40"><path d="M23 7h10v10M33 7 22 18M17 33H7V23M7 33l11-11"/></svg></button><div class="zm"><button aria-label="Acercar">+</button><button aria-label="Alejar">\u2212</button></div></section><button class="btn gok" disabled></button><section class="rev" hidden></section><div class="big"></div><div class="done" hidden></div><div class="fps" hidden></div><div class="rot"><b>Gira el m\xF3vil</b><span>Se juega en vertical</span></div></div>`),t.append(this.root),this.q=d=>this.root.querySelector(d),this.pano=new xh(this.q(".pan"),{spin:.06,onLook:()=>{this.q(".ghint").classList.add("bye"),this.open(!1)}}),this.map=new vh(this.q(".gmap canvas"),{pick:(d,p)=>this.put(d,p)});for(let d of["touchstart","touchmove"])this.root.addEventListener(d,p=>{p.target.closest("button")||p.preventDefault()},{passive:!1});this.root.addEventListener("contextmenu",d=>d.preventDefault()),this.q(".ex").onclick=()=>this.open();let[c,h]=this.root.querySelectorAll(".zm button");c.onclick=()=>this.map.step(2.4),h.onclick=()=>this.map.step(1/2.4),this.q(".gok").onclick=()=>this.ok(),Uu(e.places),this.root.classList.add("pre"),this.label();let u=()=>{this.dead||(this.raf=requestAnimationFrame(u),this.frame())};u()}debug(){this.dbg=!this.dbg,this.q(".fps").hidden=!this.dbg}destroy(){this.dead=!0,cancelAnimationFrame(this.raf),this.pano.dispose(),this.root.remove(),Iu()}open(t=!this.wide){this.ph==="show"||this.wide===t||(this.wide=t,this.root.classList.toggle("wide",t))}put(t,e){if(this.ph!=="look"||this.sent||this.spect||this.now()<this.from)return;let i=this.P.get(this.me);this.pin||(this.pin=e0(i,this.code,{r:20,map:this.map}),this.map.marks=[this.pin]),Object.assign(this.pin,{la:t,lo:e,u:0}),this.map.dirty=!0,Wt("join"),Lu(10),this.send({t:"pin",i:this.i,la:t,lo:e}),this.label()}ok(){!this.pin||this.sent||this.ph!=="look"||(this.sent=!0,this.send(this.lastPin={t:"pin",i:this.i,la:this.pin.la,lo:this.pin.lo,ok:!0}),Wt("got"),Lu(25),this.open(!1),this.label())}label(){let t=this.q(".gok"),e=this.miss??this.race.ids.length;t.disabled=!this.pin||this.sent,t.classList.toggle("sent",!!this.sent),t.textContent=this.spect?"Entras en la pr\xF3xima prueba":this.sent?e>0?`Marcado. Faltan ${e}`:"Marcado":this.pin?"Estoy aqu\xED":"Toca el mapa para marcar"}msg(t){t.t==="s"&&(this.from=t.from,this.until=t.until,this.miss=this.race.ids.length-t.k.length,(t.i!==this.i||t.ph==="look"&&this.ph==="show")&&this.next(t.i),t.ph==="look"&&t.k.includes(this.me)&&!this.sent&&(this.sent=!0),t.ph==="look"&&this.sent&&this.lastPin?.i===t.i&&!t.k.includes(this.me)&&this.now()-(this.rs||0)>1500&&(this.rs=this.now(),this.send(this.lastPin)),this.label(),t.ph==="show"&&this.ph!=="show"&&t.g&&this.reveal(t.g))}next(t){this.i=t,this.ph="look",this.pin=null,this.sent=!1,this.open(!1),this.root.classList.remove("show"),this.q(".rev").hidden=!0,this.map.marks=[],this.map.target=null,this.map.pick=(i,s)=>this.put(i,s),this.map.home();let e=this.race.places;Iu(e.slice(t,t+2)),this.pano.fov=74,this.pano.spin=.06,this.pano.show(e[t],ob(this.race.seed,t)),this.pre=e[t+1],this.root.querySelectorAll(".pips i").forEach((i,s)=>{i.className=s<t?"was":s===t?"on":""}),this.root.classList.toggle("one",t>0)}reveal(t){this.ph="show",this.wide=!1,this.root.classList.remove("wide"),this.root.classList.add("show");let e=Zn[this.race.places[this.i]],i=t.find(c=>c[0]===this.me),s=i?.[3],r=this.map;this.km[this.i]=s??null,r.pick=()=>{},r.marks=t.filter(c=>c[0]!==this.me).map(([c,h,u])=>({la:h,lo:u,c:ii(this.P.get(c)||{n:0,team:-1}),u:1,dot:1,noline:1})),i&&r.marks.push(this.pin&&Math.abs(this.pin.la-i[1])<.01?this.pin:this.pin=e0(this.P.get(this.me),this.code,{la:i[1],lo:i[2],r:20,map:r})),r.target={la:e.la,lo:e.lo,u:0,w:.9};let a=[...t].sort((c,h)=>c[3]-h[3])[0],o=a?.[0]===this.me&&t.length>1,l=this.q(".rev");l.hidden=!1,l.innerHTML=`<b class="${s!=null&&s<150?"top":""}">${this.spect?Oe(e.c):s==null?"Sin marcar":s<1?"\xA1Clavado!":`A ${Zm(s).slice(2)}`}</b>${o?"<em>Nadie se ha acercado m\xE1s</em>":""}<h2>${Oe(e.n)}</h2><p>${Oe(e.c)}. ${Oe(e.fact)}</p><small>${lb(e)}</small>`,setTimeout(()=>{if(this.dead||this.ph!=="show")return;let c=l.offsetHeight;r.fit([[e.la,e.lo],...i?[[i[1],i[2]]]:[]],[90,50,c+40,50],5200,1.2)},60),setTimeout(()=>{this.dead||(Wt(s==null?"trap":s<150?"fin":s<1500?"box":"got"),Lu(s!=null&&s<150?[60,40,60,40,140]:40))},950)}final(){let t=this.q(".done"),e=this.km.reduce((i,s)=>i+Ru(s),0);t.hidden=!1,this.fin=!0,t.innerHTML=`<small>Tu punter\xEDa</small><b>${Math.round(e/50/5)} %</b><div class="tr">${this.km.map(i=>`<i class="${i!=null&&i<150?"on":""}">${i==null?"\u2014":Di(i)}</i>`).join("")}</div><p>km de error en cada sitio</p><button class="btn" data-a="again">Otra vez</button><button class="btn alt" data-a="exit">Salir</button>`,t.onclick=i=>{let s=i.target.dataset?.a;s&&this.onEnd(s)},Wt("fin")}frame(){let t=performance.now(),e=(t-this.last)/1e3,i=Math.min(.1,e);this.last=t;let s=this.now(),r=(s-this.race.startAt)/1e3,a=Math.max(0,Math.ceil(-r));if(a!==this.count){let u=this.q(".big");a>3?u.firstChild||(u.innerHTML='<div class="sm">Mira y adivina</div>'):a>0?(u.innerHTML=`<div>${a}</div>`,Wt("beep")):(this.root.classList.remove("pre"),u.innerHTML="",this.count<9&&Wt("go")),this.count=a}this.pano.frame(i),this.map.frame(i);let o=this.q(".gt"),l=Math.max(0,Math.ceil((this.until-s)/1e3)),c=this.ph==="look"&&s>=this.from&&r>=0;o.hidden===c&&(o.hidden=!c),c&&this.sec!==l&&(this.sec=l,o.textContent=l,o.classList.toggle("hot",l<=10),l<=5&&l>0&&!this.sent&&Wt("beep"),l===10&&!this.pin&&this.toast());let h=c&&!this.pano.ready;if(this.q(".gload").hidden===h&&(this.q(".gload").hidden=!h),this.pre&&this.pano.ready&&s>this.from+5e3){let u=this.pre;this.pre=null,oo(u,1920).then(()=>oo(u,3840)).catch(()=>{})}this.dbg&&(this.ft=(this.ft||16)*.95+e*50,this.q(".fps").textContent=`${Math.round(1e3/this.ft)} fps${this.ping?" \xB7 "+Math.round(this.ping())+" ms":""}`)}toast(){let t=this.q(".ghint");t.textContent="Quedan 10 segundos: marca algo",t.classList.remove("bye"),setTimeout(()=>t.classList.add("bye"),3500)}};function Du(n,t,{onExit:e}){let i=["Paquita","Turbo","Curro"].map((x,f)=>({id:"b"+f,name:x,av:(f*5+3+(t.av||0))%12,n:f+1,team:-1,bot:!0})),s=[...i,{...t,id:"me",n:0,team:-1}],r=s.map(x=>x.id),a=Jm(Du.bag||=[]),o=Date.now()+3300,l=()=>Date.now(),c,h=new kr({ids:r,bots:i.map(x=>x.id),places:a,startAt:o,now:l,emit(){}}),u={},d=u.stop=()=>{clearInterval(p),c.destroy()};u.view=c=new lo(n,{race:{seed:Math.random()*1e9|0,startAt:o,ids:r,places:a},players:s,me:"me",now:l,send:x=>h.handle("me",x),onEnd:x=>{d(),e(x==="again")}}),c.msg(h.snap(!0));let p=setInterval(()=>{if(h.over(l(),()=>!0)){clearInterval(p),c.final();return}let x=h.snap();x&&c.msg(x)},100),m=$e('<button class="quit" aria-label="Salir">\xD7</button>');return m.onclick=()=>{d(),e()},c.root.append(m),c.core=h,u}var St="Mercadona, diciembre de 2026",qe="IKEA, diciembre de 2026",Ee="Numbeo, media de Barcelona, 2026",on="OCU, Navidad de 2026",co="OCU, precio habitual, 2024",Jn="Bodas.net, media en Espa\xF1a",ho="idealista, 2026",uo="Fotocasa, media de Espa\xF1a, 2026",In="precio oficial, diciembre de 2026",fo="OCU, encuesta de Navidad de 2026",i0=[["Una docena de huevos grandes","talla L","\u{1F95A}",3.05,"s",St],["Un litro de leche entera","marca blanca","\u{1F95B}",.96,"s",St],["Tres litros de aceite de oliva virgen extra","una garrafa, marca blanca","\u{1FAD2}",11,"s",St],["Una barra de pan rebanada","250 gramos","\u{1F956}",.5,"s",St],["Un pan de molde familiar","un paquete de 820 gramos","\u{1F35E}",1.15,"s",St],["Un cruas\xE1n de mantequilla","una pieza, de la panader\xEDa del s\xFAper","\u{1F950}",.55,"s",St],["Un kilo de arroz redondo","marca blanca","\u{1F35A}",1.15,"s",St],["Un kilo de espaguetis","marca blanca","\u{1F35D}",1.2,"s",St],["Un kilo de az\xFAcar","marca blanca","\u{1F36C}",.85,"s",St],["Un kilo de sal fina","marca blanca","\u{1F9C2}",.45,"s",St],["Un kilo de harina de trigo","marca blanca","\u{1F33E}",.72,"s",St],["Medio kilo de caf\xE9 molido","marca blanca","\u2615",4.4,"s",St],["Un bote grande de ColaCao","2,2 kilos","\u{1F95B}\u{1F36B}",17,"s",St],["Un tarro de Nutella","350 gramos","\u{1F36B}\u{1F330}",4,"s",St],["Un kilo de miel de flores","marca blanca","\u{1F36F}",5,"s",St],["Una caja de Corn Flakes","Kellogg\u2019s, medio kilo","\u{1F963}\u{1F33D}",3,"s",St],["Galletas Mar\xEDa","un paquete de 800 gramos, marca blanca","\u{1F36A}",1.35,"s",St],["Una tableta de chocolate con leche","Nestl\xE9, 125 gramos","\u{1F36B}",1.5,"s",St],["Una bolsa de patatas fritas onduladas","150 gramos, marca blanca","\u{1F954}\u{1F35F}",1.15,"s",St],["Un tubo de Pringles","165 gramos","\u{1F954}",1.9,"s",St],["Pistachos tostados","una bolsa de 250 gramos","\u{1F95C}",3.4,"s",St],["Una pizza de pepperoni","fresca, 410 gramos, marca blanca","\u{1F355}",2.9,"s",St],["Una tortilla de patata con cebolla","envasada, 600 gramos","\u{1F373}\u{1F954}",2.7,"s",St],["Una bandeja grande de sushi","un surtido del s\xFAper, 310 gramos","\u{1F363}",10.75,"s",St],["Un kilo de limones","en malla","\u{1F34B}",1.9,"s",St],["Un kilo de zanahorias","en bolsa","\u{1F955}",1.2,"s",St],["Un mel\xF3n piel de sapo entero","de unos 3 kilos","\u{1F348}",6.34,"s",St,"el mel\xF3n entero"],["Una pi\xF1a entera","de casi 2 kilos","\u{1F34D}",3.02,"s",St,"la pi\xF1a entera"],["Una caja de fresones","440 gramos, en diciembre","\u{1F353}",5.28,"s",St],["Un aguacate","una pieza","\u{1F951}",1.23,"s",St],["Un pl\xE1tano de Canarias","una pieza","\u{1F34C}",.39,"s",St],["Una lechuga iceberg","una pieza","\u{1F96C}",.9,"s",St],["Uvas blancas sin semillas","un envase de 600 gramos","\u{1F347}",3.36,"s",St],["Un pollo entero","de 1,8 kilos","\u{1F357}",6.44,"s",St,"el pollo entero"],["Un kilo de carne picada de vacuno","marca blanca","\u{1F969}",10.8,"s",St],["Un pulpo crudo congelado","de 1,3 kilos","\u{1F419}",22.8,"s",St,"el pulpo entero"],["Un kilo de filete de salm\xF3n","fresco","\u{1F41F}",20,"s",St],["Un kilo de mejillones vivos","en malla","\u{1F9AA}",2.95,"s",St],["Medio kilo de croquetas de jam\xF3n","congeladas, una bolsa","\u{1F356}",1.4,"s",St],["Un fuet","entero, 240 gramos","\u{1F953}",2.5,"s",St],["Un queso viejo entero","de kilo y medio","\u{1F9C0}",20.94,"s",St,"el queso entero"],["Una pata de jam\xF3n ib\xE9rico de cebo","entera, de unos 8,5 kilos","\u{1F356}\u{1F416}",153,"s",St,"la pata entera"],["Una botella de cava brut","la m\xE1s barata del s\xFAper","\u{1F37E}",2.8,"s",St],["Una botella de Anna de Codorn\xEDu","cava brut","\u{1F37E}",8,"s",St],["Una botella de Rioja reserva","vino tinto del s\xFAper","\u{1F377}",4,"s",St],["Una lata de cerveza Heineken","33 centilitros","\u{1F37A}",.74,"s",St],["Una botella de ginebra Seagram\u2019s","70 centilitros","\u{1F378}",15.45,"s",St],["Una botella de ron Barcel\xF3","70 centilitros","\u{1F943}",15.75,"s",St],["Una botella de Johnnie Walker rojo","70 centilitros","\u{1F943}",13.5,"s",St],["Una bolsa de hielo","2 kilos","\u{1F9CA}",1.5,"s",St],["Una garrafa de agua","8 litros","\u{1F4A7}",.95,"s",St],["Una botella de tinto de verano","litro y medio, Don Sim\xF3n","\u{1F379}",1.5,"s",St],["Turr\xF3n blando de almendra","una tableta de 250 gramos, marca blanca","\u{1F330}\u{1F36F}",2.4,"s",St],["Turr\xF3n de chocolate Suchard","una tableta de 230 gramos","\u{1F36B}\u{1F384}",3.95,"s",St],["Un rosc\xF3n de Reyes con crema","800 gramos, congelado","\u{1F451}\u{1F369}",9.3,"s",St],["Una tarta de queso congelada","880 gramos","\u{1F370}",10,"s",St],["Papel higi\xE9nico de doble hoja","un paquete de 12 rollos, marca blanca","\u{1F9FB}",2.45,"s",St],["Un bote de lej\xEDa perfumada","2 litros","\u{1F9FC}\u{1F4A7}",1.15,"s",St],["Tres litros de detergente para la ropa","marca blanca","\u{1F9FA}\u{1FAE7}",3.6,"s",St],["Una fregona de microfibra","solo el recambio","\u{1FAA3}",3.5,"s",St],["Una escoba","solo el cepillo, sin palo","\u{1F9F9}",1.8,"s",St],["Un rollo de papel de aluminio","30 metros","\u{1F37D}\uFE0F\u2728",2.25,"s",St],["Un tubo de pasta de dientes","Colgate Triple Acci\xF3n, 100 mililitros","\u{1FAA5}",1.95,"s",St],["Un cepillo de dientes","uno, manual, marca blanca","\u{1FAA5}",1.35,"s",St],["Un desodorante roll-on","50 mililitros, marca blanca","\u{1F9F4}\u{1F338}",.9,"s",St],["Una caja de 12 preservativos","Durex","\u{1F388}\u{1F48B}",7.1,"s",St],["Un paquete de pa\xF1ales","108 unidades, talla 5","\u{1F476}\u{1F9F7}",20,"s",St],["Un protector solar","un bote de 250 mililitros, factor 50","\u{1F9F4}\u2600\uFE0F",7.5,"s",St],["Un pintalabios","marca blanca","\u{1F484}",4.5,"s",St],["Un saco de 18 kilos de pienso","para perro","\u{1F436}\u{1F963}",16.5,"s",St],["Un sobrecito de azafr\xE1n en hebra","0,4 gramos","\u{1F337}\u2728",1.95,"s",St],["Leche de beb\xE9 en polvo","un bote de 800 gramos, Nestl\xE9","\u{1F37C}",12.95,"s",St],["Una librer\xEDa alta y blanca","la BILLY de IKEA, 80 \xD7 202 cent\xEDmetros","\u{1F4DA}",59.99,"h",qe],["Una mesa de centro peque\xF1a","la LACK de IKEA, blanca, 90 \xD7 55 cent\xEDmetros","\u{1F6CB}\uFE0F\u2615",19.99,"h",qe],["Un sof\xE1 cama con chaiselongue","el FRIHETEN de IKEA","\u{1F6CB}\uFE0F\u{1F6CF}\uFE0F",499,"h",qe],["Una silla de oficina","la MARKUS de IKEA","\u{1F4BA}",159,"h",qe],["Una silla gaming","la L\xD6PARBANA de IKEA","\u{1F4BA}\u{1F3AE}",99,"h",qe],["Una silla plegable","la VIHALS de IKEA","\u{1FA91}",14.99,"h",qe],["Un armario enorme","un PAX de IKEA con puertas, 2,5 metros de ancho","\u{1F6AA}\u{1F457}",591,"h",qe],["Una c\xF3moda de seis cajones","la STORKLINTA de IKEA, 140 cent\xEDmetros de ancho","\u{1F5C4}\uFE0F",149,"h",qe],["Un colch\xF3n de matrimonio","el VALEV\xC5G de IKEA, 140 \xD7 200 cent\xEDmetros","\u{1F6CF}\uFE0F",259,"h",qe],["Un edred\xF3n de plumas c\xE1lido","de matrimonio, el FJ\xC4LLARNIKA de IKEA","\u{1F6CF}\uFE0F\u{1FAB6}",69.99,"h",qe],["Un juego de funda n\xF3rdica","de matrimonio, con dos fundas de almohada, IKEA","\u{1F6CF}\uFE0F\u{1F33C}",19.99,"h",qe],["Unas cortinas","las dos, de 145 \xD7 150 cent\xEDmetros cada una, IKEA","\u{1FA9F}",12.99,"h",qe,"las dos"],["Una bombilla LED","una, de luz media, IKEA","\u{1F4A1}",2.99,"h",qe],["Una cuberter\xEDa de 24 piezas","para 6 personas, de acero, IKEA","\u{1F374}",9.99,"h",qe,"las 24 piezas"],["Un plato blanco llano","uno solo, el OFTAST de IKEA","\u{1F37D}\uFE0F",.69,"h",qe],["Un cubo de basura con pedal","el KN\xD6CKLA de IKEA, 50 litros","\u{1F5D1}\uFE0F",39.99,"h",qe],["Unas tijeras de cocina","acero inoxidable, IKEA","\u2702\uFE0F",3.99,"h",qe],["Ocho perchas","de madera, IKEA","\u{1F454}\u{1FA9D}",5.99,"h",qe,"las ocho"],["Una lavadora","7 kilos, la m\xE1s barata de IKEA","\u{1F455}\u{1FAE7}",349,"h",qe],["Una lavadora secadora","la UDDARP de IKEA","\u{1F455}\u{1F300}",799,"h",qe],["Una PlayStation 5","nueva, con lector de discos y mando","\u{1F3AE}\u{1F4FA}",649.99,"h",In],["Una PS5 Pro","nueva, la de 2 teras","\u{1F3AE}\u{1F680}",899.99,"h",In],["Una Nintendo Switch 2","nueva, sin juego","\u{1F3AE}",499.99,"h",In],["Un iPhone 17e","el iPhone nuevo m\xE1s barato, libre, 256 GB","\u{1F4F1}\u{1F34E}",859,"h",In],["Un m\xF3vil plegable","el Samsung Galaxy Z Fold8, libre","\u{1F4F1}\u{1F4D6}",1989,"h",In],["Un Samsung Galaxy S26","el normal, libre, 256 GB","\u{1F4F1}",899,"h",In],["El port\xE1til m\xE1s barato de Apple","un MacBook Neo","\u{1F4BB}\u{1F34E}",799,"h",In],["Un patinete el\xE9ctrico","el Xiaomi Electric Scooter 6","\u{1F6F4}\u26A1",379.99,"h",In],["Un reloj para correr","el Garmin Forerunner 165","\u231A\u{1F3C3}",229.99,"h",In],["Un dron peque\xF1o","el DJI Neo 2","\u{1F681}\u{1F4F7}",239,"h",In],["Un men\xFA del d\xEDa sencillo","comer una persona en un sitio barato de Barcelona","\u{1F37D}\uFE0F\u{1F957}",16,"c",Ee],["Una cena de tres platos para dos","en un restaurante normal de Barcelona, sin bebida","\u{1F37D}\uFE0F\u{1F56F}\uFE0F",60,"c",Ee,"los dos juntos"],["Un men\xFA de hamburgueser\xEDa","para una persona, con patatas y bebida","\u{1F354}\u{1F35F}",12,"c",Ee],["Un capuchino","en una cafeter\xEDa de Barcelona","\u2615",2.55,"c",Ee],["Medio litro de cerveza","en un bar de Barcelona","\u{1F37A}",4,"c",Ee],["Un refresco","en un bar de Barcelona","\u{1F964}",2.3,"c",Ee],["Una botella peque\xF1a de agua","en un bar de Barcelona","\u{1F4A7}",1.67,"c",Ee],["Un paquete de Marlboro","20 cigarrillos","\u{1F6AC}",6.25,"c",Ee],["Un billete sencillo de metro","un solo viaje, en Barcelona","\u{1F687}\u{1F3AB}",2.65,"c",Ee],["Un litro de gasolina","media en Barcelona","\u26FD",1.53,"c",Ee],["Una hora de taxi parado","el taxi te espera una hora sin moverse, en Barcelona","\u{1F695}\u23F3",29.95,"c",Ee],["Una entrada de cine","una persona adulta, en Barcelona","\u{1F3AC}\u{1F37F}",10,"c",Ee],["Un mes de gimnasio","la cuota de una persona, en Barcelona","\u{1F3CB}\uFE0F",47.64,"c",Ee,"al mes"],["Una hora de pista de tenis","la pista entera, en fin de semana, en Barcelona","\u{1F3BE}",18.12,"c",Ee,"la pista"],["Unos vaqueros Levi\u2019s 501","nuevos, precio medio en Barcelona","\u{1F456}",71.88,"c",Ee],["Un vestido de verano","uno, en una cadena tipo Zara o H&M","\u{1F457}",32.71,"c",Ee],["Unas zapatillas Nike de correr","nuevas, de gama media","\u{1F45F}",90.62,"c",Ee],["Unos zapatos de vestir de cuero","de hombre, nuevos","\u{1F45E}",100.79,"c",Ee],["Una tarifa de m\xF3vil","una l\xEDnea con llamadas y 10 gigas o m\xE1s","\u{1F4F1}\u{1F4F6}",17.62,"c",Ee,"al mes"],["Internet en casa","la cuota de la fibra, precio medio en Barcelona","\u{1F310}\u{1F3E0}",33.21,"c",Ee,"al mes"],["Luz, agua, gas y basura","todas las facturas juntas de un piso de 85 metros en Barcelona","\u{1F4A1}\u{1F6BF}",156.22,"c",Ee,"al mes"],["Entrar a la Sagrada Fam\xEDlia","la entrada normal de un adulto, sin torre","\u26EA\u{1F39F}\uFE0F",26,"c","tarifa oficial, 2026"],["La Sagrada Fam\xEDlia con subida a la torre","la entrada de un adulto","\u26EA\u{1F5FC}",36,"c","tarifa oficial, 2026"],["Entrar al Park G\xFCell","la entrada de un adulto a la zona de pago","\u{1F98E}\u{1F333}",18,"c","tarifa oficial, 2026"],["Un kilo de percebes gallegos","precio medio de esta Navidad, sin cocinar","\u{1F99E}\u{1F30A}",68.8,"c",on],["Un kilo de jam\xF3n ib\xE9rico de cebo","ya cortado, precio medio de esta Navidad","\u{1F356}\u{1F52A}",72.86,"c",on],["Una docena de ostras","las doce, precio medio de esta Navidad","\u{1F9AA}",24.67,"c",on],["Un kilo de besugo","precio medio de esta Navidad, sin cocinar","\u{1F41F}",43.09,"c",on],["Un kilo de cordero lechal","precio medio de esta Navidad, sin cocinar","\u{1F411}\u{1F356}",23.66,"c",on],["Un kilo de cochinillo","precio medio de esta Navidad, sin cocinar","\u{1F437}",19.11,"c",on],["Un kilo de almejas","precio medio de esta Navidad, sin cocinar","\u{1F41A}",31.27,"c",on],["Un kilo de langostinos","precio medio de esta Navidad","\u{1F990}",11.2,"c",on],["Un kilo de pavo","precio medio de esta Navidad, sin cocinar","\u{1F983}",7.08,"c",on],["Alquilar una plaza de garaje","para un coche, precio medio en Espa\xF1a","\u{1F17F}\uFE0F\u{1F697}",74.95,"c","Fotocasa, 2025","al mes"],["Un kilo de angulas","precio medio de esta Navidad","\u{1F41F}\u{1F451}",1321.2,"v",on],["Un vestido de novia","lo que gasta de media una novia en Espa\xF1a","\u{1F470}",2150,"v",Jn],["Un traje de novio","lo que gasta de media un novio en Espa\xF1a","\u{1F935}",1020,"v",Jn],["Un fot\xF3grafo de boda","el reportaje de una boda entera, media en Espa\xF1a","\u{1F4F8}\u{1F48D}",1500,"v",Jn],["El v\xEDdeo de una boda","grabar una boda entera, media en Espa\xF1a","\u{1F3A5}\u{1F48D}",1200,"v",Jn],["Las flores y el ramo de una boda","ramo, centros de mesa y decoraci\xF3n, media en Espa\xF1a","\u{1F490}",950,"v",Jn,"todo junto"],["Peluquer\xEDa y maquillaje de la novia","solo la novia, con las pruebas, media en Espa\xF1a","\u{1F487}\u{1F484}",250,"v",Jn],["Alquilar el coche de los novios","para el d\xEDa de la boda, media en Espa\xF1a","\u{1F698}\u{1F492}",385,"v",Jn],["Los detalles para los invitados","los regalitos de todos los invitados de una boda","\u{1F381}\u{1F492}",275,"v",Jn,"todos juntos"],["El banquete de una boda","lo que pagan los novios por cada persona en el banquete","\u{1F942}\u{1F492}",225,"v",Jn,"por persona"],["La tasa del examen de conducir","solo la tasa de Tr\xE1fico del coche, sin autoescuela","\u{1F697}\u{1F4DD}",94.05,"v","DGT, 2026"],["Renovar el carnet de conducir","solo la tasa de Tr\xE1fico, sin el certificado m\xE9dico","\u{1F697}\u{1FAAA}",24.58,"v","DGT, 2026"],["El permiso internacional de conducir","la tasa para sacarlo en Tr\xE1fico","\u{1F30D}\u{1F697}",10.51,"v","DGT, 2026"],["Una limpieza dental","una visita al dentista, lo habitual en Espa\xF1a","\u{1F9B7}\u2728",60,"v",co],["Un empaste","un solo diente, lo habitual en Espa\xF1a","\u{1F9B7}",80,"v",co],["Sacarte una muela","una sola muela, lo habitual en Espa\xF1a","\u{1F9B7}\u{1F631}",110,"v",co],["Una endodoncia","matar el nervio de un diente, lo habitual en Espa\xF1a","\u{1F9B7}\u{1F489}",250,"v",co],["Un blanqueamiento dental","en el dentista, lo habitual en Espa\xF1a","\u{1F601}\u2728",300,"v",co],["Lo que gastamos en Navidad","sumando regalos, comidas, viajes, fiestas y loter\xEDa, media en Espa\xF1a","\u{1F384}\u{1F4B8}",818,"v",fo,"por persona"],["Lo que gastamos en regalos de Navidad","sumando los de Nochebuena y los de Reyes, media en Espa\xF1a","\u{1F381}",367,"v",fo,"por persona"],["Lo que gastamos en loter\xEDa de Navidad","media en Espa\xF1a","\u{1F3B0}\u{1F384}",72,"v",fo,"por persona"],["Lo que gastamos en decorar por Navidad","\xE1rbol, luces y adornos, media en Espa\xF1a","\u{1F384}\u2728",35,"v",fo,"por persona"],["Lo que gastamos en comidas y cenas de Navidad","todas las comidas y cenas de las fiestas, media en Espa\xF1a","\u{1F37D}\uFE0F\u{1F384}",134,"v",fo,"por persona"],["Criar a un hijo","todos los gastos de un ni\xF1o, media en Espa\xF1a","\u{1F476}\u{1F4B8}",758,"v","Save the Children, 2024","al mes"],["Una guarder\xEDa privada","un ni\xF1o, todo el d\xEDa, de lunes a viernes, en Barcelona","\u{1F9F8}\u{1F3EB}",659.44,"v",Ee,"al mes"],["Lo que gasta una familia en gafas y lentillas","toda la familia, contando solo a las que compraron","\u{1F453}",361,"v","OCU, 2026","al a\xF1o"],["Tener un perro el primer a\xF1o","comida, veterinario, vacunas, esterilizarlo y lo b\xE1sico","\u{1F436}\u{1F4B8}",2656,"v","Uni\xF3n de Consumidores, 2026","todo el a\xF1o"],["El sueldo neto medio","lo que cobra limpio una persona en Barcelona","\u{1F4B6}\u{1F4BC}",2130.32,"v",Ee,"al mes"],["Alquilar un piso de 80 metros","precio medio en Espa\xF1a","\u{1F3E2}\u{1F511}",1131,"v",uo,"al mes"],["Alquilar un piso de 80 metros en Madrid","precio medio de la Comunidad de Madrid","\u{1F3D9}\uFE0F\u{1F511}",1542,"v",uo,"al mes"],["Alquilar un piso de una habitaci\xF3n","en el centro de Barcelona, el piso entero","\u{1F3D9}\uFE0F\u{1F6CF}\uFE0F",1409.35,"v",Ee,"al mes"],["Comprar un piso de 100 metros en Sarri\xE0","en Barcelona, precio medio de los anuncios","\u{1F3E1}\u{1F333}",714600,"g",ho],["Comprar un piso de 80 metros en el Eixample","en Barcelona, precio medio de los anuncios","\u{1F3E2}\u{1F306}",531840,"g",ho],["Comprar un piso de 80 metros en Nou Barris","en Barcelona, precio medio de los anuncios","\u{1F3E2}",265440,"g",ho],["Comprar un piso de 80 metros en Barcelona","media de toda la ciudad","\u{1F3D9}\uFE0F",435280,"g",ho],["Comprar un piso de 80 metros en el barrio de Salamanca","en Madrid, precio medio de los anuncios","\u{1F3DB}\uFE0F\u{1F48E}",796e3,"g",ho],["Comprar un piso de 80 metros en Espa\xF1a","de segunda mano, media del pa\xEDs","\u{1F3E0}\u{1F1EA}\u{1F1F8}",252320,"g",uo],["Comprar una plaza de garaje","para un coche, precio medio en Espa\xF1a","\u{1F17F}\uFE0F",14033,"g",uo],["Un coche nuevo cualquiera","la media de todos los coches nuevos a la venta en Espa\xF1a","\u{1F697}\u2728",43557,"g","coches.com, octubre de 2026"],["Un coche de segunda mano cualquiera","la media de todos los coches usados a la venta en Espa\xF1a","\u{1F699}",17153,"g","coches.net, octubre de 2026"],["Un coche de m\xE1s de 20 a\xF1os","de segunda mano, precio medio en Espa\xF1a","\u{1F697}\u{1F4A8}",6014,"g","El Independiente, 2026"],["Un Seat Ibiza nuevo","la versi\xF3n b\xE1sica","\u{1F697}",18520,"g","precio recomendado, 2026"],["Un Volkswagen Golf nuevo","la versi\xF3n normal, precio medio en Barcelona","\u{1F698}",31500,"g",Ee],["Una boda en Espa\xF1a","unos 80 a 120 invitados, todo menos la luna de miel y el anillo","\u{1F492}\u{1F470}",25183,"g","Bodas.net, 2026","la boda entera"],["Criar a un hijo hasta que se independiza","todos los gastos desde que nace hasta los 30 a\xF1os, media en Espa\xF1a","\u{1F476}\u{1F393}",346586,"g","Raisin, 2026","en total"],["Un curso en un colegio internacional","un ni\xF1o de primaria, un curso entero, en Barcelona","\u{1F3EB}\u{1F30D}",13948,"g",Ee,"al a\xF1o"],["Reformar un piso entero de 75 metros","obra completa, con cocina y ba\xF1o, precio orientativo en Espa\xF1a","\u{1F477}\u{1F3E0}",67500,"g","Qu\xE9!, septiembre de 2026"],["El sueldo de un a\xF1o entero","lo que cobra limpio una persona en Barcelona","\u{1F4B6}\u{1F4C5}",25564,"g",Ee,"al a\xF1o"],["El alquiler de un a\xF1o entero","un piso de 80 metros, los 12 meses juntos, media en Espa\xF1a","\u{1F3E2}\u{1F4C5}",13572,"g",uo,"al a\xF1o"],["Diez kilos de angulas","precio medio de esta Navidad","\u{1F41F}\u{1F4B0}",13212,"g",on]];var n0={"Una docena de huevos grandes":["5/56/Eierdoosmet10eierengevuld2010.jpg",3072,2304,"Ischa1, dominio p\xFAblico",1],"Un litro de leche entera":["off:848/000/010/3796/front_es.3",228,400,"Open Food Facts, CC BY-SA 3.0"],"Tres litros de aceite de oliva virgen extra":["off:840/200/102/0629/front_es.3",185,400,"Open Food Facts, CC BY-SA 3.0"],"Una barra de pan rebanada":["4/40/Baguette_de_pain%2C_WikiCheese_Lausanne.jpg",4032,1958,"Yann Forget, CC BY-SA 4.0"],"Un pan de molde familiar":["off:848/000/082/3243/front_es.38",151,400,"Open Food Facts, CC BY-SA 3.0"],"Un cruas\xE1n de mantequilla":["2/2a/Croissant-Petr_Kratochvil.jpg",1280,853,"Petr Kratochvil, CC0"],"Un kilo de arroz redondo":["7/71/Bomba-Rice.jpg",1096,776,"J.P.Lon, CC BY-SA 4.0"],"Un kilo de espaguetis":["off:848/000/006/2680/front_es.26",224,400,"Open Food Facts, CC BY-SA 3.0"],"Un kilo de az\xFAcar":["off:840/200/100/1765/front_es.3",267,400,"Open Food Facts, CC BY-SA 3.0"],"Un kilo de sal fina":["off:848/000/019/7313/front_es.49",300,400,"Open Food Facts, CC BY-SA 3.0"],"Un kilo de harina de trigo":["off:848/000/029/1004/front_es.35",331,400,"Open Food Facts, CC BY-SA 3.0"],"Medio kilo de caf\xE9 molido":["off:848/000/011/7021/front_es.21",230,400,"Open Food Facts, CC BY-SA 3.0"],"Un bote grande de ColaCao":["off:841/001/491/5009/front_es.8",188,400,"Open Food Facts, CC BY-SA 3.0"],"Un tarro de Nutella":["off:17722278/front_es.3",294,400,"Open Food Facts, CC BY-SA 3.0"],"Un kilo de miel de flores":["off:000/000/117/9137/front_es.3",214,400,"Open Food Facts, CC BY-SA 3.0"],"Una caja de Corn Flakes":["off:615/400/010/1022/front_en.10",267,400,"Open Food Facts, CC BY-SA 3.0",1],"Galletas Mar\xEDa":["off:848/000/014/1880/front_es.4",400,300,"Open Food Facts, CC BY-SA 3.0"],"Una tableta de chocolate con leche":["2/21/Feastables_milk_chocolate_bar_%28upright%29.jpg",2030,3075,"Yuet Man Lee, CC BY-SA 4.0",1],"Una bolsa de patatas fritas onduladas":["off:848/000/015/5894/front_es.24",238,400,"Open Food Facts, CC BY-SA 3.0"],"Un tubo de Pringles":["off:003/800/018/4932/front_es.8",166,400,"Open Food Facts, CC BY-SA 3.0"],"Pistachos tostados":["off:848/000/034/0368/front_es.40",225,400,"Open Food Facts, CC BY-SA 3.0",1],"Una pizza de pepperoni":["f/f5/Pepperoni_pizza_0730.jpg",3e3,4e3,"Tishialens, CC BY 4.0"],"Una tortilla de patata con cebolla":["8/86/Tortilla_de_patatas_de_15_huevos.jpg",6380,5203,"El Mono Espa\xF1ol, CC BY-SA 4.0"],"Una bandeja grande de sushi":["off:843/655/054/1687/front_es.12",400,300,"Open Food Facts, CC BY-SA 3.0"],"Un kilo de limones":["e/e4/Lemon.jpg",1200,848,"Andr\xE9 Karwath, CC BY-SA 2.5"],"Un kilo de zanahorias":["e/e6/Carrots.JPG",3888,2592,"Kander, dominio p\xFAblico"],"Un mel\xF3n piel de sapo entero":["4/4d/Piel_de_Sapo_%28Santa_Claus_melon%29_grown_in_Astrakhan%2C_Russia_-_Sep_2025_02.jpg",2400,1800,"Retired electrician, CC0"],"Una pi\xF1a entera":["7/7b/Owoce_Ananas.jpg",1024,1024,"Agnieszka Kwiecie\u0144, GFDL"],"Una caja de fresones":["https://live.staticflickr.com/8560/15548601038_b4100f8db4_b.jpg",1024,683,"garryknight (Flickr), CC BY 2.0"],"Un aguacate":["https://live.staticflickr.com/8212/29215779510_6fe096ab24_b.jpg",1024,683,"Kjokkenutstyr.net (Flickr), CC BY-SA 2.0"],"Un pl\xE1tano de Canarias":["9/98/Bananas_on_black_background_02.jpg",4890,3122,"Krzysztof Golik, CC BY-SA 4.0"],"Una lechuga iceberg":["6/69/Iceberg1.jpg",1024,1022,"Yorvik, GPL"],"Uvas blancas sin semillas":["4/49/Liat_Portal_for_Foodie_Disorder_-_Green_grapes.jpg",3024,4032,"HaJunkiyada, CC BY-SA 4.0"],"Un pollo entero":["f/f5/Whole_raw_chicken_-_Japan_Dec_22_2019.jpeg",1383,1383,"Nesnad, CC BY 4.0"],"Un kilo de carne picada de vacuno":["6/65/Hakket-oksekoed.jpg",1277,916,"Gajda-13, CC BY-SA 3.0"],"Un pulpo crudo congelado":["3/3d/Octopus%2C_Borough_Market%2C_London_SE1_-_geograph.org.uk_-_4725665.jpg",1400,1050,"Christine Matthews, CC BY-SA 2.0"],"Un kilo de filete de salm\xF3n":["8/82/CSIRO_ScienceImage_7904_Atlantic_salmon_processing.jpg",2382,1848,"CSIRO, CC BY 3.0"],"Un kilo de mejillones vivos":["4/45/CornishMussels.JPG",2500,1875,"Wilson44691, dominio p\xFAblico"],"Medio kilo de croquetas de jam\xF3n":["off:848/000/063/4009/front_es.42",400,366,"Open Food Facts, CC BY-SA 3.0"],"Un fuet":["off:848/000/055/1085/front_en.81",91,400,"Open Food Facts, CC BY-SA 3.0"],"Un queso viejo entero":["5/59/Manchego.jpg",757,600,"Zerohund, CC BY-SA 3.0"],"Una pata de jam\xF3n ib\xE9rico de cebo":["f/fb/Jam%C3%B3n_ib%C3%A9rico%2C_Set%C3%BAbal%2C_Portugal%2C_2012-05-11%2C_DD_01.JPG",3907,2358,"Diego Delso, CC BY-SA 3.0"],"Una botella de cava brut":["off:066/794/689/0005/front_en.3",137,400,"Open Food Facts, CC BY-SA 3.0"],"Una botella de Anna de Codorn\xEDu":["off:841/001/301/0996/front_es.3",114,400,"Open Food Facts, CC BY-SA 3.0"],"Una botella de Rioja reserva":["off:841/142/308/0609/front_fr.11",119,400,"Open Food Facts, CC BY-SA 3.0",1],"Una lata de cerveza Heineken":["b/bc/Heineken_-_Can_-_Canette.jpg",4032,3024,"Moktarama, CC BY 3.0"],"Una botella de ginebra Seagram\u2019s":["b/bb/Seagram%27s_Extra_Dry_Gin_%2853074621048%29.jpg",3888,2592,"Tony Webster, CC BY 2.0"],"Una botella de ron Barcel\xF3":["f/f6/Ron_Barcel%C3%B3_A%C3%B1ejo.png",729,1278,"Olecrab, CC BY-SA 3.0"],"Una botella de Johnnie Walker rojo":["off:500/026/701/4203/front_fr.35",300,400,"Open Food Facts, CC BY-SA 3.0"],"Una bolsa de hielo":["c/c0/Cloudy_ice_cubes.jpg",3200,2128,"liz west, CC BY 2.0"],"Una garrafa de agua":["c/ca/Garrafa_agua_8L.jpg",2448,3264,"Xavigivax, CC BY-SA 3.0"],"Una botella de tinto de verano":["f/f6/Tinto_de_verano_-_Denia.jpg",1600,1200,"sporras, CC BY-SA 2.0"],"Turr\xF3n blando de almendra":["3/31/Corte_de_turr%C3%B3n_de_Jijona_-_2012.jpg",612,408,"Randalfino, CC BY 2.0"],"Turr\xF3n de chocolate Suchard":["off:762/220/203/6835/front_es.22",400,168,"Open Food Facts, CC BY-SA 3.0"],"Un rosc\xF3n de Reyes con crema":["5/55/Three_King%27s_cake_%28rosc%C3%B3n_de_Reyes%29%2C_typical_Spanish_Christmas_dessert.jpg",3024,4032,"El Mono Espa\xF1ol, CC BY-SA 4.0"],"Una tarta de queso congelada":["4/47/Past%C3%ADs_de_formatge_-_Oga%C3%B1o.jpg",12e3,9e3,"Francesc Fort, CC BY-SA 4.0"],"Papel higi\xE9nico de doble hoja":["c/cf/SZ_%E6%B7%B1%E5%9C%B3_Shenzhen_%E5%85%89%E6%98%8E%E6%96%B0%E5%8D%80_Guangming_District_N_%E6%AC%A1%E6%96%B9%E5%85%AC%E5%9C%92%E5%95%86%E5%A0%B4_N_Square_Park_shop_%E8%8F%AF%E6%BD%A4%E8%90%AC%E5%AE%B6%E8%B6%85%E5%B8%82_China_Resources_Vanguard_Supermarket_goods_toilet_paper_tissue_rolls_November_2025_R12S.jpg",4e3,3e3,"OPSQ MMSYEEO HAO 528, CC0"],"Un bote de lej\xEDa perfumada":["a/a0/Gustoi_gel_domestos.jpg",1e3,903,"Unilever, CC BY-SA 3.0",1],"Tres litros de detergente para la ropa":["a/a0/Dreft_laundry_detergent.jpeg",1944,2592,"Semenko, CC BY-SA 3.0",1],"Una fregona de microfibra":["6/63/Mop_and_bucket.jpg",1330,2001,"W.carter, CC BY-SA 4.0",1],"Una escoba":["1/18/Miotla_przyklad_01.JPG",2880,4443,"Szlomo Lejb, CC BY-SA 3.0",1],"Un rollo de papel de aluminio":["d/dc/Aluminio.jpg",1500,831,"MdeVicente, CC0"],"Un tubo de pasta de dientes":["0/0b/2022_Colgate_Toothpaste_for_Russia_market_assorted.jpg",3900,2796,"Nord794ub, CC BY-SA 4.0",1],"Un cepillo de dientes":["6/69/Toothbrush_BNC.jpg",3e3,2e3,"Prathyush Thomas, GFDL 1.2"],"Un desodorante roll-on":["8/85/Deoroller_DB.jpg",850,1900,"Dickbauch, dominio p\xFAblico",1],"Una caja de 12 preservativos":["c/cc/Condom_rolled.jpg",759,422,"MyName (Tomhannen), dominio p\xFAblico"],"Un paquete de pa\xF1ales":["d/d8/Disposablediaper.JPG",2048,1536,"Coop41, dominio p\xFAblico",1],"Un protector solar":["b/bd/LRP_sunscreen_bottle.jpg",1872,2834,"Netstars22, CC BY-SA 4.0",1],"Un pintalabios":["1/16/MAC_pink_lipstick_%281%29.jpg",2664,3824,"Jen, CC BY-SA 3.0",1],"Un saco de 18 kilos de pienso":["8/8d/Dog_food_203365.jpg",4272,2848,"Anne Hornyak, CC BY-SA 2.0",1],"Un sobrecito de azafr\xE1n en hebra":["6/68/Saffron_-_premium_spice.jpg",4e3,6e3,"Shaharbano, CC BY 4.0"],"Leche de beb\xE9 en polvo":["2/29/Infant_formula.jpg",1200,800,"\uAD6D\uB9BD\uAD6D\uC5B4\uC6D0, CC BY-SA 2.0 KR",1],"Una librer\xEDa alta y blanca":["f/fb/Billy_Bookcase.jpg",960,1280,"Nathan Kramer, CC BY-SA 4.0"],"Una mesa de centro peque\xF1a":["1/15/IKEA_Lack.jpg",1050,1198,"Juhan Sonin, CC BY 3.0",1],"Un sof\xE1 cama con chaiselongue":["f/fb/Friheten_sofa_bed_at_IKEA_Beijing_Siyuanqiao_Store%2C_bed_status_%2820210418125907%29.jpg",4032,2688,"N509FZ, CC BY-SA 4.0"],"Una silla de oficina":["e/ea/Sihoo_M57_mesh_office_chair_06.jpg",3e3,4e3,"Waldyrious, CC BY-SA 4.0",1],"Una silla gaming":["1/17/Aorus_gaming_chair_on_the_stage_20230205.jpg",1440,1920,"Solomon203, CC BY-SA 4.0",1],"Una silla plegable":["2/28/Elios_folding_chairs_by_Fontoni_and_Geraci_for_L%C3%BCbke_%28Yaz_Vintage%29.jpg",1440,1800,"Yaz Vintage, yazsanat.com, CC BY 4.0",1],"Un armario enorme":["2/26/PAX_wardrobe_at_IKEA_Xihongmen_%2820150423113022%29.jpg",3264,2278,"N509FZ, CC BY-SA 4.0",1],"Una c\xF3moda de seis cajones":["2/27/Dragkista.jpg",1e3,741,"Dnor, dominio p\xFAblico",1],"Un colch\xF3n de matrimonio":["b/b3/Pillowtop-mattress.jpg",1487,1451,"Jeffrey M. Vinocur, CC BY 2.5",1],"Un edred\xF3n de plumas c\xE1lido":["6/6a/Karo-Duvet.jpg",1200,1200,"Duvet&Pillow-Expert, CC BY-SA 4.0",1],"Un juego de funda n\xF3rdica":["3/3d/Bettwaesche.jpg",2960,2097,"Monster4711, CC0",1],"Unas cortinas":["6/6a/Gordijnen_aan_venster.JPG",2560,1920,"Nieuw, CC BY-SA 3.0",1],"Una bombilla LED":["e/e1/Led-lampa.jpg",5184,3456,"Z\xE1tonyi S\xE1ndor, CC BY 3.0",1],"Una cuberter\xEDa de 24 piezas":["2/2b/Wagenfeld_wmf_besteck.jpg",2392,2e3,"Defa, CC BY-SA 2.0 DE",1],"Un plato blanco llano":["5/5d/Empty_table_setting_plate_fork_knife_%2842585288225%29.jpg",4841,3227,"Stock Catalog, CC BY 2.0",1],"Un cubo de basura con pedal":["d/d1/Dinged-up%2C_rusty_pedal_bin_in_the_corner_of_the_bathroom_at_Rocklands_BBQ%2C_Arlington%2C_Virginia.jpg",1617,1973,"Ser Amantio di Nicolao, CC BY-SA 4.0",1],"Unas tijeras de cocina":["b/b9/Kitchen-Scissors.jpg",2950,1650,"Evan-Amos, dominio p\xFAblico",1],"Ocho perchas":["4/4d/Clothes_hangers_on_railing_%28Unsplash%29.jpg",5902,3935,"Christian Fregnan, CC0",1],"Una lavadora":["8/87/Japanese_washing_machine_-_Denryokukan.jpg",2848,2136,"Peter Van den Bossche, CC BY-SA 2.0",1],"Una lavadora secadora":["d/d3/Electric_Clothes_dryer.jpg",582,680,"Somebody in the WWW, CC BY-SA 3.0",1],"Una PlayStation 5":["7/77/Black_and_white_Playstation_5_base_edition_with_controller.png",1941,3515,"Howardcorn33, CC0"],"Una PS5 Pro":["8/82/PlayStation_5_Pro_no_disc_drive.jpg",1536,2160,"BeatEmUps, CC BY 3.0"],"Una Nintendo Switch 2":["8/89/Nintendo_Switch_2_console_in_handheld_mode.png",1589,741,"AOMAF2024, CC0"],"Un iPhone 17e":["3/39/IPhone_17e_backside.jpg",4284,5712,"\u8305\u91CE\u3075\u305F\u3070, CC BY-SA 4.0"],"Un m\xF3vil plegable":["b/b5/Samsung_Galaxy_Z_Fold_7_Unfolded.jpg",3e3,4e3,"Matabalt, CC0",1],"Un Samsung Galaxy S26":["7/72/%E6%9D%A5%E4%BA%86%EF%BC%81%E7%AC%AC%E4%B8%80%E6%89%8B%E6%8B%BF%E5%88%B0Samsung_S26%E5%85%A8%E7%B3%BB%E5%88%97%EF%BC%81%E8%BF%995%E4%BB%B6%E4%BA%8B%E4%B8%80%E5%AE%9A%E8%A6%81%E7%9F%A5%E9%81%93%EF%BC%9A%E6%9C%80%E8%96%84Ultra%EF%BC%8C60W%E5%BF%AB%E5%85%85%E3%80%81%E6%8E%B0%E6%8E%B0titanium%EF%BC%81_%2820260225%29-00.00.12.719.png",3840,2160,"\u53EF\u6069Ke En, CC BY 4.0"],"El port\xE1til m\xE1s barato de Apple":["6/63/MacBook_Neo-5594.jpg",4820,4997,"GodeNehler, CC BY-SA 4.0"],"Un patinete el\xE9ctrico":["2/29/Elektrische-tretroller.jpg",4032,3024,"Ubahnverleih, CC0",1],"Un reloj para correr":["4/47/Garmin_Forerunner_165.jpg",2027,2421,"Ed Crystal, CC0"],"Un dron peque\xF1o":["4/47/DJI_Neo_2_%28cropped%29.jpg",2700,2708,"MspreilsCN, CC0"],"Un men\xFA del d\xEDa sencillo":["d/d3/Paella_amb_caragols_a_un_restaurant_de_la_Patacona%2C_Alboraia.jpg",4e3,2876,"Joanbanjo, CC BY-SA 4.0"],"Una cena de tres platos para dos":["4/46/Restaurant_-TCH.jpg",3838,4445,"Lindy Neefjes, CC BY-SA 3.0"],"Un men\xFA de hamburgueser\xEDa":["4/42/Fast_Food_for_Lunch_%28Unsplash%29.jpg",5518,3409,"Christopher Flowers, CC0"],"Un capuchino":["c/c8/Cappuccino_at_Sightglass_Coffee.jpg",4642,3095,"Jonathan McIntosh, CC BY-SA 4.0"],"Medio litro de cerveza":["e/e3/NCI_Visuals_Food_Beer.jpg",2700,1800,"Len Rizzi, dominio p\xFAblico"],"Un refresco":["c/cf/Tumbler_of_cola_with_ice.jpg",489,670,"Simon Cousins, CC BY 2.0"],"Una botella peque\xF1a de agua":["6/68/Kirkland_Signature_Drinking_Water_1.5L_20050508.jpg",960,1280,"Jm51, CC BY-SA 3.0",1],"Un paquete de Marlboro":["b/b3/Marlboro_cigarette_pack_%282010%29_from_US_duty-free_shop_without_any_warnings_etc._%28edited%2C_white_background%29.jpg",1600,2200,"Jared Preston, CC BY-SA 3.0"],"Un billete sencillo de metro":["c/c0/Metro_Barcelona_train_type_2100.jpg",2272,1704,"Carlos L\xB4H, CC BY-SA 3.0"],"Un litro de gasolina":["3/3f/WaynePump-sm.jpg",720,1080,"Aaron Lawrence, CC BY-SA 3.0"],"Una hora de taxi parado":["f/fa/Prius_Taxi_Barcelona.jpg",2048,1536,"Javiergp89, CC BY-SA 3.0"],"Una entrada de cine":["3/30/Cinemaaustralia.jpg",600,900,"Fernando de Sousa, CC BY-SA 2.0"],"Un mes de gimnasio":["f/f0/Salle_de_musculation_de_l%27%C3%89cole_polytechnique.jpg",1536,1024,"\xC9cole Polytechnique / J\xE9r\xE9my Barande, CC BY-SA 3.0"],"Una hora de pista de tenis":["c/c4/Universityofbath_indoor_tennis_courts_arp.jpg",2135,1385,"Adrian Pingstone, dominio p\xFAblico"],"Unos vaqueros Levi\u2019s 501":["2/2c/Levi%27s_506_front.jpg",633,1268,"M62, CC BY-SA 3.0",1],"Un vestido de verano":["e/e2/Green_summer_dress_%2839651654903%29.jpg",4e3,6e3,"Thomas Quine, CC BY 2.0"],"Unas zapatillas Nike de correr":["c/c0/Nike_Zoom_Pegasus_38_running_shoe.jpg",3539,2654,"Ssu, CC BY-SA 4.0"],"Unos zapatos de vestir de cuero":["8/82/Halfbrogue_%28Grenson%29.jpg",784,723,"Rainer Ersfeld, CC BY-SA 2.5"],"Una tarifa de m\xF3vil":["8/81/Formats_de_cartes_SIM.jpg",3264,2448,"Bidouille82, CC BY-SA 3.0"],"Internet en casa":["0/0d/Modern_wifi_6_router.jpg",1200,800,"Pascal2187, CC BY-SA 4.0"],"Luz, agua, gas y basura":["2/2b/BESCOM_street_light_electricity_meter_%28Mfd.Dec_2014%29%2C_Bengaluru_01.jpg",3072,3708,"Gpkp, CC BY-SA 4.0"],"Entrar a la Sagrada Fam\xEDlia":["8/81/Interior_of_the_Sagrada_Fam%C3%ADlia_%2814%29.jpg",5472,3648,"Joseolgon, CC BY-SA 4.0"],"La Sagrada Fam\xEDlia con subida a la torre":["7/76/Sagrada_Familia%2C_December_2025%2C_Day.jpg",5792,9528,"Hendrik Manuels Stoops Lugo, CC BY 4.0"],"Entrar al Park G\xFCell":["d/da/Reptil_Parc_Guell_Barcelona.jpg",2288,1247,"Baikonur, CC BY-SA 3.0"],"Un kilo de percebes gallegos":["4/47/Pouce-pied_Raz_01.jpg",640,480,"Jymm, dominio p\xFAblico"],"Un kilo de jam\xF3n ib\xE9rico de cebo":["3/35/Jamon_iberico_de_bellota_2_%28cinco_jotas%29.jpg",4032,3024,"Cantabrucu, CC0"],"Una docena de ostras":["3/3b/Platte_Zeeuwse_oester_Yerseke.jpg",2500,1995,"Takeaway, CC BY-SA 3.0"],"Un kilo de besugo":["b/bb/Ollomol_02-01.JPG",4272,2848,"P.Lameiro, CC BY-SA 3.0"],"Un kilo de cordero lechal":["a/a5/Cocina_Palentina_-_Cordero_Asado_001.JPG",4e3,3e3,"Valdavia, CC BY-SA 3.0"],"Un kilo de cochinillo":["e/e2/%C3%81vila_cochinillo_asado.jpg",3e3,4e3,"Xemenendura, CC BY-SA 4.0"],"Un kilo de almejas":["a/ab/Almejas_cocinadas_al_vapor%2C_gastronom%C3%ADa_de_Espa%C3%B1a.jpg",5184,3888,"Juan Emilio Prades Bel, CC BY-SA 4.0"],"Un kilo de langostinos":["1/19/Langostinos_cocidos.JPG",4e3,3e3,"Basotxerri, CC BY-SA 4.0"],"Un kilo de pavo":["f/fb/2021_roast_turkey.jpg",6e3,4e3,"Mark Miller, CC BY-SA 4.0"],"Alquilar una plaza de garaje":["8/8a/Parkeergarage_Delft.jpg",2272,1704,"M.Minderhoud, CC BY-SA 3.0"],"Un kilo de angulas":["8/89/Etxebarri_angulas_%28cropped%29.jpg",768,576,"Krista, CC BY 2.0"],"Un vestido de novia":["c/c0/Vay-cuoi.jpg",3467,5200,"Lilybridal.vn, CC BY-SA 4.0"],"Un traje de novio":["a/a3/Morning_suit_MET_56.55.16a-c_CP2.jpg",675,1536,"Museo Metropolitano de Nueva York, CC0",1],"Un fot\xF3grafo de boda":["3/31/Wedding_photographer_at_work.jpg",5262,3186,"Daniel Case, CC BY-SA 3.0"],"El v\xEDdeo de una boda":["a/a8/2023-07-12._%D0%9B%D0%B5%D0%B3%D0%BE%D1%83_DSC_2322.jpg",3264,4928,"Andrew Butko, CC BY-SA 4.0"],"Las flores y el ramo de una boda":["7/75/Bridal_bouquet_white_pink_rose_stephanotis.jpg",1100,1100,"Jina Lee, CC BY-SA 3.0"],"Peluquer\xEDa y maquillaje de la novia":["b/bc/Cosmetics.JPG",640,465,"Jacek Halicki, CC BY-SA 3.0"],"Alquilar el coche de los novios":["b/b8/Royale_Windsor_Wedding_Car_-_geograph.org.uk_-_4245050.jpg",640,480,"David Dixon, CC BY-SA 2.0"],"Los detalles para los invitados":["0/09/Pot_de_miel_de_bapt%C3%AAme_personnalis%C3%A9_Beely.jpg",1102,1102,"Jardinj, CC BY 4.0"],"El banquete de una boda":["e/e2/Irish_wedding_reception.jpg",3488,2616,"horslips5, CC BY 2.0"],"La tasa del examen de conducir":["f/f7/Autoescuela_rayo_Congosto_coche_1600x1040.jpg",1600,1040,"Autoescuelas Rayo, CC BY-SA 4.0"],"Renovar el carnet de conducir":["d/df/Permiso_de_conducir_plastificado.jpg",722,832,"Joaquinceb, dominio p\xFAblico"],"El permiso internacional de conducir":["d/d3/ROC-MOTC_International_Driving_Permit_2006-03-20.jpg",805,580,"Ywang.tw, dominio p\xFAblico"],"Una limpieza dental":["f/f6/US_Navy_051026-N-2209D-014_U.S._Navy_Lt._Cmdr._Orbito_I._Patangan_of_Jacksonville%2C_Fla.%2C_performs_a_routine_semi-annual_teeth_cleaning.jpg",1335,2199,"Lawrence J. Davis, U.S. Navy, dominio p\xFAblico"],"Un empaste":["5/55/Tetric_Ceram_Composite_20090914_01.JPG",4272,2848,"Politikaner, dominio p\xFAblico"],"Sacarte una muela":["7/7d/Extraktionszange_OK_20090401_006.JPG",4272,2848,"Politikaner, CC BY-SA 3.0"],"Una endodoncia":["b/b7/Endo_TX.jpg",952,756,"Captain Iglu, CC BY-SA 2.0 DE"],"Un blanqueamiento dental":["d/db/06-10-06smile.jpg",1430,822,"dozenist, CC BY-SA 3.0"],"Lo que gastamos en Navidad":["1/10/Porto_-_Avenida_dos_aliados_-_Cap_d%27any.JPG",3008,2e3,"Josep Renalias, CC BY-SA 3.0"],"Lo que gastamos en regalos de Navidad":["7/75/Geschenke-2007.JPG",1984,1488,"Sigismund von Dobsch\xFCtz, CC BY-SA 4.0"],"Lo que gastamos en loter\xEDa de Navidad":["b/b6/Madrid_-_Loter%C3%ADa_Navidad_-_141203_110431.jpg",5332,3555,"Barcex, CC BY-SA 3.0"],"Lo que gastamos en decorar por Navidad":["d/d5/A1_Christmas_Tree_photo.jpg",2676,4200,"William Warby, CC BY 2.0"],"Lo que gastamos en comidas y cenas de Navidad":["9/98/Christmas_Dinner_Setting.jpg",3504,2336,"Austin McGee, CC BY-SA 2.0"],"Criar a un hijo":["2/2e/Baby.jpg",1280,854,"Carin Araujo, uso libre"],"Una guarder\xEDa privada":["6/68/Boxwood_PS_kindergarten_classroom.jpg",1200,900,"ChinaFlag, dominio p\xFAblico"],"Lo que gasta una familia en gafas y lentillas":["d/d9/HK_KTD_%E8%A7%80%E5%A1%98_Kwun_Tong_%E8%A3%95%E6%B0%91%E9%87%8C%E5%95%86%E5%A0%B4_YM2_Yue_Man_Square_Lane_Shopping_Mall_shop_%E5%9E%8B%E7%9B%AE_%E7%9C%BC%E9%8F%A1%E5%BA%97_VCareOptik_Store_glasses_display_January_2026_N13P_10.jpg",3060,4080,"MAISONWM 6628 LSINGAOR, CC0"],"Tener un perro el primer a\xF1o":["7/74/Puppy_filtered.jpg",5760,3840,"Pixabay, CC0"],"El sueldo neto medio":["4/4b/Euro_banknotes_2002.png",800,587,"Blackfish, CC BY-SA 3.0"],"Alquilar un piso de 80 metros":["c/c0/Apartment_buildings_from_the_1980s_by_Paseo_Juan_Aparicio_in_Torrevieja%2C_Alicante%2C_Spain%2C_2022_January.jpg",4200,3425,"Ximonic (Simo R\xE4s\xE4nen), CC BY-SA 4.0"],"Alquilar un piso de 80 metros en Madrid":["8/88/Calle_de_Alcal%C3%A1%2C_Madrid%2C_edificio_con_balcones%2C_Espa%C3%B1a%2C_2015.JPG",4e3,3e3,"Benjam\xEDn N\xFA\xF1ez Gonz\xE1lez, CC BY-SA 4.0"],"Alquilar un piso de una habitaci\xF3n":["3/30/Barcelona_-_Barri_Gotic._Carrer_dels_Arcs_%2811%29.jpg",5184,3456,"Fred Romero, CC BY 2.0"],"Comprar un piso de 100 metros en Sarri\xE0":["e/e5/Carrer_Major_de_Sarri%C3%A0_%28Barcelona%29_02.jpg",6e3,4e3,"Joe Mabel, CC BY-SA 4.0"],"Comprar un piso de 80 metros en el Eixample":["d/d3/ESP_Barcelona%2C_Corts_Catalanes_001.jpg",3264,2448,"-wuppertaler, CC BY-SA 4.0"],"Comprar un piso de 80 metros en Nou Barris":["0/00/Avenue_in_Nou_Barris_%287371201948%29.jpg",4608,3072,"Oh-Barcelona.com, CC BY 2.0"],"Comprar un piso de 80 metros en Barcelona":["d/dd/Barcelona_skyline.jpg",4724,3138,"frank m\xFCller, CC BY-SA 2.0"],"Comprar un piso de 80 metros en el barrio de Salamanca":["7/7d/Madrid_-_Calle_de_Serrano%2C_76_%281%29.JPG",1536,2048,"Zarateman, CC0"],"Comprar un piso de 80 metros en Espa\xF1a":["d/d5/Bloque_de_pisos_%28Sevilla%29_02.jpg",3240,4320,"CarlosVdeHabsburgo, CC BY-SA 4.0"],"Comprar una plaza de garaje":["1/16/Microcar-sized_lots_in_underground_parking_garage.png",1024,768,"Trio3D, CC BY-SA 3.0"],"Un coche nuevo cualquiera":["b/ba/Hyundai_Tucson_Plug-in_N-Line_Auto_Zuerich_2021_IMG_0366.jpg",4480,2766,"Alexander Migl, CC BY-SA 4.0",1],"Un coche de segunda mano cualquiera":["2/23/SEAT_Le%C3%B3n_III_Style..JPG",3104,1746,"Joseluismalaga, CC BY-SA 4.0",1],"Un coche de m\xE1s de 20 a\xF1os":["9/92/Seat_Ibiza_Wild_Wind_%281999%29_front.jpg",1914,1299,"Rudolf Stricker, CC BY-SA 3.0",1],"Un Seat Ibiza nuevo":["7/7e/Seat_Ibiza_6F_Facelift_IMG_5541.jpg",4659,2743,"Alexander Migl, CC BY-SA 4.0",1],"Un Volkswagen Golf nuevo":["e/ed/Volkswagen_Golf_VIII_R_20_Years_Auto_Zuerich_2023_1X7A1358.jpg",4104,2395,"Alexander-93, CC BY-SA 4.0",1],"Una boda en Espa\xF1a":["8/8e/A_pair_of_wedding_rings.jpg",2659,2075,"Mauro Cateb, CC BY-SA 4.0"],"Criar a un hijo hasta que se independiza":["6/6f/U.S._Naval_Academy_graduates_toss_their_caps_after_the_graduation_and_commissioning_ceremony_in_Annapolis%2C_Md.%2C_May_24%2C_2013_130524-N-OA833-368.jpg",4288,2848,"Chad Runge, U.S. Navy, dominio p\xFAblico"],"Un curso en un colegio internacional":["c/cf/DVC_classroom.JPG",1536,2048,"Annekingsley, CC BY-SA 4.0"],"Reformar un piso entero de 75 metros":["d/d4/Framing_of_walls._home_renovation.jpg",4080,3072,"Kurtkaiser, CC0"],"El sueldo de un a\xF1o entero":["2/20/Euro_coins_and_banknotes_%28cropped%29.jpg",2272,1515,"Avij, dominio p\xFAblico"],"El alquiler de un a\xF1o entero":["0/03/Hand_holds_house_keys_near_door_lock%2C_symbolizing_new_beginnings_and_homeownership_journey_in_a_modern_setting.jpg",4160,6240,"Shixart1985, CC BY 2.0"],"Diez kilos de angulas":["5/57/Angulas_al_ajillo%2C_Bilbao_%2832941326932%29.jpg",3264,2448,"Dan, CC BY-SA 2.0"]};var cb=35e3,hb=11e3;var db=n=>{let t=5381;for(let e of n)t=(t*33^e.codePointAt(0))>>>0;return t.toString(36)},s0=i0.map(([n,t,e,i,s,r,a=""])=>({k:db(n),n,d:t,ic:e,p:i,g:s,src:r,u:a,f:n0[n]})),ln=Object.fromEntries(s0.map(n=>[n.k,n])),Nu=n=>[...new Intl.Segmenter("es",{granularity:"grapheme"}).segment(n)].map(({segment:t})=>`/p/${[...t].map(e=>e.codePointAt(0).toString(16)).filter(e=>e!=="fe0f").join("-")}.webp`),Fu=(n,t)=>{let e=ln[n]?.f;if(!e)return null;let[i,s]=e;if(i.startsWith("off:"))return`https://images.openfoodfacts.org/images/products/${i.slice(4)}.${t>500?"full":"400"}.jpg`;if(i.startsWith("https:"))return i;let r="https://upload.wikimedia.org/wikipedia/commons/";return s>t?`${r}thumb/${i}/${t}px-${i.split("/")[2]}`:r+i},bh=n=>{let t=Math.round(n*100)/100,e=Math.trunc(t),i=Math.round((t-e)*100);return Di(e)+(i&&e<1e4?","+String(i).padStart(2,"0"):"")},ub=(n,t)=>n/t-1,vs=.0101,po=n=>{if(n==null)return 0;if(Math.abs(n)<vs)return 5e3;let t=5e3*Math.exp(-Math.abs(Math.log(Math.max(1e-4,1+n)))*1.9);return Math.round(n>0?t/2:t)},fb=n=>{for(let t=n.length-1;t>0;t--){let e=Math.random()*(t+1)|0;[n[t],n[e]]=[n[e],n[t]]}return n};var pb=()=>(Math.random()+Math.random()+Math.random()-1.5)/.87,yh=class extends kr{static LOOK=cb;static SHOW=hb;static BY=ln;dec=4;plan(){for(let t of this.bots){let e=this.k.get(t);if(!e||e.ok)continue;let i=this.P.p*Math.exp(pb()*(1.05-e.skill*.8)-.12);e.at=this.from+5e3+Math.random()*18e3,e.pg=[i>1e3?Math.round(i/100)*100:i>20?Math.max(1,Math.round(i)):Math.max(.05,Math.round(i*20)/20)]}}read(t){let e=Math.round(+t.v*100)/100;return e>0&&e<=9999999?[e]:null}err(t,e){return ub(t[0],e.p)}pts(t){return po(t)}result(){this.ph==="look"&&[...this.k.values()].some(r=>r.g)&&this.close();let t=r=>r.km.filter(a=>a!=null),e=Math.max(1,...[...this.k.values()].map(r=>r.km.length)),i=r=>Math.round(this.tot(r)/(50*e)),s=r=>r.reduce((a,o)=>a+o,0);return{rows:this.order().map(r=>({id:r.id,ok:t(r).length>0,n:`${i(r)}\xA0%`,txt:`${i(r)}\xA0% de ojo`,dl:"Tu desv\xEDo en cada precio",dist:r.km.map(a=>a==null?"sin decir":Math.abs(a)<vs?"clavado":a>9?`\xD7 ${Di(a+1)}`:`${a>0?"+":"\u2212"}${Math.max(1,Math.round(Math.abs(a)*100))}\xA0%`)})),last:"Mejor que no haga la compra",pool:[["Manos rotas","Se pas\xF3 de precio en # de los cinco",r=>t(r).filter(a=>a>vs).length,3],["Rata de campeonato","Se qued\xF3 corto en # de los cinco",r=>t(r).filter(a=>a<-vs).length,4],["Ojo de buen cubero","Se acerc\xF3 a menos del 10 % en #",r=>t(r).filter(a=>Math.abs(a)<.1).length,1,r=>r===1?"un precio":`${r} precios`],["Vive en otro planeta","Pagar\xEDa # veces lo que cuesta algo",r=>Math.round(Math.max(0,...t(r))+1),4,Di],["Compra compulsiva","Contest\xF3 en # segundos de media",r=>t(r).length===e&&e>1?60-s(r.ms)/e/1e3:0,48,r=>Math.round(60-r)],["Mirando el tique","Se lo pens\xF3 # segundos de media",r=>t(r).length?Math.round(s(r.ms)/r.ms.length/1e3):0,20]]}}},mb=s0.filter((n,t)=>t%7===3).map(n=>n.k),r0=n=>{let t=e=>{let i=mb.filter(o=>ln[o].g===e),s=i.filter(o=>!n.includes(o)),r=s.length?s[Math.random()*s.length|0]:n.find(o=>ln[o].g===e),a=n.indexOf(r);return a>=0&&n.splice(a,1),n.push(r),r};return[...fb(["s","c","h","v"]),"g"].map(t)};var Mh=n=>{try{navigator.vibrate?.(n)}catch{}},o0=[],gb=(n,t)=>{let e=(s,r)=>{let a=new Image;a.onerror=r,a.src=s,o0.push(a)},i=()=>Nu(ln[n].ic).forEach(s=>e(s));ln[n].f?e(`/api/foto/${n}/${t}`,()=>e(Fu(n,t),i)):i()},Bu=(n,t=500)=>{o0.length=0,n.forEach(e=>gb(e,t))},l0=n=>{let t=Nu(n.ic);return`<div class="pic n${t.length}">${t.map(e=>`<img src="${e}" alt="">`).join("")}</div>`},a0=(n,t=500)=>n.f?`<div class="pic ph" style="--r:${(n.f[1]/n.f[2]).toFixed(3)}"><div class="snap"><img src="/api/foto/${n.k}/${t}" data-k="${n.k}" data-w="${t}" alt="">${n.f[4]?"<small>Foto de ejemplo</small>":""}</div></div>`:l0(n);typeof addEventListener=="function"&&addEventListener("error",n=>{let t=n.target;!t?.dataset?.k||!t.closest(".snap")||(t.dataset.x?t.closest(".pic").outerHTML=l0(ln[t.dataset.k]):(t.dataset.x=1,t.src=Fu(t.dataset.k,+t.dataset.w)))},!0);var xb=n=>n.f?` \xB7 Foto: ${n.f[3]}`:"",_b=n=>Math.abs(n)<vs?"\xA1Clavado!":n<0?"Te has quedado corto":"Te has pasado";function vb(n,t,e=900){let i=performance.now(),s=()=>{if(!n.isConnected)return;let r=Math.min(1,(performance.now()-i)/e),a=1-(1-r)**3;n.textContent=r<1?bh(t>100?Math.round(t*a):t*a):bh(t),r<1&&requestAnimationFrame(s)};s()}var mo=class{constructor(t,{race:e,players:i,me:s,now:r,send:a,code:o,onEnd:l}){Object.assign(this,{race:e,me:s,now:r,send:a,code:o,onEnd:l}),this.P=new Map(i.map(u=>[u.id,u])),this.spect=!e.ids.includes(s),this.i=-1,this.ph="",this.count=9,this.s="",this.km=[];let c=this.P.get(s);this.root=$e(`<div class="race price pre"><div class="gtop"><div class="pips">${e.places.map(()=>"<i></i>").join("")}</div><b class="gt" hidden></b></div><section class="what"></section><section class="say"><img class="face" data-av="${c?.av||0}" style="--c:${c?ii(c):"#ccc"}" src="${c?un(c,o):""}" alt=""><output><b></b><span>\u20AC</span></output><i class="un"></i></section><section class="keys">${["1","2","3","4","5","6","7","8","9",",","0","<"].map(u=>`<button data-k="${u}"${u==="<"?' aria-label="Borrar"':""}>${u==="<"?'<svg viewBox="0 0 48 36"><path d="M16 3h28v30H16L3 18zM23 12l12 12M35 12 23 24"/></svg>':u}</button>`).join("")}</section><button class="btn gok" disabled></button><section class="rev" hidden></section><div class="big"></div><div class="done" hidden></div><div class="fps" hidden></div><div class="rot"><b>Gira el m\xF3vil</b><span>Se juega en vertical</span></div></div>`),t.append(this.root),this.q=u=>this.root.querySelector(u),this.root.addEventListener("contextmenu",u=>u.preventDefault()),this.q(".keys").addEventListener("pointerdown",u=>{let d=u.target.closest("button");d&&(u.preventDefault(),this.key(d.dataset.k),d.classList.add("on"),setTimeout(()=>d.classList.remove("on"),110))}),this.q(".gok").onclick=()=>this.ok(),this.kd=u=>{/^[0-9]$/.test(u.key)?this.key(u.key):u.key===","||u.key==="."?this.key(","):u.key==="Backspace"?this.key("<"):u.key==="Enter"&&(u.preventDefault(),this.ok())},addEventListener("keydown",this.kd),Bu(e.places),this.q(".what").onclick=u=>{u.target.closest(".snap")&&this.zoom()},this.draw();let h=()=>{this.dead||(this.raf=requestAnimationFrame(h),this.frame())};h()}debug(){this.dbg=!this.dbg,this.q(".fps").hidden=!this.dbg}destroy(){this.dead=!0,cancelAnimationFrame(this.raf),removeEventListener("keydown",this.kd),this.root.remove()}zoom(){let t=ln[this.race.places[this.i]];if(!t?.f||this.q(".zoom"))return;let e=$e(`<div class="zoom">${a0(t)}</div>`);e.onclick=()=>e.remove(),this.root.append(e)}get v(){return+this.s.replace(",",".")||0}key(t){if(this.ph!=="look"||this.sent||this.spect||this.now()<this.from)return;let e=this.s;if(t==="<")e=e.slice(0,-1);else if(t===","){if(e.includes(","))return;e=(e||"0")+","}else{let[i,s]=e.split(",");if(s!==void 0?s.length>=2:i.length>=7)return Mh(30);e=e==="0"?t:e+t}this.s=e,Wt("gate"),Mh(8),clearTimeout(this.tt),this.tt=setTimeout(()=>{this.v&&!this.sent&&this.ph==="look"&&this.send({t:"pin",i:this.i,v:this.v})},500),this.draw()}draw(){let[t,e]=this.s.split(","),i=this.q(".say b");i.textContent=this.s?Di(+t)+(e!==void 0?","+e:""):"0",this.q(".say").classList.toggle("no",!this.s),this.q(".say").classList.toggle("lg",i.textContent.length>7),this.label()}ok(){!this.v||this.sent||this.ph!=="look"||this.now()<this.from||(clearTimeout(this.tt),this.sent=!0,this.send(this.lastPin={t:"pin",i:this.i,v:this.v,ok:!0}),Wt("got"),Mh(25),this.label())}label(){let t=this.q(".gok"),e=this.miss??this.race.ids.length;this.root.classList.toggle("sent",!!this.sent),t.disabled=!this.v||this.sent,t.classList.toggle("sent",!!this.sent),t.textContent=this.spect?"Entras en la pr\xF3xima prueba":this.sent?e>0?`Dicho. Faltan ${e}`:"Dicho":this.v?"Este es mi precio":"Di un precio"}msg(t){t.t==="s"&&(this.from=t.from,this.until=t.until,this.miss=this.race.ids.length-t.k.length,(t.i!==this.i||t.ph==="look"&&this.ph==="show")&&this.next(t.i),t.ph==="look"&&t.k.includes(this.me)&&(this.sent=!0),t.ph==="look"&&this.sent&&this.lastPin?.i===t.i&&!t.k.includes(this.me)&&this.now()-(this.rs||0)>1500&&(this.rs=this.now(),this.send(this.lastPin)),this.label(),t.ph==="show"&&this.ph!=="show"&&t.g&&this.reveal(t.g))}next(t){this.i=t,this.ph="look",this.s="",this.sent=!1,this.q(".zoom")?.remove();let e=ln[this.race.places[t]];this.root.classList.remove("show"),this.q(".rev").hidden=!0;let i=this.q(".what");i.innerHTML=`${a0(e)}<h2>${Oe(e.n)}</h2><p>${Oe(e.d)}</p>`,this.q(".un").textContent=e.u,i.className="what",i.offsetWidth,i.className="what in",this.root.querySelectorAll(".pips i").forEach((s,r)=>{s.className=r<t?"was":r===t?"on":""}),this.draw()}reveal(t){this.ph="show",this.q(".zoom")?.remove();let e=ln[this.race.places[this.i]],i=t.find(c=>c[0]===this.me),s=i?.[2];this.km[this.i]=s??null;let r=[...t].sort((c,h)=>po(h[2])-po(c[2]))[0],a=r?.[0]===this.me&&t.length>1,o=s!=null&&Math.abs(s)<vs;this.root.classList.add("show");let l=this.q(".rev");l.hidden=!1,l.innerHTML=`<small>Cuesta${e.u?", "+Oe(e.u):""}</small><b class="pr0"><i>?</i> \u20AC</b><div class="v">${this.spect?"":s==null?"<h3>No has dicho nada</h3>":`<h3 class="${o?"top":s>0?"over":""}">${_b(s)}</h3><p>${o?"":`Has dicho <strong>${bh(i[1])} \u20AC</strong>${s>0?", y pasarse vale la mitad":""}`}</p>`}${a?"<em>Nadie se ha acercado m\xE1s</em>":""}</div><small class="src">${Oe(e.src+xb(e))}</small>`,setTimeout(()=>{this.dead||this.ph!=="show"||vb(l.querySelector("i"),e.p)},1200),setTimeout(()=>{this.dead||this.ph!=="show"||(l.classList.add("go"),Wt(s==null?"trap":o||a?"fin":s>0?"hurt":"box"),Mh(o||a?[60,40,60,40,140]:40))},2150),l.classList.remove("go")}final(){let t=this.q(".done"),e=this.km.reduce((i,s)=>i+po(s),0);t.hidden=!1,t.innerHTML=`<small>Tu ojo para los precios</small><b>${Math.round(e/250)} %</b><div class="tr">${this.km.map(i=>`<i class="${i!=null&&Math.abs(i)<.1?"on":""}">${i==null?"\u2014":Math.abs(i)<vs?"clavado":i>9?"\xD7"+Di(i+1):(i>0?"+":"\u2212")+Math.max(1,Math.round(Math.abs(i)*100))+"\xA0%"}</i>`).join("")}</div><p>tu desv\xEDo en cada precio</p><button class="btn" data-a="again">Otra vez</button><button class="btn alt" data-a="exit">Salir</button>`,t.onclick=i=>{let s=i.target.dataset?.a;s&&this.onEnd(s)},Wt("fin")}frame(){let t=this.now(),e=(t-this.race.startAt)/1e3,i=Math.max(0,Math.ceil(-e));if(i!==this.count){let o=this.q(".big");if(i>3)o.firstChild||(o.innerHTML='<div class="sm">\xBFCu\xE1nto cuesta?</div>');else if(i>0)o.innerHTML=`<div>${i}</div>`,Wt("beep");else{this.root.classList.remove("pre"),o.innerHTML="",this.count<9&&Wt("go");let l=this.q(".what");l.classList.remove("in"),l.offsetWidth,l.classList.add("in")}this.count=i}let s=this.q(".gt"),r=Math.max(0,Math.ceil((this.until-t)/1e3)),a=this.ph==="look"&&t>=this.from&&e>=0;s.hidden===a&&(s.hidden=!a),a&&this.sec!==r&&(this.sec=r,s.textContent=r,s.classList.toggle("hot",r<=10),r<=5&&r>0&&!this.sent&&Wt("beep")),this.dbg&&this.ping&&(this.q(".fps").textContent=Math.round(this.ping())+" ms")}};function Ou(n,t,{onExit:e}){let i=["Paquita","Turbo","Curro"].map((x,f)=>({id:"b"+f,name:x,av:(f*5+3+(t.av||0))%12,n:f+1,team:-1,bot:!0})),s=[...i,{...t,id:"me",n:0,team:-1}],r=s.map(x=>x.id),a=r0(Ou.used||=[]),o=Date.now()+3300,l=()=>Date.now(),c,h=new yh({ids:r,bots:i.map(x=>x.id),places:a,startAt:o,now:l,emit(){}}),u={},d=u.stop=()=>{clearInterval(p),c.destroy()};u.view=c=new mo(n,{race:{startAt:o,ids:r,places:a},players:s,me:"me",now:l,send:x=>h.handle("me",x),onEnd:x=>{d(),e(x==="again")}}),c.msg(h.snap(!0));let p=setInterval(()=>{if(h.over(l(),()=>!0)){clearInterval(p),c.final();return}let x=h.snap();x&&c.msg(x)},100),m=$e('<button class="quit" aria-label="Salir">\xD7</button>');return m.onclick=()=>{d(),e()},c.root.append(m),c.core=h,u}var Sh=class{constructor(t,e,i){Object.assign(this,{code:t,query:e,on:i,off:0,rtt:1e9,tries:0,dead:!1}),this.open(),addEventListener("visibilitychange",()=>{document.hidden||this.poke()}),addEventListener("online",()=>this.poke())}now(){return Date.now()+this.off}poke(){this.dead||(!this.ws||this.ws.readyState>1?(clearTimeout(this.re),this.open()):(this.last=Date.now(),this.sync()))}open(){if(this.ws&&this.ws.readyState<2)return;let t=this.ws=new WebSocket(`${location.protocol==="https:"?"wss":"ws"}://${location.host}/api/r/${this.code}/ws${this.query||""}`);t.onopen=()=>{this.tries=0,this.last=Date.now(),this.rtt=1e9,this.sync(),setTimeout(()=>this.sync(),300),setTimeout(()=>this.sync(),900),this.on({t:"open"}),clearInterval(this.hb),this.hb=setInterval(()=>{Date.now()-this.last>14e3?(t.close(),this.down(t)):t.readyState===1&&t.send("ping"),Math.random()<.2&&this.sync()},4e3)},t.onmessage=e=>{if(this.last=Date.now(),e.data==="pong")return;let i=JSON.parse(e.data);if(i.t==="c"){let s=Date.now()-i.a;s<this.rtt*1.2&&(this.rtt=Math.min(this.rtt,s),this.off=i.T+s/2-Date.now());return}i.T&&this.rtt===1e9&&(this.off=i.T-Date.now()),this.on(i)},t.onclose=()=>this.down(t)}down(t){t!==this.ws||t.isDown||(t.isDown=!0,clearInterval(this.hb),!this.dead&&(this.on({t:"down",n:++this.tries}),this.re=setTimeout(()=>this.open(),Math.min(4e3,300*this.tries))))}sync(){this.send({t:"c",a:Date.now()})}send(t){return this.ws&&this.ws.readyState===1?(this.ws.send(JSON.stringify(t)),!0):!1}},c0={get(n){try{return JSON.parse(localStorage.getItem("uva:"+n))}catch{return null}},set(n,t){try{t==null?localStorage.removeItem("uva:"+n):localStorage.setItem("uva:"+n,JSON.stringify(t))}catch{}}};var wh={cava:{verb:"Turbo",kind:"ayuda",hint:"Sales disparado"},uva:{verb:"Disparo",kind:"ataque",hint:"Va solo a por quien tengas delante"},turron:{verb:"Trampa",kind:"trampa",hint:"Deja turr\xF3n pegajoso detr\xE1s de ti"},confeti:{verb:"Cegar",kind:"ataque",hint:"Tapa la pantalla a los de delante"},burbuja:{verb:"Escudo",kind:"ayuda",hint:"Para el pr\xF3ximo golpe"},campana:{verb:"Frenar",kind:"ataque",hint:"Los de delante van a paso de caracol"},cohete:{verb:"Cohete",kind:"ayuda",hint:"Conduce solo y a toda velocidad"}},yb={cava:n=>2+2*n,uva:n=>n<.02?0:2.6,turron:n=>3.2*(1-n)+.2,confeti:n=>n<.02?0:1.6*(1-Math.abs(n-.5)),burbuja:n=>2.4*(1-n)+.4,campana:n=>n>.6?.9:0,cohete:n=>n>.7?2.6*n:0};function Eh(n,t=Math.random){let e=Object.entries(yb).map(([s,r])=>[s,r(n)]),i=t()*e.reduce((s,r)=>s+r[1],0);for(let[s,r]of e)if(i-=r,i<=0&&r)return s;return"cava"}var Pn=(n,t,e)=>(n=+n,Number.isFinite(n)?Math.max(t,Math.min(e,n)):0),Th=class{constructor({ids:t,bots:e=[],circuit:i,mirror:s,laps:r,startAt:a,now:o,emit:l}){Object.assign(this,{circuit:i,mirror:s,laps:r,startAt:a,now:o,emit:l}),this.T=io(i,s),this.goal=this.T.L*r,this.k=new Map,this.traps=new Map,this.nextId=1,this.firstFin=0,this.bots=new Set(e),t.forEach((c,h)=>{let u=Ur(h);this.k.set(c,{id:c,s:u.s,d:u.d,h:0,v:0,y:0,fl:0,t:0,fin:0,best:0,st:null,hits:0,slot:h,gone:!1})})}order(){return[...this.k.values()].sort((t,e)=>t.fin&&e.fin?t.fin-e.fin:t.fin?-1:e.fin?1:e.s-t.s)}pos(t,e){let i=this.k.get(t);!i||!Array.isArray(e)||(i.s=Pn(e[0],-200,this.goal+5e3),i.d=Pn(e[1],-12,12),i.h=Pn(e[2],-2,2),i.v=Pn(e[3],-20,60),i.fl=Pn(e[4],0,1023)|0,i.t=Pn(e[5],this.now()-1e3,this.now()+50),i.y=Pn(e[6],-60,60))}handle(t,e){let i=this.k.get(t);if(!i)return;let s=this.now();if(e.t==="p")this.pos(t,e.k);else if(e.t==="use")this.use(i,String(e.i));else if(e.t==="trap"){let r=this.traps.get(e.id);r&&(this.traps.delete(e.id),this.emit({t:"fx",f:"trapgone",id:e.id,to:t}),e.ok&&this.credit(r.by,t,"turron"))}else e.t==="hit"?e.ok?this.credit(e.by,t,"uva"):this.emit({t:"fx",f:"block",to:t}):e.t==="fin"&&!i.fin?(i.fin=Math.max(2e4,Pn(e.ms,1,s-this.startAt+300)),i.best=Pn(e.best,0,9e5),i.st=e.st||null,i.fl|=ve.FIN,this.firstFin||=s,this.emit({t:"fx",f:"fin",id:t,pos:this.order().indexOf(i)+1,ms:i.fin})):e.t==="st"&&(i.st=e.st||null,i.best=Pn(e.best,0,9e5))}credit(t,e,i){let s=this.k.get(t);s&&t!==e&&s.hits++,this.emit({t:"fx",f:"hit",by:t,to:e,w:i})}use(t,e){let i=this.now();if(i<this.startAt||t.fin||i-(t.lastUse||0)<500)return;t.lastUse=i;let s=this.order(),r=s.indexOf(t),a=s.slice(0,r).filter(o=>!o.fin);if(e==="uva"){let o=a[a.length-1],l=o?o.s-t.s:60;this.emit({t:"fx",f:"uva",by:t.id,to:o?o.id:null,s:t.s,d:t.d,at:i,hit:i+Math.min(4200,650+l*16)})}else if(e==="turron"){let o=this.nextId++,l={id:o,by:t.id,s:t.s-3.2,d:t.d};if(this.T.inGap(l.s)||this.T.inGap(l.s-2))return;if(this.traps.set(o,l),this.traps.size>40){let c=this.traps.keys().next().value;this.traps.delete(c),this.emit({t:"fx",f:"trapgone",id:c})}this.emit({t:"fx",f:"trap",...l,at:i})}else e==="confeti"||e==="campana"?this.emit({t:"fx",f:e,by:t.id,to:a.map(o=>o.id)}):(e==="cava"||e==="burbuja"||e==="cohete")&&this.emit({t:"fx",f:e,by:t.id})}over(t,e){if(t-this.startAt>21e4)return!0;let i=[...this.k.values()].filter(a=>!a.fin);if(this.k.size>this.bots.size?i.filter(a=>!this.bots.has(a.id)&&e(a.id)).length:i.length)this.doneAt=0;else if(this.doneAt||=t+3500,t>this.doneAt)return!0;return this.firstFin&&!this.told&&(this.told=!0,this.emit({t:"fx",f:"closing",until:this.firstFin+4e4})),!!this.firstFin&&t-this.firstFin>4e4}result(){let t=(e,i)=>+(e.st&&e.st[i])||0;return{rows:this.order().map(e=>({id:e.id,ok:!!e.fin||e.s>this.T.L*.25,ms:e.fin||0,best:e.best||0,pct:Math.min(100,Math.max(0,Math.round(e.s/this.goal*100)))})),last:"Alguien ten\xEDa que cerrar la pista",pool:[["Im\xE1n de desgracias","# golpes recibidos",e=>t(e,"hurt"),2],["Mala uva","Ha tumbado a # rivales",e=>e.hits,2],["Campo a trav\xE9s","# segundos fuera de la pista",e=>Math.round(t(e,"off")),4],["Quien aparca de o\xEDdo","# choques contra el muro",e=>t(e,"wall"),3],["Derrape con arte","# segundos de lado",e=>Math.round(t(e,"drift")),8],["Rey Mago honorario","# regalos abiertos",e=>t(e,"boxes"),7],["Circo del Sol","# trucos en el aire",e=>t(e,"trick"),2],["Buceo libre","# ca\xEDdas al hoyo",e=>t(e,"fall"),2]]}}snap(){let t=this.now(),e=[];for(let i of this.k.values()){let s=i.t?Math.min(400,Math.max(0,t-i.t))/1e3:0;e.push([i.id,+(i.s+i.v*s).toFixed(2),+i.d.toFixed(2),+i.h.toFixed(2),+i.v.toFixed(1),i.fl,...i.y?[+i.y.toFixed(1)]:[]])}return{t:"s",T:t,k:e}}},Ah=class{constructor(t,e,{now:i,startAt:s,send:r}){this.T=t.T,this.goal=t.goal,this.now=i,this.startAt=s,this.send=r,this.b=e.map(({id:a,slot:o},l)=>{let c=Ur(o),h=.86+.115*(l*.618%1);return{id:a,k:Qc(c.s,c.d),skill:h,line:(Math.random()-.5)*7,lineT:0,useAt:0,best:0,lapAt:s,lap:0,traps:new Map}})}fx(t){for(let e of this.b)t.f==="trap"?e.traps.set(t.id,t):t.f==="trapgone"?e.traps.delete(t.id):t.f==="uva"&&t.to===e.id?e.inc={by:t.by,at:t.hit}:t.f==="campana"&&t.to.includes(e.id)&&!e.k.rocket?e.k.shield?e.k.shield=0:e.k.slow=2.2:t.f==="confeti"&&t.to.includes(e.id)&&(e.blind=this.now()+2500)}step(t,e,i){let s=this.now();if(s<this.startAt)return;let r=this.T;for(let a of this.b){let o=a.k;if((a.lineT-=t)<0){a.lineT=1.5+Math.random()*2.5,a.line=(Math.random()-.5)*9;let g=r.boxes.filter(v=>{let y=Le(v.s-o.s,r.L);return y>5&&y<70});g.length&&!o.item&&(a.line=g[Math.random()*g.length|0].d)}let l=0;for(let g=4;g<16;g+=4)l+=r.k[Math.floor(Le(o.s+g,r.L))]/3;let c=a.line+l*45;c=Math.max(-5.6,Math.min(5.6,c));for(let g of a.traps.values())Le(g.s-o.s,r.L)<18&&Math.abs(g.d-o.d)<2.2&&a.skill>.9&&(c=g.d>0?g.d-4.5:g.d+4.5);for(let g of r.obst){let v=Le(g.s-o.s,r.L);if(v>1&&v<34){let y=Dr(g,s+v/Math.max(9,o.v)*1e3).d;Math.abs(y-o.d)<4.6&&a.skill>.88&&(c=y>0?y-6:y+6)}}let u=(Math.max(-.5,Math.min(.5,(c-o.d)*.13))-o.h)*3.2+l*9;a.blind>s&&(u+=Math.sin(s/160)*.7);let d=e.get(a.id)||1,p=e.size||1;o.v>18&&!o.air&&Math.abs(l)>.024&&Math.abs(u)>.3&&a.skill>.9&&!o.off&&(a.dr=Math.max(a.dr||0,s+260));let m=o.air&&o.y>1.2&&!o.trick&&(a.tk??=Math.random()<.6);if(o.air||(a.tk=void 0),th(o,Math.max(-1,Math.min(1,u)),t,r,s,a.skill*eh(i-o.s,d===1),void 0,1,o.air?!!m:a.dr>s&&(o.drift!==0||Math.abs(u)>.25)),o.roll&&s>o.roll&&(o.roll=0,o.item=Eh(p>1?(d-1)/(p-1):0),a.useAt=s+900+Math.random()*3500),o.item&&s>a.useAt&&!o.fin&&(zu(o,o.item),this.send(a.id,{t:"use",i:o.item}),o.item=null),a.inc&&s>=a.inc.at){let g=zs(o);this.send(a.id,{t:"hit",by:a.inc.by,ok:g==="ok"}),a.inc=null}let x=ku(o,a.traps,a.id,s,r);x&&(a.traps.delete(x.id),this.send(a.id,{t:"trap",id:x.id,ok:zs(o)==="ok"}));let f=Math.floor(o.s/r.L);if(f>a.lap){let g=s-a.lapAt;(!a.best||g<a.best)&&(a.best=g),a.lapAt=s,a.lap=f}!o.fin&&o.s>=this.goal&&(o.fin=!0,this.send(a.id,{t:"fin",ms:s-this.startAt,best:a.best,st:o.stats}))}}pack(){let t=this.now();return this.b.map(({id:e,k:i})=>[e,+i.s.toFixed(2),+i.d.toFixed(2),+i.h.toFixed(2),+i.v.toFixed(1),no(i),t,+i.y.toFixed(1)])}};function zu(n,t){t==="cava"?(ps(n,1.5),n.stats.turbo++):t==="burbuja"?n.shield=9:t==="cohete"&&(n.rocket=3.2,n.spin=0,n.slow=0)}function ku(n,t,e,i,s){if(n.y>.9||n.fall>0)return null;for(let r of t.values()){if(r.by===e&&i-r.at<1800)continue;if(Le(n.s-r.s+1.5,s.L)<3&&Math.abs(n.d-r.d)<1.7)return r}return null}var h0=Object.keys(wh),Ni=n=>{try{navigator.vibrate?.(n)}catch{}};function bb(n,t,e,i){let s=n.width,r=n.getContext("2d");if(n.T!==t){n.T=t;let o=1e9,l=-1e9,c=1e9,h=-1e9;for(let x of t.p)o=Math.min(o,x[0]),l=Math.max(l,x[0]),c=Math.min(c,x[2]),h=Math.max(h,x[2]);let u=(s-34)/Math.max(l-o,h-c);n.f=(x,f)=>[s/2+(x-(o+l)/2)*u,s/2+(f-(c+h)/2)*u];let d=n.bg=document.createElement("canvas");d.width=d.height=s;let p=d.getContext("2d");p.lineJoin="round";for(let[x,f]of[[s*.06,"rgba(10,30,24,.85)"],[s*.034,"#fff4dc"]])p.lineWidth=x,p.strokeStyle=f,p.beginPath(),t.p.forEach((g,v)=>{let y=n.f(g[0],g[2]);v?p.lineTo(...y):p.moveTo(...y)}),p.closePath(),p.stroke();let m=n.f(t.p[0][0],t.p[0][2]);p.fillStyle="#e4412f",p.save(),p.translate(...m),p.rotate(Math.atan2(t.tan[0][2],t.tan[0][0])),p.fillRect(-s*.011,-s*.045,s*.022,s*.09),p.restore()}r.clearRect(0,0,s,s),r.drawImage(n.bg,0,0);let a={};for(let[o,l,c,h]of e){_e(t,l,c,a);let u=n.f(a.x,a.z),d=s*(o===i?.05:.034);r.beginPath(),r.arc(...u,d+2,0,7),r.fillStyle=o===i?"#fff":"#10291f",r.fill(),r.beginPath(),r.arc(...u,d,0,7),r.fillStyle=h,r.fill()}}var d0=n=>n.circuit+(n.mirror?"-":"+"),Ln=null;function Hu(n,t,e=!1){if(Ln&&Ln.key===d0(n))return;Gu();let i=document.createElement("canvas");i.className="gl",i.style.cssText="position:fixed;left:0;top:0;width:100%;height:100%;visibility:hidden;z-index:-2",document.body.append(i);try{Ln={key:d0(n),cv:i,w:new ch(i,io(n.circuit,n.mirror),{code:t,big:e,dpr:e?1.75:2})}}catch{i.remove(),Ln=null}}function Mb(n,t,e){Hu(n,t,e);let i=Ln;return Ln=null,i}function Gu(){Ln&&(Ln.w.dispose(),Ln.cv.remove(),Ln=null)}var go=class{constructor(t,{race:e,players:i,me:s,now:r,send:a,code:o,onEnd:l,debug:c}){Object.assign(this,{race:e,me:s,now:r,send:a,code:o,onEnd:l}),this.P=new Map(i.map(m=>[m.id,m]));let h=this.T=io(e.circuit,e.mirror);this.goal=h.L*e.laps,this.ghosts=new hh,this.traps=new Map,this.fins=[...e.order||[]],this.t=0,this.acc=0,this.inc=[],this.ranks=new Map;let u=Mb(e,o);this.root=$e(`<div class="race"><canvas class="cf"></canvas>
      <div class="hud"><div class="lap"><b></b><i><u></u></i></div><canvas class="map" width="220" height="220"></canvas></div>
      <div class="warn" hidden>\xA1Te disparan!</div><div class="toast"></div><div class="big"></div>
      <button class="slot" aria-label="Usar objeto"><span></span><em></em></button>
      <button class="brake" aria-label="Frenar"><svg viewBox="0 0 64 64"><path d="M21 8h22l13 13v22L43 56H21L8 43V21z"/><path class="w" d="M22 32h20"/></svg><svg class="star" viewBox="0 0 64 64"><path d="M32 5l8 18 19 2-14 13 4 19-17-10-17 10 4-19L5 25l19-2z"/></svg><em></em></button>
      <div class="joy"><svg viewBox="0 0 160 160"><circle cx="80" cy="80" r="74"/><path d="M80 14l12 15H68zM80 146l12-15H68zM14 80l15-12v24zM146 80l-15-12v24z"/></svg><i></i></div>
      <div class="hint"><p class="a">Objeto</p><p class="b">Freno. Girando, derrapas</p><p class="c">Empuja arriba<br>para correr</p></div>
      <div class="done" hidden></div><div class="fps" hidden></div><div class="rot"><svg viewBox="0 0 80 80"><rect x="26" y="10" width="28" height="60" rx="6"/><path d="M8 30a34 34 0 0 1 14-18M72 50a34 34 0 0 1-14 18"/></svg><b>Gira el m\xF3vil</b><span>Se juega en vertical</span></div></div>`),t.append(this.root),this.q=m=>this.root.querySelector(m),u.cv.style.cssText="",this.root.prepend(u.cv),this.w=u.w,this.w.resize(),this.w.people(e.ids.map(m=>this.P.get(m)).filter(Boolean),s),this.n=this.w.karts.size;let d=Math.max(0,e.ids.indexOf(s)),p=Ur(d);this.k=Qc(p.s,p.d),this.pv={s:p.s,d:p.d,h:0,y:0},e.ids.forEach((m,x)=>{let f=Ur(x);this.ghosts.push({T:r(),k:[[m,f.s,f.d,0,0,0]]})}),this.spect=!e.ids.includes(s),this.spect&&this.root.classList.add("spect");for(let m of e.traps||[])this.fx({f:"trap",...m,at:r()});this.fins.includes(s)&&(this.k.fin=!0,this.finished=!0),r()>e.startAt-400&&this.q(".hint").remove(),c&&this.debug(),this.controls(),this.count=9,this.lapT=e.startAt,this.lap=0,this.best=0,this.lastSend=0,this.onR=()=>this.w.resize(),addEventListener("resize",this.onR),this.last=performance.now(),this.w.r.setAnimationLoop(()=>this.frame())}debug(){this.dbg=!this.dbg,this.q(".fps").hidden=!this.dbg}controls(){let t=this.root,e=this.q(".joy"),i=e.querySelector("i"),s=this.q(".brake"),r=this.q(".slot"),a=new Set;this.steer=0,this.gas=0,this.brake=!1;let o=null,l=0,c=0,h=null,u=0,d=0,p=()=>e.clientWidth*.37,m=()=>{let _=this.now()-this.race.startAt;_>-220&&_<380&&(this.jump=!0)},x=()=>{let _=u,w=d;o==null&&(_=(a.has("r")?1:0)-(a.has("l")?1:0),w=(a.has("u")?1:0)-(a.has("d")?1:0));let R=Math.min(1,Math.hypot(_,w)),A=Math.abs(_),P=this.gas;this.steer=A<.13?0:Math.sign(_)*Math.pow(Math.min(1,(A-.13)/.85),1.2),this.gas=R<.16?0:w<-.3&&-w>A*.55?Math.max(-1,w*1.15):Math.min(1,R*1.3),this.gas>.3&&P<=.3&&m(),this.brake=this.bd||a.has("b"),e.classList.toggle("rev",this.gas<0),e.classList.toggle("full",A>.86)},f=(_,w)=>{let R=p(),A=_-l,P=w-c,O=Math.hypot(A,P);if(O>R*1.55){let z=1-R*1.55/O;l+=A*z,c+=P*z,A=_-l,P=w-c,O=R*1.55,e.style.transform=`translate(${l-h.x}px,${c-h.y}px)`}let N=Math.min(1,O/R)/(O||1);u=A*N,d=-P*N,i.style.transform=`translate(${u*R}px,${-d*R}px)`,x()},g=_=>{if(_.target.closest(".done button,.quit"))return;if(_.preventDefault(),_.target.closest(".slot")){r.classList.add("on"),setTimeout(()=>r.classList.remove("on"),130),this.useItem();return}if(_.target.closest(".brake")){this.bd=_.pointerId;try{s.setPointerCapture(_.pointerId)}catch{}s.classList.add("on"),this.bd=!0,this.bid=_.pointerId,x();return}let w=t.getBoundingClientRect();if(o!=null||_.clientX<w.left+w.width*.38||_.clientY<w.top+w.height*.42)return;e.style.transform="";let R=e.getBoundingClientRect();h={x:R.left+R.width/2,y:R.top+R.height/2},o=_.pointerId;try{t.setPointerCapture(o)}catch{}Math.hypot(_.clientX-h.x,_.clientY-h.y)<R.width*.62?(l=h.x,c=h.y):(l=Math.min(w.right-R.width*.4,_.clientX),c=Math.min(w.bottom-R.width*.4,_.clientY),e.style.transform=`translate(${l-h.x}px,${c-h.y}px)`),e.classList.add("on"),f(_.clientX,_.clientY)},v=_=>{_.pointerId===o&&f(_.clientX,_.clientY)},y=_=>{_.pointerId===this.bid&&(this.bid=null,this.bd=!1,s.classList.remove("on"),x()),_.pointerId===o&&(o=null,u=d=0,e.classList.remove("on"),e.style.transform=i.style.transform="",x())};t.addEventListener("pointerdown",g),t.addEventListener("pointermove",v);for(let _ of["pointerup","pointercancel","lostpointercapture"])t.addEventListener(_,y);let b={ArrowLeft:"l",a:"l",ArrowRight:"r",d:"r",ArrowUp:"u",w:"u",ArrowDown:"d",s:"d",Shift:"b"},S=_=>{let w=b[_.key]||b[_.key.toLowerCase()];w&&(_.type==="keydown"?a.add(w):a.delete(w),x(),_.preventDefault()),_.key===" "&&(_.preventDefault(),_.type==="keydown"&&!_.repeat&&this.useItem())},M=()=>{a.clear(),x()};addEventListener("keydown",S),addEventListener("keyup",S),addEventListener("blur",M),this.off=()=>{removeEventListener("keydown",S),removeEventListener("keyup",S),removeEventListener("blur",M),removeEventListener("resize",this.onR)};for(let _ of["touchstart","touchmove"])t.addEventListener(_,w=>{w.target.closest(".done button,.quit")||w.preventDefault()},{passive:!1});t.addEventListener("contextmenu",_=>_.preventDefault())}destroy(){this.dead=!0,this.off(),this.w.dispose(),this.root.remove()}toast(t,e=""){let i=this.q(".toast"),s=$e(`<div class="${e}">${t}</div>`);for(i.prepend(s);i.children.length>1;)i.lastChild.remove();setTimeout(()=>s.remove(),1700)}big(t,e=""){this.q(".big").innerHTML=t?`<div class="${e}">${t}</div>`:""}useItem(){let t=this.k;if(!t.item||t.fin||t.spin>0||this.now()<this.race.startAt)return;let e=t.item;t.item=null,zu(t,e),this.send({t:"use",i:e}),this.showItem(),Ni(20),Wt({cava:"cava",burbuja:"got",cohete:"cohete",uva:"uva",turron:"trap",confeti:"confeti",campana:"campana"}[e])}showItem(t){let e=this.q(".slot"),i=t||this.k.item,s=i?(t?"r:":"")+i:"";this.si!==s&&(this.si=s,e.className="slot"+(i?" "+wh[i].kind:"")+(this.k.item?" has":"")+(t?" rolling":""),e.firstElementChild.innerHTML=i?lf(i):"",e.lastElementChild.textContent=this.k.item?wh[i].verb:"")}name(t){return Oe(this.P.get(t)?.name||"?")}msg(t){t.t==="s"?this.snap(t):t.t==="fx"&&this.fx(t)}snap(t){if(!this.synced&&!this.spect&&this.now()>this.race.startAt+1500){let e=t.k.find(i=>i[0]===this.me);e&&e[1]>this.k.s+20&&(this.k.s=this.pv.s=e[1],this.k.d=this.pv.d=e[2],this.k.v=15,this.lap=Math.max(0,Math.floor(e[1]/this.T.L)),this.lapT=0)}this.synced=!0,this.ghosts.push(t)}fx(t){let e=this.me,i=this.k,s=this.w;if(t.f==="trap")this.traps.set(t.id,t),s.trap(t);else if(t.f==="trapgone")this.traps.delete(t.id),s.untrap(t.id);else if(t.f==="uva")s.shot(t),t.to===e&&(this.inc.push(t),Wt("warn"),Ni([60,60,60]));else if(t.f==="confeti"){let r=s.karts.get(t.by);r&&s.puff(r.x,r.y+2,r.z,"#f277a8",20,16,12,1),t.to.includes(e)&&!i.fin&&(i.shield?(i.shield=0,Wt("block")):(this.confetti(),Wt("confeti"),this.toast(`Confeti de ${this.name(t.by)}`)))}else if(t.f==="campana")t.by!==e&&Wt("campana"),t.to.includes(e)&&!i.fin&&!i.rocket&&(i.shield?(i.shield=0,Wt("block")):(i.slow=2.2,i.boost=0,Ni(200),this.toast(`${this.name(t.by)} te ha frenado`,"bad")));else if(t.f==="hit"){let r=s.karts.get(t.to);r&&s.puff(r.x,r.y+1.5,r.z,t.w==="uva"?"#c4e05a":"#a9693d",16,10,9),t.by===e&&t.to!==e?this.toast(`\xA1Le has dado a ${this.name(t.to)}!`,"good"):t.to===e&&t.by!==e&&this.toast(`${this.name(t.by)} te ha dado`,"bad")}else t.f==="fin"?(this.fins.includes(t.id)||this.fins.push(t.id),t.id===e&&this.endCard(t.pos,t.ms)):t.f==="closing"&&!i.fin&&!this.spect&&(this.closing=t.until)}endCard(t,e){for(let s of[".slot",".brake",".joy"])this.q(s).hidden=!0;let i=this.q(".done");i.hidden=!1,i.innerHTML=this.onEnd?`<b>${t}<sup>\xBA</sup></b><p>${Po(e)}</p><button class="btn" data-a="again">Otra vez</button><button class="btn alt" data-a="exit">Salir</button>`:'<b class="mt">\xA1Meta!</b><p>Mira la tele</p><small>El resultado sale cuando llegue todo el mundo</small>',this.onEnd&&(i.onclick=s=>{let r=s.target.dataset?.a;r&&this.onEnd(r)}),Wt("fin"),Ni([80,60,80,60,200])}confetti(){this.cfT=3.2,this.cf=Array.from({length:95},()=>({x:Math.random(),y:Math.random()*-.9,r:Math.random()*6,v:.32+Math.random()*.4,s:20+Math.random()*30,c:["#e4412f","#f2b632","#3fa7d6","#7fc241","#f277a8","#fff4dc"][Math.random()*6|0]}))}drawCf(t){let e=this.q(".cf");if(!(this.cfT>0)){e.width>1&&(e.width=e.height=1);return}this.cfT-=t;let i=this.root.clientWidth,s=this.root.clientHeight;e.width!==i&&(e.width=i,e.height=s);let r=e.getContext("2d");r.setTransform(1,0,0,1,0,0),r.clearRect(0,0,i,s),r.globalAlpha=Math.min(1,this.cfT*1.4);for(let a of this.cf){a.y+=a.v*t,a.r+=t*5,a.y>1.1&&this.cfT>1&&(a.y=-.1);let o=Math.abs(Math.cos(a.r*1.3))*a.s*.66+2,l=Math.cos(a.r),c=Math.sin(a.r);r.setTransform(l,c,-c,l,(a.x+Math.sin(a.r)*.03)*i,a.y*s),r.fillStyle=a.c,r.fillRect(-a.s/2,-o/2,a.s,o)}}ev=t=>{let e=this.w.karts.get(this.me),i=this.k;e&&(t==="jump"?(Wt("pad"),Ni(20)):t==="land"||t==="perfect"?(this.w.puff(e.x,e.gy+.3,e.z,"#fff4dc",16,11,4,.5),Ni(35),this.shake=.18,t==="perfect"&&(Wt("mini"),this.toast("\xA1Truco! Turbo extra","good"))):t==="trick"?(Wt("got"),Ni([20,30,20]),this.w.puff(e.x,e.y+1.5,e.z,"#ffd23f",16,10,8,.6)):t==="cannon"?(Wt("cava"),Wt("cohete"),Ni([60,40,200]),this.big("\xA1Descorche!","go sm"),setTimeout(()=>this.big(""),1300),this.shake=.4,this.w.puff(e.x,e.y+2,e.z,"#fff4dc",40,26,16,1.1)):t==="fall"?(Wt("hurt"),Ni(200),this.w.puff(e.x,e.gy,e.z,this.T.theme==="harbor"?"#bff0f0":"#ffffff",24,14,14,.9),this.toast("\xA1Al hoyo!","bad")):t==="smash"?this.hurtFx("ok"):t==="saved"&&this.hurtFx("shield")),["box","pad","mini","wall","spark1","spark2"].includes(t)&&Wt(t),t==="wall"&&(Ni(40),this.shake=.35),(t==="pad"||t==="mini"||t==="spark1"||t==="spark2")&&Ni(12);let s=this.w.karts.get(this.me);t==="box"&&s&&this.w.puff(s.x,s.y+1.8,s.z,"#ffd45e",12,10,8)};frame(){if(this.dead)return;let t=performance.now(),e=(t-this.last)/1e3,i=Math.min(.1,e);this.last=t,this.t+=i;let s=this.now(),r=this.k,a=this.race;this.raw=e;let o=Math.ceil((a.startAt-s)/1e3);o!==this.count&&(o<=3&&o>0&&(this.big(o),Wt("beep")),o<=0&&this.count>0&&(this.big("\xA1YA!","go"),Wt("go"),this.q(".hint")?.classList.add("bye"),setTimeout(()=>{this.big(""),this.q(".hint")?.remove()},800)),this.count=Math.max(0,o));let l=s>=a.startAt;if(l&&!this.spect){this.jump&&(this.jump=!1,s-a.startAt<900&&(ps(r,1),this.toast("\xA1Salida turbo!","good"),Wt("mini"))),this.acc=Math.min(.12,this.acc+i);let c=r.s;for(let d of this.ghosts.m.values())d.s>c&&(c=d.s);let h=this.ranks.get(this.me)||1;for(;this.acc>=1/60;){this.acc-=1/60;let d=this.pv;d.s=r.s,d.d=r.d,d.h=r.h,d.y=r.y,th(r,this.steer,1/60,this.T,s,eh(c-r.s,h===1),this.ev,this.gas,this.brake);let p=!r.fin&&this.traps.size&&ku(r,this.traps,this.me,s,this.T);if(p){this.traps.delete(p.id),this.w.untrap(p.id);let m=zs(r);this.send({t:"trap",id:p.id,ok:m==="ok"}),this.hurtFx(m)}}for(let d=this.inc.length-1;d>=0;d--)if(s>=this.inc[d].hit){let p=this.inc.splice(d,1)[0],m=zs(r);this.send({t:"hit",by:p.by,ok:m==="ok"}),this.hurtFx(m)}if(r.roll)if(s>r.roll){r.roll=0;let d=this.ranks.size;r.item=Eh(d>1?(h-1)/(d-1):.5),Wt("got"),Ni(25),this.showItem()}else this.showItem(h0[Math.floor(s/90)%h0.length]);let u=Math.floor(r.s/this.T.L);if(u>this.lap&&!r.fin){if(this.lapT){let d=s-this.lapT;(!this.best||d<this.best)&&(this.best=d)}this.lapT=s,this.lap=u,u<a.laps&&(Wt("lap"),this.toast(u===a.laps-1?"\xDAltima vuelta":`Vuelta ${u+1}`))}!r.fin&&r.s>=this.goal&&(r.fin=!0,r.item=null,this.showItem(),this.finMsg={t:"fin",ms:Math.round(s-a.startAt-(r.s-this.goal)/Math.max(5,r.v)*1e3),best:Math.round(this.best),st:r.stats},this.send(this.finMsg))}!this.spect&&!this.finished&&s-this.lastSend>95&&(this.lastSend=s,this.send({t:"p",k:[+r.s.toFixed(2),+r.d.toFixed(2),+r.h.toFixed(2),+r.v.toFixed(1),no(r),Math.round(s),+r.y.toFixed(1)]}),l&&!r.fin&&(this.stT=(this.stT||0)+1)%40===0&&this.send({t:"st",st:r.stats,best:Math.round(this.best)})),this.ghosts.step(i,s),s-(this.rkT||0)>110&&(this.rkT=s,this.rank(),this.hud(s)),this.draw(i,s,l)}rank(){let t=[...this.w.karts.keys()].map(r=>[r,r===this.me&&!this.spect?this.k.s:this.ghosts.get(r)?.s||0]),e=r=>{let a=this.fins.indexOf(r);return a<0?999:a};t.sort((r,a)=>e(r[0])-e(a[0])||a[1]-r[1]),this.ranks=new Map(t.map((r,a)=>[r[0],a+1]));let i=t.findIndex(r=>r[0]===this.me),s=i>0?t[i-1]:null;this.next=s&&s[1]-this.k.s<48?s[0]:null}hurtFx(t){t==="ok"?(Wt("hurt"),Ni(180),this.shake=.6):t==="shield"&&(Wt("block"),this.toast("\xA1El escudo te salva!","good"))}hud(t){let e=this.k,i=this.race.laps,s=this.closing?`Cierra en ${Math.max(0,Math.ceil((this.closing-t)/1e3))}`:`Vuelta ${Math.min(i,Math.max(1,this.lap+1))} de ${i}`;this.lt!==s&&(this.lt=s,this.q(".lap b").textContent=s,this.q(".lap").classList.toggle("hot",!!this.closing));let r=!!(e.air&&e.y>.5&&!e.trick&&!e.can);this.br!==r&&(this.br=r,this.q(".brake").classList.toggle("air",r)),this.spect||bb(this.q(".map"),this.T,[[this.me,this.k.s,0,"#e4412f"]],this.me),this.q(".lap u").style.transform=`scaleX(${Math.max(0,Math.min(1,this.k.s/this.goal))})`,this.q(".warn").hidden=!this.inc.length,this.dbg&&(this.q(".fps").textContent=`${Math.round(1e3/(this.w.ft||16))} fps \xB7 x${this.w.pr.toFixed(2)} \xB7 ${this.w.r.info.render.calls} pasos${this.ping?" \xB7 "+Math.round(this.ping())+" ms":""}`)}draw(t,e,i){let s=this.w,r=this.k,a=this.T,o=this.t,l=this.me,c=M=>1-Math.exp(-t*M),h=i?Math.min(1,this.acc*60):1,u=this.pv,d=this.K||={};d.s=u.s+(r.s-u.s)*h,d.d=u.d+(r.d-u.d)*h,d.h=u.h+(r.h-u.h)*h,d.y=u.y+(r.y-u.y)*h,d.v=r.v,d.st=r.st,d.fl=no(r),d.hot=r.drift?r.charge>1.5?2:r.charge>.6?1:0:0;for(let[M,_]of s.karts){let w=M===l&&!this.spect,R=w?d:this.ghosts.get(M);if(!R)continue;let A=R.s-d.s;s.setKart(M,R,t,o,!w&&!this.spect&&!r.fin&&e>this.race.startAt-1800&&(A<-3.4||A>210)),_.lab&&(_.lab.visible=!1)}if(this.next&&i&&!r.fin&&!this.spect){let M=s.karts.get(this.next);M&&(M.ly=4.8,M.lab||s.label(M),M.lab.visible=!M.hide,M.lab.position.set(M.x,M.y+4.8,M.z),M.lab.material.opacity=.85)}a.boxes.forEach((M,_)=>s.boxVisible(_,!(r.boxT[_]>e))),s.tick(t,o,e,M=>M===l?d:this.ghosts.get(M));let p=this.c||={d:r.d,f:70,h:0,r:0},m=r.boost>0||r.rocket>0||!!r.can,x=this.A||={},f=this.B||={},g=this.spect&&this.ghosts.get(this.spId||=[...s.karts.keys()][0])||d;p.d+=(g.d-p.d)*c(11),p.h+=((g.h||0)+(r.drift||0)*.1-p.h)*c(5),p.r+=(-(r.st||0)*.022-r.drift*.008-p.r)*c(6),p.y=(p.y||0)+(Math.max(-2,g.y||0)-(p.y||0))*c(10),p.f+=(71+(m?12:0)+Math.min(4,Math.max(0,r.v)*.14)-p.f)*c(m?7:3.5),this.shake=Math.max(0,(this.shake||0)-t);let v=this.shake?Math.sin(o*90)*this.shake*.5:0,y=Math.min(1,Math.max(0,(this.race.startAt-e-1700)/2600)),b=9.3+(m?1:0),S=5.6;if(r.fin&&!this.spect){let M=o*.5;_e(a,d.s,d.d,x),s.camAt(x.x+Math.cos(M)*9,x.y+4.4,x.z+Math.sin(M)*9,x.x,x.y+.6,x.z,66)}else{_e(a,g.s-b,p.d*.96-p.h*1.3,x),_e(a,g.s+11,p.d*.84+p.h*3.6,f);let M=y*y*(3-2*y),_=_e(a,g.s+13,p.d-4.5,this.H||={}),w=_e(a,g.s,p.d,this.Y||={}),R=(A,P)=>A+(P-A)*M;s.camAt(R(x.x,_.x)+v,R(Math.max(x.y,w.y-.6)+S+p.y*.92,_.y+3),R(x.z,_.z),R(f.x,w.x),R(f.y+1.1+p.y*.8,w.y+1.3),R(f.z,w.z),p.f,M?0:p.r)}s.near(g.s),s.streaks(m&&!r.fin,t),this.drawCf(t),s.pace(this.raw),s.render()}};function Un(n,t,{circuit:e,laps:i=2,n:s=7,onExit:r,mirror:a=!1}){let l=["Paquita","Turbo","Curro","Lola","Chispas","Maruja","Bigotes","Pepa","Nuri"].slice(0,s).map((M,_)=>({id:"b"+_,name:M,av:(_*5+3+(t.av||0))%12,n:_+1,team:-1,bot:!0})),c=[...l,{...t,id:"me",n:0,team:-1}],h=c.map(M=>M.id),u=Date.now()+4600,d=()=>Date.now(),p,m,x,f=M=>{p.msg(M),m.fx(M)},g=new Th({ids:h,bots:l.map(M=>M.id),circuit:e,mirror:a,laps:i,startAt:u,now:d,emit:f});m=new Ah(g,l.map((M,_)=>({id:M.id,slot:_})),{now:d,startAt:u,send:(M,_)=>g.handle(M,_)}),m.b.forEach(M=>M.skill-=.035);let v=()=>{clearInterval(x),p.destroy()};p=new go(n,{race:{circuit:e,mirror:a,laps:i,startAt:u,ids:h},players:c,me:"me",now:d,send:M=>g.handle("me",M),onEnd:M=>{v(),M==="again"?Un.cur=Un(n,t,{circuit:e,laps:i,n:s,onExit:r,mirror:a}):r()}});let y=Date.now(),b=0;x=setInterval(()=>{let M=Date.now(),_=Math.min(.3,(M-y)/1e3);y=M;let w=g.order(),R=new Map(w.map((A,P)=>[A.id,P+1]));for(;_>0;){let A=Math.min(_,.025);m.step(A,R,w[0].s),_-=A}m.pack().forEach(([A,...P])=>g.pos(A,P)),++b%3===0&&p.snap(g.snap())},33);let S=$e('<button class="quit" aria-label="Salir">\xD7</button>');return S.onclick=()=>{v(),r()},p.root.append(S),p.ping=null,{stop:v,view:p}}var Sb=location.search.slice(1).toUpperCase().split("&").slice(1),g0=Sb.includes("PRUEBA"),u0={},Hi=g0?{get:n=>{try{return JSON.parse(sessionStorage.getItem("uva:"+n))}catch{return u0[n]??null}},set:(n,t)=>{u0[n]=t;try{t==null?sessionStorage.removeItem("uva:"+n):sessionStorage.setItem("uva:"+n,JSON.stringify(t))}catch{}}}:c0;try{history.pushState(1,""),addEventListener("popstate",()=>history.pushState(1,""))}catch{}var Dn=document.getElementById("app"),ui=/^\/solo/.test(location.pathname)?"SOLO":(decodeURIComponent(location.search.slice(1)).split("&")[0]||"").toUpperCase().replace(/[^A-Z]/g,"").slice(0,4),Gs=ui==="SOLO",wb=[["kart","Karts","Una carrera de dos vueltas","\u{1F3CE}\uFE0F"],["vuelo","Vuelo entre botellas","Tres intentos, cuenta el mejor","\u{1F37E}"],["geo","\xBFD\xF3nde estamos?","Cinco lugares en 360\xB0","\u{1F30D}"],["precio","\xBFCu\xE1nto cuesta?","Cinco precios","\u{1F3F7}\uFE0F"]],yi,re=null,Ei=null,Xe=null,Wr=null,qr=null,Gi="",Vu=null,Kt={name:Hi.get("name")||(g0?"Prueba "+(1+Math.random()*98|0):""),av:Hi.get("av")??Math.random()*12|0,photo:null},Kn=Hi.get("p:"+ui),Ch=!1,xo=()=>Gs?{name:Kt.name||"T\xFA",av:Kt.av,solo:1,img:Kt.photo?.url}:re?.players.find(n=>n.id===Ei),f0=n=>Gs?n.img||null:n.ph?un(n,ui):null,vi=n=>Dn.querySelector(n),Eb=(n,t="")=>`<img class="face ${t}" style="--c:${ii(n)}" src="${un(n,ui)}" alt="" data-av="${n.av}">`;addEventListener("error",n=>{let t=n.target;t?.dataset?.av!=null&&!t.dataset.f&&(t.dataset.f=1,t.src=On(Bn(+t.dataset.av)))},!0);var qu=async()=>{try{(!Vu||Vu.released)&&(Vu=await navigator.wakeLock?.request("screen"))}catch{}};document.addEventListener("visibilitychange",()=>{!document.hidden&&Ei&&qu()});addEventListener("pointerdown",()=>{fh(),Ei&&qu()});document.addEventListener("gesturestart",n=>n.preventDefault());document.fonts?.load('800 20px "Figtree Variable"');document.fonts?.load('20px "Bowlby One"');var Wu="",Qn=(n,t)=>Gi!==n||Wu!==t?(Gi=n,Wu=t,Dn.className=n,Dn.innerHTML=t,Dn.scrollTop=0,!0):!1,x0=n=>{let t=atob(n.split(",")[1]),e=new Uint8Array(t.length);for(let i=0;i<t.length;i++)e[i]=t.charCodeAt(i);return{blob:new Blob([e],{type:"image/jpeg"}),url:n}};try{let n=Hi.get("photo");n&&(Kt.photo=x0(n))}catch{}Gs?Rh():ui.length!==4?_0():Kn?yi=v0():_o();function _0(n=""){Qn("code",`<div class="logo">${Zr}</div><h1>Uvalimpiadas</h1><p>Escribe el c\xF3digo que sale en la tele.</p><form><input id="code" maxlength="4" autocapitalize="characters" autocomplete="off" autocorrect="off" spellcheck="false" placeholder="ABCD" aria-label="C\xF3digo de la sala"><button class="btn">Entrar</button></form><p class="err">${n}</p><a class="btn gold tosolo" href="/solo">Jugar solo en este m\xF3vil</a>`),vi("form").onsubmit=t=>{t.preventDefault();let e=vi("#code").value.toUpperCase().replace(/[^A-Z]/g,"");e.length===4?location.search=e:vi(".err").textContent="El c\xF3digo tiene 4 letras."}}function Rh(){Qn("solo",`<header><div class="logo">${Zr}</div><div><h1>Uvalimpiadas</h1><p>Prueba los juegos t\xFA solo</p></div></header><div class="sg">${wb.map(([n,t,e,i])=>`<button data-a="prac" data-g="${n}"><i>${i}</i><span><b>${t}</b><small>${e}</small></span></button>`).join("")}</div><button class="solome" data-a="solome"><img src="${Oe(Kt.photo?.url||On(Bn(Kt.av)))}" alt=""><span>Cambiar mi mote o mi cara</span></button>`)}function v0(){return new Sh(ui,"",Ab)}function _o(n=!1){Ch=n,Gi="";let t=n?xo():null;t&&(Kt.name=t.name,Kt.av=t.av,Kt.photo=t.ph?"keep":null),Qn("join",`<header><div class="logo">${Zr}</div><div><h1>${n?"Cambia tu piloto":"Uvalimpiadas"}</h1><p>${n?"":Gs?"Elige c\xF3mo te van a ver":"Sala "+ui}</p></div></header>
    <form><label for="name">Tu mote</label><input id="name" maxlength="12" autocomplete="off" autocorrect="off" spellcheck="false" enterkeyhint="done" placeholder="Hasta 12 letras">
    <div class="who"><button type="button" class="self"><span class="ph"></span><b>Poner mi cara</b></button><p>o elige personaje</p><div class="chars">${Ro.map((s,r)=>`<button type="button" data-i="${r}" aria-label="${s.name}"><img src="${On(Bn(r))}" alt=""></button>`).join("")}</div></div>
    <input type="file" id="file" accept="image/*" capture="user" hidden><p class="err"></p><button class="btn go">${n?"Guardar":"\xA1A jugar!"}</button></form>`);let e=vi("#name");e.value=Kt.name;let i=()=>{Dn.querySelectorAll(".chars button").forEach((a,o)=>a.classList.toggle("on",!Kt.photo&&o===Kt.av));let s=vi(".self");s.classList.toggle("on",!!Kt.photo);let r=Kt.photo==="keep"?un(xo(),ui):Kt.photo?.url;vi(".ph").innerHTML=r?`<img src="${r}" alt="Tu foto">`:'<svg viewBox="0 0 48 48"><path d="M6 15h9l4-6h10l4 6h9v25H6z"/><circle cx="24" cy="26" r="8"/></svg>',s.lastChild.textContent=r?"Repetir foto":"Poner mi cara"};i(),vi(".chars").onclick=s=>{let r=s.target.closest("button");r&&(Kt.av=+r.dataset.i,Kt.photo=null,i())},vi(".self").onclick=()=>vi("#file").click(),vi("#file").onchange=async s=>{let r=s.target.files[0];if(s.target.value="",!!r)try{let a=await Tb(r);a&&(Kt.photo=a,i())}catch{vi(".err").textContent="No he podido leer esa foto. Prueba con otra."}},vi("form").onsubmit=s=>{if(s.preventDefault(),Kt.name=e.value.trim(),!Kt.name){vi(".err").textContent="Falta tu mote.",e.focus();return}if(e.blur(),fh(),Hi.set("name",Kt.name),Hi.set("av",Kt.av),Kt.photo?.url?Hi.set("photo",Kt.photo.url):Kt.photo||Hi.set("photo",null),vi(".go").disabled=!0,Gs)return Gi="",Rh();n?(yi.send({t:"look",name:Kt.name,av:Kt.av,noph:!Kt.photo}),Kt.photo?.blob&&Xu(),Ch=!1,Gi="",vo()):(Kt.sent=!0,yi?yi.send({t:"join",name:Kt.name,av:Kt.av}):yi=v0())}}function Tb(n){return new Promise((t,e)=>{let i=URL.createObjectURL(n),s=new Image;s.onerror=e,s.onload=()=>{let r=$e('<div class="crop"><h2>Encaja tu cara</h2><canvas width="640" height="640"></canvas><input type="range" min="1" max="4" step="0.01" value="1.5" aria-label="Zoom"><div><button class="btn alt" type="button">Cancelar</button><button class="btn" type="button">Usar foto</button></div></div>');document.body.append(r);let a=r.querySelector("canvas"),o=a.getContext("2d"),l=640/Math.min(s.width,s.height),c=r.querySelector("input"),h=s.width/2,u=s.height*.45,d=new Map,p=0,m=()=>{let v=l*c.value,y=320/v;h=Math.max(y,Math.min(s.width-y,h)),u=Math.max(y,Math.min(s.height-y,u)),o.fillStyle="#17402f",o.fillRect(0,0,640,640),o.drawImage(s,320-h*v,320-u*v,s.width*v,s.height*v)};m(),c.oninput=m,a.onpointerdown=v=>{a.setPointerCapture(v.pointerId),d.set(v.pointerId,[v.clientX,v.clientY]),p=0},a.onpointerup=a.onpointercancel=v=>{d.delete(v.pointerId),p=0},a.onpointermove=v=>{let y=d.get(v.pointerId);if(!y)return;let b=640/a.clientWidth/(l*c.value)/d.size;if(h-=(v.clientX-y[0])*b,u-=(v.clientY-y[1])*b,d.set(v.pointerId,[v.clientX,v.clientY]),d.size===2){let[S,M]=[...d.values()],_=Math.hypot(S[0]-M[0],S[1]-M[1]);p&&(c.value=c.value*_/p),p=_}m()};let x=v=>{r.remove(),URL.revokeObjectURL(i),t(v)},[f,g]=r.querySelectorAll("button");f.onclick=()=>x(null),g.onclick=()=>{let v=document.createElement("canvas");v.width=v.height=256,v.getContext("2d").drawImage(a,0,0,256,256),x(x0(v.toDataURL("image/jpeg",.82)))}},s.src=i})}function Xu(n=0){let t=Kt.photo?.blob;t&&fetch(`/api/r/${ui}/photo?id=${Ei}&k=${Kn.k}`,{method:"PUT",body:t}).then(e=>{if(!e.ok)throw 0;Kt.photo="keep"}).catch(()=>{n<3&&setTimeout(()=>Xu(n+1),1500)})}function Ab(n){let t=document.getElementById("off");if(n.t==="open")t.hidden=!0,Kn?yi.send({t:"join",id:Kn.id,k:Kn.k,back:!0}):Kt.sent&&yi.send({t:"join",name:Kt.name,av:Kt.av});else if(n.t==="down")n.n>1&&(t.hidden=!1),n.n===4&&!re&&Cb();else if(n.t==="you")Ei=n.id,Kn={id:n.id,k:n.k},Hi.set("p:"+ui,Kn),qu(),Kt.photo?.blob&&Xu(),vo(),Xe?.finMsg&&yi.send(Xe.finMsg),Xe?.lastCrash&&yi.send(Xe.lastCrash);else if(n.t==="nope")Kn=null,Ei=null,Hi.set("p:"+ui,null),_o();else if(n.t==="full"){p0("La sala est\xE1 llena."),Kt.sent=!1;let e=vi(".go");e&&(e.disabled=!1)}else n.t==="kicked"?(Kn=Ei=null,Kt.sent=!1,Hi.set("p:"+ui,null),m0(),Ih(),_o(),p0("Te han sacado de la sala. Puedes volver a entrar.")):n.t==="state"?(re=n,Xe&&re.phase!=="race"&&m0(),re.phase==="intro"&&Ei?setTimeout(()=>{re.phase==="intro"&&(re.intro.game==="geo"?Uu(re.intro.places):re.intro.game==="precio"?Bu(re.intro.places):re.intro.game==="kart"&&Hu(re.intro,ui))},60):re.phase!=="race"&&Gu(),Xe&&!!re.set.fps!=!!Xe.dbg&&Xe.debug(),vo()):n.t==="race"?(qr=n,Ei&&!Xe&&!Ch&&y0()):Xe&&Xe.msg(n)}async function Cb(){try{(await fetch(`/api/r/${ui}/ws`)).status===404&&(yi.dead=!0,Hi.set("p:"+ui,null),document.getElementById("off").hidden=!0,Gi="",_0("Esa sala no existe o ha caducado."))}catch{}}var p0=n=>{let t=$e(`<div class="snack">${Oe(n)}</div>`);document.body.append(t),setTimeout(()=>t.remove(),3500)};function m0(){Xe?.destroy(),Xe=null,qr=null,Gi=""}function Ih(){Un.cur?.stop(),Un.cur=null,Wr=!1}function y0(){Ih(),Gi="race",Dn.className="racing",Dn.innerHTML="";let n={vuelo:ao,geo:lo,precio:mo}[qr.game]||go;Xe=new n(document.body,{race:qr,players:re.players,me:Ei,now:()=>yi.now(),send:t=>yi.send(t),code:ui,debug:re.set.fps}),Xe.ping=()=>yi.rtt,Xe.spect&&qr.game==="kart"&&Xe.root.append($e('<div class="late">Entras en la pr\xF3xima prueba</div>'))}function vo(){let n=xo();if(!re||Ch||!n||n&&re.phase==="race"&&(!Xe&&qr&&y0(),Xe))return;if(re.mid){Ih(),Qn("mid",`<div class="logo">${Zr}</div><h1>\xA1A por las uvas!</h1><p>Deja el m\xF3vil y mira la tele.</p>`);return}if(re.phase==="intro")return Ih(),Pb(n);if(Wr)return;let t=[...re.players].filter(a=>!a.bot).sort((a,o)=>o.pts-a.pts),e=t.findIndex(a=>a.id===Ei)+1,i=`<div class="me">${Eb(n)}<div><b>${Oe(n.name)}</b>${n.team>=0?`<span class="tm" style="background:${Io[n.team].c}">${Io[n.team].name}</span>`:""}</div></div>`,s='<div class="pr"><p>Practica mientras tanto</p><button class="btn gold" data-a="prac" data-g="kart">Karts</button><button class="btn gold" data-a="prac" data-g="vuelo">Vuelo</button><button class="btn gold" data-a="prac" data-g="geo">Lugares</button><button class="btn gold" data-a="prac" data-g="precio">Precios</button></div>',r=(a,o)=>n.cap?`<button class="btn cap" data-c="${a}">${o}</button><small>Tienes el mando de la sala</small>`:"";if(re.phase==="lobby")Qn("wait",`${i}<h1>Ya est\xE1s dentro</h1><p>${re.players.filter(a=>!a.bot&&a.on).length} en la sala. La prueba empieza desde la tele.</p>${s}<button class="link" data-a="edit">Cambiar mote o cara</button>${r("race","Empezar")}`);else if(re.phase==="results"){let a=re.results.rows.find(c=>c.id===Ei),o=re.results.awards.find(c=>c.id===Ei),l=re.results.rows.filter(c=>!re.players.find(h=>h.id===c.id)?.bot).findIndex(c=>c.id===Ei)+1;Qn("res",a?`${i}<div class="num">${l}<sup>\xBA</sup></div><p>${a.txt?a.txt+(a.tries?.length?`<br>Intentos: ${a.tries.join(", ")}`:a.dist?`<br><small>${a.dl}: ${a.dist.join(", ")}</small>`:""):a.ms?Po(a.ms):"Sin terminar: "+a.pct+" %"}</p><div class="gain">+${a.gain} puntos</div>${o?`<div class="aw"><small>Premio especial</small><b>${Oe(o.title)}</b><span>${Oe(o.why)}</span></div>`:""}${r("next","Ver el ranking")}`:`${i}<h1>Entras en la pr\xF3xima</h1><p>Empiezas con los puntos de quien va \xFAltimo.</p>${r("next","Ver el ranking")}`)}else if(re.phase==="podium")Qn("res",`${i}<div class="num">${e}<sup>\xBA</sup></div><h1>${e===1?"\xA1Campeonato para ti!":e<=3?"\xA1Al podio!":"La pr\xF3xima es tuya"}</h1><p>${n.pts} puntos</p>`);else{let a=t[e-2];Qn("res",`${i}<div class="num">${e}<sup>\xBA</sup></div><h1>${n.pts} puntos</h1><p>${a?`A ${a.pts-n.pts} de ${Oe(a.name)}`:"Vas en cabeza"}</p>${s}<button class="link" data-a="edit">Cambiar mote o cara</button>${r("race","Siguiente prueba")}${n.cap?'<button class="btn cap" data-c="final">Gran final, puntos dobles</button>':""}`)}}var Rb={vuelo:[['<svg viewBox="0 0 60 40"><circle cx="30" cy="20" r="8" fill="#fff" stroke="none"/><circle cx="30" cy="20" r="16"/></svg>',"<b>Toca la pantalla</b> para subir. Si no tocas, caes."],['<svg viewBox="0 0 60 40"><path d="M24 2v9M36 2v9M24 38v-9M36 38v-9M16 11h28M16 29h28"/></svg>',"<b>Un punto por obst\xE1culo.</b> Si rozas una botella o las nubes, se acaba el vuelo."],['<span style="font:400 30px var(--disp);color:var(--uva)">3</span>',"<b>Tres intentos.</b> Solo cuenta el mejor."]],geo:[['<svg viewBox="0 0 60 40"><path d="M14 20h32M20 13l-7 7 7 7M40 13l7 7-7 7"/></svg>',"<b>Arrastra la foto</b> para mirar alrededor y busca pistas: carteles, coches, monta\xF1as."],['<svg viewBox="0 0 60 40"><path d="M30 37C20 25 17 20 17 14a13 13 0 0 1 26 0c0 6-3 11-13 23z"/><circle cx="30" cy="14" r="4"/></svg>',"<b>Toca el mapa</b> donde creas que est\xE1. Puedes corregir hasta confirmar."],['<span style="font:400 30px var(--disp);color:var(--uva)">5</span>',"<b>Cinco sitios, 45 segundos</b> cada uno. Cuanto m\xE1s cerca, mejor."]],precio:[['<svg viewBox="0 0 60 40"><rect x="13" y="3" width="34" height="34" rx="6"/><path d="M22 13h.1M30 13h.1M38 13h.1M22 22h.1M30 22h.1M38 22h.1M30 30h.1"/></svg>',"<b>Di cu\xE1nto cuesta</b> lo que sale en pantalla: un objeto, un piso, una boda\u2026"],['<svg viewBox="0 0 60 40"><path d="M6 32h48M30 6v26M12 24l7-7 6 5"/><path d="M36 12l6 6M42 12l-6 6"/></svg>',"<b>Ac\xE9rcate sin pasarte.</b> Si te pasas, vale la mitad."],['<span style="font:400 30px var(--disp);color:var(--uva)">5</span>',"<b>Cinco precios, 35 segundos</b> cada uno. El \xFAltimo siempre es gordo."]]},Ib={vuelo:"Vuelo entre botellas",geo:"\xBFD\xF3nde estamos?",precio:"\xBFCu\xE1nto cuesta?"};function Pb(n){let t=Rb[re.intro.game],e=t?{name:Ib[re.intro.game]}:eo.find(s=>s.id===re.intro.circuit),i=re.round+"i";if(Gi!=="intro"+i&&Qn("intro"+i,`<p class="rd">${re.dbl?"Gran final, puntos dobles":"Prueba "+re.round}</p><h1>${e.name}${re.intro.mirror?" al rev\xE9s":""}</h1>
    <ul>${t?t.map(([s,r])=>`<li><span class="k">${s}</span><span>${r}</span></li>`).join(""):'<li><span class="k"><svg viewBox="0 0 60 40"><circle cx="30" cy="21" r="16"/><circle cx="30" cy="12" r="8" fill="#fff" stroke="none"/></svg></span><span><b>Joystick:</b> arriba corres, a los lados giras y abajo frenas y das marcha atr\xE1s.</span></li><li><span class="k"><svg viewBox="0 0 60 40"><path d="M8 34C10 14 26 8 50 8M40 2l12 6-8 10"/></svg></span><span><b>Corriendo y girando, mant\xE9n el freno</b> para derrapar. Al soltarlo, miniturbo.</span></li><li><span class="k"><svg viewBox="0 0 60 40"><circle cx="30" cy="11" r="9" fill="currentColor"/><circle cx="30" cy="31" r="6"/></svg></span><span><b>Botones de la izquierda:</b> el de arriba usa el objeto y el de abajo frena.</span></li><li><span class="k go">\xA1YA!</span><span><b>Empuja justo al salir</b> para la salida turbo. En los saltos, pulsa el freno para hacer un truco.</span></li>'}</ul>${n.cap?'<button class="btn cap" data-c="skip">Empezar ya</button>':""}<p class="tv">Se juega con el m\xF3vil en vertical.</p>`)){Dn.className="intro";try{navigator.vibrate?.(80)}catch{}Wt("got")}}Dn.addEventListener("click",n=>{let t=n.target.closest("button");if(t){if(t.dataset.c)yi.send({t:"cmd",c:t.dataset.c}),t.disabled=!0;else if(t.dataset.a==="edit")_o(!0);else if(t.dataset.a==="solome")_o();else if(t.dataset.a==="prac"){if(fh(),Wr=!0,Dn.innerHTML="",Gi="",Wu="",t.dataset.g!=="kart"){let s=xo(),r=()=>{Un.cur=({geo:Du,precio:Ou}[t.dataset.g]||Ym)(document.body,{name:s.name,av:s.av,photo:f0(s)},{onExit:a=>{if(a&&Wr)return r();Wr=!1,Un.cur=null,Gi="",Gs?Rh():vo()}})};r();return}let e=eo[Math.random()*3|0],i=xo();Un.cur=Un(document.body,{name:i.name,av:i.av,photo:f0(i)},{circuit:e.id,laps:2,onExit:()=>{Wr=!1,Un.cur=null,Gi="",Gs?Rh():vo()}})}}});window.UVA={get view(){return Xe},get S(){return re},get net(){return yi}};
