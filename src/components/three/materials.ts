import * as THREE from "three";

export interface AtelierMaterialSet {
  shouSugiBan: THREE.MeshStandardMaterial;
  valsSlateWet: THREE.MeshStandardMaterial;
  valsSlateDry: THREE.MeshStandardMaterial;
  cliffRock: THREE.MeshStandardMaterial;
  warmWalnut: THREE.MeshStandardMaterial;
  rubberMat: THREE.MeshStandardMaterial;
  turfMat: THREE.MeshStandardMaterial;
  blackSteel: THREE.MeshStandardMaterial;
  knurledChrome: THREE.MeshStandardMaterial;
  castIron: THREE.MeshStandardMaterial;
  bronzeHub: THREE.MeshStandardMaterial;
  blackLeather: THREE.MeshStandardMaterial;
  saunaCedar: THREE.MeshStandardMaterial;
  architecturalGlass: THREE.MeshPhysicalMaterial;
  coveEmissive: THREE.MeshStandardMaterial;
  saunaEmissive: THREE.MeshStandardMaterial;
  pineFoliage: THREE.MeshStandardMaterial;
  pineTrunk: THREE.MeshStandardMaterial;
  dispose: () => void;
}

function makeCanvasTexture(
  width: number,
  height: number,
  draw: (ctx: CanvasRenderingContext2D, w: number, h: number) => void,
  repeatX = 1,
  repeatY = 1,
  isColor = true,
): THREE.CanvasTexture | null {
  if (typeof document === "undefined") return null;
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext("2d");
  if (!ctx) return null;
  draw(ctx, width, height);

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(repeatX, repeatY);
  if (isColor) {
    tex.colorSpace = THREE.SRGBColorSpace;
  }
  tex.needsUpdate = true;
  return tex;
}

