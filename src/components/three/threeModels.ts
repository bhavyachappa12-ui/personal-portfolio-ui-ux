import * as THREE from 'three';
import { createRoundedPanelGeometry, createProceduralCanvasTexture } from './threeUtils';
import {
  drawContactShadowTexture,
  drawTechBadgeTexture,
  drawTypographySpecimen,
  TechBadgeKind,
} from './proceduralTextures';

export function buildDesktopMonitor(
  screenTex: THREE.Texture,
  isSoftwareGl: boolean
): THREE.Group {
  const group = new THREE.Group();
  group.name = 'UI Design Studio Monitor';

  const aluminumMat = new THREE.MeshStandardMaterial({
    color: 0xdbe2ea,
    metalness: 0.85,
    roughness: 0.25,
  });

  const bezelMat = new THREE.MeshStandardMaterial({
    color: 0x111827,
    metalness: 0.3,
    roughness: 0.4,
  });

  // 1. Base plate
  const baseGeo = createRoundedPanelGeometry(1.1, 0.04, 0.62, 0.14, 0.012);
  baseGeo.rotateX(Math.PI / 2);
  const baseMesh = new THREE.Mesh(baseGeo, aluminumMat);
  baseMesh.position.set(0, -1.16, -0.08);
  baseMesh.castShadow = !isSoftwareGl;
  baseMesh.receiveShadow = !isSoftwareGl;
  group.add(baseMesh);

  // 2. Angled stand neck
  const neckGeo = createRoundedPanelGeometry(0.24, 0.82, 0.045, 0.04, 0.008);
  const neckMesh = new THREE.Mesh(neckGeo, aluminumMat);
  neckMesh.position.set(0, -0.78, -0.18);
  neckMesh.rotation.x = -0.14;
  neckMesh.castShadow = !isSoftwareGl;
  group.add(neckMesh);

  // 3. Rear aluminum chassis shell
  const backShellGeo = createRoundedPanelGeometry(2.74, 1.68, 0.055, 0.11, 0.018);
  const backShell = new THREE.Mesh(backShellGeo, aluminumMat);
  backShell.position.set(0, 0.08, -0.04);
  backShell.castShadow = !isSoftwareGl;
  group.add(backShell);

  // 4. Front dark bezel
  const bezelGeo = createRoundedPanelGeometry(2.68, 1.62, 0.025, 0.09, 0.01);
  const bezelMesh = new THREE.Mesh(bezelGeo, bezelMat);
  bezelMesh.position.set(0, 0.08, 0.005);
  group.add(bezelMesh);

  // 5. Crisp emissive display screen
  const screenGeo = new THREE.PlaneGeometry(2.52, 1.46);
  const screenMat = new THREE.MeshStandardMaterial({
    map: screenTex,
    emissive: 0xffffff,
    emissiveMap: screenTex,
    emissiveIntensity: 0.34,
    roughness: 0.18,
    metalness: 0.05,
  });
  const screenMesh = new THREE.Mesh(screenGeo, screenMat);
  screenMesh.position.set(0, 0.08, 0.032);
  group.add(screenMesh);

  // 6. Optical glass cover reflection layer
  const glassGeo = new THREE.PlaneGeometry(2.54, 1.48);
  const glassMat = new THREE.MeshPhysicalMaterial({
    color: 0xffffff,
    transparent: true,
    opacity: isSoftwareGl ? 0.07 : 0.14,
    roughness: 0.06,
    metalness: 0.0,
    clearcoat: 1.0,
    clearcoatRoughness: 0.08,
    depthWrite: false,
  });
  const glassMesh = new THREE.Mesh(glassGeo, glassMat);
  glassMesh.position.set(0, 0.08, 0.036);
  group.add(glassMesh);

  // 7. Top camera dot & bottom violet accent bar
  const camMesh = new THREE.Mesh(
    new THREE.CylinderGeometry(0.022, 0.022, 0.01, 16),
    new THREE.MeshStandardMaterial({ color: 0x38bdf8, emissive: 0x38bdf8, emissiveIntensity: 0.8 })
  );
  camMesh.rotation.x = Math.PI / 2;
  camMesh.position.set(0, 0.85, 0.032);
  group.add(camMesh);

  const glowBarGeo = createRoundedPanelGeometry(1.1, 0.022, 0.012, 0.01, 0.003);
  const glowBar = new THREE.Mesh(
    glowBarGeo,
    new THREE.MeshStandardMaterial({
      color: 0x7c3aed,
      emissive: 0x7c3aed,
      emissiveIntensity: 0.9,
      roughness: 0.3,
    })
  );
  glowBar.position.set(0, -0.71, 0.026);
  group.add(glowBar);

  return group;
}

