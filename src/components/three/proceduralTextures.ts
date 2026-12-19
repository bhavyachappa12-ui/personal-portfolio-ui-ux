function roundRectPath(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + r);
  ctx.lineTo(x + w, y + h - r);
  ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  ctx.lineTo(x + r, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
}

export function drawDesktopUiInterface(ctx: CanvasRenderingContext2D, w: number, h: number) {
  // Deep slate-obsidian modern design tool canvas
  const bgGrad = ctx.createLinearGradient(0, 0, w, h);
  bgGrad.addColorStop(0, '#0f172a');
  bgGrad.addColorStop(1, '#1e1b4b');
  ctx.fillStyle = bgGrad;
  ctx.fillRect(0, 0, w, h);

  // Subtle canvas dot grid
  ctx.fillStyle = 'rgba(255, 255, 255, 0.06)';
  for (let gx = 180; gx < w - 180; gx += 24) {
    for (let gy = 70; gy < h - 30; gy += 24) {
      ctx.fillRect(gx, gy, 2, 2);
    }
  }

  // Top App Chrome Bar
  ctx.fillStyle = '#111827';
  ctx.fillRect(0, 0, w, 54);
  ctx.fillStyle = 'rgba(255,255,255,0.08)';
  ctx.fillRect(0, 53, w, 1);

  // Traffic dots
  const dotColors = ['#f87171', '#fbbf24', '#34d399'];
  dotColors.forEach((c, idx) => {
    ctx.beginPath();
    ctx.arc(26 + idx * 18, 27, 5, 0, Math.PI * 2);
    ctx.fillStyle = c;
    ctx.fill();
  });

  // Top bar center file title
  ctx.fillStyle = '#e2e8f0';
  ctx.font = '600 16px "Plus Jakarta Sans", system-ui, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('Bhavya_Design_System.fig', w / 2, 32);

  // Top right Share CTA
  roundRectPath(ctx, w - 116, 14, 92, 26, 8);
  ctx.fillStyle = '#7c3aed';
  ctx.fill();
  ctx.fillStyle = '#ffffff';
  ctx.font = '600 13px "Plus Jakarta Sans", system-ui, sans-serif';
  ctx.fillText('Prototype', w - 70, 31);

  // Left Layers Sidebar
  ctx.fillStyle = 'rgba(15, 23, 42, 0.92)';
  ctx.fillRect(0, 54, 180, h - 54);
  ctx.fillStyle = 'rgba(255,255,255,0.07)';
  ctx.fillRect(179, 54, 1, h - 54);

  ctx.textAlign = 'left';
  ctx.fillStyle = '#94a3b8';
  ctx.font = '700 12px monospace';
  ctx.fillText('LAYERS', 18, 86);

  const layers = [
    { name: 'Hero Workspace', active: true },
    { name: 'Auto Layout Grid', active: false },
    { name: 'Nav / Header', active: false },
    { name: 'Card / Glass', active: false },
    { name: 'Button / Primary', active: false },
    { name: 'Typography H1', active: false },
    { name: 'Color Tokens', active: false },
  ];
  layers.forEach((l, i) => {
    const ly = 104 + i * 38;
    if (l.active) {
      roundRectPath(ctx, 10, ly, 160, 30, 6);
      ctx.fillStyle = 'rgba(124, 58, 237, 0.28)';
      ctx.fill();
    }
    ctx.fillStyle = l.active ? '#c4b5fd' : '#cbd5e1';
    ctx.font = l.active
      ? '600 13px "Plus Jakarta Sans", sans-serif'
      : '400 13px "Plus Jakarta Sans", sans-serif';
    ctx.fillText(l.name, 22, ly + 20);
  });

  // Right Properties Inspector
  ctx.fillStyle = 'rgba(15, 23, 42, 0.92)';
  ctx.fillRect(w - 190, 54, 190, h - 54);
  ctx.fillStyle = 'rgba(255,255,255,0.07)';
  ctx.fillRect(w - 190, 54, 1, h - 54);

  ctx.fillStyle = '#94a3b8';
  ctx.font = '700 12px monospace';
  ctx.fillText('DESIGN TOKENS', w - 172, 86);

  // Color tokens row
  const swatches = ['#7c3aed', '#06b6d4', '#f59e0b', '#10b981', '#ec4899'];
  swatches.forEach((col, i) => {
    roundRectPath(ctx, w - 172 + i * 32, 104, 24, 24, 6);
    ctx.fillStyle = col;
    ctx.fill();
  });

  // Auto-layout metrics boxes
  const specs = [
    ['W', '1440'],
    ['H', '900'],
    ['GAP', '24px'],
    ['RAD', '16px'],
  ];
  specs.forEach(([label, val], i) => {
    const col = i % 2;
    const row = Math.floor(i / 2);
    const bx = w - 172 + col * 80;
    const by = 154 + row * 48;
    roundRectPath(ctx, bx, by, 72, 36, 8);
    ctx.fillStyle = 'rgba(255,255,255,0.05)';
    ctx.fill();
    ctx.strokeStyle = 'rgba(255,255,255,0.1)';
    ctx.stroke();

    ctx.fillStyle = '#64748b';
    ctx.font = '600 10px monospace';
    ctx.fillText(label, bx + 10, by + 22);
    ctx.fillStyle = '#f8fafc';
    ctx.font = '600 12px monospace';
    ctx.fillText(val, bx + 34, by + 22);
  });

  // Central Artboard Frame
  const ax = 216;
  const ay = 86;
  const aw = w - 442;
  const ah = h - 122;

  // Selection outline around artboard
  ctx.strokeStyle = '#38bdf8';
  ctx.lineWidth = 2;
  ctx.strokeRect(ax - 2, ay - 2, aw + 4, ah + 4);

  // Corner resize handles
  ctx.fillStyle = '#ffffff';
  [
    [ax - 6, ay - 6],
    [ax + aw - 2, ay - 6],
    [ax - 6, ay + ah - 2],
    [ax + aw - 2, ay + ah - 2],
  ].forEach(([hx, hy]) => {
    ctx.fillRect(hx, hy, 8, 8);
    ctx.strokeRect(hx, hy, 8, 8);
  });

  // Artboard white card background
  roundRectPath(ctx, ax, ay, aw, ah, 14);
  ctx.fillStyle = '#fafaf8';
  ctx.fill();

  // Inside Artboard: Modern Web UI Hero
  const heroGrad = ctx.createLinearGradient(ax + 24, ay + 24, ax + aw - 24, ay + 180);
  heroGrad.addColorStop(0, '#7c3aed');
  heroGrad.addColorStop(0.55, '#6366f1');
  heroGrad.addColorStop(1, '#06b6d4');
  roundRectPath(ctx, ax + 24, ay + 24, aw - 48, 170, 14);
  ctx.fillStyle = heroGrad;
  ctx.fill();

  ctx.fillStyle = 'rgba(255,255,255,0.88)';
  ctx.font = '700 12px monospace';
  ctx.fillText('UI/UX DESIGN SYSTEM', ax + 46, ay + 62);

  ctx.fillStyle = '#ffffff';
  ctx.font = '800 26px "Plus Jakarta Sans", sans-serif';
  ctx.fillText('Meaningful Digital', ax + 46, ay + 102);
  ctx.fillText('Experiences.', ax + 46, ay + 134);

  // Pill CTA inside artboard
  roundRectPath(ctx, ax + 46, ay + 150, 120, 28, 14);
  ctx.fillStyle = '#171717';
  ctx.fill();
  ctx.fillStyle = '#ffffff';
  ctx.font = '600 12px "Plus Jakarta Sans", sans-serif';
  ctx.fillText('Explore Work →', ax + 62, ay + 168);

  // Artboard Bottom 3 Bento Cards
  const cardW = (aw - 48 - 28) / 3;
  const cardColors = ['#ede9fe', '#e0f2fe', '#fef3c7'];
  const cardTitles = ['Wireframing', 'Prototyping', 'Frontend UI'];
  cardColors.forEach((bg, idx) => {
    const cx = ax + 24 + idx * (cardW + 14);
    const cy = ay + 214;
    const ch = ah - 238;
    roundRectPath(ctx, cx, cy, cardW, ch, 12);
    ctx.fillStyle = '#ffffff';
    ctx.fill();
    ctx.strokeStyle = '#e5e5e5';
    ctx.lineWidth = 1.5;
    ctx.stroke();

    roundRectPath(ctx, cx + 14, cy + 14, cardW - 28, 54, 8);
    ctx.fillStyle = bg;
    ctx.fill();

    ctx.fillStyle = '#171717';
    ctx.font = '700 13px "Plus Jakarta Sans", sans-serif';
    ctx.fillText(cardTitles[idx], cx + 14, cy + 92);

    ctx.fillStyle = '#cbd5e1';
    roundRectPath(ctx, cx + 14, cy + 108, cardW - 44, 8, 4);
    ctx.fill();
    roundRectPath(ctx, cx + 14, cy + 124, cardW - 64, 8, 4);
    ctx.fill();
  });
}

