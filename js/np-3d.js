/* ===== 3D industries scene. Load as <script type="module"> ===== */
import * as THREE from "https://cdn.jsdelivr.net/npm/three@0.170.0/build/three.module.js";

const pano = document.querySelector(".pano");
if (pano) init();

function init() {
  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  } catch {
    return; // no WebGL: the original SVG row stays
  }

  const NAMES = ["Industrial", "Commercial", "Residential", "Bridges", "Roads", "Railway", "Irrigation"];
  const GAP = 40; // far enough apart that only one model is in view
  const HOLD = 2; // seconds each slide stays
  const SPEED = 2; // how fast the models move
  const N = NAMES.length;
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- page elements ---------- */
  const wrap = document.createElement("div");
  wrap.className = "i3d";
  wrap.innerHTML =
    '<div class="i3d-stage" aria-hidden="true"></div>' +
    '<div class="i3d-tabs" role="group" aria-label="Industries worked in">' +
    NAMES.map((n, i) => `<button type="button" data-i="${i}" aria-pressed="false">${n}</button>`).join("") +
    "</div>";
  pano.before(wrap);
  pano.hidden = true;

  const stage = wrap.querySelector(".i3d-stage");
  const buttons = [...wrap.querySelectorAll(".i3d-tabs button")];
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  stage.append(renderer.domElement);

  /* ---------- scene and light ---------- */
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(28, 1, 1, 200);
  scene.add(new THREE.HemisphereLight(0xffffff, 0x5c7fd0, 2.1));
  const sun = new THREE.DirectionalLight(0xffffff, 1.6);
  sun.position.set(-14, 30, 22);
  sun.castShadow = true;
  sun.shadow.mapSize.set(2048, 1024);
  Object.assign(sun.shadow.camera, { left: -12, right: 12, top: 14, bottom: -10, far: 90 });
  scene.add(sun);

  /* ---------- small builders ---------- */
  const C = {
    white: 0xffffff, pale: 0xc3d9ff, sky: 0xbcd9ff, mid: 0x5c9bff,
    blue: 0x0b54ee, deep: 0x06309a, ink: 0x0a1f4d, yel: 0xffd400,
  };
  const cache = {};
  const mat = (c) => (cache[c] ||= new THREE.MeshLambertMaterial({ color: c }));
  const unit = new THREE.BoxGeometry(1, 1, 1);

  function add(parent, geo, c, x, y, z) {
    const m = new THREE.Mesh(geo, typeof c === "number" ? mat(c) : c);
    m.position.set(x, y, z);
    m.castShadow = m.receiveShadow = true;
    parent.add(m);
    return m;
  }
  // box whose base sits at height y
  function box(parent, w, h, d, c, x = 0, y = 0, z = 0) {
    const m = add(parent, unit, c, x, y + h / 2, z);
    m.scale.set(w, h, d);
    return m;
  }
  const cyl = (p, rt, rb, h, c, x, y, z, seg = 20) =>
    add(p, new THREE.CylinderGeometry(rt, rb, h, seg), c, x, y + h / 2, z);

  function beam(parent, a, b, r, c) {
    const dir = new THREE.Vector3().subVectors(b, a);
    const m = cyl(parent, r, r, dir.length(), c, 0, 0, 0, 6);
    m.position.copy(a).addScaledVector(dir, 0.5);
    m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.normalize());
    return m;
  }

  function car(parent, color) {
    const g = new THREE.Group();
    box(g, 1.1, 0.35, 0.6, color, 0, 0.15);
    box(g, 0.6, 0.3, 0.56, C.sky, -0.05, 0.5);
    for (const x of [-0.35, 0.35])
      for (const z of [-0.31, 0.31])
        cyl(g, 0.16, 0.16, 0.1, C.ink, x, 0.11, z, 12).rotation.x = Math.PI / 2;
    parent.add(g);
    return g;
  }

  // windows that switch on and off; each has its own material
  const lamps = [];
  function windows(parent, cols, rows, x0, y0, z, dx, dy, w, h) {
    for (let r = 0; r < rows; r++)
      for (let c = 0; c < cols; c++) {
        const m = new THREE.MeshLambertMaterial({ color: C.sky, emissive: C.yel, emissiveIntensity: 0 });
        box(parent, w, h, 0.08, m, x0 + c * dx, y0 + r * dy, z);
        lamps.push({ m, phase: Math.random() * 40 });
      }
  }

  /* ---------- the five scenes ---------- */
  const moves = []; // functions run every frame with the time in seconds

  function industrial(g) {
    box(g, 6, 2.2, 3.4, C.white, -0.8, 0, 0);
    const shape = new THREE.Shape();
    shape.moveTo(0, 0);
    shape.lineTo(2, 0);
    shape.lineTo(2, 1.1);
    const roof = new THREE.ExtrudeGeometry(shape, { depth: 3.4, bevelEnabled: false });
    for (let i = 0; i < 3; i++) add(g, roof, C.pale, -3.8 + i * 2, 2.2, -1.7);
    windows(g, 4, 1, -3, 1, 1.72, 1.1, 0, 0.7, 0.6);
    box(g, 0.9, 1.4, 0.1, C.ink, 1.4, 0, 1.73);
    for (const [x, h] of [[2.9, 6], [3.9, 4.8]]) {
      cyl(g, 0.3, 0.4, h, C.white, x, 0, -0.8);
      cyl(g, 0.33, 0.33, 0.35, C.yel, x, h - 0.8, -0.8);
      const puff = new THREE.SphereGeometry(0.4, 12, 10);
      for (let i = 0; i < 4; i++) {
        const m = new THREE.MeshLambertMaterial({ color: C.white, transparent: true });
        const s = add(g, puff, m, x, h, -0.8);
        s.castShadow = false;
        moves.push((t) => {
          const k = (t * 0.25 + i / 4) % 1;
          s.position.set(x + k * 1.4, h + 0.2 + k * 2.4, -0.8);
          s.scale.setScalar(0.5 + k * 1.2);
          m.opacity = 0.85 * (1 - k);
        });
      }
    }
    cyl(g, 0.8, 0.8, 1.8, C.mid, 3.2, 0, 1.4);
  }

  function commercial(g) {
    box(g, 6.4, 1.2, 3.6, C.white);
    box(g, 6.6, 0.2, 3.8, C.yel, 0, 1.2);
    box(g, 3, 6.2, 2.4, C.blue, -0.9, 1.4);
    windows(g, 4, 8, -1.95, 1.7, 0.34 + 0.9, 0.7, 0.72, 0.5, 0.5);
    box(g, 3.3, 0.25, 2.7, C.white, -0.9, 7.6);
    box(g, 0.9, 0.9, 0.1, C.ink, 0, 0, 1.82);
    // tower crane
    box(g, 0.28, 8.8, 0.28, C.yel, 2.3, 1.4, -0.6);
    const jib = new THREE.Group();
    jib.position.set(2.3, 10.2, -0.6);
    g.add(jib);
    box(jib, 5.6, 0.22, 0.22, C.yel, -1.8, 0);
    box(jib, 0.8, 0.5, 0.5, C.ink, 1.1, -0.3);
    const cable = box(jib, 0.05, 1, 0.05, C.ink, -3.6, 0);
    const load = box(jib, 0.9, 0.5, 0.6, C.white, -3.6, 0);
    moves.push((t) => {
      jib.rotation.y = Math.sin(t * 0.35) * 0.55;
      const len = 1.7 + Math.sin(t * 0.8) * 0.7;
      cable.scale.y = len;
      cable.position.y = -len / 2;
      load.position.y = -len - 0.25;
    });
  }

  function residential(g) {
    for (const [x, h, z] of [[-1.8, 6.4, -0.3], [1.8, 7.8, -0.7]]) {
      box(g, 2.8, h, 2.4, C.white, x, 0, z);
      box(g, 3, 0.25, 2.6, C.pale, x, h, z);
      box(g, 0.9, 0.6, 0.9, C.mid, x, h + 0.25, z);
      const floors = Math.floor(h - 1);
      windows(g, 2, floors, x - 0.6, 1.2, z + 1.22, 1.2, 0.95, 0.75, 0.55);
      for (let r = 0; r < floors; r++) box(g, 2.6, 0.1, 0.4, C.yel, x, 1.05 + r * 0.95, z + 1.4);
      box(g, 0.7, 0.9, 0.1, C.ink, x, 0, z + 1.22);
    }
    for (const [x, z] of [[-3.7, 1.8], [0, 2], [3.7, 1.4]]) {
      cyl(g, 0.09, 0.12, 0.6, C.ink, x, 0, z, 8);
      const tree = add(g, new THREE.IcosahedronGeometry(0.55, 0), 0x35b37e, x, 1.05, z);
      moves.push((t) => (tree.rotation.z = Math.sin(t * 1.6 + x) * 0.08));
    }
  }

  function bridges(g) {
    const water = new THREE.PlaneGeometry(8.4, 6, 28, 16);
    water.rotateX(-Math.PI / 2);
    const sea = add(g, water, C.mid, 0, 0.18, 0);
    sea.castShadow = false;
    const pos = water.attributes.position;
    moves.push((t) => {
      for (let i = 0; i < pos.count; i++)
        pos.setY(i, Math.sin(pos.getX(i) * 1.8 + t * 2) * 0.07 + Math.cos(pos.getZ(i) * 2.2 + t * 1.4) * 0.06);
      pos.needsUpdate = true;
      water.computeVertexNormals();
    });
    box(g, 9, 0.3, 1.8, C.white, 0, 2);
    box(g, 9, 0.14, 1.9, C.yel, 0, 1.86);
    const V = (x, y, z) => new THREE.Vector3(x, y, z);
    for (const z of [-0.95, 0.95]) {
      for (const x of [-2.2, 2.2]) box(g, 0.32, 6.4, 0.22, C.white, x, 0, z);
      const curve = new THREE.QuadraticBezierCurve3(V(-2.2, 6.3, z), V(0, -0.9, z), V(2.2, 6.3, z));
      add(g, new THREE.TubeGeometry(curve, 30, 0.06, 6), C.white, 0, 0, 0);
      for (let i = 1; i < 9; i++) {
        const p = curve.getPoint(i / 9);
        beam(g, p, V(p.x, 2.2, z), 0.025, C.white);
      }
      for (const s of [-1, 1]) beam(g, V(2.2 * s, 6.3, z), V(4.5 * s, 2.3, z), 0.06, C.white);
    }
    [C.yel, C.blue].forEach((color, i) => {
      const c = car(g, color);
      const dir = i ? -1 : 1;
      c.position.set(0, 2.3, i ? -0.4 : 0.4);
      moves.push((t) => (c.position.x = dir * (((t * 1.6 + i * 3) % 8) - 4)));
    });
  }

  function roads(g) {
    box(g, 9, 0.12, 3.4, C.ink, 0, 0, 0.3);
    for (const z of [-1.25, 1.85]) box(g, 9, 0.03, 0.1, C.yel, 0, 0.12, z);
    const dashes = Array.from({ length: 7 }, () => box(g, 0.7, 0.03, 0.12, C.white, 0, 0.12, 0.3));
    moves.push((t) => dashes.forEach((d, i) => (d.position.x = ((i * 1.25 - t * 1.5) % 8.75 + 8.75) % 8.75 - 4.4)));
    [[C.yel, 1, 1.1, 2.6, 0], [C.blue, -1, -0.5, 2, 3], [C.white, 1, 1.1, 2.6, 4.5]].forEach(
      ([color, dir, z, speed, offset]) => {
        const c = car(g, color);
        c.position.set(0, 0.12, z);
        moves.push((t) => (c.position.x = dir * (((t * speed + offset) % 8) - 4)));
      },
    );
    // overhead sign gantry
    for (const z of [-1.7, 2.3]) box(g, 0.18, 3.4, 0.18, C.white, 1.2, 0, z);
    box(g, 0.2, 0.2, 4.2, C.white, 1.2, 3.4, 0.3);
    box(g, 0.12, 1, 2.2, C.blue, 1.2, 2.5, 0.3);
    box(g, 0.14, 0.14, 1.4, C.yel, 1.2, 2.95, 0.3);
    for (const x of [-3.4, -1.2, 3.4]) {
      cyl(g, 0.06, 0.06, 2.4, C.white, x, 0, -2.3, 8);
      box(g, 0.45, 0.18, 0.3, C.yel, x, 2.4, -2.2);
    }
  }

  function railway(g) {
    box(g, 9, 0.16, 2.2, 0x8a93ad, 0, 0, 0.3);
    const sleepers = Array.from({ length: 18 }, () => box(g, 0.22, 0.1, 1.7, C.ink, 0, 0.16, 0.3));
    moves.push((t) => sleepers.forEach((s, i) => (s.position.x = ((i * 0.5 - t * 1.6) % 9 + 9) % 9 - 4.4)));
    for (const z of [-0.2, 0.8]) box(g, 9, 0.12, 0.1, C.white, 0, 0.26, z);

    const train = new THREE.Group();
    train.position.set(0, 0.38, 0.3);
    g.add(train);
    [[-2.6, C.white], [0, C.white], [2.6, C.yel]].forEach(([x, color]) => {
      box(train, 2.4, 1.2, 1.2, color, x, 0.3);
      box(train, 2.42, 0.22, 1.22, C.blue, x, 0.55);
      box(train, 2.2, 0.16, 1, C.pale, x, 1.5);
      for (const dx of [-0.65, 0, 0.65]) box(train, 0.45, 0.4, 1.24, C.ink, x + dx, 0.9);
      for (const dx of [-0.75, 0.75])
        for (const z of [-0.52, 0.52])
          cyl(train, 0.22, 0.22, 0.12, C.ink, x + dx, 0.02, z, 14).rotation.x = Math.PI / 2;
    });
    box(train, 0.5, 0.7, 1.1, C.yel, 4, 0.3);
    moves.push((t) => (train.position.y = 0.38 + Math.abs(Math.sin(t * 9)) * 0.03));

    // station platform and signal
    box(g, 4, 0.5, 1.2, C.white, -1.6, 0, -2);
    for (const x of [-3.2, 0]) box(g, 0.14, 2.2, 0.14, C.ink, x, 0.5, -2.2);
    box(g, 4.2, 0.18, 1.5, C.yel, -1.6, 2.7, -2);
    cyl(g, 0.09, 0.09, 2.8, C.ink, 3.2, 0, -1.7, 8);
    box(g, 0.5, 0.95, 0.4, C.ink, 3.2, 2.8, -1.7);
    const bulb = new THREE.SphereGeometry(0.15, 12, 10);
    const lights = [[0xff4d4d, 3.48], [0x35d07f, 3.06]].map(([color, y]) => {
      const m = new THREE.MeshLambertMaterial({ color, emissive: color });
      add(g, bulb, m, 3.2, y, -1.46);
      return m;
    });
    moves.push((t) => lights.forEach((m, i) => (m.emissiveIntensity = Math.floor(t / 2) % 2 === i ? 1 : 0.05)));
  }

  function irrigation(g) {
    // reservoir and dam with three gates
    box(g, 9, 1.35, 1.9, C.mid, 0, 0, -2.15);
    box(g, 9, 1.65, 0.7, C.white, 0, 0, -1);
    box(g, 9.1, 0.18, 0.9, C.yel, 0, 1.65, -1);
    for (const x of [-2.4, 0, 2.4]) {
      box(g, 1, 1, 0.1, C.ink, x, 0.1, -0.62);
      const gate = box(g, 0.9, 0.8, 0.14, C.blue, x, 0.2, -0.58);
      box(g, 0.1, 0.8, 0.1, C.ink, x, 1.8, -0.8);
      moves.push((t) => (gate.position.y = 0.85 + Math.sin(t * 0.8 + x) * 0.15));
      const drops = Array.from({ length: 8 }, () => box(g, 0.14, 0.14, 0.14, C.sky, x, 0, 0));
      moves.push((t) =>
        drops.forEach((d, i) => {
          const k = (t * 0.9 + i / 8) % 1;
          d.position.set(x + ((i % 3) - 1) * 0.22, 0.75 - k * k * 0.6, -0.5 + k * 0.6);
        }),
      );
    }
    // canal with flowing water, and crop fields on both sides
    box(g, 8.6, 0.1, 0.8, C.blue, 0, 0, 0.2);
    const flow = Array.from({ length: 9 }, () => box(g, 0.45, 0.02, 0.08, C.white, 0, 0.11, 0.2));
    moves.push((t) => flow.forEach((f, i) => (f.position.x = (i + t * 1.2) % 8 - 4)));
    for (const x of [-2.2, 2.2]) {
      box(g, 0.35, 0.08, 2.4, C.blue, x * 0.02, 0, 1.8);
      box(g, 3.8, 0.14, 2.3, 0x9a6b45, x, 0, 1.85);
      for (let r = 0; r < 4; r++)
        for (let c = 0; c < 8; c++) {
          const crop = add(g, new THREE.ConeGeometry(0.17, 0.55, 6), 0x35b37e, x - 1.6 + c * 0.46, 0.4, 1 + r * 0.56);
          moves.push((t) => (crop.rotation.z = Math.sin(t * 1.5 + c * 0.6 + r) * 0.18));
        }
    }
  }

  const towns = [industrial, commercial, residential, bridges, roads, railway, irrigation].map((make, i) => {
    const town = new THREE.Group();
    box(town, 9.4, 0.6, 6.4, C.deep, 0, -0.65);
    box(town, 9.4, 0.12, 6.4, C.pale, 0, -0.1);
    const body = new THREE.Group(); // rises from the ground on first view
    make(body);
    town.add(body);
    scene.add(town);
    return { town, body };
  });

  /* ---------- slideshow ---------- */
  // per slide: height the camera looks at, half height to fit
  const FIT = [[3.4, 5.9], [4.7, 6.9], [3.8, 5.9], [2.6, 4.9], [1.3, 4.4], [2, 4.6], [1.3, 4.7]];
  let index = 0; // slide being shown
  let target = 0; // keeps counting up or down so the loop never rewinds
  let pos = 0; // eased position, follows target
  let elapsed = 0;
  let time = 0;
  let shownAt = 0;
  let last = 0;
  let mouseX = 0;
  let mouseY = 0;
  let lookY = FIT[0][0];
  let dist = 60;
  let goalDist = 40;

  function fit() {
    const tan = Math.tan((camera.fov * Math.PI) / 360);
    goalDist = Math.max(5.4 / (tan * camera.aspect), FIT[index][1] / tan);
  }

  function go(step) {
    if (!step) return;
    target += step;
    index = ((target % N) + N) % N;
    elapsed = 0;
    shownAt = time;
    buttons.forEach((b, j) => {
      b.setAttribute("aria-pressed", index === j);
      b.style.setProperty("--p", 0);
    });
    fit();
    if (still) draw(0);
  }
  // shortest way round to a chosen slide
  const show = (i) => go(((i - index + N + 3) % N) - 3);

  buttons.forEach((b) => (b.onclick = () => show(+b.dataset.i)));
  buttons[0].setAttribute("aria-pressed", true);

  let downX = null;
  stage.addEventListener("pointerdown", (e) => (downX = e.clientX));
  stage.addEventListener("pointercancel", () => (downX = null));
  stage.addEventListener("pointerup", (e) => {
    if (downX !== null && Math.abs(e.clientX - downX) > 40) go(e.clientX < downX ? 1 : -1);
    downX = null;
  });
  stage.addEventListener("pointermove", (e) => {
    const r = stage.getBoundingClientRect();
    mouseX = (e.clientX - r.left) / r.width - 0.5;
    mouseY = (e.clientY - r.top) / r.height - 0.5;
  });
  stage.addEventListener("pointerleave", () => (mouseX = mouseY = 0));

  /* ---------- loop ---------- */
  function draw(dt) {
    time += dt;
    const ease = still ? 1 : 1 - Math.exp(-dt * 5.5);
    pos += (target - pos) * ease;
    lookY += (FIT[index][0] - lookY) * ease;
    dist += (goalDist - dist) * ease;
    const yaw = still ? 0 : mouseX * 0.3 + Math.sin(time * 0.4) * 0.12;
    const pitch = 0.3 + mouseY * 0.1;
    camera.position.set(
      Math.sin(yaw) * Math.cos(pitch) * dist,
      lookY + Math.sin(pitch) * dist,
      Math.cos(yaw) * Math.cos(pitch) * dist,
    );
    camera.lookAt(0, lookY, 0);

    towns.forEach(({ town, body }, i) => {
      const off = ((((i - pos + N / 2) % N) + N) % N) - N / 2; // wraps round
      town.position.x = off * GAP;
      town.visible = Math.abs(off) < 0.99;
      const k = still || i !== index ? 1 : Math.min((time - shownAt) / 0.6, 1);
      const back = 1 + 2.7 * (k - 1) ** 3 + 1.7 * (k - 1) ** 2; // rise with a small overshoot
      body.scale.y = Math.max(back, 0.001);
    });
    moves.forEach((fn) => fn(time * SPEED));
    lamps.forEach(({ m, phase }) => (m.emissiveIntensity = Math.sin(time * 0.5 + phase) > 0.55 ? 0.9 : 0));
    renderer.render(scene, camera);
  }

  function loop(now) {
    const dt = Math.min((now - last) / 1000, 0.05);
    last = now;
    elapsed += dt;
    buttons[index].style.setProperty("--p", Math.min(elapsed / HOLD, 1));
    if (elapsed >= HOLD) go(1);
    draw(dt);
  }

  new ResizeObserver(() => {
    const w = stage.clientWidth;
    const h = stage.clientHeight;
    if (!w || !h) return;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    fit();
    if (still) draw(0);
  }).observe(stage);

  // run only while the scene is on screen
  if (!still)
    new IntersectionObserver(([e]) => {
      last = performance.now();
      renderer.setAnimationLoop(e.isIntersecting ? loop : null);
    }).observe(stage);
}