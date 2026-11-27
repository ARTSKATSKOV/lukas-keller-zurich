import * as THREE from "three";
import { createAtelierMaterials, type AtelierMaterialSet } from "./materials";
import {
  createReflectiveWaterMaterial,
  createSkyDome,
  type SkyUniforms,
  type WaterUniforms,
} from "./shaders";

export interface BuiltAtelierWorld {
  skyUniforms: SkyUniforms;
  poolWaterUniforms: WaterUniforms;
  lakeWaterUniforms: WaterUniforms;
  materials: AtelierMaterialSet;
  interiorLights: THREE.PointLight[];
  exteriorUplights: THREE.PointLight[];
  saunaLight: THREE.PointLight;
  firepitLight: THREE.PointLight;
  swayingPines: THREE.Group[];
  steamPoints: THREE.Points;
  dustPoints: THREE.Points;
  dispose: () => void;
}

function addBox(
  parent: THREE.Object3D,
  geometries: THREE.BufferGeometry[],
  w: number,
  h: number,
  d: number,
  mat: THREE.Material,
  x: number,
  y: number,
  z: number,
  castShadow = true,
  receiveShadow = true,
): THREE.Mesh {
  const geo = new THREE.BoxGeometry(w, h, d);
  geometries.push(geo);
  const mesh = new THREE.Mesh(geo, mat);
  mesh.position.set(x, y, z);
  mesh.castShadow = castShadow;
  mesh.receiveShadow = receiveShadow;
  parent.add(mesh);
  return mesh;
}

function addCylinder(
  parent: THREE.Object3D,
  geometries: THREE.BufferGeometry[],
  rTop: number,
  rBottom: number,
  height: number,
  radialSegments: number,
  mat: THREE.Material,
  x: number,
  y: number,
  z: number,
  rx = 0,
  ry = 0,
  rz = 0,
): THREE.Mesh {
  const geo = new THREE.CylinderGeometry(rTop, rBottom, height, radialSegments);
  geometries.push(geo);
  const mesh = new THREE.Mesh(geo, mat);
  mesh.position.set(x, y, z);
  mesh.rotation.set(rx, ry, rz);
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  parent.add(mesh);
  return mesh;
}

function buildLoadedPowerRack(
  parent: THREE.Object3D,
  geometries: THREE.BufferGeometry[],
  mats: AtelierMaterialSet,
  cx: number,
  cz: number,
) {
  const group = new THREE.Group();
  group.position.set(cx, 0, cz);
  parent.add(group);

  // Flush inlaid Swiss walnut center + shock-absorbent matte rubber wings
  addBox(group, geometries, 1.35, 0.05, 2.5, mats.warmWalnut, 0, 0.025, 0, false, true);
  addBox(group, geometries, 0.72, 0.05, 2.5, mats.rubberMat, -1.04, 0.025, 0, false, true);
  addBox(group, geometries, 0.72, 0.05, 2.5, mats.rubberMat, 1.04, 0.025, 0, false, true);
  // Subtle bronze perimeter frame
  addBox(group, geometries, 2.82, 0.055, 0.04, mats.bronzeHub, 0, 0.026, 1.26, false, true);
  addBox(group, geometries, 2.82, 0.055, 0.04, mats.bronzeHub, 0, 0.026, -1.26, false, true);

  // 4 Heavy 75mm Uprights
  const postOffsets: ReadonlyArray<readonly [number, number]> = [
    [-0.62, -0.68],
    [0.62, -0.68],
    [-0.62, 0.68],
    [0.62, 0.68],
  ];
  for (const [px, pz] of postOffsets) {
    addBox(group, geometries, 0.08, 2.42, 0.08, mats.blackSteel, px, 1.24, pz);
  }
  // Base & top crossmembers + pull-up bar
  addBox(group, geometries, 0.08, 0.08, 1.44, mats.blackSteel, -0.62, 0.09, 0);
  addBox(group, geometries, 0.08, 0.08, 1.44, mats.blackSteel, 0.62, 0.09, 0);
  addBox(group, geometries, 0.08, 0.08, 1.44, mats.blackSteel, -0.62, 2.41, 0);
  addBox(group, geometries, 0.08, 0.08, 1.44, mats.blackSteel, 0.62, 2.41, 0);
  addBox(group, geometries, 1.32, 0.08, 0.08, mats.blackSteel, 0, 2.41, -0.68);
  addCylinder(
    group,
    geometries,
    0.022,
    0.022,
    1.28,
    12,
    mats.knurledChrome,
    0,
    2.36,
    0.68,
    0,
    0,
    Math.PI / 2,
  );

  // Safety spotter arms
  addBox(group, geometries, 0.06, 0.05, 1.36, mats.blackSteel, -0.62, 0.86, 0);
  addBox(group, geometries, 0.06, 0.05, 1.36, mats.blackSteel, 0.62, 0.86, 0);

  // Loaded Olympic Barbell @ squat height (y = 1.42m)
  const barY = 1.42;
  const barZ = 0.68;
  addCylinder(
    group,
    geometries,
    0.015,
    0.015,
    2.2,
    14,
    mats.knurledChrome,
    0,
    barY,
    barZ,
    0,
    0,
    Math.PI / 2,
  );

  // Calibrated competition plates + bronze hubs on both sleeves
  for (const side of [-1, 1]) {
    for (let p = 0; p < 3; p++) {
      const px = side * (0.74 + p * 0.055);
      const radius = 0.225 - p * 0.018;
      addCylinder(
        group,
        geometries,
        radius,
        radius,
        0.036,
        20,
        mats.castIron,
        px,
        barY,
        barZ,
        0,
        0,
        Math.PI / 2,
      );
      addCylinder(
        group,
        geometries,
        0.065,
        0.065,
        0.04,
        14,
        mats.bronzeHub,
        px,
        barY,
        barZ,
        0,
        0,
        Math.PI / 2,
      );
    }
  }

  // Rear weight storage horns + racked plates
  for (const side of [-1, 1]) {
    for (const hornY of [0.55, 1.15]) {
      addCylinder(
        group,
        geometries,
        0.19,
        0.19,
        0.06,
        16,
        mats.castIron,
        side * 0.74,
        hornY,
        -0.68,
        0,
        0,
        Math.PI / 2,
      );
    }
  }

  // Stitched matte-black leather adjustable bench
  addBox(group, geometries, 0.34, 0.08, 1.22, mats.blackLeather, 0, 0.46, -0.05);
  addBox(group, geometries, 0.28, 0.38, 0.08, mats.blackSteel, 0, 0.24, -0.45);
  addBox(group, geometries, 0.28, 0.38, 0.08, mats.blackSteel, 0, 0.24, 0.42);
}