export function buildMobileDevice(
  screenTex: THREE.Texture,
  accentHex: number,
  isSoftwareGl: boolean,
  name = 'Mobile UI Prototype'
): THREE.Group {
  const group = new THREE.Group();
  group.name = name;

  const frameMat = new THREE.MeshStandardMaterial({
    color: 0x1e293b,
    metalness: 0.78,
    roughness: 0.24,
  });

  // 1. Titanium body
  const bodyGeo = createRoundedPanelGeometry(0.68, 1.32, 0.055, 0.11, 0.016);
  const bodyMesh = new THREE.Mesh(bodyGeo, frameMat);
  bodyMesh.castShadow = !isSoftwareGl;
  group.add(bodyMesh);

  // 2. Side metallic accent button
  const btnMesh = new THREE.Mesh(
    new THREE.BoxGeometry(0.025, 0.16, 0.02),
    new THREE.MeshStandardMaterial({ color: accentHex, emissive: accentHex, emissiveIntensity: 0.45 })
  );
  btnMesh.position.set(0.355, 0.22, 0);
  group.add(btnMesh);

  // 3. Screen plane
  const screenGeo = new THREE.PlaneGeometry(0.59, 1.22);
  const screenMat = new THREE.MeshStandardMaterial({
    map: screenTex,
    emissive: 0xffffff,
    emissiveMap: screenTex,
    emissiveIntensity: 0.26,
    roughness: 0.22,
    metalness: 0.02,
  });
  const screenMesh = new THREE.Mesh(screenGeo, screenMat);
  screenMesh.position.set(0, 0, 0.046);
  group.add(screenMesh);

  // 4. Dynamic island pill
  const islandGeo = createRoundedPanelGeometry(0.18, 0.042, 0.008, 0.02, 0.002);
  const islandMesh = new THREE.Mesh(
    islandGeo,
    new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.3 })
  );
  islandMesh.position.set(0, 0.54, 0.049);
  group.add(islandMesh);

  return group;
}

export function buildLaptopPreview(
  screenTex: THREE.Texture,
  isSoftwareGl: boolean
): THREE.Group {
  const group = new THREE.Group();
  group.name = 'Web Dev Laptop Preview';

  const metalMat = new THREE.MeshStandardMaterial({
    color: 0xd1d5db,
    metalness: 0.85,
    roughness: 0.22,
  });
  const keyMat = new THREE.MeshStandardMaterial({
    color: 0x1e293b,
    metalness: 0.2,
    roughness: 0.65,
  });

  // 1. Lower chassis deck
  const baseGeo = createRoundedPanelGeometry(2.15, 0.06, 1.42, 0.08, 0.015);
  baseGeo.rotateX(Math.PI / 2);
  const baseMesh = new THREE.Mesh(baseGeo, metalMat);
  baseMesh.position.set(0, -0.58, 0.12);
  baseMesh.castShadow = !isSoftwareGl;
  baseMesh.receiveShadow = !isSoftwareGl;
  group.add(baseMesh);

  // 2. Recessed keyboard bed
  const kbMesh = new THREE.Mesh(new THREE.BoxGeometry(1.72, 0.015, 0.68), keyMat);
  kbMesh.position.set(0, -0.535, -0.08);
  group.add(kbMesh);

  // 3. Glass trackpad
  const padMesh = new THREE.Mesh(
    new THREE.BoxGeometry(0.68, 0.012, 0.42),
    new THREE.MeshPhysicalMaterial({ color: 0x94a3b8, roughness: 0.15, metalness: 0.3, clearcoat: 0.8 })
  );
  padMesh.position.set(0, -0.535, 0.52);
  group.add(padMesh);

  // 4. Cylindrical hinge
  const hingeMesh = new THREE.Mesh(
    new THREE.CylinderGeometry(0.038, 0.038, 1.65, 18),
    new THREE.MeshStandardMaterial({ color: 0x334155, metalness: 0.7, roughness: 0.3 })
  );
  hingeMesh.rotation.z = Math.PI / 2;
  hingeMesh.position.set(0, -0.54, -0.56);
  group.add(hingeMesh);

  // 5. Tilted display assembly
  const lidGroup = new THREE.Group();
  lidGroup.position.set(0, -0.54, -0.56);
  lidGroup.rotation.x = -0.18;

  const lidShellGeo = createRoundedPanelGeometry(2.15, 1.38, 0.036, 0.08, 0.012);
  const lidShell = new THREE.Mesh(lidShellGeo, metalMat);
  lidShell.position.set(0, 0.7, 0);
  lidShell.castShadow = !isSoftwareGl;
  lidGroup.add(lidShell);

  const bezelGeo = createRoundedPanelGeometry(2.07, 1.3, 0.016, 0.06, 0.006);
  const bezelMesh = new THREE.Mesh(
    bezelGeo,
    new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.4 })
  );
  bezelMesh.position.set(0, 0.7, 0.022);
  lidGroup.add(bezelMesh);

  const screenMesh = new THREE.Mesh(
    new THREE.PlaneGeometry(1.96, 1.18),
    new THREE.MeshStandardMaterial({
      map: screenTex,
      emissive: 0xffffff,
      emissiveMap: screenTex,
      emissiveIntensity: 0.25,
      roughness: 0.2,
    })
  );
  screenMesh.position.set(0, 0.7, 0.036);
  lidGroup.add(screenMesh);

  group.add(lidGroup);
  return group;
}

