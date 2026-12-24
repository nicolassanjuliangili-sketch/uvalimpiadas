import './base.css'; import './race.css'; import './demo.css';
import { CIRCUITS, buildTrack } from '../shared/track.js'; import { practice, drawMap } from './race.js'; import { practiceFly } from './fly.js'; import { BUNCH, CHARS, charSVG, uri } from './art.js'; import { audioOn } from './audio.js';
let av = Math.random() * 12 | 0; const $ = s => document.querySelector(s); window.T0 = { get cur() { return practice.cur; } };
$('.logo').innerHTML = BUNCH;
$('.chars').innerHTML = CHARS.map((c, i) => `<button data-i="${i}" aria-label="${c.name}"><img src="${uri(charSVG(i))}" alt=""></button>`).join('');
const mark = () => document.querySelectorAll('.chars button').forEach((b, i) => b.classList.toggle('on', i === av)); mark(); $('.chars').onclick = e => { const b = e.target.closest('button'); if (b) { av = +b.dataset.i; mark(); } };
$('.tracks').innerHTML = CIRCUITS.map(c => `<button data-c="${c.id}"><canvas width="240" height="240"></canvas><span><b>${c.name}</b>${c.tag}</span></button>`).join('');
$('.flyb').onclick = () => { audioOn(); $('main').hidden = true; const go = () => { practice.cur = practiceFly(document.body, { name: 'Tú', av }, { onExit: a => { if (a) return go(); $('main').hidden = false; practice.cur = null; } }); }; go(); };
document.querySelectorAll('.tracks button').forEach(b => { drawMap(b.firstChild, buildTrack(b.dataset.c), []); b.onclick = () => { audioOn(); $('main').hidden = true; practice.cur = practice(document.body, { name: 'Tú', av }, { circuit: b.dataset.c, n: 9, onExit: () => { $('main').hidden = false; practice.cur = null; } }); }; });
