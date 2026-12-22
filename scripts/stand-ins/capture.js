// Stand-in frames from the web model. See serve.mjs. The studio copies the
// site's viewer (src/components/machine3d/viewer.js, `light` mode) so the frames
// look like the 3D view the visitor turns, but on white like the charger renders.
import * as T from "three";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";

const cfg = await (await fetch("/shots.json")).json();
const { glb, explode, paint } = cfg;

const gl = new T.WebGLRenderer({ canvas: document.getElementById("out"), antialias: true, preserveDrawingBuffer: true });
gl.setPixelRatio(1); gl.toneMapping = T.NeutralToneMapping; gl.toneMappingExposure = 1.05;
gl.shadowMap.enabled = true; gl.shadowMap.type = T.PCFSoftShadowMap; gl.setClearColor(0xffffff, 1);
const scene = new T.Scene(), cam = new T.PerspectiveCamera(24, 1, 0.05, 40);

// the viewer's studio: long soft strips, for reflections
const st = new T.Scene();
const panel = (w, h, x, y, z, i, c = 0xffffff) => { const m = new T.Mesh(new T.PlaneGeometry(w, h), new T.MeshBasicMaterial({ color: new T.Color(c).multiplyScalar(i), side: T.DoubleSide })); m.position.set(x, y, z); m.lookAt(0, 0, 0); st.add(m); };
st.add(new T.Mesh(new T.SphereGeometry(20, 24, 16), new T.MeshBasicMaterial({ color: 0x6f7378, side: T.BackSide })));
panel(7, 1.5, .5, 2.1, -6, 5.5, 0xe2eeff); panel(1.1, 6, -6, 2, -2.6, 13, 0xe2eeff); panel(1.1, 6, 6.2, 2, -1.2, 11, 0xfff3e6); panel(5, .5, 0, 7, -2.4, 5); panel(5, 3, -3.6, 2.6, 6, 3.4, 0xfffaf2); panel(1.4, 4, 5, 1.6, 4.4, 3.2, 0xe2eeff); panel(.5, 5, -2.2, 1.4, 6.4, 3.2);
const pm = new T.PMREMGenerator(gl); scene.environment = pm.fromScene(st, .015).texture; scene.environmentIntensity = .95;

const key = new T.DirectionalLight(0xfff8ee, 1.15); key.castShadow = true; key.shadow.mapSize.set(4096, 4096); key.shadow.radius = 6; key.shadow.bias = -.0004; key.shadow.normalBias = .004;
scene.add(key, key.target);
const rim = new T.DirectionalLight(0xdce9ff, .7); scene.add(rim, rim.target);

// materials: [colour, metal, roughness, uneven gloss, clear coat]
const mats = {};
const mk = (n) => mats[n] ??= (() => {
  const [c, m, r, v, cc] = paint[n] ?? paint.zinc;
  const P = new T.MeshPhysicalMaterial({ color: new T.Color(c), metalness: m, roughness: r, clearcoat: cc ?? 0, clearcoatRoughness: .3 });
  P.onBeforeCompile = (s) => {
    s.uniforms.uV = { value: v };
    s.vertexShader = s.vertexShader.replace("#include <common>", "#include <common>\nvarying vec3 vO;").replace("#include <begin_vertex>", "#include <begin_vertex>\nvO=mat3(modelMatrix)*position;");
    s.fragmentShader = s.fragmentShader.replace("#include <common>", `#include <common>
varying vec3 vO; uniform float uV; float h3(vec3 p){p=fract(p*.3183+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
float n3(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(h3(i),h3(i+vec3(1,0,0)),f.x),mix(h3(i+vec3(0,1,0)),h3(i+vec3(1,1,0)),f.x),f.y),mix(mix(h3(i+vec3(0,0,1)),h3(i+vec3(1,0,1)),f.x),mix(h3(i+vec3(0,1,1)),h3(i+vec3(1,1,1)),f.x),f.y),f.z);}`)
      .replace("#include <roughnessmap_fragment>", "#include <roughnessmap_fragment>\nfloat q=n3(vO*22.)*.6+n3(vO*150.)*.4; roughnessFactor=clamp(roughnessFactor+(q-.5)*2.*uV,.04,1.);");
  };
  return P;
})();

