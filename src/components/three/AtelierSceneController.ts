import * as THREE from "three";
import { SPATIAL_HOTSPOTS, type LightingPreset } from "@/data/atelier";
import { buildAtelierWorld, type BuiltAtelierWorld } from "./pavilionBuilder";

export interface ProjectedHotspotState {
  id: string;
  x: number;
  y: number;
  visible: boolean;
  distance: number;
}

interface AtmosphereKeyframe {
  at: number;
  zenith: THREE.Color;
  horizon: THREE.Color;
  glow: THREE.Color;
  fog: THREE.Color;
  fogDensity: number;
  sunDir: THREE.Vector3;
  sunColor: THREE.Color;
  sunIntensity: number;
  hemiSky: THREE.Color;
  hemiGround: THREE.Color;
  hemiIntensity: number;
  interiorScale: number;
  waterDeep: THREE.Color;
  waterSky: THREE.Color;
  stars: number;
}

const ATMOSPHERE_KEYFRAMES: ReadonlyArray<AtmosphereKeyframe> = [
  // 0.00: Dramatic Alpine Blue Hour (Hero Opening)
  {
    at: 0.0,
    zenith: new THREE.Color("#0b1628"),
    horizon: new THREE.Color("#1f3858"),
    glow: new THREE.Color("#365980"),
    fog: new THREE.Color("#15273e"),
    fogDensity: 0.0068,
    sunDir: new THREE.Vector3(-0.65, 0.16, -0.74).normalize(),
    sunColor: new THREE.Color("#6e97c4"),
    sunIntensity: 0.75,
    hemiSky: new THREE.Color("#35557a"),
    hemiGround: new THREE.Color("#12151a"),
    hemiIntensity: 0.75,
    interiorScale: 1.25,
    waterDeep: new THREE.Color("#08121f"),
    waterSky: new THREE.Color("#213a58"),
    stars: 0.25,
  },
  // 0.42: Crisp High-Altitude Alpine Daylight (Interior Strength & Conditioning Inspection)
  {
    at: 0.42,
    zenith: new THREE.Color("#1f3f66"),
    horizon: new THREE.Color("#6e8ea8"),
    glow: new THREE.Color("#9db6c8"),
    fog: new THREE.Color("#4f6b84"),
    fogDensity: 0.0046,
    sunDir: new THREE.Vector3(-0.48, 0.56, 0.67).normalize(),
    sunColor: new THREE.Color("#fff3e2"),
    sunIntensity: 2.35,
    hemiSky: new THREE.Color("#8fb0cc"),
    hemiGround: new THREE.Color("#262422"),
    hemiIntensity: 1.15,
    interiorScale: 0.85,
    waterDeep: new THREE.Color("#102638"),
    waterSky: new THREE.Color("#4d718f"),
    stars: 0.0,
  },
  // 0.74: Swiss Copper-Crimson Alpenglow over Churfirsten & Terrace
  {
    at: 0.74,
    zenith: new THREE.Color("#141e34"),
    horizon: new THREE.Color("#4a3548"),
    glow: new THREE.Color("#d96b3b"),
    fog: new THREE.Color("#2a2636"),
    fogDensity: 0.0058,
    sunDir: new THREE.Vector3(-0.78, 0.12, -0.61).normalize(),
    sunColor: new THREE.Color("#ff8e52"),
    sunIntensity: 1.55,
    hemiSky: new THREE.Color("#6e5368"),
    hemiGround: new THREE.Color("#1a1514"),
    hemiIntensity: 0.82,
    interiorScale: 1.18,
    waterDeep: new THREE.Color("#0c1524"),
    waterSky: new THREE.Color("#4d394a"),
    stars: 0.12,
  },
  // 1.00: Deep Starlit Alpine Night & Mirror Golden Reflections (Private Enquiry)
  {
    at: 1.0,
    zenith: new THREE.Color("#050811"),
    horizon: new THREE.Color("#0e1829"),
    glow: new THREE.Color("#1a2b44"),
    fog: new THREE.Color("#09101c"),
    fogDensity: 0.0075,
    sunDir: new THREE.Vector3(-0.4, 0.45, -0.8).normalize(),
    sunColor: new THREE.Color("#4f6d96"),
    sunIntensity: 0.35,
    hemiSky: new THREE.Color("#1a2940"),
    hemiGround: new THREE.Color("#0a0a0c"),
    hemiIntensity: 0.45,
    interiorScale: 1.45,
    waterDeep: new THREE.Color("#040810"),
    waterSky: new THREE.Color("#111f34"),
    stars: 0.95,
  },
];

