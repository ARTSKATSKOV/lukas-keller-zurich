import * as THREE from "three";

export interface SkyUniforms {
  [uniform: string]: THREE.IUniform<unknown>;
  uZenithColor: THREE.IUniform<THREE.Color>;
  uHorizonColor: THREE.IUniform<THREE.Color>;
  uGlowColor: THREE.IUniform<THREE.Color>;
  uSunDir: THREE.IUniform<THREE.Vector3>;
  uStarIntensity: THREE.IUniform<number>;
}

export interface WaterUniforms {
  [uniform: string]: THREE.IUniform<unknown>;
  uTime: THREE.IUniform<number>;
  uDeepColor: THREE.IUniform<THREE.Color>;
  uSkyColor: THREE.IUniform<THREE.Color>;
  uWarmGlowColor: THREE.IUniform<THREE.Color>;
  uWarmGlowStrength: THREE.IUniform<number>;
  uGlowOrigin: THREE.IUniform<THREE.Vector3>;
  uGlowRadius: THREE.IUniform<number>;
  uSunDir: THREE.IUniform<THREE.Vector3>;
  uSunColor: THREE.IUniform<THREE.Color>;
}

export function createSkyDome(): { mesh: THREE.Mesh; uniforms: SkyUniforms; dispose: () => void } {
  const uniforms: SkyUniforms = {
    uZenithColor: { value: new THREE.Color("#0d1829") },
    uHorizonColor: { value: new THREE.Color("#243b58") },
    uGlowColor: { value: new THREE.Color("#3b5578") },
    uSunDir: { value: new THREE.Vector3(-0.6, 0.18, -0.78).normalize() },
    uStarIntensity: { value: 0.25 },
  };

  const geometry = new THREE.SphereGeometry(260, 40, 28);
  const material = new THREE.ShaderMaterial({
    side: THREE.BackSide,
    depthWrite: false,
    uniforms,
    vertexShader: /* glsl */ `
      varying vec3 vWorldDir;
      void main() {
        vec4 worldPos = modelMatrix * vec4(position, 1.0);
        vWorldDir = normalize(position);
        gl_Position = projectionMatrix * viewMatrix * worldPos;
      }
    `,
    fragmentShader: /* glsl */ `
      uniform vec3 uZenithColor;
      uniform vec3 uHorizonColor;
      uniform vec3 uGlowColor;
      uniform vec3 uSunDir;
      uniform float uStarIntensity;
      varying vec3 vWorldDir;

      float hash(vec3 p) {
        p = fract(p * 0.3183099 + 0.1);
        p *= 17.0;
        return fract(p.x * p.y * p.z * (p.x + p.y + p.z));
      }

      void main() {
        vec3 dir = normalize(vWorldDir);
        float h = clamp(dir.y * 0.85 + 0.15, 0.0, 1.0);
        vec3 col = mix(uHorizonColor, uZenithColor, pow(h, 0.65));

        // Directional alpine horizon / alpenglow scattering
        float sunAmt = max(dot(dir, normalize(uSunDir)), 0.0);
        float horizonBand = exp(-abs(dir.y) * 5.5);
        col += uGlowColor * (pow(sunAmt, 5.0) * 0.55 + pow(sunAmt, 2.0) * horizonBand * 0.38);

        // Subtle crisp high-altitude starfield at night
        if (uStarIntensity > 0.01 && dir.y > 0.05) {
          float star = hash(floor(dir * 380.0));
          if (star > 0.9965) {
            float twinkle = smoothstep(0.9965, 0.9999, star);
            col += vec3(0.85, 0.9, 1.0) * twinkle * uStarIntensity * smoothstep(0.05, 0.35, dir.y);
          }
        }

        gl_FragColor = vec4(col, 1.0);
      }
    `,
  });

  const mesh = new THREE.Mesh(geometry, material);
  mesh.frustumCulled = false;

  return {
    mesh,
    uniforms,
    dispose: () => {
      geometry.dispose();
      material.dispose();
    },
  };
}

