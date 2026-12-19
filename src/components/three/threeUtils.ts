import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

export interface WebGLProbeResult {
  webglSupported: boolean;
  isSoftwareGl: boolean;
}

let cachedProbe: WebGLProbeResult | null = null;

export function detectWebGLCapabilities(): WebGLProbeResult {
  if (cachedProbe) return cachedProbe;
  if (typeof window === 'undefined' || typeof document === 'undefined') {
    cachedProbe = { webglSupported: false, isSoftwareGl: true };
    return cachedProbe;
  }

  try {
    const canvas = document.createElement('canvas');
    const gl =
      (canvas.getContext('webgl2') as WebGL2RenderingContext | null) ||
      (canvas.getContext('webgl') as WebGLRenderingContext | null);

    if (!gl) {
      cachedProbe = { webglSupported: false, isSoftwareGl: true };
      return cachedProbe;
    }

    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const gpu = String(gl.getParameter(param) || '');
    gl.getExtension('WEBGL_lose_context')?.loseContext();

    const isSoftwareGl = /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
    cachedProbe = { webglSupported: true, isSoftwareGl };
    return cachedProbe;
  } catch {
    cachedProbe = { webglSupported: false, isSoftwareGl: true };
    return cachedProbe;
  }
}

export function prefersReducedMotion(): boolean {
  if (typeof window === 'undefined' || !window.matchMedia) return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

export function isCompactViewport(): boolean {
  if (typeof window === 'undefined') return false;
  return window.innerWidth < 768;
}

export function createStudioRenderer(
  container: HTMLElement,
  isSoftwareGl: boolean
): THREE.WebGLRenderer {
  const width = Math.max(container.clientWidth, 1);
  const height = Math.max(container.clientHeight, 1);

  const renderer = new THREE.WebGLRenderer({
    antialias: !isSoftwareGl,
    alpha: true,
    powerPreference: 'high-performance',
  });

  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.08;
  renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio || 1, 2));
  renderer.setSize(width, height, false);
  renderer.shadowMap.enabled = !isSoftwareGl;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;

  renderer.domElement.style.width = '100%';
  renderer.domElement.style.height = '100%';
  renderer.domElement.style.display = 'block';

  container.appendChild(renderer.domElement);
  return renderer;
}

export interface StudioLights {
  hemiLight: THREE.HemisphereLight;
  keyLight: THREE.DirectionalLight;
  rimLight: THREE.DirectionalLight;
  fillCyan: THREE.PointLight;
  fillViolet: THREE.PointLight;
}

export function setupStudioEnvironmentAndLights(
  scene: THREE.Scene,
  renderer: THREE.WebGLRenderer,
  isSoftwareGl: boolean
): { envTexture: THREE.Texture; lights: StudioLights } {
  const pmremGenerator = new THREE.PMREMGenerator(renderer);
  const roomEnv = new RoomEnvironment();
  const envRenderTarget = pmremGenerator.fromScene(roomEnv, 0.04);
  scene.environment = envRenderTarget.texture;
  roomEnv.dispose();
  pmremGenerator.dispose();

  // Balanced 3-point studio rig with warm/cool contrast
  const hemiLight = new THREE.HemisphereLight(0xeef2ff, 0xe2e8f0, 0.95);
  hemiLight.position.set(0, 12, 0);
  scene.add(hemiLight);

  const keyLight = new THREE.DirectionalLight(0xfff7ed, 1.45);
  keyLight.position.set(5.5, 7.5, 6.5);
  keyLight.castShadow = !isSoftwareGl;
  if (!isSoftwareGl) {
    keyLight.shadow.mapSize.width = 1024;
    keyLight.shadow.mapSize.height = 1024;
    keyLight.shadow.camera.near = 1;
    keyLight.shadow.camera.far = 25;
    const d = 5.5;
    keyLight.shadow.camera.left = -d;
    keyLight.shadow.camera.right = d;
    keyLight.shadow.camera.top = d;
    keyLight.shadow.camera.bottom = -d;
    keyLight.shadow.bias = -0.0005;
    keyLight.shadow.normalBias = 0.02;
  }
  scene.add(keyLight);

  // Cool violet/cyan rim backlight for futuristic depth
  const rimLight = new THREE.DirectionalLight(0x8b5cf6, 1.05);
  rimLight.position.set(-5.5, 4.5, -5.0);
  scene.add(rimLight);

  const fillCyan = new THREE.PointLight(0x38bdf8, 1.8, 16, 1.6);
  fillCyan.position.set(4.0, -1.0, 4.5);
  scene.add(fillCyan);

  const fillViolet = new THREE.PointLight(0x7c3aed, 1.5, 16, 1.6);
  fillViolet.position.set(-4.2, 2.0, 3.5);
  scene.add(fillViolet);

  return {
    envTexture: envRenderTarget.texture,
    lights: { hemiLight, keyLight, rimLight, fillCyan, fillViolet },
  };
}

