import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

const $ = (id) => document.getElementById(id);
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const lerp = (a, b, t) => a + (b - a) * t;
const easeInOut = (t) => t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

/* ------------------------------- metadata ------------------------------- */
const GROUP_INFO = {
  body: ['白车身', 'Body-in-white', '铝密集型承载式车身骨架，26 mm 中空壁厚，带车门/鹰翼门开口、前备箱与车顶开口'],
  front_bumper: ['前保险杠总成', 'Front bumper', '前脸蒙皮、下进气格栅、导流唇、空气幕与 6 颗超声波雷达'],
  rear_bumper: ['后保险杠总成', 'Rear bumper', '后包围蒙皮、扩散器、雾灯反光条与 6 颗超声波雷达'],
  hood: ['前机舱盖', 'Hood', '铝制前舱盖、内加强骨架、铰链、锁扣与双气弹簧'],
  frunk: ['前备箱', 'Frunk', '前备箱注塑槽体、密封条、维修盖板、气弹簧与 12 V 辅助电池'],
  headlights: ['矩阵式 LED 大灯', 'Headlights', '每侧双矩阵投影单元、L 形日行灯带、转向灯与黑色灯壳'],
  taillights: ['贯穿式尾灯', 'Tail lamps', '环绕式红色灯罩、上下 LED 灯带、C 形外环、倒车灯与转向灯'],
  windshield: ['全景前风挡', 'Panoramic windshield', '单件式全景玻璃，覆盖前排头顶，带黑色陶瓷烧结边'],
  roof_applique: ['车顶中脊', 'Roof spine', '两片鹰翼门车顶玻璃之间的亮黑中脊饰板与传感器'],
  falcon_wings: ['鹰翼门', 'Falcon wing doors', '双铰链上掀式后门：侧窗、车顶玻璃、内衬、拉手、扭簧、四撑杆、线束'],
  front_doors: ['前车门', 'Front doors', '前门蒙皮、隐私玻璃、密封条、内饰板、扬声器、铰链与把手'],
  rear_doors: ['鹰翼门下段', 'Rear lower doors', '鹰翼门下段门体蒙皮、内饰板、把手与铰链'],
  liftgate: ['尾门', 'Liftgate', '尾门玻璃、尾门钣金、Tesla T 标与 PLAID 徽标'],
  liftgate_trim: ['尾门饰件', 'Liftgate trim', '主动尾翼、高位刹车灯、贯穿黑条、牌照框与倒车摄像头'],
  wheels: ['22″ 轮毂与轮胎', 'Wheels & tyres', '前 265/35 R22、后 285/35 R22；10 辐涡轮锻造轮毂、5 颗 21 mm 轮螺母'],
  brakes: ['制动系统', 'Brakes', '前 395×32 mm / 后 365×28 mm 通风打孔盘、红色卡钳、刹车片与油管'],
  suspension: ['空气悬架', 'Air suspension', '前双叉臂、后五连杆、自适应减振器、五腔空气弹簧与防倾杆'],
  subframes: ['前/后副车架', 'Subframes', '前副车架、后双电机副车架、液压衬套与安装螺栓'],
  drive_units: ['三电机驱动单元', 'Drive units', '前 250 kW 单电机 + 后 2×500 kW 双电机；逆变器、碳纤维转子、减速箱与半轴'],
  steering: ['转向系统', 'Steering', '可变传动比电动助力转向机、EPS 电机、拉杆与中间轴'],
  aero: ['底部空气动力学', 'Underbody aero', '前/后底部护板与后扩散器导流鳍片'],
  battery: ['动力电池包', 'Battery pack', '5 个模组 × 1,584 颗 18650 电芯 = 7,920 颗；110s72p，约 100 kWh，407 V'],
  seats: ['六座座舱', 'Seats', '2+2+2 白色真皮座椅：前后排电动调节、加热、通风，Alcantara 中央嵌饰'],
  dashboard: ['仪表台', 'Dashboard', '胡桃木饰条、氛围灯、出风口、数字仪表罩、转向管柱与踏板'],
  screens: ['17″ 中控屏', 'Centre touchscreen', '17 英寸 2200×1300 横向触控屏，支持左右倾斜'],
  yoke: ['Yoke 方向盘', 'Yoke', '矩形 Yoke 方向盘：真皮握把、滚轮、触控按键与 T 标'],
  console: ['中央通道', 'Consoles', '前排/第二排中央通道、无线充电板、杯架与 USB-C'],
  rear_screen: ['后排 8″ 屏', 'Rear screen', '第二排中央通道后端的 8 英寸后排娱乐/空调屏'],
  cabin_trim: ['座舱饰件', 'Cabin trim', '地毯、脚垫、安全带、内后视镜、遮阳板、A 柱饰板与氛围灯'],
  door_trims: ['门内饰板', 'Door trims', '前门与鹰翼门下段门内饰板、扶手、扬声器、车窗开关'],
  trim: ['外饰件', 'Exterior trim', '轮眉、轮拱内衬、侧裙、门把手、后视镜、雨刮、翼子板装饰与充电口'],
  cooling: ['热管理系统', 'Thermal system', '前防撞梁、散热器组、Octovalve 八通阀、超级歧管、水泵与冷却液壶'],
  charge_port: ['充电口', 'Charge port', '左后翼子板充电口：DC×2 / AC×3 / 信号针脚与充电口盖']
};

