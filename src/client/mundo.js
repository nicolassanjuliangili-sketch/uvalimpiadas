// Nació como copia de juego/mundo.js (tools/escuela.mjs) y desde el 30 dic 2026 tiene cambios propios: pasarela unida al porche, baños y portería. No la pises.
// Si cambia la geometría hay que repetir `node tools/luz.mjs 200`
// Convierte el plano (metros; y = distancia a Déu i Mata) en geometría y colisiones. Mundo: X=x, Z=-y, Y=altura.
import * as T from 'three';
export const H=3.2,PISO=3.4;
const cv=(w,h,f)=>{const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'),w,h);const t=new T.CanvasTexture(c);t.wrapS=t.wrapT=T.RepeatWrapping;t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;return t};
let s2=99;const rnd2=()=>(s2=(s2*16807)%2147483647)/2147483647,w0=s=>s.w*s.d>30;let sd=7;const rnd=()=>(sd=(sd*16807)%2147483647)/2147483647;
const sh=(hex,k)=>{const c=new T.Color(hex);c.offsetHSL(0,0,k);return '#'+c.getHexString()};
const mosaico=b=>cv(256,256,(g)=>{g.fillStyle=sh(b,.13);g.fillRect(0,0,256,256);for(let i=0;i<16;i++)for(let j=0;j<16;j++){g.fillStyle=sh(b,(rnd()-.5)*.09);g.fillRect(i*16+1,j*16+1,14,14)}});
const mota=(b,cols,n)=>cv(512,512,g=>{g.fillStyle=b;g.fillRect(0,0,512,512);for(let i=0;i<n;i++){g.fillStyle=cols[i%cols.length];g.fillRect(rnd()*512,rnd()*512,1+rnd()*3,1+rnd()*3)}});
export function materiales(){
 const L=(map,s,o={})=>Object.assign(new T.MeshLambertMaterial({map,...o}),{s}),C=(color,o={})=>Object.assign(new T.MeshLambertMaterial({color,...o}),{s:1});
 const M={
  mosaico:L(mosaico('#7fa583'),.64),mosaicoAzul:L(mosaico('#7fa9a3'),.64),terrazo:L(mota('#5d3a36',['#7a544c','#3f2624','#94736a','#4b2d2a'],5200),2),
  piedra:L(cv(512,512,g=>{for(let j=0;j<4;j++)for(let i=0;i<3;i++){g.fillStyle=sh('#8f5a50',(rnd()-.5)*.07);g.fillRect(((i+(j%2)/2)%3)*171,j*128,171,128);if(j%2&&i==2)g.fillRect(-85,j*128,171,128)}for(let i=0;i<1500;i++){g.fillStyle=rnd()>.5?'#ffffff0c':'#0000000e';g.fillRect(rnd()*512,rnd()*512,30+rnd()*50,1.5)}g.strokeStyle='#5f3a3388';for(let j=0;j<4;j++)g.strokeRect(-2,j*128,516,128)}),2.4),
  pista:L(mota('#7c4644',['#874f4c','#713d3b','#8f5a56'],4000),3),aula:L(cv(64,512,(g)=>{g.fillStyle='#efece4';g.fillRect(0,0,64,512);g.fillStyle='#d9b983';g.fillRect(0,512-176,64,176);g.fillStyle='#c09c63';g.fillRect(0,512-180,64,5);g.fillStyle='#4b2d2a';g.fillRect(0,498,64,14)}),3.2),
  paves:L(cv(256,256,g=>{g.fillStyle='#e9ece6';g.fillRect(0,0,256,256);for(let i=0;i<4;i++)for(let j=0;j<4;j++){g.fillStyle=sh('#b9cbc8',(rnd()-.5)*.08);g.fillRect(i*64+4,j*64+4,56,56);g.fillStyle='#ffffff55';for(let k=0;k<6;k++)g.fillRect(i*64+8+k*9,j*64+6,3,52)}}),.8,{emissive:0x5c6b69,emissiveIntensity:.55}),
  beige:C('#cfc4a8'),verdePata:C('#2f5f38'),verdeAgua:C('#7fa595'),blanco:C('#efece4'),lima:C('#9fc62f'),limaSuelo:C('#b4cf35'),techo:C('#f2f0ea',{emissive:0x5e5d5a}),hormigon:C('#a9a59b'),acera:L(mota('#b7b2a8',['#c4bfb5','#aaa59b'],3000),2),barro:C('#a4604a'),
  verdeOsc:C('#1f3a31'),negro:C('#20242a'),pizarra:C('#25322e'),pantalla:C('#f6f7f5',{emissive:0x444444}),madera:C('#c79a5b'),maderaOsc:C('#5a3422'),metal:C('#7d858c'),blancoMet:C('#e9e9e6'),rojo:C('#c23a2e'),naranja:C('#dd5a24'),amarillo:C('#eac51f'),amarilloMesa:C('#ecd94a'),verdeMesa:C('#cfe3a4'),crema:C('#eee5bf'),tablero:C('#e4e2d6'),tableroT:C('#2c8f83'),tableroN:C('#d9703a'),tableroA:C('#356aa0'),tableroM:C('#d8b23c'),azulMesa:C('#a9bddb'),azul:C('#2f5f9e'),turquesa:C('#1f8a7d'),planta:C('#2f7a3b'),tierra:C('#8a4b33'),granate:C('#5e2f2c'),
  luz:Object.assign(new T.MeshBasicMaterial({color:'#ffffff'}),{s:1}),ventana:Object.assign(new T.MeshBasicMaterial({color:'#d3e6ee'}),{s:1}),vidrio:Object.assign(new T.MeshLambertMaterial({color:'#bfe0e6',transparent:true,opacity:.28,depthWrite:false,side:T.DoubleSide}),{s:1}),panel:L(cv(128,128,g=>{g.fillStyle='#d5dadb';g.fillRect(0,0,128,128);g.fillStyle='#bfc6c8';for(let i=0;i<8;i++)g.fillRect(i*16,0,2,128)}),4),espejo:C('#c9d9df',{emissive:0x4a5a60})};
 M.pavesT=Object.assign(M.paves.clone(),{s:.8,transparent:true,opacity:.78});return M}
export function construir(plantas){
 plantas=plantas.filter(p=>p.salas.length);
 const M=materiales(),Q={},cajas=[],raiz=new T.Group(),avisos=[];
 const caras=[],objetos=[];let via='';const quad=(m,p,n,uv)=>{const q=Q[via+m]??={p:[],n:[],u:[],c:[]};q.c.push(caras.length);caras.push({m,p,n,via});for(const i of[0,1,2,0,2,3]){q.p.push(...p[i]);q.n.push(...n);q.u.push(uv[i][0]/M[m].s,uv[i][1]/M[m].s)}};
 // caja visible; mats: un nombre o {x0,x1,y0,y1,z0,z1}; col: añade colisión
 let Y0=0,f=0;const box=(x0,y0,z0,x1,y1,z1,mats,col)=>{y0+=Y0;y1+=Y0;if(x0>x1)[x0,x1]=[x1,x0];if(z0>z1)[z0,z1]=[z1,z0];const m=k=>typeof mats=='string'?mats:mats[k]===undefined?mats.d:mats[k];let a;
  if(a=m('x0'))quad(a,[[x0,y0,z0],[x0,y0,z1],[x0,y1,z1],[x0,y1,z0]],[-1,0,0],[[z0,y0-Y0],[z1,y0-Y0],[z1,y1-Y0],[z0,y1-Y0]]);
  if(a=m('x1'))quad(a,[[x1,y0,z1],[x1,y0,z0],[x1,y1,z0],[x1,y1,z1]],[1,0,0],[[-z1,y0-Y0],[-z0,y0-Y0],[-z0,y1-Y0],[-z1,y1-Y0]]);
  if(a=m('z0'))quad(a,[[x1,y0,z0],[x0,y0,z0],[x0,y1,z0],[x1,y1,z0]],[0,0,-1],[[-x1,y0-Y0],[-x0,y0-Y0],[-x0,y1-Y0],[-x1,y1-Y0]]);
  if(a=m('z1'))quad(a,[[x0,y0,z1],[x1,y0,z1],[x1,y1,z1],[x0,y1,z1]],[0,0,1],[[x0,y0-Y0],[x1,y0-Y0],[x1,y1-Y0],[x0,y1-Y0]]);
  if(a=m('y1'))quad(a,[[x0,y1,z1],[x1,y1,z1],[x1,y1,z0],[x0,y1,z0]],[0,1,0],[[x0,-z1],[x1,-z1],[x1,-z0],[x0,-z0]]);
  if(a=m('y0'))quad(a,[[x0,y0,z0],[x1,y0,z0],[x1,y0,z1],[x0,y0,z1]],[0,-1,0],[[x0,z0],[x1,z0],[x1,z1],[x0,z1]]);
  if(col)cajas.push([x0,y0,z0,x1,y1,z1])};
 // inv: frena al jugador pero no los disparos
 const choque=(x0,y0,z0,x1,y1,z1,inv)=>cajas.push([Math.min(x0,x1),y0+Y0,Math.min(z0,z1),Math.max(x0,x1),y1+Y0,Math.max(z0,z1),!!inv]);
 // en coordenadas de plano (y hacia L'Illa)
 const B=(x0,y0,x1,y1,h0,h1,m,col)=>box(x0,h0,-y1,x1,h1,-y0,m,col);
 const obj=(tipo,x,y,z,ry,o={},dib)=>{objetos.push({tipo,x,y:z+Y0,z:-y,ry,...o});if(dib){via=tipo+'~';dib();via=''}};
 const extra=(m,p,n)=>{m.userData.cara=caras.length;caras.push({m:'extra',p,n,via:''})};
 const cartel=(w,h,px,py,dib,x,y,z,ry)=>{const m=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshLambertMaterial({map:cv(px,py,dib),transparent:true,emissive:0x222222}));m.position.set(x,y+Y0,z);m.rotation.y=ry;m.renderOrder=2;raiz.add(m);const c=Math.cos(ry)*w/2,s=-Math.sin(ry)*w/2,Y=y+Y0;extra(m,[[x-c,Y-h/2,z-s],[x+c,Y-h/2,z+s],[x+c,Y+h/2,z+s],[x-c,Y+h/2,z-s]],[Math.sin(ry),0,Math.cos(ry)])};
 const pisos=[],ult=plantas.length-1;let base0;
 for(const plano of plantas){f=pisos.length;Y0=f*PISO;
 // --- salas, ajustando huecos menores de 30 cm
 const S=plano.salas.map(s=>({...s,x1:s.x+s.w,y1:s.y+s.d}));
 const ra=base0?.find(s=>s.t=='rampa');const pn=base0?.find(s=>s.t=='porche'&&/norte/i.test(s.n));for(const s of S)if(f&&ra&&/^pasillo.*rampa/i.test(s.n)){s.x=ra.x;if(pn)s.y1=pn.y+.3} // llega hasta la fachada del pabellón y hace de techo del porche
 const ejes=(a,b,base)=>{const n=new Map();for(const s of S)for(const k of[s[a],s[b]]){const v=+k.toFixed(2);n.set(v,(n.get(v)||0)+1)}const o=[];let c=[];const cierra=()=>{if(c.length)o.push(base?.find(k=>c.some(v=>Math.abs(v-k)<=.1))??c.reduce((p,q)=>n.get(q)>n.get(p)?q:p));c=[]};for(const v of[...n.keys()].sort((p,q)=>p-q)){if(c.length&&v-c[0]>.505)cierra();c.push(v)}cierra();return o};
 const xs=ejes('x','x1',pisos[0]?.xs),ys=ejes('y','y1',pisos[0]?.ys),aj=(l,k)=>l.reduce((a,b)=>Math.abs(b-k)<Math.abs(a-k)?b:a);
 for(const s of S){s.x=aj(xs,s.x);s.x1=aj(xs,s.x1);s.y=aj(ys,s.y);s.y1=aj(ys,s.y1);s.w=s.x1-s.x;s.d=s.y1-s.y;const n=s.n.toLowerCase();
  s.t=/^pasillo.*rampa/.test(n)?'pasarela':/fotos nuevas/.test(n)?'nueva':/^patio/.test(n)?'patio':/^porche/.test(n)?'porche':/^rampa/.test(n)?'rampa':/^entrada/.test(n)?'verja':/^balc/.test(n)?'balcon':/escaleras.*entrada/.test(n)?'esc2':/^escaler.*(torre|principal)/.test(n)?'torre':/^escaler.*(salida|norte)/.test(n)?'escR':/^escaler/.test(n)?'escU':/^pasillo|^vest|^hall|^distrib/.test(n)?'paso':/ventanilla|conserj/.test(n)?'mostrador':/ba[nñ]o/.test(n)?'bano':/comedor/.test(n)?'comedor':/gimnas/.test(n)?'gim':/bibliot/.test(n)?'biblio':/ordenador/.test(n)?'orden':/m[uú]sica/.test(n)?'musica':/pl[aá]stica/.test(n)?'plastica':/aula lab/.test(n)?'aulalab':/laborat/.test(n)?'lab':/profes|ampa/.test(n)?'profes':'aula';
  s.fuera=['patio','porche','rampa','verja','esc2','balcon','pasarela'].includes(s.t);s.esc=['torre','escU','escR'].includes(s.t);s.ext=f>0&&s.esc&&/exterior/.test(n);if(s.ext)s.fuera=true}
 const nx=xs.length-1,ny=ys.length-1,en=(x,y)=>S.filter(s=>x>s.x&&x<s.x1&&y>s.y&&y<s.y1).sort((a,b)=>a.w*a.d-b.w*b.d)[0]||null;
 const cel=[];for(let i=0;i<nx;i++){cel[i]=[];for(let j=0;j<ny;j++)cel[i][j]=en((xs[i]+xs[i+1])/2,(ys[j]+ys[j+1])/2)}
 const C=(i,j)=>i<0||j<0||i>=nx||j>=ny?null:cel[i][j];
 const pared=s=>!s?'piedra':s.ext?'verdeAgua':({nueva:'blanco',pasarela:'verdeAgua',patio:'verdeAgua',porche:'verdeAgua',rampa:'piedra',verja:'piedra',esc2:'piedra',paso:'mosaico',torre:'mosaico',escU:'mosaico',escR:'mosaico',balcon:'verdeAgua',comedor:'mosaico',mostrador:'mosaico',bano:'mosaicoAzul',gim:'blanco',musica:'blanco',lab:'blanco',aulalab:'blanco',orden:'blanco'})[s.t]||(f==0&&/2$/.test(s.n)&&s.t=='aula'?'mosaicoAzul':'aula');
 const suelo=s=>({pasarela:'barro',patio:'pista',porche:'hormigon',rampa:'acera',verja:'acera',balcon:'barro',gim:'limaSuelo'})[s.t]||'terrazo';
 for(let i=0;i<nx;i++)for(let j=0;j<ny;j++){const s=cel[i][j];if(!s||s.t=='esc2')continue;if(!f)B(xs[i],ys[j],xs[i+1],ys[j+1],-.3,0,{y1:suelo(s),d:null},true);else if(!s.esc)B(xs[i],ys[j],xs[i+1],ys[j+1],-.2,0,{y1:suelo(s),y0:s.t=='pasarela'?'hormigon':'techo',d:'hormigon'},true);
  if((!s.esc||f==ult)&&(!s.fuera||(s.t=='balcon'||s.ext)&&f==ult||s.t=='porche'&&/norte/i.test(s.n)))B(xs[i],ys[j],xs[i+1],ys[j+1],H,H+.19,{y0:s.t=='porche'?'hormigon':'techo',y1:'hormigon',d:'hormigon'},true)}
 // --- paredes
 const tipo=(a,b,v)=>{if(a===b)return null;if(!a||!b){const s=a||b;if(s.t=='balcon'||s.t=='pasarela'||s.ext)return'baranda';if(s.t=='rampa')return null;if(f)return s.t=='torre'?'torre':s.t=='paso'?'galeria':'ventanal';return s.t=='torre'?'torre':s.t=='verja'?'verja':s.t=='esc2'?'murete':s.fuera?'muro':'ext'}
  const t=[a.t,b.t],q=k=>t.includes(k);if(a.fuera&&b.fuera){if(q('rampa')&&(q('patio')||q('porche')))return null;if(q('verja')&&(q('rampa')||q('porche')))return'valla';return null}
  if(a.t=='paso'&&b.t=='paso')return null;if(q('nueva')&&q('paso'))return'pavesA';if(!v&&/^vest/i.test(a.t=='paso'?a.n:b.n)&&(q('patio')||q('porche')))return'pavesV';if(q('mostrador')&&q('paso'))return'mostrador';if(q('rampa')&&q('paso')&&/hall/i.test(a.n+b.n))return null;if(q('porche')&&/pasillo ba/i.test(a.n+b.n))return null;
  if(a.fuera!=b.fuera){if(q('porche')&&!v&&(q('comedor')||q('musica')||q('nueva')))return'cristal';return q('porche')||q('patio')?'patio':'llena'}return'llena'};
 const P=plano.puertas.map(d=>({...d,usada:false})),g=.08;
 const tramo=(v,pos,a,b,A,B_,est)=>{ // A = lado menor, B_ = lado mayor
  const W=(p,q,h0,h1,col=true,mA,mB)=>{if(q-p<.01)return;const ma=mA||pared(A),mb=mB||pared(B_);if(v)B(pos-g,p,pos+g,q,h0,h1,{x0:ma,x1:mb,d:est=='mostrador'?'negro':'blanco'},col);else B(p,pos-g,q,pos+g,h0,h1,{z1:ma,z0:mb,d:est=='mostrador'?'negro':'blanco'},col)};
  const X=(p,q,h0,h1)=>v?choque(pos-g,h0,-q,pos+g,h1,-p):choque(p,h0,-pos-g,q,h1,-pos+g);
  if(est=='mostrador')return W(a,b,0,1.05);
  if(est=='baranda'){const pr=A||B_;if(pr.t=='pasarela'&&!v&&!B_&&pn)return;if(pr.t=='pasarela'&&!v&&!A&&ra)a=Math.max(a,ra.x1);if(b-a<.05)return;X(a,b,0,1.1);if(v?(pos<.5||pos>47):pos<.5)v?choque(pos-g,1.1,-b,pos+g,PISO,-a,true):choque(a,1.1,-pos-g,b,PISO,-pos+g,true);v?B(pos-.03,a,pos+.03,b,1.02,1.08,'blancoMet'):B(a,pos-.03,b,pos+.03,1.02,1.08,'blancoMet');v?B(pos-.01,a,pos+.01,b,.1,.95,{x0:'vidrio',d:null}):B(a,pos-.01,b,pos+.01,.1,.95,{z0:'vidrio',d:null});for(let k=a;k<=b;k+=1.4)B(v?pos-.03:k,v?k:pos-.03,v?pos+.03:k+.06,v?k+.06:pos+.03,0,1.05,'blancoMet');return}
  if(est=='valla'){const h=P.filter(d=>!!d.v==v&&Math.abs((v?d.x:d.y)-pos)<=.6&&(v?d.y:d.x)>a&&(v?d.y:d.x)<b&&!d.usada);if(h.length){const d=h[0],c=v?d.y:d.x,w=Math.max(1,d.w)/2;d.usada=true;tramo(v,pos,a,Math.max(a,c-w),A,B_,est);tramo(v,pos,Math.min(b,c+w),b,A,B_,est);return}if(b-a<.05)return}
  if(est=='verja'||est=='valla'){if(est=='valla')W(a,b,0,1.5,true,'piedra','piedra');else if(v)return W(a,b,0,3.2,true,'piedra','piedra');X(a,b,0,H);for(let k=a+.1;k<b;k+=est=='valla'?1.5:.16)v?B(pos-.03,k,pos+.03,k+.05,est=='valla'?1.5:0,2.9,'blancoMet'):B(k,pos-.03,k+.05,pos+.03,0,2.9,'blancoMet');for(const h of est=='valla'?[2.1,2.85]:[.15,2.85])v?B(pos-.03,a,pos+.03,b,h,h+.05,'blancoMet'):B(a,pos-.03,b,pos+.03,h,h+.05,'blancoMet');return}
  if(est=='murete'){W(a,b,-1.8,1,true,'piedra','piedra');X(a,b,-2,5);return}
  if(est=='muro'){W(a,b,0,H,true,'piedra','piedra');return}
  const HH=PISO-.01,cuts=[];for(const d of P){if(!!d.v!=v||Math.abs((v?d.x:d.y)-pos)>.6)continue;const c=v?d.y:d.x,p=Math.max(a+.1,c-d.w/2),q=Math.min(b-.1,c+d.w/2);if(q-p>.5){cuts.push([p,q,d]);d.usada=true}}
  cuts.sort((p,q)=>p[0]-q[0]);let k=a;const ciego=(p,q)=>{if(q-p<.01)return;
   if(est=='torre'){if(f)W(p,q,0,HH,true,'pavesT','pavesT');else{W(p,q,0,1.3);W(p,q,1.3,HH,true,'pavesT','pavesT')}}
   else if(est=='pavesV'){W(p,q,0,.25);W(p,q,.25,HH,true,'pavesT','pavesT')}
   else if(est=='pavesA'){if(!v&&cuts.length&&q==cuts[0][0]&&q-p>1.4){const m=q-1;ciego(p,m);W(m,q,2.1,HH);W(m,q,0,.12);X(m,q,.12,2.1);B(m,pos-.01,q,pos+.01,.12,2.1,{z0:'vidrio',d:null});for(const c of[m,q-.05])B(c,pos-.1,c+.05,pos+.1,0,2.1,'blancoMet');return}W(p,q,0,.75);W(p,q,.75,2.35,true,'pavesT','pavesT');W(p,q,2.35,HH)}
   else if(est=='galeria'||est=='ventanal'){const G=est=='galeria',h0=G?1.15:1,h1=G?2.15:2.5,mm=G?'paves':undefined;W(p,q,0,h0,true,mm,mm);W(p,q,h1,HH,true,mm,mm);X(p,q,h0,h1);v?B(pos-.01,p,pos+.01,q,h0,h1,{x0:'vidrio',d:null}):B(p,pos-.01,q,pos+.01,h0,h1,{z0:'vidrio',d:null});const n=Math.max(1,Math.round((q-p)/(G?1.35:1.2)));for(let i=0;i<=n;i++){const c=p+(q-p)*i/n,e=i%3||!G?[h0,h1]:[0,HH];v?B(pos-.11,c-.035,pos+.11,c+.035,...e,'blancoMet'):B(c-.035,pos-.11,c+.035,pos+.11,...e,'blancoMet')}for(const h of[h0,h1-.05])v?B(pos-.1,p,pos+.1,q,h,h+.05,'blancoMet'):B(p,pos-.1,q,pos+.1,h,h+.05,'blancoMet')}
   else if(est=='cristal'){W(p,q,0,1.1,true,'blanco','blanco');W(p,q,2.7,H);X(p,q,1.1,2.7);const m='vidrio';v?B(pos-.01,p,pos+.01,q,1.1,2.7,{x0:m,d:null}):B(p,pos-.01,q,pos+.01,1.1,2.7,{z0:m,d:null});for(let c=p;c<=q+.01;c+=(q-p)/Math.max(1,Math.round((q-p)/2)))v?B(pos-.1,c-.05,pos+.1,c+.05,0,H,'verdeOsc'):B(c-.05,pos-.1,c+.05,pos+.1,0,H,'verdeOsc')}
   else if(est=='patio'){W(p,q,0,2.25);W(p,q,2.85,H);X(p,q,2.25,2.85);v?B(pos-.01,p,pos+.01,q,2.25,2.85,{x0:'vidrio',d:null}):B(p,pos-.01,q,pos+.01,2.25,2.85,{z0:'vidrio',d:null});for(let c=p;c<q;c+=1.6)v?B(pos-.05,c,pos+.05,c+.06,2.25,2.85,'blancoMet'):B(c,pos-.05,c+.06,pos+.05,2.25,2.85,'blancoMet')}
   else{W(p,q,0,HH);if(est=='ext'&&!(A?.t=='paso'&&v&&pos>39)){const n=Math.floor((q-p)/2);for(let i=0;i<n;i++){const c=p+(q-p)*(i+.5)/n,e=g+.015;v?B(pos-e,c-.6,pos+e,c+.6,1.75,2.55,{x0:'ventana',x1:'ventana',d:'blancoMet'}):B(c-.6,pos-e,c+.6,pos+e,1.75,2.55,{z0:'ventana',z1:'ventana',d:'blancoMet'});const r=e+.02;for(const[u0,u1,a0,a1]of[[-.64,.64,1.71,1.76],[-.64,.64,2.54,2.59],[-.64,-.59,1.76,2.54],[.59,.64,1.76,2.54],[-.02,.02,1.76,2.54]])v?B(pos-r,c+u0,pos+r,c+u1,a0,a1,'blancoMet'):B(c+u0,pos-r,c+u1,pos+r,a0,a1,'blancoMet')}}}};
  for(const[p,q,d]of cuts){if(p>k)ciego(k,p);W(p,q,2.1,HH);const cal=!A||!B_;
   if(cal){X(p,q,0,2.1);v?B(pos-.05,p,pos+.05,q,0,2.1,'verdeOsc'):B(p,pos-.05,q,pos+.05,0,2.1,'verdeOsc')}
   else if(d.w<=1.3){const o=.95;v?(B_.t=='paso'||A.fuera?B(pos-o,p-.04,pos,p,0,2.08,'verdeOsc'):B(pos,p-.04,pos+o,p,0,2.08,'verdeOsc')):(B_.t=='paso'?B(p-.04,pos-o,p,pos,0,2.08,'verdeOsc'):B(p-.04,pos,p,pos+o,0,2.08,'verdeOsc'))}k=Math.max(k,q)}
  ciego(k,b)};
 for(let i=0;i<=nx;i++){let a=0;for(let j=1;j<=ny;j++)if(j==ny||C(i-1,j)!==C(i-1,a)||C(i,j)!==C(i,a)){const A=C(i-1,a),D=C(i,a),t=(A||D)&&tipo(A,D,true);if(t)tramo(true,xs[i],ys[a],ys[j],A,D,t);a=j}}
 for(let j=0;j<=ny;j++){let a=0;for(let i=1;i<=nx;i++)if(i==nx||C(i,j-1)!==C(a,j-1)||C(i,j)!==C(a,j)){const A=C(a,j-1),D=C(a,j),t=(A||D)&&tipo(A,D,false);if(t)tramo(false,ys[j],xs[a],xs[i],A,D,t);a=i}}
 for(const d of P)if(!d.usada&&!(en(d.x,d.y)?.t=='verja'||en(d.x,d.y+.2)?.t=='verja')){const v=d.v,A=en(d.x-(v?.4:0),d.y-(v?0:.4)),D=en(d.x+(v?.4:0),d.y+(v?0:.4));if(!(A&&D&&!tipo(A,D)))avisos.push(d)}
 // --- mobiliario: se omite lo que tape una puerta
 const libre=(x0,y0,x1,y1)=>!P.some(d=>{const m=.95,hx=d.v?m:d.w/2,hy=d.v?d.w/2:m;return x1>d.x-hx&&x0<d.x+hx&&y1>d.y-hy&&y0<d.y+hy});
 const mueble=(x0,y0,x1,y1,h0,h1,m)=>{if(!libre(x0,y0,x1,y1))return false;B(x0,y0,x1,y1,h0,h1,m,true);return true};
 const mesa=(x0,y0,x1,y1,h,m,pata='metal',tipo)=>{if(!libre(x0,y0,x1,y1))return false;const dib=()=>{B(x0,y0,x1,y1,h-.04,h,m);for(const[x,y]of[[x0+.05,y0+.05],[x1-.05,y0+.05],[x0+.05,y1-.05],[x1-.05,y1-.05]])B(x-.025,y-.025,x+.025,y+.025,0,h-.04,pata)};if(tipo)obj(tipo,(x0+x1)/2,(y0+y1)/2,0,Math.PI/2,{w:y1-y0,d:x1-x0,h,c:m},dib);else dib();choque(x0,0,-y1,x1,h,-y0);return true};
 const silla=(x,y,dx,dy,m,pata='metal')=>{if(!libre(x-.2,y-.2,x+.2,y+.2))return;obj('silla',x,y,0,Math.atan2(-dx,dy)+(rnd2()-.5)*.35,{c:m},()=>{B(x-.19,y-.19,x+.19,y+.19,.42,.46,m);const e=.17;if(dx)B(x+dx*e-.02,y-.19,x+dx*e+.02,y+.19,.55,.82,m);else B(x-.19,y+dy*e-.02,x+.19,y+dy*e+.02,.55,.82,m);for(const a of[-.16,.16])for(const b of[-.16,.16])B(x+a-.012,y+b-.012,x+a+.012,y+b+.012,0,.42,pata)})};
 const taburete=(x,y,m,pata='metal')=>{if(!libre(x-.2,y-.2,x+.2,y+.2))return;obj('taburete',x,y,0,rnd2()*6,{c:m},()=>{B(x-.17,y-.17,x+.17,y+.17,.42,.47,m);B(x-.03,y-.03,x+.03,y+.03,0,.42,pata);if(pata!='metal')for(const a of[-.14,.14])for(const b of[-.14,.14])B(x+a-.015,y+b-.015,x+a+.015,y+b+.015,0,.42,pata)})};
 const luces=s=>{const L=s.w>s.d;const n=Math.max(1,Math.round((L?s.w:s.d)/3.2)),f=Math.max(1,Math.round((L?s.d:s.w)/3.5));for(let i=0;i<n;i++)for(let j=0;j<f;j++){const u=(L?s.x:s.y)+(L?s.w:s.d)*(i+.5)/n,w=(L?s.y:s.x)+(L?s.d:s.w)*(j+.5)/f;if((L?en(u,w):en(w,u))!==s)continue;L?B(u-.7,w-.07,u+.7,w+.07,H-.1,H-.02,'luz'):B(w-.07,u-.7,w+.07,u+.7,H-.1,H-.02,'luz')}};
 const pc=(x,y,dy)=>obj('pc',x,y,.74,dy>0?0:Math.PI,{},()=>{B(x-.24,y-.03,x+.24,y+.03,.86,1.18,'negro');B(x-.04,y-.04,x+.04,y+.04,.74,.86,'negro');B(x-.2,y-dy*.28-.07,x+.2,y-dy*.28+.07,.74,.76,'negro')});
 const estante=(x0,y0,x1,y1,h)=>{if(!mueble(x0,y0,x1,y1,0,h,'madera'))return;const L=x1-x0>y1-y0;for(let k=.25;k<h-.2;k+=.42)for(let u=(L?x0:y0)+.06;u<(L?x1:y1)-.1;u+=.09){const c=['rojo','azul','amarillo','verdeOsc','crema','naranja'][Math.floor(rnd()*6)],a=.2+rnd()*.1;L?B(u,y0-.02,u+.07,y1+.02,k,k+a,c):B(x0-.02,u,x1+.02,u+.07,k,k+a,c)}};
 const pizarras=s=>{const c=s.y+s.d/2,x=s.x+g+.02;B(x,c-1.3,x+.05,c+.7,.95,2.2,{x1:'pantalla',d:'negro'});B(x,c+.85,x+.04,c+1.75,1,2.1,{x1:'pizarra',d:'madera'})};
 const salon=(s,mm,sm,pata,grupos)=>{pizarras(s);const nx=Math.max(1,Math.floor((s.w-2.4)/1.35)),ny=Math.max(1,Math.floor((s.d-1.2)/1.6));for(let i=0;i<nx;i++)for(let j=0;j<ny;j++){const x=s.x+2.1+i*1.35,y=s.y+.7+j*((s.d-1.4)/ny)+.05;if(mesa(x,y,x+.55,y+1.2,.72,mm,pata,'pupitre'))for(const q of[.3,.9]){silla(x+.85,y+q,1,0,sm,pata);if(rnd2()<.3)obj('mochila',x+.3+rnd2()*.2,y+(q<.5?-.2:1.4),0,rnd2()*6,{c:'n'+Math.floor(rnd2()*6)})}}if(f||w0(s))obj('proyector',s.x+.75,s.y+s.d/2-.3,2.55,Math.PI/2);if(s.x1-1>s.x+3)estante(s.x1-.45,s.y+.4,s.x1-.1,s.y+2.2,1.1)};
 for(const s of S){const{x,y,x1,y1,w,d,t}=s,cx=x+w/2,cy=y+d/2;if(!s.fuera&&!s.esc)luces(s);
  if(t=='aula'){if(f)f==1?salon(s,'verdeMesa','verdeMesa'):salon(s,'madera','madera');else if(/4$/.test(s.n))salon(s,'amarilloMesa','amarilloMesa','verdeOsc');else if(/2$/.test(s.n)){salon(s,'madera','madera');B(x1-.5,y1-1.9,x1-.15,y1-1.55,0,H,'naranja',true)}else salon(s,'verdeMesa','verdeMesa')}
  if(t=='nueva'){for(const[a,b]of[[cy-2.9,cy-.05],[cy+.05,cy+2.9]]){B(x+g,a,x+g+.03,b,.85,2.15,'blancoMet');B(x+g+.03,a+.07,x+g+.04,b-.07,.92,2.08,{x1:'negro',d:null})}
   const T1={y1:'pantalla',d:'madera'};for(let i=0;i<3;i++)for(let j=0;j<5;j++){const a=x+1.5+i*1.55,b=y+.8+j*1.3;if(a+.75>x1-.5)continue;if(mesa(a,b,a+.75,b+1.28,.78,T1,'verdePata')){B(a+.1,b+.1,a+.65,b+1.18,.55,.57,'verdePata');for(const q of[.35,.95])taburete(a+1.05,b+q,(i+j)%3?'madera':'crema','verdePata')}}
   for(let i=0;i<3;i++)if(mueble(x+.75+i*.95,y1-.62,x+1.68+i*.95,y1-.14,0,1.95,'beige'))for(const e of[.42,.5])B(x+.75+i*.95+e,y1-.64,x+.77+i*.95+e,y1-.62,.95,1.1,'negro');
   B(x+.95,y1-.5,x+1.45,y1-.25,1.95,2.3,'amarilloMesa');B(x+.2,y1-.6,x+.6,y1-.2,0,H,'turquesa',true);B(x+1,y+g,x1-1.2,y+g+.1,.15,.7,'blancoMet');
   for(const[a,b,c]of[[1.6,1,'rojo'],[1.65,3.7,'negro'],[3.2,2.4,'negro'],[4.75,1.2,'azul'],[3.25,5,'verdeOsc']])if(x+a<x1-1)B(x+a,y+b,x+a+.3,y+b+.42,.78,1.2,c)}
  if(t=='profes'){if(d>4){mesa(cx-1.6,cy-.6,cx+1.6,cy+.6,.74,'madera');for(let i=0;i<4;i++){silla(cx-1.2+i*.8,cy-.9,0,-1,'azul');silla(cx-1.2+i*.8,cy+.9,0,1,'azul')}}else{mesa(x+.4,y1-1,x1-.4,y1-.3,.74,'madera')}estante(x1-.5,y+.3,x1-.12,y+2,1.9)}
  if(t=='lab'){for(const q of[.3,.68]){const yy=y+d*q;if(mueble(x+1.8,yy-.55,x1-1,yy+.55,0,.9,'blanco'))for(let k=x+2.3;k<x1-1.2;k+=.9){B(k-.06,yy-.06,k+.06,yy+.06,.9,1.06,'amarillo');B(k+.2,yy-.02,k+.24,yy+.02,.9,1.5,'metal');taburete(k,yy-.85,'azul');taburete(k,yy+.85,'azul');obj('microscopio',k-.3,yy+(Math.round(k*10)%2?-.25:.25),.9,(Math.round(k*10)%2?0:Math.PI)+.4)}}for(let k=0;k<5;k++)B(x1-.42,y+1+k*.5,x1-.15,y+1.3+k*.5,2.05,2.5,'pantalla');B(x1-.45,y+.8,x1-.1,y+3.6,2,2.05,'blanco');mueble(x1-.6,y+.4,x1-.1,y1-.4,0,.9,'blancoMet')}
  if(t=='aulalab'||t=='orden'){const yb=y1-.15;for(const[yy,dy]of[[y+.45,-1],[yb-.3,1]])for(let k=x+1.3;k<x1-1;k+=1.1)if(mesa(k-.5,yy-.3,k+.5,yy+.3,.74,'crema','negro')){pc(k,yy+dy*.05,dy);silla(k,yy-dy*.55,0,-dy,'crema')}for(const q of t=='aulalab'?[.38,.62]:[.5]){const yy=y+d*q;if(mesa(x+1.6,yy-.45,x1-1.4,yy+.45,.85,'azulMesa'))for(let k=x+2;k<x1-1.6;k+=.75){taburete(k,yy-.65,'azulMesa');taburete(k,yy+.65,'azulMesa')}}}
  if(t=='comedor'){for(let k=x+4.2;k<x1-1.4;k+=2.6)for(const[a,b]of[[y+.9,y+4.1],[y+4.9,y+d-1.5]])if(b-a>1&&mesa(k-.4,a,k+.4,b,.74,'crema'))for(let q=a+.35;q<b;q+=.62){taburete(k-.72,q,'rojo');taburete(k+.72,q,'rojo')}
   const n=Math.floor(w/5);for(let i=1;i<=n;i++){const k=x+w*i/(n+1)+1.3;if(libre(k-.2,cy-.2,k+.2,cy+.2))B(k-.18,cy-.18,k+.18,cy+.18,0,H,i%2?'turquesa':'naranja',true)}
   const a=y+1.3,b=y1-2.1;mueble(x+1.35,a,x+2.05,b,0,.95,'blancoMet');for(let q=a+.3;q<b-.8;q+=1.05)B(x+1.5,q,x+1.85,q+.8,.95,.97,'metal');B(x+2.06,a,x+2.35,b,.84,.87,'metal');
   for(let q=a;q<=b;q+=(b-a)/4)B(x+1.68,q-.02,x+1.72,q+.02,.95,1.5,'metal');B(x+1.69,a,x+1.71,b,1.12,1.5,{x0:'vidrio',d:null});B(x+1.4,a,x+2,b,1.5,1.53,'blancoMet');mueble(x+.12,a,x+.55,b,0,.9,'blancoMet');
   B(x1-g-.02,y+.1,x1-g,y1-.1,0,H,{x0:'lima',d:null})}
  if(t=='gim'){for(const yy of[y+1.2,y+3,y+4.8])if(yy+1.5<y1&&libre(x,yy,x+.2,yy+1.5)){for(let h=.2;h<2.6;h+=.2)B(x+.12,yy,x+.17,yy+1.5,h,h+.04,'madera');for(const e of[0,1.46])B(x+.08,yy+e,x+.2,yy+e+.05,0,2.65,'madera')}B(x+1.2,y1-g-.02,x1-1.2,y1-g,.5,2.3,{z1:'espejo',d:'madera'});B(x1-.45,y+1.6,x1-.4,y1-.4,.95,1,'madera');B(x1-g-.04,cy-.4,x1-g,cy+1.8,1,2.1,{x0:'pizarra',d:'maderaOsc'})}
  if(t=='biblio'){obj('globo',cx,y+2.4,.74,.5);estante(x+.12,y+1.2,x+.45,y1-.4,2);estante(x1-.45,y+1.2,x1-.12,y1-.4,2);estante(x+.8,y1-.45,x1-.8,y1-.12,2);for(const yy of[y+2.4,y+4.8])if(mesa(cx-1.1,yy-.45,cx+1.1,yy+.45,.74,'madera'))for(const k of[-.7,0,.7]){silla(cx+k,yy-.75,0,-1,'madera');silla(cx+k,yy+.75,0,1,'madera')}}
  if(t=='musica'){for(const[a,b,r]of[[x+.45,cy+1.35,1.4],[x+.45,cy+2,1.75]])if(libre(a-.25,b-.25,a+.25,b+.25))obj('guitarra',a,b,0,r);if(libre(x+.1,cy-2,x+.9,cy-1.1))obj('tambor',x+.5,cy-1.55,0,1.3);if(libre(x+.15,cy-.8,x+.75,cy+.8)){obj('piano',x+.45,cy,0,Math.PI/2,{},()=>B(x+.15,cy-.8,x+.75,cy+.8,0,1.15,'negro'));choque(x+.15,0,-cy-.8,x+.75,1.15,-cy+.8)}for(let i=0;i<3;i++){const yy=y+1.2+i*1.3;if(mueble(x1-1.6,yy,x1-.5,yy+.45,.45,.6,'madera'))for(let k=0;k<9;k++)B(x1-1.55+k*.115,yy-.03,x1-1.47+k*.115,yy+.48-k*.03,.6,.63,'maderaOsc')}for(let i=0;i<6;i++)silla(cx-.3+(i%2)*.8,y+1.4+Math.floor(i/2)*1.3,-1,0,'verdeMesa');B(x+.1,y1-2.2,x+.16,y1-1.8,1.3,1.8,'madera');B(x+.1,y1-2.03,x+.15,y1-1.97,1.8,2.4,'maderaOsc')}
  if(t=='plastica'){for(const yy of[y+2,y+4.4])for(const k of[x+1.4,x+4.9])if(mesa(k,yy-.6,k+2.6,yy+.6,.78,'crema'))for(let q=.4;q<2.5;q+=.8){taburete(k+q,yy-.85,'madera');taburete(k+q,yy+.85,'madera')}for(let i=0;i<6;i++)B(x+1+i*1.1,y1-g-.02,x+1.8+i*1.1,y1-g,1,1.6,{z1:['rojo','azul','amarillo','lima','naranja','turquesa'][i],d:null})}
  if(t=='bano'){ // cabinas con puerta al fondo, lavabos con espejo y luz, urinarios separados; los sanitarios van en src/shared/cobertura.js
   const G=w>5,col=/chicas/.test(s.n)?'tableroN':/chicos/.test(s.n)?'tableroT':f==1?'tableroM':f?'tableroA':'tableroT',nc=Math.floor((d-.3)/1.15),pc=(d-g*2)/nc,fx=x1-1.55;
   for(const[a,b,c,e,m]of[[x+g,y+g,x1-g,y+g+.012,{z0:'blanco',d:null}],[x+g,y1-g-.012,x1-g,y1-g,{z1:'blanco',d:null}],[x+g,y+g,x+g+.012,y1-g,{x1:'blanco',d:null}],[x1-g-.012,y+g,x1-g,y1-g,{x0:'blanco',d:null}]]){B(a,b,c,e,2.22,H-.005,m);B(a,b,c,e,2.18,2.22,Object.fromEntries(Object.keys(m).map(k=>[k,k=='d'?null:'negro'])))}
   for(let k=0;k<=nc;k++){const q=y+g+k*pc;if(k&&k<nc)B(fx,q-.015,x1-g,q+.015,.14,2.02,col,true);for(const e of k&&k<nc?[-.13,.13]:k?[-.13]:[.13])B(fx-.02,Math.min(q,q+e),fx+.02,Math.max(q,q+e),.05,2.02,'tablero',true);
    if(k==nc)break;const a=q+.13,b=q+pc-.13,z=(k*7+f*3+Math.round(x))%5;
    if(z==1)B(fx-.015,a+.01,fx+.015,b-.01,.14,1.96,col,true);else if(z==3){B(fx-.62,a,fx,a+.03,.14,1.96,col)}else B(fx,a,fx+.68,a+.03,.14,1.96,col);
    B(x1-g-.03,q+pc/2-.24,x1-g,q+pc/2+.24,.95,1.0,'blancoMet')}
   B(fx-.025,y+g,fx+.025,y1-g,2.02,2.07,'blancoMet');
   const espejo=(a,b,yy,s)=>{const e=(p,q)=>[Math.min(yy+s*p,yy+s*q),Math.max(yy+s*p,yy+s*q)],F=(p,q,x0,x1,h0,h1,m)=>{const[c,d]=e(p,q);B(x0,c,x1,d,h0,h1,m)};F(0,.025,a,b,1.12,1.88,{[s>0?'z0':'z1']:'espejo',d:'blancoMet'});F(0,.05,a,b,1.08,1.12,'blancoMet');F(0,.05,a,b,1.88,1.91,'blancoMet');F(.02,.1,a+.1,b-.1,1.99,2.05,{y0:'luz',d:'luz'});F(0,.12,a+.05,b-.05,2.05,2.08,'blancoMet')};
   if(G){const m=y+d/2,a=x+2.2,b=x1-2.75;B(a,m-.09,b,m+.09,0,2.1,{y1:'tablero',d:'mosaicoAzul'},true);B(a-.02,m-.11,b+.02,m+.11,2.1,2.14,'blancoMet');for(const s of[-1,1])espejo(a+.12,b-.12,m+s*.09,s);
    for(let k=0;k<5;k++){const u=x+1.55+k*.85;if(u>x1-2.1)break;B(u-.02,y+g,u+.02,y+.62,.45,1.5,'tablero',true)}
    for(const e of[x+3.4])B(e,y1-g-.1,e+1.5,y1-g,.38,.43,'madera')}
   else{const N=/chicos/.test(s.n),yy=N?y+g:y1-g,q=N?1:-1;espejo(x+.45,fx-.35,yy,q);if(N){for(const u of[x+.75,x+1.6])B(u+.4,y1-.62,u+.44,y1-g,.45,1.5,'tablero',true)}}
   for(let u=x+1.2;u<fx-.6;u+=2.4)B(u-.13,y+d/2+(G?1.5:0)-.13,u+.13,y+d/2+(G?1.5:0)+.13,.002,.006,{y1:'blancoMet',d:null})}
  if(t=='mostrador'){mesa(cx-.6,cy-.3,cx+.6,cy+.3,.74,'madera');B(cx-.24,cy-.03,cx+.24,cy+.03,.86,1.18,'negro')}
  if(t=='esc2'){const n=11,p=w/n;for(let i=0;i<n;i++)B(x1-(i+1)*p,y,x1-i*p,y1,-2.2,-.16*i,'acera',true)}
  if(s.esc){const R=(base0||S).find(o=>o.t==t)||s,n=10,r=PISO/20,ab=f>0; // la caja de escalera sale siempre de la 1ª planta
   const ts=s.ext?'barro':'terrazo',pel=(x0,y0,x1,y1,h,g=.32,al=ab)=>B(x0,y0,x1,y1,al?h-g:0,h,'granate',true);
   if(t=='escR'){const ly=R.y1-2.1,xa=R.x+1.9,xb=R.x1-1.2,p=(xb-xa)/20; // recta, deja paso a la salida
    if(f){for(const[a,b,c,e]of[[s.x,s.y,s.x1,ly],[s.x,ly,xa,s.y1],[xb,ly,s.x1,s.y1]])B(a,b,c,e,-.2,0,{y1:ts,y0:'techo',d:'granate'},true);
     B(xa,ly-.03,xb,ly+.03,1,1.05,'blancoMet');choque(xa,0,-ly-.03,xb,1.05,-ly+.03);for(let k=xa;k<xb;k+=.3)B(k,ly-.02,k+.03,ly+.02,0,1,'blancoMet')}
    if(f<ult)for(let i=0;i<20;i++){pel(xa+i*p,ly,xa+(i+1)*p,R.y1-.08,r*(i+1));B(xa+i*p,ly-.02,xa+i*p+.03,ly+.02,r*(i+1),r*(i+1)+.95,'blancoMet');if(s.ext){const h=r*(i+1);B(xa+i*p,R.y1-.05,xa+(i+1)*p,R.y1,h+.95,h+1.02,'blancoMet');B(xa+i*p,R.y1-.05,xa+i*p+.03,R.y1,h,h+.95,'blancoMet');choque(xa+i*p,h,-R.y1-.05,xa+(i+1)*p,h+1.05,-R.y1+.02,true)}}
    else{B(xa-.03,ly,xa+.03,R.y1,0,1.05,'blancoMet',true)}}
   else{const ys=R.y1-(t=='torre'?2.6:1.8),ya=ys-2.8,m=(R.x+R.x1)/2,p=.28;
    if(f)B(s.x,ys,s.x1,s.y1,-.2,0,{y1:ts,y0:'techo',d:'granate'},true);
    if(f&&s.x<R.x-.4){B(s.x,s.y,R.x,ys,-.2,0,{y1:ts,y0:'techo',d:'granate'},true);const baja=(a,b,h)=>{B(R.x-.03,a,R.x+.03,b,h+1,h+1.06,'blancoMet');B(R.x-.02,a,R.x+.02,a+.03,h,h+1,'blancoMet');choque(R.x-.04,h-.3,-b,R.x+.04,h+1.05,-a,true)};for(let k=R.y;k<ys-.05;k+=.3)baja(k,Math.min(ys,k+.3),0);
     if(f<ult){for(let i=0;i<n;i++)baja(ya+i*p,ya+(i+1)*p,PISO/2+r*(i+1));for(let k=R.y;k<ya-.05;k+=.3)baja(k,Math.min(ya,k+.3),PISO/2);B(R.x,R.y,R.x1,R.y+.05,PISO/2+1,PISO/2+1.06,'blancoMet');for(let k=R.x;k<R.x1;k+=.3)B(k,R.y,k+.03,R.y+.04,PISO/2,PISO/2+1,'blancoMet')}}
    if(f<ult){for(let i=0;i<n;i++){pel(m,ys-(i+1)*p,R.x1-.08,ys-i*p,r*(i+1));pel(R.x+.08,ya+i*p,m,ya+(i+1)*p,PISO/2+r*(i+1),.32,true);
      const yy=ys-(i+1)*p,h1=r*(i+1),h2=PISO/2+r*(n-i);choque(m-.03,h1-.2,-yy-p,m+.03,h2+.95,-yy);B(m-.02,yy,m+.02,yy+.04,h1,h2+.95,'blancoMet');B(m-.035,yy,m+.035,yy+p,h2+.92,h2+.98,'blancoMet')}
     pel(R.x+.08,R.y+.08,R.x1-.08,ya,PISO/2,.25,true)}
    else{B(m,ys-.03,R.x1,ys+.03,0,1.05,'blancoMet',true)}
    if(t=='torre'){B(R.x1-1.15,R.y+.75,R.x1-.75,R.y+1.15,f?0:PISO/2,PISO,'amarillo',true);
     if(!f){cartel(4.4,3.2,920,640,q=>{q.fillStyle='#6b2a20';q.strokeStyle='#6b2a20';q.lineCap='round';q.beginPath();q.moveTo(380,0);q.bezierCurveTo(395,200,390,300,330,370);q.lineTo(590,370);q.bezierCurveTo(545,300,535,200,545,0);q.fill();for(const[a,b,c,e,w]of[[345,350,60,430,46],[370,355,150,560,44],[410,360,270,620,42],[450,360,390,610,40],[490,360,500,625,42],[530,355,640,600,44],[565,350,760,560,44],[580,345,880,440,46]]){let px=a,py=b;for(let k=1;k<=14;k++){const u=k/14,x=a+(c-a)*u+Math.sin(u*7+a)*14,y=b+(e-b)*u*u;q.lineWidth=w*(1-u)+4;q.beginPath();q.moveTo(px,py);q.lineTo(x,y);q.stroke();if(k==8||k==11){q.lineWidth=7;q.beginPath();q.moveTo(x,y);q.lineTo(x+(k==8?-34:30),y+48);q.stroke()}px=x;py=y}}},R.x+3.3,3.55,-(R.y+g+.03),Math.PI);
      cartel(2.4,1.2,520,260,q=>{q.fillStyle='#1c1c1c';q.font='700 42px sans-serif';q.textAlign='right';["LA CLAU","DE L'EDUCACIÓ","NO ÉS ENSENYAR,","ÉS DESPERTAR"].forEach((l,i)=>q.fillText(l,510,55+i*56))},R.x1-g-.03,3.2,-(R.y+2.9),-Math.PI/2)}}}}
  if(t=='paso'&&/ba[nñ]os/i.test(s.n)){for(let k=y+.4;k+1.1<y1;k+=1.25){B(x+g,k,x+g+.02,k+1.05,1,1.7,{x1:'espejo',d:'blancoMet'});B(x+g,k+.2,x+g+.3,k+.8,.74,.86,'pantalla',true);B(x+g+.02,k+.48,x+g+.14,k+.52,.86,1,'metal')}}
  if(t=='paso'){if(/este/i.test(s.n))for(let k=y+1;k<y1-1;k+=1.15)if(libre(x1-.2,k,x1,k+.9)&&en(x1-.3,k+.45)===s)B(x1-g-.03,k,x1-g,k+.85,2.25,2.95,{x0:'crema',d:'negro'});
   if(/distrib/i.test(s.n))for(const[a,b]of[[x+2.2,y1-2.2],[x+2.2,y1-5.4]])B(a-.2,b-.2,a+.2,b+.2,0,H,'lima',true);
   if(/vest/i.test(s.n)){const sx=x1-.9;let sy=y1-1.4;while(sy>y+2&&!libre(sx-.4,sy-.75,sx+.5,sy+.75))sy-=.2;B(x+4.3,y+4.9,x+4.65,y+5.25,0,H,'lima',true);if(libre(sx-.4,sy-.4,sx+.5,sy+.4)){B(sx-.1,sy-.35,sx+.75,sy+.35,1.05,1.12,'madera');obj('figura',sx+.32,sy,1.12,-Math.PI/4,{},()=>{B(sx+.1,sy-.2,sx+.5,sy+.2,1.12,2.1,'maderaOsc');B(sx+.05,sy-.27,sx+.3,sy+.27,1.2,1.95,'crema');B(sx+.2,sy-.1,sx+.42,sy+.1,2.1,2.36,'crema');B(sx+.24,sy-.14,sx+.5,sy+.14,2.1,2.42,'negro')})}
    for(let i=0;i<7;i++){const a=sx-.5+(i%3)*.5,b=sy-1+Math.floor(i/3)*.7;if(!libre(a-.2,b-.2,a+.2,b+.2))continue;obj('planta',a,b,0,rnd2()*6,{e:.8+rnd2()*.4},()=>{B(a-.14,b-.14,a+.14,b+.14,0,.28,'tierra');B(a-.25,b-.25,a+.25,b+.25,.28,.6+rnd()*.5,'planta');B(a-.06,b-.06,a+.06,b+.06,.9,1.15,'rojo')})}}}
 }
 // --- patio
 const pa=S.find(s=>s.t=='patio'),por=S.filter(s=>s.t=='porche');
 const pz=plantas[1]?.salas.find(s=>/^pasillo.*rampa/i.test(s.n));
 if(pa){let a=pa.x+.4,b=pa.x1,c=pa.y,d=pa.y1;for(const p of por){if(p.x>pa.x+pa.w/2)b=Math.min(b,p.x);else if(p.y<pa.y+1)c=p.y1;else d=Math.min(d,p.y)}if(pz&&pz.y>pa.y+pa.d/2)d=Math.min(d,pz.y);
  const w=b-a-.6,l=d-c-.6,mx=(a+b)/2,my=(c+d)/2;const tx=cv(1024,Math.round(1024*l/w),(q,W,Hh)=>{const k=W/w;q.lineWidth=.08*k;const cam=(col,x0,y0,ww,hh)=>{q.strokeStyle=col;q.strokeRect(x0*k,y0*k,ww*k,hh*k)};cam('#f2f0ea',.6,.6,w-1.2,l-1.2);q.beginPath();q.moveTo(.6*k,Hh/2);q.lineTo(W-.6*k,Hh/2);q.stroke();q.beginPath();q.arc(W/2,Hh/2,3*k,0,7);q.stroke();for(const[yy,s]of[[.6*k,1],[Hh-.6*k,-1]]){q.beginPath();q.arc(W/2,yy,6*k,s>0?0:Math.PI,s>0?Math.PI:0);q.stroke()}for(const yy of[.08,.58]){cam('#6fb06a',1.4,l*yy,w-2.8,l*.34);q.beginPath();q.arc(1.4*k,Hh*(yy+.17),4.5*k,-1.57,1.57);q.stroke();q.beginPath();q.arc(W-1.4*k,Hh*(yy+.17),4.5*k,1.57,-1.57);q.stroke()}cam('#e0c04a',w*.2,2,w*.6,l-4)});
  const m=new T.Mesh(new T.PlaneGeometry(w,l),new T.MeshLambertMaterial({map:tx,transparent:true,polygonOffset:true,polygonOffsetFactor:-2}));m.rotation.x=-Math.PI/2;m.position.set(mx,.012,-my);m.receiveShadow=true;raiz.add(m);extra(m,[[mx-w/2,.012,-my+l/2],[mx+w/2,.012,-my+l/2],[mx+w/2,.012,-my-l/2],[mx-w/2,.012,-my-l/2]],[0,1,0]);
  for(const[yy,s]of[[c+.9,1],[d-.9,-1]]){for(const k of[-1.5,1.5])for(let i=0;i<10;i++)B(mx+k-.04,yy-.04,mx+k+.04,yy+.04,i*.2,(i+1)*.2,i%2?'rojo':'pantalla',i==0);for(let i=0;i<15;i++)B(mx-1.5+i*.2,yy-.04,mx-1.3+i*.2,yy+.04,1.96,2.04,i%2?'rojo':'pantalla');obj('porteria',mx,yy,0,s>0?0:Math.PI);choque(mx-1.5,0,-(yy-s*.62),mx+1.5,1.95,-(yy-s*.95),true);for(const k of[-1.5,1.5])choque(mx+k-.04,0,-yy,mx+k+.04,1.95,-(yy-s*.9),true)}
  for(const[xx,s]of[[a+.3,1],[b-.3,-1]])for(const q of[.25,.75]){const yy=c+(d-c)*q;B(xx-.08,yy-.08,xx+.08,yy+.08,0,3.3,'blancoMet',true);B(xx,yy-.05,xx+s*1.2,yy+.05,3.2,3.3,'blancoMet');B(xx+s*1.2,yy-.9,xx+s*1.25,yy+.9,2.9,3.95,'pantalla');for(const[e,f]of[[.25,0],[.7,0]])B(xx+s*(1.2+e)-.02,yy-.23,xx+s*(1.2+e)+.02,yy+.23,3.03,3.07,'naranja');for(const f of[-.23,.23])B(xx+s*1.25,yy+f-.02,xx+s*1.92,yy+f+.02,3.03,3.07,'naranja')}
  // porche norte: columnas verdes, como en las fotos
  if(pz)for(let k=pa.x+4;k<pa.x1-1.5;k+=5)B(k-.15,pz.y+.2,k+.15,pz.y+.5,0,H,'verdeOsc',true);
  else for(const p of por)if(p.y>pa.y+pa.d/2&&p.w>p.d)for(let k=p.x+5;k<p.x1-3;k+=5)B(k-.2,p.y+.2,k+.2,p.y+.6,0,H,'verdeOsc',true);
  if(pz)for(const yy of[50.35,54.2])for(let k=pa.x+2;k<pa.x1-2.5;k+=4.4)B(k,yy-.06,k+1.5,yy+.06,H-.09,H-.01,{y0:'luz',d:'blancoMet'});
  if(pz&&por.some(p=>/norte/i.test(p.n))){const p=por.find(p=>/norte/i.test(p.n)),q=pz.x+(pz.w??0);B(35,pz.y+(pz.d||2.25),pa.x1,p.y+.3,H,PISO,'hormigon',true)}
  // --- volúmenes de arriba (solo visuales)
  const sur=por.find(p=>p.y<pa.y+1&&p.w>p.d),est=por.find(p=>p.x>pa.x+pa.w/2),nor=por.find(p=>p.y>pa.y+pa.d/2&&p.w>p.d),tor=S.find(s=>s.t=='torre'),ver=S.find(s=>s.t=='verja'),xm=tor?tor.x1:pa.x1+11;
  const yn=nor?nor.y:pa.y1,xe=pa.x1,z=H+.2,x0=ver?ver.x1:pa.x;
  if(ver)B(0,0,.02,.02,0,.01,'piedra');
  const alt=plantas[1]?.salas||[];if(alt.length){const up=n=>alt.find(s=>n.test(s.n)),ps=up(/^pasillo sur/i),pe=up(/^pasillo este/i),top=PISO*plantas.length;
   if(ps&&pe){B(-.6,-1.3,xm+1.3,ps.y+ps.d+.9,top,top+.25,'hormigon');B(pe.x-.9,ps.y+ps.d+.9,xm+1.3,pe.y+pe.d+.6,top,top+.25,'hormigon')}}
  for(let j=0;j<ny;j++){const c=(ys[j]+ys[j+1])/2;if(c<51&&!en(xm-.4,c))B(xm-g,ys[j],xm+g,ys[j+1],0,PISO,'piedra',true)}
  const nr=S.filter(s=>s.y>=pa.y1-1&&s.t!='esc2'),nx0=Math.min(...nr.map(s=>s.x)),nx1=Math.max(...nr.map(s=>s.x1)),nyM=Math.max(...nr.map(s=>s.y1));B(nx0,yn+.3,nx1,nyM,z,13,{d:'panel',y1:'blancoMet',y0:'hormigon'},true);for(let k=nx0+1;k<nx1-3;k+=4)B(k,yn+.24,k+3.4,yn+.3,11,12.4,'ventana');if(!pz){for(const r of[.4,.75,1.1])B(pa.x,yn-.6,xe,yn-.56,z+r,z+r+.04,'blancoMet');B(pa.x,yn-.7,xe,yn+.3,z-.2,z,'hormigon')}}
 const rp=S.find(s=>s.t=='rampa');
 if(rp){const yt=pz?pz.y:rp.y1,sube=pz?PISO:0,n=Math.ceil((yt-rp.y)/.37),l=(yt-rp.y)/n,X0=rp.x,X1=rp.x1,abre=P.filter(d=>d.v&&Math.abs(d.x-X1)<.6&&d.y>rp.y&&d.y<yt);
  for(let i=0;i<n;i++){const a=rp.y+i*l,b=a+l,h=sube*(i+1)/n;B(X0,a,X1,b,0,h,{y1:null,y0:null,z0:null,z1:null,d:'piedra'},true);B(X0-.12,a,X0,b,0,h+2,'piedra',true);
   if(abre.some(d=>b>d.y-d.w/2-.1&&a<d.y+d.w/2+.1)){abre.forEach(d=>d.usada=true);continue}
   B(X1-.12,a,X1,b,h,h+.4,'piedra',true);B(X1-.09,a,X1-.04,b,h+1.05,h+1.1,'blancoMet');B(X1-.08,a,X1-.05,b,h+.72,h+.75,'blancoMet');if(i%4==0)B(X1-.09,a,X1-.04,a+.05,h+.4,h+1.05,'blancoMet');choque(X1-.12,h+.4,-b,X1,h+1.1,-a,true)}
  quad('acera',[[X0,.005,-rp.y],[X1,.005,-rp.y],[X1,sube+.005,-yt],[X0,sube+.005,-yt]],[0,.996,.09],[[X0,rp.y],[X1,rp.y],[X1,yt],[X0,yt]]);
  if(pz){B(X0,yt,X1,rp.y1,0,PISO-.21,'piedra',true);B(X0-.12,yt,X0,rp.y1,0,PISO+2,'piedra',true)}}
 for(let i=avisos.length;i--;)if(P.includes(avisos[i])&&avisos[i].usada)avisos.splice(i,1);
 pisos.push({salas:S,en,xs,ys,puertas:plano.puertas});if(!f)base0=S;
 }
 Y0=0;const{xs,ys,salas:S}=pisos[0],ny=ys.length-1;
 // entorno
 const suel=new T.Mesh(new T.PlaneGeometry(260,260),Object.assign(M.acera.clone()));suel.material.map=M.acera.map.clone();suel.material.map.repeat.set(130,130);suel.rotation.x=-Math.PI/2;suel.position.set(20,-1.95,-40);raiz.add(suel);
 const lim=[Math.min(...xs)-6,Math.max(...xs)+6,ys[0]-7];B(lim[0],lim[2],lim[1],ys[0],-.5,-.02,'acera');B(Math.max(...S.filter(s=>!s.fuera).map(s=>s.x1)),ys[0],lim[1],ys[ny]+4,-.5,-.02,'acera');
 for(const[x,y]of[[8,-4],[17,-4.5],[26,-4],[34,-5],[51.5,14],[51.5,26],[51.5,38]]){obj('arbol',x,y,-.1,rnd2()*6,{e:.9+rnd2()*.3},()=>{B(x-.15,y-.15,x+.15,y+.15,-.1,3,'maderaOsc');for(let i=0;i<5;i++){const a=(rnd()-.5)*2,b=(rnd()-.5)*2,r=1+rnd()*.7;B(x+a-r,y+b-r,x+a+r,y+b+r,3+rnd(),4.6+rnd()*1.6,'planta')}})}
 // cada cara ocupa un rectángulo del mapa de luz; las esquinas caen en el centro de un texel, así no hace falta margen
 const len=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1],a[2]-b[2]),LW=2048;
 for(const c of caras){const u=len(c.p[1],c.p[0]),v=len(c.p[3],c.p[0]),D={pista:7,extra:7,terrazo:6,acera:3,panel:2,hormigon:3,techo:6}[c.m]||5,t=l=>Math.min(400,l<.12?1:Math.max(2,Math.round(l*D)+1));c.w=c.via||u*v<.02?1:t(u);c.h=c.via||u*v<.02?1:t(v);c.r=c.h>c.w}
 let lx=0,ly=0,lh=0;for(const c of[...caras].sort((a,b)=>Math.min(b.w,b.h)-Math.min(a.w,a.h)||Math.max(b.w,b.h)-Math.max(a.w,a.h))){const w=Math.max(c.w,c.h),h=Math.min(c.w,c.h);if(lx+w>LW){lx=0;ly+=lh;lh=0}c.x=lx;c.y=ly;lx+=w;lh=Math.max(lh,h)}
 const LH=Math.ceil((ly+lh)/4)*4,luv=(c,i)=>{let a=(i==1||i==2)?c.w-1:0,b=i>1?c.h-1:0;if(c.r)[a,b]=[b,a];return[(c.x+a+.5)/LW,(c.y+b+.5)/LH]};
 raiz.traverse(m=>{const k=m.userData.cara;if(k===undefined)return;const c=caras[k];m.geometry.setAttribute('uv1',new T.Float32BufferAttribute([3,2,0,1].flatMap(i=>luv(c,i)),2))});
 for(const k0 in Q){const G=new T.BufferGeometry(),q=Q[k0],[tipo,k]=k0.includes('~')?k0.split('~'):['',k0];G.setAttribute('uv1',new T.Float32BufferAttribute(q.c.flatMap(i=>[0,1,2,0,2,3].flatMap(j=>luv(caras[i],j))),2));G.setAttribute('position',new T.Float32BufferAttribute(q.p,3));G.setAttribute('normal',new T.Float32BufferAttribute(q.n,3));G.setAttribute('uv',new T.Float32BufferAttribute(q.u,2));const m=new T.Mesh(G,M[k]);m.castShadow=!['vidrio','luz','ventana','pavesT'].includes(k);m.receiveShadow=k!='vidrio';m.renderOrder=k=='pavesT'?1:k=='vidrio'?3:0;m.name=k;m.userData.tipo=tipo;raiz.add(m)}
 return{raiz,cajas,pisos,avisos,caras,objetos,LW,LH}}
