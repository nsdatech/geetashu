import {
  ACESFilmicToneMapping,
  BackSide,
  BoxGeometry,
  BufferGeometry,
  CanvasTexture,
  CatmullRomCurve3,
  CircleGeometry,
  Color,
  CylinderGeometry,
  DirectionalLight,
  DoubleSide,
  Float32BufferAttribute,
  Group,
  Mesh,
  MeshBasicMaterial,
  MeshPhysicalMaterial,
  MeshStandardMaterial,
  PCFShadowMap,
  PerspectiveCamera,
  PlaneGeometry,
  PMREMGenerator,
  RepeatWrapping,
  RingGeometry,
  Scene,
  ShadowMaterial,
  TorusGeometry,
  TubeGeometry,
  Vector3,
  WebGLRenderer,
  type Material,
} from "three";

// Loaded on demand by ChairStage, so three.js never enters the first load.
// The model follows the catalogue photo of GHD-1912 (p009-01.jpg). It is an
// illustration of the chair, not a dimensioned drawing.

type Surface = (u: number, v: number) => Vector3;
type Part = { group: Group; away: Vector3; tilt: number; delay: number };

const clamp01 = (n: number) => Math.min(1, Math.max(0, n));
const easeOut = (n: number) => 1 - Math.pow(1 - clamp01(n), 4);

/** Token colours, so the scene follows the palette in globals.css. */
function token(name: string) {
  const value = getComputedStyle(document.documentElement)
    .getPropertyValue(`--color-${name}`)
    .trim();
  return new Color(value);
}

/** An upholstered pad: a surface given thickness, with soft rounded edges. */
function padGeometry(
  surface: Surface,
  thickness: number,
  size: [number, number],
  edge: number,
) {
  const n = 56;
  const positions: number[] = [];
  const uvs: number[] = [];
  const index: number[] = [];
  const e = 0.004;
  const round = (s: number, half: number) => {
    const d = clamp01(((1 - Math.abs(s)) * half) / edge);
    return Math.sqrt(1 - (1 - d) * (1 - d));
  };

  for (const side of [1, -1]) {
    const start = positions.length / 3;
    for (let j = 0; j <= n; j++) {
      for (let i = 0; i <= n; i++) {
        // Sine spacing puts more vertices where the edges curve.
        const u = Math.sin((i / n - 0.5) * Math.PI);
        const v = Math.sin((j / n - 0.5) * Math.PI);
        const du = surface(u + e, v).sub(surface(u - e, v));
        const dv = surface(u, v + e).sub(surface(u, v - e));
        const normal = du.cross(dv).normalize();
        const h = (thickness / 2) * round(u, size[0]) * round(v, size[1]);
        const p = surface(u, v).addScaledVector(normal, side * h);
        positions.push(p.x, p.y, p.z);
        uvs.push(u * size[0] * 6, v * size[1] * 6);
      }
    }
    for (let j = 0; j < n; j++) {
      for (let i = 0; i < n; i++) {
        const a = start + j * (n + 1) + i;
        const b = a + n + 1;
        if (side > 0) index.push(a, a + 1, b, b, a + 1, b + 1);
        else index.push(a, b, a + 1, b, b + 1, a + 1);
      }
    }
  }

  const geometry = new BufferGeometry();
  geometry.setAttribute("position", new Float32BufferAttribute(positions, 3));
  geometry.setAttribute("uv", new Float32BufferAttribute(uvs, 2));
  geometry.setIndex(index);
  geometry.computeVertexNormals();
  return geometry;
}

/** The welt cord sewn around the edge of a pad. */
function pipingGeometry(surface: Surface, radius: number) {
  const points: Vector3[] = [];
  const n = 26;
  for (let i = 0; i < n; i++) points.push(surface(-1 + (2 * i) / n, -1));
  for (let i = 0; i < n; i++) points.push(surface(1, -1 + (2 * i) / n));
  for (let i = 0; i < n; i++) points.push(surface(1 - (2 * i) / n, 1));
  for (let i = 0; i < n; i++) points.push(surface(-1, 1 - (2 * i) / n));
  return new TubeGeometry(
    new CatmullRomCurve3(points, true, "centripetal"),
    320,
    radius,
    8,
    true,
  );
}

/** Pulls the corners of the [-1, 1] square in, so pads have round corners. */
function rounded(surface: Surface, cu: number, cv: number): Surface {
  return (u, v) =>
    surface(
      u * (1 - cu * Math.pow(Math.abs(v), 9)),
      v * (1 - cv * Math.pow(Math.abs(u), 9)),
    );
}