const LAYERS = [
  { id: 'exterior', zh: '车身外观', en: 'EXTERIOR', color: '#9fb4cf', groups: ['body','front_bumper','rear_bumper','hood','frunk','headlights','taillights','windshield','roof_applique','liftgate','liftgate_trim','trim','charge_port','cooling'] },
  { id: 'doors', zh: '车门与鹰翼门', en: 'DOORS', color: '#f3a64a', groups: ['front_doors','rear_doors','falcon_wings','door_trims'] },
  { id: 'cabin', zh: '座舱', en: 'CABIN', color: '#e7dfcf', groups: ['seats','dashboard','screens','yoke','console','rear_screen','cabin_trim'] },
  { id: 'battery', zh: '电池系统', en: 'BATTERY', color: '#5fd2ff', groups: ['battery'] },
  { id: 'powertrain', zh: '电驱与底盘', en: 'POWERTRAIN', color: '#ff6b5f', groups: ['drive_units','subframes','suspension','steering','aero'] },
  { id: 'wheels', zh: '车轮与制动', en: 'WHEELS', color: '#b5bec9', groups: ['wheels','brakes'] }
];
const GROUP_TO_LAYER = {};
const LAYER_BY_ID = {};
LAYERS.forEach(l => { LAYER_BY_ID[l.id] = l; l.groups.forEach(g => { GROUP_TO_LAYER[g] = l.id; }); });

const LABEL_DEFS = [
  { part: 'falcon_L_roof_glass', title: '鹰翼门 · 双铰链上掀', sub: 'FALCON WING DOOR · TORSION SPRINGS + 4 STRUTS', off: [0, 0.15, 0.05], side: 'left' },
  { part: 'seat_front_L_backrest', title: '前排座椅 · 六座布局', sub: '6-SEAT · WHITE LEATHER / ALCANTARA', off: [0, 0.16, 0.0], side: 'left' },
  { part: 'center_screen_glass', title: '17″ 中控触屏', sub: '2200 × 1300 · TILT DISPLAY', off: [0, 0.16, 0.0], side: 'left' },
  { part: 'rear_spoiler', title: '主动升降尾翼', sub: 'ACTIVE REAR SPOILER + CHMSL', off: [0, 0.10, 0.0], side: 'right' },
  { part: 'batt_module_3_cells', title: '动力电池包 · 7,920 电芯', sub: '5 MODULES · 110s72p · 407 V', off: [0, 0.12, 0.05], side: 'right' },
  { part: 'drive_rear_L_inverter_lid', title: '后置双电机 · 2 × 500 kW', sub: 'CARBON-SLEEVED ROTOR · 7.56:1', off: [0, 0.10, 0.05], side: 'left' },
  { part: 'drive_front_inverter_lid', title: '前驱动单元 · 250 kW', sub: 'INVERTER + PMSM + SINGLE-SPEED GEARBOX', off: [0, 0.10, 0.0], side: 'right' },
  { part: 'wheel_FL_rim', title: '22″ Turbine 涡轮轮毂', sub: '265/35 R22 FRONT · 285/35 R22 REAR', off: [0, 0.18, 0.0], side: 'left' },
  { part: 'brake_FL_caliper', title: '四活塞制动卡钳', sub: '395 mm VENTILATED / DRILLED ROTOR', off: [0, 0.05, 0.0], side: 'left' }
];

const PRESETS = {
  hero: { explode: 0, layers: ['exterior','doors','cabin','battery','powertrain','wheels'], labels: false, cam: [7.55, 2.35, -5.75], target: [0.0, 0.84, 0.0], fov: 27.5 },
  exploded: { explode: 1, layers: ['exterior','doors','cabin','battery','powertrain','wheels'], labels: true, cam: [7.2, 6.5, -12.6], target: [0.10, 0.26, -0.20], fov: 29.5 },
  front: { explode: 0.38, layers: ['exterior','doors','cabin','battery','powertrain','wheels'], labels: false, cam: [8.4, 2.25, -3.5], target: [1.1, 0.78, 0.0], fov: 28 },
  chassis: { explode: 1, layers: ['battery','powertrain'], labels: true, cam: [7.8, 4.4, -10.2], target: [0.05, 0.10, -0.55], fov: 30 },
  battery: { explode: 1, layers: ['battery'], labels: true, cam: [3.95, 2.65, -5.85], target: [0.15, -0.42, -1.32], fov: 30 },
  cabin: { explode: 0.68, layers: ['cabin','door_trims'], labels: false, cam: [4.65, 3.2, -5.95], target: [-0.12, 0.92, 0.12], fov: 33 }
};