// 6-Act Curated Camera Eye & LookAt Splines ("Treat the camera as the website")
const CAMERA_EYE_POINTS = [
  new THREE.Vector3(11.8, 3.85, 18.6), // 0.00 Act I: Wide Blue Hour Establishing across infinity pool & lake
  new THREE.Vector3(6.2, 2.35, 11.4), // 0.20 Act II: Approaching wet Vals slate terrace & Shou Sugi Ban cantilever
  new THREE.Vector3(1.1, 2.05, 5.4), // 0.36 Threshold glide into the pavilion
  new THREE.Vector3(-1.4, 2.0, 2.8), // 0.48 Act III: Inside Strength Hall framing double racks & dumbbell wall
  new THREE.Vector3(1.6, 2.0, 3.2), // 0.64 Act IV: Conditioning erg lineup + glowing Cedar Sauna & Cold Plunge
  new THREE.Vector3(-4.8, 2.15, 8.6), // 0.80 Act V: Cantilevered Cliff Terrace & Firepit looking toward Churfirsten
  new THREE.Vector3(-9.6, 2.85, 15.8), // 1.00 Act VI: Tranquil Night Reflection vantage for Private Enquiry
];

const CAMERA_TARGET_POINTS = [
  new THREE.Vector3(-3.2, 1.55, -2.5), // 0.00 Pavilion & Churfirsten massif
  new THREE.Vector3(-2.2, 1.75, 0.4), // 0.20 Cantilevered glass & infinity reflection
  new THREE.Vector3(-3.8, 1.55, -1.2), // 0.36 Strength racks ahead
  new THREE.Vector3(-6.2, 1.45, -0.8), // 0.48 Dual racks, walnut platforms & backlit dumbbell wall
  new THREE.Vector3(5.2, 1.45, -0.6), // 0.64 Ergometers + glowing sauna & plunge wing
  new THREE.Vector3(-24.0, 2.5, -36.0), // 0.80 Sweeping Walensee fjord & Churfirsten peaks
  new THREE.Vector3(-0.6, 1.65, 1.2), // 1.00 Golden-lit pavilion reflected in dark water
];

export class AtelierSceneController {
  private readonly renderer: THREE.WebGLRenderer;
  private readonly scene: THREE.Scene;
  private readonly camera: THREE.PerspectiveCamera;
  private readonly eyeSpline: THREE.CatmullRomCurve3;
  private readonly targetSpline: THREE.CatmullRomCurve3;
  private readonly sunLight: THREE.DirectionalLight;
  private readonly hemiLight: THREE.HemisphereLight;
  private readonly fog: THREE.FogExp2;
  private readonly world: BuiltAtelierWorld;
  private readonly baseInteriorIntensities: number[];

  private rafId = 0;
  private disposed = false;
  private lastTime = performance.now();

  private targetScroll = 0;
  private smoothScroll = 0;
  private pointerX = 0;
  private pointerY = 0;
  private smoothPointerX = 0;
  private smoothPointerY = 0;

  private lightingPreset: LightingPreset = "auto";
  private targetAtmosphereU = 0;
  private smoothAtmosphereU = 0;

  private activeHotspotId: string | null = null;
  private hotspotBlend = 0;
  private readonly focusEyeVec = new THREE.Vector3();
  private readonly focusTargetVec = new THREE.Vector3();

  private readonly tmpEye = new THREE.Vector3();
  private readonly tmpTarget = new THREE.Vector3();
  private readonly tmpRight = new THREE.Vector3();
  private readonly tmpUp = new THREE.Vector3(0, 1, 0);
  private readonly tmpProj = new THREE.Vector3();
  private readonly tmpColorA = new THREE.Color();

  private onHotspotsProjected?: (states: ProjectedHotspotState[]) => void;