export function drawMobileUiScreen(ctx: CanvasRenderingContext2D, w: number, h: number) {
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(0, 0, w, h);

  // Top status bar
  ctx.fillStyle = '#171717';
  ctx.font = '700 18px "Plus Jakarta Sans", sans-serif';
  ctx.fillText('9:41', 28, 44);

  // Header
  ctx.fillStyle = '#7c3aed';
  ctx.font = '700 15px monospace';
  ctx.fillText('UI PROTOTYPE', 28, 92);

  ctx.fillStyle = '#171717';
  ctx.font = '800 30px "Plus Jakarta Sans", sans-serif';
  ctx.fillText('Studio Flow', 28, 130);

  // Featured Gradient Hero Card
  const cardGrad = ctx.createLinearGradient(28, 158, w - 28, 340);
  cardGrad.addColorStop(0, '#7c3aed');
  cardGrad.addColorStop(1, '#3b82f6');
  roundRectPath(ctx, 28, 158, w - 56, 190, 22);
  ctx.fillStyle = cardGrad;
  ctx.fill();

  ctx.fillStyle = '#ffffff';
  ctx.font = '700 22px "Plus Jakarta Sans", sans-serif';
  ctx.fillText('Design Tokens v2', 50, 225);
  ctx.fillStyle = 'rgba(255,255,255,0.82)';
  ctx.font = '400 16px "Plus Jakarta Sans", sans-serif';
  ctx.fillText('8pt Spacing · Glass UI', 50, 256);

  roundRectPath(ctx, 50, 284, 136, 38, 19);
  ctx.fillStyle = '#ffffff';
  ctx.fill();
  ctx.fillStyle = '#7c3aed';
  ctx.font = '700 15px "Plus Jakarta Sans", sans-serif';
  ctx.fillText('Open Flow', 74, 308);

  // Metric Pills
  for (let i = 0; i < 2; i++) {
    const mx = 28 + i * ((w - 72) / 2 + 16);
    const mw = (w - 72) / 2;
    roundRectPath(ctx, mx, 372, mw, 118, 18);
    ctx.fillStyle = '#f8fafc';
    ctx.fill();
    ctx.strokeStyle = '#e2e8f0';
    ctx.lineWidth = 2;
    ctx.stroke();

    ctx.beginPath();
    ctx.arc(mx + 34, 412, 16, 0, Math.PI * 2);
    ctx.fillStyle = i === 0 ? '#ede9fe' : '#e0f2fe';
    ctx.fill();

    ctx.fillStyle = '#171717';
    ctx.font = '700 18px "Plus Jakarta Sans", sans-serif';
    ctx.fillText(i === 0 ? 'Components' : 'Auto Layout', mx + 20, 462);
  }

  // Bottom Interactive Button
  roundRectPath(ctx, 28, h - 110, w - 56, 60, 18);
  ctx.fillStyle = '#171717';
  ctx.fill();
  ctx.fillStyle = '#ffffff';
  ctx.font = '700 18px "Plus Jakarta Sans", sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('Launch Prototype →', w / 2, h - 74);
  ctx.textAlign = 'left';
}