// Half cross-section of the shell: flat seat, rising arm, flared top.
const shellSection = new CatmullRomCurve3(
  [
    [-0.12, 0.004],
    [0, 0],
    [0.12, 0.004],
    [0.215, 0.026],
    [0.272, 0.09],
    [0.296, 0.17],
    [0.328, 0.232],
    [0.385, 0.258],
    [0.43, 0.254],
  ].map(([x, y]) => new Vector3(x, y, 0)),
  false,
  "centripetal",
);

const shell = rounded(
  (u, v) => {
    const p = shellSection.getPoint(0.125 + Math.min(1, Math.abs(u)) * 0.875);
    const front = (v + 1) / 2;
    const arm = clamp01(p.y / 0.25);
    // Arms start further back and stop short of the seat's front edge.
    const z = -0.27 + front * (0.56 - 0.13 * arm) + 0.03 * arm;
    const waterfall = -0.035 * Math.pow(front, 5) * (1 - arm);
    const y = p.y * (1.08 - 0.16 * front) + 0.02 * front + waterfall;
    return new Vector3(Math.sign(u) * p.x, 0.5 + y, z);
  },
  0.05,
  0.1,
);

const back = rounded(
  (u, v) => {
    const t = (v + 1) / 2;
    const half = 0.186 + 0.096 * Math.pow(Math.abs(1 - t), 2.1);
    const z = -0.235 - 0.15 * t + 0.03 * Math.sin(Math.PI * t) + 0.045 * u * u;
    return new Vector3(u * half, 0.5 + 0.64 * t, z);
  },
  0.05,
  0.03,
);

const headrest = rounded(
  (u, v) => {
    const t = (v + 1) / 2;
    const half = 0.226 + 0.012 * t;
    return new Vector3(
      u * half,
      1.155 + 0.2 * t - 0.012 * u * u,
      -0.352 - 0.045 * t + 0.02 * Math.sin(Math.PI * t) + 0.055 * u * u,
    );
  },
  0.12,
  0.2,
);

function canvas(size: number, draw: (c: CanvasRenderingContext2D) => void) {
  const element = document.createElement("canvas");
  element.width = element.height = size;
  const context = element.getContext("2d");
  if (context) draw(context);
  return new CanvasTexture(element);
}

/** Fine leather grain for the bump map. */
function grain() {
  const texture = canvas(256, (c) => {
    c.fillStyle = "gray";
    c.fillRect(0, 0, 256, 256);
    for (let i = 0; i < 5200; i++) {
      c.globalAlpha = 0.05 + Math.random() * 0.12;
      c.fillStyle = i % 2 ? "white" : "black";
      c.beginPath();
      c.arc(
        Math.random() * 256,
        Math.random() * 256,
        0.6 + Math.random() * 1.6,
        0,
        Math.PI * 2,
      );
      c.fill();
    }
  });
  texture.wrapS = texture.wrapT = RepeatWrapping;
  texture.repeat.set(2, 2);
  return texture;
}

/** Studio softboxes, only seen as reflections in the chrome and leather. */
function studio(paper: Color, warm: Color, dark: Color) {
  const scene = new Scene();
  scene.add(
    new Mesh(
      new BoxGeometry(12, 12, 12),
      new MeshBasicMaterial({
        color: paper.clone().lerp(dark, 0.72),
        side: BackSide,
      }),
    ),
  );
  const box = (
    w: number,
    h: number,
    at: [number, number, number],
    c: Color,
  ) => {
    const mesh = new Mesh(
      new PlaneGeometry(w, h),
      new MeshBasicMaterial({ color: c, side: DoubleSide }),
    );
    mesh.position.set(...at);
    mesh.lookAt(0, 0, 0);
    scene.add(mesh);
  };
  box(5, 3, [0, 5.5, 1], paper.clone().multiplyScalar(5));
  box(1.6, 6, [-5.5, 1, 1.5], paper.clone().multiplyScalar(4));
  box(1.2, 6, [5.5, 1, -2], warm.clone().multiplyScalar(6));
  box(3, 1.2, [1.5, 1.5, 5.5], paper.clone().multiplyScalar(2.5));
  return scene;
}

