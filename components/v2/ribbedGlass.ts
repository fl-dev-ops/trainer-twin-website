/**
 * Light behind ribbed glass, drawn in WebGL2. Ported from the V15 prototype.
 * `hue`, `blur` and the rest are read every frame, so they can change at any
 * moment. `blur` 0 is crisp ribs; 1 is the same picture moved out of focus,
 * which is how the panel melts into a plain wash as it grows.
 */
export type GlassOptions = {
  hue: () => number[];
  /** A second colour, blended in towards the bottom-right of the panel. */
  hue2?: () => number[];
  /** Night version: dark ground with the colour glowing out of it. */
  dark?: boolean;
  /** Approximate rib width in px. */
  rib?: number;
  blur?: () => number;
  amp?: () => number;
  seed?: () => number;
  zoom?: () => number;
  /** Draw only when asked, with the light held still: no drifting in between. */
  still?: boolean;
  /** Blend the two colours from the left edge to the right (the first on the
      left, the second on the right), going pale in the middle where they
      meet, instead of from the top-left to the bottom-right corner. */
  across?: boolean;
};

const FRAGMENT = `#version 300 es
precision highp float;uniform vec2 R;uniform float T,N,A,B,Z,D,G;uniform vec3 C,C2;out vec4 O;
float h(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*f*(f*(f*6.-15.)+10.);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y);}
float field(vec2 p,float a){vec2 q=vec2(p.x*a,p.y)*Z;float f=n(q*1.15+vec2(T*.05,-T*.03)),g=n(q*1.7+f*1.6+vec2(-T*.04,T*.02));return smoothstep(.22,.86,g+.34*(1.-p.y)+A*.06*sin(p.x*7.-T*1.6));}
vec3 paint(float l,vec3 C){vec3 c=mix(mix(vec3(.965,.963,.957),vec3(.067,.07,.082),D),mix(mix(C,vec3(1),.80),C*.5,D),smoothstep(.12,.62,l));c=mix(c,C*mix(1.04,.68,D),smoothstep(.46,.92,l)*.58);return mix(c,mix(C,vec3(1.,.95,.88),.62)*mix(1.,.7,D),smoothstep(.78,1.,l)*.7);}
void main(){vec2 u=gl_FragCoord.xy/R;float a=R.x/R.y,x=u.x*N,c=fract(x)-.5,k=1.-B;float bx=mix(u.x,(floor(x)+.5+c*-1.9)/N,k*k);vec3 col=vec3(0);float w=0.,lm=0.;
float s=smoothstep(mix(.2,.12,G),mix(.8,.88,G),mix((u.x+1.-u.y)*.5,u.x,G));vec3 Cm=mix(C,C2,s);Cm=mix(Cm,vec3(1.),G*.62*sin(3.14159*s));float r=B*.25;for(int i=0;i<36;i++){float t=(float(i)+.5)/36.,an=float(i)*2.39996,q=exp(-t*1.9);vec2 o=vec2(cos(an)/max(a,.6),sin(an))*sqrt(t)*r;float l=field(vec2(bx,u.y)+o,a);col+=paint(l,Cm)*q;lm+=l*q;w+=q;if(r<.0005)break;}col/=w;lm/=w;
col+=k*((c*c*-.16+.018)*(.4+lm)+smoothstep(.43,.5,abs(c))*.045*(c>0.?1.:-1.));col+=(h(gl_FragCoord.xy)-.5)*.022;O=vec4(col,1);}`;

const VERTEX =
  "#version 300 es\nvoid main(){vec2 p=vec2((gl_VertexID<<1)&2,gl_VertexID&2);gl_Position=vec4(p*2.-1.,0,1);}";

