/**
 * SALON 21 — the room, the croupier and the table-top props.
 *
 * Kept apart from world.js so that renderer, cards and camera logic stay clear
 * of this scene dressing. All geometry is procedural.
 */

import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import * as Art from './art.js';

const TABLE_TOP = 0.434;
const FLOOR_Y = -0.66;
const BACK_Z = -8.55;
const TAU = Math.PI * 2;

function rngFrom(seed) {
  let state = seed >>> 0;
  return () => {
    state = (Math.imul(state, 1664525) + 1013904223) >>> 0;
    return state / 4294967296;
  };
}

function roundedBox(w, h, d, r, mat, x = 0, y = 0, z = 0) {
  const mesh = new THREE.Mesh(new RoundedBoxGeometry(w, h, d, 2, r), mat);
  mesh.position.set(x, y, z);
  return mesh;
}

function capsuleBetween(a, b, radius, mat, { castShadow = true } = {}) {
  const direction = new THREE.Vector3().subVectors(b, a);
  const length = direction.length();
  const geometry = new THREE.CapsuleGeometry(radius, Math.max(0.01, length - radius * 0.4), 8, 20);
  const mesh = new THREE.Mesh(geometry, mat);
  mesh.position.copy(a).add(b).multiplyScalar(0.5);
  mesh.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), direction.normalize());
  mesh.castShadow = castShadow;
  return mesh;
}

function archGeometry(width, rectHeight) {
  const shape = new THREE.Shape();
  const half = width / 2;
  shape.moveTo(-half, 0);
  shape.lineTo(half, 0);
  shape.lineTo(half, rectHeight);
  shape.absarc(0, rectHeight, half, 0, Math.PI, false);
  shape.lineTo(-half, 0);
  shape.closePath();
  const geo = new THREE.ShapeGeometry(shape, 32);
  const pos = geo.attributes.position;
  const uv = geo.attributes.uv;
  const totalHeight = rectHeight + half;
  for (let i = 0; i < pos.count; i += 1) {
    uv.setXY(i, (pos.getX(i) + half) / width, pos.getY(i) / totalHeight);
  }
  uv.needsUpdate = true;
  return geo;
}

/* ------------------------------------------------------------------------- */
/* Room                                                                       */
/* ------------------------------------------------------------------------- */