function buildChair() {
  const cognac = token("cog-500");
  const paper = token("paper");
  const dark = token("esp-950");

  const leather = new MeshPhysicalMaterial({
    color: cognac,
    roughness: 0.5,
    clearcoat: 0.18,
    clearcoatRoughness: 0.45,
    bumpMap: grain(),
    bumpScale: 0.35,
    side: DoubleSide,
  });
  const cord = new MeshStandardMaterial({
    color: cognac.clone().multiplyScalar(0.62),
    roughness: 0.55,
  });
  const chrome = new MeshStandardMaterial({
    color: paper,
    metalness: 1,
    roughness: 0.24,
  });
  const plastic = new MeshStandardMaterial({
    color: dark.clone().multiplyScalar(0.7),
    roughness: 0.42,
  });

  const add = (parent: Group, geometry: BufferGeometry, material: Material) => {
    const mesh = new Mesh(geometry, material);
    mesh.castShadow = mesh.receiveShadow = true;
    parent.add(mesh);
    return mesh;
  };

  const chair = new Group();
  const swivel = new Group();
  const base = new Group();
  chair.add(swivel, base);

  const seatPart = new Group();
  add(seatPart, padGeometry(shell, 0.062, [0.45, 0.28], 0.03), leather);
  add(seatPart, pipingGeometry(shell, 0.0075), cord);

  const backPart = new Group();
  add(backPart, padGeometry(back, 0.075, [0.22, 0.32], 0.036), leather);
  add(backPart, pipingGeometry(back, 0.007), cord);

  const headPart = new Group();
  add(headPart, padGeometry(headrest, 0.1, [0.23, 0.1], 0.05), leather);
  add(headPart, pipingGeometry(headrest, 0.0065), cord);
  // Short bracket in the gap between the back and the headrest.
  add(headPart, new BoxGeometry(0.12, 0.07, 0.025), plastic).position.set(
    0,
    1.148,
    -0.37,
  );

  const mechanism = new Group();
  add(mechanism, new BoxGeometry(0.17, 0.05, 0.25), plastic).position.set(
    0,
    0.43,
    -0.02,
  );
  for (const side of [-1, 1]) {
    const rod = add(
      mechanism,
      new CylinderGeometry(0.008, 0.008, 0.17, 12),
      plastic,
    );
    rod.rotation.z = Math.PI / 2;
    rod.position.set(side * 0.15, 0.44, 0.03);
    const paddle = add(mechanism, new BoxGeometry(0.06, 0.014, 0.036), plastic);
    paddle.position.set(side * 0.25, 0.436, 0.03);
    paddle.rotation.z = side * -0.25;
  }

  swivel.add(seatPart, backPart, headPart, mechanism);

  const column = new Group();
  add(column, new CylinderGeometry(0.016, 0.016, 0.16, 24), chrome).position.y =
    0.36;
  add(column, new CylinderGeometry(0.028, 0.03, 0.17, 32), plastic).position.y =
    0.25;

  const star = new Group();
  add(star, new CylinderGeometry(0.04, 0.046, 0.075, 40), chrome).position.y =
    0.155;
  for (let i = 0; i < 5; i++) {
    const leg = new Group();
    leg.rotation.y = (i / 5) * Math.PI * 2 + 0.3;

    // A box tapered towards the caster and sloping down to it.
    const geometry = new BoxGeometry(0.32, 0.04, 0.052, 12, 1, 1);
    const position = geometry.getAttribute("position");
    for (let k = 0; k < position.count; k++) {
      const t = position.getX(k) / 0.32 + 0.5;
      position.setY(k, position.getY(k) * (1 - 0.45 * t) - 0.055 * t);
      position.setZ(k, position.getZ(k) * (1 - 0.4 * t));
    }
    geometry.computeVertexNormals();
    add(leg, geometry, chrome).position.set(0.19, 0.165, 0);

    const caster = new Group();
    caster.position.set(0.335, 0, 0);
    caster.rotation.y = 0.7 + i * 1.3;
    add(
      caster,
      new CylinderGeometry(0.009, 0.009, 0.05, 12),
      chrome,
    ).position.y = 0.082;
    add(caster, new BoxGeometry(0.03, 0.022, 0.018), plastic).position.y =
      0.055;
    for (const side of [-1, 1]) {
      const wheel = add(
        caster,
        new CylinderGeometry(0.033, 0.033, 0.018, 32),
        plastic,
      );
      wheel.rotation.x = Math.PI / 2;
      wheel.position.set(0, 0.033, side * 0.016);
      add(caster, new TorusGeometry(0.018, 0.0028, 8, 32), chrome).position.set(
        0,
        0.033,
        side * 0.0255,
      );
    }
    leg.add(caster);
    star.add(leg);
  }
  base.add(column, star);

  const parts: Part[] = [
    { group: star, away: new Vector3(0, -0.04, 0), tilt: 0, delay: 0 },
    { group: column, away: new Vector3(0, 0.05, 0), tilt: 0, delay: 0.1 },
    { group: mechanism, away: new Vector3(0, 0.12, 0), tilt: 0, delay: 0.2 },
    { group: seatPart, away: new Vector3(0, 0.22, 0.1), tilt: 0.1, delay: 0.3 },
    {
      group: backPart,
      away: new Vector3(0, 0.3, -0.2),
      tilt: -0.12,
      delay: 0.42,
    },
    {
      group: headPart,
      away: new Vector3(0, 0.46, -0.1),
      tilt: 0.2,
      delay: 0.55,
    },
  ];
  return { chair, swivel, base, parts };
}

