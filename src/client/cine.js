// Imagen de cine: la escena se dibuja con toda su luz y después pasa por resplandor, curva de película, color y grano
import * as T from 'three';
const VS = 'varying vec2 u; void main(){ u=uv; gl_Position=vec4(position.xy,0.,1.); }';
const pase = (fs, uniforms) => new T.ShaderMaterial({ vertexShader: VS, fragmentShader: fs, uniforms, depthTest: false, depthWrite: false, toneMapped: false });
const NIV = 5;
export class Cine {
  constructor(r, tv, vivo = false) {
    this.r = r;
    this.vivo = vivo;
    const ok = r.extensions.has('EXT_color_buffer_float') || r.extensions.has('EXT_color_buffer_half_float');
    this.t = new T.WebGLRenderTarget(4, 4, { type: ok ? T.HalfFloatType : T.UnsignedByteType, samples: 4, depthBuffer: true, stencilBuffer: vivo });
    this.n = Array.from({ length: NIV }, () => new T.WebGLRenderTarget(2, 2, { type: ok ? T.HalfFloatType : T.UnsignedByteType, depthBuffer: false }));
    this.quad = new T.Mesh(new T.PlaneGeometry(2, 2));
    this.quad.frustumCulled = false;
    this.cam = new T.OrthographicCamera(-1, 1, 1, -1, 0, 1);
    this.baja = pase(`varying vec2 u; uniform sampler2D t; uniform vec2 p; uniform float corte;
      void main(){ vec3 c=vec3(0.); for(int i=0;i<4;i++){ vec2 o=vec2(float(i&1)*2.-1.,float(i>>1)*2.-1.); vec3 q=min(texture2D(t,u+o*p).rgb,vec3(24.)); c+=q/(1.+max(q.r,max(q.g,q.b))*.12); } c*=.25;
        float l=max(c.r,max(c.g,c.b)); c*=mix(1.,smoothstep(corte*.7,corte*1.9,l),step(.001,corte)); gl_FragColor=vec4(c,1.); }`, { t: { value: null }, p: { value: new T.Vector2() }, corte: { value: 0 } });
    this.sube = pase(`varying vec2 u; uniform sampler2D t; uniform vec2 p; uniform float k;
      void main(){ vec3 c=texture2D(t,u).rgb*4.; for(int i=0;i<4;i++){ vec2 o=vec2(float(i&1)*2.-1.,float(i>>1)*2.-1.); c+=texture2D(t,u+o*p).rgb; c+=texture2D(t,u+vec2(i<2?o.x:0.,i<2?0.:o.x)*p).rgb*2.; } gl_FragColor=vec4(c/16.*k,1.); }`, { t: { value: null }, p: { value: new T.Vector2() }, k: { value: 1 } });
    this.sube.blending = T.AdditiveBlending;
    this.sube.transparent = true;
    this.fin = pase(`varying vec2 u; uniform sampler2D t,b; uniform vec2 p; uniform float ex,s,dano,cerca,vel;
      vec3 aces(vec3 x){ const mat3 A=mat3(.59719,.076,.0284,.35458,.90834,.13383,.04823,.01566,.83777), B=mat3(1.60475,-.10208,-.00327,-.53108,1.10813,-.07276,-.07367,-.00605,1.07602); x=A*x; x=(x*(x+.0245786)-.000090537)/(x*(.983729*x+.432951)+.238081); return clamp(B*x,0.,1.); }
      // Curva que respeta los colores vivos y solo recoge las luces fuertes
      vec3 viva(vec3 c){ float x=min(c.r,min(c.g,c.b)), o=x<.08?x-6.25*x*x:.04; c-=o; float p=max(c.r,max(c.g,c.b)); if(p<.72) return c; float d=1.-.72, n=1.-d*d/(p+d-.72); c*=n/p; float g=1.-1./(.16*(p-n)+1.); return mix(c,vec3(n),g); }
      float az(vec2 q){ return fract(sin(dot(q,vec2(12.9898,78.233))+s)*43758.5453); }
      void main(){
        vec2 d=u-.5; float r2=dot(d,d);
        vec3 c=texture2D(t,u).rgb;
        #ifdef VIVO
        {
        // Al acelerar con turbo, los bordes se estiran
        if(vel>.01){ float k=vel*smoothstep(.05,.42,r2); vec3 q=c; for(int i=1;i<6;i++) q+=min(texture2D(t,u-d*k*.028*(float(i)+az(gl_FragCoord.xy)*.8)).rgb,vec3(4.)); c=q/6.; }
        c+=texture2D(b,u).rgb*.075; c*=ex; c=viva(c); float l=dot(c,vec3(.2126,.7152,.0722));
        c=max(vec3(0.),mix(vec3(l),c,1.14)); c=mix(c,c*c*(3.-2.*c),.16); c*=1.-smoothstep(.2,.62,r2)*.22;
        c=mix(1.055*pow(c,vec3(1./2.4))-.055,c*12.92,step(c,vec3(.0031308)));
        gl_FragColor=vec4(c+(az(gl_FragCoord.xy)-.5)*.006,1.); return;
        }
        #endif
        // Leve aberración en los bordes y nitidez
        c.r=mix(c.r,texture2D(t,u-d*r2*.0045).r,.8); c.b=mix(c.b,texture2D(t,u+d*r2*.0045).b,.8);
        vec3 v=(texture2D(t,u+vec2(p.x,0.)).rgb+texture2D(t,u-vec2(p.x,0.)).rgb+texture2D(t,u+vec2(0.,p.y)).rgb+texture2D(t,u-vec2(0.,p.y)).rgb)*.25;
        c=max(vec3(0.),c+clamp(c-v,-.25,.25)*.38);
        c+=texture2D(b,u).rgb*.085;
        c*=ex*1.32;
        c=aces(c);
        float l=dot(c,vec3(.2126,.7152,.0722));
        // Sombras hacia el azul verdoso, luces cálidas, algo menos de saturación
        c=mix(vec3(l),c,.93+.12*l);
        c*=mix(vec3(.93,1.,1.05),vec3(1.035,1.005,.955),smoothstep(.08,.75,l));
        c=mix(c,c*c*(3.-2.*c),.32);
        c*=1.-smoothstep(.16,.62,r2)*.5;
        c=mix(c,vec3(l)*vec3(1.,.82,.78),dano*.55);
        c+=(az(gl_FragCoord.xy)-.5)*.014*(.35+l*.9)*(1.2-l);
        gl_FragColor=vec4(pow(max(c,0.),vec3(1./2.2)),1.);
      }`, { t: { value: null }, b: { value: null }, p: { value: new T.Vector2() }, ex: { value: 1 }, s: { value: 0 }, dano: { value: 0 }, cerca: { value: 0 }, vel: { value: 0 } });
    if (vivo) this.fin.defines = { VIVO: 1 };
    this.dano = 0;
    this.v = new T.Vector2();
    if (!tv && navigator.deviceMemory <= 4 && matchMedia('(pointer:coarse)').matches) this.ligero();
  }
  // Para móviles justos: sin suavizado de bordes y con menos niveles de resplandor
  ligero() {
    if (this.poco) return;
    this.poco = true;
    this.t.dispose();
    this.t.samples = 0;
    this.niv = 3;
  }
  dibuja(m, a) {
    this.quad.material = m;
    this.r.setRenderTarget(a);
    this.r.render(this.quad, this.cam);
  }
  render(S, cam, ex, dt) {
    const r = this.r, v = r.getDrawingBufferSize(this.v);
    if (this.t.width !== v.x || this.t.height !== v.y) {
      this.t.setSize(v.x, v.y);
      this.n.forEach((q, i) => q.setSize(Math.max(2, v.x >> (i + 2)), Math.max(2, v.y >> (i + 2))));
    }
    r.setRenderTarget(this.t);
    r.render(S, cam);
    this.info = { calls: r.info.render.calls, triangles: r.info.render.triangles };
    const ac = r.autoClear;
    r.autoClear = false;
    const niv = this.niv || NIV;
    let f = this.t;
    for (let i = 0; i < niv; i++) {
      this.baja.uniforms.t.value = f.texture;
      this.baja.uniforms.p.value.set(1 / f.width, 1 / f.height);
      this.baja.uniforms.corte.value = i ? 0 : (this.vivo ? 1.3 : 1.15) / ex;
      this.dibuja(this.baja, this.n[i]);
      f = this.n[i];
    }
    for (let i = niv - 1; i > 0; i--) {
      this.sube.uniforms.t.value = this.n[i].texture;
      this.sube.uniforms.p.value.set(1 / this.n[i].width, 1 / this.n[i].height);
      this.sube.uniforms.k.value = 1.05;
      this.dibuja(this.sube, this.n[i - 1]);
    }
    const u = this.fin.uniforms;
    u.t.value = this.t.texture;
    u.b.value = this.n[0].texture;
    u.p.value.set(1 / v.x, 1 / v.y);
    u.ex.value = ex;
    u.s.value = (u.s.value + 0.37) % 10;
    u.dano.value = this.dano = Math.max(0, this.dano - dt * 0.9);
    this.dibuja(this.fin, null);
    r.autoClear = ac;
  }
  dispose() {
    this.t.dispose();
    this.n.forEach((q) => q.dispose());
    [this.baja, this.sube, this.fin].forEach((m) => m.dispose());
  }
}
