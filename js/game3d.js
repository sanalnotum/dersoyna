/**
 * Kar Zirvesi Matematik 3D — Gelişmiş WebGL (Three.js) 3D Kış Aksiyon Motoru (v2)
 * - Kişisel isimler kaldırıldı: 4 Kış Sporu Tarzı / Takımı (Buz Şimşeği, Kızıl Zirve, Kutup Kaşifi, Zümrüt Fırtına)
 * - Eklemli, yuvarlatılmış profesyonel 3D sporcu modelleri + senaryoya özel ekipman & animasyonlar
 * - Canlı 3D Karakter Vitrin (Preview) modu
 * - Dikey (Portrait) ve Yatay (Landscape) akıllı kamera uyarlaması
 */
window.KarZirvesi = window.KarZirvesi || {};

window.KarZirvesi.Game3D = (function () {
  const LANES = [-3.2, 0, 3.2];

  // Kişisel isimler yok — tamamen kış sporu tarzı / takım konsepti
  const STYLES = {
    simsek:  { id: 'simsek',  icon: '⚡', name: 'Buz Şimşeği',    tag: 'Hız & Slalom Tarzı',  jacket: 0x0ea5e9, accent: 0xf8fafc, trim: 0xfbbf24, scarf: 0xf43f5e, helmet: 0xffffff, visor: 0x38bdf8, beanie: false },
    zirve:   { id: 'zirve',   icon: '🏔️', name: 'Kızıl Zirve',    tag: 'Cesur Dağcı Tarzı',   jacket: 0xe11d48, accent: 0xfbbf24, trim: 0xffffff, scarf: 0xfef08a, helmet: 0x1e293b, visor: 0xf59e0b, beanie: false },
    kasif:   { id: 'kasif',   icon: '🧭', name: 'Kutup Kaşifi',   tag: 'Keşif & Macera Tarzı', jacket: 0x1d4ed8, accent: 0x38bdf8, trim: 0xe2e8f0, scarf: 0xfb923c, helmet: 0x0f172a, visor: 0x22d3ee, beanie: false },
    firtina: { id: 'firtina', icon: '❄️', name: 'Zümrüt Fırtına', tag: 'Freestyle Tarzı',      jacket: 0x059669, accent: 0xf97316, trim: 0xfef08a, scarf: 0x38bdf8, helmet: 0x065f46, visor: 0xfde047, beanie: true  }
  };

  const SCENARIOS = {
    ski: {
      id: 'ski',
      name: 'Alplerde Kayak Slalom',
      short: 'Kayak Yarışı',
      desc: 'Karlı dağ yamacında slalom kapılarından geç, rampalardan 360° zıpla, soru kapılarını aç!',
      skyTop: 0x0284c7,
      fogColor: 0xdbeafe,
      groundColor: 0xf8fafc,
      actionLabel: 'ZIPLA',
      goalUnit: 'm',
      baseSpeed: 24
    },
    sled: {
      id: 'sled',
      name: 'Buzul Kızak Macerası',
      short: 'Kızak Yarışı',
      desc: 'Buzul kanyonunda aerodinamik yarış kızağıyla hızlan, buz bloklarını aş, altın yıldızları topla!',
      skyTop: 0x0369a1,
      fogColor: 0xcffafe,
      groundColor: 0xe0f2fe,
      actionLabel: 'ZIPLA',
      goalUnit: 'm',
      baseSpeed: 28
    },
    snowball: {
      id: 'snowball',
      name: 'Kartopu Savaşı Arenası',
      short: 'Kartopu Savaşı',
      desc: 'Kardan adam hedeflerini kartopuyla vur, engellerden kaç, mega bonus için soruları çöz!',
      skyTop: 0x075985,
      fogColor: 0xe0f2fe,
      groundColor: 0xf1f5f9,
      actionLabel: 'KARTOPU AT',
      goalUnit: 'm',
      baseSpeed: 21
    },
    climb: {
      id: 'climb',
      name: 'Zirve Dağ Tırmanışı',
      short: 'Dağ Tırmanışı',
      desc: 'Yuvarlanan dev kar toplarından kaçarak buz basamaklarını tırman ve 100 Puan Zirvesine ulaş!',
      skyTop: 0x1d4ed8,
      fogColor: 0xe0e7ff,
      groundColor: 0xf8fafc,
      actionLabel: 'ZIPLA',
      goalUnit: 'm İrtifa',
      baseSpeed: 22
    }
  };

  let container = null;
  let renderer = null;
  let scene = null;
  let camera = null;
  let rafId = null;
  let clock = null;
  let webglAvailable = true;

  let worldGroup = null;
  let playerGroup = null;
  let playerParts = {};
  let snowParticles = null;
  let burstParticles = [];
  let trackTiles = [];
  let entities = [];
  let playerSnowballs = [];
  let shieldMesh = null;

  // Oyun & Mod durumu
  let mode = 'backdrop'; // 'backdrop' | 'preview' | 'playing' | 'paused' | 'quiz' | 'gameover'
  let scenarioId = 'ski';
  let styleId = 'simsek';
  let laneIndex = 1;
  let targetX = 0;
  let playerX = 0;
  let playerY = 0;
  let vy = 0;
  let isJumping = false;
  let spinTimer = 0;
  let throwAnimTimer = 0;
  let sprayAccum = 0;
  let distance = 0;
  let score = 0;
  let crystals = 0;
  let targetsHit = 0;
  let hearts = 3;
  let combo = 0;
  let speed = 24;
  let boostTimer = 0;
  let shieldTimer = 0;
  let invulnTimer = 0;
  let shakeTimer = 0;
  let spawnTimer = 0;
  let gateCooldown = 8.0;
  let questionsAnswered = 0;
  let targetQuestions = 8;
  let callbacks = {};
  let animTime = 0;

  const mats = {};

  function initMaterials() {
    if (!window.THREE) return;
    mats.snow = new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.82, metalness: 0.04 });
    mats.ice = new THREE.MeshStandardMaterial({ color: 0x7dd3fc, roughness: 0.18, metalness: 0.25, transparent: true, opacity: 0.88 });
    mats.iceWall = new THREE.MeshStandardMaterial({ color: 0x38bdf8, roughness: 0.22, metalness: 0.18 });
    mats.rock = new THREE.MeshStandardMaterial({ color: 0x475569, roughness: 0.9, flatShading: true });
    mats.wood = new THREE.MeshStandardMaterial({ color: 0x78350f, roughness: 0.85 });
    mats.pine1 = new THREE.MeshStandardMaterial({ color: 0x065f46, roughness: 0.78 });
    mats.pine2 = new THREE.MeshStandardMaterial({ color: 0x047857, roughness: 0.78 });
    mats.gold = new THREE.MeshStandardMaterial({ color: 0xfbbf24, roughness: 0.22, metalness: 0.72, emissive: 0xd97706, emissiveIntensity: 0.3 });
    mats.chrome = new THREE.MeshStandardMaterial({ color: 0xe2e8f0, roughness: 0.18, metalness: 0.85 });
    mats.crystal = new THREE.MeshStandardMaterial({ color: 0x38bdf8, roughness: 0.12, metalness: 0.4, emissive: 0x0284c7, emissiveIntensity: 0.4 });
    mats.coral = new THREE.MeshStandardMaterial({ color: 0xe11d48, roughness: 0.42 });
    mats.carrot = new THREE.MeshStandardMaterial({ color: 0xf97316, roughness: 0.5 });
    mats.coal = new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.8 });
    mats.gateGlow = new THREE.MeshStandardMaterial({ color: 0xfde047, emissive: 0xf59e0b, emissiveIntensity: 0.65, transparent: true, opacity: 0.42, side: THREE.DoubleSide });
  }

  // Ekran oranına göre (Dikey / Yatay) ideal kamera FOV & konumu hesaplar
  function getAdaptiveCameraParams(isTurbo = false) {
    const w = container ? container.clientWidth : window.innerWidth;
    const h = container ? container.clientHeight : window.innerHeight;
    const aspect = w / Math.max(1, h);
    const isPortrait = aspect < 0.92;

    let baseFov = isPortrait ? Math.min(78, 62 + (0.92 - aspect) * 32) : 58;
    if (isTurbo) baseFov += 9;

    const camZ = isPortrait ? 13.4 : 10.2;
    const camY = isPortrait
      ? (scenarioId === 'climb' ? 7.2 : 6.1)
      : (scenarioId === 'climb' ? 6.0 : 5.0);

    return { aspect, isPortrait, fov: baseFov, camZ, camY };
  }

  function init(domContainer, cbs = {}) {
    container = domContainer;
    callbacks = cbs;
    if (!window.THREE) {
      webglAvailable = false;
      return false;
    }
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false, powerPreference: 'high-performance' });
    } catch (e) {
      webglAvailable = false;
      return false;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(container.clientWidth || window.innerWidth, container.clientHeight || window.innerHeight);
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    initMaterials();
    clock = new THREE.Clock();

    scene = new THREE.Scene();
    scene.background = new THREE.Color(0x0ea5e9);
    scene.fog = new THREE.FogExp2(0xdbeafe, 0.011);

    const cp = getAdaptiveCameraParams(false);
    camera = new THREE.PerspectiveCamera(cp.fov, cp.aspect, 0.1, 260);
    camera.position.set(0, cp.camY, cp.camZ);
    camera.lookAt(0, 1.5, -18);

    const hemi = new THREE.HemisphereLight(0xe0f2fe, 0x94a3b8, 0.98);
    scene.add(hemi);

    const sun = new THREE.DirectionalLight(0xfffbeb, 1.18);
    sun.position.set(22, 38, 18);
    sun.castShadow = true;
    sun.shadow.mapSize.width = 1024;
    sun.shadow.mapSize.height = 1024;
    sun.shadow.camera.near = 5;
    sun.shadow.camera.far = 120;
    sun.shadow.camera.left = -25;
    sun.shadow.camera.right = 25;
    sun.shadow.camera.top = 25;
    sun.shadow.camera.bottom = -25;
    sun.shadow.bias = -0.0005;
    sun.shadow.normalBias = 0.04;
    scene.add(sun);

    const rimLight = new THREE.DirectionalLight(0x38bdf8, 0.5);
    rimLight.position.set(-18, 14, -22);
    scene.add(rimLight);

    worldGroup = new THREE.Group();
    scene.add(worldGroup);

    buildBackdropScene();
    createSnowfall();

    window.addEventListener('resize', onResize);
    window.addEventListener('orientationchange', () => setTimeout(onResize, 120));
    if (!rafId) animate();
    return true;
  }

  function onResize() {
    if (!renderer || !camera || !container) return;
    const w = container.clientWidth || window.innerWidth;
    const h = container.clientHeight || window.innerHeight;
    const cp = getAdaptiveCameraParams(boostTimer > 0);
    camera.aspect = w / Math.max(1, h);
    camera.fov = cp.fov;
    camera.updateProjectionMatrix();
    renderer.setSize(w, h);
  }

  function clearWorld() {
    while (worldGroup.children.length > 0) {
      worldGroup.remove(worldGroup.children[0]);
    }
    trackTiles = [];
    entities = [];
    playerSnowballs = [];
    burstParticles = [];
    playerGroup = null;
    shieldMesh = null;
  }

  // ============================================================
  // PROFESYONEL EKLEMLİ 3D SPORCU MODELİ
  // ============================================================
  function createAthlete(stKey, scenKey) {
    const cfg = STYLES[stKey] || STYLES.simsek;
    const root = new THREE.Group();

    const jacketMat = new THREE.MeshStandardMaterial({ color: cfg.jacket, roughness: 0.42, metalness: 0.08 });
    const accentMat = new THREE.MeshStandardMaterial({ color: cfg.accent, roughness: 0.35, metalness: 0.15 });
    const trimMat   = new THREE.MeshStandardMaterial({ color: cfg.trim,   roughness: 0.3,  metalness: 0.4 });
    const scarfMat  = new THREE.MeshStandardMaterial({ color: cfg.scarf,  roughness: 0.65 });
    const helmetMat = new THREE.MeshStandardMaterial({ color: cfg.helmet, roughness: 0.25, metalness: 0.22 });
    const visorMat  = new THREE.MeshStandardMaterial({ color: cfg.visor,  roughness: 0.1,  metalness: 0.85, emissive: cfg.visor, emissiveIntensity: 0.2 });
    const pantsMat  = new THREE.MeshStandardMaterial({ color: 0x1e293b,   roughness: 0.72 });
    const bootMat   = new THREE.MeshStandardMaterial({ color: 0x0f172a,   roughness: 0.55 });
    const skinMat   = new THREE.MeshStandardMaterial({ color: 0xfed7aa,   roughness: 0.65 });

    const bodyPivot = new THREE.Group();
    root.add(bodyPivot);

    // 1. SENARYO ALT EKİPMANI (Kızak veya Kayak/Bacaklar)
    let leftLeg = null, rightLeg = null;
    if (scenKey === 'sled') {
      // Aerodinamik 3D Yarış Kızağı (Bobsled)
      const sledGroup = new THREE.Group();
      const hull = new THREE.Mesh(new THREE.BoxGeometry(1.16, 0.34, 2.15), jacketMat);
      hull.position.set(0, 0.36, 0.05);
      hull.castShadow = true;
      sledGroup.add(hull);

      // Yuvarlatılmış aerodinamik burun
      const nose = new THREE.Mesh(new THREE.SphereGeometry(0.58, 16, 12), accentMat);
      nose.scale.set(1.0, 0.52, 1.5);
      nose.position.set(0, 0.36, -1.08);
      sledGroup.add(nose);

      // Yan korkuluk şeritleri & arka rüzgarlık
      [-0.56, 0.56].forEach((rx) => {
        const rail = new THREE.Mesh(new THREE.CapsuleGeometry(0.07, 1.65, 6, 10), trimMat);
        rail.rotation.x = Math.PI / 2;
        rail.position.set(rx, 0.56, 0.05);
        sledGroup.add(rail);
        // Metalik kızak bıçakları
        const blade = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.14, 2.65), mats.chrome);
        blade.position.set(rx * 0.84, 0.09, -0.05);
        sledGroup.add(blade);
      });

      const spoiler = new THREE.Mesh(new THREE.BoxGeometry(1.22, 0.09, 0.32), trimMat);
      spoiler.position.set(0, 0.72, 1.02);
      spoiler.rotation.x = 0.25;
      sledGroup.add(spoiler);

      bodyPivot.add(sledGroup);
    } else {
      // Eklemli Bacaklar + Dizlik + Kış Botları
      const makeLeg = (side) => {
        const legPivot = new THREE.Group();
        legPivot.position.set(side * 0.22, 0.94, 0);

        const thigh = new THREE.Mesh(new THREE.CapsuleGeometry(0.145, 0.36, 8, 12), pantsMat);
        thigh.position.set(0, -0.22, 0);
        thigh.castShadow = true;
        legPivot.add(thigh);

        // Dizlik
        const knee = new THREE.Mesh(new THREE.SphereGeometry(0.14, 10, 8), accentMat);
        knee.position.set(0, -0.44, -0.05);
        legPivot.add(knee);

        // Alt bacak & Bot
        const shin = new THREE.Mesh(new THREE.CapsuleGeometry(0.13, 0.28, 8, 12), pantsMat);
        shin.position.set(0, -0.62, 0.02);
        legPivot.add(shin);

        const boot = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.22, 0.44), bootMat);
        boot.position.set(0, -0.82, -0.06);
        boot.castShadow = true;
        legPivot.add(boot);

        // Kavisli uçlu profesyonel yarış kayağı
        if (scenKey === 'ski') {
          const skiBody = new THREE.Mesh(new THREE.BoxGeometry(0.19, 0.05, 2.25), accentMat);
          skiBody.position.set(0, -0.92, -0.14);
          skiBody.castShadow = true;
          legPivot.add(skiBody);

          const skiStripe = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.056, 2.0), trimMat);
          skiStripe.position.set(0, -0.916, -0.12);
          legPivot.add(skiStripe);

          const skiTip = new THREE.Mesh(new THREE.BoxGeometry(0.19, 0.05, 0.36), trimMat);
          skiTip.position.set(0, -0.85, -1.36);
          skiTip.rotation.x = 0.42;
          legPivot.add(skiTip);
        }
        return legPivot;
      };
      leftLeg = makeLeg(-1);
      rightLeg = makeLeg(1);
      bodyPivot.add(leftLeg, rightLeg);
    }

    // 2. ÜST GÖVDE (Yuvarlatılmış Kış Montu + Yaka + Şerit + Sırt Ekipmanı)
    const torsoBaseY = scenKey === 'sled' ? 0.88 : 1.32;
    const upperBody = new THREE.Group();
    upperBody.position.set(0, torsoBaseY, 0);
    bodyPivot.add(upperBody);

    // Ana gövde (belden omuza atletik silindir/kapsül)
    const torso = new THREE.Mesh(new THREE.CapsuleGeometry(0.35, 0.42, 10, 16), jacketMat);
    torso.scale.set(1.08, 1.0, 0.78);
    torso.castShadow = true;
    upperBody.add(torso);

    // Göğüs & sırt yarış şeridi (kemer + V şeridi)
    const belt = new THREE.Mesh(new THREE.CylinderGeometry(0.37, 0.37, 0.12, 16), bootMat);
    belt.scale.set(1.05, 1, 0.82);
    belt.position.y = -0.26;
    upperBody.add(belt);

    const stripe = new THREE.Mesh(new THREE.BoxGeometry(0.76, 0.13, 0.56), trimMat);
    stripe.position.set(0, 0.08, 0);
    upperBody.add(stripe);

    // Kabarık kışlık mont yakası
    const collar = new THREE.Mesh(new THREE.TorusGeometry(0.26, 0.095, 10, 18), accentMat);
    collar.rotation.x = Math.PI / 2;
    collar.position.set(0, 0.4, 0);
    upperBody.add(collar);

    // Atletik Sırt Çantası + Senaryo Ekipmanı
    const pack = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.54, 0.24), accentMat);
    pack.position.set(0, 0.02, 0.34);
    pack.castShadow = true;
    upperBody.add(pack);
    const packBadge = new THREE.Mesh(new THREE.OctahedronGeometry(0.11, 0), trimMat);
    packBadge.position.set(0, 0.08, 0.48);
    upperBody.add(packBadge);

    if (scenKey === 'climb') {
      // Sırtta çapraz dağcı buz kazması!
      const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.95, 8), mats.wood);
      shaft.position.set(0, 0.12, 0.48);
      shaft.rotation.z = -0.55;
      upperBody.add(shaft);
      const pick = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.07, 0.06), mats.chrome);
      pick.position.set(0.22, 0.48, 0.48);
      pick.rotation.z = -0.55;
      upperBody.add(pick);
    } else if (scenKey === 'snowball') {
      // Sırtta 3 parlayan yedek kartopu!
      [-0.14, 0, 0.14].forEach((sx, idx) => {
        const sb = new THREE.Mesh(new THREE.SphereGeometry(0.11, 8, 8), mats.snow);
        sb.position.set(sx, 0.32 + (idx === 1 ? 0.06 : 0), 0.38);
        upperBody.add(sb);
      });
    }

    // 3. EKLEMLİ KOLLAR + ELDİVENLER + KAYAK BATONLARI
    const makeArm = (side) => {
      const armPivot = new THREE.Group();
      armPivot.position.set(side * 0.44, 0.28, 0);

      const shoulder = new THREE.Mesh(new THREE.SphereGeometry(0.15, 10, 8), accentMat);
      armPivot.add(shoulder);

      const arm = new THREE.Mesh(new THREE.CapsuleGeometry(0.11, 0.44, 8, 12), jacketMat);
      arm.position.set(side * 0.05, -0.28, -0.06);
      arm.rotation.z = side * 0.18;
      arm.rotation.x = 0.28;
      arm.castShadow = true;
      armPivot.add(arm);

      const glove = new THREE.Mesh(new THREE.SphereGeometry(0.125, 10, 8), bootMat);
      glove.position.set(side * 0.12, -0.54, -0.18);
      armPivot.add(glove);

      if (scenKey === 'ski') {
        const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.022, 1.45, 6), mats.chrome);
        pole.position.set(side * 0.16, -0.72, 0.16);
        pole.rotation.x = -0.52;
        armPivot.add(pole);
        const basket = new THREE.Mesh(new THREE.TorusGeometry(0.08, 0.02, 6, 12), trimMat);
        basket.position.set(side * 0.16, -1.25, 0.48);
        basket.rotation.x = Math.PI / 2 - 0.52;
        armPivot.add(basket);
      }
      return armPivot;
    };
    const leftArm = makeArm(-1);
    const rightArm = makeArm(1);
    upperBody.add(leftArm, rightArm);

    // 4. BAŞ + KASK / BERE + KAVİSLİ AYNASAL KAYAK GÖZLÜĞÜ
    const headGroup = new THREE.Group();
    headGroup.position.set(0, 0.72, 0);
    upperBody.add(headGroup);

    const head = new THREE.Mesh(new THREE.SphereGeometry(0.285, 16, 14), skinMat);
    head.castShadow = true;
    headGroup.add(head);

    if (cfg.beanie) {
      // Freestyle ponponlu örgü bere
      const beanie = new THREE.Mesh(new THREE.SphereGeometry(0.305, 16, 12, 0, Math.PI * 2, 0, Math.PI * 0.62), helmetMat);
      beanie.position.y = 0.03;
      headGroup.add(beanie);
      const cuff = new THREE.Mesh(new THREE.TorusGeometry(0.295, 0.055, 8, 18), accentMat);
      cuff.rotation.x = Math.PI / 2;
      cuff.position.y = 0.04;
      headGroup.add(cuff);
      const pom = new THREE.Mesh(new THREE.SphereGeometry(0.11, 10, 10), trimMat);
      pom.position.set(0, 0.36, 0.04);
      headGroup.add(pom);
    } else {
      // Aerodinamik yarış kaskı + üst şerit
      const helmet = new THREE.Mesh(new THREE.SphereGeometry(0.32, 18, 14, 0, Math.PI * 2, 0, Math.PI * 0.64), helmetMat);
      helmet.position.y = 0.02;
      helmet.castShadow = true;
      headGroup.add(helmet);
      const crest = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.12, 0.56), trimMat);
      crest.position.set(0, 0.29, 0.02);
      headGroup.add(crest);
    }

    // Kavisli aynalı kayak gözlüğü + kayış
    const goggleStrap = new THREE.Mesh(new THREE.TorusGeometry(0.305, 0.04, 6, 18), bootMat);
    goggleStrap.rotation.x = Math.PI / 2;
    goggleStrap.position.y = 0.04;
    headGroup.add(goggleStrap);

    const goggleFrame = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.18, 0.14), bootMat);
    goggleFrame.position.set(0, 0.04, -0.25);
    headGroup.add(goggleFrame);

    const goggleLens = new THREE.Mesh(new THREE.BoxGeometry(0.41, 0.13, 0.05), visorMat);
    goggleLens.position.set(0, 0.04, -0.31);
    headGroup.add(goggleLens);

    // 5. ÇOK PARÇALI RÜZGARDA DALGALANAN ATKI
    const scarfSegs = [];
    let parentSeg = upperBody;
    for (let s = 0; s < 3; s++) {
      const seg = new THREE.Group();
      seg.position.set(s === 0 ? 0.16 : 0, s === 0 ? 0.36 : 0, s === 0 ? 0.24 : 0.3);
      const cloth = new THREE.Mesh(new THREE.BoxGeometry(0.19 - s * 0.02, 0.06, 0.34), scarfMat);
      cloth.position.z = 0.16;
      seg.add(cloth);
      parentSeg.add(seg);
      scarfSegs.push(seg);
      parentSeg = seg;
    }

    // Buz Kalkanı küresi
    shieldMesh = new THREE.Mesh(
      new THREE.SphereGeometry(1.55, 20, 16),
      new THREE.MeshStandardMaterial({ color: 0x38bdf8, emissive: 0x0ea5e9, emissiveIntensity: 0.55, transparent: true, opacity: 0.26, wireframe: true })
    );
    shieldMesh.position.y = 1.15;
    shieldMesh.visible = false;
    root.add(shieldMesh);

    playerParts = { bodyPivot, upperBody, leftArm, rightArm, leftLeg, rightLeg, scarfSegs };
    return root;
  }

  function createPineTree(scale = 1) {
    const g = new THREE.Group();
    const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.28, 1.2, 6), mats.wood);
    trunk.position.y = 0.6;
    g.add(trunk);

    [
      { r: 1.5,  h: 2.0, y: 1.9, m: mats.pine1 },
      { r: 1.15, h: 1.8, y: 3.1, m: mats.pine2 },
      { r: 0.78, h: 1.5, y: 4.2, m: mats.pine1 }
    ].forEach((l) => {
      const cone = new THREE.Mesh(new THREE.ConeGeometry(l.r, l.h, 7), l.m);
      cone.position.y = l.y;
      cone.castShadow = true;
      g.add(cone);
      const cap = new THREE.Mesh(new THREE.ConeGeometry(l.r * 0.58, l.h * 0.45, 7), mats.snow);
      cap.position.y = l.y + l.h * 0.3;
      g.add(cap);
    });
    g.scale.setScalar(scale);
    return g;
  }

  function createMountainRange() {
    const peakMat = new THREE.MeshStandardMaterial({ color: 0x64748b, roughness: 0.9, flatShading: true });
    [
      { x: -48, z: -120, r: 34, h: 52 },
      { x: -16, z: -145, r: 42, h: 66 },
      { x: 24,  z: -135, r: 38, h: 58 },
      { x: 58,  z: -118, r: 32, h: 48 },
      { x: -62, z: -72,  r: 22, h: 32 },
      { x: 64,  z: -74,  r: 24, h: 34 }
    ].forEach((c) => {
      const g = new THREE.Group();
      const base = new THREE.Mesh(new THREE.ConeGeometry(c.r, c.h, 6), peakMat);
      base.position.y = c.h / 2 - 4;
      g.add(base);
      const cap = new THREE.Mesh(new THREE.ConeGeometry(c.r * 0.49, c.h * 0.47, 6), mats.snow);
      cap.position.y = c.h * 0.77 - 3.6;
      g.add(cap);
      g.position.set(c.x, 0, c.z);
      worldGroup.add(g);
    });
  }

  function createSnowmanTarget() {
    const g = new THREE.Group();
    const b1 = new THREE.Mesh(new THREE.SphereGeometry(0.68, 14, 12), mats.snow);
    b1.position.y = 0.65; b1.castShadow = true; g.add(b1);
    const b2 = new THREE.Mesh(new THREE.SphereGeometry(0.48, 14, 12), mats.snow);
    b2.position.y = 1.55; g.add(b2);
    const head = new THREE.Mesh(new THREE.SphereGeometry(0.34, 12, 12), mats.snow);
    head.position.y = 2.22; g.add(head);
    const nose = new THREE.Mesh(new THREE.ConeGeometry(0.08, 0.36, 6), mats.carrot);
    nose.rotation.x = Math.PI / 2; nose.position.set(0, 2.22, 0.36); g.add(nose);
    const ring = new THREE.Mesh(new THREE.TorusGeometry(0.34, 0.06, 8, 18), mats.coral);
    ring.position.set(0, 1.55, 0.45); g.add(ring);
    const hat = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.28, 0.36, 8), mats.coal);
    hat.position.y = 2.66; g.add(hat);
    return g;
  }

  function createMathGate() {
    const g = new THREE.Group();
    const pillarGeo = new THREE.CylinderGeometry(0.32, 0.38, 5.2, 8);
    [-5.2, 5.2].forEach((px) => {
      const p = new THREE.Mesh(pillarGeo, mats.gold);
      p.position.set(px, 2.6, 0);
      p.castShadow = true;
      g.add(p);
      const orb = new THREE.Mesh(new THREE.OctahedronGeometry(0.55), mats.crystal);
      orb.position.set(px, 5.4, 0);
      g.add(orb);
    });
    const arch = new THREE.Mesh(new THREE.BoxGeometry(11.0, 0.72, 0.72), mats.gold);
    arch.position.set(0, 5.0, 0);
    g.add(arch);
    const curtain = new THREE.Mesh(new THREE.PlaneGeometry(10.0, 4.6), mats.gateGlow);
    curtain.position.set(0, 2.3, 0);
    g.add(curtain);
    return g;
  }

  function createCrystal() {
    const g = new THREE.Group();
    const gem = new THREE.Mesh(new THREE.OctahedronGeometry(0.52, 0), mats.gold);
    gem.position.y = 1.05; g.add(gem);
    const halo = new THREE.Mesh(new THREE.TorusGeometry(0.68, 0.05, 6, 16), mats.crystal);
    halo.position.y = 1.05; g.add(halo);
    return g;
  }

  function createObstacle(scenKey) {
    const g = new THREE.Group();
    if (scenKey === 'climb') {
      const ball = new THREE.Mesh(new THREE.DodecahedronGeometry(0.95, 1), mats.snow);
      ball.position.y = 0.95; ball.castShadow = true; g.add(ball);
      g.userData.rolling = true;
      return g;
    }
    if (scenKey === 'sled') {
      const ice = new THREE.Mesh(new THREE.ConeGeometry(0.95, 2.1, 5), mats.iceWall);
      ice.position.y = 1.05; ice.castShadow = true; g.add(ice);
      return g;
    }
    if (Math.random() < 0.5) {
      const rock = new THREE.Mesh(new THREE.DodecahedronGeometry(0.92, 0), mats.rock);
      rock.scale.set(1.15, 0.85, 0.95); rock.position.y = 0.65; rock.castShadow = true; g.add(rock);
      const cap = new THREE.Mesh(new THREE.SphereGeometry(0.65, 8, 6), mats.snow);
      cap.scale.set(1.1, 0.45, 0.95); cap.position.y = 1.15; g.add(cap);
    } else {
      const bar = new THREE.Mesh(new THREE.BoxGeometry(2.1, 0.45, 0.35), mats.coral);
      bar.position.y = 0.85; bar.castShadow = true; g.add(bar);
      [-0.85, 0.85].forEach((lx) => {
        const post = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 0.9, 6), mats.wood);
        post.position.set(lx, 0.45, 0); g.add(post);
      });
    }
    return g;
  }

  function createRamp() {
    const g = new THREE.Group();
    const ramp = new THREE.Mesh(new THREE.BoxGeometry(2.3, 0.45, 3.2), mats.ice);
    ramp.rotation.x = 0.22; ramp.position.y = 0.22; g.add(ramp);
    const stripe = new THREE.Mesh(new THREE.BoxGeometry(2.35, 0.1, 0.45), mats.gold);
    stripe.position.set(0, 0.52, -1.2); g.add(stripe);
    return g;
  }

  function createSnowfall() {
    const count = 440;
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      pos[i * 3]     = (Math.random() - 0.5) * 60;
      pos[i * 3 + 1] = Math.random() * 28;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 80 - 15;
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    const mat = new THREE.PointsMaterial({ color: 0xffffff, size: 0.24, transparent: true, opacity: 0.85 });
    snowParticles = new THREE.Points(geo, mat);
    scene.add(snowParticles);
  }

  function spawnBurst(x, y, z, colorHex = 0xfbbf24, count = 14, speedScale = 1) {
    const geo = new THREE.BoxGeometry(0.2, 0.2, 0.2);
    const mat = new THREE.MeshBasicMaterial({ color: colorHex });
    for (let i = 0; i < count; i++) {
      const m = new THREE.Mesh(geo, mat);
      m.position.set(x, y, z);
      worldGroup.add(m);
      burstParticles.push({
        mesh: m,
        vx: (Math.random() - 0.5) * 7 * speedScale,
        vy: (Math.random() * 5 + 1.5) * speedScale,
        vz: (Math.random() - 0.5) * 7 * speedScale,
        life: 0.55 + Math.random() * 0.22
      });
    }
  }

  function buildBackdropScene() {
    clearWorld();
    mode = 'backdrop';
    scene.background = new THREE.Color(0x0ea5e9);
    scene.fog = new THREE.FogExp2(0xdbeafe, 0.011);

    const ground = new THREE.Mesh(new THREE.PlaneGeometry(160, 220), mats.snow);
    ground.rotation.x = -Math.PI / 2;
    ground.receiveShadow = true;
    worldGroup.add(ground);

    createMountainRange();

    for (let i = 0; i < 34; i++) {
      const side = i % 2 === 0 ? -1 : 1;
      const tree = createPineTree(0.85 + Math.random() * 0.75);
      tree.position.set(side * (7 + Math.random() * 24), 0, -i * 3.8 + 12);
      worldGroup.add(tree);
    }

    const sm = createSnowmanTarget(); sm.position.set(-4.8, 0, -10); worldGroup.add(sm);
    const sm2 = createSnowmanTarget(); sm2.position.set(5.4, 0, -16); worldGroup.add(sm2);
  }

  // Kurulum ekranında seçili 3D karakterin canlı dönen vitrin önizlemesi
  function showPreview(scenKey, stKey) {
    clearWorld();
    mode = 'preview';
    scenarioId = SCENARIOS[scenKey] ? scenKey : 'ski';
    styleId = STYLES[stKey] ? stKey : 'simsek';
    const sc = SCENARIOS[scenarioId];

    scene.background = new THREE.Color(sc.skyTop);
    scene.fog = new THREE.FogExp2(sc.fogColor, 0.012);

    const ground = new THREE.Mesh(new THREE.PlaneGeometry(160, 220), mats.snow);
    ground.rotation.x = -Math.PI / 2;
    ground.receiveShadow = true;
    worldGroup.add(ground);

    createMountainRange();

    const podium = new THREE.Mesh(new THREE.CylinderGeometry(2.2, 2.6, 0.45, 24), mats.ice);
    podium.position.set(0, 0.22, -2);
    worldGroup.add(podium);

    playerGroup = createAthlete(styleId, scenarioId);
    playerGroup.position.set(0, 0.45, -2);
    playerGroup.scale.setScalar(1.32);
    worldGroup.add(playerGroup);

    camera.position.set(0, 2.8, 5.2);
    camera.lookAt(0, 1.8, -2);
  }

  function buildPlayScene(scenKey, stKey, numQuestions = 8) {
    clearWorld();
    scenarioId = SCENARIOS[scenKey] ? scenKey : 'ski';
    styleId = STYLES[stKey] ? stKey : 'simsek';
    const sc = SCENARIOS[scenarioId];

    scene.background = new THREE.Color(sc.skyTop);
    scene.fog = new THREE.FogExp2(sc.fogColor, 0.012);

    const tileLen = 30;
    const trackMat = new THREE.MeshStandardMaterial({ color: sc.groundColor, roughness: 0.8 });
    const laneLineMat = new THREE.MeshStandardMaterial({ color: scenarioId === 'sled' ? 0x38bdf8 : 0xbae6fd, roughness: 0.5 });

    for (let i = 0; i < 7; i++) {
      const tile = new THREE.Group();
      const plane = new THREE.Mesh(new THREE.BoxGeometry(14, 0.5, tileLen), trackMat);
      plane.position.y = -0.25; plane.receiveShadow = true; tile.add(plane);

      const outer = new THREE.Mesh(new THREE.PlaneGeometry(140, tileLen), mats.snow);
      outer.rotation.x = -Math.PI / 2; outer.position.y = -0.18; tile.add(outer);

      [-1.6, 1.6].forEach((lx) => {
        const line = new THREE.Mesh(new THREE.PlaneGeometry(0.14, tileLen), laneLineMat);
        line.rotation.x = -Math.PI / 2; line.position.set(lx, 0.02, 0); tile.add(line);
      });

      if (scenarioId === 'sled') {
        [-6.6, 6.6].forEach((wx) => {
          const wall = new THREE.Mesh(new THREE.BoxGeometry(1.4, 2.2, tileLen), mats.iceWall);
          wall.position.set(wx, 1.0, 0); tile.add(wall);
        });
      } else if (scenarioId === 'climb') {
        for (let s = -12; s <= 12; s += 6) {
          const step = new THREE.Mesh(new THREE.BoxGeometry(12.2, 0.28, 0.7), mats.ice);
          step.position.set(0, 0.05, s); tile.add(step);
        }
      }

      for (let z = -12; z <= 12; z += 7.5) {
        [-1, 1].forEach((side) => {
          const tree = createPineTree(0.9 + Math.random() * 0.55);
          tree.position.set(side * (9 + Math.random() * 7), 0, z);
          tile.add(tree);

          if (scenarioId === 'ski' && Math.abs(z) < 6) {
            const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 2.2, 6), side < 0 ? mats.coral : mats.crystal);
            pole.position.set(side * 5.8, 1.1, z); tile.add(pole);
          }
        });
      }

      tile.position.z = 15 - i * tileLen;
      worldGroup.add(tile);
      trackTiles.push(tile);
    }

    createMountainRange();

    playerGroup = createAthlete(styleId, scenarioId);
    playerGroup.position.set(0, 0, 2);
    worldGroup.add(playerGroup);

    laneIndex = 1;
    targetX = 0;
    playerX = 0;
    playerY = 0;
    vy = 0;
    isJumping = false;
    spinTimer = 0;
    throwAnimTimer = 0;
    distance = 0;
    score = 0;
    crystals = 0;
    targetsHit = 0;
    hearts = 3;
    combo = 0;
    speed = sc.baseSpeed;
    boostTimer = 0;
    shieldTimer = 0;
    invulnTimer = 0;
    shakeTimer = 0;
    spawnTimer = 0.7;
    gateCooldown = 8.0;
    questionsAnswered = 0;
    targetQuestions = numQuestions;
    mode = 'playing';

    const cp = getAdaptiveCameraParams(false);
    camera.fov = cp.fov;
    camera.updateProjectionMatrix();
    camera.position.set(0, cp.camY, cp.camZ);
    camera.lookAt(0, 1.5, -16);

    emitHud();
  }

  function emitHud() {
    if (callbacks.onHud) {
      callbacks.onHud({
        score: Math.floor(score),
        distance: Math.floor(distance),
        crystals,
        targetsHit,
        hearts,
        combo,
        questionsAnswered,
        targetQuestions,
        boostActive: boostTimer > 0,
        shieldActive: shieldTimer > 0
      });
    }
  }

  function moveLeft() {
    if (mode !== 'playing') return;
    if (laneIndex > 0) {
      laneIndex--;
      targetX = LANES[laneIndex];
      window.KarZirvesi.Audio.sfx.lane();
    }
  }

  function moveRight() {
    if (mode !== 'playing') return;
    if (laneIndex < 2) {
      laneIndex++;
      targetX = LANES[laneIndex];
      window.KarZirvesi.Audio.sfx.lane();
    }
  }

  function actionPrimary() {
    if (mode !== 'playing') return;
    if (scenarioId === 'snowball') fireSnowball();
    else jump();
  }

  function jump() {
    if (mode !== 'playing' || isJumping) return;
    isJumping = true;
    vy = 13.8;
    window.KarZirvesi.Audio.sfx.jump();
    spawnBurst(playerX, 0.2, 2, 0xffffff, 8, 0.7);
  }

  function fireSnowball() {
    if (mode !== 'playing') return;
    throwAnimTimer = 0.26;
    const ball = new THREE.Mesh(new THREE.SphereGeometry(0.32, 10, 8), mats.snow);
    ball.position.set(playerX + 0.35, 1.55, 0.8);
    worldGroup.add(ball);
    playerSnowballs.push({ mesh: ball, vz: -54 });
    window.KarZirvesi.Audio.sfx.throwSnowball();
  }

  function spawnEntity() {
    const lane = Math.floor(Math.random() * 3);
    const x = LANES[lane];
    const z = -98;

    if (gateCooldown <= 0 && questionsAnswered < targetQuestions) {
      const gate = createMathGate();
      gate.position.set(0, 0, z);
      worldGroup.add(gate);
      entities.push({ type: 'gate', mesh: gate, lane: -1, triggered: false });
      gateCooldown = 11.2;
      return;
    }

    const r = Math.random();
    if (scenarioId === 'snowball' && r < 0.42) {
      const sm = createSnowmanTarget();
      sm.position.set(x, 0, z);
      worldGroup.add(sm);
      entities.push({ type: 'target', mesh: sm, lane });
    } else if (r < 0.34) {
      for (let k = 0; k < 3; k++) {
        const c = createCrystal();
        c.position.set(x, 0, z - k * 3.8);
        worldGroup.add(c);
        entities.push({ type: 'crystal', mesh: c, lane });
      }
    } else if (scenarioId === 'ski' && r < 0.48) {
      const ramp = createRamp();
      ramp.position.set(x, 0, z);
      worldGroup.add(ramp);
      entities.push({ type: 'ramp', mesh: ramp, lane });
    } else {
      const obs = createObstacle(scenarioId);
      obs.position.set(x, 0, z);
      worldGroup.add(obs);
      entities.push({ type: 'obstacle', mesh: obs, lane });
    }
  }

  function onQuizResult(isCorrect) {
    questionsAnswered++;
    if (isCorrect) {
      combo++;
      score += 150 + combo * 35;
      boostTimer = 4.2;
      shieldTimer = 6.0;
      spawnBurst(playerX, 1.5, 2, 0xfbbf24, 24);
      spawnBurst(playerX, 1.8, 1.5, 0x38bdf8, 16);
      window.KarZirvesi.Audio.sfx.boost();
    } else {
      combo = 0;
      hearts = Math.max(0, hearts - 1);
      invulnTimer = 2.0;
    }

    if (hearts <= 0) {
      mode = 'gameover';
      emitHud();
      if (callbacks.onFinish) callbacks.onFinish({ won: false, score: Math.floor(score), distance: Math.floor(distance), crystals, targetsHit });
      return;
    }
    if (questionsAnswered >= targetQuestions) {
      mode = 'gameover';
      score += 300;
      emitHud();
      window.KarZirvesi.Audio.sfx.victory();
      if (callbacks.onFinish) callbacks.onFinish({ won: true, score: Math.floor(score), distance: Math.floor(distance), crystals, targetsHit });
      return;
    }

    mode = 'playing';
    emitHud();
  }

  function setPaused(p) {
    if (mode === 'playing' && p) mode = 'paused';
    else if (mode === 'paused' && !p) mode = 'playing';
  }

  function stopToBackdrop() {
    buildBackdropScene();
  }

  function animateScarf(t, intensity = 1) {
    if (!playerParts.scarfSegs) return;
    playerParts.scarfSegs.forEach((seg, idx) => {
      seg.rotation.y = Math.sin(t * 13 - idx * 1.1) * 0.24 * intensity;
      seg.rotation.x = 0.14 + Math.cos(t * 10 - idx * 0.9) * 0.12 * intensity;
    });
  }

  function animate() {
    rafId = requestAnimationFrame(animate);
    if (!renderer || !scene || !camera) return;

    const dt = Math.min(clock.getDelta(), 0.05);
    animTime += dt;

    // Kar yağışı
    if (snowParticles) {
      const pos = snowParticles.geometry.attributes.position;
      for (let i = 0; i < pos.count; i++) {
        let y = pos.getY(i) - dt * (mode === 'playing' ? 8.5 : 3.0);
        let x = pos.getX(i) + Math.sin(animTime + i) * dt * 0.6;
        if (y < 0) y = 26;
        pos.setY(i, y);
        pos.setX(i, x);
      }
      pos.needsUpdate = true;
    }

    if (mode === 'backdrop') {
      camera.position.x = Math.sin(animTime * 0.25) * 6.5;
      camera.position.y = 4.6 + Math.sin(animTime * 0.4) * 0.5;
      camera.position.z = 11;
      camera.lookAt(0, 2.8, -28);
      renderer.render(scene, camera);
      return;
    }

    if (mode === 'preview') {
      if (playerGroup) {
        playerGroup.rotation.y = animTime * 0.85;
        animateScarf(animTime, 0.7);
      }
      const cpPrev = getAdaptiveCameraParams(false);
      if (cpPrev.isPortrait) {
        camera.position.set(0, 2.3, 7.6);
        camera.lookAt(0, -0.8, -2);
      } else {
        camera.position.set(0, 2.5, 6.2);
        camera.lookAt(0, 0.25, -2);
      }
      renderer.render(scene, camera);
      return;
    }

    // Parçacık efektleri
    for (let i = burstParticles.length - 1; i >= 0; i--) {
      const p = burstParticles[i];
      p.life -= dt;
      p.vy -= 14 * dt;
      p.mesh.position.x += p.vx * dt;
      p.mesh.position.y += p.vy * dt;
      p.mesh.position.z += p.vz * dt;
      p.mesh.rotation.x += 6 * dt;
      p.mesh.scale.setScalar(Math.max(0.01, p.life));
      if (p.life <= 0) {
        worldGroup.remove(p.mesh);
        burstParticles.splice(i, 1);
      }
    }

    if (mode !== 'playing') {
      animateScarf(animTime, 0.6);
      renderer.render(scene, camera);
      return;
    }

    const sc = SCENARIOS[scenarioId];
    if (boostTimer > 0) boostTimer -= dt;
    if (shieldTimer > 0) shieldTimer -= dt;
    if (invulnTimer > 0) invulnTimer -= dt;
    if (shakeTimer > 0) shakeTimer -= dt;
    if (throwAnimTimer > 0) throwAnimTimer -= dt;
    if (spinTimer > 0) spinTimer -= dt;

    const targetSpeed = (sc.baseSpeed + Math.min(distance * 0.015, 14)) * (boostTimer > 0 ? 1.48 : 1.0);
    speed += (targetSpeed - speed) * Math.min(1, dt * 4);
    const stepZ = speed * dt;
    distance += stepZ * 0.45;
    score += stepZ * (boostTimer > 0 ? 0.65 : 0.35);

    trackTiles.forEach((tile) => {
      tile.position.z += stepZ;
      if (tile.position.z > 45) tile.position.z -= 210;
    });

    const dx = targetX - playerX;
    playerX += dx * Math.min(1, dt * 13);

    if (isJumping) {
      playerY += vy * dt;
      vy -= 34 * dt;
      if (playerY <= 0) {
        playerY = 0;
        vy = 0;
        isJumping = false;
      }
    }

    // Kar spreyi izi (kayak ve kızakta)
    if (!isJumping && (scenarioId === 'ski' || scenarioId === 'sled')) {
      sprayAccum += dt;
      if (sprayAccum > 0.08) {
        sprayAccum = 0;
        spawnBurst(playerX + (Math.random() - 0.5) * 0.5, 0.08, 3.1, 0xffffff, 2, 0.35);
      }
    }

    // Eklemli Sporcu Animasyonu
    if (playerGroup) {
      playerGroup.position.set(playerX, playerY, 2);
      const bp = playerParts.bodyPivot;
      bp.rotation.z = -dx * 0.16;
      bp.rotation.y = spinTimer > 0 ? (spinTimer / 0.65) * Math.PI * 2 : -dx * 0.09;
      bp.rotation.x = isJumping ? -0.22 : (scenarioId === 'climb' ? 0.14 : 0.08);
      bp.visible = invulnTimer <= 0 || Math.floor(invulnTimer * 14) % 2 === 0;

      // Senaryoya göre kol-bacak hareketleri
      if (scenarioId === 'climb' && playerParts.leftLeg && playerParts.rightLeg) {
        const stride = Math.sin(animTime * 11);
        playerParts.leftLeg.rotation.x = stride * 0.45;
        playerParts.rightLeg.rotation.x = -stride * 0.45;
        playerParts.leftArm.rotation.x = -stride * 0.6 - 0.3;
        playerParts.rightArm.rotation.x = stride * 0.6 - 0.3;
      } else if (scenarioId === 'ski') {
        const poleSwing = Math.sin(animTime * 7) * 0.2;
        playerParts.leftArm.rotation.x = 0.25 + poleSwing;
        playerParts.rightArm.rotation.x = 0.25 - poleSwing;
      } else if (scenarioId === 'snowball') {
        playerParts.rightArm.rotation.x = throwAnimTimer > 0 ? -1.4 : 0.15;
        playerParts.leftArm.rotation.x = Math.sin(animTime * 8) * 0.25;
      }

      animateScarf(animTime, boostTimer > 0 ? 1.5 : 1.0);
      if (shieldMesh) {
        shieldMesh.visible = shieldTimer > 0;
        shieldMesh.rotation.y += dt * 2.5;
      }
    }

    // Dikey / Yatay akıllı kamera takibi
    const cp = getAdaptiveCameraParams(boostTimer > 0);
    if (Math.abs(camera.fov - cp.fov) > 0.1) {
      camera.fov += (cp.fov - camera.fov) * dt * 6;
      camera.updateProjectionMatrix();
    }
    const shakeX = shakeTimer > 0 ? (Math.random() - 0.5) * 0.45 : 0;
    const shakeY = shakeTimer > 0 ? (Math.random() - 0.5) * 0.35 : 0;
    camera.position.x = playerX * (cp.isPortrait ? 0.28 : 0.42) + shakeX;
    camera.position.y = cp.camY + playerY * 0.26 + shakeY;
    camera.position.z = cp.camZ;
    camera.lookAt(playerX * 0.3, 1.5 + playerY * 0.2, -16);

    gateCooldown -= dt;
    spawnTimer -= dt;
    if (spawnTimer <= 0) {
      spawnEntity();
      spawnTimer = Math.max(0.55, 1.15 - distance * 0.0005);
    }

    // Kartopu atışları
    for (let i = playerSnowballs.length - 1; i >= 0; i--) {
      const sb = playerSnowballs[i];
      sb.mesh.position.z += sb.vz * dt;
      let hit = false;
      for (let j = entities.length - 1; j >= 0; j--) {
        const e = entities[j];
        if (e.type === 'target' || e.type === 'obstacle') {
          if (Math.abs(e.mesh.position.z - sb.mesh.position.z) < 1.9 && Math.abs(e.mesh.position.x - sb.mesh.position.x) < 1.45) {
            spawnBurst(e.mesh.position.x, 1.4, e.mesh.position.z, e.type === 'target' ? 0xfbbf24 : 0xffffff, 18);
            worldGroup.remove(e.mesh);
            entities.splice(j, 1);
            if (e.type === 'target') { targetsHit++; score += 75; }
            else { score += 25; }
            window.KarZirvesi.Audio.sfx.targetHit();
            hit = true;
            break;
          }
        }
      }
      if (hit || sb.mesh.position.z < -95) {
        worldGroup.remove(sb.mesh);
        playerSnowballs.splice(i, 1);
      }
    }

    // Varlık çarpışmaları
    for (let i = entities.length - 1; i >= 0; i--) {
      const e = entities[i];
      const extraRoll = e.mesh.userData.rolling ? 9 : 0;
      e.mesh.position.z += (speed + extraRoll) * dt;

      if (e.type === 'crystal') e.mesh.rotation.y += dt * 3.2;
      else if (e.mesh.userData.rolling) e.mesh.children[0].rotation.x += dt * 6;

      const dz = Math.abs(e.mesh.position.z - 2);
      const dxObj = Math.abs(e.mesh.position.x - playerX);

      if (e.type === 'gate' && !e.triggered && e.mesh.position.z >= 1.2) {
        e.triggered = true;
        worldGroup.remove(e.mesh);
        entities.splice(i, 1);
        mode = 'quiz';
        window.KarZirvesi.Audio.sfx.gate();
        if (callbacks.onGateTrigger) callbacks.onGateTrigger();
        continue;
      }

      if (e.type === 'crystal' && dz < 1.35 && dxObj < 1.35) {
        crystals++;
        score += 30 + combo * 5;
        spawnBurst(e.mesh.position.x, 1.1, e.mesh.position.z, 0xfbbf24, 10);
        window.KarZirvesi.Audio.sfx.crystal(crystals);
        worldGroup.remove(e.mesh);
        entities.splice(i, 1);
        continue;
      }

      if (e.type === 'ramp' && dz < 1.6 && dxObj < 1.4 && playerY < 0.8) {
        isJumping = true;
        vy = 18.0;
        spinTimer = 0.65; // Havada havalı 360° dönüş!
        score += 60;
        window.KarZirvesi.Audio.sfx.jump();
        spawnBurst(playerX, 0.5, 2, 0x38bdf8, 14);
      }

      if ((e.type === 'obstacle' || e.type === 'target') && dz < 1.2 && dxObj < 1.15 && playerY < 1.25) {
        worldGroup.remove(e.mesh);
        entities.splice(i, 1);
        if (shieldTimer > 0 || boostTimer > 0) {
          score += 40;
          spawnBurst(playerX, 1.2, 2, 0x38bdf8, 16);
          window.KarZirvesi.Audio.sfx.targetHit();
        } else if (invulnTimer <= 0) {
          hearts = Math.max(0, hearts - 1);
          combo = 0;
          invulnTimer = 1.8;
          shakeTimer = 0.35;
          spawnBurst(playerX, 1.0, 2, 0xe11d48, 16);
          window.KarZirvesi.Audio.sfx.obstacle();
          if (hearts <= 0) {
            mode = 'gameover';
            emitHud();
            if (callbacks.onFinish) callbacks.onFinish({ won: false, score: Math.floor(score), distance: Math.floor(distance), crystals, targetsHit });
            return;
          }
        }
        continue;
      }

      if (e.mesh.position.z > 14) {
        worldGroup.remove(e.mesh);
        entities.splice(i, 1);
      }
    }

    emitHud();
    renderer.render(scene, camera);
  }

  return {
    STYLES,
    SCENARIOS,
    init,
    showPreview,
    startGame: buildPlayScene,
    stopToBackdrop,
    moveLeft,
    moveRight,
    jump,
    actionPrimary,
    onQuizResult,
    setPaused,
    getMode: () => mode,
    isWebGLAvailable: () => webglAvailable
  };
})();
