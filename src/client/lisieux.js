// Decoración de la escuela, independiente del plano, los choques y las reglas.
// Una sola hoja de imágenes para todos los detalles. Solo se crea al montar el edificio.
import * as T from 'three';
import { PISO } from './mundo.js';

const PI = Math.PI,
  E = PI / 2,
  O = -E;
const tinta = ['#177a77', '#f2b830', '#c34334', '#4982b2', '#8a659e', '#da7542'];
function laminas() {
  const c = document.createElement('canvas');
  c.width = c.height = 2048;
  const g = c.getContext('2d'),
    uv = {};
  let seed = 31,
    slot = 0;
  const r = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  function ficha(id, draw) {
    const x = (slot % 4) * 512,
      y = (slot >> 2) * 256;
    slot++;
    uv[id] = [(x + 6) / 2048, 1 - (y + 250) / 2048, (x + 506) / 2048, 1 - (y + 6) / 2048];
    g.save();
    g.translate(x, y);
    g.beginPath();
    g.rect(0, 0, 512, 256);
    g.clip();
    draw();
    g.restore();
  }
  const rect = (x, y, w, h, b) => {
    g.fillStyle = b;
    g.fillRect(x, y, w, h);
  };
  const dot = (x, y, a, b) => {
    g.fillStyle = b;
    g.beginPath();
    g.arc(x, y, a, 0, 7);
    g.fill();
  };
  const line = (x, y, X, Y, b, w = 2) => {
    g.strokeStyle = b;
    g.lineWidth = w;
    g.beginPath();
    g.moveTo(x, y);
    g.lineTo(X, Y);
    g.stroke();
  };
  const texto = (t, x, y, size, b, font = 'bold sans-serif', max = 470) => {
    const [style, family] = font.split(' ');
    g.fillStyle = b;
    g.font = style + ' ' + size + 'px ' + family;
    g.fillText(t, x, y, max);
  };
  const fondo = (b) => rect(0, 0, 512, 256, b);
  const ruido = (n) => {
    for (let i = 0; i < n; i++) rect(512 * r(), 256 * r(), 1 + r() * 3, 1 + r() * 3, r() > 0.5 ? '#ffffff19' : '#06153018');
  };
  function grad(a, b) {
    const l = g.createLinearGradient(0, 0, 0, 256);
    l.addColorStop(0, a);
    l.addColorStop(1, b);
    return l;
  }
  ficha('liso', () => fondo('white'));
  ficha('flor', () => {
    fondo('#fff4d9');
    for (let i = 0; i < 6; i++) {
      const x = 46 + i * 84,
        y = 88 + r() * 32;
      rect(x - 3, y, 6, 104, '#479065');
      for (let j = 0; j < 6; j++) dot(x + 22 * Math.cos((j * PI) / 3), y + 22 * Math.sin((j * PI) / 3), 15, tinta[i]);
      dot(x, y, 15, '#ffe58f');
      dot(x + 9, y + 52, 9, '#479065');
      texto('AEIOU!'[i], x - 14, 51, 37, tinta[i]);
      rect(x - 22, 184, 44, 40, '#b55d3b');
    }
    ruido(800);
  });
  ficha('cosmos', () => {
    fondo(grad('#0c223d', '#32576b'));
    for (let i = 0; i < 190; i++) dot(r() * 512, r() * 256, r() * 1.5, '#fff9');
    texto('EL SISTEMA SOLAR', 20, 49, 26, '#fff');
    for (let i = 0; i < 8; i++) {
      const x = 12 + i * 66,
        y = 135 + 18 * Math.sin(i),
        a = [57, 7, 12, 16, 11, 30, 23, 17][i];
      dot(x, y, a, ['#ffc84e', '#c69b81', '#f1b757', '#48aed9', '#d97040', '#e9cc9d', '#d5aa80', '#75d2e0'][i]);
      dot(x + a * 0.2, y + a * 0.1, a * 0.82, '#15193128');
      if (i === 6) line(x - 38, y + 12, x + 38, y - 12, '#fcdd98', 6);
    }
    texto(
      'MERCURI      VENUS      TERRA       MART          JÚPITER       SATURN       URÀ',
      55,
      222,
      12,
      '#c7e9ef',
      'bold sans-serif',
      438,
    );
  });
  ficha('ones', () => {
    fondo('#f1ece2');
    texto('ONES  /  03', 28, 54, 30, '#203d49');
    for (let i = 0; i < 27; i++) rect(23 + i * 18, 78, 1, 145, '#b9cbca');
    for (let i = 0; i < 9; i++) rect(23, 78 + i * 18, 460, 1, '#b9cbca');
    for (let j = 0; j < 2; j++)
      for (let i = 0; i < 460; i++) {
        const y = (a) => 150 + 60 * Math.sin(a * (j + 1) * 0.025);
        line(i + 23, y(i), i + 24, y(i + 1), tinta[j * 2], 4);
      }
    texto('λ     f     v', 355, 54, 26, '#bb452d');
  });
  for (let i = 0; i < 3; i++) {
    ficha('classe' + i, () => {
      fondo(grad('#f4f1e9', '#d4e4e6'));
      const col = tinta[[2, 0, 3][i]];
      rect(0, 0, 512, 16, col);
      texto(['ELS COLORS', 'EL MEDITERRANI', 'TRIGONOMETRIA'][i], 32, 69, 38, col);
      if (!i) {
        for (let j = 0; j < 6; j++) {
          dot(62 + j * 77, 146, 34, tinta[j]);
          texto('ABCDEF'[j], 50 + j * 77, 218, 29, tinta[j]);
        }
      } else if (i === 1) {
        for (let j = 0; j < 7; j++)
          for (let k = 0; k < 440; k++)
            rect(32 + k, 130 + j * 14 + Math.sin(k / 30 + j * 0.6) * 20, 2, 15, ['#82c4cd', '#488aa6', '#26668a'][j % 3]);
        dot(410, 96, 23, '#f1ae37');
      } else {
        line(45, 210, 217, 96, col, 5);
        line(217, 96, 217, 210, col, 5);
        line(45, 210, 217, 210, col, 5);
        texto('sin α = a / c', 268, 143, 30, '#253f51');
        texto('a² + b² = c²', 268, 192, 30, '#253f51');
      }
    });
    ficha('guix' + i, () => {
      fondo(grad('#32433d', '#1b322e'));
      ruido(4000);
      for (let k = 0; k < 55; k++) line(r() * 480, r() * 250, r() * 500, r() * 250, '#fff1', 1);
      const lines = [
        ['Bon dia!', '1  2  3  4  5', 'A  E  I  O  U'],
        ['Dilluns', '1. Lectura', '2. Projecte'],
        ['Examen', 'Δx = v · t', 'F = m · a'],
      ][i];
      lines.forEach((s, j) => texto(s, 35, 64 + j * 75, 54, j ? 'white' : '#ffdf89', 'italic serif'));
    });
    ficha('pas' + i, () => {
      fondo(['#c55339', '#14706a', '#345275'][i]);
      rect(0, 0, 13, 256, '#fac85d');
      texto('0' + (i + 1), 26, 187, 173, 'white', 'bold sans-serif', 186);
      texto(['PETITS', 'MITJANS', 'GRANS'][i], 236, 135, 53, 'white', 'bold sans-serif', 249);
      texto('L I S I E U X', 239, 182, 24, '#ffe39e');
    });
  }
  for (let k = 0; k < 3; k++)
    ficha('tauler' + k, () => {
      fondo('#805536');
      rect(7, 7, 498, 242, '#bb936c');
      ruido(2200);
      rect(15, 13, 480, 45, '#f3edda');
      texto(['ELS NOSTRES DIBUIXOS', 'PROJECTES DE RECERCA', 'SERVEI COMUNITARI'][k], 28, 46, 26, '#2d4342');
      for (let j = 0; j < 5; j++) {
        g.save();
        g.translate(63 + 96 * j, 149 + r() * 8);
        g.rotate((r() - 0.5) * 0.16);
        rect(-39, -78, 86, 158, '#35200d55');
        rect(-41, -81, 86, 158, '#faf9ef');
        const b = tinta[(j + k) % 6];
        dot(1, -76, 4, b);
        if (!k) {
          dot(21, -47, 13, '#f6b52f');
          rect(-22, 0, 46, 45, b);
          for (let a = 0; a < 35; a++) rect(-a, -34 + a, a * 2, 2, tinta[(j + 2) % 6]);
          rect(-8, 18, 16, 27, '#f9d09e');
          rect(-40, 44, 84, 5, '#8dc480');
        } else {
          rect(-34, -63, 71, 12, b);
          for (let a = 0; a < 12; a++) rect(-33, -42 + a * 9, 45 + r() * 21, 3, '#9b9c9b');
          rect(-34, -20, 72, 56, '#eee');
          for (let a = 0; a < 5; a++) rect(-29 + a * 13, 31, 9, -r() * 45, b);
        }
        g.restore();
      }
    });
  ficha('quadern', () => {
    fondo('#fbf9eb');
    for (let i = 1; i < 17; i++) rect(0, i * 15, 512, 1, '#a8c1d9');
    rect(250, 0, 9, 256, '#b3a995');
    for (let i = 0; i < 12; i++) rect(244, i * 21 + 8, 22, 4, '#423f36');
    for (let j = 0; j < 2; j++)
      for (let i = 0; i < 11; i++) line(24 + j * 260, 45 + 15 * i, 94 + r() * 132 + j * 260, 43 + 15 * i, '#42698c', 2);
  });
  ficha('grada', () => {
    fondo('#11353c');
    for (let i = 0; i < 40; i++) dot(512 * r(), 256 * r(), r() * 27, i % 2 ? '#206065' : '#17505b');
    texto('UVALIMPIADAS', 26, 136, 68, '#fff', 'bold sans-serif', 460);
    texto('31 / 12    •    LES CORTS', 31, 199, 34, '#cdef5f');
  });
  ficha('pavello', () => {
    fondo('#204852');
    rect(0, 230, 512, 26, '#80c6af');
    texto('PAVELLÓ', 29, 98, 57, 'white');
    texto('L’ILLA', 25, 197, 99, 'white');
  });
  ficha('cistella', () => {
    fondo('#edf1ec');
    rect(14, 15, 484, 226, '#565e60');
    rect(21, 22, 470, 212, '#d4e2e1');
    rect(163, 102, 186, 109, '#b74a31');
    rect(171, 110, 170, 93, '#e5e8e5');
  });
  ficha('rellotge', () => {
    fondo('#fffdf3');
    dot(256, 128, 121, '#243439');
    dot(256, 128, 112, '#faf5e8');
    for (let i = 0; i < 12; i++) {
      const a = (i * PI) / 6;
      line(256 + Math.cos(a) * 90, 128 + Math.sin(a) * 90, 256 + Math.cos(a) * 106, 128 + Math.sin(a) * 106, '#223033', 5);
    }
    line(256, 128, 201, 101, '#182726', 8);
    line(256, 128, 332, 85, '#182726', 6);
    line(256, 128, 246, 217, '#c22', 3);
  });
  ficha('sortida', () => {
    fondo('#0c805a');
    texto('SORTIDA', 25, 164, 92, 'white', 'bold sans-serif', 450);
  });
  ficha('teulada', () => {
    fondo('#253d59');
    for (let i = 0; i < 26; i++) rect(i * 20, 0, i % 5 ? 1 : 4, 256, '#aabfd7');
    for (let i = 0; i < 14; i++) rect(0, i * 20, 512, i % 4 ? 1 : 3, '#aabfd7');
  });
  for (let j = 0; j < 4; j++)
    ficha('bloc' + j, () => {
      const fons = ['#e6e5df', '#d6ae88', '#c9996c', '#e2c7af'][j];
      fondo(fons);
      for (let row = 0; row < 2; row++)
        for (let i = 0; i < 5; i++) {
          const x = 102 * i,
            y = 128 * row;
          rect(x, y, 102, 10, '#26202928');
          rect(x + 17, y + 21, 67, 81, '#354048');
          rect(x + 23, y + 29, 55, 72, r() > 0.5 ? '#5d798b' : '#354c59');
          rect(x + 48, y + 28, 3, 73, '#acaea8');
          rect(x + 19, y + 22, 63, Math.floor(r() * 6) * (j ? 11 : 3), '#cab898');
          if (j === 0) {
            rect(x + 10, y + 83, 83, 24, fons);
            rect(x + 16, y + 81, 70, 4, '#bcbdb9');
            continue;
          }
          rect(x, y + 88, 102, 39, '#3c31303d');
          if (r() < 0.4) {
            rect(x + 10, y + 22, 83, 39, '#3d716c');
            for (let n = 0; n < 10; n++) rect(x + 10 + n * 8, y + 22, 3, 39, '#89ab91');
          }
          if (r() < 0.3) {
            rect(x + 12, y + 92, 27, 18, '#8f533a');
            dot(x + 26, y + 87, 13, '#475837');
          }
          for (let k = 0; k < 14; k++) rect(x + 3 + k * 7, y + 78, 2, 38, '#414544');
          rect(x, y + 77, 102, 4, '#262c2b');
          rect(x, y + 116, 102, 7, '#eee3cd');
        }
      ruido(3800);
    });
  ficha('fronto', () => {
    fondo('#bb8355');
    for (let i = 0; i < 32; i++) rect(0, i * 8, 512, 1, '#80442e55');
    ruido(3500);
    for (let i = 0; i < 4; i++) {
      const x = 28 + i * 125;
      rect(x, 103, 63, 147, '#f0d7a9');
      rect(x + 7, 111, 49, 138, '#444443');
      rect(x + 11, 118, 39, 86, '#5d6e72');
    }
    for (let i = 0; i < 2; i++) line(256, 14, i * 495 + 8, 80, '#ebc493', 7);
    rect(0, 81, 512, 9, '#ebc493');
    dot(256, 51, 24, '#ebc493');
    dot(256, 51, 19, '#af784d');
  });
  ficha('illa', () => {
    fondo('#f7f6ec');
    texto('L’illa', 26, 163, 160, '#292f34', 'bold sans-serif', 430);
    texto('D I A G O N A L', 36, 218, 40, '#292f34');
  });
  ficha('placa', () => {
    fondo('#e4e3d8');
    texto('CARRER DE', 32, 88, 45, '#303336');
    texto('DÉU I MATA', 32, 182, 77, '#303336');
  });
  ficha('persiana', () => {
    fondo(grad('#ccc3b2', '#f6ebd6'));
    for (let i = 0; i < 35; i++) rect(0, i * 8, 512, 1, '#69544336');
    rect(0, 245, 512, 9, '#847d72');
  });
  // La última casilla es una rama recortada con luces en el borde de las hojas.
  ficha('fulles', () => {
    for (let i = 0; i < 21; i++) {
      const t = i * 2.4, d = Math.sqrt(i / 21);
      const x = 256 + Math.sin(t) * d * 189, y = 131 + Math.cos(t) * d * 69;
      line(252, 221, x, y, '#53472f', 3);
      for (let j = 0; j < 220; j++) {
        const a = r() * 6.28, b = Math.sqrt(r()), u = x + Math.cos(a)*b*60, v = y + Math.sin(a)*b*43;
        const l = Math.floor(19 + (1 - v / 256) * 21 + r() * 15 - (v - y) * .25);
        g.fillStyle = 'hsl(' + (66 + 32*r()) + ' 38% ' + l + '%)';
        g.beginPath();
        g.ellipse(u,v,2+r()*4,1+r()*2,a,0,Math.PI*2);
        g.fill();
      }
    }
  });
  return { c, uv };
}