/* --------------------------------- state -------------------------------- */
const state = {
  explode: 0, explodeTarget: 0, explodeTween: null,
  preset: 'hero',
  enabled: new Set(LAYERS.map(l => l.id)),
  labels: true, rotate: false, wire: false,
  selected: null, hovered: null,
  libraryLayer: 'all', query: '',
  camTween: null,
  visibleMeshes: [],
  modelReady: false
};
let manifest = [];
const metaByName = new Map();
const parts = [];
const partByName = new Map();
const labels = [];

/* ------------------------------- renderer ------------------------------- */
const canvas = $('scene');
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' });
renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.06;
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFShadowMap;

const scene = new THREE.Scene();
scene.fog = new THREE.FogExp2(0x07090c, 0.0095);
const camera = new THREE.PerspectiveCamera(28, window.innerWidth / window.innerHeight, 0.04, 160);
camera.position.set(6.35, 1.98, -4.85);

const controls = new OrbitControls(camera, canvas);
controls.target.set(0, 0.82, 0);
controls.enableDamping = true;
controls.dampingFactor = 0.065;
controls.rotateSpeed = 0.72;
controls.zoomSpeed = 0.9;
controls.panSpeed = 0.8;
controls.minDistance = 0.35;
controls.maxDistance = 34;
controls.minPolarAngle = 0.05;
controls.maxPolarAngle = Math.PI * 0.495;
controls.autoRotateSpeed = 0.55;
controls.update();
controls.addEventListener('start', () => { state.camTween = null; });

const pmrem = new THREE.PMREMGenerator(renderer);
const envRT = pmrem.fromScene(new RoomEnvironment(), 0.04);
scene.environment = envRT.texture;
scene.environmentIntensity = 0.62;

const hemi = new THREE.HemisphereLight(0xc6d8ff, 0x10131a, 0.55);
scene.add(hemi);
const key = new THREE.DirectionalLight(0xfff3e2, 3.1);
key.position.set(8.5, 12.5, -7.5);
key.castShadow = true;
key.shadow.mapSize.set(2048, 2048);
key.shadow.camera.left = -8; key.shadow.camera.right = 8;
key.shadow.camera.top = 8; key.shadow.camera.bottom = -8;
key.shadow.camera.near = 1; key.shadow.camera.far = 40;
key.shadow.bias = -0.0004;
key.shadow.normalBias = 0.025;
key.target.position.set(0.2, 0.6, -0.3);
scene.add(key); scene.add(key.target);
const fill = new THREE.DirectionalLight(0x9fc6ff, 1.25);
fill.position.set(-9, 5, 8);
fill.target.position.set(0, 0.8, 0);
scene.add(fill); scene.add(fill.target);
const rim = new THREE.DirectionalLight(0xffffff, 0.85);
rim.position.set(-5, 4, -10);
rim.target.position.set(0, 0.9, 0);
scene.add(rim); scene.add(rim.target);

/* ground + grid */
const groundMat = new THREE.ShadowMaterial({ opacity: 0.36 });
const ground = new THREE.Mesh(new THREE.PlaneGeometry(90, 90), groundMat);
ground.rotation.x = -Math.PI / 2;
ground.receiveShadow = true;
scene.add(ground);
const grid = new THREE.GridHelper(64, 64, 0x51647d, 0x202c3b);
grid.material.transparent = true;
grid.material.opacity = 0.42;
grid.material.depthWrite = false;
scene.add(grid);

/* helpers */
const selectionBox = new THREE.Box3Helper(new THREE.Box3(), 0xff3b30);
selectionBox.material.depthTest = false;
selectionBox.material.transparent = true;
selectionBox.material.opacity = 0.95;
selectionBox.renderOrder = 20;
selectionBox.visible = false;
scene.add(selectionBox);
const hoverBox = new THREE.Box3Helper(new THREE.Box3(), 0x7fd4ff);
hoverBox.material.depthTest = false;
hoverBox.material.transparent = true;
hoverBox.material.opacity = 0.8;
hoverBox.renderOrder = 19;
hoverBox.visible = false;
scene.add(hoverBox);

