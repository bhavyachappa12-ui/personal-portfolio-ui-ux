import { jsPDF } from 'jspdf';
import { personalInfo } from '../data/config';
import { projects } from '../data/projects';
import { skillCategories } from '../data/skills';

const sanitizePdfText = (text: string): string =>
  text
    .replace(/\u20B9\s*/g, 'Rs. ')
    .replace(/[\u2013\u2014]/g, '-')
    .replace(/[\u2018\u2019]/g, "'")
    .replace(/[\u201C\u201D]/g, '"')
    .replace(/\u2192/g, '->')
    .replace(/\u00D7/g, 'x')
    .replace(/\u00B7/g, '|')
    .replace(/\u2022/g, '-');

const formatUrlLabel = (url: string): string =>
  url.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '');

// Refined monochrome charcoal & slate palette for a classic, ATS-friendly resume
const COLORS = {
  ink: [17, 24, 39] as const, // #111827
  accent: [31, 41, 55] as const, // #1F2937
  accentSoft: [243, 244, 246] as const, // #F3F4F6
  accentBorder: [209, 213, 219] as const, // #D1D5DB
  body: [55, 65, 81] as const, // #374151
  muted: [107, 114, 128] as const, // #6B7280
  border: [229, 231, 235] as const, // #E5E7EB
  sidebarBg: [249, 250, 251] as const, // #F9FAFB
  emerald: [55, 65, 81] as const, // #374151 (neutral slate)
  emeraldSoft: [243, 244, 246] as const, // #F3F4F6 (neutral pill)
  white: [255, 255, 255] as const,
};

export const RESUME_SUMMARY =
  'B.Tech 3rd-year Computer Science and Engineering student at Jawaharlal Nehru Technological University Gurajada Vizianagaram (JNTUGV), specializing in UI/UX & product design, AI-assisted UX workflows, and responsive web development. Experienced in Figma, wireframing, prototyping, HTML/CSS, JavaScript, and React to build intuitive, real-world digital experiences.';

export const EXPERIENCES = [
  {
    title: 'UI/UX Designer Intern',
    organization: 'CodSoft',
    period: 'June 2026 - July 2026',
    type: 'Internship',
    description:
      'Gained practical experience in UI design, structured design workflows, and user-focused digital solutions.',
    highlights: [
      'Created low- and high-fidelity wireframes using Figma.',
      'Participated in UI feedback sessions and iterative visual enhancements.',
      'Applied consistent auto-layout component guidelines.',
    ],
  },
  {
    title: 'UI/UX Design with AI',
    organization: 'Internshala',
    period: 'Completed',
    type: 'Training',
    description:
      'Completed focused training on AI-assisted UI/UX workflows from ideation through UX copy and research synthesis.',
    highlights: [
      'Explored generative AI tools for rapid wireframing and user flows.',
      'Applied prompt techniques for asset ideation and UX microcopy.',
      'Synthesized research insights with AI assistance to accelerate iteration.',
    ],
  },
];

export const PROJECT_BULLETS: Record<string, string[]> = {
  'raitu-vedika': [
    'Bilingual (Telugu & English) cooperative agritech portal enabling AP farmers to rent, list, and coordinate farm machinery.',
    'Designed smart keyword, district, and budget filtering (Rs. 500-10,000), Coop-Credit tracking, rental ledger, and Telugu/Tenglish/English owner chat.',
  ],
  nyx: [
    '16-screen cosmetics shopping flow in Figma from splash, sign-up, and OTP verification through checkout and barcode confirmation.',
    'Includes flash sale filters, shade swatches, wishlist, cart state updates, and notifications.',
  ],
  'finance-app': [
    'First UI/UX design project: 4-step money transfer flow evolving from grayscale low-fidelity wireframes to electric-blue high-fidelity UI.',
    'Covers Login, Dashboard balance view, Transfer Money form, and celebratory Payment Successful confirmation.',
  ],
  'email-template': [
    'Responsive auto-layout newsletter system in Figma with high-contrast hero header, highlights box, CTA, and 3-column feature grid.',
    'Structured for strong scannability and mobile inbox readability.',
  ],
};

export const PROCESS_STEPS = [
  { num: '01', label: 'Understand' },
  { num: '02', label: 'Research' },
  { num: '03', label: 'Ideate' },
  { num: '04', label: 'Wireframe' },
  { num: '05', label: 'Prototype' },
  { num: '06', label: 'Improve' },
];

