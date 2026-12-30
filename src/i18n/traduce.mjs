// Cambia los textos de un archivo por los del diccionario al compilar la versión en inglés.
// Las claves son el texto tal cual, y cada ${…} se escribe {}. En la traducción, {} va por orden y {0}, {1}… permite cambiarlo.
const X = '\uE000';
// Parte el código en trozos: código, cadenas y plantillas (con sus expresiones dentro)
export function lee(s, i = 0, fin = null) {
  const out = []; let c0 = i, prev = '', hondo = 0; const corta = j => { if (j > c0) out.push({ k: 'c', v: s.slice(c0, j) }); };
  while (i < s.length) { const c = s[i];
    if (fin === '}' && c === '}' && !hondo) { corta(i); return { out, i }; }
    if (c === '{') hondo++; if (c === '}') hondo--;
    if (c === '/' && s[i + 1] === '/') { while (i < s.length && s[i] !== '\n') i++; continue; }
    if (c === '/' && s[i + 1] === '*') { i = s.indexOf('*/', i) + 2; continue; }
    if (c === '/' && (/[=(,:;!&|?{}\[<>+*%~^-]$/.test(prev) || !prev || /\b(return|typeof|case|in|of)$/.test(prev))) { let q = 0; i++; for (; s[i] !== '/' || q; i++) { if (s[i] === '\\') i++; else if (s[i] === '[') q = 1; else if (s[i] === ']') q = 0; } i++; prev = 'x'; continue; }
    if (c === "'" || c === '"') { corta(i); let j = i + 1; while (s[j] !== c) j += s[j] === '\\' ? 2 : 1; out.push({ k: 's', q: c, v: s.slice(i + 1, j) }); i = c0 = j + 1; prev = 'x'; continue; }
    if (c === '`') { corta(i); let v = ''; const e = []; i++; while (s[i] !== '`') { if (s[i] === '\\') { v += s.slice(i, i + 2); i += 2; } else if (s[i] === '$' && s[i + 1] === '{') { const r = lee(s, i + 2, '}'); e.push(r.out); v += X; i = r.i + 1; } else v += s[i++]; } out.push({ k: 't', v, e }); i = c0 = i + 1; prev = 'x'; continue; }
    if (!/\s/.test(c)) prev = /[\w$]/.test(c) && /[\w$]$/.test(prev) && /[\w$\s]/.test(s[i - 1]) && !/\s/.test(s[i - 1]) ? prev + c : c; i++; }
  corta(i); return { out, i };
}
const llano = v => v.replace(/\\(['"`])/g, '$1'), ATR = /((?:aria-label|placeholder|title|alt)=")([^"]*)(")/g;
export const LETRA = /[a-záéíóúñü]{2}|[¡¿]/i;
export function traduce(src, D, vistos = new Set(), falta = () => {}) {
  // Un texto suelto, con su espacio de alrededor
  const uno = (raw, orden, html) => { const m = raw.match(/^(\s*)([\s\S]*?)(\s*)$/), k = llano(m[2]).replaceAll(X, '{}'); if (!LETRA.test(k.replaceAll('{}', ''))) return [raw, orden]; const t = D[k]; if (t == null) { falta(k, html); return [raw, orden]; } vistos.add(k); let n = 0; const o = []; const r = t.replace(/\{(\d*)\}/g, (_, d) => { o.push(orden[d === '' ? n++ : +d]); return X; }); return [m[1] + r + m[3], o]; };
  const plantilla = (v, e) => { // v con marcas X; e, las expresiones ya escritas
    let n = 0, out = '', ex = []; const toma = t => { const c = t.split(X).length - 1, r = e.slice(n, n + c); n += c; return r; };
    if (!/[<>]/.test(v)) { const [r, o] = uno(v, e, false); return [r, o]; }
    const re = /<[^>]*>?/g; let p = 0, m; const ini = v.search(/[<>]/); if (v[ini] === '>') { re.lastIndex = p = ini + 1; const t = v.slice(0, p); ex.push(...toma(t)); out += t; }
    const texto = t => { const [r, o] = uno(t, toma(t), true); out += r; ex.push(...o); };
    while ((m = re.exec(v))) { texto(v.slice(p, m.index)); let q = 0; const t = m[0]; ATR.lastIndex = 0; let a; while ((a = ATR.exec(t))) { const pre = t.slice(q, a.index) + a[1]; ex.push(...toma(pre)); out += pre; const [r, o] = uno(a[2], toma(a[2]), true); out += r + a[3]; ex.push(...o); q = ATR.lastIndex; } ex.push(...toma(t.slice(q))); out += t.slice(q); p = re.lastIndex; }
    texto(v.slice(p)); return [out, ex]; };
  const escribe = L => L.map(t => { if (t.k === 'c') return t.v;
    if (t.k === 's') { const v = llano(t.v), r = plantilla(v, [])[0]; return r === v ? t.q + t.v + t.q : t.q + r.replaceAll(t.q, '\\' + t.q) + t.q; }
    const [r, o] = plantilla(t.v, t.e.map(escribe)); let i = 0; return '`' + r.replaceAll(X, () => '${' + o[i++] + '}') + '`'; }).join('');
  return escribe(lee(src).out);
}
