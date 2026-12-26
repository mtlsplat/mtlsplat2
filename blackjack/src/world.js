/**
 * SALON 21 — the Three.js stage.
 *
 * A single WebGL canvas owns the table, cards, chips, cinematic camera and
 * post-processing. The game controller talks to it through a small async API
 * (dealCard, revealHole, setTableLayout, setBets, clearTable, celebrate).
 */

import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
import * as Art from './art.js';
import { chipsForAmount, CHIP_DENOMINATIONS } from './rules.js';
import { buildRoom, buildDealer, buildProps } from './environment.js';

export const TABLE_TOP = 0.434;
export const TABLE_A = 4.7;
export const TABLE_B = 3.05;
export const HAND_Z = 0.92;
export const BET_Z = 1.78;
export const DEALER_Z = -1.38;
export const FLOOR_Y = -0.66;

const Y_AXIS = new THREE.Vector3(0, 1, 0);
const X_AXIS = new THREE.Vector3(1, 0, 0);
const CARD_SCALE = 1.26;
const CARD_Y = TABLE_TOP + 0.015;

const clamp = (value, min, max) => Math.max(min, Math.min(max, value));
const lerp = (a, b, t) => a + (b - a) * t;
const smoothstep = (t) => {
  const x = clamp(t, 0, 1);
  return x * x * (3 - 2 * x);
};
const easeOutCubic = (t) => 1 - Math.pow(1 - t, 3);
const easeInCubic = (t) => t * t * t;
const easeInOutCubic = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
const easeOutBack = (t) => {
  const c1 = 1.55;
  const c3 = c1 + 1;
  return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2);
};
const easeOutQuint = (t) => 1 - Math.pow(1 - t, 5);

function hash2(a, b) {
  const s = Math.sin(a * 127.1 + b * 311.7) * 43758.5453;
  return s - Math.floor(s);
}

function superellipseShape(a, b, exponent = 2.8, steps = 200) {
  const shape = new THREE.Shape();
  for (let i = 0; i < steps; i += 1) {
    const t = (i / steps) * Math.PI * 2;
    const co = Math.cos(t);
    const si = Math.sin(t);
    const x = a * Math.sign(co) * Math.pow(Math.abs(co), 2 / exponent);
    const z = b * Math.sign(si) * Math.pow(Math.abs(si), 2 / exponent);
    if (i === 0) shape.moveTo(x, -z);
    else shape.lineTo(x, -z);
  }
  shape.closePath();
  return shape;
}

function superellipsePath(a, b, exponent = 2.8, steps = 200) {
  const path = new THREE.Path();
  for (let i = 0; i < steps; i += 1) {
    const t = (i / steps) * Math.PI * 2;
    const co = Math.cos(t);
    const si = Math.sin(t);
    const x = a * Math.sign(co) * Math.pow(Math.abs(co), 2 / exponent);
    const z = b * Math.sign(si) * Math.pow(Math.abs(si), 2 / exponent);
    if (i === 0) path.moveTo(x, -z);
    else path.lineTo(x, -z);
  }
  path.closePath();
  return path;
}

function superellipsePoints(a, b, y, exponent = 2.8, steps = 200) {
  const points = [];
  for (let i = 0; i < steps; i += 1) {
    const t = (i / steps) * Math.PI * 2;
    const co = Math.cos(t);
    const si = Math.sin(t);
    const x = a * Math.sign(co) * Math.pow(Math.abs(co), 2 / exponent);
    const z = b * Math.sign(si) * Math.pow(Math.abs(si), 2 / exponent);
    points.push(new THREE.Vector3(x, y, z));
  }
  return points;
}

function flatQuaternion(yaw = 0, flip = 0) {
  const qy = new THREE.Quaternion().setFromAxisAngle(Y_AXIS, yaw);
  const qx = new THREE.Quaternion().setFromAxisAngle(X_AXIS, -Math.PI / 2 + flip * Math.PI);
  return qy.multiply(qx);
}

function makeLeatherBump() {
  const canvas = document.createElement('canvas');
  canvas.width = 128;
  canvas.height = 128;
  const ctx = canvas.getContext('2d');
  const rng = (() => {
    let seed = 7;
    return () => {
      seed = (seed * 16807) % 2147483647;
      return (seed - 1) / 2147483646;
    };
  })();
  for (let i = 0; i < 2400; i += 1) {
    const v = Math.floor(90 + rng() * 130);
    ctx.fillStyle = `rgb(${v},${v},${v})`;
    ctx.fillRect(rng() * 128, rng() * 128, 1 + rng() * 2, 1 + rng() * 2);
  }
  const texture = new THREE.CanvasTexture(canvas);
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  texture.repeat.set(14, 10);
  texture.needsUpdate = true;
  return texture;
}

