/* eslint-disable */
// The turntable made with the charger's 3D render (renders/interactive/src in the
// charger's project folder). Turn it, click it, and it opens. Since 2026-12-16 it
// also shows the machines of the catalog, so this file is now the one to edit.
import * as T from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';

// name: [colour, metal, roughness, uneven gloss, clear coat]
const MAT = { rim:[0xc9cbce,1,.36,.04], black:[0x202226,0,.44,.035], satin:[0x161719,0,.30,.08], yellow:[0xf2b200,0,.34,.06,1], tyre:[0x1d1d1d,0,.82,.12], grip:[0x191919,0,.62,.1], rubber:[0x191919,0,.62,.1], vinyl:[0x1b1b1c,0,.46,.1], alu:[0xd9dadb,1,.27,.12], hub:[0xd6d7d8,1,.28,.1], cast:[0xb4b5b7,1,.46,.1], zinc:[0xc4c7ca,1,.32,.12], steel:[0xaaa8a4,1,.32,.12], spoke:[0xc9c7c3,1,.24,.06], chain:[0x77736d,1,.36,.14], knurl:[0xcfd0d1,1,.42,.2], beech:[0xd8cfc4,0,.62,.06,.08], glass:[0x050506,0,.06,.03], pblack:[0x1b1b1c,0,.36,.08], pwhite:[0xe6e5e0,0,.36,.05], pgrey:[0x7d7f82,0,.4,.05], orange:[0xf06a0c,0,.18,.03], pred:[0xc01c18,0,.3,.03], wred:[0xb81d18,0,.4,.03], wblack:[0x1a1a1b,0,.42,.05], pcbg:[0x1a4f92,0,.42,.05], pcbb:[0x202225,0,.42,.05], perf:[0xb98a4c,0,.5,.05], cell:[0x3f9b5b,0,.32,.03], nylon:[0xd8d5ca,0,.46,.05], tnylon:[0x2c7a3c,0,.36,.04], copper:[0xe0a088,1,.28,.1], gold:[0xe8c56a,1,.28,.1], frame:[0x7c7f82,1,.28,.05], clear:[0xe8f2f2,0,.06,.02],
  // beans machine
  navy:[0x1a3a6b,0,.36,.06,.8], blue:[0x1b1fb4,0,.34,.06,.8], sheet:[0x9a9c9e,1,.42,.12], shaft:[0xb9bbbd,1,.34,.1], dark:[0x2a2c2f,1,.5,.1], pulley:[0x3a3c40,1,.44,.1], belt:[0x161616,0,.7,.1], motor:[0x55616e,0,.45,.06], fanw:[0xe3e3df,0,.42,.05],
  // wheelbarrow
  teal:[0x94bcb5,0,.34,.06,.8],
  // helical gear reducer: our choice of paint, the design is not built
  rpaint:[0x4b6474,0,.42,.05,.25], rshaft:[0xc6c6c8,1,.28,.08], rgear:[0xb4b5b8,1,.32,.08], rring:[0xd2d2d5,1,.2,.05], rball:[0xe2e2e5,1,.1,.02], rspace:[0xa3a4a6,1,.36,.08], rclip:[0x33363b,.7,.4,.05], rkey:[0xc3b68c,1,.34,.06], rglass:[0xc4ceca,.2,.12,.03], rcut:[0x8d8c89,0,.56,.04], rcut2:[0x4d5259,0,.56,.04] };

/**
 * How a machine stands in the studio: where its centre goes, how much room it
 * needs closed and open, how high the camera looks, from which side, and
 * where the main light hangs.
 */
// cad_v3, the adult machine: shown 1.42 times smaller, so the studio fits it.
const CHARGER = { at: [-1 / 1.42, .0202 / 1.42, -.25 / 1.42], scale: 1 / 1.42, half: [1.02, .70], grow: [.20, .20], look: [.40, .10], side: -.62, tilt: 1.28, lamp: [1.82, .86, .25], key: [-2.6, 3.6, 2.4] };