export function applyStudioLightingMood(
  lights: StudioLights,
  renderer: THREE.WebGLRenderer,
  isDark: boolean,
  delta: number,
  instant = false
): void {
  const targetHemi = isDark ? 0.34 : 0.95;
  const targetKey = isDark ? 0.72 : 1.45;
  const targetRim = isDark ? 2.35 : 1.05;
  const targetCyan = isDark ? 4.3 : 1.8;
  const targetViolet = isDark ? 4.5 : 1.5;
  const targetExposure = isDark ? 0.96 : 1.08;

  if (instant) {
    lights.hemiLight.intensity = targetHemi;
    lights.keyLight.intensity = targetKey;
    lights.rimLight.intensity = targetRim;
    lights.fillCyan.intensity = targetCyan;
    lights.fillViolet.intensity = targetViolet;
    renderer.toneMappingExposure = targetExposure;
    return;
  }

  lights.hemiLight.intensity = THREE.MathUtils.damp(lights.hemiLight.intensity, targetHemi, 5, delta);
  lights.keyLight.intensity = THREE.MathUtils.damp(lights.keyLight.intensity, targetKey, 5, delta);
  lights.rimLight.intensity = THREE.MathUtils.damp(lights.rimLight.intensity, targetRim, 5, delta);
  lights.fillCyan.intensity = THREE.MathUtils.damp(lights.fillCyan.intensity, targetCyan, 5, delta);
  lights.fillViolet.intensity = THREE.MathUtils.damp(lights.fillViolet.intensity, targetViolet, 5, delta);
  renderer.toneMappingExposure = THREE.MathUtils.damp(
    renderer.toneMappingExposure,
    targetExposure,
    5,
    delta
  );
}

export function createRoundedRectShape(width: number, height: number, radius: number): THREE.Shape {
  const shape = new THREE.Shape();
  const x = -width / 2;
  const y = -height / 2;
  const r = Math.min(radius, width / 2, height / 2);

  shape.moveTo(x + r, y);
  shape.lineTo(x + width - r, y);
  shape.quadraticCurveTo(x + width, y, x + width, y + r);
  shape.lineTo(x + width, y + height - r);
  shape.quadraticCurveTo(x + width, y + height, x + width - r, y + height);
  shape.lineTo(x + r, y + height);
  shape.quadraticCurveTo(x, y + height, x, y + height - r);
  shape.lineTo(x, y + r);
  shape.quadraticCurveTo(x, y, x + r, y);

  return shape;
}

export function createRoundedPanelGeometry(
  width: number,
  height: number,
  depth: number,
  radius: number,
  bevelSize = 0.015
): THREE.ExtrudeGeometry {
  const shape = createRoundedRectShape(width, height, radius);
  const geo = new THREE.ExtrudeGeometry(shape, {
    depth,
    bevelEnabled: bevelSize > 0,
    bevelThickness: bevelSize,
    bevelSize,
    bevelSegments: 3,
    curveSegments: 10,
  });
  geo.center();
  return geo;
}

export function createProceduralCanvasTexture(
  width: number,
  height: number,
  drawFn: (ctx: CanvasRenderingContext2D, w: number, h: number) => void,
  maxAnisotropy = 4
): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    drawFn(ctx, width, height);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = Math.min(8, Math.max(1, maxAnisotropy));
  tex.needsUpdate = true;
  return tex;
}

export function afterDrawSync(
  renderer: THREE.WebGLRenderer,
  callback: () => void,
  setTimer: (id: number) => void,
  isDisposed: () => boolean
): void {
  const gl = renderer.getContext() as WebGL2RenderingContext;
  if (!gl || typeof gl.fenceSync !== 'function') {
    const id = window.setTimeout(() => {
      if (!isDisposed()) callback();
    }, 80);
    setTimer(id);
    return;
  }

  const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
  gl.flush();

  const poll = () => {
    if (isDisposed()) {
      if (sync) gl.deleteSync(sync);
      return;
    }
    const status = sync ? gl.getSyncParameter(sync, gl.SYNC_STATUS) : gl.SIGNALED;
    if (status === gl.UNSIGNALED) {
      const id = window.setTimeout(poll, 5);
      setTimer(id);
    } else {
      if (sync) gl.deleteSync(sync);
      const id = window.setTimeout(() => {
        if (!isDisposed()) callback();
      }, 80);
      setTimer(id);
    }
  };

  const id = window.setTimeout(poll, 5);
  setTimer(id);
}

export function disposeThreeResources(
  scene: THREE.Scene,
  renderer: THREE.WebGLRenderer,
  envTexture?: THREE.Texture
): void {
  scene.traverse((obj) => {
    if (obj instanceof THREE.Mesh || obj instanceof THREE.InstancedMesh || obj instanceof THREE.Line) {
      obj.geometry?.dispose();
      const mats = Array.isArray(obj.material) ? obj.material : [obj.material];
      mats.forEach((mat) => {
        if (!mat) return;
        const record = mat as unknown as Record<string, unknown>;
        for (const key of [
          'map',
          'normalMap',
          'roughnessMap',
          'metalnessMap',
          'emissiveMap',
          'alphaMap',
          'envMap',
        ]) {
          const tex = record[key];
          if (tex && tex instanceof THREE.Texture) {
            tex.dispose();
          }
        }
        mat.dispose();
      });
    }
  });

  if (envTexture) {
    envTexture.dispose();
  }
  renderer.dispose();
  if (renderer.domElement.parentNode) {
    renderer.domElement.parentNode.removeChild(renderer.domElement);
  }
}
