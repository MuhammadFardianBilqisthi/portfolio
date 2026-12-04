// Scene partikel 3D untuk background Hero. File ini (beserta three.js) hanya diunduh lewat import() dinamis,
// sehingga tidak memperbesar bundle awal halaman.
import * as THREE from 'three';

const MORPH_SECONDS = 2;

const rand = (a, b) => a + Math.random() * (b - a);

// Ambil titik-titik piksel dari teks yang digambar di canvas 2D
function textShape(count, str, font, widthWorld) {
  const cw = 1600;
  const ch = 520;
  const canvas = document.createElement('canvas');
  canvas.width = cw;
  canvas.height = ch;
  const ctx = canvas.getContext('2d', { willReadFrequently: true });
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillStyle = '#fff';
  ctx.font = font.replace('{px}', '300');
  const px = Math.min(380, Math.floor((300 * cw * 0.92) / ctx.measureText(str).width));
  ctx.font = font.replace('{px}', String(px));
  ctx.fillText(str, cw / 2, ch / 2 + px * 0.04);
  const width = ctx.measureText(str).width;
  const data = ctx.getImageData(0, 0, cw, ch).data;

  const pixels = [];
  for (let j = 0; j < ch; j += 2) {
    for (let i = 0; i < cw; i += 2) {
      if (data[(j * cw + i) * 4 + 3] > 128) pixels.push(i, j);
    }
  }

  const scale = widthWorld / width;
  const total = pixels.length / 2;
  const out = new Float32Array(count * 3);
  for (let k = 0; k < count; k++) {
    const r = (Math.random() * total) | 0;
    out[k * 3] = (pixels[r * 2] - cw / 2) * scale + rand(-0.02, 0.02);
    out[k * 3 + 1] = -(pixels[r * 2 + 1] - ch / 2) * scale + rand(-0.02, 0.02);
    out[k * 3 + 2] = rand(-0.25, 0.25);
  }
  return out;
}

// Tiga tabung bertumpuk (ikon database)
function databaseShape(count) {
  const out = new Float32Array(count * 3);
  const discs = 3;
  const h = 0.95;
  const gap = 0.28;
  const radius = 2.1;
  const total = discs * h + (discs - 1) * gap;
  for (let k = 0; k < count; k++) {
    const d = (Math.random() * discs) | 0;
    const y0 = -total / 2 + d * (h + gap);
    const th = Math.random() * Math.PI * 2;
    let r = radius;
    let y = y0 + h;
    if (Math.random() < 0.7) y = y0 + Math.random() * h; // dinding tabung
    else if (d === discs - 1) r = radius * Math.sqrt(Math.random()); // tutup atas
    out[k * 3] = Math.cos(th) * r;
    out[k * 3 + 1] = y;
    out[k * 3 + 2] = Math.sin(th) * r;
  }
  return out;
}

// Simpul torus (2,3) untuk slide Deploy
function knotShape(count) {
  const out = new Float32Array(count * 3);
  const scale = 1.05;
  for (let k = 0; k < count; k++) {
    const u = Math.random() * Math.PI * 2;
    const r = Math.cos(3 * u) + 2;
    const j = rand(0, 0.38);
    const a = rand(0, Math.PI * 2);
    const b = Math.acos(rand(-1, 1));
    out[k * 3] = (r * Math.cos(2 * u) + j * Math.sin(b) * Math.cos(a)) * scale;
    out[k * 3 + 1] = (r * Math.sin(2 * u) + j * Math.sin(b) * Math.sin(a)) * scale;
    out[k * 3 + 2] = (-Math.sin(3 * u) + j * Math.cos(b)) * scale;
  }
  return out;
}

// Posisi awal: partikel tersebar jauh lalu berkumpul membentuk slide pertama
function scatterShape(count) {
  const out = new Float32Array(count * 3);
  for (let k = 0; k < count; k++) {
    const r = rand(9, 15);
    const th = rand(0, Math.PI * 2);
    const ph = Math.acos(rand(-1, 1));
    out[k * 3] = r * Math.sin(ph) * Math.cos(th);
    out[k * 3 + 1] = r * Math.cos(ph) * 0.8;
    out[k * 3 + 2] = r * Math.sin(ph) * Math.sin(th);
  }
  return out;
}

function buildShape(count, spec) {
  if (spec.type === 'database') return databaseShape(count);
  if (spec.type === 'knot') return knotShape(count);
  const font = spec.font === 'mono' ? '500 {px}px "IBM Plex Mono", ui-monospace, monospace' : '800 {px}px "Bricolage Grotesque", system-ui, sans-serif';
  return textShape(count, spec.text, font, spec.width);
}

