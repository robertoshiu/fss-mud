// 沙盤：同一份地塊幾何（isomap.js）用 WebGL 畫成可以轉動的立體地圖。獨立的傳統 script，掛在 window.FSS_DIORAMA。
// 只在有變化時畫一次，沒有常駐的動畫迴圈。位置、手勢、點選、標籤都在 client.js。
(() => {
  'use strict';
  const ISO = window.FSS_ISO;
  const ALT = 0.64; // 高度 1 等於幾格
  const RISE = 0.6; // 擺設的高度比例（和等角的觀感一致）
  const VS = 'attribute vec3 p,n,c;attribute float e;uniform mat4 m;uniform vec3 L;uniform float S,N,F;varying vec3 v;varying float d;'
    + 'void main(){vec3 q=p;if(S>.5){q=p-L*((p.z-F)/L.z);q.z=F+.004;}gl_Position=m*vec4(q,1.);d=gl_Position.w;float k=max(dot(n,L),0.);'
    + 'vec3 day=c*(vec3(.5,.55,.58)+vec3(.72,.63,.48)*k);vec3 ngt=c*(vec3(.13,.19,.26)+vec3(.2,.3,.4)*k);v=mix(day,ngt,N);'
    + 'if(e>.5)v=mix(c,vec3(1.,.74,.36)*1.2,e>1.5?0.:N);}';
  const FS = 'precision highp float;varying vec3 v;varying float d;uniform float S,R;uniform vec3 G;'
    + 'void main(){if(S>.5){gl_FragColor=vec4(.01,.04,.05,.42);return;}gl_FragColor=vec4(mix(v,G,clamp((d-R)/(R*1.6),0.,.55)),1.);}';

  // 房間、道路、底座 → 三角形。每個頂點 10 個數：位置、法線、顏色、發光（1 夜裡亮燈、2 一直亮）
  function mesh(rooms, board) {
    const D = [];
    const put = (pts, col, em = 0, n = ISO.normal(pts)) => {
      if (pts.every((q) => Math.abs(q[2] - pts[0][2]) < 1e-6)) n = [0, 0, 1];
      const c = ISO.rgb(col).map((x) => x / 255);
      for (let i = 1; i < pts.length - 1; i++) for (const q of [pts[0], pts[i], pts[i + 1]]) D.push(q[0], q[1], q[2], n[0], n[1], n[2], c[0], c[1], c[2], em);
    };
    const slab = (x0, y0, z0, x1, y1, z1, top, side) => {
      put([[x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1]], top);
      put([[x0, y1, z0], [x0, y1, z1], [x1, y1, z1], [x1, y1, z0]], side);
      put([[x1, y1, z0], [x1, y1, z1], [x1, y0, z1], [x1, y0, z0]], side);
      put([[x1, y0, z0], [x1, y0, z1], [x0, y0, z1], [x0, y0, z0]], side);
      put([[x0, y0, z0], [x0, y0, z1], [x0, y1, z1], [x0, y1, z0]], side);
    };
    const b = { x0: Infinity, y0: Infinity, x1: -Infinity, y1: -Infinity };
    for (const r of rooms) {
      b.x0 = Math.min(b.x0, r.gx); b.x1 = Math.max(b.x1, r.gx);
      b.y0 = Math.min(b.y0, r.gy); b.y1 = Math.max(b.y1, r.gy);
    }
    const FLOOR = -0.24;
    const o = 0.75;
    slab(b.x0 - o - 0.12, b.y0 - o - 0.12, FLOOR - 0.3, b.x1 + o + 0.12, b.y1 + o + 0.12, FLOOR - 0.08, board.rim, ISO.mix(board.rim, '#000000', 0.3));
    slab(b.x0 - o, b.y0 - o, FLOOR - 0.08, b.x1 + o, b.y1 + o, FLOOR, board.felt, ISO.mix(board.felt, '#000000', 0.3));
    if (board.grid) {
      const w = 0.012;
      const X0 = b.x0 - o;
      const X1 = b.x1 + o;
      const Y0 = b.y0 - o;
      const Y1 = b.y1 + o;
      const up = [0, 0, 1];
      const strip = (x0, y0, x1, y1) => put([[x0, y0, FLOOR + 0.003], [x1, y0, FLOOR + 0.003], [x1, y1, FLOOR + 0.003], [x0, y1, FLOOR + 0.003]], board.grid, 2, up);
      for (let x = Math.ceil(X0 - 0.5) + 0.5; x < X1; x++) strip(x - w, Y0, x + w, Y1);
      for (let y = Math.ceil(Y0 - 0.5) + 0.5; y < Y1; y++) strip(X0, y - w, X1, y + w);
    }
    const base = D.length / 10;
    const zOf = (r) => Math.max(-0.1, r.alt) * ALT;
    for (const r of rooms) {
      const h = ISO.T * r.k;
      const z = zOf(r);
      const top = ISO.topOf(r.terrain, r.prop);
      if (r.edge) slab(r.gx - h - 0.045, r.gy - h - 0.045, FLOOR, r.gx + h + 0.045, r.gy + h + 0.045, z - 0.035, r.edge, r.edge);
      slab(r.gx - h, r.gy - h, FLOOR, r.gx + h, r.gy + h, z, top, ISO.mix(top, '#1a2020', 0.3));
      const u = 2 * h;
      for (const f of ISO.geometry(r.terrain, r.prop, r.style, r.v)) put(f.pts.map(([x, y, q]) => [r.gx + x * u, r.gy + y * u, z + Math.max(q, -0.05) * u * RISE / ISO.T / 2 + 0.002]), f.col, f.lit ? 1 : 0);
      for (const l of r.front) {
        const a = l.from;
        const len = Math.hypot(r.gx - a.gx, r.gy - a.gy);
        if (len < 0.01) continue;
        const ux = (r.gx - a.gx) / len;
        const uy = (r.gy - a.gy) / len;
        const e = ISO.T / Math.max(Math.abs(ux), Math.abs(uy)) * 0.97;
        const w = l.dash ? 0.03 : 0.06;
        const P = (q, s, side) => [q.gx + ux * e * q.k * s - uy * w * side, q.gy + uy * e * q.k * s + ux * w * side, zOf(q) - 0.02];
        put([P(a, 1, 1), P(a, 1, -1), P(r, -1, -1), P(r, -1, 1)], '#d8cba4', 0, [0, 0, 1]);
      }
    }
    return { data: new Float32Array(D), base, count: D.length / 10, floor: FLOOR, bounds: b, zOf };
  }

  class Diorama {
    constructor(canvas) {
      const gl = canvas.getContext('webgl', { antialias: true, stencil: true, alpha: true, powerPreference: 'low-power' });
      if (!gl) throw new Error('沒有 WebGL');
      this.gl = gl;
      this.cv = canvas;
      const prog = gl.createProgram();
      for (const [type, src] of [[gl.VERTEX_SHADER, VS], [gl.FRAGMENT_SHADER, FS]]) {
        const s = gl.createShader(type);
        gl.shaderSource(s, src);
        gl.compileShader(s);
        gl.attachShader(prog, s);
      }
      gl.linkProgram(prog);
      if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) throw new Error(`沙盤程式無法使用：${gl.getProgramInfoLog(prog)}`);
      gl.useProgram(prog);
      this.u = Object.fromEntries(['m', 'L', 'S', 'N', 'F', 'R', 'G'].map((k) => [k, gl.getUniformLocation(prog, k)]));
      gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
      [['p', 3, 0], ['n', 3, 12], ['c', 3, 24], ['e', 1, 36]].forEach(([k, size, at]) => {
        const l = gl.getAttribLocation(prog, k);
        gl.enableVertexAttribArray(l);
        gl.vertexAttribPointer(l, size, gl.FLOAT, false, 40, at);
      });
      gl.enable(gl.DEPTH_TEST);
      gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);
      this.yaw = -0.7; // 北在右上，和等角地圖一致
      this.pitch = 0.78;
      this.dist = 9;
      this.at = [0, 0, 0];
      this.key = '';
    }

    // rooms：isomap.js prepare() 的結果（只收目前樓層）；內容沒變就不重傳
    load(rooms, board, key) {
      if (key === this.key) return;
      this.key = key;
      this.m = mesh(rooms, board);
      this.gl.bufferData(this.gl.ARRAY_BUFFER, this.m.data, this.gl.STATIC_DRAW);
      this.m.data = null;
    }

    // 地面座標：x 東、y 南、z 上。回傳欄優先的 4×4 矩陣
    matrix() {
      const w = this.cv.clientWidth || 1;
      const h = this.cv.clientHeight || 1;
      const asp = w / h;
      const f = 1 / Math.tan(0.34);
      const D = this.dist * (asp < 1.1 ? 1.1 / asp : 1);
      this.far = D;
      const cy = Math.cos(this.yaw);
      const sy = Math.sin(this.yaw);
      const cp = Math.cos(this.pitch);
      const sp = Math.sin(this.pitch);
      const right = [cy, sy, 0];
      const up = [sy * sp, -cy * sp, cp];
      const back = [-sy * cp, cy * cp, sp];
      const row = (v, d) => [...v, -(v[0] * this.at[0] + v[1] * this.at[1] + v[2] * this.at[2]) - d];
      const V = [row(right, 0), row(up, 0), row(back, D)];
      const n = 0.3;
      const z = D * 3 + 60;
      const out = [];
      for (let c = 0; c < 4; c++) out.push(V[0][c] * f / asp, V[1][c] * f, V[2][c] * (z + n) / (n - z) + (c === 3 ? 2 * z * n / (n - z) : 0), -V[2][c]);
      return out;
    }

    // 世界座標 → 畫面像素；在鏡頭後面回傳 null
    project(p, m = this.matrix()) {
      const o = [0, 1, 3].map((i) => m[i] * p[0] + m[4 + i] * p[1] + m[8 + i] * p[2] + m[12 + i]);
      if (o[2] <= 0.1) return null;
      return [(o[0] / o[2] * 0.5 + 0.5) * this.cv.clientWidth, (0.5 - o[1] / o[2] * 0.5) * this.cv.clientHeight, o[2]];
    }
    height(r) { return this.m ? this.m.zOf(r) : 0; }

    draw(night) {
      const { gl, cv, u, m } = this;
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      const w = Math.round(cv.clientWidth * dpr);
      const h = Math.round(cv.clientHeight * dpr);
      if (!w || !h || !m) return;
      if (cv.width !== w || cv.height !== h) {
        cv.width = w;
        cv.height = h;
      }
      gl.viewport(0, 0, w, h);
      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT | gl.STENCIL_BUFFER_BIT);
      const L = [-0.36, 0.5, 0.8];
      const l = Math.hypot(...L);
      gl.uniformMatrix4fv(u.m, false, this.matrix());
      gl.uniform3fv(u.L, L.map((v) => v / l));
      gl.uniform1f(u.N, night ? 1 : 0);
      gl.uniform1f(u.F, m.floor);
      gl.uniform1f(u.R, this.far * 1.25);
      gl.uniform3fv(u.G, night ? [0.03, 0.08, 0.1] : [0.24, 0.36, 0.37]);
      gl.uniform1f(u.S, 0);
      gl.drawArrays(gl.TRIANGLES, 0, m.count);
      // 影子：同一批三角形壓平到底座上；模板讓重疊的影子不會越疊越黑
      gl.enable(gl.BLEND);
      gl.enable(gl.STENCIL_TEST);
      gl.stencilFunc(gl.EQUAL, 0, 255);
      gl.stencilOp(gl.KEEP, gl.KEEP, gl.INCR);
      gl.depthMask(false);
      gl.uniform1f(u.S, 1);
      gl.drawArrays(gl.TRIANGLES, m.base, m.count - m.base);
      gl.depthMask(true);
      gl.disable(gl.STENCIL_TEST);
      gl.disable(gl.BLEND);
    }
  }

  window.FSS_DIORAMA = ISO ? { Diorama, mesh } : null;
})();