function buildDumbbellAndCableWall(
  parent: THREE.Object3D,
  geometries: THREE.BufferGeometry[],
  mats: AtelierMaterialSet,
) {
  const group = new THREE.Group();
  parent.add(group);

  // Backlit walnut & black-steel dumbbell wall unit along west-rear zone (x = -7.55, z = -3.6..+2.8)
  addBox(group, geometries, 0.55, 2.6, 5.8, mats.shouSugiBan, -7.75, 1.3, -0.2);
  // Warm 2700K recessed shelf backlight strips
  addBox(group, geometries, 0.04, 0.04, 5.4, mats.coveEmissive, -7.45, 1.62, -0.2, false, false);
  addBox(group, geometries, 0.04, 0.04, 5.4, mats.coveEmissive, -7.45, 1.02, -0.2, false, false);

  // Two-tier steel dumbbell cradles
  addBox(group, geometries, 0.46, 0.05, 5.4, mats.blackSteel, -7.32, 0.92, -0.2);
  addBox(group, geometries, 0.46, 0.05, 5.4, mats.blackSteel, -7.32, 0.52, -0.2);
  for (const legZ of [-2.8, -1.0, 0.8, 2.4]) {
    addBox(group, geometries, 0.44, 0.94, 0.07, mats.blackSteel, -7.32, 0.47, legZ);
  }

  // 12 pairs of knurled chrome & urethane dumbbells across upper & lower tiers
  for (let i = 0; i < 12; i++) {
    const z = -2.65 + i * 0.44;
    const headR = 0.065 + (i % 6) * 0.01;
    for (const tierY of [0.61, 1.01]) {
      addCylinder(group, geometries, 0.014, 0.014, 0.16, 8, mats.knurledChrome, -7.32, tierY, z);
      addCylinder(group, geometries, headR, headR, 0.06, 12, mats.castIron, -7.32, tierY + 0.09, z);
      addCylinder(group, geometries, headR, headR, 0.06, 12, mats.castIron, -7.32, tierY - 0.09, z);
    }
  }

  // Dual-Stack Functional Cable Trainer at rear wall (x = -5.6..-3.6, z = -4.25)
  for (const cx of [-5.6, -3.8]) {
    addBox(group, geometries, 0.36, 2.45, 0.32, mats.blackSteel, cx, 1.23, -4.25);
    addCylinder(group, geometries, 0.012, 0.012, 2.3, 8, mats.knurledChrome, cx - 0.08, 1.2, -4.06);
    addCylinder(group, geometries, 0.012, 0.012, 2.3, 8, mats.knurledChrome, cx + 0.08, 1.2, -4.06);
    addBox(group, geometries, 0.26, 0.65, 0.16, mats.castIron, cx, 0.45, -4.06);
  }
  addBox(group, geometries, 1.96, 0.08, 0.16, mats.blackSteel, -4.7, 2.42, -4.25);
}

