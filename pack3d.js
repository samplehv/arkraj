// Interactive 3D packs. mount(canvas, keys, {onSelect, ledge, day}) -> Promise<{select, mood, pause, resume, dispose}>
import {WebGLRenderer,Scene,PerspectiveCamera,Group,Mesh,PlaneGeometry,MeshStandardMaterial,ShadowMaterial,TextureLoader,SRGBColorSpace,PCFShadowMap,HemisphereLight,SpotLight,PointLight,Raycaster,Vector2,PMREMGenerator,MeshPhysicalMaterial,RoomEnvironment,RoundedBoxGeometry} from './lib/three.min.js';

// Sizes are in scene units: width, height, depth. Faces come from the client's product photos.
const PACKS = {
  chandan: {size: [2.75, 3.4, .92]},
  hairoil: {size: [1.2, 3.98, .97]},
  neem: {size: [2.5, 2.58, 1.9]},
};
const still = matchMedia('(prefers-reduced-motion: reduce)');

export async function mount(canvas, keys, {onSelect, ledge, day = 0} = {}) {
  const context = canvas.getContext('webgl2', {alpha: true, antialias: true});
  if (!context) throw new Error('This browser has no WebGL');
  const renderer = new WebGLRenderer({canvas, context, alpha: true, antialias: true});
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = PCFShadowMap;
  const scene = new Scene(), camera = new PerspectiveCamera(28, 1, .1, 60);
  camera.position.set(0, 3.95, 13.2);
  camera.lookAt(0, 2.5, 0);

  const pmrem = new PMREMGenerator(renderer), room = new RoomEnvironment(), glow = pmrem.fromScene(room, .04);
  room.dispose(); pmrem.dispose();
  scene.environment = glow.texture;
  scene.environmentIntensity = .34;
  const sky = new HemisphereLight('#ffe2b8', '#5a2410', .75);
  scene.add(sky);
  // Evening light from the arch behind, along the edges
  const rim = new SpotLight('#ffb35c', 260, 0, .7, .9, 2);
  rim.position.set(3.6, 6.4, -6.5); rim.target.position.set(0, 1.6, 0);
  scene.add(rim, rim.target);
  const lamp = new SpotLight('#ffd9a4', 215, 0, .6, .8, 2);
  lamp.position.set(-4.2, 7.6, 8.2);
  lamp.target.position.set(0, 1, 0);
  lamp.castShadow = true;
  lamp.shadow.mapSize.set(1024, 1024);
  lamp.shadow.radius = 7;
  lamp.shadow.bias = -.0005;
  scene.add(lamp, lamp.target);
  const flames = [-2.5, 2.5].map(x => { const p = new PointLight('#ff9a3c', 5, 7, 2); p.position.set(x, .5, 2.2); scene.add(p); return p; });
  const floor = new Mesh(new PlaneGeometry(...(ledge ? [5, 1.9] : [12, 7.3])), new ShadowMaterial({color: '#2a0c04', opacity: .62}));
  floor.rotation.x = -Math.PI / 2; floor.position.z = ledge ? .1 : .4; // stops where the wooden ledge ends
  floor.receiveShadow = true;
  scene.add(floor);

  // Evening is 0, morning is 1. The light moves between the two.
  let dayGoal = day;
  const mix = (light, a, b) => { const from = light.clone().set(a), to = light.clone().set(b); return k => light.lerpColors(from, to, k); };
  const tints = [mix(sky.color, '#ffe2b8', '#fffdf2'), mix(sky.groundColor, '#5a2410', '#9db582'), mix(rim.color, '#ffb35c', '#fff3cf'), mix(lamp.color, '#ffd9a4', '#fff6e2'), mix(floor.material.color, '#2a0c04', '#3b4a2c')];
  const light = f => {
    tints.forEach(t => t(day));
    sky.intensity = .75 + day * .75; rim.intensity = 260 - day * 120;
    lamp.intensity = (215 + day * 10) * (1 + (f - 1) * .35 * (1 - day));
    floor.material.opacity = .62 - day * .3;
    flames[0].intensity = 5 * f * (1 - day); flames[1].intensity = 5 * (2 - f) * (1 - day);
  };
  const loader = new TextureLoader(), aniso = renderer.capabilities.getMaxAnisotropy();
  const skin = async (key, side) => {
    const map = await loader.loadAsync(`img/${key}-${side}.jpg`);
    map.colorSpace = SRGBColorSpace; map.anisotropy = aniso;
    return new MeshPhysicalMaterial({map, roughness: .5, clearcoat: .35, clearcoatRoughness: .32});
  };
  const free = () => {
    scene.traverse(o => { o.geometry?.dispose(); [].concat(o.material || []).forEach(m => { m.map?.dispose(); m.dispose(); }); o.shadow?.dispose(); });
    glow.dispose(); renderer.dispose(); renderer.forceContextLoss();
  };
  const packs = await Promise.all(keys.map(async key => {
    const [w, h, d] = PACKS[key].size;
    const [front, side, top] = await Promise.all(['front', 'side', 'top'].map(s => skin(key, s)));
    const plain = new MeshStandardMaterial({color: '#e9ddc9'});
    const mesh = new Mesh(new RoundedBoxGeometry(w, h, d, 3, .035), [side, side, top, plain, front, front]);
    mesh.position.y = h / 2;
    mesh.castShadow = mesh.receiveShadow = true;
    const group = new Group();
    group.add(mesh);
    scene.add(group);
    return {key, group, mesh, turn: 0, spin: 0};
  })).catch(e => { free(); throw e; });

  let active = packs[0], order = [...packs], held = null, idleFrom = 0, seen = true, paused = false, gone = false, last = 0, raf = 0;
  // One pack at a time stands in the light. The others wait out of sight.
  const goal = p => p === active ? [0, 0, 0] : [p.away || 9, 0, 0];
  const size = () => {
    const r = canvas.getBoundingClientRect();
    if (!r.width) return;
    renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
    renderer.setSize(r.width, r.height, false);
    camera.aspect = r.width / r.height;
    camera.updateProjectionMatrix();
    wake();
  };
  const settle = snap => {
    for (const p of packs) {
      const [x, z, base] = goal(p), g = p.group, k = snap ? 1 : .085;
      g.position.x += (x - g.position.x) * k;
      g.position.z += (z - g.position.z) * k;
      if (p !== active) p.turn += (base - p.turn) * (snap ? 1 : .07);
      g.rotation.y = p.turn;
      g.visible = Math.abs(g.position.x) < 4.6;
    }
  };
  settle(true);

  function frame(t) {
    raf = 0;
    const dt = Math.min(50, t - last || 16); last = t;
    if (!held) {
      if (Math.abs(active.spin) > .0004) { active.turn += active.spin * dt; active.spin *= Math.pow(.996, dt); idleFrom = t + 1800; }
      else if (t > idleFrom) {
        // Come back to the front face, then sway so the side shows.
        const near = Math.round(active.turn / (2 * Math.PI)) * 2 * Math.PI;
        const aim = near + (still.matches ? -.3 : -.12 + Math.sin(t / 2600) * .4);
        active.turn += (aim - active.turn) * .035;
      }
    }
    settle(still.matches);
    day += (dayGoal - day) * (still.matches ? 1 : .05);
    light(still.matches ? 1 : 1 + Math.sin(t / 130) * .05 + Math.sin(t / 310) * .06);
    renderer.render(scene, camera);
    if (!still.matches || held || Math.abs(active.spin) > .0004 || t < settleUntil) wake();
  }
  let settleUntil = performance.now() + 2500;
  function wake() { if (!raf && seen && !paused && !gone && !document.hidden) raf = requestAnimationFrame(frame); }

  function select(key, quiet) {
    const p = packs.find(q => q.key === key);
    if (!p || p === active) return;
    const i = order.indexOf(p);
    [order[0], order[i]] = [order[i], order[0]];
    active.spin = 0;
    active.turn = Math.atan2(Math.sin(active.turn), Math.cos(active.turn));
    active.away = -9; p.group.position.x = 6; active = p;
    if (!still.matches) p.turn -= Math.PI * 2;
    idleFrom = 0; settleUntil = performance.now() + 2500;
    if (!quiet) onSelect?.(key);
    wake();
  }

  const ray = new Raycaster(), at = new Vector2();
  const hit = e => {
    const r = canvas.getBoundingClientRect();
    at.set((e.clientX - r.left) / r.width * 2 - 1, 1 - (e.clientY - r.top) / r.height * 2);
    ray.setFromCamera(at, camera);
    const found = ray.intersectObjects(packs.map(p => p.mesh))[0];
    return found && packs.find(p => p.mesh === found.object);
  };
  canvas.addEventListener('pointerdown', e => {
    const p = hit(e);
    if (!p) return;
    if (p !== active) select(p.key);
    held = {x: e.clientX, t: e.timeStamp};
    active.spin = 0;
    canvas.setPointerCapture(e.pointerId);
    canvas.classList.add('held');
    wake();
  });
  canvas.addEventListener('pointermove', e => {
    if (!held) { canvas.style.cursor = hit(e) ? 'grab' : ''; return; }
    const dx = e.clientX - held.x, dt = Math.max(8, e.timeStamp - held.t);
    active.turn += dx * .011;
    active.spin = dx * .011 / dt * .8;
    held = {x: e.clientX, t: e.timeStamp};
  });
  const drop = e => {
    if (!held) return;
    if (still.matches || e.timeStamp - held.t > 90) active.spin = 0;
    held = null;
    idleFrom = performance.now() + 2600; settleUntil = idleFrom + 2500;
    canvas.classList.remove('held');
    wake();
  };
  canvas.addEventListener('pointerup', drop);
  canvas.addEventListener('pointercancel', drop);
  canvas.addEventListener('keydown', e => {
    const d = {ArrowLeft: -1, ArrowRight: 1}[e.key];
    if (!d) return;
    e.preventDefault();
    active.turn += d * .35;
    idleFrom = performance.now() + 3500; settleUntil = idleFrom + 2500;
    wake();
  });
  const sizes = new ResizeObserver(size), views = new IntersectionObserver(([e]) => { seen = e.isIntersecting; wake(); });
  sizes.observe(canvas); views.observe(canvas);
  document.addEventListener('visibilitychange', wake);
  still.addEventListener('change', wake);
  if (!still.matches) active.turn = -Math.PI * 1.6;
  size();
  return {
    select: key => select(key, true),
    mood(to) { dayGoal = to; settleUntil = performance.now() + 2500; wake(); },
    pause() { paused = true; cancelAnimationFrame(raf); raf = 0; },
    resume() { paused = false; wake(); },
    // Frees the graphics memory when a product page closes
    dispose() {
      gone = true; cancelAnimationFrame(raf);
      sizes.disconnect(); views.disconnect();
      document.removeEventListener('visibilitychange', wake); still.removeEventListener('change', wake);
      free();
    },
  };
}
