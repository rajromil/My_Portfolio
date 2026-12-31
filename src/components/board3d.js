import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

const W = 6.6;
const D = 4.3;
const P = 0.2; // distance between holes
const col = (i) => (i - 14.5) * P;
// Rows a to j, split by the trench, then the power rails.
const row = (i) => (i < 5 ? -1.1 + i * P : 0.3 + (i - 5) * P);
const RAILS = [-1.9, -1.7, 1.7, 1.9];

const texture = (w, h, paint) => {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  paint(c.getContext('2d'));
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 8;
  return t;
};

const boardTop = () => texture(2048, Math.round((2048 * D) / W), (g) => {
  const s = 2048 / W;
  const X = (x) => (x + W / 2) * s;
  const Y = (z) => (z + D / 2) * s;
  g.fillStyle = '#efede6';
  g.fillRect(0, 0, 2048, 2048);
  g.fillStyle = '#d6d3ca';
  g.fillRect(0, Y(-0.13), 2048, 0.26 * s);
  g.fillStyle = '#bebbb2';
  g.fillRect(0, Y(-0.13), 2048, 9);
  for (const z of [-1.46, 1.46]) { g.fillStyle = '#cfccc3'; g.fillRect(0, Y(z), 2048, 4); }
  [[-2.03, '#c8202f'], [-1.57, '#2a4b9b'], [1.57, '#c8202f'], [2.03, '#2a4b9b']].forEach(([z, c]) => {
    g.fillStyle = c;
    g.fillRect(X(-3), Y(z) - 2.5, 6 * s, 5);
  });
  const hole = (x, z) => {
    const r = 11;
    g.fillStyle = '#fbfaf6';
    g.fillRect(X(x) - r - 3, Y(z) - r - 3, 2 * r + 8, 2 * r + 8);
    g.fillStyle = '#c9c6bd';
    g.fillRect(X(x) - r - 3, Y(z) - r - 3, 2 * r + 4, 2 * r + 4);
    g.fillStyle = '#2b2a28';
    g.fillRect(X(x) - r + 1, Y(z) - r + 1, 2 * r - 2, 2 * r - 2);
  };
  for (let i = 0; i < 30; i++) {
    for (let j = 0; j < 10; j++) hole(col(i), row(j));
    if (i % 6 !== 5) RAILS.forEach((z) => hole(col(i), z));
  }
  g.fillStyle = '#8f8b81';
  g.font = '500 30px Arial, sans-serif';
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  'abcdefghij'.split('').forEach((ch, j) => [-3.12, 3.12].forEach((x) => {
    g.save(); g.translate(X(x), Y(row(j))); g.rotate(-Math.PI / 2); g.fillText(ch, 0, 0); g.restore();
  }));
  for (let i = 4; i < 30; i += 5) [-1.29, 1.29].forEach((z) => g.fillText(i + 1, X(col(i)), Y(z)));
});