/* ------------------------------ UI construction ------------------------- */
function layerCount(layerId) {
  let n = 0;
  for (const p of manifest) if (GROUP_TO_LAYER[p.group] === layerId) n++;
  return n;
}
function buildLayersUI() {
  const wrap = $('layers');
  wrap.innerHTML = '';
  for (const l of LAYERS) {
    const label = document.createElement('label');
    label.className = 'layer';
    const cb = document.createElement('input');
    cb.type = 'checkbox'; cb.checked = true; cb.dataset.layer = l.id;
    cb.addEventListener('change', () => {
      if (cb.checked) state.enabled.add(l.id); else state.enabled.delete(l.id);
      if (state.enabled.size === 0) { state.enabled.add(l.id); cb.checked = true; showToast('至少保留一个结构层'); }
      updateVisibility();
    });
    const box = document.createElement('span'); box.className = 'box'; box.style.setProperty('--dot', l.color);
    const name = document.createElement('span'); name.className = 'lname'; name.textContent = l.zh;
    const cnt = document.createElement('span'); cnt.className = 'count'; cnt.textContent = String(layerCount(l.id));
    label.appendChild(cb); label.appendChild(box); label.appendChild(name); label.appendChild(cnt);
    wrap.appendChild(label);
  }
}
function syncLayerCheckboxes() {
  document.querySelectorAll('.layer input').forEach(cb => { cb.checked = state.enabled.has(cb.dataset.layer); });
}
function groupZh(group) { return (GROUP_INFO[group] || [group])[0]; }
function buildChips() {
  const wrap = $('chips');
  wrap.innerHTML = '';
  const defs = [['all', '全部']].concat(LAYERS.map(l => [l.id, l.zh]));
  for (const [id, zh] of defs) {
    const b = document.createElement('button');
    b.className = 'chip' + (state.libraryLayer === id ? ' active' : '');
    b.textContent = zh;
    b.addEventListener('click', () => { state.libraryLayer = id; buildChips(); renderLibrary(); });
    wrap.appendChild(b);
  }
}
function renderLibrary() {
  const list = $('part-list');
  const q = state.query.trim().toLowerCase();
  const tokens = q.split(/\s+/).filter(Boolean);
  const filtered = manifest.filter(p => {
    if (state.libraryLayer !== 'all' && GROUP_TO_LAYER[p.group] !== state.libraryLayer) return false;
    if (!tokens.length) return true;
    const hay = (p.name + ' ' + p.desc + ' ' + p.group + ' ' + groupZh(p.group) + ' ' + (GROUP_INFO[p.group] ? GROUP_INFO[p.group][1] : '') + ' ' + p.mat).toLowerCase();
    return tokens.every(t => hay.includes(t));
  });
  $('search-count').textContent = filtered.length + ' / ' + manifest.length;
  list.innerHTML = '';
  const maxRows = 120;
  for (const p of filtered.slice(0, maxRows)) {
    const row = document.createElement('div');
    row.className = 'part-row' + (state.selected && state.selected.name === p.name ? ' selected' : '');
    const layer = LAYER_BY_ID[GROUP_TO_LAYER[p.group]] || LAYERS[0];
    row.innerHTML = '<span class="dot" style="--dot:' + layer.color + '"></span><span class="nm">' + p.name + '</span><span class="grp">' + groupZh(p.group) + '</span>';
    row.addEventListener('click', () => { const part = partByName.get(p.name); if (part) { selectPart(part, true); setTab('info'); } });
    list.appendChild(row);
  }
  if (!filtered.length) {
    const d = document.createElement('div');
    d.style.cssText = 'padding:18px 6px;color:var(--dim);font-size:12px;text-align:center';
    d.textContent = '没有匹配的零件，试试 battery / brake / 翼门 / seat';
    list.appendChild(d);
  } else if (filtered.length > maxRows) {
    const d = document.createElement('div');
    d.style.cssText = 'padding:10px 6px;color:var(--dim);font-size:11px;text-align:center';
    d.textContent = '还有 ' + (filtered.length - maxRows) + ' 个结果，请缩小关键词';
    list.appendChild(d);
  }
}
function setTab(name) {
  state.tab = name;
  document.querySelectorAll('.tab').forEach(t => t.classList.toggle('active', t.dataset.tab === name));
  $('tab-info').classList.toggle('hidden', name !== 'info');
  $('tab-library').classList.toggle('hidden', name !== 'library');
}
function updateExplodeUI() {
  const pct = Math.round(state.explode * 100);
  $('explode-readout').textContent = pct + '%';
  const sl = $('explode-slider');
  if (document.activeElement !== sl || Math.abs(Number(sl.value) - pct) > 1) sl.value = String(pct);
  sl.style.setProperty('--p', pct + '%');
}