function buildCenterTurfAndKettlebells(
  parent: THREE.Object3D,
  geometries: THREE.BufferGeometry[],
  mats: AtelierMaterialSet,
) {
  const group = new THREE.Group();
  parent.add(group);

  // 8.6m Indoor Sled & Sprint Turf Lane
  addBox(group, geometries, 1.65, 0.025, 8.2, mats.turfMat, -0.4, 0.013, 0.1, false, true);

  // Loaded Matte-Black Prowler Push Sled
  const sledX = -0.4;
  const sledZ = 1.6;
  addBox(group, geometries, 0.08, 0.05, 1.05, mats.blackSteel, sledX - 0.32, 0.05, sledZ);
  addBox(group, geometries, 0.08, 0.05, 1.05, mats.blackSteel, sledX + 0.32, 0.05, sledZ);
  addBox(group, geometries, 0.72, 0.06, 0.65, mats.blackSteel, sledX, 0.09, sledZ);
  addCylinder(
    group,
    geometries,
    0.02,
    0.02,
    0.96,
    10,
    mats.blackSteel,
    sledX - 0.28,
    0.56,
    sledZ - 0.38,
  );
  addCylinder(
    group,
    geometries,
    0.02,
    0.02,
    0.96,
    10,
    mats.blackSteel,
    sledX + 0.28,
    0.56,
    sledZ - 0.38,
  );
  addCylinder(group, geometries, 0.21, 0.21, 0.14, 16, mats.castIron, sledX, 0.19, sledZ);
  addCylinder(group, geometries, 0.07, 0.07, 0.16, 12, mats.bronzeHub, sledX, 0.19, sledZ);

  // Overhead Gymnastic Rings suspended from ceiling beam
  for (const rx of [-0.68, -0.12]) {
    addBox(group, geometries, 0.025, 1.55, 0.012, mats.blackSteel, rx, 3.22, -0.8);
    const torusGeo = new THREE.TorusGeometry(0.115, 0.018, 10, 22);
    geometries.push(torusGeo);
    const ring = new THREE.Mesh(torusGeo, mats.warmWalnut);
    ring.position.set(rx, 2.34, -0.8);
    ring.castShadow = true;
    group.add(ring);
  }

  // Backlit Walnut & Slate Kettlebell Cabinetry along center-rear core wall (z = -4.15)
  addBox(group, geometries, 2.8, 2.35, 0.52, mats.warmWalnut, 0.6, 1.18, -4.22);
  addBox(group, geometries, 2.6, 0.05, 0.46, mats.blackSteel, 0.6, 0.72, -4.18);
  addBox(group, geometries, 2.6, 0.05, 0.46, mats.blackSteel, 0.6, 1.38, -4.18);
  addBox(group, geometries, 2.5, 0.035, 0.04, mats.coveEmissive, 0.6, 2.18, -3.96, false, false);

  // Cast-iron Kettlebells & Leather Medicine Balls
  for (let k = 0; k < 7; k++) {
    const kx = -0.52 + k * 0.37;
    const sphereGeo = new THREE.SphereGeometry(0.11 + (k % 3) * 0.015, 14, 12);
    geometries.push(sphereGeo);
    const kbBody = new THREE.Mesh(sphereGeo, mats.castIron);
    kbBody.position.set(kx, 0.86, -4.14);
    kbBody.castShadow = true;
    group.add(kbBody);

    const handleGeo = new THREE.TorusGeometry(0.075, 0.014, 8, 14, Math.PI);
    geometries.push(handleGeo);
    const handle = new THREE.Mesh(handleGeo, mats.knurledChrome);
    handle.position.set(kx, 0.96, -4.14);
    group.add(handle);
  }

  for (let m = 0; m < 5; m++) {
    const mx = -0.35 + m * 0.48;
    const mbGeo = new THREE.SphereGeometry(0.15, 14, 12);
    geometries.push(mbGeo);
    const mb = new THREE.Mesh(mbGeo, mats.blackLeather);
    mb.position.set(mx, 1.56, -4.14);
    mb.castShadow = true;
    group.add(mb);
  }
}

