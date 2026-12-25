// Copia a public/p los iconos 3D que usa la lista de precios (Fluent Emoji de Microsoft, licencia MIT).
// Uso, dentro de tools: npm i --no-save @lobehub/fluent-emoji-3d && node icons.mjs
import fs from 'fs'; import {RAW} from '../src/shared/prices.js';
const d='./node_modules/@lobehub/fluent-emoji-3d/assets/', out='../public/p/'; fs.mkdirSync(out,{recursive:true});
const seg=new Intl.Segmenter('es',{granularity:'grapheme'}), G={}, miss=[], used=new Set(); let b=0;
for(const r of RAW){G[r[4]]=(G[r[4]]||0)+1; if(!(r[3]>0)||!r[5])console.log('mal',r); for(const {segment:c} of seg.segment(r[2])){const h=[...c].map(x=>x.codePointAt(0).toString(16)), k=h.filter(x=>x!=='fe0f').join('-'); if(used.has(k))continue; const f=[h.join('-'),k,k+'-fe0f'].map(x=>d+x+'.webp').find(fs.existsSync); if(!f){miss.push(c+' '+k+' '+r[0]);continue;} fs.copyFileSync(f,out+k+'.webp'); used.add(k); b+=fs.statSync(f).size;}}
const N=RAW.map(r=>r[0]); console.log(RAW.length,G,'iconos',used.size,(b>>10)+'KB','repetidos',N.filter((n,i)=>N.indexOf(n)!==i),'faltan',miss);