/* -------------------------------- loading ------------------------------- */
async function init() {
  try {
    manifest = await (await fetch('../assets/manifest.json')).json();
  } catch (e) {
    manifest = [];
  }
  manifest.forEach(p => metaByName.set(p.name, p));
  buildLayersUI();
  buildChips();
  renderLibrary();
  $('stat-parts').textContent = String(manifest.length);
  const loader = new GLTFLoader();
  loader.load('../assets/model.glb', onModelLoaded, (ev) => {
    if (ev.total) {
      const pct = Math.round(clamp(ev.loaded / ev.total, 0, 1) * 100);
      $('loader-fill').style.width = pct + '%';
      $('loader-pct').textContent = pct + '%';
    } else {
      const mb = (ev.loaded / 1048576).toFixed(1);
      $('loader-pct').textContent = mb + ' MB';
      $('loader-fill').style.width = Math.min(95, ev.loaded / 700000) + '%';
    }
  }, (err) => {
    console.error(err);
    $('loader-pct').textContent = '模型加载失败，请通过本地 HTTP 服务器打开 viewer';
  });
}

function onModelLoaded(gltf) {
  const model = gltf.scene;
  model.updateMatrixWorld(true);
  scene.add(model);

  const corners = [new THREE.Vector3(), new THREE.Vector3(), new THREE.Vector3(), new THREE.Vector3(), new THREE.Vector3(), new THREE.Vector3(), new THREE.Vector3(), new THREE.Vector3()];
  model.traverse(obj => {
    if (!obj.isMesh) return;
    const meta = metaByName.get(obj.name);
    if (!meta) return;
    const geo = obj.geometry;
    if (!geo.boundingBox) geo.computeBoundingBox();
    const bb = geo.boundingBox;
    const box0 = new THREE.Box3();
    let ci = 0;
    for (let ix = 0; ix < 2; ix++) for (let iy = 0; iy < 2; iy++) for (let iz = 0; iz < 2; iz++) {
      const v = corners[ci++];
      v.set(ix ? bb.max.x : bb.min.x, iy ? bb.max.y : bb.min.y, iz ? bb.max.z : bb.min.z).applyMatrix4(obj.matrixWorld);
      box0.expandByPoint(v);
    }
    const center0 = box0.getCenter(new THREE.Vector3());
    const sizeV = box0.getSize(new THREE.Vector3());
    const exp = new THREE.Vector3(meta.explode[0], meta.explode[2], -meta.explode[1]);
    const layer = GROUP_TO_LAYER[meta.group] || 'exterior';
    const part = {
      name: obj.name, meta, object: obj, basePos: obj.position.clone(), box0, center0, exp, layer,
      size: Math.max(sizeV.x, sizeV.y, sizeV.z), radius: sizeV.length() * 0.5
    };
    // shadows + material tweaks
    obj.castShadow = true;
    obj.receiveShadow = true;
    obj.frustumCulled = true;
    const mats = Array.isArray(obj.material) ? obj.material : [obj.material];
    mats.forEach(m => {
      m.envMapIntensity = 1.05;
      if (m.isMeshPhysicalMaterial) {
        if (m.clearcoat !== undefined) m.clearcoat = Math.min(1, m.clearcoat + 0.05);
      }
      // don't let glass-like parts cast harsh opaque shadows
      if (m.transmission && m.transmission > 0.25) obj.castShadow = false;
    });
    obj.userData.part = part;
    parts.push(part);
    partByName.set(part.name, part);
  });

  // labels
  const labelWrap = $('labels');
  LABEL_DEFS.forEach(def => {
    const part = partByName.get(def.part);
    if (!part) return;
    const world0 = part.box0.getCenter(new THREE.Vector3());
    world0.x += def.off[0] || 0; world0.y += def.off[1] || 0; world0.z += def.off[2] || 0;
    const el = document.createElement('div');
    el.className = 'callout' + (def.side === 'right' ? ' right' : '');
    el.innerHTML = '<div class="dot"></div><div class="line"></div><div class="box"><b>' + def.title + '</b><span>' + def.sub + '</span></div>';
    labelWrap.appendChild(el);
    labels.push({ def, part, world0, el });
  });

  updateVisibility();
  state.modelReady = true;
  applyPreset('hero', true);
  $('loader-fill').style.width = '100%';
  $('loader-pct').textContent = '100%';
  setTimeout(() => $('loader').classList.add('done'), 220);
}