export function buildFigmaEmblem(): THREE.Group {
  const group = new THREE.Group();
  group.name = 'Figma 3D Design System';

  const makeLobe = (colorHex: number, roundedLeft: boolean, roundedRight: boolean) => {
    const r = 0.14;
    const shape = new THREE.Shape();
    const w = 0.28;
    const h = 0.28;
    const x = -w / 2;
    const y = -h / 2;
    const rl = roundedLeft ? r : 0.02;
    const rr = roundedRight ? r : 0.02;

    shape.moveTo(x + rl, y);
    shape.lineTo(x + w - rr, y);
    shape.quadraticCurveTo(x + w, y, x + w, y + rr);
    shape.lineTo(x + w, y + h - rr);
    shape.quadraticCurveTo(x + w, y + h, x + w - rr, y + h);
    shape.lineTo(x + rl, y + h);
    shape.quadraticCurveTo(x, y + h, x, y + h - rl);
    shape.lineTo(x, y + rl);
    shape.quadraticCurveTo(x, y, x + rl, y);

    const geo = new THREE.ExtrudeGeometry(shape, {
      depth: 0.1,
      bevelEnabled: true,
      bevelThickness: 0.025,
      bevelSize: 0.025,
      bevelSegments: 3,
      curveSegments: 12,
    });
    geo.center();

    const mat = new THREE.MeshPhysicalMaterial({
      color: colorHex,
      roughness: 0.22,
      metalness: 0.1,
      clearcoat: 0.85,
      clearcoatRoughness: 0.12,
    });
    return new THREE.Mesh(geo, mat);
  };

  const s = 0.295;
  // Top-left (coral red)
  const tl = makeLobe(0xf24e1e, true, false);
  tl.position.set(-s / 2, s, 0);
  // Top-right (peach)
  const tr = makeLobe(0xff7262, false, true);
  tr.position.set(s / 2, s, 0);
  // Mid-left (purple)
  const ml = makeLobe(0xa259ff, true, false);
  ml.position.set(-s / 2, 0, 0);
  // Mid-right (cyan circle)
  const mr = makeLobe(0x1abcfe, true, true);
  mr.position.set(s / 2, 0, 0);
  // Bottom-left (emerald)
  const bl = makeLobe(0x0acf83, true, true);
  bl.position.set(-s / 2, -s, 0);

  group.add(tl, tr, ml, mr, bl);
  return group;
}