export default function createBoard(canvas) {
  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 0.92;
  const scene = new THREE.Scene();
  const env = new THREE.PMREMGenerator(renderer);
  scene.environment = env.fromScene(new RoomEnvironment(), 0.04).texture;
  scene.environmentIntensity = 0.42;
  const camera = new THREE.PerspectiveCamera(26, 1, 0.1, 60);

  const sun = new THREE.DirectionalLight('#fff3e0', 2.3);
  sun.position.set(-5, 10, -4.5);
  sun.castShadow = true;
  sun.shadow.mapSize.set(2048, 2048);
  sun.shadow.radius = 7;
  Object.assign(sun.shadow.camera, { left: -6, right: 6, top: 6, bottom: -6 });
  sun.shadow.bias = -0.0004;
  scene.add(sun);

  const rig = new THREE.Group();
  scene.add(rig);
  const mat = (color, roughness = 0.5, metalness = 0, more = {}) => new THREE.MeshStandardMaterial({ color, roughness, metalness, ...more });
  const add = (geo, material, x = 0, y = 0, z = 0, parent = rig) => {
    const m = new THREE.Mesh(geo, material);
    m.position.set(x, y, z);
    m.castShadow = true;
    m.receiveShadow = true;
    parent.add(m);
    return m;
  };
  const floor = add(new THREE.PlaneGeometry(40, 40), new THREE.ShadowMaterial({ opacity: 0.2 }), 0, -0.56, 0);
  floor.rotation.x = -Math.PI / 2;
  floor.castShadow = false;

  // The board: its top face sits at y = 0.
  add(new RoundedBoxGeometry(W + 0.1, 0.55, D + 0.1, 5, 0.09), mat('#e6e3da', 0.55), 0, -0.285, 0);
  const face = add(new THREE.PlaneGeometry(W, D), new THREE.MeshStandardMaterial({ map: boardTop(), roughness: 0.6 }), 0, 0, 0);
  face.rotation.x = -Math.PI / 2;
  face.castShadow = false;

  const steel = mat('#c9ccd0', 0.28, 0.95);

  // The chip, sitting across the trench.
  const chipMark = texture(1024, 320, (g) => {
    g.fillStyle = '#1b1b1d';
    g.fillRect(0, 0, 1024, 320);
    g.fillStyle = '#d5d4cf';
    g.textAlign = 'center';
    g.font = '600 118px "Hanken Grotesk", Arial, sans-serif';
    g.fillText('ROMIL RAJ', 530, 162);
    g.font = '500 56px "Share Tech Mono", monospace';
    g.fillText('BIT MESRA  2023–27', 530, 246);
    g.beginPath(); g.arc(70, 250, 20, 0, 7); g.fillStyle = '#0d0d0e'; g.fill();
  });
  const chip = new THREE.Group();
  chip.position.set(col(12), 0, 0);
  rig.add(chip);
  add(new RoundedBoxGeometry(2.3, 0.3, 0.74, 3, 0.03), mat('#1b1b1d', 0.55), 0, 0.29, 0, chip);
  const mark = add(new THREE.PlaneGeometry(2.24, 0.7), new THREE.MeshStandardMaterial({ map: chipMark, roughness: 0.6 }), 0, 0.442, 0, chip);
  mark.rotation.x = -Math.PI / 2;
  mark.castShadow = false;
  add(new THREE.CylinderGeometry(0.09, 0.09, 0.02, 24), mat('#070708', 0.8), -1.1, 0.436, 0, chip);
  for (let i = 0; i < 11; i++) for (const side of [-1, 1]) {
    add(new THREE.BoxGeometry(0.09, 0.03, 0.1), steel, (i - 5) * P, 0.27, side * 0.4, chip);
    add(new THREE.BoxGeometry(0.075, 0.32, 0.03), steel, (i - 5) * P, 0.12, side * 0.45, chip);
  }

  // The LED.
  const led = new THREE.Group();
  led.position.set(col(3.5), 0, row(1));
  rig.add(led);
  const glass = new THREE.MeshPhysicalMaterial({ color: '#d4162a', roughness: 0.12, transparent: true, opacity: 0.86, emissive: '#ff1f2d', emissiveIntensity: 0, clearcoat: 1 });
  add(new THREE.CylinderGeometry(0.23, 0.23, 0.42, 40), glass, 0, 0.48, 0, led);
  add(new THREE.SphereGeometry(0.23, 40, 20, 0, 7, 0, Math.PI / 2), glass, 0, 0.69, 0, led);
  add(new THREE.CylinderGeometry(0.28, 0.28, 0.07, 40), glass, 0, 0.27, 0, led);
  for (const x of [-0.1, 0.1]) add(new THREE.CylinderGeometry(0.018, 0.018, 0.3, 8), steel, x, 0.12, 0, led);
  const glow = new THREE.PointLight('#ff2436', 0, 5, 1.6);
  glow.position.set(0, 1, 0);
  led.add(glow);
  const halo = new THREE.Sprite(new THREE.SpriteMaterial({
    transparent: true, depthWrite: false, opacity: 0,
    map: texture(256, 256, (g) => {
      const r = g.createRadialGradient(128, 128, 0, 128, 128, 128);
      r.addColorStop(0, 'rgba(255,70,80,.95)'); r.addColorStop(0.3, 'rgba(255,40,55,.42)'); r.addColorStop(1, 'rgba(255,30,45,0)');
      g.fillStyle = r; g.fillRect(0, 0, 256, 256);
    }),
  }));
  halo.scale.set(2.7, 2.7, 1);
  halo.position.y = 0.75;
  led.add(halo);

  // A resistor. Its stripes read 2-0-2-3.
  const res = new THREE.Group();
  res.position.set(col(5), 0.22, row(6));
  rig.add(res);
  const lie = (m) => { m.rotation.z = Math.PI / 2; return m; };
  lie(add(new THREE.CapsuleGeometry(0.12, 0.44, 8, 24), mat('#d9b98a', 0.6), 0, 0, 0, res));
  ['#b3202c', '#1c1a19', '#b3202c', '#e0761f'].forEach((c, i) => lie(add(new THREE.CylinderGeometry(0.124, 0.124, 0.055, 24), mat(c, 0.6), -0.18 + i * 0.12, 0, 0, res)));
  lie(add(new THREE.CylinderGeometry(0.018, 0.018, 1.2, 8), steel, 0, 0, 0, res));
  for (const x of [-0.6, 0.6]) add(new THREE.CylinderGeometry(0.018, 0.018, 0.24, 8), steel, x, -0.11, 0, res);

  // The push button.
  const key = new THREE.Group();
  key.position.set(col(25), 0, row(7));
  rig.add(key);
  add(new RoundedBoxGeometry(0.86, 0.3, 0.86, 3, 0.04), mat('#242427', 0.5), 0, 0.17, 0, key);
  add(new THREE.BoxGeometry(0.8, 0.03, 0.8), steel, 0, 0.33, 0, key);
  const cap = add(new THREE.CylinderGeometry(0.29, 0.31, 0.26, 48), mat('#d3202f', 0.35), 0, 0.46, 0, key);

  // Jumper wires.
  const jumper = (color, a, b, lift, bend = 0) => {
    const v = (x, y, z) => new THREE.Vector3(x, y, z);
    const m = [(a[0] + b[0]) / 2 + bend, (a[1] + b[1]) / 2 + bend * 0.4];
    const curve = new THREE.CatmullRomCurve3([v(a[0], 0.05, a[1]), v(a[0], 0.42, a[1]), v(m[0], lift, m[1]), v(b[0], 0.42, b[1]), v(b[0], 0.05, b[1])]);
    add(new THREE.TubeGeometry(curve, 70, 0.06, 14), mat(color, 0.42));
    for (const [x, z] of [a, b]) add(new THREE.BoxGeometry(0.13, 0.36, 0.13), mat('#1d1d1f', 0.5), x, 0.2, z);
  };
  jumper('#d3202f', [col(28), RAILS[1]], [col(25), row(4)], 1.0, 0.3);
  jumper('#e9a90c', [col(9), row(8)], [col(21), row(8)], 1.0, 0.1);
  jumper('#2a4b9b', [col(16), RAILS[0]], [col(22), row(2)], 0.95, 0.15);
  jumper('#f4f2ec', [col(1), row(4)], [col(3), RAILS[3]], 1.1, -0.3);

  const aim = { x: 0, y: 0, scroll: 0 };
  const now = { x: 0, y: 0, on: 0, press: 0, scroll: 0 };
  let on = false;
  let press = 0;
  let frame = 0;
  const render = () => {
    frame = 0;
    const ease = (k, to, s) => { const d = to - now[k]; now[k] = Math.abs(d) < 0.001 ? to : now[k] + d * s; return now[k] !== to; };
    let moving = [ease('x', aim.x, 0.08), ease('y', aim.y, 0.08), ease('scroll', aim.scroll, 0.15), ease('on', on ? 1 : 0, 0.16), ease('press', press, 0.4)].some(Boolean);
    if (press && now.press > 0.98) { press = 0; moving = true; }
    rig.rotation.set(0.1 + now.y * 0.1 + now.scroll * 0.25, 0.36 + now.x * 0.13 - now.scroll * 0.35, now.x * -0.03);
    cap.position.y = 0.46 - now.press * 0.12 - (on ? 0.05 : 0);
    glass.emissiveIntensity = now.on * 2.6;
    glow.intensity = now.on * 9;
    halo.material.opacity = now.on * 0.9;
    renderer.render(scene, camera);
    if (moving) frame = requestAnimationFrame(render);
  };
  const wake = () => { frame ||= requestAnimationFrame(render); };
  const size = () => {
    const w = canvas.clientWidth;
    const h = canvas.clientHeight;
    if (!w || !h) return;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    // Keep the whole board in view whatever the canvas shape.
    const reach = Math.max(1, 1.28 / camera.aspect);
    camera.position.set(0, 13.2 * reach, 7.8 * reach);
    camera.lookAt(0, 0, 0.1);
    camera.updateProjectionMatrix();
    wake();
  };
  const ro = new ResizeObserver(size);
  ro.observe(canvas);
  size();
  return {
    point: (x, y) => { aim.x = x; aim.y = y; wake(); },
    scroll: (p) => { aim.scroll = p; wake(); },
    power: (v) => { if (v !== on) { on = v; press = 1; wake(); } },
    dispose: () => { ro.disconnect(); cancelAnimationFrame(frame); env.dispose(); renderer.dispose(); },
  };
}