/* ----------------------------- explosion logic -------------------------- */
function setExplosion(v, animate) {
  v = clamp(v, 0, 1);
  state.explodeTarget = v;
  if (animate) {
    state.explodeTween = { from: state.explode, to: v, start: performance.now(), dur: 950 };
  } else {
    state.explodeTween = null;
    state.explode = v;
    onExplosionChanged();
  }
}
function onExplosionChanged() {
  const f = state.explode;
  for (const p of parts) {
    p.object.position.copy(p.basePos).addScaledVector(p.exp, f);
  }
  const gy = -1.14 * f;
  ground.position.y = gy;
  grid.position.y = gy + 0.004;
  key.target.position.set(0.2, 0.6 - 0.9 * f, -0.3 - 0.5 * f);
  key.target.updateMatrixWorld();
  updateExplodeUI();
  refreshHelpers();
}
function updateVisibility() {
  const vis = [];
  for (const p of parts) {
    p.object.visible = state.enabled.has(p.layer);
    if (p.object.visible) vis.push(p.object);
  }
  state.visibleMeshes = vis;
  if (state.selected && !state.selected.object.visible) clearSelection();
  if (state.hovered && !state.hovered.object.visible) { state.hovered = null; hoverBox.visible = false; }
  refreshHelpers();
}

/* ------------------------------ camera tween ---------------------------- */
function flyTo(pos, target, fov, dur) {
  const p1 = Array.isArray(pos) ? new THREE.Vector3(pos[0], pos[1], pos[2]) : pos.clone();
  const t1 = Array.isArray(target) ? new THREE.Vector3(target[0], target[1], target[2]) : target.clone();
  state.camTween = {
    p0: camera.position.clone(), p1, q0: controls.target.clone(), q1: t1,
    f0: camera.fov, f1: fov || camera.fov, start: performance.now(), dur: dur || 950
  };
}
function applyPreset(id, instant) {
  const p = PRESETS[id];
  if (!p) return;
  state.preset = id;
  document.querySelectorAll('#presets button').forEach(b => b.classList.toggle('active', b.dataset.preset === id));
  state.enabled = new Set(p.layers);
  syncLayerCheckboxes();
  updateVisibility();
  state.labels = p.labels;
  $('toggle-labels').checked = p.labels;
  if (instant) {
    state.camTween = null;
    camera.position.set(p.cam[0], p.cam[1], p.cam[2]);
    controls.target.set(p.target[0], p.target[1], p.target[2]);
    camera.fov = p.fov; camera.updateProjectionMatrix();
    controls.update();
    camera.updateMatrixWorld(true);
    setExplosion(p.explode, false);
  } else {
    flyTo(p.cam, p.target, p.fov, 1000);
    setExplosion(p.explode, true);
  }
}
function clearPresetActive() {
  state.preset = 'custom';
  document.querySelectorAll('#presets button').forEach(b => b.classList.remove('active'));
}
function focusPart(part) {
  let f = state.explode;
  if ((part.layer === 'cabin' || part.layer === 'battery' || part.layer === 'powertrain') && f < 0.35) {
    f = 0.86;
    setExplosion(f, true);
    clearPresetActive();
  }
  const c = part.center0.clone().addScaledVector(part.exp, f);
  const dir = new THREE.Vector3(0.50, 0.56, -0.62).normalize();
  const dist = clamp(part.size * 1.65 + 0.55, 0.75, 10.0);
  flyTo(c.clone().addScaledVector(dir, dist), c, 32, 900);
  clearPresetActive();
}

/* ------------------------------- selection ------------------------------ */
function updateInfoCard(part) {
  $('info-empty').classList.add('hidden');
  $('info-card').classList.remove('hidden');
  const gi = GROUP_INFO[part.meta.group] || [part.meta.group, part.meta.group];
  const layer = LAYER_BY_ID[part.layer] || LAYERS[0];
  $('info-group').textContent = gi[0] + ' · ' + gi[1];
  $('info-name').textContent = part.name;
  $('info-desc').textContent = part.meta.desc || ('属于 ' + gi[0] + ' / ' + gi[1]);
  $('info-layer').textContent = layer.zh + ' / ' + layer.en;
  $('info-mat').textContent = part.meta.mat;
  const e = part.meta.explode;
  $('info-vec').textContent = '(' + e[0].toFixed(2) + ', ' + e[1].toFixed(2) + ', ' + e[2].toFixed(2) + ') m';
  $('info-groupright').textContent = gi[0] + ' · ' + part.meta.group;
}
function selectPart(part, focus) {
  state.selected = part;
  updateInfoCard(part);
  refreshHelpers();
  document.querySelectorAll('.part-row').forEach(r => r.classList.toggle('selected', r.querySelector('.nm').textContent === part.name));
  if (focus) focusPart(part);
}
function clearSelection() {
  state.selected = null;
  selectionBox.visible = false;
  $('info-card').classList.add('hidden');
  $('info-empty').classList.remove('hidden');
  document.querySelectorAll('.part-row.selected').forEach(r => r.classList.remove('selected'));
}
function refreshHelpers() {
  const f = state.explode;
  if (state.selected && state.selected.object.visible) {
    selectionBox.box.copy(state.selected.box0);
    if (f !== 0) selectionBox.box.translate(state.selected.exp.clone().multiplyScalar(f));
    selectionBox.visible = true;
  } else selectionBox.visible = false;
  if (state.hovered && state.hovered.object.visible && state.hovered !== state.selected) {
    hoverBox.box.copy(state.hovered.box0);
    if (f !== 0) hoverBox.box.translate(state.hovered.exp.clone().multiplyScalar(f));
    hoverBox.visible = true;
  } else hoverBox.visible = false;
}

