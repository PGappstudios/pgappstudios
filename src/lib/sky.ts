/**
 * The Algarve sky behind the home page: one small WebGL shader (no library)
 * that paints sky, sun, moon, clouds, limestone cliffs and sea for any hour.
 *
 * Colours are keyframed here in JS so the CSS fallback (no WebGL) uses the
 * same ones. Drawing stops whenever the canvas is off screen or the tab is
 * hidden, runs at 30 fps, and holds still for people who prefer less motion.
 */
type RGB = [number, number, number];
const hex = (h: string): RGB => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16) / 255) as RGB;

interface Key { h: number; top: RGB; mid: RGB; low: RGB; sea: RGB; light: RGB }
const key = (h: number, top: string, mid: string, low: string, sea: string, light: string): Key => ({
  h, top: hex(top), mid: hex(mid), low: hex(low), sea: hex(sea), light: hex(light),
});

/** hour: sky top, sky middle, horizon, near sea, light falling on the cliffs */
const KEYS: Key[] = [
  key(6.0, '#0B1A38', '#3F4470', '#F08A5B', '#13233F', '#3A2F4A'),
  key(6.7, '#17335F', '#6C5F86', '#FFB066', '#1D3C58', '#A8705C'),
  key(8.2, '#134F88', '#3D80AC', '#FFE0AE', '#125A76', '#F6C795'),
  key(10.0, '#0B4F8F', '#2276AE', '#BFE6E6', '#0A6680', '#FFF0D8'),
  key(13.0, '#084A8A', '#1C70AC', '#A8DDE4', '#086A82', '#FFFAEE'),
  key(16.5, '#0D4A86', '#2A74A8', '#D3E4D2', '#0B637C', '#FFECC8'),
  key(18.4, '#17447C', '#5A7796', '#FFCB85', '#1A5570', '#FFC58A'),
  key(19.7, '#1E2C60', '#94506A', '#FF8A3D', '#3A3358', '#E0754A'),
  key(20.6, '#111A42', '#4A3264', '#D9603F', '#1D1B3C', '#5E3A50'),
  key(21.6, '#070F26', '#101B3E', '#332E58', '#0A1329', '#26304F'),
  key(24.0, '#050B17', '#081426', '#12263F', '#06101A', '#1B2A40'),
];

const mix = (a: RGB, b: RGB, f: number): RGB => [0, 1, 2].map((i) => a[i] + (b[i] - a[i]) * f) as RGB;

export function skyAt(hour: number) {
  const h = Math.min(24, Math.max(6, hour));
  let i = 0;
  while (i < KEYS.length - 2 && KEYS[i + 1].h < h) i++;
  const a = KEYS[i];
  const b = KEYS[i + 1];
  const f = (h - a.h) / (b.h - a.h);
  return { top: mix(a.top, b.top, f), mid: mix(a.mid, b.mid, f), low: mix(a.low, b.low, f), sea: mix(a.sea, b.sea, f), light: mix(a.light, b.light, f) };
}

const css = (c: RGB) => `rgb(${c.map((v) => Math.round(v * 255)).join(' ')})`;

/** The same sky as a CSS gradient: first paint, and browsers without WebGL. */
export function skyCss(hour: number) {
  const k = skyAt(hour);
  return `linear-gradient(180deg, ${css(k.top)} 0%, ${css(k.mid)} 42%, ${css(k.low)} 69.5%, ${css(k.sea)} 70.5%, ${css(k.sea)} 100%)`;
}

const VERT = 'attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}';