export function drawMobileWireframeScreen(ctx: CanvasRenderingContext2D, w: number, h: number) {
  ctx.fillStyle = '#f8fafc';
  ctx.fillRect(0, 0, w, h);

  // Blueprint grid
  ctx.strokeStyle = 'rgba(124, 58, 237, 0.08)';
  ctx.lineWidth = 1;
  for (let x = 0; x < w; x += 28) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, h);
    ctx.stroke();
  }
  for (let y = 0; y < h; y += 28) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(w, y);
    ctx.stroke();
  }

  // Wireframe Header
  ctx.fillStyle = '#7c3aed';
  ctx.font = '700 15px monospace';
  ctx.fillText('WIREFRAME // 01', 28, 56);

  // Dashed Hero Placeholder Box
  ctx.setLineDash([8, 6]);
  ctx.strokeStyle = '#7c3aed';
  ctx.lineWidth = 2.5;
  roundRectPath(ctx, 28, 86, w - 56, 175, 16);
  ctx.fillStyle = '#ffffff';
  ctx.fill();
  ctx.stroke();
  ctx.setLineDash([]);

  // Cross diagonals
  ctx.strokeStyle = '#cbd5e1';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(36, 94);
  ctx.lineTo(w - 36, 253);
  ctx.moveTo(w - 36, 94);
  ctx.lineTo(36, 253);
  ctx.stroke();

  // Skeleton Lines
  ctx.fillStyle = '#cbd5e1';
  roundRectPath(ctx, 28, 290, w - 90, 18, 9);
  ctx.fill();
  roundRectPath(ctx, 28, 324, w - 140, 14, 7);
  ctx.fill();

  // 2 Wireframe Cards
  for (let i = 0; i < 2; i++) {
    const cx = 28 + i * ((w - 72) / 2 + 16);
    const cw = (w - 72) / 2;
    roundRectPath(ctx, cx, 368, cw, 128, 14);
    ctx.fillStyle = '#ffffff';
    ctx.fill();
    ctx.strokeStyle = '#94a3b8';
    ctx.lineWidth = 2;
    ctx.stroke();

    roundRectPath(ctx, cx + 16, 386, cw - 32, 54, 8);
    ctx.fillStyle = '#e2e8f0';
    ctx.fill();
    roundRectPath(ctx, cx + 16, 456, cw - 48, 12, 6);
    ctx.fillStyle = '#cbd5e1';
    ctx.fill();
  }

  // CTA Wireframe bar
  roundRectPath(ctx, 28, h - 98, w - 56, 52, 14);
  ctx.fillStyle = '#7c3aed';
  ctx.fill();
  ctx.fillStyle = '#ffffff';
  ctx.font = '700 16px monospace';
  ctx.textAlign = 'center';
  ctx.fillText('[ CTA BUTTON ]', w / 2, h - 66);
  ctx.textAlign = 'left';
}

