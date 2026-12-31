'use strict';
const fs = require('fs');
const path = require('path');

const OUT_DIR = __dirname;
const ASSETS_DIR = path.join(OUT_DIR, 'assets');
fs.mkdirSync(ASSETS_DIR, { recursive: true });

// ── Profile & Projects Data (edit here and re-run `node generate.cjs`) ────────
const PROFILE_LINKS = [
  { id: 'web',      label: 'jcrdev.me', href: 'https://jcrdev.me' },
  { id: 'linkedin', label: 'linkedin',  href: 'https://www.linkedin.com/in/john-carl-ramirez-334a3b362' },
  { id: 'email',    label: 'email',     href: 'mailto:johncarl.ramirez.dev@gmail.com' },
  { id: 'contact',  label: 'contact',   href: 'https://jcrdev.me/contact' },
];

const PROJECTS = [
  {
    id: 'steady',
    perms: 'drwxr-xr-x',
    status: 'live',
    name: 'steady/',
    summary: 'University counseling platform with SQL RLS',
    stack: 'next.js · supabase · pg',
    href: 'https://steady-system.jcrdev.me',
  },
  {
    id: 'barangai',
    perms: 'drwxr-xr-x',
    status: 'live',
    name: 'barangai/',
    summary: 'SMS barangay dispatch with local Ollama AI',
    stack: 'next.js · ollama · sms',
    href: 'https://barangai.jcrdev.me',
  },
  {
    id: 'vidpipe',
    perms: 'drwxr-xr-x',
    status: 'wip',
    name: 'vidpipe/',
    summary: '4-agent tmux pipeline for 9:16 3D videos',
    stack: 'tmux · blender · remotion',
    href: null,
  },
  {
    id: 'agriova',
    perms: 'drwxr-xr-x',
    status: 'wip',
    name: 'agriova/',
    summary: 'Offline farm ledger with on-device Llama AI',
    stack: 'expo · sqlite · llama.rn',
    href: null,
  },
  {
    id: 'trailventure',
    perms: 'drwxr-xr-x',
    status: 'wip',
    name: 'trailventure/',
    summary: 'Booking engine with price holds & webhooks',
    stack: 'next.js · django · redis',
    href: null,
  },
  {
    id: 'fresco-grow-labs',
    perms: 'drwxr-xr-x',
    status: 'wip',
    name: 'fresco-labs/',
    summary: 'Grow-bag temp, rain & soil moisture tracker',
    stack: 'next.js · esp32',
    href: null,
  },
  {
    id: 'crm-system',
    perms: 'drwxr-xr-x',
    status: 'wip',
    name: 'crm-system/',
    summary: 'Lead pipelines, activity logs & RBAC CRM',
    stack: 'next.js · pg · rbac',
    href: null,
  },
  {
    id: 'modular-lms',
    perms: 'drwxr-xr-x',
    status: 'wip',
    name: 'modular-lms/',
    summary: 'Offline-first university LMS & term modules',
    stack: 'next.js · pwa · sync',
    href: null,
  },
];

// ── Theme Palettes (GitHub Dark & GitHub Light) ───────────────────────────────
const THEMES = {
  dark: {
    bg: '#0d1117',
    rowAlt: '#11161d',
    bar: '#161b22',
    border: '#30363d',
    title: '#8b949e',
    ascii: '#58a6ff',
    asciiDim: '#30363d',
    prompt: '#3fb950',
    cmd: '#e6edf3',
    heading: '#e6edf3',
    rule: '#30363d',
    key: '#ffa657',
    dots: '#484f58',
    val: '#c9d1d9',
    accent: '#79c0ff',
    ok: '#3fb950',
    wip: '#d29922',
    muted: '#8b949e',
    dim: '#484f58',
    cursor: '#58a6ff',
  },
  light: {
    bg: '#ffffff',
    rowAlt: '#f6f8fa',
    bar: '#f6f8fa',
    border: '#d0d7de',
    title: '#57606a',
    ascii: '#0969da',
    asciiDim: '#d0d7de',
    prompt: '#1a7f37',
    cmd: '#1f2328',
    heading: '#1f2328',
    rule: '#d0d7de',
    key: '#bc4c00',
    dots: '#afb8c1',
    val: '#24292f',
    accent: '#0969da',
    ok: '#1a7f37',
    wip: '#9a6700',
    muted: '#57606a',
    dim: '#8c959f',
    cursor: '#0969da',
  },
};

