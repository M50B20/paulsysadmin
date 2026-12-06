// Visuel du hero : un cluster de nœuds en 3D qui tourne lentement,
// avec des paquets qui circulent sur les liens. Canvas 2D, sans dépendance.

type P3 = { x: number; y: number; z: number; core: boolean };
type Packet = { a: number; b: number; t: number; speed: number };

const ACCENT = [255, 91, 46];
const FG = [243, 242, 238];

export function createCluster(canvas: HTMLCanvasElement, opts: { animate: boolean }) {
  const ctx = canvas.getContext('2d');
  if (!ctx) return { setProgress() {}, destroy() {} };

  const isSmall = window.matchMedia('(max-width: 900px)').matches;
  const N = isSmall ? 70 : 120;
  const pts: P3[] = [];

  // Couche externe : répartition de Fibonacci sur une sphère
  const golden = Math.PI * (3 - Math.sqrt(5));
  for (let i = 0; i < N; i++) {
    const y = 1 - (i / (N - 1)) * 2;
    const rad = Math.sqrt(1 - y * y);
    const th = golden * i;
    const jitter = 0.92 + Math.random() * 0.16;
    pts.push({ x: Math.cos(th) * rad * jitter, y: y * jitter, z: Math.sin(th) * rad * jitter, core: false });
  }
  // Cœur : 7 nœuds (clin d'œil au cluster du lycée)
  for (let i = 0; i < 7; i++) {
    const a = (i / 7) * Math.PI * 2;
    pts.push({ x: Math.cos(a) * 0.32, y: (i % 2 ? 0.06 : -0.06), z: Math.sin(a) * 0.32, core: true });
  }

  // Liens : chaque nœud vers ses plus proches voisins
  const edges: [number, number][] = [];
  const seen = new Set<string>();
  const k = 3;
  for (let i = 0; i < pts.length; i++) {
    const d = pts
      .map((p, j) => ({ j, d: (p.x - pts[i].x) ** 2 + (p.y - pts[i].y) ** 2 + (p.z - pts[i].z) ** 2 }))
      .filter((o) => o.j !== i)
      .sort((a, b) => a.d - b.d)
      .slice(0, pts[i].core ? 2 : k);
    for (const { j } of d) {
      const key = i < j ? `${i}-${j}` : `${j}-${i}`;
      if (!seen.has(key)) {
        seen.add(key);
        edges.push([i, j]);
      }
    }
  }
  // Rayons du cœur vers la couche externe
  for (let c = N; c < pts.length; c++) {
    for (let s = 0; s < 3; s++) {
      const j = Math.floor(Math.random() * N);
      edges.push([c, j]);
    }
  }

  const packets: Packet[] = [];
  const spawn = () => {
    const e = edges[Math.floor(Math.random() * edges.length)];
    const flip = Math.random() > 0.5;
    packets.push({ a: flip ? e[0] : e[1], b: flip ? e[1] : e[0], t: 0, speed: 0.006 + Math.random() * 0.01 });
  };
  for (let i = 0; i < (isSmall ? 10 : 18); i++) {
    spawn();
    packets[i].t = Math.random();
  }

  let w = 0;
  let h = 0;
  let dpr = 1;
  let rotY = 0;
  let rotX = -0.35;
  let mx = 0;
  let my = 0;
  let tmx = 0;
  let tmy = 0;
  let progress = 0;
  let raf = 0;
  let running = false;
  let visible = true;

  const proj = new Float32Array(pts.length * 3);
  const BUCKETS = 6;
  const fgPaths: number[][] = Array.from({ length: BUCKETS }, () => []);
  const acPaths: number[][] = Array.from({ length: BUCKETS }, () => []);

  // Halo des paquets pré-rendu une fois (évite un dégradé par paquet et par image)
  const glow = document.createElement('canvas');
  glow.width = glow.height = 48;
  {
    const g = glow.getContext('2d')!;
    const grad = g.createRadialGradient(24, 24, 0, 24, 24, 24);
    grad.addColorStop(0, `rgba(${ACCENT[0]},${ACCENT[1]},${ACCENT[2]},1)`);
    grad.addColorStop(1, `rgba(${ACCENT[0]},${ACCENT[1]},${ACCENT[2]},0)`);
    g.fillStyle = grad;
    g.beginPath();
    g.arc(24, 24, 24, 0, Math.PI * 2);
    g.fill();
    g.fillStyle = 'rgba(255,240,230,1)';
    g.beginPath();
    g.arc(24, 24, 3.2, 0, Math.PI * 2);
    g.fill();
  }

  function resize() {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    w = canvas.clientWidth;
    h = canvas.clientHeight;
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    ctx!.setTransform(dpr, 0, 0, dpr, 0, 0);
    if (!running) draw();
  }

  function onMove(e: PointerEvent) {
    tmx = (e.clientX / window.innerWidth - 0.5) * 2;
    tmy = (e.clientY / window.innerHeight - 0.5) * 2;
  }

  function draw() {
    const c = ctx!;
    c.clearRect(0, 0, w, h);

    mx += (tmx - mx) * 0.04;
    my += (tmy - my) * 0.04;

    const ry = rotY + mx * 0.35;
    const rx = rotX + my * 0.18;
    const cy = Math.cos(ry);
    const sy = Math.sin(ry);
    const cx = Math.cos(rx);
    const sx = Math.sin(rx);

    const centerX = isSmall ? w * 0.5 : w * 0.66;
    const centerY = isSmall ? h * 0.36 : h * 0.42;
    const base = Math.min(w, h) * (isSmall ? 0.42 : 0.4);
    const scale = base * (1 + progress * 0.9);
    const camZ = 2.6;
    const fade = 1 - progress * 0.85;

    for (let i = 0; i < pts.length; i++) {
      const p = pts[i];
      // rotation Y puis X
      let x = p.x * cy - p.z * sy;
      let z = p.x * sy + p.z * cy;
      let y = p.y * cx - z * sx;
      z = p.y * sx + z * cx;
      const persp = camZ / (camZ - z);
      proj[i * 3] = centerX + x * scale * persp;
      proj[i * 3 + 1] = centerY + y * scale * persp;
      proj[i * 3 + 2] = z;
    }

    // liens : regroupés par tranche d'opacité pour limiter les appels de dessin
    c.lineWidth = 1;
    for (let b = 0; b < BUCKETS; b++) { fgPaths[b].length = 0; acPaths[b].length = 0; }
    for (let e = 0; e < edges.length; e++) {
      const a = edges[e][0];
      const b = edges[e][1];
      const depth = ((proj[a * 3 + 2] + proj[b * 3 + 2]) / 2 + 1) / 2;
      const bucket = Math.min(BUCKETS - 1, Math.max(0, Math.floor(depth * BUCKETS)));
      (pts[a].core || pts[b].core ? acPaths : fgPaths)[bucket].push(e);
    }
    for (let b = 0; b < BUCKETS; b++) {
      const depth = (b + 0.5) / BUCKETS;
      const alpha = (0.04 + depth * 0.16) * fade;
      for (const [list, col, mul] of [[fgPaths[b], FG, 1], [acPaths[b], ACCENT, 1.17]] as const) {
        if (!list.length) continue;
        c.strokeStyle = `rgba(${col[0]},${col[1]},${col[2]},${alpha * mul})`;
        c.beginPath();
        for (const e of list) {
          const [i, j] = edges[e];
          c.moveTo(proj[i * 3], proj[i * 3 + 1]);
          c.lineTo(proj[j * 3], proj[j * 3 + 1]);
        }
        c.stroke();
      }
    }

    // nœuds
    for (let i = 0; i < pts.length; i++) {
      const z = proj[i * 3 + 2];
      const depth = (z + 1) / 2;
      const p = pts[i];
      const r = p.core ? 2.6 + depth * 1.6 : 0.8 + depth * 1.6;
      const alpha = (p.core ? 0.95 : 0.25 + depth * 0.65) * fade;
      c.fillStyle = p.core
        ? `rgba(${ACCENT[0]},${ACCENT[1]},${ACCENT[2]},${alpha})`
        : `rgba(${FG[0]},${FG[1]},${FG[2]},${alpha})`;
      c.beginPath();
      c.arc(proj[i * 3], proj[i * 3 + 1], r, 0, Math.PI * 2);
      c.fill();
    }

    // paquets
    for (let i = packets.length - 1; i >= 0; i--) {
      const pk = packets[i];
      const ax = proj[pk.a * 3];
      const ay = proj[pk.a * 3 + 1];
      const bx = proj[pk.b * 3];
      const by = proj[pk.b * 3 + 1];
      const x = ax + (bx - ax) * pk.t;
      const y = ay + (by - ay) * pk.t;
      const z = proj[pk.a * 3 + 2] + (proj[pk.b * 3 + 2] - proj[pk.a * 3 + 2]) * pk.t;
      const depth = (z + 1) / 2;
      c.globalAlpha = (0.35 + depth * 0.65) * fade;
      c.drawImage(glow, x - 12, y - 12, 24, 24);
      c.globalAlpha = 1;
      if (running) {
        pk.t += pk.speed;
        if (pk.t >= 1) {
          packets.splice(i, 1);
          spawn();
        }
      }
    }
  }

  const frameMs = isSmall ? 1000 / 30 : 0;
  let lastFrame = 0;
  function loop(now: number) {
    raf = requestAnimationFrame(loop);
    if (frameMs && now - lastFrame < frameMs) return;
    const step = frameMs ? 2 : 1;
    lastFrame = now;
    rotY += 0.0016 * step;
    draw();
  }

  function start() {
    if (running || !opts.animate || !visible || document.hidden) return;
    running = true;
    raf = requestAnimationFrame(loop);
  }
  function stop() {
    running = false;
    cancelAnimationFrame(raf);
  }

  const io = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    visible ? start() : stop();
  });
  io.observe(canvas);

  const onVis = () => (document.hidden ? stop() : start());
  document.addEventListener('visibilitychange', onVis);
  window.addEventListener('resize', resize);
  if (opts.animate) window.addEventListener('pointermove', onMove, { passive: true });

  resize();
  // Démarrage différé : on laisse la page se peindre d'abord
  const kick = () => start();
  if ('requestIdleCallback' in window) (window as any).requestIdleCallback(kick, { timeout: 1200 });
  else setTimeout(kick, 600);

  return {
    setProgress(p: number) {
      progress = Math.max(0, Math.min(1, p));
      if (!running) draw();
    },
    destroy() {
      stop();
      io.disconnect();
      document.removeEventListener('visibilitychange', onVis);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onMove);
    },
  };
}