/* --------------------------------- toast -------------------------------- */
let toastTimer = null;
function showToast(msg) {
  const t = $('toast');
  t.textContent = msg;
  t.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.remove('show'), 1700);
}

/* ------------------------------- interaction ----------------------------- */
const raycaster = new THREE.Raycaster();
const pointerNDC = new THREE.Vector2();
const mouse = { x: 0, y: 0, dirty: false, lastRay: 0 };
let pointerDown = null;
let dragMoved = false;

function pickAt(cx, cy) {
  if (!state.visibleMeshes.length) return null;
  const rect = canvas.getBoundingClientRect();
  pointerNDC.x = ((cx - rect.left) / rect.width) * 2 - 1;
  pointerNDC.y = -((cy - rect.top) / rect.height) * 2 + 1;
  raycaster.setFromCamera(pointerNDC, camera);
  const hits = raycaster.intersectObjects(state.visibleMeshes, false);
  return hits.length ? hits[0].object.userData.part : null;
}
canvas.addEventListener('pointerdown', (e) => {
  pointerDown = { x: e.clientX, y: e.clientY, b: e.button };
  dragMoved = false;
  state.camTween = null;
});
canvas.addEventListener('pointermove', (e) => {
  mouse.x = e.clientX; mouse.y = e.clientY; mouse.dirty = true;
  if (pointerDown && Math.hypot(e.clientX - pointerDown.x, e.clientY - pointerDown.y) > 5) dragMoved = true;
});
canvas.addEventListener('pointerup', (e) => {
  if (pointerDown && !dragMoved && e.button === 0) {
    const hit = pickAt(e.clientX, e.clientY);
    if (hit) selectPart(hit, false); else clearSelection();
  }
  pointerDown = null;
});
canvas.addEventListener('pointerleave', () => {
  state.hovered = null; hoverBox.visible = false; mouse.dirty = false;
});

/* UI bindings */
const slider = $('explode-slider');
slider.addEventListener('input', () => {
  const v = Number(slider.value) / 100;
  setExplosion(v, false);
  clearPresetActive();
  if (v > 0.15 && !state.labels) { state.labels = true; $('toggle-labels').checked = true; }
});
$('btn-explode').addEventListener('click', () => { applyPreset('exploded'); showToast('分解至爆炸图 · 全部 588 个零件'); });
$('btn-collapse').addEventListener('click', () => { applyPreset('hero'); showToast('合拢为整车'); });
document.querySelectorAll('#presets button').forEach(b => b.addEventListener('click', () => { applyPreset(b.dataset.preset); }));
document.querySelectorAll('.tab').forEach(t => t.addEventListener('click', () => setTab(t.dataset.tab)));
$('toggle-labels').addEventListener('change', (e) => { state.labels = e.target.checked; });
$('toggle-rotate').addEventListener('change', (e) => { state.rotate = e.target.checked; });
$('toggle-wire').addEventListener('change', (e) => {
  state.wire = e.target.checked;
  for (const p of parts) {
    const mats = Array.isArray(p.object.material) ? p.object.material : [p.object.material];
    mats.forEach(m => { m.wireframe = state.wire; });
  }
});
$('search').addEventListener('input', (e) => { state.query = e.target.value; renderLibrary(); });
$('btn-focus').addEventListener('click', () => { if (state.selected) focusPart(state.selected); });
$('btn-clear').addEventListener('click', () => clearSelection());
window.addEventListener('keydown', (e) => {
  if (e.target && (e.target.tagName === 'INPUT' && e.target.type === 'text')) {
    if (e.key === 'Escape') e.target.blur();
    return;
  }
  if (e.key === 'e' || e.key === 'E') {
    if (state.explodeTarget > 0.5) applyPreset('hero'); else applyPreset('exploded');
  } else if (e.key === 'l' || e.key === 'L') {
    state.labels = !state.labels; $('toggle-labels').checked = state.labels;
  } else if (e.key === 'r' || e.key === 'R') {
    state.rotate = !state.rotate; $('toggle-rotate').checked = state.rotate;
  } else if (e.key === 'Escape') clearSelection();
});
window.addEventListener('resize', () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
});