export function createReflectiveWaterMaterial(options: {
  glowOrigin: THREE.Vector3;
  glowRadius: number;
  rippleScale: number;
}): { material: THREE.ShaderMaterial; uniforms: WaterUniforms } {
  const uniforms: WaterUniforms = {
    uTime: { value: 0 },
    uDeepColor: { value: new THREE.Color("#09131f") },
    uSkyColor: { value: new THREE.Color("#1f3550") },
    uWarmGlowColor: { value: new THREE.Color("#ffab52") },
    uWarmGlowStrength: { value: 1.0 },
    uGlowOrigin: { value: options.glowOrigin.clone() },
    uGlowRadius: { value: options.glowRadius },
    uSunDir: { value: new THREE.Vector3(-0.6, 0.22, -0.76).normalize() },
    uSunColor: { value: new THREE.Color("#7da2c8") },
  };

  const material = new THREE.ShaderMaterial({
    uniforms,
    transparent: false,
    vertexShader: /* glsl */ `
      uniform float uTime;
      varying vec3 vWorldPos;
      varying vec2 vUv;

      void main() {
        vUv = uv;
        vec3 pos = position;
        float wave = sin(pos.x * 2.4 + uTime * 1.1) * 0.008 + cos(pos.y * 3.1 - uTime * 0.85) * 0.006;
        pos.z += wave;
        vec4 worldPos = modelMatrix * vec4(pos, 1.0);
        vWorldPos = worldPos.xyz;
        gl_Position = projectionMatrix * viewMatrix * worldPos;
      }
    `,
    fragmentShader: /* glsl */ `
      uniform float uTime;
      uniform vec3 uDeepColor;
      uniform vec3 uSkyColor;
      uniform vec3 uWarmGlowColor;
      uniform float uWarmGlowStrength;
      uniform vec3 uGlowOrigin;
      uniform float uGlowRadius;
      uniform vec3 uSunDir;
      uniform vec3 uSunColor;
      varying vec3 vWorldPos;

      void main() {
        vec2 p = vWorldPos.xz * ${options.rippleScale.toFixed(2)};
        float nx = sin(p.x * 3.3 + uTime * 1.35) * 0.022 + cos((p.x + p.y) * 5.2 - uTime * 1.05) * 0.014;
        float nz = cos(p.y * 3.7 - uTime * 1.15) * 0.022 + sin((p.x - p.y) * 4.7 + uTime * 0.95) * 0.014;
        vec3 normal = normalize(vec3(nx, 1.0, nz));

        vec3 viewDir = normalize(cameraPosition - vWorldPos);
        float fresnel = pow(1.0 - clamp(dot(viewDir, normal), 0.0, 1.0), 3.6);

        vec3 baseCol = mix(uDeepColor, uSkyColor, clamp(fresnel * 0.88 + 0.08, 0.0, 1.0));

        // Specular sun / moon shimmer across ripples
        vec3 halfVec = normalize(normalize(uSunDir) + viewDir);
        float spec = pow(max(dot(normal, halfVec), 0.0), 96.0);
        baseCol += uSunColor * spec * 0.55;

        // Warm 2700K architectural pavilion reflection on the water surface
        float distToPavilion = length((vWorldPos.xz - uGlowOrigin.xz) * vec2(0.62, 1.0));
        float glowMask = exp(-pow(distToPavilion / uGlowRadius, 2.0));
        float rippleShimmer = 0.78 + 0.22 * sin(vWorldPos.x * 7.0 + normal.x * 28.0 + uTime * 2.1);
        baseCol += uWarmGlowColor * glowMask * rippleShimmer * uWarmGlowStrength * (0.38 + fresnel * 0.45);

        gl_FragColor = vec4(baseCol, 1.0);
      }
    `,
  });

  return { material, uniforms };
}
