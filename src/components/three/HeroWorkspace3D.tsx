import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { Moon, RotateCcw, Sun } from 'lucide-react';
import {
  afterDrawSync,
  applyStudioLightingMood,
  createProceduralCanvasTexture,
  createStudioRenderer,
  detectWebGLCapabilities,
  disposeThreeResources,
  isCompactViewport,
  prefersReducedMotion,
  setupStudioEnvironmentAndLights,
} from './threeUtils';
import { useTheme } from '../../context/ThemeContext';
import {
  drawDesktopUiInterface,
  drawMobileUiScreen,
  drawMobileWireframeScreen,
} from './proceduralTextures';
import {
  buildColorPalette3D,
  buildContactShadowPlane,
  buildCursor3D,
  buildDesktopMonitor,
  buildFigmaEmblem,
  buildGlowParticles,
  buildMobileDevice,
  buildPrototypeConnector,
  buildPrototypingWidgetGroup,
  buildReactAtom,
  buildTechBadge3D,
  buildTypographyCard3D,
} from './threeModels';

export interface PortfolioNavigateDetail {
  sectionId: string;
  skillName?: string;
  projectId?: string;
}

interface NavTarget {
  sectionId: string;
  skillName?: string;
  projectId?: string;
  actionHint: string;
}

interface FloatItem {
  obj: THREE.Object3D;
  basePos: THREE.Vector3;
  baseRot: THREE.Euler;
  ampY: number;
  speed: number;
  phase: number;
  spinY?: number;
  spinZ?: number;
  label: string;
  nav?: NavTarget;
}

const _dummy = new THREE.Object3D();
const _originTarget = new THREE.Vector3(0, 0, 0);
const _defaultCamPos = new THREE.Vector3(0, 0.25, 6.1);