export class SalonWorld {
  constructor(canvas, { reducedMotion = false, onFirstFrame = null } = {}) {
    this.canvas = canvas;
    this.reducedMotion = Boolean(reducedMotion);
    this.onFirstFrame = onFirstFrame;
    this.width = window.innerWidth;
    this.height = window.innerHeight;
    this.time = 0;
    this.lastTimestamp = 0;
    this.tweens = [];
    this.frameCallback = null;
    this.cameraMode = 'lobby';
    this.focusShift = 0;
    this.pointerTarget = { x: 0, y: 0 };
    this.pointer = { x: 0, y: 0 };
    this.shake = 0;
    this.shakeSeed = 0;

    // Card/chip presentation state.
    this.handCounts = [1];
    this.cardsByHand = new Map();
    this.dealerCards = [];
    this.slots = [];
    this.cardLayer = new THREE.Group();
    this.cardLayer.name = 'Salon21Cards';

    // Renderer.
    const renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: true,
      alpha: false,
      stencil: false,
      powerPreference: 'high-performance',
    });
    this.renderer = renderer;
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.0;
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFShadowMap;
    renderer.setClearColor(0x030706, 1);

    let rendererName = '';
    try {
      const gl = renderer.getContext();
      const info = gl.getExtension('WEBGL_debug_renderer_info');
      if (info) rendererName = String(gl.getParameter(info.UNMASKED_RENDERER_WEBGL) || '');
    } catch {
      rendererName = '';
    }
    this.isSoftwareRenderer = /swiftshader|llvmpipe|software/i.test(rendererName);
    const query = new URLSearchParams(window.location.search);
    // Software GL (e.g. a browser with hardware acceleration disabled) gets the
    // lightweight renderer automatically. `?hq=1` lets QA force the full look so
    // its screenshots still represent what a normal GPU renders.
    this.fastMode = query.has('fast') || (this.isSoftwareRenderer && !query.has('hq'));
    const coarse = window.matchMedia?.('(pointer: coarse)').matches;
    this.pixelRatio = this.fastMode
      ? 0.6
      : this.isSoftwareRenderer
        ? 1
        : Math.min(window.devicePixelRatio || 1, coarse ? 1.25 : 1.55);
    if (this.fastMode) renderer.shadowMap.enabled = false;
    this.maxAniso = Math.min(16, renderer.capabilities.getMaxAnisotropy());

    // Scene, environment, camera.
    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color(0x030706);
    this.scene.fog = new THREE.FogExp2(0x040908, 0.019);
    this._buildEnvironmentMap();
    this.camera = new THREE.PerspectiveCamera(35, this.width / this.height, 0.1, 90);
    this._buildLights();
    this._buildTable();
    this._buildCardResources();
    this.cardLayer.renderOrder = 1;
    this.scene.add(this.cardLayer);

    // Room, dealer and props live in environment.js.
    this.room = buildRoom(this);
    this.dealer = buildDealer(this);
    this.props = buildProps(this);
    this.shoeOrigin = this.props.shoeOrigin;

    this._buildDust();
    this._buildBursts();
    this._setupComposer();
    this._initCamera();

    this._onResize = this._onResize.bind(this);
    window.addEventListener('resize', this._onResize);
    window.addEventListener('pointermove', (event) => {
      if (this.reducedMotion || event.pointerType === 'touch') return;
      this.pointerTarget.x = clamp((event.clientX / this.width) * 2 - 1, -1, 1);
      this.pointerTarget.y = clamp((event.clientY / this.height) * 2 - 1, -1, 1);
    });
    document.addEventListener('pointerleave', () => {
      this.pointerTarget.x = 0;
      this.pointerTarget.y = 0;
    });

    this._onResize();
    this._loop = this._loop.bind(this);
    this.raf = requestAnimationFrame(this._loop);
  }

  /* ----------------------------------------------------------------------- */
  /* Setup                                                                   */
  /* ----------------------------------------------------------------------- */

  _buildEnvironmentMap() {
    const envScene = new THREE.Scene();
    envScene.background = new THREE.Color(0x030605);
    const panels = [
      // colour, intensity, position, scale
      [0xffdfb4, 10, [0, 6.5, 0.6], [6.5, 5, 1]],
      [0xffb56d, 4.5, [8, 2.2, -1.5], [3.2, 6, 1]],
      [0x62a7ae, 3.4, [-8, 2.6, -0.4], [4.6, 7, 1]],
      [0xffc478, 4.2, [0, 4, -8.5], [8, 2.2, 1]],
      [0x1d4a3a, 2.0, [0, -4, 0.4], [10, 8, 1]],
      [0xffd2a1, 2.0, [-3.8, 3.4, 7], [3, 3, 1]],
    ];
    for (const [color, intensity, position, scale] of panels) {
      const material = new THREE.MeshBasicMaterial({
        color: new THREE.Color(color).multiplyScalar(intensity),
        side: THREE.DoubleSide,
      });
      const mesh = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), material);
      mesh.position.set(...position);
      mesh.scale.set(...scale);
      mesh.lookAt(0, 0, 0);
      envScene.add(mesh);
    }
    const pmrem = new THREE.PMREMGenerator(this.renderer);
    pmrem.compileEquirectangularShader();
    const target = pmrem.fromScene(envScene, 0.035, 0.1, 80);
    this.envRT = target;
    this.scene.environment = target.texture;
    this.scene.environmentIntensity = 0.45;
    pmrem.dispose();
    envScene.traverse((obj) => {
      if (obj.isMesh) {
        obj.geometry.dispose();
        obj.material.dispose();
      }
    });
  }

  _buildLights() {
    const hemi = new THREE.HemisphereLight(0x8eaea7, 0x1a120c, 0.32);
    this.scene.add(hemi);

    const key = new THREE.SpotLight(0xffdfb6, 150, 26, 0.67, 0.85, 2);
    key.position.set(0.7, 8.5, 2.4);
    key.target.position.set(0, 0, 0.25);
    key.castShadow = true;
    key.shadow.mapSize.set(this.fastMode ? 512 : 2048, this.fastMode ? 512 : 2048);
    key.shadow.camera.near = 1.5;
    key.shadow.camera.far = 24;
    key.shadow.bias = -0.00035;
    key.shadow.normalBias = 0.018;
    key.shadow.radius = 3;
    this.scene.add(key, key.target);

    const dealerSpot = new THREE.SpotLight(0xffd7a7, 95, 24, 0.6, 0.9, 2);
    dealerSpot.position.set(-3.9, 7.3, -0.6);
    dealerSpot.target.position.set(0, 2.15, -4.1);
    this.scene.add(dealerSpot, dealerSpot.target);

    const rim = new THREE.SpotLight(0x69bfca, 55, 24, 0.58, 0.95, 2);
    rim.position.set(5.6, 5.0, -4.2);
    rim.target.position.set(0.1, 1.9, -4.1);
    this.scene.add(rim, rim.target);

    const front = new THREE.PointLight(0xffcd9d, 6, 15, 2);
    front.position.set(0, 4.0, 4.6);
    this.scene.add(front);

    const signWash = new THREE.PointLight(0xffb269, 6, 11, 2);
    signWash.position.set(0, 3.6, -7.3);
    this.scene.add(signWash);

    this.lights = { hemi, key, dealerSpot, rim, front, signWash };
  }

  _buildTable() {
    this.scene.add(this.cardLayer);
    const leatherBump = makeLeatherBump();
    const railMat = new THREE.MeshPhysicalMaterial({
      color: 0x120f0d,
      roughness: 0.44,
      metalness: 0.14,
      clearcoat: 0.35,
      clearcoatRoughness: 0.36,
      envMapIntensity: 0.6,
      bumpMap: leatherBump,
      bumpScale: 0.045,
    });
    const goldMat = new THREE.MeshStandardMaterial({
      color: 0xd5ad68,
      metalness: 0.94,
      roughness: 0.27,
      envMapIntensity: 1.2,
    });
    const woodMat = new THREE.MeshStandardMaterial({
      color: 0x120d0b,
      roughness: 0.42,
      metalness: 0.25,
      envMapIntensity: 0.5,
    });
    this.materials = { goldMat, railMat, woodMat };

    // Wide padded rail.
    const railShape = superellipseShape(TABLE_A + 0.29, TABLE_B + 0.3, 2.8, 200);
    railShape.holes.push(superellipsePath(TABLE_A - 0.06, TABLE_B - 0.06, 2.8, 200));
    const railGeo = new THREE.ExtrudeGeometry(railShape, {
      depth: 0.3,
      steps: 1,
      bevelEnabled: true,
      bevelThickness: 0.07,
      bevelSize: 0.07,
      bevelSegments: 4,
      curveSegments: 1,
    });
    railGeo.rotateX(-Math.PI / 2);
    const rail = new THREE.Mesh(railGeo, railMat);
    rail.position.y = TABLE_TOP + 0.013 - 0.37;
    rail.castShadow = true;
    rail.receiveShadow = true;
    this.scene.add(rail);

    // Lacquered pedestal under the rail, meeting the floor.
    const pedestalGeo = new THREE.CylinderGeometry(2.62, 3.28, 0.68, 72, 1, false);
    const pedestal = new THREE.Mesh(pedestalGeo, woodMat);
    pedestal.position.y = FLOOR_Y + 0.34;
    pedestal.castShadow = true;
    pedestal.receiveShadow = true;
    this.scene.add(pedestal);
    const footRing = new THREE.Mesh(new THREE.TorusGeometry(3.03, 0.038, 10, 120), goldMat);
    footRing.rotation.x = Math.PI / 2;
    footRing.position.y = FLOOR_Y + 0.12;
    this.scene.add(footRing);
    const footRingTwo = new THREE.Mesh(new THREE.TorusGeometry(2.78, 0.018, 8, 120), goldMat);
    footRingTwo.rotation.x = Math.PI / 2;
    footRingTwo.position.y = FLOOR_Y + 0.49;
    this.scene.add(footRingTwo);

    // Baize cushion.
    const feltShape = superellipseShape(TABLE_A - 0.02, TABLE_B - 0.02, 2.8, 200);
    const feltGeo = new THREE.ExtrudeGeometry(feltShape, {
      depth: 0.2,
      steps: 1,
      bevelEnabled: true,
      bevelThickness: 0.02,
      bevelSize: 0.02,
      bevelSegments: 2,
      curveSegments: 1,
    });
    feltGeo.rotateX(-Math.PI / 2);
    const feltMat = new THREE.MeshStandardMaterial({
      color: 0x0b3327,
      roughness: 0.95,
      metalness: 0,
      envMapIntensity: 0.25,
    });
    const felt = new THREE.Mesh(feltGeo, feltMat);
    felt.position.y = TABLE_TOP - 0.22;
    felt.receiveShadow = true;
    this.scene.add(felt);

    // Printed baize + house notices as a shape-matched decal.
    const decalShape = superellipseShape(TABLE_A - 0.045, TABLE_B - 0.045, 2.8, 200);
    const decalGeo = new THREE.ShapeGeometry(decalShape);
    decalGeo.rotateX(-Math.PI / 2);
    const positions = decalGeo.attributes.position;
    const uvs = decalGeo.attributes.uv;
    const decalA = TABLE_A - 0.045;
    const decalB = TABLE_B - 0.045;
    for (let i = 0; i < positions.count; i += 1) {
      const x = positions.getX(i);
      const z = positions.getZ(i);
      uvs.setXY(i, (x + decalA) / (2 * decalA), (-z + decalB) / (2 * decalB));
    }
    uvs.needsUpdate = true;
    const feltTexture = Art.createFeltTexture(this.maxAniso);
    const feltDecal = new THREE.Mesh(
      decalGeo,
      new THREE.MeshStandardMaterial({
        map: feltTexture,
        roughness: 0.93,
        metalness: 0,
        envMapIntensity: 0.3,
      }),
    );
    feltDecal.position.y = TABLE_TOP + 0.0015;
    feltDecal.receiveShadow = true;
    this.scene.add(feltDecal);
    this.tableSurface = feltDecal;

    // Brass piping around the baize and along the outer rail.
    const innerCurve = new THREE.CatmullRomCurve3(superellipsePoints(TABLE_A + 0.002, TABLE_B + 0.002, TABLE_TOP + 0.012, 2.8, 220), true);
    const innerTrim = new THREE.Mesh(new THREE.TubeGeometry(innerCurve, 260, 0.026, 8, true), goldMat);
    innerTrim.castShadow = true;
    this.scene.add(innerTrim);

    const outerCurve = new THREE.CatmullRomCurve3(superellipsePoints(TABLE_A + 0.265, TABLE_B + 0.275, TABLE_TOP + 0.012, 2.8, 220), true);
    const outerTrim = new THREE.Mesh(new THREE.TubeGeometry(outerCurve, 260, 0.014, 8, true), goldMat);
    this.scene.add(outerTrim);
  }

  _buildCardResources() {
    // A hair-thin rounded card body gives the cards a satisfying physical edge.
    this.cardBodyGeo = new RoundedBoxGeometry(0.36 * CARD_SCALE, 0.5 * CARD_SCALE, 0.012 * CARD_SCALE, 2, 0.0068);
    this.cardBodyMat = new THREE.MeshStandardMaterial({ color: 0xc9c0ad, roughness: 0.62, metalness: 0.02 });
    this.cardFaceGeo = new THREE.PlaneGeometry(0.345 * CARD_SCALE, 0.485 * CARD_SCALE);
    const backTexture = Art.createCardBackTexture(this.maxAniso);
    this.cardBackMat = new THREE.MeshStandardMaterial({
      map: backTexture,
      color: 0xd9d0bc,
      roughness: 0.46,
      metalness: 0.08,
      envMapIntensity: 0.5,
    });
    this.cardFaceMats = new Map();

    this.chipGeo = new THREE.CylinderGeometry(0.222, 0.222, 0.06, 48, 1, false);
    this.chipMatCache = new Map();
    this.chipDenoms = CHIP_DENOMINATIONS;

    // Soft gold highlight ring around each betting spot.
    this.ringGeoInner = new THREE.RingGeometry(0.345, 0.372, 72);
    this.ringGeoOuter = new THREE.RingGeometry(0.42, 0.426, 72);
    this.slotColors = {
      idle: new THREE.Color(0xc6a66f),
      active: new THREE.Color(0xf5d996),
      win: new THREE.Color(0xffd37e),
      blackjack: new THREE.Color(0xffe4a8),
      push: new THREE.Color(0xd9d0c0),
      lose: new THREE.Color(0x7c464e),
    };
  }

  _buildDust() {
    const count = 150;
    const positions = new Float32Array(count * 3);
    const base = new Float32Array(count * 3);
    const phases = new Float32Array(count);
    let seed = 99;
    const rand = () => {
      seed = (seed * 16807) % 2147483647;
      return (seed - 1) / 2147483646;
    };
    for (let i = 0; i < count; i += 1) {
      const x = (rand() - 0.5) * 10.5;
      const y = 0.45 + rand() * 4.2;
      const z = -5.6 + rand() * 8.8;
      base[i * 3] = x;
      base[i * 3 + 1] = y;
      base[i * 3 + 2] = z;
      positions[i * 3] = x;
      positions[i * 3 + 1] = y;
      positions[i * 3 + 2] = z;
      phases[i] = rand() * Math.PI * 2;
    }
    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    const material = new THREE.PointsMaterial({
      size: 0.05,
      map: Art.createDotTexture(),
      color: 0xffd7a0,
      transparent: true,
      opacity: 0.36,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      sizeAttenuation: true,
      toneMapped: false,
    });
    const dust = new THREE.Points(geometry, material);
    dust.frustumCulled = false;
    this.scene.add(dust);
    this.dust = dust;
    this.dustBase = base;
    this.dustPhases = phases;
  }

  _buildBursts() {
    const count = 180;
    const geometry = new THREE.OctahedronGeometry(0.022, 0);
    const material = new THREE.MeshBasicMaterial({ color: 0xffffff, toneMapped: false });
    const mesh = new THREE.InstancedMesh(geometry, material, count);
    mesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    mesh.frustumCulled = false;
    const dummy = new THREE.Object3D();
    dummy.scale.setScalar(0);
    dummy.updateMatrix();
    const white = new THREE.Color(0xffffff);
    for (let i = 0; i < count; i += 1) {
      mesh.setMatrixAt(i, dummy.matrix);
      mesh.setColorAt(i, white);
    }
    mesh.instanceColor.needsUpdate = true;
    this.scene.add(mesh);
    this.burstMesh = mesh;
    this.burstItems = new Array(count).fill(null);
    this.burstDummy = dummy;
  }

  _setupComposer() {
    const renderTarget = new THREE.WebGLRenderTarget(16, 16, {
      type: THREE.HalfFloatType,
      samples: this.fastMode ? 0 : this.isSoftwareRenderer ? 2 : 4,
      depthBuffer: true,
    });
    const composer = new EffectComposer(this.renderer, renderTarget);
    composer.setPixelRatio(this.pixelRatio);
    composer.setSize(this.width, this.height);
    composer.addPass(new RenderPass(this.scene, this.camera));
    this.bloomPass = new UnrealBloomPass(
      new THREE.Vector2(this.width, this.height),
      this.fastMode ? 0.0 : this.isSoftwareRenderer ? 0.2 : 0.22,
      0.5,
      0.93,
    );
    composer.addPass(this.bloomPass);
    composer.addPass(new OutputPass());
    this.composer = composer;
  }

  _initCamera() {
    const rig = this._desiredRig(0);
    this.camState = {
      pos: rig.pos.clone(),
      target: rig.target.clone(),
      fov: rig.fov,
    };
    this.camera.position.copy(rig.pos);
    this.camera.lookAt(rig.target);
    this.camera.fov = rig.fov;
    this.camera.updateProjectionMatrix();
  }

  /* ----------------------------------------------------------------------- */
  /* Tweening                                                                */
  /* ----------------------------------------------------------------------- */

  dur(ms) {
    return Math.max(40, Math.round(ms * (this.reducedMotion ? 0.55 : 1)));
  }

  _tween({ duration = 300, delay = 0, ease = easeOutCubic, update = null, complete = null }) {
    return new Promise((resolve) => {
      this.tweens.push({
        elapsed: -delay,
        duration: Math.max(1, duration),
        ease,
        update,
        complete,
        resolve,
      });
    });
  }

  _updateTweens(dtMs) {
    const list = this.tweens;
    for (let i = list.length - 1; i >= 0; i -= 1) {
      const tw = list[i];
      if (!tw) continue;
      tw.elapsed += dtMs;
      if (tw.elapsed < 0) continue;
      const raw = Math.min(1, tw.elapsed / tw.duration);
      const eased = tw.ease(raw);
      if (tw.update) tw.update(eased, raw);
      if (raw >= 1) {
        list.splice(i, 1);
        if (tw.complete) tw.complete();
        tw.resolve();
      }
    }
  }

  /* ----------------------------------------------------------------------- */
  /* Cards                                                                   */
  /* ----------------------------------------------------------------------- */

  _getFaceMaterial(card) {
    const key = `${card.rank}-${card.suit}`;
    if (this.cardFaceMats.has(key)) return this.cardFaceMats.get(key);
    const texture = Art.createCardFaceTexture(card, this.maxAniso);
    const material = new THREE.MeshStandardMaterial({
      map: texture,
      color: 0xc9c0ad,
      roughness: 0.47,
      metalness: 0.02,
      envMapIntensity: 0.35,
    });
    this.cardFaceMats.set(key, material);
    return material;
  }

  _createCardMesh(card) {
    const group = new THREE.Group();
    const body = new THREE.Mesh(this.cardBodyGeo, this.cardBodyMat);
    body.castShadow = true;
    body.receiveShadow = true;
    group.add(body);
    const face = new THREE.Mesh(this.cardFaceGeo, this._getFaceMaterial(card));
    face.position.z = 0.0083;
    group.add(face);
    const back = new THREE.Mesh(this.cardFaceGeo, this.cardBackMat);
    back.position.z = -0.0083;
    back.rotation.y = Math.PI;
    group.add(back);
    group.userData = { card, faceUp: 1 };
    return group;
  }

  _handCenterX(index) {
    const total = Math.max(1, this.handCounts.length);
    const spread = total <= 1 ? 0 : total === 2 ? 1.02 : total === 3 ? 1.46 : 1.68;
    return (index - (total - 1) / 2) * spread;
  }

  _handCardPose(handIndex, cardIndex) {
    const center = this._handCenterX(handIndex);
    const n = Math.max(1, this.handCounts[handIndex] || cardIndex + 1);
    const spacing = n <= 3 ? 0.445 : n === 4 ? 0.36 : Math.max(0.275, 1.68 / (n - 1));
    const offset = (cardIndex - (n - 1) / 2) * spacing;
    return {
      x: center + offset,
      y: CARD_Y + (n > 4 ? (cardIndex % 2) * 0.002 : 0),
      z: HAND_Z + Math.abs(offset) * 0.075,
      yaw: offset * 0.25,
    };
  }

  _dealerCardPose(index, n) {
    const offset = (index - (n - 1) / 2) * 0.48;
    return {
      x: offset,
      y: CARD_Y,
      z: DEALER_Z + Math.abs(offset) * 0.045,
      yaw: offset * 0.3,
    };
  }

  _ensureHandMap(handIndex) {
    if (!this.cardsByHand.has(handIndex)) this.cardsByHand.set(handIndex, new Map());
    return this.cardsByHand.get(handIndex);
  }

  _animateCardIn(mesh, pose, faceUp, { duration = 560, delay = 0, arc = 0.5 } = {}) {
    const start = this.shoeOrigin.clone();
    const uid = mesh.userData.card.uid || 0;
    start.x += (hash2(uid, 1.3) - 0.5) * 0.035;
    start.z += (hash2(uid, 4.1) - 0.5) * 0.03;
    const target = new THREE.Vector3(pose.x, pose.y, pose.z);
    const startYaw = pose.yaw + 0.65 + hash2(uid, 2.7) * 0.6;
    const qStart = flatQuaternion(startYaw, 1);
    const qEnd = flatQuaternion(pose.yaw, faceUp ? 0 : 1);

    mesh.position.copy(start);
    mesh.quaternion.copy(qStart);

    return this._tween({
      duration: this.dur(duration),
      delay,
      ease: easeInOutCubic,
      update: (_, raw) => {
        const travel = easeInOutCubic(Math.min(1, raw * 1.05));
        mesh.position.lerpVectors(start, target, travel);
        mesh.position.y += Math.sin(Math.PI * raw) * arc * (1 - raw * 0.25);
        const spin = smoothstep(clamp((raw - 0.16) / 0.72, 0, 1));
        mesh.quaternion.slerpQuaternions(qStart, qEnd, spin);
      },
      complete: () => {
        mesh.position.copy(target);
        mesh.quaternion.copy(qEnd);
        mesh.userData.faceUp = faceUp ? 1 : 0;
        mesh.userData.pose = { ...pose, y: target.y };
      },
    });
  }

  /**
   * Deal a card from the shoe. For hands, `cardIndex` is the slot in that hand
   * (handCounts must already describe the expected number of cards).
   */
  async dealCard({ zone = 'hand', handIndex = 0, cardIndex = 0, card, faceUp = true, duration = 560, arc = 0.5 }) {
    const mesh = this._createCardMesh(card);
    this.cardLayer.add(mesh);
    let pose;

    if (zone === 'dealer') {
      const index = this.dealerCards.length;
      this.dealerCards.push(mesh);
      const poses = this.dealerCards.map((_, i) => this._dealerCardPose(i, this.dealerCards.length));
      // Existing dealer cards slide apart to make room for the new one.
      for (let i = 0; i < index; i += 1) {
        const other = this.dealerCards[i];
        this._moveCardToPose(other, poses[i], 260);
      }
      pose = poses[index];
      mesh.userData = { ...mesh.userData, zone: 'dealer', index, faceUp: faceUp ? 1 : 0, pose };
    } else {
      const map = this._ensureHandMap(handIndex);
      map.set(cardIndex, mesh);
      pose = this._handCardPose(handIndex, cardIndex);
      mesh.userData = { ...mesh.userData, zone: 'hand', handIndex, cardIndex, faceUp: faceUp ? 1 : 0, pose };
    }

    await this._animateCardIn(mesh, pose, faceUp, { duration, arc });
    return mesh;
  }

  _moveCardToPose(mesh, pose, duration = 360) {
    const startPos = mesh.position.clone();
    const endPos = new THREE.Vector3(pose.x, pose.y, pose.z);
    const qStart = mesh.quaternion.clone();
    const qEnd = flatQuaternion(pose.yaw, mesh.userData.faceUp ? 0 : 1);
    if (startPos.distanceToSquared(endPos) < 0.00001 && qStart.angleTo(qEnd) < 0.001) {
      mesh.userData.pose = pose;
      return Promise.resolve();
    }
    return this._tween({
      duration: this.dur(duration),
      ease: easeInOutCubic,
      update: (t) => {
        mesh.position.lerpVectors(startPos, endPos, t);
        mesh.quaternion.slerpQuaternions(qStart, qEnd, t);
      },
      complete: () => {
        mesh.position.copy(endPos);
        mesh.quaternion.copy(qEnd);
        mesh.userData.pose = pose;
      },
    });
  }

  async revealHole(mesh, { duration = 560 } = {}) {
    if (!mesh) return;
    if (mesh.userData.faceUp === 1) return;
    const pose = mesh.userData.pose || this._dealerCardPose(mesh.userData.index || 1, this.dealerCards.length);
    const baseY = pose.y;
    const qStart = flatQuaternion(pose.yaw, 1);
    const qEnd = flatQuaternion(pose.yaw, 0);
    await this._tween({
      duration: this.dur(duration),
      ease: easeInOutCubic,
      update: (t, raw) => {
        mesh.position.set(pose.x, baseY + Math.sin(Math.PI * raw) * 0.16, pose.z);
        mesh.quaternion.slerpQuaternions(qStart, qEnd, smoothstep(clamp((raw - 0.08) / 0.84, 0, 1)));
      },
      complete: () => {
        mesh.position.set(pose.x, baseY, pose.z);
        mesh.quaternion.copy(qEnd);
        mesh.userData.faceUp = 1;
      },
    });
  }

  /**
   * Reflow every hand card and bet stack to a new number of hands/cards.
   * `counts[handIndex]` is the expected total card count for layout purposes.
   */
  setTableLayout(counts, { animate = true } = {}) {
    this.handCounts = counts.length ? counts.slice() : [1];
    const jobs = [];

    for (const [handIndex, map] of this.cardsByHand.entries()) {
      for (const [cardIndex, mesh] of map.entries()) {
        const pose = this._handCardPose(handIndex, cardIndex);
        if (animate && !this.reducedMotion) jobs.push(this._moveCardToPose(mesh, pose, 360));
        else {
          mesh.position.set(pose.x, pose.y, pose.z);
          mesh.quaternion.copy(flatQuaternion(pose.yaw, mesh.userData.faceUp ? 0 : 1));
          mesh.userData.pose = pose;
        }
      }
    }

    for (const slot of this.slots) {
      if (!slot) continue;
      const targetX = this._handCenterX(slot.index);
      const startX = slot.group.position.x;
      if (Math.abs(startX - targetX) < 0.002) continue;
      if (animate && !this.reducedMotion) {
        jobs.push(
          this._tween({
            duration: this.dur(360),
            ease: easeInOutCubic,
            update: (t) => {
              slot.group.position.x = lerp(startX, targetX, t);
            },
          }),
        );
      } else {
        slot.group.position.x = targetX;
      }
    }
    return Promise.all(jobs);
  }

  /**
   * Reassign a split hand's second card to the new hand before reflow/dealing.
   * The newest hand is appended at the end, so old hand indexes stay stable.
   */
  async prepareSplit(fromHand, toHand, expectedCounts) {
    const fromMap = this._ensureHandMap(fromHand);
    const mesh = fromMap.get(1);
    if (mesh) {
      fromMap.delete(1);
      const toMap = this._ensureHandMap(toHand);
      toMap.set(0, mesh);
      mesh.userData.handIndex = toHand;
      mesh.userData.cardIndex = 0;
    }
    return this.setTableLayout(expectedCounts, { animate: true });
  }

  getHandAnchor(handIndex) {
    return { x: this._handCenterX(handIndex), y: TABLE_TOP + 0.07, z: HAND_Z - 0.57 };
  }

  getDealerAnchor() {
    const count = Math.max(1, this.dealerCards.length);
    const rowHalfWidth = ((count - 1) / 2) * 0.48 + 0.38;
    return { x: rowHalfWidth + 0.48, y: TABLE_TOP + 0.07, z: DEALER_Z - 0.02 };
  }

  projectPoint(x, y, z) {
    const v = this._projectVec || (this._projectVec = new THREE.Vector3());
    v.set(x, y, z).project(this.camera);
    return {
      x: (v.x * 0.5 + 0.5) * this.width,
      y: (-v.y * 0.5 + 0.5) * this.height,
      visible: v.z > -1 && v.z < 1,
    };
  }

  /** Sweep cards and chips away before the next shoe/round. */
  async clearTable() {
    const meshes = [];
    for (const map of this.cardsByHand.values()) {
      for (const mesh of map.values()) meshes.push(mesh);
    }
    meshes.push(...this.dealerCards);
    this.cardsByHand.clear();
    this.dealerCards = [];
    this.handCounts = [1];
    this._removeAllSlots();

    const jobs = meshes.map((mesh, i) => {
      const fromPos = mesh.position.clone();
      const fromQuat = mesh.quaternion.clone();
      const fromScale = mesh.scale.clone();
      return this._tween({
        duration: this.dur(300),
        delay: Math.min(i * 16, 190),
        ease: easeInCubic,
        update: (t) => {
          mesh.position.set(fromPos.x, fromPos.y + t * 0.28, fromPos.z);
          mesh.quaternion.copy(fromQuat).multiply(new THREE.Quaternion().setFromAxisAngle(Y_AXIS, t * 0.5));
          mesh.scale.copy(fromScale).multiplyScalar(1 - t * 0.96);
        },
        complete: () => {
          mesh.parent?.remove(mesh);
        },
      });
    });
    await Promise.all(jobs);
  }

  /* ----------------------------------------------------------------------- */
  /* Chips and betting spots                                                 */
  /* ----------------------------------------------------------------------- */

  _getChipMaterials(denomination) {
    if (this.chipMatCache.has(denomination)) return this.chipMatCache.get(denomination);
    const textures = Art.createChipTextures(denomination, this.maxAniso);
    const top = new THREE.MeshStandardMaterial({
      map: textures.top,
      roughness: 0.36,
      metalness: 0.22,
      envMapIntensity: 0.95,
    });
    const side = new THREE.MeshStandardMaterial({
      map: textures.side,
      roughness: 0.42,
      metalness: 0.24,
      envMapIntensity: 0.95,
    });
    const materials = [side, top, top];
    this.chipMatCache.set(denomination, materials);
    return materials;
  }

  _createSlot(index) {
    const group = new THREE.Group();
    group.position.set(this._handCenterX(index), TABLE_TOP, BET_Z);
    const ringGroup = new THREE.Group();
    ringGroup.position.y = 0.011;
    const innerMat = new THREE.MeshBasicMaterial({
      color: 0xc6a66f,
      transparent: true,
      opacity: 0.28,
      depthWrite: false,
      toneMapped: false,
      side: THREE.DoubleSide,
    });
    const outerMat = innerMat.clone();
    outerMat.opacity = 0.13;
    const inner = new THREE.Mesh(this.ringGeoInner, innerMat);
    inner.rotation.x = -Math.PI / 2;
    const outer = new THREE.Mesh(this.ringGeoOuter, outerMat);
    outer.rotation.x = -Math.PI / 2;
    ringGroup.add(inner, outer);
    const chipGroup = new THREE.Group();
    group.add(ringGroup, chipGroup);
    this.scene.add(group);
    return {
      index,
      group,
      ringGroup,
      innerMat,
      outerMat,
      chipGroup,
      amount: -1,
      chipCount: 0,
      active: false,
      result: null,
      pulse: false,
    };
  }

  _styleSlot(slot, { active = false, result = null }) {
    let color = this.slotColors.idle;
    let opacity = 0.24;
    let outerOpacity = 0.12;
    let pulse = false;
    if (active) {
      color = this.slotColors.active;
      opacity = 0.98;
      outerOpacity = 0.55;
      pulse = true;
    } else if (result === 'win') {
      color = this.slotColors.win;
      opacity = 0.78;
      outerOpacity = 0.38;
      pulse = true;
    } else if (result === 'blackjack') {
      color = this.slotColors.blackjack;
      opacity = 0.96;
      outerOpacity = 0.5;
      pulse = true;
    } else if (result === 'push') {
      color = this.slotColors.push;
      opacity = 0.52;
      outerOpacity = 0.22;
    } else if (result === 'lose') {
      color = this.slotColors.lose;
      opacity = 0.44;
      outerOpacity = 0.16;
    }
    slot.active = active;
    slot.result = result;
    slot.pulse = pulse;
    slot.innerMat.color.copy(color);
    slot.outerMat.color.copy(color);
    slot.innerMat.opacity = opacity;
    slot.outerMat.opacity = outerOpacity;
    slot.outerBaseOpacity = outerOpacity;
    if (!pulse) slot.ringGroup.scale.setScalar(1);
  }

  _fillSlotChips(slot) {
    const oldCount = slot.chipCount;
    slot.chipGroup.clear();
    const chips = chipsForAmount(slot.amount);
    slot.chipCount = chips.length;
    const rand = (k) => hash2(slot.index * 13.7 + 2.1, k * 1.37 + 0.7);

    chips.forEach((denomination, i) => {
      const mesh = new THREE.Mesh(this.chipGeo, this._getChipMaterials(denomination));
      mesh.castShadow = true;
      mesh.receiveShadow = true;
      const angle = rand(i) * Math.PI * 2;
      const jitter = i >= 2 ? (rand(i + 19) - 0.5) * 0.012 : 0;
      mesh.position.set(Math.cos(angle) * jitter, 0.04 + i * 0.0615, Math.sin(angle) * jitter);
      mesh.rotation.y = (rand(i + 31) - 0.5) * 0.045;
      mesh.rotation.z = (rand(i + 7) - 0.5) * 0.025;
      slot.chipGroup.add(mesh);
      if (i >= oldCount) {
        const targetY = mesh.position.y;
        mesh.position.y += 0.18;
        mesh.scale.setScalar(0.74);
        this._tween({
          duration: this.dur(300),
          delay: i * 16,
          ease: easeOutBack,
          update: (t) => {
            mesh.position.y = lerp(targetY + 0.18, targetY, t);
            mesh.scale.setScalar(lerp(0.74, 1, Math.min(1, t * 1.02)));
          },
          complete: () => {
            mesh.position.y = targetY;
            mesh.scale.setScalar(1);
          },
        });
      }
    });
  }

  /**
   * Reconcile the table's chip stacks. Each entry maps to one hand index:
   * `{ amount, active?, result? }`. Pass an empty array to clear.
   */
  setBets(stacks) {
    const wanted = Array.isArray(stacks) ? stacks : [];
    for (let i = this.slots.length - 1; i >= 0; i -= 1) {
      if (i >= wanted.length) this._removeSlot(i);
    }
    for (let i = 0; i < wanted.length; i += 1) {
      const spec = wanted[i] || { amount: 0 };
      const amount = Math.max(0, Math.floor(Number(spec.amount) || 0));
      if (amount <= 0) {
        if (this.slots[i]) this._removeSlot(i);
        continue;
      }
      let slot = this.slots[i];
      if (!slot) {
        slot = this._createSlot(i);
        this.slots[i] = slot;
      }
      slot.index = i;
      slot.group.position.set(this._handCenterX(i), TABLE_TOP, BET_Z);
      if (slot.amount !== amount) {
        slot.amount = amount;
        this._fillSlotChips(slot);
      }
      this._styleSlot(slot, { active: Boolean(spec.active), result: spec.result || null });
    }
  }

  _removeSlot(index) {
    const slot = this.slots[index];
    if (!slot) return;
    this.slots[index] = null;
    const group = slot.group;
    const tween = this._tween({
      duration: this.dur(180),
      ease: easeInCubic,
      update: (t) => group.scale.setScalar(Math.max(0.001, 1 - t)),
      complete: () => group.parent?.remove(group),
    });
    return tween;
  }

  _removeAllSlots() {
    for (const slot of this.slots) {
      if (slot && slot.group.parent) slot.group.parent.remove(slot.group);
    }
    this.slots = [];
  }

  /* ----------------------------------------------------------------------- */
  /* Celebration                                                             */
  /* ----------------------------------------------------------------------- */

  spawnBurst({ x = 0, z = HAND_Z, count = 22, power = 1, palette = null }) {
    const colors = palette || [0xffd27a, 0xffe7b1, 0xd9ad61, 0xf9c674, 0xfff4d8];
    const tempColor = new THREE.Color();
    let spawned = 0;
    for (let i = 0; i < this.burstItems.length && spawned < count; i += 1) {
      if (this.burstItems[i]) continue;
      const angle = Math.random() * Math.PI * 2;
      const speed = (0.55 + Math.random() * 1.85) * power;
      this.burstItems[i] = {
        age: 0,
        life: 0.82 + Math.random() * 0.62,
        x: x + (Math.random() - 0.5) * 0.45,
        y: TABLE_TOP + 0.25 + Math.random() * 0.12,
        z: z + (Math.random() - 0.5) * 0.35,
        vx: Math.cos(angle) * speed,
        vy: (1.55 + Math.random() * 2.15) * power,
        vz: Math.sin(angle) * speed * 0.65,
        size: 0.42 + Math.random() * 0.55,
        spinX: (Math.random() - 0.5) * 9,
        spinY: (Math.random() - 0.5) * 8,
        spinZ: (Math.random() - 0.5) * 9,
        rx: Math.random() * 6,
        ry: Math.random() * 6,
        rz: Math.random() * 6,
      };
      tempColor.set(colors[Math.floor(Math.random() * colors.length)]);
      this.burstMesh.setColorAt(i, tempColor);
      spawned += 1;
    }
    this.burstMesh.instanceColor.needsUpdate = true;
  }

  celebrate(x = 0, kind = 'win') {
    if (kind === 'blackjack') {
      this.spawnBurst({ x, count: 34, power: 1.18 });
      this.kick(0.075);
      this._tween({
        duration: 1,
        delay: 210,
        update: () => {},
        complete: () => this.spawnBurst({ x: x + 0.25, count: 16, power: 1.02 }),
      });
      this._tween({
        duration: 1,
        delay: 420,
        update: () => {},
        complete: () => this.spawnBurst({ x: x - 0.25, count: 9, power: 0.92 }),
      });
    } else if (kind === 'win') {
      this.spawnBurst({ x, count: 18, power: 0.95 });
      this.kick(0.028);
    } else if (kind === 'push') {
      this.spawnBurst({ x, count: 7, power: 0.58, palette: [0xd9d0c0, 0xffe8bd, 0xb6afa2] });
    }
  }

  kick(amount) {
    this.shake = Math.max(this.shake, amount);
  }

  _updateBursts(dt) {
    const dummy = this.burstDummy;
    let changed = false;
    for (let i = 0; i < this.burstItems.length; i += 1) {
      const item = this.burstItems[i];
      if (!item) continue;
      changed = true;
      item.age += dt;
      if (item.age >= item.life) {
        this.burstItems[i] = null;
        dummy.position.set(0, -20, 0);
        dummy.scale.setScalar(0);
        dummy.rotation.set(0, 0, 0);
        dummy.updateMatrix();
        this.burstMesh.setMatrixAt(i, dummy.matrix);
        continue;
      }
      item.vy -= 5.4 * dt;
      const drag = Math.exp(-dt * 0.55);
      item.vx *= drag;
      item.vz *= drag;
      item.x += item.vx * dt;
      item.y += item.vy * dt;
      item.z += item.vz * dt;
      item.rx += item.spinX * dt;
      item.ry += item.spinY * dt;
      item.rz += item.spinZ * dt;
      const life = 1 - item.age / item.life;
      const scale = item.size * (0.35 + Math.sin(Math.PI * Math.min(1, 1 - life * 0.92)) * 0.9) * Math.max(0, life * 3.2);
      dummy.position.set(item.x, item.y, item.z);
      dummy.rotation.set(item.rx, item.ry, item.rz);
      const sparkScale = Math.max(0.0001, scale);
      dummy.scale.set(sparkScale * 0.72, sparkScale * 1.28, sparkScale * 0.3);
      dummy.updateMatrix();
      this.burstMesh.setMatrixAt(i, dummy.matrix);
    }
    if (changed) this.burstMesh.instanceMatrix.needsUpdate = true;
  }

  _updateDust(dt, time) {
    if (!this.dust) return;
    const attr = this.dust.geometry.attributes.position;
    const arr = attr.array;
    const base = this.dustBase;
    const phases = this.dustPhases;
    const count = phases.length;
    for (let i = 0; i < count; i += 1) {
      const phase = phases[i];
      arr[i * 3] = base[i * 3] + Math.sin(time * 0.12 + phase) * 0.22;
      arr[i * 3 + 1] = base[i * 3 + 1] + Math.sin(time * 0.18 + phase * 1.7) * 0.16;
      arr[i * 3 + 2] = base[i * 3 + 2] + Math.cos(time * 0.1 + phase) * 0.18;
    }
    attr.needsUpdate = true;
  }

  _updateRings() {
    for (const slot of this.slots) {
      if (!slot) continue;
      if (slot.pulse) {
        const phase = this.time * 3.0 - slot.index * 0.8;
        const scale = 1 + Math.sin(phase) * 0.034;
        slot.ringGroup.scale.setScalar(scale);
        slot.outerMat.opacity = (slot.outerBaseOpacity || 0.3) * (0.76 + 0.24 * Math.sin(phase + 0.8));
      }
    }
  }

  /* ----------------------------------------------------------------------- */
  /* Camera                                                                  */
  /* ----------------------------------------------------------------------- */

  setCameraMode(mode) {
    this.cameraMode = mode;
  }

  setFocus(focusShift) {
    this.focusShift = clamp(focusShift, -0.32, 0.32);
    if (this.dealer) this.dealer.lookTarget = clamp(focusShift * 0.9, -0.32, 0.32);
  }

  _desiredRig(time) {
    const aspect = this.width / this.height;
    const px = this.reducedMotion ? 0 : this.pointer.x;
    const py = this.reducedMotion ? 0 : this.pointer.y;
    const drift = this.reducedMotion ? 0 : 1;

    if (this.cameraMode === 'lobby') {
      if (aspect >= 1.18) {
        const pos = new THREE.Vector3(
          -0.55 + Math.sin(time * 0.11) * 0.24 * drift + px * 0.5,
          3.15 + Math.sin(time * 0.075) * 0.08 * drift - py * 0.14,
          10.95,
        );
        const target = new THREE.Vector3(-1.95 + px * 0.11, 1.35 + Math.sin(time * 0.09) * 0.05 * drift, -1.55);
        return { pos, target, fov: 32.5 };
      }
      const pos = new THREE.Vector3(
        Math.sin(time * 0.1) * 0.16 * drift + px * 0.32,
        4.45 - py * 0.1,
        11.1,
      );
      const target = new THREE.Vector3(px * 0.06, 2.08, -2.15);
      return { pos, target, fov: 44 };
    }

    if (aspect >= 1.22) {
      const pos = new THREE.Vector3(px * 0.22, 4.9 - py * 0.07, 8.8);
      const target = new THREE.Vector3(this.focusShift + px * 0.06, 0.95, -0.4);
      return { pos, target, fov: 37 };
    }

    // Portrait / tablet: frame the middle of the table and dolly back as the
    // player splits into more hands so every hand stays comfortably in view.
    const narrow = aspect < 0.82;
    const fov = narrow ? 46 : 38;
    const halfWidthBase = narrow ? 2.08 : 3.15;
    const halfTan = Math.tan((fov * Math.PI) / 360);
    let distance = halfWidthBase / (halfTan * aspect);
    distance = clamp(distance, 7.4, 22);
    if (narrow && this.handCounts.length > 1) {
      let maxAbs = 0;
      for (let i = 0; i < this.handCounts.length; i += 1) {
        maxAbs = Math.max(maxAbs, Math.abs(this._handCenterX(i)));
      }
      const neededHalfWidth = Math.max(halfWidthBase, maxAbs + 0.9);
      distance *= clamp(neededHalfWidth / halfWidthBase, 1, 1.6);
    }
    const target = new THREE.Vector3(narrow ? px * 0.035 : px * 0.05, 0.44, -0.05);
    const dir = new THREE.Vector3(0, 0.456, 0.89).normalize();
    const pos = target.clone().addScaledVector(dir, distance);
    pos.x += px * 0.13;
    pos.y -= py * 0.045;
    return { pos, target, fov };
  }

  _updateCamera(dt) {
    const ease = 1 - Math.exp(-dt * 3.8);
    this.pointer.x = lerp(this.pointer.x, this.pointerTarget.x, 1 - Math.exp(-dt * 4.5));
    this.pointer.y = lerp(this.pointer.y, this.pointerTarget.y, 1 - Math.exp(-dt * 4.5));
    const rig = this._desiredRig(this.time);
    this.camState.pos.lerp(rig.pos, ease);
    this.camState.target.lerp(rig.target, ease);
    this.camState.fov = lerp(this.camState.fov, rig.fov, ease);

    this.camera.position.copy(this.camState.pos);
    this.camera.lookAt(this.camState.target);
    if (Math.abs(this.camera.fov - this.camState.fov) > 0.002) {
      this.camera.fov = this.camState.fov;
      this.camera.updateProjectionMatrix();
    }

    if (this.shake > 0.0008) {
      this.shakeSeed += dt * 31;
      const amp = this.shake;
      this.camera.position.x += Math.sin(this.shakeSeed * 1.7) * amp;
      this.camera.position.y += Math.cos(this.shakeSeed * 2.3) * amp * 0.7;
      this.camera.lookAt(
        this.camState.target.x + Math.sin(this.shakeSeed * 1.1) * amp * 0.35,
        this.camState.target.y + Math.cos(this.shakeSeed * 1.6) * amp * 0.25,
        this.camState.target.z,
      );
      this.shake *= Math.exp(-dt * 7.5);
    } else {
      this.shake = 0;
    }
  }

  _onResize() {
    this.width = window.innerWidth;
    this.height = window.innerHeight;
    this.renderer.setPixelRatio(this.pixelRatio);
    this.renderer.setSize(this.width, this.height, false);
    this.camera.aspect = this.width / this.height;
    this.camera.updateProjectionMatrix();
    if (this.composer) {
      this.composer.setPixelRatio(this.pixelRatio);
      this.composer.setSize(this.width, this.height);
    }
    if (this.bloomPass) this.bloomPass.setSize(this.width, this.height);
  }

  /* ----------------------------------------------------------------------- */
  /* Frame loop                                                              */
  /* ----------------------------------------------------------------------- */

  _loop(timestamp) {
    const rawDt = this.lastTimestamp ? timestamp - this.lastTimestamp : 16.67;
    const dtMs = clamp(rawDt, 1, 50);
    const dt = dtMs / 1000;
    this.lastTimestamp = timestamp;
    this.time += dt;

    this._updateTweens(dtMs);
    this._updateCamera(dt);
    this._updateBursts(dt);
    this._updateDust(dt, this.time);
    this._updateRings();
    this.room?.update?.(dt, this.time);
    this.dealer?.update?.(dt, this.time);
    this.props?.update?.(dt, this.time);
    if (this.frameCallback) this.frameCallback({ time: this.time, dt });
    this.composer.render();

    if (this.onFirstFrame) {
      const cb = this.onFirstFrame;
      this.onFirstFrame = null;
      cb();
    }
    this.raf = requestAnimationFrame(this._loop);
  }

  dispose() {
    cancelAnimationFrame(this.raf);
    window.removeEventListener('resize', this._onResize);
    this.renderer.dispose();
  }
}