export function buildReactAtom(): THREE.Group {
  const group = new THREE.Group();
  group.name = 'React 3D Symbol';

  const cyanMat = new THREE.MeshPhysicalMaterial({
    color: 0x38bdf8,
    emissive: 0x0284c7,
    emissiveIntensity: 0.55,
    roughness: 0.18,
    metalness: 0.25,
    clearcoat: 0.9,
  });

  const core = new THREE.Mesh(new THREE.SphereGeometry(0.11, 24, 24), cyanMat);
  group.add(core);

  const ringGeo = new THREE.TorusGeometry(0.38, 0.024, 14, 48);
  const angles = [0, Math.PI / 3, -Math.PI / 3];
  angles.forEach((ang, idx) => {
    const ringPivot = new THREE.Group();
    ringPivot.rotation.z = ang;
    ringPivot.rotation.x = Math.PI / 3.2;

    const ring = new THREE.Mesh(ringGeo, cyanMat);
    ringPivot.add(ring);

    const electron = new THREE.Mesh(
      new THREE.SphereGeometry(0.042, 16, 16),
      new THREE.MeshStandardMaterial({
        color: 0xffffff,
        emissive: 0x61dafb,
        emissiveIntensity: 1.0,
      })
    );
    electron.position.set(
      Math.cos(idx * 2.1) * 0.38,
      Math.sin(idx * 2.1) * 0.38,
      0
    );
    ringPivot.add(electron);

    group.add(ringPivot);
  });

  return group;
}

export function buildCursor3D(): THREE.Group {
  const group = new THREE.Group();
  group.name = '3D Design Cursor';

  const shape = new THREE.Shape();
  shape.moveTo(0, 0.28);
  shape.lineTo(-0.16, -0.2);
  shape.lineTo(-0.02, -0.13);
  shape.lineTo(0.05, -0.28);
  shape.lineTo(0.12, -0.25);
  shape.lineTo(0.05, -0.1);
  shape.lineTo(0.19, -0.1);
  shape.closePath();

  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: 0.05,
    bevelEnabled: true,
    bevelThickness: 0.015,
    bevelSize: 0.012,
    bevelSegments: 2,
  });
  geo.center();

  const cursorMesh = new THREE.Mesh(
    geo,
    new THREE.MeshPhysicalMaterial({
      color: 0xffffff,
      roughness: 0.16,
      metalness: 0.1,
      clearcoat: 0.9,
    })
  );

  const badgeBacking = new THREE.Mesh(
    createRoundedPanelGeometry(0.46, 0.16, 0.02, 0.06, 0.008),
    new THREE.MeshStandardMaterial({
      color: 0x7c3aed,
      emissive: 0x7c3aed,
      emissiveIntensity: 0.35,
      roughness: 0.3,
    })
  );
  badgeBacking.position.set(0.24, -0.24, -0.02);

  group.add(cursorMesh, badgeBacking);
  return group;
}

export function buildColorPalette3D(): THREE.Group {
  const group = new THREE.Group();
  group.name = 'Color Palette Tokens';

  // Sleek frosted/white palette card base
  const cardGeo = createRoundedPanelGeometry(0.95, 0.56, 0.04, 0.09, 0.012);
  const cardMesh = new THREE.Mesh(
    cardGeo,
    new THREE.MeshPhysicalMaterial({
      color: 0xffffff,
      roughness: 0.22,
      metalness: 0.05,
      clearcoat: 0.7,
    })
  );
  group.add(cardMesh);

  const colors = [0x7c3aed, 0x3b82f6, 0x06b6d4, 0xf59e0b, 0x10b981];
  colors.forEach((col, i) => {
    const token = new THREE.Mesh(
      new THREE.CylinderGeometry(0.072, 0.072, 0.045, 24),
      new THREE.MeshPhysicalMaterial({
        color: col,
        roughness: 0.18,
        metalness: 0.08,
        clearcoat: 0.95,
      })
    );
    token.rotation.x = Math.PI / 2;
    token.position.set(-0.32 + i * 0.16, 0.06, 0.036);
    group.add(token);
  });

  // Accent bar below swatches
  const bar = new THREE.Mesh(
    createRoundedPanelGeometry(0.76, 0.06, 0.015, 0.025, 0.004),
    new THREE.MeshStandardMaterial({ color: 0xe2e8f0, roughness: 0.5 })
  );
  bar.position.set(0, -0.14, 0.03);
  group.add(bar);

  return group;
}

export function buildTypographyCard3D(maxAnisotropy: number): THREE.Group {
  const group = new THREE.Group();
  group.name = 'Typography Specimen Card';

  const tex = createProceduralCanvasTexture(320, 256, drawTypographySpecimen, maxAnisotropy);
  const body = new THREE.Mesh(
    createRoundedPanelGeometry(0.72, 0.58, 0.035, 0.07, 0.01),
    new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.35, metalness: 0.1 })
  );
  const face = new THREE.Mesh(
    new THREE.PlaneGeometry(0.66, 0.52),
    new THREE.MeshStandardMaterial({ map: tex, roughness: 0.28 })
  );
  face.position.z = 0.03;
  group.add(body, face);
  return group;
}