export function createAtelierMaterials(): AtelierMaterialSet {
  const textures: THREE.Texture[] = [];
  const materials: THREE.Material[] = [];

  const trackTex = (t: THREE.CanvasTexture | null): THREE.CanvasTexture | null => {
    if (t) textures.push(t);
    return t;
  };
  const trackMat = <T extends THREE.Material>(m: T): T => {
    materials.push(m);
    return m;
  };

  // 1. Shou Sugi Ban charred vertical larch planks (albedo + bump)
  const charredAlbedo = trackTex(
    makeCanvasTexture(
      512,
      512,
      (ctx, w, h) => {
        ctx.fillStyle = "#121316";
        ctx.fillRect(0, 0, w, h);
        const plankCount = 16;
        const plankW = w / plankCount;
        for (let i = 0; i < plankCount; i++) {
          const x = i * plankW;
          const shade = 14 + ((i * 7) % 9);
          ctx.fillStyle = `rgb(${shade}, ${shade}, ${shade + 2})`;
          ctx.fillRect(x + 1, 0, plankW - 2, h);
          // Charred grain striations
          for (let g = 0; g < 26; g++) {
            const gx = x + ((g * 13) % plankW);
            ctx.fillStyle = g % 3 === 0 ? "rgba(38,34,30,0.35)" : "rgba(6,6,8,0.55)";
            ctx.fillRect(gx, 0, 1.2, h);
          }
          // Plank seam
          ctx.fillStyle = "#060607";
          ctx.fillRect(x, 0, 1.5, h);
        }
      },
      6,
      2,
      true,
    ),
  );

  const charredBump = trackTex(
    makeCanvasTexture(
      512,
      512,
      (ctx, w, h) => {
        ctx.fillStyle = "#808080";
        ctx.fillRect(0, 0, w, h);
        const plankCount = 16;
        const plankW = w / plankCount;
        for (let i = 0; i < plankCount; i++) {
          const x = i * plankW;
          ctx.fillStyle = "#181818";
          ctx.fillRect(x, 0, 2, h);
          for (let y = 0; y < h; y += 14) {
            ctx.fillStyle = (y + i) % 28 === 0 ? "#a8a8a8" : "#5c5c5c";
            ctx.fillRect(x + 2, y, plankW - 3, 2);
          }
        }
      },
      6,
      2,
      false,
    ),
  );

  const shouSugiBan = trackMat(
    new THREE.MeshStandardMaterial({
      color: new THREE.Color("#18191c"),
      map: charredAlbedo,
      bumpMap: charredBump,
      bumpScale: 0.035,
      roughness: 0.64,
      metalness: 0.08,
    }),
  );

  // 2. Split Vals Quartzite / Dark Slate tiles
  const slateAlbedo = trackTex(
    makeCanvasTexture(
      512,
      512,
      (ctx, w, h) => {
        ctx.fillStyle = "#1d2126";
        ctx.fillRect(0, 0, w, h);
        const rows = 8;
        const rowH = h / rows;
        for (let r = 0; r < rows; r++) {
          const y = r * rowH;
          const offset = (r % 2) * 64;
          for (let c = -1; c < 5; c++) {
            const x = c * 128 + offset;
            const v = 26 + ((r * 11 + c * 17) % 14);
            ctx.fillStyle = `rgb(${v}, ${v + 3}, ${v + 7})`;
            ctx.fillRect(x + 2, y + 2, 124, rowH - 4);
            // Subtle quartz veins
            ctx.strokeStyle = "rgba(140, 152, 165, 0.10)";
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(x + 8, y + rowH * 0.35);
            ctx.lineTo(x + 116, y + rowH * 0.55);
            ctx.stroke();
          }
          ctx.fillStyle = "#0e1013";
          ctx.fillRect(0, y, w, 2);
        }
      },
      5,
      5,
      true,
    ),
  );

  const valsSlateWet = trackMat(
    new THREE.MeshStandardMaterial({
      color: new THREE.Color("#22272e"),
      map: slateAlbedo,
      bumpMap: slateAlbedo,
      bumpScale: 0.02,
      roughness: 0.28,
      metalness: 0.16,
    }),
  );

  const valsSlateDry = trackMat(
    new THREE.MeshStandardMaterial({
      color: new THREE.Color("#24282e"),
      map: slateAlbedo,
      bumpMap: slateAlbedo,
      bumpScale: 0.018,
      roughness: 0.54,
      metalness: 0.08,
    }),
  );

  // 3. Rugged Cliff Rock
  const cliffAlbedo = trackTex(
    makeCanvasTexture(
      512,
      512,
      (ctx, w, h) => {
        ctx.fillStyle = "#1a1e24";
        ctx.fillRect(0, 0, w, h);
        for (let i = 0; i < 240; i++) {
          const rx = (i * 73) % w;
          const ry = (i * 41) % h;
          const rw = 24 + (i % 60);
          const rh = 10 + (i % 28);
          const l = 20 + (i % 24);
          ctx.fillStyle = `rgba(${l}, ${l + 3}, ${l + 7}, 0.55)`;
          ctx.fillRect(rx, ry, rw, rh);
        }
      },
      4,
      4,
      true,
    ),
  );

  const cliffRock = trackMat(
    new THREE.MeshStandardMaterial({
      color: new THREE.Color("#1f242b"),
      map: cliffAlbedo,
      bumpMap: cliffAlbedo,
      bumpScale: 0.12,
      roughness: 0.84,
      metalness: 0.05,
      flatShading: true,
    }),
  );

  // 4. Warm Oiled Swiss Walnut / Oak (Soffits & Lifting Decks)
  const walnutAlbedo = trackTex(
    makeCanvasTexture(
      512,
      512,
      (ctx, w, h) => {
        ctx.fillStyle = "#6d482c";
        ctx.fillRect(0, 0, w, h);
        const slats = 20;
        const slatH = h / slats;
        for (let i = 0; i < slats; i++) {
          const y = i * slatH;
          const r = 98 + ((i * 13) % 24);
          const g = 64 + ((i * 9) % 16);
          const b = 38 + ((i * 7) % 12);
          ctx.fillStyle = `rgb(${r}, ${g}, ${b})`;
          ctx.fillRect(0, y + 1, w, slatH - 2);
          ctx.fillStyle = "rgba(25, 15, 8, 0.45)";
          ctx.fillRect(0, y, w, 1.5);
        }
      },
      3,
      3,
      true,
    ),
  );

  const warmWalnut = trackMat(
    new THREE.MeshStandardMaterial({
      color: new THREE.Color("#875936"),
      map: walnutAlbedo,
      roughness: 0.46,
      metalness: 0.04,
    }),
  );

  const rubberMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: new THREE.Color("#141517"),
      roughness: 0.78,
      metalness: 0.04,
    }),
  );

  // Sprint Sled Turf with subtle yard/meter tick marks
  const turfTex = trackTex(
    makeCanvasTexture(
      256,
      512,
      (ctx, w, h) => {
        ctx.fillStyle = "#17191c";
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = "rgba(210, 175, 120, 0.28)";
        for (let y = 32; y < h; y += 64) {
          ctx.fillRect(16, y, 28, 3);
          ctx.fillRect(w - 44, y, 28, 3);
        }
      },
      1,
      2,
      true,
    ),
  );

  const turfMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: new THREE.Color("#191b1e"),
      map: turfTex,
      roughness: 0.88,
      metalness: 0.02,
    }),
  );

  const blackSteel = trackMat(
    new THREE.MeshStandardMaterial({
      color: new THREE.Color("#16181b"),
      roughness: 0.32,
      metalness: 0.82,
    }),
  );

  const knurledChrome = trackMat(
    new THREE.MeshStandardMaterial({
      color: new THREE.Color("#cfd4dc"),
      roughness: 0.22,
      metalness: 0.94,
    }),
  );

  const castIron = trackMat(
    new THREE.MeshStandardMaterial({
      color: new THREE.Color("#1d1f22"),
      roughness: 0.52,
      metalness: 0.62,
    }),
  );

  const bronzeHub = trackMat(
    new THREE.MeshStandardMaterial({
      color: new THREE.Color("#b8894d"),
      roughness: 0.28,
      metalness: 0.88,
    }),
  );

  const blackLeather = trackMat(
    new THREE.MeshStandardMaterial({
      color: new THREE.Color("#1b1918"),
      roughness: 0.42,
      metalness: 0.06,
    }),
  );

  const saunaCedar = trackMat(
    new THREE.MeshStandardMaterial({
      color: new THREE.Color("#5a351e"),
      map: walnutAlbedo,
      roughness: 0.58,
      metalness: 0.02,
    }),
  );

  const architecturalGlass = trackMat(
    new THREE.MeshPhysicalMaterial({
      color: new THREE.Color("#9fb6c9"),
      transparent: true,
      opacity: 0.18,
      roughness: 0.06,
      metalness: 0.1,
      reflectivity: 0.9,
      depthWrite: false,
      side: THREE.DoubleSide,
    }),
  );

  const coveEmissive = trackMat(
    new THREE.MeshStandardMaterial({
      color: new THREE.Color("#ffcf8b"),
      emissive: new THREE.Color("#ffad52"),
      emissiveIntensity: 2.4,
      roughness: 0.2,
    }),
  );

  const saunaEmissive = trackMat(
    new THREE.MeshStandardMaterial({
      color: new THREE.Color("#ff9b42"),
      emissive: new THREE.Color("#ff7b24"),
      emissiveIntensity: 2.1,
      roughness: 0.3,
    }),
  );

  const pineFoliage = trackMat(
    new THREE.MeshStandardMaterial({
      color: new THREE.Color("#182620"),
      roughness: 0.86,
      metalness: 0.02,
      flatShading: true,
    }),
  );

  const pineTrunk = trackMat(
    new THREE.MeshStandardMaterial({
      color: new THREE.Color("#261d18"),
      roughness: 0.9,
      metalness: 0.02,
    }),
  );

  return {
    shouSugiBan,
    valsSlateWet,
    valsSlateDry,
    cliffRock,
    warmWalnut,
    rubberMat,
    turfMat,
    blackSteel,
    knurledChrome,
    castIron,
    bronzeHub,
    blackLeather,
    saunaCedar,
    architecturalGlass,
    coveEmissive,
    saunaEmissive,
    pineFoliage,
    pineTrunk,
    dispose: () => {
      for (const t of textures) t.dispose();
      for (const m of materials) m.dispose();
    },
  };
}
