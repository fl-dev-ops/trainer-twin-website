/* Full-screen fragment-shader runner. No dependencies.
   Adapts resolution to frame time, stops off screen, and draws one still frame for reduced motion. */
window.reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
window.runShader = function (canvas, frag, opts = {}) {
  const gl = canvas.getContext("webgl2", { alpha: true, premultipliedAlpha: true, antialias: false, preserveDrawingBuffer: !!opts.readable });
  if (!gl) { document.documentElement.classList.add("no-gl"); return null; }
  const sh = (type, src) => { const s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s);
    if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s)); return s; };
  const pr = gl.createProgram();
  gl.attachShader(pr, sh(gl.VERTEX_SHADER, "#version 300 es\nvoid main(){vec2 p=vec2((gl_VertexID<<1)&2,gl_VertexID&2);gl_Position=vec4(p*2.-1.,0,1);}"));
  gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, "#version 300 es\nprecision highp float;uniform vec2 R;uniform float T;uniform vec2 M;uniform vec4 U;out vec4 O;\n" + frag));
  gl.linkProgram(pr); if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(pr));
  gl.useProgram(pr); gl.bindVertexArray(gl.createVertexArray());
  const u = (n) => gl.getUniformLocation(pr, n), uR = u("R"), uT = u("T"), uM = u("M"), uU = u("U");
  const st = { m: [0, 0], tm: [0, 0], u: [0, 0, 0, 0], tu: [0, 0, 0, 0], ease: opts.ease || 0.07, draw: null, onFrame: opts.onFrame };
  let q = opts.scale || 1, raf = 0, vis = true, last = 0, avg = 16, n = 0;
  const size = () => { const d = opts.fixed ? 1 : Math.min(devicePixelRatio || 1, 1.5) * q;
    const w = opts.fixed ? opts.fixed[0] : Math.max(2, canvas.clientWidth * d | 0), h = opts.fixed ? opts.fixed[1] : Math.max(2, canvas.clientHeight * d | 0);
    if (canvas.width !== w || canvas.height !== h) { canvas.width = w; canvas.height = h; } gl.viewport(0, 0, w, h); };
  st.draw = (t) => { size(); gl.uniform2f(uR, canvas.width, canvas.height); gl.uniform1f(uT, t); gl.uniform2f(uM, ...st.m); gl.uniform4f(uU, ...st.u);
    gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT); gl.drawArrays(gl.TRIANGLES, 0, 3); st.onFrame && st.onFrame(t, gl); };
  const loop = (ms) => { const dt = Math.min(100, ms - (last || ms)); last = ms; const k = 1 - Math.pow(1 - st.ease, dt / 16.7);
    for (let i = 0; i < 2; i++) st.m[i] += (st.tm[i] - st.m[i]) * k; for (let i = 0; i < 4; i++) st.u[i] += (st.tu[i] - st.u[i]) * k;
    st.draw(ms / 1000); avg += (dt - avg) * 0.06;
    if (!opts.fixed && ++n % 50 === 0) { if (avg > 24 && q > 0.4) q *= 0.82; } raf = requestAnimationFrame(loop); };
  const go = () => { if (reduced) { st.u = [...st.tu]; st.draw(4); return; } if (!raf && vis && !document.hidden) { last = 0; raf = requestAnimationFrame(loop); } };
  const stop = () => { cancelAnimationFrame(raf); raf = 0; };
  st.set = (i, v) => { st.tu[i] = v; if (reduced) { st.u[i] = v; st.draw(4); } };
  new IntersectionObserver(([e]) => { vis = e.isIntersecting; vis ? go() : stop(); }).observe(canvas);
  document.addEventListener("visibilitychange", () => document.hidden ? stop() : go());
  addEventListener("resize", () => reduced && st.draw(4));
  if (!reduced) addEventListener("pointermove", (e) => { st.tm = [e.clientX / innerWidth * 2 - 1, 1 - e.clientY / innerHeight * 2]; }, { passive: true });
  go(); return st;
};
window.clamp01 = (v) => Math.max(0, Math.min(1, v));
/* progress of a tall sticky section, 0..1 */
window.stickyProgress = (el) => { const r = el.getBoundingClientRect(); return clamp01(-r.top / Math.max(1, r.height - innerHeight)); };
/* Prototype form: validates, confirms, sends nothing. */
window.demoForm = (form) => form.addEventListener("submit", (e) => { e.preventDefault(); const i = form.querySelector("input[name=contact]"), o = form.querySelector("output");
  if (!i.value.trim()) { i.setAttribute("aria-invalid", "true"); o.textContent = "Add an email or WhatsApp number so we know where to send your demo."; i.focus(); return; }
  i.removeAttribute("aria-invalid"); o.textContent = "This is a prototype, so nothing was sent. The form itself works."; });