const FONT_STACK = "ui-monospace, 'SFMono-Regular', 'JetBrains Mono', 'Cascadia Code', Consolas, 'Liberation Mono', Menlo, monospace";

function esc(s) {
  return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

function baseStyle(t, fontSize = 13.5) {
  return `
    text, tspan { font-family: ${FONT_STACK}; font-size: ${fontSize}px; white-space: pre; }
    .title { fill: ${t.title}; font-size: 12px; }
    .ascii { fill: ${t.ascii}; }
    .ascii-dim { fill: ${t.asciiDim}; }
    .prompt { fill: ${t.prompt}; font-weight: 700; }
    .cmd { fill: ${t.cmd}; }
    .heading { fill: ${t.heading}; font-weight: 700; }
    .rule { fill: ${t.rule}; }
    .key { fill: ${t.key}; font-weight: 600; }
    .dots { fill: ${t.dots}; }
    .val { fill: ${t.val}; }
    .accent { fill: ${t.accent}; }
    .accent-b { fill: ${t.accent}; font-weight: 700; }
    .ok { fill: ${t.ok}; }
    .wip { fill: ${t.wip}; }
    .muted { fill: ${t.muted}; }
    .dim { fill: ${t.dim}; }
    .cursor { fill: ${t.cursor}; animation: blink 1.1s steps(1, end) infinite; }
    @keyframes blink { 0%, 50% { opacity: 1; } 50.01%, 100% { opacity: 0; } }
  `;
}

// ── Terminal 1: Profile Main Body (880 x 390, open bottom edge for link dock) ─
function renderProfileTop(themeName) {
  const t = THEMES[themeName];
  const W = 880, H = 390;

  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" preserveAspectRatio="none" role="img" aria-label="John Carl Ramirez — Terminal Profile">
  <style>${baseStyle(t, 13.5)}</style>

  <!-- Frame (top rounded, flat bottom to fuse seamlessly with link dock) -->
  <path d="M 0.5 ${H} L 0.5 10.5 Q 0.5 0.5 10.5 0.5 L ${W - 10.5} 0.5 Q ${W - 0.5} 0.5 ${W - 0.5} 10.5 L ${W - 0.5} ${H} Z" fill="${t.bg}"/>
  <path d="M 1 10.5 Q 1 1 10.5 1 L ${W - 10.5} 1 Q ${W - 1} 1 ${W - 1} 10.5 L ${W - 1} 34 L 1 34 Z" fill="${t.bar}"/>
  <path d="M 0.5 ${H} L 0.5 10.5 Q 0.5 0.5 10.5 0.5 L ${W - 10.5} 0.5 Q ${W - 0.5} 0.5 ${W - 0.5} 10.5 L ${W - 0.5} ${H}" fill="none" stroke="${t.border}" stroke-width="1"/>
  <line x1="1" y1="34" x2="${W - 1}" y2="34" stroke="${t.border}" stroke-width="1"/>

  <!-- Window Controls & Title -->
  <circle cx="20" cy="17.5" r="5.5" fill="#ff5f56"/>
  <circle cx="38" cy="17.5" r="5.5" fill="#ffbd2e"/>
  <circle cx="56" cy="17.5" r="5.5" fill="#27c93f"/>
  <text x="${W / 2}" y="21.5" text-anchor="middle" class="title">cjohnramirez@cdo: ~ — zsh</text>

  <!-- Command Prompt -->
  <text x="24" y="64"><tspan class="prompt">cjohnramirez@cdo</tspan><tspan class="muted">:</tspan><tspan class="accent">~</tspan><tspan class="muted">$ </tspan><tspan class="cmd">neofetch --profile</tspan></text>

  <!-- Left Column: ASCII Monogram & Identity -->
  <text x="24" y="104" class="ascii">
    <tspan x="24" y="104">     ██╗  ██████╗ ██████╗ </tspan>
    <tspan x="24" y="122">     ██║ ██╔════╝ ██╔══██╗</tspan>
    <tspan x="24" y="140">     ██║ ██║      ██████╔╝</tspan>
    <tspan x="24" y="158">██   ██║ ██║      ██╔══██╗</tspan>
    <tspan x="24" y="176">╚█████╔╝ ╚██████╗ ██║  ██║</tspan>
    <tspan x="24" y="194"> ╚════╝   ╚═════╝ ╚═╝  ╚═╝</tspan>
  </text>
  <text x="24" y="224" class="ascii-dim">──────────────────────────</text>
  <text x="24" y="252" class="val">Design engineer for</text>
  <text x="24" y="272" class="val">production systems</text>
  <text x="24" y="304" class="muted">Cagayan de Oro, PH</text>
  <text x="24" y="324" class="muted">BSCS · USTP-CDO</text>

  <!-- Right Column: System Info -->
  <text x="284" y="104"><tspan class="heading">johncarl.ramirez.dev</tspan><tspan class="muted">@</tspan><tspan class="accent">gmail.com</tspan></text>
  <text x="284" y="122" class="rule">────────────────────────────────────────────────────────────────</text>

  <text x="284" y="146"><tspan class="key">Role</tspan><tspan class="dots"> ........... </tspan><tspan class="val">Full-Stack Dev · Researcher · Brand Designer</tspan></text>
  <text x="284" y="168"><tspan class="key">Prev</tspan><tspan class="dots"> ........... </tspan><tspan class="val">Enduro Group (TX) · Fresco Greenovations</tspan></text>
  <text x="284" y="190"><tspan class="key">Langs</tspan><tspan class="dots"> .......... </tspan><tspan class="val">Python · TypeScript · SQL · C++ · Java</tspan></text>
  <text x="284" y="212"><tspan class="key">Stack</tspan><tspan class="dots"> .......... </tspan><tspan class="val">Next.js · Django · React Native · FastAPI</tspan></text>
  <text x="284" y="234"><tspan class="key">Data/Ops</tspan><tspan class="dots"> ....... </tspan><tspan class="val">PostgreSQL · Supabase · Redis · Docker</tspan></text>
  <text x="284" y="256"><tspan class="key">Design/3D</tspan><tspan class="dots"> ...... </tspan><tspan class="val">Figma · Illustrator · Photoshop · Blender</tspan></text>
  <text x="284" y="278"><tspan class="key">Research</tspan><tspan class="dots"> ....... </tspan><tspan class="val">Graph Approx (SSRN) · Applied ML</tspan></text>

  <text x="284" y="302" class="rule">────────────────────────────────────────────────────────────────</text>
  <text x="284" y="326"><tspan class="key">Building</tspan><tspan class="dots"> ....... </tspan><tspan class="accent">VidPipe</tspan><tspan class="muted"> · </tspan><tspan class="accent">Agriova</tspan><tspan class="muted"> · </tspan><tspan class="accent">Barangai</tspan><tspan class="muted"> · </tspan><tspan class="accent">Custom CRM</tspan></text>
  <text x="284" y="348"><tspan class="key">GitHub</tspan><tspan class="dots"> ......... </tspan><tspan class="val">22 repos</tspan><tspan class="muted"> | </tspan><tspan class="ok">696 contributions (12m)</tspan></text>
  <text x="284" y="370"><tspan class="key">Status</tspan><tspan class="dots"> ......... </tspan><tspan class="ok">● open</tspan><tspan class="val"> for full-stack, research &amp; brand</tspan></text>
</svg>
`;
}

// ── Terminal 1 Bottom Link Dock (4 horizontal 220x42 slices = 880x42) ─────────
function renderProfileLinkSlice(themeName, link, index, total) {
  const t = THEMES[themeName];
  const W = 220, H = 42;
  const isFirst = index === 0;
  const isLast = index === total - 1;

  let fillPath, strokePath;
  if (isFirst) {
    fillPath = `M 0.5 0 L ${W} 0 L ${W} ${H - 0.5} L 10.5 ${H - 0.5} Q 0.5 ${H - 0.5} 0.5 ${H - 10.5} Z`;
    strokePath = `M 0.5 0 L 0.5 ${H - 10.5} Q 0.5 ${H - 0.5} 10.5 ${H - 0.5} L ${W} ${H - 0.5}`;
  } else if (isLast) {
    fillPath = `M 0 0 L ${W - 0.5} 0 L ${W - 0.5} ${H - 10.5} Q ${W - 0.5} ${H - 0.5} ${W - 10.5} ${H - 0.5} L 0 ${H - 0.5} Z`;
    strokePath = `M 0 ${H - 0.5} L ${W - 10.5} ${H - 0.5} Q ${W - 0.5} ${H - 0.5} ${W - 0.5} ${H - 10.5} L ${W - 0.5} 0`;
  } else {
    fillPath = `M 0 0 L ${W} 0 L ${W} ${H - 0.5} L 0 ${H - 0.5} Z`;
    strokePath = `M 0 ${H - 0.5} L ${W} ${H - 0.5}`;
  }

  const leftDivider = isFirst ? '' : `<line x1="0.5" y1="9" x2="0.5" y2="${H - 9}" stroke="${t.border}" stroke-width="1"/>`;

  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" preserveAspectRatio="none" role="img" aria-label="Open ${esc(link.label)}">
  <style>${baseStyle(t, 12.5)}</style>
  <path d="${fillPath}" fill="${t.bar}"/>
  <line x1="${isFirst ? 1 : 0}" y1="0.5" x2="${isLast ? W - 1 : W}" y2="0.5" stroke="${t.border}" stroke-width="1"/>
  ${leftDivider}
  <path d="${strokePath}" fill="none" stroke="${t.border}" stroke-width="1"/>
  <text x="${W / 2}" y="25.5" text-anchor="middle"><tspan class="prompt">$ </tspan><tspan class="accent-b">${esc(link.label)}</tspan><tspan class="muted"> ↗</tspan></text>
</svg>
`;
}

// ── Terminal 2: Projects Header (880 x 106) ───────────────────────────────────
function renderWorkHeader(themeName) {
  const t = THEMES[themeName];
  const W = 880, H = 106;
  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" preserveAspectRatio="none" role="img" aria-label="Featured Projects Terminal Header">
  <style>${baseStyle(t, 13.5)}</style>

  <path d="M 0.5 ${H} L 0.5 10.5 Q 0.5 0.5 10.5 0.5 L ${W - 10.5} 0.5 Q ${W - 0.5} 0.5 ${W - 0.5} 10.5 L ${W - 0.5} ${H} Z" fill="${t.bg}"/>
  <path d="M 1 10.5 Q 1 1 10.5 1 L ${W - 10.5} 1 Q ${W - 1} 1 ${W - 1} 10.5 L ${W - 1} 34 L 1 34 Z" fill="${t.bar}"/>
  <path d="M 0.5 ${H} L 0.5 10.5 Q 0.5 0.5 10.5 0.5 L ${W - 10.5} 0.5 Q ${W - 0.5} 0.5 ${W - 0.5} 10.5 L ${W - 0.5} ${H}" fill="none" stroke="${t.border}" stroke-width="1"/>
  <line x1="1" y1="34" x2="${W - 1}" y2="34" stroke="${t.border}" stroke-width="1"/>

  <circle cx="20" cy="17.5" r="5.5" fill="#ff5f56"/>
  <circle cx="38" cy="17.5" r="5.5" fill="#ffbd2e"/>
  <circle cx="56" cy="17.5" r="5.5" fill="#27c93f"/>
  <text x="${W / 2}" y="21.5" text-anchor="middle" class="title">cjohnramirez@cdo: ~/work — zsh</text>

  <!-- Command -->
  <text x="24" y="62"><tspan class="prompt">cjohnramirez@cdo</tspan><tspan class="muted">:</tspan><tspan class="accent">~/work</tspan><tspan class="muted">$ </tspan><tspan class="cmd">ls -la --projects</tspan></text>
  <text x="${W - 24}" y="62" text-anchor="end" class="dim" font-size="12">total ${PROJECTS.length} · click live rows ↗</text>

  <!-- Column Headers -->
  <text x="24" y="92" class="dim" font-size="12">MODE</text>
  <text x="122" y="92" class="dim" font-size="12">PROJECT</text>
  <text x="260" y="92" class="dim" font-size="12">SUMMARY</text>
  <text x="634" y="92" class="dim" font-size="12">STACK</text>
  <line x1="24" y1="${H - 1}" x2="${W - 24}" y2="${H - 1}" stroke="${t.border}" stroke-width="1"/>
</svg>
`;
}

function renderWorkRowContent(t, proj, index, yOffset, W, rowH) {
  const rowBg = index % 2 === 1 ? t.rowAlt : t.bg;
  const isLive = proj.status === 'live';
  const dotClass = isLive ? 'ok' : 'wip';
  const dotChar = isLive ? '✓' : '●';
  const nameClass = proj.href ? 'accent-b' : 'heading';
  const textY = yOffset + 22.5;
  const linkIcon = proj.href
    ? `<text x="${W - 24}" y="${textY}" text-anchor="end" class="accent">↗</text>`
    : `<text x="${W - 24}" y="${textY}" text-anchor="end" class="dim">·</text>`;

  return `  <rect x="14" y="${yOffset + 2}" width="${W - 28}" height="${rowH - 4}" rx="4" fill="${rowBg}"/>
  <text x="24" y="${textY}" class="dim">${esc(proj.perms)}</text>
  <text x="122" y="${textY}"><tspan class="${dotClass}">${dotChar} </tspan><tspan class="${nameClass}">${esc(proj.name)}</tspan></text>
  <text x="260" y="${textY}" class="val">${esc(proj.summary)}</text>
  <text x="634" y="${textY}" class="muted">${esc(proj.stack)}</text>
  ${linkIcon}`;
}

// ── Terminal 2: Clickable Project Row (880 x 36) ──────────────────────────────
function renderWorkRow(themeName, proj, index) {
  const t = THEMES[themeName];
  const W = 880, H = 36;
  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" preserveAspectRatio="none" role="img" aria-label="${esc(proj.name)} — ${esc(proj.summary)}">
  <style>${baseStyle(t, 13)}</style>
  <rect x="0.5" y="0" width="${W - 1}" height="${H}" fill="${t.bg}"/>
  <line x1="0.5" y1="0" x2="0.5" y2="${H}" stroke="${t.border}" stroke-width="1"/>
  <line x1="${W - 0.5}" y1="0" x2="${W - 0.5}" y2="${H}" stroke="${t.border}" stroke-width="1"/>
${renderWorkRowContent(t, proj, index, 0, W, H)}
</svg>
`;
}

// ── Terminal 2: Merged Non-Clickable WIP Rows + Footer (single seamless SVG) ─
function renderWorkWipFooter(themeName, wipProjects, startIndex) {
  const t = THEMES[themeName];
  const W = 880, ROW_H = 36, FOOTER_H = 56;
  const rowsHeight = wipProjects.length * ROW_H;
  const H = rowsHeight + FOOTER_H;
  const rowsMarkup = wipProjects
    .map((proj, i) => renderWorkRowContent(t, proj, startIndex + i, i * ROW_H, W, ROW_H))
    .join('\n');

  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" preserveAspectRatio="none" role="img" aria-label="WIP Projects and Terminal Footer">
  <style>${baseStyle(t, 13)}</style>

  <path d="M 0.5 0 L ${W - 0.5} 0 L ${W - 0.5} ${H - 10.5} Q ${W - 0.5} ${H - 0.5} ${W - 10.5} ${H - 0.5} L 10.5 ${H - 0.5} Q 0.5 ${H - 0.5} 0.5 ${H - 10.5} Z" fill="${t.bg}"/>
${rowsMarkup}
  <path d="M 0.5 0 L 0.5 ${H - 10.5} Q 0.5 ${H - 0.5} 10.5 ${H - 0.5} L ${W - 10.5} ${H - 0.5} Q ${W - 0.5} ${H - 0.5} ${W - 0.5} ${H - 10.5} L ${W - 0.5} 0" fill="none" stroke="${t.border}" stroke-width="1"/>
  <line x1="24" y1="${rowsHeight + 6}" x2="${W - 24}" y2="${rowsHeight + 6}" stroke="${t.border}" stroke-width="1"/>

  <text x="24" y="${rowsHeight + 34}"><tspan class="prompt">cjohnramirez@cdo</tspan><tspan class="muted">:</tspan><tspan class="accent">~/work</tspan><tspan class="muted">$ </tspan></text>
  <rect x="212" y="${rowsHeight + 21.5}" width="8" height="15" class="cursor"/>

  <text x="${W - 24}" y="${rowsHeight + 34}" text-anchor="end"><tspan class="ok">✓</tspan><tspan class="dim"> live   </tspan><tspan class="wip">●</tspan><tspan class="dim"> wip</tspan></text>
</svg>
`;
}

// ── Clean stale SVGs & Write All Dark & Light SVGs ───────────────────────────
const linkedProjects = PROJECTS.filter((p) => p.href);
const unlinkedProjects = PROJECTS.filter((p) => !p.href);

for (const f of fs.readdirSync(ASSETS_DIR)) {
  if (f.endsWith('.svg')) fs.unlinkSync(path.join(ASSETS_DIR, f));
}
for (const themeName of ['dark', 'light']) {
  fs.writeFileSync(path.join(ASSETS_DIR, `profile_top_${themeName}.svg`), renderProfileTop(themeName));
  PROFILE_LINKS.forEach((link, idx) => {
    fs.writeFileSync(
      path.join(ASSETS_DIR, `profile_link_${link.id}_${themeName}.svg`),
      renderProfileLinkSlice(themeName, link, idx, PROFILE_LINKS.length)
    );
  });
  fs.writeFileSync(path.join(ASSETS_DIR, `work_header_${themeName}.svg`), renderWorkHeader(themeName));
  linkedProjects.forEach((proj, idx) => {
    fs.writeFileSync(
      path.join(ASSETS_DIR, `work_row_${proj.id}_${themeName}.svg`),
      renderWorkRow(themeName, proj, idx)
    );
  });
  fs.writeFileSync(
    path.join(ASSETS_DIR, `work_wip_footer_${themeName}.svg`),
    renderWorkWipFooter(themeName, unlinkedProjects, linkedProjects.length)
  );
}

// ── Helper for Zero-Gap GitHub-Safe <picture> Slices ──────────────────────────
function pictureSlice(baseName, alt, width, href, alignLeft = true) {
  const alignAttr = alignLeft ? ' align="left"' : '';
  const pic = `<picture><source media="(prefers-color-scheme: dark)" srcset="./assets/${baseName}_dark.svg"><source media="(prefers-color-scheme: light)" srcset="./assets/${baseName}_light.svg"><img${alignAttr} width="${width}" src="./assets/${baseName}_dark.svg" alt="${alt}"></picture>`;
  return href ? `<a href="${href}">${pic}</a>` : pic;
}

const profileTerminalHtml = [
  pictureSlice('profile_top', 'John Carl Ramirez — Terminal Profile', '100%', null, true),
  ...PROFILE_LINKS.map((l) => pictureSlice(`profile_link_${l.id}`, l.label, '25%', l.href, false)),
].join('');

const workTerminalHtml = [
  pictureSlice('work_header', 'Featured Projects Terminal', '100%', null, true),
  ...linkedProjects.map((p) => pictureSlice(`work_row_${p.id}`, `${p.name} — ${p.summary}`, '100%', p.href, true)),
  pictureSlice('work_wip_footer', 'WIP Projects and Terminal Footer', '100%', null, true),
].join('');

const readme = `<p align="center">${profileTerminalHtml}</p>
<p align="center">${workTerminalHtml}</p>
<br clear="all">
`;

fs.writeFileSync(path.join(OUT_DIR, 'README.md'), readme);
console.log('Generated assets and README.md in', OUT_DIR);
