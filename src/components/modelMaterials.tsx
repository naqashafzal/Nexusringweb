"use client";
import * as THREE from "three";
import { Environment, Lightformer } from "@react-three/drei";

/**
 * The CAD GLB export groups geometry by material and ships every material
 * with roughness 0.90 and no metallicFactor (glTF default = 1.0, fully
 * metallic) and no textures. The logo / mode markings are real geometry
 * (white enamel on the black top face), so with no environment map they
 * rendered as flat dark grey and disappeared. Re-assign physically
 * plausible values per material-node name, preserving exported colours
 * for detail geometry.
 */
export function applyRealisticMaterials(root: THREE.Object3D) {
  const ledMaterials: THREE.MeshStandardMaterial[] = [];
  root.traverse((child) => {
    const mesh = child as THREE.Mesh;
    if (!mesh.isMesh) return;
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    const name = mesh.name || "";
    const src = (Array.isArray(mesh.material) ? mesh.material[0] : mesh.material) as THREE.MeshStandardMaterial;
    const color = src?.color ? src.color.clone() : new THREE.Color("#cccccc");

    let mat: THREE.MeshStandardMaterial;
    if (/Aluminum/.test(name)) {
      mat = new THREE.MeshStandardMaterial({ color: new THREE.Color("#d7dce1"), metalness: 0.95, roughness: 0.34, envMapIntensity: 1.15 });
    } else if (/Stainless_Steel_-_Polished/.test(name)) {
      mat = new THREE.MeshStandardMaterial({ color: new THREE.Color("#e9edf0"), metalness: 1.0, roughness: 0.16, envMapIntensity: 1.2 });
    } else if (/Stainless|Steel/.test(name)) {
      mat = new THREE.MeshStandardMaterial({ color: new THREE.Color("#cfd5da"), metalness: 0.95, roughness: 0.37, envMapIntensity: 1.1 });
    } else if (/Gold|Brass/.test(name)) {
      mat = new THREE.MeshStandardMaterial({ color, metalness: 1.0, roughness: /Gold/.test(name) ? 0.24 : 0.36, envMapIntensity: 1.1 });
    } else if (/Plastic_-_Matte_\(Black\)|Opaque\(25,25,25\)/.test(name)) {
      // Black painted / anodised shell: satin paint with a clearcoat sheen.
      mat = new THREE.MeshPhysicalMaterial({
        color: new THREE.Color("#191a1c"), metalness: 0.25, roughness: 0.42,
        clearcoat: 0.55, clearcoatRoughness: 0.28, envMapIntensity: 1.0,
      });
    } else if (/Paint_-_Enamel/.test(name)) {
      // Logo + printed markings geometry: keep it bright white so it reads.
      mat = new THREE.MeshStandardMaterial({
        color: new THREE.Color("#ffffff"), metalness: 0.0, roughness: 0.35,
        emissive: new THREE.Color("#ffffff"), emissiveIntensity: 0.07, envMapIntensity: 0.9,
      });
      mesh.castShadow = false;
    } else if (/LED/.test(name)) {
      mat = new THREE.MeshStandardMaterial({
        color, metalness: 0.0, roughness: 0.3,
        emissive: color.clone(), emissiveIntensity: 1.4, envMapIntensity: 0.6,
      });
      ledMaterials.push(mat);
    } else if (/Rubber/.test(name)) {
      mat = new THREE.MeshStandardMaterial({ color, metalness: 0.0, roughness: 0.92, envMapIntensity: 0.5 });
    } else if (/Plastic/.test(name)) {
      mat = new THREE.MeshStandardMaterial({ color, metalness: 0.0, roughness: 0.45, envMapIntensity: 0.8 });
    } else {
      // Opaque(...) detail / PCB / marking geometry: preserve exported colour.
      mat = new THREE.MeshStandardMaterial({ color, metalness: 0.15, roughness: 0.52, envMapIntensity: 0.85 });
    }
    mesh.material = mat;
  });
  return ledMaterials;
}

/** Totem in the CAD export: cylinder centred at local (0.0385, 0), z 0.0214..0.0445,
 *  split across the white-plastic and black-plastic material meshes.
 *  Split those triangles into their own group so it can move slot to slot. */
export const TOTEM_CENTER = new THREE.Vector3(0.0385, 0, 0); // world XZ, model units
export const TOTEM_RADIUS = 0.0385;