const vertexShader = /* glsl */ `
  attribute vec3 aFrom; attribute vec3 aTo; attribute float aRand;
  uniform float uMix, uTime, uPR, uSize, uLight; uniform vec3 uMouse;
  varying vec3 vCol; varying float vA;
  float ease(float t){ return t < .5 ? 4.*t*t*t : 1. - pow(-2.*t + 2., 3.) / 2.; }
  void main(){
    float t = clamp((uMix - aRand * .45) / .55, 0., 1.);
    float e = ease(t);
    float s = sin(e * 3.14159);
    vec3 p = mix(aFrom, aTo, e);
    p += vec3(sin(aRand*40. + uTime*2.), cos(aRand*55. + uTime*2.), sin(aRand*70. + uTime)) * s * 1.4;
    p += vec3(sin(uTime*.8 + aRand*30.), cos(uTime*.7 + aRand*20.), sin(uTime*.9 + aRand*10.)) * .035;
    vec2 d = p.xy - uMouse.xy;
    float f = smoothstep(1.7, 0., length(d));
    p.xy += normalize(d + 1e-4) * f * .95;
    p.z += f * .7;
    vec4 mv = modelViewMatrix * vec4(p, 1.);
    gl_Position = projectionMatrix * mv;
    gl_PointSize = uSize * uPR * (.7 + aRand * 1.3) * (1. + s * .5) / -mv.z;
    // Mode gelap: oranye terang (additive). Mode terang: oranye lebih pekat agar kontras di latar putih.
    vec3 c1 = mix(vec3(.97, .6, .4), vec3(.85, .33, .13), uLight);
    vec3 c2 = mix(vec3(.85, .38, .2), vec3(.62, .2, .07), uLight);
    vec3 c3 = mix(vec3(1., .9, .78), vec3(.98, .55, .32), uLight);
    vec3 col = mix(c1, c2, clamp(p.x / 10. + .5, 0., 1.));
    col = mix(col, c3, step(.94, aRand) * .9);
    vCol = col + (s * .25 + f * .3) * (1. - uLight * .6);
    vA = .5 + .5 * aRand;
  }`;

const fragmentShader = /* glsl */ `
  varying vec3 vCol; varying float vA;
  void main(){
    float a = smoothstep(.5, .05, length(gl_PointCoord - .5));
    gl_FragColor = vec4(vCol, a * vA * .85);
  }`;