/* ---------------------------------- labels ------------------------------- */
const projV = new THREE.Vector3();
const safeArea = { l: 12, r: 900, t: 118, b: 880 };
function updateSafeArea() {
  const pl = $('panel-left').getBoundingClientRect();
  const pr = $('panel-right').getBoundingClientRect();
  const left = pl.width ? Math.min(pl.right + 14, window.innerWidth * 0.42) : 12;
  const right = pr.width ? Math.max(pr.left - 14, window.innerWidth * 0.58) : window.innerWidth - 12;
  safeArea.l = left; safeArea.r = right; safeArea.t = 102; safeArea.b = window.innerHeight - 34;
}
function updateLabels() {
  const show = state.labels && state.explode > 0.12;
  const placed = [];
  for (const L of labels) {
    if (!show || !L.part.object.visible) { L.el.style.display = 'none'; continue; }
    projV.copy(L.world0).addScaledVector(L.part.exp, state.explode);
    projV.project(camera);
    if (projV.z < -1 || projV.z > 1) { L.el.style.display = 'none'; continue; }
    const x = (projV.x * 0.5 + 0.5) * window.innerWidth;
    const y = (-projV.y * 0.5 + 0.5) * window.innerHeight;
    const rightSide = L.el.classList.contains('right');
    const bw = 238, bh = 44;
    const x0 = rightSide ? x - bw : x + 8;
    const y0 = y - 46;
    const rect = { x0, x1: x0 + bw, y0, y1: y0 + bh, ax: x, ay: y };
    let ok = x > safeArea.l && x < safeArea.r && y > safeArea.t && y < safeArea.b;
    if (ok) ok = rect.x0 > safeArea.l && rect.x1 < safeArea.r && rect.y0 > safeArea.t && rect.y1 < safeArea.b;
    if (ok) {
      for (const r of placed) {
        if (!(rect.x1 < r.x0 - 6 || rect.x0 > r.x1 + 6 || rect.y1 < r.y0 - 4 || rect.y0 > r.y1 + 4)) { ok = false; break; }
      }
    }
    if (!ok) { L.el.style.display = 'none'; continue; }
    placed.push(rect);
    L.el.style.display = 'block';
    L.el.style.transform = 'translate(' + x.toFixed(1) + 'px,' + y.toFixed(1) + 'px)';
  }
}

/* ---------------------------------- loop --------------------------------- */
let lastNow = performance.now();
let lastSafe = 0, lastOccl = 0;
function animate(now) {
  requestAnimationFrame(animate);
  const dt = Math.min(0.05, (now - lastNow) / 1000);
  lastNow = now;

  // explosion tween
  if (state.explodeTween) {
    const tw = state.explodeTween;
    const k = clamp((now - tw.start) / tw.dur, 0, 1);
    state.explode = lerp(tw.from, tw.to, easeInOut(k));
    if (k >= 1) state.explodeTween = null;
    onExplosionChanged();
  }
  // camera tween
  if (state.camTween) {
    const tw = state.camTween;
    const k = clamp((now - tw.start) / tw.dur, 0, 1);
    const e = easeInOut(k);
    camera.position.lerpVectors(tw.p0, tw.p1, e);
    controls.target.lerpVectors(tw.q0, tw.q1, e);
    camera.fov = lerp(tw.f0, tw.f1, e);
    camera.updateProjectionMatrix();
    if (k >= 1) state.camTween = null;
  }
  controls.autoRotate = state.rotate && !state.camTween;
  controls.update();

  // hover pick (throttled)
  if (state.modelReady && mouse.dirty && !pointerDown && now - mouse.lastRay > 85) {
    mouse.lastRay = now; mouse.dirty = false;
    const hit = pickAt(mouse.x, mouse.y);
    if (hit !== state.hovered) {
      state.hovered = hit;
      canvas.style.cursor = hit ? 'pointer' : 'grab';
      refreshHelpers();
    }
  }

  camera.updateMatrixWorld(true);
  updateLabels();
  renderer.render(scene, camera);
  if (now - lastSafe > 400) { lastSafe = now; updateSafeArea(); }
  if (now - lastOccl > 350) { lastOccl = now; $('panel-left').style.opacity = '1'; }
}

/* ---------------------------------- boot --------------------------------- */
window.__viewer = { state, applyPreset, flyTo, parts, partByName, camera, controls, selectPart, setExplosion, scene };
updateExplodeUI();
renderLibrary();
init();
requestAnimationFrame(animate);
