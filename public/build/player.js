var An=n=>{if(n<=0)return 0;let t=24/.6;return n<t?33*n+.3*n*n:33*t+.3*t*t+57*(n-t)},Zm=n=>()=>{n|=0,n=n+1831565813|0;let t=Math.imul(n^n>>>15,1|n);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296},Ds=new Map;function Ns(n){if(Ds.has(n))return Ds.get(n);let t=Zm(n),e=[],i=62,s=46;for(let a=0;a<160;a++){let o=Math.max(19.6,30.5-a*.45),l=a>11&&a%5===2&&!e[a-1].twin,c=!l&&a>6&&t()<Math.min(.55,.2+a*.012)?{a:4+t()*Math.min(6,2+a*.12),w:1.6+t()*1.1,p:t()*6}:null,h=(c?c.a:0)+7+o/2,d=l?8:Math.min(32,17+a*1.2),u=(t()<.5?-1:1)*d*(l?t():.35+t()*.65),p=s+u;(p<h||p>91-h)&&(p=s-u),p=Math.max(h,Math.min(91-h,p)),a&&(i+=l?25:45+Math.min(11,a*.3)),e.push({i:a,x:i,c:p,gap:c?o+1.5:o,mv:c,twin:l}),s=p}let r={g:e};return Ds.set(n,r),Ds.size>6&&Ds.delete(Ds.keys().next().value),r}var Or=(n,t)=>n.mv?n.c+Math.sin(t*n.mv.w+n.mv.p)*n.mv.a:n.c,ph={NECK:2.9,BODY:6.2,NL:15},mh=()=>({a:1,y:46,v:0,t:0,fly:!1,dead:!1,g:0,scores:[],far:0,st:{flaps:0}});function no(n,t,e,i=()=>{}){if(n.dead){n.v+=262*t,n.y+=n.v*t;return}if(!n.fly)return;n.t+=t,n.v=Math.min(105,n.v+262*t),n.y+=n.v*t;let s=An(n.t),{NECK:r,BODY:a,NL:o}=ph;for(n.y<3.3&&(n.y=3.3,n.v=Math.max(0,n.v));e.g[n.g].x+r<s;)n.g++,i("gate");let l=n.y>91-3.3;for(let c=Math.max(0,n.g-1);c<=n.g+1;c++){let h=e.g[c],d=Math.abs(h.x-s);if(d>a+3.3)continue;let u=Math.abs(n.y-Or(h,n.t))-h.gap/2;(u+3.3>0&&d<r+3.3*.72||u+3.3>o&&d<a+3.3*.72)&&(l=!0)}l&&oo(n,i)}function oo(n,t=()=>{}){n.dead||!n.fly||(n.dead=!0,n.fly=!1,n.v=-62,n.scores.push(n.g),n.far=Math.max(n.far,An(n.t)),t("crash"))}function so(n,t=()=>{}){n.dead||(n.fly=!0,n.v=-73,n.st.flaps++,t("flap"))}function gh(n){return n.a>=3?!1:(n.a++,n.y=46,n.v=0,n.t=0,n.g=0,n.dead=!1,n.fly=!1,!0)}var sn=(n,t,e)=>(n=+n,Number.isFinite(n)?Math.max(t,Math.min(e,n)):0),Ud=n=>n.length?Math.max(...n):0,ro=class{constructor({ids:t,bots:e=[],seed:i,startAt:s,now:r,emit:a}){Object.assign(this,{seed:i,startAt:s,now:r,emit:a,bots:new Set(e)}),this.traps=new Map,this.k=new Map(t.map(o=>[o,{id:o,y:46,v:0,a:1,t0:0,t:0,g:0,scores:[],far:0,st:null,end:!1,fin:0}]))}time(){return(this.now()-this.startAt)/1e3}pos(t,e){let i=this.k.get(t);if(!i||i.end||!Array.isArray(e))return;let s=sn(e[2],1,3)|0;s<=i.scores.length||(i.y=sn(e[0],-20,140),i.v=sn(e[1],-200,200),i.a=s,i.t0=sn(e[3],0,2e5)|0,i.g=sn(e[4],0,159)|0,i.t=sn(e[5],this.now()-1e3,this.now()+50))}handle(t,e){let i=this.k.get(t);if(i){if(e.t==="p")this.pos(t,e.k);else if(e.t==="crash"&&!i.end){let s=sn(e.a,1,3)|0;for(;i.scores.length<s-1;)i.scores.push(0);if(i.scores.length>=s)return;let r=sn(e.g,0,159)|0,a=sn(e.d,0,An(this.time()+1));i.scores.push(a<Ns(this.seed).g[Math.max(0,r-1)].x-2?0:r),i.far=Math.max(i.far,a),i.st=e.st||null,i.t0=0,i.end=s>=3,this.emit({t:"fx",f:"crash",id:t,a:s,d:Math.round(a),y:sn(e.y,0,100),end:i.end})}}}order(){let t=e=>Math.max(Ud(e.scores),e.end?0:e.g);return[...this.k.values()].sort((e,i)=>t(i)-t(e)||i.far-e.far||i.scores.reduce((s,r)=>s+r,0)-e.scores.reduce((s,r)=>s+r,0))}snap(){return{t:"s",T:this.now(),k:[...this.k.values()].map(t=>[t.id,+t.y.toFixed(1),Math.round(t.v),t.end?0:t.a,t.t0,t.t])}}over(t,e){let i=this.time(),s=this.k.size>this.bots.size,r=[...this.k.values()].filter(a=>!a.end&&(!s||!this.bots.has(a.id))&&(this.bots.has(a.id)||e(a.id)));return i>120+1.5?!0:r.length?(this.doneAt=0,!1):(this.doneAt||=t+2600,t>this.doneAt)}result(){let t=(i,s)=>+(i.st&&i.st[s])||0,e=i=>i.scores.filter(s=>!s).length;return{rows:this.order().map(i=>{let s=Math.max(Ud(i.scores),i.end?0:i.g);return{id:i.id,ok:i.scores.length>0||i.g>0,n:s,txt:`${s} ${s===1?"obst\xE1culo":"obst\xE1culos"}`,tries:i.scores}}),last:"Despeg\xF3 tres veces, que ya es algo",pool:[["Colibr\xED","# aleteos",i=>t(i,"flaps"),30],["De menos a m\xE1s","Mejor\xF3 # obst\xE1culos del primer intento al \xFAltimo",i=>i.scores.length===3?i.scores[2]-i.scores[0]:0,3],["Se vino abajo","Hizo # menos en el \xFAltimo que en el primero",i=>i.scores.length===3?i.scores[0]-i.scores[2]:0,3],["Cero patatero","Despegues sin pasar ni una botella: #",e,1],["Reloj suizo","# obst\xE1culos sumando los tres intentos",i=>i.scores.reduce((s,r)=>s+r,0),10]]}}},ao=class{constructor(t,e,{now:i,startAt:s,send:r}){this.C=Ns(t),this.now=i,this.startAt=s,this.send=r,this.b=e.map(({id:a},o)=>({id:a,k:mh(),t0:0,wait:.2+Math.random()*1.2,err:0,et:0,cd:0,skill:(o*.618+Math.random()*.35)%1}))}fx(){}step(t){let e=(this.now()-this.startAt)/1e3;if(!(e<0))for(let i of this.b){let s=i.k;if(s.end)continue;if(e>120&&s.fly&&oo(s,()=>this.crash(i)),s.dead||!s.fly){if(s.dead&&no(s,t,this.C),(i.wait-=t)>0||e>120)continue;if(s.dead&&!gh(s)){s.end=!0;continue}so(s),i.t0=Math.round(e*1e3)}if(no(s,t,this.C,l=>{l==="crash"&&this.crash(i)}),!s.fly)continue;(i.et-=t)<0&&(i.et=.35+Math.random()*.6,i.err=(Math.random()-.5)*(5.5+s.g*.42)*(2.1-1.35*i.skill));let r=this.C.g[s.g],a=An(s.t),o=Or(r,s.t+.08)+4.6+i.err;i.cd-=t,s.y>o&&s.v>-14&&i.cd<=0&&(r.x-a<40||s.y>52)&&(so(s),i.cd=.1)}}crash(t){t.wait=1.5+Math.random(),this.send(t.id,{t:"crash",a:t.k.a,g:t.k.scores.at(-1),d:Math.round(An(t.k.t)*10)/10,y:Math.round(t.k.y),st:t.k.st})}pack(){let t=Math.round(this.now());return this.b.filter(e=>!e.k.end&&!e.k.dead).map(({id:e,k:i,t0:s})=>[e,+i.y.toFixed(1),Math.round(i.v),i.a,i.fly?Math.max(1,s):0,i.g,t])}};var zr=(n,t,e=7,i=2)=>`<circle cx="${n}" cy="${t}" r="${e}" fill="#fff"/><circle cx="${n+i}" cy="${t+1}" r="${e*.55}" fill="#1b1512"/>`,rn=(n=50,t=13,e,i)=>zr(50-t,n,e,i)+zr(50+t,n,e,i),Br=(n=66,t=12,e="#1b1512")=>`<path d="M${50-t} ${n}q${t} ${t*1.1} ${t*2} 0" fill="none" stroke="${e}" stroke-width="4" stroke-linecap="round"/>`,lo=(n=63,t=13)=>`<path d="M${50-t} ${n}h${t*2}q-2 ${t*1.2} -${t} ${t*1.2}t-${t} -${t*1.2}z" fill="#5a1420"/><path d="M${50-t+2} ${n}h${t*2-4}v4h-${t*2-4}z" fill="#fff"/>`,Fd=(n=62,t="#ff6b5e")=>`<circle cx="26" cy="${n}" r="5" fill="${t}" opacity=".5"/><circle cx="74" cy="${n}" r="5" fill="${t}" opacity=".5"/>`,ho=[{name:"Uva",bg:"#2f6b3c",art:`<path d="M50 22q-2-10 6-16" stroke="#7a4a22" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M52 18q14-14 28-4q-12 12-28 4z" fill="#6fae3a"/><circle cx="50" cy="56" r="35" fill="#c4e05a"/><ellipse cx="36" cy="37" rx="9" ry="5" fill="#eef9b0" transform="rotate(-32 36 37)"/>${rn(54)}${lo(66)}`},{name:"Gamba",bg:"#0f6c7a",art:`<path d="M36 26Q22 2 8 12M62 26Q78 0 92 14" stroke="#d8452e" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M50 18c26 0 34 20 32 42S64 92 44 90c10-6 10-10 6-14C28 76 18 62 18 48S30 18 50 18z" fill="#ff7a59"/><path d="M80 48q-10 6-24 4M80 62q-10 4-22 0M74 76q-8 0-16-6" stroke="#d8452e" stroke-width="4" fill="none" stroke-linecap="round"/>${zr(34,42,8,-2)}${zr(54,38,8,-2)}<path d="M28 58q10 8 20 0" stroke="#5a1420" stroke-width="4" fill="none" stroke-linecap="round"/>`},{name:"Corcho",bg:"#7b2436",art:`<path d="M24 34q0-20 26-20t26 20l-8 12H32z" fill="#e2b47c"/><path d="M32 46h36l6 40q-24 10-48 0z" fill="#d19a5b"/><path d="M30 44h40" stroke="#a9743a" stroke-width="4"/><g fill="#a9743a"><circle cx="40" cy="26" r="2.5"/><circle cx="60" cy="24" r="2"/><circle cx="34" cy="78" r="2.5"/><circle cx="66" cy="74" r="2.5"/></g>${rn(56,11,7,0)}${Br(70,9)}`},{name:"Polvor\xF3n",bg:"#a63d6f",art:`<path d="M10 44l14 6-14 14zM90 44l-14 6 14 14z" fill="#fff3d6"/><rect x="18" y="26" width="64" height="56" rx="26" fill="#f7dfb0"/><path d="M24 38q26-16 52 0" stroke="#fff8e6" stroke-width="7" fill="none" stroke-linecap="round"/><g fill="#c98d4b"><circle cx="34" cy="74" r="2"/><circle cx="66" cy="72" r="2.4"/><circle cx="52" cy="78" r="2"/></g>${rn(52,12)}${Fd(62)}${Br(63,8)}`},{name:"Aceituna",bg:"#c94f2c",art:`<ellipse cx="50" cy="54" rx="31" ry="37" fill="#7d9a34"/><ellipse cx="50" cy="20" rx="10" ry="7" fill="#e2422f"/><ellipse cx="36" cy="34" rx="7" ry="4" fill="#b8cf70" transform="rotate(-35 36 34)"/>${rn(50,12)}<path d="M31 40l12 4M69 40l-12 4" stroke="#35430f" stroke-width="4" stroke-linecap="round"/>${Br(68,9)}`},{name:"Turr\xF3n",bg:"#e0a92e",art:`<rect x="17" y="20" width="66" height="66" rx="9" fill="#8a4a24"/><rect x="17" y="20" width="66" height="14" rx="7" fill="#fff0d0"/><g fill="#f1cf94"><ellipse cx="29" cy="74" rx="6" ry="4"/><ellipse cx="73" cy="78" rx="6" ry="4" transform="rotate(-30 73 78)"/><ellipse cx="72" cy="42" rx="5" ry="3"/></g>${rn(53,13)}${lo(66,11)}`},{name:"Rosc\xF3n",bg:"#3d4fa3",art:`<circle cx="50" cy="52" r="36" fill="#dd9a4c"/><path d="M20 38a36 36 0 0 1 60 0l-8 4a26 26 0 0 0-44 0z" fill="#fff4dc"/><g><circle cx="30" cy="28" r="5" fill="#e2422f"/><circle cx="50" cy="20" r="5" fill="#5fae48"/><circle cx="70" cy="28" r="5" fill="#f28a1e"/></g>${rn(54,13)}<circle cx="50" cy="72" r="7" fill="#5a1420"/>`},{name:"Burbuja",bg:"#174f73",art:`<circle cx="50" cy="52" r="36" fill="#9fdcee"/><path d="M24 44a28 28 0 0 1 18-20" stroke="#fff" stroke-width="7" fill="none" stroke-linecap="round"/><circle cx="83" cy="20" r="7" fill="#9fdcee"/><circle cx="93" cy="36" r="4" fill="#9fdcee"/>${rn(52,13,8)}${Br(68,8)}${Fd(66,"#ff9ec0")}`},{name:"Croqueta",bg:"#2d7d6b",art:`<rect x="22" y="14" width="56" height="76" rx="28" fill="#c97a26"/><g fill="#eaa94c"><circle cx="34" cy="30" r="3"/><circle cx="52" cy="22" r="3"/><circle cx="68" cy="34" r="3"/><circle cx="30" cy="66" r="3"/><circle cx="70" cy="70" r="3"/><circle cx="50" cy="82" r="3"/><circle cx="60" cy="40" r="2"/></g>${rn(48,11)}${lo(62,10)}`},{name:"Carb\xF3n",bg:"#d9d2c3",art:`<path d="M28 22l26-10 26 18 8 32-18 24-36 4-22-22 2-28z" fill="#2c2a33"/><path d="M28 22l14 14 38-6M42 36l-8 20" stroke="#4d4a58" stroke-width="4" fill="none"/>${rn(54,13,8)}<path d="M38 74q12-9 24 0" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round"/>`},{name:"Mandarina",bg:"#5b3a8c",art:`<circle cx="50" cy="56" r="34" fill="#ff9326"/><path d="M50 24q-10-16-26-10q6 14 26 10z" fill="#4c9a3c"/><g fill="#d96f0c"><circle cx="28" cy="70" r="2"/><circle cx="72" cy="72" r="2"/><circle cx="64" cy="34" r="2"/></g>${zr(37,52)}<path d="M57 53q7-7 14 0" stroke="#1b1512" stroke-width="4" fill="none" stroke-linecap="round"/>${Br(66,12)}`},{name:"Campana",bg:"#1f7f8e",art:`<circle cx="50" cy="84" r="8" fill="#b57a10"/><path d="M50 12c22 0 26 20 27 38l10 24q-37 12-74 0l10-24c1-18 5-38 27-38z" fill="#f4c23c"/><path d="M34 26q-6 8-6 20" stroke="#fff0b8" stroke-width="6" fill="none" stroke-linecap="round"/>${rn(48,12)}${lo(60,10)}`}],Wn=n=>`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" width="256" height="256"><circle cx="50" cy="50" r="50" fill="${ho[n].bg}"/><g transform="translate(9 9) scale(.82)">${ho[n].art}</g></svg>`,Xn=n=>"data:image/svg+xml;charset=utf-8,"+encodeURIComponent(n),Od=["#e4412f","#f2b632","#3fa7d6","#7fc241","#f277a8","#ff8330","#8f6be0","#20b39a","#f5efe0","#c23b78","#4c66d9","#a3642f"],uo=[{name:"Rojos",c:"#e4412f"},{name:"Dorados",c:"#f2b632"},{name:"Azules",c:"#3fa7d6"},{name:"Verdes",c:"#7fc241"}],ci=n=>n.team>=0?uo[n.team].c:Od[n.n%Od.length],Rn=(n,t)=>`<path d="${n}" fill="${t}" stroke="#fff" stroke-width="4" stroke-linejoin="round" paint-order="stroke"/>`,Jm={cava:`${Rn("M32 5l22 22v13L32 19 10 40V27z","#ffd23f")}${Rn("M32 25l22 22v13L32 39 10 60V47z","#ff7a2f")}`,uva:'<circle cx="32" cy="34" r="23" fill="none" stroke="#fff" stroke-width="9"/><circle cx="32" cy="34" r="23" fill="none" stroke="#1b1512" stroke-width="4"/><path d="M32 2v16M32 50v14M0 34h16M48 34h16" stroke="#fff" stroke-width="9"/><path d="M32 4v13M32 51v11M2 34h13M49 34h13" stroke="#1b1512" stroke-width="4"/><circle cx="32" cy="35" r="12.5" fill="#b6dc3c"/><ellipse cx="27.5" cy="30" rx="4" ry="2.4" fill="#f3fbc4" transform="rotate(-35 27.500 30)"/><path d="M32 23q0-6 6-7" stroke="#6a3f1c" stroke-width="3.5" fill="none" stroke-linecap="round"/>',turron:`${Rn("M8 47q-6-9 5-11 2-9 12-6 7-7 15-1 11-3 12 7 11 3 5 12-3 8-12 6-7 7-15 2-9 5-13-2-7 1-9-7z","#8a4a24")}<path d="M16 26l17-9 16 8-17 9z" fill="#fff0d0"/><path d="M16 26l16 8v13l-16-8z" fill="#c9884c"/><path d="M32 34l17-9v13l-17 9z" fill="#a9693d"/><g fill="#fff0d0"><circle cx="22" cy="35" r="2.4"/><circle cx="28" cy="41" r="2"/><circle cx="41" cy="36" r="2.4"/></g><path d="M9 14l5 6M32 5v7M55 14l-5 6" stroke="#fff" stroke-width="4.5" stroke-linecap="round"/>`,confeti:`${Rn("M3 33q13-18 29-18t29 18q-13 18-29 18T3 33z","#fff")}<circle cx="32" cy="33" r="12" fill="#2b2a33"/><circle cx="36" cy="29" r="3.5" fill="#fff"/><path d="M9 58L55 8" stroke="#fff" stroke-width="13" stroke-linecap="round"/><path d="M9 58L55 8" stroke="#e4412f" stroke-width="7" stroke-linecap="round"/><g><rect x="8" y="9" width="8" height="8" fill="#ffd23f" transform="rotate(20 12 13)"/><rect x="50" y="48" width="8" height="8" fill="#5ec8ff" transform="rotate(35 54 52)"/><circle cx="26" cy="7" r="4" fill="#ff8ac0"/><circle cx="38" cy="58" r="4" fill="#8fe04a"/></g>`,burbuja:`${Rn("M32 4l23 8v18q0 20-23 31Q9 50 9 30V12z","#38b6ff")}<path d="M32 10l17 6v14q0 15-17 24z" fill="#1d8fe0"/><path d="M17 19v10q0 7 5 13" stroke="#d9f5ff" stroke-width="5" fill="none" stroke-linecap="round"/>`,campana:`${Rn("M5 55q0-7 7-7h30q9 0 9-9V24q0-7 6-7t6 7q0 7-1 12-3 21-20 21H8q-3 0-3-2z","#f4c26a")}<circle cx="25" cy="32" r="20" fill="#e4572f" stroke="#fff" stroke-width="4"/><path d="M25 33q0-5 5-4 6 2 3 9-5 7-13 3-9-7-3-17 8-9 18-3" fill="none" stroke="#ffd9a8" stroke-width="4" stroke-linecap="round"/><path d="M54 19l-3-11M60 19l3-11" stroke="#fff" stroke-width="5" stroke-linecap="round"/><path d="M54 19l-3-11M60 19l3-11" stroke="#c98d3a" stroke-width="2.5" stroke-linecap="round"/><circle cx="57" cy="25" r="2.4" fill="#1b1512"/>`,cohete:`<g transform="rotate(45 32 32)">${Rn("M25 48q7 22 14 0z","#ffd23f")}${Rn("M20 32L8 47v8l14-6zM44 32l12 15v8l-14-6z","#c92f20")}${Rn("M32-3q15 12 13 33 0 12-4 20H23q-4-8-4-20Q17 9 32-3z","#ff5140")}<path d="M32-3q9 7 12 18H20q3-11 12-18z" fill="#fff"/><circle cx="32" cy="27" r="7" fill="#7fd0ff" stroke="#fff" stroke-width="3"/></g>`},Bd=n=>`<svg xmlns="http://www.w3.org/2000/svg" viewBox="-3 -3 70 70">${Jm[n]||""}</svg>`,fo=(()=>{let n="",t=0;return[3,4,3,2].forEach((e,i)=>{for(let s=0;s<e;s++){let r=50+(s-(e-1)/2)*19.5,a=36+i*16.3;n+=`<g class="g" style="--i:${t++}"><circle cx="${r}" cy="${a}" r="10.6" fill="#c4e05a"/><ellipse cx="${r-3.6}" cy="${a-4}" rx="3.4" ry="1.9" fill="#f3fbc4" transform="rotate(-35 ${r-3.6} ${a-4})"/></g>`}}),`<svg xmlns="http://www.w3.org/2000/svg" viewBox="8 0 86 98"><path d="M50 30Q48 14 58 6" stroke="#a9743a" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M54 20q18-20 36-6q-14 18-36 6z" fill="#6fae3a"/>${n}</svg>`})(),Cn=(n,t)=>n.ph&&n.ph!==!0&&t?`/api/r/${t}/photo?id=${n.id}&v=${n.ph}`:n.photo||Xn(Wn(n.av||0)),co=new Map;function Us(n){return co.has(n)||co.set(n,new Promise((t,e)=>{let i=new Image;i.onload=()=>t(i),i.onerror=()=>{co.delete(n),e()},i.src=n})),co.get(n)}var hi=n=>{let t=document.createElement("template");return t.innerHTML=n.trim(),t.content.firstElementChild},ii=n=>String(n).replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t]),po=n=>{let t=Math.floor(n/6e4),e=n%6e4/1e3;return(t?t+":"+e.toFixed(2).padStart(5,"0"):e.toFixed(2)).replace(".",",")};var Cf=0,su=1,If=2;var Ra=1,Bl=2,gr=3,es=0,Qe=1,Oe=2,Es=0,xr=1,Ca=2,ru=3,au=4,Pf=5;var Ts=100,Lf=101,Df=102,Nf=103,Uf=104,Ff=200,Of=201,Bf=202,zf=203,ou=204,lu=205,kf=206,Hf=207,Gf=208,Vf=209,Wf=210,Xf=211,qf=212,$f=213,Yf=214,jo=0,Qo=1,tl=2,er=3,el=4,il=5,nl=6,sl=7,zl=0,Zf=1,Jf=2,gn=0,cu=1,hu=2,uu=3,du=4,fu=5,pu=6,mu=7;var gu=300,kn=301,is=302,Ia=303,Pa=304,Xi=1e3,ln=1001,rl=1002,Le=1003,kl=1004;var xu=1005;var di=1006,Kf=1007;var As=1008;var yi=1009,_u=1010,vu=1011,_r=1012,Hl=1013,Ki=1014,mi=1015,ji=1016,Gl=1017,Vl=1018,Rs=1020,yu=35902,bu=35899,Mu=1021,Su=1022,Qi=1023,hn=1026,xn=1027,Wl=1028,Xl=1029,ns=1030,ql=1031;var $l=1033,La=33776,Da=33777,Na=33778,Ua=33779,Yl=35840,Zl=35841,Jl=35842,Kl=35843,jl=36196,Ql=37492,tc=37496,ec=37488,ic=37489,Fa=37490,nc=37491,sc=37808,rc=37809,ac=37810,oc=37811,lc=37812,cc=37813,hc=37814,uc=37815,dc=37816,fc=37817,pc=37818,mc=37819,gc=37820,xc=37821,_c=36492,vc=36494,yc=36495,bc=36283,Mc=36284,Oa=36285,Sc=36286;var Qr=2300,al=2301,Jo=2302,qh=2303,$h=2400,Yh=2401,Zh=2402;var jf=3200;var Ba=0,Qf=1,tn="",He="srgb",ta="srgb-linear",ea="linear",me="srgb";var Ko=7680;var tp=519,ep=512,ip=513,np=514,wu=515,sp=516,rp=517,Eu=518,Tu=519,Au=35044,za=35048;var Ru="300 es",Di=2e3,ir=2001;function Km(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}var jm={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(jm.Float16Array=Float16Array);function Qm(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function ia(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function ap(){let n=ia("canvas");return n.style.display="block",n}var zd={},nr=null;function na(...n){let t="THREE."+n.shift();nr?nr("log",t,...n):console.log(t,...n)}function op(n){let t=n[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=n[1];e&&e.isStackTrace?n[0]+=" "+e.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Ht(...n){n=op(n);let t="THREE."+n.shift();if(nr)nr("warn",t,...n);else{let e=n[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...n)}}function kt(...n){n=op(n);let t="THREE."+n.shift();if(nr)nr("error",t,...n);else{let e=n[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...n)}}function cn(...n){let t=n.join(" ");t in zd||(zd[t]=!0,Ht(...n))}function lp(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var cp={[jo]:jo,[tl]:nl,[el]:el,[er]:il,[Qo]:Qo,[nl]:tl,[sl]:sl,[il]:er},un=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},ni=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var xh=Math.PI/180,ol=180/Math.PI;function ss(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(ni[n&255]+ni[n>>8&255]+ni[n>>16&255]+ni[n>>24&255]+"-"+ni[t&255]+ni[t>>8&255]+"-"+ni[t>>16&15|64]+ni[t>>24&255]+"-"+ni[e&63|128]+ni[e>>8&255]+"-"+ni[e>>16&255]+ni[e>>24&255]+ni[i&255]+ni[i>>8&255]+ni[i>>16&255]+ni[i>>24&255]).toLowerCase()}function jt(n,t,e){return Math.max(t,Math.min(e,n))}function t0(n,t){return(n%t+t)%t}function _h(n,t,e){return(1-e)*n+e*t}function wc(n){return Math.pow(2,Math.floor(Math.log2(n)))}function Ec(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function hp(n,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return n;let e=Ec(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/e,-1)}function up(n,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return n;let e=Ec(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*e)}var Nu=class Nu{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=jt(this.x,t.x,e.x),this.y=jt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=jt(this.x,t,e),this.y=jt(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(jt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(jt(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*i-a*s+t.x,this.y=r*s+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Nu.prototype.isVector2=!0;var st=Nu,Ei=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,a,o){let l=i[s+0],c=i[s+1],h=i[s+2],d=i[s+3],u=r[a+0],p=r[a+1],m=r[a+2],x=r[a+3];if(d!==x||l!==u||c!==p||h!==m){let f=l*u+c*p+h*m+d*x;f<0&&(u=-u,p=-p,m=-m,x=-x,f=-f);let g=1-o;if(f<.9995){let v=Math.acos(f),y=Math.sin(v);g=Math.sin(g*v)/y,o=Math.sin(o*v)/y,l=l*g+u*o,c=c*g+p*o,h=h*g+m*o,d=d*g+x*o}else{l=l*g+u*o,c=c*g+p*o,h=h*g+m*o,d=d*g+x*o;let v=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=v,c*=v,h*=v,d*=v}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,i,s,r,a){let o=i[s],l=i[s+1],c=i[s+2],h=i[s+3],d=r[a],u=r[a+1],p=r[a+2],m=r[a+3];return t[e]=o*m+h*d+l*p-c*u,t[e+1]=l*m+h*u+c*d-o*p,t[e+2]=c*m+h*p+o*u-l*d,t[e+3]=h*m-o*d-l*u-c*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(s/2),d=o(r/2),u=l(i/2),p=l(s/2),m=l(r/2);switch(a){case"XYZ":this._x=u*h*d+c*p*m,this._y=c*p*d-u*h*m,this._z=c*h*m+u*p*d,this._w=c*h*d-u*p*m;break;case"YXZ":this._x=u*h*d+c*p*m,this._y=c*p*d-u*h*m,this._z=c*h*m-u*p*d,this._w=c*h*d+u*p*m;break;case"ZXY":this._x=u*h*d-c*p*m,this._y=c*p*d+u*h*m,this._z=c*h*m+u*p*d,this._w=c*h*d-u*p*m;break;case"ZYX":this._x=u*h*d-c*p*m,this._y=c*p*d+u*h*m,this._z=c*h*m-u*p*d,this._w=c*h*d+u*p*m;break;case"YZX":this._x=u*h*d+c*p*m,this._y=c*p*d+u*h*m,this._z=c*h*m-u*p*d,this._w=c*h*d-u*p*m;break;case"XZY":this._x=u*h*d-c*p*m,this._y=c*p*d-u*h*m,this._z=c*h*m+u*p*d,this._w=c*h*d+u*p*m;break;default:Ht("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],d=e[10],u=i+o+d;if(u>0){let p=.5/Math.sqrt(u+1);this._w=.25/p,this._x=(h-l)*p,this._y=(r-c)*p,this._z=(a-s)*p}else if(i>o&&i>d){let p=2*Math.sqrt(1+i-o-d);this._w=(h-l)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+c)/p}else if(o>d){let p=2*Math.sqrt(1+o-i-d);this._w=(r-c)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(l+h)/p}else{let p=2*Math.sqrt(1+d-i-o);this._w=(a-s)/p,this._x=(r+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(jt(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-i*c,this._z=r*h+a*c+i*l-s*o,this._w=a*h-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(i=-i,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Uu=class Uu{constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(kd.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(kd.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*i),h=2*(o*e-r*s),d=2*(r*i-a*e);return this.x=e+l*c+a*d-o*h,this.y=i+l*h+o*c-r*d,this.z=s+l*d+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=jt(this.x,t.x,e.x),this.y=jt(this.y,t.y,e.y),this.z=jt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=jt(this.x,t,e),this.y=jt(this.y,t,e),this.z=jt(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(jt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return vh.copy(this).projectOnVector(t),this.sub(vh)}reflect(t){return this.sub(vh.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(jt(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Uu.prototype.isVector3=!0;var L=Uu,vh=new L,kd=new Ei,Fu=class Fu{constructor(t,e,i,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,c)}set(t,e,i,s,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],h=i[4],d=i[7],u=i[2],p=i[5],m=i[8],x=s[0],f=s[3],g=s[6],v=s[1],y=s[4],b=s[7],S=s[2],M=s[5],_=s[8];return r[0]=a*x+o*v+l*S,r[3]=a*f+o*y+l*M,r[6]=a*g+o*b+l*_,r[1]=c*x+h*v+d*S,r[4]=c*f+h*y+d*M,r[7]=c*g+h*b+d*_,r[2]=u*x+p*v+m*S,r[5]=u*f+p*y+m*M,r[8]=u*g+p*b+m*_,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-i*r*h+i*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=h*a-o*c,u=o*l-h*r,p=c*r-a*l,m=e*d+i*u+s*p;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/m;return t[0]=d*x,t[1]=(s*c-h*i)*x,t[2]=(o*i-s*a)*x,t[3]=u*x,t[4]=(h*e-s*l)*x,t[5]=(s*r-o*e)*x,t[6]=p*x,t[7]=(i*l-c*e)*x,t[8]=(a*e-i*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return cn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(yh.makeScale(t,e)),this}rotate(t){return cn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(yh.makeRotation(-t)),this}translate(t,e){return cn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(yh.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Fu.prototype.isMatrix3=!0;var Xt=Fu,yh=new Xt,Hd=new Xt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Gd=new Xt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function e0(){let n={enabled:!0,workingColorSpace:ta,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===me&&(s.r=Un(s.r),s.g=Un(s.g),s.b=Un(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===me&&(s.r=tr(s.r),s.g=tr(s.g),s.b=tr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===tn?ea:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[ta]:{primaries:t,whitePoint:i,transfer:ea,toXYZ:Hd,fromXYZ:Gd,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:He},outputColorSpaceConfig:{drawingBufferColorSpace:He}},[He]:{primaries:t,whitePoint:i,transfer:me,toXYZ:Hd,fromXYZ:Gd,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:He}}}),n}var re=e0();function Un(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function tr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Fs,ll=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{Fs===void 0&&(Fs=ia("canvas")),Fs.width=t.width,Fs.height=t.height;let s=Fs.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=Fs}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=ia("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Un(r[a]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Un(e[i]/255)*255):e[i]=Un(e[i]);return{data:e,width:t.width,height:t.height}}else return Ht("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},i0=0,sr=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:i0++}),this.uuid=ss(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(bh(s[a].image)):r.push(bh(s[a]))}else r=bh(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function bh(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?ll.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Ht("Texture: Unable to serialize Texture."),{})}var n0=0,Mh=new L,fi=class n extends un{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=ln,s=ln,r=di,a=As,o=Qi,l=yi,c=n.DEFAULT_ANISOTROPY,h=tn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:n0++}),this.uuid=ss(),this.name="",this.source=new sr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new st(0,0),this.repeat=new st(1,1),this.center=new st(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Xt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Mh).x}get height(){return this.source.getSize(Mh).y}get depth(){return this.source.getSize(Mh).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){Ht(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Ht(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==gu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Xi:t.x=t.x-Math.floor(t.x);break;case ln:t.x=t.x<0?0:1;break;case rl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Xi:t.y=t.y-Math.floor(t.y);break;case ln:t.y=t.y<0?0:1;break;case rl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};fi.DEFAULT_IMAGE=null;fi.DEFAULT_MAPPING=gu;fi.DEFAULT_ANISOTROPY=1;var Ou=class Ou{constructor(t=0,e=0,i=0,s=1){this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*i+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=jt(t.w,-1,1);this.w=2*Math.acos(e);let i=Math.sqrt(1-e*e);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/i,this.y=t.y/i,this.z=t.z/i),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,l=t.elements,c=l[0],h=l[4],d=l[8],u=l[1],p=l[5],m=l[9],x=l[2],f=l[6],g=l[10];if(Math.abs(h-u)<.01&&Math.abs(d-x)<.01&&Math.abs(m-f)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+x)<.1&&Math.abs(m+f)<.1&&Math.abs(c+p+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let y=(c+1)/2,b=(p+1)/2,S=(g+1)/2,M=(h+u)/4,_=(d+x)/4,w=(m+f)/4;return y>b&&y>S?y<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(y),s=M/i,r=_/i):b>S?b<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(b),i=M/s,r=w/s):S<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(S),i=_/r,s=w/r),this.set(i,s,r,e),this}let v=Math.sqrt((f-m)*(f-m)+(d-x)*(d-x)+(u-h)*(u-h));return Math.abs(v)<.001&&(v=1),this.x=(f-m)/v,this.y=(d-x)/v,this.z=(u-h)/v,this.w=Math.acos((c+p+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=jt(this.x,t.x,e.x),this.y=jt(this.y,t.y,e.y),this.z=jt(this.z,t.z,e.z),this.w=jt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=jt(this.x,t,e),this.y=jt(this.y,t,e),this.z=jt(this.z,t,e),this.w=jt(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(jt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Ou.prototype.isVector4=!0;var Me=Ou,cl=class extends un{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:di,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new Me(0,0,t,e),this.scissorTest=!1,this.viewport=new Me(0,0,t,e),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new fi({width:t,height:e,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:di,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=i,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=i),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new sr(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ti=class extends cl{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},sa=class extends fi{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Le,this.minFilter=Le,this.wrapR=ln,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var hl=class extends fi{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Le,this.minFilter=Le,this.wrapR=ln,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Ol=class Ol{constructor(t,e,i,s,r,a,o,l,c,h,d,u,p,m,x,f){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,c,h,d,u,p,m,x,f)}set(t,e,i,s,r,a,o,l,c,h,d,u,p,m,x,f){let g=this.elements;return g[0]=t,g[4]=e,g[8]=i,g[12]=s,g[1]=r,g[5]=a,g[9]=o,g[13]=l,g[2]=c,g[6]=h,g[10]=d,g[14]=u,g[3]=p,g[7]=m,g[11]=x,g[15]=f,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ol().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,s=1/Os.setFromMatrixColumn(t,0).length(),r=1/Os.setFromMatrixColumn(t,1).length(),a=1/Os.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let u=a*h,p=a*d,m=o*h,x=o*d;e[0]=l*h,e[4]=-l*d,e[8]=c,e[1]=p+m*c,e[5]=u-x*c,e[9]=-o*l,e[2]=x-u*c,e[6]=m+p*c,e[10]=a*l}else if(t.order==="YXZ"){let u=l*h,p=l*d,m=c*h,x=c*d;e[0]=u+x*o,e[4]=m*o-p,e[8]=a*c,e[1]=a*d,e[5]=a*h,e[9]=-o,e[2]=p*o-m,e[6]=x+u*o,e[10]=a*l}else if(t.order==="ZXY"){let u=l*h,p=l*d,m=c*h,x=c*d;e[0]=u-x*o,e[4]=-a*d,e[8]=m+p*o,e[1]=p+m*o,e[5]=a*h,e[9]=x-u*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let u=a*h,p=a*d,m=o*h,x=o*d;e[0]=l*h,e[4]=m*c-p,e[8]=u*c+x,e[1]=l*d,e[5]=x*c+u,e[9]=p*c-m,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let u=a*l,p=a*c,m=o*l,x=o*c;e[0]=l*h,e[4]=x-u*d,e[8]=m*d+p,e[1]=d,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=p*d+m,e[10]=u-x*d}else if(t.order==="XZY"){let u=a*l,p=a*c,m=o*l,x=o*c;e[0]=l*h,e[4]=-d,e[8]=c*h,e[1]=u*d+x,e[5]=a*h,e[9]=p*d-m,e[2]=m*d-p,e[6]=o*h,e[10]=x*d+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(s0,t,r0)}lookAt(t,e,i){let s=this.elements;return Si.subVectors(t,e),Si.lengthSq()===0&&(Si.z=1),Si.normalize(),qn.crossVectors(i,Si),qn.lengthSq()===0&&(Math.abs(i.z)===1?Si.x+=1e-4:Si.z+=1e-4,Si.normalize(),qn.crossVectors(i,Si)),qn.normalize(),mo.crossVectors(Si,qn),s[0]=qn.x,s[4]=mo.x,s[8]=Si.x,s[1]=qn.y,s[5]=mo.y,s[9]=Si.y,s[2]=qn.z,s[6]=mo.z,s[10]=Si.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],h=i[1],d=i[5],u=i[9],p=i[13],m=i[2],x=i[6],f=i[10],g=i[14],v=i[3],y=i[7],b=i[11],S=i[15],M=s[0],_=s[4],w=s[8],C=s[12],A=s[1],P=s[5],B=s[9],U=s[13],z=s[2],X=s[6],D=s[10],N=s[14],k=s[3],H=s[7],q=s[11],tt=s[15];return r[0]=a*M+o*A+l*z+c*k,r[4]=a*_+o*P+l*X+c*H,r[8]=a*w+o*B+l*D+c*q,r[12]=a*C+o*U+l*N+c*tt,r[1]=h*M+d*A+u*z+p*k,r[5]=h*_+d*P+u*X+p*H,r[9]=h*w+d*B+u*D+p*q,r[13]=h*C+d*U+u*N+p*tt,r[2]=m*M+x*A+f*z+g*k,r[6]=m*_+x*P+f*X+g*H,r[10]=m*w+x*B+f*D+g*q,r[14]=m*C+x*U+f*N+g*tt,r[3]=v*M+y*A+b*z+S*k,r[7]=v*_+y*P+b*X+S*H,r[11]=v*w+y*B+b*D+S*q,r[15]=v*C+y*U+b*N+S*tt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],d=t[6],u=t[10],p=t[14],m=t[3],x=t[7],f=t[11],g=t[15],v=l*p-c*u,y=o*p-c*d,b=o*u-l*d,S=a*p-c*h,M=a*u-l*h,_=a*d-o*h;return e*(x*v-f*y+g*b)-i*(m*v-f*S+g*M)+s*(m*y-x*S+g*_)-r*(m*b-x*M+f*_)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-i*(r*h-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=t[9],u=t[10],p=t[11],m=t[12],x=t[13],f=t[14],g=t[15],v=e*o-i*a,y=e*l-s*a,b=e*c-r*a,S=i*l-s*o,M=i*c-r*o,_=s*c-r*l,w=h*x-d*m,C=h*f-u*m,A=h*g-p*m,P=d*f-u*x,B=d*g-p*x,U=u*g-p*f,z=v*U-y*B+b*P+S*A-M*C+_*w;if(z===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let X=1/z;return t[0]=(o*U-l*B+c*P)*X,t[1]=(s*B-i*U-r*P)*X,t[2]=(x*_-f*M+g*S)*X,t[3]=(u*M-d*_-p*S)*X,t[4]=(l*A-a*U-c*C)*X,t[5]=(e*U-s*A+r*C)*X,t[6]=(f*b-m*_-g*y)*X,t[7]=(h*_-u*b+p*y)*X,t[8]=(a*B-o*A+c*w)*X,t[9]=(i*A-e*B-r*w)*X,t[10]=(m*M-x*b+g*v)*X,t[11]=(d*b-h*M-p*v)*X,t[12]=(o*C-a*P-l*w)*X,t[13]=(e*P-i*C+s*w)*X,t[14]=(x*y-m*S-f*v)*X,t[15]=(h*S-d*y+u*v)*X,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+i,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,a){return this.set(1,i,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,d=o+o,u=r*c,p=r*h,m=r*d,x=a*h,f=a*d,g=o*d,v=l*c,y=l*h,b=l*d,S=i.x,M=i.y,_=i.z;return s[0]=(1-(x+g))*S,s[1]=(p+b)*S,s[2]=(m-y)*S,s[3]=0,s[4]=(p-b)*M,s[5]=(1-(u+g))*M,s[6]=(f+v)*M,s[7]=0,s[8]=(m+y)*_,s[9]=(f-v)*_,s[10]=(1-(u+x))*_,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),e.identity(),this;let a=Os.set(s[0],s[1],s[2]).length(),o=Os.set(s[4],s[5],s[6]).length(),l=Os.set(s[8],s[9],s[10]).length();r<0&&(a=-a),ki.copy(this);let c=1/a,h=1/o,d=1/l;return ki.elements[0]*=c,ki.elements[1]*=c,ki.elements[2]*=c,ki.elements[4]*=h,ki.elements[5]*=h,ki.elements[6]*=h,ki.elements[8]*=d,ki.elements[9]*=d,ki.elements[10]*=d,e.setFromRotationMatrix(ki),i.x=a,i.y=o,i.z=l,this}makePerspective(t,e,i,s,r,a,o=Di,l=!1){let c=this.elements,h=2*r/(e-t),d=2*r/(i-s),u=(e+t)/(e-t),p=(i+s)/(i-s),m,x;if(l)m=r/(a-r),x=a*r/(a-r);else if(o===Di)m=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===ir)m=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=d,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,s,r,a,o=Di,l=!1){let c=this.elements,h=2/(e-t),d=2/(i-s),u=-(e+t)/(e-t),p=-(i+s)/(i-s),m,x;if(l)m=1/(a-r),x=a/(a-r);else if(o===Di)m=-2/(a-r),x=-(a+r)/(a-r);else if(o===ir)m=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=d,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=m,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}};Ol.prototype.isMatrix4=!0;var ae=Ol,Os=new L,ki=new ae,s0=new L(0,0,0),r0=new L(1,1,1),qn=new L,mo=new L,Si=new L,Vd=new ae,Wd=new Ei,qi=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],d=s[2],u=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin(jt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-jt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(jt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-jt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(jt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-jt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:Ht("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Vd.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Vd,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Wd.setFromEuler(this),this.setFromQuaternion(Wd,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};qi.DEFAULT_ORDER="XYZ";var ra=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},a0=0,Xd=new L,Bs=new Ei,In=new ae,go=new L,kr=new L,o0=new L,l0=new Ei,qd=new L(1,0,0),$d=new L(0,1,0),Yd=new L(0,0,1),Zd={type:"added"},c0={type:"removed"},zs={type:"childadded",child:null},Sh={type:"childremoved",child:null},wh=!0,Eh=!0,Fe=class n extends un{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:a0++}),this.uuid=ss(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new L,e=new qi,i=new Ei,s=new L(1,1,1);function r(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ae},normalMatrix:{value:new Xt}}),this.matrix=new ae,this.matrixWorld=new ae,this.matrixAutoUpdate=wh,this.matrixWorldAutoUpdate=Eh,this.matrixWorldNeedsUpdate=!1,this.layers=new ra,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Bs.setFromAxisAngle(t,e),this.quaternion.multiply(Bs),this}rotateOnWorldAxis(t,e){return Bs.setFromAxisAngle(t,e),this.quaternion.premultiply(Bs),this}rotateX(t){return this.rotateOnAxis(qd,t)}rotateY(t){return this.rotateOnAxis($d,t)}rotateZ(t){return this.rotateOnAxis(Yd,t)}translateOnAxis(t,e){return Xd.copy(t).applyQuaternion(this.quaternion),this.position.add(Xd.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(qd,t)}translateY(t){return this.translateOnAxis($d,t)}translateZ(t){return this.translateOnAxis(Yd,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(In.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?go.copy(t):go.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),kr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?In.lookAt(kr,go,this.up):In.lookAt(go,kr,this.up),this.quaternion.setFromRotationMatrix(In),s&&(In.extractRotation(s.matrixWorld),Bs.setFromRotationMatrix(In),this.quaternion.premultiply(Bs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(kt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Zd),zs.child=t,this.dispatchEvent(zs),zs.child=null):kt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(c0),Sh.child=t,this.dispatchEvent(Sh),Sh.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),In.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),In.multiply(t.parent.matrixWorld)),t.applyMatrix4(In),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Zd),zs.child=t,this.dispatchEvent(zs),zs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(kr,t,o0),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(kr,l0,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*s,r[13]+=i-r[1]*e-r[5]*i-r[9]*s,r[14]+=s-r[2]*e-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}return i}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];r(t.shapes,d)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),d=a(t.shapes),u=a(t.skeletons),p=a(t.animations),m=a(t.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),d.length>0&&(i.shapes=d),u.length>0&&(i.skeletons=u),p.length>0&&(i.animations=p),m.length>0&&(i.nodes=m)}return i.object=s,i;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return cn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),wh}static set DEFAULT_MATRIX_AUTO_UPDATE(t){cn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),wh=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return cn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Eh}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){cn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Eh=t}};Fe.DEFAULT_UP=new L(0,1,0);var We=class extends Fe{constructor(){super(),this.isGroup=!0,this.type="Group"}},h0={type:"move"},rr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new We,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new We,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new We,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let x of t.hand.values()){let f=e.getJointPose(x,i),g=this._getHandJoint(c,x);f!==null&&(g.matrix.fromArray(f.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=f.radius),g.visible=f!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),p=.02,m=.005;c.inputState.pinching&&u>p+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=p-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(h0)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new We;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},dp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Hi={h:0,s:0,l:0},ps={h:0,s:0,l:0};function Th(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var Ut=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=He){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,re.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=re.workingColorSpace){return this.r=t,this.g=e,this.b=i,re.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=re.workingColorSpace){if(t=t0(t,1),e=jt(e,0,1),i=jt(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,a=2*i-r;this.r=Th(a,r,t+1/3),this.g=Th(a,r,t),this.b=Th(a,r,t-1/3)}return re.colorSpaceToWorking(this,s),this}setStyle(t,e=He){function i(r){r!==void 0&&parseFloat(r)<1&&Ht("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Ht("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Ht("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=He){let i=dp[t.toLowerCase()];return i!==void 0?this.setHex(i,e):Ht("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Un(t.r),this.g=Un(t.g),this.b=Un(t.b),this}copyLinearToSRGB(t){return this.r=tr(t.r),this.g=tr(t.g),this.b=tr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=He){return re.workingToColorSpace(si.copy(this),t),Math.round(jt(si.r*255,0,255))*65536+Math.round(jt(si.g*255,0,255))*256+Math.round(jt(si.b*255,0,255))}getHexString(t=He){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=re.workingColorSpace){re.workingToColorSpace(si.copy(this),e);let i=si.r,s=si.g,r=si.b,a=Math.max(i,s,r),o=Math.min(i,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let d=a-o;switch(c=h<=.5?d/(a+o):d/(2-a-o),a){case i:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-i)/d+2;break;case r:l=(i-s)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=re.workingColorSpace){return re.workingToColorSpace(si.copy(this),e),t.r=si.r,t.g=si.g,t.b=si.b,t}getStyle(t=He){re.workingToColorSpace(si.copy(this),t);let e=si.r,i=si.g,s=si.b;return t!==He?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(Hi),this.setHSL(Hi.h+t,Hi.s+e,Hi.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Hi),t.getHSL(ps),Hi.s===0&&(Hi.h=ps.h),ps.s===0&&(ps.h=Hi.h);let i=_h(Hi.h,ps.h,e),s=_h(Hi.s,ps.s,e),r=_h(Hi.l,ps.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},si=new Ut;Ut.NAMES=dp;var ys=class n{constructor(t,e=1,i=1e3){this.isFog=!0,this.name="",this.color=new Ut(t),this.near=e,this.far=i}clone(){return new n(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},bs=class extends Fe{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new qi,this.environmentIntensity=1,this.environmentRotation=new qi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Gi=new L,Pn=new L,Ah=new L,Ln=new L,ks=new L,Hs=new L,Jd=new L,Rh=new L,Ch=new L,Ih=new L,Ph=new Me,Lh=new Me,Dh=new Me,ar=class n{constructor(t=new L,e=new L,i=new L){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),Gi.subVectors(t,e),s.cross(Gi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){Gi.subVectors(s,e),Pn.subVectors(i,e),Ah.subVectors(t,e);let a=Gi.dot(Gi),o=Gi.dot(Pn),l=Gi.dot(Ah),c=Pn.dot(Pn),h=Pn.dot(Ah),d=a*c-o*o;if(d===0)return r.set(0,0,0),null;let u=1/d,p=(c*l-o*h)*u,m=(a*h-o*l)*u;return r.set(1-p-m,m,p)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,Ln)===null?!1:Ln.x>=0&&Ln.y>=0&&Ln.x+Ln.y<=1}static getInterpolation(t,e,i,s,r,a,o,l){return this.getBarycoord(t,e,i,s,Ln)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ln.x),l.addScaledVector(a,Ln.y),l.addScaledVector(o,Ln.z),l)}static getInterpolatedAttribute(t,e,i,s,r,a){return Ph.setScalar(0),Lh.setScalar(0),Dh.setScalar(0),Ph.fromBufferAttribute(t,e),Lh.fromBufferAttribute(t,i),Dh.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Ph,r.x),a.addScaledVector(Lh,r.y),a.addScaledVector(Dh,r.z),a}static isFrontFacing(t,e,i,s){return Gi.subVectors(i,e),Pn.subVectors(t,e),Gi.cross(Pn).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Gi.subVectors(this.c,this.b),Pn.subVectors(this.a,this.b),Gi.cross(Pn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,a,o;ks.subVectors(s,i),Hs.subVectors(r,i),Rh.subVectors(t,i);let l=ks.dot(Rh),c=Hs.dot(Rh);if(l<=0&&c<=0)return e.copy(i);Ch.subVectors(t,s);let h=ks.dot(Ch),d=Hs.dot(Ch);if(h>=0&&d<=h)return e.copy(s);let u=l*d-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(i).addScaledVector(ks,a);Ih.subVectors(t,r);let p=ks.dot(Ih),m=Hs.dot(Ih);if(m>=0&&p<=m)return e.copy(r);let x=p*c-l*m;if(x<=0&&c>=0&&m<=0)return o=c/(c-m),e.copy(i).addScaledVector(Hs,o);let f=h*m-p*d;if(f<=0&&d-h>=0&&p-m>=0)return Jd.subVectors(r,s),o=(d-h)/(d-h+(p-m)),e.copy(s).addScaledVector(Jd,o);let g=1/(f+x+u);return a=x*g,o=u*g,e.copy(i).addScaledVector(ks,a).addScaledVector(Hs,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},dn=class{constructor(t=new L(1/0,1/0,1/0),e=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Vi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Vi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Vi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Vi):Vi.fromBufferAttribute(r,a),Vi.applyMatrix4(t.matrixWorld),this.expandByPoint(Vi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),xo.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),xo.copy(i.boundingBox)),xo.applyMatrix4(t.matrixWorld),this.union(xo)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,Vi),Vi.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Hr),_o.subVectors(this.max,Hr),Gs.subVectors(t.a,Hr),Vs.subVectors(t.b,Hr),Ws.subVectors(t.c,Hr),!Nh(u0,Gs,Vs,Ws,_o)))return!1;$n.subVectors(Vs,Gs),Yn.subVectors(Ws,Vs),ms.subVectors(Gs,Ws);let e=[0,-$n.z,$n.y,0,-Yn.z,Yn.y,0,-ms.z,ms.y,$n.z,0,-$n.x,Yn.z,0,-Yn.x,ms.z,0,-ms.x,-$n.y,$n.x,0,-Yn.y,Yn.x,0,-ms.y,ms.x,0];return Nh(e,Gs,Vs,Ws,_o)?(vo.crossVectors($n,Yn),e=[vo.x,vo.y,vo.z],Nh(e,Gs,Vs,Ws,_o)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Vi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Vi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Dn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Dn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Dn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Dn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Dn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Dn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Dn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Dn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Dn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Dn=[new L,new L,new L,new L,new L,new L,new L,new L],Vi=new L,xo=new dn,Gs=new L,Vs=new L,Ws=new L,$n=new L,Yn=new L,ms=new L,Hr=new L,_o=new L,vo=new L,gs=new L,u0=[1,0,0,0,1,0,0,0,1];function Nh(n,t,e,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){gs.fromArray(n,r);let o=s.x*Math.abs(gs.x)+s.y*Math.abs(gs.y)+s.z*Math.abs(gs.z),l=t.dot(gs),c=e.dot(gs),h=i.dot(gs);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var ke=new L,yo=new st,d0=0,be=class extends un{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:d0++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Au,this.updateRanges=[],this.gpuType=mi,this.version=0,this._normalizationScale=t!==void 0?Ec(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)yo.fromBufferAttribute(this,e),yo.applyMatrix3(t),this.setXY(e,yo.x,yo.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)ke.fromBufferAttribute(this,e),ke.applyMatrix3(t),this.setXYZ(e,ke.x,ke.y,ke.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)ke.fromBufferAttribute(this,e),ke.applyMatrix4(t),this.setXYZ(e,ke.x,ke.y,ke.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)ke.fromBufferAttribute(this,e),ke.applyNormalMatrix(t),this.setXYZ(e,ke.x,ke.y,ke.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)ke.fromBufferAttribute(this,e),ke.transformDirection(t),this.setXYZ(e,ke.x,ke.y,ke.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):hp(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):up(t,this.array)}};var or=class extends be{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var lr=class extends be{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var Ot=class extends be{constructor(t,e,i){super(new Float32Array(t),e,i)}},f0=new dn,Gr=new L,Uh=new L,fn=class{constructor(t=new L,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):f0.setFromPoints(t).getCenter(i);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Gr.subVectors(t,this.center);let e=Gr.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(Gr,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Uh.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Gr.copy(t.center).add(Uh)),this.expandByPoint(Gr.copy(t.center).sub(Uh))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},p0=0,Li=new ae,Fh=new Fe,Xs=new L,wi=new dn,Vr=new dn,an=new L,bo=new L,Mo=new L,ue=class n extends un{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:p0++}),this.uuid=ss(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Km(t)?lr:or)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Xt().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Li.makeRotationFromQuaternion(t),this.applyMatrix4(Li),this}rotateX(t){return Li.makeRotationX(t),this.applyMatrix4(Li),this}rotateY(t){return Li.makeRotationY(t),this.applyMatrix4(Li),this}rotateZ(t){return Li.makeRotationZ(t),this.applyMatrix4(Li),this}translate(t,e,i){return Li.makeTranslation(t,e,i),this.applyMatrix4(Li),this}scale(t,e,i){return Li.makeScale(t,e,i),this.applyMatrix4(Li),this}lookAt(t){return Fh.lookAt(t),Fh.updateMatrix(),this.applyMatrix4(Fh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Xs).negate(),this.translate(Xs.x,Xs.y,Xs.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Ot(i,3))}else{let i=Math.min(t.length,e.count);for(let s=0;s<i;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Ht("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new dn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){kt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];wi.setFromBufferAttribute(r),this.morphTargetsRelative?(bo.addVectors(this.boundingBox.min,wi.min),Mo.addVectors(this.boundingBox.max,wi.max),this.boundingBox.expandByPoint(bo),this.boundingBox.expandByPoint(Mo)):(this.boundingBox.expandByPoint(wi.min),this.boundingBox.expandByPoint(wi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&kt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new fn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){kt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(t){let i=this.boundingSphere.center;if(wi.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Vr.setFromBufferAttribute(o),this.morphTargetsRelative?(bo.addVectors(wi.min,Vr.min),Mo.addVectors(wi.max,Vr.max),wi.expandByPoint(bo),wi.expandByPoint(Mo)):(wi.expandByPoint(Vr.min),wi.expandByPoint(Vr.max))}wi.getCenter(i);let s=0;for(let r=0,a=t.count;r<a;r++)an.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(an));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)an.fromBufferAttribute(o,c),l&&(Xs.fromBufferAttribute(t,c),an.add(Xs)),s=Math.max(s,i.distanceToSquared(an))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&kt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){kt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new be(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(i.count);for(let C=0;C<i.count;C++)o[C]=new L,l[C]=new L;let h=new L,d=new L,u=new L,p=new st,m=new st,x=new st,f=new L,g=new L;function v(C,A,P){c[C]=c[A]=c[P]=1,h.fromBufferAttribute(i,C),d.fromBufferAttribute(i,A),u.fromBufferAttribute(i,P),p.fromBufferAttribute(r,C),m.fromBufferAttribute(r,A),x.fromBufferAttribute(r,P),d.sub(h),u.sub(h),m.sub(p),x.sub(p);let B=1/(m.x*x.y-x.x*m.y);isFinite(B)&&(f.copy(d).multiplyScalar(x.y).addScaledVector(u,-m.y).multiplyScalar(B),g.copy(u).multiplyScalar(m.x).addScaledVector(d,-x.x).multiplyScalar(B),o[C].add(f),o[A].add(f),o[P].add(f),l[C].add(g),l[A].add(g),l[P].add(g))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let C=0,A=y.length;C<A;++C){let P=y[C],B=P.start,U=P.count;for(let z=B,X=Math.min(t.count,B+U);z<X;z+=3)v(t.getX(z+0),t.getX(z+1),t.getX(z+2))}let b=new L,S=new L,M=new L,_=new L;function w(C){M.fromBufferAttribute(s,C),_.copy(M);let A=o[C];b.copy(A),b.sub(M.multiplyScalar(M.dot(A))).normalize(),b.lengthSq()===0&&(Math.abs(_.x)<.9?b.set(1,0,0):b.set(0,1,0),b.crossVectors(_,b).normalize()),S.crossVectors(_,A);let B=S.dot(l[C])<0?-1:1;a.setXYZW(C,b.x,b.y,b.z,B)}for(let C=0,A=i.count;C<A;++C)c[C]&&w(C);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new be(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let u=0,p=i.count;u<p;u++)i.setXYZ(u,0,0,0);let s=new L,r=new L,a=new L,o=new L,l=new L,c=new L,h=new L,d=new L;if(t)for(let u=0,p=t.count;u<p;u+=3){let m=t.getX(u+0),x=t.getX(u+1),f=t.getX(u+2);s.fromBufferAttribute(e,m),r.fromBufferAttribute(e,x),a.fromBufferAttribute(e,f),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),o.fromBufferAttribute(i,m),l.fromBufferAttribute(i,x),c.fromBufferAttribute(i,f),o.add(h),l.add(h),c.add(h),i.setXYZ(m,o.x,o.y,o.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(f,c.x,c.y,c.z)}else for(let u=0,p=e.count;u<p;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),a.fromBufferAttribute(e,u+2),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),i.setXYZ(u+0,h.x,h.y,h.z),i.setXYZ(u+1,h.x,h.y,h.z),i.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)an.fromBufferAttribute(t,e),an.normalize(),t.setXYZ(e,an.x,an.y,an.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,d=o.normalized,u=new c.constructor(l.length*h),p=0,m=0;for(let x=0,f=l.length;x<f;x++){o.isInterleavedBufferAttribute?p=l[x]*o.data.stride+o.offset:p=l[x]*h;for(let g=0;g<h;g++)u[m++]=c[p++]}return new be(u,h,d)}if(this.index===null)return Ht("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,i);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,d=c.length;h<d;h++){let u=c[h],p=t(u,i);l.push(p)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){let p=c[d];h.push(p.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],d=r[c];for(let u=0,p=d.length;u<p;u++)h.push(d[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},aa=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Au,this.updateRanges=[],this.version=0,this.uuid=ss()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[i+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Kd(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let i=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(i,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Kd(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let i={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}};function Kd(n){return n.buffer._uuid===void 0&&(n.buffer._uuid=ss()),n.byteOffset===0&&n.byteLength===n.buffer.byteLength?n.buffer._uuid:n.buffer._uuid+":"+n.byteOffset+":"+n.byteLength}var ui=new L,cr=class n{constructor(t,e,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=s,this._normalizationScale=t!==void 0?Ec(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)ui.fromBufferAttribute(this,e),ui.applyMatrix4(t),this.setXYZ(e,ui.x,ui.y,ui.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)ui.fromBufferAttribute(this,e),ui.applyNormalMatrix(t),this.setXYZ(e,ui.x,ui.y,ui.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)ui.fromBufferAttribute(this,e),ui.transformDirection(t),this.setXYZ(e,ui.x,ui.y,ui.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){na("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new be(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new n(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){na("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):hp(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):up(t,this.data.array)}},Oh=new L,m0=new L,g0=new Xt,Wi=class{constructor(t=new L(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=Oh.subVectors(i,e).cross(m0.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let s=t.delta(Oh),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||g0.getNormalMatrix(t),s=this.coplanarPoint(Oh).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},x0=0,Ni=class extends un{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:x0++}),this.uuid=ss(),this.name="",this.type="Material",this.blending=xr,this.side=es,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ou,this.blendDst=lu,this.blendEquation=Ts,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ut(0,0,0),this.blendAlpha=0,this.depthFunc=er,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=tp,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ko,this.stencilZFail=Ko,this.stencilZPass=Ko,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){Ht(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Ht(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Ut().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new Wi().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new st().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new st().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},pn=class extends Ni{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ut(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},qs,Wr=new L,$s=new L,Ys=new L,Zs=new st,Xr=new st,fp=new ae,So=new L,qr=new L,wo=new L,jd=new st,Bh=new st,Qd=new st,Fn=class extends Fe{constructor(t=new pn){if(super(),this.isSprite=!0,this.type="Sprite",qs===void 0){qs=new ue;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new aa(e,5);qs.setIndex([0,1,2,0,2,3]),qs.setAttribute("position",new cr(i,3,0,!1)),qs.setAttribute("uv",new cr(i,2,3,!1))}this.geometry=qs,this.material=t,this.center=new st(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&kt('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),$s.setFromMatrixScale(this.matrixWorld),fp.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Ys.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&$s.multiplyScalar(-Ys.z);let i=this.material.rotation,s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));let a=this.center;Eo(So.set(-.5,-.5,0),Ys,a,$s,s,r),Eo(qr.set(.5,-.5,0),Ys,a,$s,s,r),Eo(wo.set(.5,.5,0),Ys,a,$s,s,r),jd.set(0,0),Bh.set(1,0),Qd.set(1,1);let o=t.ray.intersectTriangle(So,qr,wo,!1,Wr);if(o===null&&(Eo(qr.set(-.5,.5,0),Ys,a,$s,s,r),Bh.set(0,1),o=t.ray.intersectTriangle(So,wo,qr,!1,Wr),o===null))return;let l=t.ray.origin.distanceTo(Wr);l<t.near||l>t.far||e.push({distance:l,point:Wr.clone(),uv:ar.getInterpolation(Wr,So,qr,wo,jd,Bh,Qd,new st),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this.count=t.count,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e.object.count=this.count,e}};function Eo(n,t,e,i,s,r){Zs.subVectors(n,e).addScalar(.5).multiply(i),s!==void 0?(Xr.x=r*Zs.x-s*Zs.y,Xr.y=s*Zs.x+r*Zs.y):Xr.copy(Zs),n.copy(t),n.x+=Xr.x,n.y+=Xr.y,n.applyMatrix4(fp)}var Nn=new L,zh=new L,To=new L,Ao=new L,hr=class{constructor(t=new L,e=new L(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Nn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Nn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Nn.copy(this.origin).addScaledVector(this.direction,e),Nn.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){zh.copy(t).add(e).multiplyScalar(.5),To.copy(e).sub(t).normalize(),Ao.copy(this.origin).sub(zh);let r=t.distanceTo(e)*.5,a=-this.direction.dot(To),o=Ao.dot(this.direction),l=-Ao.dot(To),c=Ao.lengthSq(),h=Math.abs(1-a*a),d,u,p,m;if(h>0)if(d=a*l-o,u=a*o-l,m=r*h,d>=0)if(u>=-m)if(u<=m){let x=1/h;d*=x,u*=x,p=d*(d+a*u+2*o)+u*(a*d+u+2*l)+c}else u=r,d=Math.max(0,-(a*u+o)),p=-d*d+u*(u+2*l)+c;else u=-r,d=Math.max(0,-(a*u+o)),p=-d*d+u*(u+2*l)+c;else u<=-m?(d=Math.max(0,-(-a*r+o)),u=d>0?-r:Math.min(Math.max(-r,-l),r),p=-d*d+u*(u+2*l)+c):u<=m?(d=0,u=Math.min(Math.max(-r,-l),r),p=u*(u+2*l)+c):(d=Math.max(0,-(a*r+o)),u=d>0?r:Math.min(Math.max(-r,-l),r),p=-d*d+u*(u+2*l)+c);else u=a>0?-r:r,d=Math.max(0,-(a*u+o)),p=-d*d+u*(u+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(zh).addScaledVector(To,u),p}intersectSphere(t,e){if(t.radius<0)return null;Nn.subVectors(t.center,this.origin);let i=Nn.dot(this.direction),s=Nn.dot(Nn)-i*i,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(i=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(i=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),h>=0?(r=(t.min.y-u.y)*h,a=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,a=(t.min.y-u.y)*h),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(t.min.z-u.z)*d,l=(t.max.z-u.z)*d):(o=(t.max.z-u.z)*d,l=(t.min.z-u.z)*d),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,Nn)!==null}intersectTriangle(t,e,i,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,d=t.x-a.x,u=t.y-a.y,p=t.z-a.z,m=e.x-a.x,x=e.y-a.y,f=e.z-a.z,g=i.x-a.x,v=i.y-a.y,y=i.z-a.z,b=Math.abs(l),S=Math.abs(c),M=Math.abs(h),_,w,C,A,P,B,U,z,X,D,N,k;if(b>=S&&b>=M?(C=l,B=d,X=m,k=g,l>=0?(_=c,w=h,A=u,P=p,U=x,z=f,D=v,N=y):(_=h,w=c,A=p,P=u,U=f,z=x,D=y,N=v)):S>=M?(C=c,B=u,X=x,k=v,c>=0?(_=h,w=l,A=p,P=d,U=f,z=m,D=y,N=g):(_=l,w=h,A=d,P=p,U=m,z=f,D=g,N=y)):(C=h,B=p,X=f,k=y,h>=0?(_=l,w=c,A=d,P=u,U=m,z=x,D=g,N=v):(_=c,w=l,A=u,P=d,U=x,z=m,D=v,N=g)),C===0)return null;let H=_/C,q=w/C,tt=1/C,bt=A-H*B,Pt=P-q*B,Y=U-H*X,gt=z-q*X,wt=D-H*k,Dt=N-q*k,xt=wt*gt-Dt*Y,Nt=bt*Dt-Pt*wt,Te=Y*Pt-gt*bt;if(s){if(xt<0||Nt<0||Te<0)return null}else if((xt<0||Nt<0||Te<0)&&(xt>0||Nt>0||Te>0))return null;let Bt=xt+Nt+Te;if(Bt===0)return null;let Kt=tt*(xt*B+Nt*X+Te*k);return(Bt>0?Kt<0:Kt>0)?null:this.at(Kt/Bt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ce=class extends Ni{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ut(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new qi,this.combine=zl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},tf=new ae,xs=new hr,Ro=new fn,ef=new L,Co=new L,Io=new L,Po=new L,nf=new L,sf=new L,rf=new L,Lo=new st,Do=new st,No=new st,kh=new Me,Uo=new Me,af=new L,Fo=new L,Ft=class extends Fe{constructor(t=new ue,e=new Ce){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,i){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],o=s.morphTargetsRelative;i.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(a&&l){Uo.setScalar(0);for(let c=0,h=a.length;c<h;c++){let d=l[c];d!==0&&(kh.fromBufferAttribute(a[c],e),o?Uo.addScaledVector(kh,d):Uo.addScaledVector(kh.sub(i),d))}i.add(Uo)}return i}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Ro.copy(i.boundingSphere),Ro.applyMatrix4(r),xs.copy(t.ray).recast(t.near),!(Ro.containsPoint(xs.origin)===!1&&(xs.intersectSphere(Ro,ef)===null||xs.origin.distanceToSquared(ef)>(t.far-t.near)**2))&&(tf.copy(r).invert(),xs.copy(t.ray).applyMatrix4(tf),!(i.boundingBox!==null&&xs.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,xs)))}_computeIntersections(t,e,i){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,u=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,x=u.length;m<x;m++){let f=u[m],g=a[f.materialIndex],v=Math.max(f.start,p.start),y=Math.min(o.count,Math.min(f.start+f.count,p.start+p.count));for(let b=v,S=y;b<S;b+=3){let M=o.getX(b),_=o.getX(b+1),w=o.getX(b+2);s=Oo(this,g,t,i,c,h,d,M,_,w),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=f.materialIndex,e.push(s))}}else{let m=Math.max(0,p.start),x=Math.min(o.count,p.start+p.count);for(let f=m,g=x;f<g;f+=3){let v=o.getX(f),y=o.getX(f+1),b=o.getX(f+2);s=Oo(this,a,t,i,c,h,d,v,y,b),s&&(s.faceIndex=Math.floor(f/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let m=0,x=u.length;m<x;m++){let f=u[m],g=a[f.materialIndex],v=Math.max(f.start,p.start),y=Math.min(l.count,Math.min(f.start+f.count,p.start+p.count));for(let b=v,S=y;b<S;b+=3){let M=b,_=b+1,w=b+2;s=Oo(this,g,t,i,c,h,d,M,_,w),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=f.materialIndex,e.push(s))}}else{let m=Math.max(0,p.start),x=Math.min(l.count,p.start+p.count);for(let f=m,g=x;f<g;f+=3){let v=f,y=f+1,b=f+2;s=Oo(this,a,t,i,c,h,d,v,y,b),s&&(s.faceIndex=Math.floor(f/3),e.push(s))}}}};function _0(n,t,e,i,s,r,a,o){let l;if(t.side===Qe?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,t.side===es,o),l===null)return null;Fo.copy(o),Fo.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(Fo);return c<e.near||c>e.far?null:{distance:c,point:Fo.clone(),object:n}}function Oo(n,t,e,i,s,r,a,o,l,c){n.getVertexAttribute("position",o,Co),n.getVertexAttribute("position",l,Io),n.getVertexAttribute("position",c,Po);let h=_0(n,t,e,i,Co,Io,Po,af);if(h){let d=new L;ar.getBarycoord(af,Co,Io,Po,d),s&&(n.getVertexAttribute("uv",o,Lo),n.getVertexAttribute("uv",l,Do),n.getVertexAttribute("uv",c,No),h.uv=new st().addScaledVector(Lo,d.x).addScaledVector(Do,d.y).addScaledVector(No,d.z)),r&&(n.getVertexAttribute("uv1",o,Lo),n.getVertexAttribute("uv1",l,Do),n.getVertexAttribute("uv1",c,No),h.uv1=new st().addScaledVector(Lo,d.x).addScaledVector(Do,d.y).addScaledVector(No,d.z)),a&&(n.getVertexAttribute("normal",o,nf),n.getVertexAttribute("normal",l,sf),n.getVertexAttribute("normal",c,rf),h.normal=new L().addScaledVector(nf,d.x).addScaledVector(sf,d.y).addScaledVector(rf,d.z),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new L,materialIndex:0};ar.getNormal(Co,Io,Po,u.normal),h.face=u,h.barycoord=d}return h}var oa=class extends fi{constructor(t=null,e=1,i=1,s,r,a,o,l,c=Le,h=Le,d,u){super(null,a,o,l,c,h,s,r,d,u),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var On=class extends be{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Js=new ae,of=new ae,Bo=[],lf=new dn,v0=new ae,$r=new Ft,Yr=new fn,$i=class extends Ft{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new On(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,v0)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new dn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Js),lf.copy(t.boundingBox).applyMatrix4(Js),this.boundingBox.union(lf)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new fn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Js),Yr.copy(t.boundingSphere).applyMatrix4(Js),this.boundingSphere.union(Yr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,a=t*r+1;for(let o=0;o<i.length;o++)i[o]=s[a+o]}raycast(t,e){let i=this.matrixWorld,s=this.count;if($r.geometry=this.geometry,$r.material=this.material,$r.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Yr.copy(this.boundingSphere),Yr.applyMatrix4(i),t.ray.intersectsSphere(Yr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Js),of.multiplyMatrices(i,Js),$r.matrixWorld=of,$r.raycast(t,Bo);for(let a=0,o=Bo.length;a<o;a++){let l=Bo[a];l.instanceId=r,l.object=this,e.push(l)}Bo.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new On(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new oa(new Float32Array(s*this.count),s,this.count,Wl,mi));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<i.length;c++)a+=i[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;return r[l]=o,r.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},_s=new fn,y0=new st(.5,.5),zo=new L,Jn=class{constructor(t=new Wi,e=new Wi,i=new Wi,s=new Wi,r=new Wi,a=new Wi){this.planes=[t,e,i,s,r,a]}set(t,e,i,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Di,i=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],d=r[5],u=r[6],p=r[7],m=r[8],x=r[9],f=r[10],g=r[11],v=r[12],y=r[13],b=r[14],S=r[15];if(s[0].setComponents(c-a,p-h,g-m,S-v).normalize(),s[1].setComponents(c+a,p+h,g+m,S+v).normalize(),s[2].setComponents(c+o,p+d,g+x,S+y).normalize(),s[3].setComponents(c-o,p-d,g-x,S-y).normalize(),i)s[4].setComponents(l,u,f,b).normalize(),s[5].setComponents(c-l,p-u,g-f,S-b).normalize();else if(s[4].setComponents(c-l,p-u,g-f,S-b).normalize(),e===Di)s[5].setComponents(c+l,p+u,g+f,S+b).normalize();else if(e===ir)s[5].setComponents(l,u,f,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),_s.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),_s.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(_s)}intersectsSprite(t){_s.center.set(0,0,0);let e=y0.distanceTo(t.center);return _s.radius=.7071067811865476+e,_s.applyMatrix4(t.matrixWorld),this.intersectsSphere(_s)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(zo.x=s.normal.x>0?t.max.x:t.min.x,zo.y=s.normal.y>0?t.max.y:t.min.y,zo.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(zo)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},cf=new ae,ul=class n{constructor(){this.coordinateSystem=Di,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,i=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];cf.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new Jn),i[s].setFromProjectionMatrix(cf,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,i=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Jn),e[s].copy(i[s]);return this._count=t._count,this}clone(){return new n().copy(this)}};var ur=class extends Ni{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ut(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},dl=new L,fl=new L,hf=new ae,Zr=new hr,ko=new fn,Hh=new L,uf=new L,pl=class extends Fe{constructor(t=new ue,e=new ur){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[0];for(let s=1,r=e.count;s<r;s++)dl.fromBufferAttribute(e,s-1),fl.fromBufferAttribute(e,s),i[s]=i[s-1],i[s]+=dl.distanceTo(fl);t.setAttribute("lineDistance",new Ot(i,1))}else Ht("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),ko.copy(i.boundingSphere),ko.applyMatrix4(s),ko.radius+=r,t.ray.intersectsSphere(ko)===!1)return;hf.copy(s).invert(),Zr.copy(t.ray).applyMatrix4(hf);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=this.isLineSegments?2:1,h=i.index,u=i.attributes.position;if(h!==null){let p=Math.max(0,a.start),m=Math.min(h.count,a.start+a.count);for(let x=p,f=m-1;x<f;x+=c){let g=h.getX(x),v=h.getX(x+1),y=Ho(this,t,Zr,l,g,v,x);y&&e.push(y)}if(this.isLineLoop){let x=h.getX(m-1),f=h.getX(p),g=Ho(this,t,Zr,l,x,f,m-1);g&&e.push(g)}}else{let p=Math.max(0,a.start),m=Math.min(u.count,a.start+a.count);for(let x=p,f=m-1;x<f;x+=c){let g=Ho(this,t,Zr,l,x,x+1,x);g&&e.push(g)}if(this.isLineLoop){let x=Ho(this,t,Zr,l,m-1,p,m-1);x&&e.push(x)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Ho(n,t,e,i,s,r,a){let o=n.geometry.attributes.position;if(dl.fromBufferAttribute(o,s),fl.fromBufferAttribute(o,r),e.distanceSqToSegment(dl,fl,Hh,uf)>i)return;Hh.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(Hh);if(!(c<t.near||c>t.far))return{distance:c,point:uf.clone().applyMatrix4(n.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:n}}var df=new L,ff=new L,la=class extends pl{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[];for(let s=0,r=e.count;s<r;s+=2)df.fromBufferAttribute(e,s),ff.fromBufferAttribute(e,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+df.distanceTo(ff);t.setAttribute("lineDistance",new Ot(i,1))}else Ht("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Yi=class extends Ni{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ut(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},pf=new ae,Jh=new hr,Go=new fn,Vo=new L,mn=class extends Fe{constructor(t=new ue,e=new Yi){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Go.copy(i.boundingSphere),Go.applyMatrix4(s),Go.radius+=r,t.ray.intersectsSphere(Go)===!1)return;pf.copy(s).invert(),Jh.copy(t.ray).applyMatrix4(pf);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=i.index,d=i.attributes.position;if(c!==null){let u=Math.max(0,a.start),p=Math.min(c.count,a.start+a.count);for(let m=u,x=p;m<x;m++){let f=c.getX(m);Vo.fromBufferAttribute(d,f),mf(Vo,f,l,s,t,e,this)}}else{let u=Math.max(0,a.start),p=Math.min(d.count,a.start+a.count);for(let m=u,x=p;m<x;m++)Vo.fromBufferAttribute(d,m),mf(Vo,m,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function mf(n,t,e,i,s,r,a){let o=Jh.distanceSqToPoint(n);if(o<e){let l=new L;Jh.closestPointToPoint(n,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var ca=class extends fi{constructor(t=[],e=kn,i,s,r,a,o,l,c,h){super(t,e,i,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Ui=class extends fi{constructor(t,e,i,s,r,a,o,l,c){super(t,e,i,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Bn=class extends fi{constructor(t,e,i=Ki,s,r,a,o=Le,l=Le,c,h=hn,d=1){if(h!==hn&&h!==xn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:d};super(u,s,r,a,o,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new sr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},ha=class extends Bn{constructor(t,e=Ki,i=kn,s,r,a=Le,o=Le,l,c=hn){let h={width:t,height:t,depth:1},d=[h,h,h,h,h,h];super(t,t,e,i,s,r,a,o,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},ua=class extends fi{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},ri=class n extends ue{constructor(t=1,e=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],d=[],u=0,p=0;m("z","y","x",-1,-1,i,e,t,a,r,0),m("z","y","x",1,-1,i,e,-t,a,r,1),m("x","z","y",1,1,t,i,e,s,a,2),m("x","z","y",1,-1,t,i,-e,s,a,3),m("x","y","z",1,-1,t,e,i,s,r,4),m("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new Ot(c,3)),this.setAttribute("normal",new Ot(h,3)),this.setAttribute("uv",new Ot(d,2));function m(x,f,g,v,y,b,S,M,_,w,C){let A=b/_,P=S/w,B=b/2,U=S/2,z=M/2,X=_+1,D=w+1,N=0,k=0,H=new L;for(let q=0;q<D;q++){let tt=q*P-U;for(let bt=0;bt<X;bt++){let Pt=bt*A-B;H[x]=Pt*v,H[f]=tt*y,H[g]=z,c.push(H.x,H.y,H.z),H[x]=0,H[f]=0,H[g]=M>0?1:-1,h.push(H.x,H.y,H.z),d.push(bt/_),d.push(1-q/w),N+=1}}for(let q=0;q<w;q++)for(let tt=0;tt<_;tt++){let bt=u+tt+X*q,Pt=u+tt+X*(q+1),Y=u+(tt+1)+X*(q+1),gt=u+(tt+1)+X*q;l.push(bt,Pt,gt),l.push(Pt,Y,gt),k+=6}o.addGroup(p,k,C),p+=k,u+=N}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},zn=class n extends ue{constructor(t=1,e=1,i=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:i,radialSegments:s,heightSegments:r},e=Math.max(0,e),i=Math.max(1,Math.floor(i)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let a=[],o=[],l=[],c=[],h=e/2,d=Math.PI/2*t,u=e,p=2*d+u,m=i*2+r,x=s+1,f=new L,g=new L;for(let v=0;v<=m;v++){let y=0,b=0,S=0,M=0;if(v<=i){let C=v/i,A=C*Math.PI/2;b=-h-t*Math.cos(A),S=t*Math.sin(A),M=-t*Math.cos(A),y=C*d}else if(v<=i+r){let C=(v-i)/r;b=-h+C*e,S=t,M=0,y=d+C*u}else{let C=(v-i-r)/i,A=C*Math.PI/2;b=h+t*Math.sin(A),S=t*Math.cos(A),M=t*Math.sin(A),y=d+u+C*d}let _=Math.max(0,Math.min(1,y/p)),w=0;v===0?w=-.5/s:v===m&&(w=.5/s);for(let C=0;C<=s;C++){let A=C/s,P=A*Math.PI*2,B=Math.sin(P),U=Math.cos(P);g.x=-S*U,g.y=b,g.z=S*B,o.push(g.x,g.y,g.z),f.set(-S*U,M,S*B),f.normalize(),l.push(f.x,f.y,f.z),c.push(A+w,_)}if(v>0){let C=(v-1)*x;for(let A=0;A<s;A++){let P=C+A,B=C+A+1,U=v*x+A,z=v*x+A+1;a.push(P,B,U),a.push(B,z,U)}}}this.setIndex(a),this.setAttribute("position",new Ot(o,3)),this.setAttribute("normal",new Ot(l,3)),this.setAttribute("uv",new Ot(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},Ms=class n extends ue{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],l=[],c=new L,h=new st;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let d=0,u=3;d<=e;d++,u+=3){let p=i+d/e*s;c.x=t*Math.cos(p),c.y=t*Math.sin(p),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[u]/t+1)/2,h.y=(a[u+1]/t+1)/2,l.push(h.x,h.y)}for(let d=1;d<=e;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new Ot(a,3)),this.setAttribute("normal",new Ot(o,3)),this.setAttribute("uv",new Ot(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.segments,t.thetaStart,t.thetaLength)}},De=class n extends ue{constructor(t=1,e=1,i=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],d=[],u=[],p=[],m=0,x=[],f=i/2,g=0;v(),a===!1&&(t>0&&y(!0),e>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new Ot(d,3)),this.setAttribute("normal",new Ot(u,3)),this.setAttribute("uv",new Ot(p,2));function v(){let b=new L,S=new L,M=0,_=(e-t)/i;for(let w=0;w<=r;w++){let C=[],A=w/r,P=A*(e-t)+t;for(let B=0;B<=s;B++){let U=B/s,z=U*l+o,X=Math.sin(z),D=Math.cos(z);S.x=P*X,S.y=-A*i+f,S.z=P*D,d.push(S.x,S.y,S.z),b.set(X,_,D).normalize(),u.push(b.x,b.y,b.z),p.push(U,1-A),C.push(m++)}x.push(C)}for(let w=0;w<s;w++)for(let C=0;C<r;C++){let A=x[C][w],P=x[C+1][w],B=x[C+1][w+1],U=x[C][w+1];(t>0||C!==0)&&(h.push(A,P,U),M+=3),(e>0||C!==r-1)&&(h.push(P,B,U),M+=3)}c.addGroup(g,M,0),g+=M}function y(b){let S=m,M=new st,_=new L,w=0,C=b===!0?t:e,A=b===!0?1:-1;for(let B=1;B<=s;B++)d.push(0,f*A,0),u.push(0,A,0),p.push(.5,.5),m++;let P=m;for(let B=0;B<=s;B++){let z=B/s*l+o,X=Math.cos(z),D=Math.sin(z);_.x=C*D,_.y=f*A,_.z=C*X,d.push(_.x,_.y,_.z),u.push(0,A,0),M.x=X*.5+.5,M.y=D*.5*A+.5,p.push(M.x,M.y),m++}for(let B=0;B<s;B++){let U=S+B,z=P+B;b===!0?h.push(z,z+1,U):h.push(z+1,z,U),w+=3}c.addGroup(g,w,b===!0?1:2),g+=w}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Zi=class n extends De{constructor(t=1,e=1,i=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,i,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new n(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},ml=class n extends ue{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};let r=[],a=[];o(s),c(i),h(),this.setAttribute("position",new Ot(r,3)),this.setAttribute("normal",new Ot(r.slice(),3)),this.setAttribute("uv",new Ot(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(v){let y=new L,b=new L,S=new L;for(let M=0;M<e.length;M+=3)p(e[M+0],y),p(e[M+1],b),p(e[M+2],S),l(y,b,S,v)}function l(v,y,b,S){let M=S+1,_=[];for(let w=0;w<=M;w++){_[w]=[];let C=v.clone().lerp(b,w/M),A=y.clone().lerp(b,w/M),P=M-w;for(let B=0;B<=P;B++)B===0&&w===M?_[w][B]=C:_[w][B]=C.clone().lerp(A,B/P)}for(let w=0;w<M;w++)for(let C=0;C<2*(M-w)-1;C++){let A=Math.floor(C/2);C%2===0?(u(_[w][A+1]),u(_[w+1][A]),u(_[w][A])):(u(_[w][A+1]),u(_[w+1][A+1]),u(_[w+1][A]))}}function c(v){let y=new L;for(let b=0;b<r.length;b+=3)y.x=r[b+0],y.y=r[b+1],y.z=r[b+2],y.normalize().multiplyScalar(v),r[b+0]=y.x,r[b+1]=y.y,r[b+2]=y.z}function h(){let v=new L;for(let y=0;y<r.length;y+=3){v.x=r[y+0],v.y=r[y+1],v.z=r[y+2];let b=f(v)/2/Math.PI+.5,S=g(v)/Math.PI+.5;a.push(b,1-S)}m(),d()}function d(){for(let v=0;v<a.length;v+=6){let y=a[v+0],b=a[v+2],S=a[v+4],M=Math.max(y,b,S),_=Math.min(y,b,S);M>.9&&_<.1&&(y<.2&&(a[v+0]+=1),b<.2&&(a[v+2]+=1),S<.2&&(a[v+4]+=1))}}function u(v){r.push(v.x,v.y,v.z)}function p(v,y){let b=v*3;y.x=t[b+0],y.y=t[b+1],y.z=t[b+2]}function m(){let v=new L,y=new L,b=new L,S=new L,M=new st,_=new st,w=new st;for(let C=0,A=0;C<r.length;C+=9,A+=6){v.set(r[C+0],r[C+1],r[C+2]),y.set(r[C+3],r[C+4],r[C+5]),b.set(r[C+6],r[C+7],r[C+8]),M.set(a[A+0],a[A+1]),_.set(a[A+2],a[A+3]),w.set(a[A+4],a[A+5]),S.copy(v).add(y).add(b).divideScalar(3);let P=f(S);x(M,A+0,v,P),x(_,A+2,y,P),x(w,A+4,b,P)}}function x(v,y,b,S){S<0&&v.x===1&&(a[y]=v.x-1),b.x===0&&b.z===0&&(a[y]=S/2/Math.PI+.5)}function f(v){return Math.atan2(v.z,-v.x)}function g(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.vertices,t.indices,t.radius,t.detail)}};var Ai=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Ht("Curve: .getPoint() not implemented.")}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)i=this.getPoint(a/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let i=this.getLengths(),s=0,r=i.length,a;e?a=e:a=t*i[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=i[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===a)return s/(r-1);let h=i[s],u=i[s+1]-h,p=(a-h)/u;return(s+p)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new st:new L);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){let i=new L,s=[],r=[],a=[],o=new L,l=new ae;for(let p=0;p<=t;p++){let m=p/t;s[p]=this.getTangentAt(m,new L)}r[0]=new L,a[0]=new L;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),d=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=c&&(c=h,i.set(1,0,0)),d<=c&&(c=d,i.set(0,1,0)),u<=c&&i.set(0,0,1),o.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let p=1;p<=t;p++){if(r[p]=r[p-1].clone(),a[p]=a[p-1].clone(),o.crossVectors(s[p-1],s[p]),o.length()>Number.EPSILON){o.normalize();let m=Math.acos(jt(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(l.makeRotationAxis(o,m))}a[p].crossVectors(s[p],r[p])}if(e===!0){let p=Math.acos(jt(r[0].dot(r[t]),-1,1));p/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(p=-p);for(let m=1;m<=t;m++)r[m].applyMatrix4(l.makeRotationAxis(s[m],p*m)),a[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},dr=class extends Ai{constructor(t=0,e=0,i=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new st){let i=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),u=l-this.aX,p=c-this.aY;l=u*h-p*d+this.aX,c=u*d+p*h+this.aY}return i.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},gl=class extends dr{constructor(t,e,i,s,r,a){super(t,e,i,i,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Cu(){let n=0,t=0,e=0,i=0;function s(r,a,o,l){n=r,t=o,e=-3*r+3*a-2*o-l,i=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,d){let u=(a-r)/c-(o-r)/(c+h)+(o-a)/h,p=(o-a)/h-(l-a)/(h+d)+(l-o)/d;u*=h,p*=h,s(a,o,u,p)},calc:function(r){let a=r*r,o=a*r;return n+t*r+e*a+i*o}}}var gf=new L,xf=new L,Gh=new Cu,Vh=new Cu,Wh=new Cu,xl=class extends Ai{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new L){let i=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(xf.subVectors(s[0],s[1]).add(s[0]),c=xf);let d=s[o%r],u=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(gf.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=gf),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,m=Math.pow(c.distanceToSquared(d),p),x=Math.pow(d.distanceToSquared(u),p),f=Math.pow(u.distanceToSquared(h),p);x<1e-4&&(x=1),m<1e-4&&(m=x),f<1e-4&&(f=x),Gh.initNonuniformCatmullRom(c.x,d.x,u.x,h.x,m,x,f),Vh.initNonuniformCatmullRom(c.y,d.y,u.y,h.y,m,x,f),Wh.initNonuniformCatmullRom(c.z,d.z,u.z,h.z,m,x,f)}else this.curveType==="catmullrom"&&(Gh.initCatmullRom(c.x,d.x,u.x,h.x,this.tension),Vh.initCatmullRom(c.y,d.y,u.y,h.y,this.tension),Wh.initCatmullRom(c.z,d.z,u.z,h.z,this.tension));return i.set(Gh.calc(l),Vh.calc(l),Wh.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new L().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function _f(n,t,e,i,s){let r=(i-t)*.5,a=(s-e)*.5,o=n*n,l=n*o;return(2*e-2*i+r+a)*l+(-3*e+3*i-2*r-a)*o+r*n+e}function b0(n,t){let e=1-n;return e*e*t}function M0(n,t){return 2*(1-n)*n*t}function S0(n,t){return n*n*t}function Kr(n,t,e,i){return b0(n,t)+M0(n,e)+S0(n,i)}function w0(n,t){let e=1-n;return e*e*e*t}function E0(n,t){let e=1-n;return 3*e*e*n*t}function T0(n,t){return 3*(1-n)*n*n*t}function A0(n,t){return n*n*n*t}function jr(n,t,e,i,s){return w0(n,t)+E0(n,e)+T0(n,i)+A0(n,s)}var da=class extends Ai{constructor(t=new st,e=new st,i=new st,s=new st){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new st){let i=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(jr(t,s.x,r.x,a.x,o.x),jr(t,s.y,r.y,a.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},_l=class extends Ai{constructor(t=new L,e=new L,i=new L,s=new L){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new L){let i=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(jr(t,s.x,r.x,a.x,o.x),jr(t,s.y,r.y,a.y,o.y),jr(t,s.z,r.z,a.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},fa=class extends Ai{constructor(t=new st,e=new st){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new st){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new st){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},vl=class extends Ai{constructor(t=new L,e=new L){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new L){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new L){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},pa=class extends Ai{constructor(t=new st,e=new st,i=new st){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new st){let i=e,s=this.v0,r=this.v1,a=this.v2;return i.set(Kr(t,s.x,r.x,a.x),Kr(t,s.y,r.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},yl=class extends Ai{constructor(t=new L,e=new L,i=new L){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new L){let i=e,s=this.v0,r=this.v1,a=this.v2;return i.set(Kr(t,s.x,r.x,a.x),Kr(t,s.y,r.y,a.y),Kr(t,s.z,r.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ma=class extends Ai{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new st){let i=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],d=s[a>s.length-3?s.length-1:a+2];return i.set(_f(o,l.x,c.x,h.x,d.x),_f(o,l.y,c.y,h.y,d.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new st().fromArray(s))}return this}},Kh=Object.freeze({__proto__:null,ArcCurve:gl,CatmullRomCurve3:xl,CubicBezierCurve:da,CubicBezierCurve3:_l,EllipseCurve:dr,LineCurve:fa,LineCurve3:vl,QuadraticBezierCurve:pa,QuadraticBezierCurve3:yl,SplineCurve:ma}),bl=class extends Ai{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Kh[i](e,t))}return this}getPoint(t,e){let i=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let a=s[r]-i,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let i=0,s=this.curves.length;i<s;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],i;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];i&&i.equals(h)||(e.push(h),i=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(new Kh[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},ga=class extends bl{constructor(t){super(),this.type="Path",this.currentPoint=new st,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let i=new fa(this.currentPoint.clone(),new st(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,s){let r=new pa(this.currentPoint.clone(),new st(t,e),new st(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(t,e,i,s,r,a){let o=new da(this.currentPoint.clone(),new st(t,e),new st(i,s),new st(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),i=new ma(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,i,s,r,a),this}absarc(t,e,i,s,r,a){return this.absellipse(t,e,i,i,s,r,a),this}ellipse(t,e,i,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,i,s,r,a,o,l),this}absellipse(t,e,i,s,r,a,o,l){let c=new dr(t,e,i,s,r,a,o,l);if(this.curves.length>0){let d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},fr=class extends ga{constructor(t){super(t),this.uuid=ss(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let i=0,s=this.holes.length;i<s;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(new ga().fromJSON(s))}return this}};function R0(n,t,e=2){let i=t&&t.length,s=i?t[0]*e:n.length,r=pp(n,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(i&&(r=D0(n,t,r,e)),n.length>80*e){o=n[0],l=n[1];let h=o,d=l;for(let u=e;u<s;u+=e){let p=n[u],m=n[u+1];p<o&&(o=p),m<l&&(l=m),p>h&&(h=p),m>d&&(d=m)}c=Math.max(h-o,d-l),c=c!==0?32767/c:0}return xa(r,a,e,o,l,c,0),a}function pp(n,t,e,i,s){let r;if(s===W0(n,t,e,i)>0)for(let a=t;a<e;a+=i)r=vf(a/i|0,n[a],n[a+1],r);else for(let a=e-i;a>=t;a-=i)r=vf(a/i|0,n[a],n[a+1],r);return r&&pr(r,r.next)&&(va(r),r=r.next),r}function Ss(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(pr(e,e.next)||Pe(e.prev,e,e.next)===0)){if(va(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function xa(n,t,e,i,s,r,a){if(!n)return;!a&&r&&B0(n,i,s,r);let o=n;for(;n.prev!==n.next;){let l=n.prev,c=n.next;if(r?I0(n,i,s,r):C0(n)){t.push(l.i,n.i,c.i),va(n),n=c.next,o=c.next;continue}if(n=c,n===o){a?a===1?(n=P0(Ss(n),t),xa(n,t,e,i,s,r,2)):a===2&&L0(n,t,e,i,s,r):xa(Ss(n),t,e,i,s,r,1);break}}}function C0(n){let t=n.prev,e=n,i=n.next;if(Pe(t,e,i)>=0)return!1;let s=t.x,r=e.x,a=i.x,o=t.y,l=e.y,c=i.y,h=Math.min(s,r,a),d=Math.min(o,l,c),u=Math.max(s,r,a),p=Math.max(o,l,c),m=i.next;for(;m!==t;){if(m.x>=h&&m.x<=u&&m.y>=d&&m.y<=p&&Jr(s,o,r,l,a,c,m.x,m.y)&&Pe(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function I0(n,t,e,i){let s=n.prev,r=n,a=n.next;if(Pe(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,d=r.y,u=a.y,p=Math.min(o,l,c),m=Math.min(h,d,u),x=Math.max(o,l,c),f=Math.max(h,d,u),g=jh(p,m,t,e,i),v=jh(x,f,t,e,i),y=n.prevZ,b=n.nextZ;for(;y&&y.z>=g&&b&&b.z<=v;){if(y.x>=p&&y.x<=x&&y.y>=m&&y.y<=f&&y!==s&&y!==a&&Jr(o,h,l,d,c,u,y.x,y.y)&&Pe(y.prev,y,y.next)>=0||(y=y.prevZ,b.x>=p&&b.x<=x&&b.y>=m&&b.y<=f&&b!==s&&b!==a&&Jr(o,h,l,d,c,u,b.x,b.y)&&Pe(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;y&&y.z>=g;){if(y.x>=p&&y.x<=x&&y.y>=m&&y.y<=f&&y!==s&&y!==a&&Jr(o,h,l,d,c,u,y.x,y.y)&&Pe(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;b&&b.z<=v;){if(b.x>=p&&b.x<=x&&b.y>=m&&b.y<=f&&b!==s&&b!==a&&Jr(o,h,l,d,c,u,b.x,b.y)&&Pe(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function P0(n,t){let e=n;do{let i=e.prev,s=e.next.next;!pr(i,s)&&gp(i,e,e.next,s)&&_a(i,s)&&_a(s,i)&&(t.push(i.i,e.i,s.i),va(e),va(e.next),e=n=s),e=e.next}while(e!==n);return Ss(e)}function L0(n,t,e,i,s,r){let a=n;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&H0(a,o)){let l=xp(a,o);a=Ss(a,a.next),l=Ss(l,l.next),xa(a,t,e,i,s,r,0),xa(l,t,e,i,s,r,0);return}o=o.next}a=a.next}while(a!==n)}function D0(n,t,e,i){let s=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*i,l=r<a-1?t[r+1]*i:n.length,c=pp(n,o,l,i,!1);c===c.next&&(c.steiner=!0),s.push(k0(c))}s.sort(N0);for(let r=0;r<s.length;r++)e=U0(s[r],e);return e}function N0(n,t){let e=n.x-t.x;if(e===0&&(e=n.y-t.y,e===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=i-s}return e}function U0(n,t){let e=F0(n,t);if(!e)return t;let i=xp(e,n);return Ss(i,i.next),Ss(e,e.next)}function F0(n,t){let e=t,i=n.x,s=n.y,r=-1/0,a;if(pr(n,e))return e;do{if(pr(n,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let d=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=i&&d>r&&(r=d,a=e.x<e.next.x?e:e.next,d===i))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;e=a;do{if(i>=e.x&&e.x>=l&&i!==e.x&&mp(s<c?i:r,s,l,c,s<c?r:i,s,e.x,e.y)){let d=Math.abs(s-e.y)/(i-e.x);_a(e,n)&&(d<h||d===h&&(e.x>a.x||e.x===a.x&&O0(a,e)))&&(a=e,h=d)}e=e.next}while(e!==o);return a}function O0(n,t){return Pe(n.prev,n,t.prev)<0&&Pe(t.next,n,n.next)<0}function B0(n,t,e,i){let s=n;do s.z===0&&(s.z=jh(s.x,s.y,t,e,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,z0(s)}function z0(n){let t,e=1;do{let i=n,s;n=null;let r=null;for(t=0;i;){t++;let a=i,o=0;for(let c=0;c<e&&(o++,a=a.nextZ,!!a);c++);let l=e;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||i.z<=a.z)?(s=i,i=i.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=a}r.nextZ=null,e*=2}while(t>1);return n}function jh(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function k0(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function mp(n,t,e,i,s,r,a,o){return(s-a)*(t-o)>=(n-a)*(r-o)&&(n-a)*(i-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(i-o)}function Jr(n,t,e,i,s,r,a,o){return!(n===a&&t===o)&&mp(n,t,e,i,s,r,a,o)}function H0(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!G0(n,t)&&(_a(n,t)&&_a(t,n)&&V0(n,t)&&(Pe(n.prev,n,t.prev)||Pe(n,t.prev,t))||pr(n,t)&&Pe(n.prev,n,n.next)>0&&Pe(t.prev,t,t.next)>0)}function Pe(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function pr(n,t){return n.x===t.x&&n.y===t.y}function gp(n,t,e,i){let s=Xo(Pe(n,t,e)),r=Xo(Pe(n,t,i)),a=Xo(Pe(e,i,n)),o=Xo(Pe(e,i,t));return!!(s!==r&&a!==o||s===0&&Wo(n,e,t)||r===0&&Wo(n,i,t)||a===0&&Wo(e,n,i)||o===0&&Wo(e,t,i))}function Wo(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function Xo(n){return n>0?1:n<0?-1:0}function G0(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&gp(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function _a(n,t){return Pe(n.prev,n,n.next)<0?Pe(n,t,n.next)>=0&&Pe(n,n.prev,t)>=0:Pe(n,t,n.prev)<0||Pe(n,n.next,t)<0}function V0(n,t){let e=n,i=!1,s=(n.x+t.x)/2,r=(n.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function xp(n,t){let e=Qh(n.i,n.x,n.y),i=Qh(t.i,t.x,t.y),s=n.next,r=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function vf(n,t,e,i){let s=Qh(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function va(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Qh(n,t,e){return{i:n,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function W0(n,t,e,i){let s=0;for(let r=t,a=e-i;r<e;r+=i)s+=(n[a]-n[r])*(n[r+1]+n[a+1]),a=r;return s}var tu=class{static triangulate(t,e,i=2){return R0(t,e,i)}},vs=class n{static area(t){let e=t.length,i=0;for(let s=e-1,r=0;r<e;s=r++)i+=t[s].x*t[r].y-t[r].x*t[s].y;return i*.5}static isClockWise(t){return n.area(t)<0}static triangulateShape(t,e){let i=[],s=[],r=[];yf(t),bf(i,t);let a=t.length;e.forEach(yf);for(let l=0;l<e.length;l++)s.push(a),a+=e[l].length,bf(i,e[l]);let o=tu.triangulate(i,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function yf(n){let t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function bf(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}var ya=class n extends ue{constructor(t=new fr([new st(.5,.5),new st(-.5,.5),new st(-.5,-.5),new st(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let i=this,s=[],r=[];for(let o=0,l=t.length;o<l;o++){let c=t[o];a(c)}this.setAttribute("position",new Ot(s,3)),this.setAttribute("uv",new Ot(r,2)),this.computeVertexNormals();function a(o){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,d=e.depth!==void 0?e.depth:1,u=e.bevelEnabled!==void 0?e.bevelEnabled:!0,p=e.bevelThickness!==void 0?e.bevelThickness:.2,m=e.bevelSize!==void 0?e.bevelSize:p-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,f=e.bevelSegments!==void 0?e.bevelSegments:3,g=e.extrudePath,v=e.UVGenerator!==void 0?e.UVGenerator:X0,y,b=!1,S,M,_,w;if(g){y=g.getSpacedPoints(h),b=!0,u=!1;let Q=g.isCatmullRomCurve3?g.closed:!1;S=g.computeFrenetFrames(h,Q),M=new L,_=new L,w=new L}u||(f=0,p=0,m=0,x=0);let C=o.extractPoints(c),A=C.shape,P=C.holes;!vs.isClockWise(A)&&(A=A.reverse());for(let Q=0,ct=P.length;Q<ct;Q++){let at=P[Q];vs.isClockWise(at)&&(P[Q]=at.reverse())}function U(Q){let at=10000000000000001e-36,St=Q[0];for(let pt=1;pt<=Q.length;pt++){let qt=pt%Q.length,It=Q[qt],te=It.x-St.x,ne=It.y-St.y,fe=te*te+ne*ne,O=Math.max(Math.abs(It.x),Math.abs(It.y),Math.abs(St.x),Math.abs(St.y)),Be=at*O*O;if(fe<=Be){Q.splice(qt,1),pt--;continue}St=It}}U(A),P.forEach(U);let z=P.length,X=A;for(let Q=0;Q<z;Q++){let ct=P[Q];A=A.concat(ct)}function D(Q,ct,at){return ct||kt("ExtrudeGeometry: vec does not exist"),Q.clone().addScaledVector(ct,at)}let N=A.length;function k(Q,ct,at){let St,pt,qt,It=Q.x-ct.x,te=Q.y-ct.y,ne=at.x-Q.x,fe=at.y-Q.y,O=It*It+te*te,Be=It*fe-te*ne;if(Math.abs(Be)>Number.EPSILON){let ee=Math.sqrt(O),ve=Math.sqrt(ne*ne+fe*fe),ot=ct.x-te/ee,Ne=ct.y+It/ee,zt=at.x-fe/ve,Wt=at.y+ne/ve,R=((zt-ot)*fe-(Wt-Ne)*ne)/(It*fe-te*ne);St=ot+It*R-Q.x,pt=Ne+te*R-Q.y;let E=St*St+pt*pt;if(E<=2)return new st(St,pt);qt=Math.sqrt(E/2)}else{let ee=!1;It>Number.EPSILON?ne>Number.EPSILON&&(ee=!0):It<-Number.EPSILON?ne<-Number.EPSILON&&(ee=!0):Math.sign(te)===Math.sign(fe)&&(ee=!0),ee?(St=-te,pt=It,qt=Math.sqrt(O)):(St=It,pt=te,qt=Math.sqrt(O/2))}return new st(St/qt,pt/qt)}let H=[];for(let Q=0,ct=X.length,at=ct-1,St=Q+1;Q<ct;Q++,at++,St++)at===ct&&(at=0),St===ct&&(St=0),H[Q]=k(X[Q],X[at],X[St]);let q=[],tt,bt=H.concat();for(let Q=0,ct=z;Q<ct;Q++){let at=P[Q];tt=[];for(let St=0,pt=at.length,qt=pt-1,It=St+1;St<pt;St++,qt++,It++)qt===pt&&(qt=0),It===pt&&(It=0),tt[St]=k(at[St],at[qt],at[It]);q.push(tt),bt=bt.concat(tt)}let Pt;if(f===0)Pt=vs.triangulateShape(X,P);else{let Q=[],ct=[];for(let at=0;at<f;at++){let St=at/f,pt=p*Math.cos(St*Math.PI/2),qt=m*Math.sin(St*Math.PI/2)+x;for(let It=0,te=X.length;It<te;It++){let ne=D(X[It],H[It],qt);Nt(ne.x,ne.y,-pt),St===0&&Q.push(ne)}for(let It=0,te=z;It<te;It++){let ne=P[It];tt=q[It];let fe=[];for(let O=0,Be=ne.length;O<Be;O++){let ee=D(ne[O],tt[O],qt);Nt(ee.x,ee.y,-pt),St===0&&fe.push(ee)}St===0&&ct.push(fe)}}Pt=vs.triangulateShape(Q,ct)}let Y=Pt.length,gt=m+x;for(let Q=0;Q<N;Q++){let ct=u?D(A[Q],bt[Q],gt):A[Q];b?(_.copy(S.normals[0]).multiplyScalar(ct.x),M.copy(S.binormals[0]).multiplyScalar(ct.y),w.copy(y[0]).add(_).add(M),Nt(w.x,w.y,w.z)):Nt(ct.x,ct.y,0)}for(let Q=1;Q<=h;Q++)for(let ct=0;ct<N;ct++){let at=u?D(A[ct],bt[ct],gt):A[ct];b?(_.copy(S.normals[Q]).multiplyScalar(at.x),M.copy(S.binormals[Q]).multiplyScalar(at.y),w.copy(y[Q]).add(_).add(M),Nt(w.x,w.y,w.z)):Nt(at.x,at.y,d/h*Q)}for(let Q=f-1;Q>=0;Q--){let ct=Q/f,at=p*Math.cos(ct*Math.PI/2),St=m*Math.sin(ct*Math.PI/2)+x;for(let pt=0,qt=X.length;pt<qt;pt++){let It=D(X[pt],H[pt],St);Nt(It.x,It.y,d+at)}for(let pt=0,qt=P.length;pt<qt;pt++){let It=P[pt];tt=q[pt];for(let te=0,ne=It.length;te<ne;te++){let fe=D(It[te],tt[te],St);b?Nt(fe.x,fe.y+y[h-1].y,y[h-1].x+at):Nt(fe.x,fe.y,d+at)}}}wt(),Dt();function wt(){let Q=s.length/3;if(u){let ct=0,at=N*ct;for(let St=0;St<Y;St++){let pt=Pt[St];Te(pt[2]+at,pt[1]+at,pt[0]+at)}ct=h+f*2,at=N*ct;for(let St=0;St<Y;St++){let pt=Pt[St];Te(pt[0]+at,pt[1]+at,pt[2]+at)}}else{for(let ct=0;ct<Y;ct++){let at=Pt[ct];Te(at[2],at[1],at[0])}for(let ct=0;ct<Y;ct++){let at=Pt[ct];Te(at[0]+N*h,at[1]+N*h,at[2]+N*h)}}i.addGroup(Q,s.length/3-Q,0)}function Dt(){let Q=s.length/3,ct=0;xt(X,ct),ct+=X.length;for(let at=0,St=P.length;at<St;at++){let pt=P[at];xt(pt,ct),ct+=pt.length}i.addGroup(Q,s.length/3-Q,1)}function xt(Q,ct){let at=Q.length;for(;--at>=0;){let St=at,pt=at-1;pt<0&&(pt=Q.length-1);for(let qt=0,It=h+f*2;qt<It;qt++){let te=N*qt,ne=N*(qt+1),fe=ct+St+te,O=ct+pt+te,Be=ct+pt+ne,ee=ct+St+ne;Bt(fe,O,Be,ee)}}}function Nt(Q,ct,at){l.push(Q),l.push(ct),l.push(at)}function Te(Q,ct,at){Kt(Q),Kt(ct),Kt(at);let St=s.length/3,pt=v.generateTopUV(i,s,St-3,St-2,St-1);ce(pt[0]),ce(pt[1]),ce(pt[2])}function Bt(Q,ct,at,St){Kt(Q),Kt(ct),Kt(St),Kt(ct),Kt(at),Kt(St);let pt=s.length/3,qt=v.generateSideWallUV(i,s,pt-6,pt-3,pt-2,pt-1);ce(qt[0]),ce(qt[1]),ce(qt[3]),ce(qt[1]),ce(qt[2]),ce(qt[3])}function Kt(Q){s.push(l[Q*3+0]),s.push(l[Q*3+1]),s.push(l[Q*3+2])}function ce(Q){r.push(Q.x),r.push(Q.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return q0(e,i,t)}static fromJSON(t,e){let i=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=e[t.shapes[r]];i.push(o)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Kh[s.type]().fromJSON(s)),new n(i,t.options)}},X0={generateTopUV:function(n,t,e,i,s){let r=t[e*3],a=t[e*3+1],o=t[i*3],l=t[i*3+1],c=t[s*3],h=t[s*3+1];return[new st(r,a),new st(o,l),new st(c,h)]},generateSideWallUV:function(n,t,e,i,s,r){let a=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[i*3],h=t[i*3+1],d=t[i*3+2],u=t[s*3],p=t[s*3+1],m=t[s*3+2],x=t[r*3],f=t[r*3+1],g=t[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new st(a,1-l),new st(c,1-d),new st(u,1-m),new st(x,1-g)]:[new st(o,1-l),new st(h,1-d),new st(p,1-m),new st(f,1-g)]}};function q0(n,t,e){if(e.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];e.shapes.push(r.uuid)}else e.shapes.push(n.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Kn=class n extends ml{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}},ws=class n extends ue{constructor(t=[new st(0,-.5),new st(.5,0),new st(0,.5)],e=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:s},e=Math.floor(e),s=jt(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],h=1/e,d=new L,u=new st,p=new L,m=new L,x=new L,f=0,g=0;for(let v=0;v<=t.length-1;v++)switch(v){case 0:f=t[v+1].x-t[v].x,g=t[v+1].y-t[v].y,p.x=g*1,p.y=-f,p.z=g*0,x.copy(p),p.normalize(),l.push(p.x,p.y,p.z);break;case t.length-1:x.normalize(),l.push(x.x,x.y,x.z);break;default:f=t[v+1].x-t[v].x,g=t[v+1].y-t[v].y,p.x=g*1,p.y=-f,p.z=g*0,m.copy(p),p.x+=x.x,p.y+=x.y,p.z+=x.z,p.normalize(),l.push(p.x,p.y,p.z),x.copy(m)}for(let v=0;v<=e;v++){let y=i+v*h*s,b=Math.sin(y),S=Math.cos(y);for(let M=0;M<=t.length-1;M++){d.x=t[M].x*b,d.y=t[M].y,d.z=t[M].x*S,a.push(d.x,d.y,d.z),u.x=v/e,u.y=M/(t.length-1),o.push(u.x,u.y);let _=l[3*M+0]*b,w=l[3*M+1],C=l[3*M+0]*S;c.push(_,w,C)}}for(let v=0;v<e;v++)for(let y=0;y<t.length-1;y++){let b=y+v*t.length,S=b,M=b+t.length,_=b+t.length+1,w=b+1;r.push(S,M,w),r.push(_,w,M)}this.setIndex(r),this.setAttribute("position",new Ot(a,3)),this.setAttribute("uv",new Ot(o,2)),this.setAttribute("normal",new Ot(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.points,t.segments,t.phiStart,t.phiLength)}};var je=class n extends ue{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(i),l=Math.floor(s),c=o+1,h=l+1,d=t/o,u=e/l,p=[],m=[],x=[],f=[];for(let g=0;g<h;g++){let v=g*u-a;for(let y=0;y<c;y++){let b=y*d-r;m.push(b,-v,0),x.push(0,0,1),f.push(y/o),f.push(1-g/l)}}for(let g=0;g<l;g++)for(let v=0;v<o;v++){let y=v+c*g,b=v+c*(g+1),S=v+1+c*(g+1),M=v+1+c*g;p.push(y,b,M),p.push(b,S,M)}this.setIndex(p),this.setAttribute("position",new Ot(m,3)),this.setAttribute("normal",new Ot(x,3)),this.setAttribute("uv",new Ot(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}};var _i=class n extends ue{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),c=0,h=[],d=new L,u=new L,p=[],m=[],x=[],f=[];for(let g=0;g<=i;g++){let v=[],y=g/i,b=a+y*o,S=t*Math.cos(b),M=Math.sqrt(t*t-S*S),_=0;g===0&&a===0?_=.5/e:g===i&&l===Math.PI&&(_=-.5/e);for(let w=0;w<=e;w++){let C=w/e,A=s+C*r;d.x=-M*Math.cos(A),d.y=S,d.z=M*Math.sin(A),m.push(d.x,d.y,d.z),u.copy(d).normalize(),x.push(u.x,u.y,u.z),f.push(C+_,1-y),v.push(c++)}h.push(v)}for(let g=0;g<i;g++)for(let v=0;v<e;v++){let y=h[g][v+1],b=h[g][v],S=h[g+1][v],M=h[g+1][v+1];(g!==0||a>0)&&p.push(y,b,M),(g!==i-1||l<Math.PI)&&p.push(b,S,M)}this.setIndex(p),this.setAttribute("position",new Ot(m,3)),this.setAttribute("normal",new Ot(x,3)),this.setAttribute("uv",new Ot(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Ji=class n extends ue{constructor(t=1,e=.4,i=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},i=Math.floor(i),s=Math.floor(s);let l=[],c=[],h=[],d=[],u=new L,p=new L,m=new L;for(let x=0;x<=i;x++){let f=a+x/i*o;for(let g=0;g<=s;g++){let v=g/s*r;p.x=(t+e*Math.cos(f))*Math.cos(v),p.y=(t+e*Math.cos(f))*Math.sin(v),p.z=e*Math.sin(f),c.push(p.x,p.y,p.z),u.x=t*Math.cos(v),u.y=t*Math.sin(v),m.subVectors(p,u).normalize(),h.push(m.x,m.y,m.z),d.push(g/s),d.push(x/i)}}for(let x=1;x<=i;x++)for(let f=1;f<=s;f++){let g=(s+1)*x+f-1,v=(s+1)*(x-1)+f-1,y=(s+1)*(x-1)+f,b=(s+1)*x+f;l.push(g,v,b),l.push(v,y,b)}this.setIndex(l),this.setAttribute("position",new Ot(c,3)),this.setAttribute("normal",new Ot(h,3)),this.setAttribute("uv",new Ot(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function Cs(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];if(Mf(s))s.isRenderTargetTexture?(Ht("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone();else if(Array.isArray(s))if(Mf(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][i]=r}else t[e][i]=s.slice();else t[e][i]=s}}return t}function ai(n){let t={};for(let e=0;e<n.length;e++){let i=Cs(n[e]);for(let s in i)t[s]=i[s]}return t}function Mf(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function $0(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function Iu(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:re.workingColorSpace}var _p={clone:Cs,merge:ai},Y0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Z0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,vi=class extends Ni{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Y0,this.fragmentShader=Z0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Cs(t.uniforms),this.uniformsGroups=$0(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let s=t.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=e[s.value]||null;break;case"c":this.uniforms[i].value=new Ut().setHex(s.value);break;case"v2":this.uniforms[i].value=new st().fromArray(s.value);break;case"v3":this.uniforms[i].value=new L().fromArray(s.value);break;case"v4":this.uniforms[i].value=new Me().fromArray(s.value);break;case"m3":this.uniforms[i].value=new Xt().fromArray(s.value);break;case"m4":this.uniforms[i].value=new ae().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Ml=class extends vi{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var pi=class extends Ni{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ut(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ut(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ba,this.normalScale=new st(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new qi,this.combine=zl,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Sl=class extends Ni{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=jf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},wl=class extends Ni{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},Ri=class extends Ni{constructor(t){super(),this.isMeshMatcapMaterial=!0,this.defines={MATCAP:""},this.type="MeshMatcapMaterial",this.color=new Ut(16777215),this.matcap=null,this.map=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ba,this.normalScale=new st(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={MATCAP:""},this.color.copy(t.color),this.matcap=t.matcap,this.map=t.map,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.alphaMap=t.alphaMap,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.flatShading=t.flatShading,this.fog=t.fog,this}};function Ks(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function qo(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var jn=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];i:{t:{let a;e:{n:if(!(t<s)){for(let o=i+2;;){if(s===void 0){if(t<r)break n;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=e[++i],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=e[--i-1],t>=r)break t}a=i,i=0;break e}break i}for(;i<a;){let o=i+a>>>1;t<e[o]?a=o:i=o+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=i[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},El=class extends jn{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:$h,endingEnd:$h}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Yh:r=t,o=2*e-i;break;case Zh:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Yh:a=t,l=2*i-e;break;case Zh:a=1,l=i+s[1]-s[0];break;default:a=t-1,l=e}let c=(i-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,p=this._weightNext,m=(i-e)/(s-e),x=m*m,f=x*m,g=-u*f+2*u*x-u*m,v=(1+u)*f+(-1.5-2*u)*x+(-.5+u)*m+1,y=(-1-p)*f+(1.5+p)*x+.5*m,b=p*f-p*x;for(let S=0;S!==o;++S)r[S]=g*a[h+S]+v*a[c+S]+y*a[l+S]+b*a[d+S];return r}},Tl=class extends jn{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(i-e)/(s-e),d=1-h;for(let u=0;u!==o;++u)r[u]=a[c+u]*d+a[l+u]*h;return r}},Al=class extends jn{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Rl=class extends jn{interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,d=this.outTangents;if(!h||!d){let m=(i-e)/(s-e),x=1-m;for(let f=0;f!==o;++f)r[f]=a[c+f]*x+a[l+f]*m;return r}let u=o*2,p=t-1;for(let m=0;m!==o;++m){let x=a[c+m],f=a[l+m],g=p*u+m*2,v=d[g],y=d[g+1],b=t*u+m*2,S=h[b],M=h[b+1],_=K0(i,e,v,S,s);r[m]=vp(_,x,y,M,f)}return r}};function vp(n,t,e,i,s){let r=1-n;return r*r*r*t+3*r*r*n*e+3*r*n*n*i+n*n*n*s}function J0(n,t,e,i,s){let r=1-n;return 3*r*r*(e-t)+6*r*n*(i-e)+3*n*n*(s-i)}function K0(n,t,e,i,s){let r=(n-t)/(s-t);for(let a=0;a<8;a++){let o=vp(r,t,e,i,s)-n;if(Math.abs(o)<1e-10)break;let l=J0(r,t,e,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var Ci=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Ks(e,this.TimeBufferType),this.values=Ks(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:Ks(t.times,Array),values:Ks(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s),qo(t.settings)&&(i.settings={inTangents:Ks(t.settings.inTangents,Array),outTangents:Ks(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Al(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Tl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new El(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Rl(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Qr:e=this.InterpolantFactoryMethodDiscrete;break;case al:e=this.InterpolantFactoryMethodLinear;break;case Jo:e=this.InterpolantFactoryMethodSmooth;break;case qh:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Ht("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Qr;case this.InterpolantFactoryMethodLinear:return al;case this.InterpolantFactoryMethodSmooth:return Jo;case this.InterpolantFactoryMethodBezier:return qh}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t;qo(this.settings)&&(Sf(this.settings.inTangents,t),Sf(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t;qo(this.settings)&&(wf(this.settings.inTangents,t),wf(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<t;)++r;for(;a!==-1&&i[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(kt("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(kt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){kt("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){kt("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&Qm(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){kt("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Jo,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let d=o*i,u=d-i,p=d+i;for(let m=0;m!==i;++m){let x=e[d+m];if(x!==e[u+m]||x!==e[p+m]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let d=o*i,u=a*i;for(let p=0;p!==i;++p)e[u+p]=e[d+p]}++a}}if(r>0){t[a]=t[r];for(let o=r*i,l=a*i,c=0;c!==i;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,qo(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Sf(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]+=t}function wf(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]*=t}Ci.prototype.ValueTypeName="";Ci.prototype.TimeBufferType=Float32Array;Ci.prototype.ValueBufferType=Float32Array;Ci.prototype.DefaultInterpolation=al;var Qn=class extends Ci{constructor(t,e,i){super(t,e,i)}};Qn.prototype.ValueTypeName="bool";Qn.prototype.ValueBufferType=Array;Qn.prototype.DefaultInterpolation=Qr;Qn.prototype.InterpolantFactoryMethodLinear=void 0;Qn.prototype.InterpolantFactoryMethodSmooth=void 0;var Cl=class extends Ci{constructor(t,e,i,s){super(t,e,i,s)}};Cl.prototype.ValueTypeName="color";var Il=class extends Ci{constructor(t,e,i,s){super(t,e,i,s)}};Il.prototype.ValueTypeName="number";var Pl=class extends jn{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-e)/(s-e),c=t*o;for(let h=c+o;c!==h;c+=4)Ei.slerpFlat(r,0,a,c-o,a,c,l);return r}},ba=class extends Ci{constructor(t,e,i,s){super(t,e,i,s)}InterpolantFactoryMethodLinear(t){return new Pl(this.times,this.values,this.getValueSize(),t)}};ba.prototype.ValueTypeName="quaternion";ba.prototype.InterpolantFactoryMethodSmooth=void 0;var ts=class extends Ci{constructor(t,e,i){super(t,e,i)}};ts.prototype.ValueTypeName="string";ts.prototype.ValueBufferType=Array;ts.prototype.DefaultInterpolation=Qr;ts.prototype.InterpolantFactoryMethodLinear=void 0;ts.prototype.InterpolantFactoryMethodSmooth=void 0;var Ll=class extends Ci{constructor(t,e,i,s){super(t,e,i,s)}};Ll.prototype.ValueTypeName="vector";var Dl=class{constructor(t,e,i){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=c.length;d<u;d+=2){let p=c[d],m=c[d+1];if(p.global&&(p.lastIndex=0),p.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},yp=new Dl,Nl=class{constructor(t){this.manager=t!==void 0?t:yp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Nl.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ma=class extends Fe{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Ut(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Sa=class extends Ma{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Fe.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ut(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Xh=new ae,Ef=new L,Tf=new L,Ul=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new st(512,512),this.mapType=yi,this.map=null,this.mapPass=null,this.matrix=new ae,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Jn,this._frameExtents=new st(1,1),this._viewportCount=1,this._viewports=[new Me(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Ef.setFromMatrixPosition(t.matrixWorld),e.position.copy(Ef),Tf.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Tf),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,i,s){Xh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),i.setFromProjectionMatrix(Xh,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===ir||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(Xh)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},$o=new L,Yo=new Ei,on=new L,wa=class extends Fe{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ae,this.projectionMatrix=new ae,this.projectionMatrixInverse=new ae,this.coordinateSystem=Di,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose($o,Yo,on),on.x===1&&on.y===1&&on.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose($o,Yo,on.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){let s=super.updateWorldMatrix(t,e,i);return this.matrixWorld.decompose($o,Yo,on),on.x===1&&on.y===1&&on.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose($o,Yo,on.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Zn=new L,Af=new st,Rf=new st,Ke=class extends wa{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=ol*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(xh*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ol*2*Math.atan(Math.tan(xh*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Zn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Zn.x,Zn.y).multiplyScalar(-t/Zn.z),Zn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Zn.x,Zn.y).multiplyScalar(-t/Zn.z)}getViewSize(t,e){return this.getViewBounds(t,Af,Rf),e.subVectors(Rf,Af)}setViewOffset(t,e,i,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(xh*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Ea=class extends wa{constructor(t=-1,e=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,a=i+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},eu=class extends Ul{constructor(){super(new Ea(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ta=class extends Ma{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Fe.DEFAULT_UP),this.updateMatrix(),this.target=new Fe,this.shadow=new eu}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Aa=class extends ue{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var js=-90,Qs=1,mr=class extends Fe{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Ke(js,Qs,t,e);s.layers=this.layers,this.add(s);let r=new Ke(js,Qs,t,e);r.layers=this.layers,this.add(r);let a=new Ke(js,Qs,t,e);a.layers=this.layers,this.add(a);let o=new Ke(js,Qs,t,e);o.layers=this.layers,this.add(o);let l=new Ke(js,Qs,t,e);l.layers=this.layers,this.add(l);let c=new Ke(js,Qs,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===Di)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===ir)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,d=t.getRenderTarget(),u=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let x=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let f=!1;t.isWebGLRenderer===!0?f=t.state.buffers.depth.getReversed():f=t.reversedDepthBuffer,t.setRenderTarget(i,0,s),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,1,s),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,2,s),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,3,s),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(i,4,s),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),i.texture.mipmapsAutoUpdate=x,t.setRenderTarget(i,5,s),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(d,u,p),t.xr.enabled=m,i.texture.needsPMREMUpdate=!0}},Fl=class extends Ke{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Pu="\\[\\]\\.:\\/",j0=new RegExp("["+Pu+"]","g"),Lu="[^"+Pu+"]",Q0="[^"+Pu.replace("\\.","")+"]",tg=/((?:WC+[\/:])*)/.source.replace("WC",Lu),eg=/(WCOD+)?/.source.replace("WCOD",Q0),ig=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Lu),ng=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Lu),sg=new RegExp("^"+tg+eg+ig+ng+"$"),rg=["material","materials","bones","map"],Zo=["__proto__","constructor","prototype"],iu=class{constructor(t,e,i){let s=i||Re.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},Re=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(j0,"")}static parseTrackName(t){let e=sg.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);rg.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=i(o.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Ht("PropertyBinding: No target node found for track: "+this.path+".");return}if(Zo.includes(i)||Zo.includes(e.objectIndex)||Zo.includes(s)||Zo.includes(r)){kt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){kt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){kt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){kt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){kt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){kt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){kt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){kt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;kt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){kt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){kt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){kt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Re.Composite=iu;Re.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Re.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Re.prototype.GetterByBindingType=[Re.prototype._getValue_direct,Re.prototype._getValue_array,Re.prototype._getValue_arrayElement,Re.prototype._getValue_toArray];Re.prototype.SetterByBindingTypeAndVersioning=[[Re.prototype._setValue_direct,Re.prototype._setValue_direct_setNeedsUpdate,Re.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Re.prototype._setValue_array,Re.prototype._setValue_array_setNeedsUpdate,Re.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Re.prototype._setValue_arrayElement,Re.prototype._setValue_arrayElement_setNeedsUpdate,Re.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Re.prototype._setValue_fromArray,Re.prototype._setValue_fromArray_setNeedsUpdate,Re.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Q1=new Float32Array(1);var Bu=class Bu{constructor(t,e,i,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=i,r[3]=s,this}};Bu.prototype.isMatrix2=!0;var nu=Bu;function Du(n,t,e,i){let s=ag(i);switch(e){case Mu:return n*t;case Wl:return n*t/s.components*s.byteLength;case Xl:return n*t/s.components*s.byteLength;case ns:return n*t*2/s.components*s.byteLength;case ql:return n*t*2/s.components*s.byteLength;case Su:return n*t*3/s.components*s.byteLength;case Qi:return n*t*4/s.components*s.byteLength;case $l:return n*t*4/s.components*s.byteLength;case La:case Da:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Na:case Ua:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Zl:case Kl:return Math.max(n,16)*Math.max(t,8)/4;case Yl:case Jl:return Math.max(n,8)*Math.max(t,8)/2;case jl:case Ql:case ec:case ic:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case tc:case Fa:case nc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case sc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case rc:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case ac:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case oc:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case lc:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case cc:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case hc:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case uc:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case dc:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case fc:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case pc:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case mc:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case gc:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case xc:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case _c:case vc:case yc:return Math.ceil(n/4)*Math.ceil(t/4)*16;case bc:case Mc:return Math.ceil(n/4)*Math.ceil(t/4)*8;case Oa:case Sc:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function ag(n){switch(n){case yi:case _u:return{byteLength:1,components:1};case _r:case vu:case ji:return{byteLength:2,components:1};case Gl:case Vl:return{byteLength:2,components:4};case Ki:case Hl:case mi:return{byteLength:4,components:1};case yu:case bu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Ht("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Gp(){let n=null,t=!1,e=null,i=null;function s(r,a){i=n.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&n!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function dg(n){let t=new WeakMap;function e(l,c){let h=l.array,d=l.usage,u=h.byteLength,p=n.createBuffer();n.bindBuffer(c,p),n.bufferData(c,h,d),l.onUploadCallback();let m;if(h instanceof Float32Array)m=n.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)m=n.HALF_FLOAT;else if(h instanceof Uint16Array)m=n.UNSIGNED_SHORT;else if(h instanceof Int16Array)m=n.SHORT;else if(h instanceof Uint32Array)m=n.UNSIGNED_INT;else if(h instanceof Int32Array)m=n.INT;else if(h instanceof Int8Array)m=n.BYTE;else if(h instanceof Uint8Array)m=n.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)m=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:p,type:m,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:u}}function i(l,c,h){let d=c.array,u=c.updateRanges;if(n.bindBuffer(h,l),u.length===0)n.bufferSubData(h,0,d);else{u.sort(s);let p=0;for(let m=1;m<u.length;m++){let x=u[p],f=u[m];f.start<=x.start+x.count+1?x.count=Math.max(x.count,f.start+f.count-x.start):(++p,u[p]=f)}u.length=p+1;for(let m=0,x=u.length;m<x;m++){let f=u[m];n.bufferSubData(h,f.start*d.BYTES_PER_ELEMENT,d,f.start,f.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(n.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let d=t.get(l);(!d||d.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}var fg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,pg=`#ifdef USE_ALPHAHASH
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
#endif`,mg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,gg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,xg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,_g=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,vg=`#ifdef USE_AOMAP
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
#endif`,yg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,bg=`#ifdef USE_BATCHING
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
#endif`,Mg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Sg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,wg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Eg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Tg=`#ifdef USE_IRIDESCENCE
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
#endif`,Ag=`#ifdef USE_BUMPMAP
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
#endif`,Rg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Cg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Ig=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Pg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Lg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Dg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Ng=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Ug=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Fg=`#define PI 3.141592653589793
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
} // validated`,Og=`vec3 transformedNormal = objectNormal;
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
#endif`,Bg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,zg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,kg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Hg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Gg="gl_FragColor = linearToOutputTexel( gl_FragColor );",Vg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Wg=`#ifdef USE_ENVMAP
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
#endif`,Xg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,qg=`#ifdef USE_ENVMAP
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
#endif`,$g=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Yg=`#ifdef USE_ENVMAP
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
#endif`,Zg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Jg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Kg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,jg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Qg=`#ifdef USE_GRADIENTMAP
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
}`,tx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,ex=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,ix=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,nx=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,sx=`#ifdef USE_ANISOTROPY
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
#endif`,rx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,ax=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,ox=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,cx=`PhysicalMaterial material;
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
#endif`,hx=`uniform sampler2D dfgLUT;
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
}`,ux=`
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
#endif`,dx=`#if defined( RE_IndirectDiffuse )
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
#endif`,fx=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,px=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,mx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,gx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,xx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,_x=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,vx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,yx=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,bx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Mx=`#if defined( USE_POINTS_UV )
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
#endif`,Sx=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,wx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Ex=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Tx=`#if defined( USE_MORPHCOLORS )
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
#endif`,Ax=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Rx=`#ifdef USE_MORPHTARGETS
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
#endif`,Cx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ix=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Px=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Lx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Dx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Nx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Ux=`#ifdef USE_NORMALMAP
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
#endif`,Fx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Ox=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Bx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,zx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,kx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Hx=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Gx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Vx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Wx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Xx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,qx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,$x=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Yx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Zx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Jx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Kx=`float getShadowMask() {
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
}`,jx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Qx=`#ifdef USE_SKINNING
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
#endif`,t_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,e_=`#ifdef USE_SKINNING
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
#endif`,i_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,n_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,s_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,r_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,a_=`#ifdef USE_TRANSMISSION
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
#endif`,o_=`#ifdef USE_TRANSMISSION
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
#endif`,l_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,c_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,h_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,u_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,d_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,f_=`uniform sampler2D t2D;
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
}`,p_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,m_=`uniform float backgroundBlurriness;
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
}`,g_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,x_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,__=`#include <common>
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
}`,v_=`#if DEPTH_PACKING == 3200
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
}`,y_=`#define DISTANCE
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
}`,b_=`#define DISTANCE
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
}`,M_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,S_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,w_=`uniform float scale;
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
}`,E_=`uniform vec3 diffuse;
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
}`,T_=`#include <common>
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
}`,A_=`uniform vec3 diffuse;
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
}`,R_=`#define LAMBERT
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
}`,C_=`#define LAMBERT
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
}`,I_=`#define MATCAP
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
}`,P_=`#define MATCAP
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
}`,L_=`#define NORMAL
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
}`,D_=`#define NORMAL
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
}`,N_=`#define PHONG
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
}`,U_=`#define PHONG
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
}`,F_=`#define STANDARD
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
}`,O_=`#define STANDARD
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
}`,B_=`#define TOON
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
}`,z_=`#define TOON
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
}`,k_=`uniform float size;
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
}`,H_=`uniform vec3 diffuse;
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
}`,G_=`#include <common>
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
}`,V_=`uniform vec3 color;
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
}`,W_=`uniform float rotation;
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
}`,X_=`uniform vec3 diffuse;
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
}`,Jt={alphahash_fragment:fg,alphahash_pars_fragment:pg,alphamap_fragment:mg,alphamap_pars_fragment:gg,alphatest_fragment:xg,alphatest_pars_fragment:_g,aomap_fragment:vg,aomap_pars_fragment:yg,batching_pars_vertex:bg,batching_vertex:Mg,begin_vertex:Sg,beginnormal_vertex:wg,bsdfs:Eg,iridescence_fragment:Tg,bumpmap_pars_fragment:Ag,clipping_planes_fragment:Rg,clipping_planes_pars_fragment:Cg,clipping_planes_pars_vertex:Ig,clipping_planes_vertex:Pg,color_fragment:Lg,color_pars_fragment:Dg,color_pars_vertex:Ng,color_vertex:Ug,common:Fg,defaultnormal_vertex:Og,displacementmap_pars_vertex:Bg,displacementmap_vertex:zg,emissivemap_fragment:kg,emissivemap_pars_fragment:Hg,colorspace_fragment:Gg,colorspace_pars_fragment:Vg,envmap_fragment:Wg,envmap_common_pars_fragment:Xg,envmap_pars_fragment:qg,envmap_pars_vertex:$g,envmap_physical_pars_fragment:sx,envmap_vertex:Yg,fog_vertex:Zg,fog_pars_vertex:Jg,fog_fragment:Kg,fog_pars_fragment:jg,gradientmap_pars_fragment:Qg,lightmap_pars_fragment:tx,lights_lambert_fragment:ex,lights_lambert_pars_fragment:ix,lights_pars_begin:nx,lights_toon_fragment:rx,lights_toon_pars_fragment:ax,lights_phong_fragment:ox,lights_phong_pars_fragment:lx,lights_physical_fragment:cx,lights_physical_pars_fragment:hx,lights_fragment_begin:ux,lights_fragment_maps:dx,lights_fragment_end:fx,lightprobes_pars_fragment:px,logdepthbuf_fragment:mx,logdepthbuf_pars_fragment:gx,logdepthbuf_pars_vertex:xx,logdepthbuf_vertex:_x,map_fragment:vx,map_pars_fragment:yx,map_particle_fragment:bx,map_particle_pars_fragment:Mx,metalnessmap_fragment:Sx,metalnessmap_pars_fragment:wx,morphinstance_vertex:Ex,morphcolor_vertex:Tx,morphnormal_vertex:Ax,morphtarget_pars_vertex:Rx,morphtarget_vertex:Cx,normal_fragment_begin:Ix,normal_fragment_maps:Px,normal_pars_fragment:Lx,normal_pars_vertex:Dx,normal_vertex:Nx,normalmap_pars_fragment:Ux,clearcoat_normal_fragment_begin:Fx,clearcoat_normal_fragment_maps:Ox,clearcoat_pars_fragment:Bx,iridescence_pars_fragment:zx,opaque_fragment:kx,packing:Hx,premultiplied_alpha_fragment:Gx,project_vertex:Vx,dithering_fragment:Wx,dithering_pars_fragment:Xx,roughnessmap_fragment:qx,roughnessmap_pars_fragment:$x,shadowmap_pars_fragment:Yx,shadowmap_pars_vertex:Zx,shadowmap_vertex:Jx,shadowmask_pars_fragment:Kx,skinbase_vertex:jx,skinning_pars_vertex:Qx,skinning_vertex:t_,skinnormal_vertex:e_,specularmap_fragment:i_,specularmap_pars_fragment:n_,tonemapping_fragment:s_,tonemapping_pars_fragment:r_,transmission_fragment:a_,transmission_pars_fragment:o_,uv_pars_fragment:l_,uv_pars_vertex:c_,uv_vertex:h_,worldpos_vertex:u_,background_vert:d_,background_frag:f_,backgroundCube_vert:p_,backgroundCube_frag:m_,cube_vert:g_,cube_frag:x_,depth_vert:__,depth_frag:v_,distance_vert:y_,distance_frag:b_,equirect_vert:M_,equirect_frag:S_,linedashed_vert:w_,linedashed_frag:E_,meshbasic_vert:T_,meshbasic_frag:A_,meshlambert_vert:R_,meshlambert_frag:C_,meshmatcap_vert:I_,meshmatcap_frag:P_,meshnormal_vert:L_,meshnormal_frag:D_,meshphong_vert:N_,meshphong_frag:U_,meshphysical_vert:F_,meshphysical_frag:O_,meshtoon_vert:B_,meshtoon_frag:z_,points_vert:k_,points_frag:H_,shadow_vert:G_,shadow_frag:V_,sprite_vert:W_,sprite_frag:X_},Ga=class extends Ti{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new ca(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ri(5,5,5),r=new vi({name:"CubemapFromEquirect",uniforms:Cs(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Qe,blending:Es});r.uniforms.tEquirect.value=e;let a=new Ft(s,r),o=e.minFilter;return e.minFilter===As&&(e.minFilter=di),new mr(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,s);t.setRenderTarget(r)}},Rc=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new mr(1,10,null),this._boxMesh=new Ft(new ri(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let i;return t.mapping===kn||t.mapping===is?(this._cubemapMaterial===null&&(this._cubemapMaterial=Mp(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=bp(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=t,this.render(e,0,i),e}render(t,e,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Mp(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=bp(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Cc(n,t,e){return new Ga(n,{minFilter:As,generateMipmaps:t,type:ji,colorSpace:ta,depthBuffer:e})}function br(n,t,e){return new vi({name:n,uniforms:t,vertexShader:Jt.cube_vert,fragmentShader:e,side:Qe,blending:Es,depthTest:!1,depthWrite:!1})}function bp(n){return br(n+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Mp(n){return br(n+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var q_=256,Sp=256,$_=512,Hu=class{constructor(t){this._cubeMapGenerator=new Rc(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,i=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(wc(6/r),16),q_),o=Math.min(2*a,Sp),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);i!==null&&i.width!==a&&(i.dispose(),i=null),i===null&&(i=Cc(a,!1,!1),i.texture.minFilter=di);let d=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=Y_());let u=this._blurMaterial.uniforms;return u.envMap.value=d.texture,u.falloff.value=-.5/(h*h),u.level.value=Math.log2(d.width/o),u.sourceSize.value=o,u.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===kn||t.mapping===is?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(wc(s),Sp),$_);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Cc(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function Y_(){return br("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var yt={common:{diffuse:{value:new Ut(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Xt},alphaMap:{value:null},alphaMapTransform:{value:new Xt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Xt}},envmap:{envMap:{value:null},envMapRotation:{value:new Xt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Xt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Xt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Xt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Xt},normalScale:{value:new st(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Xt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Xt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Xt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Xt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ut(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Ut(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Xt},alphaTest:{value:0},uvTransform:{value:new Xt}},sprite:{diffuse:{value:new Ut(16777215)},opacity:{value:1},center:{value:new st(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Xt},alphaMap:{value:null},alphaMapTransform:{value:new Xt},alphaTest:{value:0}}},vn={basic:{uniforms:ai([yt.common,yt.specularmap,yt.envmap,yt.aomap,yt.lightmap,yt.fog]),vertexShader:Jt.meshbasic_vert,fragmentShader:Jt.meshbasic_frag},lambert:{uniforms:ai([yt.common,yt.specularmap,yt.envmap,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.fog,yt.lights,{emissive:{value:new Ut(0)},envMapIntensity:{value:1}}]),vertexShader:Jt.meshlambert_vert,fragmentShader:Jt.meshlambert_frag},phong:{uniforms:ai([yt.common,yt.specularmap,yt.envmap,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.fog,yt.lights,{emissive:{value:new Ut(0)},specular:{value:new Ut(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Jt.meshphong_vert,fragmentShader:Jt.meshphong_frag},standard:{uniforms:ai([yt.common,yt.envmap,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.roughnessmap,yt.metalnessmap,yt.fog,yt.lights,{emissive:{value:new Ut(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Jt.meshphysical_vert,fragmentShader:Jt.meshphysical_frag},toon:{uniforms:ai([yt.common,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.gradientmap,yt.fog,yt.lights,{emissive:{value:new Ut(0)}}]),vertexShader:Jt.meshtoon_vert,fragmentShader:Jt.meshtoon_frag},matcap:{uniforms:ai([yt.common,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.fog,{matcap:{value:null}}]),vertexShader:Jt.meshmatcap_vert,fragmentShader:Jt.meshmatcap_frag},points:{uniforms:ai([yt.points,yt.fog]),vertexShader:Jt.points_vert,fragmentShader:Jt.points_frag},dashed:{uniforms:ai([yt.common,yt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Jt.linedashed_vert,fragmentShader:Jt.linedashed_frag},depth:{uniforms:ai([yt.common,yt.displacementmap]),vertexShader:Jt.depth_vert,fragmentShader:Jt.depth_frag},normal:{uniforms:ai([yt.common,yt.bumpmap,yt.normalmap,yt.displacementmap,{opacity:{value:1}}]),vertexShader:Jt.meshnormal_vert,fragmentShader:Jt.meshnormal_frag},sprite:{uniforms:ai([yt.sprite,yt.fog]),vertexShader:Jt.sprite_vert,fragmentShader:Jt.sprite_frag},background:{uniforms:{uvTransform:{value:new Xt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Jt.background_vert,fragmentShader:Jt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Xt}},vertexShader:Jt.backgroundCube_vert,fragmentShader:Jt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Jt.cube_vert,fragmentShader:Jt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Jt.equirect_vert,fragmentShader:Jt.equirect_frag},distance:{uniforms:ai([yt.common,yt.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Jt.distance_vert,fragmentShader:Jt.distance_frag},shadow:{uniforms:ai([yt.lights,yt.fog,{color:{value:new Ut(0)},opacity:{value:1}}]),vertexShader:Jt.shadow_vert,fragmentShader:Jt.shadow_frag}};vn.physical={uniforms:ai([vn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Xt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Xt},clearcoatNormalScale:{value:new st(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Xt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Xt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Xt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Xt},sheen:{value:0},sheenColor:{value:new Ut(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Xt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Xt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Xt},transmissionSamplerSize:{value:new st},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Xt},attenuationDistance:{value:0},attenuationColor:{value:new Ut(0)},specularColor:{value:new Ut(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Xt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Xt},anisotropyVector:{value:new st},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Xt}}]),vertexShader:Jt.meshphysical_vert,fragmentShader:Jt.meshphysical_frag};var Tc={r:0,b:0,g:0},Z_=new ae,Vp=new Xt;Vp.set(-1,0,0,0,1,0,0,0,1);function J_(n,t,e,i,s,r){let a=new Ut(0),o=s===!0?0:1,l,c,h=null,d=0,u=null,p=new WeakMap,m=null;function x(S){let M=S.isScene===!0?S.background:null;if(M&&M.isTexture){let _=M.mapping;(_===kn||_===is||_===Ia||_===Pa)&&S.backgroundBlurriness>0&&M.isPMREMTexture===!1?M=f(S):M=t.get(M)}return M}function f(S){let M=S.background,_=p.get(S);_===void 0&&(_={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){_.texture.removeEventListener("dispose",_.onTextureDispose),_.texture=null,_.renderTarget.dispose(),_.renderTarget=null}},p.set(S,_));let w=S.backgroundBlurriness;if(_.texture!==M||_.version!==M.pmremVersion||_.blurriness!==w){let C=M.image;if(!(C&&(M.isCubeTexture===!0?C.length===6&&C.includes(void 0)===!1:C.height>0)))return null;m===null&&(m=new Hu(n)),_.renderTarget=m.fromTexture(M,w,_.renderTarget),_.texture!==M&&(_.texture!==null&&_.texture.removeEventListener("dispose",_.onTextureDispose),M.addEventListener("dispose",_.onTextureDispose),_.texture=M),_.version=M.pmremVersion,_.blurriness=w}return _.renderTarget.texture}function g(S){let M=!1,_=x(S);_===null?y(a,o):_&&_.isColor&&(y(_,1),M=!0);let w=n.xr.getEnvironmentBlendMode();w==="additive"?e.buffers.color.setClear(0,0,0,1,r):w==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(n.autoClear||M)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function v(S,M){let _=x(M);_&&_.isCubeTexture?(c===void 0&&(c=new Ft(new ri(1,1,1),new vi({name:"BackgroundCubeMaterial",uniforms:Cs(vn.backgroundCube.uniforms),vertexShader:vn.backgroundCube.vertexShader,fragmentShader:vn.backgroundCube.fragmentShader,side:Qe,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(w,C,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=_,c.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Z_.makeRotationFromEuler(M.backgroundRotation)).transpose(),_.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Vp),c.material.toneMapped=re.getTransfer(_.colorSpace)!==me,(h!==_||d!==_.version||u!==n.toneMapping)&&(c.material.needsUpdate=!0,h=_,d=_.version,u=n.toneMapping),c.layers.enableAll(),S.unshift(c,c.geometry,c.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new Ft(new je(2,2),new vi({name:"BackgroundMaterial",uniforms:Cs(vn.background.uniforms),vertexShader:vn.background.vertexShader,fragmentShader:vn.background.fragmentShader,side:es,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=re.getTransfer(_.colorSpace)!==me,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(h!==_||d!==_.version||u!==n.toneMapping)&&(l.material.needsUpdate=!0,h=_,d=_.version,u=n.toneMapping),l.layers.enableAll(),S.unshift(l,l.geometry,l.material,0,0,null))}function y(S,M){S.getRGB(Tc,Iu(n)),e.buffers.color.setClear(Tc.r,Tc.g,Tc.b,M,r)}function b(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),p=new WeakMap,m!==null&&(m.dispose(),m=null)}return{getClearColor:function(){return a},setClearColor:function(S,M=1){a.set(S),o=M,y(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(S){o=S,y(a,o)},render:g,addToRenderList:v,dispose:b}}function K_(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=u(null),r=s,a=!1;function o(P,B,U,z,X){let D=!1,N=d(P,z,U,B);r!==N&&(r=N,c(r.object)),D=p(P,z,U,X),D&&m(P,z,U,X),X!==null&&t.update(X,n.ELEMENT_ARRAY_BUFFER),(D||a)&&(a=!1,b(P,B,U,z),X!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(X).buffer))}function l(){return n.createVertexArray()}function c(P){return n.bindVertexArray(P)}function h(P){return n.deleteVertexArray(P)}function d(P,B,U,z){let X=z.wireframe===!0,D=i[B.id];D===void 0&&(D={},i[B.id]=D);let N=P.isInstancedMesh===!0?P.id:0,k=D[N];k===void 0&&(k={},D[N]=k);let H=k[U.id];H===void 0&&(H={},k[U.id]=H);let q=H[X];return q===void 0&&(q=u(l()),H[X]=q),q}function u(P){let B=[],U=[],z=[];for(let X=0;X<e;X++)B[X]=0,U[X]=0,z[X]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:B,enabledAttributes:U,attributeDivisors:z,object:P,attributes:{},index:null}}function p(P,B,U,z){let X=r.attributes,D=B.attributes,N=0,k=U.getAttributes();for(let H in k)if(k[H].location>=0){let tt=X[H],bt=D[H];if(bt===void 0&&(H==="instanceMatrix"&&P.instanceMatrix&&(bt=P.instanceMatrix),H==="instanceColor"&&P.instanceColor&&(bt=P.instanceColor)),tt===void 0||tt.attribute!==bt||bt&&tt.data!==bt.data)return!0;N++}return r.attributesNum!==N||r.index!==z}function m(P,B,U,z){let X={},D=B.attributes,N=0,k=U.getAttributes();for(let H in k)if(k[H].location>=0){let tt=D[H];tt===void 0&&(H==="instanceMatrix"&&P.instanceMatrix&&(tt=P.instanceMatrix),H==="instanceColor"&&P.instanceColor&&(tt=P.instanceColor));let bt={};bt.attribute=tt,tt&&tt.data&&(bt.data=tt.data),X[H]=bt,N++}r.attributes=X,r.attributesNum=N,r.index=z}function x(){let P=r.newAttributes;for(let B=0,U=P.length;B<U;B++)P[B]=0}function f(P){g(P,0)}function g(P,B){let U=r.newAttributes,z=r.enabledAttributes,X=r.attributeDivisors;U[P]=1,z[P]===0&&(n.enableVertexAttribArray(P),z[P]=1),X[P]!==B&&(n.vertexAttribDivisor(P,B),X[P]=B)}function v(){let P=r.newAttributes,B=r.enabledAttributes;for(let U=0,z=B.length;U<z;U++)B[U]!==P[U]&&(n.disableVertexAttribArray(U),B[U]=0)}function y(P,B,U,z,X,D,N){N===!0?n.vertexAttribIPointer(P,B,U,X,D):n.vertexAttribPointer(P,B,U,z,X,D)}function b(P,B,U,z){x();let X=z.attributes,D=U.getAttributes(),N=B.defaultAttributeValues;for(let k in D){let H=D[k];if(H.location>=0){let q=X[k];if(q===void 0&&(k==="instanceMatrix"&&P.instanceMatrix&&(q=P.instanceMatrix),k==="instanceColor"&&P.instanceColor&&(q=P.instanceColor)),q!==void 0){let tt=q.normalized,bt=q.itemSize,Pt=t.get(q);if(Pt===void 0)continue;let Y=Pt.buffer,gt=Pt.type,wt=Pt.bytesPerElement,Dt=gt===n.INT||gt===n.UNSIGNED_INT||q.gpuType===Hl;if(q.isInterleavedBufferAttribute){let xt=q.data,Nt=xt.isInterleavedBuffer===!0?xt.stride:xt.itemSize,Te=q.offset;if(xt.isInstancedInterleavedBuffer||xt.isInstancedBufferAttribute){for(let Bt=0;Bt<H.locationSize;Bt++)g(H.location+Bt,xt.meshPerAttribute);P.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=xt.meshPerAttribute*xt.count)}else for(let Bt=0;Bt<H.locationSize;Bt++)f(H.location+Bt);n.bindBuffer(n.ARRAY_BUFFER,Y);for(let Bt=0;Bt<H.locationSize;Bt++)y(H.location+Bt,bt/H.locationSize,gt,tt,Nt*wt,(Te+bt/H.locationSize*Bt)*wt,Dt)}else{if(q.isInstancedBufferAttribute){for(let xt=0;xt<H.locationSize;xt++)g(H.location+xt,q.meshPerAttribute);P.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=q.meshPerAttribute*q.count)}else for(let xt=0;xt<H.locationSize;xt++)f(H.location+xt);n.bindBuffer(n.ARRAY_BUFFER,Y);for(let xt=0;xt<H.locationSize;xt++)y(H.location+xt,bt/H.locationSize,gt,tt,bt*wt,bt/H.locationSize*xt*wt,Dt)}}else if(N!==void 0){let tt=N[k];if(tt!==void 0)switch(tt.length){case 2:n.vertexAttrib2fv(H.location,tt);break;case 3:n.vertexAttrib3fv(H.location,tt);break;case 4:n.vertexAttrib4fv(H.location,tt);break;default:n.vertexAttrib1fv(H.location,tt)}}}}v()}function S(){C();for(let P in i){let B=i[P];for(let U in B){let z=B[U];for(let X in z){let D=z[X];for(let N in D)h(D[N].object),delete D[N];delete z[X]}}delete i[P]}}function M(P){if(i[P.id]===void 0)return;let B=i[P.id];for(let U in B){let z=B[U];for(let X in z){let D=z[X];for(let N in D)h(D[N].object),delete D[N];delete z[X]}}delete i[P.id]}function _(P){for(let B in i){let U=i[B];for(let z in U){let X=U[z];if(X[P.id]===void 0)continue;let D=X[P.id];for(let N in D)h(D[N].object),delete D[N];delete X[P.id]}}}function w(P){for(let B in i){let U=i[B],z=P.isInstancedMesh===!0?P.id:0,X=U[z];if(X!==void 0){for(let D in X){let N=X[D];for(let k in N)h(N[k].object),delete N[k];delete X[D]}delete U[z],Object.keys(U).length===0&&delete i[B]}}}function C(){A(),a=!0,r!==s&&(r=s,c(r.object))}function A(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:C,resetDefaultState:A,dispose:S,releaseStatesOfGeometry:M,releaseStatesOfObject:w,releaseStatesOfProgram:_,initAttributes:x,enableAttribute:f,disableUnusedAttributes:v}}function j_(n,t,e){let i;function s(l){i=l}function r(l,c){n.drawArrays(i,l,c),e.update(c,i,1)}function a(l,c,h){h!==0&&(n.drawArraysInstanced(i,l,c,h),e.update(c,i,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let u=0;for(let p=0;p<h;p++)u+=c[p];e.update(u,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Q_(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let _=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(_){return!(_!==Qi&&i.convert(_)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(_){let w=_===ji&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(_!==yi&&_!==mi&&!w&&i.convert(_)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(_){if(_==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(Ht("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&d===!1;e.reversedDepthBuffer===!0&&d===!1&&Ht("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&d===!0&&Ht("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let p=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),m=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),f=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),g=n.getParameter(n.MAX_VERTEX_ATTRIBS),v=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),y=n.getParameter(n.MAX_VARYING_VECTORS),b=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),S=n.getParameter(n.MAX_SAMPLES),M=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:m,maxTextureSize:x,maxCubemapSize:f,maxAttributes:g,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:b,maxSamples:S,samples:M}}function tv(n){let t=this,e=null,i=0,s=!1,r=!1,a=new Wi,o=new Xt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let p=d.length!==0||u||i!==0||s;return s=u,i=d.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){e=h(d,u,0)},this.setState=function(d,u,p){let m=d.clippingPlanes,x=d.clipIntersection,f=d.clipShadows,g=n.get(d);if(!s||m===null||m.length===0||r&&!f)r?h(null):c();else{let v=r?0:i,y=v*4,b=g.clippingState||null;l.value=b,b=h(m,u,y,p);for(let S=0;S!==y;++S)b[S]=e[S];g.clippingState=b,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(d,u,p,m){let x=d!==null?d.length:0,f=null;if(x!==0){if(f=l.value,m!==!0||f===null){let g=p+x*4,v=u.matrixWorldInverse;o.getNormalMatrix(v),(f===null||f.length<g)&&(f=new Float32Array(g));for(let y=0,b=p;y!==x;++y,b+=4)a.copy(d[y]).applyMatrix4(v,o),a.normal.toArray(f,b),f[b+3]=a.constant}l.value=f,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,f}}var wp=256,ev=3,iv=20,Wp=256,Xp=16,nv=3,sv=new L,rv=new Ut,Ic=class n{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Rc(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,s=100,r={}){let{size:a=256,position:o=sv}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,u=l.autoClearColor,p=l.autoClearDepth,m=l.autoClearStencil,x=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(t.background=l.getClearColor(rv));let f=new mr(i,s,h);return f.position.copy(o),f.update(l,t),l.autoClear=d,l.autoClearColor=u,l.autoClearDepth=p,l.autoClearStencil=m,t.background=x,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(wp,wc(t))}_fromTexture(t,e){t.mapping===kn||t.mapping===is?this._setSize(t.image.length===0?wp:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,e=Cc(t,!1,!1),i=Math.log2(t)-ev;for(let s=0;s<=i;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Cc(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=av(),this._integrationMaterial=ov());let e=this._cubeSize,i=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Xp);for(let a=0;a<=i;a++){let o=n.lodToRoughness(a,i);if(a>i-nv)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(Wp*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=lv());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,i),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,i)}};function av(){return br("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Wp}u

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
	`)}function ov(){return br("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Xp}},`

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
	`)}function lv(){return br("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${iv}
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
	`)}function cv(n){let t=new WeakMap,e=new WeakMap,i=null;function s(u,p=!1){return u==null?null:p?a(u):r(u)}function r(u){if(u&&u.isTexture){let p=u.mapping;if(p===Ia||p===Pa)if(t.has(u)){let m=t.get(u).texture;return o(m,u.mapping)}else{let m=u.image;if(m&&m.height>0){let x=new Ga(m.height);return x.fromEquirectangularTexture(n,u),t.set(u,x),u.addEventListener("dispose",c),o(x.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let p=u.mapping,m=p===Ia||p===Pa,x=p===kn||p===is;if(m||x){let f=e.get(u),g=f!==void 0?f.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==g)return i===null&&(i=new Ic(n)),f=m?i.fromEquirectangular(u,f):i.fromCubemap(u,f),f.texture.pmremVersion=u.pmremVersion,e.set(u,f),f.texture;if(f!==void 0)return f.texture;{let v=u.image;return m&&v&&v.height>0||x&&v&&l(v)?(i===null&&(i=new Ic(n)),f=m?i.fromEquirectangular(u):i.fromCubemap(u),f.texture.pmremVersion=u.pmremVersion,e.set(u,f),u.addEventListener("dispose",h),f.texture):null}}}return u}function o(u,p){return p===Ia?u.mapping=kn:p===Pa&&(u.mapping=is),u}function l(u){let p=0,m=6;for(let x=0;x<m;x++)u[x]!==void 0&&p++;return p===m}function c(u){let p=u.target;p.removeEventListener("dispose",c);let m=t.get(p);m!==void 0&&(t.delete(p),m.dispose())}function h(u){let p=u.target;p.removeEventListener("dispose",h);let m=e.get(p);m!==void 0&&(e.delete(p),m.dispose())}function d(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:d}}function hv(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s=n.getExtension(i);return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&cn("WebGLRenderer: "+i+" extension not supported."),s}}}function uv(n,t,e,i){let s={},r=new WeakMap,a=new FinalizationRegistry(m=>delete s[m]);function o(m){l(m.target)}function l(m){m.index!==null&&t.remove(m.index);for(let f in m.attributes)t.remove(m.attributes[f]);m.removeEventListener("dispose",o),delete s[m.id],a.unregister(m);let x=r.get(m);x&&(t.remove(x),r.delete(m)),i.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,e.memory.geometries--}function c(m,x){return s[x.id]!==void 0||(x.addEventListener("dispose",o),s[x.id]=new WeakRef(x),a.register(x,x.id,x),e.memory.geometries++),x}function h(m){let x=m.attributes;for(let f in x)t.update(x[f],n.ARRAY_BUFFER)}function d(m){let x=m.index,f=m.attributes.position,g=0;if(f===void 0)return;let v=x!==null?x.count:f.count-1,y=f.count>=65535?lr:or,b=new y(Math.ceil(v/3)*6,1),S=b.array;if(x!==null){let _=x.array;g=x.version;for(let w=0,C=0;w<v;w+=3){let A=_[w+0],P=_[w+1],B=_[w+2];S[C++]=A,S[C++]=P,S[C++]=P,S[C++]=B,S[C++]=B,S[C++]=A}}else{g=f.version;for(let _=0,w=0;_<v;_+=3){let C=_+0,A=_+1,P=_+2;S[w++]=C,S[w++]=A,S[w++]=A,S[w++]=P,S[w++]=P,S[w++]=C}}b.version=g;let M=r.get(m);M&&t.remove(M),r.set(m,b)}function u(m){let x=r.get(m);if(x){let f=m.index;f!==null&&x.version<f.version&&d(m)}else d(m);return r.get(m)}function p(){for(let m in s){let x=s[m].deref();x!==void 0&&l(x)}}return{get:c,update:h,getWireframeAttribute:u,dispose:p}}function dv(n,t,e){let i;function s(d){i=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,u){n.drawElements(i,u,r,d*a),e.update(u,i,1)}function c(d,u,p){p!==0&&(n.drawElementsInstanced(i,u,r,d*a,p),e.update(u,i,p))}function h(d,u,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,u,0,r,d,0,p);let x=0;for(let f=0;f<p;f++)x+=u[f];e.update(x,i,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function fv(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(e.calls++,a){case n.TRIANGLES:e.triangles+=o*(r/3);break;case n.LINES:e.lines+=o*(r/2);break;case n.LINE_STRIP:e.lines+=o*(r-1);break;case n.LINE_LOOP:e.lines+=o*r;break;case n.POINTS:e.points+=o*r;break;default:kt("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function pv(n,t,e){let i=new WeakMap,s=new Me;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0,u=i.get(o);if(u===void 0||u.count!==d){let C=function(){_.dispose(),i.delete(o),o.removeEventListener("dispose",C)};u!==void 0&&u.texture.dispose();let p=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,f=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],v=o.morphAttributes.color||[],y=0;p===!0&&(y=1),m===!0&&(y=2),x===!0&&(y=3);let b=o.attributes.position.count*y,S=1;b>t.maxTextureSize&&(S=Math.ceil(b/t.maxTextureSize),b=t.maxTextureSize);let M=new Float32Array(b*S*4*d),_=new sa(M,b,S,d);_.type=mi,_.needsUpdate=!0;let w=y*4;for(let A=0;A<d;A++){let P=f[A],B=g[A],U=v[A],z=b*S*4*A;for(let X=0;X<P.count;X++){let D=X*w;p===!0&&(s.fromBufferAttribute(P,X),M[z+D+0]=s.x,M[z+D+1]=s.y,M[z+D+2]=s.z,M[z+D+3]=0),m===!0&&(s.fromBufferAttribute(B,X),M[z+D+4]=s.x,M[z+D+5]=s.y,M[z+D+6]=s.z,M[z+D+7]=0),x===!0&&(s.fromBufferAttribute(U,X),M[z+D+8]=s.x,M[z+D+9]=s.y,M[z+D+10]=s.z,M[z+D+11]=U.itemSize===4?s.w:1)}}u={count:d,texture:_,size:new st(b,S)},i.set(o,u),o.addEventListener("dispose",C)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,e);else{let p=0;for(let x=0;x<c.length;x++)p+=c[x];let m=o.morphTargetsRelative?1:1-p;l.getUniforms().setValue(n,"morphTargetBaseInfluence",m),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",u.size)}return{update:r}}function mv(n,t,e,i,s){let r=new WeakMap;function a(c){let h=s.render.frame,d=c.geometry,u=t.get(c,d);if(r.get(u)!==h&&(t.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let p=c.skeleton;r.get(p)!==h&&(p.update(),r.set(p,h))}return u}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var gv={[cu]:"LINEAR_TONE_MAPPING",[hu]:"REINHARD_TONE_MAPPING",[uu]:"CINEON_TONE_MAPPING",[du]:"ACES_FILMIC_TONE_MAPPING",[pu]:"AGX_TONE_MAPPING",[mu]:"NEUTRAL_TONE_MAPPING",[fu]:"CUSTOM_TONE_MAPPING"};function xv(n,t,e,i,s,r){let a=new Ti(t,e,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new ue;h.setAttribute("position",new Ot([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Ot([0,2,0,0,2,0],2));let d=new Ml({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new Ft(h,d),p=new Ea(-1,1,1,-1,0,1),m=null,x=null,f=!1,g,v=null,y=[],b=!1,S=performance.now();this.setSize=function(M,_){a.setSize(M,_),o!==null&&o.setSize(M,_),l!==null&&l.setSize(M,_);for(let w=0;w<y.length;w++){let C=y[w];C.setSize&&C.setSize(M,_)}},this.setEffects=function(M){y=M,b=y.length>0&&y[0].isRenderPass===!0;let _=a.width,w=a.height;y.length>0&&o===null&&(o=new Ti(_,w,{type:ji,depthBuffer:!1,stencilBuffer:!1}),l=new Ti(_,w,{type:ji,depthBuffer:!1,stencilBuffer:!1}));let C=s===!0&&y.some(A=>A.needsDepthTexture===!0);C!==(a.depthTexture!==null)&&(C===!0&&c===null&&(c=new Bn(_,w),r===!0&&(c.format=xn,c.type=Rs)),a.dispose(),a.depthTexture=C?c:null,a.resolveDepthBuffer=C,a.storeMultisampledDepthBuffer=C);for(let A=0;A<y.length;A++){let P=y[A];P.setSize&&P.setSize(_,w),C&&P.needsDepthTexture===!0&&P.setDepthTexture&&P.setDepthTexture(c)}},this.begin=function(M,_){if(f||M.toneMapping===gn&&y.length===0)return!1;if(v=_,_!==null){let w=_.width,C=_.height;(a.width!==w||a.height!==C)&&this.setSize(w,C)}return b===!1&&M.setRenderTarget(a),g=M.toneMapping,M.toneMapping=gn,!0},this.hasRenderPass=function(){return b},this.end=function(M){M.toneMapping=g,f=!0;let _=performance.now(),w=(_-S)/1e3;S=_;let C=a,A=o;for(let P=0;P<y.length;P++){let B=y[P];B.enabled!==!1&&(B.render(M,A,C,w),B.needsSwap!==!1&&(C=A,A=A===o?l:o))}if(m!==M.outputColorSpace||x!==M.toneMapping){m=M.outputColorSpace,x=M.toneMapping,d.defines={},re.getTransfer(m)===me&&(d.defines.SRGB_TRANSFER="");let P=gv[x];P&&(d.defines[P]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=C.texture,M.setRenderTarget(v),M.render(u,p),v=null,f=!1},this.isCompositing=function(){return f},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),d.dispose()}}var qp=new fi,$p=new Bn(1,1),Yp=new ha(1),Zp=new sa,Jp=new hl,Kp=new ca,Ep=[],Tp=[],Ap=new Float32Array(16),Rp=new Float32Array(9),Cp=new Float32Array(4);function Mr(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=Ep[s];if(r===void 0&&(r=new Float32Array(s),Ep[s]=r),t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,n[a].toArray(r,o)}return r}function Xe(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function qe(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function Pc(n,t){let e=Tp[t];e===void 0&&(e=new Int32Array(t),Tp[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function _v(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function vv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Xe(e,t))return;n.uniform2fv(this.addr,t),qe(e,t)}}function yv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Xe(e,t))return;n.uniform3fv(this.addr,t),qe(e,t)}}function bv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Xe(e,t))return;n.uniform4fv(this.addr,t),qe(e,t)}}function Mv(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Xe(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),qe(e,t)}else{if(Xe(e,i))return;Cp.set(i),n.uniformMatrix2fv(this.addr,!1,Cp),qe(e,i)}}function Sv(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Xe(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),qe(e,t)}else{if(Xe(e,i))return;Rp.set(i),n.uniformMatrix3fv(this.addr,!1,Rp),qe(e,i)}}function wv(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Xe(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),qe(e,t)}else{if(Xe(e,i))return;Ap.set(i),n.uniformMatrix4fv(this.addr,!1,Ap),qe(e,i)}}function Ev(n,t){let e=this.cache;t=Number(t),e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function Tv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Xe(e,t))return;n.uniform2iv(this.addr,t),qe(e,t)}}function Av(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Xe(e,t))return;n.uniform3iv(this.addr,t),qe(e,t)}}function Rv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Xe(e,t))return;n.uniform4iv(this.addr,t),qe(e,t)}}function Cv(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function Iv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Xe(e,t))return;n.uniform2uiv(this.addr,t),qe(e,t)}}function Pv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Xe(e,t))return;n.uniform3uiv(this.addr,t),qe(e,t)}}function Lv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Xe(e,t))return;n.uniform4uiv(this.addr,t),qe(e,t)}}function Lc(n){return n.version===0&&(n.compareFunction=Tu,n.needsUpdate=!0),n}function Dv(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=Lc($p):r=qp,e.setTexture2D(t||r,s)}function Nv(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||Jp,s)}function Uv(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=Lc(Yp):r=Kp,e.setTextureCube(t||r,s)}function Fv(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||Zp,s)}function Ov(n){switch(n){case 5126:return _v;case 35664:return vv;case 35665:return yv;case 35666:return bv;case 35674:return Mv;case 35675:return Sv;case 35676:return wv;case 5124:case 35670:return Ev;case 35667:case 35671:return Tv;case 35668:case 35672:return Av;case 35669:case 35673:return Rv;case 5125:return Cv;case 36294:return Iv;case 36295:return Pv;case 36296:return Lv;case 35678:case 36198:case 36298:case 36306:case 35682:return Dv;case 35679:case 36299:case 36307:return Nv;case 35680:case 36300:case 36308:case 36293:return Uv;case 36289:case 36303:case 36311:case 36292:return Fv}}function Bv(n,t){n.uniform1fv(this.addr,t)}function zv(n,t){let e=Mr(t,this.size,2);n.uniform2fv(this.addr,e)}function kv(n,t){let e=Mr(t,this.size,3);n.uniform3fv(this.addr,e)}function Hv(n,t){let e=Mr(t,this.size,4);n.uniform4fv(this.addr,e)}function Gv(n,t){let e=Mr(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function Vv(n,t){let e=Mr(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function Wv(n,t){let e=Mr(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function Xv(n,t){n.uniform1iv(this.addr,t)}function qv(n,t){n.uniform2iv(this.addr,t)}function $v(n,t){n.uniform3iv(this.addr,t)}function Yv(n,t){n.uniform4iv(this.addr,t)}function Zv(n,t){n.uniform1uiv(this.addr,t)}function Jv(n,t){n.uniform2uiv(this.addr,t)}function Kv(n,t){n.uniform3uiv(this.addr,t)}function jv(n,t){n.uniform4uiv(this.addr,t)}function Qv(n,t,e){let i=this.cache,s=t.length,r=Pc(e,s);Xe(i,r)||(n.uniform1iv(this.addr,r),qe(i,r));let a;this.type===n.SAMPLER_2D_SHADOW?a=Lc($p):a=qp;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function ty(n,t,e){let i=this.cache,s=t.length,r=Pc(e,s);Xe(i,r)||(n.uniform1iv(this.addr,r),qe(i,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Jp,r[a])}function ey(n,t,e){let i=this.cache,s=t.length,r=Pc(e,s);Xe(i,r)||(n.uniform1iv(this.addr,r),qe(i,r));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=Lc(Yp):a=Kp;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function iy(n,t,e){let i=this.cache,s=t.length,r=Pc(e,s);Xe(i,r)||(n.uniform1iv(this.addr,r),qe(i,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Zp,r[a])}function ny(n){switch(n){case 5126:return Bv;case 35664:return zv;case 35665:return kv;case 35666:return Hv;case 35674:return Gv;case 35675:return Vv;case 35676:return Wv;case 5124:case 35670:return Xv;case 35667:case 35671:return qv;case 35668:case 35672:return $v;case 35669:case 35673:return Yv;case 5125:return Zv;case 36294:return Jv;case 36295:return Kv;case 36296:return jv;case 35678:case 36198:case 36298:case 36306:case 35682:return Qv;case 35679:case 36299:case 36307:return ty;case 35680:case 36300:case 36308:case 36293:return ey;case 36289:case 36303:case 36311:case 36292:return iy}}var Gu=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=Ov(e.type)}},Vu=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=ny(e.type)}},Wu=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],i)}}},zu=/(\w+)(\])?(\[|\.)?/g;function Ip(n,t){n.seq.push(t),n.map[t.id]=t}function sy(n,t,e){let i=n.name,s=i.length;for(zu.lastIndex=0;;){let r=zu.exec(i),a=zu.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Ip(e,c===void 0?new Gu(o,n,t):new Vu(o,n,t));break}else{let d=e.map[o];d===void 0&&(d=new Wu(o),Ip(e,d)),e=d}}}var vr=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);sy(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&i.push(a)}return i}};function Pp(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var ry=37297,ay=0;function oy(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}var Lp=new Xt;function ly(n){re._getMatrix(Lp,re.workingColorSpace,n);let t=`mat3( ${Lp.elements.map(e=>e.toFixed(4))} )`;switch(re.getTransfer(n)){case ea:return[t,"LinearTransferOETF"];case me:return[t,"sRGBTransferOETF"];default:return Ht("WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function Dp(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+oy(n.getShaderSource(t),o)}else return r}function cy(n,t){let e=ly(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var hy={[cu]:"Linear",[hu]:"Reinhard",[uu]:"Cineon",[du]:"ACESFilmic",[pu]:"AgX",[mu]:"Neutral",[fu]:"Custom"};function uy(n,t){let e=hy[t];return e===void 0?(Ht("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Ac=new L;function dy(){re.getLuminanceCoefficients(Ac);let n=Ac.x.toFixed(4),t=Ac.y.toFixed(4),e=Ac.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function fy(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ha).join(`
`)}function py(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function my(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:n.getAttribLocation(t,a),locationSize:o}}return e}function Ha(n){return n!==""}function Np(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Up(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var gy=/^[ \t]*#include +<([\w\d./]+)>/gm;function Xu(n){return n.replace(gy,xy)}function xy(n,t){let e=Jt[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Xu(e)}var _y=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Fp(n){return n.replace(_y,vy)}function vy(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Op(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}var yy={[Ra]:"SHADOWMAP_TYPE_PCF",[gr]:"SHADOWMAP_TYPE_VSM"};function by(n){return yy[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var My={[is]:"ENVMAP_MODE_REFRACTION"};function Sy(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":My[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var wy={[zl]:"ENVMAP_BLENDING_MULTIPLY",[Zf]:"ENVMAP_BLENDING_MIX",[Jf]:"ENVMAP_BLENDING_ADD"};function Ey(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":wy[n.combine]||"ENVMAP_BLENDING_NONE"}function Ty(n,t,e,i){let s=n.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=by(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Sy(e),d=Ey(e),u=fy(e),p=py(r),m=s.createProgram(),x,f,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(Ha).join(`
`),x.length>0&&(x+=`
`),f=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(Ha).join(`
`),f.length>0&&(f+=`
`)):(x=[Op(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ha).join(`
`),f=[Op(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==gn?"#define TONE_MAPPING":"",e.toneMapping!==gn?Jt.tonemapping_pars_fragment:"",e.toneMapping!==gn?uy("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Jt.colorspace_pars_fragment,cy("linearToOutputTexel",e.outputColorSpace),dy(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ha).join(`
`)),a=Xu(a),a=Np(a,e),a=Up(a,e),o=Xu(o),o=Np(o,e),o=Up(o,e),a=Fp(a),o=Fp(o),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,x=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,f=["#define varying in",e.glslVersion===Ru?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Ru?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);let v=g+x+a,y=g+f+o,b=Pp(s,s.VERTEX_SHADER,v),S=Pp(s,s.FRAGMENT_SHADER,y);s.attachShader(m,b),s.attachShader(m,S),e.index0AttributeName!==void 0?s.bindAttribLocation(m,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function M(A){if(n.debug.checkShaderErrors){let P=s.getProgramInfoLog(m)||"",B=s.getShaderInfoLog(b)||"",U=s.getShaderInfoLog(S)||"",z=P.trim(),X=B.trim(),D=U.trim(),N=!0,k=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(N=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,m,b,S);else{let H=Dp(s,b,"vertex"),q=Dp(s,S,"fragment");kt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+z+`
`+H+`
`+q)}else z!==""?Ht("WebGLProgram: Program Info Log:",z):(X===""||D==="")&&(k=!1);k&&(A.diagnostics={runnable:N,programLog:z,vertexShader:{log:X,prefix:x},fragmentShader:{log:D,prefix:f}})}s.deleteShader(b),s.deleteShader(S),_=new vr(s,m),w=my(s,m)}let _;this.getUniforms=function(){return _===void 0&&M(this),_};let w;this.getAttributes=function(){return w===void 0&&M(this),w};let C=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=s.getProgramParameter(m,ry)),C},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=ay++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=S,this}var Ay=0,qu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new $u(t),e.set(t,i)),i}},$u=class{constructor(t){this.id=Ay++,this.code=t,this.usedTimes=0}};function Ry(n){return n===ns||n===Fa||n===Oa}function Cy(n,t,e,i,s,r){let a=new ra,o=new qu,l=new Set,c=[],h=new Map,d=i.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(_){return l.add(_),_===0?"uv":`uv${_}`}function m(_,w,C,A,P,B){let U=A.fog,z=P.geometry,X=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?A.environment:null,D=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,N=t.get(_.envMap||X,D),k=u[_.type],H=i.precision;_.precision!==null&&(H=i.getMaxPrecision(_.precision),H!==_.precision&&Ht("WebGLProgram.getParameters:",_.precision,"not supported, using",H,"instead."));let q=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,tt=q!==void 0?q.length:0,bt=0;z.morphAttributes.position!==void 0&&(bt=1),z.morphAttributes.normal!==void 0&&(bt=2),z.morphAttributes.color!==void 0&&(bt=3);let Pt,Y,gt,wt;if(k){let vt=vn[k];Pt=vt.vertexShader,Y=vt.fragmentShader}else{Pt=_.vertexShader,Y=_.fragmentShader;let vt=o.getVertexShaderStage(_),Zt=o.getFragmentShaderStage(_);o.update(_,vt,Zt),gt=vt.id,wt=Zt.id}let Dt=n.getRenderTarget(),xt=n.state.buffers.depth.getReversed(),Nt=P.isInstancedMesh===!0,Te=P.isBatchedMesh===!0,Bt=!!_.map,Kt=!!_.matcap,ce=!!N,Q=ce&&N.isPMREMTexture===!0,ct=!!_.aoMap,at=!!_.lightMap,St=!!_.bumpMap&&_.wireframe===!1,pt=!!_.normalMap,qt=!!_.displacementMap,It=!!_.emissiveMap,te=!!_.metalnessMap,ne=!!_.roughnessMap,fe=_.anisotropy>0,O=_.clearcoat>0,Be=_.diffuseRoughness>0,ee=_.dispersion>0,ve=_.retroreflectivity>0,ot=_.iridescence>0,Ne=_.sheen>0,zt=_.transmission>0,Wt=fe&&!!_.anisotropyMap,R=O&&!!_.clearcoatMap,E=O&&!!_.clearcoatNormalMap,G=O&&!!_.clearcoatRoughnessMap,et=Be&&!!_.diffuseRoughnessMap,j=ot&&!!_.iridescenceMap,lt=ot&&!!_.iridescenceThicknessMap,ut=Ne&&!!_.sheenColorMap,J=Ne&&!!_.sheenRoughnessMap,K=!!_.specularMap,ht=!!_.specularColorMap,Et=!!_.specularIntensityMap,I=zt&&!!_.transmissionMap,Z=zt&&!!_.thicknessMap,it=!!_.gradientMap,rt=!!_.alphaMap,mt=_.alphaTest>0,_t=!!_.alphaHash,Gt=!!_.extensions,nt=gn;_.toneMapped&&(Dt===null||Dt.isXRRenderTarget===!0)&&(nt=n.toneMapping);let $t=Q?N.isCompressedCubeTexture?N.image[0].mipmaps:N.mipmaps:null,Ct={shaderID:k,shaderType:_.type,shaderName:_.name,vertexShader:Pt,fragmentShader:Y,defines:_.defines,customVertexShaderID:gt,customFragmentShaderID:wt,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:H,batching:Te,batchingColor:Te&&P._colorsTexture!==null,instancing:Nt,instancingColor:Nt&&P.instanceColor!==null,instancingMorph:Nt&&P.morphTexture!==null,outputColorSpace:Dt===null?n.outputColorSpace:Dt.isXRRenderTarget===!0?Dt.texture.colorSpace:re.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:Bt,matcap:Kt,envMap:ce,envMapMode:ce&&N.mapping,envMapPMREM:Q,envMapMaxLod:Q?$t.length-1:null,envMapSize:Q?$t[0].width:null,aoMap:ct,lightMap:at,bumpMap:St,normalMap:pt,displacementMap:qt,emissiveMap:It,normalMapObjectSpace:pt&&_.normalMapType===Qf,normalMapTangentSpace:pt&&_.normalMapType===Ba,packedNormalMap:pt&&_.normalMapType===Ba&&Ry(_.normalMap.format),metalnessMap:te,roughnessMap:ne,anisotropy:fe,anisotropyMap:Wt,clearcoat:O,clearcoatMap:R,clearcoatNormalMap:E,clearcoatRoughnessMap:G,diffuseRoughness:Be,diffuseRoughnessMap:et,dispersion:ee,retroreflection:ve,iridescence:ot,iridescenceMap:j,iridescenceThicknessMap:lt,sheen:Ne,sheenColorMap:ut,sheenRoughnessMap:J,specularMap:K,specularColorMap:ht,specularIntensityMap:Et,transmission:zt,transmissionMap:I,thicknessMap:Z,gradientMap:it,opaque:_.transparent===!1&&_.blending===xr&&_.alphaToCoverage===!1,alphaMap:rt,alphaTest:mt,alphaHash:_t,combine:_.combine,mapUv:Bt&&p(_.map.channel),aoMapUv:ct&&p(_.aoMap.channel),lightMapUv:at&&p(_.lightMap.channel),bumpMapUv:St&&p(_.bumpMap.channel),normalMapUv:pt&&p(_.normalMap.channel),displacementMapUv:qt&&p(_.displacementMap.channel),emissiveMapUv:It&&p(_.emissiveMap.channel),metalnessMapUv:te&&p(_.metalnessMap.channel),roughnessMapUv:ne&&p(_.roughnessMap.channel),anisotropyMapUv:Wt&&p(_.anisotropyMap.channel),clearcoatMapUv:R&&p(_.clearcoatMap.channel),clearcoatNormalMapUv:E&&p(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:G&&p(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:et&&p(_.diffuseRoughnessMap.channel),iridescenceMapUv:j&&p(_.iridescenceMap.channel),iridescenceThicknessMapUv:lt&&p(_.iridescenceThicknessMap.channel),sheenColorMapUv:ut&&p(_.sheenColorMap.channel),sheenRoughnessMapUv:J&&p(_.sheenRoughnessMap.channel),specularMapUv:K&&p(_.specularMap.channel),specularColorMapUv:ht&&p(_.specularColorMap.channel),specularIntensityMapUv:Et&&p(_.specularIntensityMap.channel),transmissionMapUv:I&&p(_.transmissionMap.channel),thicknessMapUv:Z&&p(_.thicknessMap.channel),alphaMapUv:rt&&p(_.alphaMap.channel),vertexTangents:!!z.attributes.tangent&&(pt||fe),vertexNormals:!!z.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,pointsUvs:P.isPoints===!0&&!!z.attributes.uv&&(Bt||rt),fog:!!U,useFog:_.fog===!0,fogExp2:!!U&&U.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||z.attributes.normal===void 0&&pt===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:xt,skinning:P.isSkinnedMesh===!0,hasPositionAttribute:z.attributes.position!==void 0,morphTargets:z.morphAttributes.position!==void 0,morphNormals:z.morphAttributes.normal!==void 0,morphColors:z.morphAttributes.color!==void 0,morphTargetsCount:tt,morphTextureStride:bt,numSunLights:w.sun.length,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numSunLightShadows:w.sunShadowMap.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbeGrids:B.filter(vt=>vt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:n.shadowMap.enabled&&C.length>0,shadowMapType:n.shadowMap.type,toneMapping:nt,decodeVideoTexture:Bt&&_.map.isVideoTexture===!0&&re.getTransfer(_.map.colorSpace)===me,decodeVideoTextureEmissive:It&&_.emissiveMap.isVideoTexture===!0&&re.getTransfer(_.emissiveMap.colorSpace)===me,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===Oe,flipSided:_.side===Qe,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:Gt&&_.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Gt&&_.extensions.multiDraw===!0||Te)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return Ct.vertexUv1s=l.has(1),Ct.vertexUv2s=l.has(2),Ct.vertexUv3s=l.has(3),l.clear(),Ct}function x(_){let w=[];if(_.shaderID?w.push(_.shaderID):(w.push(_.customVertexShaderID),w.push(_.customFragmentShaderID)),_.defines!==void 0)for(let C in _.defines)w.push(C),w.push(_.defines[C]);return _.isRawShaderMaterial===!1&&(f(w,_),g(w,_)),w.push(_.customProgramCacheKey),w.join()}function f(_,w){_.push(w.precision),_.push(w.outputColorSpace),_.push(w.envMapMode),_.push(w.envMapPMREM),_.push(w.envMapMaxLod),_.push(w.envMapSize),_.push(w.mapUv),_.push(w.alphaMapUv),_.push(w.lightMapUv),_.push(w.aoMapUv),_.push(w.bumpMapUv),_.push(w.normalMapUv),_.push(w.displacementMapUv),_.push(w.emissiveMapUv),_.push(w.metalnessMapUv),_.push(w.roughnessMapUv),_.push(w.anisotropyMapUv),_.push(w.clearcoatMapUv),_.push(w.clearcoatNormalMapUv),_.push(w.clearcoatRoughnessMapUv),_.push(w.diffuseRoughnessMapUv),_.push(w.iridescenceMapUv),_.push(w.iridescenceThicknessMapUv),_.push(w.sheenColorMapUv),_.push(w.sheenRoughnessMapUv),_.push(w.specularMapUv),_.push(w.specularColorMapUv),_.push(w.specularIntensityMapUv),_.push(w.transmissionMapUv),_.push(w.thicknessMapUv),_.push(w.combine),_.push(w.fogExp2),_.push(w.sizeAttenuation),_.push(w.morphTargetsCount),_.push(w.numSunLights),_.push(w.numDirLights),_.push(w.numPointLights),_.push(w.numSpotLights),_.push(w.numSpotLightMaps),_.push(w.numHemiLights),_.push(w.numRectAreaLights),_.push(w.numSunLightShadows),_.push(w.numDirLightShadows),_.push(w.numPointLightShadows),_.push(w.numSpotLightShadows),_.push(w.numSpotLightShadowsWithMaps),_.push(w.numLightProbeGrids),_.push(w.shadowMapType),_.push(w.toneMapping),_.push(w.numClippingPlanes),_.push(w.numClipIntersection),_.push(w.depthPacking)}function g(_,w){a.disableAll(),w.instancing&&a.enable(0),w.instancingColor&&a.enable(1),w.instancingMorph&&a.enable(2),w.matcap&&a.enable(3),w.envMap&&a.enable(4),w.normalMapObjectSpace&&a.enable(5),w.normalMapTangentSpace&&a.enable(6),w.clearcoat&&a.enable(7),w.iridescence&&a.enable(8),w.alphaTest&&a.enable(9),w.vertexColors&&a.enable(10),w.vertexAlphas&&a.enable(11),w.vertexUv1s&&a.enable(12),w.vertexUv2s&&a.enable(13),w.vertexUv3s&&a.enable(14),w.vertexTangents&&a.enable(15),w.anisotropy&&a.enable(16),w.alphaHash&&a.enable(17),w.batching&&a.enable(18),w.dispersion&&a.enable(19),w.retroreflection&&a.enable(24),w.diffuseRoughness&&a.enable(25),w.batchingColor&&a.enable(20),w.gradientMap&&a.enable(21),w.packedNormalMap&&a.enable(22),w.vertexNormals&&a.enable(23),_.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reversedDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.decodeVideoTextureEmissive&&a.enable(20),w.alphaToCoverage&&a.enable(21),w.numLightProbeGrids>0&&a.enable(22),w.hasPositionAttribute&&a.enable(23),_.push(a.mask)}function v(_){let w=u[_.type],C;if(w){let A=vn[w];C=_p.clone(A.uniforms)}else C=_.uniforms;return C}function y(_,w){let C=h.get(w);return C!==void 0?++C.usedTimes:(C=new Ty(n,w,_,s),c.push(C),h.set(w,C)),C}function b(_){if(--_.usedTimes===0){let w=c.indexOf(_);c[w]=c[c.length-1],c.pop(),h.delete(_.cacheKey),_.destroy()}}function S(_){o.remove(_)}function M(){o.dispose()}return{getParameters:m,getProgramCacheKey:x,getUniforms:v,acquireProgram:y,releaseProgram:b,releaseShaderCache:S,programs:c,dispose:M}}function Iy(){let n=new WeakMap;function t(a){return n.has(a)}function e(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,l){n.get(a)[o]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function Py(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.materialVariant!==t.materialVariant?n.materialVariant-t.materialVariant:n.z!==t.z?n.z-t.z:n.id-t.id}function Bp(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function zp(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function a(u){let p=0;return u.isInstancedMesh&&(p+=2),u.isSkinnedMesh&&(p+=1),p}function o(u,p,m,x,f,g){let v=n[t];return v===void 0?(v={id:u.id,object:u,geometry:p,material:m,materialVariant:a(u),groupOrder:x,renderOrder:u.renderOrder,z:f,group:g},n[t]=v):(v.id=u.id,v.object=u,v.geometry=p,v.material=m,v.materialVariant=a(u),v.groupOrder=x,v.renderOrder=u.renderOrder,v.z=f,v.group=g),t++,v}function l(u,p,m,x,f,g,v){v.reversedDepth===!0&&(f=-f);let y=o(u,p,m,x,f,g);m.transmission>0?i.push(y):m.transparent===!0?s.push(y):e.push(y)}function c(u,p,m,x,f,g){let v=o(u,p,m,x,f,g);m.transmission>0?i.unshift(v):m.transparent===!0?s.unshift(v):e.unshift(v)}function h(u,p){e.length>1&&e.sort(u||Py),i.length>1&&i.sort(p||Bp),s.length>1&&s.sort(p||Bp)}function d(){for(let u=t,p=n.length;u<p;u++){let m=n[u];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:d,sort:h}}function Ly(){let n=new WeakMap;function t(i,s){let r=n.get(i),a;return r===void 0?(a=new zp,n.set(i,[a])):s>=r.length?(a=new zp,r.push(a)):a=r[s],a}function e(){n=new WeakMap}return{get:t,dispose:e}}function Dy(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new L,color:new Ut};break;case"SpotLight":e={position:new L,direction:new L,color:new Ut,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new L,color:new Ut,distance:0,decay:0};break;case"HemisphereLight":e={direction:new L,skyColor:new Ut,groundColor:new Ut};break;case"RectAreaLight":e={color:new Ut,position:new L,halfWidth:new L,halfHeight:new L};break}return n[t.id]=e,e}}}function Ny(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new st};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new st};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new st,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var Uy=0;function Fy(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function Oy(n){let t=new Dy,e=Ny(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new L,r=new ae,a=new ae;function o(c){let h=0,d=0,u=0,p=0,m=0,x=0,f=0,g=0,v=0,y=0,b=0,S=0,M=0,_=0,w=0,C=0;c.sort(Fy);for(let P=0,B=c.length;P<B;P++){let U=c[P],z=U.color,X=U.intensity,D=U.distance,N=null;if(U.shadow&&U.shadow.map&&(U.shadow.map.texture.format===ns?N=U.shadow.map.texture:N=U.shadow.map.depthTexture||U.shadow.map.texture),U.isAmbientLight)h+=z.r*X,d+=z.g*X,u+=z.b*X;else if(U.isSunLight){let k=t.get(U);if(k.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){let H=U.shadow,q=e.get(U);q.shadowIntensity=H.intensity,q.shadowBias=H.bias,q.shadowNormalBias=H.normalBias,q.shadowRadius=H.radius,q.shadowMapSize.copy(H.mapSize).multiply(H.getFrameExtents()),i.sunShadow[m]=q,i.sunShadowMap[m]=N;let tt=H.getViewportCount();for(let bt=0;bt<tt;bt++)i.sunShadowMatrix[x+bt]=H.getMatrix(bt),i.sunShadowCascade[x+bt]=H._cascadeData[bt];x+=tt,m++}i.sun[p]=k,p++}else if(U.isDirectionalLight){let k=t.get(U);if(k.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){let H=U.shadow,q=e.get(U);q.shadowIntensity=H.intensity,q.shadowBias=H.bias,q.shadowNormalBias=H.normalBias,q.shadowRadius=H.radius,q.shadowMapSize=H.mapSize,i.directionalShadow[f]=q,i.directionalShadowMap[f]=N,i.directionalShadowMatrix[f]=U.shadow.matrix,S++}i.directional[f]=k,f++}else if(U.isSpotLight){let k=t.get(U);k.position.setFromMatrixPosition(U.matrixWorld),k.color.copy(z).multiplyScalar(X),k.distance=D,k.coneCos=Math.cos(U.angle),k.penumbraCos=Math.cos(U.angle*(1-U.penumbra)),k.decay=U.decay,i.spot[v]=k;let H=U.shadow;if(U.map&&(i.spotLightMap[w]=U.map,w++,H.updateMatrices(U),U.castShadow&&C++),i.spotLightMatrix[v]=H.matrix,U.castShadow){let q=e.get(U);q.shadowIntensity=H.intensity,q.shadowBias=H.bias,q.shadowNormalBias=H.normalBias,q.shadowRadius=H.radius,q.shadowMapSize=H.mapSize,i.spotShadow[v]=q,i.spotShadowMap[v]=N,_++}v++}else if(U.isRectAreaLight){let k=t.get(U);k.color.copy(z).multiplyScalar(X),k.halfWidth.set(U.width*.5,0,0),k.halfHeight.set(0,U.height*.5,0),i.rectArea[y]=k,y++}else if(U.isPointLight){let k=t.get(U);if(k.color.copy(U.color).multiplyScalar(U.intensity),k.distance=U.distance,k.decay=U.decay,U.castShadow){let H=U.shadow,q=e.get(U);q.shadowIntensity=H.intensity,q.shadowBias=H.bias,q.shadowNormalBias=H.normalBias,q.shadowRadius=H.radius,q.shadowMapSize=H.mapSize,q.shadowCameraNear=H.camera.near,q.shadowCameraFar=H.camera.far,i.pointShadow[g]=q,i.pointShadowMap[g]=N,i.pointShadowMatrix[g]=U.shadow.matrix,M++}i.point[g]=k,g++}else if(U.isHemisphereLight){let k=t.get(U);k.skyColor.copy(U.color).multiplyScalar(X),k.groundColor.copy(U.groundColor).multiplyScalar(X),i.hemi[b]=k,b++}}y>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=yt.LTC_FLOAT_1,i.rectAreaLTC2=yt.LTC_FLOAT_2):(i.rectAreaLTC1=yt.LTC_HALF_1,i.rectAreaLTC2=yt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=d,i.ambient[2]=u;let A=i.hash;(A.sunLength!==p||A.directionalLength!==f||A.pointLength!==g||A.spotLength!==v||A.rectAreaLength!==y||A.hemiLength!==b||A.numSunShadows!==m||A.numDirectionalShadows!==S||A.numPointShadows!==M||A.numSpotShadows!==_||A.numSpotMaps!==w)&&(i.sun.length=p,i.directional.length=f,i.spot.length=v,i.rectArea.length=y,i.point.length=g,i.hemi.length=b,i.sunShadow.length=m,i.sunShadowMap.length=m,i.sunShadowMatrix.length=x,i.sunShadowCascade.length=x,i.directionalShadow.length=S,i.directionalShadowMap.length=S,i.directionalShadowMatrix.length=S,i.pointShadow.length=M,i.pointShadowMap.length=M,i.pointShadowMatrix.length=M,i.spotShadow.length=_,i.spotShadowMap.length=_,i.spotLightMatrix.length=_+w-C,i.spotLightMap.length=w,i.numSpotLightShadowsWithMaps=C,A.sunLength=p,A.directionalLength=f,A.pointLength=g,A.spotLength=v,A.rectAreaLength=y,A.hemiLength=b,A.numSunShadows=m,A.numDirectionalShadows=S,A.numPointShadows=M,A.numSpotShadows=_,A.numSpotMaps=w,i.version=Uy++)}function l(c,h){let d=0,u=0,p=0,m=0,x=0,f=0,g=h.matrixWorldInverse;for(let v=0,y=c.length;v<y;v++){let b=c[v];if(b.isSunLight){let S=i.sun[d];S.direction.setFromMatrixPosition(b.matrixWorld),S.direction.transformDirection(g),d++}else if(b.isDirectionalLight){let S=i.directional[u];S.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(g),u++}else if(b.isSpotLight){let S=i.spot[m];S.position.setFromMatrixPosition(b.matrixWorld),S.position.applyMatrix4(g),S.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(g),m++}else if(b.isRectAreaLight){let S=i.rectArea[x];S.position.setFromMatrixPosition(b.matrixWorld),S.position.applyMatrix4(g),a.identity(),r.copy(b.matrixWorld),r.premultiply(g),a.extractRotation(r),S.halfWidth.set(b.width*.5,0,0),S.halfHeight.set(0,b.height*.5,0),S.halfWidth.applyMatrix4(a),S.halfHeight.applyMatrix4(a),x++}else if(b.isPointLight){let S=i.point[p];S.position.setFromMatrixPosition(b.matrixWorld),S.position.applyMatrix4(g),p++}else if(b.isHemisphereLight){let S=i.hemi[f];S.direction.setFromMatrixPosition(b.matrixWorld),S.direction.transformDirection(g),f++}}}return{setup:o,setupView:l,state:i}}function kp(n){let t=new Oy(n),e=[],i=[],s=[];function r(d){h.camera=d,e.length=0,i.length=0,s.length=0}function a(d){d.isLightProbeGrid?s.push(d):e.push(d)}function o(d){i.push(d)}function l(){t.setup(e),s.sort((d,u)=>d.priority-u.priority||d.id-u.id)}function c(d){t.setupView(e,d)}let h={lightsArray:e,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function By(n){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new kp(n),t.set(s,[o])):r>=a.length?(o=new kp(n),a.push(o)):o=a[r],o}function i(){t=new WeakMap}return{get:e,dispose:i}}var zy=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,ky=`uniform sampler2D shadow_pass;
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
}`,Hy=[new L(1,0,0),new L(-1,0,0),new L(0,1,0),new L(0,-1,0),new L(0,0,1),new L(0,0,-1)],Gy=[new L(0,-1,0),new L(0,-1,0),new L(0,0,1),new L(0,0,-1),new L(0,-1,0),new L(0,-1,0)],Hp=new ae,ka=new L,ku=new L;function Vy(n,t,e){let i=new Jn,s=new st,r=new st,a=new Me,o=new Sl,l=new wl,c={},h=e.maxTextureSize,d={[es]:Qe,[Qe]:es,[Oe]:Oe},u=new vi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new st},radius:{value:4}},vertexShader:zy,fragmentShader:ky}),p=u.clone();p.defines.HORIZONTAL_PASS=1;let m=new ue;m.setAttribute("position",new be(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Ft(m,u),f=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ra;let g=this.type;this.render=function(M,_,w){if(f.enabled===!1||f.autoUpdate===!1&&f.needsUpdate===!1||M.length===0)return;this.type===Bl&&(Ht("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ra);let C=n.getRenderTarget(),A=n.getActiveCubeFace(),P=n.getActiveMipmapLevel(),B=n.state;B.setBlending(Es),B.buffers.depth.getReversed()===!0?B.buffers.color.setClear(0,0,0,0):B.buffers.color.setClear(1,1,1,1),B.buffers.depth.setTest(!0),B.setScissorTest(!1);let U=g!==this.type;U&&_.traverse(function(z){z.material&&(Array.isArray(z.material)?z.material.forEach(X=>X.needsUpdate=!0):z.material.needsUpdate=!0)});for(let z=0,X=M.length;z<X;z++){let D=M[z],N=D.shadow;if(N===void 0){Ht("WebGLShadowMap:",D,"has no shadow.");continue}if(N.autoUpdate===!1&&N.needsUpdate===!1)continue;s.copy(N.mapSize);let k=N.getFrameExtents();s.multiply(k),r.copy(N.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/k.x),s.x=r.x*k.x,N.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/k.y),s.y=r.y*k.y,N.mapSize.y=r.y));let H=n.state.buffers.depth.getReversed();if(N.camera._reversedDepth=H,N.map===null||U===!0){if(N.map!==null&&(N.map.depthTexture!==null&&(N.map.depthTexture.dispose(),N.map.depthTexture=null),N.map.dispose()),this.type===gr){if(D.isPointLight){Ht("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}N.map=new Ti(s.x,s.y,{format:ns,type:ji,minFilter:di,magFilter:di,generateMipmaps:!1}),N.map.texture.name=D.name+".shadowMap",N.map.depthTexture=new Bn(s.x,s.y,mi),N.map.depthTexture.name=D.name+".shadowMapDepth",N.map.depthTexture.format=hn,N.map.depthTexture.compareFunction=null,N.map.depthTexture.minFilter=Le,N.map.depthTexture.magFilter=Le}else D.isPointLight?(N.map=new Ga(s.x),N.map.depthTexture=new ha(s.x,Ki)):(N.map=new Ti(s.x,s.y),N.map.depthTexture=new Bn(s.x,s.y,Ki)),N.map.depthTexture.name=D.name+".shadowMap",N.map.depthTexture.format=hn,this.type===Ra?(N.map.depthTexture.compareFunction=H?Eu:wu,N.map.depthTexture.minFilter=di,N.map.depthTexture.magFilter=di):(N.map.depthTexture.compareFunction=null,N.map.depthTexture.minFilter=Le,N.map.depthTexture.magFilter=Le);N.camera.updateProjectionMatrix()}N.map.isWebGLCubeRenderTarget!==!0&&(N.map.width!==s.x||N.map.height!==s.y)&&N.map.setSize(s.x,s.y);let q=N.map.isWebGLCubeRenderTarget?6:N.getViewportCount();D.isPointLight!==!0&&N.updateMatrices(D,w);let tt=(N.camera.layers.mask&4294967294)!==0?N.camera.layers:w.layers;for(let bt=0;bt<q;bt++){let Pt=N.getCamera(bt);if(D.isPointLight){let Y=N.camera,gt=N.matrix,wt=D.distance||Y.far;wt!==Y.far&&(Y.far=wt,Y.updateProjectionMatrix()),ka.setFromMatrixPosition(D.matrixWorld),Y.position.copy(ka),ku.copy(Y.position),ku.add(Hy[bt]),Y.up.copy(Gy[bt]),Y.lookAt(ku),Y.updateMatrixWorld(),gt.makeTranslation(-ka.x,-ka.y,-ka.z),Hp.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),N._frustum.setFromProjectionMatrix(Hp,Y.coordinateSystem,Y.reversedDepth)}if(N.map.isWebGLCubeRenderTarget)n.setRenderTarget(N.map,bt),n.clear();else{bt===0&&(n.setRenderTarget(N.map),n.clear());let Y=N.getViewport(bt);a.set(r.x*Y.x,r.y*Y.y,r.x*Y.z,r.y*Y.w),B.viewport(a)}i=N.getFrustum(bt),b(_,w,Pt,D,tt,this.type)}N.isPointLightShadow!==!0&&this.type===gr&&v(N,w),N.needsUpdate=!1}g=this.type,f.needsUpdate=!1,n.setRenderTarget(C,A,P)};function v(M,_){let w=t.update(x);u.defines.VSM_SAMPLES!==M.blurSamples&&(u.defines.VSM_SAMPLES=M.blurSamples,p.defines.VSM_SAMPLES=M.blurSamples,u.needsUpdate=!0,p.needsUpdate=!0),M.mapPass===null?M.mapPass=new Ti(s.x,s.y,{format:ns,type:ji}):(M.mapPass.width!==M.map.width||M.mapPass.height!==M.map.height)&&M.mapPass.setSize(M.map.width,M.map.height),u.uniforms.shadow_pass.value=M.map.depthTexture,u.uniforms.resolution.value.set(M.map.width,M.map.height),u.uniforms.radius.value=M.radius,n.setRenderTarget(M.mapPass),n.clear(),n.renderBufferDirect(_,null,w,u,x,null),p.uniforms.shadow_pass.value=M.mapPass.texture,p.uniforms.resolution.value.set(M.map.width,M.map.height),p.uniforms.radius.value=M.radius,n.setRenderTarget(M.map),n.clear(),n.renderBufferDirect(_,null,w,p,x,null)}function y(M,_,w,C){let A=null,P=w.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(P!==void 0)A=P;else if(A=w.isPointLight===!0?l:o,n.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){let B=A.uuid,U=_.uuid,z=c[B];z===void 0&&(z={},c[B]=z);let X=z[U];X===void 0&&(X=A.clone(),z[U]=X,_.addEventListener("dispose",S)),A=X}if(A.visible=_.visible,A.wireframe=_.wireframe,C===gr?A.side=_.shadowSide!==null?_.shadowSide:_.side:A.side=_.shadowSide!==null?_.shadowSide:d[_.side],A.alphaMap=_.alphaMap,A.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,A.map=_.map,A.clipShadows=_.clipShadows,A.clippingPlanes=_.clippingPlanes,A.clipIntersection=_.clipIntersection,A.displacementMap=_.displacementMap,A.displacementScale=_.displacementScale,A.displacementBias=_.displacementBias,A.wireframeLinewidth=_.wireframeLinewidth,A.linewidth=_.linewidth,w.isPointLight===!0&&A.isMeshDistanceMaterial===!0){let B=n.properties.get(A);B.light=w}return A}function b(M,_,w,C,A,P){if(M.visible===!1)return;if(M.layers.test(A)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&P===gr)&&(!M.frustumCulled||M.intersectsFrustum(i))){M.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,M.matrixWorld);let z=t.update(M),X=M.material;if(Array.isArray(X)){let D=z.groups;for(let N=0,k=D.length;N<k;N++){let H=D[N],q=X[H.materialIndex];if(q&&q.visible){let tt=y(M,q,C,P);M.onBeforeShadow(n,M,_,w,z,tt,H),n.renderBufferDirect(w,null,z,tt,M,H),M.onAfterShadow(n,M,_,w,z,tt,H)}}}else if(X.visible){let D=y(M,X,C,P);M.onBeforeShadow(n,M,_,w,z,D,null),n.renderBufferDirect(w,null,z,D,M,null),M.onAfterShadow(n,M,_,w,z,D,null)}}let U=M.children;for(let z=0,X=U.length;z<X;z++)b(U[z],_,w,C,A,P)}function S(M){M.target.removeEventListener("dispose",S);for(let w in c){let C=c[w],A=M.target.uuid;A in C&&(C[A].dispose(),delete C[A])}}}function Wy(n,t){function e(){let I=!1,Z=new Me,it=null,rt=new Me(0,0,0,0);return{setMask:function(mt){it!==mt&&!I&&(n.colorMask(mt,mt,mt,mt),it=mt)},setLocked:function(mt){I=mt},setClear:function(mt,_t,Gt,nt,$t){$t===!0&&(mt*=nt,_t*=nt,Gt*=nt),Z.set(mt,_t,Gt,nt),rt.equals(Z)===!1&&(n.clearColor(mt,_t,Gt,nt),rt.copy(Z))},reset:function(){I=!1,it=null,rt.set(-1,0,0,0)}}}function i(){let I=!1,Z=!1,it=null,rt=null,mt=null;return{setReversed:function(_t){if(Z!==_t){let Gt=t.get("EXT_clip_control");_t?Gt.clipControlEXT(Gt.LOWER_LEFT_EXT,Gt.ZERO_TO_ONE_EXT):Gt.clipControlEXT(Gt.LOWER_LEFT_EXT,Gt.NEGATIVE_ONE_TO_ONE_EXT),Z=_t;let nt=mt;mt=null,this.setClear(nt)}},getReversed:function(){return Z},setTest:function(_t){_t?xt(n.DEPTH_TEST):Nt(n.DEPTH_TEST)},setMask:function(_t){it!==_t&&!I&&(n.depthMask(_t),it=_t)},setFunc:function(_t){if(Z&&(_t=cp[_t]),rt!==_t){switch(_t){case jo:n.depthFunc(n.NEVER);break;case Qo:n.depthFunc(n.ALWAYS);break;case tl:n.depthFunc(n.LESS);break;case er:n.depthFunc(n.LEQUAL);break;case el:n.depthFunc(n.EQUAL);break;case il:n.depthFunc(n.GEQUAL);break;case nl:n.depthFunc(n.GREATER);break;case sl:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}rt=_t}},setLocked:function(_t){I=_t},setClear:function(_t){mt!==_t&&(mt=_t,Z&&(_t=1-_t),n.clearDepth(_t))},reset:function(){I=!1,it=null,rt=null,mt=null,Z=!1}}}function s(){let I=!1,Z=null,it=null,rt=null,mt=null,_t=null,Gt=null,nt=null,$t=null;return{setTest:function(Ct){I||(Ct?xt(n.STENCIL_TEST):Nt(n.STENCIL_TEST))},setMask:function(Ct){Z!==Ct&&!I&&(n.stencilMask(Ct),Z=Ct)},setFunc:function(Ct,vt,Zt){(it!==Ct||rt!==vt||mt!==Zt)&&(n.stencilFunc(Ct,vt,Zt),it=Ct,rt=vt,mt=Zt)},setOp:function(Ct,vt,Zt){(_t!==Ct||Gt!==vt||nt!==Zt)&&(n.stencilOp(Ct,vt,Zt),_t=Ct,Gt=vt,nt=Zt)},setLocked:function(Ct){I=Ct},setClear:function(Ct){$t!==Ct&&(n.clearStencil(Ct),$t=Ct)},reset:function(){I=!1,Z=null,it=null,rt=null,mt=null,_t=null,Gt=null,nt=null,$t=null}}}let r=new e,a=new i,o=new s,l={},c=new WeakMap,h={},d={},u={},p=new WeakMap,m=[],x=null,f=!1,g=null,v=null,y=null,b=null,S=null,M=null,_=null,w=new Ut(0,0,0),C=0,A=!1,P=null,B=null,U=null,z=null,X=null,D=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),N=!1,k=0,H=n.getParameter(n.VERSION);H.indexOf("WebGL")!==-1?(k=parseFloat(/^WebGL (\d)/.exec(H)[1]),N=k>=1):H.indexOf("OpenGL ES")!==-1&&(k=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),N=k>=2);let q=null,tt={},bt=n.getParameter(n.SCISSOR_BOX),Pt=n.getParameter(n.VIEWPORT),Y=new Me().fromArray(bt),gt=new Me().fromArray(Pt);function wt(I,Z,it,rt){let mt=new Uint8Array(4),_t=n.createTexture();n.bindTexture(I,_t),n.texParameteri(I,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(I,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Gt=0;Gt<it;Gt++)I===n.TEXTURE_3D||I===n.TEXTURE_2D_ARRAY?n.texImage3D(Z,0,n.RGBA,1,1,rt,0,n.RGBA,n.UNSIGNED_BYTE,mt):n.texImage2D(Z+Gt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,mt);return _t}let Dt={};Dt[n.TEXTURE_2D]=wt(n.TEXTURE_2D,n.TEXTURE_2D,1),Dt[n.TEXTURE_CUBE_MAP]=wt(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Dt[n.TEXTURE_2D_ARRAY]=wt(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Dt[n.TEXTURE_3D]=wt(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),xt(n.DEPTH_TEST),a.setFunc(er),pt(!1),qt(su),xt(n.CULL_FACE),at(Es);function xt(I){h[I]!==!0&&(n.enable(I),h[I]=!0)}function Nt(I){h[I]!==!1&&(n.disable(I),h[I]=!1)}function Te(I,Z){return I===n.FRAMEBUFFER?u[n.DRAW_FRAMEBUFFER]===Z&&u[n.READ_FRAMEBUFFER]===Z?!1:(n.bindFramebuffer(n.FRAMEBUFFER,Z),u[n.DRAW_FRAMEBUFFER]=Z,u[n.READ_FRAMEBUFFER]=Z,!0):u[I]===Z?!1:(n.bindFramebuffer(I,Z),u[I]=Z,!0)}function Bt(I){return I===n.FRAMEBUFFER&&(I=n.DRAW_FRAMEBUFFER),u[I]||null}function Kt(I,Z){let it=m,rt=!1;if(I){it=p.get(Z),it===void 0&&(it=[],p.set(Z,it));let mt=I.textures;if(it.length!==mt.length||it[0]!==n.COLOR_ATTACHMENT0){for(let _t=0,Gt=mt.length;_t<Gt;_t++)it[_t]=n.COLOR_ATTACHMENT0+_t;it.length=mt.length,rt=!0}}else it[0]!==n.BACK&&(it[0]=n.BACK,rt=!0);rt&&n.drawBuffers(it)}function ce(I){return x!==I?(n.useProgram(I),x=I,!0):!1}let Q={[Ts]:n.FUNC_ADD,[Lf]:n.FUNC_SUBTRACT,[Df]:n.FUNC_REVERSE_SUBTRACT};Q[Nf]=n.MIN,Q[Uf]=n.MAX;let ct={[Ff]:n.ZERO,[Of]:n.ONE,[Bf]:n.SRC_COLOR,[ou]:n.SRC_ALPHA,[Wf]:n.SRC_ALPHA_SATURATE,[Gf]:n.DST_COLOR,[kf]:n.DST_ALPHA,[zf]:n.ONE_MINUS_SRC_COLOR,[lu]:n.ONE_MINUS_SRC_ALPHA,[Vf]:n.ONE_MINUS_DST_COLOR,[Hf]:n.ONE_MINUS_DST_ALPHA,[Xf]:n.CONSTANT_COLOR,[qf]:n.ONE_MINUS_CONSTANT_COLOR,[$f]:n.CONSTANT_ALPHA,[Yf]:n.ONE_MINUS_CONSTANT_ALPHA};function at(I,Z,it,rt,mt,_t,Gt,nt,$t,Ct){if(I===Es){f===!0&&(Nt(n.BLEND),f=!1);return}if(f===!1&&(xt(n.BLEND),f=!0),I!==Pf){if(I!==g||Ct!==A){if((v!==Ts||S!==Ts)&&(n.blendEquation(n.FUNC_ADD),v=Ts,S=Ts),Ct)switch(I){case xr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Ca:n.blendFunc(n.ONE,n.ONE);break;case ru:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case au:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:kt("WebGLState: Invalid blending: ",I);break}else switch(I){case xr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Ca:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case ru:kt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case au:kt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:kt("WebGLState: Invalid blending: ",I);break}y=null,b=null,M=null,_=null,w.set(0,0,0),C=0,g=I,A=Ct}return}mt=mt||Z,_t=_t||it,Gt=Gt||rt,(Z!==v||mt!==S)&&(n.blendEquationSeparate(Q[Z],Q[mt]),v=Z,S=mt),(it!==y||rt!==b||_t!==M||Gt!==_)&&(n.blendFuncSeparate(ct[it],ct[rt],ct[_t],ct[Gt]),y=it,b=rt,M=_t,_=Gt),(nt.equals(w)===!1||$t!==C)&&(n.blendColor(nt.r,nt.g,nt.b,$t),w.copy(nt),C=$t),g=I,A=!1}function St(I,Z){I.side===Oe?Nt(n.CULL_FACE):xt(n.CULL_FACE);let it=I.side===Qe;Z&&(it=!it),pt(it),I.blending===xr&&I.transparent===!1?at(Es):at(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),a.setFunc(I.depthFunc),a.setTest(I.depthTest),a.setMask(I.depthWrite),r.setMask(I.colorWrite);let rt=I.stencilWrite;o.setTest(rt),rt&&(o.setMask(I.stencilWriteMask),o.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),o.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass)),te(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?xt(n.SAMPLE_ALPHA_TO_COVERAGE):Nt(n.SAMPLE_ALPHA_TO_COVERAGE)}function pt(I){P!==I&&(I?n.frontFace(n.CW):n.frontFace(n.CCW),P=I)}function qt(I){I!==Cf?(xt(n.CULL_FACE),I!==B&&(I===su?n.cullFace(n.BACK):I===If?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Nt(n.CULL_FACE),B=I}function It(I){I!==U&&(N&&n.lineWidth(I),U=I)}function te(I,Z,it){I?(xt(n.POLYGON_OFFSET_FILL),(z!==Z||X!==it)&&(z=Z,X=it,a.getReversed()&&(Z=-Z,it=-it),n.polygonOffset(Z,it))):Nt(n.POLYGON_OFFSET_FILL)}function ne(I){I?xt(n.SCISSOR_TEST):Nt(n.SCISSOR_TEST)}function fe(I){I===void 0&&(I=n.TEXTURE0+D-1),q!==I&&(n.activeTexture(I),q=I)}function O(I,Z,it){it===void 0&&(q===null?it=n.TEXTURE0+D-1:it=q);let rt=tt[it];rt===void 0&&(rt={type:void 0,texture:void 0},tt[it]=rt),(rt.type!==I||rt.texture!==Z)&&(q!==it&&(n.activeTexture(it),q=it),n.bindTexture(I,Z||Dt[I]),rt.type=I,rt.texture=Z)}function Be(){let I=tt[q];I!==void 0&&I.type!==void 0&&(n.bindTexture(I.type,null),I.type=void 0,I.texture=void 0)}function ee(){try{n.compressedTexImage2D(...arguments)}catch(I){kt("WebGLState:",I)}}function ve(){try{n.compressedTexImage3D(...arguments)}catch(I){kt("WebGLState:",I)}}function ot(){try{n.texSubImage2D(...arguments)}catch(I){kt("WebGLState:",I)}}function Ne(){try{n.texSubImage3D(...arguments)}catch(I){kt("WebGLState:",I)}}function zt(){try{n.compressedTexSubImage2D(...arguments)}catch(I){kt("WebGLState:",I)}}function Wt(){try{n.compressedTexSubImage3D(...arguments)}catch(I){kt("WebGLState:",I)}}function R(){try{n.texStorage2D(...arguments)}catch(I){kt("WebGLState:",I)}}function E(){try{n.texStorage3D(...arguments)}catch(I){kt("WebGLState:",I)}}function G(){try{n.texImage2D(...arguments)}catch(I){kt("WebGLState:",I)}}function et(){try{n.texImage3D(...arguments)}catch(I){kt("WebGLState:",I)}}function j(I){return d[I]!==void 0?d[I]:n.getParameter(I)}function lt(I,Z){d[I]!==Z&&(n.pixelStorei(I,Z),d[I]=Z)}function ut(I){Y.equals(I)===!1&&(n.scissor(I.x,I.y,I.z,I.w),Y.copy(I))}function J(I){gt.equals(I)===!1&&(n.viewport(I.x,I.y,I.z,I.w),gt.copy(I))}function K(I,Z){let it=c.get(Z);it===void 0&&(it=new WeakMap,c.set(Z,it));let rt=it.get(I);rt===void 0&&(rt=n.getUniformBlockIndex(Z,I.name),n.uniformBlockBinding(Z,rt,rt),it.set(I,rt))}function ht(I,Z,it){let mt=c.get(Z).get(I);l[mt]!==it&&(n.bindBufferBase(n.UNIFORM_BUFFER,mt,it),l[mt]=it)}function Et(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),h={},d={},q=null,tt={},u={},l={},p=new WeakMap,m=[],x=null,f=!1,g=null,v=null,y=null,b=null,S=null,M=null,_=null,w=new Ut(0,0,0),C=0,A=!1,P=null,B=null,U=null,z=null,X=null,Y.set(0,0,n.canvas.width,n.canvas.height),gt.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:xt,disable:Nt,bindFramebuffer:Te,getBoundFramebuffer:Bt,drawBuffers:Kt,useProgram:ce,setBlending:at,setMaterial:St,setFlipSided:pt,setCullFace:qt,setLineWidth:It,setPolygonOffset:te,setScissorTest:ne,activeTexture:fe,bindTexture:O,unbindTexture:Be,compressedTexImage2D:ee,compressedTexImage3D:ve,texImage2D:G,texImage3D:et,pixelStorei:lt,getParameter:j,updateUBOMapping:K,uniformBlockBinding:ht,texStorage2D:R,texStorage3D:E,texSubImage2D:ot,texSubImage3D:Ne,compressedTexSubImage2D:zt,compressedTexSubImage3D:Wt,scissor:ut,viewport:J,reset:Et}}function Xy(n,t,e,i,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new st,h=new WeakMap,d=new Set,u,p=new WeakMap,m=new Set,x=new FinalizationRegistry(R=>m.delete(R)),f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(R,E){return f?new OffscreenCanvas(R,E):ia("canvas")}function v(R,E,G){let et=1,j=Wt(R);if((j.width>G||j.height>G)&&(et=G/Math.max(j.width,j.height)),et<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let lt=Math.floor(et*j.width),ut=Math.floor(et*j.height);u===void 0&&(u=g(lt,ut));let J=E?g(lt,ut):u;return J.width=lt,J.height=ut,J.getContext("2d").drawImage(R,0,0,lt,ut),Ht("WebGLRenderer: Texture has been resized from ("+j.width+"x"+j.height+") to ("+lt+"x"+ut+")."),J}else return"data"in R&&Ht("WebGLRenderer: Image in DataTexture is too big ("+j.width+"x"+j.height+")."),R;return R}function y(R){return R.type===mi&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:R.generateMipmaps}function b(R){n.generateMipmap(R)}function S(R){return R.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?n.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function M(R,E,G,et,j,lt=!1){if(R!==null){if(n[R]!==void 0)return n[R];Ht("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let ut;et&&(ut=t.get("EXT_texture_norm16"),ut||Ht("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let J=E;if(E===n.RED&&(G===n.FLOAT&&(J=n.R32F),G===n.HALF_FLOAT&&(J=n.R16F),G===n.UNSIGNED_BYTE&&(J=n.R8),G===n.UNSIGNED_SHORT&&ut&&(J=ut.R16_EXT),G===n.SHORT&&ut&&(J=ut.R16_SNORM_EXT)),E===n.RED_INTEGER&&(G===n.UNSIGNED_BYTE&&(J=n.R8UI),G===n.UNSIGNED_SHORT&&(J=n.R16UI),G===n.UNSIGNED_INT&&(J=n.R32UI),G===n.BYTE&&(J=n.R8I),G===n.SHORT&&(J=n.R16I),G===n.INT&&(J=n.R32I)),E===n.RG&&(G===n.FLOAT&&(J=n.RG32F),G===n.HALF_FLOAT&&(J=n.RG16F),G===n.UNSIGNED_BYTE&&(J=n.RG8),G===n.UNSIGNED_SHORT&&ut&&(J=ut.RG16_EXT),G===n.SHORT&&ut&&(J=ut.RG16_SNORM_EXT)),E===n.RG_INTEGER&&(G===n.UNSIGNED_BYTE&&(J=n.RG8UI),G===n.UNSIGNED_SHORT&&(J=n.RG16UI),G===n.UNSIGNED_INT&&(J=n.RG32UI),G===n.BYTE&&(J=n.RG8I),G===n.SHORT&&(J=n.RG16I),G===n.INT&&(J=n.RG32I)),E===n.RGB_INTEGER&&(G===n.UNSIGNED_BYTE&&(J=n.RGB8UI),G===n.UNSIGNED_SHORT&&(J=n.RGB16UI),G===n.UNSIGNED_INT&&(J=n.RGB32UI),G===n.BYTE&&(J=n.RGB8I),G===n.SHORT&&(J=n.RGB16I),G===n.INT&&(J=n.RGB32I)),E===n.RGBA_INTEGER&&(G===n.UNSIGNED_BYTE&&(J=n.RGBA8UI),G===n.UNSIGNED_SHORT&&(J=n.RGBA16UI),G===n.UNSIGNED_INT&&(J=n.RGBA32UI),G===n.BYTE&&(J=n.RGBA8I),G===n.SHORT&&(J=n.RGBA16I),G===n.INT&&(J=n.RGBA32I)),E===n.RGB&&(G===n.UNSIGNED_SHORT&&ut&&(J=ut.RGB16_EXT),G===n.SHORT&&ut&&(J=ut.RGB16_SNORM_EXT),G===n.UNSIGNED_INT_5_9_9_9_REV&&(J=n.RGB9_E5),G===n.UNSIGNED_INT_10F_11F_11F_REV&&(J=n.R11F_G11F_B10F)),E===n.RGBA){let K=lt?ea:re.getTransfer(j);G===n.FLOAT&&(J=n.RGBA32F),G===n.HALF_FLOAT&&(J=n.RGBA16F),G===n.UNSIGNED_BYTE&&(J=K===me?n.SRGB8_ALPHA8:n.RGBA8),G===n.UNSIGNED_SHORT&&ut&&(J=ut.RGBA16_EXT),G===n.SHORT&&ut&&(J=ut.RGBA16_SNORM_EXT),G===n.UNSIGNED_SHORT_4_4_4_4&&(J=n.RGBA4),G===n.UNSIGNED_SHORT_5_5_5_1&&(J=n.RGB5_A1)}return(J===n.R16F||J===n.R32F||J===n.RG16F||J===n.RG32F||J===n.RGBA16F||J===n.RGBA32F)&&t.get("EXT_color_buffer_float"),J}function _(R,E){let G;return R?E===null||E===Ki||E===Rs?G=n.DEPTH24_STENCIL8:E===mi?G=n.DEPTH32F_STENCIL8:E===_r&&(G=n.DEPTH24_STENCIL8,Ht("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===Ki||E===Rs?G=n.DEPTH_COMPONENT24:E===mi?G=n.DEPTH_COMPONENT32F:E===_r&&(G=n.DEPTH_COMPONENT16),G}function w(R,E){return y(R)===!0||R.isFramebufferTexture&&R.minFilter!==Le&&R.minFilter!==di?Math.log2(Math.max(E.width,E.height))+1:R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?E.mipmaps.length:1}function C(R){let E=new WeakRef(R);i.get(R).__ref=E,m.add(E),x.register(R,E,E)}function A(R){let E=i.get(R).__ref;E!==void 0&&(m.delete(E),x.unregister(E))}function P(R){U(R.target)}function B(R){z(R.target)}function U(R){R.removeEventListener("dispose",P),A(R),D(R),R.isVideoTexture&&h.delete(R),R.isHTMLTexture&&d.delete(R)}function z(R){R.removeEventListener("dispose",B),A(R),k(R)}function X(){for(let R of m){let E=R.deref();E!==void 0&&(E.isRenderTarget===!0?z(E):U(E))}m.clear(),d.clear()}function D(R){let E=i.get(R);if(E.__webglInit===void 0)return;let G=R.source,et=p.get(G);if(et){let j=et[E.__cacheKey];j.usedTimes--,j.usedTimes===0&&N(R),Object.keys(et).length===0&&p.delete(G)}i.remove(R)}function N(R){let E=i.get(R);n.deleteTexture(E.__webglTexture);let G=R.source,et=p.get(G);delete et[E.__cacheKey],a.memory.textures--}function k(R){let E=i.get(R);E.__depthDisposeCallback&&E.__depthDisposeCallback();let G=R.depthTexture;if(G&&G.renderTarget===R&&U(G),R.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(E.__webglFramebuffer[j]))for(let lt=0;lt<E.__webglFramebuffer[j].length;lt++)n.deleteFramebuffer(E.__webglFramebuffer[j][lt]);else n.deleteFramebuffer(E.__webglFramebuffer[j]);E.__webglDepthbuffer&&n.deleteRenderbuffer(E.__webglDepthbuffer[j])}else{if(Array.isArray(E.__webglFramebuffer))for(let j=0;j<E.__webglFramebuffer.length;j++)n.deleteFramebuffer(E.__webglFramebuffer[j]);else n.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&n.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&n.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let j=0;j<E.__webglColorRenderbuffer.length;j++)E.__webglColorRenderbuffer[j]&&n.deleteRenderbuffer(E.__webglColorRenderbuffer[j]);E.__webglDepthRenderbuffer&&n.deleteRenderbuffer(E.__webglDepthRenderbuffer)}let et=R.textures;for(let j=0,lt=et.length;j<lt;j++){let ut=i.get(et[j]);ut.__webglTexture&&(n.deleteTexture(ut.__webglTexture),a.memory.textures--),i.remove(et[j])}i.remove(R)}let H=0;function q(){H=0}function tt(){return H}function bt(R){H=R}function Pt(){let R=H;return R>=s.maxTextures&&Ht("WebGLTextures: Trying to use "+(R+1)+" texture units while this GPU supports only "+s.maxTextures),H+=1,R}function Y(R){let E=[];return E.push(R.wrapS),E.push(R.wrapT),E.push(R.wrapR||0),E.push(R.magFilter),E.push(R.minFilter),E.push(R.anisotropy),E.push(R.internalFormat),E.push(R.format),E.push(R.type),E.push(R.generateMipmaps),E.push(R.mipmapsAutoUpdate),E.push(R.premultiplyAlpha),E.push(R.flipY),E.push(R.unpackAlignment),E.push(R.colorSpace),E.join()}function gt(R,E){let G=i.get(R);if(R.isVideoTexture&&Ne(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&G.__version!==R.version){let et=R.image;if(et===null)Ht("WebGLRenderer: Texture marked for update but no image data found.");else if(et.complete===!1)Ht("WebGLRenderer: Texture marked for update but image is incomplete");else{at(G,R,E);return}}else R.isExternalTexture&&(G.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,G.__webglTexture,n.TEXTURE0+E)}function wt(R,E){let G=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&G.__version!==R.version){at(G,R,E);return}else R.isExternalTexture&&(G.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(n.TEXTURE_2D_ARRAY,G.__webglTexture,n.TEXTURE0+E)}function Dt(R,E){let G=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&G.__version!==R.version){at(G,R,E);return}e.bindTexture(n.TEXTURE_3D,G.__webglTexture,n.TEXTURE0+E)}function xt(R,E){let G=i.get(R);if(R.version>0&&G.__version!==R.version){St(G,R,E);return}e.bindTexture(n.TEXTURE_CUBE_MAP,G.__webglTexture,n.TEXTURE0+E)}let Nt={[Xi]:n.REPEAT,[ln]:n.CLAMP_TO_EDGE,[rl]:n.MIRRORED_REPEAT},Te={[Le]:n.NEAREST,[kl]:n.NEAREST_MIPMAP_NEAREST,[xu]:n.NEAREST_MIPMAP_LINEAR,[di]:n.LINEAR,[Kf]:n.LINEAR_MIPMAP_NEAREST,[As]:n.LINEAR_MIPMAP_LINEAR},Bt={[ep]:n.NEVER,[Tu]:n.ALWAYS,[ip]:n.LESS,[wu]:n.LEQUAL,[np]:n.EQUAL,[Eu]:n.GEQUAL,[sp]:n.GREATER,[rp]:n.NOTEQUAL};function Kt(R,E){let G=E.magFilter,et=E.minFilter;if(E.type===mi&&E.format!==hn&&E.format!==xn&&t.has("OES_texture_float_linear")===!1&&((G!==Le||et!==Le&&et!==kl)&&cn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),G=Le,et=et!==Le&&et!==di&&E.mipmaps.length>0?kl:Le),n.texParameteri(R,n.TEXTURE_WRAP_S,Nt[E.wrapS]),n.texParameteri(R,n.TEXTURE_WRAP_T,Nt[E.wrapT]),(R===n.TEXTURE_3D||R===n.TEXTURE_2D_ARRAY)&&n.texParameteri(R,n.TEXTURE_WRAP_R,Nt[E.wrapR]),n.texParameteri(R,n.TEXTURE_MAG_FILTER,Te[G]),n.texParameteri(R,n.TEXTURE_MIN_FILTER,Te[et]),E.compareFunction&&(n.texParameteri(R,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(R,n.TEXTURE_COMPARE_FUNC,Bt[E.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===Le||E.minFilter!==xu&&E.minFilter!==As||E.type===mi&&t.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||i.get(E).__currentAnisotropy){let j=t.get("EXT_texture_filter_anisotropic");n.texParameterf(R,j.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,s.getMaxAnisotropy())),i.get(E).__currentAnisotropy=E.anisotropy}}}function ce(R,E){let G=!1;R.__webglInit===void 0&&(R.__webglInit=!0,E.addEventListener("dispose",P),C(E));let et=E.source,j=p.get(et);j===void 0&&(j={},p.set(et,j));let lt=Y(E);if(lt!==R.__cacheKey){j[lt]===void 0&&(j[lt]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,G=!0),j[lt].usedTimes++;let ut=j[R.__cacheKey];ut!==void 0&&(j[R.__cacheKey].usedTimes--,ut.usedTimes===0&&N(E)),R.__cacheKey=lt,R.__webglTexture=j[lt].texture}return G}function Q(R,E,G){return Math.floor(Math.floor(R/G)/E)}function ct(R,E,G,et){let lt=R.updateRanges;if(lt.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,E.width,E.height,G,et,E.data);else{lt.sort((Et,I)=>Et.start-I.start);let ut=0;for(let Et=1;Et<lt.length;Et++){let I=lt[ut],Z=lt[Et],it=I.start+I.count,rt=Q(Z.start,E.width,4),mt=Q(I.start,E.width,4);Z.start<=it+1&&rt===mt&&Q(Z.start+Z.count-1,E.width,4)===rt?I.count=Math.max(I.count,Z.start+Z.count-I.start):(++ut,lt[ut]=Z)}lt.length=ut+1;let J=e.getParameter(n.UNPACK_ROW_LENGTH),K=e.getParameter(n.UNPACK_SKIP_PIXELS),ht=e.getParameter(n.UNPACK_SKIP_ROWS);e.pixelStorei(n.UNPACK_ROW_LENGTH,E.width);for(let Et=0,I=lt.length;Et<I;Et++){let Z=lt[Et],it=Math.floor(Z.start/4),rt=Math.ceil(Z.count/4),mt=it%E.width,_t=Math.floor(it/E.width),Gt=rt,nt=1;e.pixelStorei(n.UNPACK_SKIP_PIXELS,mt),e.pixelStorei(n.UNPACK_SKIP_ROWS,_t),e.texSubImage2D(n.TEXTURE_2D,0,mt,_t,Gt,nt,G,et,E.data)}R.clearUpdateRanges(),e.pixelStorei(n.UNPACK_ROW_LENGTH,J),e.pixelStorei(n.UNPACK_SKIP_PIXELS,K),e.pixelStorei(n.UNPACK_SKIP_ROWS,ht)}}function at(R,E,G){let et=n.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(et=n.TEXTURE_2D_ARRAY),E.isData3DTexture&&(et=n.TEXTURE_3D);let j=ce(R,E),lt=E.source;e.bindTexture(et,R.__webglTexture,n.TEXTURE0+G);let ut=i.get(lt);if(lt.version!==ut.__version||j===!0){if(e.activeTexture(n.TEXTURE0+G),(typeof ImageBitmap<"u"&&E.image instanceof ImageBitmap)===!1){let nt=re.getPrimaries(re.workingColorSpace),$t=E.colorSpace===tn?null:re.getPrimaries(E.colorSpace),Ct=E.colorSpace===tn||nt===$t?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,E.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ct)}e.pixelStorei(n.UNPACK_ALIGNMENT,E.unpackAlignment);let K=v(E.image,!1,s.maxTextureSize);K=zt(E,K);let ht=r.convert(E.format,E.colorSpace),Et=r.convert(E.type),I=M(E.internalFormat,ht,Et,E.normalized,E.colorSpace,E.isVideoTexture);Kt(et,E);let Z,it=E.mipmaps,rt=E.isVideoTexture!==!0,mt=ut.__version===void 0||j===!0,_t=lt.dataReady,Gt=w(E,K);if(E.isDepthTexture)I=_(E.format===xn,E.type),mt&&(rt?e.texStorage2D(n.TEXTURE_2D,1,I,K.width,K.height):e.texImage2D(n.TEXTURE_2D,0,I,K.width,K.height,0,ht,Et,null));else if(E.isDataTexture)if(it.length>0){rt&&mt&&e.texStorage2D(n.TEXTURE_2D,Gt,I,it[0].width,it[0].height);for(let nt=0,$t=it.length;nt<$t;nt++)Z=it[nt],rt?_t&&e.texSubImage2D(n.TEXTURE_2D,nt,0,0,Z.width,Z.height,ht,Et,Z.data):e.texImage2D(n.TEXTURE_2D,nt,I,Z.width,Z.height,0,ht,Et,Z.data);E.generateMipmaps=!1}else rt?(mt&&e.texStorage2D(n.TEXTURE_2D,Gt,I,K.width,K.height),_t&&ct(E,K,ht,Et)):e.texImage2D(n.TEXTURE_2D,0,I,K.width,K.height,0,ht,Et,K.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){rt&&mt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Gt,I,it[0].width,it[0].height,K.depth);for(let nt=0,$t=it.length;nt<$t;nt++)if(Z=it[nt],E.format!==Qi)if(ht!==null)if(rt){if(_t)if(E.layerUpdates.size>0){let Ct=Du(Z.width,Z.height,E.format,E.type);for(let vt of E.layerUpdates){let Zt=Z.data.subarray(vt*Ct/Z.data.BYTES_PER_ELEMENT,(vt+1)*Ct/Z.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,nt,0,0,vt,Z.width,Z.height,1,ht,Zt)}}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,nt,0,0,0,Z.width,Z.height,K.depth,ht,Z.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,nt,I,Z.width,Z.height,K.depth,0,Z.data,0,0);else Ht("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else rt?_t&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,nt,0,0,0,Z.width,Z.height,K.depth,ht,Et,Z.data):e.texImage3D(n.TEXTURE_2D_ARRAY,nt,I,Z.width,Z.height,K.depth,0,ht,Et,Z.data);E.layerUpdates.size>0&&E.clearLayerUpdates()}else{rt&&mt&&e.texStorage2D(n.TEXTURE_2D,Gt,I,it[0].width,it[0].height);for(let nt=0,$t=it.length;nt<$t;nt++)Z=it[nt],E.format!==Qi?ht!==null?rt?_t&&e.compressedTexSubImage2D(n.TEXTURE_2D,nt,0,0,Z.width,Z.height,ht,Z.data):e.compressedTexImage2D(n.TEXTURE_2D,nt,I,Z.width,Z.height,0,Z.data):Ht("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):rt?_t&&e.texSubImage2D(n.TEXTURE_2D,nt,0,0,Z.width,Z.height,ht,Et,Z.data):e.texImage2D(n.TEXTURE_2D,nt,I,Z.width,Z.height,0,ht,Et,Z.data)}else if(E.isDataArrayTexture)if(rt){if(mt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Gt,I,K.width,K.height,K.depth),_t)if(E.layerUpdates.size>0){let nt=Du(K.width,K.height,E.format,E.type);for(let $t of E.layerUpdates){let Ct=K.data.subarray($t*nt/K.data.BYTES_PER_ELEMENT,($t+1)*nt/K.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,$t,K.width,K.height,1,ht,Et,Ct)}E.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,K.width,K.height,K.depth,ht,Et,K.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,I,K.width,K.height,K.depth,0,ht,Et,K.data);else if(E.isData3DTexture)rt?(mt&&e.texStorage3D(n.TEXTURE_3D,Gt,I,K.width,K.height,K.depth),_t&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,K.width,K.height,K.depth,ht,Et,K.data)):e.texImage3D(n.TEXTURE_3D,0,I,K.width,K.height,K.depth,0,ht,Et,K.data);else if(E.isFramebufferTexture){if(mt)if(rt)e.texStorage2D(n.TEXTURE_2D,Gt,I,K.width,K.height);else{let nt=K.width,$t=K.height;for(let Ct=0;Ct<Gt;Ct++)e.texImage2D(n.TEXTURE_2D,Ct,I,nt,$t,0,ht,Et,null),nt>>=1,$t>>=1}}else if(E.isHTMLTexture){if(typeof n.texElementSubImage2D=="function"){let nt=n.canvas;if(nt.getAttribute("content")!=="drawable"&&nt.setAttribute("content","drawable"),K.hasAttribute("drawable")||K.setAttribute("drawable",""),K.parentNode!==nt){nt.appendChild(K),d.add(E),nt.onpaint=Zt=>{let ze=Zt.changedElements;for(let Bi of d)ze.includes(Bi.image)&&(Bi.needsUpdate=!0)},nt.requestPaint();return}let $t;try{$t=nt.getElementImageDefaultSize(K)}catch(Zt){if(Zt.name!=="InvalidStateError")throw Zt;nt.requestPaint();return}let Ct=Math.ceil($t.width),vt=Math.ceil($t.height);if(Ct===0||vt===0)return;(mt||R.__width!==Ct||R.__height!==vt)&&(e.texImage2D(n.TEXTURE_2D,0,n.RGBA8,Ct,vt,0,n.RGBA,n.UNSIGNED_BYTE,null),R.__width=Ct,R.__height=vt),n.texElementSubImage2D(n.TEXTURE_2D,0,0,0,K,{width:Ct,height:vt}),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(it.length>0){if(rt&&mt){let nt=Wt(it[0]);e.texStorage2D(n.TEXTURE_2D,Gt,I,nt.width,nt.height)}for(let nt=0,$t=it.length;nt<$t;nt++)Z=it[nt],rt?_t&&e.texSubImage2D(n.TEXTURE_2D,nt,0,0,ht,Et,Z):e.texImage2D(n.TEXTURE_2D,nt,I,ht,Et,Z);E.generateMipmaps=!1}else if(rt){if(mt){let nt=Wt(K);e.texStorage2D(n.TEXTURE_2D,Gt,I,nt.width,nt.height)}_t&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,ht,Et,K)}else e.texImage2D(n.TEXTURE_2D,0,I,ht,Et,K);y(E)&&E.mipmapsAutoUpdate===!0&&b(et),ut.__version=lt.version,E.onUpdate&&E.onUpdate(E)}R.__version=E.version}function St(R,E,G){if(E.image.length!==6)return;let et=ce(R,E),j=E.source;e.bindTexture(n.TEXTURE_CUBE_MAP,R.__webglTexture,n.TEXTURE0+G);let lt=i.get(j);if(j.version!==lt.__version||et===!0){e.activeTexture(n.TEXTURE0+G);let ut=re.getPrimaries(re.workingColorSpace),J=E.colorSpace===tn?null:re.getPrimaries(E.colorSpace),K=E.colorSpace===tn||ut===J?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,E.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),e.pixelStorei(n.UNPACK_ALIGNMENT,E.unpackAlignment),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,K);let ht=E.isCompressedTexture||E.image[0].isCompressedTexture,Et=E.image[0]&&E.image[0].isDataTexture,I=[];for(let vt=0;vt<6;vt++)!ht&&!Et?I[vt]=v(E.image[vt],!0,s.maxCubemapSize):I[vt]=Et?E.image[vt].image:E.image[vt],I[vt]=zt(E,I[vt]);let Z=I[0],it=r.convert(E.format,E.colorSpace),rt=r.convert(E.type),mt=M(E.internalFormat,it,rt,E.normalized,E.colorSpace),_t=E.isVideoTexture!==!0,Gt=lt.__version===void 0||et===!0,nt=j.dataReady,$t=w(E,Z);Kt(n.TEXTURE_CUBE_MAP,E);let Ct;if(E.isDepthTexture){if(mt=_(E.format===xn,E.type),Gt)if(_t)e.texStorage2D(n.TEXTURE_CUBE_MAP,1,mt,Z.width,Z.height);else for(let vt=0;vt<6;vt++)e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,mt,Z.width,Z.height,0,it,rt,null)}else if(ht){_t&&Gt&&e.texStorage2D(n.TEXTURE_CUBE_MAP,$t,mt,Z.width,Z.height);for(let vt=0;vt<6;vt++){Ct=I[vt].mipmaps;for(let Zt=0;Zt<Ct.length;Zt++){let ze=Ct[Zt];E.format!==Qi?it!==null?_t?nt&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Zt,0,0,ze.width,ze.height,it,ze.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Zt,mt,ze.width,ze.height,0,ze.data):Ht("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):_t?nt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Zt,0,0,ze.width,ze.height,it,rt,ze.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Zt,mt,ze.width,ze.height,0,it,rt,ze.data)}}}else{if(Ct=E.mipmaps,_t&&Gt){Ct.length>0&&$t++;let vt=Wt(I[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,$t,mt,vt.width,vt.height)}for(let vt=0;vt<6;vt++)if(Et){_t?nt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,0,0,I[vt].width,I[vt].height,it,rt,I[vt].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,mt,I[vt].width,I[vt].height,0,it,rt,I[vt].data);for(let Zt=0;Zt<Ct.length;Zt++){let Bi=Ct[Zt].image[vt].image;_t?nt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Zt+1,0,0,Bi.width,Bi.height,it,rt,Bi.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Zt+1,mt,Bi.width,Bi.height,0,it,rt,Bi.data)}}else{_t?nt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,0,0,it,rt,I[vt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,mt,it,rt,I[vt]);for(let Zt=0;Zt<Ct.length;Zt++){let ze=Ct[Zt];_t?nt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Zt+1,0,0,it,rt,ze.image[vt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Zt+1,mt,it,rt,ze.image[vt])}}}y(E)&&E.mipmapsAutoUpdate===!0&&b(n.TEXTURE_CUBE_MAP),lt.__version=j.version,E.onUpdate&&E.onUpdate(E)}R.__version=E.version}function pt(R,E,G,et,j,lt){let ut=r.convert(G.format,G.colorSpace),J=r.convert(G.type),K=M(G.internalFormat,ut,J,G.normalized,G.colorSpace),ht=i.get(E),Et=i.get(G);if(Et.__renderTarget=E,!ht.__hasExternalTextures){let I=Math.max(1,E.width>>lt),Z=Math.max(1,E.height>>lt);j===n.TEXTURE_3D||j===n.TEXTURE_2D_ARRAY?e.texImage3D(j,lt,K,I,Z,E.depth,0,ut,J,null):e.texImage2D(j,lt,K,I,Z,0,ut,J,null)}e.bindFramebuffer(n.FRAMEBUFFER,R),ot(E)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,et,j,Et.__webglTexture,0,ve(E)):(j===n.TEXTURE_2D||j>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&j<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,et,j,Et.__webglTexture,lt),e.bindFramebuffer(n.FRAMEBUFFER,null)}function qt(R,E,G){if(n.bindRenderbuffer(n.RENDERBUFFER,R),E.depthBuffer){let et=E.depthTexture,j=et&&et.isDepthTexture?et.type:null,lt=_(E.stencilBuffer,j),ut=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;ot(E)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ve(E),lt,E.width,E.height):G?n.renderbufferStorageMultisample(n.RENDERBUFFER,ve(E),lt,E.width,E.height):n.renderbufferStorage(n.RENDERBUFFER,lt,E.width,E.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,ut,n.RENDERBUFFER,R)}else{let et=E.textures;for(let j=0;j<et.length;j++){let lt=et[j],ut=r.convert(lt.format,lt.colorSpace),J=r.convert(lt.type),K=M(lt.internalFormat,ut,J,lt.normalized,lt.colorSpace);ot(E)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ve(E),K,E.width,E.height):G?n.renderbufferStorageMultisample(n.RENDERBUFFER,ve(E),K,E.width,E.height):n.renderbufferStorage(n.RENDERBUFFER,K,E.width,E.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function It(R,E,G){let et=E.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(n.FRAMEBUFFER,R),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let j=i.get(E.depthTexture);j.__renderTarget=E;let lt=et?E.depthTexture.image[0]:E.depthTexture.image;(!j.__webglTexture||lt.width!==E.width||lt.height!==E.height)&&(lt.width=E.width,lt.height=E.height,E.depthTexture.needsUpdate=!0),et?xt(E.depthTexture,0):gt(E.depthTexture,0);let ut=j.__webglTexture,J=ve(E),K=et?n.TEXTURE_CUBE_MAP_POSITIVE_X+G:n.TEXTURE_2D,ht=E.depthTexture.format===xn?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(E.depthTexture.format===hn)ot(E)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ht,K,ut,0,J):n.framebufferTexture2D(n.FRAMEBUFFER,ht,K,ut,0);else if(E.depthTexture.format===xn)ot(E)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ht,K,ut,0,J):n.framebufferTexture2D(n.FRAMEBUFFER,ht,K,ut,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function te(R){let E=i.get(R),G=R.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==R.depthTexture){let et=R.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),et){let j=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,et.removeEventListener("dispose",j)};et.addEventListener("dispose",j),E.__depthDisposeCallback=j}E.__boundDepthTexture=et}if(R.depthTexture&&!E.__autoAllocateDepthBuffer)if(G)for(let et=0;et<6;et++)It(E.__webglFramebuffer[et],R,et);else R.texture.mipmaps.length>0?It(E.__webglFramebuffer[0],R,0):It(E.__webglFramebuffer,R,0);else if(G){E.__webglDepthbuffer=[];for(let et=0;et<6;et++)if(e.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer[et]),E.__webglDepthbuffer[et]===void 0)E.__webglDepthbuffer[et]=n.createRenderbuffer(),qt(E.__webglDepthbuffer[et],R,!1);else{let j=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,lt=E.__webglDepthbuffer[et];n.bindRenderbuffer(n.RENDERBUFFER,lt),n.framebufferRenderbuffer(n.FRAMEBUFFER,j,n.RENDERBUFFER,lt)}}else if(R.texture.mipmaps.length>0?e.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=n.createRenderbuffer(),qt(E.__webglDepthbuffer,R,!1);else{let j=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,lt=E.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,lt),n.framebufferRenderbuffer(n.FRAMEBUFFER,j,n.RENDERBUFFER,lt)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function ne(R,E,G){let et=i.get(R);E!==void 0&&pt(et.__webglFramebuffer,R,R.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),G!==void 0&&te(R)}function fe(R){let E=R.texture,G=i.get(R),et=i.get(E);R.addEventListener("dispose",B),C(R);let j=R.textures,lt=R.isWebGLCubeRenderTarget===!0,ut=j.length>1;if(ut||(et.__webglTexture===void 0&&(et.__webglTexture=n.createTexture()),et.__version=E.version,a.memory.textures++),lt){G.__webglFramebuffer=[];for(let J=0;J<6;J++)if(E.mipmaps.length>0){G.__webglFramebuffer[J]=[];for(let K=0;K<E.mipmaps.length;K++)G.__webglFramebuffer[J][K]=n.createFramebuffer()}else G.__webglFramebuffer[J]=n.createFramebuffer()}else{if(E.mipmaps.length>0){G.__webglFramebuffer=[];for(let J=0;J<E.mipmaps.length;J++)G.__webglFramebuffer[J]=n.createFramebuffer()}else G.__webglFramebuffer=n.createFramebuffer();if(ut)for(let J=0,K=j.length;J<K;J++){let ht=i.get(j[J]);ht.__webglTexture===void 0&&(ht.__webglTexture=n.createTexture(),a.memory.textures++)}if(R.samples>0&&ot(R)===!1){G.__webglMultisampledFramebuffer=n.createFramebuffer(),G.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let J=0;J<j.length;J++){let K=j[J];G.__webglColorRenderbuffer[J]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,G.__webglColorRenderbuffer[J]);let ht=r.convert(K.format,K.colorSpace),Et=r.convert(K.type),I=M(K.internalFormat,ht,Et,K.normalized,K.colorSpace,R.isXRRenderTarget===!0),Z=ve(R);n.renderbufferStorageMultisample(n.RENDERBUFFER,Z,I,R.width,R.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+J,n.RENDERBUFFER,G.__webglColorRenderbuffer[J])}n.bindRenderbuffer(n.RENDERBUFFER,null),R.depthBuffer&&(G.__webglDepthRenderbuffer=n.createRenderbuffer(),qt(G.__webglDepthRenderbuffer,R,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(lt){e.bindTexture(n.TEXTURE_CUBE_MAP,et.__webglTexture),Kt(n.TEXTURE_CUBE_MAP,E);for(let J=0;J<6;J++)if(E.mipmaps.length>0)for(let K=0;K<E.mipmaps.length;K++)pt(G.__webglFramebuffer[J][K],R,E,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+J,K);else pt(G.__webglFramebuffer[J],R,E,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+J,0);y(E)?b(n.TEXTURE_CUBE_MAP):E.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),e.unbindTexture()}else if(ut){for(let J=0,K=j.length;J<K;J++){let ht=j[J],Et=i.get(ht),I=n.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(I=R.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(I,Et.__webglTexture),Kt(I,ht),pt(G.__webglFramebuffer,R,ht,n.COLOR_ATTACHMENT0+J,I,0),y(ht)&&b(I)}e.unbindTexture()}else{let J=n.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(J=R.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(J,et.__webglTexture),Kt(J,E),E.mipmaps.length>0)for(let K=0;K<E.mipmaps.length;K++)pt(G.__webglFramebuffer[K],R,E,n.COLOR_ATTACHMENT0,J,K);else pt(G.__webglFramebuffer,R,E,n.COLOR_ATTACHMENT0,J,0);y(E)?b(J):E.mipmaps.length>0&&n.texParameteri(J,n.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),e.unbindTexture()}R.depthBuffer&&te(R)}function O(R){let E=R.textures;for(let G=0,et=E.length;G<et;G++){let j=E[G];if(y(j)&&j.mipmapsAutoUpdate===!0){let lt=S(R),ut=i.get(j).__webglTexture;e.bindTexture(lt,ut),b(lt),e.unbindTexture()}}}let Be=[];function ee(R){if(R.samples>0){if(ot(R)===!1){let E=R.textures,G=R.width,et=R.height,j=n.COLOR_BUFFER_BIT,lt=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ut=i.get(R),J=E.length>1;if(J)for(let ht=0;ht<E.length;ht++)e.bindFramebuffer(n.FRAMEBUFFER,ut.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ht,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,ut.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ht,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,ut.__webglMultisampledFramebuffer),R.texture.mipmaps.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,ut.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,ut.__webglFramebuffer);for(let ht=0;ht<E.length;ht++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(j|=n.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(j|=n.STENCIL_BUFFER_BIT)),J){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,ut.__webglColorRenderbuffer[ht]);let Et=i.get(E[ht]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Et,0)}n.blitFramebuffer(0,0,G,et,0,0,G,et,j,n.NEAREST),l===!0&&(Be.length=0,Be.push(n.COLOR_ATTACHMENT0+ht),R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&Be.push(lt),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Be))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),J)for(let ht=0;ht<E.length;ht++){e.bindFramebuffer(n.FRAMEBUFFER,ut.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ht,n.RENDERBUFFER,ut.__webglColorRenderbuffer[ht]);let Et=i.get(E[ht]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,ut.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ht,n.TEXTURE_2D,Et,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,ut.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&l){let E=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[E])}}}function ve(R){return Math.min(s.maxSamples,R.samples)}function ot(R){let E=i.get(R);return R.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function Ne(R){let E=a.render.frame;h.get(R)!==E&&(h.set(R,E),R.update())}function zt(R,E){let G=R.colorSpace,et=R.format,j=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||G!==ta&&G!==tn&&(re.getTransfer(G)===me?(et!==Qi||j!==yi)&&Ht("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):kt("WebGLTextures: Unsupported texture color space:",G)),E}function Wt(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=Pt,this.resetTextureUnits=q,this.getTextureUnits=tt,this.setTextureUnits=bt,this.setTexture2D=gt,this.setTexture2DArray=wt,this.setTexture3D=Dt,this.setTextureCube=xt,this.rebindTextures=ne,this.setupRenderTarget=fe,this.updateRenderTargetMipmap=O,this.updateMultisampleRenderTarget=ee,this.setupDepthRenderbuffer=te,this.setupFrameBufferTexture=pt,this.useMultisampledRTT=ot,this.dispose=X}function qy(n,t){function e(i,s=tn){let r,a=re.getTransfer(s);if(i===yi)return n.UNSIGNED_BYTE;if(i===Gl)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Vl)return n.UNSIGNED_SHORT_5_5_5_1;if(i===yu)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===bu)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===_u)return n.BYTE;if(i===vu)return n.SHORT;if(i===_r)return n.UNSIGNED_SHORT;if(i===Hl)return n.INT;if(i===Ki)return n.UNSIGNED_INT;if(i===mi)return n.FLOAT;if(i===ji)return n.HALF_FLOAT;if(i===Mu)return n.ALPHA;if(i===Su)return n.RGB;if(i===Qi)return n.RGBA;if(i===hn)return n.DEPTH_COMPONENT;if(i===xn)return n.DEPTH_STENCIL;if(i===Wl)return n.RED;if(i===Xl)return n.RED_INTEGER;if(i===ns)return n.RG;if(i===ql)return n.RG_INTEGER;if(i===$l)return n.RGBA_INTEGER;if(i===La||i===Da||i===Na||i===Ua)if(a===me)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===La)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Da)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Na)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Ua)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===La)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Da)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Na)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Ua)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Yl||i===Zl||i===Jl||i===Kl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Yl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Zl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Jl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Kl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===jl||i===Ql||i===tc||i===ec||i===ic||i===Fa||i===nc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===jl||i===Ql)return a===me?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===tc)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===ec)return r.COMPRESSED_R11_EAC;if(i===ic)return r.COMPRESSED_SIGNED_R11_EAC;if(i===Fa)return r.COMPRESSED_RG11_EAC;if(i===nc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===sc||i===rc||i===ac||i===oc||i===lc||i===cc||i===hc||i===uc||i===dc||i===fc||i===pc||i===mc||i===gc||i===xc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===sc)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===rc)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===ac)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===oc)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===lc)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===cc)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===hc)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===uc)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===dc)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===fc)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===pc)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===mc)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===gc)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===xc)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===_c||i===vc||i===yc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===_c)return a===me?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===vc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===yc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===bc||i===Mc||i===Oa||i===Sc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===bc)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Mc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Oa)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Sc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Rs?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var $y=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Yy=`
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

}`,Yu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new ua(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new vi({vertexShader:$y,fragmentShader:Yy,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Ft(new je(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Zu=class extends un{constructor(t,e){super();let i=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,d=null,u=null,p=null,m=null,x=typeof XRWebGLBinding<"u",f=new Yu,g={},v=e.getContextAttributes(),y=null,b=null,S=[],M=[],_=new st,w=null,C=null,A=new Ke;A.viewport=new Me;let P=new Ke;P.viewport=new Me;let B=[A,P],U=new Fl,z=null,X=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let gt=S[Y];return gt===void 0&&(gt=new rr,S[Y]=gt),gt.getTargetRaySpace()},this.getControllerGrip=function(Y){let gt=S[Y];return gt===void 0&&(gt=new rr,S[Y]=gt),gt.getGripSpace()},this.getHand=function(Y){let gt=S[Y];return gt===void 0&&(gt=new rr,S[Y]=gt),gt.getHandSpace()};function D(Y){let gt=M.indexOf(Y.inputSource);if(gt===-1)return;let wt=S[gt];wt!==void 0&&(wt.update(Y.inputSource,Y.frame,c||a),wt.dispatchEvent({type:Y.type,data:Y.inputSource}))}function N(){s.removeEventListener("select",D),s.removeEventListener("selectstart",D),s.removeEventListener("selectend",D),s.removeEventListener("squeeze",D),s.removeEventListener("squeezestart",D),s.removeEventListener("squeezeend",D),s.removeEventListener("end",N),s.removeEventListener("inputsourceschange",k);for(let Y=0;Y<S.length;Y++){let gt=M[Y];gt!==null&&(M[Y]=null,S[Y].disconnect(gt))}z=null,X=null,f.reset();for(let Y in g)delete g[Y];if(t.setRenderTarget(y),p=null,u=null,d=null,s=null,b=null,Pt.stop(),i.isPresenting=!1,t.setPixelRatio(w),t.setSize(_.width,_.height,!1),C!==null){let Y=C.camera;Y.fov=C.fov,Y.zoom=C.zoom,Y.updateProjectionMatrix(),C=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){r=Y,i.isPresenting===!0&&Ht("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){o=Y,i.isPresenting===!0&&Ht("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Y){c=Y},this.getBaseLayer=function(){return u!==null?u:p},this.getBinding=function(){return d===null&&x&&(d=new XRWebGLBinding(s,e)),d},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(Y){if(s=Y,s!==null){if(y=t.getRenderTarget(),s.addEventListener("select",D),s.addEventListener("selectstart",D),s.addEventListener("selectend",D),s.addEventListener("squeeze",D),s.addEventListener("squeezestart",D),s.addEventListener("squeezeend",D),s.addEventListener("end",N),s.addEventListener("inputsourceschange",k),v.xrCompatible!==!0&&await e.makeXRCompatible(),w=t.getPixelRatio(),t.getSize(_),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let wt=null,Dt=null,xt=null;v.depth&&(xt=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,wt=v.stencil?xn:hn,Dt=v.stencil?Rs:Ki);let Nt={colorFormat:e.RGBA8,depthFormat:xt,scaleFactor:r};d=this.getBinding(),u=d.createProjectionLayer(Nt),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),b=new Ti(u.textureWidth,u.textureHeight,{format:Qi,type:yi,depthTexture:new Bn(u.textureWidth,u.textureHeight,Dt,void 0,void 0,void 0,void 0,void 0,void 0,wt),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let wt={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,e,wt),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),b=new Ti(p.framebufferWidth,p.framebufferHeight,{format:Qi,type:yi,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Pt.setContext(s),Pt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return f.getDepthTexture()};function k(Y){for(let gt=0;gt<Y.removed.length;gt++){let wt=Y.removed[gt],Dt=M.indexOf(wt);Dt>=0&&(M[Dt]=null,S[Dt].disconnect(wt))}for(let gt=0;gt<Y.added.length;gt++){let wt=Y.added[gt],Dt=M.indexOf(wt);if(Dt===-1){for(let Nt=0;Nt<S.length;Nt++)if(Nt>=M.length){M.push(wt),Dt=Nt;break}else if(M[Nt]===null){M[Nt]=wt,Dt=Nt;break}if(Dt===-1)break}let xt=S[Dt];xt&&xt.connect(wt)}}function H(Y,gt){gt===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(gt.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(s===null)return;let gt=Y.near,wt=Y.far;f.texture!==null&&(f.depthNear>0&&(gt=f.depthNear),f.depthFar>0&&(wt=f.depthFar)),U.near=P.near=A.near=gt,U.far=P.far=A.far=wt,(z!==U.near||X!==U.far)&&(s.updateRenderState({depthNear:U.near,depthFar:U.far}),z=U.near,X=U.far),U.layers.mask=Y.layers.mask|6,A.layers.mask=U.layers.mask&-5,P.layers.mask=U.layers.mask&-3;let Dt=Y.parent,xt=U.cameras;H(U,Dt);for(let Nt=0;Nt<xt.length;Nt++)H(xt[Nt],Dt);U.projectionMatrix.copy(A.projectionMatrix),U.projectionMatrixInverse.copy(A.projectionMatrixInverse),C===null&&Y.isPerspectiveCamera&&(C={camera:Y,fov:Y.fov,zoom:Y.zoom}),q(Y,U,Dt)};function q(Y,gt,wt){wt===null?Y.matrix.copy(gt.matrixWorld):(Y.matrix.copy(wt.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(gt.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(gt.projectionMatrix),Y.projectionMatrixInverse.copy(gt.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=ol*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return U},this.getFoveation=function(){if(!(u===null&&p===null))return l},this.setFoveation=function(Y){l=Y,u!==null&&(u.fixedFoveation=Y),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=Y)},this.hasDepthSensing=function(){return f.texture!==null},this.getDepthSensingMesh=function(){return f.getMesh(U)},this.getCameraTexture=function(Y){return g[Y]};let tt=null;function bt(Y,gt){if(h=gt.getViewerPose(c||a),m=gt,h!==null){let wt=h.views;p!==null&&(t.setRenderTargetFramebuffer(b,p.framebuffer),t.setRenderTarget(b));let Dt=!1;wt.length!==U.cameras.length&&(U.cameras.length=0,Dt=!0);for(let Bt=0;Bt<wt.length;Bt++){let Kt=wt[Bt],ce=null;if(p!==null)ce=p.getViewport(Kt);else{let ct=d.getViewSubImage(u,Kt);ce=ct.viewport,Bt===0&&(t.setRenderTargetTextures(b,ct.colorTexture,ct.depthStencilTexture),t.setRenderTarget(b))}let Q=B[Bt];Q===void 0&&(Q=new Ke,Q.layers.enable(Bt),Q.viewport=new Me,B[Bt]=Q),Q.matrix.fromArray(Kt.transform.matrix),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.projectionMatrix.fromArray(Kt.projectionMatrix),Q.projectionMatrixInverse.copy(Q.projectionMatrix).invert(),Q.viewport.set(ce.x,ce.y,ce.width,ce.height),Bt===0&&(U.matrix.copy(Q.matrix),U.matrix.decompose(U.position,U.quaternion,U.scale)),Dt===!0&&U.cameras.push(Q)}let xt=s.enabledFeatures;if(xt&&xt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){d=i.getBinding();let Bt=d.getDepthInformation(wt[0]);Bt&&Bt.isValid&&Bt.texture&&f.init(Bt,s.renderState)}if(xt&&xt.includes("camera-access")&&x){t.state.unbindTexture(),d=i.getBinding();for(let Bt=0;Bt<wt.length;Bt++){let Kt=wt[Bt].camera;if(Kt){let ce=g[Kt];ce||(ce=new ua,g[Kt]=ce);let Q=d.getCameraImage(Kt);ce.sourceTexture=Q}}}}for(let wt=0;wt<S.length;wt++){let Dt=M[wt],xt=S[wt];Dt!==null&&xt!==void 0&&xt.update(Dt,gt,c||a)}tt&&tt(Y,gt),gt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:gt}),m=null}let Pt=new Gp;Pt.setAnimationLoop(bt),this.setAnimationLoop=function(Y){tt=Y},this.dispose=function(){}}},Zy=new ae,jp=new Xt;jp.set(-1,0,0,0,1,0,0,0,1);function Jy(n,t){function e(f,g){f.matrixAutoUpdate===!0&&f.updateMatrix(),g.value.copy(f.matrix)}function i(f,g){g.color.getRGB(f.fogColor.value,Iu(n)),g.isFog?(f.fogNear.value=g.near,f.fogFar.value=g.far):g.isFogExp2&&(f.fogDensity.value=g.density)}function s(f,g,v,y,b){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(f,g):g.isMeshLambertMaterial?(r(f,g),g.envMap&&(f.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(f,g),d(f,g)):g.isMeshPhongMaterial?(r(f,g),h(f,g),g.envMap&&(f.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(f,g),u(f,g),g.isMeshPhysicalMaterial&&p(f,g,b)):g.isMeshMatcapMaterial?(r(f,g),m(f,g)):g.isMeshDepthMaterial?r(f,g):g.isMeshDistanceMaterial?(r(f,g),x(f,g)):g.isMeshNormalMaterial?r(f,g):g.isLineBasicMaterial?(a(f,g),g.isLineDashedMaterial&&o(f,g)):g.isPointsMaterial?l(f,g,v,y):g.isSpriteMaterial?c(f,g):g.isShadowMaterial?(f.color.value.copy(g.color),f.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(f,g){f.opacity.value=g.opacity,g.color&&f.diffuse.value.copy(g.color),g.emissive&&f.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(f.map.value=g.map,e(g.map,f.mapTransform)),g.alphaMap&&(f.alphaMap.value=g.alphaMap,e(g.alphaMap,f.alphaMapTransform)),g.bumpMap&&(f.bumpMap.value=g.bumpMap,e(g.bumpMap,f.bumpMapTransform),f.bumpScale.value=g.bumpScale,g.side===Qe&&(f.bumpScale.value*=-1)),g.normalMap&&(f.normalMap.value=g.normalMap,e(g.normalMap,f.normalMapTransform),f.normalScale.value.copy(g.normalScale),g.side===Qe&&f.normalScale.value.negate()),g.displacementMap&&(f.displacementMap.value=g.displacementMap,e(g.displacementMap,f.displacementMapTransform),f.displacementScale.value=g.displacementScale,f.displacementBias.value=g.displacementBias),g.emissiveMap&&(f.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,f.emissiveMapTransform)),g.specularMap&&(f.specularMap.value=g.specularMap,e(g.specularMap,f.specularMapTransform)),g.alphaTest>0&&(f.alphaTest.value=g.alphaTest);let v=t.get(g),y=v.envMap,b=v.envMapRotation;y&&(f.envMap.value=y,f.envMapRotation.value.setFromMatrix4(Zy.makeRotationFromEuler(b)).transpose(),y.isCubeTexture&&y.isRenderTargetTexture===!1&&f.envMapRotation.value.premultiply(jp),f.reflectivity.value=g.reflectivity,f.ior.value=g.ior,f.refractionRatio.value=g.refractionRatio),g.lightMap&&(f.lightMap.value=g.lightMap,f.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,f.lightMapTransform)),g.aoMap&&(f.aoMap.value=g.aoMap,f.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,f.aoMapTransform))}function a(f,g){f.diffuse.value.copy(g.color),f.opacity.value=g.opacity,g.map&&(f.map.value=g.map,e(g.map,f.mapTransform))}function o(f,g){f.dashSize.value=g.dashSize,f.totalSize.value=g.dashSize+g.gapSize,f.scale.value=g.scale}function l(f,g,v,y){f.diffuse.value.copy(g.color),f.opacity.value=g.opacity,f.size.value=g.size*v,f.scale.value=y*.5,g.map&&(f.map.value=g.map,e(g.map,f.uvTransform)),g.alphaMap&&(f.alphaMap.value=g.alphaMap,e(g.alphaMap,f.alphaMapTransform)),g.alphaTest>0&&(f.alphaTest.value=g.alphaTest)}function c(f,g){f.diffuse.value.copy(g.color),f.opacity.value=g.opacity,f.rotation.value=g.rotation,g.map&&(f.map.value=g.map,e(g.map,f.mapTransform)),g.alphaMap&&(f.alphaMap.value=g.alphaMap,e(g.alphaMap,f.alphaMapTransform)),g.alphaTest>0&&(f.alphaTest.value=g.alphaTest)}function h(f,g){f.specular.value.copy(g.specular),f.shininess.value=Math.max(g.shininess,1e-4)}function d(f,g){g.gradientMap&&(f.gradientMap.value=g.gradientMap)}function u(f,g){f.metalness.value=g.metalness,g.metalnessMap&&(f.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,f.metalnessMapTransform)),f.roughness.value=g.roughness,g.roughnessMap&&(f.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,f.roughnessMapTransform)),g.envMap&&(f.envMapIntensity.value=g.envMapIntensity)}function p(f,g,v){f.ior.value=g.ior,g.diffuseRoughness>0&&(f.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(f.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,f.diffuseRoughnessMapTransform))),g.sheen>0&&(f.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),f.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(f.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,f.sheenColorMapTransform)),g.sheenRoughnessMap&&(f.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,f.sheenRoughnessMapTransform))),g.clearcoat>0&&(f.clearcoat.value=g.clearcoat,f.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(f.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,f.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(f.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,f.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(f.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,f.clearcoatNormalMapTransform),f.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Qe&&f.clearcoatNormalScale.value.negate())),g.dispersion>0&&(f.dispersion.value=g.dispersion),g.retroreflectivity>0&&(f.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(f.iridescence.value=g.iridescence,f.iridescenceIOR.value=g.iridescenceIOR,f.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,f.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(f.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,f.iridescenceMapTransform)),g.iridescenceThicknessMap&&(f.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,f.iridescenceThicknessMapTransform))),g.transmission>0&&(f.transmission.value=g.transmission,f.transmissionSamplerMap.value=v.texture,f.transmissionSamplerSize.value.set(v.width,v.height),g.transmissionMap&&(f.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,f.transmissionMapTransform)),f.thickness.value=g.thickness,g.thicknessMap&&(f.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,f.thicknessMapTransform)),f.attenuationDistance.value=g.attenuationDistance,f.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(f.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(f.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,f.anisotropyMapTransform))),f.specularIntensity.value=g.specularIntensity,f.specularColor.value.copy(g.specularColor),g.specularColorMap&&(f.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,f.specularColorMapTransform)),g.specularIntensityMap&&(f.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,f.specularIntensityMapTransform))}function m(f,g){g.matcap&&(f.matcap.value=g.matcap)}function x(f,g){let v=t.get(g).light;f.referencePosition.value.setFromMatrixPosition(v.matrixWorld),f.nearDistance.value=v.shadow.camera.near,f.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Ky(n,t,e,i){let s={},r={};function a(v,y){let b=y.program;i.uniformBlockBinding(v,b,s[v.id])}function o(v,y){let b=s[v.id];b===void 0&&(m(v),b=l(v),s[v.id]=b,v.addEventListener("dispose",f));let S=y.program;i.updateUBOMapping(v,S);let M=t.render.frame;r[v.id]!==M&&(c(v),r[v.id]=M)}function l(v){let y=n.createBuffer(),b=v.__size,S=v.usage;return n.bindBuffer(n.UNIFORM_BUFFER,y),n.bufferData(n.UNIFORM_BUFFER,b,S),n.bindBuffer(n.UNIFORM_BUFFER,null),y}function c(v){let y=s[v.id],b=v.uniforms,S=v.__cache;n.bindBuffer(n.UNIFORM_BUFFER,y);for(let M=0,_=b.length;M<_;M++){let w=b[M];if(Array.isArray(w))for(let C=0,A=w.length;C<A;C++)h(w[C],M,C,S);else h(w,M,0,S)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(v,y,b,S){if(u(v,y,b,S)===!0){let M=v.__offset,_=v.value;if(Array.isArray(_)){let w=0;for(let C=0;C<_.length;C++){let A=_[C],P=x(A,!0);d(A,v.__data,w),w+=P.storage/Float32Array.BYTES_PER_ELEMENT}}else d(_,v.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,M,v.__data)}}function d(v,y,b){typeof v=="number"||typeof v=="boolean"?y[b]=v:v.isMatrix3?(y[b]=v.elements[0],y[b+1]=v.elements[1],y[b+2]=v.elements[2],y[b+3]=0,y[b+4]=v.elements[3],y[b+5]=v.elements[4],y[b+6]=v.elements[5],y[b+7]=0,y[b+8]=v.elements[6],y[b+9]=v.elements[7],y[b+10]=v.elements[8],y[b+11]=0):ArrayBuffer.isView(v)?y.set(v.subarray(0,y.length-b),b):v.toArray(y,b)}function u(v,y,b,S){let M=v.value,_=y+"_"+b;if(Array.isArray(M)){S[_]===void 0&&(S[_]=[]);let w=S[_],C=!1;for(let A=0;A<M.length;A++)p(M[A],w,A)===!0&&(C=!0);return C}return p(M,S,_)}function p(v,y,b){if(y[b]===void 0)return typeof v=="number"||typeof v=="boolean"?y[b]=v:ArrayBuffer.isView(v)?y[b]=v.slice():y[b]=v.clone(),!0;{let S=y[b];if(typeof v=="number"||typeof v=="boolean"){if(S!==v)return y[b]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(S.equals(v)===!1)return S.copy(v),!0}}return!1}function m(v){let y=v.uniforms,b=0,S=16;for(let _=0,w=y.length;_<w;_++){let C=Array.isArray(y[_])?y[_]:[y[_]];for(let A=0,P=C.length;A<P;A++){let B=C[A],U=Array.isArray(B.value)?B.value:[B.value],z=Array.isArray(y[_])||Array.isArray(B.value),X=b;for(let N=0,k=U.length;N<k;N++){let H=U[N],q=x(H,z),tt=b%S,bt=tt%q.boundary,Pt=tt+bt;b+=bt,Pt!==0&&S-Pt<q.storage&&(b+=S-Pt),N===0&&(X=b),b+=q.storage}let D=B.type==="int"?Int32Array:B.type==="uint"?Uint32Array:Float32Array;B.__data=new D((b-X)/Float32Array.BYTES_PER_ELEMENT),B.__offset=X}}let M=b%S;return M>0&&(b+=S-M),v.__size=b,v.__cache={},this}function x(v,y){let b={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(b.boundary=4,b.storage=4):v.isVector2?(b.boundary=8,b.storage=8):v.isVector3||v.isColor?(b.boundary=16,b.storage=12):v.isVector4?(b.boundary=16,b.storage=16):v.isMatrix3?(b.boundary=16,b.storage=48):v.isMatrix4?(b.boundary=16,b.storage=64):v.isTexture?Ht("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(b.boundary=16,b.storage=v.byteLength):Ht("WebGLRenderer: Unsupported uniform value type.",v),y===!0&&(b.boundary=16,b.storage=Math.ceil(b.storage/16)*16),b}function f(v){let y=v.target;y.removeEventListener("dispose",f),n.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function g(){for(let v in s)n.deleteBuffer(s[v]);s={},r={}}return{bind:a,update:o,dispose:g}}var jy=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),_n=null;function Qy(){return _n===null&&(_n=new oa(jy,16,16,ns,ji),_n.name="DFG_LUT",_n.minFilter=di,_n.magFilter=di,_n.wrapS=ln,_n.wrapT=ln,_n.generateMipmaps=!1,_n.needsUpdate=!0),_n}var yr=class{constructor(t={}){let{canvas:e=ap(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1,outputBufferType:p=yi}=t;this.isWebGLRenderer=!0;let m;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=i.getContextAttributes().alpha}else m=a;let x=p,f=new Set([$l,ql,Xl]),g=new Set([yi,Ki,_r,Rs,Gl,Vl]),v=new Uint32Array(4),y=new Int32Array(4),b={textures:[],min:[],max:[],resolution:[],intensity:[]},S=null,M=null,_=[],w=[],C=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=gn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let A=this,P=!1,B=null,U=null,z=null,X=null;this._outputColorSpace=He;let D=0,N=0,k=null,H=-1,q=null,tt=new Me,bt=new Me,Pt=null,Y=new Ut(0),gt=0,wt=e.width,Dt=e.height,xt=1,Nt=null,Te=null,Bt=new Me(0,0,wt,Dt),Kt=new Me(0,0,wt,Dt),ce=!1,Q=new Jn,ct=new ul,at=!1,St=!1,pt=new ae,qt=new L,It=new Me,te={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ne=!1;function fe(){return k===null?xt:1}let O=i;function Be(T,F){return e.getContext(T,F)}let ee,ve,ot,Ne,zt,Wt,R,E,G,et,j,lt,ut,J,K,ht,Et,I,Z,it,rt,mt,_t;try{let T={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",$t,!1),e.addEventListener("webglcontextrestored",Ct,!1),e.addEventListener("webglcontextcreationerror",vt,!1),O===null){let F="webgl2";if(O=Be(F,T),O===null)throw Be(F)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Gt()}catch(T){throw e.removeEventListener("webglcontextlost",$t,!1),e.removeEventListener("webglcontextrestored",Ct,!1),e.removeEventListener("webglcontextcreationerror",vt,!1),kt("WebGLRenderer: "+T.message),T}function Gt(){ee=new hv(O),ee.init(),rt=new qy(O,ee),ve=new Q_(O,ee,t,rt),ot=new Wy(O,ee),ve.reversedDepthBuffer&&u&&ot.buffers.depth.setReversed(!0),U=O.createFramebuffer(),z=O.createFramebuffer(),X=O.createFramebuffer(),Ne=new fv(O),zt=new Iy,Wt=new Xy(O,ee,ot,zt,ve,rt,Ne),R=new cv(A),E=new dg(O),mt=new K_(O,E),G=new uv(O,E,Ne,mt),et=new mv(O,G,E,mt,Ne),I=new pv(O,ve,Wt),K=new tv(zt),j=new Cy(A,R,ee,ve,mt,K),lt=new Jy(A,zt),ut=new Ly,J=new By(ee),Et=new J_(A,R,ot,et,m,l),ht=new Vy(A,et,ve),_t=new Ky(O,Ne,ve,ot),Z=new j_(O,ee,Ne),it=new dv(O,ee,Ne),Ne.programs=j.programs,A.capabilities=ve,A.extensions=ee,A.properties=zt,A.renderLists=ut,A.shadowMap=ht,A.state=ot,A.info=Ne}x!==yi&&(C=new xv(x,e.width,e.height,o,s,r));let nt=new Zu(A,O);this.xr=nt,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){let T=ee.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=ee.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return xt},this.setPixelRatio=function(T){T===void 0||T===xt||(xt=T,this.setSize(wt,Dt,!1))},this.getSize=function(T){return T.set(wt,Dt)},this.setSize=function(T,F,$=!0){if(nt.isPresenting){Ht("WebGLRenderer: Can't change size while VR device is presenting.");return}wt=T,Dt=F,e.width=Math.floor(T*xt),e.height=Math.floor(F*xt),$===!0&&(e.style.width=T+"px",e.style.height=F+"px"),C!==null&&C.setSize(e.width,e.height),this.setViewport(0,0,T,F)},this.getDrawingBufferSize=function(T){return T.set(wt*xt,Dt*xt).floor()},this.setDrawingBufferSize=function(T,F,$){wt=T,Dt=F,xt=$,e.width=Math.floor(T*$),e.height=Math.floor(F*$),C!==null&&C.setSize(e.width,e.height),this.setViewport(0,0,T,F)},this.setEffects=function(T){if(x===yi){kt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(T){for(let F=0;F<T.length;F++)if(T[F].isOutputPass===!0){Ht("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}C.setEffects(T||[])},this.getCurrentViewport=function(T){return T.copy(tt)},this.getViewport=function(T){return T.copy(Bt)},this.setViewport=function(T,F,$,V){T.isVector4?Bt.set(T.x,T.y,T.z,T.w):Bt.set(T,F,$,V),ot.viewport(tt.copy(Bt).multiplyScalar(fe()).round())},this.getScissor=function(T){return T.copy(Kt)},this.setScissor=function(T,F,$,V){T.isVector4?Kt.set(T.x,T.y,T.z,T.w):Kt.set(T,F,$,V),ot.scissor(bt.copy(Kt).multiplyScalar(fe()).round())},this.getScissorTest=function(){return ce},this.setScissorTest=function(T){ot.setScissorTest(ce=T)},this.setOpaqueSort=function(T){Nt=T},this.setTransparentSort=function(T){Te=T},this.getClearColor=function(T){return T.copy(Et.getClearColor())},this.setClearColor=function(){Et.setClearColor(...arguments)},this.getClearAlpha=function(){return Et.getClearAlpha()},this.setClearAlpha=function(){Et.setClearAlpha(...arguments)},this.clear=function(T=!0,F=!0,$=!0){let V=0;if(T){let W=!1;if(k!==null){let dt=k.texture.format;W=f.has(dt)}if(W){let dt=k.texture.type,Tt=g.has(dt),ft=Et.getClearColor(),Mt=Et.getClearAlpha(),Lt=ft.r,Vt=ft.g,se=ft.b;Tt?(v[0]=Lt,v[1]=Vt,v[2]=se,v[3]=Mt,O.clearBufferuiv(O.COLOR,0,v)):(y[0]=Lt,y[1]=Vt,y[2]=se,y[3]=Mt,O.clearBufferiv(O.COLOR,0,y))}else V|=O.COLOR_BUFFER_BIT}F&&(V|=O.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),$&&(V|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),V!==0&&O.clear(V)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(T){T.setRenderer(this),B=T},this.dispose=function(){e.removeEventListener("webglcontextlost",$t,!1),e.removeEventListener("webglcontextrestored",Ct,!1),e.removeEventListener("webglcontextcreationerror",vt,!1),C!==null&&C.dispose(),Et.dispose(),ut.dispose(),J.dispose(),Wt.dispose(),zt.dispose(),R.dispose(),et.dispose(),G.dispose(),mt.dispose(),_t.dispose(),j.dispose(),nt.dispose(),nt.removeEventListener("sessionstart",Ed),nt.removeEventListener("sessionend",Td),us.stop()};function $t(T){T.preventDefault(),na("WebGLRenderer: Context Lost."),P=!0}function Ct(){na("WebGLRenderer: Context Restored."),P=!1;let T=Ne.autoReset,F=ht.enabled,$=ht.autoUpdate,V=ht.needsUpdate,W=ht.type;Gt(),Ne.autoReset=T,ht.enabled=F,ht.autoUpdate=$,ht.needsUpdate=V,ht.type=W}function vt(T){kt("WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function Zt(T){let F=T.target;F.removeEventListener("dispose",Zt),ze(F)}function ze(T){Bi(T),zt.remove(T)}function Bi(T){let F=zt.get(T).programs;F!==void 0&&(F.forEach(function($){j.releaseProgram($)}),(T.isShaderMaterial||T.isNodeMaterial)&&j.releaseShaderCache(T))}this.renderBufferDirect=function(T,F,$,V,W,dt){F===null&&(F=te);let Tt=W.isMesh&&W.matrixWorld.determinantAffine()<0,ft=qm(T,F,$,V,W);ot.setMaterial(V,Tt);let Mt=$.index,Lt=1;if(V.wireframe===!0){if(Mt=G.getWireframeAttribute($),Mt===void 0)return;Lt=2}let Vt=$.drawRange,se=$.attributes.position,Rt=Vt.start*Lt,ie=(Vt.start+Vt.count)*Lt;dt!==null&&(Rt=Math.max(Rt,dt.start*Lt),ie=Math.min(ie,(dt.start+dt.count)*Lt)),Mt!==null?(Rt=Math.max(Rt,0),ie=Math.min(ie,Mt.count)):se!=null&&(Rt=Math.max(Rt,0),ie=Math.min(ie,se.count));let Ue=ie-Rt;if(Ue<0||Ue===1/0)return;mt.setup(W,V,ft,$,Mt);let we,ye=Z;if(Mt!==null&&(we=E.get(Mt),ye=it,ye.setIndex(we)),W.isMesh)V.wireframe===!0?(ot.setLineWidth(V.wireframeLinewidth*fe()),ye.setMode(O.LINES)):ye.setMode(O.TRIANGLES);else if(W.isLine){let ti=V.linewidth;ti===void 0&&(ti=1),ot.setLineWidth(ti*fe()),W.isLineSegments?ye.setMode(O.LINES):W.isLineLoop?ye.setMode(O.LINE_LOOP):ye.setMode(O.LINE_STRIP)}else W.isPoints?ye.setMode(O.POINTS):W.isSprite&&ye.setMode(O.TRIANGLES);if(W.isBatchedMesh)if(ee.get("WEBGL_multi_draw"))ye.renderMultiDraw(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount);else{let ti=W._multiDrawStarts,At=W._multiDrawCounts,li=W._multiDrawCount,pe=Mt?E.get(Mt).bytesPerElement:1,ds=zt.get(V).currentProgram.getUniforms();for(let ei=0;ei<li;ei++)ds.setValue(O,"_gl_DrawID",ei),ye.render(ti[ei]/pe,At[ei])}else if(W.isInstancedMesh)ye.renderInstances(Rt,Ue,W.count);else if($.isInstancedBufferGeometry){let ti=$._maxInstanceCount!==void 0?$._maxInstanceCount:1/0,At=Math.min($.instanceCount,ti);ye.renderInstances(Rt,Ue,At)}else ye.render(Rt,Ue)};function wd(T,F,$,V){B!==null&&T.isNodeMaterial&&B.setObject(V,T),at===!0&&K.setState(T,$,!1),T.transparent===!0&&T.side===Oe&&T.forceSinglePass===!1?(T.side=Qe,T.needsUpdate=!0,Fr(T,F,V),T.side=es,T.needsUpdate=!0,Fr(T,F,V),T.side=Oe):Fr(T,F,V)}this.compile=function(T,F,$=null){$===null&&($=T),B!==null&&B.renderStart(T,F,$),M=J.get($),M.init(F),w.push(M),$.traverseVisible(function(W){W.isLight&&W.layers.test(F.layers)&&(M.pushLight(W),W.castShadow&&M.pushShadow(W))}),T!==$&&T.traverseVisible(function(W){W.isLight&&W.layers.test(F.layers)&&(M.pushLight(W),W.castShadow&&M.pushShadow(W))}),M.setupLights(),B!==null&&B.updateLights(M.state.lightsArray),St=this.localClippingEnabled,at=K.init(this.clippingPlanes,St),at===!0&&K.setGlobalState(this.clippingPlanes,F),B!==null&&ht.render(M.state.shadowsArray,$,F);let V=new Set;return T.traverse(function(W){if(!(W.isMesh||W.isPoints||W.isLine||W.isSprite))return;let dt=W.material;if(dt)if(Array.isArray(dt))for(let Tt=0;Tt<dt.length;Tt++){let ft=dt[Tt];wd(ft,$,F,W),V.add(ft)}else wd(dt,$,F,W),V.add(dt)}),M=w.pop(),B!==null&&B.renderEnd(),V},this.compileAsync=function(T,F,$=null){let V=this.compile(T,F,$);return new Promise(W=>{function dt(){if(V.forEach(function(Tt){let Mt=zt.get(Tt).currentProgram;(Mt===void 0||Mt.isReady())&&V.delete(Tt)}),V.size===0){W(T);return}setTimeout(dt,10)}ee.get("KHR_parallel_shader_compile")!==null?dt():setTimeout(dt,10)})};let dh=null;function Wm(T){dh&&dh(T)}function Ed(){us.stop()}function Td(){us.start()}let us=new Gp;us.setAnimationLoop(Wm),typeof self<"u"&&us.setContext(self),this.setAnimationLoop=function(T){dh=T,nt.setAnimationLoop(T),T===null?us.stop():us.start()},nt.addEventListener("sessionstart",Ed),nt.addEventListener("sessionend",Td),this.render=function(T,F){if(F!==void 0&&F.isCamera!==!0){kt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;B!==null&&B.renderStart(T,F);let $=nt.enabled===!0&&nt.isPresenting===!0,V=C!==null&&(k===null||$)&&C.begin(A,k);if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),nt.enabled===!0&&nt.isPresenting===!0&&(C===null||C.isCompositing()===!1)&&(nt.cameraAutoUpdate===!0&&nt.updateCamera(F),F=nt.getCamera()),T.isScene===!0&&T.onBeforeRender(A,T,F,k),M=J.get(T,w.length),M.init(F),M.state.textureUnits=Wt.getTextureUnits(),w.push(M),pt.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),F.isArrayCamera?ct.setFromArrayCamera(F):Q.setFromProjectionMatrix(pt,Di,F.reversedDepth),St=this.localClippingEnabled,at=K.init(this.clippingPlanes,St),S=ut.get(T,_.length),S.init(),_.push(S),this.info.render.frame++,nt.enabled===!0&&nt.isPresenting===!0){let Tt=A.xr.getDepthSensingMesh();Tt!==null&&fh(Tt,F,-1/0,A.sortObjects)}fh(T,F,0,A.sortObjects),S.finish(),B!==null&&B.updateLights(M.state.lightsArray),A.sortObjects===!0&&S.sort(Nt,Te),ne=nt.enabled===!1||nt.isPresenting===!1||nt.hasDepthSensing()===!1,ne&&Et.addToRenderList(S,T),this.info.autoReset===!0&&this.info.reset(),at===!0&&K.beginShadows();let W=M.state.shadowsArray;if(ht.render(W,T,F),at===!0&&K.endShadows(),(V&&C.hasRenderPass())===!1){let Tt=S.opaque,ft=S.transmissive;if(M.setupLights(),F.isArrayCamera){let Mt=F.cameras;if(ft.length>0)for(let Lt=0,Vt=Mt.length;Lt<Vt;Lt++){let se=Mt[Lt];Rd(Tt,ft,T,se)}ne&&Et.render(T);for(let Lt=0,Vt=Mt.length;Lt<Vt;Lt++){let se=Mt[Lt];Ad(S,T,se,se.viewport)}}else ft.length>0&&Rd(Tt,ft,T,F),ne&&Et.render(T),Ad(S,T,F)}k!==null&&N===0&&(Wt.updateMultisampleRenderTarget(k),Wt.updateRenderTargetMipmap(k)),V&&C.end(A),T.isScene===!0&&T.onAfterRender(A,T,F),mt.resetDefaultState(),H=-1,q=null,w.pop(),w.length>0?(M=w[w.length-1],Wt.setTextureUnits(M.state.textureUnits),at===!0&&K.setGlobalState(A.clippingPlanes,M.state.camera)):M=null,_.pop(),_.length>0?S=_[_.length-1]:S=null,B!==null&&B.renderEnd()};function fh(T,F,$,V){if(T.visible===!1)return;if(T.layers.test(F.layers)){if(T.isGroup)$=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(F);else if(T.isLight)M.pushLight(T),T.castShadow&&M.pushShadow(T);else if(T.isSprite){let Tt=F.isArrayCamera?ct:Q;if(!T.frustumCulled||T.intersectsFrustum(Tt)){V&&It.setFromMatrixPosition(T.matrixWorld).applyMatrix4(pt);let ft=et.update(T),Mt=T.material;Mt.visible&&S.push(T,ft,Mt,$,It.z,null,F)}}else if(T.isMesh||T.isLine||T.isPoints){let Tt=F.isArrayCamera?ct:Q;if(!T.frustumCulled||T.intersectsFrustum(Tt)){let ft=et.update(T),Mt=T.material;if(V&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),It.copy(T.boundingSphere.center)):(ft.boundingSphere===null&&ft.computeBoundingSphere(),It.copy(ft.boundingSphere.center)),It.applyMatrix4(T.matrixWorld).applyMatrix4(pt)),Array.isArray(Mt)){let Lt=ft.groups;for(let Vt=0,se=Lt.length;Vt<se;Vt++){let Rt=Lt[Vt],ie=Mt[Rt.materialIndex];ie&&ie.visible&&S.push(T,ft,ie,$,It.z,Rt,F)}}else Mt.visible&&S.push(T,ft,Mt,$,It.z,null,F)}}}let dt=T.children;for(let Tt=0,ft=dt.length;Tt<ft;Tt++)fh(dt[Tt],F,$,V)}function Ad(T,F,$,V){let{opaque:W,transmissive:dt,transparent:Tt}=T;M.setupLightsView($),at===!0&&K.setGlobalState(A.clippingPlanes,$),V&&ot.viewport(tt.copy(V)),W.length>0&&eo(W,F,$),dt.length>0&&eo(dt,F,$),Tt.length>0&&eo(Tt,F,$),ot.buffers.depth.setTest(!0),ot.buffers.depth.setMask(!0),ot.buffers.color.setMask(!0),ot.setPolygonOffset(!1)}function Rd(T,F,$,V){if(($.isScene===!0?$.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[V.id]===void 0){let Rt=ee.has("EXT_color_buffer_half_float")||ee.has("EXT_color_buffer_float");M.state.transmissionRenderTarget[V.id]=new Ti(1,1,{generateMipmaps:!0,type:Rt?ji:yi,minFilter:As,samples:Math.max(4,ve.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:re.workingColorSpace})}let dt=M.state.transmissionRenderTarget[V.id],Tt=V.viewport||tt;dt.setSize(Tt.z*A.transmissionResolutionScale,Tt.w*A.transmissionResolutionScale);let ft=A.getRenderTarget(),Mt=A.getActiveCubeFace(),Lt=A.getActiveMipmapLevel();A.setRenderTarget(dt),A.getClearColor(Y),gt=A.getClearAlpha(),gt<1&&A.setClearColor(16777215,.5),A.clear(),ne&&Et.render($);let Vt=A.toneMapping;A.toneMapping=gn;let se=V.viewport;if(V.viewport!==void 0&&(V.viewport=void 0),M.setupLightsView(V),at===!0&&K.setGlobalState(A.clippingPlanes,V),eo(T,$,V),Wt.updateMultisampleRenderTarget(dt),Wt.updateRenderTargetMipmap(dt),ee.has("WEBGL_multisampled_render_to_texture")===!1){let Rt=!1;for(let ie=0,Ue=F.length;ie<Ue;ie++){let we=F[ie],{object:ye,geometry:ti,material:At,group:li}=we;if(At.side===Oe&&ye.layers.test(V.layers)){let pe=At.side;At.side=Qe,At.needsUpdate=!0,Cd(ye,$,V,ti,At,li),At.side=pe,At.needsUpdate=!0,Rt=!0}}Rt===!0&&(Wt.updateMultisampleRenderTarget(dt),Wt.updateRenderTargetMipmap(dt))}A.setRenderTarget(ft,Mt,Lt),A.setClearColor(Y,gt),se!==void 0&&(V.viewport=se),A.toneMapping=Vt}function eo(T,F,$){let V=F.isScene===!0?F.overrideMaterial:null;for(let W=0,dt=T.length;W<dt;W++){let Tt=T[W],{object:ft,geometry:Mt,group:Lt}=Tt,Vt=Tt.material;Vt.allowOverride===!0&&V!==null&&(Vt=V),ft.layers.test($.layers)&&Cd(ft,F,$,Mt,Vt,Lt)}}function Cd(T,F,$,V,W,dt){B!==null&&W.isNodeMaterial&&B.setObject(T,W),T.onBeforeRender(A,F,$,V,W,dt),T.modelViewMatrix.multiplyMatrices($.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),W.onBeforeRender(A,F,$,V,T,dt),W.transparent===!0&&W.side===Oe&&W.forceSinglePass===!1?(W.side=Qe,W.needsUpdate=!0,A.renderBufferDirect($,F,V,W,T,dt),W.side=es,W.needsUpdate=!0,A.renderBufferDirect($,F,V,W,T,dt),W.side=Oe):A.renderBufferDirect($,F,V,W,T,dt),T.onAfterRender(A,F,$,V,W,dt)}function Id(T){let F=0;for(let $ of T)$.texture!==null&&F++;return F}function Fr(T,F,$){F.isScene!==!0&&(F=te);let V=zt.get(T),W=M.state.lights,dt=M.state.shadowsArray,Tt=W.state.version,ft=j.getParameters(T,W.state,dt,F,$,M.state.lightProbeGridArray),Mt=j.getProgramCacheKey(ft),Lt=V.programs;V.environment=T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial?F.environment:null,V.fog=F.fog;let Vt=T.isMeshStandardMaterial||T.isMeshLambertMaterial&&!T.envMap||T.isMeshPhongMaterial&&!T.envMap;V.envMap=R.get(T.envMap||V.environment,Vt),V.envMapRotation=V.environment!==null&&T.envMap===null?F.environmentRotation:T.envMapRotation,Lt===void 0&&(T.addEventListener("dispose",Zt),Lt=new Map,V.programs=Lt,V.programVariants=new Map);let se=Lt.get(Mt);if(se!==void 0){if(V.currentProgram===se&&V.lightsStateVersion===Tt)return Ld(T,ft),se}else ft.uniforms=j.getUniforms(T),B!==null&&T.isNodeMaterial&&B.build(T,$,ft),T.onBeforeCompile(ft,A),se=j.acquireProgram(ft,Mt),Lt.set(Mt,se),V.uniforms=ft.uniforms;let Rt=V.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Rt.clippingPlanes=K.uniform),Ld(T,ft),V.needsLights=Ym(T),V.lightsStateVersion=Tt,V.needsLights&&(Rt.ambientLightColor.value=W.state.ambient,Rt.sunLights.value=W.state.sun,Rt.sunLightShadows.value=W.state.sunShadow,Rt.directionalLights.value=W.state.directional,Rt.directionalLightShadows.value=W.state.directionalShadow,Rt.spotLights.value=W.state.spot,Rt.spotLightShadows.value=W.state.spotShadow,Rt.rectAreaLights.value=W.state.rectArea,Rt.ltc_1.value=W.state.rectAreaLTC1,Rt.ltc_2.value=W.state.rectAreaLTC2,Rt.pointLights.value=W.state.point,Rt.pointLightShadows.value=W.state.pointShadow,Rt.hemisphereLights.value=W.state.hemi,Rt.sunShadowMatrix.value=W.state.sunShadowMatrix,Rt.sunShadowCascade.value=W.state.sunShadowCascade,Rt.directionalShadowMatrix.value=W.state.directionalShadowMatrix,Rt.spotLightMatrix.value=W.state.spotLightMatrix,Rt.spotLightMap.value=W.state.spotLightMap,Rt.pointShadowMatrix.value=W.state.pointShadowMatrix),V.numLightProbeGrids=Id(M.state.lightProbeGridArray),V.currentProgram=se,V.uniformsList=null,se}function Xm(T,F,$,V,W){let dt=zt.get(T),Tt=dt.currentProgram.id+","+V+","+W,ft=dt.programVariants.get(Tt);return ft===void 0?(ft=Fr(T,F,$),dt.programVariants.set(Tt,ft)):(dt.currentProgram=ft,dt.uniformsList=null,dt.outputColorSpace=V,dt.toneMapping=W),ft}function Pd(T){if(T.uniformsList===null){let F=T.currentProgram.getUniforms();T.uniformsList=vr.seqWithValue(F.seq,T.uniforms)}return T.uniformsList}function Ld(T,F){let $=zt.get(T);$.outputColorSpace=F.outputColorSpace,$.batching=F.batching,$.batchingColor=F.batchingColor,$.instancing=F.instancing,$.instancingColor=F.instancingColor,$.instancingMorph=F.instancingMorph,$.skinning=F.skinning,$.morphTargets=F.morphTargets,$.morphNormals=F.morphNormals,$.morphColors=F.morphColors,$.morphTargetsCount=F.morphTargetsCount,$.numClippingPlanes=F.numClippingPlanes,$.numIntersection=F.numClipIntersection,$.vertexAlphas=F.vertexAlphas,$.vertexTangents=F.vertexTangents,$.toneMapping=F.toneMapping}function qm(T,F,$,V,W){F.isScene!==!0&&(F=te),Wt.resetTextureUnits();let dt=F.fog,Tt=V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial?F.environment:null,ft=k===null?A.outputColorSpace:k.isXRRenderTarget===!0?k.texture.colorSpace:re.workingColorSpace,Mt=V.isMeshStandardMaterial||V.isMeshLambertMaterial&&!V.envMap||V.isMeshPhongMaterial&&!V.envMap,Lt=R.get(V.envMap||Tt,Mt),Vt=V.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,se=!!$.attributes.tangent&&(!!V.normalMap||V.anisotropy>0),Rt=!!$.morphAttributes.position,ie=!!$.morphAttributes.normal,Ue=!!$.morphAttributes.color,we=gn;V.toneMapped&&(k===null||k.isXRRenderTarget===!0)&&(we=A.toneMapping);let ye=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,ti=ye!==void 0?ye.length:0,At=zt.get(V),li=M.state.lights;if(at===!0&&(St===!0||T!==q)){let Ae=T===q&&V.id===H;K.setState(V,T,Ae)}let pe=!1,ds=!1;V.version===At.__version?At.needsLights&&At.lightsStateVersion!==li.state.version||W.isBatchedMesh&&At.batching===!1||!W.isBatchedMesh&&At.batching===!0||W.isBatchedMesh&&At.batchingColor===!0&&W._colorsTexture===null||W.isBatchedMesh&&At.batchingColor===!1&&W._colorsTexture!==null||W.isInstancedMesh&&At.instancing===!1||!W.isInstancedMesh&&At.instancing===!0||W.isSkinnedMesh&&At.skinning===!1||!W.isSkinnedMesh&&At.skinning===!0||W.isInstancedMesh&&At.instancingColor===!0&&W.instanceColor===null||W.isInstancedMesh&&At.instancingColor===!1&&W.instanceColor!==null||W.isInstancedMesh&&At.instancingMorph===!0&&W.morphTexture===null||W.isInstancedMesh&&At.instancingMorph===!1&&W.morphTexture!==null||At.envMap!==Lt||V.fog===!0&&At.fog!==dt||At.numClippingPlanes!==void 0&&(At.numClippingPlanes!==K.numPlanes||At.numIntersection!==K.numIntersection)||At.vertexAlphas!==Vt||At.vertexTangents!==se||At.morphTargets!==Rt||At.morphNormals!==ie||At.morphColors!==Ue||At.morphTargetsCount!==ti||At.numLightProbeGrids!==Id(M.state.lightProbeGridArray)?pe=!0:(At.outputColorSpace!==ft||At.toneMapping!==we)&&(ds=!0):(pe=!0,At.__version=V.version);let ei=At.currentProgram;(pe===!0||ds===!0)&&(ei=ds===!0?Xm(V,F,W,ft,we):Fr(V,F,W),B&&V.isNodeMaterial&&B.onUpdateProgram(V,ei,At));let io=!1,Vn=!1,fs=!1,he=ei.getUniforms(),Ze=At.uniforms;if(ot.useProgram(ei.program)&&(io=!0,Vn=!0,fs=!0),V.id!==H&&(H=V.id,Vn=!0),io||q!==T){ot.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),he.setValue(O,"projectionMatrix",T.projectionMatrix),he.setValue(O,"viewMatrix",T.matrixWorldInverse);let Ve=he.map.cameraPosition;Ve!==void 0&&Ve.setValue(O,qt.setFromMatrixPosition(T.matrixWorld)),ve.logarithmicDepthBuffer&&he.setValue(O,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(V.isMeshPhongMaterial||V.isMeshToonMaterial||V.isMeshLambertMaterial||V.isMeshBasicMaterial||V.isMeshStandardMaterial||V.isShaderMaterial)&&he.setValue(O,"isOrthographic",T.isOrthographicCamera===!0),q!==T&&(q=T,Vn=!0,fs=!0)}if(At.needsLights&&(li.state.sunShadowMap.length>0&&he.setValue(O,"sunShadowMap",li.state.sunShadowMap,Wt),li.state.directionalShadowMap.length>0&&he.setValue(O,"directionalShadowMap",li.state.directionalShadowMap,Wt),li.state.spotShadowMap.length>0&&he.setValue(O,"spotShadowMap",li.state.spotShadowMap,Wt),li.state.pointShadowMap.length>0&&he.setValue(O,"pointShadowMap",li.state.pointShadowMap,Wt)),W.isSkinnedMesh){he.setOptional(O,W,"bindMatrix"),he.setOptional(O,W,"bindMatrixInverse");let Ae=W.skeleton;Ae&&(Ae.boneTexture===null&&Ae.computeBoneTexture(),he.setValue(O,"boneTexture",Ae.boneTexture,Wt))}W.isBatchedMesh&&(he.setOptional(O,W,"batchingTexture"),he.setValue(O,"batchingTexture",W._matricesTexture,Wt),he.setOptional(O,W,"batchingIdTexture"),he.setValue(O,"batchingIdTexture",W._indirectTexture,Wt),he.setOptional(O,W,"batchingColorTexture"),W._colorsTexture!==null&&he.setValue(O,"batchingColorTexture",W._colorsTexture,Wt));let zi=$.morphAttributes;if((zi.position!==void 0||zi.normal!==void 0||zi.color!==void 0)&&I.update(W,$,ei),(Vn||At.receiveShadow!==W.receiveShadow)&&(At.receiveShadow=W.receiveShadow,he.setValue(O,"receiveShadow",W.receiveShadow)),(V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial)&&V.envMap===null&&F.environment!==null&&(Ze.envMapIntensity.value=F.environmentIntensity),Ze.dfgLUT!==void 0&&(Ze.dfgLUT.value=Qy()),Vn){if(he.setValue(O,"toneMappingExposure",A.toneMappingExposure),At.needsLights&&$m(Ze,fs),dt&&V.fog===!0&&lt.refreshFogUniforms(Ze,dt),lt.refreshMaterialUniforms(Ze,V,xt,Dt,M.state.transmissionRenderTarget[T.id]),At.needsLights&&At.numLightProbeGrids>0){let Ae=b,Ve=0;for(let nn of M.state.lightProbeGridArray)nn.texture!==null&&(Ae.textures[Ve]=nn.texture,Ae.min[Ve]=nn.boundingBox.min,Ae.max[Ve]=nn.boundingBox.max,Ae.resolution[Ve]=nn.resolution,Ae.intensity[Ve]=nn.intensity,Ve++);for(let nn in Ae)Ae[nn].length=Ve;Ze.probesSH.value=Ae.textures,Ze.probesMin.value=Ae.min,Ze.probesMax.value=Ae.max,Ze.probesResolution.value=Ae.resolution,Ze.probesIntensity.value=Ae.intensity}vr.upload(O,Pd(At),Ze,Wt)}if(V.isShaderMaterial&&V.uniformsNeedUpdate===!0&&(vr.upload(O,Pd(At),Ze,Wt),V.uniformsNeedUpdate=!1),V.isSpriteMaterial&&he.setValue(O,"center",W.center),he.setValue(O,"modelViewMatrix",W.modelViewMatrix),he.setValue(O,"normalMatrix",W.normalMatrix),he.setValue(O,"modelMatrix",W.matrixWorld),V.uniformsGroups!==void 0){let Ae=V.uniformsGroups;for(let Ve=0,nn=Ae.length;Ve<nn;Ve++){let Nd=Ae[Ve];_t.update(Nd,ei),_t.bind(Nd,ei)}}return ei}function $m(T,F){T.ambientLightColor.needsUpdate=F,T.sunLights.needsUpdate=F,T.sunLightShadows.needsUpdate=F,T.directionalLights.needsUpdate=F,T.directionalLightShadows.needsUpdate=F,T.pointLights.needsUpdate=F,T.pointLightShadows.needsUpdate=F,T.spotLights.needsUpdate=F,T.spotLightShadows.needsUpdate=F,T.rectAreaLights.needsUpdate=F,T.hemisphereLights.needsUpdate=F}function Ym(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return D},this.getActiveMipmapLevel=function(){return N},this.getRenderTarget=function(){return k},this.setRenderTargetTextures=function(T,F,$){let V=zt.get(T);V.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,V.__autoAllocateDepthBuffer===!1&&(V.__useRenderToTexture=!1),zt.get(T.texture).__webglTexture=F,zt.get(T.depthTexture).__webglTexture=V.__autoAllocateDepthBuffer?void 0:$,V.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,F){let $=zt.get(T);$.__webglFramebuffer=F,$.__useDefaultFramebuffer=F===void 0},this.setRenderTarget=function(T,F=0,$=0){k=T,D=F,N=$;let V=null,W=!1,dt=!1;if(T){let ft=zt.get(T);if(ft.__useDefaultFramebuffer!==void 0){ot.bindFramebuffer(O.FRAMEBUFFER,ft.__webglFramebuffer),tt.copy(T.viewport),bt.copy(T.scissor),Pt=T.scissorTest,ot.viewport(tt),ot.scissor(bt),ot.setScissorTest(Pt),H=-1;return}else if(ft.__webglFramebuffer===void 0)Wt.setupRenderTarget(T);else if(ft.__hasExternalTextures)Wt.rebindTextures(T,zt.get(T.texture).__webglTexture,zt.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let Vt=T.depthTexture;if(ft.__boundDepthTexture!==Vt){if(Vt!==null&&zt.has(Vt)&&(T.width!==Vt.image.width||T.height!==Vt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Wt.setupDepthRenderbuffer(T)}}let Mt=T.texture;(Mt.isData3DTexture||Mt.isDataArrayTexture||Mt.isCompressedArrayTexture)&&(dt=!0);let Lt=zt.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Lt[F])?V=Lt[F][$]:V=Lt[F],W=!0):T.samples>0&&Wt.useMultisampledRTT(T)===!1?V=zt.get(T).__webglMultisampledFramebuffer:Array.isArray(Lt)?V=Lt[$]:V=Lt,tt.copy(T.viewport),bt.copy(T.scissor),Pt=T.scissorTest}else tt.copy(Bt).multiplyScalar(xt).round(),bt.copy(Kt).multiplyScalar(xt).round(),Pt=ce;if($!==0&&(V=U),ot.bindFramebuffer(O.FRAMEBUFFER,V)&&ot.drawBuffers(T,V),ot.viewport(tt),ot.scissor(bt),ot.setScissorTest(Pt),W){let ft=zt.get(T.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+F,ft.__webglTexture,$)}else if(dt){let ft=F;for(let Mt=0;Mt<T.textures.length;Mt++){let Lt=zt.get(T.textures[Mt]);O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0+Mt,Lt.__webglTexture,$,ft)}}else if(T!==null&&$!==0){let ft=zt.get(T.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,ft.__webglTexture,$)}H=-1};function Dd(T){let F=zt.get(T);return(F.__readFormat!==T.format||F.__readType!==T.type)&&(F.__readFormat=T.format,F.__readType=T.type,F.__formatReadable=ve.textureFormatReadable(T.format),F.__typeReadable=ve.textureTypeReadable(T.type)),F}this.readRenderTargetPixels=function(T,F,$,V,W,dt,Tt,ft=0){if(!(T&&T.isWebGLRenderTarget)){kt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Mt=zt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Tt!==void 0&&(Mt=Mt[Tt]),Array.isArray(Mt)&&(Mt=Mt[0]),Mt){let Lt=ot.getBoundFramebuffer(O.READ_FRAMEBUFFER);ot.bindFramebuffer(O.READ_FRAMEBUFFER,Mt);try{let Vt=T.textures[ft],se=Vt.format,Rt=Vt.type;T.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+ft);let ie=Dd(Vt);if(ie.__formatReadable===!1){kt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ie.__typeReadable===!1){kt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=T.width-V&&$>=0&&$<=T.height-W&&O.readPixels(F,$,V,W,rt.convert(se),rt.convert(Rt),dt)}finally{ot.bindFramebuffer(O.READ_FRAMEBUFFER,Lt)}}},this.readRenderTargetPixelsAsync=async function(T,F,$,V,W,dt,Tt,ft=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Mt=zt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Tt!==void 0&&(Mt=Mt[Tt]),Array.isArray(Mt)&&(Mt=Mt[0]),Mt)if(F>=0&&F<=T.width-V&&$>=0&&$<=T.height-W){let Lt=ot.getBoundFramebuffer(O.READ_FRAMEBUFFER);ot.bindFramebuffer(O.READ_FRAMEBUFFER,Mt);let Vt=T.textures[ft],se=Vt.format,Rt=Vt.type;T.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+ft);let ie=Dd(Vt);if(ie.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ie.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ue=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,Ue),O.bufferData(O.PIXEL_PACK_BUFFER,dt.byteLength,O.STREAM_READ),O.readPixels(F,$,V,W,rt.convert(se),rt.convert(Rt),0),O.bindBuffer(O.PIXEL_PACK_BUFFER,null),ot.bindFramebuffer(O.READ_FRAMEBUFFER,Lt);let we=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await lp(O,we,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,Ue),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,dt),O.bindBuffer(O.PIXEL_PACK_BUFFER,null),O.deleteBuffer(Ue),O.deleteSync(we),dt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,F=null,$=0){let V=Math.pow(2,-$),W=Math.floor(T.image.width*V),dt=Math.floor(T.image.height*V),Tt=F!==null?F.x:0,ft=F!==null?F.y:0;Wt.setTexture2D(T,0),ot.activeTexture(O.TEXTURE0),O.copyTexSubImage2D(O.TEXTURE_2D,$,0,0,Tt,ft,W,dt),ot.unbindTexture()},this.copyTextureToTexture=function(T,F,$=null,V=null,W=0,dt=0){let Tt,ft,Mt,Lt,Vt,se,Rt,ie,Ue,we=T.isCompressedTexture?T.mipmaps[dt]:T.image;if($!==null)Tt=$.max.x-$.min.x,ft=$.max.y-$.min.y,Mt=$.isBox3?$.max.z-$.min.z:1,Lt=$.min.x,Vt=$.min.y,se=$.isBox3?$.min.z:0;else{let he=Math.pow(2,-W);Tt=Math.floor(T.width*he),ft=Math.floor(T.height*he),T.isDataArrayTexture?Mt=we.depth:T.isData3DTexture?Mt=Math.floor(we.depth*he):Mt=1,Lt=0,Vt=0,se=0}V!==null?(Rt=V.x,ie=V.y,Ue=V.z):(Rt=0,ie=0,Ue=0);let ye=rt.convert(F.format),ti=rt.convert(F.type),At;F.isData3DTexture?(Wt.setTexture3D(F,0),At=O.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(Wt.setTexture2DArray(F,0),At=O.TEXTURE_2D_ARRAY):(Wt.setTexture2D(F,0),At=O.TEXTURE_2D),ot.activeTexture(O.TEXTURE0),ot.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,F.flipY),ot.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),ot.pixelStorei(O.UNPACK_ALIGNMENT,F.unpackAlignment);let li=ot.getParameter(O.UNPACK_ROW_LENGTH),pe=ot.getParameter(O.UNPACK_IMAGE_HEIGHT),ds=ot.getParameter(O.UNPACK_SKIP_PIXELS),ei=ot.getParameter(O.UNPACK_SKIP_ROWS),io=ot.getParameter(O.UNPACK_SKIP_IMAGES);ot.pixelStorei(O.UNPACK_ROW_LENGTH,we.width),ot.pixelStorei(O.UNPACK_IMAGE_HEIGHT,we.height),ot.pixelStorei(O.UNPACK_SKIP_PIXELS,Lt),ot.pixelStorei(O.UNPACK_SKIP_ROWS,Vt),ot.pixelStorei(O.UNPACK_SKIP_IMAGES,se);let Vn=T.isDataArrayTexture||T.isData3DTexture,fs=F.isDataArrayTexture||F.isData3DTexture;if(T.isDepthTexture){let he=zt.get(T),Ze=zt.get(F),zi=zt.get(he.__renderTarget),Ae=zt.get(Ze.__renderTarget);ot.bindFramebuffer(O.READ_FRAMEBUFFER,zi.__webglFramebuffer),ot.bindFramebuffer(O.DRAW_FRAMEBUFFER,Ae.__webglFramebuffer);for(let Ve=0;Ve<Mt;Ve++)Vn&&(O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,zt.get(T).__webglTexture,W,se+Ve),O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,zt.get(F).__webglTexture,dt,Ue+Ve)),O.blitFramebuffer(Lt,Vt,Lt+Tt,Vt+ft,Rt,ie,Rt+Tt,ie+ft,O.DEPTH_BUFFER_BIT,O.NEAREST);ot.bindFramebuffer(O.READ_FRAMEBUFFER,null),ot.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else if(W!==0||T.isRenderTargetTexture||zt.has(T)){let he=zt.get(T),Ze=zt.get(F);ot.bindFramebuffer(O.READ_FRAMEBUFFER,z),ot.bindFramebuffer(O.DRAW_FRAMEBUFFER,X);for(let zi=0;zi<Mt;zi++)Vn?O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,he.__webglTexture,W,se+zi):O.framebufferTexture2D(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,he.__webglTexture,W),fs?O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Ze.__webglTexture,dt,Ue+zi):O.framebufferTexture2D(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,Ze.__webglTexture,dt),W!==0?O.blitFramebuffer(Lt,Vt,Lt+Tt,Vt+ft,Rt,ie,Rt+Tt,ie+ft,O.COLOR_BUFFER_BIT,O.NEAREST):fs?O.copyTexSubImage3D(At,dt,Rt,ie,Ue+zi,Lt,Vt,Tt,ft):O.copyTexSubImage2D(At,dt,Rt,ie,Lt,Vt,Tt,ft);ot.bindFramebuffer(O.READ_FRAMEBUFFER,null),ot.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else fs?T.isDataTexture||T.isData3DTexture?O.texSubImage3D(At,dt,Rt,ie,Ue,Tt,ft,Mt,ye,ti,we.data):F.isCompressedArrayTexture?O.compressedTexSubImage3D(At,dt,Rt,ie,Ue,we.width,we.height,Mt,ye,we.data):O.texSubImage3D(At,dt,Rt,ie,Ue,Tt,ft,Mt,ye,ti,we):T.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,dt,Rt,ie,Tt,ft,ye,ti,we.data):T.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,dt,Rt,ie,we.width,we.height,ye,we.data):O.texSubImage2D(O.TEXTURE_2D,dt,Rt,ie,Tt,ft,ye,ti,we);ot.pixelStorei(O.UNPACK_ROW_LENGTH,li),ot.pixelStorei(O.UNPACK_IMAGE_HEIGHT,pe),ot.pixelStorei(O.UNPACK_SKIP_PIXELS,ds),ot.pixelStorei(O.UNPACK_SKIP_ROWS,ei),ot.pixelStorei(O.UNPACK_SKIP_IMAGES,io),dt===0&&F.generateMipmaps===!0&&F.mipmapsAutoUpdate===!0&&O.generateMipmap(At),ot.unbindTexture()},this.initRenderTarget=function(T){zt.get(T).__webglFramebuffer===void 0&&Wt.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?Wt.setTextureCube(T,0):T.isData3DTexture?Wt.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?Wt.setTexture2DArray(T,0):Wt.setTexture2D(T,0),ot.unbindTexture()},this.resetState=function(){D=0,N=0,k=null,ot.reset(),mt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Di}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=re._getDrawingBufferColorSpace(t),e.unpackColorSpace=re._getUnpackColorSpace()}};function de(n,t=!1){let e=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},a={},o=n[0].morphTargetsRelative,l=new ue;l.morphTargetsRelative=o;let c=0;for(let h=0;h<n.length;++h){let d=n[h],u=0,p=0;if(e!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let m in d.attributes){if(!i.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+m+'" attribute exists among all geometries, or in none of them.'),null;r[m]===void 0&&(r[m]=[]),r[m].push(d.attributes[m]),u++}if(u!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let m in d.morphAttributes){if(!s.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(d.morphAttributes[m].length!==n[0].morphAttributes[m].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+m+'" morph attribute.'),null;a[m]===void 0&&(a[m]=[]),a[m].push(d.morphAttributes[m]),p++}if(p!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let m;if(e)m=d.index.count;else if(d.attributes.position!==void 0)m=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,m,h),c+=m}}if(e){let h=0,d=[];for(let u=0;u<n.length;++u){let p=n[u].index;for(let m=0;m<p.count;++m)d.push(p.getX(m)+h);h+=n[u].attributes.position.count}l.setIndex(d)}for(let h in r){let d=Qp(r[h]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,d)}for(let h in a){let d=a[h][0].length;if(d!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let u=0;u<d;++u){let p=[];for(let x=0;x<a[h].length;++x)p.push(a[h][x][u]);let m=Qp(p);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(m)}}}return l}function Qp(n){let t,e,i,s=-1,r=0;for(let c=0;c<n.length;++c){let h=n[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let d=h.isInterleavedBufferAttribute?mi:h.gpuType;if(s===-1&&(s=d),s!==d)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let a=new t(r),o=new be(a,e,i),l=0;for(let c=0;c<n.length;++c){let h=n[c];if(h.isInterleavedBufferAttribute){let d=l/e;for(let u=0,p=h.count;u<p;u++)for(let m=0;m<e;m++){let x=h.getComponent(u,m);o.setComponent(u+d,m,x)}}else a.set(h.array,l);l+=h.count*e}return s!==void 0&&(o.gpuType=s),o}var t1=new Float64Array(1),YS=new Int32Array(t1.buffer);var Va=new L;function Fi(n,t,e,i,s,r){let a=2*Math.PI*s/4,o=Math.max(r-2*s,0),l=Math.PI/4;Va.copy(t),Va[i]=0,Va.normalize();let c=.5*a/(a+o),h=1-Va.angleTo(n)/l;return Math.sign(Va[e])===1?h*c:o/(a+o)+c+c*(1-h)}var Dc=class n extends ri{constructor(t=1,e=1,i=1,s=2,r=.1){let a=s*2+1;if(r=Math.min(t/2,e/2,i/2,r),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:i,segments:s,radius:r},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let l=new L,c=new L,h=new L(t,e,i).divideScalar(2).subScalar(r),d=this.attributes.position.array,u=this.attributes.normal.array,p=this.attributes.uv.array,m=d.length/6,x=new L,f=.5/a;for(let g=0,v=0;g<d.length;g+=3,v+=2)switch(l.fromArray(d,g),c.copy(l),c.x-=Math.sign(c.x)*f,c.y-=Math.sign(c.y)*f,c.z-=Math.sign(c.z)*f,c.normalize(),d[g+0]=h.x*Math.sign(l.x)+c.x*r,d[g+1]=h.y*Math.sign(l.y)+c.y*r,d[g+2]=h.z*Math.sign(l.z)+c.z*r,u[g+0]=c.x,u[g+1]=c.y,u[g+2]=c.z,Math.floor(g/m)){case 0:x.set(1,0,0),p[v+0]=Fi(x,c,"z","y",r,i),p[v+1]=1-Fi(x,c,"y","z",r,e);break;case 1:x.set(-1,0,0),p[v+0]=1-Fi(x,c,"z","y",r,i),p[v+1]=1-Fi(x,c,"y","z",r,e);break;case 2:x.set(0,1,0),p[v+0]=1-Fi(x,c,"x","z",r,t),p[v+1]=Fi(x,c,"z","x",r,i);break;case 3:x.set(0,-1,0),p[v+0]=1-Fi(x,c,"x","z",r,t),p[v+1]=1-Fi(x,c,"z","x",r,i);break;case 4:x.set(0,0,1),p[v+0]=1-Fi(x,c,"x","y",r,t),p[v+1]=1-Fi(x,c,"y","x",r,e);break;case 5:x.set(0,0,-1),p[v+0]=Fi(x,c,"x","y",r,t),p[v+1]=1-Fi(x,c,"y","x",r,e);break}}static fromJSON(t){return new n(t.width,t.height,t.depth,t.segments,t.radius)}};var Wa=[{id:"uvas",name:"Avenida de las Uvas",tag:"Salto del puente, t\xFAnel de luces y uvas gigantes",theme:"city",len:880,off:46,pts:[[90,0,-122],[20,0,-128],[-60,0,-122],[-120,0,-94],[-142,0,-40],[-120,2,8],[-70,6,24],[-20,9,16],[30,9,4],[80,6,-4],[126,2,14],[146,0,62],[116,0,108],[58,0,116],[18,0,86],[4,0,40],[-2,0,0],[-6,0,-38],[18,0,-72],[62,0,-74],[108,0,-62],[156,0,-78],[150,0,-122]],ft:[{t:"gap",at:[3,9,11],len:17},{t:"tunnel",at:[66,0,-74],len:62},{t:"roll",at:[-138,0,-62]},{t:"roll",at:[138,0,86],ph:2},{t:"ramp",at:[-66,0,-121],d:4.6},{t:"ramp",at:[62,0,116],d:-4.6}]},{id:"turron",name:"Puerto del Turr\xF3n",tag:"Subida al pico, salto del barranco y bolas de nieve",theme:"snow",len:860,off:40,pts:[[-70,0,104],[0,0,110],[76,1,104],[130,4,70],[124,8,24],[84,11,-2],[70,13,-40],[106,15,-74],[94,16,-120],[40,16,-132],[-20,10,-128],[-78,7,-112],[-114,5,-72],[-84,3,-34],[-34,2,-28],[-20,2,10],[-58,1,34],[-108,1,24],[-146,0,54],[-120,0,96]],ft:[{t:"gap",at:[8,13,-131],len:18},{t:"roll",at:[-62,2,-30]},{t:"roll",at:[-88,1,28],ph:3},{t:"roll",at:[128,6,46],ph:1},{t:"ramp",at:[70,1,105],d:4.6},{t:"ramp",at:[-96,6,-96],d:-4.6}]},{id:"cava",name:"Muelle del Cava",tag:"Vuelo en botella y gr\xFAas que se balancean",theme:"harbor",len:940,off:44,pts:[[-100,0,90],[-20,0,98],[60,0,92],[126,1,74],[150,3,20],[122,4,-30],[74,4,-46],[42,3,-84],[70,2,-122],[50,2,-150],[0,2,-150],[-60,2,-142],[-112,2,-120],[-138,1,-74],[-104,1,-38],[-56,1,-32],[-42,0,6],[-84,0,30],[-134,0,40],[-142,0,74]],ft:[{t:"cannon",at:[30,2,-152],to:[-84,2,-134]},{t:"pend",at:[144,2,-2]},{t:"pend",at:[-80,1,-33],ph:2},{t:"ramp",at:[58,0,92],d:-4.6},{t:"ramp",at:[66,4,-50],d:4.6}]}],e1=(n,t,e,i,s)=>.5*(2*t+(e-n)*s+(2*n-5*t+4*e-i)*s*s+(3*t-n-3*e+i)*s*s*s);function Ku(n,t){let e=n.length,i=[0];for(let o=0;o<e;o++){let l=n[o],c=n[(o+1)%e];i.push(i[o]+Math.hypot(c[0]-l[0],c[2]-l[2]))}let s=i[e],r=[],a=0;for(let o=0;o<t;o++){let l=s*o/t;for(;i[a+1]<l;)a++;let c=n[a],h=n[(a+1)%e],d=(l-i[a])/(i[a+1]-i[a]||1);r.push([c[0]+(h[0]-c[0])*d,c[1]+(h[1]-c[1])*d,c[2]+(h[2]-c[2])*d])}return{out:r,L:s}}var tm=(n,t,e,i)=>{let s=n[(t-1+e)%e],r=n[t],a=n[(t+1)%e],o=(r[0]-s[0])/i,l=(r[2]-s[2])/i,c=(a[0]-r[0])/i,h=(a[2]-r[2])/i;return(o*h-l*c)/i},ju=new Map;function Xa(n,t=!1){let e=n+t;if(ju.has(e))return ju.get(e);let i=Wa.find(y=>y.id===n)||Wa[0],s=[],r=i.pts,a=r.length;for(let y=0;y<a;y++)for(let b=0;b<24;b++){let S=[0,1,2].map(M=>e1(r[(y-1+a)%a][M],r[y][M],r[(y+1)%a][M],r[(y+2)%a][M],b/24));t&&(S[0]=-S[0]),S[1]=Math.max(0,S[1]),s.push(S)}let o=i.len,l=Ku(s,o),c=o/l.L;s=l.out.map(y=>[y[0]*c,y[1],y[2]*c]);for(let y=0;y<400;y++){let b=0;for(let S=0;S<o;S++)b=Math.max(b,Math.abs(tm(s,S,o,1)));if(y>12&&b<1/19)break;s=s.map((S,M)=>{let _=s[(M-1+o)%o],w=s[(M+1)%o];return S.map((C,A)=>C*.4+(_[A]+w[A])*.3)}),y%10===9&&(l=Ku(s,o),c=o/l.L,s=l.out.map(S=>[S[0]*c,S[1],S[2]*c]))}l=Ku(s,o),c=o/l.L,s=l.out.map(y=>[y[0]*c,y[1]+.35,y[2]*c]),s=s.map((y,b)=>s[(b+i.off)%o]);let h=s.map((y,b)=>tm(s,b,o,1));for(let y=0;y<6;y++)h=h.map((b,S)=>(h[(S-1+o)%o]+2*b+h[(S+1)%o])/4);let d=s.map((y,b)=>{let S=s[(b-1+o)%o],M=s[(b+1)%o],_=M[0]-S[0],w=M[2]-S[2],C=Math.hypot(_,w);return[_/C,(M[1]-S[1])/C,w/C]}),u={id:i.id,name:i.name,tag:i.tag,theme:i.theme,mirror:t,L:o,p:s,tan:d,k:h},p=t?-1:1,m=y=>{let b=0,S=1e9;return s.forEach((M,_)=>{let w=(M[0]-y[0]*p)**2+(M[2]-y[2])**2+((M[1]-y[1])*4)**2;w<S&&(S=w,b=_)}),b};u.ramps=[],u.gaps=[],u.obst=[],u.tunnel=null,u.cannon=null;let x=[[o-26,o+16]];for(let y of i.ft){let b=m(y.at);if(y.t==="gap")u.gaps.push({a:b-y.len/2,b:b+y.len/2}),u.ramps.push({s:b-y.len/2,d:0,w:8+4.6,len:9,h:2,big:!0}),x.push([b-34,b+46]);else if(y.t==="ramp")u.ramps.push({s:b,d:y.d*p,w:2.7,len:6,h:1.5}),x.push([b-14,b+30]);else if(y.t==="cannon"){let S=m(y.to);S<b&&(S+=o),u.cannon={a:b,b:S,h:17},u.gaps.push({a:b+24,b:S-5}),x.push([b-14,S+24])}else y.t==="tunnel"?u.tunnel={a:b-y.len/2,b:b+y.len/2}:(u.obst.push({t:y.t,s:b,r:y.t==="roll"?2.5:2.3,ph:y.ph||0,id:u.obst.length}),x.push([b-9,b+9]))}u.inGap=y=>{let b=Ie(y,o);return u.gaps.some(S=>Ie(b-S.a,o)<S.b-S.a)};let f=y=>x.some(([b,S])=>Ie(y-b,o)<S-b),g=y=>{let b=f(y%o)?50:0;for(let S=-6;S<14;S++)b+=Math.abs(h[(y+S+o)%o]);return b},v=(y,b)=>{let S=y,M=1e9;for(let _=Math.round(y);_<b;_++){let w=g(_%o);w<M&&(M=w,S=_)}return S%o};return u.boxes=[],[.1,.32,.55,.78].forEach(y=>{let b=v(o*y,o*(y+.12));[-6,-2,2,6].forEach(S=>u.boxes.push({s:b,d:S}))}),u.pads=[[.03,-4],[.24,4.5],[.46,-4],[.68,4],[.88,0]].map(([y,b])=>({s:v(o*y,o*(y+.07)),d:b*p})),ju.set(e,u),u}var Ie=(n,t)=>(n%t+t)%t;function xe(n,t,e,i={}){let s=Ie(t,n.L),r=Math.floor(s),a=s-r,o=(r+1)%n.L,l=n.p[r%n.L],c=n.p[o],h=n.tan[r%n.L],d=n.tan[o],u=h[0]+(d[0]-h[0])*a,p=h[2]+(d[2]-h[2])*a,m=Math.hypot(u,p)||1;return u/=m,p/=m,i.tx=u,i.tz=p,i.ty=h[1]+(d[1]-h[1])*a,i.x=l[0]+(c[0]-l[0])*a-p*e,i.y=l[1]+(c[1]-l[1])*a,i.z=l[2]+(c[2]-l[2])*a+u*e,i}var em=(n,t)=>n.k[Math.floor(Ie(t,n.L))%n.L],Sr=n=>({s:-5-Math.floor(n/4)*4.2-n%4*.7,d:[-5.4,-1.8,1.8,5.4][n%4]});function im(n,t,e){for(let i of n.ramps){let s=Ie(t-i.s+i.len,n.L);if(s<=i.len&&Math.abs(e-i.d)<i.w)return{r:i,y:i.h*s/i.len}}return null}function wr(n,t,e={}){let i=t/1e3+n.ph;if(n.t==="roll")e.d=Math.sin(i*.95)*7.6,e.y=0,e.a=-e.d/n.r;else{let s=Math.sin(i*1.25)*.95;e.d=Math.sin(s)*11,e.y=11*(1-Math.cos(s))+.2,e.a=s}return e}var nm=27,_e={BOOST:1,SHIELD:2,SPIN:4,DRIFTL:8,DRIFTR:16,FIN:32,OFF:64,ROCKET:128,SLOW:256,TRICK:512},sm=21,Nc={},Fc=(n,t)=>({s:n,d:t,h:0,v:0,st:0,drift:0,hold:0,charge:0,boost:0,spin:0,slow:0,rocket:0,shield:0,safe:0,y:0,vy:0,air:0,trick:0,fall:0,can:null,lock:!1,was:!1,item:null,roll:0,off:!1,boxT:{},padT:0,bumpT:0,fin:!1,stats:{wall:0,off:0,drift:0,boxes:0,turbo:0,hurt:0,trick:0,fall:0}});function Oc(n,t,e,i,s,r=1,a=()=>{},o=1,l=!1){for(let y of["boost","spin","slow","rocket","shield","safe","padT","bumpT"])n[y]>0&&(n[y]=Math.max(0,n[y]-e));let c=em(i,n.s),h=n.rocket>0||n.fin;if(n.spin>0&&(t=0),h&&(t=0,o=1,l=!1),n.fall>0){if(n.fall-=e,n.vy-=sm*1.4*e,n.y+=n.vy*e,n.v*=1-e,n.s+=n.v*e,n.fall<=0){let y=i.gaps.find(b=>Ie(n.s-b.a+25,i.L)<b.b-b.a+50)||{b:n.s};n.s+=Ie(y.b+5-n.s+i.L/2,i.L)-i.L/2,n.d=0,n.h=0,n.v=9,n.y=4,n.vy=0,n.air=.01,n.fall=0,n.safe=2,a("back")}return}let d=i.cannon;if(d&&!n.can&&n.v>2&&n.y<3&&Ie(n.s-d.a,i.L)<3&&(n.can={s:n.s,d:n.d,y:n.y},n.drift=0,n.spin=0,a("cannon")),n.can){let y=d.b-d.a,b=Math.min(1,(n.s-n.can.s)/y),S=M=>1-Math.exp(-e*M);n.v+=(56-n.v)*S(3),n.s+=n.v*e,n.d+=(0-n.d)*S(2.5)+t*e*5,n.d=Math.max(-6,Math.min(6,n.d)),n.h+=(t*.25-n.h)*S(6),n.y=Math.sin(Math.PI*Math.pow(b,.85))*d.h,n.air=1,n.was=l,b>=1&&(n.can=null,n.y=0,n.vy=0,n.air=0,rs(n,1.1),a("land"));return}let u=l&&!n.was;if(n.was=l,n.y>.5&&n.air&&u&&!n.trick&&!n.spin&&(n.trick=1,n.lock=!0,n.stats.trick++,a("trick")),l||(n.lock=!1),(n.lock||n.air)&&(l=!1),o<0&&n.v>.5&&(l=!0),n.st+=(t-n.st)*Math.min(1,e*15),!n.drift&&l&&o>0&&Math.abs(t)>.15&&n.v>11&&!n.spin&&!n.off&&!n.air&&(n.drift=Math.sign(t),n.charge=0,a("drift")),n.drift){let y=n.charge;n.charge+=e*(.7+.45*Math.abs(t)),n.stats.drift+=e,y<.6&&n.charge>=.6&&a("spark1"),y<1.5&&n.charge>=1.5&&a("spark2"),(!l||o<=0||n.spin||n.air||n.v<9)&&(n.charge>.6&&o>0&&!n.spin&&(rs(n,n.charge>1.5?1.35:.75),a("mini")),n.drift=0,n.charge=0,o>0&&(n.lock=l)),o>0&&(l=!1)}l&&o>0&&Math.abs(t)>.15&&!n.drift&&(l=n.v>13),n.off=!n.air&&Math.abs(n.d)>8+.4;let p=nm*r;n.rocket>0?p*=1.6:n.boost>0?p*=1.36:(n.off&&(p*=.62),n.drift&&(p*=.97)),n.slow>0&&!n.rocket&&(p*=.62),n.fin&&(p=nm*.62);let m=n.boost>0||n.rocket>0;!m&&!n.fin&&(p*=Math.max(0,o)),n.spin>0?n.v+=(Math.min(3,Math.max(0,n.v))-n.v)*Math.min(1,e*4):l&&!n.rocket?(n.boost=0,n.v=n.v>0?Math.max(0,n.v-40*e):Math.min(0,n.v+40*e)):o<0?n.v=Math.max(-9*Math.min(1,-o*1.2),n.v-15*e):n.v<0?n.v=Math.min(0,n.v+(o>0?34:14)*e):n.v<p?n.v=Math.min(p,n.v+(m?46:17)*e):n.v=Math.max(p,n.v-(n.air?1:o>.05||m?20:11)*e),n.off&&(n.stats.off+=e);let x=n.v*Math.cos(n.h)/Math.max(.35,1-n.d*c)*e;if(h)n.h+=(-n.d*.05-n.h)*Math.min(1,e*5);else{let y=Math.max(-.7,Math.min(1,n.v/12)),b=Math.min(1,Math.abs(n.v)/9),S=n.drift?n.drift*(.7+.6*Math.max(-1,Math.min(1,n.st*n.drift))):n.st*1.45;n.h+=S*y*e*(n.air?.45:1)-c*x*.5,n.h-=n.h*e*b*(n.drift?.15:2.8-2.4*Math.min(1,Math.abs(t)*2.5))}if(n.h=Math.max(-.95,Math.min(.95,n.h)),n.d+=n.v*Math.sin(n.h)*e,Math.abs(n.d)>11.8){let y=Math.sign(n.d);n.d=y*11.8,n.h*y>0&&(!n.bumpT&&n.h*y>.12&&(n.v*=.72,n.stats.wall++,n.bumpT=.6,a("wall")),n.h=-y*.1)}let f=n.s;n.s=Math.max(-32,n.s+x);let g=im(i,n.s,n.d);if(n.air){n.vy-=sm*e,n.y+=n.vy*e;let y=g?g.y:0;if(n.y<=y&&n.vy<0){if(!g&&i.inGap(n.s)){rm(n,a);return}n.y=y,n.vy=0,n.air=0,n.trick?(rs(n,1),n.trick=0,a("perfect")):a("land")}}else if(g)n.y=g.y,n.on=g.r;else if(n.on){let y=n.on;n.on=null,x>0&&n.v>(y.big?7:9)&&n.y>y.h*.45?(n.air=1,n.vy=y.big?9.6:3.4+n.v*.17,y.big&&(n.v=Math.max(n.v,25)),n.drift=0,n.charge=0,a("jump")):(n.air=1,n.vy=0)}else if(i.inGap(n.s)){rm(n,a);return}for(let y of i.obst){let b=Ie(n.s-y.s+6,i.L)-6;if(Math.abs(b)<y.r+1.1&&(wr(y,s,Nc),Math.abs(n.d-Nc.d)<y.r+.7&&n.y<Nc.y+y.r*2&&Nc.y<n.y+2)){let S=Is(n);S&&a(S==="ok"?"smash":"saved")}}if(n.fin||n.y>1.6)return;let v=(y,b)=>Ie(y-f+b,i.L)<x+2*b;if(!n.padT){for(let y of i.pads)if(Math.abs(n.d-y.d)<2.7&&v(y.s,1.8)){rs(n,.95),n.padT=1,n.stats.turbo++,a("pad");break}}i.boxes.forEach((y,b)=>{Math.abs(n.d-y.d)<1.75&&v(y.s,1.3)&&!(n.boxT[b]>s)&&(n.boxT[b]=s+3500,n.stats.boxes++,a("box"),!n.item&&!n.roll&&(n.roll=s+1100))})}function rm(n,t){n.fall=1.25,n.vy=Math.min(0,n.vy),n.air=1,n.drift=0,n.boost=0,n.rocket=0,n.trick=0,n.stats.fall++,t("fall")}var rs=(n,t)=>{n.boost=Math.max(n.boost,t)},qa=n=>(n.boost>0?_e.BOOST:0)|(n.shield>0?_e.SHIELD:0)|(n.spin>0?_e.SPIN:0)|(n.drift<0?_e.DRIFTL:n.drift>0?_e.DRIFTR:0)|(n.fin?_e.FIN:0)|(n.off?_e.OFF:0)|(n.rocket>0?_e.ROCKET:0)|(n.slow>0?_e.SLOW:0)|(n.trick?_e.TRICK:0);function Is(n){return n.rocket>0||n.safe>0||n.fin||n.can||n.fall>0?null:n.shield>0?(n.shield=0,n.safe=.8,"shield"):(n.spin=1.15,n.safe=2.6,n.boost=0,n.drift=0,n.charge=0,n.stats.hurt++,"ok")}var Bc=(n,t)=>t?.985:1+Math.min(.09,Math.max(0,n-8)/900);var am=new L,om=new Ei,lm=new qi(0,0,0,"YXZ"),Qu=new L(1,1,1),td=new ae,zc=new ae,kc=new ae().makeScale(0,0,0),Qt=(n,t,e=0)=>{n=n.index?n.toNonIndexed():n;let i=n.attributes.position.count,s=new Float32Array(i*3),r=new Ut(t),a=new Float32Array(i).fill(e);for(let o=0;o<i;o++)r.toArray(s,o*3);return n.setAttribute("color",new be(s,3)),n.setAttribute("tint",new be(a,1)),n.deleteAttribute("uv"),n},cm=(n,t,e,i,s,r,a,o=2)=>new Dc(n,t,e,o,i).translate(s,r,a),hm=(n,t,e,i,s,r=1,a=1,o=0)=>{let l=n.attributes.position;for(let c=0;c<l.count;c++){let h=Math.max(0,Math.min(1,(l.getZ(c)-t)/(e-t)));l.setX(c,l.getX(c)*(i+(s-i)*h)),l.setY(c,o+(l.getY(c)-o)*(r+(a-r)*h))}return n.computeVertexNormals(),n},i1=(n,t,e,i=8)=>{let s=new L().subVectors(t,n),r=new De(e,e,s.length(),i);return r.applyQuaternion(new Ei().setFromUnitVectors(new L(0,1,0),s.clone().normalize())),r.translate((n.x+t.x)/2,(n.y+t.y)/2,(n.z+t.z)/2)},um=(n,t,e)=>new L(n,t,e),Er="#25242d",id="#d5dbe2",Ps="#fff4dc",fm="#ffc93c";function nd(n,t,e){if(e>1)return de([Qt(new De(n,n,t,12).rotateZ(Math.PI/2),Er),Qt(new De(n*.55,n*.55,t*1.03,8).rotateZ(Math.PI/2),id)]);let i=t/2,s=e?14:26,r=[[.55,-i],[.86,-i],[.97,-i*.72],[1,-i*.3],[1,i*.3],[.97,i*.72],[.86,i],[.55,i]].map(([o,l])=>new st(o*n,l)),a=[Qt(new ws(r,s).rotateZ(Math.PI/2),Er),Qt(new De(n*.56,n*.56,t*.82,s).rotateZ(Math.PI/2),id),Qt(new De(n*.2,n*.2,t*1.06,8).rotateZ(Math.PI/2),fm)];for(let o=0;o<5;o++)a.push(Qt(new ri(t*.94,n*.5,n*.13).translate(0,n*.32,0).rotateX(o/5*6.283),"#8d949e"));return de(a)}var pm=[[-1.03,.43,-1.2,.43,.44],[1.03,.43,-1.2,.43,.44],[-1.12,.54,1.12,.54,.62],[1.12,.54,1.12,.54,.62]];function mm(n){let t=n?1:3,e=[],i=n>1?(s,r,a,o,l,c,h)=>Math.min(s,r,a)<.33?new ri(s,r,a).translate(l,c,h):cm(s,r,a,o,l,c,h,1):cm;e.push(Qt(i(1.75,.16,3.5,.07,0,.3,0,t),Er)),e.push(Qt(hm(i(1.28,.5,1.75,.2,0,.58,-1.12,t),-2,-.25,.62,1.05,.62,1.12,.34),"#fff",1)),e.push(Qt(hm(i(.36,.06,1.7,.03,0,.86,-1.1,t),-2,-.25,.7,1.1,1,1).rotateX(.115).translate(0,-.075,0),Ps)),e.push(Qt(i(2,.2,.3,.1,0,.34,-2.02,t),Ps),Qt(i(1.2,.12,.34,.06,0,.5,-2.02,t),"#fff",1));for(let s of[-1,1])e.push(Qt(i(.5,.42,1.35,.19,s*.86,.5,0,t),"#fff",1),Qt(i(.1,.1,1.05,.05,s*1.1,.58,0,t),Ps)),e.push(Qt(new De(.15,.19,.95,n?8:14).rotateX(1.25).translate(s*.36,.82,1.72),id),Qt(new De(.11,.11,.04,8).rotateX(1.25).translate(s*.36,.975,2.17),"#3a3036")),e.push(Qt(new _i(.13,n?6:12,n?5:8).translate(s*.4,.66,-1.83),fm)),e.push(Qt(i(.09,.55,.3,.04,s*.55,1.12,1.55,t),Er)),e.push(Qt(i1(um(s*.42,1.36,.32),um(s*.3,1.12,-.34),.1,n?6:10),"#fff",1),Qt(new _i(.15,n?6:12,n?5:8).translate(s*.27,1.12,-.38),Ps));return e.push(Qt(i(1.1,.95,.3,.14,0,.98,.92,t).rotateX(-.1),Er),Qt(i(.9,.5,.75,.14,0,.66,1.38,t),"#4b4a57")),e.push(Qt(i(1.95,.1,.48,.05,0,1.42,1.62,t),"#fff",1),Qt(i(.09,.32,.56,.04,-.98,1.45,1.62,t),Ps),Qt(i(.09,.32,.56,.04,.98,1.45,1.62,t),Ps)),e.push(Qt(new Ji(.27,.05,n?5:8,n?10:20).rotateX(-.45).translate(0,1.08,-.44),Er)),e.push(Qt(new zn(.36,.42,n?4-n:6,n?8:16).translate(0,1.18,.4),"#fff",1),Qt(new De(.24,.28,.14,12).translate(0,1.66,.38),Ps)),e}var dm=n=>de([...mm(n),...pm.map(([t,e,i,s,r])=>nd(s,r,n).translate(t,e,i))]),n1,gm=()=>n1||={fleet:dm(1),far:dm(2),hero:de(mm(!1)),wf:nd(.43,.44),wr:nd(.54,.62),flame:de([-1,1].flatMap(n=>[Qt(new Zi(.24,1.5,8).rotateX(Math.PI/2).translate(n*.36,1,2.9),"#ff8a1e"),Qt(new Zi(.13,1,8).rotateX(Math.PI/2).translate(n*.36,1,2.68),"#fff2b0")])),bub:new _i(2.5,20,14).translate(0,1.4,0),sh:new je(4.6,5.8).rotateX(-Math.PI/2)},Hc;function s1(){if(Hc)return Hc;let n=document.createElement("canvas");n.width=n.height=256;let t=n.getContext("2d"),e=t.createLinearGradient(0,0,0,256);return e.addColorStop(0,"#ffffff"),e.addColorStop(.45,"#d2d2d8"),e.addColorStop(.62,"#8f8c9c"),e.addColorStop(1,"#4e4a60"),t.fillStyle=e,t.fillRect(0,0,256,256),e=t.createRadialGradient(92,66,2,92,66,70),e.addColorStop(0,"rgba(255,255,255,1)"),e.addColorStop(.28,"rgba(255,255,255,.75)"),e.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=e,t.fillRect(0,0,256,256),e=t.createRadialGradient(128,128,96,128,128,128),e.addColorStop(0,"rgba(255,220,190,0)"),e.addColorStop(1,"rgba(255,220,190,.5)"),t.fillStyle=e,t.fillRect(0,0,256,256),Hc=new Ui(n),Hc}function Wc(n={},t=null){let e=new Ri({matcap:s1(),vertexColors:!0,...n});return e.onBeforeCompile=i=>{i.uniforms.uT={value:t||new Ut("#fff")},i.vertexShader=i.vertexShader.replace("#include <common>",`#include <common>
attribute float tint;
uniform vec3 uT;`).replace("#include <color_vertex>",`vColor = vec4(1.0);
#ifdef USE_INSTANCING_COLOR
 vec3 tc = instanceColor.rgb;
#else
 vec3 tc = uT;
#endif
 vColor.rgb = color * mix(vec3(1.0), tc, tint);`),i.fragmentShader=i.fragmentShader.replace("vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;","vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb * 1.35 + smoothstep(.9, 1.0, matcapColor.g) * .5;")},e.customProgramCacheKey=()=>"kart"+(n.transparent?"t":""),e}var ed,xm=()=>{if(ed)return ed;let n=document.createElement("canvas");n.width=n.height=128;let t=n.getContext("2d"),e=t.createRadialGradient(64,64,14,64,64,62);return e.addColorStop(0,"rgba(0,0,0,.62)"),e.addColorStop(.6,"rgba(0,0,0,.34)"),e.addColorStop(1,"rgba(0,0,0,0)"),t.fillStyle=e,t.fillRect(0,0,128,128),ed=new Ui(n)},as=192,os=264;function Tr(n,t,e,i,s){n.clearRect(t,e,as,os),n.save(),n.translate(t,e),n.scale(.75,.75),n.save(),n.beginPath(),n.arc(128,224,118,0,7),n.fillStyle="#fff",n.fill(),n.beginPath(),n.arc(128,224,112,0,7),n.fillStyle=i,n.fill(),n.beginPath(),n.arc(128,224,101,0,7),n.clip(),s&&n.drawImage(s,27,123,202,202),n.restore(),n.save(),n.translate(128,122),n.rotate(-.12),n.beginPath(),n.moveTo(0,-104),n.lineTo(54,8),n.quadraticCurveTo(0,28,-54,8),n.closePath(),n.fillStyle=i,n.fill(),n.save(),n.clip(),n.strokeStyle="rgba(255,244,220,.95)",n.lineWidth=13;for(let r=-1;r<4;r++)n.beginPath(),n.moveTo(-60,-60+r*34),n.lineTo(60,-92+r*34),n.stroke();n.restore(),n.strokeStyle="#fff",n.lineWidth=5,n.lineJoin="round",n.stroke(),n.restore(),n.beginPath(),n.arc(114,21,18,0,7),n.fillStyle="#fff4dc",n.fill(),n.restore()}var Xc=(n,t)=>Us(Cn(n,t)).catch(()=>Us(Xn(Wn(n.av||0)))),r1=`attribute vec3 iPos; attribute vec4 iInfo; varying vec2 vUv; uniform vec2 uGrid; uniform float uSize;
void main(){ float c = mod(iInfo.x, uGrid.x), r = floor(iInfo.x / uGrid.x); vUv = vec2((c + uv.x) / uGrid.x, 1.0 - (r + 1.0 - uv.y) / uGrid.y);
 vec4 mv = viewMatrix * vec4(iPos, 1.0); vec2 q = position.xy * vec2(1.85 / iInfo.z, 2.55 * iInfo.z) * uSize * iInfo.w; float s = sin(iInfo.y), k = cos(iInfo.y); mv.xy += vec2(q.x * k - q.y * s, q.x * s + q.y * k); gl_Position = projectionMatrix * mv; }`,a1=`uniform sampler2D map; uniform float uA; varying vec2 vUv; void main(){ vec4 c = texture2D(map, vUv); if (c.a < .4) discard; gl_FragColor = vec4(c.rgb, uA); #include <colorspace_fragment>
}`.replace("uA); #include",`uA);
#include`),Gc=class{constructor(t,e,{code:i,big:s,opacity:r=1}){let a=this.n=Math.max(1,e.length),o=gm(),l=r<1,c=s?o.fleet:o.far;this.i=new Map(e.map((y,b)=>[y.id,b])),this.m=[];let h=(y,b,S=0)=>{let M=new $i(y,b,a);M.frustumCulled=!1,M.renderOrder=S,M.instanceMatrix.setUsage(za);for(let _=0;_<a;_++)M.setMatrixAt(_,kc);return t.add(M),this.m.push(M),M};this.sh=h(o.sh,new Ce({map:xm(),transparent:!0,depthWrite:!1,opacity:l?.5:1}),1),l&&(this.pre=h(c,new Ce({colorWrite:!1,transparent:!0}),2)),this.body=h(c,Wc(l?{transparent:!0,opacity:r,depthWrite:!1}:{}),3),this.pre&&(this.pre.instanceMatrix=this.body.instanceMatrix);let d=new Ut;e.forEach((y,b)=>this.body.setColorAt(b,d.set(ci(y)))),this.fl=h(o.flame,new Ce({vertexColors:!0,transparent:l,opacity:l?.7:1}),4),this.bub=h(o.bub,new Ce({color:"#8fe0ff",transparent:!0,opacity:l?.16:.3,depthWrite:!1}),6);let u=Math.min(a,8),p=Math.ceil(a/u),m=document.createElement("canvas");m.width=u*as,m.height=p*os;let x=m.getContext("2d"),f=this.tex=new Ui(m);f.colorSpace=He,f.anisotropy=2,e.forEach((y,b)=>{let S=M=>{Tr(x,b%u*as,Math.floor(b/u)*os,ci(y),M),clearTimeout(this.up),this.up=setTimeout(()=>{f.needsUpdate=!0},60)};S(),Xc(y,i).then(S).catch(()=>{})});let g=new je(1,1),v=new Aa;v.index=g.index,v.setAttribute("position",g.attributes.position),v.setAttribute("uv",g.attributes.uv),v.instanceCount=a,this.hp=new On(new Float32Array(a*3),3).setUsage(za),this.hi=new On(new Float32Array(a*4),4).setUsage(za),v.setAttribute("iPos",this.hp),v.setAttribute("iInfo",this.hi),this.head=new Ft(v,new vi({vertexShader:r1,fragmentShader:a1,transparent:l,uniforms:{map:{value:f},uGrid:{value:new st(u,p)},uSize:{value:1},uA:{value:l?Math.min(1,r+.22):1}}})),this.head.frustumCulled=!1,this.head.renderOrder=5,t.add(this.head)}set(t,e,i,s){let r=this.i.get(t);if(r==null)return;if(e.hide){for(let l of this.m)l!==this.pre&&l.setMatrixAt(r,kc);this.hi.setXYZW(r,r,0,1,0);return}td.compose(am.set(i.x,i.y+e.lift,i.z),om.setFromEuler(lm.set(e.pitch,e.ry,e.roll)),Qu.set(1,1,1)),this.body.setMatrixAt(r,td);let o=e.hy<-.2?0:Math.max(.45,1-e.hy*.05);zc.compose(am.set(i.x,e.gy+.12,i.z),om.setFromEuler(lm.set(Math.atan(i.ty),e.ry,0)),Qu.set(o,1,o)),Qu.set(1,1,1),this.sh.setMatrixAt(r,zc),e.hot?this.fl.setMatrixAt(r,zc.copy(td).multiply(new ae().makeScale(e.rk?1.5:1,1,1+(e.rk?.35:.05)+Math.random()*.16))):this.fl.setMatrixAt(r,kc),e.sh?this.bub.setMatrixAt(r,zc.makeScale(1,1,1).setPosition(i.x,i.y,i.z)):this.bub.setMatrixAt(r,kc),this.hp.setXYZ(r,i.x+e.bx*.3,i.y+2.62+e.lift,i.z+e.bz*.3),this.hi.setXYZW(r,r,e.hr,e.sq,1)}flush(){for(let t of this.m)t!==this.pre&&(t.instanceMatrix.needsUpdate=!0);this.hp.needsUpdate=this.hi.needsUpdate=!0}},Vc=class{constructor(t,e,i){let s=gm(),r=ci(e),a=Wc({},new Ut(r));this.g=new We,this.b=new We,this.b.rotation.order="YXZ",this.g.add(this.b),this.b.add(new Ft(s.hero,a)),this.w=pm.map(([h,d,u],p)=>{let m=new We,x=new Ft(p<2?s.wf:s.wr,a);return m.position.set(h,d,u),m.add(x),this.b.add(m),{s:m,m:x}}),this.sh=new Ft(s.sh,new Ce({map:xm(),transparent:!0,depthWrite:!1})),this.sh.rotation.order="YXZ",this.sh.position.y=.11,this.sh.renderOrder=1,this.g.add(this.sh),this.fl=new Ft(s.flame,new Ce({vertexColors:!0})),this.b.add(this.fl),this.bub=new Ft(s.bub,new Ce({color:"#8fe0ff",transparent:!0,opacity:.3,depthWrite:!1})),this.bub.renderOrder=6,this.g.add(this.bub);let o=document.createElement("canvas");o.width=as,o.height=os;let l=o.getContext("2d"),c=new Ui(o);c.colorSpace=He,Tr(l,0,0,r),Xc(e,i).then(h=>{Tr(l,0,0,r,h),c.needsUpdate=!0}).catch(()=>{}),this.head=new Fn(new pn({map:c,alphaTest:.4})),this.g.add(this.head),t.add(this.g),this.spin=0}set(t,e,i,s,r){this.g.visible=!t.hide,this.g.position.set(e.x,e.y,e.z),this.b.position.y=t.lift,this.b.rotation.set(t.pitch,t.ry,t.roll),this.sh.rotation.set(Math.atan(e.ty),t.ry,0),this.sh.position.y=.12-t.hy,this.sh.visible=t.hy>-.2,this.sh.scale.setScalar(Math.max(.45,1-t.hy*.05)),this.spin=(this.spin+s*i*1.4)%6.283,this.w.forEach(({s:a,m:o},l)=>{o.rotation.x=-this.spin,l<2&&(a.rotation.y=-(r||0)*.5)}),this.fl.visible=t.hot,t.hot&&this.fl.scale.set(t.rk?1.5:1,1,1+(t.rk?.35:.05)+Math.random()*.16),this.bub.visible=t.sh,this.head.scale.set(1.6/t.sq,2.2*t.sq,1),this.head.material.rotation=t.hr,this.head.position.set(t.bx*.3,2.5+t.lift,t.bz*.3)}};function _m(n,t,e,i,s){let r=t.fl|0,a=r&_e.DRIFTL?-1:r&_e.DRIFTR?1:0,o=h=>1-Math.exp(-i*h);n.yaw+=((t.h||0)+a*.19-n.yaw)*o(9),n.rl+=((a?-a*.05:-(t.st||0)*.05)-n.rl)*o(9),r&_e.SPIN?n.spin+=i*13:n.spin&&(n.spin=n.spin%6.283+i*13,n.spin>=6.283&&(n.spin=0)),n.ry=Math.atan2(-e.tx,-e.tz)-n.yaw-n.spin;let l=t.y||0,c=i>0?(l-(n.py??l))/i:0;return n.py=l,n.tilt=(n.tilt||0)+(Math.max(-.5,Math.min(.5,c*.035))-(n.tilt||0))*o(8),r&_e.TRICK?n.flip=Math.min(1,(n.flip||0)+i*1.9):n.flip=0,n.pitch=Math.atan(e.ty)+n.tilt,n.roll=n.rl+(r&_e.OFF?Math.sin(s*38+n.bob)*.04:0),n.flip&&(n.roll+=n.flip*6.283),n.lift=(n.flip?Math.sin(n.flip*Math.PI)*.9:0)+Math.abs(Math.sin(s*15+n.bob))*.035+(r&_e.SPIN?Math.abs(Math.sin(n.spin))*.5:0),n.sq=1+Math.sin(s*9+n.bob)*.03,n.hr=-n.yaw*.22+(r&_e.SPIN?Math.sin(n.spin*2)*.5:0),n.hot=!!(r&(_e.BOOST|_e.ROCKET)),n.rk=!!(r&_e.ROCKET),n.sh=!!(r&_e.SHIELD),n.bx=-e.tx*1.25,n.bz=-e.tz*1.25,n.dr=a,n}var o1={city:{sky:["#0b1a3a","#28397a","#e07a5a"],fog:"#43467a",fogD:[100,350],ground:"#1d434a",road:"#3a3d52",side:"#24564a",curb:["#e4412f","#fff4dc"],wall:"#f2c14e",wall2:"#e4412f",skirt:"#4b4f6b",sun:["#ffe2b8",2],amb:["#a4b4ff","#4a6a60",2.1],stars:!0},snow:{sky:["#3f9fd0","#9fdcf0","#fff1dc"],fog:"#d9eef2",fogD:[110,380],ground:"#eef6f7",road:"#7a6a72",side:"#fbf4ea",curb:["#c8324a","#ffffff"],wall:"#8a4a24",wall2:"#f1cf94",skirt:"#a9693d",sun:["#fff6e0",2.4],amb:["#d8f2ff","#e8dccb",1.8]},harbor:{sky:["#4a2a6e","#e8596a","#ffc46b"],fog:"#f08a6a",fogD:[120,420],ground:"#1f6f86",road:"#5b4a5e",side:"#d9a066",curb:["#fff4dc","#1f7f8e"],wall:"#fff4dc",wall2:"#e4412f",skirt:"#7a4a3a",sun:["#ffd09a",2.3],amb:["#ffc0b0","#4a5a80",1.7]}},ls=n=>new Ut(n),bn=(n,t)=>{n=n.index?n.toNonIndexed():n;let e=n.attributes.position.count,i=new Float32Array(e*3),s=ls(t);for(let r=0;r<e;r++)s.toArray(i,r*3);return n.setAttribute("color",new be(i,3)),n.deleteAttribute("uv"),n},$e=(n,t,e,i,s,r,a,o=0)=>{let l=new ri(n,t,e);return o&&l.rotateX(o),l.translate(i,s,r),bn(l,a)},Se=(n,t,e,i,s,r,a,o=10,l)=>{let c=new De(n,t,e,o);return l&&c.rotateZ(Math.PI/2),c.translate(i,s,r),bn(c,a)},Ee=(n,t,e,i,s,r=1)=>{let a=new Kn(n,r);return a.translate(t,e,i),bn(a,s)};var sd=n=>()=>(n=n*16807%2147483647)/2147483647,Je=(n,t,e)=>{let i=document.createElement("canvas");i.width=n,i.height=t,e(i.getContext("2d"),n,t);let s=new Ui(i);return s.colorSpace=He,s};function Ar(n,t,e,i,s,r,a,o,l=0){let c=n.L;o&&(o=c/Math.round(c/o));let h=[],d=[],u=[],p=[],m={};for(let g=0;g<=c;g++){let v=g%c;xe(n,v,0,m);let y=typeof e=="function"?e(m.y,v):m.y+e,b=typeof s=="function"?s(m.y,v):m.y+s;if(h.push(m.x-m.tz*t,y,m.z+m.tx*t,m.x-m.tz*i,b,m.z+m.tx*i),r){let S=ls(r(v));d.push(S.r,S.g,S.b,S.r,S.g,S.b)}if(l?u.push(-l*g/o,l<0?1:0,-l*g/o,l<0?0:1):o&&u.push(0,g/o,1,g/o),g<c&&!n.inGap(g)&&!n.inGap(g+1)){let S=g*2;p.push(S,S+1,S+2,S+1,S+3,S+2)}}let x=new ue;x.setAttribute("position",new Ot(h,3)),r&&x.setAttribute("color",new Ot(d,3)),o&&x.setAttribute("uv",new Ot(u,2)),x.setIndex(p),x.computeVertexNormals();let f=new Ft(x,a);return f.matrixAutoUpdate=!1,f}function l1(n,t){return Je(512,112,e=>{e.font='800 60px "Figtree Variable", sans-serif';let i=Math.min(490,e.measureText(n).width+56);e.fillStyle="rgba(14,42,34,.9)",e.beginPath(),e.roundRect(256-i/2,12,i,86,43),e.fill(),e.fillStyle=t,e.beginPath(),e.arc(256-i/2+28,55,10,0,7),e.fill(),e.fillStyle="#fff4dc",e.textAlign="center",e.textBaseline="middle",e.fillText(n,266,58,i-50)})}var qc=class n{constructor(t,e,{code:i="",big:s=!1,dpr:r=2}={}){this.T=e,this.code=i,this.big=s,this.karts=new Map,this.fc=0,this.th=o1[e.theme];let a=this.r=new yr({canvas:t,antialias:!0,powerPreference:"high-performance"});this.maxPR=Math.min(devicePixelRatio||1,r),this.pr=this.maxPR,a.setPixelRatio(this.pr),this.scene=new bs,this.cam=new Ke(70,1,.3,900),this.tmp={},this.v=new L,this.look=new L,this.stat=[],this.build(),this.sc(new Ft(de(this.stat),this.vc)).receiveShadow=!0,this.stat=null,this.parts(),this.resize(),a.compile(this.scene,this.cam)}resize(){let t=this.r.domElement,e=t.clientWidth||innerWidth,i=t.clientHeight||innerHeight;e===this.w&&i===this.hh||(this.w=e,this.hh=i,this.r.setSize(e,i,!1),this.cam.aspect=e/i,this.cam.updateProjectionMatrix())}people(t,e){let i=t.find(s=>s.id===e);i&&(this.hero=new Vc(this.scene,i,this.code)),this.fleet=new Gc(this.scene,t.filter(s=>s!==i),{code:this.code,big:this.big,opacity:this.big?1:.38});for(let s of t){let r={p:s,c:ci(s),spin:0,yaw:0,rl:0,bob:Math.random()*9};this.karts.set(s.id,r),this.big&&this.label(r)}this.big&&(this.fleet.body.castShadow=!0,this.gm.castShadow=!0,this.fleet.sh.material.opacity=.45),this.r.compile(this.scene,this.cam)}streaks(t,e){if(!this.sl){let a=new Float32Array(204),o=new ue;o.setAttribute("position",new be(a,3)),this.sl=new la(o,new ur({color:"#ffffff",transparent:!0,opacity:0,fog:!1,depthTest:!1})),this.sl.frustumCulled=!1,this.sl.renderOrder=9,this.sl.q=Array.from({length:34},()=>({a:Math.random()*6.28,r:1.5+Math.random()*1.6,z:Math.random()*14})),this.cam.add(this.sl),this.scene.add(this.cam)}let i=this.sl.material;if(i.opacity+=((t?.55:0)-i.opacity)*Math.min(1,e*8),this.sl.visible=i.opacity>.02,!this.sl.visible)return;let s=this.sl.geometry.attributes.position;this.sl.q.forEach((r,a)=>{r.z-=e*38,r.z<1&&(r.z=14,r.a=Math.random()*6.28);let o=Math.cos(r.a)*r.r,l=Math.sin(r.a)*r.r*1.5;s.setXYZ(a*2,o,l,-r.z),s.setXYZ(a*2+1,o,l,-r.z-1.7)}),s.needsUpdate=!0}near(t){let e=this.T.L;this.cm.visible=Ie(t+110,e)<175||Ie(t-this.ms+110,e)<150}sc(t){return t.matrixAutoUpdate=!1,t.updateMatrix(),this.scene.add(t),t}pace(t){t>.4||(this.ft=(this.ft||16)*.95+t*1e3*.05,!(++this.fc<70||this.lock)&&(this.fc=0,this.try&&(this.ft>this.try*.9&&(this.pr=this.old,this.lock=!0,this.r.setPixelRatio(this.pr)),this.try=0),this.ft>20&&this.pr>1&&!this.lock&&(this.old=this.pr,this.try=this.ft,this.pr=Math.max(1,this.pr*.78),this.r.setPixelRatio(this.pr))))}build(){let t=this.T,e=this.th,i=this.scene,s=sd(77+t.L);i.fog=new ys(e.fog,...e.fogD);let r=new _i(700,24,14),a=r.attributes.position,o=[],[l,c,h]=e.sky.map(ls);for(let D=0;D<a.count;D++){let N=a.getY(D)/700,k=new Ut;N>.34?k.copy(c).lerp(l,Math.min(1,(N-.34)*1.8)):k.copy(h).lerp(c,Math.max(0,(N+.02)/.36)),o.push(k.r,k.g,k.b)}if(r.setAttribute("color",new Ot(o,3)),this.sky=new Ft(r,new Ce({vertexColors:!0,side:Qe,fog:!1,depthWrite:!1})),this.sky.renderOrder=-1,i.add(this.sky),e.stars){let D=[];for(let k=0;k<420;k++){let H=s()*6.28,q=.18+s()*.8,tt=Math.sqrt(1-q*q);D.push(Math.cos(H)*tt*640,q*640,Math.sin(H)*tt*640)}let N=new ue;N.setAttribute("position",new Ot(D,3)),this.stars=new mn(N,new Yi({color:"#fff4dc",size:2.2,sizeAttenuation:!1,fog:!1})),i.add(this.stars)}i.add(new Sa(...e.amb));let d=new Ta(...e.sun);d.position.set(-60,90,40),i.add(d),this.sun=d,this.big&&(this.r.shadowMap.enabled=!0,this.r.shadowMap.type=Bl,d.castShadow=!0,d.shadow.mapSize.set(2048,2048),Object.assign(d.shadow.camera,{left:-48,right:48,top:48,bottom:-48,near:10,far:260}),d.shadow.bias=-.0012,i.add(d.target));let u=new Ft(new Ms(700,40).rotateX(-Math.PI/2),new pi({map:this.floor(s)}));u.position.y=t.theme==="harbor"?-2.2:-.05,i.add(u);let p=u.position.y,m=new pi({vertexColors:!0,side:Oe});this.vc=m;let x=Je(512,512,D=>{D.fillStyle=e.road,D.fillRect(0,0,512,512);for(let N=0;N<5200;N++){D.fillStyle=`rgba(${s()>.5?"255,255,255":"0,0,0"},${s()*.075})`;let k=1+s()*3;D.fillRect(s()*512,s()*512,k,k)}for(let[N,k]of[[150,44],[362,44]]){let H=D.createLinearGradient(N-k,0,N+k,0);H.addColorStop(0,"rgba(0,0,0,0)"),H.addColorStop(.5,"rgba(0,0,0,.2)"),H.addColorStop(1,"rgba(0,0,0,0)"),D.fillStyle=H,D.fillRect(N-k,0,k*2,512)}D.fillStyle="rgba(255,244,220,.92)",D.beginPath(),D.roundRect(249,20,14,210,7),D.fill(),D.fillRect(12,0,9,512),D.fillRect(491,0,9,512)});x.wrapT=Xi,x.anisotropy=8,this.sc(Ar(t,-8,0,8,0,null,new pi({map:x,side:Oe}),14)).receiveShadow=!0;let f=D=>e.curb[Math.floor(D/3)%2],g=D=>ls(e.side).offsetHSL(0,0,Math.floor(D/8)%2?.025:0),v=D=>Math.floor(D/6)%4?e.wall:e.wall2,y=11.8+1.1,b=Je(1024,64,D=>{[["UVALIMPIADAS","#e4412f","#fff4dc"],["\xA1FELIZ 2027!","#fff4dc","#a92619"],["12 UVAS, 12 VUELTAS","#1f6b43","#d8f07a"],["CAVA & TURR\xD3N","#f2b632","#4a2408"]].forEach(([k,H,q],tt)=>{D.fillStyle=H,D.fillRect(tt*256,0,256,64),D.fillStyle=q,D.fillRect(tt*256,0,256,5),D.fillRect(tt*256,59,256,5),D.font='30px "Bowlby One", sans-serif',D.textAlign="center",D.textBaseline="middle",D.fillText(k,tt*256+128,34,226)})});b.wrapS=b.wrapT=Xi,b.anisotropy=8;let S=new pi({map:b,side:Oe});for(let D of[-1,1]){let N=(k,H,q,tt,bt)=>this.stat.push((D>0?Ar(t,k,H,q,tt,bt,m):Ar(t,-q,tt,-k,H,bt,m)).geometry.toNonIndexed());N(8-.05,.02,8+.3,.14,f),N(8+.3,.14,8+1.05,.02,f),N(8+1.05,.02,y,.02,g),D<0&&i.add(Ar(t,-y,1.05,-y,-.02,null,S,34,-1),Ar(t,y,-.02,y,1.05,null,S,34,1)),N(y,1.05,y+.35,1.05,()=>e.wall2),N(y+.35,1.05,y+.35,k=>k>4?k-1.3:p-.5,()=>e.skirt)}this.stat.push(Ar(t,y+.35,D=>D>4?D-1.3:p,-y-.35,D=>D>4?D-1.3:p,()=>e.skirt,m).geometry.toNonIndexed());let M=(D,N)=>{let k=1e9;for(let H=0;H<t.L;H+=3){let q=t.p[H];k=Math.min(k,(q[0]-D)**2+(q[2]-N)**2)}return Math.sqrt(k)},_=[];for(let D=0;D<t.L;D+=16)if(t.p[D][1]>4&&!t.inGap(D))for(let N of[-1,1]){let k=xe(t,D,N*(y-.5)),H=!0;for(let q=0;q<t.L;q+=2)Math.abs(t.p[q][1]-k.y)>4&&Math.hypot(t.p[q][0]-k.x,t.p[q][2]-k.z)<y+2&&(H=!1);H&&_.push(Se(.9,1.2,k.y-p,k.x,(k.y+p)/2-.6,k.z,e.skirt,8))}this.stat.push(..._);let w=Je(256,64,D=>{for(let N=0;N<16;N++)for(let k=0;k<4;k++)D.fillStyle=(N+k)%2?"#1b1512":"#fff4dc",D.fillRect(N*16,k*16,16,16)}),C=(D,N,k,H=0)=>(xe(t,N,k,this.tmp),D.position.set(this.tmp.x,this.tmp.y+H,this.tmp.z),D.rotation.y=Math.atan2(-this.tmp.tx,-this.tmp.tz),D);i.add(C(new Ft(new je(16,3.4).rotateX(-Math.PI/2),new pi({map:w})),0,0,.05));let A=(D,N,k,H)=>{let q=new We,tt=y+.8;q.add(new Ft(de([Se(.55,.7,11,-tt,5,0,k),Se(.55,.7,11,tt,5,0,k),$e(tt*2+2,3.6,.8,0,11.2,0,k),Ee(1,-tt-1,13.6,0,H),Ee(1,tt+1,13.6,0,H)]),m));let bt=Je(1024,150,Pt=>{Pt.fillStyle=k,Pt.fillRect(0,0,1024,150),Pt.fillStyle=H,Pt.font='104px "Bowlby One", sans-serif',Pt.textAlign="center",Pt.textBaseline="middle",Pt.fillText(N,512,82,980)});for(let Pt of[0,Math.PI]){let Y=new Ft(new je(tt*2,3.5),new Ce({map:bt,fog:!1}));Y.position.set(0,11.2,Pt?-.42:.42),Y.rotation.y=Pt,q.add(Y)}i.add(C(q,D,0))};A(0,"UVALIMPIADAS","#e4412f","#fff4dc");let P=t.L*.5|0,B=D=>t.inGap(D)||t.ramps.some(N=>Ie(D-N.s+18,t.L)<60)||t.obst.some(N=>Ie(D-N.s+16,t.L)<32)||t.tunnel&&Ie(D-t.tunnel.a+8,t.L)<t.tunnel.b-t.tunnel.a+16||t.cannon&&Ie(D-t.cannon.a+24,t.L)<t.cannon.b-t.cannon.a+48;for(;B(P);)P++;this.ms=P,this.hard=B,A(P,"\xA1FELIZ 2027!","#0e2a22","#c4e05a");let U=["#ffd45e","#ff6b5e","#8fe07a","#7fd0ff","#ff9ec0"],z=[];for(let D=30;D<t.L;D+=42){if(Math.abs(D-P)<14||B(D))continue;let N=xe(t,D,-y,{}),k=xe(t,D,y,{}),H=!1;for(let q=0;q<t.L;q+=2)t.p[q][1]-N.y>5&&Math.hypot(t.p[q][0]-(N.x+k.x)/2,t.p[q][2]-(N.z+k.z)/2)<26&&(H=!0);if(!H){for(let q of[N,k])z.push(Se(.16,.22,9.4,q.x,q.y+4.4,q.z,"#4a3a34",6));for(let q=1;q<12;q++){let tt=q/12;z.push(Ee(.27,N.x+(k.x-N.x)*tt,N.y+9-Math.sin(tt*Math.PI)*1.7,N.z+(k.z-N.z)*tt,U[q%5],1))}}}this.sc(new Ft(de(z),new Ce({vertexColors:!0}))),this.crowd(s,y),this.features(y,p,C,s),this.decor(s,M,p),t.theme==="snow"&&this.clouds(s,"#ffffff"),t.theme==="harbor"&&this.clouds(s,"#ffb38a"),this.padTex=Je(128,128,D=>{D.fillStyle="#ff5a2c",D.fillRect(0,0,128,128),D.fillStyle="#ffe27a";for(let N of[0,64])D.beginPath(),D.moveTo(8,N+52),D.lineTo(64,N+8),D.lineTo(120,N+52),D.lineTo(120,N+28+24-24),D.lineTo(64,N-16),D.lineTo(8,N+28),D.fill()}),this.padTex.wrapT=Xi,this.padTex.repeat.set(1,1.5);for(let D of t.pads){let N=C(new Ft(new je(4.6,6).rotateX(-Math.PI/2),new Ce({map:this.padTex})),D.s,D.d,.08);xe(t,D.s,0,this.tmp),N.rotation.order="YXZ",N.rotation.x=Math.atan(this.tmp.ty),i.add(N)}let X=de([$e(1.75,1.6,1.75,0,0,0,"#ffffff"),$e(1.95,.42,1.95,0,.78,0,"#ffffff"),$e(.44,2.06,1.99,0,.02,0,"#fff4dc"),$e(1.99,2.06,.44,0,.02,0,"#fff4dc"),Ee(.36,-.34,1.26,0,"#ffe08a",1),Ee(.36,.34,1.26,0,"#ffe08a",1)]);this.gm=new $i(X,m,t.boxes.length),this.gm.frustumCulled=!1,i.add(this.gm),this.gp=t.boxes.map((D,N)=>(xe(t,D.s,D.d,this.tmp),this.gm.setColorAt(N,ls(["#ff4a36","#ffc22e","#2fb4ff","#7ed83a"][N%4])),{x:this.tmp.x,y:this.tmp.y+1.75,z:this.tmp.z,on:1,z0:1})),this.go=new Fe,this.traps=new Map,this.trapG=de([$e(2,.5,2,0,.25,0,"#8a4a24"),$e(2.02,.16,2.02,0,.56,0,"#fff0d0"),Ee(.24,.5,.62,.3,"#f1cf94",0),Ee(.24,-.4,.62,-.5,"#f1cf94",0),Se(1.7,1.9,.08,0,.05,0,"#b0703a",12)]),this.shots=[]}inst(t,e,i=this.vc){if(!e.length)return;let s=new $i(t,i,e.length),r=new Fe;return e.forEach((a,o)=>{r.position.set(a.x,a.y||0,a.z),r.rotation.y=a.r||0,r.scale.set(a.s||1,a.h||a.s||1,a.s||1),r.updateMatrix(),s.setMatrixAt(o,r.matrix),a.c&&s.setColorAt(o,ls(a.c))}),s.frustumCulled=!1,this.scene.add(s),s}decor(t,e,i){let s=this.T.gaps.map(l=>{let c=xe(this.T,(l.a+l.b)/2,0,{}),h=this.T.cannon&&l.a>this.T.cannon.a;return{m:c,l:(l.b-l.a)/2+(h?34:38),w:h?52:33}}),r=l=>!s.some(({m:c,l:h,w:d})=>{let u=l.x-c.x,p=l.z-c.z;return Math.abs(u*c.tx+p*c.tz)<h&&Math.abs(-u*c.tz+p*c.tx)<d}),a=this.T,o=(l,c,h,d=0)=>{let u=[],p=0;for(;u.length<l&&p++<l*30;){let m=t()*a.L,x=(t()>.5?1:-1)*(c+t()*(h-c)),f=xe(a,m,x,{});r(f)&&e(f.x,f.z)>c-1&&!u.some(g=>Math.hypot(g.x-f.x,g.z-f.z)<d)&&u.push({x:f.x,z:f.z,y:i,r:Math.atan2(-f.tx,-f.tz)})}return u};if(a.theme==="city"){let l=Je(128,256,m=>{m.fillStyle="#fff",m.fillRect(0,0,128,256);for(let x=0;x<6;x++)for(let f=0;f<12;f++)m.fillStyle=t()>.45?"#ffe09a":"#2c3158",m.fillRect(8+x*20,8+f*21,12,13)}),c=o(74,25,80,13).map(m=>({...m,s:9+t()*4,h:14+t()*34,c:["#7a5a8c","#a8576a","#4c6a94","#c08a5a","#5a8a86"][t()*5|0]}));c.forEach(m=>m.y=m.h/2-1);let h=new ri(1,1,1),d=[];for(let m=0;m<24;m++){let x=h.attributes.position.getY(m)<0?.42:1.1;d.push(x*.95,x*.92,x)}h.setAttribute("color",new Ot(d,3)),this.inst(h,c,new pi({map:l,vertexColors:!0,emissive:"#6a5648",emissiveMap:l})),this.inst(de([$e(1.12,.02,1.12,0,.505,0,"#fff4dc"),$e(.5,.06,.4,.1,.53,.1,"#e4412f")]),c),this.inst(de([Se(.3,.4,2.4,0,1.2,0,"#6b4530",6),Ee(2,0,3.8,0,"#2f7a4a"),Ee(1.4,.9,5,.3,"#3f9a55")]),o(46,15,23,6).map(m=>({...m,s:.9+t()*.5})));let u=[Se(.35,.5,3,0,13.6,0,"#7a4a22",6)],p=[[4,11],[6,9],[5,6.6],[3,4.4],[1,2.4]];for(let[m,x]of p)for(let f=0;f<m;f++){let g=f/m*6.28+x,v=m>1?.5+m*.33:0;u.push(Ee(1.55,Math.cos(g)*v,x,Math.sin(g)*v,f%2?"#c4e05a":"#aacb3e"))}this.inst(de(u),o(9,17,24,30).map(m=>({...m,s:1+t()*.5})))}else if(a.theme==="snow"){let l=de([Se(.35,.45,1.6,0,.8,0,"#6b4530",6),Se(0,2.3,3,0,2.8,0,"#2d7d6b",8),Se(0,1.8,2.6,0,4.4,0,"#36927c",8),Se(0,1.2,2.2,0,5.9,0,"#fff",8)]);this.inst(l,o(150,15,80,5).map(u=>({...u,s:.9+t()*1.1})));let c=[$e(9,3,6,0,1.5,0,"#a9693d"),$e(9.1,.7,6.1,0,3.2,0,"#fff6e2")];for(let u=0;u<16;u++){let p=Ee(.5,(t()-.5)*8,.5+t()*2,(t()>.5?1:-1)*3,"#f4d9a4",0);c.push(p)}this.inst(de(c),o(16,22,50,16).map(u=>({...u,r:t()*6,s:1+t()*.9})));let h=[];for(let u=0;u<14;u++){let p=u>8?(u-8)/5*Math.PI:0;h.push(Ee(.62,u>8?1.5-Math.cos(p)*1.5:0,u>8?7.4+Math.sin(p)*1.5:.4+u*.82,0,u%2?"#e4412f":"#fff"))}this.inst(de(h),o(22,14.5,17,16));let d=[];for(let u=0;u<22;u++){let p=u/22*6.28+t()*.2,m=250+t()*80;d.push({x:Math.cos(p)*m,z:Math.sin(p)*m,y:0,s:60+t()*50,h:50+t()*70,r:t()*6})}this.inst(de([Se(0,1,1,0,.5,0,"#a9d3df",6),Se(0,.42,.42,0,.8,0,"#fff",6)]),d)}else{let l=[Se(.25,.42,7,0,3.5,0,"#8a5a3a",6)];for(let m=0;m<7;m++){let x=new Zi(.7,4.6,4);x.scale(1,1,.25),x.rotateX(Math.PI/2+.5),x.translate(0,6.6,1.9),x.rotateY(m/7*6.28),l.push(bn(x,m%2?"#2f8a5a":"#3fa76a"))}let c=o(56,15,22,7).map(m=>({...m,s:.9+t()*.5}));this.inst(de(l),c),this.inst(Se(3.2,4,2,0,.4,0,"#e3b475",10),c.map(m=>({...m,s:1})));let h=de([Se(2.4,2.4,9,0,4.5,0,"#1f5a3c",14),Se(1,2.4,3.4,0,10.7,0,"#1f5a3c",14),Se(.95,1,4.4,0,14.6,0,"#1f5a3c",12),Se(1.1,1.05,2.8,0,16,0,"#f2c14e",12),Se(2.46,2.46,4,0,5,0,"#fff4dc",14),Se(2.5,2.5,.5,0,6.4,0,"#e4412f",14)]);this.inst(h,o(16,19,34,18).map(m=>({...m,s:1+t()*.7})));let d=de([$e(5,5,12,0,2.5,0,"#ffffff"),$e(5.1,.3,12.1,0,5,0,"#dddddd")]);this.inst(d,o(40,24,52,13).flatMap(m=>{let x=1+t()*3|0;return[...Array(x)].map((f,g)=>({...m,y:i+g*5.2,c:["#e4412f","#1f7f8e","#f2b632","#5b3a8c","#e8e0cc"][t()*5|0]}))}));let u=de([$e(4,1.6,11,0,.6,0,"#fff4dc"),$e(4.1,.5,11.1,0,1.3,0,"#e4412f"),$e(2.6,2,3,0,2.4,1.5,"#fff"),Se(.12,.16,11,0,7,-1,"#6b4530",6),(()=>{let m=new ue;return m.setAttribute("position",new Ot([0,12,-1,0,3,-1,0,3,5],3)),m.computeVertexNormals(),bn(m,"#f2c14e")})()]);this.boats=this.inst(u,o(22,55,130,24).map(m=>({...m,s:1+t(),r:t()*6})));let p=new Ft(new Ms(62,40),new Ce({color:"#fff0b0",fog:!1}));p.position.set(-420,70,-460),p.lookAt(0,20,0),this.scene.add(p)}}floor(t){let e=this.T.theme,i=Je(256,256,s=>{if(s.fillStyle=this.th.ground,s.fillRect(0,0,256,256),e==="harbor"){s.lineCap="round";for(let r=0;r<46;r++){let a=t()*256,o=t()*256,l=12+t()*34;s.strokeStyle=`rgba(${t()>.45?"190,240,240":"8,60,80"},${.12+t()*.22})`,s.lineWidth=2+t()*3;for(let[c,h]of[[0,0],[256,0],[-256,0]])s.beginPath(),s.moveTo(a+c,o+h),s.quadraticCurveTo(a+c+l/2,o+h-7,a+c+l,o+h),s.stroke()}}else if(e==="snow")for(let r=0;r<60;r++)s.fillStyle=`rgba(150,190,215,${t()*.16})`,s.beginPath(),s.ellipse(t()*256,t()*256,8+t()*26,5+t()*12,t(),0,7),s.fill();else{s.strokeStyle="rgba(255,255,255,.07)",s.lineWidth=3;for(let r=0;r<8;r++)for(let a=0;a<8;a++)s.fillStyle=`rgba(${t()>.5?"255,255,255":"0,0,0"},${t()*.07})`,s.fillRect(r*32,a*32,32,32),s.strokeRect(r*32,a*32,32,32)}});return i.wrapS=i.wrapT=Xi,i.repeat.set(70,70),i.anisotropy=4,e==="harbor"&&(this.water=i),i}features(t,e,i,s){let r=this.T,a=this.scene,o={},l=Je(256,128,f=>{f.fillStyle="#1b1512",f.fillRect(0,0,256,128),f.fillStyle="#ffc22e";for(let g=-1;g<5;g++)f.beginPath(),f.moveTo(g*64,128),f.lineTo(g*64+64,0),f.lineTo(g*64+96,0),f.lineTo(g*64+32,128),f.fill()}),c=Je(256,256,f=>{f.fillStyle="#e4412f",f.fillRect(0,0,256,256),f.fillStyle="#fff4dc";for(let g of[18,100,182])f.beginPath(),f.moveTo(30,g+56),f.lineTo(128,g),f.lineTo(226,g+56),f.lineTo(226,g+26+56-26),f.lineTo(226,g+56),f.lineTo(196,g+64),f.lineTo(128,g+28),f.lineTo(60,g+64),f.fill()}),h=(f,g)=>{let v=f.big?9:6,y=f.big?t-.2:f.w,b=[],S=[],M=(A,P,B)=>(xe(r,A,P,o),[o.x,o.y+B,o.z]),_=(A,P,B,U,z)=>{b.push(...A,...P,...B,...P,...U,...B),S.push(...z||[0,0,1,0,0,1,1,0,1,1,0,1])};for(let A=0;A<v;A++){let P=A/v,B=(A+1)/v,U=f.s-f.len*(1-P),z=f.s-f.len*(1-B),X=f.d-y,D=f.d+y,N=f.big?3:1;_(M(U,X,f.h*P+.06),M(U,D,f.h*P+.06),M(z,X,f.h*B+.06),M(z,D,f.h*B+.06),[0,P,N,P,0,B,N,P,N,B,0,B]);for(let k of[X,D])_(M(U,k,0),M(z,k,0),M(U,k,f.h*P+.06),M(z,k,f.h*B+.06),Array(12).fill(.02))}_(M(f.s,f.d-y,-.1),M(f.s,f.d+y,-.1),M(f.s,f.d-y,f.h+.06),M(f.s,f.d+y,f.h+.06),Array(12).fill(.02));let w=new ue;w.setAttribute("position",new Ot(b,3)),w.setAttribute("uv",new Ot(S,2)),w.computeVertexNormals(),g.wrapS=Xi;let C=this.sc(new Ft(w,new pi({map:g,side:Oe,emissive:"#ffffff",emissiveMap:g,emissiveIntensity:.35})));C.receiveShadow=!0};for(let f of r.ramps)h(f,c);for(let f of r.gaps)for(let[g,v]of[[Math.floor(f.a),-1],[Math.ceil(f.b)+1,1]]){xe(r,g,0,o);let y=o.y>4?1.7:o.y-e+.4,b=new Ft(new je(t*2+.7,y),new pi({map:l.clone(),side:Oe,emissive:"#7a5a10",emissiveIntensity:.5}));b.material.map.wrapS=Xi,b.material.map.repeat.set(7,1),i(b,g,0,-y/2+.03),a.add(b)}if(r.cannon){let f=new We,g=new pi({color:"#2c8a55",transparent:!0,opacity:.5,side:Oe,depthWrite:!1}),v=M=>new pi({side:Oe,...M}),y=(M,_,w,C,A)=>{let P=new Ft(new De(M,_,w,28,1,!0).rotateX(-Math.PI/2),A);return P.position.z=C,f.add(P),P};y(t,t,15,-6,g),y(6.2,t,8,-17.5,g),y(5.6,6.2,7,-25,v({color:"#f2c14e"})),y(6.6,6.6,1.6,-28.6,v({color:"#d99a24"})),y(t+.15,t+.15,1,1.5,v({color:"#f2c14e"}));let b=Je(1024,256,M=>{M.fillStyle="#fff4dc",M.fillRect(0,0,1024,256),M.fillStyle="#a92619",M.fillRect(0,14,1024,12),M.fillRect(0,230,1024,12),M.font='120px "Bowlby One", sans-serif',M.textAlign="center",M.textBaseline="middle";for(let _ of[256,768])M.fillText("\xA1DESCORCHE!",_,134,480)}),S=new Ft(new De(t+.12,t+.12,6.4,40,1,!0).rotateY(Math.PI/2).rotateZ(Math.PI/2).rotateY(Math.PI/2),v({map:b}));S.position.z=-6,f.add(S),i(f,r.cannon.a+2,0,1.6),f.rotateX(.13),a.add(f),this.bottle=f}if(this.ob=r.obst.map(f=>{let g=new We,v;f.t==="roll"?r.theme==="snow"?v=de([Ee(f.r,0,0,0,"#ffffff",2),...[...Array(12)].map(()=>{let M=new L(s()-.5,s()-.5,s()-.5).setLength(f.r*.93);return Ee(.55,M.x,M.y,M.z,"#c9e3ef",0)})]):v=de([Ee(f.r,0,0,0,"#b9d940",3),Ee(f.r*.32,-.9,1.6,.9,"#ecf7b0",1),Se(.24,.36,1.8,0,f.r+.6,0,"#7a4a22",7),(()=>{let M=new Kn(1,1);return M.scale(1.5,.22,.7),M.rotateZ(.35),M.translate(1.4,f.r+.75,0),bn(M,"#5fae48")})(),...[-1,1].flatMap(M=>[Ee(.55,M*.85,.35,f.r*.86,"#ffffff",1),Ee(.27,M*.85,.3,f.r*1.06,"#1b1512",1)])]):v=de([Ee(f.r,0,0,0,"#e4412f",3),(()=>{let M=new Ji(f.r+.02,.24,6,30).rotateX(Math.PI/2);return bn(M,"#f2c14e")})(),Se(.5,.6,.8,0,f.r+.2,0,"#f2c14e",10)]);let y=new Ft(v,this.vc);y.castShadow=this.big,g.add(y);let b=null;if(f.t==="pend"){b=new Ft(new De(.13,.13,10,6).translate(0,5,0),new Ce({color:"#3a2a24"})),g.add(b);let M=new Ft(de([Se(.6,.8,15.5,-t-1.2,7,0,"#e08a1e",8),Se(.6,.8,15.5,t+1.2,7,0,"#e08a1e",8),$e(t*2+5,1.5,1.5,0,14.6,0,"#f2a93a"),$e(3,1.2,2.2,0,13.6,0,"#4a3a34")]),this.vc);i(M,f.s,0),a.add(M)}let S=new Ft(new Ms(f.r,20).rotateX(-Math.PI/2),new Ce({color:"#000",transparent:!0,opacity:.34,depthWrite:!1}));return g.add(S),a.add(g),xe(r,f.s,0,o),{o:f,g,m:y,sh:S,rope:b,ry:Math.atan2(-o.tx,-o.tz)}}),r.tunnel){this.rings=[];let f=["#ff5a7a","#ffc22e","#5ad0ff","#8fe04a"];for(let g=0,v=r.tunnel.a;v<r.tunnel.b;v+=4.6,g++){let y=new Ft(n.ring||=new Ji(t+.6,.34,6,26,Math.PI),new Ce({color:f[g%4],fog:!1}));i(y,v,0,.2),y.scale.y=.8,a.add(y),this.rings.push({m:y,i:g,c:new Ut(f[g%4])})}}let d=Je(256,128,f=>{f.fillStyle="#e4412f",f.fillRect(0,0,256,128),f.strokeStyle="#fff4dc",f.lineWidth=26,f.lineJoin="miter";for(let g of[40,120,200])f.beginPath(),f.moveTo(g-16,14),f.lineTo(g+26,64),f.lineTo(g-16,114),f.stroke()}),u=[],p=[];for(let f=0;f<r.L;f+=6){let g=r.k[f];if(Math.abs(g)<.026||r.inGap(f)||this.hard(f))continue;let v=xe(r,f,-Math.sign(g)*(t+.9),{});(g>0?p:u).push({x:v.x,y:v.y+2.3,z:v.z,r:Math.atan2(-v.tx,-v.tz)+Math.sign(g)*.35})}let m=f=>{let g=new je(4.4,2.1);if(f){let v=g.attributes.uv;for(let y=0;y<v.count;y++)v.setX(y,1-v.getX(y))}return g},x=new Ce({map:d,side:Oe});this.inst(m(!1),p,x),this.inst(m(!0),u,x)}animate(t,e){this.water&&this.water.offset.set(t*.012,Math.sin(t*.4)*.02);for(let i of this.ob){let s=wr(i.o,e,this.oq||={}),r=xe(this.T,i.o.s,s.d,this.tmp);if(i.g.position.set(r.x,r.y+s.y+i.o.r,r.z),i.sh.position.y=-s.y-i.o.r+.12,i.m.rotation.set(0,i.ry,0),i.rope){let a=i.rope;a.position.y=i.o.r*.9,a.rotation.order="YXZ",a.rotation.set(0,i.ry,s.a),i.m.rotation.order="YXZ",i.m.rotation.z=s.a}else this.T.theme==="snow"?(i.m.rotation.order="YXZ",i.m.rotation.z=s.a):(i.m.position.y=Math.abs(Math.sin(t*4))*.3,i.m.rotation.set(0,i.ry,Math.sin(t*4)*.16))}if(this.rings)for(let i of this.rings){let s=.35+.9*Math.pow(Math.max(0,Math.sin(t*5-i.i*.55)),2);i.m.material.color.copy(i.c).multiplyScalar(s)}}crowd(t,e){let i=this.T,s=de([(()=>{let l=new zn(.42,.75,2,6);return l.translate(0,.8,0),bn(l,"#ffffff")})(),bn(new _i(.36,7,5).translate(0,1.85,0),"#f0b98c"),(()=>{let l=new Zi(.24,.6,7);return l.translate(0,2.42,0),bn(l,"#fff4dc")})()]),r=[];for(let[l,c]of[[-46,44],[this.ms-20,this.ms+20]])for(let h=l;h<c;h+=1.15)for(let d of[-1,1])for(let u=0;u<(this.big?3:2);u++){if(t()<.18)continue;let p=xe(i,h+t()*.5,d*(e+1.4+u*1.35),{});p.y>4||i.inGap(h)||r.push({x:p.x,y:p.y+.1+u*.5,z:p.z,r:Math.atan2(p.tx*0-p.tz*-d,p.tx*-d),s:.92+t()*.2,c:["#e4412f","#f2b632","#3fa7d6","#7fc241","#f277a8","#8f6be0","#20b39a"][t()*7|0]})}let a=new pi({vertexColors:!0});this.cu={value:0},a.onBeforeCompile=l=>{l.uniforms.uTime=this.cu,l.vertexShader=l.vertexShader.replace("#include <common>",`#include <common>
uniform float uTime;`).replace("#include <begin_vertex>",`#include <begin_vertex>
 transformed.y += abs(sin(uTime * 5.5 + instanceMatrix[3].x * 1.7 + instanceMatrix[3].z * 2.3)) * .42;`)},this.cm=this.inst(s,r,a);let o=[];for(let[l,c]of[[-46,44],[this.ms-20,this.ms+20]])for(let h=l;h<c;h+=6)for(let d of[-1,1]){let u=xe(i,h+3,d*(e+2.9),{});if(u.y>4||i.inGap(h+3))continue;let p=$e(4.6,1.1,6.2,0,-.55,0,"#6b4a3a");p.rotateY(Math.atan2(-u.tx,-u.tz)),p.translate(u.x,u.y,u.z),o.push(p)}o.length&&this.stat.push(...o)}clouds(t,e){let i=de([Ee(5,0,0,0,e,2),Ee(3.8,5,-.6,.6,e,2),Ee(3.4,-5,-.8,0,e,2),Ee(2.8,8.5,-1.6,0,e,1),Ee(2.4,-8,-1.6,.4,e,1)]),s=[];for(let r=0;r<16;r++){let a=t()*6.28,o=230+t()*130;s.push({x:Math.cos(a)*o,z:Math.sin(a)*o,y:75+t()*75,r:-a,s:2.2+t()*2.6,h:1.4+t()*1.2})}this.inst(i,s,new Ce({vertexColors:!0,fog:!1}))}parts(){let t=this.N=this.big?900:380;this.pp=new Float32Array(t*3).fill(-999),this.pc=new Float32Array(t*3),this.pv=Array.from({length:t},()=>({l:0})),this.pi=0;let e=new ue;e.setAttribute("position",new be(this.pp,3)),e.setAttribute("color",new be(this.pc,3)),this.pts=new mn(e,new Yi({size:.5,map:Je(32,32,s=>{s.fillStyle="#fff",s.beginPath(),s.arc(16,16,15,0,7),s.fill()}),alphaTest:.4,vertexColors:!0})),this.pts.frustumCulled=!1,this.scene.add(this.pts);let i=new ue;this.fN=this.big?700:260,this.fp=new Float32Array(this.fN*3).fill(-999),this.fc2=new Float32Array(this.fN*3),this.fv=Array.from({length:this.fN},()=>({l:0})),this.fi=0,i.setAttribute("position",new be(this.fp,3)),i.setAttribute("color",new be(this.fc2,3)),this.fire=new mn(i,new Yi({size:this.big?5:4,sizeAttenuation:!1,vertexColors:!0,transparent:!0,fog:!1,depthWrite:!1,blending:Ca})),this.fire.frustumCulled=!1,this.scene.add(this.fire),this.nextFire=1}puff(t,e,i,s,r=6,a=4,o=4,l=.6){let c=ls(s);for(let h=0;h<r;h++){let d=this.pi=(this.pi+1)%this.N,u=this.pv[d];u.l=u.m=l*(.6+Math.random()*.7),u.x=(Math.random()-.5)*a,u.y=Math.random()*o,u.z=(Math.random()-.5)*a,this.pp.set([t,e,i],d*3),this.pc.set([c.r,c.g,c.b],d*3)}}burst(t,e,i){let s=ls(["#ffd45e","#ff6b5e","#8fe07a","#7fd0ff","#ff9ec0"][Math.random()*5|0]);for(let r=0;r<(this.big?64:34);r++){let a=this.fi=(this.fi+1)%this.fN,o=this.fv[a],l=Math.random()*6.28,c=Math.acos(2*Math.random()-1),h=26+Math.random()*8;o.l=o.m=1.5+Math.random()*.5,o.x=Math.sin(c)*Math.cos(l)*h,o.y=Math.cos(c)*h,o.z=Math.sin(c)*Math.sin(l)*h,o.c=s,this.fp.set([t,e,i],a*3)}}label(t){let e=t.lab=new Fn(new pn({map:l1(t.p.name,t.c),depthTest:!this.big,transparent:!0}));return e.scale.set(5.2,1.14,1),e.renderOrder=8,this.scene.add(e),e}setKart(t,e,i,s,r=!1){let a=this.karts.get(t);if(!a)return;let o=xe(this.T,e.s,e.d,this.tmp),l=e.fl|0,c=e.y||0;if(a.gy=o.y,a.hy=c,o.y+=c,a.x=o.x,a.y=o.y,a.z=o.z,a.s=e.s,a.hide=r,_m(a,e,o,i,s),l&_e.SLOW&&(o.x+=Math.sin(s*50)*.08),this.hero&&!this.fleet.i.has(t)?this.hero.set(a,o,i,e.v||0,e.st):this.fleet.set(t,a,o,s),a.lab&&a.lab.position.set(o.x,o.y+(a.ly||4.7),o.z),r||c>.3||c<0)return;let h=o.x-o.tx*1.5,d=o.z-o.tz*1.5;if(a.dr&&Math.random()<i*45)for(let p of[-1,1])this.puff(h-o.tz*p*1.1,o.y+.25,d+o.tx*p*1.1,e.hot===2?"#ffd23f":e.hot?"#4fd0ff":"#fff4dc",e.hot?2:1,3.4,3.4,.36);l&_e.OFF&&e.v>8&&Math.random()<i*24&&this.puff(h,o.y+.3,d,this.th.side,2,3,3.4,.5),l&_e.ROCKET&&Math.random()<i*50&&this.puff(h,o.y+.9,d,"#ff8330",3,3,2,.5)}trap(t){if(this.traps.has(t.id))return;let e=xe(this.T,t.s,t.d,this.tmp),i=new Ft(this.trapG,this.vc);i.position.set(e.x,e.y+.02,e.z),i.rotation.y=t.id,this.scene.add(i),this.traps.set(t.id,i)}untrap(t){let e=this.traps.get(t);e&&(this.puff(e.position.x,e.position.y+.5,e.position.z,"#a9693d",14,9,7),this.scene.remove(e),this.traps.delete(t))}shot(t){n.uv||=de([Ee(.75,0,0,0,"#c4e05a"),Ee(.25,.3,.5,.2,"#f3fbc4",0),Se(.07,.09,.5,0,.9,0,"#7a4a22",5)]);let e=new Ft(n.uv,this.vc);this.scene.add(e),this.shots.push({...t,g:e})}boxVisible(t,e){this.gp[t].on=e?1:0}tick(t,e,i,s){this.padTex.offset.y=-e*1.6,this.gp.forEach((a,o)=>{a.z0+=(a.on-a.z0)*Math.min(1,t*14);let l=this.go;l.position.set(a.x,a.y+Math.sin(e*2.4+o*.8)*.22,a.z),l.rotation.set(.12,e*1.5+o,0),l.scale.setScalar(Math.max(.001,a.z0)),l.updateMatrix(),this.gm.setMatrixAt(o,l.matrix)}),this.gm.instanceMatrix.needsUpdate=!0,this.cu&&(this.cu.value=e),this.animate(e,i);for(let a=this.shots.length-1;a>=0;a--){let o=this.shots[a],l=(i-o.at)/(o.hit-o.at);if(l>=1){this.scene.remove(o.g),this.shots.splice(a,1),this.puff(o.g.position.x,o.g.position.y,o.g.position.z,"#c4e05a",14,9,8);continue}let c=o.to&&s(o.to),h=Math.max(0,l),d=c?c.s:o.s+60,u=c?c.d:0,p=xe(this.T,o.s+2+(d-o.s-2)*h,o.d+(u-o.d)*h*h,this.tmp);o.g.position.set(p.x,p.y+1+Math.abs(Math.sin(e*9))*1.1,p.z),o.g.rotation.x+=t*12,Math.random()<t*30&&this.puff(p.x,p.y+1,p.z,"#aacb3e",1,1,1,.4)}let r=!1;for(let a=0;a<this.N;a++){let o=this.pv[a];if(o.l<=0)continue;r=!0,o.l-=t,o.y-=14*t;let l=a*3;if(o.l<=0){this.pp[l+1]=-999;continue}this.pp[l]+=o.x*t,this.pp[l+1]+=o.y*t,this.pp[l+2]+=o.z*t}if((r||this.anyP)&&(this.pts.geometry.attributes.position.needsUpdate=!0,this.pts.geometry.attributes.color.needsUpdate=!0),this.anyP=r,this.T.theme!=="snow"){if((this.nextFire-=t)<0){this.nextFire=this.party?.35:1+Math.random()*1.6;let a=Math.random()*6.28,o=230;this.burst(Math.cos(a)*o,95+Math.random()*60,Math.sin(a)*o)}for(let a=0;a<this.fN;a++){let o=this.fv[a];if(o.l<=0)continue;o.l-=t;let l=a*3;if(o.l<=0){this.fp[l+1]=-999;continue}o.y-=9*t;let c=1-t*.9;o.x*=c,o.y*=c,o.z*=c,this.fp[l]+=o.x*t,this.fp[l+1]+=o.y*t,this.fp[l+2]+=o.z*t;let h=Math.min(1,o.l/o.m*1.5);this.fc2[l]=o.c.r*h,this.fc2[l+1]=o.c.g*h,this.fc2[l+2]=o.c.b*h}this.fire.geometry.attributes.position.needsUpdate=!0,this.fire.geometry.attributes.color.needsUpdate=!0}}camAt(t,e,i,s,r,a,o,l=0){this.cam.position.set(t,e,i),this.cam.lookAt(s,r,a),l&&this.cam.rotateZ(l),o&&Math.abs(o-this.cam.fov)>.05&&(this.cam.fov=o,this.cam.updateProjectionMatrix())}light(t,e,i){this.sun.target.position.set(t,e,i),this.sun.position.set(t-60,e+95,i+40)}render(){this.fleet?.flush(),this.sky.position.copy(this.cam.position),this.sky.position.y=0,this.stars&&this.stars.position.copy(this.sky.position),this.r.render(this.scene,this.cam)}dispose(){this.r.setAnimationLoop(null),this.scene.traverse(t=>{t.isInstancedMesh&&t.dispose();let e=t.material;e&&(e.map?.dispose?.(),e.dispose?.())}),this.r.dispose(),this.r.forceContextLoss?.()}},$c=class{constructor(){this.m=new Map}push(t){for(let[e,i,s,r,a,o,l=0]of t.k){let c=this.m.get(e);c||this.m.set(e,c={s:i,d:s,h:r,v:a,y:l,fl:o,cs:i,T:0}),Object.assign(c,{ts:i,td:s,th:r,tv:a,ty:l,fl:o,T:t.T})}}step(t,e){for(let i of this.m.values()){let s=Math.min(.45,Math.max(0,(e-i.T)/1e3)),r=i.ts+i.tv*s,a=r-i.s;Math.abs(a)>14?i.s=r:i.s+=i.tv*t+a*Math.min(1,t*6),i.d+=(i.td-i.d)*Math.min(1,t*8),i.h+=(i.th-i.h)*Math.min(1,t*10),i.v=i.tv,i.y+=((i.ty||0)-i.y)*Math.min(1,t*11),!i.ty&&Math.abs(i.y)<.05&&(i.y=0)}}get(t){return this.m.get(t)}};var Yc=n=>50-n,bi=n=>new Ut(n),Rr=210,c1=2*Math.atan(50/Rr)*180/Math.PI,h1=[{a:"#4a5fd0",b:"#f08fb0",c:"#ffdba6",cl:"#fff0e2",f:"#f9bda6",s:"#fff1c0",g:1,st:0,y:30},{a:"#2a2478",b:"#b4489a",c:"#ff9a72",cl:"#f6b3cc",f:"#d8739c",s:"#ffb27a",g:1,st:.25,y:2},{a:"#050a28",b:"#1c2c78",c:"#5c62c4",cl:"#96a2ea",f:"#3f4aa0",s:"#eef0ff",g:.3,st:1,y:34},{a:"#2a86cc",b:"#8fd6ea",c:"#fff2bd",cl:"#ffffff",f:"#cdebf0",s:"#fffbe0",g:1,st:0,y:24}],rd=h1.map(n=>({...n,a:bi(n.a),b:bi(n.b),c:bi(n.c),cl:bi(n.cl),f:bi(n.f),s:bi(n.s)})),u1,d1,bm=n=>{let t=Je(256,256,n);return t.colorSpace=tn,t},$a=()=>u1||=bm(n=>{let t=n.createLinearGradient(0,0,0,256);t.addColorStop(0,"#fff"),t.addColorStop(.3,"#f6eff6"),t.addColorStop(.56,"#cfbfe0"),t.addColorStop(1,"#7f6fb4"),n.fillStyle=t,n.fillRect(0,0,256,256),t=n.createRadialGradient(96,60,4,96,60,120),t.addColorStop(0,"rgba(255,255,255,.95)"),t.addColorStop(1,"rgba(255,255,255,0)"),n.fillStyle=t,n.fillRect(0,0,256,256)}),vm=()=>d1||=bm(n=>{let t=n.createLinearGradient(0,0,256,0);t.addColorStop(0,"#e9fff2"),t.addColorStop(.07,"#8d9a92"),t.addColorStop(.2,"#c4cfc8"),t.addColorStop(.27,"#ffffff"),t.addColorStop(.34,"#ffffff"),t.addColorStop(.4,"#b0bcb4"),t.addColorStop(.72,"#5c6660"),t.addColorStop(.9,"#8c9a92"),t.addColorStop(1,"#f4fff9"),n.fillStyle=t,n.fillRect(0,0,256,256),t=n.createLinearGradient(0,0,0,256),t.addColorStop(0,"rgba(255,255,255,.35)"),t.addColorStop(.5,"rgba(255,255,255,0)"),t.addColorStop(1,"rgba(0,0,30,.3)"),n.fillStyle=t,n.fillRect(0,0,256,256)}),ym=(n,t=.55)=>(n.onBeforeCompile=e=>{e.fragmentShader=e.fragmentShader.replace("vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;",`vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb * 1.3 + smoothstep(.86, 1.0, matcapColor.g) * ${t.toFixed(2)};`)},n.customProgramCacheKey=()=>"gl"+t,n);function f1(n,t){return Je(512,384,e=>{n&&(e.translate(512,384),e.rotate(Math.PI)),e.fillStyle=t[0],e.fillRect(0,0,512,384),e.strokeStyle=t[1],e.lineWidth=7,e.strokeRect(150,20,212,344),e.lineWidth=2.5,e.strokeRect(162,32,188,320),e.fillStyle=t[1],e.textAlign="center",e.textBaseline="middle",e.font='52px "Bowlby One", sans-serif',e.fillText("CAVA",256,92,170),e.font='800 22px "Figtree Variable", sans-serif',e.fillText("GRAN RESERVA",256,134,166);let i=[[3,0],[4,1],[3,2],[2,3]];for(let[s,r]of i)for(let a=0;a<s;a++)e.beginPath(),e.arc(256+(a-(s-1)/2)*23,180+r*20,11,0,7),e.fillStyle=r%2?"#a9c93e":"#c4e05a",e.fill();e.fillStyle=t[1],e.font='50px "Bowlby One", sans-serif',e.fillText("2027",256,306,170)})}var p1,m1=()=>p1||=(()=>{let{NECK:n,BODY:t,NL:e}=ph,i=(a,o)=>new st(a,o),s=(a,o=34)=>new ws(a,o),r=[];for(let a=0;a<=12;a++){let o=a/12,l=o*o*(3-2*o);r.push(i(n*.92+(t-n*.92)*l,-e*.78-o*e*.72))}return{glass:s([i(n*.92,-e*.45),...r,i(t,-120)]),foil:s([i(0,.02),i(n*.8,0),i(n*1.14,-.35),i(n*1.2,-1),i(n*1.14,-1.8),i(n*.98,-2.2),i(n*.96,-e*.5),i(n*1.06,-e*.52),i(n*1.06,-e*.57),i(n*.93,-e*.6)]),label:new De(t+.06,t+.06,19,40,1,!0,0,Math.PI*2).rotateY(Math.PI).translate(0,-e*1.5-14,0),ring:new De(t+.1,t+.1,1,40,1,!0).translate(0,-e*1.5-3.4,0)}})(),g1,x1=()=>g1||=(()=>{let n=[Qt(new zn(1.75,3.4,6,18).rotateZ(Math.PI/2),"#dba56a"),Qt(new De(1.95,1.95,.8,20).rotateZ(Math.PI/2).translate(1.5,0,0),"#c48a4e"),Qt(new _i(1.7,18,10,0,6.3,0,1.4).rotateZ(-Math.PI/2).translate(2.25,0,0),"#ffc93c"),Qt(new Ji(1.82,.13,6,22).rotateY(Math.PI/2).translate(-.2,0,0),"#fff4dc"),Qt(new Ji(1.82,.13,6,22).rotateY(Math.PI/2).translate(-1.4,0,0),"#fff4dc")];for(let[i,s,r]of[[-.8,.9,1.45],[.5,-.8,1.55],[-2.2,-.5,1.5],[-.1,1.3,1.1]])n.push(Qt(new _i(.2,6,5).translate(i,s,r),"#a9743a"));n.push(Qt(new De(.62,.95,1.1,14).rotateZ(-Math.PI/2).translate(-3.9,0,0),"#d5dbe2"));let t=new fr;t.moveTo(0,0),t.quadraticCurveTo(.4,2.6,-1.6,4.9),t.quadraticCurveTo(-3.1,4.6,-2.8,3.4),t.quadraticCurveTo(-3.9,3.1,-3.3,1.9),t.quadraticCurveTo(-3.7,.9,-2.4,0),t.closePath();let e=new ya(t,{depth:.3,bevelEnabled:!0,bevelSize:.16,bevelThickness:.14,bevelSegments:2,curveSegments:8}).translate(1.1,0,-.15);return{body:de(n),wing:Qt(e,"#ffffff",0),tip:Qt(e.clone().scale(.74,.66,1.25).translate(-.05,.1,0),"#ffffff",1)}})(),Zc=class{constructor(t,e,{code:i="",tv:s=!1}={}){this.C=Ns(e),this.tv=s,this.code=i,this.k=new Map,this.t=0,this.X=0,this.cy=0,this.sh=0,this.sg=0;let r=this.rnd=sd(31),a=this.r=new yr({canvas:t,antialias:!0,powerPreference:"high-performance"});this.max=Math.min(devicePixelRatio||1,s?1.75:2),this.pr=this.max,a.setPixelRatio(this.pr),this.fc=0;let o=this.scene=new bs;this.cam=new Ke(c1,1,40,1500),o.fog=new ys("#f9bda6",Rr+10,Rr+620),this.u={a:{value:bi("#000")},b:{value:bi("#000")},c:{value:bi("#000")},sun:{value:new st(.7,.6)},s:{value:bi("#fff")},g:{value:1},asp:{value:1}};let l=new Ft(new je(2,2),new vi({depthWrite:!1,depthTest:!1,uniforms:this.u,vertexShader:"varying vec2 v; void main(){ v = uv; gl_Position = vec4(position.xy, 1., 1.); }",fragmentShader:`varying vec2 v; uniform vec3 a, b, c, s; uniform vec2 sun; uniform float g, asp; void main(){ float h = v.y; vec3 k = mix(c, b, smoothstep(.12, .52, h)); k = mix(k, a, smoothstep(.46, 1.02, h)); vec2 q = (v - sun) * vec2(asp, 1.); float d = length(q); k += s * (exp(-d * 3.2) * .42 * g + exp(-d * 11.) * .35 * g); k = mix(k, s, smoothstep(.083, .078, d)); gl_FragColor = vec4(k, 1.);
#include <colorspace_fragment>
}`}));l.frustumCulled=!1,l.renderOrder=-10,o.add(l);let c=[];for(let d=0;d<260;d++)c.push((r()-.5)*1500,r()*420-30,-900);let h=new ue;h.setAttribute("position",new Ot(c,3)),this.stars=new mn(h,new Yi({color:"#fff4dc",size:s?3:2.6*Math.min(2,devicePixelRatio||1)*.6,sizeAttenuation:!1,fog:!1,transparent:!0,opacity:0,depthWrite:!1})),o.add(this.stars),this.clouds(r),this.balloons(r),this.bottles(),this.particles(),this.resize(),this.mood(0,1)}resize(){let t=this.r.domElement,e=t.clientWidth||innerWidth,i=t.clientHeight||innerHeight;e===this.w&&i===this.h||(this.w=e,this.h=i,this.r.setSize(e,i,!1),this.cam.aspect=e/i,this.cam.updateProjectionMatrix(),this.W=100*e/i,this.u.asp.value=e/i,this.off=this.tv?this.W*.12:this.W*.235)}pace(t){t>.4||(this.ft=(this.ft||16)*.95+t*50,!(++this.fc<70||this.lock)&&(this.fc=0,this.try&&(this.ft>this.try*.9&&(this.pr=this.old,this.lock=!0,this.r.setPixelRatio(this.pr)),this.try=0),this.ft>20&&this.pr>1&&!this.lock&&(this.old=this.pr,this.try=this.ft,this.pr=Math.max(1,this.pr*.78),this.r.setPixelRatio(this.pr))))}clouds(t){let e=new Kn(1,3),i=[[this.tv?92:46,-34,13,-47,6,7,12,.72],[this.tv?70:40,-150,-50,-48,12,15,26,.7],[this.tv?70:44,-420,-190,-62,24,34,64,.5]];this.cl=i.map(([r,a,o,l,c,h,d,u],p)=>{let m=new Ri({matcap:$a()}),x=new $i(e,m,r);x.frustumCulled=!1;let f=(Rr-a)/Rr*(this.tv?100:46)+d*1.6,g=f*2,v=Array.from({length:r},(y,b)=>({x:(b+t())/r*g,y:l+(t()-.6)*c,z:a+t()*(o-a),s:h+t()*(d-h),w:1.15+t()*.9,fl:u,a:t()*6}));return this.scene.add(x),{im:x,q:v,P:g,half:f,L:p}});let s=[];for(let r=0;r<22;r++)s.push({x:r/22*1100+t()*26,h:70+t()*100,w:62+t()*60,z:-460-t()*70});this.mt={q:s,P:1100,half:420,im:new $i((()=>{let r=new Zi(1,1,9,5).translate(0,.5,0),a=r.attributes.position;for(let l=0;l<a.count;l++){let c=a.getY(l),h=Math.atan2(a.getZ(l),a.getX(l)),d=1+Math.sin(h*3+c*7)*.13+Math.sin(h*5-c*4)*.07;a.setX(l,a.getX(l)*d),a.setZ(l,a.getZ(l)*d)}let o=r.toNonIndexed();return o.computeVertexNormals(),o})(),new Ri({matcap:$a(),color:"#8d7fc0"}),s.length)},this.mt.im.frustumCulled=!1,this.scene.add(this.mt.im),this.o=new Fe}balloons(t){let e=[["#e4412f","#fff4dc"],["#f2b632","#a92619"],["#3fa7d6","#fff4dc"],["#7fc241","#f2c14e"],["#f277a8","#8f6be0"]];this.ba=e.map(([i,s],r)=>{let a=new _i(8,24,16),o=a.attributes.position;for(let x=0;x<o.count;x++){let f=o.getY(x);if(f<0){let g=1+f/8*.42*Math.min(1,-f/5);o.setX(x,o.getX(x)*g),o.setZ(x,o.getZ(x)*g),o.setY(x,f*1.28)}}let l=a.toNonIndexed();l.computeVertexNormals();let c=[],h=bi(i),d=bi(s);for(let x=0;x<l.attributes.position.count;x+=3){let f=l.attributes.position.getX(x)+l.attributes.position.getX(x+1)+l.attributes.position.getX(x+2),g=l.attributes.position.getZ(x)+l.attributes.position.getZ(x+1)+l.attributes.position.getZ(x+2),v=Math.floor((Math.atan2(g,f)+Math.PI)/6.2832*12)%2?h:d;for(let y=0;y<3;y++)c.push(v.r,v.g,v.b)}l.setAttribute("color",new Ot(c,3)),l.deleteAttribute("uv");let u=new ri(3,2.4,3).translate(0,-15,0).toNonIndexed();u.deleteAttribute("uv");let p=[];for(let x=0;x<u.attributes.position.count;x++)p.push(.35,.2,.1);u.setAttribute("color",new Ot(p,3));let m=new Ft(de([l,u]),new Ri({matcap:$a(),vertexColors:!0}));return m.scale.setScalar(.8+t()*.8),this.scene.add(m),{m,x:r*118+t()*50,y:-6+t()*36,z:-110-t()*170,a:t()*6,P:590}})}bottles(){let t=m1(),e=[["#1f7a48",["#fff4dc","#a92619"]],["#b52c48",["#ffe9ec","#7b1a30"]],["#2a6fb0",["#eef8ff","#1b3f78"]]],i=ym(new Ri({matcap:vm(),color:"#f6bb35",side:Oe}),.35);this.mt3=e.map(([s,r])=>({gl:ym(new Ri({matcap:vm(),color:s}),.5),l:[!1,!0].map(a=>new Ri({matcap:$a(),map:f1(a,r)})),r:new Ri({matcap:$a(),color:r[1]})})),this.bp=Array.from({length:this.tv?10:5},()=>{let s=r=>{let a=new We,o=new Ft(t.glass),l=new Ft(t.label),c=new Ft(t.ring),h=new Ft(t.ring);return h.position.y=-21.2,a.add(o,new Ft(t.foil,i),l,c,h),r&&(a.rotation.x=Math.PI),this.scene.add(a),{q:a,set:d=>{let u=this.mt3[d];o.material=u.gl,l.material=u.l[r?1:0],c.material=h.material=u.r}}};return{d:s(!1),u:s(!0),i:-1}})}particles(){let t=this.N=this.tv?700:300;this.pp=new Float32Array(t*3).fill(-9999),this.pc=new Float32Array(t*3),this.pv=Array.from({length:t},()=>({l:0})),this.pi=0;let e=new ue;e.setAttribute("position",new be(this.pp,3)),e.setAttribute("color",new be(this.pc,3)),this.pts=new mn(e,new Yi({size:2,map:Je(32,32,i=>{i.fillStyle="#fff",i.beginPath(),i.arc(16,16,15,0,7),i.fill()}),alphaTest:.4,vertexColors:!0,fog:!1})),this.pts.frustumCulled=!1,this.scene.add(this.pts)}puff(t,e,i,s=10,r=26,{vx:a=0,vy:o=0,g:l=60,l:c=.7,z:h=3}={}){for(let d=0;d<s;d++){let u=this.pi=(this.pi+1)%this.N,p=this.pv[u],m=Math.random()*6.28,x=r*(.25+Math.random()),f=bi(i[Math.random()*i.length|0]);p.l=c*(.5+Math.random()*.8),p.x=Math.cos(m)*x+a,p.y=Math.sin(m)*x+o,p.g=l,this.pp.set([t,Yc(e),h+(Math.random()-.5)*5],u*3),this.pc.set([f.r,f.g,f.b],u*3)}}mood(t,e){this.sg+=(t/11-this.sg)*e;let i=Math.min(rd.length-1.001,Math.max(0,this.sg)),s=Math.floor(i),r=i-s,a=r*r*(3-2*r),o=rd[s],l=rd[s+1],c=(h,d)=>h.copy(o[d]).lerp(l[d],a);c(this.u.a.value,"a"),c(this.u.b.value,"b"),c(this.u.c.value,"c"),c(this.u.s.value,"s"),c(this.scene.fog.color,"f"),this.u.g.value=o.g+(l.g-o.g)*a,this.night=o.st+(l.st-o.st)*a,this.stars.material.opacity=this.night,this.u.sun.value.set(.74,(62+o.y+(l.y-o.y)*a)/124);for(let h of this.cl)c(h.im.material.color,"cl");this.mt.im.material.color.copy(this.scene.fog.color).lerp(this.u.a.value,.38);for(let h of this.ba)c(h.m.material.color,"cl")}add(t,{ghost:e=!1}={}){let i=ci(t),s=x1(),r=new We,a=e?{transparent:!0,opacity:.34}:{},o=Wc(a,bi(i)),l=new Ft(s.body,o);r.add(l);let c=[1,-1].map(x=>{let f=new We;return f.add(new Ft(s.wing,o),new Ft(s.tip,o)),f.position.set(-1.7,.6,x*1.5),r.add(f),f}),h=document.createElement("canvas");h.width=as,h.height=os;let d=h.getContext("2d"),u=new Ui(h);u.colorSpace=He,u.anisotropy=4,Tr(d,0,0,i),Xc(t,this.code).then(x=>{Tr(d,0,0,i,x),u.needsUpdate=!0}).catch(()=>{});let p=new Ft(new je(7.4,7.4*os/as).translate(0,7.4*os/as*.135,0),new Ce({map:u,transparent:!0,alphaTest:e?.05:.3,opacity:e?.5:1,fog:!1,depthWrite:!e}));p.position.set(.5,1.5,6.5),p.renderOrder=e?1:3,r.add(p),l.position.y=c[0].position.y=c[1].position.y=-2,l.scale.setScalar(.86),e&&r.traverse(x=>{x.material&&(x.renderOrder||=1)}),this.scene.add(r);let m={p:t,c:i,G:r,h:p,W:c,cv:h,r:0,f:Math.random()*6};return this.k.set(t.id,m),m}label(t,e){let i=Je(512,110,r=>{r.font='800 58px "Figtree Variable", sans-serif',r.textAlign="center",r.textBaseline="middle",r.lineWidth=13,r.lineJoin="round",r.strokeStyle="rgba(20,20,60,.85)",r.strokeText(e,256,56,490),r.fillStyle="#fff4dc",r.fillText(e,256,56,490)}),s=new Fn(new pn({map:i,fog:!1,depthTest:!1}));s.scale.set(19,4.1,1),s.position.set(0,-6.6,4),s.renderOrder=6,t.G.add(s)}bird(t,e,i,s,r,{idle:a=!1,dead:o=!1,show:l=!0}={}){let c=this.k.get(t);if(!c||(c.G.visible=l&&i<135,!c.G.visible))return;let h=s<6&&!a&&!o;c.f+=r*(h?40:a?15:11);let d=Math.sin(c.f)*(h?.85:.42)+(h?.1:.5);if(c.W[0].rotation.x=d,c.W[1].rotation.x=-d,o)c.r-=r*11;else{let u=a?0:Math.max(-.95,Math.min(.42,-s/105));c.r+=(u-c.r)*(1-Math.exp(-r*(s<0?22:9)))}c.G.position.set(e,Yc(i),0),c.G.rotation.z=c.r,!o&&!a&&Math.random()<r*(h?46:16)&&this.puff(e-4.2,i+2.4+Math.sin(-c.r)*3,["#ffffff","#fff4dc","#ffe9b0"],1,5,{vx:14,vy:-12,g:8,l:.55,z:0})}frame(t,e,i,s,r,a=()=>0){this.t+=s,this.X=t,this.resize(),this.mood(r,1-Math.exp(-s*1.4));let o=t+this.off,l=this.o;this.cy+=(e-this.cy)*(1-Math.exp(-s*4)),this.sh=Math.max(0,this.sh-s*2.2);let c=this.sh*this.sh;this.cam.position.set(o+Math.sin(this.t*71)*c*2.6,this.cy*.1+Math.cos(this.t*83)*c*2.6,Rr),this.cam.lookAt(o+Math.sin(this.t*71)*c*2.6,this.cy*.02,0),this.stars.position.x=o*.985,this.stars.material.size=this.stars.material.size;let h=(x,f,g,v)=>{let y=x-v+g;return v-g+(y%f+f)%f};for(let{im:x,q:f,P:g,half:v,L:y}of this.cl)f.forEach((b,S)=>{let M=h(b.x+this.t*(y+1)*.8,g,v,o);l.position.set(M,b.y+Math.sin(this.t*.7+b.a)*.5,b.z),l.rotation.set(0,b.a,0),l.scale.set(b.s*b.w,b.s*b.fl,b.s),l.updateMatrix(),x.setMatrixAt(S,l.matrix)}),x.instanceMatrix.needsUpdate=!0;this.mt.q.forEach((x,f)=>{l.position.set(h(x.x,this.mt.P,this.mt.half+130,o),-96,x.z),l.rotation.set(0,f*1.7,0),l.scale.set(x.w,x.h,x.w*.7),l.updateMatrix(),this.mt.im.setMatrixAt(f,l.matrix)}),this.mt.im.instanceMatrix.needsUpdate=!0;for(let x of this.ba)x.m.position.set(h(x.x-this.t*2,x.P,x.P/2,o),x.y+Math.sin(this.t*.5+x.a)*4,x.z),x.m.rotation.set(0,this.t*.2+x.a,Math.sin(this.t*.4+x.a)*.06);let d=o-this.W/2-14,u=o+this.W/2+14,p=0;for(let x of this.C.g){if(x.x<d)continue;if(x.x>u||p>=this.bp.length)break;let f=this.bp[p++],g=Or(x,a(x)),v=x.mv?1:x.twin||this.C.g[x.i+1]?.twin?2:0;f.i!==x.i&&(f.i=x.i,f.d.set(v),f.u.set(v)),f.d.q.visible=f.u.q.visible=!0;let y=f.hop=Math.max(0,this.hit?.i===x.i?1-(this.t-this.hit.t)*3:0);f.d.q.position.set(x.x,Yc(g+x.gap/2)-y*.6,0),f.u.q.position.set(x.x,Yc(g-x.gap/2)+y*.6,0),f.d.q.rotation.y=.14,f.u.q.rotation.y=-.14,Math.random()<s*5&&this.puff(x.x,g+x.gap/2-.4,["#ffffff","#fff4dc"],1,2,{vy:9,g:-3,l:1,z:0})}for(;p<this.bp.length;p++){let x=this.bp[p];x.i=-1,x.d.q.visible=x.u.q.visible=!1}if(this.night>.5&&Math.random()<s*1.5){let x=o+(Math.random()-.5)*this.W*1.1,f=8+Math.random()*34,g=["#ffd45e","#ff6b7e","#8fe07a","#7fd0ff","#ff9ee0"][Math.random()*5|0];this.puff(x,f,[g,g,"#ffffff"],this.tv?46:26,30,{g:20,l:1.1,z:-60})}let m=this.pp;for(let x=0;x<this.N;x++){let f=this.pv[x];if(f.l<=0)continue;f.l-=s;let g=x*3;if(f.l<=0){m[g+1]=-9999;continue}f.y-=f.g*s,m[g]+=f.x*s,m[g+1]+=f.y*s}this.pts.geometry.attributes.position.needsUpdate=!0,this.pts.geometry.attributes.color.needsUpdate=!0,this.r.render(this.scene,this.cam)}dispose(){this.scene.traverse(t=>{t.isInstancedMesh&&t.dispose();let e=t.material;e&&!e.isDead&&(e.isDead=!0,e.map?.dispose?.(),e.dispose?.())}),this.r.dispose(),this.r.forceContextLoss?.()}};var Ye,Ya,ad,_1=!1;var od;function Jc(){if(!Ye){let n=window.AudioContext||window.webkitAudioContext;if(!n)return;Ye=new n,Ya=Ye.createGain();let t=Ye.createDynamicsCompressor();Ya.connect(t).connect(Ye.destination),ad=Ye.createGain(),ad.gain.value=.32,ad.connect(Ya),od=Ye.createBuffer(1,Ye.sampleRate,Ye.sampleRate);let e=od.getChannelData(0);for(let i=0;i<e.length;i++)e[i]=Math.random()*2-1}Ye.state!=="running"&&Ye.resume().catch(()=>{})}var cs=n=>440*2**((n-69)/12);function ge(n,t,e,i="square",s=.12,r=null,a=Ya){let o=Ye.createOscillator(),l=Ye.createGain();o.type=i,o.frequency.setValueAtTime(n,t),r&&o.frequency.exponentialRampToValueAtTime(r,t+e),l.gain.setValueAtTime(1e-4,t),l.gain.linearRampToValueAtTime(s,t+.008),l.gain.exponentialRampToValueAtTime(8e-4,t+e),o.connect(l).connect(a),o.start(t),o.stop(t+e+.02)}function Ii(n,t,e=.2,i=3e3,s="highpass",r=Ya){let a=Ye.createBufferSource(),o=Ye.createGain(),l=Ye.createBiquadFilter();a.buffer=od,l.type=s,l.frequency.value=i,o.gain.setValueAtTime(e,n),o.gain.exponentialRampToValueAtTime(8e-4,n+t),a.connect(l).connect(o).connect(r),a.start(n,Math.random()*.5),a.stop(n+t)}function Yt(n){if(!Ye||_1||Ye.state!=="running")return;let t=Ye.currentTime+.005;({beep:()=>ge(440,t,.22,"square",.16),go:()=>{ge(880,t,.6,"square",.16),ge(1318,t,.6,"triangle",.16)},box:()=>[76,79,84].forEach((e,i)=>ge(cs(e),t+i*.05,.12,"square",.07)),got:()=>[72,84].forEach((e,i)=>ge(cs(e),t+i*.09,.2,"triangle",.2)),pad:()=>{ge(220,t,.4,"sawtooth",.12,900),Ii(t,.35,.12,1200)},mini:()=>{ge(330,t,.25,"sawtooth",.09,990),Ii(t,.2,.08,2e3)},cava:()=>{ge(160,t,.08,"sine",.5,700),Ii(t+.04,.5,.18,4e3)},wall:()=>{ge(110,t,.16,"square",.18,50),Ii(t,.12,.2,500,"lowpass")},hurt:()=>{[70,66,62,57].forEach((e,i)=>ge(cs(e),t+i*.09,.14,"sawtooth",.12)),Ii(t,.2,.2,800,"lowpass")},block:()=>{ge(1200,t,.25,"sine",.2,2400)},uva:()=>ge(900,t,.35,"triangle",.2,250),warn:()=>{ge(1046,t,.09,"square",.12),ge(1046,t+.14,.09,"square",.12)},trap:()=>ge(200,t,.18,"sine",.35,70),confeti:()=>{Ii(t,.6,.2,2500),[84,88,91].forEach((e,i)=>ge(cs(e),t+i*.06,.2,"triangle",.1))},campana:()=>[1,2.01,2.99,4.2].forEach((e,i)=>ge(220*e,t,2.2/(i+1),"sine",.3/(i+1))),cohete:()=>{ge(120,t,1.2,"sawtooth",.16,700),Ii(t,1.2,.18,900)},lap:()=>[79,83,86].forEach((e,i)=>ge(cs(e),t+i*.08,.2,"square",.09)),spark1:()=>ge(1400,t,.08,"square",.05),spark2:()=>ge(2e3,t,.1,"square",.06),join:()=>{ge(cs(72+Math.floor(Math.random()*5)*2),t,.14,"triangle",.25),ge(cs(84),t+.08,.16,"triangle",.18)},flap:()=>ge(300,t,.1,"triangle",.16,560),gate:()=>ge(988,t,.07,"square",.035),uvita:()=>{ge(1046,t,.07,"square",.07),ge(1568,t+.06,.12,"square",.07)},puff:()=>Ii(t,.16,.12,900,"bandpass"),wind:()=>{Ii(t,1.9,.26,700,"bandpass"),ge(260,t,1.6,"sine",.07,520)},fin:()=>[67,72,76,79,84].forEach((e,i)=>ge(cs(e),t+i*.1,i===4?.7:.14,"square",.1)),drum:()=>{for(let e=0;e<22;e++)Ii(t+e*.055,.05,.04+e*.008,900,"bandpass");Ii(t+1.25,.9,.35,5e3)},boom:()=>{Ii(t,.9,.35,260,"lowpass"),Ii(t+.1,.7,.07,5e3)}}[n]||(()=>{}))()}var Mm=n=>{try{navigator.vibrate?.(n)}catch{}},v1=n=>n.length?Math.max(...n):0,Sm=["#ffffff","#fff4dc","#ffe9b0"];var ld=class{constructor(){this.m=new Map}push(t,e){for(let[i,s,r,a,o,l]of t){let c=this.m.get(i);if(c||this.m.set(i,c={b:[],a:0,t0:0,dead:0}),!a){c.end=!0;continue}(c.a!==a||!c.t0&&o)&&c.a!==a&&(c.dead=0,c.b=[]),c.a=a,c.dead||(c.t0=o);let h=(l-e)/1e3;l&&(!c.b.length||h>c.b[c.b.length-1][0])&&(c.b.push([h,s,r]),c.b.length>24&&c.b.shift())}}at(t,e){let i=this.m.get(t);if(!i)return null;if(i.dead){let o=e-i.dt;return o>1.3?null:{x:i.dx+o*9,y:i.dy-62*o+131*o*o,v:60,dead:!0,a:i.a}}if(i.end)return null;if(!i.t0)return{x:0,y:46,v:0,idle:!0,a:i.a};let s=i.b,r=46,a=0;if(s.length){let o=s.length-1;if(e>=s[o][0]){let l=Math.min(.3,e-s[o][0]);r=s[o][1]+s[o][2]*l+131*l*l,a=s[o][2]+262*l}else{for(;o>0&&s[o-1][0]>e;)o--;let l=s[Math.max(0,o-1)],c=s[o],h=c[0]>l[0]?Math.max(0,(e-l[0])/(c[0]-l[0])):0;r=l[1]+(c[1]-l[1])*h,a=l[2]+(c[2]-l[2])*h}}return{x:An(e-i.t0/1e3),y:Math.min(r,90),v:a,t:e-i.t0/1e3,a:i.a}}crash(t,e){let i=this.m.get(t.id);i&&(i.dead=1,i.dt=e,i.dx=t.d,i.dy=t.y,t.end&&(i.end=!0))}},Za=class{constructor(t,{race:e,players:i,me:s,now:r,send:a,code:o,onEnd:l,debug:c}){Object.assign(this,{race:e,me:s,now:r,send:a,onEnd:l}),this.P=new Map(i.map(d=>[d.id,d])),this.C=Ns(e.seed),this.b=mh(),this.ids=e.ids.filter(d=>this.P.has(d)),this.spect=!e.ids.includes(s),this.tr=new ld,this.acc=0,this.count=9,this.last=performance.now(),this.t0=0,this.wait=0,this.X=0,this.root=hi('<div class="race fly"><canvas class="gl"></canvas><div class="sc" hidden><b>0</b></div><div class="try"></div><div class="tm" hidden></div><div class="toast"></div><div class="big"></div><div class="flash"></div><div class="tap"><b></b><svg viewBox="0 0 60 60"><circle cx="30" cy="30" r="12"/><circle cx="30" cy="30" r="24" class="o"/></svg><span>Toca para volar</span></div><div class="card" hidden></div><div class="done" hidden></div><div class="fps" hidden></div><div class="rot"><b>Gira el m\xF3vil</b><span>Se juega en vertical</span></div></div>'),t.append(this.root),this.q=d=>this.root.querySelector(d),this.w=new Zc(this.q(".gl"),e.seed,{code:o});for(let d of this.ids)d!==s&&this.w.add(this.P.get(d),{ghost:!0});this.spect||this.w.add(this.P.get(s)),this.w.r.compile(this.w.scene,this.w.cam),c&&this.debug(),this.pips(),this.spect&&(this.q(".tap").hidden=!0,this.final("Entras en la pr\xF3xima prueba"));let h=d=>{d.target.closest(".done button,.quit")||(d.preventDefault(),this.tap())};this.root.addEventListener("pointerdown",h);for(let d of["touchstart","touchmove"])this.root.addEventListener(d,u=>{u.target.closest(".done button,.quit")||u.preventDefault()},{passive:!1});this.root.addEventListener("contextmenu",d=>d.preventDefault()),this.kd=d=>{(d.key===" "||d.key==="ArrowUp")&&!d.repeat&&(d.preventDefault(),this.tap())},addEventListener("keydown",this.kd),this.w.r.setAnimationLoop(()=>this.frame())}debug(){this.dbg=!this.dbg,this.q(".fps").hidden=!this.dbg}destroy(){this.dead=!0,removeEventListener("keydown",this.kd),this.w.r.setAnimationLoop(null),this.w.dispose(),this.root.remove()}time(){return(this.now()-this.race.startAt)/1e3}tap(){let t=this.b,e=this.time();if(!(this.spect||this.fin||e<0||e>120)){if(t.dead){if(this.wait>0||!gh(t))return;this.X=0,this.ready();return}t.fly||(this.t0=Math.max(1,Math.round(e*1e3)),this.acc=0,this.q(".tap").hidden=!0,this.q(".sc").hidden=!1,this.q(".sc b").textContent="0"),this.pend=!0,Yt("flap")}}ready(){this.q(".card").hidden=!0,this.q(".sc").hidden=!0;let t=this.q(".tap");t.hidden=!1,t.firstChild.textContent=this.b.a===3?"\xDAltimo intento":`Intento ${this.b.a}`,this.idle=0,this.pips()}pips(){let t=this.b;this.q(".try").innerHTML=this.spect?"":Array.from({length:3},(e,i)=>`<i class="${i<t.scores.length?"no":i===t.a-1?"on":""}">${i<t.scores.length?t.scores[i]:""}</i>`).join("")}toast(t,e=""){let i=this.q(".toast"),s=hi(`<div class="${e}">${t}</div>`);for(i.prepend(s);i.children.length>1;)i.lastChild.remove();setTimeout(()=>s.remove(),1700)}big(t,e=""){this.q(".big").innerHTML=t?`<div class="${e}">${t}</div>`:""}msg(t){if(t.t==="s"){if(this.tr.push(t.k.filter(e=>e[0]!==this.me),this.race.startAt),!this.sync&&!this.spect){this.sync=!0;let e=t.k.find(i=>i[0]===this.me);if(e&&this.time()>1.5&&!this.b.scores.length&&(e[3]===0||e[3]>1)){let i=e[3]===0?3:e[3]-1;this.b.scores=this.race.mine?.length===i?[...this.race.mine]:Array(i).fill(0),e[3]===0?(this.b.dead=!0,this.b.y=200,this.final("Ya has hecho tus tres intentos")):(this.b.a=e[3],this.ready())}}}else t.t==="fx"&&t.f==="crash"&&t.id!==this.me&&this.tr.crash(t,this.time())}ev=t=>{let e=this.b,i=this.w;if(t==="flap")i.puff(this.X-2.5,e.y+4,Sm,9,13,{vy:-34,g:30,l:.5,z:1});else if(t==="gate"){let s=this.q(".sc b");s.textContent=e.g,s.className="",s.offsetWidth,s.className="up",Yt("gate"),Mm(12);let r=Math.max(0,...e.scores);e.scores.length&&e.g===r+1&&r>0&&(this.toast("\xA1Tu mejor marca!","good"),Yt("uvita")),i.puff(this.X,e.y-3,["#ffd23f","#fff4dc"],7,24,{g:20})}else if(t==="crash"){Yt("hurt"),Yt("cava"),Mm([160,50,220]),i.sh=1,i.hit={i:this.near(),t:i.t},i.puff(this.X,e.y,[...Sm,"#ffd23f",ci(this.P.get(this.me))],46,58,{l:1.1});let s=this.q(".flash");s.className="flash",s.offsetWidth,s.className="flash on",this.wait=.75,this.pips(),this.lastCrash={t:"crash",a:e.a,g:e.g,d:Math.round(An(e.t)*10)/10,y:Math.round(e.y),st:e.st},this.send(this.lastCrash),this.lastG=e.g,e.scores.length>=3?setTimeout(()=>!this.dead&&this.final("\xA1Tres de tres!"),900):setTimeout(()=>!this.dead&&e.dead&&this.card(),420)}};near(){let t=this.C.g[Math.max(0,this.b.g-1)],e=this.C.g[this.b.g];return Math.abs(e.x-this.X)<Math.abs(t.x-this.X)?e.i:t.i}card(){if(this.time()>120)return;let t=this.b,e=this.q(".card"),i=this.lastG;this.q(".sc").hidden=!0,e.hidden=!1,e.innerHTML=`<small>${i===0?"Ni una":i<5?"Se puede mejorar":i<12?"Nada mal":i<22?"\xA1Qu\xE9 vuelo!":"\xA1Barbaridad!"}</small><b>${i}</b><p>${3-t.scores.length===1?"Te queda un intento":`Te quedan ${3-t.scores.length} intentos`}</p><span>Toca para seguir</span>`}final(t){if(this.fin)return;this.fin=!0;let e=this.b,i=this.q(".done");for(let r of[".card",".tap",".sc",".try",".tm"])this.q(r).hidden=!0;i.hidden=!1;let s=v1(e.scores);i.innerHTML=`<small>${ii(t)}</small>${this.spect?"":`<b>${s}</b><p>${s===1?"obst\xE1culo":"obst\xE1culos"} en tu mejor vuelo</p><div class="tr">${e.scores.map(r=>`<i class="${r===s?"on":""}">${r}</i>`).join("")}</div>`}${this.onEnd?'<button class="btn" data-a="again">Otra vez</button><button class="btn alt" data-a="exit">Salir</button>':'<p class="tv">Mira la tele: a\xFAn queda gente volando</p>'}`,this.onEnd&&(i.onclick=r=>{let a=r.target.dataset?.a;a&&this.onEnd(a)}),this.spect||Yt("fin")}frame(){if(this.dead)return;let t=performance.now(),e=(t-this.last)/1e3,i=Math.min(.1,e);this.last=t;let s=this.time(),r=this.b,a=this.w,o=Math.max(0,Math.ceil(-s));o!==this.count&&(o<=3&&o>0&&(this.big(o),Yt("beep")),o<=0&&this.count>0&&this.count<9&&(this.big("\xA1YA!","go"),Yt("go"),setTimeout(()=>this.big(""),600)),this.count=Math.max(0,o),o>0?this.q(".tap b").textContent="Tres intentos":!this.spect&&!r.fly&&!r.dead&&this.ready()),this.wait=Math.max(0,this.wait-e),s>0&&!r.fly&&!r.dead&&!this.fin&&!this.spect&&(this.idle=(this.idle||0)+i)>7&&this.tap(),r.dead&&!this.fin&&!this.wait&&(this.dw=(this.dw||0)+i)>6&&(this.dw=0,this.tap()),r.dead||(this.dw=0);let l=1/120;if(r.dead&&this.wait>.62&&(l=0),l)for(this.acc=Math.min(.12,this.acc+i);this.acc>=l;)this.acc-=l,this.pend&&(this.pend=!1,so(r,this.ev)),no(r,l,this.C,this.ev),r.fly&&(this.X=An(r.t));!this.spect&&!this.fin&&s>120&&(r.fly&&oo(r,this.ev),this.lim||(this.lim=!0,setTimeout(()=>!this.dead&&this.final("\xA1Tiempo!"),900)));let c=this.now();!this.spect&&!r.dead&&!this.fin&&s>-1&&c-(this.ls||0)>95&&(this.ls=c,this.send({t:"p",k:[+r.y.toFixed(1),Math.round(r.v),r.a,r.fly?this.t0:0,r.g,Math.round(c)]}));let h=this.fin||this.spect?this.follow(s,i):null,d=h?h.x:this.X,u=h?50-h.y:50-(r.dead?Math.min(70,r.y):r.y);for(let g of this.ids){if(g===this.me)continue;let v=this.tr.at(g,s-.2);a.bird(g,v?v.x:0,v?v.y:200,v?v.v:0,i,{idle:v?.idle,dead:v?.dead,show:!!v&&Math.abs(v.x-d)<75&&!(v.idle&&!this.fin)})}this.spect||a.bird(this.me,this.X,!r.fly&&!r.dead?46+Math.sin(t/260)*1.5:r.y,r.v,i,{idle:!r.fly&&!r.dead,dead:r.dead});let p=r.fly||r.dead?r.t:0,m=h?.t??p;a.frame(d,u,s,i,h?this.C.g.findIndex(g=>g.x>d):r.g,()=>m),a.pace(e);let x=120-s,f=this.q(".tm");if(x<30&&s>0&&!this.fin){f.hidden=!1;let g=Math.max(0,Math.ceil(x))+" s";f.textContent!==g&&(f.textContent=g)}this.dbg&&(this.q(".fps").textContent=`${Math.round(1e3/(a.ft||16))} fps \xB7 x${a.pr.toFixed(2)}${this.ping?" \xB7 "+Math.round(this.ping())+" ms":""}`)}follow(t,e){let i=null;for(let a of this.ids){if(a===this.me)continue;let o=this.tr.at(a,t-.2);o&&!o.dead&&!o.idle&&(!i||o.x>i.x)&&(i=o)}let s=this.fc||={x:this.X,y:46},r=i?i.x:s.x;return s.x+=(r-s.x)*(Math.abs(r-s.x)>160?1:1-Math.exp(-e*6)),i&&(s.y+=(i.y-s.y)*e*5),{x:s.x,y:s.y,t:i?i.t:0}}};function wm(n,t,{n:e=4,onExit:i}){let s=["Paquita","Turbo","Curro","Lola","Chispas"],r=s.slice(0,e).map((b,S)=>({id:"b"+S,name:b,av:(S*5+3+(t.av||0))%12,n:S+1,team:-1,bot:!0})),a=[...r,{...t,id:"me",n:0,team:-1}],o=a.map(b=>b.id),l=Math.random()*1e9|0,c=Date.now()+3300,h=()=>Date.now(),d,u=new ro({ids:o,bots:r.map(b=>b.id),seed:l,startAt:c,now:h,emit:b=>d.msg(b)}),p=new ao(l,r,{now:h,startAt:c,send:(b,S)=>u.handle(b,S)}),m={},x=m.stop=()=>{clearInterval(v),d.destroy()};m.view=d=new Za(n,{race:{seed:l,startAt:c,ids:o},players:a,me:"me",now:h,send:b=>u.handle("me",b),onEnd:b=>{x(),i(b==="again")}});let f=Date.now(),g=0,v=setInterval(()=>{let b=Date.now(),S=Math.min(.3,(b-f)/1e3);for(f=b;S>0;){let M=Math.min(S,.016666666666666666);p.step(M),S-=M}p.pack().forEach(([M,..._])=>u.pos(M,_)),++g%3===0&&d.msg(u.snap())},33),y=hi('<button class="quit" aria-label="Salir">\xD7</button>');return y.onclick=()=>{x(),i()},d.root.append(y),m}var y1=[["eiffel","Torre Eiffel, Par\xEDs","Francia","FR",48.85908,2.29287,5760,"5/5a/Mapillary_%284jQnB8XkNUM3E59wDzG1Io%29_%28Harsake%29_2024-06-10_06H23M43S000.jpg","Harsake","CC BY-SA 4.0","En verano el hierro se dilata y la torre crece unos 15 cent\xEDmetros."],["louvre","Louvre, Par\xEDs","Francia","FR",48.86169,2.33342,12864,"d/d6/Louvre_panosphere_20200303.jpg","Daniel Kraft","CC BY-SA 3.0","Antes de ser museo fue fortaleza y palacio de los reyes de Francia."],["londres","Puente de Westminster, Londres","Reino Unido","GB",51.50076,-.12121,12750,"6/6f/Westminster_Bridge_panosphere_20250522.jpg","Domob","CC BY-SA 4.0","Big Ben es el nombre de la campana, no el de la torre."],["roma","Coliseo, Roma","Italia","IT",41.89,12.49115,7680,"b/b8/Mapillary_%28cbpvK42wjRoZV3Tri0Iaxy%29_%28mapconcierge%29_2025-03-06_07H17M12S505.jpg","mapconcierge","CC BY-SA 4.0","Cab\xEDan unas 50.000 personas y la entrada era gratis."],["vaticano","Plaza de San Pedro","Ciudad del Vaticano","VA",41.90206,12.45747,7680,"c/c8/Mapillary_%28mapconcierge%29_2025-04-21_14H36M30S514_%282112408869182068_at_m2eOt8RdrXv9nx3oSl6ZgJ_with_RICOH_RICOH_THETA_X%29.jpg","mapconcierge","CC BY-SA 4.0","Es la plaza principal del pa\xEDs m\xE1s peque\xF1o del mundo."],["venecia","Plaza de San Marcos, Venecia","Italia","IT",45.43428,12.33846,16384,"4/43/Piazza_san_marco_%E2%80%93_Panorama_%28Greg_Zaal_and_Rico_Cilliers_via_Poly_Haven%29.jpg","Greg Zaal y Rico Cilliers","CC0","La ciudad se reparte en m\xE1s de cien islas unidas por puentes."],["berlin","Puerta de Brandeburgo, Berl\xEDn","Alemania","DE",52.51631,13.37809,7296,"4/40/2024-03-19_192645_Berlin_Brandenburger_Tor.jpg","Tim Rademacher","CC BY-SA 4.0","Durante casi treinta a\xF1os qued\xF3 encerrada junto al Muro."],["bruselas","Grand-Place, Bruselas","B\xE9lgica","BE",50.84668,4.35269,8704,"6/6a/Grand-Place%2C_Brussels%2C_photosphere.jpg","Sdkb","CC BY-SA 4.0","Cada dos veranos la cubren con una alfombra de flores gigante."],["santorini","Imerovigli, Santorini","Grecia","GR",36.43105,25.42463,1e4,"b/b3/Imerovigli_Panoramic_360_View_-_Santorini.jpg","Anna Tsolidou","CC BY-SA 4.0","La bah\xEDa es el cr\xE1ter de un volc\xE1n que se hundi\xF3 en el mar."],["reikiavik","Hallgr\xEDmskirkja, Reikiavik","Islandia","IS",64.14251,-21.92743,5760,"d/d3/Hallgr%C3%ADmskirkja_Reykjavik_Iceland_360_degree_panorama_2026-02-08_08-00-31_1.jpg","G. Edward Johnson","CC BY 4.0","La fachada imita las columnas de basalto de los volcanes."],["geysir","G\xE9iser Strokkur","Islandia","IS",64.31276,-20.30035,5760,"8/8d/Strokkur_Geysir_Iceland_360_degree_panorama_2026-02-06_07-59-00_1.jpg","G. Edward Johnson","CC BY 4.0","La palabra g\xE9iser viene de aqu\xED: de Geysir, su vecino."],["alpes","Gornergrat, frente al Cervino","Suiza","CH",45.98219,7.78225,19218,"4/48/Gornergrat_360_Grad_Panorama.jpg","Daniel Reust","CC BY-SA 4.0","Se llega en un tren cremallera que sube hasta los 3.089 metros."],["bombay","Puerta de la India, Bombay","India","IN",18.9225,72.8341,6528,"b/bc/Pano-20230403-Gateway-of-India.jpg","Fuzheado","CC BY-SA 4.0","Se levant\xF3 para recordar la visita del rey Jorge V en 1911."],["katmandu","Swayambhunath, Katmand\xFA","Nepal","NP",27.71626,85.28392,8704,"4/4e/Swayambhunath_Area_01_360.jpg","Acharya Bipin","CC BY-SA 4.0","Lo llaman el templo de los monos, y se entiende al llegar."],["ruta66","Roy\u2019s Motel, Ruta 66","Estados Unidos","US",34.55858,-115.74333,5760,"0/07/360_degree_panorama_Roys_Motel_Amboy_CA_2026-04-05_12-43-59_1.jpg","G. Edward Johnson","CC BY 4.0","Est\xE1 en Amboy, un pueblo casi vac\xEDo del desierto de Mojave."],["washington","Monumento a Lincoln, Washington","Estados Unidos","US",38.8892,-77.05007,6720,"e/ed/Lincoln_Memorial_Interior%2C_360_degrees_%28acf47c1c-9601-4b1b-9225-cf25f6a89bf9%29.jpg","NPS","dominio p\xFAblico","En esta escalinata dijo Martin Luther King que ten\xEDa un sue\xF1o."],["canon","Gran Ca\xF1\xF3n del Colorado","Estados Unidos","US",36.04419,-111.82615,5376,"8/8a/Grand_Canyon_National_Park-_Desert_View_Point_and_Watchtower.jpg","Grand Canyon NPS","CC BY 2.0","Mide unos 446 kil\xF3metros de largo."],["niagara","Cataratas del Ni\xE1gara","Canad\xE1","CA",43.0796,-79.07825,5760,"e/e9/360_photo_between_Horseshoe_and_American_Falls_Niagara_Falls_Canada_2025-09-06_19-12-46_1.jpg","G. Edward Johnson","CC BY 4.0","El agua hace de frontera entre Canad\xE1 y Estados Unidos."],["mexico","Z\xF3calo, Ciudad de M\xE9xico","M\xE9xico","MX",19.43275,-99.13332,12e3,"b/b4/Panorama_esf%C3%A9rico_de_la_Plaza_de_la_Constituci%C3%B3n_de_la_Ciudad_de_M%C3%A9xico.jpg","ProtoplasmaKid","CC BY-SA 4.0","Debajo est\xE1n los restos de Tenochtitlan, la capital azteca."],["teotihuacan","Pir\xE1mides de Teotihuac\xE1n","M\xE9xico","MX",19.69899,-98.84415,6528,"0/06/Teotihuacan_Mexico_20251126_panorama_360.jpg","Fuzheado","CC0","Cuando llegaron los aztecas ya llevaba siglos abandonada."],["iguazu","Cataratas del Iguaz\xFA","Brasil y Argentina","BR",-25.69098,-54.43704,7168,"f/f5/Cataratas_do_Igua%C3%A7u_-_Panorama_360.jpg","Ricardo de Sampaio Dagnino","CC BY-SA 4.0","Son unos 275 saltos de agua en fila."],["cabo","Monta\xF1a de la Mesa, Ciudad del Cabo","Sud\xE1frica","ZA",-33.95855,18.40561,16384,"d/da/Table_mountain_1_%E2%80%93_Panorama_%28Greg_Zaal_and_Rico_Cilliers_via_Poly_Haven%29.jpg","Greg Zaal y Rico Cilliers","CC0","A la nube que la cubre la llaman el mantel."],["muralla","Gran Muralla, Mutianyu","China","CN",40.4329,116.57,8192,"b/b7/Mutianyu_%E2%80%93_Panorama_%28Greg_Zaal_via_Poly_Haven%29.jpg","Greg Zaal","CC0","Est\xE1s dentro de una de sus torres de vigilancia."],["shanghai","El Bund, Shangh\xE1i","China","CN",31.24168,121.48601,16384,"8/88/Shanghai_bund_%E2%80%93_Panorama_%28Greg_Zaal_via_Poly_Haven%29.jpg","Greg Zaal","CC0","Los rascacielos de enfrente eran campos y almacenes hasta los noventa."],["pekin","Puerta de Zhengyang, Pek\xEDn","China","CN",39.90098,116.39789,16384,"3/3d/Zhengyang_gate_%E2%80%93_Panorama_%28Greg_Zaal_via_Poly_Haven%29.jpg","Greg Zaal","CC0","Est\xE1 al sur de Tiananm\xE9n, en el eje de la Ciudad Prohibida."],["tokio","Shinjuku, Tokio","Jap\xF3n","JP",35.69186,139.70128,4992,"3/3d/360_panorama_-_Japan_-_Shinjuku_Station_-_east_exit_-_Nov_1_2016.jpg","nesnad","CC BY-SA 3.0","Es la estaci\xF3n con m\xE1s viajeros del mundo."],["retiro","Parque del Retiro, Madrid","Espa\xF1a","ES",40.41721,-3.6831,5760,"f/fc/360_panorama_Monument_to_Alfonso_XII_Madrid_2026-08-15_04-29-59_1.jpg","G. Edward Johnson","CC BY 4.0","El monumento que mira al estanque es el de Alfonso XII."],["sol","Puerta del Sol, Madrid","Espa\xF1a","ES",40.4169,-3.70262,5660,"4/4b/Mapillary_%28brnojom78tgxkhnpwfg7n9%29_%28ccossio%29_2017-05-19_05H27M24S000.jpg","ccossio","CC BY-SA 4.0","En Nochevieja, de aqu\xED salen las doce campanadas."],["moscu","Catedral de San Basilio, Mosc\xFA","Rusia","RU",55.75278,37.62367,5760,"0/05/Mapillary_%28maxfromh%29_2020-07-01_05H16M14S000_%28266815358527665_at_qc19xszhiv5ttybu453get_with_GoPro_GoPro_Max%29.jpg","maxfromh","CC BY-SA 4.0","La mand\xF3 construir Iv\xE1n el Terrible en el siglo XVI."],["amsterdam","Canales de \xC1msterdam","Pa\xEDses Bajos","NL",52.37463,4.88807,8e3,"3/33/Mapillary_%28MOhnWRiMH9YywAA_l23Ydg%29_%28amsterdam%29_2016-08-17_05H57M48S454.jpg","amsterdam","CC BY-SA 4.0","Tiene m\xE1s de mil puentes y m\xE1s bicis que habitantes."],["bangkok","Columpio Gigante, Bangkok","Tailandia","TH",13.752,100.50132,7680,"7/76/Mapillary_%28JIgtm4r7flTEpoxc28sjDG%29_%28mapconcierge%29_2024-12-18_02H00M32S034.jpg","mapconcierge","CC BY-SA 4.0","Los valientes se columpiaban en \xE9l para atrapar una bolsa de monedas."],["habana","Gran Teatro, La Habana","Cuba","CU",23.13627,-82.35962,5660,"a/a7/Mapillary_16H47M30S000_La_Habana_cu_%28_0ELnhDot6i_VZAi5SR1sA%2C_469586530822344%29_%28gyllen%29_2016-12-20.jpg","gyllen","CC BY-SA 4.0","Es la sede del Ballet Nacional de Cuba, al lado del Capitolio."],["times","Times Square, Nueva York","Estados Unidos","US",40.75851,-73.98558,5760,"7/74/Mapillary_%2850GnIhPjvNzgDSRtlBMafH%29_%28CartographDots%29_2022-06-28_12H31M20S000.jpg","CartographDots","CC BY-SA 4.0","En Nochevieja baja aqu\xED una bola luminosa, seis horas m\xE1s tarde que en Espa\xF1a."],["machu","Machu Picchu","Per\xFA","PE",-13.16339,-72.54451,4096,"b/b0/Mapillary_%2838thnbClp0kOZUc5WNDfYK%29_%28jaderbavaresco%29_2023-12-29_09H43M52S178_%287324758794221145_via_GoPro_GoPro_Max%29.jpg","jaderbavaresco","CC BY-SA 4.0","Las piedras encajan sin cemento."],["everest","Campo base del Everest","Nepal","NP",28.00443,86.85711,7680,"8/84/Mapillary_%28gallimaps%29_2024-04-30_06H50M25S000_%281133332504454607_at_rRikwTcQ7W9zA8F5x4SpIe_with_Labpano_Pilot_Era%29.jpg","gallimaps","CC BY-SA 4.0","Est\xE1 a m\xE1s de 5.300 metros: aqu\xED falta la mitad del aire."]],Qc=y1.map(([n,t,e,i,s,r,a,o,l,c,h])=>({k:n,n:t,c:e,cc:i,la:s,lo:r,w:a,u:o,by:l,lic:c,fact:h})),Hn=Object.fromEntries(Qc.map(n=>[n.k,n])),Em="https://upload.wikimedia.org/wikipedia/commons/",Tm=(n,t)=>{let e=Hn[n];return e&&(t?`${Em}thumb/${e.u}/${t}px-${e.u.slice(5)}`:Em+e.u)},jc=Math.PI/180,b1=(n,t,e,i)=>{let s=Math.sin((e-n)*jc/2)**2+Math.cos(n*jc)*Math.cos(e*jc)*Math.sin((i-t)*jc/2)**2;return 12742*Math.asin(Math.min(1,Math.sqrt(s)))},hd=n=>n==null?0:Math.min(5e3,Math.round(5e3*Math.exp(-Math.max(0,n-25)/2e3))),Am=n=>n<1?"en el sitio exacto":`a ${Ir(n<100?Math.round(n):Math.round(n/10)*10)} km`,Ir=n=>String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g,n<1e4?"":".");function Rm(n,t=Math.random){let e=[],i=new Set,s=()=>{let r=Qc.map(a=>a.k).filter(a=>!e.includes(a)&&!n.includes(a));for(let a=r.length-1;a>0;a--){let o=t()*(a+1)|0;[r[a],r[o]]=[r[o],r[a]]}n.push(...r)};for(;e.length<5;){let r=n.findIndex(o=>Hn[o]&&!i.has(Hn[o].cc));r<0&&(s(),r=n.findIndex(o=>Hn[o]&&!i.has(Hn[o].cc)));let a=n.splice(r,1)[0];i.add(Hn[a].cc),e.push(a)}return e}var cd=(n,t,e)=>Math.max(t,Math.min(e,Number.isFinite(+n)?+n:0)),th=class{constructor({ids:t,bots:e=[],places:i,startAt:s,now:r,emit:a,keep:o,save:l}){if(Object.assign(this,{places:i,startAt:s,now:r,emit:a,save:l,bots:new Set(e)}),this.traps=new Map,this.k=new Map(t.map((c,h)=>[c,{id:c,km:[],ms:[],g:null,ok:!1,skill:(h*.618+.3)%1,fin:0}])),o){this.i=o.i,this.ph=o.ph,this.from=o.from,this.until=o.until;for(let[c,h,d,u,p]of o.k){let m=this.k.get(c);m&&Object.assign(m,{km:h,ms:d,g:u,ok:p})}}else this.i=0,this.ph="look",this.from=s,this.until=s+45e3;this.plan()}dump(){return{i:this.i,ph:this.ph,from:this.from,until:this.until,k:[...this.k.values()].map(t=>[t.id,t.km,t.ms,t.g,t.ok])}}get P(){return Hn[this.places[this.i]]}plan(){for(let t of this.bots){let e=this.k.get(t);if(!e||e.ok)continue;let i=Math.random()<.3+e.skill*.6?this.P:Qc[Math.random()*Qc.length|0],s=(1.2-e.skill)*9*Math.random(),r=Math.random()*6.3;e.at=this.from+6e3+Math.random()*22e3,e.pg=[cd(i.la+Math.sin(r)*s,-55,75),i.lo+Math.cos(r)*s]}}pos(){}handle(t,e){let i=this.k.get(t);!i||e.t!=="pin"||e.i!==this.i||this.ph!=="look"||i.ok||this.now()<this.from||(i.g=[+cd(e.la,-85,85).toFixed(4),+(((cd(e.lo,-1e4,1e4)+180)%360+360)%360-180).toFixed(4)],e.ok&&(i.ok=!0,i.at2=this.now(),this.dirty=!0))}tot(t){return t.km.reduce((e,i)=>e+hd(i),0)}order(){return[...this.k.values()].sort((t,e)=>this.tot(e)-this.tot(t)||t.ms.reduce((i,s)=>i+s,0)-e.ms.reduce((i,s)=>i+s,0))}snap(t){let e=this.now();if(!t&&!this.dirty&&e-(this.ls||0)<1e3)return null;this.ls=e,this.dirty=!1;let i={t:"s",T:e,i:this.i,ph:this.ph,from:this.from,until:this.until,k:[...this.k.values()].filter(s=>s.ok||this.ph==="show").map(s=>s.id)};return this.ph==="show"&&(i.g=[...this.k.values()].filter(s=>s.g).map(s=>[s.id,...s.g,Math.round(s.km[this.i]*10)/10])),i}close(){let t=this.P;for(let e of this.k.values()){for(!e.g&&this.bots.has(e.id)&&(e.g=e.pg);e.km.length<this.i;)e.km.push(null),e.ms.push(45e3);e.km[this.i]=e.g?b1(...e.g,t.la,t.lo):null,e.ms[this.i]=e.ok&&e.at2?e.at2-this.from:45e3}}over(t,e){if(this.ph==="look"){for(let a of this.bots){let o=this.k.get(a);o&&!o.ok&&o.at&&t>o.at&&(o.g=o.pg,o.ok=!0,o.at2=t,this.dirty=!0)}let i=[...this.k.values()],s=i.filter(a=>!this.bots.has(a.id)),r=(s.length?s:i).filter(a=>!a.ok&&(this.bots.has(a.id)||e(a.id)));t>this.from+3e3&&!r.length&&(this.until=Math.min(this.until,t+900)),t>=this.until+(r.length?400:0)&&(this.close(),this.ph="show",this.from=t,this.until=t+1e4,this.dirty=!0,this.save?.())}else if(t>=this.until){if(this.i>=this.places.length-1)return!0;this.i++,this.ph="look",this.from=t+700,this.until=this.from+45e3;for(let i of this.k.values())i.g=null,i.ok=!1,i.at=i.at2=0;this.plan(),this.dirty=!0,this.save?.()}return!1}result(){this.ph==="look"&&[...this.k.values()].some(r=>r.g)&&this.close();let t=r=>r.km.filter(a=>a!=null),e=Math.max(1,...[...this.k.values()].map(r=>r.km.length)),i=r=>Math.round(this.tot(r)/(50*e)),s=r=>r.reduce((a,o)=>a+o,0);return{rows:this.order().map(r=>({id:r.id,ok:t(r).length>0,n:`${i(r)} %`,txt:`${i(r)} % de punter\xEDa`,dist:r.km.map(a=>a==null?"sin marcar":`${Ir(a<100?a:Math.round(a/10)*10)} km`)})),last:"Que otro conduzca a la vuelta",pool:[["Chincheta de oro","Clav\xF3 # a menos de 100 km",r=>t(r).filter(a=>a<100).length,1,r=>r===1?"un sitio":`${r} sitios`],["Br\xFAjula rota","Fall\xF3 un sitio por # km",r=>Math.round(Math.max(0,...t(r))),7e3,Ir],["Taxista nato","Contest\xF3 en # segundos de media",r=>t(r).length===e&&e>1?60-s(r.ms)/e/1e3:0,25,r=>Math.round(60-r)],["Hasta el \xFAltimo segundo","Se lo pens\xF3 # segundos de media",r=>t(r).length?Math.round(s(r.ms)/r.ms.length/1e3):0,25],["Kil\xF3metros gratis","# km de error entre todos los sitios",r=>Math.round(s(t(r))),12e3,Ir]]}}};var Pr=new Map,M1=n=>new Promise(t=>setTimeout(t,n));async function S1(n,t){for(let e=0;e<4;e++){try{let i=await fetch(e%2?Tm(n,t):`/api/geo/${n}/${t}`);if(i.ok)return await createImageBitmap(await i.blob())}catch{}await M1(500*e)}throw Error("foto")}function Ja(n,t){let e=n+t;if(!Pr.has(e)){let i=S1(n,t);i.catch(()=>Pr.delete(e)),Pr.set(e,i)}return Pr.get(e)}function ud(n=[]){for(let[t,e]of Pr)n.some(i=>t.startsWith(i))||(Pr.delete(t),e.then(i=>i.close?.(),()=>{}))}var w1=`#version 300 es
precision highp float;in vec2 p;out vec4 o;uniform sampler2D t;uniform vec4 v;uniform float a;
void main(){vec3 d=normalize(vec3(p.x*v.w*v.z,p.y*v.z,-1.));float c=cos(v.y),s=sin(v.y);d=vec3(d.x,d.y*c-d.z*s,d.y*s+d.z*c);float l=atan(d.x,-d.z)+v.x;o=vec4(texture(t,vec2(l*.15915494+.5,.5-asin(clamp(d.y,-1.,1.))*.31830989)).rgb*a,1.);}`,eh=class{constructor(t,{fov:e=74,spin:i=0,touch:s=!0,onLook:r}={}){Object.assign(this,{cv:t,fov:e,spin:i,yaw:0,pitch:0,vy:0,vp:0,a:0,ready:!1,dirty:!0,onLook:r});let a=this.g=t.getContext("webgl2",{antialias:!1,alpha:!1,powerPreference:"high-performance"});if(!a)return;let o=(h,d)=>{let u=a.createShader(h);return a.shaderSource(u,d),a.compileShader(u),u},l=a.createProgram();a.attachShader(l,o(a.VERTEX_SHADER,`#version 300 es
out vec2 p;void main(){p=vec2((gl_VertexID<<1)&2,gl_VertexID&2)*2.-1.;gl_Position=vec4(p,0.,1.);}`)),a.attachShader(l,o(a.FRAGMENT_SHADER,w1)),a.linkProgram(l),a.useProgram(l),this.uv=a.getUniformLocation(l,"v"),this.ua=a.getUniformLocation(l,"a"),this.max=a.getParameter(a.MAX_TEXTURE_SIZE);let c=a.createTexture();a.bindTexture(a.TEXTURE_2D,c);for(let[h,d]of[[a.TEXTURE_WRAP_S,a.REPEAT],[a.TEXTURE_WRAP_T,a.CLAMP_TO_EDGE],[a.TEXTURE_MIN_FILTER,a.LINEAR],[a.TEXTURE_MAG_FILTER,a.LINEAR]])a.texParameteri(a.TEXTURE_2D,h,d);s&&this.touch()}async show(t,e=0,i=0){if(this.k=t,this.ready=!1,this.a=0,this.yaw=e,this.pitch=0,this.vy=this.vp=0,this.dirty=!0,!!this.g)for(let s of i?[1920,3840,0]:[1920,3840])try{let r=await Ja(t,s);if(this.k!==t||this.dead||r.width>this.max)return;let a=this.g;a.texImage2D(a.TEXTURE_2D,0,a.RGB,a.RGB,a.UNSIGNED_BYTE,r),this.ready=!0,this.dirty=!0}catch{if(this.k!==t)return}}touch(){let t=this.cv,e=new Map,i=0,s=0,r=()=>2*Math.tan(this.fov*Math.PI/360)/t.clientHeight;t.addEventListener("pointerdown",o=>{try{t.setPointerCapture(o.pointerId)}catch{}e.set(o.pointerId,[o.clientX,o.clientY]),i=0,this.held=!0,this.vy=this.vp=0}),t.addEventListener("pointermove",o=>{let l=e.get(o.pointerId);if(!l)return;let c=performance.now(),h=Math.max(.008,(c-s)/1e3);s=c;let d=r()/e.size,u=(o.clientX-l[0])*d,p=(o.clientY-l[1])*d;if(this.turn(-u,p),e.size===1&&(this.vy=this.vy*.5-u/h*.5,this.vp=this.vp*.5+p/h*.5),e.set(o.pointerId,[o.clientX,o.clientY]),e.size===2){let[m,x]=[...e.values()],f=Math.hypot(m[0]-x[0],m[1]-x[1]);i&&this.zoom(i/f),i=f}this.spin=0,this.onLook?.()});let a=o=>{e.delete(o.pointerId),i=0,e.size||(this.held=!1,performance.now()-s>80&&(this.vy=this.vp=0))};t.addEventListener("pointerup",a),t.addEventListener("pointercancel",a),t.addEventListener("wheel",o=>{o.preventDefault(),this.zoom(1+Math.sign(o.deltaY)*.08)},{passive:!1})}zoom(t){this.fov=Math.max(28,Math.min(100,this.fov*t)),this.dirty=!0}turn(t,e){this.yaw+=t,this.pitch=Math.max(-1.45,Math.min(1.45,this.pitch+e)),this.dirty=!0}frame(t){let e=this.g,i=this.cv;if(!e)return;let s=Math.min(2,devicePixelRatio||1),r=Math.round(i.clientWidth*s),a=Math.round(i.clientHeight*s);if(!(!r||!a)){if((i.width!==r||i.height!==a)&&(i.width=r,i.height=a,this.dirty=!0),!this.held&&Math.abs(this.vy)+Math.abs(this.vp)>.01){this.turn(this.vy*t,this.vp*t);let o=Math.exp(-t*4.5);this.vy*=o,this.vp*=o}this.spin&&(this.yaw+=this.spin*t,this.dirty=!0),this.ready&&this.a<1&&(this.a=Math.min(1,this.a+t*3),this.dirty=!0),!this.ready&&this.a&&(this.a=0,this.dirty=!0),this.dirty&&(this.dirty=!1,e.viewport(0,0,r,a),e.uniform4f(this.uv,this.yaw,this.pitch,Math.tan(this.fov*Math.PI/360),r/a),e.uniform1f(this.ua,this.a),e.drawArrays(e.TRIANGLES,0,3))}}dispose(){this.dead=!0,this.g?.getExtension("WEBGL_lose_context")?.loseContext()}};var Mn=Math.PI*2,E1=["#fbe9bd","#dfe79b","#f6cf92","#f3bfae","#cfe0b4"],T1="#8fc7cf",Cm,dd=()=>Cm||=fetch("/world.json").then(n=>n.json()).catch(n=>{throw Cm=null,n}),Ls=n=>(n+180)/360,Dr=n=>.5-Math.log(Math.tan(Math.PI/4+Math.max(-85,Math.min(85,n))*Math.PI/360))/Mn,A1=n=>(Math.atan(Math.exp((.5-n)*Mn))*2-Math.PI/2)*180/Math.PI,Lr=(n,t,e)=>Math.max(t,Math.min(e,n));function Im(n,t){let e=new Path2D,i=[9e9,9e9,-9e9,-9e9];for(let s of n){let r=0,a=0;for(let o=0;o<s.length;o+=2){r+=s[o],a+=s[o+1];let l=Ls(r/t)*4096,c=Dr(a/t)*4096;o?e.lineTo(l,c):e.moveTo(l,c),l<i[0]&&(i[0]=l),c<i[1]&&(i[1]=c),l>i[2]&&(i[2]=l),c>i[3]&&(i[3]=c)}e.closePath()}return{p:e,b:i}}var ih,Pm,R1=n=>{ih||(ih=n.C.map(t=>({cc:t[0],n:t[1],x:Ls(t[2])*4096,y:Dr(t[3])*4096,a:Math.sqrt(t[4]),c:E1[t[5]],lo:Im(t[6],20),hr:t[7]})).sort((t,e)=>e.a-t.a),Pm=n.T.map(t=>({n:t[0],x:Ls(t[1])*4096,y:Dr(t[2])*4096,r:t[3],cap:t[4]})).sort((t,e)=>e.r-t.r))},nh=class n{constructor(t,{pick:e=null,big:i=1,small:s=1}={}){Object.assign(this,{cv:t,pick:e,big:i,small:s,x:.53,y:.4,z:0,marks:[],target:null,dirty:!0,t:0}),this.c=t.getContext("2d"),dd().then(r=>{R1(r),this.ok=!0,this.dirty=!0},()=>{}),e&&this.touch()}size(){let t=this.cv,e=Math.min(2,devicePixelRatio||1),i=t.clientWidth,s=t.clientHeight;if(i&&(this.W!==i||this.H!==s||this.r!==e)){let r=this.W;if(this.W=i,this.H=s,this.r=e,t.width=Math.round(i*e),t.height=Math.round(s*e),(!r||!this.z)&&(this.z=this.min()),this.lim(),this.dirty=!0,this.refit){let a=this.refit;this.fit(...a)}}return i>0}min(){return Math.max(this.W*this.small,this.H/.62)}lim(){this.z=Lr(this.z,this.min(),9e4);let t=this.H/2/this.z;this.y=t*2>.7?.41:Lr(this.y,.06+t,.76-t),this.x-=Math.floor(this.x)}home(){this.an=null,this.refit=null,this.x=.53,this.y=.4,this.W&&(this.z=this.min(),this.lim()),this.dirty=!0}to(t,e,i,s=.9){this.an={x0:this.x,y0:this.y,z0:this.z,x:this.x+((t-this.x+1.5)%1+1)%1-.5,y:e,z:i,t:0,d:s}}fit(t,e=[40,40,40,40],i=7e3,s=1.1){if(this.refit=[t,e,i,0],!this.W||!t.length)return;let r=Ls(t[0][1]),a=9,o=9,l=-9,c=-9;for(let[p,m]of t){let x=Ls(m);x+=Math.round(r-x);let f=Dr(p);a=Math.min(a,x),l=Math.max(l,x),o=Math.min(o,f),c=Math.max(c,f)}let h=this.W-e[1]-e[3],d=this.H-e[0]-e[2],u=Lr(Math.min(h/Math.max(1e-6,l-a),d/Math.max(1e-6,c-o)),Math.min(this.min(),1e9),i);this.to((a+l)/2+(e[1]-e[3])/2/u,(o+c)/2+(e[2]-e[0])/2/u,u,s),s||(Object.assign(this,{x:this.an.x,y:this.an.y,z:u}),this.an=null,this.lim())}zoom(t,e=this.W/2,i=this.H/2){this.an=this.refit=null;let s=Lr(this.z*t,this.min(),9e4),r=this.x+(e-this.W/2)/this.z,a=this.y+(i-this.H/2)/this.z;this.z=s,this.x=r-(e-this.W/2)/s,this.y=a-(i-this.H/2)/s,this.lim(),this.dirty=!0}step(t){this.refit=null,this.to(this.x,this.y,Lr(this.z*t,this.min(),9e4),.3)}at(t,e){return[A1(this.y+(e-this.H/2)/this.z),((this.x+(t-this.W/2)/this.z)%1+1)%1*360-180]}touch(){let t=this.cv,e=new Map,i=0,s=0,r=0,a=!1,o=[0,0],l=0,c=0,h=u=>{let p=t.getBoundingClientRect();return[u.clientX-p.left,u.clientY-p.top]};t.addEventListener("pointerdown",u=>{try{t.setPointerCapture(u.pointerId)}catch{}e.size?a=!0:(s=0,a=!1,r=performance.now()),e.set(u.pointerId,h(u)),i=0,this.an=this.gl=null}),t.addEventListener("pointermove",u=>{let p=e.get(u.pointerId);if(!p)return;let m=h(u),x=m[0]-p[0],f=m[1]-p[1];if(s+=Math.hypot(x,f),e.set(u.pointerId,m),s<7&&!a){e.set(u.pointerId,m),this.x-=0;return}let g=1/this.z/e.size,v=performance.now(),y=Math.max(8,v-l);if(l=v,this.refit=null,this.x-=x*g,this.y-=f*g,o=[o[0]*.5-x/y*.5,o[1]*.5-f/y*.5],e.size===2){let[b,S]=[...e.values()],M=Math.hypot(b[0]-S[0],b[1]-S[1]);i&&this.zoom(M/i,(b[0]+S[0])/2,(b[1]+S[1])/2),i=M}this.lim(),this.dirty=!0});let d=u=>{let p=e.get(u.pointerId);if(!p||(e.delete(u.pointerId),i=0,e.size))return;let m=performance.now();if(u.type==="pointerup"&&!a&&s<7&&m-r<600)if(m-c<280){c=0;let[x,f]=this.at(...p);this.to(Ls(f),Dr(x),Math.min(9e4,this.z*2.6),.35)}else c=m,this.pick(...this.at(...p));else!a&&m-l<60&&(this.gl=o);o=[0,0]};t.addEventListener("pointerup",d),t.addEventListener("pointercancel",d),t.addEventListener("wheel",u=>{u.preventDefault(),this.zoom(Math.exp(-u.deltaY*(u.ctrlKey?.01:.0022)),...h(u))},{passive:!1})}spread(){let t=this.marks.filter(a=>a.im||a.dot===void 0),e=this.big*(t.some(a=>a.name)?58:42);for(let a of t)a.dx=0,a.dy=0;if(t.length<2)return;let i=t.map(a=>[this.sx(a.lo),this.sy(a.la)]),s=this.z,r=this.target&&[this.sx(this.target.lo),this.sy(this.target.la)];for(let a=0;a<60;a++)for(let o=0;o<t.length;o++){for(let l=o+1;l<t.length;l++){let c=t[o],h=t[l],d=i[o][0]+c.dx-i[l][0]-h.dx,u=i[o][1]+c.dy-i[l][1]-h.dy,p=Math.hypot(d,u);if(p>=e)continue;if(p<.5){let x=(o*7+l*3)%12/12*Mn;d=Math.cos(x),u=Math.sin(x),p=1}let m=(e-p)/2/p*.6;c.dx+=d*m,c.dy+=u*m,h.dx-=d*m,h.dy-=u*m}if(r){let l=t[o],c=i[o][0]+l.dx-r[0],h=i[o][1]+l.dy-e*.55-r[1]+e*.4,d=Math.hypot(c,h)||1;if(d<e*1.05){let u=(e*1.05-d)/d*.5;l.dx+=(c||1)*u,l.dy+=h*u}}}}sx(t){let e=Ls(t)-this.x;return e-=Math.round(e),this.W/2+e*this.z}sy(t){return this.H/2+(Dr(t)-this.y)*this.z}frame(t){if(!this.size())return;this.t+=t;let e=this.an;if(e){e.t=Math.min(1,e.t+t/e.d);let s=e.t<.5?4*e.t**3:1-(2-2*e.t)**3/2,r=e.z0*(e.z/e.z0)**s,a=Math.abs(e.z-e.z0)<1?s:(1/e.z0-1/r)/(1/e.z0-1/e.z);this.z=r,this.x=e.x0+(e.x-e.x0)*a,this.y=e.y0+(e.y-e.y0)*a,this.lim(),this.dirty=!0,e.t>=1&&(this.an=null,this.spread())}if(this.gl){this.x+=this.gl[0]/this.z*t*1e3,this.y+=this.gl[1]/this.z*t*1e3;let s=Math.exp(-t*6);this.gl=[this.gl[0]*s,this.gl[1]*s],Math.hypot(...this.gl)<.02&&(this.gl=null),this.lim(),this.dirty=!0}for(let s of this.marks)s.u<1&&(s.u=Math.min(1,s.u+Math.max(0,t-(s.w>0?t:0))*3.2),s.w>0&&(s.w-=t),this.dirty=!0);let i=this.target;i&&(i.w>0?i.w-=t:i.u=Math.min(1,(i.u||0)+t*2.4),this.dirty=!0),this.dirty&&(this.dirty=!1,this.draw())}draw(){let{c:t,W:e,H:i,r:s,z:r,big:a}=this;if(t.setTransform(s,0,0,s,0,0),t.fillStyle=T1,t.fillRect(0,0,e,i),!this.ok)return;let o=r/4096,l=r>2600,c=(this.x-e/2/r)*4096,h=(this.x+e/2/r)*4096,d=(this.y-i/2/r)*4096,u=(this.y+i/2/r)*4096,p=[];for(let x=Math.floor(c/4096)-1;x<=Math.floor(h/4096);x++)p.push(x);t.lineJoin="round";for(let x of p){t.setTransform(s*o,0,0,s*o,(x*4096-c)*o*s,-d*o*s),t.lineWidth=(l?1:.7)/o,t.strokeStyle="rgba(94,84,52,.55)";for(let f of ih){let g=f.lo.b,v=x*4096;if(g[0]+v>h||g[2]+v<c||g[1]>u||g[3]<d)continue;let y=l?f.hi||=Im(f.hr,100):f.lo;t.fillStyle=f.c,t.fill(y.p),t.stroke(y.p)}}t.setTransform(s,0,0,s,0,0),this.labels(p,o,c,d);let m=this.target;if(m&&m.u>0)for(let x of this.marks){if(x.u<1||x.noline)continue;let[f,g]=[this.sx(x.lo),this.sy(x.la)],v=this.sx(m.lo),y=this.sy(m.la),b=m.lo-x.lo;b-=Math.round(b/360)*360,v=f+b/360*r;let S=Math.min(1,m.u);t.beginPath(),t.moveTo(v,y),t.lineTo(v+(f-v)*S,y+(g-y)*S),t.lineWidth=2.4*a,t.setLineDash([7*a,6*a]),t.strokeStyle=x.c||"#1b1512",t.stroke(),t.setLineDash([])}for(let x of this.marks)this.pin(x);m&&m.u>0&&this.star(m)}pin(t){if(!(t.u>0))return;let{c:e,big:i}=this,s=t.u,r=1+2.2*(s-1)**3+1.2*(s-1)**2,a=this.sx(t.lo),o=this.sy(t.la);if(t.dot!==void 0){e.beginPath(),e.arc(a,o,5*i,0,Mn),e.fillStyle=t.c,e.fill(),e.lineWidth=1.5*i,e.strokeStyle="#fff",e.stroke();return}let l=(t.r||18)*i*Math.max(.01,r),c=a+(t.dx||0),h=o+(t.dy||0)-l*1.5-(1-s)*60*i;e.beginPath(),e.arc(a,o,3.2*i,0,Mn),e.fillStyle="#1b1512",e.fill(),e.beginPath();let d=Math.atan2(o-h,a-c),u=.62;e.moveTo(c+Math.cos(d-u)*l,h+Math.sin(d-u)*l),e.lineTo(a,o),e.lineTo(c+Math.cos(d+u)*l,h+Math.sin(d+u)*l),e.fillStyle=t.c,e.fill(),e.beginPath(),e.arc(c,h,l,0,Mn),e.fillStyle=t.c,e.fill(),e.lineWidth=1.4*i,e.strokeStyle="rgba(27,21,18,.55)",e.stroke(),t.im&&(e.save(),e.beginPath(),e.arc(c,h,l*.86,0,Mn),e.clip(),e.drawImage(t.im,c-l*.86,h-l*.86,l*1.72,l*1.72),e.restore()),t.name&&(e.font=`800 ${13*i}px "Figtree Variable",sans-serif`,e.textAlign="center",e.lineWidth=4*i,e.lineJoin="round",e.strokeStyle="rgba(255,250,235,.95)",e.strokeText(t.name,c,h-l-5*i),e.fillStyle="#1b1512",e.fillText(t.name,c,h-l-5*i))}star(t){let{c:e,big:i}=this,s=t.u,r=this.sx(t.lo),a=this.sy(t.la),o=1+2.7*(s-1)**3+1.7*(s-1)**2,l=this.t*.9%1;s>=1&&(e.beginPath(),e.arc(r,a,(12+26*l)*i,0,Mn),e.lineWidth=3*i,e.strokeStyle=`rgba(228,65,47,${.75*(1-l)})`,e.stroke());let c=16*i*Math.max(.01,o);e.beginPath(),e.arc(r,a,c,0,Mn),e.fillStyle="#e4412f",e.fill(),e.lineWidth=3*i,e.strokeStyle="#fff",e.stroke(),e.beginPath();for(let h=0;h<10;h++){let d=h*Math.PI/5-Math.PI/2,u=c*(h%2?.28:.66);e.lineTo(r+Math.cos(d)*u,a+Math.sin(d)*u)}e.closePath(),e.fillStyle="#ffd23f",e.fill()}labels(t,e,i,s){let{c:r,W:a,H:o,big:l}=this,c=[],h=this.z/l,d=(m,x,f,g)=>{if(m<-f||x<0||m>a+f||x>o)return!0;for(let v of c)if(Math.abs(v[0]-m)*2<v[2]+f&&Math.abs(v[1]-x)*2<v[3]+g)return!0;return c.push([m,x,f,g]),!1};r.textAlign="center",r.textBaseline="middle",r.lineJoin="round";let u=(m,x,f,g,v,y)=>{let b=y*l;r.font=`${g} ${b}px "Figtree Variable",sans-serif`;let S=(u.m[m]??=r.measureText(m).width/b)*b;return d(x,f,S+8*l,b*1.15)?!1:(r.lineWidth=3*l,r.strokeStyle="rgba(255,250,235,.85)",r.strokeText(m,x,f),r.fillStyle=v,r.fillText(m,x,f),!0)};u.m=n.m||={};for(let m of t)for(let x of ih){if(!x.n)continue;let f=x.a*h/360;if(f<17&&h<22e3&&(x.a>1||f<7))break;f>900||u(x.n,(x.x+m*4096-i)*e,(x.y-s)*e,800,"#3a3322",Lr(9+f/16,10,17))}if(h<1500){r.textBaseline="alphabetic";return}let p=72-6.2*Math.log2(h/1500);for(let m of t)for(let x of Pm){if(x.r<p)break;let f=(x.x+m*4096-i)*e,g=(x.y-s)*e;f<-40||f>a+40||g<0||g>o||u(x.n,f,g-9*l,x.cap?700:600,"#5d2417",x.cap?12.5:11.5)&&(r.beginPath(),r.arc(f,g,(x.cap?3:2.3)*l,0,Mn),r.fillStyle=x.cap?"#a92619":"#5d2417",r.fill())}r.textBaseline="alphabetic"}};var fd=n=>{try{navigator.vibrate?.(n)}catch{}},I1=(n,t)=>n%628/100+t*2.1,Lm=(n,t,e)=>{let i={c:ci(n),u:0,...e};return Us(Cn(n,t)).catch(()=>Us(Xn(Wn(n.av||0)))).then(s=>{i.im=s,i.map&&(i.map.dirty=!0)},()=>{}),i},pd=n=>{dd().catch(()=>{}),Ja(n[0],1920).catch(()=>{})},P1=n=>`Foto: ${ii(n.by)}, ${n.lic}, Wikimedia Commons`,Ka=class{constructor(t,{race:e,players:i,me:s,now:r,send:a,code:o,onEnd:l}){Object.assign(this,{race:e,me:s,now:r,send:a,code:o,onEnd:l}),this.P=new Map(i.map(u=>[u.id,u])),this.spect=!e.ids.includes(s),this.i=-1,this.ph="",this.count=9,this.last=performance.now(),this.km=[],this.root=hi(`<div class="race geo"><canvas class="pan"></canvas><div class="gtop"><div class="pips">${e.places.map(()=>"<i></i>").join("")}</div><b class="gt" hidden></b></div><div class="ghint">Arrastra para mirar alrededor</div><div class="gload" hidden>Cargando la foto\u2026</div>
      <section class="gmap"><canvas></canvas><button class="ex" aria-label="Ampliar o reducir el mapa"><svg viewBox="0 0 40 40"><path d="M23 7h10v10M33 7 22 18M17 33H7V23M7 33l11-11"/></svg></button><div class="zm"><button aria-label="Acercar">+</button><button aria-label="Alejar">\u2212</button></div></section><button class="btn gok" disabled></button><section class="rev" hidden></section><div class="big"></div><div class="done" hidden></div><div class="fps" hidden></div><div class="rot"><b>Gira el m\xF3vil</b><span>Se juega en vertical</span></div></div>`),t.append(this.root),this.q=u=>this.root.querySelector(u),this.pano=new eh(this.q(".pan"),{spin:.06,onLook:()=>{this.q(".ghint").classList.add("bye"),this.open(!1)}}),this.map=new nh(this.q(".gmap canvas"),{pick:(u,p)=>this.put(u,p)});for(let u of["touchstart","touchmove"])this.root.addEventListener(u,p=>{p.target.closest("button")||p.preventDefault()},{passive:!1});this.root.addEventListener("contextmenu",u=>u.preventDefault()),this.q(".ex").onclick=()=>this.open();let[c,h]=this.root.querySelectorAll(".zm button");c.onclick=()=>this.map.step(2.4),h.onclick=()=>this.map.step(1/2.4),this.q(".gok").onclick=()=>this.ok(),pd(e.places),this.root.classList.add("pre"),this.label();let d=()=>{this.dead||(this.raf=requestAnimationFrame(d),this.frame())};d()}debug(){this.dbg=!this.dbg,this.q(".fps").hidden=!this.dbg}destroy(){this.dead=!0,cancelAnimationFrame(this.raf),this.pano.dispose(),this.root.remove(),ud()}open(t=!this.wide){this.ph==="show"||this.wide===t||(this.wide=t,this.root.classList.toggle("wide",t))}put(t,e){if(this.ph!=="look"||this.sent||this.spect||this.now()<this.from)return;let i=this.P.get(this.me);this.pin||(this.pin=Lm(i,this.code,{r:20,map:this.map}),this.map.marks=[this.pin]),Object.assign(this.pin,{la:t,lo:e,u:0}),this.map.dirty=!0,Yt("join"),fd(10),this.send({t:"pin",i:this.i,la:t,lo:e}),this.label()}ok(){!this.pin||this.sent||this.ph!=="look"||(this.sent=!0,this.send(this.lastPin={t:"pin",i:this.i,la:this.pin.la,lo:this.pin.lo,ok:!0}),Yt("got"),fd(25),this.open(!1),this.label())}label(){let t=this.q(".gok"),e=this.miss??this.race.ids.length;t.disabled=!this.pin||this.sent,t.classList.toggle("sent",!!this.sent),t.textContent=this.spect?"Entras en la pr\xF3xima prueba":this.sent?e>0?`Marcado. Faltan ${e}`:"Marcado":this.pin?"Estoy aqu\xED":"Toca el mapa para marcar"}msg(t){t.t==="s"&&(this.from=t.from,this.until=t.until,this.miss=this.race.ids.length-t.k.length,(t.i!==this.i||t.ph==="look"&&this.ph==="show")&&this.next(t.i),t.ph==="look"&&t.k.includes(this.me)&&!this.sent&&(this.sent=!0),t.ph==="look"&&this.sent&&this.lastPin?.i===t.i&&!t.k.includes(this.me)&&this.now()-(this.rs||0)>1500&&(this.rs=this.now(),this.send(this.lastPin)),this.label(),t.ph==="show"&&this.ph!=="show"&&t.g&&this.reveal(t.g))}next(t){this.i=t,this.ph="look",this.pin=null,this.sent=!1,this.open(!1),this.root.classList.remove("show"),this.q(".rev").hidden=!0,this.map.marks=[],this.map.target=null,this.map.pick=(i,s)=>this.put(i,s),this.map.home();let e=this.race.places;ud(e.slice(t,t+2)),this.pano.fov=74,this.pano.spin=.06,this.pano.show(e[t],I1(this.race.seed,t)),this.pre=e[t+1],this.root.querySelectorAll(".pips i").forEach((i,s)=>{i.className=s<t?"was":s===t?"on":""}),this.root.classList.toggle("one",t>0)}reveal(t){this.ph="show",this.wide=!1,this.root.classList.remove("wide"),this.root.classList.add("show");let e=Hn[this.race.places[this.i]],i=t.find(c=>c[0]===this.me),s=i?.[3],r=this.map;this.km[this.i]=s??null,r.pick=()=>{},r.marks=t.filter(c=>c[0]!==this.me).map(([c,h,d])=>({la:h,lo:d,c:ci(this.P.get(c)||{n:0,team:-1}),u:1,dot:1,noline:1})),i&&r.marks.push(this.pin&&Math.abs(this.pin.la-i[1])<.01?this.pin:this.pin=Lm(this.P.get(this.me),this.code,{la:i[1],lo:i[2],r:20,map:r})),r.target={la:e.la,lo:e.lo,u:0,w:.9};let a=[...t].sort((c,h)=>c[3]-h[3])[0],o=a?.[0]===this.me&&t.length>1,l=this.q(".rev");l.hidden=!1,l.innerHTML=`<b class="${s!=null&&s<150?"top":""}">${this.spect?ii(e.c):s==null?"Sin marcar":s<1?"\xA1Clavado!":`A ${Am(s).slice(2)}`}</b>${o?"<em>Nadie se ha acercado m\xE1s</em>":""}<h2>${ii(e.n)}</h2><p>${ii(e.c)}. ${ii(e.fact)}</p><small>${P1(e)}</small>`,setTimeout(()=>{if(this.dead||this.ph!=="show")return;let c=l.offsetHeight;r.fit([[e.la,e.lo],...i?[[i[1],i[2]]]:[]],[90,50,c+40,50],5200,1.2)},60),setTimeout(()=>{this.dead||(Yt(s==null?"trap":s<150?"fin":s<1500?"box":"got"),fd(s!=null&&s<150?[60,40,60,40,140]:40))},950)}final(){let t=this.q(".done"),e=this.km.reduce((i,s)=>i+hd(s),0);t.hidden=!1,this.fin=!0,t.innerHTML=`<small>Tu punter\xEDa</small><b>${Math.round(e/50/5)} %</b><div class="tr">${this.km.map(i=>`<i class="${i!=null&&i<150?"on":""}">${i==null?"\u2014":Ir(i)}</i>`).join("")}</div><p>km de error en cada sitio</p><button class="btn" data-a="again">Otra vez</button><button class="btn alt" data-a="exit">Salir</button>`,t.onclick=i=>{let s=i.target.dataset?.a;s&&this.onEnd(s)},Yt("fin")}frame(){let t=performance.now(),e=(t-this.last)/1e3,i=Math.min(.1,e);this.last=t;let s=this.now(),r=(s-this.race.startAt)/1e3,a=Math.max(0,Math.ceil(-r));if(a!==this.count){let d=this.q(".big");a>3?d.firstChild||(d.innerHTML='<div class="sm">Mira y adivina</div>'):a>0?(d.innerHTML=`<div>${a}</div>`,Yt("beep")):(this.root.classList.remove("pre"),d.innerHTML="",this.count<9&&Yt("go")),this.count=a}this.pano.frame(i),this.map.frame(i);let o=this.q(".gt"),l=Math.max(0,Math.ceil((this.until-s)/1e3)),c=this.ph==="look"&&s>=this.from&&r>=0;o.hidden===c&&(o.hidden=!c),c&&this.sec!==l&&(this.sec=l,o.textContent=l,o.classList.toggle("hot",l<=10),l<=5&&l>0&&!this.sent&&Yt("beep"),l===10&&!this.pin&&this.toast());let h=c&&!this.pano.ready;if(this.q(".gload").hidden===h&&(this.q(".gload").hidden=!h),this.pre&&this.pano.ready&&s>this.from+5e3){let d=this.pre;this.pre=null,Ja(d,1920).then(()=>Ja(d,3840)).catch(()=>{})}this.dbg&&(this.ft=(this.ft||16)*.95+e*50,this.q(".fps").textContent=`${Math.round(1e3/this.ft)} fps${this.ping?" \xB7 "+Math.round(this.ping())+" ms":""}`)}toast(){let t=this.q(".ghint");t.textContent="Quedan 10 segundos: marca algo",t.classList.remove("bye"),setTimeout(()=>t.classList.add("bye"),3500)}};function md(n,t,{onExit:e}){let i=["Paquita","Turbo","Curro"].map((x,f)=>({id:"b"+f,name:x,av:(f*5+3+(t.av||0))%12,n:f+1,team:-1,bot:!0})),s=[...i,{...t,id:"me",n:0,team:-1}],r=s.map(x=>x.id),a=Rm(md.bag||=[]),o=Date.now()+3300,l=()=>Date.now(),c,h=new th({ids:r,bots:i.map(x=>x.id),places:a,startAt:o,now:l,emit(){}}),d={},u=d.stop=()=>{clearInterval(p),c.destroy()};d.view=c=new Ka(n,{race:{seed:Math.random()*1e9|0,startAt:o,ids:r,places:a},players:s,me:"me",now:l,send:x=>h.handle("me",x),onEnd:x=>{u(),e(x==="again")}}),c.msg(h.snap(!0));let p=setInterval(()=>{if(h.over(l(),()=>!0)){clearInterval(p),c.final();return}let x=h.snap();x&&c.msg(x)},100),m=hi('<button class="quit" aria-label="Salir">\xD7</button>');return m.onclick=()=>{u(),e()},c.root.append(m),c.core=h,d}var sh=class{constructor(t,e,i){Object.assign(this,{code:t,query:e,on:i,off:0,rtt:1e9,tries:0,dead:!1}),this.open(),addEventListener("visibilitychange",()=>{document.hidden||this.poke()}),addEventListener("online",()=>this.poke())}now(){return Date.now()+this.off}poke(){this.dead||(!this.ws||this.ws.readyState>1?(clearTimeout(this.re),this.open()):(this.last=Date.now(),this.sync()))}open(){if(this.ws&&this.ws.readyState<2)return;let t=this.ws=new WebSocket(`${location.protocol==="https:"?"wss":"ws"}://${location.host}/api/r/${this.code}/ws${this.query||""}`);t.onopen=()=>{this.tries=0,this.last=Date.now(),this.rtt=1e9,this.sync(),setTimeout(()=>this.sync(),300),setTimeout(()=>this.sync(),900),this.on({t:"open"}),clearInterval(this.hb),this.hb=setInterval(()=>{Date.now()-this.last>14e3?(t.close(),this.down(t)):t.readyState===1&&t.send("ping"),Math.random()<.2&&this.sync()},4e3)},t.onmessage=e=>{if(this.last=Date.now(),e.data==="pong")return;let i=JSON.parse(e.data);if(i.t==="c"){let s=Date.now()-i.a;s<this.rtt*1.2&&(this.rtt=Math.min(this.rtt,s),this.off=i.T+s/2-Date.now());return}i.T&&this.rtt===1e9&&(this.off=i.T-Date.now()),this.on(i)},t.onclose=()=>this.down(t)}down(t){t!==this.ws||t.isDown||(t.isDown=!0,clearInterval(this.hb),!this.dead&&(this.on({t:"down",n:++this.tries}),this.re=setTimeout(()=>this.open(),Math.min(4e3,300*this.tries))))}sync(){this.send({t:"c",a:Date.now()})}send(t){return this.ws&&this.ws.readyState===1?(this.ws.send(JSON.stringify(t)),!0):!1}},Dm={get(n){try{return JSON.parse(localStorage.getItem("uva:"+n))}catch{return null}},set(n,t){try{t==null?localStorage.removeItem("uva:"+n):localStorage.setItem("uva:"+n,JSON.stringify(t))}catch{}}};var rh={cava:{verb:"Turbo",kind:"ayuda",hint:"Sales disparado"},uva:{verb:"Disparo",kind:"ataque",hint:"Va solo a por quien tengas delante"},turron:{verb:"Trampa",kind:"trampa",hint:"Deja turr\xF3n pegajoso detr\xE1s de ti"},confeti:{verb:"Cegar",kind:"ataque",hint:"Tapa la pantalla a los de delante"},burbuja:{verb:"Escudo",kind:"ayuda",hint:"Para el pr\xF3ximo golpe"},campana:{verb:"Frenar",kind:"ataque",hint:"Los de delante van a paso de caracol"},cohete:{verb:"Cohete",kind:"ayuda",hint:"Conduce solo y a toda velocidad"}},L1={cava:n=>2+2*n,uva:n=>n<.02?0:2.6,turron:n=>3.2*(1-n)+.2,confeti:n=>n<.02?0:1.6*(1-Math.abs(n-.5)),burbuja:n=>2.4*(1-n)+.4,campana:n=>n>.6?.9:0,cohete:n=>n>.7?2.6*n:0};function ah(n,t=Math.random){let e=Object.entries(L1).map(([s,r])=>[s,r(n)]),i=t()*e.reduce((s,r)=>s+r[1],0);for(let[s,r]of e)if(i-=r,i<=0&&r)return s;return"cava"}var Sn=(n,t,e)=>(n=+n,Number.isFinite(n)?Math.max(t,Math.min(e,n)):0),oh=class{constructor({ids:t,bots:e=[],circuit:i,mirror:s,laps:r,startAt:a,now:o,emit:l}){Object.assign(this,{circuit:i,mirror:s,laps:r,startAt:a,now:o,emit:l}),this.T=Xa(i,s),this.goal=this.T.L*r,this.k=new Map,this.traps=new Map,this.nextId=1,this.firstFin=0,this.bots=new Set(e),t.forEach((c,h)=>{let d=Sr(h);this.k.set(c,{id:c,s:d.s,d:d.d,h:0,v:0,y:0,fl:0,t:0,fin:0,best:0,st:null,hits:0,slot:h,gone:!1})})}order(){return[...this.k.values()].sort((t,e)=>t.fin&&e.fin?t.fin-e.fin:t.fin?-1:e.fin?1:e.s-t.s)}pos(t,e){let i=this.k.get(t);!i||!Array.isArray(e)||(i.s=Sn(e[0],-200,this.goal+5e3),i.d=Sn(e[1],-12,12),i.h=Sn(e[2],-2,2),i.v=Sn(e[3],-20,60),i.fl=Sn(e[4],0,1023)|0,i.t=Sn(e[5],this.now()-1e3,this.now()+50),i.y=Sn(e[6],-60,60))}handle(t,e){let i=this.k.get(t);if(!i)return;let s=this.now();if(e.t==="p")this.pos(t,e.k);else if(e.t==="use")this.use(i,String(e.i));else if(e.t==="trap"){let r=this.traps.get(e.id);r&&(this.traps.delete(e.id),this.emit({t:"fx",f:"trapgone",id:e.id,to:t}),e.ok&&this.credit(r.by,t,"turron"))}else e.t==="hit"?e.ok?this.credit(e.by,t,"uva"):this.emit({t:"fx",f:"block",to:t}):e.t==="fin"&&!i.fin?(i.fin=Math.max(2e4,Sn(e.ms,1,s-this.startAt+300)),i.best=Sn(e.best,0,9e5),i.st=e.st||null,i.fl|=_e.FIN,this.firstFin||=s,this.emit({t:"fx",f:"fin",id:t,pos:this.order().indexOf(i)+1,ms:i.fin})):e.t==="st"&&(i.st=e.st||null,i.best=Sn(e.best,0,9e5))}credit(t,e,i){let s=this.k.get(t);s&&t!==e&&s.hits++,this.emit({t:"fx",f:"hit",by:t,to:e,w:i})}use(t,e){let i=this.now();if(i<this.startAt||t.fin||i-(t.lastUse||0)<500)return;t.lastUse=i;let s=this.order(),r=s.indexOf(t),a=s.slice(0,r).filter(o=>!o.fin);if(e==="uva"){let o=a[a.length-1],l=o?o.s-t.s:60;this.emit({t:"fx",f:"uva",by:t.id,to:o?o.id:null,s:t.s,d:t.d,at:i,hit:i+Math.min(4200,650+l*16)})}else if(e==="turron"){let o=this.nextId++,l={id:o,by:t.id,s:t.s-3.2,d:t.d};if(this.T.inGap(l.s)||this.T.inGap(l.s-2))return;if(this.traps.set(o,l),this.traps.size>40){let c=this.traps.keys().next().value;this.traps.delete(c),this.emit({t:"fx",f:"trapgone",id:c})}this.emit({t:"fx",f:"trap",...l,at:i})}else e==="confeti"||e==="campana"?this.emit({t:"fx",f:e,by:t.id,to:a.map(o=>o.id)}):(e==="cava"||e==="burbuja"||e==="cohete")&&this.emit({t:"fx",f:e,by:t.id})}over(t,e){if(t-this.startAt>21e4)return!0;let i=[...this.k.values()].filter(a=>!a.fin);if(this.k.size>this.bots.size?i.filter(a=>!this.bots.has(a.id)&&e(a.id)).length:i.length)this.doneAt=0;else if(this.doneAt||=t+3500,t>this.doneAt)return!0;return this.firstFin&&!this.told&&(this.told=!0,this.emit({t:"fx",f:"closing",until:this.firstFin+4e4})),!!this.firstFin&&t-this.firstFin>4e4}result(){let t=(e,i)=>+(e.st&&e.st[i])||0;return{rows:this.order().map(e=>({id:e.id,ok:!!e.fin||e.s>this.T.L*.25,ms:e.fin||0,best:e.best||0,pct:Math.min(100,Math.max(0,Math.round(e.s/this.goal*100)))})),last:"Alguien ten\xEDa que cerrar la pista",pool:[["Im\xE1n de desgracias","# golpes recibidos",e=>t(e,"hurt"),2],["Mala uva","Ha tumbado a # rivales",e=>e.hits,2],["Campo a trav\xE9s","# segundos fuera de la pista",e=>Math.round(t(e,"off")),4],["Quien aparca de o\xEDdo","# choques contra el muro",e=>t(e,"wall"),3],["Derrape con arte","# segundos de lado",e=>Math.round(t(e,"drift")),8],["Rey Mago honorario","# regalos abiertos",e=>t(e,"boxes"),7],["Circo del Sol","# trucos en el aire",e=>t(e,"trick"),2],["Buceo libre","# ca\xEDdas al hoyo",e=>t(e,"fall"),2]]}}snap(){let t=this.now(),e=[];for(let i of this.k.values()){let s=i.t?Math.min(400,Math.max(0,t-i.t))/1e3:0;e.push([i.id,+(i.s+i.v*s).toFixed(2),+i.d.toFixed(2),+i.h.toFixed(2),+i.v.toFixed(1),i.fl,...i.y?[+i.y.toFixed(1)]:[]])}return{t:"s",T:t,k:e}}},lh=class{constructor(t,e,{now:i,startAt:s,send:r}){this.T=t.T,this.goal=t.goal,this.now=i,this.startAt=s,this.send=r,this.b=e.map(({id:a,slot:o},l)=>{let c=Sr(o),h=.86+.115*(l*.618%1);return{id:a,k:Fc(c.s,c.d),skill:h,line:(Math.random()-.5)*7,lineT:0,useAt:0,best:0,lapAt:s,lap:0,traps:new Map}})}fx(t){for(let e of this.b)t.f==="trap"?e.traps.set(t.id,t):t.f==="trapgone"?e.traps.delete(t.id):t.f==="uva"&&t.to===e.id?e.inc={by:t.by,at:t.hit}:t.f==="campana"&&t.to.includes(e.id)&&!e.k.rocket?e.k.shield?e.k.shield=0:e.k.slow=2.2:t.f==="confeti"&&t.to.includes(e.id)&&(e.blind=this.now()+2500)}step(t,e,i){let s=this.now();if(s<this.startAt)return;let r=this.T;for(let a of this.b){let o=a.k;if((a.lineT-=t)<0){a.lineT=1.5+Math.random()*2.5,a.line=(Math.random()-.5)*9;let g=r.boxes.filter(v=>{let y=Ie(v.s-o.s,r.L);return y>5&&y<70});g.length&&!o.item&&(a.line=g[Math.random()*g.length|0].d)}let l=0;for(let g=4;g<16;g+=4)l+=r.k[Math.floor(Ie(o.s+g,r.L))]/3;let c=a.line+l*45;c=Math.max(-5.6,Math.min(5.6,c));for(let g of a.traps.values())Ie(g.s-o.s,r.L)<18&&Math.abs(g.d-o.d)<2.2&&a.skill>.9&&(c=g.d>0?g.d-4.5:g.d+4.5);for(let g of r.obst){let v=Ie(g.s-o.s,r.L);if(v>1&&v<34){let y=wr(g,s+v/Math.max(9,o.v)*1e3).d;Math.abs(y-o.d)<4.6&&a.skill>.88&&(c=y>0?y-6:y+6)}}let d=(Math.max(-.5,Math.min(.5,(c-o.d)*.13))-o.h)*3.2+l*9;a.blind>s&&(d+=Math.sin(s/160)*.7);let u=e.get(a.id)||1,p=e.size||1;o.v>18&&!o.air&&Math.abs(l)>.024&&Math.abs(d)>.3&&a.skill>.9&&!o.off&&(a.dr=Math.max(a.dr||0,s+260));let m=o.air&&o.y>1.2&&!o.trick&&(a.tk??=Math.random()<.6);if(o.air||(a.tk=void 0),Oc(o,Math.max(-1,Math.min(1,d)),t,r,s,a.skill*Bc(i-o.s,u===1),void 0,1,o.air?!!m:a.dr>s&&(o.drift!==0||Math.abs(d)>.25)),o.roll&&s>o.roll&&(o.roll=0,o.item=ah(p>1?(u-1)/(p-1):0),a.useAt=s+900+Math.random()*3500),o.item&&s>a.useAt&&!o.fin&&(gd(o,o.item),this.send(a.id,{t:"use",i:o.item}),o.item=null),a.inc&&s>=a.inc.at){let g=Is(o);this.send(a.id,{t:"hit",by:a.inc.by,ok:g==="ok"}),a.inc=null}let x=xd(o,a.traps,a.id,s,r);x&&(a.traps.delete(x.id),this.send(a.id,{t:"trap",id:x.id,ok:Is(o)==="ok"}));let f=Math.floor(o.s/r.L);if(f>a.lap){let g=s-a.lapAt;(!a.best||g<a.best)&&(a.best=g),a.lapAt=s,a.lap=f}!o.fin&&o.s>=this.goal&&(o.fin=!0,this.send(a.id,{t:"fin",ms:s-this.startAt,best:a.best,st:o.stats}))}}pack(){let t=this.now();return this.b.map(({id:e,k:i})=>[e,+i.s.toFixed(2),+i.d.toFixed(2),+i.h.toFixed(2),+i.v.toFixed(1),qa(i),t,+i.y.toFixed(1)])}};function gd(n,t){t==="cava"?(rs(n,1.5),n.stats.turbo++):t==="burbuja"?n.shield=9:t==="cohete"&&(n.rocket=3.2,n.spin=0,n.slow=0)}function xd(n,t,e,i,s){if(n.y>.9||n.fall>0)return null;for(let r of t.values()){if(r.by===e&&i-r.at<1800)continue;if(Ie(n.s-r.s+1.5,s.L)<3&&Math.abs(n.d-r.d)<1.7)return r}return null}var Nm=Object.keys(rh),Pi=n=>{try{navigator.vibrate?.(n)}catch{}};function D1(n,t,e,i){let s=n.width,r=n.getContext("2d");if(n.T!==t){n.T=t;let o=1e9,l=-1e9,c=1e9,h=-1e9;for(let x of t.p)o=Math.min(o,x[0]),l=Math.max(l,x[0]),c=Math.min(c,x[2]),h=Math.max(h,x[2]);let d=(s-34)/Math.max(l-o,h-c);n.f=(x,f)=>[s/2+(x-(o+l)/2)*d,s/2+(f-(c+h)/2)*d];let u=n.bg=document.createElement("canvas");u.width=u.height=s;let p=u.getContext("2d");p.lineJoin="round";for(let[x,f]of[[s*.06,"rgba(10,30,24,.85)"],[s*.034,"#fff4dc"]])p.lineWidth=x,p.strokeStyle=f,p.beginPath(),t.p.forEach((g,v)=>{let y=n.f(g[0],g[2]);v?p.lineTo(...y):p.moveTo(...y)}),p.closePath(),p.stroke();let m=n.f(t.p[0][0],t.p[0][2]);p.fillStyle="#e4412f",p.save(),p.translate(...m),p.rotate(Math.atan2(t.tan[0][2],t.tan[0][0])),p.fillRect(-s*.011,-s*.045,s*.022,s*.09),p.restore()}r.clearRect(0,0,s,s),r.drawImage(n.bg,0,0);let a={};for(let[o,l,c,h]of e){xe(t,l,c,a);let d=n.f(a.x,a.z),u=s*(o===i?.05:.034);r.beginPath(),r.arc(...d,u+2,0,7),r.fillStyle=o===i?"#fff":"#10291f",r.fill(),r.beginPath(),r.arc(...d,u,0,7),r.fillStyle=h,r.fill()}}var Um=n=>n.circuit+(n.mirror?"-":"+"),wn=null;function _d(n,t,e=!1){if(wn&&wn.key===Um(n))return;vd();let i=document.createElement("canvas");i.className="gl",i.style.cssText="position:fixed;left:0;top:0;width:100%;height:100%;visibility:hidden;z-index:-2",document.body.append(i);try{wn={key:Um(n),cv:i,w:new qc(i,Xa(n.circuit,n.mirror),{code:t,big:e,dpr:e?1.75:2})}}catch{i.remove(),wn=null}}function N1(n,t,e){_d(n,t,e);let i=wn;return wn=null,i}function vd(){wn&&(wn.w.dispose(),wn.cv.remove(),wn=null)}var ja=class{constructor(t,{race:e,players:i,me:s,now:r,send:a,code:o,onEnd:l,debug:c}){Object.assign(this,{race:e,me:s,now:r,send:a,code:o,onEnd:l}),this.P=new Map(i.map(m=>[m.id,m]));let h=this.T=Xa(e.circuit,e.mirror);this.goal=h.L*e.laps,this.ghosts=new $c,this.traps=new Map,this.fins=[...e.order||[]],this.t=0,this.acc=0,this.inc=[],this.ranks=new Map;let d=N1(e,o);this.root=hi(`<div class="race"><canvas class="cf"></canvas>
      <div class="hud"><div class="lap"><b></b><i><u></u></i></div><canvas class="map" width="220" height="220"></canvas></div>
      <div class="warn" hidden>\xA1Te disparan!</div><div class="toast"></div><div class="big"></div>
      <button class="slot" aria-label="Usar objeto"><span></span><em></em></button>
      <button class="brake" aria-label="Frenar"><svg viewBox="0 0 64 64"><path d="M21 8h22l13 13v22L43 56H21L8 43V21z"/><path class="w" d="M22 32h20"/></svg><svg class="star" viewBox="0 0 64 64"><path d="M32 5l8 18 19 2-14 13 4 19-17-10-17 10 4-19L5 25l19-2z"/></svg><em></em></button>
      <div class="joy"><svg viewBox="0 0 160 160"><circle cx="80" cy="80" r="74"/><path d="M80 14l12 15H68zM80 146l12-15H68zM14 80l15-12v24zM146 80l-15-12v24z"/></svg><i></i></div>
      <div class="hint"><p class="a">Objeto</p><p class="b">Freno. Girando, derrapas</p><p class="c">Empuja arriba<br>para correr</p></div>
      <div class="done" hidden></div><div class="fps" hidden></div><div class="rot"><svg viewBox="0 0 80 80"><rect x="26" y="10" width="28" height="60" rx="6"/><path d="M8 30a34 34 0 0 1 14-18M72 50a34 34 0 0 1-14 18"/></svg><b>Gira el m\xF3vil</b><span>Se juega en vertical</span></div></div>`),t.append(this.root),this.q=m=>this.root.querySelector(m),d.cv.style.cssText="",this.root.prepend(d.cv),this.w=d.w,this.w.resize(),this.w.people(e.ids.map(m=>this.P.get(m)).filter(Boolean),s),this.n=this.w.karts.size;let u=Math.max(0,e.ids.indexOf(s)),p=Sr(u);this.k=Fc(p.s,p.d),this.pv={s:p.s,d:p.d,h:0,y:0},e.ids.forEach((m,x)=>{let f=Sr(x);this.ghosts.push({T:r(),k:[[m,f.s,f.d,0,0,0]]})}),this.spect=!e.ids.includes(s),this.spect&&this.root.classList.add("spect");for(let m of e.traps||[])this.fx({f:"trap",...m,at:r()});this.fins.includes(s)&&(this.k.fin=!0,this.finished=!0),r()>e.startAt-400&&this.q(".hint").remove(),c&&this.debug(),this.controls(),this.count=9,this.lapT=e.startAt,this.lap=0,this.best=0,this.lastSend=0,this.onR=()=>this.w.resize(),addEventListener("resize",this.onR),this.last=performance.now(),this.w.r.setAnimationLoop(()=>this.frame())}debug(){this.dbg=!this.dbg,this.q(".fps").hidden=!this.dbg}controls(){let t=this.root,e=this.q(".joy"),i=e.querySelector("i"),s=this.q(".brake"),r=this.q(".slot"),a=new Set;this.steer=0,this.gas=0,this.brake=!1;let o=null,l=0,c=0,h=null,d=0,u=0,p=()=>e.clientWidth*.37,m=()=>{let _=this.now()-this.race.startAt;_>-220&&_<380&&(this.jump=!0)},x=()=>{let _=d,w=u;o==null&&(_=(a.has("r")?1:0)-(a.has("l")?1:0),w=(a.has("u")?1:0)-(a.has("d")?1:0));let C=Math.min(1,Math.hypot(_,w)),A=Math.abs(_),P=this.gas;this.steer=A<.13?0:Math.sign(_)*Math.pow(Math.min(1,(A-.13)/.85),1.2),this.gas=C<.16?0:w<-.3&&-w>A*.55?Math.max(-1,w*1.15):Math.min(1,C*1.3),this.gas>.3&&P<=.3&&m(),this.brake=this.bd||a.has("b"),e.classList.toggle("rev",this.gas<0),e.classList.toggle("full",A>.86)},f=(_,w)=>{let C=p(),A=_-l,P=w-c,B=Math.hypot(A,P);if(B>C*1.55){let z=1-C*1.55/B;l+=A*z,c+=P*z,A=_-l,P=w-c,B=C*1.55,e.style.transform=`translate(${l-h.x}px,${c-h.y}px)`}let U=Math.min(1,B/C)/(B||1);d=A*U,u=-P*U,i.style.transform=`translate(${d*C}px,${-u*C}px)`,x()},g=_=>{if(_.target.closest(".done button,.quit"))return;if(_.preventDefault(),_.target.closest(".slot")){r.classList.add("on"),setTimeout(()=>r.classList.remove("on"),130),this.useItem();return}if(_.target.closest(".brake")){this.bd=_.pointerId;try{s.setPointerCapture(_.pointerId)}catch{}s.classList.add("on"),this.bd=!0,this.bid=_.pointerId,x();return}let w=t.getBoundingClientRect();if(o!=null||_.clientX<w.left+w.width*.38||_.clientY<w.top+w.height*.42)return;e.style.transform="";let C=e.getBoundingClientRect();h={x:C.left+C.width/2,y:C.top+C.height/2},o=_.pointerId;try{t.setPointerCapture(o)}catch{}Math.hypot(_.clientX-h.x,_.clientY-h.y)<C.width*.62?(l=h.x,c=h.y):(l=Math.min(w.right-C.width*.4,_.clientX),c=Math.min(w.bottom-C.width*.4,_.clientY),e.style.transform=`translate(${l-h.x}px,${c-h.y}px)`),e.classList.add("on"),f(_.clientX,_.clientY)},v=_=>{_.pointerId===o&&f(_.clientX,_.clientY)},y=_=>{_.pointerId===this.bid&&(this.bid=null,this.bd=!1,s.classList.remove("on"),x()),_.pointerId===o&&(o=null,d=u=0,e.classList.remove("on"),e.style.transform=i.style.transform="",x())};t.addEventListener("pointerdown",g),t.addEventListener("pointermove",v);for(let _ of["pointerup","pointercancel","lostpointercapture"])t.addEventListener(_,y);let b={ArrowLeft:"l",a:"l",ArrowRight:"r",d:"r",ArrowUp:"u",w:"u",ArrowDown:"d",s:"d",Shift:"b"},S=_=>{let w=b[_.key]||b[_.key.toLowerCase()];w&&(_.type==="keydown"?a.add(w):a.delete(w),x(),_.preventDefault()),_.key===" "&&(_.preventDefault(),_.type==="keydown"&&!_.repeat&&this.useItem())},M=()=>{a.clear(),x()};addEventListener("keydown",S),addEventListener("keyup",S),addEventListener("blur",M),this.off=()=>{removeEventListener("keydown",S),removeEventListener("keyup",S),removeEventListener("blur",M),removeEventListener("resize",this.onR)};for(let _ of["touchstart","touchmove"])t.addEventListener(_,w=>{w.target.closest(".done button,.quit")||w.preventDefault()},{passive:!1});t.addEventListener("contextmenu",_=>_.preventDefault())}destroy(){this.dead=!0,this.off(),this.w.dispose(),this.root.remove()}toast(t,e=""){let i=this.q(".toast"),s=hi(`<div class="${e}">${t}</div>`);for(i.prepend(s);i.children.length>1;)i.lastChild.remove();setTimeout(()=>s.remove(),1700)}big(t,e=""){this.q(".big").innerHTML=t?`<div class="${e}">${t}</div>`:""}useItem(){let t=this.k;if(!t.item||t.fin||t.spin>0||this.now()<this.race.startAt)return;let e=t.item;t.item=null,gd(t,e),this.send({t:"use",i:e}),this.showItem(),Pi(20),Yt({cava:"cava",burbuja:"got",cohete:"cohete",uva:"uva",turron:"trap",confeti:"confeti",campana:"campana"}[e])}showItem(t){let e=this.q(".slot"),i=t||this.k.item,s=i?(t?"r:":"")+i:"";this.si!==s&&(this.si=s,e.className="slot"+(i?" "+rh[i].kind:"")+(this.k.item?" has":"")+(t?" rolling":""),e.firstElementChild.innerHTML=i?Bd(i):"",e.lastElementChild.textContent=this.k.item?rh[i].verb:"")}name(t){return ii(this.P.get(t)?.name||"?")}msg(t){t.t==="s"?this.snap(t):t.t==="fx"&&this.fx(t)}snap(t){if(!this.synced&&!this.spect&&this.now()>this.race.startAt+1500){let e=t.k.find(i=>i[0]===this.me);e&&e[1]>this.k.s+20&&(this.k.s=this.pv.s=e[1],this.k.d=this.pv.d=e[2],this.k.v=15,this.lap=Math.max(0,Math.floor(e[1]/this.T.L)),this.lapT=0)}this.synced=!0,this.ghosts.push(t)}fx(t){let e=this.me,i=this.k,s=this.w;if(t.f==="trap")this.traps.set(t.id,t),s.trap(t);else if(t.f==="trapgone")this.traps.delete(t.id),s.untrap(t.id);else if(t.f==="uva")s.shot(t),t.to===e&&(this.inc.push(t),Yt("warn"),Pi([60,60,60]));else if(t.f==="confeti"){let r=s.karts.get(t.by);r&&s.puff(r.x,r.y+2,r.z,"#f277a8",20,16,12,1),t.to.includes(e)&&!i.fin&&(i.shield?(i.shield=0,Yt("block")):(this.confetti(),Yt("confeti"),this.toast(`Confeti de ${this.name(t.by)}`)))}else if(t.f==="campana")t.by!==e&&Yt("campana"),t.to.includes(e)&&!i.fin&&!i.rocket&&(i.shield?(i.shield=0,Yt("block")):(i.slow=2.2,i.boost=0,Pi(200),this.toast(`${this.name(t.by)} te ha frenado`,"bad")));else if(t.f==="hit"){let r=s.karts.get(t.to);r&&s.puff(r.x,r.y+1.5,r.z,t.w==="uva"?"#c4e05a":"#a9693d",16,10,9),t.by===e&&t.to!==e?this.toast(`\xA1Le has dado a ${this.name(t.to)}!`,"good"):t.to===e&&t.by!==e&&this.toast(`${this.name(t.by)} te ha dado`,"bad")}else t.f==="fin"?(this.fins.includes(t.id)||this.fins.push(t.id),t.id===e&&this.endCard(t.pos,t.ms)):t.f==="closing"&&!i.fin&&!this.spect&&(this.closing=t.until)}endCard(t,e){for(let s of[".slot",".brake",".joy"])this.q(s).hidden=!0;let i=this.q(".done");i.hidden=!1,i.innerHTML=this.onEnd?`<b>${t}<sup>\xBA</sup></b><p>${po(e)}</p><button class="btn" data-a="again">Otra vez</button><button class="btn alt" data-a="exit">Salir</button>`:'<b class="mt">\xA1Meta!</b><p>Mira la tele</p><small>El resultado sale cuando llegue todo el mundo</small>',this.onEnd&&(i.onclick=s=>{let r=s.target.dataset?.a;r&&this.onEnd(r)}),Yt("fin"),Pi([80,60,80,60,200])}confetti(){this.cfT=3.2,this.cf=Array.from({length:95},()=>({x:Math.random(),y:Math.random()*-.9,r:Math.random()*6,v:.32+Math.random()*.4,s:20+Math.random()*30,c:["#e4412f","#f2b632","#3fa7d6","#7fc241","#f277a8","#fff4dc"][Math.random()*6|0]}))}drawCf(t){let e=this.q(".cf");if(!(this.cfT>0)){e.width>1&&(e.width=e.height=1);return}this.cfT-=t;let i=this.root.clientWidth,s=this.root.clientHeight;e.width!==i&&(e.width=i,e.height=s);let r=e.getContext("2d");r.setTransform(1,0,0,1,0,0),r.clearRect(0,0,i,s),r.globalAlpha=Math.min(1,this.cfT*1.4);for(let a of this.cf){a.y+=a.v*t,a.r+=t*5,a.y>1.1&&this.cfT>1&&(a.y=-.1);let o=Math.abs(Math.cos(a.r*1.3))*a.s*.66+2,l=Math.cos(a.r),c=Math.sin(a.r);r.setTransform(l,c,-c,l,(a.x+Math.sin(a.r)*.03)*i,a.y*s),r.fillStyle=a.c,r.fillRect(-a.s/2,-o/2,a.s,o)}}ev=t=>{let e=this.w.karts.get(this.me),i=this.k;e&&(t==="jump"?(Yt("pad"),Pi(20)):t==="land"||t==="perfect"?(this.w.puff(e.x,e.gy+.3,e.z,"#fff4dc",16,11,4,.5),Pi(35),this.shake=.18,t==="perfect"&&(Yt("mini"),this.toast("\xA1Truco! Turbo extra","good"))):t==="trick"?(Yt("got"),Pi([20,30,20]),this.w.puff(e.x,e.y+1.5,e.z,"#ffd23f",16,10,8,.6)):t==="cannon"?(Yt("cava"),Yt("cohete"),Pi([60,40,200]),this.big("\xA1Descorche!","go sm"),setTimeout(()=>this.big(""),1300),this.shake=.4,this.w.puff(e.x,e.y+2,e.z,"#fff4dc",40,26,16,1.1)):t==="fall"?(Yt("hurt"),Pi(200),this.w.puff(e.x,e.gy,e.z,this.T.theme==="harbor"?"#bff0f0":"#ffffff",24,14,14,.9),this.toast("\xA1Al hoyo!","bad")):t==="smash"?this.hurtFx("ok"):t==="saved"&&this.hurtFx("shield")),["box","pad","mini","wall","spark1","spark2"].includes(t)&&Yt(t),t==="wall"&&(Pi(40),this.shake=.35),(t==="pad"||t==="mini"||t==="spark1"||t==="spark2")&&Pi(12);let s=this.w.karts.get(this.me);t==="box"&&s&&this.w.puff(s.x,s.y+1.8,s.z,"#ffd45e",12,10,8)};frame(){if(this.dead)return;let t=performance.now(),e=(t-this.last)/1e3,i=Math.min(.1,e);this.last=t,this.t+=i;let s=this.now(),r=this.k,a=this.race;this.raw=e;let o=Math.ceil((a.startAt-s)/1e3);o!==this.count&&(o<=3&&o>0&&(this.big(o),Yt("beep")),o<=0&&this.count>0&&(this.big("\xA1YA!","go"),Yt("go"),this.q(".hint")?.classList.add("bye"),setTimeout(()=>{this.big(""),this.q(".hint")?.remove()},800)),this.count=Math.max(0,o));let l=s>=a.startAt;if(l&&!this.spect){this.jump&&(this.jump=!1,s-a.startAt<900&&(rs(r,1),this.toast("\xA1Salida turbo!","good"),Yt("mini"))),this.acc=Math.min(.12,this.acc+i);let c=r.s;for(let u of this.ghosts.m.values())u.s>c&&(c=u.s);let h=this.ranks.get(this.me)||1;for(;this.acc>=1/60;){this.acc-=1/60;let u=this.pv;u.s=r.s,u.d=r.d,u.h=r.h,u.y=r.y,Oc(r,this.steer,1/60,this.T,s,Bc(c-r.s,h===1),this.ev,this.gas,this.brake);let p=!r.fin&&this.traps.size&&xd(r,this.traps,this.me,s,this.T);if(p){this.traps.delete(p.id),this.w.untrap(p.id);let m=Is(r);this.send({t:"trap",id:p.id,ok:m==="ok"}),this.hurtFx(m)}}for(let u=this.inc.length-1;u>=0;u--)if(s>=this.inc[u].hit){let p=this.inc.splice(u,1)[0],m=Is(r);this.send({t:"hit",by:p.by,ok:m==="ok"}),this.hurtFx(m)}if(r.roll)if(s>r.roll){r.roll=0;let u=this.ranks.size;r.item=ah(u>1?(h-1)/(u-1):.5),Yt("got"),Pi(25),this.showItem()}else this.showItem(Nm[Math.floor(s/90)%Nm.length]);let d=Math.floor(r.s/this.T.L);if(d>this.lap&&!r.fin){if(this.lapT){let u=s-this.lapT;(!this.best||u<this.best)&&(this.best=u)}this.lapT=s,this.lap=d,d<a.laps&&(Yt("lap"),this.toast(d===a.laps-1?"\xDAltima vuelta":`Vuelta ${d+1}`))}!r.fin&&r.s>=this.goal&&(r.fin=!0,r.item=null,this.showItem(),this.finMsg={t:"fin",ms:Math.round(s-a.startAt-(r.s-this.goal)/Math.max(5,r.v)*1e3),best:Math.round(this.best),st:r.stats},this.send(this.finMsg))}!this.spect&&!this.finished&&s-this.lastSend>95&&(this.lastSend=s,this.send({t:"p",k:[+r.s.toFixed(2),+r.d.toFixed(2),+r.h.toFixed(2),+r.v.toFixed(1),qa(r),Math.round(s),+r.y.toFixed(1)]}),l&&!r.fin&&(this.stT=(this.stT||0)+1)%40===0&&this.send({t:"st",st:r.stats,best:Math.round(this.best)})),this.ghosts.step(i,s),s-(this.rkT||0)>110&&(this.rkT=s,this.rank(),this.hud(s)),this.draw(i,s,l)}rank(){let t=[...this.w.karts.keys()].map(r=>[r,r===this.me&&!this.spect?this.k.s:this.ghosts.get(r)?.s||0]),e=r=>{let a=this.fins.indexOf(r);return a<0?999:a};t.sort((r,a)=>e(r[0])-e(a[0])||a[1]-r[1]),this.ranks=new Map(t.map((r,a)=>[r[0],a+1]));let i=t.findIndex(r=>r[0]===this.me),s=i>0?t[i-1]:null;this.next=s&&s[1]-this.k.s<48?s[0]:null}hurtFx(t){t==="ok"?(Yt("hurt"),Pi(180),this.shake=.6):t==="shield"&&(Yt("block"),this.toast("\xA1El escudo te salva!","good"))}hud(t){let e=this.k,i=this.race.laps,s=this.closing?`Cierra en ${Math.max(0,Math.ceil((this.closing-t)/1e3))}`:`Vuelta ${Math.min(i,Math.max(1,this.lap+1))} de ${i}`;this.lt!==s&&(this.lt=s,this.q(".lap b").textContent=s,this.q(".lap").classList.toggle("hot",!!this.closing));let r=!!(e.air&&e.y>.5&&!e.trick&&!e.can);this.br!==r&&(this.br=r,this.q(".brake").classList.toggle("air",r)),this.spect||D1(this.q(".map"),this.T,[[this.me,this.k.s,0,"#e4412f"]],this.me),this.q(".lap u").style.transform=`scaleX(${Math.max(0,Math.min(1,this.k.s/this.goal))})`,this.q(".warn").hidden=!this.inc.length,this.dbg&&(this.q(".fps").textContent=`${Math.round(1e3/(this.w.ft||16))} fps \xB7 x${this.w.pr.toFixed(2)} \xB7 ${this.w.r.info.render.calls} pasos${this.ping?" \xB7 "+Math.round(this.ping())+" ms":""}`)}draw(t,e,i){let s=this.w,r=this.k,a=this.T,o=this.t,l=this.me,c=M=>1-Math.exp(-t*M),h=i?Math.min(1,this.acc*60):1,d=this.pv,u=this.K||={};u.s=d.s+(r.s-d.s)*h,u.d=d.d+(r.d-d.d)*h,u.h=d.h+(r.h-d.h)*h,u.y=d.y+(r.y-d.y)*h,u.v=r.v,u.st=r.st,u.fl=qa(r),u.hot=r.drift?r.charge>1.5?2:r.charge>.6?1:0:0;for(let[M,_]of s.karts){let w=M===l&&!this.spect,C=w?u:this.ghosts.get(M);if(!C)continue;let A=C.s-u.s;s.setKart(M,C,t,o,!w&&!this.spect&&!r.fin&&e>this.race.startAt-1800&&(A<-3.4||A>210)),_.lab&&(_.lab.visible=!1)}if(this.next&&i&&!r.fin&&!this.spect){let M=s.karts.get(this.next);M&&(M.ly=4.8,M.lab||s.label(M),M.lab.visible=!M.hide,M.lab.position.set(M.x,M.y+4.8,M.z),M.lab.material.opacity=.85)}a.boxes.forEach((M,_)=>s.boxVisible(_,!(r.boxT[_]>e))),s.tick(t,o,e,M=>M===l?u:this.ghosts.get(M));let p=this.c||={d:r.d,f:70,h:0,r:0},m=r.boost>0||r.rocket>0||!!r.can,x=this.A||={},f=this.B||={},g=this.spect&&this.ghosts.get(this.spId||=[...s.karts.keys()][0])||u;p.d+=(g.d-p.d)*c(11),p.h+=((g.h||0)+(r.drift||0)*.1-p.h)*c(5),p.r+=(-(r.st||0)*.022-r.drift*.008-p.r)*c(6),p.y=(p.y||0)+(Math.max(-2,g.y||0)-(p.y||0))*c(10),p.f+=(71+(m?12:0)+Math.min(4,Math.max(0,r.v)*.14)-p.f)*c(m?7:3.5),this.shake=Math.max(0,(this.shake||0)-t);let v=this.shake?Math.sin(o*90)*this.shake*.5:0,y=Math.min(1,Math.max(0,(this.race.startAt-e-1700)/2600)),b=9.3+(m?1:0),S=5.6;if(r.fin&&!this.spect){let M=o*.5;xe(a,u.s,u.d,x),s.camAt(x.x+Math.cos(M)*9,x.y+4.4,x.z+Math.sin(M)*9,x.x,x.y+.6,x.z,66)}else{xe(a,g.s-b,p.d*.96-p.h*1.3,x),xe(a,g.s+11,p.d*.84+p.h*3.6,f);let M=y*y*(3-2*y),_=xe(a,g.s+13,p.d-4.5,this.H||={}),w=xe(a,g.s,p.d,this.Y||={}),C=(A,P)=>A+(P-A)*M;s.camAt(C(x.x,_.x)+v,C(Math.max(x.y,w.y-.6)+S+p.y*.92,_.y+3),C(x.z,_.z),C(f.x,w.x),C(f.y+1.1+p.y*.8,w.y+1.3),C(f.z,w.z),p.f,M?0:p.r)}s.near(g.s),s.streaks(m&&!r.fin,t),this.drawCf(t),s.pace(this.raw),s.render()}};function En(n,t,{circuit:e,laps:i=2,n:s=7,onExit:r,mirror:a=!1}){let l=["Paquita","Turbo","Curro","Lola","Chispas","Maruja","Bigotes","Pepa","Nuri"].slice(0,s).map((M,_)=>({id:"b"+_,name:M,av:(_*5+3+(t.av||0))%12,n:_+1,team:-1,bot:!0})),c=[...l,{...t,id:"me",n:0,team:-1}],h=c.map(M=>M.id),d=Date.now()+4600,u=()=>Date.now(),p,m,x,f=M=>{p.msg(M),m.fx(M)},g=new oh({ids:h,bots:l.map(M=>M.id),circuit:e,mirror:a,laps:i,startAt:d,now:u,emit:f});m=new lh(g,l.map((M,_)=>({id:M.id,slot:_})),{now:u,startAt:d,send:(M,_)=>g.handle(M,_)}),m.b.forEach(M=>M.skill-=.035);let v=()=>{clearInterval(x),p.destroy()};p=new ja(n,{race:{circuit:e,mirror:a,laps:i,startAt:d,ids:h},players:c,me:"me",now:u,send:M=>g.handle("me",M),onEnd:M=>{v(),M==="again"?En.cur=En(n,t,{circuit:e,laps:i,n:s,onExit:r,mirror:a}):r()}});let y=Date.now(),b=0;x=setInterval(()=>{let M=Date.now(),_=Math.min(.3,(M-y)/1e3);y=M;let w=g.order(),C=new Map(w.map((A,P)=>[A.id,P+1]));for(;_>0;){let A=Math.min(_,.025);m.step(A,C,w[0].s),_-=A}m.pack().forEach(([A,...P])=>g.pos(A,P)),++b%3===0&&p.snap(g.snap())},33);let S=hi('<button class="quit" aria-label="Salir">\xD7</button>');return S.onclick=()=>{v(),r()},p.root.append(S),p.ping=null,{stop:v,view:p}}var U1=location.search.slice(1).toUpperCase().split("&").slice(1),zm=U1.includes("PRUEBA"),Fm={},Oi=zm?{get:n=>{try{return JSON.parse(sessionStorage.getItem("uva:"+n))}catch{return Fm[n]??null}},set:(n,t)=>{Fm[n]=t;try{t==null?sessionStorage.removeItem("uva:"+n):sessionStorage.setItem("uva:"+n,JSON.stringify(t))}catch{}}}:Dm;try{history.pushState(1,""),addEventListener("popstate",()=>history.pushState(1,""))}catch{}var Tn=document.getElementById("app"),oi=(decodeURIComponent(location.search.slice(1)).split("&")[0]||"").toUpperCase().replace(/[^A-Z]/g,"").slice(0,4),xi,le=null,Mi=null,Ge=null,Nr=null,Ur=null,en="",yd=null,oe={name:Oi.get("name")||(zm?"Prueba "+(1+Math.random()*98|0):""),av:Oi.get("av")??Math.random()*12|0,photo:null},Gn=Oi.get("p:"+oi),ch=!1,Qa=()=>le?.players.find(n=>n.id===Mi),gi=n=>Tn.querySelector(n),F1=(n,t="")=>`<img class="face ${t}" style="--c:${ci(n)}" src="${Cn(n,oi)}" alt="" data-av="${n.av}">`;addEventListener("error",n=>{let t=n.target;t?.dataset?.av!=null&&!t.dataset.f&&(t.dataset.f=1,t.src=Xn(Wn(+t.dataset.av)))},!0);var Md=async()=>{try{(!yd||yd.released)&&(yd=await navigator.wakeLock?.request("screen"))}catch{}};document.addEventListener("visibilitychange",()=>{!document.hidden&&Mi&&Md()});addEventListener("pointerdown",()=>{Jc(),Mi&&Md()});document.addEventListener("gesturestart",n=>n.preventDefault());document.fonts?.load('800 20px "Figtree Variable"');document.fonts?.load('20px "Bowlby One"');var bd="",hs=(n,t)=>en!==n||bd!==t?(en=n,bd=t,Tn.className=n,Tn.innerHTML=t,Tn.scrollTop=0,!0):!1,km=n=>{let t=atob(n.split(",")[1]),e=new Uint8Array(t.length);for(let i=0;i<t.length;i++)e[i]=t.charCodeAt(i);return{blob:new Blob([e],{type:"image/jpeg"}),url:n}};try{let n=Oi.get("photo");n&&(oe.photo=km(n))}catch{}oi.length!==4?Hm():Gn?xi=Gm():hh();function Hm(n=""){hs("code",`<div class="logo">${fo}</div><h1>Uvalimpiadas</h1><p>Escribe el c\xF3digo que sale en la tele.</p><form><input id="code" maxlength="4" autocapitalize="characters" autocomplete="off" autocorrect="off" spellcheck="false" placeholder="ABCD" aria-label="C\xF3digo de la sala"><button class="btn">Entrar</button></form><p class="err">${n}</p>`),gi("form").onsubmit=t=>{t.preventDefault();let e=gi("#code").value.toUpperCase().replace(/[^A-Z]/g,"");e.length===4?location.search=e:gi(".err").textContent="El c\xF3digo tiene 4 letras."}}function Gm(){return new sh(oi,"",B1)}function hh(n=!1){ch=n,en="";let t=n?Qa():null;t&&(oe.name=t.name,oe.av=t.av,oe.photo=t.ph?"keep":null),hs("join",`<header><div class="logo">${fo}</div><div><h1>${n?"Cambia tu piloto":"Uvalimpiadas"}</h1><p>${n?"":"Sala "+oi}</p></div></header>
    <form><label for="name">Tu mote</label><input id="name" maxlength="12" autocomplete="off" autocorrect="off" spellcheck="false" enterkeyhint="done" placeholder="Hasta 12 letras">
    <div class="who"><button type="button" class="self"><span class="ph"></span><b>Poner mi cara</b></button><p>o elige personaje</p><div class="chars">${ho.map((s,r)=>`<button type="button" data-i="${r}" aria-label="${s.name}"><img src="${Xn(Wn(r))}" alt=""></button>`).join("")}</div></div>
    <input type="file" id="file" accept="image/*" capture="user" hidden><p class="err"></p><button class="btn go">${n?"Guardar":"\xA1A jugar!"}</button></form>`);let e=gi("#name");e.value=oe.name;let i=()=>{Tn.querySelectorAll(".chars button").forEach((a,o)=>a.classList.toggle("on",!oe.photo&&o===oe.av));let s=gi(".self");s.classList.toggle("on",!!oe.photo);let r=oe.photo==="keep"?Cn(Qa(),oi):oe.photo?.url;gi(".ph").innerHTML=r?`<img src="${r}" alt="Tu foto">`:'<svg viewBox="0 0 48 48"><path d="M6 15h9l4-6h10l4 6h9v25H6z"/><circle cx="24" cy="26" r="8"/></svg>',s.lastChild.textContent=r?"Repetir foto":"Poner mi cara"};i(),gi(".chars").onclick=s=>{let r=s.target.closest("button");r&&(oe.av=+r.dataset.i,oe.photo=null,i())},gi(".self").onclick=()=>gi("#file").click(),gi("#file").onchange=async s=>{let r=s.target.files[0];if(s.target.value="",!!r)try{let a=await O1(r);a&&(oe.photo=a,i())}catch{gi(".err").textContent="No he podido leer esa foto. Prueba con otra."}},gi("form").onsubmit=s=>{if(s.preventDefault(),oe.name=e.value.trim(),!oe.name){gi(".err").textContent="Falta tu mote.",e.focus();return}e.blur(),Jc(),Oi.set("name",oe.name),Oi.set("av",oe.av),oe.photo?.url?Oi.set("photo",oe.photo.url):oe.photo||Oi.set("photo",null),gi(".go").disabled=!0,n?(xi.send({t:"look",name:oe.name,av:oe.av,noph:!oe.photo}),oe.photo?.blob&&Sd(),ch=!1,en="",to()):(oe.sent=!0,xi?xi.send({t:"join",name:oe.name,av:oe.av}):xi=Gm())}}function O1(n){return new Promise((t,e)=>{let i=URL.createObjectURL(n),s=new Image;s.onerror=e,s.onload=()=>{let r=hi('<div class="crop"><h2>Encaja tu cara</h2><canvas width="640" height="640"></canvas><input type="range" min="1" max="4" step="0.01" value="1.5" aria-label="Zoom"><div><button class="btn alt" type="button">Cancelar</button><button class="btn" type="button">Usar foto</button></div></div>');document.body.append(r);let a=r.querySelector("canvas"),o=a.getContext("2d"),l=640/Math.min(s.width,s.height),c=r.querySelector("input"),h=s.width/2,d=s.height*.45,u=new Map,p=0,m=()=>{let v=l*c.value,y=320/v;h=Math.max(y,Math.min(s.width-y,h)),d=Math.max(y,Math.min(s.height-y,d)),o.fillStyle="#17402f",o.fillRect(0,0,640,640),o.drawImage(s,320-h*v,320-d*v,s.width*v,s.height*v)};m(),c.oninput=m,a.onpointerdown=v=>{a.setPointerCapture(v.pointerId),u.set(v.pointerId,[v.clientX,v.clientY]),p=0},a.onpointerup=a.onpointercancel=v=>{u.delete(v.pointerId),p=0},a.onpointermove=v=>{let y=u.get(v.pointerId);if(!y)return;let b=640/a.clientWidth/(l*c.value)/u.size;if(h-=(v.clientX-y[0])*b,d-=(v.clientY-y[1])*b,u.set(v.pointerId,[v.clientX,v.clientY]),u.size===2){let[S,M]=[...u.values()],_=Math.hypot(S[0]-M[0],S[1]-M[1]);p&&(c.value=c.value*_/p),p=_}m()};let x=v=>{r.remove(),URL.revokeObjectURL(i),t(v)},[f,g]=r.querySelectorAll("button");f.onclick=()=>x(null),g.onclick=()=>{let v=document.createElement("canvas");v.width=v.height=256,v.getContext("2d").drawImage(a,0,0,256,256),x(km(v.toDataURL("image/jpeg",.82)))}},s.src=i})}function Sd(n=0){let t=oe.photo?.blob;t&&fetch(`/api/r/${oi}/photo?id=${Mi}&k=${Gn.k}`,{method:"PUT",body:t}).then(e=>{if(!e.ok)throw 0;oe.photo="keep"}).catch(()=>{n<3&&setTimeout(()=>Sd(n+1),1500)})}function B1(n){let t=document.getElementById("off");if(n.t==="open")t.hidden=!0,Gn?xi.send({t:"join",id:Gn.id,k:Gn.k,back:!0}):oe.sent&&xi.send({t:"join",name:oe.name,av:oe.av});else if(n.t==="down")n.n>1&&(t.hidden=!1),n.n===4&&!le&&z1();else if(n.t==="you")Mi=n.id,Gn={id:n.id,k:n.k},Oi.set("p:"+oi,Gn),Md(),oe.photo?.blob&&Sd(),to(),Ge?.finMsg&&xi.send(Ge.finMsg),Ge?.lastCrash&&xi.send(Ge.lastCrash);else if(n.t==="nope")Gn=null,Mi=null,Oi.set("p:"+oi,null),hh();else if(n.t==="full"){Om("La sala est\xE1 llena."),oe.sent=!1;let e=gi(".go");e&&(e.disabled=!1)}else n.t==="kicked"?(Gn=Mi=null,oe.sent=!1,Oi.set("p:"+oi,null),Bm(),uh(),hh(),Om("Te han sacado de la sala. Puedes volver a entrar.")):n.t==="state"?(le=n,Ge&&le.phase!=="race"&&Bm(),le.phase==="intro"&&Mi?setTimeout(()=>{le.phase==="intro"&&(le.intro.game==="geo"?pd(le.intro.places):le.intro.game==="kart"&&_d(le.intro,oi))},60):le.phase!=="race"&&vd(),Ge&&!!le.set.fps!=!!Ge.dbg&&Ge.debug(),to()):n.t==="race"?(Ur=n,Mi&&!Ge&&!ch&&Vm()):Ge&&Ge.msg(n)}async function z1(){try{(await fetch(`/api/r/${oi}/ws`)).status===404&&(xi.dead=!0,Oi.set("p:"+oi,null),document.getElementById("off").hidden=!0,en="",Hm("Esa sala no existe o ha caducado."))}catch{}}var Om=n=>{let t=hi(`<div class="snack">${ii(n)}</div>`);document.body.append(t),setTimeout(()=>t.remove(),3500)};function Bm(){Ge?.destroy(),Ge=null,Ur=null,en=""}function uh(){En.cur?.stop(),En.cur=null,Nr=!1}function Vm(){uh(),en="race",Tn.className="racing",Tn.innerHTML="";let n={vuelo:Za,geo:Ka}[Ur.game]||ja;Ge=new n(document.body,{race:Ur,players:le.players,me:Mi,now:()=>xi.now(),send:t=>xi.send(t),code:oi,debug:le.set.fps}),Ge.ping=()=>xi.rtt,Ge.spect&&Ur.game==="kart"&&Ge.root.append(hi('<div class="late">Entras en la pr\xF3xima prueba</div>'))}function to(){let n=Qa();if(!le||ch||!n||n&&le.phase==="race"&&(!Ge&&Ur&&Vm(),Ge))return;if(le.mid){uh(),hs("mid",`<div class="logo">${fo}</div><h1>\xA1A por las uvas!</h1><p>Deja el m\xF3vil y mira la tele.</p>`);return}if(le.phase==="intro")return uh(),G1(n);if(Nr)return;let t=[...le.players].filter(a=>!a.bot).sort((a,o)=>o.pts-a.pts),e=t.findIndex(a=>a.id===Mi)+1,i=`<div class="me">${F1(n)}<div><b>${ii(n.name)}</b>${n.team>=0?`<span class="tm" style="background:${uo[n.team].c}">${uo[n.team].name}</span>`:""}</div></div>`,s='<div class="pr"><p>Practica mientras tanto</p><button class="btn gold" data-a="prac" data-g="kart">Karts</button><button class="btn gold" data-a="prac" data-g="vuelo">Vuelo</button><button class="btn gold" data-a="prac" data-g="geo">Lugares</button></div>',r=(a,o)=>n.cap?`<button class="btn cap" data-c="${a}">${o}</button><small>Tienes el mando de la sala</small>`:"";if(le.phase==="lobby")hs("wait",`${i}<h1>Ya est\xE1s dentro</h1><p>${le.players.filter(a=>!a.bot&&a.on).length} en la sala. La prueba empieza desde la tele.</p>${s}<button class="link" data-a="edit">Cambiar mote o cara</button>${r("race","Empezar")}`);else if(le.phase==="results"){let a=le.results.rows.find(c=>c.id===Mi),o=le.results.awards.find(c=>c.id===Mi),l=le.results.rows.filter(c=>!le.players.find(h=>h.id===c.id)?.bot).findIndex(c=>c.id===Mi)+1;hs("res",a?`${i}<div class="num">${l}<sup>\xBA</sup></div><p>${a.txt?a.txt+(a.tries?.length?`<br>Intentos: ${a.tries.join(", ")}`:a.dist?`<br><small>Error en cada sitio: ${a.dist.join(", ")}</small>`:""):a.ms?po(a.ms):"Sin terminar: "+a.pct+" %"}</p><div class="gain">+${a.gain} puntos</div>${o?`<div class="aw"><small>Premio especial</small><b>${ii(o.title)}</b><span>${ii(o.why)}</span></div>`:""}${r("next","Ver el ranking")}`:`${i}<h1>Entras en la pr\xF3xima</h1><p>Empiezas con los puntos de quien va \xFAltimo.</p>${r("next","Ver el ranking")}`)}else if(le.phase==="podium")hs("res",`${i}<div class="num">${e}<sup>\xBA</sup></div><h1>${e===1?"\xA1Campeonato para ti!":e<=3?"\xA1Al podio!":"La pr\xF3xima es tuya"}</h1><p>${n.pts} puntos</p>`);else{let a=t[e-2];hs("res",`${i}<div class="num">${e}<sup>\xBA</sup></div><h1>${n.pts} puntos</h1><p>${a?`A ${a.pts-n.pts} de ${ii(a.name)}`:"Vas en cabeza"}</p>${s}<button class="link" data-a="edit">Cambiar mote o cara</button>${r("race","Siguiente prueba")}${n.cap?'<button class="btn cap" data-c="final">Gran final, puntos dobles</button>':""}`)}}var k1={vuelo:[['<svg viewBox="0 0 60 40"><circle cx="30" cy="20" r="8" fill="#fff" stroke="none"/><circle cx="30" cy="20" r="16"/></svg>',"<b>Toca la pantalla</b> para subir. Si no tocas, caes."],['<svg viewBox="0 0 60 40"><path d="M24 2v9M36 2v9M24 38v-9M36 38v-9M16 11h28M16 29h28"/></svg>',"<b>Un punto por obst\xE1culo.</b> Si rozas una botella o las nubes, se acaba el vuelo."],['<span style="font:400 30px var(--disp);color:var(--uva)">3</span>',"<b>Tres intentos.</b> Solo cuenta el mejor."]],geo:[['<svg viewBox="0 0 60 40"><path d="M14 20h32M20 13l-7 7 7 7M40 13l7 7-7 7"/></svg>',"<b>Arrastra la foto</b> para mirar alrededor y busca pistas: carteles, coches, monta\xF1as."],['<svg viewBox="0 0 60 40"><path d="M30 37C20 25 17 20 17 14a13 13 0 0 1 26 0c0 6-3 11-13 23z"/><circle cx="30" cy="14" r="4"/></svg>',"<b>Toca el mapa</b> donde creas que est\xE1. Puedes corregir hasta confirmar."],['<span style="font:400 30px var(--disp);color:var(--uva)">5</span>',"<b>Cinco sitios, 45 segundos</b> cada uno. Cuanto m\xE1s cerca, mejor."]]},H1={vuelo:"Vuelo entre botellas",geo:"\xBFD\xF3nde estamos?"};function G1(n){let t=k1[le.intro.game],e=t?{name:H1[le.intro.game]}:Wa.find(s=>s.id===le.intro.circuit),i=le.round+"i";if(en!=="intro"+i&&hs("intro"+i,`<p class="rd">${le.dbl?"Gran final, puntos dobles":"Prueba "+le.round}</p><h1>${e.name}${le.intro.mirror?" al rev\xE9s":""}</h1>
    <ul>${t?t.map(([s,r])=>`<li><span class="k">${s}</span><span>${r}</span></li>`).join(""):'<li><span class="k"><svg viewBox="0 0 60 40"><circle cx="30" cy="21" r="16"/><circle cx="30" cy="12" r="8" fill="#fff" stroke="none"/></svg></span><span><b>Joystick:</b> arriba corres, a los lados giras y abajo frenas y das marcha atr\xE1s.</span></li><li><span class="k"><svg viewBox="0 0 60 40"><path d="M8 34C10 14 26 8 50 8M40 2l12 6-8 10"/></svg></span><span><b>Corriendo y girando, mant\xE9n el freno</b> para derrapar. Al soltarlo, miniturbo.</span></li><li><span class="k"><svg viewBox="0 0 60 40"><circle cx="30" cy="11" r="9" fill="currentColor"/><circle cx="30" cy="31" r="6"/></svg></span><span><b>Botones de la izquierda:</b> el de arriba usa el objeto y el de abajo frena.</span></li><li><span class="k go">\xA1YA!</span><span><b>Empuja justo al salir</b> para la salida turbo. En los saltos, pulsa el freno para hacer un truco.</span></li>'}</ul>${n.cap?'<button class="btn cap" data-c="skip">Empezar ya</button>':""}<p class="tv">Se juega con el m\xF3vil en vertical.</p>`)){Tn.className="intro";try{navigator.vibrate?.(80)}catch{}Yt("got")}}Tn.addEventListener("click",n=>{let t=n.target.closest("button");if(t){if(t.dataset.c)xi.send({t:"cmd",c:t.dataset.c}),t.disabled=!0;else if(t.dataset.a==="edit")hh(!0);else if(t.dataset.a==="prac"){if(Jc(),Nr=!0,Tn.innerHTML="",en="",bd="",t.dataset.g!=="kart"){let s=Qa(),r=()=>{En.cur=(t.dataset.g==="geo"?md:wm)(document.body,{name:s.name,av:s.av,photo:s.ph?Cn(s,oi):null},{onExit:a=>{if(a&&Nr)return r();Nr=!1,En.cur=null,en="",to()}})};r();return}let e=Wa[Math.random()*3|0],i=Qa();En.cur=En(document.body,{name:i.name,av:i.av,photo:i.ph?Cn(i,oi):null},{circuit:e.id,laps:2,onExit:()=>{Nr=!1,En.cur=null,en="",to()}})}}});window.UVA={get view(){return Ge},get S(){return le},get net(){return xi}};