export function buildRoom(world) {
  const scene = world.scene;
  const aniso = world.maxAniso;
  const goldTrim = new THREE.MeshStandardMaterial({
    color: 0x8f7042,
    metalness: 0.84,
    roughness: 0.34,
    envMapIntensity: 1.15,
  });
  const darkTrim = new THREE.MeshStandardMaterial({
    color: 0x11201c,
    metalness: 0.42,
    roughness: 0.54,
    envMapIntensity: 0.75,
  });
  const frameMat = new THREE.MeshStandardMaterial({
    color: 0x493922,
    metalness: 0.82,
    roughness: 0.34,
    envMapIntensity: 1.05,
  });
  const frameDark = new THREE.MeshStandardMaterial({
    color: 0x211c14,
    metalness: 0.68,
    roughness: 0.42,
    envMapIntensity: 0.8,
  });

  // Polished dark floor and a rug beneath the table.
  const floor = new THREE.Mesh(
    new THREE.PlaneGeometry(42, 30),
    new THREE.MeshStandardMaterial({
      color: 0x080e0d,
      roughness: 0.3,
      metalness: 0.48,
      envMapIntensity: 0.62,
    }),
  );
  floor.rotation.x = -Math.PI / 2;
  floor.position.set(0, FLOOR_Y, -1.8);
  floor.receiveShadow = true;
  scene.add(floor);

  const rug = new THREE.Mesh(
    new THREE.PlaneGeometry(14.8, 9.9),
    new THREE.MeshStandardMaterial({
      map: Art.createRugTexture(aniso),
      roughness: 0.95,
      metalness: 0.04,
      envMapIntensity: 0.24,
    }),
  );
  rug.rotation.x = -Math.PI / 2;
  rug.position.set(0, FLOOR_Y + 0.004, -0.85);
  rug.receiveShadow = true;
  scene.add(rug);

  // Back wall.
  const wall = new THREE.Mesh(
    new THREE.PlaneGeometry(34, 13),
    new THREE.MeshStandardMaterial({ color: 0x0a1513, roughness: 0.88, metalness: 0.12, envMapIntensity: 0.35 }),
  );
  wall.position.set(0, 4.6, BACK_Z);
  wall.receiveShadow = true;
  scene.add(wall);

  // Fluted centre panel between the two tall windows.
  const fluteCount = 31;
  for (let i = 0; i < fluteCount; i += 1) {
    const x = -3.5 + (i / (fluteCount - 1)) * 7.0;
    const isEdge = i === 0 || i === fluteCount - 1;
    scene.add(
      roundedBox(0.07, 5.55, 0.055, 0.025, isEdge ? frameMat : darkTrim, x, 3.42, BACK_Z + 0.06),
    );
  }

  // Horizontal rails and pilasters.
  const railSpecs = [
    [16.2, 0.08, 0.1, 0.0, 5.85, -0.02, frameMat],
    [16.2, 0.055, 0.08, 0.0, 5.64, -0.02, frameDark],
    [16.2, 0.08, 0.1, 0.0, 1.0, -0.02, frameMat],
    [16.2, 0.05, 0.08, 0.0, 0.82, -0.02, frameDark],
    [16.2, 0.16, 0.16, 0.0, 0.66, 0.0, darkTrim],
  ];
  for (const [w, h, d, x, y, z, mat] of railSpecs) {
    scene.add(roundedBox(w, h, d, 0.02, mat, x, y, BACK_Z + 0.18 + z));
  }
  for (const x of [-3.72, 3.72, -7.66, 7.66]) {
    const pilaster = roundedBox(0.2, 5.2, 0.24, 0.035, darkTrim, x, 3.38, BACK_Z + 0.15);
    pilaster.castShadow = true;
    scene.add(pilaster);
    scene.add(roundedBox(0.026, 4.86, 0.03, 0.012, frameMat, x + (x < 0 ? 0.09 : -0.09), 3.38, BACK_Z + 0.285));
    for (const y of [0.94, 5.82]) {
      scene.add(roundedBox(0.3, 0.065, 0.3, 0.018, frameMat, x, y, BACK_Z + 0.17));
    }
  }

  // The marquee backing plate and its brass frame.
  scene.add(
    roundedBox(
      5.84,
      2.86,
      0.08,
      0.06,
      new THREE.MeshStandardMaterial({ color: 0x04100d, roughness: 0.66, metalness: 0.3 }),
      0,
      4.07,
      BACK_Z + 0.42,
    ),
  );
  for (const y of [2.66, 5.48]) {
    scene.add(roundedBox(5.98, 0.04, 0.07, 0.016, frameMat, 0, y, BACK_Z + 0.51));
  }
  for (const x of [-2.93, 2.93]) {
    scene.add(roundedBox(0.04, 2.82, 0.07, 0.016, frameMat, x, 4.07, BACK_Z + 0.51));
  }

  const signTexture = Art.createSignTexture(aniso);
  const signMat = new THREE.MeshBasicMaterial({
    map: signTexture,
    transparent: true,
    depthWrite: false,
    toneMapped: false,
    fog: false,
  });
  const sign = new THREE.Mesh(new THREE.PlaneGeometry(5.72, 2.86), signMat);
  sign.position.set(0, 4.06, BACK_Z + 0.5);
  sign.renderOrder = 6;
  scene.add(sign);

  // Two tall arched windows with different Montréal skyline crops.
  const windows = [];
  const windowWidth = 2.28;
  const rectHeight = 2.72;
  const windowBottom = 1.18;
  const levelX = 5.22;
  const rainMaterial = new THREE.LineBasicMaterial({
    color: 0xb3dce3,
    transparent: true,
    opacity: 0.3,
    depthWrite: false,
    toneMapped: false,
    fog: false,
  });

  [-1, 1].forEach((side, variant) => {
    const group = new THREE.Group();
    group.position.set(side * levelX, windowBottom, BACK_Z + 0.16);
    scene.add(group);

    const sky = new THREE.Mesh(
      archGeometry(windowWidth, rectHeight),
      new THREE.MeshBasicMaterial({
        map: Art.createSkylineTexture(variant, aniso),
        toneMapped: false,
        fog: false,
      }),
    );
    sky.position.z = 0.002;
    group.add(sky);

    for (const x of [-windowWidth / 2 - 0.035, windowWidth / 2 + 0.035]) {
      group.add(roundedBox(0.09, rectHeight + 0.08, 0.24, 0.024, frameMat, x, rectHeight / 2 - 0.02, 0.1));
    }
    group.add(roundedBox(windowWidth + 0.4, 0.11, 0.34, 0.03, frameMat, 0, -0.06, 0.15));
    group.add(roundedBox(windowWidth + 0.52, 0.055, 0.4, 0.02, frameDark, 0, -0.135, 0.17));

    const archPoints = [];
    const archRadius = windowWidth / 2 + 0.038;
    for (let i = 0; i <= 36; i += 1) {
      const a = (i / 36) * Math.PI;
      archPoints.push(new THREE.Vector3(Math.cos(a) * archRadius, rectHeight + Math.sin(a) * archRadius, 0.105));
    }
    const archCurve = new THREE.CatmullRomCurve3(archPoints);
    group.add(new THREE.Mesh(new THREE.TubeGeometry(archCurve, 52, 0.044, 8, false), frameMat));
    for (const sx of [-1, 1]) {
      const finial = new THREE.Mesh(new THREE.SphereGeometry(0.062, 18, 12), frameMat);
      finial.position.set(sx * archRadius, rectHeight, 0.108);
      group.add(finial);
    }

    group.add(
      roundedBox(
        0.032,
        rectHeight + windowWidth / 2 - 0.06,
        0.055,
        0.012,
        frameDark,
        0,
        (rectHeight + windowWidth / 2 - 0.06) / 2,
        0.095,
      ),
    );
    for (const frac of [0.34, 0.68, 1.0]) {
      group.add(roundedBox(windowWidth, 0.03, 0.055, 0.012, frameDark, 0, rectHeight * frac, 0.095));
    }

    // Rain running down the glass.
    const dropCount = 72;
    const positions = new Float32Array(dropCount * 6);
    const drops = [];
    const rng = rngFrom(1000 + variant * 77);
    for (let i = 0; i < dropCount; i += 1) {
      drops.push({
        x: (rng() - 0.5) * (windowWidth - 0.22),
        y: rng() * rectHeight,
        speed: 0.42 + rng() * 0.7,
        len: 0.1 + rng() * 0.18,
      });
    }
    const rainGeo = new THREE.BufferGeometry();
    rainGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    const rain = new THREE.LineSegments(rainGeo, rainMaterial);
    rain.position.z = 0.072;
    rain.frustumCulled = false;
    group.add(rain);

    const updateRain = (dt) => {
      for (let i = 0; i < dropCount; i += 1) {
        const drop = drops[i];
        drop.y -= drop.speed * dt;
        if (drop.y < -0.04) {
          drop.y = rectHeight + 0.06;
          drop.x = (rng() - 0.5) * (windowWidth - 0.22);
        }
        const o = i * 6;
        positions[o] = drop.x;
        positions[o + 1] = drop.y;
        positions[o + 2] = 0;
        positions[o + 3] = drop.x - 0.025;
        positions[o + 4] = drop.y + drop.len;
        positions[o + 5] = 0;
      }
      rainGeo.attributes.position.needsUpdate = true;
    };
    updateRain(0);
    windows.push({ updateRain });
  });

  // Vertical opal sconces flanking the marquee.
  const opalMat = new THREE.MeshStandardMaterial({
    color: 0xffe2b7,
    emissive: 0xffb363,
    emissiveIntensity: 2.45,
    roughness: 0.36,
    metalness: 0.0,
  });
  for (const side of [-1, 1]) {
    const sx = side * 3.42;
    const sy = 3.5;
    scene.add(roundedBox(0.25, 1.06, 0.065, 0.035, frameMat, sx, sy, BACK_Z + 0.36));
    scene.add(roundedBox(0.13, 0.78, 0.07, 0.035, frameDark, sx, sy, BACK_Z + 0.41));
    for (const offset of [-0.3, 0, 0.3]) {
      const rod = new THREE.Mesh(new THREE.CapsuleGeometry(0.056, 0.135, 6, 16), opalMat);
      rod.position.set(sx, sy + offset, BACK_Z + 0.51);
      scene.add(rod);
      const collar = new THREE.Mesh(new THREE.CylinderGeometry(0.064, 0.064, 0.028, 20), frameMat);
      collar.position.set(sx, sy + offset - 0.115, BACK_Z + 0.51);
      scene.add(collar);
      const collarTop = collar.clone();
      collarTop.position.y = sy + offset + 0.115;
      scene.add(collarTop);
    }
  }

  // A floating brass halo ring with opal globes above the table.
  const halo = new THREE.Group();
  halo.position.set(0, 5.36, -0.72);
  scene.add(halo);
  const haloRing = new THREE.Mesh(new THREE.TorusGeometry(2.28, 0.034, 8, 140), goldTrim);
  haloRing.rotation.x = Math.PI / 2;
  halo.add(haloRing);
  const haloInner = new THREE.Mesh(new THREE.TorusGeometry(2.02, 0.014, 6, 140), frameMat);
  haloInner.rotation.x = Math.PI / 2;
  halo.add(haloInner);
  const haloBulbMat = new THREE.MeshStandardMaterial({
    color: 0xffe3b9,
    emissive: 0xffb968,
    emissiveIntensity: 2.3,
    roughness: 0.32,
  });
  for (let i = 0; i < 10; i += 1) {
    const a = (i / 10) * TAU;
    const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.066, 16, 12), haloBulbMat);
    bulb.position.set(Math.cos(a) * 2.28, -0.09, Math.sin(a) * 2.28);
    bulb.scale.set(0.85, 1.35, 0.85);
    halo.add(bulb);
    const drop = new THREE.Mesh(new THREE.CylinderGeometry(0.01, 0.01, 0.08, 8), goldTrim);
    drop.position.set(Math.cos(a) * 2.28, -0.035, Math.sin(a) * 2.28);
    halo.add(drop);
    const spoke = new THREE.Mesh(new THREE.CylinderGeometry(0.011, 0.011, 0.26, 8), goldTrim);
    spoke.rotation.z = Math.PI / 2;
    spoke.rotation.y = -a;
    spoke.position.set(Math.cos(a) * 2.15, 0, Math.sin(a) * 2.15);
    halo.add(spoke);
  }
  for (const [sx, sz] of [[-1.45, 0], [1.45, 0], [0, -1.3]]) {
    const rod = new THREE.Mesh(new THREE.CylinderGeometry(0.014, 0.014, 2.2, 8), frameMat);
    rod.position.set(sx, 1.1, sz);
    halo.add(rod);
  }

  const update = (dt, time) => {
    signMat.opacity = 0.93 + 0.045 * Math.sin(time * 1.25) + 0.025 * Math.sin(time * 4.6 + 1.3);
    haloBulbMat.emissiveIntensity = 2.3 + Math.sin(time * 0.7) * 0.12;
    for (const windowItem of windows) windowItem.updateRain(dt);
  };

  return { update, signMat, windows, halo };
}

