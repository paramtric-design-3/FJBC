/* =========================================================
   FJBC — draaibaar 3D-model in "Uitgelicht werk"
   Eigen WebGL2-weergave, geen bibliotheken.
   Model: assets/models/nexum.bin.gz, omgezet uit Rhino (tools/rhino-naar-mesh.py):
   alle lagen, 300.000 driehoeken, gladde normalen, gzip 2,7 MB.
   Het model vervangt de kaart zolang een project met data-model actief is.
   Slepen draait het model; zonder interactie draait het langzaam heen en weer.
   ========================================================= */
(() => {
  const wrap = document.querySelector('.work__model');
  if (!wrap) return;
  const canvas = wrap.querySelector('canvas');
  const stage = wrap.closest('.work__stage');
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const active = () => stage.classList.contains('is-3d');
  let started = false, near = false;

  function maybeStart() { if (active() && near && !started) { started = true; init().catch(() => wrap.classList.add('is-failed')); } }
  function syncReady() {
    const ready = stage.classList.contains('is-3d-ready');
    const want = active() && wrap.classList.contains('is-ready');
    if (want && !ready) stage.classList.add('is-3d-ready');
    if (!want && ready) stage.classList.remove('is-3d-ready');
  }
  new MutationObserver(() => { maybeStart(); syncReady(); }).observe(stage, { attributes: true, attributeFilter: ['class'] });
  // laden zodra de sectie bijna in beeld is
  new IntersectionObserver(e => { if (e[0].isIntersecting) { near = true; maybeStart(); } }, { rootMargin: '600px 0px' }).observe(stage);

  async function load(url) {
    const raw = await fetch(url).then(r => r.arrayBuffer());
    const b = new Uint8Array(raw, 0, 2);
    // gzip herkennen aan de eerste twee bytes; heeft de server al uitgepakt, dan direct gebruiken
    if (b[0] === 0x1f && b[1] === 0x8b) {
      return new Response(new Blob([raw]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer();
    }
    return raw;
  }

  async function init() {
    const gl = canvas.getContext('webgl2', { antialias: true, alpha: true, premultipliedAlpha: true });
    if (!gl) throw new Error('geen WebGL2');
    const buf = await load(wrap.dataset.src);
    const dv = new DataView(buf);
    const nv = dv.getUint32(4, true), nf = dv.getUint32(8, true);
    const lo = [0, 1, 2].map(i => dv.getFloat32(12 + i * 4, true));
    const hi = [0, 1, 2].map(i => dv.getFloat32(24 + i * 4, true));
    const a4 = n => (n + 3) & ~3; // blokken beginnen op een veelvoud van 4 bytes
    const oPos = 36, oNrm = a4(oPos + nv * 6), oIdx = a4(oNrm + nv * 3);
    const pos = new Uint16Array(buf, oPos, nv * 3);
    const nrm = new Int8Array(buf, oNrm, nv * 3);
    const idx = new Uint32Array(buf, oIdx, nf * 3);

    // belichting zoals de gerenderde weergave in Rhino: wit, zacht, licht vanaf de kijker
    const vs = `#version 300 es
      in vec3 q; in vec3 nn; uniform vec3 lo, sz; uniform mat4 mvp, rot;
      out vec3 vn;
      void main() {
        // x spiegelen: de OBJ-export uit Rhino staat gespiegeld ten opzichte van het Rhino-beeld
        vec3 p = lo + q * sz; p.x = -p.x; vn = mat3(rot) * vec3(-nn.x, nn.y, nn.z);
        gl_Position = mvp * vec4(p, 1.0);
      }`;
    const fs = `#version 300 es
      precision highp float; in vec3 vn; out vec4 o;
      void main() {
        vec3 n = normalize(vn);
        if (n.z < 0.0) n = -n; // altijd de kant naar de kijker belichten
        vec3 l1 = normalize(vec3(-0.35, 0.55, 0.75));
        vec3 l2 = normalize(vec3(0.6, 0.2, 0.5));
        float d = max(dot(n, l1), 0.0) * 0.55 + max(dot(n, l2), 0.0) * 0.15;
        float sky = 0.5 + 0.5 * n.y;
        float rim = pow(1.0 - abs(n.z), 3.0);
        float g = 0.60 + d * 0.42 + sky * 0.06 - rim * 0.16;
        o = vec4(vec3(min(g, 0.985)), 1.0);
      }`;
    // zachte schaduw op de grond
    const svs = `#version 300 es
      in vec2 c; uniform mat4 mvp; uniform float r, y; out vec2 uv;
      void main() { uv = c; gl_Position = mvp * vec4(c.x * r, y, c.y * r, 1.0); }`;
    const sfs = `#version 300 es
      precision highp float; in vec2 uv; out vec4 o;
      void main() { float d = length(uv); o = vec4(0.0, 0.0, 0.0, 0.14 * smoothstep(1.0, 0.35, d)); }`;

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
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, nrm, gl.STATIC_DRAW);
    const nl = gl.getAttribLocation(P, 'nn'); gl.enableVertexAttribArray(nl);
    gl.vertexAttribPointer(nl, 3, gl.BYTE, true, 0, 0);
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, idx, gl.STATIC_DRAW);

    const svao = gl.createVertexArray(); gl.bindVertexArray(svao);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
    const cl = gl.getAttribLocation(S, 'c'); gl.enableVertexAttribArray(cl); gl.vertexAttribPointer(cl, 2, gl.FLOAT, false, 0, 0);

    const size = hi.map((h, i) => h - lo[i]);
    const center = [-(lo[0] + hi[0]) / 2, lo[1], (lo[2] + hi[2]) / 2];
    const radius = Math.max(size[0], size[2]) / 2;

    // matrices (kolom-hoofdvolgorde)
    const mul = (a, b) => { const o = new Float32Array(16); for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) { let s = 0; for (let k = 0; k < 4; k++) s += a[k * 4 + j] * b[i * 4 + k]; o[i * 4 + j] = s; } return o; };
    const rotY = t => new Float32Array([Math.cos(t), 0, -Math.sin(t), 0, 0, 1, 0, 0, Math.sin(t), 0, Math.cos(t), 0, 0, 0, 0, 1]);
    const rotX = t => new Float32Array([1, 0, 0, 0, 0, Math.cos(t), Math.sin(t), 0, 0, -Math.sin(t), Math.cos(t), 0, 0, 0, 0, 1]);
    const trans = (x, y, z) => new Float32Array([1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, x, y, z, 1]);
    const ortho = (w, h, n, f) => new Float32Array([2 / w, 0, 0, 0, 0, 2 / h, 0, 0, 0, 0, -2 / (f - n), 0, 0, 0, -(f + n) / (f - n), 1]);

    // beginstand: opening naar de kijker (data-yaw en data-pitch in graden)
    const yaw0 = (+wrap.dataset.yaw || 0) * Math.PI / 180;
    let yaw = yaw0, pitch = (+wrap.dataset.pitch || 18) * Math.PI / 180;
    let vel = 0, drag = null, last = performance.now(), idle = 0, visible = true, t = 0;
    canvas.addEventListener('pointerdown', e => { drag = { x: e.clientX, y: e.clientY }; canvas.setPointerCapture(e.pointerId); wrap.classList.add('is-dragging'); });
    canvas.addEventListener('pointermove', e => {
      if (!drag) return;
      const dx = e.clientX - drag.x, dy = e.clientY - drag.y;
      yaw += dx * 0.008; vel = dx * 0.008;
      pitch = Math.min(1.2, Math.max(0.02, pitch + dy * 0.005));
      drag = { x: e.clientX, y: e.clientY }; idle = 0; t = 0;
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
        yaw += vel;
        // na een pauze rustig terug naar de beginstand en licht heen en weer
        if (!reduce && idle > 2500) { t += dt; yaw += (yaw0 + Math.sin(t * 0.00025) * 0.55 - yaw) * 0.012; }
      }
      gl.viewport(0, 0, w, h);
      gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
      const aspect = w / h, span = radius * 2.25;
      const proj = aspect > 1 ? ortho(span * aspect, span, -500, 500) : ortho(span, span / aspect, -500, 500);
      const view = mul(trans(0, -size[1] * 0.42 * Math.cos(pitch), 0), rotX(pitch));
      const rot = mul(view, rotY(yaw));
      const model = mul(rotY(yaw), trans(-center[0], -center[1], -center[2]));
      const vp = mul(proj, view);

      gl.disable(gl.DEPTH_TEST); gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
      gl.useProgram(S); gl.bindVertexArray(svao);
      gl.uniformMatrix4fv(gl.getUniformLocation(S, 'mvp'), false, vp);
      gl.uniform1f(gl.getUniformLocation(S, 'r'), radius * 1.08);
      gl.uniform1f(gl.getUniformLocation(S, 'y'), -0.05);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);

      gl.disable(gl.BLEND); gl.enable(gl.DEPTH_TEST);
      gl.useProgram(P); gl.bindVertexArray(vao);
      gl.uniform3fv(gl.getUniformLocation(P, 'lo'), lo);
      gl.uniform3fv(gl.getUniformLocation(P, 'sz'), size);
      gl.uniformMatrix4fv(gl.getUniformLocation(P, 'mvp'), false, mul(vp, model));
      gl.uniformMatrix4fv(gl.getUniformLocation(P, 'rot'), false, rot);
      gl.drawElements(gl.TRIANGLES, nf * 3, gl.UNSIGNED_INT, 0);

      if (!wrap.classList.contains('is-ready')) { wrap.classList.add('is-ready'); syncReady(); }
      if (visible) requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
  }
})();