// Agrupar por planta evita una llamada de dibujo por objeto. Los cuatro vértices
// llevan el tono de la cara. Las zonas de abajo reciben menos luz del cielo.
function lote(hoja, grupo) {
  const pos = [],
    rgb = [],
    uv = [],
    indices = [];
  const col = new T.Color();
  function cara(id, x, y, z, w, h, ang = 0, color = '#ffffff', suelo = false, luz = 1) {
    if (!suelo && w > 0.5 && /^(tauler|flor|cosmos|ones|pas|classe|guix)/.test(id)) (grupo.userData.carteles ||= []).push({ x, z, w, f: Math.floor(y / PISO) });
    const [u, v, U, V] = hoja.uv[id],
      a = (Math.cos(ang) * w) / 2,
      b = (-Math.sin(ang) * w) / 2,
      d = suelo ? (-Math.sin(ang) * h) / 2 : 0,
      e = suelo ? 0 : h / 2,
      f = suelo ? (-Math.cos(ang) * h) / 2 : 0,
      k = pos.length / 3;
    pos.push(x - a - d, y - e, z - b - f, x + a - d, y - e, z + b - f, x + a + d, y + e, z + b + f, x - a + d, y + e, z - b + f);
    indices.push(k, k + 1, k + 2, k, k + 2, k + 3);
    uv.push(u, v, U, v, U, V, u, V);
    col.set(color).multiplyScalar(luz);
    for (const q of [suelo ? 1 : 0.84, suelo ? 1 : 0.84, 1, 1]) rgb.push(col.r * q, col.g * q, col.b * q);
  }
  const caja = (x, y, z, w, h, d, c, l = 1) => {
    cara('liso', x, y, z + d / 2, w, h, 0, c, false, l * 0.85);
    cara('liso', x, y, z - d / 2, w, h, PI, c, false, l * 0.56);
    cara('liso', x + w / 2, y, z, d, h, E, c, false, l * 0.62);
    cara('liso', x - w / 2, y, z, d, h, O, c, false, l);
    cara('liso', x, y + h / 2, z, w, d, 0, c, true, l * 1.12);
  };
  function cerrar() {
    const geo = new T.BufferGeometry();
    for (const [n, b, s] of [
      ['position', pos, 3],
      ['uv', uv, 2],
      ['color', rgb, 3],
    ])
      geo.setAttribute(n, new T.Float32BufferAttribute(b, s));
    geo.setIndex(indices);
    geo.computeBoundingSphere();
    const mesh = new T.Mesh(geo, hoja.material);
    mesh.matrixAutoUpdate = false;
    grupo.add(mesh);
    return mesh;
  }
  return { cara, caja, cerrar };
}
function planta(W, hoja, piso, f) {
  const { cara, caja, cerrar } = lote(hoja, W.raiz),
    base = f * PISO,
    acento = ['#dda62b', '#167b73', '#385d89'][f];
  let turno = 0;
  for (const s of piso.salas) {
    const { x, x1, y, y1, t, w, d } = s,
      cy = (y + y1) / 2,
      cx = (x + x1) / 2;
    if (t === 'aula') {
      // El eje de la clase siempre mira a la pared oeste. En el ala este,
      // la pared del fondo da a la calle, así que las láminas van al lado.
      const frontal = (id, a, h, an, al, offset = 0.106) => cara(id, x + offset, base + h, -a, an, al, E, '#fff', false, 0.72);
      frontal('classe' + f, cy - 0.3, 1.574, 1.94, 1.18, 0.154);
      frontal('guix' + f, cy + 1.3, 1.55, 0.9, 1.1, 0.145);
      frontal('rellotge', cy + 1.3, 2.52, 0.38, 0.38);
      frontal(['flor', 'cosmos', 'ones'][f], cy - 2.23, 1.65, 1.44, 0.87);
      caja(x + 0.19, base + 0.927, -cy + 0.3, 0.16, 0.036, 2.07, '#364240');
      for (let i = 0; i < 3; i++) caja(x + 0.22, base + 0.96, -cy + 0.98 - 0.17 * i, 0.03, 0.03, 0.135, tinta[i]);
      if (y === 0) {
        cara('tauler' + f, x1 - 0.102, base + 1.86, -cy, 3.04, 1.36, O, '#fff', false, 0.64);
        for (let j = 0; j < 3; j++) {
          const a = x + 0.1 + ((j + 0.5) * (w - 0.2)) / 3,
            h = 0.22 + 0.12 * ((turno + j) % 4);
          cara('persiana', a, base + 2.55 - h / 2, -0.12, (w - 0.2) / 3 - 0.02, h, PI, '#fff', false, 0.8);
        }
      } else {
        cara('tauler' + f, cx + 0.35, base + 1.84, -y - 0.106, 3.1, 1.35, PI, '#fff', false, 0.66);
      }
      // Perchas y batas en la pared interior, lejos del hueco de la puerta.
      const n = Math.min(5, Math.floor((w - 2.2) / 0.48)),
        a = x + (y === 0 && f === 0 ? w * 0.5 + 1 : 0.38);
      for (let j = 0; j < n; j++) {
        const px = a + 0.43 * j;
        if (px > x1 - 0.38) break;
        caja(px, base + 1.78, -y1 + 0.118, 0.43, 0.075, 0.05, '#b48659');
        caja(px, base + 1.79, -y1 + 0.164, 0.035, 0.092, 0.06, '#635d51');
        if ((turno + j) % 3 === 1) continue;
        const c = ['#264254', '#277968', '#924636', '#464768', '#4d686f'][(turno + j) % 5];
        caja(px, base + 1.37, -y1 + 0.18, 0.29, 0.69, 0.14, c, 0.68);
        caja(px, base + 1.66, -y1 + 0.2, 0.19, 0.18, 0.17, c, 0.84);
        caja(px, base + 1.24, -y1 + 0.257, 0.19, 0.13, 0.025, c, 1.04);
      }
      turno++;
    }
    if (t === 'paso' && /sur/i.test(s.n)) {
      for (const room of piso.salas.filter((v) => v.t === 'aula' && v.y === 0)) {
        const a = room.x + (f ? 2.36 : 1.45);
        cara('tauler' + (turno++ % 3), a, base + 1.58, -room.y1 - 0.1, f ? 3.1 : 2.08, 1.16, PI, '#fff', false, 0.6);
        cara('pas' + f, a, base + 2.63, -room.y1 - 0.098, 1.18, 0.57, PI);
      }
    }
    if (t === 'paso' && /este/i.test(s.n)) {
      for (const a of f ? [18, 25.9, 33.2, 41] : [16, 21.9, 28, 34, 40, 52, 58, 66]) {
        if (a > y1 - 1) continue;
        cara('tauler' + (turno++ % 3), x1 - 0.108, base + 1.54, -a, 2.23, 1.14, O, '#fff', false, 0.72);
      }
      // Las orlas altas del plano se rellenan con ilustraciones, sin retratos.
      for (const c of W.caras) {
        if (c.m !== 'crema' || c.n[0] !== -1) continue;
        const [a, b, , e] = c.p;
        if (Math.abs(a[0] - x1 + 0.11) > 0.01 || Math.abs(a[1] - base - 2.25) > 0.02 || Math.abs(e[1] - a[1] - 0.7) > 0.01)
          continue;
        cara(
          ['flor', 'cosmos', 'ones', 'tauler0', 'tauler2'][turno++ % 5],
          a[0] - 0.009,
          base + 2.6,
          (a[2] + b[2]) / 2,
          0.79,
          0.64,
          O,
          '#fff',
          false,
          0.57,
        );
      }
      for (const a of [y + 4, y1 - 4]) {
        caja(cx, base + 2.97, -a, 0.57, 0.34, 0.075, '#e1e2de');
        cara('sortida', cx, base + 2.97, -a + 0.042, 0.55, 0.31);
        cara('sortida', cx, base + 2.97, -a - 0.042, 0.55, 0.31, PI);
      }
    }
    if (t === 'paso' && /vest|distrib/i.test(s.n)) {
      cara('pas' + f, x1 - 0.1, base + 1.68, -6.47, 1.78, 0.91, O);
      if (!f) cara('grada', 35.63, 2.36, -14.898, 3.35, 1.2);
    }
    if (['orden', 'aulalab', 'lab', 'musica', 'comedor', 'biblio', 'plastica'].includes(t)) {
      cara(
        ['orden', 'aulalab'].includes(t) ? 'cosmos' : t === 'lab' ? 'ones' : 'tauler1',
        x1 - 0.11,
        base + 1.81,
        -cy,
        Math.min(d * 0.47, 2.84),
        1.16,
        O,
        '#fff',
        false,
        0.63,
      );
      if (t === 'orden' || t === 'aulalab') {
        for (const [z, dz] of [
          [-y - 0.12, 1],
          [-y1 + 0.12, -1],
        ]) {
          // La regleta de enchufes se corta en las puertas
          const huecos = piso.puertas.filter((q) => !q.v && q.x > x && q.x < x1 && Math.abs(-q.y - z) < 0.6).map((q) => [q.x - q.w / 2 - 0.12, q.x + q.w / 2 + 0.12]).sort((p, q) => p[0] - q[0]);
          let a = x + 0.15;
          for (const [p, q] of [...huecos, [x1 - 0.15, 0]]) {
            if (p - a > 0.1) caja((a + p) / 2, base + 0.98, z, p - a, 0.095, 0.075, '#dcdad6');
            a = q;
          }
          for (let j = x + 1.3; j < x1 - 1; j += 1.1) {
            if (huecos.some(([p, q]) => j > p - 0.1 && j < q + 0.1)) continue;
            caja(j, base + 0.98, z + 0.044 * dz, 0.16, 0.09, 0.028, '#f4f4f0');
            caja(j, base + 0.85, z + 0.061 * dz, 0.024, 0.2, 0.02, '#272927');
          }
        }
      }
    }
    if (t === 'gim') cara('grada', x + 0.11, 2.89, -cy, 1.1, 0.45, E);
  }
  // Cuadernos, lápices y estuches. En el mismo lote que las paredes de cada planta.
  let i = 0;
  for (const o of W.objetos) {
    if (o.tipo !== 'pupitre' || Math.abs(o.y - base) > 0.05) continue;
    const j = i++,
      a = (j * 17) % 11;
    if (a < 3) continue;
    const x = o.x + ((a % 3) - 1) * 0.04,
      z = o.z + (j % 2 ? -0.25 : 0.25),
      h = o.y + o.h;
    cara('quadern', x, h + 0.009, z, 0.4, 0.29, E + (a - 6) * 0.059, '#fff', true, 0.62);
    if (a % 2) caja(x - 0.08, h + 0.03, 2 * o.z - z, 0.083, 0.061, 0.215, tinta[j % 6], 0.75);
    caja(x + 0.065, h + 0.017, z - 0.05, 0.012, 0.013, 0.16, tinta[(j + 2) % 6], 0.88);
  }
  cerrar();
}