export function drawCodeEditorScreen(ctx: CanvasRenderingContext2D, w: number, h: number) {
  ctx.fillStyle = '#0b1120';
  ctx.fillRect(0, 0, w, h);

  // Top IDE Tab Bar
  ctx.fillStyle = '#111827';
  ctx.fillRect(0, 0, w, 58);

  const dots = ['#ef4444', '#f59e0b', '#10b981'];
  dots.forEach((c, idx) => {
    ctx.beginPath();
    ctx.arc(28 + idx * 20, 29, 6, 0, Math.PI * 2);
    ctx.fillStyle = c;
    ctx.fill();
  });

  // Active Tab
  roundRectPath(ctx, 108, 12, 175, 46, 8);
  ctx.fillStyle = '#1e293b';
  ctx.fill();
  ctx.fillStyle = '#38bdf8';
  ctx.font = '600 15px monospace';
  ctx.fillText('HeroStudio.tsx', 128, 40);

  // Inactive Tabs
  ctx.fillStyle = '#64748b';
  ctx.fillText('styles.css', 308, 40);
  ctx.fillText('engine.py', 442, 40);

  // Sidebar Explorer
  ctx.fillStyle = '#0f172a';
  ctx.fillRect(0, 58, 145, h - 58);
  ctx.fillStyle = 'rgba(255,255,255,0.06)';
  ctx.fillRect(144, 58, 1, h - 58);

  const files = ['src/', '  components/', '  Hero.tsx', '  Skills.tsx', '  styles.css', '  app.py'];
  files.forEach((f, idx) => {
    ctx.fillStyle = idx === 2 ? '#a78bfa' : '#94a3b8';
    ctx.font = '500 14px monospace';
    ctx.fillText(f, 16, 102 + idx * 34);
  });

  // Active code line highlight
  ctx.fillStyle = 'rgba(124, 58, 237, 0.16)';
  ctx.fillRect(146, 224, w - 146, 34);

  // Syntax-highlighted code lines
  const lines: Array<Array<{ text: string; color: string }>> = [
    [
      { text: 'import ', color: '#c084fc' },
      { text: 'React ', color: '#38bdf8' },
      { text: 'from ', color: '#c084fc' },
      { text: "'react';", color: '#34d399' },
    ],
    [
      { text: 'import ', color: '#c084fc' },
      { text: '* as THREE ', color: '#fbbf24' },
      { text: 'from ', color: '#c084fc' },
      { text: "'three';", color: '#34d399' },
    ],
    [{ text: '', color: '#94a3b8' }],
    [
      { text: 'export const ', color: '#c084fc' },
      { text: 'DesignWorkspace', color: '#38bdf8' },
      { text: ' = () => {', color: '#e2e8f0' },
    ],
    [
      { text: '  const ', color: '#c084fc' },
      { text: '[theme, setTheme]', color: '#fbbf24' },
      { text: " = useState('modern');", color: '#e2e8f0' },
    ],
    [
      { text: '  return (', color: '#c084fc' },
    ],
    [
      { text: '    <section ', color: '#f472b6' },
      { text: 'className=', color: '#38bdf8' },
      { text: '"glass-3d-stage"', color: '#34d399' },
      { text: '>', color: '#f472b6' },
    ],
    [
      { text: '      <Canvas ', color: '#f472b6' },
      { text: 'dpr={[1, 2]} ', color: '#fbbf24' },
      { text: 'shadows />', color: '#f472b6' },
    ],
    [
      { text: '    </section>', color: '#f472b6' },
    ],
    [{ text: '  );', color: '#e2e8f0' }],
    [{ text: '};', color: '#e2e8f0' }],
  ];

  lines.forEach((tokens, lineIdx) => {
    const y = 104 + lineIdx * 34;
    // Line number
    ctx.fillStyle = '#475569';
    ctx.font = '500 15px monospace';
    ctx.fillText(String(lineIdx + 1).padStart(2, ' '), 164, y);

    let xCursor = 204;
    tokens.forEach((tok) => {
      ctx.fillStyle = tok.color;
      ctx.font = '600 15px monospace';
      ctx.fillText(tok.text, xCursor, y);
      xCursor += ctx.measureText(tok.text).width;
    });
  });
}