export function buildTechBadge3D(
  kind: TechBadgeKind,
  maxAnisotropy: number
): THREE.Group {
  const group = new THREE.Group();
  group.name = `${kind} Technology`;

  const rimColors: Record<TechBadgeKind, number> = {
    HTML: 0xe34f26,
    CSS: 0x1572b6,
    JS: 0xf7df1e,
    PYTHON: 0x3776ab,
    REACT: 0x38bdf8,
  };

  const tex = createProceduralCanvasTexture(
    256,
    256,
    (ctx, w, h) => drawTechBadgeTexture(ctx, w, h, kind),
    maxAnisotropy
  );

  const tile = new THREE.Mesh(
    createRoundedPanelGeometry(0.46, 0.46, 0.06, 0.09, 0.014),
    new THREE.MeshPhysicalMaterial({
      color: rimColors[kind],
      roughness: 0.25,
      metalness: 0.3,
      clearcoat: 0.8,
    })
  );

  const face = new THREE.Mesh(
    new THREE.PlaneGeometry(0.38, 0.38),
    new THREE.MeshStandardMaterial({
      map: tex,
      emissive: 0xffffff,
      emissiveMap: tex,
      emissiveIntensity: 0.15,
      roughness: 0.25,
    })
  );
  face.position.z = 0.046;

  group.add(tile, face);
  return group;
}

export function buildPrototypingWidgetGroup(): THREE.Group {
  const group = new THREE.Group();
  group.name = 'Interactive UI Components';

  // 1. Toggle switch pill
  const track = new THREE.Mesh(
    createRoundedPanelGeometry(0.54, 0.24, 0.04, 0.11, 0.012),
    new THREE.MeshStandardMaterial({
      color: 0x7c3aed,
      emissive: 0x7c3aed,
      emissiveIntensity: 0.35,
      roughness: 0.25,
    })
  );
  const knob = new THREE.Mesh(
    new THREE.SphereGeometry(0.095, 22, 22),
    new THREE.MeshPhysicalMaterial({ color: 0xffffff, roughness: 0.15, clearcoat: 0.9 })
  );
  knob.position.set(0.14, 0, 0.035);

  // 2. Slider track below
  const sliderTrack = new THREE.Mesh(
    createRoundedPanelGeometry(0.68, 0.065, 0.025, 0.03, 0.005),
    new THREE.MeshStandardMaterial({ color: 0xe2e8f0, roughness: 0.4 })
  );
  sliderTrack.position.set(0, -0.26, 0);

  const sliderFill = new THREE.Mesh(
    createRoundedPanelGeometry(0.42, 0.068, 0.028, 0.03, 0.005),
    new THREE.MeshStandardMaterial({ color: 0x06b6d4, emissive: 0x06b6d4, emissiveIntensity: 0.3 })
  );
  sliderFill.position.set(-0.13, -0.26, 0.004);

  const sliderThumb = new THREE.Mesh(
    new THREE.CylinderGeometry(0.065, 0.065, 0.04, 20),
    new THREE.MeshPhysicalMaterial({ color: 0xffffff, roughness: 0.12, clearcoat: 0.9 })
  );
  sliderThumb.rotation.x = Math.PI / 2;
  sliderThumb.position.set(0.08, -0.26, 0.025);

  group.add(track, knob, sliderTrack, sliderFill, sliderThumb);
  return group;
}