function buildConditioningAndThermalWing(
  parent: THREE.Object3D,
  geometries: THREE.BufferGeometry[],
  mats: AtelierMaterialSet,
) {
  const group = new THREE.Group();
  parent.add(group);

  // 1. Curved Sprint Treadmill (x = 2.6, z = 2.1, facing z+ panoramic glass)
  addBox(group, geometries, 0.86, 0.24, 1.78, mats.blackSteel, 2.55, 0.14, 2.1);
  addBox(group, geometries, 0.62, 0.06, 1.56, mats.rubberMat, 2.55, 0.27, 2.1);
  addBox(group, geometries, 0.06, 1.18, 0.08, mats.blackSteel, 2.18, 0.72, 2.75);
  addBox(group, geometries, 0.06, 1.18, 0.08, mats.blackSteel, 2.92, 0.72, 2.75);
  addBox(group, geometries, 0.8, 0.06, 0.28, mats.blackSteel, 2.55, 1.32, 2.72);

  // 2. RowErg (x = 4.15, z = 2.0)
  addBox(group, geometries, 0.12, 0.08, 2.25, mats.blackSteel, 4.15, 0.36, 1.95);
  addBox(group, geometries, 0.48, 0.36, 0.08, mats.blackSteel, 4.15, 0.18, 2.95);
  addBox(group, geometries, 0.42, 0.34, 0.08, mats.blackSteel, 4.15, 0.17, 0.95);
  addCylinder(
    group,
    geometries,
    0.26,
    0.26,
    0.14,
    18,
    mats.blackSteel,
    4.15,
    0.66,
    2.78,
    0,
    0,
    Math.PI / 2,
  );
  addBox(group, geometries, 0.32, 0.06, 0.26, mats.blackLeather, 4.15, 0.43, 1.65);

  // 3. Heavy Fan AirBike (x = 5.55, z = 2.15)
  addCylinder(
    group,
    geometries,
    0.34,
    0.34,
    0.16,
    20,
    mats.blackSteel,
    5.55,
    0.48,
    2.62,
    0,
    0,
    Math.PI / 2,
  );
  addBox(group, geometries, 0.48, 0.1, 1.25, mats.blackSteel, 5.55, 0.12, 2.15);
  addBox(group, geometries, 0.1, 0.85, 0.1, mats.blackSteel, 5.55, 0.55, 1.82);
  addBox(group, geometries, 0.24, 0.08, 0.28, mats.blackLeather, 5.55, 0.98, 1.78);
  addBox(group, geometries, 0.05, 1.15, 0.05, mats.blackSteel, 5.32, 0.85, 2.48);
  addBox(group, geometries, 0.05, 1.15, 0.05, mats.blackSteel, 5.78, 0.85, 2.48);

  // 4. Stand-Mounted SkiErg (x = 6.95, z = 1.9)
  addBox(group, geometries, 0.65, 0.04, 1.15, mats.warmWalnut, 6.95, 0.02, 2.05);
  addBox(group, geometries, 0.52, 2.15, 0.12, mats.blackSteel, 6.95, 1.09, 1.52);
  addCylinder(group, geometries, 0.2, 0.2, 0.12, 16, mats.blackSteel, 6.95, 0.55, 1.62);

  // 5. Rear-Right Thermal Recovery Sanctuary: Panoramic Cedar Sauna + Sunken 6°C Cold Plunge
  // Sauna Timber Shell (x = 4.6..7.8, z = -4.35..-1.4)
  addBox(group, geometries, 3.2, 3.5, 0.22, mats.saunaCedar, 6.2, 1.75, -4.32);
  addBox(group, geometries, 0.22, 3.5, 2.9, mats.saunaCedar, 7.72, 1.75, -2.95);
  addBox(group, geometries, 3.2, 0.18, 2.9, mats.saunaCedar, 6.2, 3.42, -2.95);
  // Two-tier thermo-cedar sauna benches + glowing 2400K under-bench linear strip
  addBox(group, geometries, 2.9, 0.45, 0.68, mats.saunaCedar, 6.15, 0.45, -3.82);
  addBox(group, geometries, 2.9, 0.45, 0.58, mats.saunaCedar, 6.15, 0.92, -4.02);
  addBox(group, geometries, 2.75, 0.05, 0.06, mats.saunaEmissive, 6.15, 0.66, -3.52, false, false);
  // Frameless glass sauna front
  addBox(
    group,
    geometries,
    3.05,
    3.3,
    0.03,
    mats.architecturalGlass,
    6.15,
    1.68,
    -1.52,
    false,
    false,
  );
  // Sauna heater stone tower
  addCylinder(group, geometries, 0.22, 0.24, 0.85, 14, mats.cliffRock, 4.95, 0.44, -2.1);

  // Sunken Vals-Quartzite 6°C Cold Plunge Rim (x = 3.0..4.4, z = -3.8..-1.6)
  addBox(group, geometries, 1.55, 0.32, 2.15, mats.valsSlateWet, 3.65, 0.16, -2.7);
  const plungeWaterGeo = new THREE.PlaneGeometry(1.22, 1.82);
  geometries.push(plungeWaterGeo);
  const plungeWaterMat = new THREE.MeshPhysicalMaterial({
    color: new THREE.Color("#0e2b38"),
    roughness: 0.08,
    metalness: 0.15,
    reflectivity: 0.95,
  });
  const plungeWater = new THREE.Mesh(plungeWaterGeo, plungeWaterMat);
  plungeWater.rotation.x = -Math.PI / 2;
  plungeWater.position.set(3.65, 0.29, -2.7);
  group.add(plungeWater);
}