// Fachadas simplificadas vistas desde dentro. Cada tramo equivale a cinco vanos y dos pisos.
function barrio(W, hoja) {
  const { cara, caja, cerrar } = lote(hoja, W.raiz);
  function manzana(x, z, w, d, pisos, tipo) {
    const h = pisos * 3.2;
    for (const [a, b, l, dir, s] of [
      [x, z + d / 2, w, 0, 0.91],
      [x, z - d / 2, w, PI, 0.55],
      [x + w / 2, z, d, E, 0.61],
      [x - w / 2, z, d, O, 1.08],
    ]) {
      const n = Math.max(1, Math.round(l / (tipo ? 14 : 12))),
        m = l / n;
      for (let j = 0; j < n; j++) {
        const dx = (j + 0.5) * m - l / 2,
          A = a + Math.cos(dir) * dx,
          B = b - Math.sin(dir) * dx;
        for (let i = 0; i < pisos; i += 2) {
          const t = tipo ? 1 + ((j + tipo) % 3) : 0;
          cara('bloc' + t, A, 3.04 + i * 3.2, B, m + 0.015, 6.42, dir, '#fff', false, s * (i === 0 ? 0.67 : 1));
        }
      }
    }
    caja(x, h - 0.14, z, w + 0.45, 0.34, d + 0.45, '#e1dbcd');
    for (let i = 0; i < w - 5; i += 12) caja(x - w / 2 + i + 3, h + 0.8, z, 4, 1.9, 5, tipo ? '#c29779' : '#d6d5d2');
  }
  // Bloque blanco escalonado de L'Illa, esquina de Constança y viviendas al otro lado de Déu i Mata.
  manzana(-25, -96, 33, 19, 10, 0);
  manzana(19, -96, 55, 19, 8, 0);
  manzana(66, -97, 39, 19, 6, 0);
  manzana(74, -33, 17, 75, 8, 0);
  manzana(25, 33, 44, 19, 8, 2);
  manzana(73, 35, 48, 20, 6, 1);
  manzana(-64, -18, 19, 74, 8, 3);
  manzana(-30, 43, 50, 18, 6, 2);
  cara('illa', 6, 20, -86.4, 8, 4);
  // Escuela vecina, muro ocre y pista contigua.
  caja(-8, 4.3, -7, 15.5, 8.8, 14, '#b5764c');
  cara('fronto', -8, 5.25, -14.03, 15.48, 6.8, PI);
  cara('fronto', -0.23, 5.25, -7, 13.95, 6.8, E);
  caja(-8, 8.83, -7, 16, 0.33, 14.4, '#a78061');
  caja(-38, 4.4, -34, 14, 9, 65, '#bb876e');
  caja(-38, 9, -34, 14.8, 0.34, 65.6, '#e0dbd1');
  for (let i = 0; i < 5; i++) cara('bloc1', -30.96, 5.45, -8 - i * 12.8, 12.76, 6, E);
  caja(-16.125, -0.18, -35, 29.7, 0.22, 41, '#77aa8b');
  for (const z of [-16, -35, -54]) cara('liso', -16, -0.06, z, 27, 0.11, 0, '#faebcc', true);
  // Pavelló, franjas de vidrio, peto y cubierta de paneles solares.
  for (let i = 0; i < 11; i++) {
    const x = 0.3 + i * 4.54;
    caja(x, 7.27, -52.39, 0.14, 7.74, 0.22, '#acb8b8', 0.72);
    for (let j = 0; j < 3; j++) cara('liso', x, 9.43 + j * 0.34, -52.468, 4.42, 0.155, 0, '#668390');
  }
  caja(22.5, 12.98, -64.25, 52, 0.35, 24.3, '#e0e7e8');
  cara('pavello', 18.4, 7.32, -52.278, 9.8, 3.73);
  for (const [x, z, n, dir] of [
    [27, -5, 6, 0],
    [42, -31, 6, E],
    [-38, -34, 9, E],
  ]) {
    for (let j = 0; j < n; j++) {
      const off = (j - (n - 1) / 2) * 5.82;
      for (let k = -1; k <= 1; k++) {
        const a = x + Math.cos(dir) * off + Math.sin(dir) * k * 2.15,
          b = z - Math.sin(dir) * off + Math.cos(dir) * k * 2.15;
        cara('teulada', a, x < 0 ? 9.27 : 10.59, b, 5.68, 2, dir, 'white', true);
      }
    }
  }
  // Bordillos, pasos de cebra, farolas y coches con las ventanillas en sombra.
  caja(18, -0.34, 15, 120, 0.35, 17, '#555962');
  caja(59, -0.34, -36, 12, 0.35, 86, '#525761');
  caja(26, -0.17, 21, 119, 0.29, 5, '#c6c1af');
  caja(64, -0.17, -37, 3, 0.29, 88, '#b3b0a7');
  for (let j = 0; j < 10; j++) {
    cara('liso', 53.7 + j * 1.12, -0.15, 3, 0.59, 4, 0, '#deded4', true);
    cara('liso', 47, -0.15, 7.4 + j * 1.1, 4, 0.58, 0, '#deded4', true);
    cara('liso', 59, -0.15, -3 - j * 7, 0.12, 3, 0, '#d7d1bb', true);
    cara('liso', 39 - j * 7, -0.15, 12, 3, 0.12, 0, '#d7d1bb', true);
  }
  for (let j = 0; j < 5; j++) {
    const x = 1 + j * 11.3;
    caja(x, 2.4, 6.1, 0.105, 4.9, 0.105, '#484b49');
    caja(x, 4.9, 6.67, 0.42, 0.12, 1.2, '#303a3f');
    for (const dz of [-0.9, 0.9]) caja(x + 1.5, 0.4, 5.8 + dz, 0.1, 0.84, 0.1, '#515453');
  }
  for (let j = 0; j < 12; j++) {
    const v = j >= 6,
      a = v ? 55.5 : 39 - j * 6.8,
      b = v ? -6 - (j - 6) * 8 : 16.5;
    const auto = (dx, h, dz, w, H, d, c) => caja(a + (v ? dz : dx), h, b + (v ? dx : dz), v ? d : w, H, v ? w : d, c);
    const c = ['#e6e2d4', '#465461', '#3a6788', '#9b4330', '#7e8388'][j % 5];
    auto(0, 0.37, 0, 4, 0.67, 1.78, c);
    auto(-0.12, 0.96, 0, 2.57, 0.52, 1.61, '#2c3c4b');
    auto(-0.12, 1.24, 0, 2.55, 0.09, 1.64, c);
    for (const k of [-1, 1]) auto(k * 1.25, 0.17, 0, 0.57, 0.53, 1.84, '#232930');
  }
  cara('placa', 36.2, 2.4, 23.44, 2.14, 0.91, PI);
  cerrar();
}
function pati(W, hoja) {
  const { cara, caja, cerrar } = lote(hoja, W.raiz);
  // Los ejes de las canastas son los del plano, se conservan los postes y sus cajas.
  for (const [x, signo] of [
    [3.95, 1],
    [32.5, -1],
  ])
    for (const z of [-23.3125, -39.9375]) {
      cara('cistella', x + signo * 1.26, 3.428, z, 1.8, 1.05, signo * E);
      for (const k of [-1, 1]) caja(x + signo * 1.475, 2.924, z + k * 0.163, 0.012, 0.22, 0.012, '#e5e9dd');
    }
  for (const z of [-18.7, -28.3, -35, -44.3]) {
    cara('grada', 36.495, 1.36, z, 3.8, 1.28, O, '#fff', false, 0.65);
  }
  // Marcos horizontales bajo el voladizo y juntas de los paños de pavés.
  for (const h of [3.39, 6.79, 10.15]) {
    caja(22.63, h, -13.12, 24.94, 0.165, 0.19, '#dedbcf');
    caja(34.88, h, -30.25, 0.19, 0.165, 30.5, '#dedbcf');
  }
  for (let i = 0; i < 7; i++) caja(10.36 + i * 4.08, 6.77, -13.14, 0.14, 6.64, 0.18, '#eee8df');
  for (let i = 0; i < 8; i++) caja(34.85, 6.77, -15.08 - i * 4.3, 0.16, 6.64, 0.14, '#eee8df');
  // Vierteaguas y sombra de las cornisas. La barandilla se recorta contra el cielo.
  for (const [x, z, longitud, dir] of [[22.55, -13.27, 24.9, PI], [34.7,-30.3,30.85,O]]) {
    const lado = dir === O;
    const perfil = (h, saliente, alto, ancho, largo, c, dx = 0) => {
      caja(x + (lado ? -saliente : dx), h, z + (lado ? dx : -saliente),
        lado ? ancho : largo, alto, lado ? largo : ancho, c);
    };
    for (const h of [3.36,6.76,10.16]) {
      perfil(h-.13,0,.085,.075,longitud,'#424e50');
      perfil(h,.035,.16,.28,longitud,'#dbd0b6');
      perfil(h+.078,.095,.044,.23,longitud,'#566263');
    }
    for (const h of [10.59,10.94,11.31]) perfil(h,0,.038,.045,longitud,'#455153');
    for (let i = 0; i <= 16; i++) perfil(10.78,0,1.08,.054,.054,'#455153',longitud*(i/16-.5));
    for (let i = 1; i < 5; i++) {
      const a = longitud*(i/5-.5);
      perfil(6.8,.14,6.82,.1,.115,'#737e7b',a);
      for (let j = 0; j < 6; j++) perfil(3.69+j*1.22,.14,.042,.125,.146,'#41494b',a);
    }
  }
  // Celosías del pabellón y focos de la pista.
  for (let i = 0; i < 10; i++) {
    const x = 2.57+i*4.54;
    caja(x,10.67,-52.24,4.52,.11,.44,'#4e585b');
    for (let j=0;j<4;j++) caja(x,10.39-.33*j,-52.32,4.4,.046,.18,'#c7c8bc');
  }
  for (const x of [6.8,29.9]) {
    caja(x,12.85,-52.16,.11,3.8,.12,'#515961');
    caja(x,14.61,-52.14,2.4,.095,.12,'#30373b');
    for (const dx of [-.88,-.29,.29,.88]) {
      caja(x+dx,14.68,-52.02,.52,.42,.18,'#26343c');
      cara('liso',x+dx,14.68,-51.92,.43,.33,0,'#fff6dc',false,2.2);
    }
  }
  // Banderines entre las columnas de la pasarela.
  for (let j = 0; j < 5; j++) {
    const x = 7.25 + 5 * j;
    for (let i = 0; i < 10; i++) {
      const px = x + 0.25 + i * 0.5,
        y = 3.14 - 0.35 * Math.sin((PI * (i + 0.5)) / 10);
      caja(px, y, -48.52, 0.51, 0.023, 0.02, '#303a38');
      for (let k = 0; k < 4; k++)
        cara('liso', px, y - 0.037 - 0.068 * k, -48.5, 0.34 - 0.083 * k, 0.069, 0, tinta[(i + j) % 6], false, 0.75);
    }
  }
  cerrar();
}
// Arbolado fuera del terreno de juego. Una sola malla, sin transparencias ordenadas.
function arbolado(W, hoja) {
  const { caja, cara, cerrar } = lote(hoja, W.raiz);
  let seed = 113;
  const r = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  for (let i = 0; i < 15; i++) {
    const x = i < 7 ? -3.1-r()*2.3 : 1+6*(i-7), z = i < 7 ? -17-i*5.2 : 18+r()*2;
    const h = 6.1+r()*3.5;
    caja(x,h*.38,z,.36,h*.79,.39,'#544337');
    for (let j = 0; j < 17; j++) {
      const a=j*2.4, d=Math.sqrt(j/17), y=h+2.2-4.1*d*d+r()*1.25;
      cara('fulles',x+Math.cos(a)*2.65*d,y,z+Math.sin(a)*2.65*d,4.6+r(),2.3+r(),a+r(), '#fff',false,1.5-.85*d);
    }
  }
  const arboles = cerrar();
  arboles.material = new T.MeshBasicMaterial({
    map: hoja.material.map, vertexColors: true, alphaTest: .39, side: T.DoubleSide, alphaToCoverage: true,
  });
}
export function decorar(W) {
  const hoja = laminas(),
    map = new T.CanvasTexture(hoja.c);
  map.colorSpace = T.SRGBColorSpace;
  map.anisotropy = 4;
  hoja.material = new T.MeshBasicMaterial({ map, vertexColors: true });
  W.pisos.forEach((p, f) => planta(W, hoja, p, f));
  pati(W, hoja);
}
