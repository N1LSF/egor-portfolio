import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
import {
  CODE_PROJECTS,
  PROFILE,
  UI_COPY,
  type CodeProject,
  type Locale,
} from '../../data/portfolio';

interface Props {
  locale: Locale;
  onToggleLocale: () => void;
  onSelectProject: (project: CodeProject) => void;
}

const clamp = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const mix = (a: number, b: number, t: number) => a + (b - a) * t;
const out = (t: number) => 1 - (1 - t) ** 3;
const span = (p: number, a: number, b: number) => clamp((p - a) / (b - a));

export const VanteRibbonHero: React.FC<Props> = ({
  locale,
  onToggleLocale,
  onSelectProject,
}) => {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const stageRef = useRef<HTMLElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const l1Ref = useRef<HTMLDivElement | null>(null);
  const l2Ref = useRef<HTMLDivElement | null>(null);
  const capRef = useRef<HTMLDivElement | null>(null);
  const glowRef = useRef<HTMLDivElement | null>(null);
  const nameRef = useRef<HTMLDivElement | null>(null);

  const onSelectRef = useRef(onSelectProject);
  onSelectRef.current = onSelectProject;

  useEffect(() => {
    const trackEl = trackRef.current;
    const stageEl = stageRef.current;
    const canvasEl = canvasRef.current;
    if (!trackEl || !stageEl || !canvasEl) return;

    let disposed = false;

    // 8 cards on the flying 3D ribbon (all real projects); first 5 land in a balanced 3 + 2 grid!
    const ribbonProjects: CodeProject[] = [
      CODE_PROJECTS[0], // SONARIS EQ
      CODE_PROJECTS[1], // SWAAAG
      CODE_PROJECTS[2], // Delta Prime
      CODE_PROJECTS[3], // Opera
      CODE_PROJECTS[4], // MORVAX
      CODE_PROJECTS[0],
      CODE_PROJECTS[1],
      CODE_PROJECTS[3],
    ];
    const LANDED_COUNT = CODE_PROJECTS.length; // 5 unique projects

    const renderer = new THREE.WebGLRenderer({
      canvas: canvasEl,
      antialias: true,
      alpha: true,
    });
    renderer.setClearColor(0, 0);
    renderer.outputColorSpace = THREE.LinearSRGBColorSpace;

    const scene = new THREE.Scene();
    const FOV = 35;
    const camera = new THREE.PerspectiveCamera(FOV, 1, 0.1, 100);

    const SAMPLES = 1200;
    const pathP: THREE.Vector3[] = [];
    const pathT: THREE.Vector3[] = [];
    let PATH_L = 1;
    const PH0 = -1.5;
    const PH1 = Math.PI * 2 + 1.35;

    function buildPath() {
      const pts: THREE.Vector3[] = [];
      for (let i = 0; i <= 160; i += 1) {
        const t = i / 160;
        const ph = mix(PH0, PH1, t);
        const cs = Math.cos(ph);
        const u = 2 * t - 1;
        const depth = cs > 0 ? 7.6 + 16.4 * cs ** 0.9 : 7.6 + 2.2 * cs;
        const edge = 0.84 + 0.5 * span(0.14 - t, 0, 0.14) + 0.8 * span(t, 0.84, 1);
        pts.push(
          new THREE.Vector3(
            edge * Math.sin(ph) * depth * 0.561,
            0.5 * Math.sign(u) * Math.abs(u) ** 1.4 * depth * 0.63,
            -depth
          )
        );
      }
      const curve = new THREE.CatmullRomCurve3(pts, false, 'centripetal');
      curve.arcLengthDivisions = 1500;
      PATH_L = curve.getLength();
      pathP.length = 0;
      pathT.length = 0;
      for (let i = 0; i <= SAMPLES; i += 1) {
        const u = i / SAMPLES;
        pathP.push(curve.getPointAt(u));
        pathT.push(curve.getTangentAt(u));
      }
    }

    const at = (s: number, op: THREE.Vector3, ot: THREE.Vector3) => {
      const f = clamp(s / PATH_L) * SAMPLES;
      const i = Math.min(SAMPLES - 1, Math.floor(f));
      const k = f - i;
      op.lerpVectors(pathP[i], pathP[i + 1], k);
      ot.lerpVectors(pathT[i], pathT[i + 1], k).normalize();
    };

    const CARD_W = 2.1;
    const CARD_H = 1.32;
    const GAP = 0.04;
    const STEP = CARD_W + GAP;
    const NX = 28;
    const NY = 3;

    const vs = `
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `;
    const fs = `
      uniform sampler2D map;
      uniform vec2 cover;
      uniform float aspect, ready, radius;
      varying vec2 vUv;
      void main() {
        vec2 q = (abs(vUv - 0.5) - 0.5) * vec2(aspect, 1.0) + radius;
        float d = length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - radius;
        float px = fwidth(d);
        float a = 1.0 - smoothstep(-px, px, d);
        if (a < 0.01) discard;
        vec2 uv = vUv;
        if (!gl_FrontFacing) uv.x = 1.0 - uv.x;
        vec3 c = mix(vec3(0.08), texture2D(map, (uv - 0.5) * cover + 0.5).rgb, ready);
        float edge = smoothstep(-0.014 - px, -0.014, d);
        gl_FragColor = vec4(mix(c, vec3(0.96, 0.945, 0.918), edge * 0.16), a);
      }
    `;

    interface CardObj {
      i: number;
      project: CodeProject;
      tex: THREE.Texture;
      geo: THREE.PlaneGeometry;
      mat: THREE.ShaderMaterial;
      mesh: THREE.Mesh;
      rect: {
        x: number;
        y: number;
        w: number;
        h: number;
        vw: number;
        vh: number;
        c: number;
        r: number;
      } | null;
    }

    const cards: CardObj[] = ribbonProjects.map((proj, i) => {
      const geo = new THREE.PlaneGeometry(1, 1, NX, NY);
      const mat = new THREE.ShaderMaterial({
        vertexShader: vs,
        fragmentShader: fs,
        transparent: true,
        side: THREE.DoubleSide,
        uniforms: {
          map: { value: null },
          cover: { value: new THREE.Vector2(1, 1) },
          aspect: { value: CARD_W / CARD_H },
          ready: { value: 0 },
          radius: { value: 0.022 },
        },
      });

      const offCanvas = document.createElement('canvas');
      offCanvas.width = 1260;
      offCanvas.height = 792;
      const octx = offCanvas.getContext('2d')!;
      octx.fillStyle = '#121318';
      octx.fillRect(0, 0, 1260, 792);

      const tex = new THREE.CanvasTexture(offCanvas);
      tex.colorSpace = THREE.NoColorSpace;
      tex.minFilter = THREE.LinearFilter;
      tex.magFilter = THREE.LinearFilter;
      tex.generateMipmaps = false;
      mat.uniforms.map.value = tex;

      const img = new Image();
      img.crossOrigin = 'anonymous';
      img.onload = () => {
        if (disposed) return;
        octx.fillStyle = '#111216';
        octx.fillRect(0, 0, 1260, 792);
        const ia = img.naturalWidth / Math.max(img.naturalHeight, 1);
        let dw = 1260;
        let dh = dw / ia;
        if (dh < 792) {
          dh = 792;
          dw = dh * ia;
        }
        octx.drawImage(img, (1260 - dw) / 2, 0, dw, dh);
        tex.needsUpdate = true;
        mat.uniforms.ready.value = 1;
      };
      img.src = proj.screenshot;

      const mesh = new THREE.Mesh(geo, mat);
      mesh.frustumCulled = false;
      scene.add(mesh);

      return {
        i,
        project: proj,
        tex,
        geo,
        mat,
        mesh,
        rect: null,
      };
    });

    const GZ = 8;
    const TEX_ASP = CARD_W / CARD_H;
    let W = 1;
    let H = 1;
    let asp = 1;
    let cols = 3;
    let rows = 2;
    let tanH = 0.3153;

    function resize() {
      if (!stageEl) return;
      W = stageEl.clientWidth || window.innerWidth;
      H = stageEl.clientHeight || window.innerHeight;
      asp = W / Math.max(H, 1);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      renderer.setSize(W, H, false);
      camera.aspect = asp;
      const rawFov =
        asp < 16 / 9 ? (Math.atan(0.561 / asp) * 360) / Math.PI : FOV;
      // Keep portrait mobile FOV tighter so the 3D ribbon stays bold and readable
      camera.fov = asp < 0.9 ? Math.min(rawFov, 64) : rawFov;
      camera.updateProjectionMatrix();
      tanH = Math.tan((camera.fov * Math.PI) / 360);
      cols = asp < 0.9 ? 2 : 3;
      rows = asp < 0.9 ? 3 : 2;
    }

    buildPath();
    resize();
    window.addEventListener('resize', resize);

    // Balanced centered 3+2 (desktop) or 2+2+1 (mobile) layout for 5 real projects
    function grid(i: number) {
      const vh = 2 * GZ * tanH;
      const vw = vh * asp;
      const gw = vw * (cols === 3 ? 0.76 : 0.96);
      const gap = gw * 0.022;
      const cw = (gw - gap * (cols - 1)) / cols;
      const ch = cw / TEX_ASP;
      const gh = ch * rows + gap * 1.55 * (rows - 1);
      const r = Math.floor(i / cols);
      const c = i % cols;
      const itemsInRow = Math.min(cols, LANDED_COUNT - r * cols);
      const rowW = itemsInRow * cw + Math.max(0, itemsInRow - 1) * gap;
      return {
        x: -rowW / 2 + cw / 2 + c * (cw + gap),
        y: gh / 2 - ch / 2 - r * (ch + gap * 1.55),
        w: cw,
        h: ch,
        vw,
        vh,
        c,
        r,
      };
    }

    let target = 0;
    let p = 0;
    const readScroll = () => {
      if (!trackEl || !stageEl) return;
      const rect = trackEl.getBoundingClientRect();
      const stageH = stageEl.clientHeight || window.innerHeight;
      const scrollable = Math.max(trackEl.offsetHeight - stageH, 1);
      target = clamp(-rect.top / scrollable);
    };
    window.addEventListener('scroll', readScroll, { passive: true });
    readScroll();

    const op = new THREE.Vector3();
    const ot = new THREE.Vector3();
    const up = new THREE.Vector3();
    const Y = new THREE.Vector3(0, 1, 0);
    const vp = new THREE.Vector3();

    function poseRibbon(c: CardObj, head: number) {
      c.mat.uniforms.aspect.value = TEX_ASP;
      c.mat.uniforms.cover.value.set(1, 1);
      const pos = c.geo.attributes.position;
      const centre = head - c.i * STEP;
      for (let iy = 0; iy <= NY; iy += 1) {
        for (let ix = 0; ix <= NX; ix += 1) {
          const k = iy * (NX + 1) + ix;
          const lu = ix / NX - 0.5;
          const lv = 0.5 - iy / NY;
          at(centre + lu * CARD_W, op, ot);
          up.copy(Y).addScaledVector(ot, -Y.dot(ot)).normalize();
          vp.copy(op).addScaledVector(up, lv * CARD_H);
          pos.setXYZ(k, vp.x, vp.y, vp.z);
        }
      }
      pos.needsUpdate = true;
    }

    function poseGrid(c: CardObj, q: number) {
      const gRect = grid(c.i);
      c.mat.uniforms.aspect.value = TEX_ASP;
      c.mat.uniforms.cover.value.set(1, 1);
      const pos = c.geo.attributes.position;
      const dx = (gRect.c - (cols - 1) / 2) * 1.2;
      const dy = gRect.r < rows / 2 ? 1 : -1;
      const ox = dx * gRect.vw * 0.62 * (1 - q);
      const oy = dy * gRect.vh * (gRect.c === 1 ? 0.95 : 0.34) * (1 - q);
      const tilt = (1 - q) * 0.22 * (gRect.c - 1 || 0.5) * dy;
      const cs = Math.cos(tilt);
      const sn = Math.sin(tilt);
      for (let iy = 0; iy <= NY; iy += 1) {
        for (let ix = 0; ix <= NX; ix += 1) {
          const k = iy * (NX + 1) + ix;
          const x = (ix / NX - 0.5) * gRect.w;
          const y = (0.5 - iy / NY) * gRect.h;
          pos.setXYZ(
            k,
            gRect.x + ox + x * cs - y * sn,
            gRect.y + oy + x * sn + y * cs,
            -GZ - (1 - q) * 0.6 * Math.sin((ix / NX) * Math.PI)
          );
        }
      }
      pos.needsUpdate = true;
      c.rect = gRect;
    }

    const RIB_A = 0.05;
    const RIB_B = 0.72;
    const START_HEAD = 0;
    const END_HEAD = PATH_L + cards.length * STEP;

    function renderFrame() {
      const pp = p;
      const run = mix(0, asp < 0.9 ? 115 : 78, span(pp, 0, 0.56));

      if (l1Ref.current) {
        l1Ref.current.style.transform = `translate3d(${run}vw, 0, 0)`;
      }
      if (l2Ref.current) {
        l2Ref.current.style.transform = `translate3d(${-run}vw, 0, 0)`;
      }
      if (capRef.current) {
        const capA = 1 - span(pp, 0.05, 0.2);
        capRef.current.style.opacity = String(capA);
        capRef.current.style.transform = 'translate(-50%, -50%)';
      }

      const intro = 1 - span(pp, 0, 0.1);
      if (glowRef.current) glowRef.current.style.opacity = String(intro);

      const pr = span(pp, RIB_A, RIB_B);
      const head = mix(START_HEAD, END_HEAD, pr);
      const end = PATH_L - CARD_W;

      for (const c of cards) {
        const s = head - c.i * STEP;
        if (s < end) {
          c.mesh.visible = s > CARD_W;
          c.rect = null;
          if (c.mesh.visible) poseRibbon(c, head);
        } else if (c.i < LANDED_COUNT) {
          const st = mix(
            RIB_A,
            RIB_B,
            (end + c.i * STEP - START_HEAD) / (END_HEAD - START_HEAD)
          );
          const q = out(span(pp, st, st + 0.16));
          c.mesh.visible = q > 0.001;
          if (c.mesh.visible) poseGrid(c, q);
        } else {
          c.mesh.visible = false;
          c.rect = null;
        }
      }

      renderer.render(scene, camera);
    }

    let hoveredCard: CardObj | null = null;

    const hitTest = (clientX: number, clientY: number): { hit: CardObj | null; lx: number; ly: number } => {
      if (!stageEl) return { hit: null, lx: 0, ly: 0 };
      const bounds = stageEl.getBoundingClientRect();
      const lx = clientX - bounds.left;
      const ly = clientY - bounds.top;

      let hit: CardObj | null = null;
      if (p > 0.74) {
        const nx = lx / W - 0.5;
        const ny = 0.5 - ly / H;
        for (const c of cards) {
          const gRect = c.rect;
          if (!gRect) continue;
          const x = nx * gRect.vw;
          const y = ny * gRect.vh;
          if (Math.abs(x - gRect.x) < gRect.w / 2 && Math.abs(y - gRect.y) < gRect.h / 2) {
            hit = c;
          }
        }
      }
      return { hit, lx, ly };
    };

    const handlePointerMove = (e: PointerEvent) => {
      if (!stageEl || !nameRef.current) return;
      if (e.pointerType !== 'mouse') return;
      const { hit, lx, ly } = hitTest(e.clientX, e.clientY);
      hoveredCard = hit;
      stageEl.style.cursor = hit ? 'pointer' : 'default';
      nameRef.current.style.opacity = hit ? '1' : '0';
      if (hit) {
        nameRef.current.textContent = hit.project.title;
        nameRef.current.style.transform = `translate3d(${lx + 16}px, ${ly + 16}px, 0)`;
      }
    };

    const handlePointerLeave = () => {
      hoveredCard = null;
      if (stageEl) stageEl.style.cursor = 'default';
      if (nameRef.current) nameRef.current.style.opacity = '0';
    };

    const handleClick = (e: MouseEvent) => {
      const targetEl = e.target as HTMLElement | null;
      if (targetEl?.closest('header, footer, a, button')) return;
      const hit = hoveredCard ?? hitTest(e.clientX, e.clientY).hit;
      if (hit) {
        onSelectRef.current(hit.project);
      }
    };

    stageEl.addEventListener('pointermove', handlePointerMove);
    stageEl.addEventListener('pointerleave', handlePointerLeave);
    stageEl.addEventListener('click', handleClick);

    let rafId = 0;
    function loop() {
      p += (target - p) * 0.09;
      if (Math.abs(target - p) < 0.00005) p = target;
      if (p <= 0.74 && nameRef.current) {
        nameRef.current.style.opacity = '0';
      }
      renderFrame();
      rafId = requestAnimationFrame(loop);
    }
    renderFrame();
    rafId = requestAnimationFrame(loop);

    return () => {
      disposed = true;
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('scroll', readScroll);
      stageEl.removeEventListener('pointermove', handlePointerMove);
      stageEl.removeEventListener('pointerleave', handlePointerLeave);
      stageEl.removeEventListener('click', handleClick);
      cards.forEach((c) => {
        c.geo.dispose();
        c.mat.dispose();
        c.tex.dispose();
      });
      renderer.dispose();
    };
  }, []);

  return (
    <div ref={trackRef} className="vante-track">
      <section ref={stageRef} className="vante-stage" aria-label={PROFILE.name[locale]}>
        <div ref={glowRef} className="vante-glow" />

        <h1 aria-label={PROFILE.name[locale]}>
          <div ref={l1Ref} className="vante-hl vante-l1" aria-hidden="true">
            <span>{PROFILE.firstName[locale]}</span>
          </div>
          <div ref={l2Ref} className="vante-hl vante-l2" aria-hidden="true">
            <span>{PROFILE.lastName[locale]}</span>
          </div>
        </h1>

        <div ref={capRef} className="vante-cap">
          {locale === 'ru'
            ? 'ФРОНТЕНД-ПРОДУКТЫ, ИНТЕРФЕЙСЫ, БАННЕРЫ И ПРОМО-ГРАФИКА'
            : 'FRONTEND PRODUCTS, INTERFACES, BANNERS & PROMO GRAPHICS'}
        </div>

        <canvas ref={canvasRef} className="vante-gl" />

        <header className="vante-top">
          <a href="#top" className="vante-logo">
            {PROFILE.name[locale]}
          </a>

          <nav className="vante-acts" aria-label="Navigation">
            <a href="#about" className="vante-nav-link">
              {UI_COPY.nav.about[locale]}
            </a>
            <a href="#projects" className="vante-nav-link">
              {UI_COPY.nav.projects[locale]}
            </a>
            <a href="#capabilities" className="vante-nav-link">
              {UI_COPY.nav.capabilities[locale]}
            </a>
            <a href="#contact" className="vante-nav-link">
              {UI_COPY.nav.contact[locale]}
            </a>

            <button
              type="button"
              onClick={onToggleLocale}
              className="vante-pill-btn"
            >
              {locale === 'ru' ? 'EN' : 'RU'}
            </button>

            <a
              href={PROFILE.telegramUrl}
              target="_blank"
              rel="noreferrer"
              className="vante-pill-btn"
            >
              <span>{PROFILE.handle}</span>
            </a>
          </nav>
        </header>

        <footer className="vante-bot">
          <span>{PROFILE.roleShort[locale]}</span>
          <a href={PROFILE.githubUrl} target="_blank" rel="noreferrer">
            github.com/{PROFILE.githubHandle}
          </a>
        </footer>

        <div ref={nameRef} className="vante-cursor-pill" />
      </section>
    </div>
  );
};
