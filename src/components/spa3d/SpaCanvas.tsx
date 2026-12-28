import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import type { RitualThemeId } from '../../data/servicesData';

interface SpaCanvasProps {
  theme: RitualThemeId;
  resetSignal: number;
  reducedMotion: boolean;
  onWebGLFailed: () => void;
}

interface ThemeVisuals {
  bg: string;
  fog: string;
  keyColor: string;
  keyIntensity: number;
  hemiSky: string;
  hemiGround: string;
  hemiIntensity: number;
  waterColor: string;
  waterEmissive: string;
  stoneTint: string;
  candleGlow: number;
  secondCandleVisible: boolean;
  pairStoneVisible: boolean;
}

const THEME_VISUALS: Record<RitualThemeId, ThemeVisuals> = {
  poilsis: {
    bg: '#efe7da',
    fog: '#efe7da',
    keyColor: '#ffe8cc',
    keyIntensity: 2.35,
    hemiSky: '#d9e3dc',
    hemiGround: '#b79c82',
    hemiIntensity: 1.05,
    waterColor: '#6f8273',
    waterEmissive: '#1e2720',
    stoneTint: '#363331',
    candleGlow: 1.35,
    secondCandleVisible: false,
    pairStoneVisible: false,
  },
  veidas: {
    bg: '#edf0ea',
    fog: '#edf0ea',
    keyColor: '#fff9ef',
    keyIntensity: 2.55,
    hemiSky: '#eef4f0',
    hemiGround: '#c9bfb2',
    hemiIntensity: 1.25,
    waterColor: '#8ba395',
    waterEmissive: '#22312a',
    stoneTint: '#59635b',
    candleGlow: 0.45,
    secondCandleVisible: false,
    pairStoneVisible: false,
  },
  dviem: {
    bg: '#ece0d0',
    fog: '#ece0d0',
    keyColor: '#ffdfb8',
    keyIntensity: 2.1,
    hemiSky: '#e8d8c8',
    hemiGround: '#9b7b5f',
    hemiIntensity: 0.95,
    waterColor: '#7a7a6c',
    waterEmissive: '#2a2219',
    stoneTint: '#2f2a26',
    candleGlow: 2.25,
    secondCandleVisible: true,
    pairStoneVisible: true,
  },
};

const INITIAL_CAM_POS = new THREE.Vector3(0.45, 3.05, 5.15);
const INITIAL_TARGET = new THREE.Vector3(0, 0.35, 0);

// Pre-allocated math helpers (zero GC inside render loop)
const _targetColor = new THREE.Color();
const _targetBg = new THREE.Color();
const _targetKey = new THREE.Color();
const _targetHemiSky = new THREE.Color();
const _targetHemiGround = new THREE.Color();
const _targetWater = new THREE.Color();
const _targetWaterEmissive = new THREE.Color();
const _targetStone = new THREE.Color();

function detectSoftwareWebGL(): boolean {
  try {
    const probe = document.createElement('canvas');
    const gl = probe.getContext('webgl2') || probe.getContext('webgl');
    if (!gl) return true;
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const gpu = String(gl.getParameter(param) || '');
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
  } catch {
    return true;
  }
}

function createTravertineTextures(maxAnisotropy: number) {
  const size = 512;
  const colorCanvas = document.createElement('canvas');
  colorCanvas.width = size;
  colorCanvas.height = size;
  const cCtx = colorCanvas.getContext('2d')!;

  const bumpCanvas = document.createElement('canvas');
  bumpCanvas.width = size;
  bumpCanvas.height = size;
  const bCtx = bumpCanvas.getContext('2d')!;

  cCtx.fillStyle = '#dfd1be';
  cCtx.fillRect(0, 0, size, size);
  bCtx.fillStyle = '#808080';
  bCtx.fillRect(0, 0, size, size);

  // Subtle horizontal sedimentary bands
  for (let i = 0; i < 140; i++) {
    const y = Math.random() * size;
    const h = 1 + Math.random() * 8;
    const light = Math.random() > 0.5;
    cCtx.fillStyle = light
      ? `rgba(247, 242, 233, ${0.08 + Math.random() * 0.16})`
      : `rgba(165, 134, 104, ${0.05 + Math.random() * 0.12})`;
    cCtx.fillRect(0, y, size, h);

    bCtx.fillStyle = light
      ? `rgba(190, 190, 190, ${0.12 + Math.random() * 0.12})`
      : `rgba(90, 90, 90, ${0.1 + Math.random() * 0.14})`;
    bCtx.fillRect(0, y, size, h);
  }

  // Tiny travertine mineral pores
  for (let i = 0; i < 900; i++) {
    const x = Math.random() * size;
    const y = Math.random() * size;
    const rx = 1 + Math.random() * 5;
    const ry = 0.5 + Math.random() * 1.4;
    cCtx.fillStyle = `rgba(120, 96, 76, ${0.06 + Math.random() * 0.12})`;
    cCtx.beginPath();
    cCtx.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
    cCtx.fill();

    bCtx.fillStyle = `rgba(55, 55, 55, ${0.18 + Math.random() * 0.25})`;
    bCtx.beginPath();
    bCtx.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
    bCtx.fill();
  }

  const map = new THREE.CanvasTexture(colorCanvas);
  map.wrapS = THREE.RepeatWrapping;
  map.wrapT = THREE.RepeatWrapping;
  map.colorSpace = THREE.SRGBColorSpace;
  map.anisotropy = maxAnisotropy;

  const bumpMap = new THREE.CanvasTexture(bumpCanvas);
  bumpMap.wrapS = THREE.RepeatWrapping;
  bumpMap.wrapT = THREE.RepeatWrapping;
  bumpMap.anisotropy = maxAnisotropy;

  return { map, bumpMap };
}

