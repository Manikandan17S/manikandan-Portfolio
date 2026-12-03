/**
 * Hero scene: "a neural network that rearranges itself into a teaching tree".
 * Developer mode → a layered neural net; signals flow forward layer by layer (a forward pass).
 * Trainer mode  → a one-to-many tree: one centre node branching out to many learners; signals spread outward.
 * Nodes drift independently (a system quietly breathing); the cursor lights up nearby nodes; a click sends a burst.
 */
import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { useMode } from '../context/mode';

type Layout = {
  pos: Float32Array; // N*3
  edges: number[]; // pairs [a,b,a,b...]
  out: number[][]; // outgoing adjacency for signal flow
  sources: number[];
  order: Float32Array; // 0..1 per node, used to stagger the morph
};

// Matte ceramic beads on neutral threads; the mode's accent marks only signals and nodes they reach.
const CERAMIC = new THREE.Color('#e9e3d7');
const ACCENT = { developer: new THREE.Color('#e0a04a'), trainer: new THREE.Color('#e07a5f') };

function mulberry32(seed: number) {
  return () => {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function layeredLayout(n: number, rand: () => number): Layout {
  const weights = [0.1, 0.18, 0.22, 0.22, 0.18, 0.1];
  const sizes = weights.map((w) => Math.max(3, Math.round(w * n)));
  let diff = n - sizes.reduce((a, b) => a + b, 0);
  for (let i = 2; diff !== 0; i = (i + 1) % sizes.length) {
    sizes[i] += Math.sign(diff);
    diff -= Math.sign(diff);
  }
  const pos = new Float32Array(n * 3);
  const order = new Float32Array(n);
  const layers: number[][] = [];
  const maxSize = Math.max(...sizes);
  const golden = Math.PI * (3 - Math.sqrt(5));
  let idx = 0;
  sizes.forEach((size, li) => {
    const x = -3.3 + (6.6 * li) / (sizes.length - 1);
    const R = 0.7 + 1.55 * (size / maxSize);
    const layer: number[] = [];
    for (let k = 0; k < size; k++) {
      const r = R * Math.sqrt((k + 0.5) / size);
      const th = k * golden;
      pos[idx * 3] = x + (rand() - 0.5) * 0.12;
      pos[idx * 3 + 1] = r * Math.cos(th);
      pos[idx * 3 + 2] = r * Math.sin(th) * 0.7;
      order[idx] = li / (sizes.length - 1);
      layer.push(idx++);
    }
    layers.push(layer);
  });
  const edges: number[] = [];
  const out: number[][] = Array.from({ length: n }, () => []);
  for (let li = 0; li < layers.length - 1; li++) {
    const next = layers[li + 1];
    for (const a of layers[li]) {
      // connect to the 3 nearest nodes in the next layer (keeps lines readable)
      const ranked = next
        .map((b) => {
          const dy = pos[a * 3 + 1] - pos[b * 3 + 1];
          const dz = pos[a * 3 + 2] - pos[b * 3 + 2];
          return { b, d: dy * dy + dz * dz + rand() * 0.6 };
        })
        .sort((p, q) => p.d - q.d)
        .slice(0, 3);
      for (const { b } of ranked) {
        edges.push(a, b);
        out[a].push(b);
      }
    }
  }
  return { pos, edges, out, sources: layers[0], order };
}

function fibSphere(count: number, radius: number, offset: number, rand: () => number) {
  const pts: number[][] = [];
  for (let i = 0; i < count; i++) {
    const y = 1 - ((i + 0.5) / count) * 2;
    const r = Math.sqrt(1 - y * y);
    const th = (i + offset) * Math.PI * (3 - Math.sqrt(5));
    const jitter = 1 + (rand() - 0.5) * 0.12;
    pts.push([Math.cos(th) * r * radius * 1.25 * jitter, y * radius * jitter, Math.sin(th) * r * radius * 0.75 * jitter]);
  }
  return pts;
}

function treeLayout(n: number, rand: () => number): Layout {
  const pos = new Float32Array(n * 3);
  const order = new Float32Array(n);
  const n1 = 8;
  const n2 = Math.round((n - 1 - n1) * 0.35);
  const n3 = n - 1 - n1 - n2;
  const shells = [fibSphere(n1, 0.95, 0.3, rand), fibSphere(n2, 1.9, 1.7, rand), fibSphere(n3, 2.9, 2.9, rand)];
  // Assign nodes in a shuffled order so the morph looks like a swarm reorganising.
  const ids = Array.from({ length: n }, (_, i) => i);
  for (let i = n - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [ids[i], ids[j]] = [ids[j], ids[i]];
  }
  const shellIds: number[][] = [[ids[0]]];
  let cursor = 1;
  shells.forEach((pts) => {
    const s: number[] = [];
    pts.forEach(() => s.push(ids[cursor++]));
    shellIds.push(s);
  });
  pos.set([0, 0, 0], ids[0] * 3);
  order[ids[0]] = 0;
  shells.forEach((pts, si) => {
    pts.forEach((p, k) => {
      const id = shellIds[si + 1][k];
      pos.set(p, id * 3);
      order[id] = (si + 1) / 3;
    });
  });
  const edges: number[] = [];
  const out: number[][] = Array.from({ length: n }, () => []);
  for (let si = 1; si < shellIds.length; si++) {
    for (const child of shellIds[si]) {
      let best = shellIds[si - 1][0];
      let bestD = Infinity;
      for (const parent of shellIds[si - 1]) {
        const dx = pos[child * 3] - pos[parent * 3];
        const dy = pos[child * 3 + 1] - pos[parent * 3 + 1];
        const dz = pos[child * 3 + 2] - pos[parent * 3 + 2];
        const d = dx * dx + dy * dy + dz * dz;
        if (d < bestD) {
          bestD = d;
          best = parent;
        }
      }
      edges.push(best, child);
      out[best].push(child);
    }
  }
  return { pos, edges, out, sources: [ids[0]], order };
}

const vert = /* glsl */ `
  attribute float aSize;
  attribute vec3 aColor;
  uniform float uPixelRatio;
  varying vec3 vColor;
  void main() {
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    gl_Position = projectionMatrix * mv;
    gl_PointSize = aSize * uPixelRatio * (24.0 / -mv.z);
    vColor = aColor;
  }
`;
const frag = /* glsl */ `
  varying vec3 vColor;
  void main() {
    // shade each point as a small lit sphere (key light from top-left) instead of a glow sprite
    vec2 p = gl_PointCoord * 2.0 - 1.0;
    float r2 = dot(p, p);
    if (r2 > 1.0) discard;
    vec3 n = vec3(p.x, -p.y, sqrt(1.0 - r2));
    float diff = max(dot(n, normalize(vec3(-0.55, 0.6, 0.6))), 0.0);
    float spec = pow(max(dot(reflect(-normalize(vec3(-0.55, 0.6, 0.6)), n), vec3(0.0, 0.0, 1.0)), 0.0), 24.0);
    float edge = 1.0 - smoothstep(0.82, 1.0, r2);
    gl_FragColor = vec4(vColor * (0.28 + 0.8 * diff) + spec * 0.18, edge);
  }
`;

export default function NeuralScene() {
  const hostRef = useRef<HTMLDivElement>(null);
  const modeRef = useRef<number>(0);
  const { mode } = useMode();

  useEffect(() => {
    modeRef.current = mode === 'trainer' ? 1 : 0;
  }, [mode]);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const coarse = window.matchMedia('(pointer: coarse)').matches;
    const small = window.innerWidth < 768;
    const N = small ? 96 : 168;
    const rand = mulberry32(17);
    const A = layeredLayout(N, rand);
    const B = treeLayout(N, rand);

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
    } catch {
      return; // no WebGL: the hero stays text-only
    }
    const dpr = Math.min(window.devicePixelRatio || 1, 1.75);
    renderer.setPixelRatio(dpr);
    renderer.setClearColor(0x000000, 0);
    host.appendChild(renderer.domElement);
    renderer.domElement.setAttribute('aria-hidden', 'true');
    renderer.domElement.style.display = 'block';

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, 1, 0.1, 50);
    camera.position.set(0, 0, 10);
    const group = new THREE.Group();
    scene.add(group);

    // ---- nodes
    const nodePos = new Float32Array(N * 3);
    const nodeCol = new Float32Array(N * 3);
    const nodeSize = new Float32Array(N);
    const energy = new Float32Array(N);
    const phase = Float32Array.from({ length: N }, () => rand() * Math.PI * 2);
    const speed = Float32Array.from({ length: N }, () => 0.35 + rand() * 0.6);
    const mNode = new Float32Array(N).fill(modeRef.current);
    const nodeGeo = new THREE.BufferGeometry();
    nodeGeo.setAttribute('position', new THREE.BufferAttribute(nodePos, 3));
    nodeGeo.setAttribute('aColor', new THREE.BufferAttribute(nodeCol, 3));
    nodeGeo.setAttribute('aSize', new THREE.BufferAttribute(nodeSize, 1));
    const pointMat = new THREE.ShaderMaterial({
      vertexShader: vert,
      fragmentShader: frag,
      uniforms: { uPixelRatio: { value: dpr } },
      transparent: true,
    });
    const points = new THREE.Points(nodeGeo, pointMat);
    group.add(points);

    // ---- edges (layout A edges + layout B edges + cursor links), one draw call
    const EA = A.edges.length / 2;
    const EB = B.edges.length / 2;
    const K = 10;
    const S = EA + EB + K;
    const linePos = new Float32Array(S * 6);
    const lineCol = new Float32Array(S * 6);
    const lineGeo = new THREE.BufferGeometry();
    lineGeo.setAttribute('position', new THREE.BufferAttribute(linePos, 3));
    lineGeo.setAttribute('color', new THREE.BufferAttribute(lineCol, 3));
    const lineMat = new THREE.LineBasicMaterial({
      vertexColors: true,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    const lines = new THREE.LineSegments(lineGeo, lineMat);
    lines.renderOrder = -1; // threads first, beads on top
    group.add(lines);

    // ---- signals travelling along edges
    const M = reduced ? 0 : small ? 14 : 26;
    const sigPos = new Float32Array(Math.max(M, 1) * 3);
    const sigCol = new Float32Array(Math.max(M, 1) * 3);
    const sigSize = new Float32Array(Math.max(M, 1));
    const sigGeo = new THREE.BufferGeometry();
    sigGeo.setAttribute('position', new THREE.BufferAttribute(sigPos, 3));
    sigGeo.setAttribute('aColor', new THREE.BufferAttribute(sigCol, 3));
    sigGeo.setAttribute('aSize', new THREE.BufferAttribute(sigSize, 1));
    const sigPoints = new THREE.Points(sigGeo, pointMat);
    group.add(sigPoints);
    type Sig = { from: number; to: number; t: number; v: number };
    const signals: Sig[] = [];
    const activeLayout = () => (modeRef.current > 0.5 ? B : A);
    const spawn = (s?: Sig, at?: number) => {
      const L = activeLayout();
      const from = at ?? L.sources[Math.floor(rand() * L.sources.length)];
      const outs = L.out[from];
      const to = outs.length ? outs[Math.floor(rand() * outs.length)] : from;
      const sig = s ?? ({} as Sig);
      sig.from = from;
      sig.to = to;
      sig.t = s ? 0 : rand();
      sig.v = 0.9 + rand() * 0.9;
      return sig;
    };
    for (let i = 0; i < M; i++) signals.push(spawn());

    // ---- interaction
    const mouse = { x: 0, y: 0, tx: 0, ty: 0, inside: false };
    const world = new THREE.Vector3(999, 999, 0);
    const raycaster = new THREE.Raycaster();
    const plane = new THREE.Plane(new THREE.Vector3(0, 0, 1), 0);
    const ndc = new THREE.Vector2();
    const inv = new THREE.Matrix4();
    const tmp = new THREE.Vector3();

    const toLocal = (clientX: number, clientY: number) => {
      const r = host.getBoundingClientRect();
      ndc.set(((clientX - r.left) / r.width) * 2 - 1, -((clientY - r.top) / r.height) * 2 + 1);
      raycaster.setFromCamera(ndc, camera);
      if (raycaster.ray.intersectPlane(plane, tmp)) {
        inv.copy(group.matrixWorld).invert();
        world.copy(tmp.applyMatrix4(inv));
      }
      return r;
    };
    const onMove = (e: PointerEvent) => {
      const r = toLocal(e.clientX, e.clientY);
      mouse.inside = e.clientY >= r.top && e.clientY <= r.bottom;
      mouse.tx = ((e.clientX - r.left) / r.width) * 2 - 1;
      mouse.ty = ((e.clientY - r.top) / r.height) * 2 - 1;
    };
    const onDown = (e: PointerEvent) => {
      const el = e.target as HTMLElement;
      if (el.closest('a,button,input,textarea,select,[role="dialog"]')) return;
      const r = toLocal(e.clientX, e.clientY);
      if (e.clientY < r.top || e.clientY > r.bottom) return;
      // burst: fire signals from the node nearest the click
      let best = 0;
      let bestD = Infinity;
      for (let i = 0; i < N; i++) {
        const dx = nodePos[i * 3] - world.x;
        const dy = nodePos[i * 3 + 1] - world.y;
        const d = dx * dx + dy * dy;
        if (d < bestD) {
          bestD = d;
          best = i;
        }
      }
      energy[best] = 2.5;
      for (let k = 0; k < Math.min(6, signals.length); k++) spawn(signals[Math.floor(rand() * signals.length)], best);
    };
    if (!coarse) window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('pointerdown', onDown, { passive: true });

    // ---- sizing / placement
    const resize = () => {
      const w = host.clientWidth;
      const h = host.clientHeight;
      if (!w || !h) return;
      renderer.setSize(w, h, false);
      renderer.domElement.style.width = w + 'px';
      renderer.domElement.style.height = h + 'px';
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      const wide = w >= 1024;
      group.position.x = wide ? 2.3 : 0;
      group.position.y = wide ? 0 : -0.4;
      const s = wide ? 0.92 : Math.min(1, w / 560) * 0.85;
      group.scale.setScalar(s);
    };
    const ro = new ResizeObserver(resize);
    ro.observe(host);
    resize();

    // ---- pause when off-screen / tab hidden
    let visible = true;
    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting), { threshold: 0 });
    io.observe(host);

    let morph = modeRef.current; // 0 = layered, 1 = tree
    let raf = 0;
    let last = performance.now();
    let elapsed = 0;
    const accent = new THREE.Color();
    const c = new THREE.Color();
    const baseSize = small ? 6.5 : 5.5;

    const frame = (now: number) => {
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      if (!reduced) elapsed += dt;

      // morph progress toward target mode
      const target = modeRef.current;
      if (reduced) morph = target;
      else morph += Math.sign(target - morph) * Math.min(Math.abs(target - morph), dt / 1.7);
      accent.copy(ACCENT.developer).lerp(ACCENT.trainer, morph);

      mouse.x += (mouse.tx - mouse.x) * 0.05;
      mouse.y += (mouse.ty - mouse.y) * 0.05;
      group.rotation.y = mouse.x * 0.28 + (reduced ? 0 : Math.sin(elapsed * 0.12) * 0.12);
      group.rotation.x = mouse.y * 0.16;
      group.updateMatrixWorld();

      const hoverR = 1.35;
      for (let i = 0; i < N; i++) {
        // staggered, eased per-node morph
        const d = A.order[i] * 0.35;
        let m = Math.min(1, Math.max(0, (morph - d) / 0.65));
        m = m * m * (3 - 2 * m);
        mNode[i] = m;
        const i3 = i * 3;
        const amp = reduced ? 0 : 0.07;
        let x = A.pos[i3] * (1 - m) + B.pos[i3] * m + Math.sin(elapsed * speed[i] + phase[i]) * amp;
        let y = A.pos[i3 + 1] * (1 - m) + B.pos[i3 + 1] * m + Math.cos(elapsed * speed[i] * 1.3 + phase[i]) * amp;
        const z = A.pos[i3 + 2] * (1 - m) + B.pos[i3 + 2] * m + Math.sin(elapsed * speed[i] * 0.7 + phase[i]) * amp;
        // cursor: gentle repel + glow
        const dx = x - world.x;
        const dy = y - world.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (mouse.inside && dist < hoverR) {
          const f = (1 - dist / hoverR) * 0.28;
          x += (dx / (dist || 1)) * f;
          y += (dy / (dist || 1)) * f;
          energy[i] = Math.max(energy[i], (1 - dist / hoverR) * 0.9);
        }
        nodePos[i3] = x;
        nodePos[i3 + 1] = y;
        nodePos[i3 + 2] = z;
        energy[i] *= reduced ? 0 : 0.94;
        const isRoot = m > 0.5 && i === B.sources[0];
        c.copy(CERAMIC).lerp(accent, isRoot ? 1 : Math.min(1, energy[i]));
        nodeCol[i3] = c.r;
        nodeCol[i3 + 1] = c.g;
        nodeCol[i3 + 2] = c.b;
        nodeSize[i] = baseSize * (1 + Math.min(energy[i], 1.5) * 0.3) * (isRoot ? 2 : 1);
      }

      // edges
      let s = 0;
      const writeEdge = (a: number, b: number, alpha: number) => {
        const o = s * 6;
        linePos[o] = nodePos[a * 3];
        linePos[o + 1] = nodePos[a * 3 + 1];
        linePos[o + 2] = nodePos[a * 3 + 2];
        linePos[o + 3] = nodePos[b * 3];
        linePos[o + 4] = nodePos[b * 3 + 1];
        linePos[o + 5] = nodePos[b * 3 + 2];
        for (let k = 0; k < 2; k++) {
          const n = k === 0 ? a : b;
          const e = 0.3 * (1 + Math.min(energy[n], 1) * 0.8);
          lineCol[o + k * 3] = nodeCol[n * 3] * alpha * e;
          lineCol[o + k * 3 + 1] = nodeCol[n * 3 + 1] * alpha * e;
          lineCol[o + k * 3 + 2] = nodeCol[n * 3 + 2] * alpha * e;
        }
        s++;
      };
      for (let e = 0; e < EA; e++) {
        const a = A.edges[e * 2];
        const b = A.edges[e * 2 + 1];
        writeEdge(a, b, 0.32 * (1 - Math.max(mNode[a], mNode[b])));
      }
      for (let e = 0; e < EB; e++) {
        const a = B.edges[e * 2];
        const b = B.edges[e * 2 + 1];
        writeEdge(a, b, 0.42 * Math.min(mNode[a], mNode[b]));
      }
      // cursor links to nearest nodes
      let linked = 0;
      if (mouse.inside && !coarse) {
        for (let i = 0; i < N && linked < K; i++) {
          const dx = nodePos[i * 3] - world.x;
          const dy = nodePos[i * 3 + 1] - world.y;
          if (dx * dx + dy * dy < hoverR * hoverR * 0.55) {
            const o = s * 6;
            linePos.set([world.x, world.y, 0, nodePos[i * 3], nodePos[i * 3 + 1], nodePos[i * 3 + 2]], o);
            lineCol.set([0.35, 0.34, 0.32, nodeCol[i * 3] * 0.3, nodeCol[i * 3 + 1] * 0.3, nodeCol[i * 3 + 2] * 0.3], o);
            s++;
            linked++;
          }
        }
      }
      for (; linked < K; linked++) {
        lineCol.fill(0, s * 6, s * 6 + 6);
        s++;
      }
      lineGeo.attributes.position.needsUpdate = true;
      lineGeo.attributes.color.needsUpdate = true;

      // signals
      for (let i = 0; i < signals.length; i++) {
        const sg = signals[i];
        sg.t += dt * sg.v;
        if (sg.t >= 1) {
          energy[sg.to] = Math.max(energy[sg.to], 1.1);
          const L = activeLayout();
          const outs = L.out[sg.to];
          if (outs.length && sg.to !== sg.from) {
            sg.from = sg.to;
            sg.to = outs[Math.floor(rand() * outs.length)];
            sg.t = 0;
          } else spawn(sg);
        }
        const a = sg.from * 3;
        const b = sg.to * 3;
        sigPos[i * 3] = nodePos[a] + (nodePos[b] - nodePos[a]) * sg.t;
        sigPos[i * 3 + 1] = nodePos[a + 1] + (nodePos[b + 1] - nodePos[a + 1]) * sg.t;
        sigPos[i * 3 + 2] = nodePos[a + 2] + (nodePos[b + 2] - nodePos[a + 2]) * sg.t;
        sigCol[i * 3] = accent.r;
        sigCol[i * 3 + 1] = accent.g;
        sigCol[i * 3 + 2] = accent.b;
        sigSize[i] = baseSize * 0.8;
      }
      sigGeo.attributes.position.needsUpdate = true;
      sigGeo.attributes.aColor.needsUpdate = true;
      sigGeo.attributes.aSize.needsUpdate = true;
      nodeGeo.attributes.position.needsUpdate = true;
      nodeGeo.attributes.aColor.needsUpdate = true;
      nodeGeo.attributes.aSize.needsUpdate = true;

      renderer.render(scene, camera);
    };

    let lastTarget = modeRef.current;
    const loop = (now: number) => {
      raf = requestAnimationFrame(loop);
      if (!visible || document.hidden) {
        last = now;
        return;
      }
      if (reduced) {
        // static: redraw only when the mode changes
        if (lastTarget === modeRef.current && now > 1000) return;
        lastTarget = modeRef.current;
      }
      // re-seed signals onto the new layout when the mode flips
      if (modeRef.current !== lastTarget) {
        lastTarget = modeRef.current;
        signals.forEach((sg) => spawn(sg));
      }
      frame(now);
    };
    frame(performance.now());
    raf = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerdown', onDown);
      nodeGeo.dispose();
      lineGeo.dispose();
      sigGeo.dispose();
      pointMat.dispose();
      lineMat.dispose();
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, []);

  return <div ref={hostRef} className="absolute inset-0" />;
}