/* ------------------------------------------------------------------------- */
/* The croupier                                                                */
/* ------------------------------------------------------------------------- */

export function buildDealer(world) {
  const scene = world.scene;
  const root = new THREE.Group();
  root.name = 'TheCroupier';
  root.position.set(0, 0.55, -4.07);
  scene.add(root);

  const tuxMat = new THREE.MeshPhysicalMaterial({
    color: 0x080a0c,
    roughness: 0.45,
    metalness: 0.12,
    clearcoat: 0.24,
    clearcoatRoughness: 0.5,
    envMapIntensity: 0.72,
  });
  const satinMat = new THREE.MeshPhysicalMaterial({
    color: 0x131820,
    roughness: 0.22,
    metalness: 0.3,
    clearcoat: 0.42,
    clearcoatRoughness: 0.25,
    envMapIntensity: 0.95,
  });
  const shirtMat = new THREE.MeshStandardMaterial({
    color: 0xe9e2d4,
    roughness: 0.58,
    metalness: 0.0,
    envMapIntensity: 0.35,
    side: THREE.DoubleSide,
  });
  const goldSkin = new THREE.MeshStandardMaterial({
    color: 0xc89d5c,
    metalness: 0.64,
    roughness: 0.34,
    envMapIntensity: 1.05,
  });
  const hairMat = new THREE.MeshStandardMaterial({
    color: 0x08090a,
    roughness: 0.32,
    metalness: 0.25,
    envMapIntensity: 0.85,
    side: THREE.DoubleSide,
  });
  const blackMat = new THREE.MeshStandardMaterial({ color: 0x050607, roughness: 0.25, metalness: 0.2 });

  const body = new THREE.Group();
  body.scale.set(1.08, 1.04, 1.0);
  root.add(body);

  // Tailored torso built from a smooth lathe profile.
  const profile = [
    [0.34, -0.78],
    [0.4, -0.5],
    [0.44, -0.22],
    [0.49, 0.05],
    [0.555, 0.32],
    [0.63, 0.6],
    [0.688, 0.8],
    [0.635, 0.95],
    [0.44, 1.07],
    [0.27, 1.16],
    [0.18, 1.25],
  ].map(([r, y]) => new THREE.Vector2(r, y));
  const zScale = 0.64;
  const radiusAt = (y) => {
    if (y <= profile[0].y) return profile[0].x;
    for (let i = 1; i < profile.length; i += 1) {
      if (y <= profile[i].y) {
        const a = profile[i - 1];
        const b = profile[i];
        const t = (y - a.y) / (b.y - a.y);
        return a.x + (b.x - a.x) * t;
      }
    }
    return profile[profile.length - 1].x;
  };
  const torso = new THREE.Mesh(new THREE.LatheGeometry(profile, 56), tuxMat);
  torso.scale.z = zScale;
  torso.castShadow = true;
  torso.receiveShadow = true;
  body.add(torso);

  // Ribbons that hug the curved chest: shirt bib and satin lapels.
  const makeRibbon = (yTop, yBottom, centerFn, halfWidthFn, material, offset, rows = 28, cols = 10) => {
    const positions = [];
    const indices = [];
    for (let r = 0; r <= rows; r += 1) {
      const t = r / rows;
      const y = yTop + (yBottom - yTop) * t;
      const radius = radiusAt(y);
      const center = centerFn(y, t);
      const hw = halfWidthFn(y, t);
      for (let c = 0; c <= cols; c += 1) {
        const u = c / cols;
        const x = center + (u - 0.5) * 2 * hw;
        const z = Math.sqrt(Math.max(0.005, radius * radius - x * x)) * zScale + offset;
        positions.push(x, y, z);
      }
    }
    for (let r = 0; r < rows; r += 1) {
      for (let c = 0; c < cols; c += 1) {
        const a = r * (cols + 1) + c;
        const b = a + 1;
        const d = a + cols + 1;
        const e = d + 1;
        indices.push(a, d, b, b, d, e);
      }
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
    geo.setIndex(indices);
    geo.computeVertexNormals();
    return new THREE.Mesh(geo, material);
  };

  const bibTop = 1.145;
  const bibBottom = 0.31;
  const bibHalfWidth = (y) => {
    const peakY = 0.93;
    const peak = 0.215;
    if (y >= peakY) {
      return 0.072 + (peak - 0.072) * Math.min(1, (bibTop - y) / (bibTop - peakY));
    }
    const t = Math.max(0, (y - bibBottom) / (peakY - bibBottom));
    return 0.015 + (peak - 0.015) * Math.pow(Math.sin(t * Math.PI * 0.5), 0.85);
  };
  body.add(makeRibbon(bibTop, bibBottom, () => 0, bibHalfWidth, shirtMat, 0.014, 32, 10));

  const lapelHalfWidth = (y) => {
    const t = Math.max(0, Math.min(1, (y - 0.36) / (1.145 - 0.36)));
    return 0.055 + Math.sin(t * Math.PI) * 0.04 + t * 0.025;
  };
  const pipingMat = new THREE.MeshStandardMaterial({ color: 0xb08c50, metalness: 0.85, roughness: 0.3 });
  for (const side of [-1, 1]) {
    const centerFn = (y) => side * (bibHalfWidth(y) + 0.025 + lapelHalfWidth(y) * 0.88);
    body.add(makeRibbon(1.155, 0.36, centerFn, lapelHalfWidth, satinMat, 0.021, 28, 8));
    const pipingPts = [];
    for (let k = 0; k <= 22; k += 1) {
      const y = 1.15 - (k / 22) * (1.15 - 0.36);
      const x = centerFn(y) + side * lapelHalfWidth(y);
      const r = radiusAt(y);
      pipingPts.push(new THREE.Vector3(x, y, Math.sqrt(Math.max(0.005, r * r - x * x)) * zScale + 0.026));
    }
    const piping = new THREE.Mesh(
      new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pipingPts), 44, 0.0048, 5, false),
      pipingMat,
    );
    body.add(piping);
  }

  // Shirt studs.
  for (const y of [0.91, 0.76, 0.61, 0.46]) {
    const stud = new THREE.Mesh(new THREE.SphereGeometry(0.014, 12, 8), blackMat);
    const r = radiusAt(y);
    stud.position.set(0, y, r * zScale + 0.028);
    stud.scale.z = 0.55;
    body.add(stud);
  }

  // Wing collar and bow tie, placed on the chest surface.
  const collarBand = new THREE.Mesh(new THREE.CylinderGeometry(0.165, 0.195, 0.075, 36, 1, true), shirtMat);
  collarBand.position.set(0, 1.235, 0.02);
  body.add(collarBand);
  const bowY = 1.105;
  const bowZ = radiusAt(bowY) * zScale + 0.055;
  for (const side of [-1, 1]) {
    const wing = roundedBox(0.15, 0.09, 0.045, 0.025, satinMat, side * 0.085, bowY, bowZ);
    wing.rotation.z = side * -0.22;
    wing.rotation.y = side * 0.14;
    body.add(wing);
  }
  body.add(roundedBox(0.052, 0.066, 0.055, 0.02, blackMat, 0, bowY, bowZ + 0.012));

  // Neck and arms.
  const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.14, 0.23, 28), goldSkin);
  neck.position.set(0, 1.32, 0.02);
  body.add(neck);

  for (const side of [-1, 1]) {
    const shoulder = new THREE.Vector3(side * 0.57, 0.9, 0.03);
    const elbow = new THREE.Vector3(side * 0.74, 0.44, 0.2);
    const wrist = new THREE.Vector3(side * 0.49, 0.135, 0.57);
    const cuffStart = new THREE.Vector3(side * 0.51, 0.158, 0.535);
    const hand = new THREE.Vector3(side * 0.39, 0.055, 0.7);
    body.add(capsuleBetween(shoulder, elbow, 0.118, tuxMat));
    body.add(capsuleBetween(elbow, wrist, 0.098, tuxMat));
    body.add(capsuleBetween(cuffStart, wrist, 0.088, shirtMat, { castShadow: false }));
    const palm = new THREE.Mesh(new THREE.SphereGeometry(0.1, 24, 16), goldSkin);
    palm.position.copy(hand);
    palm.scale.set(0.88, 0.52, 1.3);
    palm.rotation.y = side * -0.34;
    palm.castShadow = true;
    body.add(palm);
    for (let f = 0; f < 3; f += 1) {
      const finger = new THREE.Mesh(new THREE.CapsuleGeometry(0.022, 0.085, 5, 10), goldSkin);
      finger.rotation.x = Math.PI / 2;
      finger.rotation.z = side * -0.34;
      finger.position.set(side * (0.35 + f * 0.032), 0.062, 0.79 + f * 0.004);
      finger.castShadow = true;
      body.add(finger);
    }
    const link = new THREE.Mesh(new THREE.SphereGeometry(0.019, 12, 8), world.materials.goldMat);
    link.position.set(side * 0.6, 0.155, 0.45);
    body.add(link);
  }

  // Head at a separate pivot so it can follow the active hand.
  const head = new THREE.Group();
  head.position.set(0, 1.64, 0.055);
  head.rotation.order = 'YXZ';
  body.add(head);

  const skull = new THREE.Mesh(new THREE.SphereGeometry(0.31, 52, 36), goldSkin);
  skull.scale.set(0.88, 1.09, 0.93);
  skull.castShadow = true;
  head.add(skull);

  const hair = new THREE.Mesh(new THREE.SphereGeometry(0.324, 52, 28, 0, TAU, 0, Math.PI * 0.55), hairMat);
  hair.scale.set(0.9, 1.08, 0.95);
  hair.position.set(0, 0.032, -0.022);
  hair.rotation.x = -0.3;
  hair.castShadow = true;
  head.add(hair);
  const forelock = new THREE.Mesh(new THREE.SphereGeometry(0.2, 28, 18), hairMat);
  forelock.scale.set(1.02, 0.36, 0.65);
  forelock.position.set(0.015, 0.245, 0.14);
  forelock.rotation.x = 0.12;
  head.add(forelock);

  // Faceless mask features: two obsidian slits, a sculpted nose and a quiet mouth.
  for (const side of [-1, 1]) {
    const eye = new THREE.Mesh(new THREE.SphereGeometry(0.05, 24, 14), blackMat);
    eye.scale.set(1.35, 0.26, 0.42);
    eye.position.set(side * 0.105, 0.03, 0.269);
    eye.rotation.z = side * -0.1;
    head.add(eye);
    const brow = new THREE.Mesh(new THREE.CapsuleGeometry(0.008, 0.085, 4, 8), goldSkin);
    brow.rotation.z = Math.PI / 2 + side * 0.13;
    brow.position.set(side * 0.104, 0.084, 0.274);
    head.add(brow);
    const ear = new THREE.Mesh(new THREE.SphereGeometry(0.055, 16, 12), goldSkin);
    ear.scale.set(0.42, 1.0, 0.62);
    ear.position.set(side * 0.28, -0.005, 0.0);
    head.add(ear);
  }
  const nose = new THREE.Mesh(new THREE.SphereGeometry(0.05, 20, 14), goldSkin);
  nose.scale.set(0.57, 1.62, 0.86);
  nose.position.set(0, -0.036, 0.303);
  head.add(nose);
  const nostrils = new THREE.Mesh(new THREE.SphereGeometry(0.033, 16, 10), blackMat);
  nostrils.scale.set(0.72, 0.32, 0.36);
  nostrils.position.set(0, -0.088, 0.294);
  head.add(nostrils);
  const mouthMat = new THREE.MeshStandardMaterial({ color: 0x553722, roughness: 0.5 });
  const mouth = new THREE.Mesh(new THREE.SphereGeometry(0.04, 20, 12), mouthMat);
  mouth.scale.set(1.55, 0.25, 0.32);
  mouth.position.set(0, -0.137, 0.264);
  head.add(mouth);

  let currentLook = 0;
  const dealer = {
    root,
    head,
    body,
    lookTarget: 0,
    update(dt, time) {
      const k = 1 - Math.exp(-dt * 3.4);
      currentLook += (dealer.lookTarget - currentLook) * k;
      root.position.y = 0.55 + Math.sin(time * 0.55) * 0.007;
      body.rotation.y = Math.sin(time * 0.24) * 0.018;
      body.rotation.z = Math.sin(time * 0.37) * 0.004;
      head.rotation.y = currentLook + Math.sin(time * 0.29) * 0.028;
      head.rotation.x = 0.05 + Math.sin(time * 0.44 + 0.6) * 0.012;
      head.rotation.z = Math.sin(time * 0.23 + 1.1) * 0.012;
    },
  };
  return dealer;
}