export function createGlass(
  cv: HTMLCanvasElement,
  o: GlassOptions,
  reduced: boolean,
): { draw: () => void; destroy: () => void } | null {
  const gl = cv.getContext("webgl2", { antialias: false, alpha: false });
  if (!gl) return null;

  const shader = (type: number, source: string) => {
    const s = gl.createShader(type)!;
    gl.shaderSource(s, source);
    gl.compileShader(s);
    return s;
  };
  const program = gl.createProgram()!;
  gl.attachShader(program, shader(gl.VERTEX_SHADER, VERTEX));
  gl.attachShader(program, shader(gl.FRAGMENT_SHADER, FRAGMENT));
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return null;
  gl.useProgram(program);
  const vao = gl.createVertexArray();
  gl.bindVertexArray(vao);
  const U = ["R", "T", "N", "A", "C", "B", "Z", "C2", "D", "G"].map((k) => gl.getUniformLocation(program, k));

  let color = [...o.hue()];
  let color2 = [...(o.hue2 ? o.hue2() : o.hue())];
  let amp = 0;
  let seed = o.seed ? o.seed() : 0;
  let zoom = o.zoom ? o.zoom() : 1;
  let visible = false;
  let raf = 0;
  let dead = false;
  /* Held still: the colours settle at once and nothing keeps redrawing. */
  const calm = reduced || !!o.still;

  const frame = (ms: number) => {
    raf = 0;
    if (dead) return;
    /* A phone draws the glass at a lower resolution: it is a soft wash, so the
       difference is not visible, and the page has more room while it scrolls. */
    const cap = window.innerWidth < 860 ? 0.8 : 1.3;
    const k = (o.blur && o.blur() > 0.98 ? 0.5 : 1) * Math.min(cap, window.devicePixelRatio || 1);
    const w = (cv.clientWidth * k) | 0;
    const h = (cv.clientHeight * k) | 0;
    if (cv.width !== w || cv.height !== h) {
      cv.width = w;
      cv.height = h;
    }
    gl.viewport(0, 0, w, h);
    const target = o.hue();
    color = color.map((v, i) => v + (target[i] - v) * (calm ? 1 : 0.07));
    const target2 = o.hue2 ? o.hue2() : target;
    color2 = color2.map((v, i) => v + (target2[i] - v) * (calm ? 1 : 0.07));
    amp += ((o.amp ? o.amp() : 0) - amp) * 0.06;
    seed += ((o.seed ? o.seed() : 0) - seed) * (calm ? 1 : 0.035);
    zoom += ((o.zoom ? o.zoom() : 1) - zoom) * (calm ? 1 : 0.04);
    gl.uniform2f(U[0], w, h);
    gl.uniform1f(U[1], calm ? 9 + seed : ms / 1000 + 9 + seed);
    gl.uniform1f(U[2], Math.max(8, Math.round(cv.clientWidth / (o.rib || 44))));
    gl.uniform1f(U[3], amp);
    gl.uniform3f(U[4], color[0], color[1], color[2]);
    gl.uniform1f(U[5], o.blur ? o.blur() : 0);
    gl.uniform1f(U[6], zoom);
    gl.uniform3f(U[7], color2[0], color2[1], color2[2]);
    gl.uniform1f(U[8], o.dark ? 1 : 0);
    gl.uniform1f(U[9], o.across ? 1 : 0);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
    if (visible && !document.hidden && !calm) raf = requestAnimationFrame(frame);
  };
  const go = () => {
    if (visible && !raf) raf = requestAnimationFrame(frame);
  };
  const observer = new IntersectionObserver(
    ([entry]) => {
      visible = entry.isIntersecting;
      go();
    },
    { rootMargin: "80px" },
  );
  observer.observe(cv);
  document.addEventListener("visibilitychange", go);
  window.addEventListener("resize", go);

  return {
    draw: () => {
      if (!raf) raf = requestAnimationFrame(frame);
    },
    destroy: () => {
      dead = true;
      cancelAnimationFrame(raf);
      observer.disconnect();
      document.removeEventListener("visibilitychange", go);
      window.removeEventListener("resize", go);
      gl.deleteProgram(program);
      gl.deleteVertexArray(vao);
    },
  };
}
