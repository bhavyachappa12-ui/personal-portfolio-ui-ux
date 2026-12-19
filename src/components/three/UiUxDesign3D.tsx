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
  drawDesktopUiInterface,
  drawMobileWireframeScreen,
} from './proceduralTextures';
import {
  buildColorPalette3D,
  buildContactShadowPlane,
  buildCursor3D,
  buildFigmaEmblem,
  buildGlowParticles,
  buildMobileDevice,
  buildPrototypeConnector,
  buildPrototypingWidgetGroup,
  buildTypographyCard3D,
} from './threeModels';

const _dummy = new THREE.Object3D();

export const UiUxDesign3D: React.FC = () => {
  const { isDark } = useTheme();
  const isDarkRef = useRef(isDark);
  const applyMoodNowRef = useRef<((dark: boolean) => void) | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [fallbackActive, setFallbackActive] = useState(false);
  const [hoveredPart, setHoveredPart] = useState('UI/UX Prototyping & Design Systems');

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
    camera.position.set(0, 0.2, compact ? 6.5 : 5.4);

    const maxAniso = renderer.capabilities.getMaxAnisotropy();
    const mockupTex = createProceduralCanvasTexture(800, 520, drawDesktopUiInterface, maxAniso);
    const wireframeTex = createProceduralCanvasTexture(360, 720, drawMobileWireframeScreen, maxAniso);

    const masterGroup = new THREE.Group();
    scene.add(masterGroup);

    const items: Array<{
      obj: THREE.Object3D;
      basePos: THREE.Vector3;
      baseRot: THREE.Euler;
      speed: number;
      phase: number;
      amp: number;
      label: string;
    }> = [];

    const addItem = (
      obj: THREE.Object3D,
      pos: [number, number, number],
      rot: [number, number, number],
      label: string,
      speed = 1.2,
      phase = 0,
      amp = 0.065
    ) => {
      obj.position.set(...pos);
      obj.rotation.set(...rot);
      masterGroup.add(obj);
      items.push({
        obj,
        basePos: new THREE.Vector3(...pos),
        baseRot: new THREE.Euler(...rot),
        speed,
        phase,
        amp,
        label,
      });
    };

    // 1. Central Modern Interface Mockup Tablet
    const tabletGroup = new THREE.Group();
    const tabletBody = new THREE.Mesh(
      createRoundedPanelGeometry(2.35, 1.52, 0.055, 0.12, 0.015),
      new THREE.MeshStandardMaterial({ color: 0xe2e8f0, metalness: 0.78, roughness: 0.25 })
    );
    const tabletBezel = new THREE.Mesh(
      createRoundedPanelGeometry(2.26, 1.44, 0.02, 0.09, 0.008),
      new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.4 })
    );
    tabletBezel.position.z = 0.025;
    const tabletScreen = new THREE.Mesh(
      new THREE.PlaneGeometry(2.14, 1.32),
      new THREE.MeshStandardMaterial({
        map: mockupTex,
        emissive: 0xffffff,
        emissiveMap: mockupTex,
        emissiveIntensity: 0.28,
        roughness: 0.2,
      })
    );
    tabletScreen.position.z = 0.044;
    tabletGroup.add(tabletBody, tabletBezel, tabletScreen);
    addItem(tabletGroup, [0.1, 0.1, -0.15], [0.06, -0.16, 0], 'Modern Interface Mockup', 0.9, 0.1, 0.035);

    // 2. Left 3D Wireframe Screen (Translucent Glass + Mobile Wireframe)
    const wireframePhone = buildMobileDevice(wireframeTex, 0x7c3aed, isSoftwareGl, 'Wireframe Screen');
    wireframePhone.scale.setScalar(0.86);
    addItem(wireframePhone, [-1.48, -0.05, 0.55], [0.06, 0.38, -0.05], '3D Wireframe Screen', 1.3, 1.2);

    // 3. Floating Glassmorphic Wireframe Card
    const glassCard = new THREE.Group();
    const glassMat = new THREE.MeshPhysicalMaterial({
      color: 0xffffff,
      transparent: true,
      opacity: isSoftwareGl ? 0.35 : 0.85,
      transmission: isSoftwareGl ? 0 : 0.65,
      roughness: 0.12,
      ior: 1.45,
      thickness: 0.3,
      clearcoat: 1,
    });
    const glassPanel = new THREE.Mesh(createRoundedPanelGeometry(1.02, 0.68, 0.03, 0.09, 0.01), glassMat);
    const cardBar = new THREE.Mesh(
      createRoundedPanelGeometry(0.74, 0.12, 0.02, 0.04, 0.005),
      new THREE.MeshStandardMaterial({ color: 0x7c3aed, emissive: 0x7c3aed, emissiveIntensity: 0.3 })
    );
    cardBar.position.set(0, 0.14, 0.025);
    const cardLine = new THREE.Mesh(
      createRoundedPanelGeometry(0.62, 0.07, 0.015, 0.03, 0.004),
      new THREE.MeshStandardMaterial({ color: 0xcbd5e1, roughness: 0.4 })
    );
    cardLine.position.set(-0.06, -0.06, 0.025);
    glassCard.add(glassPanel, cardBar, cardLine);
    addItem(glassCard, [1.44, 0.52, 0.55], [-0.08, -0.35, 0.04], 'Floating Design Cards', 1.4, 2.3);

    // 4. Prototype Flow Connector
    const flowTube = buildPrototypeConnector(
      [
        new THREE.Vector3(-1.12, 0.15, 0.5),
        new THREE.Vector3(-0.65, 0.48, 0.28),
        new THREE.Vector3(-0.22, 0.25, -0.05),
      ],
      0x7c3aed
    );
    masterGroup.add(flowTube);

    // 5. Creative Color Palette & Floating Swatch Spheres
    const palette = buildColorPalette3D();
    palette.scale.setScalar(0.92);
    addItem(palette, [-1.1, -0.82, 0.72], [-0.15, 0.28, 0.05], 'Creative Color Palette', 1.15, 0.8);

    // 6. 3D Prototyping Components (Toggle + Slider)
    const widgets = buildPrototypingWidgetGroup();
    widgets.scale.setScalar(0.92);
    addItem(widgets, [1.26, -0.68, 0.65], [-0.12, -0.24, -0.05], '3D Prototyping Components', 1.35, 1.9);

    // 7. Typography Specimen + Figma Mark + Cursor
    const typo = buildTypographyCard3D(maxAniso);
    typo.scale.setScalar(0.74);
    addItem(typo, [-0.55, 1.05, 0.15], [0.08, 0.14, -0.06], 'Typography & Grid System', 1.1, 3.1);

    const figma = buildFigmaEmblem();
    figma.scale.setScalar(0.65);
    addItem(figma, [1.18, 1.05, 0.22], [0.1, -0.25, 0.08], 'Figma Component Variants', 1.45, 0.4);

    const cursor = buildCursor3D();
    cursor.scale.setScalar(0.68);
    addItem(cursor, [0.45, -0.42, 0.78], [0.1, -0.15, 0.12], 'Interactive Cursor', 1.7, 2.6);

    const particles = buildGlowParticles(compact ? 16 : 26);
    scene.add(particles.mesh);
    masterGroup.add(buildContactShadowPlane(4.4, 2.2, -1.25));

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
        setHoveredPart('UI/UX Prototyping & Design Systems');
        container.style.cursor = 'default';
      }
    };

    const onLeave = () => {
      targetPtr.set(0, 0);
      hoveredObj = null;
      setHoveredPart('UI/UX Prototyping & Design Systems');
      container.style.cursor = 'default';
    };

    container.addEventListener('pointermove', onMove);
    container.addEventListener('pointerleave', onLeave);

    const ro = new ResizeObserver(() => {
      const w = Math.max(container.clientWidth, 1);
      const h = Math.max(container.clientHeight, 1);
      camera.aspect = w / h;
      camera.position.z = w < 420 ? 6.4 : 5.4;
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
          item.obj.rotation.y = item.baseRot.y + Math.sin(elapsed * 0.7 + item.phase) * 0.05;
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
        className={`w-full h-[280px] sm:h-[310px] rounded-xl border flex items-center justify-center p-6 text-center transition-colors duration-300 ${
          isDark
            ? 'bg-gradient-to-br from-[#16102b] via-[#0e121f] to-[#11192e] border-[#252A3C]'
            : 'bg-gradient-to-br from-purple-50 via-white to-slate-50 border-[#E5E5E5]'
        }`}
      >
        <div className="space-y-2">
          <div className="text-sm font-bold text-[#171717]">UI/UX Design & Prototyping</div>
          <p className="text-xs text-[#666666]">Wireframes · Color Tokens · Interactive Flows</p>
        </div>
      </div>
    );
  }

  return (
    <div
      className={`relative w-full h-[280px] sm:h-[310px] rounded-xl overflow-hidden border transition-colors duration-500 ${
        isDark
          ? 'bg-gradient-to-br from-[#16102b] via-[#0e121f] to-[#11192e] border-[#252A3C]'
          : 'bg-gradient-to-br from-[#f6f3ff] via-[#fafaf8] to-[#eef2ff] border-[#E5E5E5]'
      }`}
    >
      <div ref={containerRef} className="w-full h-full" aria-label="UI/UX Design 3D Elements" />
      <div className="pointer-events-none absolute bottom-3 left-3 px-2.5 py-1 rounded-md bg-white/95 border border-[#E5E5E5] text-[11px] font-mono text-[#171717]">
        {hoveredPart}
      </div>
    </div>
  );
};