function splitGeometry(geo: THREE.BufferGeometry) {
  const pos = geo.getAttribute("position");
  const index = geo.getIndex();
  const triCount = index ? index.count / 3 : pos.count / 3;
  const inTotem = (t: number) => {
    let cx = 0, cy = 0, cz = 0;
    for (let k = 0; k < 3; k++) {
      const v = index ? index.getX(t * 3 + k) : t * 3 + k;
      cx += pos.getX(v); cy += pos.getY(v); cz += pos.getZ(v);
    }
    cx /= 3; cy /= 3; cz /= 3;
    return cx > 0.0275 && cx < 0.050 && Math.abs(cy) < 0.011 && cz > 0.021;
  };
  const build = (wantTotem: boolean) => {
    const remap = new Map<number, number>();
    const out = new THREE.BufferGeometry();
    const attrs: Record<string, number[]> = {};
    const idx: number[] = [];
    for (const key of Object.keys(geo.attributes)) attrs[key] = [];
    for (let t = 0; t < triCount; t++) {
      if (inTotem(t) !== wantTotem) continue;
      for (let k = 0; k < 3; k++) {
        const v = index ? index.getX(t * 3 + k) : t * 3 + k;
        let nv = remap.get(v);
        if (nv === undefined) {
          nv = remap.size;
          remap.set(v, nv);
          for (const key of Object.keys(geo.attributes)) {
            const a = geo.getAttribute(key);
            for (let c = 0; c < a.itemSize; c++) attrs[key].push(a.getComponent(v, c));
          }
        }
        idx.push(nv);
      }
    }
    if (idx.length === 0) return null;
    for (const key of Object.keys(attrs)) {
      const a = geo.getAttribute(key);
      out.setAttribute(key, new THREE.Float32BufferAttribute(attrs[key], a.itemSize));
    }
    out.setIndex(idx);
    return out;
  };
  return { rest: build(false), totem: build(true) };
}

export function extractTotem(root: THREE.Object3D) {
  const group = new THREE.Group();
  group.name = "totem-moving";
  const meshes: THREE.Mesh[] = [];
  root.traverse((c) => { if ((c as THREE.Mesh).isMesh) meshes.push(c as THREE.Mesh); });
  for (const mesh of meshes) {
    const { rest, totem } = splitGeometry(mesh.geometry as THREE.BufferGeometry);
    if (!totem) continue;
    mesh.geometry = rest ?? new THREE.BufferGeometry();
    const tm = new THREE.Mesh(totem, mesh.material);
    tm.name = `${mesh.name}__totem`;
    tm.castShadow = true;
    tm.receiveShadow = true;
    // Same node transform as the source mesh (rotation into world space).
    tm.position.copy(mesh.position);
    tm.quaternion.copy(mesh.quaternion);
    tm.scale.copy(mesh.scale);
    group.add(tm);
  }
  // Glowing ring on the totem, recoloured per mode chapter.
  const ringMat = new THREE.MeshBasicMaterial({ color: "#D83A50", toneMapped: false });
  const ring = new THREE.Mesh(new THREE.TorusGeometry(0.0082, 0.00075, 10, 48), ringMat);
  ring.name = "totem-led-ring";
  ring.rotation.x = Math.PI / 2;
  ring.position.set(TOTEM_CENTER.x, 0.0455, 0);
  group.add(ring);
  addTotemDecal(group);
  root.add(group);
  return { group, ringMat };
}


/** Crisp printed centre logo. The CAD export has no textures and its
 *  enamel logo geometry sits flush/invisible on the black top face, so
 *  draw the reference artwork (symbol + nexus + mode labels + LED ring)
 *  as a transparent canvas decal laid just above the top face.
 *  Model units: dock radius 0.055, centre disc radius 0.02285, top y=0.027.
 *  Slot mapping (totem scroll): +X Deep Work, +Z Creative, -X Meeting, -Z Break.
 *  Plane rotated -90deg about X: canvas right = +X, canvas down = +Z. */
