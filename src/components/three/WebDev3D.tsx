import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import {
  afterDrawSync,
  applyStudioLightingMood,
  createProceduralCanvasTexture,
  createRoundedPanelGeometry,
  createStudioRenderer,
  detectWebGLCapabilities,
  disposeThreeResources,
  isCompactViewport,
  prefersReducedMotion,
  setupStudioEnvironmentAndLights,
} from './threeUtils';
import { useTheme } from '../../context/ThemeContext';
import {
  drawCodeEditorScreen,
  drawWebsitePreviewScreen,
} from './proceduralTextures';
import {
  buildCodeBrackets3D,
  buildContactShadowPlane,
  buildGlowParticles,
  buildLaptopPreview,
  buildReactAtom,
  buildTechBadge3D,
} from './threeModels';

const _dummy = new THREE.Object3D();

export const WebDev3D: React.FC = () => {
  const { isDark } = useTheme();
  const isDarkRef = useRef(isDark);
  const applyMoodNowRef = useRef<((dark: boolean) => void) | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [fallbackActive, setFallbackActive] = useState(false);
  const [hoveredPart, setHoveredPart] = useState('Frontend & Web Engineering Stack');

  useEffect(() => {
    isDarkRef.current = isDark;
    applyMoodNowRef.current?.(isDark);
  }, [isDark]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const { webglSupported, isSoftwareGl } = detectWebGLCapabilities();
    if (!webglSupported) {
      setFallbackActive(true);
      return;
    }

    const reducedMotion = prefersReducedMotion();
    const compact = isCompactViewport();

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = createStudioRenderer(container, isSoftwareGl);
    } catch {
      setFallbackActive(true);
      return;
    }

    const scene = new THREE.Scene();
    const { envTexture, lights } = setupStudioEnvironmentAndLights(scene, renderer, isSoftwareGl);

    const width = Math.max(container.clientWidth, 1);
    const height = Math.max(container.clientHeight, 1);
    const camera = new THREE.PerspectiveCamera(38, width / height, 0.1, 40);
    camera.position.set(0, 0.25, compact ? 6.6 : 5.5);

    const maxAniso = renderer.capabilities.getMaxAnisotropy();
    const laptopTex = createProceduralCanvasTexture(800, 500, drawWebsitePreviewScreen, maxAniso);
    const codeTex = createProceduralCanvasTexture(760, 480, drawCodeEditorScreen, maxAniso);

    const masterGroup = new THREE.Group();
    scene.add(masterGroup);

    const items: Array<{
      obj: THREE.Object3D;
      basePos: THREE.Vector3;
      baseRot: THREE.Euler;
      speed: number;
      phase: number;
      amp: number;
      spinY?: number;
      label: string;
    }> = [];

    const addItem = (
      obj: THREE.Object3D,
      pos: [number, number, number],
      rot: [number, number, number],
      label: string,
      opts: { speed?: number; phase?: number; amp?: number; spinY?: number } = {}
    ) => {
      obj.position.set(...pos);
      obj.rotation.set(...rot);
      masterGroup.add(obj);
      items.push({
        obj,
        basePos: new THREE.Vector3(...pos),
        baseRot: new THREE.Euler(...rot),
        speed: opts.speed ?? 1.2,
        phase: opts.phase ?? 0,
        amp: opts.amp ?? 0.06,
        spinY: opts.spinY,
        label,
      });
    };

    // 1. Central 3D Laptop with Website Preview
    const laptop = buildLaptopPreview(laptopTex, isSoftwareGl);
    laptop.scale.setScalar(0.95);
    addItem(laptop, [-0.15, -0.08, -0.05], [0.1, 0.18, 0], 'Live Website Preview', {
      speed: 0.9,
      amp: 0.035,
      phase: 0.2,
    });

    // 2. Floating Dark Code Editor Window
    const editorGroup = new THREE.Group();
    const editorFrame = new THREE.Mesh(
      createRoundedPanelGeometry(1.75, 1.12, 0.04, 0.08, 0.012),
      new THREE.MeshStandardMaterial({ color: 0x0f172a, metalness: 0.45, roughness: 0.3 })
    );
    const editorFace = new THREE.Mesh(
      new THREE.PlaneGeometry(1.66, 1.04),
      new THREE.MeshStandardMaterial({
        map: codeTex,
        emissive: 0xffffff,
        emissiveMap: codeTex,
        emissiveIntensity: 0.3,
        roughness: 0.2,
      })
    );
    editorFace.position.z = 0.034;
    editorGroup.add(editorFrame, editorFace);
    addItem(editorGroup, [1.05, 0.62, 0.45], [-0.04, -0.28, 0.03], 'Floating Code Editor Window', {
      speed: 1.3,
      amp: 0.07,
      phase: 1.0,
    });

    // 3. 3D Coding Symbols < />
    const brackets = buildCodeBrackets3D();
    brackets.scale.setScalar(0.85);
    addItem(brackets, [-1.42, 0.88, 0.35], [0.1, 0.25, -0.06], '3D Coding Symbols < />', {
      speed: 1.4,
      amp: 0.075,
      phase: 2.1,
    });

    // 4. React 3D Orbital Atom
    const reactAtom = buildReactAtom();
    reactAtom.scale.setScalar(0.74);
    addItem(reactAtom, [-1.48, -0.25, 0.62], [0.15, 0.22, 0], 'React Component Library', {
      speed: 1.45,
      amp: 0.075,
      phase: 0.7,
      spinY: 0.5,
    });

    // 5. HTML, CSS, JS, Python Floating 3D Badges
    const html = buildTechBadge3D('HTML', maxAniso);
    html.scale.setScalar(0.68);
    addItem(html, [-0.62, 1.15, 0.15], [0.08, 0.14, 0.05], 'HTML5 Markup', {
      speed: 1.15,
      phase: 1.6,
    });

    const css = buildTechBadge3D('CSS', maxAniso);
    css.scale.setScalar(0.68);
    addItem(css, [0.08, 1.24, 0.02], [0.08, -0.1, -0.05], 'CSS3 & Tailwind', {
      speed: 1.25,
      phase: 2.8,
    });

    const js = buildTechBadge3D('JS', maxAniso);
    js.scale.setScalar(0.7);
    addItem(js, [1.56, -0.45, 0.65], [-0.08, -0.28, 0.06], 'JavaScript ES6+', {
      speed: 1.3,
      phase: 3.6,
    });

    const python = buildTechBadge3D('PYTHON', maxAniso);
    python.scale.setScalar(0.7);
    addItem(python, [0.95, -0.92, 0.72], [-0.12, -0.18, -0.04], 'Python Programming', {
      speed: 1.2,
      phase: 4.3,
    });

    const particles = buildGlowParticles(compact ? 16 : 26);
    scene.add(particles.mesh);
    masterGroup.add(buildContactShadowPlane(4.4, 2.2, -1.2));

    if (!isSoftwareGl) renderer.compile(scene, camera);

    const targetPtr = new THREE.Vector2(0, 0);
    const smoothPtr = new THREE.Vector2(0, 0);
    const raycaster = new THREE.Raycaster();
    let hoveredObj: THREE.Object3D | null = null;
    let lastCast = 0;

    const onMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      targetPtr.set(
        ((e.clientX - rect.left) / rect.width) * 2 - 1,
        -(((e.clientY - rect.top) / rect.height) * 2 - 1)
      );
      const now = performance.now();
      if (now - lastCast > 70) {
        lastCast = now;
        raycaster.setFromCamera(targetPtr, camera);
        const hits = raycaster.intersectObjects(items.map((i) => i.obj), true);
        if (hits.length > 0) {
          let curr: THREE.Object3D | null = hits[0].object;
          let found = items.find((i) => i.obj === curr);
          while (curr && !found) {
            curr = curr.parent;
            found = items.find((i) => i.obj === curr);
          }
          if (found) {
            hoveredObj = found.obj;
            setHoveredPart(found.label);
            container.style.cursor = 'pointer';
            return;
          }
        }
        hoveredObj = null;
        setHoveredPart('Frontend & Web Engineering Stack');
        container.style.cursor = 'default';
      }
    };

    const onLeave = () => {
      targetPtr.set(0, 0);
      hoveredObj = null;
      setHoveredPart('Frontend & Web Engineering Stack');
      container.style.cursor = 'default';
    };

    container.addEventListener('pointermove', onMove);
    container.addEventListener('pointerleave', onLeave);

    const ro = new ResizeObserver(() => {
      const w = Math.max(container.clientWidth, 1);
      const h = Math.max(container.clientHeight, 1);
      camera.aspect = w / h;
      camera.position.z = w < 420 ? 6.5 : 5.5;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h, false);
    });
    ro.observe(container);

    let isVisible = true;
    const io = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true;
        if (isVisible && !isDisposed && !reducedMotion && frameId === 0 && timerId === 0) {
          clock.getDelta();
          scheduleNext();
        }
      },
      { threshold: 0.05 }
    );
    io.observe(container);

    const onLost = (e: Event) => {
      e.preventDefault();
      setFallbackActive(true);
    };
    const onRestored = () => setFallbackActive(false);
    renderer.domElement.addEventListener('webglcontextlost', onLost);
    renderer.domElement.addEventListener('webglcontextrestored', onRestored);

    const clock = new THREE.Clock();
    let frameId = 0;
    let timerId = 0;
    let isDisposed = false;

    const renderFrame = () => {
      const delta = Math.min(clock.getDelta(), 0.1);
      const elapsed = clock.getElapsedTime();

      applyStudioLightingMood(lights, renderer, isDarkRef.current, delta, reducedMotion);

      smoothPtr.x = THREE.MathUtils.damp(smoothPtr.x, targetPtr.x, 5, delta);
      smoothPtr.y = THREE.MathUtils.damp(smoothPtr.y, targetPtr.y, 5, delta);
      masterGroup.rotation.y = smoothPtr.x * 0.15;
      masterGroup.rotation.x = -smoothPtr.y * 0.09;

      if (!reducedMotion) {
        for (const item of items) {
          const lift = hoveredObj === item.obj ? 0.12 : 0;
          const targetY = item.basePos.y + Math.sin(elapsed * item.speed + item.phase) * item.amp + lift;
          item.obj.position.y = THREE.MathUtils.damp(item.obj.position.y, targetY, 6, delta);
          if (item.spinY) {
            item.obj.rotation.y = item.baseRot.y + elapsed * item.spinY;
          } else {
            item.obj.rotation.y = item.baseRot.y + Math.sin(elapsed * 0.7 + item.phase) * 0.05;
          }
        }
        for (let i = 0; i < particles.baseData.length; i++) {
          const p = particles.baseData[i];
          _dummy.position.set(
            p.pos.x + Math.sin(elapsed * 0.45 * p.speed + p.phase) * 0.12,
            p.pos.y + Math.cos(elapsed * 0.5 * p.speed + p.phase) * 0.14,
            p.pos.z
          );
          _dummy.scale.setScalar(p.scale * 0.85);
          _dummy.updateMatrix();
          particles.mesh.setMatrixAt(i, _dummy.matrix);
        }
        particles.mesh.instanceMatrix.needsUpdate = true;
      }

      renderer.render(scene, camera);
    };

    const scheduleNext = () => {
      if (isDisposed || !isVisible) {
        frameId = 0;
        timerId = 0;
        return;
      }
      if (isSoftwareGl) {
        afterDrawSync(
          renderer,
          () => {
            timerId = 0;
            if (!isDisposed && isVisible) {
              renderFrame();
              scheduleNext();
            }
          },
          (id) => {
            timerId = id;
          },
          () => isDisposed
        );
      } else {
        frameId = requestAnimationFrame(() => {
          frameId = 0;
          if (!isDisposed && isVisible) {
            renderFrame();
            scheduleNext();
          }
        });
      }
    };

    applyStudioLightingMood(lights, renderer, isDarkRef.current, 0, true);
    applyMoodNowRef.current = (dark: boolean) => {
      if (reducedMotion || !isVisible) {
        applyStudioLightingMood(lights, renderer, dark, 0, true);
        renderer.render(scene, camera);
      }
    };

    renderFrame();
    if (!reducedMotion) scheduleNext();

    return () => {
      isDisposed = true;
      applyMoodNowRef.current = null;
      if (frameId) cancelAnimationFrame(frameId);
      if (timerId) clearTimeout(timerId);
      io.disconnect();
      ro.disconnect();
      container.removeEventListener('pointermove', onMove);
      container.removeEventListener('pointerleave', onLeave);
      renderer.domElement.removeEventListener('webglcontextlost', onLost);
      renderer.domElement.removeEventListener('webglcontextrestored', onRestored);
      disposeThreeResources(scene, renderer, envTexture);
    };
  }, []);

  if (fallbackActive) {
    return (
      <div
        className={`w-full h-[280px] sm:h-[310px] rounded-xl border flex items-center justify-center p-6 text-center text-white transition-colors duration-300 ${
          isDark
            ? 'bg-gradient-to-br from-[#0c1226] via-[#0e121f] to-[#0a1e2a] border-[#252A3C]'
            : 'bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900 border-[#E5E5E5]'
        }`}
      >
        <div className="space-y-2">
          <div className="text-sm font-bold">Web Development Stack</div>
          <p className="text-xs text-slate-300 font-mono">HTML · CSS · JavaScript · Python · React</p>
        </div>
      </div>
    );
  }

  return (
    <div
      className={`relative w-full h-[280px] sm:h-[310px] rounded-xl overflow-hidden border transition-colors duration-500 ${
        isDark
          ? 'bg-gradient-to-br from-[#0c1226] via-[#0e121f] to-[#0a1e2a] border-[#252A3C]'
          : 'bg-gradient-to-br from-[#eef2ff] via-[#fafaf8] to-[#ecfeff] border-[#E5E5E5]'
      }`}
    >
      <div ref={containerRef} className="w-full h-full" aria-label="Web Development 3D Elements" />
      <div className="pointer-events-none absolute bottom-3 left-3 px-2.5 py-1 rounded-md bg-white/95 border border-[#E5E5E5] text-[11px] font-mono text-[#171717]">
        {hoveredPart}
      </div>
    </div>
  );
};