export function drawWebsitePreviewScreen(ctx: CanvasRenderingContext2D, w: number, h: number) {
  ctx.fillStyle = '#fafaf8';
  ctx.fillRect(0, 0, w, h);

  // Browser bar
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(0, 0, w, 46);
  ctx.fillStyle = '#e5e5e5';
  ctx.fillRect(0, 45, w, 1);

  roundRectPath(ctx, 130, 10, w - 260, 26, 13);
  ctx.fillStyle = '#f1f5f9';
  ctx.fill();
  ctx.fillStyle = '#64748b';
  ctx.font = '500 13px monospace';
  ctx.textAlign = 'center';
  ctx.fillText('https://bhavya.design', w / 2, 27);
  ctx.textAlign = 'left';

  // Hero split
  ctx.fillStyle = '#171717';
  ctx.font = '800 32px "Plus Jakarta Sans", sans-serif';
  ctx.fillText('UI/UX & Frontend', 44, 128);
  ctx.fillStyle = '#7c3aed';
  ctx.fillText('Crafted in 3D.', 44, 168);

  ctx.fillStyle = '#64748b';
  ctx.font = '400 15px "Plus Jakarta Sans", sans-serif';
  ctx.fillText('Responsive interfaces with HTML, CSS, JS & React.', 44, 204);

  roundRectPath(ctx, 44, 228, 148, 40, 20);
  ctx.fillStyle = '#171717';
  ctx.fill();
  ctx.fillStyle = '#ffffff';
  ctx.font = '600 14px "Plus Jakarta Sans", sans-serif';
  ctx.fillText('View Projects', 68, 253);

  // Right visual card
  const grad = ctx.createLinearGradient(w - 280, 86, w - 44, 286);
  grad.addColorStop(0, '#7c3aed');
  grad.addColorStop(1, '#06b6d4');
  roundRectPath(ctx, w - 290, 82, 246, 198, 18);
  ctx.fillStyle = grad;
  ctx.fill();

  ctx.fillStyle = '#ffffff';
  ctx.font = '700 20px monospace';
  ctx.fillText('<React />', w - 246, 178);
  ctx.font = '500 13px monospace';
  ctx.fillStyle = 'rgba(255,255,255,0.85)';
  ctx.fillText('Interactive Web App', w - 246, 204);

  // Bottom 3 feature cards
  const cw = (w - 88 - 32) / 3;
  ['HTML5 & CSS3', 'TypeScript / JS', 'Python & AI'].forEach((title, idx) => {
    const cx = 44 + idx * (cw + 16);
    roundRectPath(ctx, cx, 310, cw, 120, 14);
    ctx.fillStyle = '#ffffff';
    ctx.fill();
    ctx.strokeStyle = '#e5e5e5';
    ctx.lineWidth = 2;
    ctx.stroke();

    roundRectPath(ctx, cx + 16, 326, 36, 10, 5);
    ctx.fillStyle = idx === 0 ? '#e34f26' : idx === 1 ? '#7c3aed' : '#06b6d4';
    ctx.fill();

    ctx.fillStyle = '#171717';
    ctx.font = '700 16px "Plus Jakarta Sans", sans-serif';
    ctx.fillText(title, cx + 16, 370);
    ctx.fillStyle = '#94a3b8';
    ctx.font = '400 13px "Plus Jakarta Sans", sans-serif';
    ctx.fillText('Production ready', cx + 16, 396);
  });
}