export const STRENGTHS = [
  { title: 'Creative Thinker', desc: 'Translating concepts into clear visual stories' },
  { title: 'Problem Solver', desc: 'Reducing friction with user-centered thinking' },
  { title: 'Detail-Oriented', desc: 'Consistent spacing, type, and hierarchy' },
  { title: 'Always Learning', desc: 'Exploring modern UI trends and AI workflows' },
];

export const RESUME_FILENAME = 'Chappa-Naga-Venkata-Bhavya-Resume.pdf';

function buildResumeDoc(): jsPDF {
  const doc = new jsPDF({
    orientation: 'portrait',
    unit: 'mm',
    format: 'a4',
    compress: true,
  });

  doc.setProperties({
    title: `${personalInfo.name} - UI/UX & Product Designer, AI-Assisted UX & Web Developer Resume`,
    subject: 'Curriculum Vitae - UI/UX, Product Design, AI-Assisted UX & Web Development',
    author: personalInfo.name,
    keywords: 'UI/UX Designer, Product Designer, AI-Assisted UX, Web Developer, Figma, React, Wireframing, Prototyping, Resume',
  });

  const pageWidth = 210;
  const pageHeight = 297;
  const marginX = 14;
  const contentWidth = pageWidth - marginX * 2; // 182mm

  // Minimal charcoal top rule
  doc.setFillColor(...COLORS.ink);
  doc.rect(0, 0, pageWidth, 2.6, 'F');

  // Clean white header band
  doc.setFillColor(...COLORS.white);
  doc.rect(0, 2.6, pageWidth, 38.4, 'F');

  // Header Left: Identity
  const headerLeftWidth = 114;
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(17.5);
  doc.setTextColor(...COLORS.ink);
  const nameLines = doc.splitTextToSize(sanitizePdfText(personalInfo.name), headerLeftWidth);
  doc.text(nameLines, marginX, 14.5);

  const afterNameY = 14.5 + (nameLines.length - 1) * 6.5;

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.6);
  doc.setTextColor(...COLORS.body);
  const titleLines = doc.splitTextToSize(sanitizePdfText(personalInfo.title), headerLeftWidth);
  doc.text(titleLines, marginX, afterNameY + 5.6);

  const afterTitleY = afterNameY + 5.6 + (titleLines.length - 1) * 3.8;
  doc.setFont('helvetica', 'italic');
  doc.setFontSize(8.2);
  doc.setTextColor(...COLORS.muted);
  doc.text(sanitizePdfText(personalInfo.tagline), marginX, afterTitleY + 5.2);

  // Header Right: Contact & clickable links
  const rightX = pageWidth - marginX;
  let cy = 12.8;
  const contactItems: Array<{ label: string; url?: string }> = [
    { label: personalInfo.email, url: `mailto:${personalInfo.email}` },
    { label: personalInfo.location },
    { label: formatUrlLabel(personalInfo.socials.linkedin), url: personalInfo.socials.linkedin },
    { label: formatUrlLabel(personalInfo.socials.github), url: personalInfo.socials.github },
    { label: formatUrlLabel(personalInfo.socials.figma), url: personalInfo.socials.figma },
  ];

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(7.8);

  for (const item of contactItems) {
    const label = sanitizePdfText(item.label);
    if (item.url) {
      doc.setTextColor(...COLORS.ink);
      doc.textWithLink(label, rightX, cy, { url: item.url, align: 'right' });
      const tw = doc.getTextWidth(label);
      doc.setDrawColor(...COLORS.accentBorder);
      doc.setLineWidth(0.2);
      doc.line(rightX - tw, cy + 0.7, rightX, cy + 0.7);
    } else {
      doc.setTextColor(...COLORS.muted);
      doc.text(label, rightX, cy, { align: 'right' });
    }
    cy += 4.9;
  }

  // Divider beneath header
  doc.setDrawColor(...COLORS.border);
  doc.setLineWidth(0.35);
  doc.line(0, 41, pageWidth, 41);

  // Professional Summary strip
  let y = 47.5;
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8.2);
  doc.setTextColor(...COLORS.accent);
  doc.text('SUMMARY', marginX, y);
  doc.setDrawColor(...COLORS.accent);
  doc.setLineWidth(0.6);
  doc.line(marginX + 16.5, y - 1, marginX + 26, y - 1);

  y += 4.8;
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.6);
  doc.setTextColor(...COLORS.body);
  const summaryText = sanitizePdfText(RESUME_SUMMARY);
  const summaryLines = doc.splitTextToSize(summaryText, contentWidth);
  doc.text(summaryLines, marginX, y, { lineHeightFactor: 1.38 });
  y += summaryLines.length * 4.1 + 3.5;

  // Light rule before 2-column grid
  doc.setDrawColor(...COLORS.border);
  doc.setLineWidth(0.3);
  doc.line(marginX, y, pageWidth - marginX, y);

  const columnsTop = y + 5.5;

  // Column Geometry
  const leftX = marginX;
  const leftWidth = 114;
  const gutter = 8;
  const rightColX = leftX + leftWidth + gutter; // 136mm
  const rightColWidth = pageWidth - marginX - rightColX; // 60mm

  // Clean vertical hairline divider separating main column & sidebar (no heavy box)
  const footerTop = 283;
  doc.setDrawColor(...COLORS.border);
  doc.setLineWidth(0.3);
  doc.line(rightColX - 4, columnsTop, rightColX - 4, footerTop - 3);

  // Helper: Draw section title
  const drawSectionHeading = (title: string, x: number, yPos: number, width: number) => {
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8.4);
    doc.setTextColor(...COLORS.accent);
    doc.text(title.toUpperCase(), x, yPos);
    doc.setDrawColor(...COLORS.accentBorder);
    doc.setLineWidth(0.35);
    doc.line(x, yPos + 1.8, x + width, yPos + 1.8);
    return yPos + 6.4;
  };

  // =========================================================
  // LEFT COLUMN: EXPERIENCE & PROJECTS
  // =========================================================
  let ly = drawSectionHeading('Experience & Training', leftX, columnsTop + 2, leftWidth);

  for (const exp of EXPERIENCES) {
    // Role + Organization on left, Period on right
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9.4);
    doc.setTextColor(...COLORS.ink);
    doc.text(sanitizePdfText(exp.title), leftX, ly);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7.6);
    doc.setTextColor(...COLORS.muted);
    doc.text(sanitizePdfText(exp.period), leftX + leftWidth, ly, { align: 'right' });
    ly += 4.1;

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8.1);
    doc.setTextColor(...COLORS.accent);
    doc.text(sanitizePdfText(`${exp.organization}  |  ${exp.type}`), leftX, ly);
    ly += 4.2;

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8);
    doc.setTextColor(...COLORS.body);
    const descLines = doc.splitTextToSize(sanitizePdfText(exp.description), leftWidth);
    doc.text(descLines, leftX, ly, { lineHeightFactor: 1.32 });
    ly += descLines.length * 3.6 + 1.2;

    for (const h of exp.highlights) {
      doc.setFillColor(...COLORS.accent);
      doc.circle(leftX + 1.2, ly - 1.1, 0.55, 'F');
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(7.8);
      doc.setTextColor(...COLORS.body);
      const hLines = doc.splitTextToSize(sanitizePdfText(h), leftWidth - 4.2);
      doc.text(hLines, leftX + 3.6, ly, { lineHeightFactor: 1.3 });
      ly += hLines.length * 3.55 + 0.5;
    }

    ly += 3.6;
  }

  // Selected Projects (ordered with completed live project Raitu Vedika first)
  ly += 1.5;
  ly = drawSectionHeading('Selected Projects', leftX, ly, leftWidth);

  const orderedProjects = [
    ...projects.filter((p) => p.id === 'raitu-vedika'),
    ...projects.filter((p) => p.id !== 'raitu-vedika'),
  ];

  for (const project of orderedProjects) {
    // Card-like left accent bar
    const startY = ly - 2.6;

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9.4);
    doc.setTextColor(...COLORS.ink);
    const projName = sanitizePdfText(project.name);
    doc.text(projName, leftX + 3, ly);

    // Optional Completed status tag next to title
    let nextTagX = leftX + 3 + doc.getTextWidth(projName) + 2.5;
    if (project.status === 'Completed') {
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(6.6);
      const badgeLabel = 'COMPLETED';
      const badgeW = doc.getTextWidth(badgeLabel) + 3.4;
      doc.setFillColor(...COLORS.emeraldSoft);
      doc.roundedRect(nextTagX, ly - 2.7, badgeW, 3.6, 0.9, 0.9, 'F');
      doc.setTextColor(...COLORS.emerald);
      doc.text(badgeLabel, nextTagX + 1.7, ly - 0.15);
      nextTagX += badgeW + 2;
    }

    // Role right-aligned
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7.4);
    doc.setTextColor(...COLORS.muted);
    doc.text(sanitizePdfText(project.role), leftX + leftWidth, ly, { align: 'right' });
    ly += 3.9;

    // Category + clickable live URL
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7.6);
    doc.setTextColor(...COLORS.accent);
    const catText = sanitizePdfText(project.category);
    doc.text(catText, leftX + 3, ly);

    if (project.liveUrl) {
      const liveLabel = formatUrlLabel(project.liveUrl);
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(7.2);
      doc.setTextColor(...COLORS.emerald);
      doc.textWithLink(liveLabel, leftX + leftWidth, ly, {
        url: project.liveUrl,
        align: 'right',
      });
    } else if (project.figmaUrl) {
      const figmaShortLabel = project.figmaLabel?.includes('Prototype')
        ? 'Figma Prototype'
        : 'Figma (Dev Mode)';
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(7.2);
      doc.setTextColor(...COLORS.emerald);
      doc.textWithLink(figmaShortLabel, leftX + leftWidth, ly, {
        url: project.figmaUrl,
        align: 'right',
      });
      const tw = doc.getTextWidth(figmaShortLabel);
      doc.setDrawColor(...COLORS.accentBorder);
      doc.setLineWidth(0.2);
      doc.line(leftX + leftWidth - tw, ly + 0.6, leftX + leftWidth, ly + 0.6);
    }
    ly += 3.9;

    // Project bullets
    const bullets = PROJECT_BULLETS[project.id] ?? [project.description];
    for (const b of bullets) {
      doc.setFillColor(...COLORS.muted);
      doc.circle(leftX + 4.2, ly - 1.05, 0.45, 'F');
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(7.8);
      doc.setTextColor(...COLORS.body);
      const bLines = doc.splitTextToSize(sanitizePdfText(b), leftWidth - 7);
      doc.text(bLines, leftX + 6.5, ly, { lineHeightFactor: 1.3 });
      ly += bLines.length * 3.55 + 0.5;
    }

    // Tools line
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(7.1);
    doc.setTextColor(...COLORS.muted);
    const toolsText = sanitizePdfText(`Tools: ${project.tools.join(', ')}`);
    const toolLines = doc.splitTextToSize(toolsText, leftWidth - 3.5);
    doc.text(toolLines, leftX + 3, ly + 0.6);
    ly += toolLines.length * 3.2 + 0.6;

    // Subtle vertical accent bar along this project entry
    const barColor = project.status === 'Completed' ? COLORS.emerald : COLORS.accentBorder;
    doc.setFillColor(barColor[0], barColor[1], barColor[2]);
    doc.rect(leftX, startY, 0.9, ly - startY - 1.5, 'F');

    ly += 4.3;
  }

  // =========================================================
  // RIGHT SIDEBAR: EDUCATION, SKILLS, PROCESS, STRENGTHS
  // =========================================================
  let ry = drawSectionHeading('Education', rightColX, columnsTop + 2, rightColWidth);

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8.5);
  doc.setTextColor(...COLORS.ink);
  const degreeLines = doc.splitTextToSize('B.Tech - Computer Science & Engineering', rightColWidth);
  doc.text(degreeLines, rightColX, ry, { lineHeightFactor: 1.28 });
  ry += degreeLines.length * 3.8 + 0.4;

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(7.6);
  doc.setTextColor(...COLORS.accent);
  const uniLines = doc.splitTextToSize(
    'Jawaharlal Nehru Technological University Gurajada Vizianagaram',
    rightColWidth
  );
  doc.text(uniLines, rightColX, ry, { lineHeightFactor: 1.28 });
  ry += uniLines.length * 3.45 + 0.8;

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(7.4);
  doc.setTextColor(...COLORS.muted);
  doc.text('2024 - 2028  |  Vizianagaram, AP', rightColX, ry);
  ry += 3.5;

  doc.setFont('helvetica', 'italic');
  doc.setFontSize(7.3);
  doc.setTextColor(...COLORS.emerald);
  doc.text('Currently Pursuing (3rd Year)', rightColX, ry);
  ry += 4.2;

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(7.2);
  doc.setTextColor(...COLORS.body);
  const eduFocusLines = doc.splitTextToSize(
    'Focus: Algorithms, Web Technologies, Human-Computer Interaction & Design Thinking.',
    rightColWidth
  );
  doc.text(eduFocusLines, rightColX, ry, { lineHeightFactor: 1.3 });
  ry += eduFocusLines.length * 3.35 + 6;

  // Skills & Tools
  ry = drawSectionHeading('Skills & Tools', rightColX, ry, rightColWidth);

  for (const cat of skillCategories) {
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(7.5);
    doc.setTextColor(...COLORS.ink);
    doc.text(sanitizePdfText(cat.title), rightColX, ry);
    ry += 3.7;

    // Render compact wrapped skill chips
    let cx = rightColX;
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7);
    const chipHeight = 4.6;
    const chipGapX = 1.6;
    const chipGapY = 1.5;

    for (const skill of cat.skills) {
      const label = sanitizePdfText(skill.name);
      const chipWidth = Math.min(doc.getTextWidth(label) + 4.2, rightColWidth);

      if (cx + chipWidth > rightColX + rightColWidth + 0.1) {
        cx = rightColX;
        ry += chipHeight + chipGapY;
      }

      doc.setFillColor(...COLORS.white);
      doc.setDrawColor(...COLORS.border);
      doc.setLineWidth(0.2);
      doc.roundedRect(cx, ry - 3.2, chipWidth, chipHeight, 1.1, 1.1, 'FD');

      doc.setTextColor(...COLORS.body);
      doc.text(label, cx + 2.1, ry - 0.15);
      cx += chipWidth + chipGapX;
    }

    ry += chipHeight + 3.2;
  }

  ry += 2.5;

  // Design Process
  ry = drawSectionHeading('Design Process', rightColX, ry, rightColWidth);

  const stepCols = 2;
  const stepW = (rightColWidth - 2.4) / stepCols;
  for (let i = 0; i < PROCESS_STEPS.length; i++) {
    const step = PROCESS_STEPS[i];
    const col = i % stepCols;
    const row = Math.floor(i / stepCols);
    const sx = rightColX + col * (stepW + 2.4);
    const sy = ry + row * 6.4;

    doc.setFillColor(...COLORS.accentSoft);
    doc.setDrawColor(...COLORS.accentBorder);
    doc.setLineWidth(0.18);
    doc.roundedRect(sx, sy - 3.4, stepW, 5.1, 1, 1, 'FD');

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(6.6);
    doc.setTextColor(...COLORS.accent);
    doc.text(step.num, sx + 1.8, sy - 0.1);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7);
    doc.setTextColor(...COLORS.ink);
    doc.text(step.label, sx + 6.5, sy - 0.1);
  }
  ry += Math.ceil(PROCESS_STEPS.length / stepCols) * 6.4 + 4.8;

  // Core Strengths
  ry = drawSectionHeading('Core Strengths', rightColX, ry, rightColWidth);

  for (const s of STRENGTHS) {
    doc.setFillColor(...COLORS.accent);
    doc.circle(rightColX + 1.1, ry - 1, 0.5, 'F');
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(7.4);
    doc.setTextColor(...COLORS.ink);
    doc.text(s.title, rightColX + 3.2, ry);
    ry += 3.2;

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(6.9);
    doc.setTextColor(...COLORS.muted);
    const sDesc = doc.splitTextToSize(sanitizePdfText(s.desc), rightColWidth - 3.2);
    doc.text(sDesc, rightColX + 3.2, ry, { lineHeightFactor: 1.25 });
    ry += sDesc.length * 3.1 + 2.1;
  }

  // Footer
  doc.setDrawColor(...COLORS.border);
  doc.setLineWidth(0.25);
  doc.line(marginX, footerTop, pageWidth - marginX, footerTop);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(7.2);
  doc.setTextColor(...COLORS.muted);
  doc.text(sanitizePdfText(`${personalInfo.name}  |  ${personalInfo.title}`), marginX, pageHeight - 8.5);
  doc.textWithLink(
    personalInfo.email,
    pageWidth - marginX,
    pageHeight - 8.5,
    { url: `mailto:${personalInfo.email}`, align: 'right' }
  );

  return doc;
}

export async function generateResumePdf(): Promise<void> {
  const doc = buildResumeDoc();
  doc.save(RESUME_FILENAME);
}

export function createResumePdfBlobUrl(): string {
  const doc = buildResumeDoc();
  const blob = doc.output('blob');
  return URL.createObjectURL(blob);
}