function createBasaltTexture(maxAnisotropy: number) {
  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d')!;
  ctx.fillStyle = '#8b8b8b';
  ctx.fillRect(0, 0, size, size);

  for (let i = 0; i < 1600; i++) {
    const x = Math.random() * size;
    const y = Math.random() * size;
    const r = 0.4 + Math.random() * 1.6;
    const v = 90 + Math.floor(Math.random() * 90);
    ctx.fillStyle = `rgba(${v},${v},${v},0.28)`;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.anisotropy = maxAnisotropy;
  return tex;
}

function createContactShadowTexture() {
  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d')!;
  const grad = ctx.createRadialGradient(size / 2, size / 2, size * 0.1, size / 2, size / 2, size * 0.49);
  grad.addColorStop(0, 'rgba(48, 42, 38, 0.32)');
  grad.addColorStop(0.55, 'rgba(48, 42, 38, 0.13)');
  grad.addColorStop(1, 'rgba(48, 42, 38, 0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createOrganicPebbleGeometry(
  rx: number,
  ry: number,
  rz: number,
  seed: number
): THREE.BufferGeometry {
  const geo = new THREE.SphereGeometry(1, 36, 26);
  const pos = geo.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    let x = pos.getX(i);
    let y = pos.getY(i);
    let z = pos.getZ(i);

    // Flatten slightly on underside so stones stack naturally
    const flatten = y < 0 ? 0.78 : 1.0;
    const ripple =
      1 +
      0.045 * Math.sin(x * 3.1 + seed) * Math.cos(z * 2.7 - seed * 0.5) +
      0.028 * Math.cos(y * 4.2 + seed * 1.3);

    x *= rx * ripple;
    y *= ry * flatten * (1 + 0.03 * Math.sin(x * 2 + z * 2 + seed));
    z *= rz * ripple;
    pos.setXYZ(i, x, y, z);
  }
  geo.computeVertexNormals();
  return geo;
}

function buildCandleAssembly(
  holderMat: THREE.Material,
  waxMat: THREE.Material,
  wickMat: THREE.Material,
  flameMat: THREE.Material,
  height: number
): { group: THREE.Group; flame: THREE.Mesh } {
  const group = new THREE.Group();

  const dishProfile = [
    new THREE.Vector2(0, 0),
    new THREE.Vector2(0.24, 0),
    new THREE.Vector2(0.29, 0.05),
    new THREE.Vector2(0.27, 0.11),
    new THREE.Vector2(0.22, 0.09),
    new THREE.Vector2(0.18, 0.04),
    new THREE.Vector2(0, 0.04),
  ];
  const dishGeo = new THREE.LatheGeometry(dishProfile, 32);
  const dish = new THREE.Mesh(dishGeo, holderMat);
  dish.castShadow = true;
  dish.receiveShadow = true;
  group.add(dish);

  const waxGeo = new THREE.CylinderGeometry(0.155, 0.165, height, 28);
  const wax = new THREE.Mesh(waxGeo, waxMat);
  wax.position.y = 0.04 + height / 2;
  wax.castShadow = true;
  wax.receiveShadow = true;
  group.add(wax);

  const wickGeo = new THREE.CylinderGeometry(0.008, 0.008, 0.06, 8);
  const wick = new THREE.Mesh(wickGeo, wickMat);
  wick.position.y = 0.04 + height + 0.025;
  group.add(wick);

  const flameProfile = [
    new THREE.Vector2(0, 0),
    new THREE.Vector2(0.032, 0.035),
    new THREE.Vector2(0.024, 0.09),
    new THREE.Vector2(0.008, 0.145),
    new THREE.Vector2(0, 0.165),
  ];
  const flameGeo = new THREE.LatheGeometry(flameProfile, 16);
  const flame = new THREE.Mesh(flameGeo, flameMat);
  flame.position.y = 0.04 + height + 0.045;
  group.add(flame);

  return { group, flame };
}

function buildSageBranch(stemMat: THREE.Material, leafMat: THREE.Material): THREE.Group {
  const branch = new THREE.Group();
  const curve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(-1.35, 0.25, 1.3),
    new THREE.Vector3(-0.98, 0.36, 1.24),
    new THREE.Vector3(-0.56, 0.41, 1.1),
    new THREE.Vector3(-0.22, 0.39, 0.96),
  ]);
  const stemGeo = new THREE.TubeGeometry(curve, 24, 0.015, 8, false);
  const stem = new THREE.Mesh(stemGeo, stemMat);
  stem.castShadow = true;
  branch.add(stem);

  const leafShape = new THREE.Shape();
  leafShape.moveTo(0, 0);
  leafShape.quadraticCurveTo(0.085, 0.08, 0.075, 0.21);
  leafShape.quadraticCurveTo(0.035, 0.31, 0, 0.35);
  leafShape.quadraticCurveTo(-0.035, 0.31, -0.075, 0.21);
  leafShape.quadraticCurveTo(-0.085, 0.08, 0, 0);
  const leafGeo = new THREE.ShapeGeometry(leafShape, 12);

  const placements = [
    { t: 0.25, side: 1, scale: 0.85, tilt: -0.25 },
    { t: 0.35, side: -1, scale: 0.8, tilt: 0.35 },
    { t: 0.52, side: 1, scale: 1.0, tilt: -0.15 },
    { t: 0.62, side: -1, scale: 0.95, tilt: 0.25 },
    { t: 0.78, side: 1, scale: 0.82, tilt: -0.2 },
    { t: 0.88, side: -1, scale: 0.78, tilt: 0.15 },
    { t: 1.0, side: 0, scale: 0.72, tilt: -0.05 },
  ];

  for (const p of placements) {
    const pt = curve.getPoint(p.t);
    const tangent = curve.getTangent(p.t);
    const leaf = new THREE.Mesh(leafGeo, leafMat);
    leaf.position.copy(pt);
    const baseAngle = Math.atan2(tangent.x, tangent.z);
    leaf.rotation.set(-Math.PI / 2 + 0.18 + p.tilt * 0.25, 0, baseAngle + p.side * 0.92);
    leaf.scale.setScalar(p.scale);
    leaf.castShadow = true;
    branch.add(leaf);
  }

  return branch;
}