/* ------------------------------------------------------------------------- */
/* Props: shoe, discard tray, side tables                                     */
/* ------------------------------------------------------------------------- */

export function buildProps(world) {
  const scene = world.scene;
  const gold = world.materials.goldMat;
  const wood = world.materials.woodMat;

  /* Shoe */
  const shoe = new THREE.Group();
  shoe.position.set(3.34, TABLE_TOP, -1.9);
  shoe.rotation.y = -0.76;
  scene.add(shoe);

  const shoeBase = roundedBox(0.86, 0.058, 1.0, 0.035, wood, 0, 0.029, 0.3);
  shoeBase.castShadow = true;
  shoe.add(shoeBase);
  shoe.add(roundedBox(0.78, 0.016, 0.92, 0.012, gold, 0, 0.064, 0.3));
  shoe.add(roundedBox(0.72, 0.012, 0.86, 0.01, wood, 0, 0.071, 0.3));

  const wedgeShape = new THREE.Shape();
  wedgeShape.moveTo(0, 0);
  wedgeShape.lineTo(0.72, 0);
  wedgeShape.lineTo(0.72, 0.14);
  wedgeShape.lineTo(0.12, 0.46);
  wedgeShape.lineTo(0, 0.46);
  wedgeShape.closePath();
  const wedgeGeo = new THREE.ExtrudeGeometry(wedgeShape, {
    depth: 0.56,
    bevelEnabled: true,
    bevelThickness: 0.018,
    bevelSize: 0.018,
    bevelSegments: 3,
    curveSegments: 1,
  });
  wedgeGeo.rotateY(-Math.PI / 2);
  const acrylic = new THREE.MeshPhysicalMaterial({
    color: 0x17342c,
    roughness: 0.07,
    metalness: 0.3,
    clearcoat: 0.9,
    clearcoatRoughness: 0.1,
    transparent: true,
    opacity: 0.46,
    envMapIntensity: 1.25,
    side: THREE.DoubleSide,
    depthWrite: false,
  });
  const shell = new THREE.Mesh(wedgeGeo, acrylic);
  shell.position.set(-0.28, 0.076, -0.02);
  shell.renderOrder = 3;
  shoe.add(shell);

  const stackMat = new THREE.MeshStandardMaterial({ color: 0xc6bcaa, roughness: 0.8 });
  const stack = roundedBox(0.45, 0.26, 0.58, 0.018, stackMat, 0, 0.3, 0.34);
  stack.rotation.x = 0.43;
  stack.castShadow = true;
  shoe.add(stack);
  const stackTop = new THREE.Mesh(new THREE.PlaneGeometry(0.36, 0.5), world.cardBackMat);
  stackTop.position.set(0, 0.3 + Math.cos(0.43) * 0.132, 0.34 + Math.sin(0.43) * 0.132);
  stackTop.rotation.x = -Math.PI / 2 + 0.43;
  shoe.add(stackTop);

  const roller = new THREE.Mesh(new THREE.CylinderGeometry(0.036, 0.036, 0.6, 28), gold);
  roller.rotation.z = Math.PI / 2;
  roller.position.set(0, 0.176, 0.635);
  roller.castShadow = true;
  shoe.add(roller);
  for (const x of [-0.3, 0.3]) {
    const end = new THREE.Mesh(new THREE.SphereGeometry(0.048, 18, 12), gold);
    end.position.set(x, 0.176, 0.635);
    shoe.add(end);
  }
  const weight = roundedBox(0.54, 0.04, 0.12, 0.018, gold, 0, 0.5, 0.11);
  weight.rotation.x = 0.2;
  weight.castShadow = true;
  shoe.add(weight);
  const handle = new THREE.Mesh(new THREE.CylinderGeometry(0.026, 0.026, 0.16, 16), wood);
  handle.rotation.z = Math.PI / 2;
  handle.position.set(0, 0.532, 0.0);
  shoe.add(handle);

  shoe.updateMatrixWorld(true);
  const shoeOrigin = shoe.localToWorld(new THREE.Vector3(0, 0.37, 0.69));

  /* Discard tray */
  const discard = new THREE.Group();
  discard.position.set(-3.22, TABLE_TOP, -1.88);
  discard.rotation.y = 0.7;
  scene.add(discard);
  const discardBase = roundedBox(0.78, 0.06, 0.95, 0.04, wood, 0, 0.03, 0.26);
  discardBase.castShadow = true;
  discard.add(discardBase);
  discard.add(roundedBox(0.7, 0.012, 0.86, 0.02, gold, 0, 0.064, 0.26));
  discard.add(roundedBox(0.64, 0.018, 0.8, 0.02, wood, 0, 0.074, 0.26));
  const discardCardBlock = roundedBox(0.38, 0.085, 0.52, 0.012, stackMat, 0, 0.13, 0.3);
  discardCardBlock.rotation.y = 0.04;
  discardCardBlock.castShadow = true;
  discard.add(discardCardBlock);
  const discardTop = new THREE.Mesh(new THREE.PlaneGeometry(0.35, 0.49), world.cardBackMat);
  discardTop.rotation.x = -Math.PI / 2;
  discardTop.rotation.z = 0.05;
  discardTop.position.set(0.006, 0.174, 0.3);
  discard.add(discardTop);
  discard.add(roundedBox(0.76, 0.1, 0.07, 0.03, gold, 0, 0.09, 0.68));

  /* Side tables */
  const sideTables = [];
  for (const side of [-1, 1]) {
    const cart = new THREE.Group();
    cart.position.set(side * 5.45, FLOOR_Y, -2.75);
    scene.add(cart);
    const topY = 1.0;
    const top = new THREE.Mesh(new THREE.CylinderGeometry(0.58, 0.58, 0.055, 48), wood);
    top.position.y = topY;
    top.castShadow = true;
    top.receiveShadow = true;
    cart.add(top);
    const topRim = new THREE.Mesh(new THREE.TorusGeometry(0.58, 0.022, 8, 72), gold);
    topRim.rotation.x = Math.PI / 2;
    topRim.position.y = topY + 0.015;
    cart.add(topRim);
    const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.075, 0.1, 0.85, 24), wood);
    stem.position.y = 0.53;
    stem.castShadow = true;
    cart.add(stem);
    const base = new THREE.Mesh(new THREE.CylinderGeometry(0.34, 0.4, 0.055, 42), wood);
    base.position.y = 0.06;
    cart.add(base);
    const foot = new THREE.Mesh(new THREE.TorusGeometry(0.34, 0.016, 8, 56), gold);
    foot.rotation.x = Math.PI / 2;
    foot.position.y = 0.095;
    cart.add(foot);
    const collar = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.12, 0.045, 28), gold);
    collar.position.y = 0.95;
    cart.add(collar);

    if (side === -1) {
      // Champagne bucket, ice and a dark bottle.
      const bucketMat = new THREE.MeshStandardMaterial({
        color: 0xb8975c,
        metalness: 0.92,
        roughness: 0.24,
        envMapIntensity: 1.25,
        side: THREE.DoubleSide,
      });
      const bucket = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.155, 0.34, 36, 1, true), bucketMat);
      bucket.position.set(-0.05, topY + 0.205, 0.06);
      bucket.castShadow = true;
      cart.add(bucket);
      const bucketBottom = new THREE.Mesh(new THREE.CircleGeometry(0.154, 36), bucketMat);
      bucketBottom.rotation.x = -Math.PI / 2;
      bucketBottom.position.set(-0.05, topY + 0.04, 0.06);
      cart.add(bucketBottom);
      const iceMat = new THREE.MeshPhysicalMaterial({
        color: 0xd9edf0,
        roughness: 0.16,
        metalness: 0.05,
        transparent: true,
        opacity: 0.7,
        envMapIntensity: 1.2,
      });
      const iceRng = rngFrom(411);
      for (let i = 0; i < 9; i += 1) {
        const ice = new THREE.Mesh(new THREE.IcosahedronGeometry(0.045 + iceRng() * 0.018, 0), iceMat);
        const a = iceRng() * TAU;
        const r = iceRng() * 0.12;
        ice.position.set(-0.05 + Math.cos(a) * r, topY + 0.32 + iceRng() * 0.05, 0.06 + Math.sin(a) * r);
        ice.rotation.set(iceRng() * 3, iceRng() * 3, iceRng() * 3);
        cart.add(ice);
      }
      const bottle = new THREE.Group();
      bottle.position.set(-0.03, topY + 0.26, 0.05);
      bottle.rotation.z = 0.16;
      const glassMat = new THREE.MeshPhysicalMaterial({
        color: 0x0b241d,
        roughness: 0.12,
        metalness: 0.28,
        clearcoat: 0.9,
        envMapIntensity: 1.0,
      });
      const bottleBody = new THREE.Mesh(new THREE.CylinderGeometry(0.072, 0.074, 0.23, 32), glassMat);
      bottleBody.position.y = 0.15;
      bottleBody.castShadow = true;
      bottle.add(bottleBody);
      const shoulder = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.072, 0.09, 32), glassMat);
      shoulder.position.y = 0.31;
      bottle.add(shoulder);
      const bottleNeck = new THREE.Mesh(new THREE.CylinderGeometry(0.026, 0.03, 0.11, 24), glassMat);
      bottleNeck.position.y = 0.4;
      bottle.add(bottleNeck);
      const foil = new THREE.Mesh(new THREE.CylinderGeometry(0.033, 0.033, 0.07, 24), gold);
      foil.position.y = 0.45;
      bottle.add(foil);
      const label = new THREE.Mesh(
        new THREE.CylinderGeometry(0.0745, 0.0745, 0.1, 32, 1, true),
        new THREE.MeshStandardMaterial({ color: 0xeee4cb, roughness: 0.7 }),
      );
      label.position.y = 0.15;
      bottle.add(label);
      cart.add(bottle);
      const glassOnly = new THREE.MeshPhysicalMaterial({
        color: 0xf5e9d2,
        roughness: 0.05,
        metalness: 0.0,
        transparent: true,
        opacity: 0.32,
        envMapIntensity: 1.2,
        side: THREE.DoubleSide,
      });
      for (const [gx, gz] of [[0.27, 0.22], [0.22, -0.25]]) {
        const bowl = new THREE.Mesh(new THREE.CylinderGeometry(0.105, 0.022, 0.085, 28, 1, true), glassOnly);
        bowl.position.set(gx, topY + 0.2, gz);
        cart.add(bowl);
        const stemCup = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.12, 16), glassOnly);
        stemCup.position.set(gx, topY + 0.11, gz);
        cart.add(stemCup);
        const cupFoot = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.06, 0.012, 24), glassOnly);
        cupFoot.position.set(gx, topY + 0.05, gz);
        cart.add(cupFoot);
      }
    } else {
      // A plump opal globe lamp and a pair of books.
      const lampBase = new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.19, 0.07, 36), gold);
      lampBase.position.set(0.08, topY + 0.07, -0.02);
      cart.add(lampBase);
      const lampStem = new THREE.Mesh(new THREE.CylinderGeometry(0.028, 0.04, 0.42, 24), gold);
      lampStem.position.set(0.08, topY + 0.28, -0.02);
      cart.add(lampStem);
      const lampNeck = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.075, 0.07, 28), gold);
      lampNeck.position.set(0.08, topY + 0.48, -0.02);
      cart.add(lampNeck);
      const globe = new THREE.Mesh(
        new THREE.SphereGeometry(0.23, 40, 26),
        new THREE.MeshStandardMaterial({
          color: 0xffd9a6,
          emissive: 0xffa956,
          emissiveIntensity: 2.1,
          roughness: 0.34,
          metalness: 0.0,
        }),
      );
      globe.scale.set(1, 0.93, 1);
      globe.position.set(0.08, topY + 0.75, -0.02);
      cart.add(globe);
      const cap = new THREE.Mesh(new THREE.ConeGeometry(0.095, 0.1, 28), gold);
      cap.position.set(0.08, topY + 1.015, -0.02);
      cart.add(cap);
      const bookMats = [
        new THREE.MeshStandardMaterial({ color: 0x37181c, roughness: 0.74 }),
        new THREE.MeshStandardMaterial({ color: 0x102d26, roughness: 0.74 }),
      ];
      const book1 = roundedBox(0.42, 0.055, 0.29, 0.012, bookMats[0], -0.22, topY + 0.065, 0.25);
      book1.rotation.y = 0.25;
      cart.add(book1);
      const book2 = roundedBox(0.38, 0.045, 0.27, 0.012, bookMats[1], -0.2, topY + 0.12, 0.25);
      book2.rotation.y = 0.08;
      cart.add(book2);
    }
    sideTables.push(cart);
  }

  return {
    shoe,
    shoeOrigin,
    discard,
    sideTables,
    update() {},
  };
}