export function buildCodeBrackets3D(): THREE.Group {
  const group = new THREE.Group();
  group.name = '3D Coding Symbols';

  const makeChevron = (dir: 1 | -1, color: number) => {
    const s = new THREE.Shape();
    s.moveTo(dir * -0.12, 0.22);
    s.lineTo(dir * 0.12, 0.0);
    s.lineTo(dir * -0.12, -0.22);
    s.lineTo(dir * -0.19, -0.15);
    s.lineTo(dir * -0.02, 0.0);
    s.lineTo(dir * -0.19, 0.15);
    s.closePath();

    const geo = new THREE.ExtrudeGeometry(s, {
      depth: 0.06,
      bevelEnabled: true,
      bevelThickness: 0.015,
      bevelSize: 0.012,
      bevelSegments: 2,
    });
    geo.center();
    return new THREE.Mesh(
      geo,
      new THREE.MeshPhysicalMaterial({
        color,
        emissive: color,
        emissiveIntensity: 0.25,
        metalness: 0.45,
        roughness: 0.22,
        clearcoat: 0.85,
      })
    );
  };

  const left = makeChevron(-1, 0x38bdf8);
  left.position.set(-0.26, 0, 0);

  const slash = new THREE.Mesh(
    createRoundedPanelGeometry(0.075, 0.46, 0.06, 0.03, 0.01),
    new THREE.MeshPhysicalMaterial({
      color: 0xa78bfa,
      emissive: 0x7c3aed,
      emissiveIntensity: 0.35,
      metalness: 0.4,
      roughness: 0.22,
    })
  );
  slash.rotation.z = -0.28;

  const right = makeChevron(1, 0x38bdf8);
  right.position.set(0.26, 0, 0);

  group.add(left, slash, right);
  return group;
}

export function buildPrototypeConnector(
  points: THREE.Vector3[],
  colorHex = 0x7c3aed
): THREE.Group {
  const group = new THREE.Group();
  const curve = new THREE.CatmullRomCurve3(points);
  const tubeGeo = new THREE.TubeGeometry(curve, 36, 0.014, 8, false);
  const tubeMat = new THREE.MeshStandardMaterial({
    color: colorHex,
    emissive: colorHex,
    emissiveIntensity: 0.65,
    roughness: 0.3,
  });
  const tubeMesh = new THREE.Mesh(tubeGeo, tubeMat);
  group.add(tubeMesh);

  const nodeGeo = new THREE.SphereGeometry(0.038, 14, 14);
  const nodeMat = new THREE.MeshStandardMaterial({
    color: 0xffffff,
    emissive: colorHex,
    emissiveIntensity: 0.9,
  });
  const startNode = new THREE.Mesh(nodeGeo, nodeMat);
  startNode.position.copy(points[0]);
  const endNode = new THREE.Mesh(nodeGeo, nodeMat);
  endNode.position.copy(points[points.length - 1]);
  group.add(startNode, endNode);

  return group;
}

export function buildGlowParticles(count: number): {
  mesh: THREE.InstancedMesh;
  baseData: Array<{ pos: THREE.Vector3; speed: number; phase: number; scale: number }>;
} {
  const geo = new THREE.SphereGeometry(0.03, 10, 10);
  const mat = new THREE.MeshBasicMaterial({
    color: 0xffffff,
    transparent: true,
    opacity: 0.72,
  });

  const mesh = new THREE.InstancedMesh(geo, mat, count);
  const palette = [
    new THREE.Color(0x7c3aed),
    new THREE.Color(0x38bdf8),
    new THREE.Color(0xa78bfa),
    new THREE.Color(0xfbbf24),
  ];

  const dummy = new THREE.Object3D();
  const baseData: Array<{ pos: THREE.Vector3; speed: number; phase: number; scale: number }> = [];

  for (let i = 0; i < count; i++) {
    const pos = new THREE.Vector3(
      (Math.random() - 0.5) * 6.4,
      (Math.random() - 0.5) * 3.8,
      (Math.random() - 0.5) * 3.2 - 0.6
    );
    const scale = 0.5 + Math.random() * 1.1;
    const speed = 0.5 + Math.random() * 0.9;
    const phase = Math.random() * Math.PI * 2;
    baseData.push({ pos, speed, phase, scale });

    dummy.position.copy(pos);
    dummy.scale.setScalar(scale);
    dummy.updateMatrix();
    mesh.setMatrixAt(i, dummy.matrix);
    mesh.setColorAt(i, palette[i % palette.length]);
  }

  mesh.instanceMatrix.needsUpdate = true;
  if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
  mesh.frustumCulled = false;

  return { mesh, baseData };
}

export function buildContactShadowPlane(width = 4.8, height = 2.6, y = -1.32): THREE.Mesh {
  const tex = createProceduralCanvasTexture(256, 256, drawContactShadowTexture, 1);
  const plane = new THREE.Mesh(
    new THREE.PlaneGeometry(width, height),
    new THREE.MeshBasicMaterial({
      map: tex,
      transparent: true,
      depthWrite: false,
      opacity: 0.85,
    })
  );
  plane.rotation.x = -Math.PI / 2;
  plane.position.y = y;
  return plane;
}