const FRAG = `
precision highp float;
uniform vec2 R; uniform float T, H;
uniform vec3 cTop, cMid, cLow, cSea, cLight;
const float HZ = .30;

float hash(vec2 p){ p = fract(p*vec2(123.34, 456.21)); p += dot(p, p+45.32); return fract(p.x*p.y); }
float noise(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.-2.*f);
  return mix(mix(hash(i), hash(i+vec2(1,0)), f.x), mix(hash(i+vec2(0,1)), hash(i+vec2(1,1)), f.x), f.y); }
float fbm(vec2 p){ float s = 0., a = .5; for(int i=0;i<4;i++){ s += a*noise(p); p = p*2.03+7.1; a *= .5; } return s; }

// Rock outline. Returns how far inside the rock a point is (<=0 outside).
// Two headlands anchored to the screen edges, an arch, and a free sea stack.
float rock(vec2 q, float asp, out float topY){
  float n = fbm(vec2(q.x*7., 3.)) - .5;
  float side = (fbm(vec2(q.y*16., q.x*2.)) - .5)*.05;
  float l = q.x + side, r = asp - q.x + side;
  float k = clamp(asp/1.6, .45, 1.);
  float hl = max((.185 + n*.10)*smoothstep(.375*k, .30*k, l - side*.6), (.075 + n*.05)*smoothstep(.46*k, .43*k, l));
  float hr = (.235 + n*.11)*smoothstep(.50*k, .465*k, r);
  float s1 = abs(r - .62*k), hs = (.135 + n*.09)*smoothstep(.050*k + .012, .036*k, s1);
  float h = max(max(hl, hr), hs)*mix(.6, 1., smoothstep(.5, 1.4, asp));
  topY = HZ + h;
  float d = min(topY - q.y, h*4.);
  vec2 e = (vec2(r - .385*k, q.y - HZ + .02))/vec2(.050*k + .008, .125*mix(.62, 1., smoothstep(.5, 1.4, asp)));
  float arch = length(e*vec2(1., q.y > HZ + .03 ? 1. : .72)) - 1. + (n + side*4.)*.3;
  return min(d, arch*.09);
}

vec3 sky(vec2 uv, vec2 q, float asp, vec2 sun, float up){
  float y = clamp((uv.y - HZ)/(1. - HZ), 0., 1.);
  vec3 c = mix(cLow, cMid, smoothstep(0., .46, y));
  c = mix(c, cTop, smoothstep(.34, 1., y));
  float night = smoothstep(20.3, 21.8, H) + smoothstep(6.6, 6., H);
  // stars
  if(night > .01){
    vec2 g = q*62.; vec2 id = floor(g); float s = hash(id);
    vec2 o = vec2(hash(id+3.1), hash(id+7.7))*.7 + .15;
    float tw = .6 + .4*sin(T*1.4 + s*60.);
    c += step(.93, s)*smoothstep(.09, .0, length(fract(g) - o))*tw*night*smoothstep(.12, .5, y)*(.5 + fract(s*91.));
  }
  // clouds, long and low
  float cl = fbm(vec2(q.x*1.5 + T*.006, y*7. + 2.)) ;
  cl = smoothstep(.50, .86, cl)*smoothstep(.02, .2, y)*smoothstep(.95, .45, y);
  c = mix(c, mix(cLow, vec3(1.), .35*up), cl*(.16 + .34*(1. - night)));
  // sun
  float d = length(q - sun);
  vec3 sc = mix(vec3(1., .52, .22), vec3(1., .95, .82), smoothstep(HZ, HZ + .45, sun.y));
  c += sc*(.50*exp(-d*5.2) + .16*exp(-d*1.7))*up;
  c = mix(c, max(c, mix(vec3(1.05, .88, .62), vec3(1., .98, .92), smoothstep(HZ, HZ + .4, sun.y))), smoothstep(.052, .049, d)*step(HZ, uv.y)*up);
  // moon
  float m = smoothstep(20.9, 22., H);
  vec2 mp = vec2(asp*.5, .60 + .25*smoothstep(20.9, 24., H));
  float md = length(q - mp);
  c += vec3(.55, .68, .9)*.22*exp(-md*5.)*m;
  c = mix(c, vec3(.95, .93, .86)*(.86 + .14*fbm(q*22.)), smoothstep(.034, .031, md)*m);
  return c;
}

vec3 rockCol(vec2 q, float topY, vec2 sun, float up){
  float band = fbm(vec2(q.x*2.5, q.y*46. + fbm(q*7.)*3.));
  float pit = fbm(q*vec2(24., 34.));
  vec3 c = mix(vec3(.66, .36, .17), vec3(.96, .73, .44), smoothstep(.25, .72, band));
  c *= .62 + .62*pit;
  c = mix(c, vec3(.32, .20, .13), smoothstep(HZ + .03, HZ - .005, q.y)*.6);
  float green = smoothstep(.022, .006, topY - q.y + (pit - .5)*.03);
  c = mix(c, vec3(.27, .36, .17)*(.6 + pit*.8), green*.85);
  float lit = .72 + .4*smoothstep(.9, .1, abs(q.x - sun.x))*up;
  return c*cLight*lit;
}

void main(){
  vec2 uv = gl_FragCoord.xy/R; float asp = R.x/R.y; vec2 q = vec2(uv.x*asp, uv.y);
  float f = (H - 6.5)/(19.9 - 6.5);
  float up = smoothstep(-.035, .02, f)*smoothstep(1.03, .99, f);
  vec2 sun = vec2(asp*mix(.70, .5, smoothstep(6.8, 10., H)), HZ + sin(clamp(f, -.1, 1.1)*3.14159)*.78);
  vec3 c; float topY;
  float shore = HZ - .012;
  if(uv.y > HZ){
    c = sky(uv, q, asp, sun, up);
  } else {
    float d = (HZ - uv.y)/HZ;
    float z = 1./(d + .045);
    float w = noise(vec2(q.x*z*4.2 + T*.12, z*5.2 + T*.55)) + .5*noise(vec2(q.x*z*9. - T*.2, z*12. + T*.8));
    float rip = (w - .75)*.045*d;
    vec2 m = vec2(uv.x + rip*.35, 2.*HZ - uv.y + rip*1.6);
    vec2 mq = vec2(m.x*asp, m.y);
    vec3 refl = sky(m, mq, asp, vec2(sun.x, sun.y + 9.), up);
    c = mix(refl, cSea, smoothstep(.0, .55, d)*.86 + .06);
    c *= .90 + .20*w*smoothstep(0., .15, d);
    c += cLow*.10*smoothstep(1.02, 1.32, w)*(1. - smoothstep(0., .7, d));
    float dx = abs(q.x - sun.x);
    float path = exp(-dx/(.035 + .20*d + .10*(sun.y - HZ)));
    float gl = smoothstep(.86, 1.28, w + .16*noise(vec2(q.x*70., z*30. + T*2.)))*(1. - .75*smoothstep(.25, .8, d));
    vec3 gc = mix(vec3(1., .62, .30), vec3(1., .97, .88), smoothstep(HZ, HZ + .4, sun.y));
    c += gc*path*(gl*.85 + .16)*up;
    float mn = smoothstep(21., 22.2, H);
    c += vec3(.7, .8, .95)*exp(-abs(q.x - asp*.5)/(.03 + .14*d))*(gl*.5 + .05)*mn;
    float rr = rock(mq, asp, topY);
    c = mix(c, rockCol(mq, topY, sun, up)*.55 + cSea*.3, smoothstep(0., .02, rr)*.55*smoothstep(.75, .0, d));
  }
  float r = rock(q, asp, topY);
  float px = 1.2/R.y;
  float wob = shore + .0025*sin(q.x*40. + T*1.1) ;
  if(r > -px && uv.y > wob){
    c = mix(c, rockCol(q, topY, sun, up), smoothstep(-px, px, r));
  }
  c += cLight*.22*smoothstep(.006, 0., abs(uv.y - wob))*step(.012, r);
  c += (hash(gl_FragCoord.xy + fract(T)) - .5)/160.;
  gl_FragColor = vec4(c, 1.);
}`;