export type ChairControls = {
  setPlaying: (playing: boolean) => void;
  dispose: () => void;
};

const INTRO_SECONDS = 2.6;
const IDLE_SPEED = 0.5;
/** Three-quarter view, the same angle as the catalogue photo. */
const REST_ANGLE = 0.55;

export function mountChair(
  element: HTMLCanvasElement,
  onLost: () => void,
): ChairControls {
  const renderer = new WebGLRenderer({
    canvas: element,
    alpha: true,
    antialias: true,
  });
  renderer.toneMapping = ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = PCFShadowMap;

  const paper = token("paper");
  const cognac = token("cog-500");
  const scene = new Scene();
  const pmrem = new PMREMGenerator(renderer);
  const room = studio(paper, token("cog-300"), token("esp-950"));
  const environment = pmrem.fromScene(room, 0.03);
  pmrem.dispose();
  scene.environment = environment.texture;
  scene.environmentIntensity = 0.75;

  const { chair, swivel, base, parts } = buildChair();
  scene.add(chair);

  const key = new DirectionalLight(paper, 2.4);
  key.position.set(-1.6, 2.8, 2.2);
  key.castShadow = true;
  key.shadow.mapSize.set(1024, 1024);
  key.shadow.camera.left = key.shadow.camera.bottom = -1.1;
  key.shadow.camera.right = key.shadow.camera.top = 1.1;
  key.shadow.normalBias = 0.02;
  key.shadow.radius = 5;
  key.target.position.set(0, 0.6, 0);
  const rim = new DirectionalLight(token("cog-300"), 3);
  rim.position.set(2, 1.6, -2.4);
  scene.add(key, key.target, rim);

  const pool = canvas(256, (c) => {
    const g = c.createRadialGradient(128, 128, 0, 128, 128, 128);
    g.addColorStop(0, "white");
    g.addColorStop(1, "black");
    c.fillStyle = g;
    c.fillRect(0, 0, 256, 256);
  });
  const glow = new Mesh(
    new CircleGeometry(0.72, 64),
    new MeshBasicMaterial({
      color: cognac,
      alphaMap: pool,
      transparent: true,
      opacity: 0.42,
      depthWrite: false,
    }),
  );
  const shadow = new Mesh(
    new CircleGeometry(0.72, 64),
    new ShadowMaterial({ opacity: 0.38 }),
  );
  shadow.receiveShadow = true;
  const ring = new Mesh(
    new RingGeometry(0.47, 0.474, 128),
    new MeshBasicMaterial({ color: cognac, transparent: true, opacity: 0.7 }),
  );
  [glow, shadow, ring].forEach((mesh, i) => {
    mesh.rotation.x = -Math.PI / 2;
    mesh.position.y = 0.001 * i - 0.002;
    scene.add(mesh);
  });

  const camera = new PerspectiveCamera(26, 1, 0.1, 20);
  const finePointer = window.matchMedia("(pointer: fine)").matches;

  let playing = true;
  let visible = true;
  let frame = 0;
  let last = 0;
  let intro = 0;
  let angle = 0;
  let velocity = 0;
  let dragging: number | null = null;
  let dragX = 0;
  let apart = 0;
  let distance = 4;
  const look = { x: 0, y: 0, toX: 0, toY: 0 };

  function resize() {
    const { clientWidth: w, clientHeight: h } = element;
    if (!w || !h) return;
    renderer.setPixelRatio(
      Math.min(window.devicePixelRatio, finePointer ? 2 : 1.75),
    );
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    // Keep the chair clear of the header above and the pause button below.
    const [top, bottom] = h >= 640 ? [112, 128] : [66, 84];
    const fit = Math.max((1.5 * h) / (h - top - bottom), 1.12 / camera.aspect);
    distance = fit / (2 * Math.tan((camera.fov * Math.PI) / 360));
    camera.setViewOffset(w, h, 0, (bottom - top) / 2, w, h);
    request();
  }

  /** 0 at the top of the page, 1 when the stage has scrolled away. */
  function scrolled() {
    const box = element.getBoundingClientRect();
    return clamp01((-box.top / box.height - 0.08) * 1.35);
  }

  function render(now: number) {
    frame = 0;
    const dt = Math.min(0.05, last ? (now - last) / 1000 : 0);
    last = now;

    if (playing) {
      intro += dt;
      apart += (scrolled() - apart) * Math.min(1, dt * 7);
    }
    if (dragging === null) {
      // Face the visitor once assembled, then turn, lingering on the front.
      const turning = playing && intro > INTRO_SECONDS;
      const target = turning ? IDLE_SPEED * (1 - 0.45 * Math.cos(angle)) : 0;
      velocity += (target - velocity) * Math.min(1, dt * 1.6);
      angle += velocity * dt;
    }

    // The intro unwinds two turns while the parts come together.
    const t = easeOut(intro / INTRO_SECONDS);
    swivel.rotation.y = REST_ANGLE + angle - (1 - t) * Math.PI * 4;
    base.rotation.y = -angle * 0.12 + (1 - t) * Math.PI;

    for (const { group, away, tilt, delay } of parts) {
      const arrive = 1 - easeOut((intro - delay) / (INTRO_SECONDS - 0.7));
      const k = arrive * 1.8 + apart * 0.85;
      group.position.copy(away).multiplyScalar(k);
      group.rotation.x = tilt * k;
    }

    look.x += (look.toX - look.x) * Math.min(1, dt * 4);
    look.y += (look.toY - look.y) * Math.min(1, dt * 4);
    camera.position.set(
      look.x * 0.35,
      1.12 + look.y * 0.18,
      distance * (1 + apart * 0.22),
    );
    camera.lookAt(0, 0.65 + apart * 0.16, 0);

    renderer.render(scene, camera);
    if (playing || dragging !== null || Math.abs(velocity) > 0.004) request();
  }

  function request() {
    if (!frame && visible && !document.hidden) {
      frame = requestAnimationFrame(render);
    }
  }

  function wake() {
    last = 0;
    request();
  }

  const stop = new AbortController();
  const { signal } = stop;
  element.addEventListener(
    "pointerdown",
    (event) => {
      if (event.button !== 0) return;
      dragging = event.pointerId;
      dragX = event.clientX;
      velocity = 0;
      element.setPointerCapture(event.pointerId);
      wake();
    },
    { signal },
  );
  element.addEventListener(
    "pointermove",
    (event) => {
      if (event.pointerId !== dragging) return;
      const delta = (event.clientX - dragX) * 0.009;
      dragX = event.clientX;
      angle += delta;
      velocity = Math.max(-14, Math.min(14, velocity * 0.6 + delta * 24));
    },
    { signal },
  );
  for (const type of ["pointerup", "pointercancel"] as const) {
    element.addEventListener(
      type,
      (event) => {
        if (event.pointerId === dragging) dragging = null;
      },
      { signal },
    );
  }
  if (finePointer) {
    window.addEventListener(
      "pointermove",
      (event) => {
        look.toX = (event.clientX / window.innerWidth) * 2 - 1;
        look.toY = (event.clientY / window.innerHeight) * 2 - 1;
      },
      { signal, passive: true },
    );
  }
  document.addEventListener("visibilitychange", wake, { signal });
  element.addEventListener("webglcontextlost", onLost, { signal });

  const sizes = new ResizeObserver(resize);
  sizes.observe(element);
  const views = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    if (visible) wake();
  });
  views.observe(element);

  return {
    setPlaying(next) {
      playing = next;
      wake();
    },
    dispose() {
      stop.abort();
      sizes.disconnect();
      views.disconnect();
      cancelAnimationFrame(frame);
      visible = false;
      for (const root of [scene, room]) {
        root.traverse((object) => {
          if (!(object instanceof Mesh)) return;
          object.geometry.dispose();
          for (const value of Object.values(object.material)) {
            if (value instanceof CanvasTexture) value.dispose();
          }
          object.material.dispose();
        });
      }
      environment.dispose();
      renderer.dispose();
    },
  };
}
