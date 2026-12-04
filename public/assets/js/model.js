/* =========================================================
   FJBC — draaibaar 3D-model in "Uitgelicht werk"
   Eigen WebGL2-weergave, geen bibliotheken.
   Model: assets/models/koepel.bin (omgezet uit Rhino, alle lagen, 200.000 driehoeken).
   Het model vervangt de kaart zodra een project met data-model actief is.
   Slepen draait het model; zonder interactie draait het langzaam rond.
   ========================================================= */
(() => {
  const wrap = document.querySelector('.work__model');
  if (!wrap) return;
  const canvas = wrap.querySelector('canvas');
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let started = false;

  const stage = wrap.closest('.work__stage');
  const active = () => stage.classList.contains('is-3d');
  // pas laden als het project met het model voor het eerst gekozen wordt
  const mo = new MutationObserver(() => {
    if (active() && !started) { started = true; init(); }
    const ready = stage.classList.contains('is-3d-ready');
    if (active() && wrap.classList.contains('is-ready') && !ready) stage.classList.add('is-3d-ready');
    if (!active() && ready) stage.classList.remove('is-3d-ready');
  });
  mo.observe(stage, { attributes: true, attributeFilter: ['class'] });

  async function init() {
    const gl = canvas.getContext('webgl2', { antialias: true, alpha: true, premultipliedAlpha: true });
    if (!gl) { wrap.classList.add('is-failed'); return; }
    const buf = await fetch(wrap.dataset.src).then(r => r.arrayBuffer());
    const dv = new DataView(buf);
    const nv = dv.getUint32(4, true), nf = dv.getUint32(8, true);
    const lo = [0, 1, 2].map(i => dv.getFloat32(12 + i * 4, true));
    const hi = [0, 1, 2].map(i => dv.getFloat32(24 + i * 4, true));
    const pos = new Uint16Array(buf.slice(36, 36 + nv * 6));
    const io4 = (36 + nv * 6 + 3) & ~3; // indexen beginnen op een veelvoud van 4 bytes
    const idx = new Uint32Array(buf.slice(io4, io4 + nf * 12));

    const vs = `#version 300 es
      in vec3 q; uniform vec3 lo, sz; uniform mat4 mvp, model; out vec3 wp;
      void main() { vec3 p = lo + q * sz; vec4 w = model * vec4(p, 1.0); wp = w.xyz; gl_Position = mvp * w; }`;
    const fs = `#version 300 es
      precision highp float; in vec3 wp; out vec4 o;
      void main() {
        vec3 n = normalize(cross(dFdx(wp), dFdy(wp)));
        vec3 l = normalize(vec3(-0.45, 0.85, 0.35));
        float d = abs(dot(n, l));
        float g = 0.56 + 0.30 * d + 0.06 * n.y;
        o = vec4(vec3(g * 0.98, g * 0.98, g), 1.0);
      }`;
    // zachte schaduw op de grond
    const svs = `#version 300 es
      in vec2 c; uniform mat4 mvp; uniform float r; out vec2 uv;
      void main() { uv = c; gl_Position = mvp * vec4(c.x * r, -0.6, c.y * r, 1.0); }`;
    const sfs = `#version 300 es
      precision highp float; in vec2 uv; out vec4 o;
      void main() { float d = length(uv); o = vec4(0.0, 0.0, 0.0, 0.16 * smoothstep(1.0, 0.25, d)); }`;

    function prog(a, b) {
      const p = gl.createProgram();
      [[gl.VERTEX_SHADER, a], [gl.FRAGMENT_SHADER, b]].forEach(([t, s]) => {
        const sh = gl.createShader(t); gl.shaderSource(sh, s); gl.compileShader(sh); gl.attachShader(p, sh);
      });
      gl.linkProgram(p); return p;
    }
    const P = prog(vs, fs), S = prog(svs, sfs);

    const vao = gl.createVertexArray(); gl.bindVertexArray(vao);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, pos, gl.STATIC_DRAW);
    const ql = gl.getAttribLocation(P, 'q'); gl.enableVertexAttribArray(ql);
    gl.vertexAttribPointer(ql, 3, gl.UNSIGNED_SHORT, true, 0, 0);
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, idx, gl.STATIC_DRAW);

    const svao = gl.createVertexArray(); gl.bindVertexArray(svao);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
    const cl = gl.getAttribLocation(S, 'c'); gl.enableVertexAttribArray(cl); gl.vertexAttribPointer(cl, 2, gl.FLOAT, false, 0, 0);

    const size = hi.map((h, i) => h - lo[i]);
    const center = [(lo[0] + hi[0]) / 2, 0, (lo[2] + hi[2]) / 2];
    const radius = Math.max(size[0], size[2]) / 2;

    // matrices (kolom-hoofdvolgorde)
    const mul = (a, b) => { const o = new Float32Array(16); for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) { let s = 0; for (let k = 0; k < 4; k++) s += a[k * 4 + j] * b[i * 4 + k]; o[i * 4 + j] = s; } return o; };
    const rotY = t => new Float32Array([Math.cos(t), 0, -Math.sin(t), 0, 0, 1, 0, 0, Math.sin(t), 0, Math.cos(t), 0, 0, 0, 0, 1]);
    const rotX = t => new Float32Array([1, 0, 0, 0, 0, Math.cos(t), Math.sin(t), 0, 0, -Math.sin(t), Math.cos(t), 0, 0, 0, 0, 1]);
    const trans = (x, y, z) => new Float32Array([1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, x, y, z, 1]);
    const ortho = (w, h, n, f) => new Float32Array([2 / w, 0, 0, 0, 0, 2 / h, 0, 0, 0, 0, -2 / (f - n), 0, 0, 0, -(f + n) / (f - n), 1]);

    let yaw = 0.7, pitch = 0.6, vel = 0, drag = null, last = performance.now(), idle = 0, visible = true;
    canvas.addEventListener('pointerdown', e => { drag = { x: e.clientX, y: e.clientY }; canvas.setPointerCapture(e.pointerId); wrap.classList.add('is-dragging'); });
    canvas.addEventListener('pointermove', e => {
      if (!drag) return;
      const dx = e.clientX - drag.x, dy = e.clientY - drag.y;
      yaw += dx * 0.008; vel = dx * 0.008;
      pitch = Math.min(1.35, Math.max(0.15, pitch + dy * 0.005));
      drag = { x: e.clientX, y: e.clientY }; idle = 0;
    });
    const up = () => { drag = null; wrap.classList.remove('is-dragging'); };
    canvas.addEventListener('pointerup', up); canvas.addEventListener('pointercancel', up);
    new IntersectionObserver(e => { visible = e[0].isIntersecting; if (visible) requestAnimationFrame(frame); }).observe(wrap);

    function frame(now) {
      const dt = Math.min(50, now - last); last = now;
      if (!active()) { if (visible) requestAnimationFrame(frame); return; }
      const dpr = Math.min(devicePixelRatio || 1, 2);
      const w = Math.round(canvas.clientWidth * dpr), h = Math.round(canvas.clientHeight * dpr);
      if (canvas.width !== w || canvas.height !== h) { canvas.width = w; canvas.height = h; }
      if (!drag) {
        idle += dt;
        vel *= 0.94;
        yaw += vel + (reduce ? 0 : (idle > 1500 ? 0.00012 * dt : 0));
      }
      gl.viewport(0, 0, w, h);
      gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
      const aspect = w / h, span = radius * 2.2;
      const proj = aspect > 1 ? ortho(span * aspect, span, -500, 500) : ortho(span, span / aspect, -500, 500);
      const view = mul(trans(0, -size[1] * 0.18, 0), rotX(pitch));
      const model = mul(rotY(yaw), trans(-center[0], 0, -center[2]));
      const vp = mul(proj, view);

      gl.disable(gl.DEPTH_TEST); gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
      gl.useProgram(S); gl.bindVertexArray(svao);
      gl.uniformMatrix4fv(gl.getUniformLocation(S, 'mvp'), false, mul(vp, trans(radius * 0.08, 0, radius * 0.06)));
      gl.uniform1f(gl.getUniformLocation(S, 'r'), radius * 0.98);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);

      gl.disable(gl.BLEND); gl.enable(gl.DEPTH_TEST);
      gl.useProgram(P); gl.bindVertexArray(vao);
      gl.uniform3fv(gl.getUniformLocation(P, 'lo'), lo);
      gl.uniform3fv(gl.getUniformLocation(P, 'sz'), size);
      gl.uniformMatrix4fv(gl.getUniformLocation(P, 'mvp'), false, vp);
      gl.uniformMatrix4fv(gl.getUniformLocation(P, 'model'), false, model);
      gl.drawElements(gl.TRIANGLES, nf * 3, gl.UNSIGNED_INT, 0);

      if (!wrap.classList.contains('is-ready')) { wrap.classList.add('is-ready'); stage.classList.add('is-3d-ready'); }
      if (visible) requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
  }
})();