export interface Sky { setHour(h: number): void; destroy(): void }

/** Starts the sky on a canvas. Returns null when WebGL is not available. */
export function startSky(canvas: HTMLCanvasElement, hour: number, onReady: () => void): Sky | null {
  const gl = canvas.getContext('webgl', { antialias: false, alpha: false, powerPreference: 'low-power' });
  if (!gl) return null;
  const shader = (type: number, src: string) => {
    const s = gl.createShader(type)!;
    gl.shaderSource(s, src);
    gl.compileShader(s);
    return s;
  };
  const prog = gl.createProgram()!;
  gl.attachShader(prog, shader(gl.VERTEX_SHADER, VERT));
  gl.attachShader(prog, shader(gl.FRAGMENT_SHADER, FRAG));
  gl.linkProgram(prog);
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return null;
  gl.useProgram(prog);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  gl.enableVertexAttribArray(0);
  gl.bindAttribLocation(prog, 0, 'a');
  gl.vertexAttribPointer(gl.getAttribLocation(prog, 'a'), 2, gl.FLOAT, false, 0, 0);
  const u = Object.fromEntries(['R', 'T', 'H', 'cTop', 'cMid', 'cLow', 'cSea', 'cLight'].map((n) => [n, gl.getUniformLocation(prog, n)]));

  const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let h = hour;
  let dirty = true;
  let visible = true;
  let raf = 0;
  let last = 0;
  let scale = Math.min(1, window.devicePixelRatio || 1);
  let slow = 0;
  let ready = false;

  const size = () => {
    const w = Math.max(1, Math.round(canvas.clientWidth * scale));
    const ht = Math.max(1, Math.round(canvas.clientHeight * scale));
    if (canvas.width !== w || canvas.height !== ht) {
      canvas.width = w;
      canvas.height = ht;
      gl.viewport(0, 0, w, ht);
    }
    dirty = true;
  };

  const draw = (now: number) => {
    raf = 0;
    if (!visible || document.hidden) return;
    const gap = now - last;
    if (dirty || (!still && gap > 32)) {
      // A device that cannot keep up gets fewer pixels, not a slow page.
      if (!still && last && gap > 60 && gap < 400 && ++slow > 12 && scale > 0.5) {
        scale = Math.max(0.5, scale * 0.75);
        slow = 0;
        size();
      }
      last = now;
      dirty = false;
      const k = skyAt(h);
      gl.uniform2f(u.R, canvas.width, canvas.height);
      gl.uniform1f(u.T, still ? 8 : (now / 1000) % 1000);
      gl.uniform1f(u.H, h);
      gl.uniform3fv(u.cTop, k.top);
      gl.uniform3fv(u.cMid, k.mid);
      gl.uniform3fv(u.cLow, k.low);
      gl.uniform3fv(u.cSea, k.sea);
      gl.uniform3fv(u.cLight, k.light);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      if (!ready) {
        ready = true;
        onReady();
      }
    }
    if (!still) kick();
  };
  const kick = () => {
    if (!raf) raf = requestAnimationFrame(draw);
  };

  const io = new IntersectionObserver(([e]) => {
    visible = e.isIntersecting;
    if (visible) kick();
  });
  io.observe(canvas);
  const ro = new ResizeObserver(() => {
    size();
    kick();
  });
  ro.observe(canvas);
  document.addEventListener('visibilitychange', kick);
  size();
  kick();

  return {
    setHour(v) {
      if (Math.abs(v - h) < 0.001) return;
      h = v;
      dirty = true;
      kick();
    },
    destroy() {
      cancelAnimationFrame(raf);
      io.disconnect();
      ro.disconnect();
      document.removeEventListener('visibilitychange', kick);
      gl.getExtension('WEBGL_lose_context')?.loseContext();
    },
  };
}