function drawSymbol(ctx: CanvasRenderingContext2D, cx: number, cy: number, r: number) {
  ctx.lineWidth = r * 0.16; ctx.lineCap = "round";
  ctx.strokeStyle = "#e5484d"; ctx.beginPath(); ctx.arc(cx, cy, r, Math.PI * 0.55, Math.PI * 1.45); ctx.stroke();
  ctx.strokeStyle = "#f5f5f2"; ctx.beginPath(); ctx.arc(cx, cy, r, -Math.PI * 0.45, Math.PI * 0.45); ctx.stroke();
  ctx.strokeStyle = "#e5484d"; ctx.beginPath(); ctx.moveTo(cx - r * 0.12, cy - r * 1.05); ctx.lineTo(cx + r * 0.18, cy + r * 1.05); ctx.stroke();
}
function centerDecalTexture() {
  const S = 1024, c = document.createElement("canvas"); c.width = c.height = S;
  const ctx = c.getContext("2d")!; const m = S / 2, px = S / 0.08; // plane is 0.08 model units
  // black centre disc + LED ring (matches reference purple/blue ring)
  ctx.fillStyle = "#101114"; ctx.beginPath(); ctx.arc(m, m, 0.0218 * px, 0, Math.PI * 2); ctx.fill();
  const grad = ctx.createLinearGradient(m - 0.023 * px, m, m + 0.023 * px, m);
  grad.addColorStop(0, "#7c6cf0"); grad.addColorStop(0.5, "#a78bfa"); grad.addColorStop(1, "#38bdf8");
  ctx.strokeStyle = grad; ctx.lineWidth = 0.0016 * px;
  ctx.beginPath(); ctx.arc(m, m, 0.0226 * px, 0, Math.PI * 2); ctx.stroke();
  drawSymbol(ctx, m, m - 0.0062 * px, 0.0058 * px);
  ctx.fillStyle = "#f5f5f2"; ctx.textAlign = "center"; ctx.textBaseline = "middle";
  ctx.font = `600 ${0.0072 * px}px system-ui, sans-serif`;
  ctx.fillText("nexus", m, m + 0.0078 * px);
  // mode labels just outside the ring, aligned to their slots
  ctx.font = `600 ${0.0021 * px}px system-ui, sans-serif`; ctx.fillStyle = "#e8e8e4";
  const label = (text: string, angle: number) => {
    const r = 0.0258 * px;
    ctx.save(); ctx.translate(m + Math.cos(angle) * r, m + Math.sin(angle) * r);
    ctx.rotate(angle + Math.PI / 2); ctx.fillText(text, 0, 0); ctx.restore();
  };
  label("DEEP WORK", 0); label("CREATIVE", Math.PI / 2);
  label("MEETING", Math.PI); label("BREAK", -Math.PI / 2);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 8;
  return tex;
}
function totemDecalTexture() {
  const S = 512, c = document.createElement("canvas"); c.width = c.height = S;
  const ctx = c.getContext("2d")!; const m = S / 2;
  ctx.fillStyle = "#101114"; ctx.beginPath(); ctx.arc(m, m, m * 0.96, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = "#f5f5f2"; ctx.lineWidth = S * 0.035;
  ctx.beginPath(); ctx.arc(m, m, m * 0.9, 0, Math.PI * 2); ctx.stroke();
  drawSymbol(ctx, m, m, S * 0.24);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 8;
  return tex;
}
function decalMesh(size: number, tex: THREE.Texture, name: string) {
  const mesh = new THREE.Mesh(
    new THREE.PlaneGeometry(size, size),
    new THREE.MeshBasicMaterial({ map: tex, transparent: true, depthWrite: false, toneMapped: false, polygonOffset: true, polygonOffsetFactor: -2 }),
  );
  mesh.name = name; mesh.rotation.x = -Math.PI / 2; mesh.renderOrder = 10;
  return mesh;
}
export function addCenterDecal(root: THREE.Object3D) {
  const mesh = decalMesh(0.08, centerDecalTexture(), "Decal_Center_Logo");
  mesh.position.set(0, 0.0274, 0);
  root.add(mesh);
  return mesh;
}
export function addTotemDecal(parent: THREE.Object3D) {
  const mesh = decalMesh(0.019, totemDecalTexture(), "Decal_Totem_Logo");
  mesh.position.set(TOTEM_CENTER.x, 0.0499, 0);
  parent.add(mesh);
  return mesh;
}

/** Lightweight studio environment: generated once at 64px, no HDR download. */
export function StudioEnv() {
  return (
    <Environment resolution={64} frames={1} background={false}>
      <Lightformer intensity={2.2} position={[0, 5, 0]} rotation-x={Math.PI / 2} scale={[8, 8, 1]} color="#ffffff" />
      <Lightformer intensity={1.4} position={[-5, 2, -2]} rotation-y={Math.PI / 2} scale={[6, 2, 1]} color="#dfe8ff" />
      <Lightformer intensity={1.1} position={[5, 1, 2]} rotation-y={-Math.PI / 2} scale={[6, 2, 1]} color="#ffe9d6" />
      <Lightformer intensity={0.7} position={[0, 2, 6]} scale={[8, 2, 1]} color="#ffffff" />
    </Environment>
  );
}