// pointerTarget: elemen yang menerima gerakan kursor (canvas berada di belakang konten, jadi tidak menerima event sendiri)
export async function createParticleScene(container, { shapes: specs, reduceMotion, isLight, pointerTarget = container }) {
  // Tunggu font agar teks partikel tajam; jangan menunggu lebih dari 1,5 detik
  await Promise.race([
    Promise.all([document.fonts.load('800 200px "Bricolage Grotesque"'), document.fonts.load('500 200px "IBM Plex Mono"')]).catch(() => {}),
    new Promise((resolve) => setTimeout(resolve, 1500)),
  ]);

  const count = container.clientWidth < 640 ? 6000 : 11000;
  const renderer = new THREE.WebGLRenderer({ antialias: false, alpha: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.setClearColor(0x000000, 0);
  renderer.domElement.style.cssText = 'display:block;width:100%;height:100%';
  container.appendChild(renderer.domElement);

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(45, 1, 0.1, 100);
  let cameraDistance = 11;

  const uniforms = {
    uMix: { value: 0 },
    uTime: { value: 0 },
    uPR: { value: renderer.getPixelRatio() },
    uSize: { value: 30 },
    uLight: { value: 0 },
    uMouse: { value: new THREE.Vector3(999, 999, 0) },
  };
  const material = new THREE.ShaderMaterial({ uniforms, vertexShader, fragmentShader, transparent: true, depthWrite: false });

  const setLight = (light) => {
    uniforms.uLight.value = light ? 1 : 0;
    // Additive membuat partikel bercahaya di latar gelap, tapi hilang di latar putih
    material.blending = light ? THREE.NormalBlending : THREE.AdditiveBlending;
    material.needsUpdate = true;
  };
  setLight(isLight);

  const shapes = specs.map((spec) => buildShape(count, spec));
  const startShape = scatterShape(count);

  const geometry = new THREE.BufferGeometry();
  const aFrom = new Float32Array(count * 3);
  const aTo = new Float32Array(count * 3);
  const aRand = new Float32Array(count).map(() => Math.random());
  geometry.setAttribute('position', new THREE.BufferAttribute(new Float32Array(count * 3), 3));
  geometry.setAttribute('aFrom', new THREE.BufferAttribute(aFrom, 3));
  geometry.setAttribute('aTo', new THREE.BufferAttribute(aTo, 3));
  geometry.setAttribute('aRand', new THREE.BufferAttribute(aRand, 1));
  const points = new THREE.Points(geometry, material);
  points.frustumCulled = false;
  scene.add(points);

  const morphDuration = reduceMotion ? 0.01 : MORPH_SECONDS;
  let current = -1;
  let morphStart = 0;
  let pending = null;

  function morphTo(index) {
    if (index === current) return;
    if ((performance.now() - morphStart) / 1000 < morphDuration) {
      pending = index; // tunggu perubahan bentuk yang sedang berjalan selesai
      return;
    }
    aFrom.set(current < 0 ? startShape : shapes[current]);
    aTo.set(shapes[index]);
    geometry.attributes.aFrom.needsUpdate = true;
    geometry.attributes.aTo.needsUpdate = true;
    current = index;
    morphStart = performance.now();
  }

  // Partikel menghindari kursor; kamera bergeser sedikit mengikuti kursor (parallax)
  const raycaster = new THREE.Raycaster();
  const plane = new THREE.Plane(new THREE.Vector3(0, 0, 1), 0);
  const pointer = new THREE.Vector2();
  const parallax = new THREE.Vector2();
  const hit = new THREE.Vector3();

  const handlePointerMove = (event) => {
    const rect = container.getBoundingClientRect();
    pointer.set(((event.clientX - rect.left) / rect.width) * 2 - 1, -((event.clientY - rect.top) / rect.height) * 2 + 1);
    raycaster.setFromCamera(pointer, camera);
    if (raycaster.ray.intersectPlane(plane, hit)) uniforms.uMouse.value.copy(hit);
    if (!reduceMotion) parallax.copy(pointer);
  };
  const handlePointerLeave = () => {
    uniforms.uMouse.value.set(999, 999, 0);
    parallax.set(0, 0);
  };
  pointerTarget.addEventListener('pointermove', handlePointerMove);
  pointerTarget.addEventListener('pointerleave', handlePointerLeave);

  function resize() {
    const width = container.clientWidth;
    const height = container.clientHeight;
    if (!width || !height) return;
    renderer.setSize(width, height, false);
    camera.aspect = width / height;
    cameraDistance = Math.min(30, Math.max(10, 13 / (0.828 * camera.aspect)));
    camera.updateProjectionMatrix();
  }
  const resizeObserver = new ResizeObserver(resize);
  resizeObserver.observe(container);
  resize();

  // Hanya render saat section terlihat di layar
  let isVisible = true;
  let frameId = null;
  const clock = new THREE.Clock();

  function tick() {
    frameId = null;
    if (!isVisible) return;
    const elapsed = clock.getElapsedTime();
    uniforms.uTime.value = reduceMotion ? 0 : elapsed;
    const mix = Math.min(1, (performance.now() - morphStart) / 1000 / morphDuration);
    uniforms.uMix.value = mix;
    if (mix >= 1 && pending !== null) {
      const next = pending;
      pending = null;
      morphTo(next);
    }
    if (!reduceMotion) points.rotation.y = Math.sin(elapsed * 0.3) * 0.08;
    camera.position.x += (parallax.x * 1.6 - camera.position.x) * 0.05;
    camera.position.y += (parallax.y * 0.9 - camera.position.y) * 0.05;
    camera.position.z = cameraDistance;
    camera.lookAt(0, 0, 0);
    renderer.render(scene, camera);
    frameId = requestAnimationFrame(tick);
  }

  const visibilityObserver = new IntersectionObserver(([entry]) => {
    isVisible = entry.isIntersecting;
    if (isVisible && frameId === null) frameId = requestAnimationFrame(tick);
  });
  visibilityObserver.observe(container);
  frameId = requestAnimationFrame(tick);

  return {
    morphTo,
    setLight,
    dispose() {
      if (frameId !== null) cancelAnimationFrame(frameId);
      isVisible = false;
      visibilityObserver.disconnect();
      resizeObserver.disconnect();
      pointerTarget.removeEventListener('pointermove', handlePointerMove);
      pointerTarget.removeEventListener('pointerleave', handlePointerLeave);
      geometry.dispose();
      material.dispose();
      renderer.dispose();
      renderer.domElement.remove();
    },
  };
}