export default function SpaCanvas({
  theme,
  resetSignal,
  reducedMotion,
  onWebGLFailed,
}: SpaCanvasProps) {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const themeRef = useRef<RitualThemeId>(theme);
  const reducedMotionRef = useRef<boolean>(reducedMotion);
  const resetCallbackRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    themeRef.current = theme;
  }, [theme]);

  useEffect(() => {
    reducedMotionRef.current = reducedMotion;
  }, [reducedMotion]);

  useEffect(() => {
    if (resetSignal > 0 && resetCallbackRef.current) {
      resetCallbackRef.current();
    }
  }, [resetSignal]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const isSoftwareGl = detectSoftwareWebGL();
    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        powerPreference: 'high-performance',
      });
    } catch {
      onWebGLFailed();
      return;
    }

    const isMobile = window.innerWidth < 768;
    const maxPixelRatio = isSoftwareGl ? 1 : isMobile ? 1.5 : 2;
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.08;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, maxPixelRatio));
    renderer.shadowMap.enabled = !isSoftwareGl;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.domElement.style.display = 'block';
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    renderer.domElement.setAttribute(
      'aria-label',
      'Interaktyvi 3D SPA scena su bazalto akmenimis, raibuliuojančiu vandeniu ir travertino pagrindu'
    );

    const width = container.clientWidth || 640;
    const height = container.clientHeight || 460;
    renderer.setSize(width, height, false);
    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const initialVisual = THEME_VISUALS[themeRef.current];
    scene.background = new THREE.Color(initialVisual.bg);
    scene.fog = new THREE.FogExp2(initialVisual.fog, 0.055);

    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const envTarget = pmremGenerator.fromScene(new RoomEnvironment(), 0.04);
    scene.environment = envTarget.texture;
    pmremGenerator.dispose();

    const camera = new THREE.PerspectiveCamera(34, width / height, 0.1, 40);
    camera.position.copy(INITIAL_CAM_POS);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.target.copy(INITIAL_TARGET);
    controls.enablePan = false;
    controls.enableDamping = !isSoftwareGl;
    controls.dampingFactor = 0.06;
    controls.minPolarAngle = Math.PI * 0.24;
    controls.maxPolarAngle = Math.PI * 0.44;
    controls.minAzimuthAngle = -Math.PI * 0.42;
    controls.maxAzimuthAngle = Math.PI * 0.42;
    controls.minDistance = 4.2;
    controls.maxDistance = 6.8;
    controls.rotateSpeed = 0.55;
    controls.update();

    let isResettingCamera = false;
    resetCallbackRef.current = () => {
      isResettingCamera = true;
    };
    const handleControlsStart = () => {
      isResettingCamera = false;
    };
    controls.addEventListener('start', handleControlsStart);

    // Lighting rig (warm key + cool sky/ground hemi + subtle rim + candle glow)
    const hemiLight = new THREE.HemisphereLight(
      initialVisual.hemiSky,
      initialVisual.hemiGround,
      initialVisual.hemiIntensity
    );
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(
      initialVisual.keyColor,
      initialVisual.keyIntensity
    );
    keyLight.position.set(4.5, 6.2, 3.8);
    keyLight.castShadow = !isSoftwareGl;
    keyLight.shadow.mapSize.width = 1024;
    keyLight.shadow.mapSize.height = 1024;
    keyLight.shadow.camera.left = -3.8;
    keyLight.shadow.camera.right = 3.8;
    keyLight.shadow.camera.top = 3.8;
    keyLight.shadow.camera.bottom = -3.8;
    keyLight.shadow.camera.near = 1;
    keyLight.shadow.camera.far = 16;
    keyLight.shadow.bias = -0.0005;
    keyLight.shadow.normalBias = 0.025;
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight('#d8e2dc', 0.65);
    rimLight.position.set(-4.2, 3.2, -3.5);
    scene.add(rimLight);

    const candleLight = new THREE.PointLight('#ffbe78', initialVisual.candleGlow, 6.5, 1.8);
    candleLight.position.set(1.25, 0.95, 0.72);
    scene.add(candleLight);

    // Textures
    const maxAnisotropy = renderer.capabilities.getMaxAnisotropy();
    const travertineTex = createTravertineTextures(maxAnisotropy);
    const basaltBumpTex = createBasaltTexture(maxAnisotropy);
    const contactShadowTex = createContactShadowTexture();

    // Materials
    const stonePlinthMat = new THREE.MeshStandardMaterial({
      color: '#f1e8dc',
      map: travertineTex.map,
      bumpMap: travertineTex.bumpMap,
      bumpScale: 0.035,
      roughness: 0.88,
      metalness: 0.02,
    });

    const basinBedMat = new THREE.MeshStandardMaterial({
      color: '#c9bcab',
      bumpMap: travertineTex.bumpMap,
      bumpScale: 0.025,
      roughness: 0.92,
      metalness: 0.02,
    });

    const bronzeMat = new THREE.MeshStandardMaterial({
      color: '#a57c58',
      roughness: 0.34,
      metalness: 0.84,
    });

    const basaltMat = new THREE.MeshPhysicalMaterial({
      color: initialVisual.stoneTint,
      bumpMap: basaltBumpTex,
      bumpScale: 0.022,
      roughness: 0.42,
      metalness: 0.06,
      clearcoat: 0.38,
      clearcoatRoughness: 0.35,
    });

    const basaltDryMat = new THREE.MeshStandardMaterial({
      color: '#6b635b',
      bumpMap: basaltBumpTex,
      bumpScale: 0.028,
      roughness: 0.78,
      metalness: 0.03,
    });

    const waxMat = new THREE.MeshStandardMaterial({
      color: '#f5ece0',
      roughness: 0.65,
      metalness: 0.0,
    });

    const wickMat = new THREE.MeshStandardMaterial({
      color: '#2b2420',
      roughness: 0.95,
    });

    const flameMat = new THREE.MeshBasicMaterial({
      color: '#ffd28e',
      transparent: true,
      opacity: 0.92,
    });

    const stemMat = new THREE.MeshStandardMaterial({
      color: '#6c7a6b',
      roughness: 0.82,
    });

    const leafMat = new THREE.MeshStandardMaterial({
      color: '#879786',
      roughness: 0.68,
      side: THREE.DoubleSide,
    });

    // Ground contact shadow plane
    const shadowGeo = new THREE.PlaneGeometry(7.2, 7.2);
    const shadowMat = new THREE.MeshBasicMaterial({
      map: contactShadowTex,
      transparent: true,
      depthWrite: false,
    });
    const shadowPlane = new THREE.Mesh(shadowGeo, shadowMat);
    shadowPlane.rotation.x = -Math.PI / 2;
    shadowPlane.position.y = -0.26;
    scene.add(shadowPlane);

    // Subtle table plane extending outward
    const floorGeo = new THREE.CircleGeometry(14, 64);
    const floorMat = new THREE.MeshStandardMaterial({
      color: '#e9dfd1',
      roughness: 0.96,
      metalness: 0.0,
    });
    const floor = new THREE.Mesh(floorGeo, floorMat);
    floor.rotation.x = -Math.PI / 2;
    floor.position.y = -0.27;
    floor.receiveShadow = true;
    scene.add(floor);

    // 1. Travertine Basin & Plinth Group (composite multi-part Lathe + bronze inlay)
    const basinGroup = new THREE.Group();
    const plinthProfile = [
      new THREE.Vector2(0, -0.26),
      new THREE.Vector2(2.12, -0.26),
      new THREE.Vector2(2.26, -0.14),
      new THREE.Vector2(2.3, 0.24),
      new THREE.Vector2(2.24, 0.3),
      new THREE.Vector2(1.94, 0.3),
      new THREE.Vector2(1.88, 0.24),
      new THREE.Vector2(1.84, -0.02),
      new THREE.Vector2(0, -0.02),
    ];
    const plinthGeo = new THREE.LatheGeometry(plinthProfile, 64);
    const plinthMesh = new THREE.Mesh(plinthGeo, stonePlinthMat);
    plinthMesh.castShadow = true;
    plinthMesh.receiveShadow = true;
    basinGroup.add(plinthMesh);

    const innerBedGeo = new THREE.CylinderGeometry(1.84, 1.84, 0.06, 56);
    const innerBed = new THREE.Mesh(innerBedGeo, basinBedMat);
    innerBed.position.y = -0.01;
    innerBed.receiveShadow = true;
    basinGroup.add(innerBed);

    const bronzeRingGeo = new THREE.TorusGeometry(2.09, 0.022, 16, 80);
    const bronzeRing = new THREE.Mesh(bronzeRingGeo, bronzeMat);
    bronzeRing.rotation.x = Math.PI / 2;
    bronzeRing.position.y = 0.302;
    bronzeRing.receiveShadow = true;
    basinGroup.add(bronzeRing);

    const baseTrimGeo = new THREE.TorusGeometry(2.27, 0.018, 12, 80);
    const baseTrim = new THREE.Mesh(baseTrimGeo, bronzeMat);
    baseTrim.rotation.x = Math.PI / 2;
    baseTrim.position.y = -0.14;
    basinGroup.add(baseTrim);

    scene.add(basinGroup);

    // 2. Gently rippling PBR water surface (animated via vertex shader uniforms)
    const waterUniforms = { uTime: { value: 0 } };
    const waterGeo = new THREE.CircleGeometry(1.88, 72);
    // Use radial segments for smooth circular ripples
    const waterGridGeo = new THREE.PlaneGeometry(3.72, 3.72, 56, 56);
    const wPos = waterGridGeo.attributes.position;
    for (let i = 0; i < wPos.count; i++) {
      const x = wPos.getX(i);
      const y = wPos.getY(i);
      const r = Math.hypot(x, y);
      if (r > 1.87) {
        const s = 1.87 / r;
        wPos.setXY(i, x * s, y * s);
      }
    }
    waterGridGeo.computeVertexNormals();
    waterGeo.dispose();

    const waterMat = new THREE.MeshPhysicalMaterial({
      color: initialVisual.waterColor,
      emissive: initialVisual.waterEmissive,
      emissiveIntensity: 0.25,
      roughness: 0.14,
      metalness: 0.08,
      clearcoat: 0.9,
      clearcoatRoughness: 0.12,
      transparent: true,
      opacity: 0.86,
    });
    waterMat.onBeforeCompile = (shader) => {
      shader.uniforms.uTime = waterUniforms.uTime;
      shader.vertexShader = shader.vertexShader.replace(
        '#include <common>',
        `#include <common>
         uniform float uTime;`
      );
      shader.vertexShader = shader.vertexShader.replace(
        '#include <begin_vertex>',
        `#include <begin_vertex>
         float dist = length(position.xy);
         float ripple1 = sin(dist * 7.5 - uTime * 1.45) * 0.016 * exp(-dist * 0.45);
         float ripple2 = sin((position.x * 3.1 + position.y * 2.4) + uTime * 0.8) * 0.008;
         transformed.z += ripple1 + ripple2;`
      );
    };

    const waterMesh = new THREE.Mesh(waterGridGeo, waterMat);
    waterMesh.rotation.x = -Math.PI / 2;
    waterMesh.position.y = 0.17;
    waterMesh.receiveShadow = true;
    scene.add(waterMesh);

    // 3. Subtle concentric bronze/light ripple rings on water
    const rippleRingGeo = new THREE.RingGeometry(0.66, 0.685, 64);
    const rippleRingMat = new THREE.MeshBasicMaterial({
      color: '#f7f2e9',
      transparent: true,
      opacity: 0.28,
      side: THREE.DoubleSide,
      depthWrite: false,
    });
    const rippleRing1 = new THREE.Mesh(rippleRingGeo, rippleRingMat);
    rippleRing1.rotation.x = -Math.PI / 2;
    rippleRing1.position.y = 0.188;
    scene.add(rippleRing1);

    const rippleRing2 = new THREE.Mesh(rippleRingGeo, rippleRingMat.clone());
    rippleRing2.rotation.x = -Math.PI / 2;
    rippleRing2.position.y = 0.188;
    scene.add(rippleRing2);

    // 4. Stacked Massage Stones Group (main cairn + secondary couples stack)
    const stonesGroup = new THREE.Group();

    const s1Geo = createOrganicPebbleGeometry(0.72, 0.27, 0.56, 1.1);
    const s1 = new THREE.Mesh(s1Geo, basaltMat);
    s1.position.set(0, 0.24, 0);
    s1.rotation.y = 0.28;
    s1.castShadow = true;
    s1.receiveShadow = true;
    stonesGroup.add(s1);

    const s2Geo = createOrganicPebbleGeometry(0.51, 0.21, 0.41, 2.7);
    const s2 = new THREE.Mesh(s2Geo, basaltMat);
    s2.position.set(0.03, 0.61, -0.02);
    s2.rotation.set(0.02, -0.52, -0.03);
    s2.castShadow = true;
    s2.receiveShadow = true;
    stonesGroup.add(s2);

    const s3Geo = createOrganicPebbleGeometry(0.32, 0.14, 0.27, 4.3);
    const s3 = new THREE.Mesh(s3Geo, basaltMat);
    s3.position.set(-0.02, 0.88, 0.01);
    s3.rotation.set(-0.03, 0.85, 0.02);
    s3.castShadow = true;
    s3.receiveShadow = true;
    stonesGroup.add(s3);

    // Accent pebble resting partially submerged
    const p1Geo = createOrganicPebbleGeometry(0.3, 0.12, 0.23, 5.9);
    const p1 = new THREE.Mesh(p1Geo, basaltDryMat);
    p1.position.set(-0.96, 0.14, 0.44);
    p1.rotation.y = -0.7;
    p1.castShadow = true;
    p1.receiveShadow = true;
    stonesGroup.add(p1);

    const p2Geo = createOrganicPebbleGeometry(0.22, 0.1, 0.18, 7.1);
    const p2 = new THREE.Mesh(p2Geo, basaltDryMat);
    p2.position.set(0.68, 0.13, -0.92);
    p2.rotation.y = 0.5;
    p2.castShadow = true;
    p2.receiveShadow = true;
    stonesGroup.add(p2);

    // Secondary stack for "Masažas dviem" theme
    const pairGroup = new THREE.Group();
    const pair1Geo = createOrganicPebbleGeometry(0.46, 0.19, 0.36, 9.2);
    const pair1 = new THREE.Mesh(pair1Geo, basaltMat);
    pair1.position.set(0, 0.22, 0);
    pair1.rotation.y = -0.4;
    pair1.castShadow = true;
    pair1.receiveShadow = true;
    pairGroup.add(pair1);

    const pair2Geo = createOrganicPebbleGeometry(0.29, 0.13, 0.24, 11.4);
    const pair2 = new THREE.Mesh(pair2Geo, basaltMat);
    pair2.position.set(-0.02, 0.48, 0.01);
    pair2.rotation.y = 0.6;
    pair2.castShadow = true;
    pair2.receiveShadow = true;
    pairGroup.add(pair2);

    pairGroup.position.set(-0.98, 0, -0.35);
    pairGroup.scale.setScalar(initialVisual.pairStoneVisible ? 1 : 0.001);
    stonesGroup.add(pairGroup);

    scene.add(stonesGroup);

    // 5. Candle assemblies
    const mainCandle = buildCandleAssembly(bronzeMat, waxMat, wickMat, flameMat, 0.34);
    mainCandle.group.position.set(1.22, 0.3, 0.72);
    scene.add(mainCandle.group);

    const secondCandle = buildCandleAssembly(bronzeMat, waxMat, wickMat, flameMat, 0.24);
    secondCandle.group.position.set(-1.38, 0.3, -0.82);
    secondCandle.group.scale.setScalar(initialVisual.secondCandleVisible ? 1 : 0.001);
    scene.add(secondCandle.group);

    // 6. Botanical sage branch along rim
    const sageBranch = buildSageBranch(stemMat, leafMat);
    scene.add(sageBranch);

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    // Track visibility & document state to pause loop when offscreen
    let isVisible = true;
    let isTabVisible = !document.hidden;
    let frameId = 0;
    let disposed = false;
    let elapsed = 0;
    let lastTime = performance.now();

    const observer = new IntersectionObserver(
      (entries) => {
        isVisible = entries.some((entry) => entry.isIntersecting);
        if (isVisible && isTabVisible && !disposed && frameId === 0) {
          lastTime = performance.now();
          scheduleNext();
        }
      },
      { threshold: 0.05 }
    );
    observer.observe(container);

    const handleVisibility = () => {
      isTabVisible = !document.hidden;
      if (isVisible && isTabVisible && !disposed && frameId === 0) {
        lastTime = performance.now();
        scheduleNext();
      }
    };
    document.addEventListener('visibilitychange', handleVisibility);

    const handleResize = () => {
      if (!container || disposed) return;
      const w = container.clientWidth;
      const h = container.clientHeight;
      if (w === 0 || h === 0) return;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h, false);
    };
    const resizeObserver = new ResizeObserver(handleResize);
    resizeObserver.observe(container);

    function afterDraw(cb: () => void) {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      const sync = gl.fenceSync?.(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
      gl.flush();
      const poll = () => {
        if (disposed) {
          if (sync) gl.deleteSync?.(sync);
          return;
        }
        const state = sync && gl.getSyncParameter(sync, gl.SYNC_STATUS);
        if (state === gl.UNSIGNALED) {
          frameId = window.setTimeout(poll, 5);
        } else {
          if (sync) gl.deleteSync?.(sync);
          frameId = window.setTimeout(cb, 80);
        }
      };
      frameId = window.setTimeout(poll, 5);
    }

    function scheduleNext() {
      if (disposed || !isVisible || !isTabVisible) {
        frameId = 0;
        return;
      }
      if (isSoftwareGl) {
        afterDraw(tick);
      } else {
        frameId = window.requestAnimationFrame(tick);
      }
    }

    function tick() {
      frameId = 0;
      if (disposed) return;

      const now = performance.now();
      const dt = Math.min((now - lastTime) / 1000, 0.08);
      lastTime = now;

      const visual = THEME_VISUALS[themeRef.current];
      const dampLambda = reducedMotionRef.current ? 10 : 3.2;

      // Smoothly transition theme colors and lighting
      _targetBg.set(visual.bg);
      (scene.background as THREE.Color).lerp(_targetBg, 1 - Math.exp(-dampLambda * dt));
      if (scene.fog instanceof THREE.FogExp2) {
        _targetColor.set(visual.fog);
        scene.fog.color.lerp(_targetColor, 1 - Math.exp(-dampLambda * dt));
      }

      _targetKey.set(visual.keyColor);
      keyLight.color.lerp(_targetKey, 1 - Math.exp(-dampLambda * dt));
      keyLight.intensity = THREE.MathUtils.damp(keyLight.intensity, visual.keyIntensity, dampLambda, dt);

      _targetHemiSky.set(visual.hemiSky);
      _targetHemiGround.set(visual.hemiGround);
      hemiLight.color.lerp(_targetHemiSky, 1 - Math.exp(-dampLambda * dt));
      hemiLight.groundColor.lerp(_targetHemiGround, 1 - Math.exp(-dampLambda * dt));
      hemiLight.intensity = THREE.MathUtils.damp(hemiLight.intensity, visual.hemiIntensity, dampLambda, dt);

      _targetWater.set(visual.waterColor);
      _targetWaterEmissive.set(visual.waterEmissive);
      waterMat.color.lerp(_targetWater, 1 - Math.exp(-dampLambda * dt));
      waterMat.emissive.lerp(_targetWaterEmissive, 1 - Math.exp(-dampLambda * dt));

      _targetStone.set(visual.stoneTint);
      basaltMat.color.lerp(_targetStone, 1 - Math.exp(-dampLambda * dt));

      const pairTargetScale = visual.pairStoneVisible ? 1 : 0.001;
      const newPairScale = THREE.MathUtils.damp(pairGroup.scale.x, pairTargetScale, 4.5, dt);
      pairGroup.scale.setScalar(newPairScale);
      pairGroup.visible = newPairScale > 0.02;

      const candle2TargetScale = visual.secondCandleVisible ? 1 : 0.001;
      const newCandle2Scale = THREE.MathUtils.damp(secondCandle.group.scale.x, candle2TargetScale, 4.5, dt);
      secondCandle.group.scale.setScalar(newCandle2Scale);
      secondCandle.group.visible = newCandle2Scale > 0.02;

      // Subtle motion (respects prefers-reduced-motion)
      if (!reducedMotionRef.current) {
        elapsed += dt;
        waterUniforms.uTime.value = elapsed;

        const r1Phase = (elapsed * 0.24) % 1;
        rippleRing1.scale.setScalar(0.85 + r1Phase * 1.65);
        (rippleRing1.material as THREE.MeshBasicMaterial).opacity = (1 - r1Phase) * 0.24;

        const r2Phase = (elapsed * 0.24 + 0.5) % 1;
        rippleRing2.scale.setScalar(0.85 + r2Phase * 1.65);
        (rippleRing2.material as THREE.MeshBasicMaterial).opacity = (1 - r2Phase) * 0.2;

        const flicker = 1 + Math.sin(elapsed * 5.2) * 0.05 + Math.cos(elapsed * 8.1) * 0.03;
        candleLight.intensity = THREE.MathUtils.damp(
          candleLight.intensity,
          visual.candleGlow * flicker,
          6,
          dt
        );
        mainCandle.flame.scale.set(1, 0.94 + Math.sin(elapsed * 6.5) * 0.08, 1);
        secondCandle.flame.scale.set(1, 0.94 + Math.cos(elapsed * 5.8) * 0.08, 1);

        sageBranch.rotation.y = Math.sin(elapsed * 0.35) * 0.012;
      } else {
        candleLight.intensity = visual.candleGlow;
        (rippleRing1.material as THREE.MeshBasicMaterial).opacity = 0.16;
        rippleRing1.scale.setScalar(1.1);
        (rippleRing2.material as THREE.MeshBasicMaterial).opacity = 0.1;
        rippleRing2.scale.setScalar(1.55);
      }

      // Smoothly shift main stone cairn slightly when couples pair appears
      const mainStoneTargetX = visual.pairStoneVisible ? 0.56 : 0;
      stonesGroup.children[0].position.x = THREE.MathUtils.damp(stonesGroup.children[0].position.x, mainStoneTargetX, 3.8, dt);
      stonesGroup.children[1].position.x = THREE.MathUtils.damp(stonesGroup.children[1].position.x, mainStoneTargetX + 0.03, 3.8, dt);
      stonesGroup.children[2].position.x = THREE.MathUtils.damp(stonesGroup.children[2].position.x, mainStoneTargetX - 0.02, 3.8, dt);

      if (isResettingCamera) {
        camera.position.x = THREE.MathUtils.damp(camera.position.x, INITIAL_CAM_POS.x, 5, dt);
        camera.position.y = THREE.MathUtils.damp(camera.position.y, INITIAL_CAM_POS.y, 5, dt);
        camera.position.z = THREE.MathUtils.damp(camera.position.z, INITIAL_CAM_POS.z, 5, dt);
        controls.target.x = THREE.MathUtils.damp(controls.target.x, INITIAL_TARGET.x, 5, dt);
        controls.target.y = THREE.MathUtils.damp(controls.target.y, INITIAL_TARGET.y, 5, dt);
        controls.target.z = THREE.MathUtils.damp(controls.target.z, INITIAL_TARGET.z, 5, dt);
        if (camera.position.distanceTo(INITIAL_CAM_POS) < 0.015) {
          camera.position.copy(INITIAL_CAM_POS);
          controls.target.copy(INITIAL_TARGET);
          isResettingCamera = false;
        }
      }

      controls.update();
      renderer.render(scene, camera);
      scheduleNext();
    }

    // First draw + loop start
    tick();

    return () => {
      disposed = true;
      window.cancelAnimationFrame(frameId);
      window.clearTimeout(frameId);
      observer.disconnect();
      resizeObserver.disconnect();
      document.removeEventListener('visibilitychange', handleVisibility);
      controls.removeEventListener('start', handleControlsStart);
      controls.dispose();
      envTarget.dispose();
      travertineTex.map.dispose();
      travertineTex.bumpMap.dispose();
      basaltBumpTex.dispose();
      contactShadowTex.dispose();
      scene.traverse((obj) => {
        if (obj instanceof THREE.Mesh) {
          obj.geometry?.dispose();
          if (Array.isArray(obj.material)) {
            obj.material.forEach((m) => m.dispose());
          } else {
            obj.material?.dispose();
          }
        }
      });
      renderer.dispose();
    };
  }, [onWebGLFailed]);

  return <div ref={mountRef} className="w-full h-full cursor-grab active:cursor-grabbing" />;
}