  constructor(
    private readonly container: HTMLElement,
    callbacks?: { onHotspotsProjected?: (states: ProjectedHotspotState[]) => void },
  ) {
    if (callbacks?.onHotspotsProjected) {
      this.onHotspotsProjected = callbacks.onHotspotsProjected;
    }

    const width = Math.max(container.clientWidth, 1);
    const height = Math.max(container.clientHeight, 1);
    const isMobile = width < 768;

    this.renderer = new THREE.WebGLRenderer({
      antialias: !isMobile,
      powerPreference: "high-performance",
      alpha: false,
    });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, isMobile ? 1.4 : 1.75));
    this.renderer.setSize(width, height);
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.08;
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;

    container.appendChild(this.renderer.domElement);

    this.scene = new THREE.Scene();
    this.fog = new THREE.FogExp2("#15273e", 0.0068);
    this.scene.fog = this.fog;

    this.camera = new THREE.PerspectiveCamera(isMobile ? 50 : 41, width / height, 0.15, 360);

    this.eyeSpline = new THREE.CatmullRomCurve3(CAMERA_EYE_POINTS, false, "catmullrom", 0.45);
    this.targetSpline = new THREE.CatmullRomCurve3(CAMERA_TARGET_POINTS, false, "catmullrom", 0.45);

    this.hemiLight = new THREE.HemisphereLight("#35557a", "#12151a", 0.75);
    this.scene.add(this.hemiLight);

    this.sunLight = new THREE.DirectionalLight("#6e97c4", 0.75);
    this.sunLight.position.set(-24, 18, -28);
    this.sunLight.castShadow = true;
    const shadowRes = isMobile ? 1024 : 2048;
    this.sunLight.shadow.mapSize.set(shadowRes, shadowRes);
    this.sunLight.shadow.camera.near = 2;
    this.sunLight.shadow.camera.far = 95;
    this.sunLight.shadow.camera.left = -22;
    this.sunLight.shadow.camera.right = 22;
    this.sunLight.shadow.camera.top = 18;
    this.sunLight.shadow.camera.bottom = -12;
    this.sunLight.shadow.bias = -0.0005;
    this.scene.add(this.sunLight);

    this.world = buildAtelierWorld(this.scene);
    this.baseInteriorIntensities = this.world.interiorLights.map((l) => l.intensity);

    this.applyAtmosphere(0, 0);
    this.updateCamera(0.016, true);
    this.startLoop();
  }

  public setScrollProgress(progress: number): void {
    this.targetScroll = THREE.MathUtils.clamp(progress, 0, 1);
  }

  public setPointerNormalized(nx: number, ny: number): void {
    this.pointerX = THREE.MathUtils.clamp(nx, -1, 1);
    this.pointerY = THREE.MathUtils.clamp(ny, -1, 1);
  }

  public setLightingPreset(preset: LightingPreset): void {
    this.lightingPreset = preset;
  }

  public setFocusedHotspot(hotspotId: string | null): void {
    this.activeHotspotId = hotspotId;
    if (hotspotId) {
      const found = SPATIAL_HOTSPOTS.find((h) => h.id === hotspotId);
      if (found) {
        this.focusEyeVec.set(found.focusEye[0], found.focusEye[1], found.focusEye[2]);
        this.focusTargetVec.set(found.focusTarget[0], found.focusTarget[1], found.focusTarget[2]);
      }
    }
  }

  public resize(): void {
    if (this.disposed) return;
    const width = Math.max(this.container.clientWidth, 1);
    const height = Math.max(this.container.clientHeight, 1);
    const isPortrait = width < height;
    this.camera.aspect = width / height;
    this.camera.fov = isPortrait ? 52 : 41;
    this.camera.updateProjectionMatrix();
    this.renderer.setSize(width, height);
  }

  private resolveTargetAtmosphereScalar(): number {
    switch (this.lightingPreset) {
      case "blue-hour":
        return 0.0;
      case "daylight":
        return 0.42;
      case "alpenglow":
        return 0.74;
      case "night":
        return 1.0;
      case "auto":
      default:
        return this.smoothScroll;
    }
  }

  private applyAtmosphere(u: number, elapsedSec: number): void {
    const clamped = THREE.MathUtils.clamp(u, 0, 1);
    let k0 = ATMOSPHERE_KEYFRAMES[0]!;
    let k1 = ATMOSPHERE_KEYFRAMES[ATMOSPHERE_KEYFRAMES.length - 1]!;

    for (let i = 0; i < ATMOSPHERE_KEYFRAMES.length - 1; i++) {
      const curr = ATMOSPHERE_KEYFRAMES[i]!;
      const next = ATMOSPHERE_KEYFRAMES[i + 1]!;
      if (clamped >= curr.at && clamped <= next.at) {
        k0 = curr;
        k1 = next;
        break;
      }
    }

    const span = Math.max(k1.at - k0.at, 0.0001);
    const t = THREE.MathUtils.smoothstep((clamped - k0.at) / span, 0, 1);

    this.world.skyUniforms.uZenithColor.value.copy(k0.zenith).lerp(k1.zenith, t);
    this.world.skyUniforms.uHorizonColor.value.copy(k0.horizon).lerp(k1.horizon, t);
    this.world.skyUniforms.uGlowColor.value.copy(k0.glow).lerp(k1.glow, t);
    this.world.skyUniforms.uSunDir.value.copy(k0.sunDir).lerp(k1.sunDir, t).normalize();
    this.world.skyUniforms.uStarIntensity.value = THREE.MathUtils.lerp(k0.stars, k1.stars, t);

    this.fog.color.copy(k0.fog).lerp(k1.fog, t);
    this.fog.density = THREE.MathUtils.lerp(k0.fogDensity, k1.fogDensity, t);

    const sunDir = this.world.skyUniforms.uSunDir.value;
    this.sunLight.position.set(sunDir.x * 46, Math.max(sunDir.y * 46, 5), sunDir.z * 46);
    this.sunLight.color.copy(k0.sunColor).lerp(k1.sunColor, t);
    this.sunLight.intensity = THREE.MathUtils.lerp(k0.sunIntensity, k1.sunIntensity, t);

    this.hemiLight.color.copy(k0.hemiSky).lerp(k1.hemiSky, t);
    this.hemiLight.groundColor.copy(k0.hemiGround).lerp(k1.hemiGround, t);
    this.hemiLight.intensity = THREE.MathUtils.lerp(k0.hemiIntensity, k1.hemiIntensity, t);

    const interiorScale = THREE.MathUtils.lerp(k0.interiorScale, k1.interiorScale, t);
    this.world.interiorLights.forEach((light, idx) => {
      light.intensity = (this.baseInteriorIntensities[idx] ?? 14) * interiorScale;
    });
    this.world.exteriorUplights.forEach((up) => {
      up.intensity = 5.8 * interiorScale;
    });
    this.world.materials.coveEmissive.emissiveIntensity = 1.9 * interiorScale;

    // Subtle living firepit flicker & sauna warmth
    const flicker = 1.0 + Math.sin(elapsedSec * 7.3) * 0.08 + Math.cos(elapsedSec * 12.1) * 0.05;
    this.world.firepitLight.intensity = 7.2 * interiorScale * flicker;
    this.world.saunaLight.intensity = 10.5 * interiorScale;

    // Water shader synchronization
    this.tmpColorA.copy(k0.waterDeep).lerp(k1.waterDeep, t);
    this.world.poolWaterUniforms.uDeepColor.value.copy(this.tmpColorA);
    this.world.lakeWaterUniforms.uDeepColor.value.copy(this.tmpColorA);

    this.tmpColorA.copy(k0.waterSky).lerp(k1.waterSky, t);
    this.world.poolWaterUniforms.uSkyColor.value.copy(this.tmpColorA);
    this.world.lakeWaterUniforms.uSkyColor.value.copy(this.tmpColorA);

    this.world.poolWaterUniforms.uSunDir.value.copy(sunDir);
    this.world.lakeWaterUniforms.uSunDir.value.copy(sunDir);
    this.world.poolWaterUniforms.uSunColor.value.copy(this.sunLight.color);
    this.world.lakeWaterUniforms.uSunColor.value.copy(this.sunLight.color);
    this.world.poolWaterUniforms.uWarmGlowStrength.value = 1.15 * interiorScale;
    this.world.lakeWaterUniforms.uWarmGlowStrength.value = 0.55 * interiorScale;
    this.world.poolWaterUniforms.uTime.value = elapsedSec;
    this.world.lakeWaterUniforms.uTime.value = elapsedSec * 0.65;

    // Subtle wind sway in Swiss mountain pines + rising steam
    this.world.swayingPines.forEach((pine, idx) => {
      pine.rotation.z = Math.sin(elapsedSec * 0.85 + idx * 1.4) * 0.018;
      pine.rotation.x = Math.cos(elapsedSec * 0.65 + idx * 0.9) * 0.012;
    });
    this.world.steamPoints.position.y = Math.sin(elapsedSec * 0.6) * 0.08;
    this.world.dustPoints.rotation.y = elapsedSec * 0.015;
  }

  private updateCamera(dt: number, instant = false): void {
    if (instant) {
      this.smoothScroll = this.targetScroll;
      this.smoothPointerX = this.pointerX;
      this.smoothPointerY = this.pointerY;
    } else {
      this.smoothScroll = THREE.MathUtils.damp(this.smoothScroll, this.targetScroll, 4.2, dt);
      this.smoothPointerX = THREE.MathUtils.damp(this.smoothPointerX, this.pointerX, 3.8, dt);
      this.smoothPointerY = THREE.MathUtils.damp(this.smoothPointerY, this.pointerY, 3.8, dt);
    }

    const wantFocus = this.activeHotspotId !== null ? 1 : 0;
    this.hotspotBlend = instant
      ? wantFocus
      : THREE.MathUtils.damp(this.hotspotBlend, wantFocus, 4.5, dt);

    this.eyeSpline.getPointAt(this.smoothScroll, this.tmpEye);
    this.targetSpline.getPointAt(this.smoothScroll, this.tmpTarget);

    if (this.hotspotBlend > 0.001) {
      this.tmpEye.lerp(this.focusEyeVec, this.hotspotBlend);
      this.tmpTarget.lerp(this.focusTargetVec, this.hotspotBlend);
    }

    // Subtle pointer parallax perpendicular to view direction
    this.tmpRight.subVectors(this.tmpTarget, this.tmpEye).cross(this.tmpUp).normalize();
    this.tmpEye.addScaledVector(this.tmpRight, this.smoothPointerX * 0.28);
    this.tmpEye.y += this.smoothPointerY * 0.14;

    this.camera.position.copy(this.tmpEye);
    this.camera.lookAt(this.tmpTarget);
  }

  private projectHotspots(): void {
    if (!this.onHotspotsProjected) return;
    const width = this.container.clientWidth;
    const height = this.container.clientHeight;
    if (width <= 0 || height <= 0) return;

    this.camera.updateMatrixWorld();
    const projected: ProjectedHotspotState[] = SPATIAL_HOTSPOTS.map((h) => {
      this.tmpProj.set(h.position[0], h.position[1], h.position[2]);
      const dist = this.camera.position.distanceTo(this.tmpProj);
      this.tmpProj.project(this.camera);

      const inFront = this.tmpProj.z > -1 && this.tmpProj.z < 1;
      const sx = (this.tmpProj.x * 0.5 + 0.5) * width;
      const sy = (-this.tmpProj.y * 0.5 + 0.5) * height;
      const inBounds = sx >= -40 && sx <= width + 40 && sy >= -40 && sy <= height + 40;

      return {
        id: h.id,
        x: sx,
        y: sy,
        visible: inFront && inBounds,
        distance: dist,
      };
    });

    this.onHotspotsProjected(projected);
  }

  private startLoop(): void {
    const startMs = performance.now();
    const tick = (now: number) => {
      if (this.disposed) return;
      const dt = Math.min((now - this.lastTime) / 1000, 0.05);
      this.lastTime = now;
      const elapsedSec = (now - startMs) / 1000;

      this.updateCamera(dt);

      this.targetAtmosphereU = this.resolveTargetAtmosphereScalar();
      this.smoothAtmosphereU = THREE.MathUtils.damp(
        this.smoothAtmosphereU,
        this.targetAtmosphereU,
        3.2,
        dt,
      );
      this.applyAtmosphere(this.smoothAtmosphereU, elapsedSec);

      this.renderer.render(this.scene, this.camera);
      this.projectHotspots();

      this.rafId = window.requestAnimationFrame(tick);
    };

    this.rafId = window.requestAnimationFrame(tick);
  }

  public dispose(): void {
    if (this.disposed) return;
    this.disposed = true;
    window.cancelAnimationFrame(this.rafId);
    this.world.dispose();
    this.renderer.dispose();
    if (this.renderer.domElement.parentNode === this.container) {
      this.container.removeChild(this.renderer.domElement);
    }
  }
}