const gltf = await new GLTFLoader().loadAsync(glb);
const parts = {};
for (const g of [...gltf.scene.children]) {
  parts[g.name] = g; g.userData.home = g.position.clone();
  g.traverse((o) => { if (o.isMesh) { o.material = mk(o.name.split("__")[1]?.replace(/_\d+$/, "") ?? "zinc"); o.castShadow = o.receiveShadow = true; } });
}
scene.add(gltf.scene);
const box = new T.Box3().setFromObject(gltf.scene), size = box.getSize(new T.Vector3()), mid = box.getCenter(new T.Vector3());
const floor = new T.Mesh(new T.PlaneGeometry(40, 40), new T.ShadowMaterial({ opacity: .2 }));
floor.rotation.x = -Math.PI / 2; floor.position.y = box.min.y; floor.receiveShadow = true; scene.add(floor);
window.model = { size: size.toArray(), mid: mid.toArray(), min: box.min.toArray(), parts: Object.keys(parts) };

const ez = (t) => t * t * t * (t * (6 * t - 15) + 10);
function pose(open, hide = []) {
  for (const k in parts) {
    parts[k].visible = !hide.includes(k);
    const e = explode[k]; if (!e) continue;
    const f = ez(Math.min(Math.max((open - e.a) / (e.b - e.a), 0), 1));
    parts[k].position.copy(parts[k].userData.home).addScaledVector(new T.Vector3(...e.o), f);
  }
}

/** A shot: target as a fraction of the box (0..1 on each axis), camera by azimuth, polar angle and distance in box diagonals. */
function render(s) {
  pose(s.open ?? 0, s.hide);
  gl.setSize(s.w, s.h, false); cam.aspect = s.w / s.h; cam.fov = s.fov ?? 24;
  const t = new T.Vector3(...(s.target ?? [.5, .5, .5])).multiply(size).add(box.min);
  const r = (s.dist ?? 1.6) * size.length();
  cam.position.set(t.x + r * Math.sin(s.pol) * Math.sin(s.az), t.y + r * Math.cos(s.pol), t.z + r * Math.sin(s.pol) * Math.cos(s.az));
  cam.lookAt(t);
  if (s.shift) cam.setViewOffset(s.w, s.h, s.shift[0] * s.w, s.shift[1] * s.h, s.w, s.h); else cam.clearViewOffset();
  cam.updateProjectionMatrix();
  const kaz = s.az + (cfg.keyTurn ?? .9);
  key.position.set(mid.x + 6 * Math.sin(kaz), mid.y + 7, mid.z + 6 * Math.cos(kaz)); key.target.position.copy(mid);
  const sc = key.shadow.camera, d = size.length() * 1.2; Object.assign(sc, { left: -d, right: d, top: d, bottom: -d, near: .1, far: 30 }); sc.updateProjectionMatrix();
  rim.position.set(mid.x - 5 * Math.sin(s.az), mid.y + 3, mid.z - 5 * Math.cos(s.az)); rim.target.position.copy(mid);
  scene.environmentRotation.set(0, s.az, 0);
  gl.shadowMap.needsUpdate = true; gl.render(scene, cam);
}

async function save(s) {
  const k = cfg.scale ?? 1; // drawn larger, then reduced: smoother edges
  render({ ...s, w: s.w * k, h: s.h * k });
  await fetch(`/save?name=${s.name}`, { method: "POST", body: gl.domElement.toDataURL("image/png") });
}

const pick = document.getElementById("pick"), msg = document.getElementById("msg");
for (const s of cfg.shots) pick.add(new Option(`${s.name} (${s.w}×${s.h})`, s.name));
const current = () => cfg.shots.find((s) => s.name === pick.value);
pick.onchange = () => render(current());
document.getElementById("save").onclick = async () => { await save(current()); msg.textContent = `saved ${pick.value}`; };
document.getElementById("all").onclick = async () => { for (const s of cfg.shots) await save(s); msg.textContent = "all saved"; };
window.render = render; window.save = save; window.shots = cfg.shots;
render(cfg.shots[0]);
document.body.dataset.ready = "1";