function createPineTree(
  geometries: THREE.BufferGeometry[],
  mats: AtelierMaterialSet,
  scale = 1,
): THREE.Group {
  const tree = new THREE.Group();
  addCylinder(
    tree,
    geometries,
    0.11 * scale,
    0.18 * scale,
    2.4 * scale,
    7,
    mats.pineTrunk,
    0,
    1.1 * scale,
    0,
  );

  const tiers = 4;
  for (let t = 0; t < tiers; t++) {
    const r = (1.35 - t * 0.26) * scale;
    const h = (1.55 - t * 0.15) * scale;
    const coneGeo = new THREE.ConeGeometry(r, h, 7);
    geometries.push(coneGeo);
    const cone = new THREE.Mesh(coneGeo, mats.pineFoliage);
    cone.position.set(0, (1.85 + t * 0.78) * scale, 0);
    cone.rotation.y = t * 0.7;
    cone.castShadow = true;
    tree.add(cone);
  }
  return tree;
}

export function buildAtelierWorld(scene: THREE.Scene): BuiltAtelierWorld {
  const geometries: THREE.BufferGeometry[] = [];
  const mats = createAtelierMaterials();

  // 1. Sky Dome
  const sky = createSkyDome();
  scene.add(sky.mesh);

  // 2. Deep Fjord Lake Walensee (y = -24m)
  const lakeWater = createReflectiveWaterMaterial({
    glowOrigin: new THREE.Vector3(-2, -24, 6),
    glowRadius: 28.0,
    rippleScale: 0.22,
  });
  const lakeGeo = new THREE.PlaneGeometry(420, 320, 32, 32);
  geometries.push(lakeGeo);
  const lakeMesh = new THREE.Mesh(lakeGeo, lakeWater.material);
  lakeMesh.rotation.x = -Math.PI / 2;
  lakeMesh.position.set(-45, -24, -40);
  scene.add(lakeMesh);

  // 3. Jagged Churfirsten Mountain Massif across Lake Walensee
  const mountainGroup = new THREE.Group();
  scene.add(mountainGroup);
  const peakSpecs: ReadonlyArray<readonly [number, number, number, number, number]> = [
    [-125, -26, -118, 38, 66],
    [-86, -26, -126, 44, 78],
    [-44, -26, -132, 46, 84],
    [-4, -26, -128, 42, 74],
    [38, -26, -135, 50, 70],
    [-158, -26, -98, 42, 54],
    [-68, -26, -92, 32, 38],
  ];
  const snowPeakMat = new THREE.MeshStandardMaterial({
    color: new THREE.Color("#2b3646"),
    roughness: 0.88,
    metalness: 0.04,
    flatShading: true,
  });

  for (const [mx, my, mz, radius, height] of peakSpecs) {
    const peakGeo = new THREE.ConeGeometry(radius, height, 7, 3);
    // Subtle organic vertex crag displacement
    const pos = peakGeo.attributes["position"];
    if (pos) {
      for (let i = 0; i < pos.count; i++) {
        const vx = pos.getX(i);
        const vy = pos.getY(i);
        const vz = pos.getZ(i);
        const n = Math.sin(vx * 0.17 + vz * 0.23) * 3.4 + Math.cos(vy * 0.19) * 2.1;
        pos.setXYZ(i, vx + n * 0.45, vy, vz - n * 0.35);
      }
      peakGeo.computeVertexNormals();
    }
    geometries.push(peakGeo);
    const peak = new THREE.Mesh(peakGeo, snowPeakMat);
    peak.position.set(mx, my + height * 0.5, mz);
    peak.rotation.y = (mx * 0.03) % Math.PI;
    mountainGroup.add(peak);
  }

  // 4. Sheer Dark-Slate Cliff Bedrock & Right Mountain Wall
  const cliffGroup = new THREE.Group();
  scene.add(cliffGroup);
  // Sheer cliff drop beneath pavilion
  addBox(cliffGroup, geometries, 22, 26, 26, mats.cliffRock, 3.5, -13.1, 2.5, true, true);
  // Rising right-side sheer slate cliff face (anchoring pavilion on x+)
  const cliffWallPositions: ReadonlyArray<
    readonly [number, number, number, number, number, number]
  > = [
    [12.2, 5.5, -1.5, 8.5, 16, 18],
    [14.8, 9.5, 5.5, 9.5, 22, 16],
    [11.4, 3.2, 11.5, 6.8, 10, 12],
    [7.8, -4.5, 14.5, 11.0, 9.2, 12],
  ];
  for (const [cx, cy, cz, w, h, d] of cliffWallPositions) {
    const rockGeo = new THREE.DodecahedronGeometry(Math.max(w, h) * 0.45, 1);
    rockGeo.scale(w / 8, h / 8, d / 8);
    geometries.push(rockGeo);
    const rock = new THREE.Mesh(rockGeo, mats.cliffRock);
    rock.position.set(cx, cy, cz);
    rock.castShadow = true;
    rock.receiveShadow = true;
    cliffGroup.add(rock);
  }

  // Foreground boulders for #169 close-lens scroll parallax
  const boulderCoords: ReadonlyArray<readonly [number, number, number, number]> = [
    [1.8, -0.15, 13.4, 1.35],
    [4.1, -0.2, 15.2, 1.15],
    [8.8, 0.35, 14.2, 1.55],
    [-1.2, -0.55, 11.8, 0.95],
  ];
  for (const [bx, by, bz, br] of boulderCoords) {
    const bGeo = new THREE.DodecahedronGeometry(br, 1);
    bGeo.scale(1.25, 0.62, 1.05);
    geometries.push(bGeo);
    const bMesh = new THREE.Mesh(bGeo, mats.cliffRock);
    bMesh.position.set(bx, by, bz);
    bMesh.rotation.set(0.2, bx, 0.1);
    bMesh.castShadow = true;
    bMesh.receiveShadow = true;
    cliffGroup.add(bMesh);
  }

  // Wet Split Vals Slate Approach Path & Cantilevered Terrace Deck
  addBox(scene, geometries, 6.2, 0.24, 12.5, mats.valsSlateWet, 5.6, -0.12, 10.6, false, true);
  addBox(scene, geometries, 18.6, 0.36, 10.6, mats.valsSlateDry, -0.2, -0.18, -0.1, true, true);
  // Cantilevered terrace apron around infinity pool
  addBox(scene, geometries, 17.8, 0.42, 4.4, mats.valsSlateWet, -0.4, -0.22, 6.8, true, true);
  // Sub-structure steel/slate cantilever beam beneath pool
  addBox(scene, geometries, 14.2, 1.15, 3.6, mats.shouSugiBan, -2.2, -0.95, 6.6, true, true);

  // 5. Cantilevered Heated Infinity Vitality Pool (x = -8.6..+2.6, z = +4.85..+8.25)
  const poolWater = createReflectiveWaterMaterial({
    glowOrigin: new THREE.Vector3(-1.2, 0.05, 2.2),
    glowRadius: 9.8,
    rippleScale: 1.25,
  });
  const poolGeo = new THREE.PlaneGeometry(11.2, 3.45, 40, 20);
  geometries.push(poolGeo);
  const poolMesh = new THREE.Mesh(poolGeo, poolWater.material);
  poolMesh.rotation.x = -Math.PI / 2;
  poolMesh.position.set(-3.0, 0.04, 6.55);
  scene.add(poolMesh);

  // Infinity pool dark slate weir walls & frameless glass corner balustrade
  addBox(scene, geometries, 11.4, 0.28, 0.18, mats.valsSlateWet, -3.0, -0.02, 8.32);
  addBox(scene, geometries, 0.18, 0.28, 3.6, mats.valsSlateWet, -8.65, -0.02, 6.55);
  addBox(scene, geometries, 0.18, 0.28, 3.6, mats.valsSlateWet, 2.65, -0.02, 6.55);
  addBox(
    scene,
    geometries,
    0.03,
    1.12,
    2.6,
    mats.architecturalGlass,
    -8.95,
    0.56,
    3.4,
    false,
    false,
  );

  // Cliff Terrace Recovery Corner: Sunken Stone Firepit + 2 Blackened-Timber Loungers
  addCylinder(scene, geometries, 0.62, 0.68, 0.28, 18, mats.valsSlateWet, -6.9, 0.14, 5.45);
  addCylinder(scene, geometries, 0.36, 0.36, 0.31, 14, mats.saunaEmissive, -6.9, 0.16, 5.45);
  addBox(scene, geometries, 0.72, 0.24, 1.75, mats.shouSugiBan, -8.1, 0.14, 3.2);
  addBox(scene, geometries, 0.68, 0.08, 1.68, mats.blackLeather, -8.1, 0.29, 3.2);

  // 6. Pavilion Structure — Shou Sugi Ban Roof, Walnut Soffit, Slate Walls & Glass Mullions
  const pavilion = new THREE.Group();
  scene.add(pavilion);

  // Cantilevered Shou Sugi Ban Fascia Roof + Warm Walnut Slatted Soffit
  addBox(pavilion, geometries, 21.4, 0.44, 14.2, mats.shouSugiBan, -0.4, 4.38, 0.4, true, true);
  addBox(pavilion, geometries, 20.6, 0.08, 13.4, mats.warmWalnut, -0.4, 4.13, 0.4, false, true);

  // Continuous 2700K Recessed Linear Ceiling Cove Strips
  addBox(
    pavilion,
    geometries,
    15.8,
    0.05,
    0.08,
    mats.coveEmissive,
    -0.2,
    4.08,
    -4.15,
    false,
    false,
  );
  addBox(pavilion, geometries, 15.8, 0.05, 0.08, mats.coveEmissive, -0.2, 4.08, 2.65, false, false);
  addBox(pavilion, geometries, 0.08, 0.05, 8.2, mats.coveEmissive, -7.35, 4.08, -0.2, false, false);

  // Structural Walls:
  // Left Shou Sugi Ban Wing Column
  addBox(pavilion, geometries, 0.65, 4.12, 3.2, mats.shouSugiBan, -8.25, 2.06, -3.1);
  // Rear Dark Split Vals Slate Core Wall
  addBox(pavilion, geometries, 16.8, 4.12, 0.45, mats.valsSlateDry, 0.1, 2.06, -4.65);
  // Right Vals Slate Cliff Anchor Wing
  addBox(pavilion, geometries, 0.75, 4.12, 9.6, mats.valsSlateDry, 8.25, 2.06, 0.0);

  // Blackened-Steel Floor-to-Ceiling Window Mullions & Low-Iron Glass
  const frontMullionXs = [-8.2, -5.8, -3.4, -1.0, 2.6, 5.4, 8.1];
  for (const mx of frontMullionXs) {
    addBox(pavilion, geometries, 0.09, 4.12, 0.11, mats.blackSteel, mx, 2.06, 4.65);
  }
  addBox(pavilion, geometries, 16.5, 0.1, 0.12, mats.blackSteel, 0.0, 4.08, 4.65);

  // Glazing panels (leaving x = -1.0..+2.6 open as a sliding threshold!)
  addBox(
    pavilion,
    geometries,
    7.15,
    4.02,
    0.025,
    mats.architecturalGlass,
    -4.6,
    2.02,
    4.65,
    false,
    false,
  );
  addBox(
    pavilion,
    geometries,
    5.45,
    4.02,
    0.025,
    mats.architecturalGlass,
    5.35,
    2.02,
    4.65,
    false,
    false,
  );
  // West panoramic glass overlooking Lake Walensee & Churfirsten
  addBox(
    pavilion,
    geometries,
    0.025,
    4.02,
    6.15,
    mats.architecturalGlass,
    -8.2,
    2.02,
    1.55,
    false,
    false,
  );
  for (const wz of [-1.5, 1.55, 4.65]) {
    addBox(pavilion, geometries, 0.11, 4.12, 0.09, mats.blackSteel, -8.2, 2.06, wz);
  }

  // 7. Richly Outfitted Athletic & Recovery Interior Zones
  buildLoadedPowerRack(pavilion, geometries, mats, -5.3, -1.65);
  buildLoadedPowerRack(pavilion, geometries, mats, -5.3, 1.85);
  buildDumbbellAndCableWall(pavilion, geometries, mats);
  buildCenterTurfAndKettlebells(pavilion, geometries, mats);
  buildConditioningAndThermalWing(pavilion, geometries, mats);

  // 8. Swaying Swiss Alpine Pines (Foreground & Cliff Flanks for #169 Depth Parallax)
  const swayingPines: THREE.Group[] = [];
  const pinePlacements: ReadonlyArray<readonly [number, number, number, number]> = [
    [-2.4, -0.7, 13.8, 1.15], // Foreground left (camera glides right past!)
    [9.6, 0.4, 13.2, 1.35], // Foreground right cliff
    [11.8, 3.8, 7.2, 1.45], // Midground upper cliff
    [-11.2, -2.6, 4.5, 1.3], // Left cliff drop
    [-13.5, -4.2, -3.5, 1.5], // Far left cliff
    [12.5, 6.8, -5.5, 1.55], // Upper rear cliff
  ];
  for (const [px, py, pz, pScale] of pinePlacements) {
    const pine = createPineTree(geometries, mats, pScale);
    pine.position.set(px, py, pz);
    scene.add(pine);
    swayingPines.push(pine);
  }

  // 9. Atmospheric Particles (Rising Vitality Pool Steam + Warm Interior Dust Motes)
  const steamCount = 90;
  const steamPositions = new Float32Array(steamCount * 3);
  for (let i = 0; i < steamCount; i++) {
    steamPositions[i * 3] = -8.2 + Math.random() * 10.4;
    steamPositions[i * 3 + 1] = 0.08 + Math.random() * 1.35;
    steamPositions[i * 3 + 2] = 5.0 + Math.random() * 3.1;
  }
  const steamGeo = new THREE.BufferGeometry();
  steamGeo.setAttribute("position", new THREE.BufferAttribute(steamPositions, 3));
  geometries.push(steamGeo);
  const steamMat = new THREE.PointsMaterial({
    color: new THREE.Color("#cbdcf0"),
    size: 0.24,
    transparent: true,
    opacity: 0.16,
    depthWrite: false,
  });
  const steamPoints = new THREE.Points(steamGeo, steamMat);
  scene.add(steamPoints);

  const dustCount = 110;
  const dustPositions = new Float32Array(dustCount * 3);
  for (let i = 0; i < dustCount; i++) {
    dustPositions[i * 3] = -7.2 + Math.random() * 14.4;
    dustPositions[i * 3 + 1] = 0.5 + Math.random() * 3.3;
    dustPositions[i * 3 + 2] = -3.8 + Math.random() * 7.8;
  }
  const dustGeo = new THREE.BufferGeometry();
  dustGeo.setAttribute("position", new THREE.BufferAttribute(dustPositions, 3));
  geometries.push(dustGeo);
  const dustMat = new THREE.PointsMaterial({
    color: new THREE.Color("#ffd599"),
    size: 0.045,
    transparent: true,
    opacity: 0.35,
    depthWrite: false,
  });
  const dustPoints = new THREE.Points(dustGeo, dustMat);
  scene.add(dustPoints);

  // 10. Architectural Point Lights (2700K Interior + Grazing Uplights + Sauna + Firepit)
  const interiorLightCoords: ReadonlyArray<readonly [number, number, number, number]> = [
    [-5.2, 3.75, 0.2, 18], // Strength Hall Racks
    [-0.2, 3.75, -0.5, 15], // Center Turf & Kettlebells
    [4.6, 3.75, 1.8, 16], // Conditioning Bay
    [-6.9, 2.2, -0.2, 8], // Dumbbell Wall Grazing
  ];
  const interiorLights: THREE.PointLight[] = [];
  for (const [lx, ly, lz, intensity] of interiorLightCoords) {
    const light = new THREE.PointLight("#ffb366", intensity, 16, 1.6);
    light.position.set(lx, ly, lz);
    scene.add(light);
    interiorLights.push(light);
  }

  const exteriorUplights: THREE.PointLight[] = [];
  for (const [ux, uy, uz] of [
    [-8.3, 0.35, -1.6],
    [8.2, 0.35, 4.4],
    [-2.5, 0.15, 4.9],
  ] as const) {
    const up = new THREE.PointLight("#ffa852", 6.5, 9, 1.8);
    up.position.set(ux, uy, uz);
    scene.add(up);
    exteriorUplights.push(up);
  }

  const saunaLight = new THREE.PointLight("#ff7f2a", 11, 8, 1.7);
  saunaLight.position.set(6.2, 1.3, -3.1);
  scene.add(saunaLight);

  const firepitLight = new THREE.PointLight("#ff6e24", 7.5, 7.5, 1.8);
  firepitLight.position.set(-6.9, 0.55, 5.45);
  scene.add(firepitLight);

  return {
    skyUniforms: sky.uniforms,
    poolWaterUniforms: poolWater.uniforms,
    lakeWaterUniforms: lakeWater.uniforms,
    materials: mats,
    interiorLights,
    exteriorUplights,
    saunaLight,
    firepitLight,
    swayingPines,
    steamPoints,
    dustPoints,
    dispose: () => {
      sky.dispose();
      poolWater.material.dispose();
      lakeWater.material.dispose();
      snowPeakMat.dispose();
      steamMat.dispose();
      dustMat.dispose();
      for (const g of geometries) g.dispose();
      mats.dispose();
    },
  };
}
