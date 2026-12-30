import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';

type Entry = { id: string; title: string; color: number };
type Options = {
  entries: Entry[];
  selected: number;
  onSelect: (index: number) => void;
  onReady: () => void;
  reducedMotion: boolean;
};

export function createArcadeScene(host: HTMLElement, options: Options) {
  const scene = new THREE.Scene();
  const renderer = new THREE.WebGLRenderer({
    alpha: true,
    antialias: true,
    powerPreference: 'low-power',
  });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.6));
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFShadowMap;
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.15;
  renderer.domElement.setAttribute('aria-hidden', 'true');
  host.append(renderer.domElement);

  const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 60);
  const target = new THREE.Vector3(0.12, 0.94, 0);
  const baseCamera = new THREE.Vector3(4.7, 4.15, 10.7);
  camera.position.copy(baseCamera);
  camera.lookAt(target);

  const ambient = new THREE.HemisphereLight(0xffecd9, 0x5d483b, 2.3);
  scene.add(ambient);
  const key = new THREE.DirectionalLight(0xffd9ab, 3.0);
  key.position.set(-3, 8, 5);
  key.castShadow = true;
  key.shadow.mapSize.set(1024, 1024);
  key.shadow.camera.left = -7;
  key.shadow.camera.right = 7;
  key.shadow.camera.top = 6;
  key.shadow.camera.bottom = -6;
  key.shadow.normalBias = 0.035;
  key.shadow.bias = -0.00012;
  scene.add(key);
  const fill = new THREE.DirectionalLight(0xc0d2d4, 1.1);
  fill.position.set(6, 4, -5);
  scene.add(fill);

  const materials: THREE.Material[] = [];
  const geometries: THREE.BufferGeometry[] = [];
  const textures: THREE.Texture[] = [];
  let disposed = false;
  let raf = 0;
  let active = true;
  let selected = options.selected;
  let last = 0;
  let hoverX = 0,
    hoverY = 0;
  let cameraX = 0,
    cameraY = 0;
  const raycaster = new THREE.Raycaster();
  const pointer = new THREE.Vector2();
  const selectable: THREE.Object3D[] = [];
  const mat = (color: number, roughness = 0.68, metalness = 0) => {
    const m = new THREE.MeshStandardMaterial({ color, roughness, metalness });
    materials.push(m);
    return m;
  };
  const shell = mat(0xb5ad9b, 0.76),
    trim = mat(0x706d60, 0.72),
    charcoal = mat(0x242725);
  const glass = mat(0x13231f, 0.28, 0.1);
  const burgundy = mat(0x9c4953, 0.65),
    wood = mat(0x46444d, 0.85);
  const brass = mat(0xc39a62, 0.42, 0.4),
    black = mat(0x0e1110);
  const led = new THREE.MeshStandardMaterial({
    color: 0xa6d191,
    emissive: 0x6ba262,
    emissiveIntensity: 0.85,
  });
  materials.push(led);

  function mesh(
    parent: THREE.Object3D,
    geometry: THREE.BufferGeometry,
    material: THREE.Material,
    x: number,
    y: number,
    z: number,
  ) {
    geometries.push(geometry);
    const m = new THREE.Mesh(geometry, material);
    m.position.set(x, y, z);
    m.castShadow = true;
    m.receiveShadow = true;
    parent.add(m);
    return m;
  }
  function box(
    parent: THREE.Object3D,
    w: number,
    h: number,
    d: number,
    material: THREE.Material,
    x: number,
    y: number,
    z: number,
    r = 0.04,
  ) {
    return mesh(
      parent,
      new RoundedBoxGeometry(w, h, d, 2, r),
      material,
      x,
      y,
      z,
    );
  }
  function panel(
    parent: THREE.Object3D,
    w: number,
    h: number,
    texture: THREE.Texture,
    x: number,
    y: number,
    z: number,
  ) {
    const material = new THREE.MeshBasicMaterial({
      map: texture,
      toneMapped: false,
    });
    materials.push(material);
    const m = mesh(parent, new THREE.PlaneGeometry(w, h), material, x, y, z);
    m.castShadow = false;
    return m;
  }
  function textTexture(
    title: string,
    subtitle: string,
    color = '#24241e',
    ink = '#f0dfbf',
  ) {
    const canvas = document.createElement('canvas');
    canvas.width = 512;
    canvas.height = 256;
    const context = canvas.getContext('2d')!;
    context.fillStyle = color;
    context.fillRect(0, 0, 512, 256);
    context.strokeStyle = ink;
    context.lineWidth = 3;
    context.strokeRect(12, 12, 488, 232);
    context.fillStyle = ink;
    context.textAlign = 'center';
    context.textBaseline = 'middle';
    context.font = 'bold 44px monospace';
    context.fillText(title, 256, 112, 460);
    context.font = '22px monospace';
    context.fillText(subtitle, 256, 173, 460);
    const texture = new THREE.CanvasTexture(canvas);
    texture.colorSpace = THREE.SRGBColorSpace;
    textures.push(texture);
    return texture;
  }

  // Solid wooden bench. Fine grooves are geometry, not an external texture.
  box(scene, 8.55, 0.2, 4.1, wood, 0, -0.16, 0, 0.06);
  box(scene, 8.48, 0.035, 4.04, mat(0x514c56, 0.9), 0, -0.04, 0, 0.025);
  box(scene, 8.48, 0.055, 0.045, brass, 0, -0.105, 2.045, 0.012);
  for (let i = 0; i < 5; i++)
    box(
      scene,
      8.34,
      0.008,
      0.012,
      mat(0x302e39),
      0,
      -0.015,
      -1.48 + i * 0.72,
      0.003,
    );

  // CRT monitor with inset glass, vents, control dial and rear casing.
  const tv = new THREE.Group();
  tv.position.set(1.62, 0, -0.73);
  scene.add(tv);
  box(tv, 3.25, 2.46, 1.68, trim, 0, 1.78, -0.23, 0.22);
  box(tv, 3.35, 2.55, 0.57, shell, 0, 1.78, 0.54, 0.17);
  box(tv, 2.89, 2.02, 0.13, charcoal, 0, 1.95, 0.845, 0.12);
  box(tv, 2.58, 1.76, 0.095, glass, 0, 1.96, 0.93, 0.11);
  const screen = panel(
    tv,
    2.45,
    1.63,
    textTexture('HAY / 16', 'CARTRIDGE SYSTEM', '#14221d', '#b9d3a9'),
    0,
    1.96,
    0.985,
  );
  box(tv, 3.02, 0.26, 0.18, trim, 0, 0.68, 0.76, 0.045);
  panel(
    tv,
    0.74,
    0.21,
    textTexture('HAYVISION', 'CRT', '#706d60', '#e2d3b9'),
    -1.02,
    0.7,
    0.866,
  );
  for (let i = 0; i < 13; i++)
    box(tv, 0.045, 0.11, 0.036, black, -0.32 + i * 0.115, 0.69, 0.866, 0.008);
  mesh(
    tv,
    new THREE.CylinderGeometry(0.055, 0.055, 0.035, 16),
    led,
    1.37,
    0.7,
    0.88,
  ).rotation.x = Math.PI / 2;
  box(tv, 2.55, 0.16, 1.4, charcoal, 0, 0.42, -0.14, 0.05);
  for (const x of [-1.15, 1.15])
    box(tv, 0.34, 0.16, 0.5, black, x, 0.32, 0.02, 0.04);

  // Cartridge-based console. The actual 3D cartridge is moved into its slot.
  const consoleBody = new THREE.Group();
  consoleBody.position.set(1.42, 0.02, 1.26);
  scene.add(consoleBody);
  box(consoleBody, 2.95, 0.43, 1.62, trim, 0, 0.23, 0, 0.1);
  box(consoleBody, 2.95, 0.2, 1.62, shell, 0, 0.52, -0.01, 0.085);
  box(consoleBody, 1.72, 0.035, 0.42, black, -0.3, 0.64, -0.13, 0.03);
  box(consoleBody, 1.88, 0.04, 0.54, trim, -0.3, 0.63, -0.13, 0.04);
  box(consoleBody, 1.68, 0.045, 0.36, black, -0.3, 0.66, -0.13, 0.03);
  box(consoleBody, 0.35, 0.1, 0.31, burgundy, 1.0, 0.65, -0.26, 0.04);
  box(consoleBody, 0.33, 0.055, 0.21, brass, 1.0, 0.65, 0.24, 0.03);
  panel(
    consoleBody,
    0.6,
    0.18,
    textTexture('HAY 16', 'SYSTEM', '#8e8472', '#27221d'),
    0.82,
    0.36,
    0.814,
  );
  for (const x of [-0.82, -0.1])
    box(consoleBody, 0.49, 0.17, 0.055, black, x, 0.25, 0.822, 0.04);
  mesh(
    consoleBody,
    new THREE.CylinderGeometry(0.045, 0.045, 0.025, 12),
    led,
    1.19,
    0.25,
    0.833,
  ).rotation.x = Math.PI / 2;

  // Original 16-bit gamepad: low-profile shell, raised D-pad and two tactile buttons.
  const pad = new THREE.Group();
  pad.position.set(-2.15, 0.06, 1.69);
  pad.rotation.y = -0.12;
  scene.add(pad);
  const padNavy = mat(0x273850, 0.62);
  const padAmber = mat(0xd0a058, 0.54);
  box(pad, 1.46, 0.14, 0.62, trim, 0, 0.08, 0, 0.115);
  box(pad, 1.42, 0.1, 0.58, shell, 0, 0.16, 0, 0.1);
  box(pad, 0.39, 0.06, 0.12, padNavy, -0.39, 0.23, 0, 0.026);
  box(pad, 0.12, 0.06, 0.39, padNavy, -0.39, 0.23, 0, 0.026);
  mesh(
    pad,
    new THREE.CylinderGeometry(0.09, 0.09, 0.06, 20),
    burgundy,
    0.35,
    0.24,
    0.075,
  );
  mesh(
    pad,
    new THREE.CylinderGeometry(0.09, 0.09, 0.06, 20),
    padAmber,
    0.53,
    0.24,
    -0.095,
  );
  box(pad, 0.13, 0.04, 0.05, black, -0.05, 0.23, 0.04, 0.012);
  box(pad, 0.13, 0.04, 0.05, black, 0.12, 0.23, 0.04, 0.012);

  // Little wooden storage rack. Individual labels remain visible in perspective.
  box(scene, 3.68, 0.23, 2.28, wood, -2.35, 0.12, 0.25, 0.075);
  const rackBack = box(
    scene,
    3.68,
    0.68,
    0.17,
    wood,
    -2.35,
    0.47,
    -0.86,
    0.035,
  );
  rackBack.rotation.x = 0.04;
  for (const x of [-4.12, -0.58])
    box(scene, 0.16, 0.62, 2.28, wood, x, 0.43, 0.25, 0.04);
  box(scene, 3.68, 0.2, 0.14, wood, -2.35, 0.35, 1.36, 0.035);
  panel(
    scene,
    1.28,
    0.14,
    textTexture('CARTRIDGE LIBRARY', 'HAY / 16', '#573a2b', '#e4c79d'),
    -2.35,
    0.36,
    1.44,
  );
  const loader = new THREE.TextureLoader();
  const coverTextures: (THREE.Texture | null)[] = Array(
    options.entries.length,
  ).fill(null);
  const frontMaterials: THREE.MeshBasicMaterial[] = [];
  const homes: THREE.Vector3[] = [];
  const angles: number[] = [];
  const carts = options.entries.map((entry, i) => {
    const cart = new THREE.Group(),
      col = i % 3,
      row = Math.floor(i / 3);
    const position = new THREE.Vector3(
      -3.45 + col * 1.1,
      0.86 + row * 0.49,
      0.92 - row * 1.09,
    );
    homes.push(position);
    angles.push(-0.13);
    cart.position.copy(position);
    cart.rotation.x = -0.13;
    cart.userData.projectIndex = i;
    box(cart, 1.04, 0.76, 0.26, shell, 0, 0, 0, 0.065);
    box(cart, 0.93, 0.65, 0.018, mat(entry.color, 0.85), 0, 0.02, 0.139, 0.023);
    const label = panel(
      cart,
      0.89,
      0.61,
      textTexture(entry.title, `HAY / 0${i + 1}`, '#34332c', '#f4e2c5'),
      0,
      0.025,
      0.151,
    );
    frontMaterials.push(label.material as THREE.MeshBasicMaterial);
    for (let k = 0; k < 7; k++)
      box(cart, 0.035, 0.035, 0.02, trim, -0.3 + k * 0.1, -0.335, 0.145, 0.004);
    for (const child of cart.children) {
      child.userData.projectIndex = i;
      selectable.push(child);
    }
    scene.add(cart);
    loader.load(
      `/media/cartuchos/${entry.id}.webp`,
      (texture) => {
        if (disposed) {
          texture.dispose();
          return;
        }
        texture.colorSpace = THREE.SRGBColorSpace;
        texture.anisotropy = Math.min(
          4,
          renderer.capabilities.getMaxAnisotropy(),
        );
        textures.push(texture);
        coverTextures[i] = texture;
        frontMaterials[i].map = texture;
        frontMaterials[i].needsUpdate = true;
        if (i === selected) {
          (screen.material as THREE.MeshBasicMaterial).map = texture;
        }
        requestRender();
      },
      undefined,
      () => {
        /* original text label remains available */
      },
    );
    return cart;
  });
  const screenFallback = (screen.material as THREE.MeshBasicMaterial).map;
  const consolePosition = new THREE.Vector3(1.12, 0.98, 1.13);
  function updateScreen() {
    const material = screen.material as THREE.MeshBasicMaterial;
    material.map = coverTextures[selected] ?? screenFallback;
    material.needsUpdate = true;
  }
  let transitionStart = 0;
  let fromPositions = carts.map((c) => c.position.clone());
  let fromRotations = carts.map((c) => c.rotation.x);
  let oldSelected = -1;

  function select(index: number) {
    if (index < 0 || index >= carts.length || index === selected) return;
    oldSelected = selected;
    selected = index;
    fromPositions = carts.map((c) => c.position.clone());
    fromRotations = carts.map((c) => c.rotation.x);
    transitionStart = performance.now();
    updateScreen();
    requestRender();
  }
  carts[selected].position.copy(consolePosition);
  carts[selected].rotation.x = 0;
  updateScreen();

  function render(now: number) {
    raf = 0;
    if (disposed || !active || document.hidden) return;
    const dt = Math.min((now - last) / 1000, 0.1);
    last = now;
    const time = options.reducedMotion
      ? 1
      : Math.min(1, (now - transitionStart) / 740);
    const eased = 1 - Math.pow(1 - time, 3);
    for (let i = 0; i < carts.length; i++) {
      const goal = i === selected ? consolePosition : homes[i];
      if (time < 1) {
        carts[i].position.lerpVectors(fromPositions[i], goal, eased);
        if (i === selected || i === oldSelected)
          carts[i].position.y += Math.sin(time * Math.PI) * 0.85;
        carts[i].rotation.x = THREE.MathUtils.lerp(
          fromRotations[i],
          i === selected ? 0 : angles[i],
          eased,
        );
      } else {
        carts[i].position.copy(goal);
        carts[i].rotation.x = i === selected ? 0 : angles[i];
      }
    }
    const fraction = options.reducedMotion ? 1 : 1 - Math.exp(-dt * 7);
    cameraX = THREE.MathUtils.lerp(cameraX, hoverX, fraction);
    cameraY = THREE.MathUtils.lerp(cameraY, hoverY, fraction);
    camera.position.set(
      baseCamera.x + cameraX * 0.7,
      baseCamera.y + cameraY * 0.32,
      baseCamera.z,
    );
    camera.lookAt(target);
    renderer.render(scene, camera);
    if (
      time < 1 ||
      Math.abs(hoverX - cameraX) > 0.01 ||
      Math.abs(hoverY - cameraY) > 0.01
    )
      requestRender();
  }
  function requestRender() {
    if (!raf && !disposed && active && !document.hidden) {
      if (!last) last = performance.now();
      raf = requestAnimationFrame(render);
    }
  }
  function resize() {
    const width = host.clientWidth,
      height = host.clientHeight;
    if (!width || !height) return;
    renderer.setSize(width, height, false);
    camera.aspect = width / height;
    camera.fov = width / height < 1.25 ? 40 : width / height > 1.6 ? 29 : 34;
    camera.updateProjectionMatrix();
    requestRender();
  }
  function move(event: PointerEvent) {
    if (event.pointerType !== 'touch')
      host.style.cursor =
        typeof hitTest(event) === 'number' ? 'pointer' : 'default';
    if (options.reducedMotion || event.pointerType === 'touch') return;
    const rect = host.getBoundingClientRect();
    hoverX = ((event.clientX - rect.left) / rect.width - 0.5) * 2;
    hoverY = ((event.clientY - rect.top) / rect.height - 0.5) * 2;
    requestRender();
  }
  function leave() {
    host.style.cursor = 'default';
    hoverX = 0;
    hoverY = 0;
    requestRender();
  }
  function hitTest(event: MouseEvent) {
    const rect = host.getBoundingClientRect();
    pointer.set(
      ((event.clientX - rect.left) / rect.width) * 2 - 1,
      (-(event.clientY - rect.top) / rect.height) * 2 + 1,
    );
    raycaster.setFromCamera(pointer, camera);
    return raycaster.intersectObjects(selectable, false)[0]?.object.userData
      .projectIndex;
  }
  function click(event: MouseEvent) {
    const hit = hitTest(event);
    if (typeof hit === 'number') options.onSelect(hit);
  }
  const observer = new ResizeObserver(resize);
  observer.observe(host);
  const intersection = new IntersectionObserver(
    ([entry]) => {
      active = entry.isIntersecting;
      if (!active && raf) {
        cancelAnimationFrame(raf);
        raf = 0;
      }
      if (active) requestRender();
    },
    { rootMargin: '120px' },
  );
  intersection.observe(host);
  function visibility() {
    if (document.hidden && raf) {
      cancelAnimationFrame(raf);
      raf = 0;
    }
    if (!document.hidden) requestRender();
  }
  document.addEventListener('visibilitychange', visibility);
  host.addEventListener('pointermove', move);
  host.addEventListener('pointerleave', leave);
  host.addEventListener('click', click);
  resize();
  options.onReady();
  return {
    select,
    dispose() {
      disposed = true;
      if (raf) cancelAnimationFrame(raf);
      observer.disconnect();
      intersection.disconnect();
      document.removeEventListener('visibilitychange', visibility);
      host.removeEventListener('pointermove', move);
      host.removeEventListener('pointerleave', leave);
      host.removeEventListener('click', click);
      geometries.forEach((g) => g.dispose());
      materials.forEach((m) => m.dispose());
      textures.forEach((t) => t.dispose());
      renderer.dispose();
      renderer.domElement.remove();
    },
  };
}