export function drawTypographySpecimen(ctx: CanvasRenderingContext2D, w: number, h: number) {
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(0, 0, w, h);

  ctx.strokeStyle = '#e5e5e5';
  ctx.lineWidth = 4;
  ctx.strokeRect(2, 2, w - 4, h - 4);

  ctx.fillStyle = '#7c3aed';
  ctx.font = '700 18px monospace';
  ctx.fillText('TYPOGRAPHY', 24, 38);

  ctx.fillStyle = '#171717';
  ctx.font = '800 96px "Plus Jakarta Sans", sans-serif';
  ctx.fillText('Aa', 24, 146);

  ctx.fillStyle = '#64748b';
  ctx.font = '600 18px "Plus Jakarta Sans", sans-serif';
  ctx.fillText('Plus Jakarta Sans', 24, 190);
  ctx.font = '500 15px monospace';
  ctx.fillText('400 · 600 · 800', 24, 218);
}

export type TechBadgeKind = 'HTML' | 'CSS' | 'JS' | 'PYTHON' | 'REACT';

export function drawTechBadgeTexture(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  kind: TechBadgeKind
) {
  const palette: Record<TechBadgeKind, { bg: string; fg: string; label: string; sub: string }> = {
    HTML: { bg: '#e34f26', fg: '#ffffff', label: '<HTML>', sub: 'Semantic' },
    CSS: { bg: '#1572b6', fg: '#ffffff', label: '{CSS}', sub: 'Grid/Flex' },
    JS: { bg: '#f7df1e', fg: '#171717', label: 'JS', sub: 'ES6+' },
    PYTHON: { bg: '#306998', fg: '#ffd43b', label: 'Py', sub: 'Python' },
    REACT: { bg: '#0f172a', fg: '#61dafb', label: 'React', sub: 'UI Lib' },
  };

  const cfg = palette[kind];
  ctx.fillStyle = cfg.bg;
  ctx.fillRect(0, 0, w, h);

  // Subtle inner highlight ring
  ctx.strokeStyle = 'rgba(255,255,255,0.22)';
  ctx.lineWidth = 8;
  roundRectPath(ctx, 14, 14, w - 28, h - 28, 28);
  ctx.stroke();

  ctx.fillStyle = cfg.fg;
  ctx.textAlign = 'center';
  ctx.font =
    kind === 'JS' || kind === 'PYTHON'
      ? '800 84px "Plus Jakarta Sans", sans-serif'
      : '800 54px monospace';
  ctx.fillText(cfg.label, w / 2, h / 2 + 12);

  ctx.font = '600 22px "Plus Jakarta Sans", sans-serif';
  ctx.globalAlpha = 0.85;
  ctx.fillText(cfg.sub, w / 2, h - 38);
  ctx.globalAlpha = 1;
  ctx.textAlign = 'left';
}

export function drawContactShadowTexture(ctx: CanvasRenderingContext2D, w: number, h: number) {
  const grad = ctx.createRadialGradient(w / 2, h / 2, 10, w / 2, h / 2, w / 2);
  grad.addColorStop(0, 'rgba(23, 23, 23, 0.24)');
  grad.addColorStop(0.5, 'rgba(124, 58, 237, 0.08)');
  grad.addColorStop(1, 'rgba(23, 23, 23, 0.0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, w, h);
}