function dispatchPortfolioNavigate(detail: PortfolioNavigateDetail) {
  window.dispatchEvent(new CustomEvent<PortfolioNavigateDetail>('portfolio:navigate', { detail }));
  const el = document.getElementById(detail.sectionId);
  if (el) {
    el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}

export const HeroWorkspace3D: React.FC = () => {
  const { isDark, setTheme } = useTheme();
  const containerRef = useRef<HTMLDivElement>(null);
  const [fallbackActive, setFallbackActive] = useState(false);
  const [hoveredInfo, setHoveredInfo] = useState<{ label: string; hint: string }>({
    label: 'Interactive 3D Workspace',
    hint: 'Drag to orbit · Click objects',
  });

  const isDarkRef = useRef<boolean>(isDark);
  const applyMoodNowRef = useRef<((dark: boolean) => void) | null>(null);
  const resetViewRef = useRef<(() => void) | null>(null);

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
    const defaultZ = compact ? 7.4 : 6.1;
    _defaultCamPos.set(0, 0.25, defaultZ);

    const camera = new THREE.PerspectiveCamera(38, width / height, 0.1, 45);
    camera.position.copy(_defaultCamPos);

    // Drag-to-orbit controls
    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = !isSoftwareGl;
    controls.dampingFactor = 0.06;
    controls.enablePan = false;
    controls.enableZoom = true;
    controls.minDistance = 4.2;
    controls.maxDistance = 8.8;
    controls.minPolarAngle = Math.PI * 0.28;
    controls.maxPolarAngle = Math.PI * 0.68;
    controls.rotateSpeed = 0.72;
    controls.zoomSpeed = 0.65;
    controls.target.copy(_originTarget);
    controls.update();

    let isResettingCamera = false;
    const cancelReset = () => {
      isResettingCamera = false;
    };
    controls.addEventListener('start', cancelReset);

    resetViewRef.current = () => {
      isResettingCamera = true;
    };

    const maxAniso = renderer.capabilities.getMaxAnisotropy();

    // Procedural Screen Textures
    const desktopTex = createProceduralCanvasTexture(960, 560, drawDesktopUiInterface, maxAniso);
    const mobileUiTex = createProceduralCanvasTexture(360, 720, drawMobileUiScreen, maxAniso);
    const mobileWireTex = createProceduralCanvasTexture(360, 720, drawMobileWireframeScreen, maxAniso);

    // Master assembly for entrance animation
    const masterGroup = new THREE.Group();
    masterGroup.scale.setScalar(reducedMotion ? 1 : 0.88);
    masterGroup.position.y = reducedMotion ? 0 : -0.25;
    scene.add(masterGroup);

    const floatItems: FloatItem[] = [];
    const interactiveRoots: Array<{ obj: THREE.Object3D; label: string; nav?: NavTarget }> = [];

    const registerItem = (
      obj: THREE.Object3D,
      pos: [number, number, number],
      rot: [number, number, number],
      label: string,
      opts: {
        ampY?: number;
        speed?: number;
        phase?: number;
        spinY?: number;
        spinZ?: number;
        nav?: NavTarget;
      } = {}
    ) => {
      obj.position.set(...pos);
      obj.rotation.set(...rot);
      masterGroup.add(obj);
      interactiveRoots.push({ obj, label, nav: opts.nav });
      floatItems.push({
        obj,
        basePos: new THREE.Vector3(...pos),
        baseRot: new THREE.Euler(...rot),
        ampY: opts.ampY ?? 0.06,
        speed: opts.speed ?? 1.2,
        phase: opts.phase ?? 0,
        spinY: opts.spinY,
        spinZ: opts.spinZ,
        label,
        nav: opts.nav,
      });
    };

    // 1. Central Floating 3D Desktop Monitor -> Projects section
    const monitor = buildDesktopMonitor(desktopTex, isSoftwareGl);
    monitor.scale.setScalar(0.95);
    registerItem(monitor, [0, 0.05, 0], [0.04, -0.1, 0], 'UI/UX Design Workspace', {
      ampY: 0.035,
      speed: 0.9,
      phase: 0.2,
      nav: { sectionId: 'projects', actionHint: 'Click → View Projects' },
    });

    // 2. Left Floating Mobile Wireframe Screen -> Finance App Case Study
    const phoneLeft = buildMobileDevice(mobileWireTex, 0x7c3aed, isSoftwareGl, 'Mobile Wireframe');
    phoneLeft.scale.setScalar(0.84);
    registerItem(phoneLeft, [-1.85, -0.05, 0.58], [0.08, 0.38, -0.06], 'Mobile App Wireframe', {
      ampY: 0.075,
      speed: 1.35,
      phase: 1.1,
      nav: { sectionId: 'projects', projectId: 'finance-app', actionHint: 'Click → Finance App' },
    });

    // 3. Right Floating Mobile High-Fi UI Screen -> NYX Case Study
    const phoneRight = buildMobileDevice(mobileUiTex, 0x38bdf8, isSoftwareGl, 'Mobile UI Screen');
    phoneRight.scale.setScalar(0.84);
    registerItem(phoneRight, [1.82, 0.12, 0.52], [-0.04, -0.36, 0.05], 'Modern Mobile UI', {
      ampY: 0.075,
      speed: 1.25,
      phase: 2.4,
      nav: { sectionId: 'projects', projectId: 'nyx', actionHint: 'Click → NYX Case Study' },
    });

    // 4. Prototype Flow Bezier Connectors linking monitor <-> phones
    const connLeft = buildPrototypeConnector(
      [
        new THREE.Vector3(-1.1, 0.1, 0.12),
        new THREE.Vector3(-1.45, 0.32, 0.45),
        new THREE.Vector3(-1.75, 0.15, 0.55),
      ],
      0x7c3aed
    );
    masterGroup.add(connLeft);

    const connRight = buildPrototypeConnector(
      [
        new THREE.Vector3(1.12, 0.22, 0.12),
        new THREE.Vector3(1.48, 0.44, 0.38),
        new THREE.Vector3(1.74, 0.28, 0.48),
      ],
      0x06b6d4
    );
    masterGroup.add(connRight);

    // 5. 3D Figma Emblem -> Figma skill
    const figma = buildFigmaEmblem();
    figma.scale.setScalar(0.75);
    registerItem(figma, [-1.52, 1.12, 0.32], [0.12, 0.28, -0.08], 'Figma Design System', {
      ampY: 0.08,
      speed: 1.4,
      phase: 0.6,
      spinY: 0.22,
      nav: { sectionId: 'skills', skillName: 'Figma', actionHint: 'Click → Figma Skill' },
    });

    // 6. 3D React Orbital Atom -> Raitu Vedika live React project
    const reactAtom = buildReactAtom();
    reactAtom.scale.setScalar(0.78);
    registerItem(reactAtom, [1.56, 1.1, 0.35], [0.15, -0.22, 0.1], 'React Web App', {
      ampY: 0.075,
      speed: 1.5,
      phase: 1.9,
      spinY: 0.45,
      spinZ: 0.18,
      nav: { sectionId: 'projects', projectId: 'raitu-vedika', actionHint: 'Click → Raitu Vedika' },
    });

    // 7. Floating HTML, CSS, JS Tech Badges -> jump directly to each skill
    const htmlBadge = buildTechBadge3D('HTML', maxAniso);
    htmlBadge.scale.setScalar(0.74);
    registerItem(htmlBadge, [-1.1, 1.38, -0.25], [0.1, 0.2, 0.08], 'HTML5 Semantic Markup', {
      ampY: 0.07,
      speed: 1.15,
      phase: 2.9,
      nav: { sectionId: 'skills', skillName: 'HTML', actionHint: 'Click → HTML Skill' },
    });

    const cssBadge = buildTechBadge3D('CSS', maxAniso);
    cssBadge.scale.setScalar(0.72);
    registerItem(cssBadge, [0.98, 1.42, -0.28], [0.1, -0.2, -0.08], 'CSS3 & Responsive Grid', {
      ampY: 0.07,
      speed: 1.25,
      phase: 0.4,
      nav: { sectionId: 'skills', skillName: 'CSS', actionHint: 'Click → CSS Skill' },
    });

    const jsBadge = buildTechBadge3D('JS', maxAniso);
    jsBadge.scale.setScalar(0.74);
    registerItem(jsBadge, [1.96, -0.82, 0.48], [-0.08, -0.3, 0.08], 'JavaScript ES6+', {
      ampY: 0.08,
      speed: 1.3,
      phase: 3.5,
      nav: { sectionId: 'skills', skillName: 'JavaScript', actionHint: 'Click → JS Skill' },
    });

    // 8. 3D Cursor -> Design Process section
    const cursor = buildCursor3D();
    cursor.scale.setScalar(0.68);
    registerItem(cursor, [0.68, -0.45, 0.78], [0.1, -0.15, 0.12], 'Interactive 3D Cursor', {
      ampY: 0.055,
      speed: 1.8,
      phase: 1.4,
      nav: { sectionId: 'process', actionHint: 'Click → Design Process' },
    });

    // 9. Color Palette Dock -> UI/UX Design skill
    const palette = buildColorPalette3D();
    palette.scale.setScalar(0.84);
    registerItem(palette, [-1.52, -1.0, 0.65], [-0.15, 0.28, 0.06], 'Color Palette Tokens', {
      ampY: 0.065,
      speed: 1.1,
      phase: 2.1,
      nav: { sectionId: 'skills', skillName: 'UI/UX Design', actionHint: 'Click → UI/UX Skill' },
    });

    // 10. Typography 'Aa' Specimen Card -> Creative Design skill
    const typoCard = buildTypographyCard3D(maxAniso);
    typoCard.scale.setScalar(0.72);
    registerItem(typoCard, [-0.35, 1.26, -0.22], [0.08, 0.12, -0.05], 'Typography System', {
      ampY: 0.06,
      speed: 1.05,
      phase: 4.1,
      nav: { sectionId: 'skills', skillName: 'Creative Design', actionHint: 'Click → Creative Design' },
    });

    // 11. Prototyping Toggle & Slider -> Prototyping skill
    const widgets = buildPrototypingWidgetGroup();
    widgets.scale.setScalar(0.78);
    registerItem(widgets, [0.96, -1.04, 0.62], [-0.16, -0.2, -0.05], 'UI Prototyping Components', {
      ampY: 0.065,
      speed: 1.45,
      phase: 3.1,
      nav: { sectionId: 'skills', skillName: 'Prototyping', actionHint: 'Click → Prototyping Skill' },
    });

    // 12. Subtle Glowing Particles + Grounded Contact Shadow
    const particleCount = compact ? 24 : 40;
    const particles = buildGlowParticles(particleCount);
    scene.add(particles.mesh);

    const shadowPlane = buildContactShadowPlane(5.2, 2.8, -1.42);
    masterGroup.add(shadowPlane);

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    // Raycasting for hover + click-vs-orbit discrimination
    const pointerNdc = new THREE.Vector2(0, 0);
    const raycaster = new THREE.Raycaster();
    let hoveredRoot: THREE.Object3D | null = null;
    let lastRaycastTime = 0;
    let pointerDownPos: { x: number; y: number } | null = null;

    const findInteractiveRoot = (clientX: number, clientY: number) => {
      const rect = container.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return null;
      pointerNdc.set(
        ((clientX - rect.left) / rect.width) * 2 - 1,
        -(((clientY - rect.top) / rect.height) * 2 - 1)
      );
      raycaster.setFromCamera(pointerNdc, camera);
      const hits = raycaster.intersectObjects(
        interactiveRoots.map((r) => r.obj),
        true
      );
      if (hits.length === 0) return null;
      let curr: THREE.Object3D | null = hits[0].object;
      let matched: { obj: THREE.Object3D; label: string; nav?: NavTarget } | undefined;
      while (curr && !matched) {
        matched = interactiveRoots.find((r) => r.obj === curr);
        curr = curr.parent;
      }
      return matched ?? null;
    };

    const onPointerDown = (e: PointerEvent) => {
      pointerDownPos = { x: e.clientX, y: e.clientY };
    };

    const onPointerUp = (e: PointerEvent) => {
      if (!pointerDownPos) return;
      const dist = Math.hypot(e.clientX - pointerDownPos.x, e.clientY - pointerDownPos.y);
      pointerDownPos = null;
      // Only treat as a click if the user did not drag to orbit
      if (dist < 6) {
        const matched = findInteractiveRoot(e.clientX, e.clientY);
        if (matched?.nav) {
          dispatchPortfolioNavigate({
            sectionId: matched.nav.sectionId,
            skillName: matched.nav.skillName,
            projectId: matched.nav.projectId,
          });
        }
      }
    };

    const onPointerMove = (e: PointerEvent) => {
      if (pointerDownPos) {
        container.style.cursor = 'grabbing';
        return;
      }
      const now = performance.now();
      if (now - lastRaycastTime > 65) {
        lastRaycastTime = now;
        const matched = findInteractiveRoot(e.clientX, e.clientY);
        if (matched) {
          hoveredRoot = matched.obj;
          setHoveredInfo({
            label: matched.label,
            hint: matched.nav?.actionHint ?? 'Drag to orbit',
          });
          container.style.cursor = matched.nav ? 'pointer' : 'grab';
          return;
        }
        hoveredRoot = null;
        setHoveredInfo({
          label: 'Interactive 3D Workspace',
          hint: 'Drag to orbit · Click objects',
        });
        container.style.cursor = 'grab';
      }
    };

    const onPointerLeave = () => {
      pointerDownPos = null;
      hoveredRoot = null;
      setHoveredInfo({
        label: 'Interactive 3D Workspace',
        hint: 'Drag to orbit · Click objects',
      });
      container.style.cursor = 'grab';
    };

    container.style.cursor = 'grab';
    container.addEventListener('pointerdown', onPointerDown);
    container.addEventListener('pointerup', onPointerUp);
    container.addEventListener('pointermove', onPointerMove);
    container.addEventListener('pointerleave', onPointerLeave);

    // ResizeObserver for crisp responsive scaling
    const handleResize = () => {
      const w = Math.max(container.clientWidth, 1);
      const h = Math.max(container.clientHeight, 1);
      camera.aspect = w / h;
      _defaultCamPos.set(0, 0.25, w < 460 ? 7.4 : 6.1);
      camera.updateProjectionMatrix();
      renderer.setSize(w, h, false);
    };

    const resizeObserver = new ResizeObserver(handleResize);
    resizeObserver.observe(container);

    // IntersectionObserver so off-screen canvases pause GPU loop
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

    // Context loss safety
    const onContextLost = (e: Event) => {
      e.preventDefault();
      setFallbackActive(true);
    };
    const onContextRestored = () => {
      setFallbackActive(false);
    };
    renderer.domElement.addEventListener('webglcontextlost', onContextLost);
    renderer.domElement.addEventListener('webglcontextrestored', onContextRestored);

    const clock = new THREE.Clock();
    let frameId = 0;
    let timerId = 0;
    let isDisposed = false;
    let currentScale = reducedMotion ? 1 : 0.88;
    let currentY = reducedMotion ? 0 : -0.25;

    const renderFrame = () => {
      const delta = Math.min(clock.getDelta(), 0.1);
      const elapsed = clock.getElapsedTime();

      // Smoothly damp lighting mood between Light and Dark studio modes
      applyStudioLightingMood(lights, renderer, isDarkRef.current, delta, reducedMotion);

      // Smooth entrance animation
      currentScale = THREE.MathUtils.damp(currentScale, 1, 4.5, delta);
      currentY = THREE.MathUtils.damp(currentY, 0, 4.5, delta);
      masterGroup.scale.setScalar(currentScale);
      masterGroup.position.y = currentY;

      // Smooth camera reset transition
      if (isResettingCamera) {
        camera.position.x = THREE.MathUtils.damp(camera.position.x, _defaultCamPos.x, 6, delta);
        camera.position.y = THREE.MathUtils.damp(camera.position.y, _defaultCamPos.y, 6, delta);
        camera.position.z = THREE.MathUtils.damp(camera.position.z, _defaultCamPos.z, 6, delta);
        controls.target.x = THREE.MathUtils.damp(controls.target.x, _originTarget.x, 6, delta);
        controls.target.y = THREE.MathUtils.damp(controls.target.y, _originTarget.y, 6, delta);
        controls.target.z = THREE.MathUtils.damp(controls.target.z, _originTarget.z, 6, delta);
        if (
          camera.position.distanceTo(_defaultCamPos) < 0.02 &&
          controls.target.distanceTo(_originTarget) < 0.02
        ) {
          camera.position.copy(_defaultCamPos);
          controls.target.copy(_originTarget);
          isResettingCamera = false;
        }
      }

      controls.update();

      if (!reducedMotion) {
        for (let i = 0; i < floatItems.length; i++) {
          const item = floatItems[i];
          const isHovered = hoveredRoot === item.obj;
          const hoverLift = isHovered ? 0.14 : 0;
          const targetY =
            item.basePos.y + Math.sin(elapsed * item.speed + item.phase) * item.ampY + hoverLift;
          item.obj.position.y = THREE.MathUtils.damp(item.obj.position.y, targetY, 6, delta);

          if (item.spinY) {
            item.obj.rotation.y = item.baseRot.y + elapsed * item.spinY;
          } else {
            item.obj.rotation.y = item.baseRot.y + Math.sin(elapsed * 0.7 + item.phase) * 0.05;
          }
          if (item.spinZ) {
            item.obj.rotation.z = item.baseRot.z + Math.sin(elapsed * 0.9 + item.phase) * item.spinZ;
          }
        }

        // Drift subtle particles
        for (let i = 0; i < particles.baseData.length; i++) {
          const p = particles.baseData[i];
          _dummy.position.set(
            p.pos.x + Math.sin(elapsed * 0.4 * p.speed + p.phase) * 0.14,
            p.pos.y + Math.cos(elapsed * 0.55 * p.speed + p.phase) * 0.18,
            p.pos.z
          );
          _dummy.scale.setScalar(p.scale * (0.85 + Math.sin(elapsed * 1.5 + p.phase) * 0.25));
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
    if (!reducedMotion) {
      scheduleNext();
    }

    return () => {
      isDisposed = true;
      resetViewRef.current = null;
      applyMoodNowRef.current = null;
      if (frameId) cancelAnimationFrame(frameId);
      if (timerId) clearTimeout(timerId);
      controls.removeEventListener('start', cancelReset);
      controls.dispose();
      io.disconnect();
      resizeObserver.disconnect();
      container.removeEventListener('pointerdown', onPointerDown);
      container.removeEventListener('pointerup', onPointerUp);
      container.removeEventListener('pointermove', onPointerMove);
      container.removeEventListener('pointerleave', onPointerLeave);
      renderer.domElement.removeEventListener('webglcontextlost', onContextLost);
      renderer.domElement.removeEventListener('webglcontextrestored', onContextRestored);
      disposeThreeResources(scene, renderer, envTexture);
    };
  }, []);

  if (fallbackActive) {
    return (
      <div
        className={`relative w-full h-[360px] sm:h-[420px] rounded-xl overflow-hidden border flex flex-col items-center justify-center p-6 text-center transition-colors duration-300 ${
          isDark
            ? 'bg-gradient-to-br from-[#090d1a] via-[#111827] to-[#1e1b4b] border-slate-700'
            : 'bg-gradient-to-br from-[#f5f3ff] via-[#fafaf8] to-[#ecfeff] border-[#E5E5E5]'
        }`}
      >
        <div
          className={`w-full max-w-sm rounded-xl border shadow-md p-4 space-y-3 ${
            isDark ? 'bg-slate-900 border-slate-700' : 'bg-white border-[#E5E5E5]'
          }`}
        >
          <div className="h-28 rounded-lg bg-gradient-to-r from-[#7C3AED] to-[#3B82F6] flex items-center justify-center text-white font-bold text-sm">
            UI/UX & Frontend Studio
          </div>
          <div className="grid grid-cols-3 gap-2 text-[11px] font-mono">
            <button
              type="button"
              onClick={() => dispatchPortfolioNavigate({ sectionId: 'skills', skillName: 'Figma' })}
              className="py-1.5 rounded bg-[#FAFAF8] border border-[#E5E5E5] text-[#171717] hover:border-[#7C3AED]"
            >
              Figma
            </button>
            <button
              type="button"
              onClick={() =>
                dispatchPortfolioNavigate({ sectionId: 'projects', projectId: 'raitu-vedika' })
              }
              className="py-1.5 rounded bg-[#FAFAF8] border border-[#E5E5E5] text-[#7C3AED] hover:border-[#7C3AED]"
            >
              React
            </button>
            <button
              type="button"
              onClick={() => dispatchPortfolioNavigate({ sectionId: 'skills', skillName: 'HTML' })}
              className="py-1.5 rounded bg-[#FAFAF8] border border-[#E5E5E5] text-[#171717] hover:border-[#7C3AED]"
            >
              HTML/CSS/JS
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      className={`relative w-full h-[360px] sm:h-[420px] lg:h-[440px] rounded-xl overflow-hidden border transition-colors duration-500 ${
        isDark
          ? 'bg-gradient-to-b from-[#090d1a] via-[#111827] to-[#1e1b4b] border-slate-700'
          : 'bg-gradient-to-b from-[#f8f7ff] via-[#fafaf8] to-[#f1f5f9] border-[#E5E5E5]'
      }`}
    >
      {/* Dedicated isolated WebGL mount node */}
      <div
        ref={containerRef}
        className="w-full h-full touch-none"
        aria-label="Interactive 3D Creative Designer Workspace — drag to orbit or click objects to explore skills and projects"
      />

      {/* Top-Left Studio Light / Dark Toggle */}
      <div
        className={`absolute top-3 left-3 flex items-center gap-0.5 p-0.5 rounded-lg border shadow-xs transition-colors ${
          isDark
            ? 'bg-slate-900/95 border-slate-700 text-slate-300'
            : 'bg-white/95 border-[#E5E5E5] text-[#666666]'
        }`}
        role="group"
        aria-label="3D Studio Lighting Mode"
      >
        <button
          type="button"
          onClick={() => setTheme('light')}
          aria-pressed={!isDark}
          className={`inline-flex items-center gap-1 px-2 py-1 rounded-md text-[10px] font-mono font-semibold transition-colors whitespace-nowrap ${
            !isDark
              ? 'bg-[#7C3AED] text-white'
              : 'hover:text-white'
          }`}
        >
          <Sun className="w-3 h-3" />
          <span>Light</span>
        </button>
        <button
          type="button"
          onClick={() => setTheme('dark')}
          aria-pressed={isDark}
          className={`inline-flex items-center gap-1 px-2 py-1 rounded-md text-[10px] font-mono font-semibold transition-colors whitespace-nowrap ${
            isDark
              ? 'bg-[#7C3AED] text-white'
              : 'hover:text-[#171717]'
          }`}
        >
          <Moon className="w-3 h-3" />
          <span>Dark</span>
        </button>
      </div>

      {/* Top-Right Reset View Control */}
      <button
        type="button"
        onClick={() => resetViewRef.current?.()}
        aria-label="Reset 3D camera view"
        className={`absolute top-3 right-3 inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border text-[10px] font-mono font-semibold shadow-xs transition-colors whitespace-nowrap ${
          isDark
            ? 'bg-slate-900/95 border-slate-700 text-slate-200 hover:bg-slate-800'
            : 'bg-white/95 border-[#E5E5E5] text-[#171717] hover:border-[#7C3AED] hover:text-[#7C3AED]'
        }`}
      >
        <RotateCcw className="w-3 h-3" />
        <span>Reset View</span>
      </button>

      {/* Bottom Interactive Inspector Label */}
      <div
        className={`pointer-events-none absolute bottom-3 left-3 right-3 flex items-center justify-between gap-2`}
      >
        <div
          className={`px-3 py-1.5 rounded-lg border shadow-xs text-[11px] font-mono flex items-center gap-2 transition-colors max-w-full truncate ${
            isDark
              ? 'bg-slate-900/95 border-slate-700 text-slate-100'
              : 'bg-white/95 border-[#E5E5E5] text-[#171717]'
          }`}
        >
          <span className="w-2 h-2 rounded-full bg-[#7C3AED] shrink-0" />
          <span className="truncate font-semibold">{hoveredInfo.label}</span>
          <span className={isDark ? 'text-slate-600' : 'text-slate-300'}>·</span>
          <span className={`truncate ${isDark ? 'text-purple-300' : 'text-[#7C3AED]'}`}>
            {hoveredInfo.hint}
          </span>
        </div>
      </div>
    </div>
  );
};
