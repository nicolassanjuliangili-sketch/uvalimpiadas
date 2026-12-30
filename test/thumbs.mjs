// ¿Es conducible? Manos simuladas, sin ninguna ayuda del juego: reflejos lentos, pulso tembloroso, con y sin derrape
import { buildTrack, mod, at } from '../src/shared/track.js'; import { newKart, stepKart } from '../src/shared/kart.js';
for(const id of ['uvas','turron','cava']){const T=buildTrack(id);
for(const [nm,lag,noise,mode] of [['a fondo sin derrapar',.2,.1,'no'],['levanta el pie',.2,.1,'lift'],['derrapa hábil',.16,.06,'dr'],['derrapa normal',.24,.15,'dr'],['torpe derrapa',.32,.3,'dr'],['torpe levanta',.32,.3,'lift']]){
 let R=[];for(let rep=0;rep<6;rep++){const k=newKart(-5,1.6),n={},A={},B={};let t=0,q=[],inp=0,w=0,dr=false,gas=1;
 while(k.s<T.L*3&&t<400){t+=1/60;at(T,k.s,k.d,A);at(T,k.s+6+Math.max(6,k.v*.34),0,B);const he=Math.atan2(A.tz,A.tx)+k.h,be=Math.atan2(B.z-A.z,B.x-A.x),er=Math.atan2(Math.sin(be-he),Math.cos(be-he));
  let far=0,now=0;for(let j=3;j<22;j+=3)far=Math.max(far,Math.abs(T.k[Math.floor(mod(k.s+j,T.L))]));for(let j=2;j<9;j+=2)now=Math.max(now,Math.abs(T.k[Math.floor(mod(k.s+j,T.L))]));
  w+=(Math.random()-.5)*noise-w*.04;q.push([er*(lag>.3?1.9:lag>.21?2.5:3.4)+w,now>.036,far]);if(q.length>lag*60){const z=q.shift();inp=Math.max(-1,Math.min(1,z[0]));inp=Math.sign(inp)*Math.pow(Math.max(0,Math.abs(inp)-.05)/.95,1.2);dr=mode==='dr'&&z[1]&&(k.drift!==0||Math.abs(inp)>.25);gas=mode==='lift'&&z[2]>.045&&k.v>23?.6:1;}
  stepKart(k,inp,1/60,T,t*1000,1,e=>n[e]=(n[e]||0)+1,gas,dr);}
 R.push([t,k.stats.wall,k.stats.off,n.drift||0,n.mini||0,n.fall||0]);}
 const a=R[0].map((_,i)=>(R.reduce((s,r)=>s+r[i],0)/R.length).toFixed(1));console.log(id,nm.padEnd(22),a[0]+' s','muros',a[1],'fuera',a[2],'derrapes',a[3],'miniturbos',a[4],'caidas',a[5]);}}