/**
 * `packed`: the model was compressed with meshopt, whose decompressor is
 * WebAssembly: only a page whose security rules allow it may load one.
 * `light`: a pale studio, for a pale page. `wheel`: the mouse wheel zooms.
 * `explode`: how each part leaves, in one straight move (`o`, from `a` to `b`)
 * or along a `path` of moves. `motion`: which parts turn, how many turns for one
 * turn of the input shaft, and the half casing that shows them at work.
 */
export async function mount(root, { glb, wood, packed = false, view = CHARGER, light = false, wheel = true, motion, explode, names, words, still = matchMedia('(prefers-reduced-motion: reduce)').matches }) {
  const gl = new T.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
  gl.setPixelRatio(Math.min(devicePixelRatio, 2)); gl.toneMapping = T.NeutralToneMapping; gl.toneMappingExposure = 1.05;
  gl.shadowMap.enabled = true; gl.shadowMap.type = T.PCFShadowMap; gl.shadowMap.autoUpdate = false;
  root.prepend(gl.domElement); const cv = gl.domElement; cv.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;touch-action:pan-y;cursor:grab;outline-offset:-4px'; 
  const scene = new T.Scene(), cam = new T.PerspectiveCamera(24, 1, .1, 30), rig = new T.Group(); scene.add(rig);

  // studio for reflections: dark room, long soft strips, weak front light
  const st = new T.Scene(), panel = (w, h, x, y, z, i, c = 0xffffff) => { const m = new T.Mesh(new T.PlaneGeometry(w, h), new T.MeshBasicMaterial({ color: new T.Color(c).multiplyScalar(i), side: T.DoubleSide })); m.position.set(x, y, z); m.lookAt(0, 0, 0); st.add(m); };
  st.add(new T.Mesh(new T.SphereGeometry(20, 24, 16), new T.MeshBasicMaterial({ color: light ? 0x6f7378 : 0x0b0d10, side: T.BackSide })));
  panel(7, 1.5, .5, 2.1, -6, 5.5, 0xe2eeff); panel(1.1, 6, -6, 2, -2.6, 13, 0xe2eeff); panel(1.1, 6, 6.2, 2, -1.2, 11, 0xfff3e6); panel(5, .5, 0, 7, -2.4, 5); panel(5, 3, -3.6, 2.6, 6, 3.4, 0xfffaf2); panel(1.4, 4, 5, 1.6, 4.4, 3.2, 0xe2eeff); panel(.5, 5, -2.2, 1.4, 6.4, 3.2);
  const pm = new T.PMREMGenerator(gl); scene.environment = pm.fromScene(st, .015).texture; scene.environmentIntensity = .95;

  const key = new T.DirectionalLight(0xfff8ee, 1.15); key.castShadow = true; key.shadow.mapSize.set(2048, 2048); key.shadow.radius = 5; key.shadow.bias = -.0004; key.shadow.normalBias = .004;
  Object.assign(key.shadow.camera, { left: -1.5, right: 1.5, top: 1.5, bottom: -1.5, near: .5, far: 9 }); key.position.set(...view.key); gl.shadowMap.needsUpdate = true; scene.add(key, key.target);
  const rim = new T.DirectionalLight(0xdce9ff, .7); rig.add(rim, rim.target);
  const lamp = new T.PointLight(0xffdcb0, view.lamp ? .07 : 0, 1.1, 2); if (view.lamp) lamp.position.set(...view.lamp);

  const loader = new GLTFLoader();
  if (packed) loader.setMeshoptDecoder((await import('three/examples/jsm/libs/meshopt_decoder.module.js')).MeshoptDecoder);
  // A .bin model is a gzipped GLB, unpacked here: less data, and no decoder to load.
  const model = async url => { if (!url.endsWith('.bin')) return loader.loadAsync(url); const r = await fetch(url); if (!r.ok) throw new Error(`${url}: ${r.status}`); return loader.parseAsync(await new Response(r.body.pipeThrough(new DecompressionStream('gzip'))).arrayBuffer(), ''); };
  const [gltf, tex] = await Promise.all([model(glb), wood ? new T.TextureLoader().loadAsync(wood) : null]);
  if (tex) { tex.colorSpace = T.SRGBColorSpace; tex.wrapS = tex.wrapT = T.RepeatWrapping; tex.anisotropy = 8; }
  const mats = {}; const mk = n => mats[n] ??= (() => {
    const [c, m, r, v, cc] = MAT[n] ?? (console.warn('no material', n), MAT.pgrey); const P = new T.MeshPhysicalMaterial({ color: c, metalness: m, roughness: r, clearcoat: cc ?? 0, clearcoatRoughness: n === 'beech' ? .2 : .06 });
    if (n === 'beech') P.map = tex; if (n === 'clear') Object.assign(P, { transparent: true, opacity: .28 });
    P.onBeforeCompile = s => { // uneven gloss, so no surface looks like plastic from a computer
      s.uniforms.uV = { value: v };
      s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vO;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvO=mat3(modelMatrix)*position;');
      s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>
varying vec3 vO; uniform float uV; float h3(vec3 p){p=fract(p*.3183+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
float n3(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(h3(i),h3(i+vec3(1,0,0)),f.x),mix(h3(i+vec3(0,1,0)),h3(i+vec3(1,1,0)),f.x),f.y),mix(mix(h3(i+vec3(0,0,1)),h3(i+vec3(1,0,1)),f.x),mix(h3(i+vec3(0,1,1)),h3(i+vec3(1,1,1)),f.x),f.y),f.z);}`)
        .replace('#include <roughnessmap_fragment>', '#include <roughnessmap_fragment>\nfloat fa=length(fwidth(vO))*150.; float q=n3(vO*22.)*.6+mix(n3(vO*150.),.5,smoothstep(.25,.9,fa))*.4; roughnessFactor=clamp(roughnessFactor+(q-.5)*2.*uV,.04,1.);');
    }; return P; })();
  const parts = {}, meshes = []; gltf.scene.updateMatrixWorld(true);
  for (const g of [...gltf.scene.children]) { const k = g.name; parts[k] = g; g.userData.home = g.position.clone(); g.traverse(o => { if (!o.isMesh) return; o.material = mk(o.name.split('__')[1]?.replace(/_\d+$/, '') ?? o.material.name); o.castShadow = o.receiveShadow = true; o.userData.g = k; meshes.push(o); }); }
  const M = new T.Group(); M.add(gltf.scene, lamp); M.position.set(...view.at); M.scale.setScalar(view.scale); scene.add(M);
  const fl = new T.Mesh(new T.CircleGeometry(3, 48), new T.ShadowMaterial({ opacity: light ? .2 : .42 })); fl.rotation.x = -Math.PI / 2; fl.receiveShadow = true; scene.add(fl);

  const oc = new OrbitControls(cam, cv); Object.assign(oc, { enableDamping: true, dampingFactor: .06, enablePan: wheel, screenSpacePanning: true, enableZoom: wheel, zoomToCursor: true, zoomSpeed: .8, minPolarAngle: .75, maxPolarAngle: 1.52, rotateSpeed: .7 });
  cv.style.touchAction = 'pan-y'; const A0 = view.side, POL = view.tilt; // same side as the opening picture
  // The shafts: every turning part has its own speed, taken from the teeth.
  const gears = Object.entries(motion?.turns ?? {}).map(([k, n]) => [parts[k], n]).filter(([p]) => p), casing = (motion?.casing ?? []).map(k => parts[k]).filter(Boolean), half = motion && parts[motion.cut];
  let inside = false, work = Boolean(motion) && !still, theta = 0; if (half) half.visible = false;
  const see = on => { inside = on; half.visible = on; for (const p of casing) p.visible = !on; if (on && view.inside) { aim = [...view.inside]; zg = 1; PG.set(0, 0, 0); spin = false; } gl.shadowMap.needsUpdate = true; };
  const time = view.time ?? [1.9, 1.5], slide = view.slide ?? [0, 0];
  let open = 0, goal = 0, spin = !still, dirty = 2, last = 0, idle = 0, vis = true; let zf = 1, zg = null, aim = null; const P = new T.Vector3(), PG = new T.Vector3(), base = new T.Vector3(), tgt = new T.Vector3(), ez = t => t * t * t * (t * (6 * t - 15) + 10), V1 = new T.Vector3();
  const radius = () => { const a = cam.aspect, w = view.half[0] + view.grow[0] * ez(open), h = view.half[1] + view.grow[1] * ez(open), f = Math.tan(cam.fov * Math.PI / 360); return Math.max(h / f, w / (f * a)) * 1.2; };
  const set = (az, pol) => { zf = Math.min(Math.max(zf, .2), 1.4); if (P.length() > .9) P.setLength(.9); const r = radius() * zf; base.set(0, view.look[0] + view.look[1] * ez(open), 0); tgt.copy(base).add(P); oc.target.copy(tgt); cam.position.set(tgt.x + r * Math.sin(pol) * Math.sin(az), tgt.y + r * Math.cos(pol), tgt.z + r * Math.sin(pol) * Math.cos(az)); cam.lookAt(tgt); };
  const read = () => { zf = cam.position.distanceTo(oc.target) / radius(); P.copy(oc.target).sub(base); }; // what the mouse or fingers did
  const size = () => { const r = root.getBoundingClientRect(); gl.setSize(r.width, r.height, false); cam.aspect = r.width / r.height; if (wheel && cam.aspect > 1.3) cam.setViewOffset(r.width, r.height, -r.width * .09, -r.height * .05, r.width, r.height); else cam.setViewOffset(r.width, r.height, 0, wheel ? -r.height * .04 : 0, r.width, r.height); cam.updateProjectionMatrix(); set(oc.getAzimuthalAngle(), oc.getPolarAngle()); dirty = 2; };
  { const r = root.getBoundingClientRect(); cam.aspect = r.width / r.height; cam.updateProjectionMatrix(); set(A0, POL); oc.update(); size(); } const ro = new ResizeObserver(size); ro.observe(root);

  const off = new AbortController(); const ui = { tip: root.querySelector('[data-tip]'), btn: root.querySelector('[data-open]'), turn: root.querySelector('[data-turn]'), zin: root.querySelector('[data-zin]'), zout: root.querySelector('[data-zout]'), home: root.querySelector('[data-home]'), inside: root.querySelector('[data-inside]'), work: root.querySelector('[data-work]') };
  const label = () => { if (ui.btn) { ui.btn.textContent = goal ? words.close : words.open; ui.btn.setAttribute('aria-pressed', !!goal); } if (ui.turn) ui.turn.textContent = spin ? words.stop : words.turn; if (ui.inside) { ui.inside.textContent = inside ? words.outside : words.inside; ui.inside.setAttribute('aria-pressed', inside); } if (ui.work) { ui.work.textContent = work ? words.gearsStop : words.gearsRun; ui.work.disabled = !inside; } };
  const toggle = () => { if (inside) see(false); goal = goal ? 0 : 1; label(); wake(); };
  let after = false; const look = () => { if (inside) see(false); else if (open > 0) { goal = 0; after = true; } else see(true); label(); wake(); }; // closes first, then shows the half casing
  ui.inside?.addEventListener('click', look, { signal: off.signal }); ui.work?.addEventListener('click', () => { work = !work; label(); wake(); }, { signal: off.signal });
  ui.btn?.addEventListener('click', toggle, { signal: off.signal }); ui.turn?.addEventListener('click', () => { spin = !spin; label(); wake(); }, { signal: off.signal });
  const zoom = k => { zg = Math.min(Math.max(zf * k, .2), 1.4); PG.copy(P); idle = performance.now() + 2500; wake(); };
  const home = () => { zg = 1; PG.set(0, 0, 0); aim = [A0, POL]; wake(); };
  ui.zin?.addEventListener('click', () => zoom(.72), { signal: off.signal }); ui.zout?.addEventListener('click', () => zoom(1 / .72), { signal: off.signal }); ui.home?.addEventListener('click', home, { signal: off.signal });
  cv.tabIndex = 0; cv.addEventListener('keydown', e => { const k = { '+': .72, '=': .72, '-': 1 / .72 }[e.key]; if (k) zoom(k); else if (e.key === '0') home(); else if (e.key === 'Enter' || e.key === ' ') toggle(); else return; e.preventDefault(); });
  const ray = new T.Raycaster(), pt = new T.Vector2(), hit = e => { const r = cv.getBoundingClientRect(); pt.set((e.clientX - r.left) / r.width * 2 - 1, 1 - (e.clientY - r.top) / r.height * 2); ray.setFromCamera(pt, cam); return ray.intersectObjects(inside || casing.length ? meshes.filter(m => parts[m.userData.g].visible) : meshes, false)[0]; };
  const box = new T.Box3(), near = e => hit(e) || ray.ray.intersectsBox(box.setFromObject(gltf.scene)); // gaps between tubes count too
  let dn = null, hv = 0; cv.addEventListener('pointerdown', e => { if (e.button !== 0) return; dn = [e.clientX, e.clientY]; zg = aim = null; cv.style.cursor = 'grabbing'; idle = performance.now() + 2500; wake(); });
  addEventListener('pointerup', e => { if (dn && e.button === 0) { const still_ = Math.hypot(e.clientX - dn[0], e.clientY - dn[1]) < 6; dn = null; cv.style.cursor = 'grab'; if (still_ && e.target === cv && near(e)) toggle(); } }, { signal: off.signal });
  cv.addEventListener('pointermove', e => { if (dn || e.pointerType === 'touch' || performance.now() - hv < 70) return; hv = performance.now(); const h = hit(e); cv.style.cursor = h || near(e) ? 'pointer' : 'grab'; if (!ui.tip) return; ui.tip.hidden = !h; if (h) { ui.tip.textContent = names[h.object.userData.g] ?? ''; const r = root.getBoundingClientRect(); ui.tip.style.transform = `translate(${e.clientX - r.left + 14}px,${e.clientY - r.top + 14}px)`; } });
  cv.addEventListener('pointerleave', () => ui.tip && (ui.tip.hidden = true)); oc.addEventListener('change', () => { dirty = 2; wake(); }); oc.addEventListener('start', () => { zg = aim = null; idle = performance.now() + 2500; });
  const io = new IntersectionObserver(([e]) => { vis = e.isIntersecting; if (vis) wake(); }); io.observe(root);
  let run = 0; const wake = () => { dirty = 2; if (!run) { last = performance.now(); run = requestAnimationFrame(tick); } };
  const top = Math.min(devicePixelRatio, 2); let q = top, sum = 0, cnt = 0; const pace = dt => { sum += dt; if (++cnt < 20) return; const f = cnt / sum; sum = cnt = 0; const n = f < 26 ? Math.max(.7, q * .8) : f > 52 ? Math.min(top, q * 1.12) : q; if (Math.abs(n - q) > .01) { q = n; gl.setPixelRatio(q); size(); } };
  const stats = { frames: 0, ms: 0 };
  function tick(now) {
    run = 0; if (!vis) return; const dt = Math.min((now - last) / 1000, .1); last = now; stats.frames++; stats.ms += dt * 1000; stats.q = q; pace(dt);
    oc.update(); read();
    if (zg !== null) { zf += (zg - zf) * Math.min(1, dt * 9); P.lerp(PG, Math.min(1, dt * 9)); if (Math.abs(zg - zf) < .002 && P.distanceTo(PG) < .001) { zf = zg; P.copy(PG); zg = null; } dirty = 2; }
    if (open !== goal) { open = still ? goal : goal > open ? Math.min(goal, open + dt / time[0]) : Math.max(goal, open - dt / time[1]); dirty = 2; gl.shadowMap.needsUpdate = true;
      for (const k in parts) { const e = explode[k]; if (!e) continue; if (e.path) { const at = parts[k].position.copy(parts[k].userData.home); for (const [a, b, o] of e.path) at.addScaledVector(V1.set(...o), ez(Math.min(Math.max((open - a) / (b - a), 0), 1))); continue; } const f = ez(Math.min(Math.max((open - e.a) / (e.b - e.a), 0), 1)); parts[k].position.copy(parts[k].userData.home).addScaledVector(new T.Vector3(...e.o), f); } lamp.intensity = (view.lamp ? .07 : 0) * (1 - ez(open)); M.position.set(view.at[0] + slide[0] * ez(open), view.at[1], view.at[2] + slide[1] * ez(open)); if (!open && after) { after = false; see(true); label(); } }
    if (inside && work) { theta += Math.min(dt * motion.rpm * Math.PI / 30, .07); for (const [p, n] of gears) p.rotation.x = theta * n; dirty = Math.max(dirty, 1); } // .07 rad: under a third of a tooth, or the wheels would seem to turn backwards
    const go = spin && !dn && now > idle && !aim; let az = oc.getAzimuthalAngle(), pol = oc.getPolarAngle(); if (go) az += dt * .22;
    if (aim) { let d = (aim[0] - az) % (2 * Math.PI); if (d > Math.PI) d -= 2 * Math.PI; if (d < -Math.PI) d += 2 * Math.PI; const k = Math.min(1, dt * 6); az += d * k; pol += (aim[1] - pol) * k; if (Math.abs(d) < .002 && Math.abs(aim[1] - pol) < .002) aim = null; dirty = 2; }
    set(az, pol);
    if (go || dirty > 0) { // the studio stays with the camera, as on a turntable: light slides over the machine
      const d = cam.rotation; scene.environmentRotation.set(0, az, 0); rig.rotation.y = az; rim.position.set(.8, 2.0, -3.4); gl.render(scene, cam); dirty--; }
    if (!run && (go || dirty > 0 || open !== goal || dn || spin || (inside && work) || zg !== null || aim)) run = requestAnimationFrame(tick); else if (q < top) { gl.setPixelRatio(top); size(); gl.render(scene, cam); q = top; }
  }
  // With the wheel on, a plain scroll still moves the page; Ctrl + scroll or a pinch zooms.
  if (wheel) root.addEventListener('wheel', e => { if (!e.ctrlKey && !e.metaKey) e.stopPropagation(); }, { capture: true, signal: off.signal });
  // Pale studio on demand: a brighter room, so the black steel keeps its shape.
  const lb = root.querySelector('[data-light]'), hemi = new T.HemisphereLight(0xffffff, 0xdfe3e8, 0); scene.add(hemi);
  const lit = on => { root.toggleAttribute('data-lit', on); lb.textContent = on ? words.dark : words.light; hemi.intensity = on ? 2.6 : 0; key.intensity = on ? 2.4 : 1.15; rim.intensity = on ? 1.6 : .7; scene.environmentIntensity = on ? 1.25 : .95; fl.material.opacity = on ? .22 : .42; wake(); };
  lb?.addEventListener('click', () => lit(!root.hasAttribute('data-lit')), { signal: off.signal }); if (lb && root.hasAttribute('data-lit')) lit(true);
  label(); wake(); root.dataset.ready = '1';
  // Leaving the page gives the graphics memory back.
  const dispose = () => { vis = false; cancelAnimationFrame(run); off.abort(); ro.disconnect(); io.disconnect(); oc.dispose(); pm.dispose(); gl.dispose(); gl.forceContextLoss(); cv.remove(); delete root.dataset.ready; };
  return { dispose, toggle, home, look, state: () => ({ open, goal, spin, inside, work, theta, angles: gears.map(([p, n]) => [p.name, n, p.rotation.x]) }) };
}
