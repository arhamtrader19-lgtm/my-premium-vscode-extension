const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');

function ensureDir(dir) {
  fs.mkdirSync(dir, { recursive: true });
}

function writeSvg(relPath, content) {
  const fullPath = path.join(ROOT, relPath);
  ensureDir(path.dirname(fullPath));
  fs.writeFileSync(fullPath, content.trim() + '\n', 'utf8');
}

// Rounded badge/document base for consistent geometric language
function badgeIcon(bg, border, inner) {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="24" height="24" fill="none">
  <rect x="2" y="2" width="20" height="20" rx="5" fill="${bg}" stroke="${border}" stroke-width="1.2"/>
  ${inner}
</svg>`;
}

function docIcon(accent, inner) {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="24" height="24" fill="none">
  <path d="M6 2.5h8.2L19 7.3V19a2.5 2.5 0 0 1-2.5 2.5h-10A2.5 2.5 0 0 1 4 19V5a2.5 2.5 0 0 1 2.5-2.5z" fill="#181C26" stroke="${accent}" stroke-width="1.3" stroke-linejoin="round"/>
  <path d="M14 2.5v4.2a1 1 0 0 0 1 1h4" stroke="${accent}" stroke-width="1.3" stroke-linecap="round"/>
  ${inner}
</svg>`;
}

function textGlyph(label, color, size = 7.4, y = 15) {
  return `<text x="12" y="${y}" text-anchor="middle" font-family="Inter, Segoe UI, Arial, sans-serif" font-size="${size}" font-weight="800" letter-spacing="-0.3" fill="${color}">${label}</text>`;
}

function folderSvg(base, tab, accent, badge = '', open = false) {
  if (open) {
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="24" height="24" fill="none">
  <path d="M2.5 6.5A2 2 0 0 1 4.5 4.5h4.2l1.8 2h9a2 2 0 0 1 2 2v1.2H4.2L2.5 18V6.5z" fill="${tab}" stroke="${accent}" stroke-width="1" stroke-linejoin="round"/>
  <path d="M2.2 10.2h19.6a1.4 1.4 0 0 1 1.36 1.72l-1.5 6.4A2 2 0 0 1 19.72 19.8H4.28a2 2 0 0 1-1.94-1.48l-1.5-6.4A1.4 1.4 0 0 1 2.2 10.2z" fill="${base}" stroke="${accent}" stroke-width="1.15" stroke-linejoin="round"/>
  ${badge}
</svg>`;
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="24" height="24" fill="none">
  <path d="M2.5 6.8A2.3 2.3 0 0 1 4.8 4.5h4.1l1.9 2.2h8.4a2.3 2.3 0 0 1 2.3 2.3v8.2a2.3 2.3 0 0 1-2.3 2.3H4.8a2.3 2.3 0 0 1-2.3-2.3V6.8z" fill="${base}" stroke="${accent}" stroke-width="1.2" stroke-linejoin="round"/>
  <path d="M2.5 9.2h19" stroke="${tab}" stroke-width="1.2" stroke-opacity="0.7"/>
  ${badge}
</svg>`;
}

// ---------------------------------------------------------------------------
// 1. BRAND LOGO SVG
// ---------------------------------------------------------------------------
writeSvg('assets/branding/logo.svg', `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 128 128" width="128" height="128" fill="none">
  <defs>
    <linearGradient id="vespera-bg" x1="0" y1="0" x2="128" y2="128" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stop-color="#191E2B"/>
      <stop offset="100%" stop-color="#0E1117"/>
    </linearGradient>
    <linearGradient id="vespera-prism" x1="24" y1="24" x2="104" y2="104" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stop-color="#9B8CF8"/>
      <stop offset="52%" stop-color="#6CC4F8"/>
      <stop offset="100%" stop-color="#7AD9A8"/>
    </linearGradient>
    <linearGradient id="vespera-facet" x1="64" y1="28" x2="96" y2="100" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stop-color="#C990F2" stop-opacity="0.9"/>
      <stop offset="100%" stop-color="#9B8CF8" stop-opacity="0.25"/>
    </linearGradient>
  </defs>
  <rect x="4" y="4" width="120" height="120" rx="28" fill="url(#vespera-bg)" stroke="#2D3548" stroke-width="2"/>
  <path d="M28 36L64 98L100 36H81L64 67L47 36H28Z" fill="url(#vespera-prism)"/>
  <path d="M64 67L81 36H100L64 98V67Z" fill="url(#vespera-facet)"/>
  <circle cx="64" cy="30" r="6" fill="#EBC07A"/>
</svg>`);

// ---------------------------------------------------------------------------
// 2. LANGUAGES
// ---------------------------------------------------------------------------
const languageIcons = {
  html: badgeIcon('#2A1A1B', '#F07178', `<path d="M7.5 6.5l1.1 10.2L12 18l3.4-1.3 1.1-10.2H7.5z" stroke="#F28394" stroke-width="1.4" stroke-linejoin="round"/><path d="M9.6 9.8h4.8M9.9 12.6h4.2l-.2 2.2-1.9.7-1.9-.7" stroke="#F7A1AE" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"/>`),
  css: badgeIcon('#162130', '#6CC4F8', `<path d="M7.5 6.5l1.1 10.2L12 18l3.4-1.3 1.1-10.2H7.5z" stroke="#6CC4F8" stroke-width="1.4" stroke-linejoin="round"/><path d="M9.5 9.8h5l-.3 2.8h-4.4M14.1 12.6l-.2 2.1-1.9.7-1.9-.7" stroke="#91D6FB" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"/>`),
  scss: badgeIcon('#291826', '#E580B8', `<path d="M15.2 9.2c-.8-1.1-2.5-1.4-4-0.8-1.8.7-2.2 2.6-.7 3.5 1.4.8 3.8.9 4.5 2.5.7 1.6-.7 3.2-2.7 3.4-1.8.2-3.4-.5-4-1.6" stroke="#E580B8" stroke-width="1.6" stroke-linecap="round"/>`),
  javascript: badgeIcon('#2B2516', '#EBC07A', textGlyph('JS', '#EBC07A', 8.4, 15.2)),
  typescript: badgeIcon('#172235', '#6CC4F8', textGlyph('TS', '#6CC4F8', 8.4, 15.2)),
  python: badgeIcon('#182433', '#6CC4F8', `<path d="M12 6.5c-2.5 0-3.2 1-3.2 2.6v1.6h4.8v1.1H7.8c-1.4 0-2.3 1.1-2.3 2.6s.9 2.6 2.3 2.6H9v-1.7c0-1.3 1-2.3 2.3-2.3h3.2c1.2 0 2.1-.9 2.1-2.1V9.1c0-1.6-1.1-2.6-4.6-2.6z" stroke="#6CC4F8" stroke-width="1.25" stroke-linejoin="round"/><circle cx="10.4" cy="8.7" r="0.8" fill="#EBC07A"/><path d="M15 17.5c1.4 0 2.5-1 2.5-2.6v-2.4" stroke="#EBC07A" stroke-width="1.25" stroke-linecap="round"/><circle cx="13.6" cy="15.4" r="0.8" fill="#7AD9A8"/>`),
  java: badgeIcon('#2B1D19', '#F0A17E', `<path d="M8.5 13.5h6.5a2.8 2.8 0 0 1-2.8 3.2h-1A2.8 2.8 0 0 1 8.5 13.5z" stroke="#F0A17E" stroke-width="1.35"/><path d="M15 14h1.2a1.3 1.3 0 0 1 0 2.6H14.6M7.5 18.2h8.5" stroke="#EBC07A" stroke-width="1.3" stroke-linecap="round"/><path d="M10.8 7.5c-.8 1 .8 1.8 0 2.8M13.2 7.2c-.8 1 .8 1.8 0 2.8" stroke="#F28394" stroke-width="1.2" stroke-linecap="round"/>`),
  c: badgeIcon('#182130', '#7FA7F5', textGlyph('C', '#95B7F5', 10.5, 15.8)),
  cpp: badgeIcon('#1B2036', '#9B8CF8', textGlyph('C++', '#9B8CF8', 7.4, 14.9)),
  php: badgeIcon('#1E1B30', '#A496F2', textGlyph('PHP', '#B5A8FA', 6.8, 14.6)),
  go: badgeIcon('#142529', '#59C9C0', textGlyph('GO', '#59C9C0', 8.4, 15.2)),
  rust: badgeIcon('#2A1E1B', '#F0A17E', `<circle cx="12" cy="12" r="5" stroke="#F0A17E" stroke-width="1.6" stroke-dasharray="2.4 1.6"/>` + textGlyph('R', '#F0A17E', 7.0, 14.6)),
  shell: badgeIcon('#162420', '#7AD9A8', `<path d="M7 8.5l4 3.5-4 3.5M12.5 15.5h4.5" stroke="#7AD9A8" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/>`),
  ruby: badgeIcon('#2B181E', '#F28394', `<path d="M7.5 9l2.3-2.5h4.4L16.5 9 12 17.5 7.5 9z" stroke="#F28394" stroke-width="1.35" stroke-linejoin="round"/><path d="M7.5 9h9" stroke="#F7A1AE" stroke-width="1.1"/>`),
  swift: badgeIcon('#2B1E18', '#F0A17E', `<path d="M7 15.5c3.2 1.8 7.5.8 9.8-2.6-1.8 0-3.2-.6-4.4-1.6 1.5.2 2.8-.1 4.1-1.2-2.2-.2-4.2-1.2-5.6-2.8.8 1.9 1.6 3.5 1.8 5-2-.7-3.6-2-4.8-3.6.5 2.4 1.8 4.4 3.4 5.8-1.4.4-2.9.6-4.3 1z" fill="#F0A17E"/>`),
  kotlin: badgeIcon('#211B33', '#C990F2', `<path d="M7.5 6.8h9L12 12l4.5 5.2h-9V6.8z" stroke="#C990F2" stroke-width="1.4" stroke-linejoin="round" fill="#C990F228"/>`),
  graphql: badgeIcon('#291828', '#E580C5', `<polygon points="12,6 17.2,9 17.2,15 12,18 6.8,15 6.8,9" stroke="#E580C5" stroke-width="1.35"/><circle cx="12" cy="6" r="1.2" fill="#E580C5"/><circle cx="17.2" cy="9" r="1.2" fill="#E580C5"/><circle cx="17.2" cy="15" r="1.2" fill="#E580C5"/><circle cx="12" cy="18" r="1.2" fill="#E580C5"/><circle cx="6.8" cy="15" r="1.2" fill="#E580C5"/><circle cx="6.8" cy="9" r="1.2" fill="#E580C5"/>`),
};

for (const [name, svg] of Object.entries(languageIcons)) {
  writeSvg(`icons/languages/${name}.svg`, svg);
}

// ---------------------------------------------------------------------------
// 3. FRAMEWORKS
// ---------------------------------------------------------------------------
const frameworkIcons = {
  react: badgeIcon('#14232E', '#6CC4F8', `<circle cx="12" cy="12" r="1.5" fill="#6CC4F8"/><ellipse cx="12" cy="12" rx="6.8" ry="2.6" stroke="#6CC4F8" stroke-width="1.15"/><ellipse cx="12" cy="12" rx="6.8" ry="2.6" transform="rotate(60 12 12)" stroke="#6CC4F8" stroke-width="1.15"/><ellipse cx="12" cy="12" rx="6.8" ry="2.6" transform="rotate(120 12 12)" stroke="#6CC4F8" stroke-width="1.15"/>`),
  react_ts: badgeIcon('#162135', '#9B8CF8', `<circle cx="12" cy="12" r="1.5" fill="#9B8CF8"/><ellipse cx="12" cy="12" rx="6.8" ry="2.6" stroke="#6CC4F8" stroke-width="1.15"/><ellipse cx="12" cy="12" rx="6.8" ry="2.6" transform="rotate(60 12 12)" stroke="#9B8CF8" stroke-width="1.15"/><ellipse cx="12" cy="12" rx="6.8" ry="2.6" transform="rotate(120 12 12)" stroke="#6CC4F8" stroke-width="1.15"/>`),
  nextjs: badgeIcon('#141720', '#D8DEE9', `<circle cx="12" cy="12" r="6.3" stroke="#D8DEE9" stroke-width="1.3"/><path d="M9.5 15V9l6.3 7.6M14.5 9v3.6" stroke="#D8DEE9" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/>`),
  nodejs: badgeIcon('#17261E', '#7AD9A8', `<polygon points="12,5.6 17.5,8.8 17.5,15.2 12,18.4 6.5,15.2 6.5,8.8" stroke="#7AD9A8" stroke-width="1.4" fill="#7AD9A81E"/><path d="M10.2 14.2V9.8l3.6 4.4V9.8" stroke="#7AD9A8" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"/>`),
  vue: badgeIcon('#162620', '#7AD9A8', `<path d="M6.5 7.5h2.7L12 12.6l2.8-5.1h2.7L12 17.2 6.5 7.5z" stroke="#7AD9A8" stroke-width="1.35" stroke-linejoin="round"/><path d="M9.5 7.5L12 11.7l2.5-4.2" stroke="#59C9C0" stroke-width="1.2" stroke-linejoin="round"/>`),
  vite: badgeIcon('#221B35', '#C990F2', `<path d="M12.5 5.8L7.6 12.8h4.1l-.8 5.4 5.5-7.4h-4.1l.2-5z" stroke="#EBC07A" stroke-width="1.35" stroke-linejoin="round" fill="#9B8CF840"/>`),
  tailwind: badgeIcon('#142529', '#59C9C0', `<path d="M7.5 11c.8-2 2.2-3 4.2-3 2.5 0 2.8 2 4.3 2 1 0 1.8-.5 2.5-1.5-.8 2-2.2 3-4.2 3-2.5 0-2.8-2-4.3-2-1 0-1.8.5-2.5 1.5zm-2 4.2c.8-2 2.2-3 4.2-3 2.5 0 2.8 2 4.3 2 1 0 1.8-.5 2.5-1.5-.8 2-2.2 3-4.2 3-2.5 0-2.8-2-4.3-2-1 0-1.8.5-2.5 1.5z" fill="#59C9C0"/>`),
};

for (const [name, svg] of Object.entries(frameworkIcons)) {
  writeSvg(`icons/frameworks/${name}.svg`, svg);
}

// ---------------------------------------------------------------------------
// 4. DATABASES & INFRA
// ---------------------------------------------------------------------------
const databaseIcons = {
  sql: badgeIcon('#162130', '#6CC4F8', `<ellipse cx="12" cy="8.2" rx="5.2" ry="2.1" stroke="#6CC4F8" stroke-width="1.3"/><path d="M6.8 8.2v7.6c0 1.2 2.3 2.1 5.2 2.1s5.2-.9 5.2-2.1V8.2M6.8 12c0 1.2 2.3 2.1 5.2 2.1s5.2-.9 5.2-2.1" stroke="#6CC4F8" stroke-width="1.3"/>`),
  sqlite: badgeIcon('#16242E', '#59C9C0', `<ellipse cx="12" cy="8.2" rx="5.2" ry="2.1" stroke="#59C9C0" stroke-width="1.3"/><path d="M6.8 8.2v7.6c0 1.2 2.3 2.1 5.2 2.1s5.2-.9 5.2-2.1V8.2" stroke="#59C9C0" stroke-width="1.3"/><path d="M10.5 12.2l1.2 1.2 2.5-2.6" stroke="#7AD9A8" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/>`),
  prisma: badgeIcon('#1A1E2D', '#9B8CF8', `<path d="M12.3 5.8L6.8 16l4.7 2.2 5.7-1.6L12.3 5.8z" stroke="#9B8CF8" stroke-width="1.35" stroke-linejoin="round"/><path d="M12.3 5.8l-.8 12.4" stroke="#6CC4F8" stroke-width="1.2"/>`),
  docker: badgeIcon('#142230', '#6CC4F8', `<rect x="7.5" y="10.5" width="2.2" height="2" rx=".3" fill="#6CC4F8"/><rect x="10.2" y="10.5" width="2.2" height="2" rx=".3" fill="#6CC4F8"/><rect x="12.9" y="10.5" width="2.2" height="2" rx=".3" fill="#6CC4F8"/><rect x="10.2" y="8" width="2.2" height="2" rx=".3" fill="#91D6FB"/><path d="M6.2 13.4h10.8c.8 0 1.3-.3 1.8-.9-.8 2.8-3.1 4.5-6.6 4.5-3.4 0-5.6-1.4-6-3.6z" stroke="#6CC4F8" stroke-width="1.3" stroke-linejoin="round"/>`),
  kubernetes: badgeIcon('#172136', '#7FA7F5', `<polygon points="12,5.8 17.1,8.3 18.2,13.8 14.8,18 9.2,18 5.8,13.8 6.9,8.3" stroke="#7FA7F5" stroke-width="1.3"/><circle cx="12" cy="12" r="2.2" stroke="#95B7F5" stroke-width="1.2"/><path d="M12 6.8v3M12 14.2v3M7.5 10l2.6 1.2M13.9 12.8l2.6 1.2M16.5 10l-2.6 1.2M10.1 12.8l-2.6 1.2" stroke="#7FA7F5" stroke-width="1.1" stroke-linecap="round"/>`),
};

for (const [name, svg] of Object.entries(databaseIcons)) {
  writeSvg(`icons/databases/${name}.svg`, svg);
}

// ---------------------------------------------------------------------------
// 5. CONFIG & TOOLING
// ---------------------------------------------------------------------------
const configIcons = {
  json: badgeIcon('#262216', '#EBC07A', `<path d="M9.6 7.5c-1.3 0-1.6.9-1.6 1.9v1.2c0 .8-.5 1.4-1.2 1.4.7 0 1.2.6 1.2 1.4v1.2c0 1 .3 1.9 1.6 1.9M14.4 7.5c1.3 0 1.6.9 1.6 1.9v1.2c0 .8.5 1.4 1.2 1.4-.7 0-1.2.6-1.2 1.4v1.2c0 1-.3 1.9-1.6 1.9" stroke="#EBC07A" stroke-width="1.5" stroke-linecap="round"/>`),
  yaml: badgeIcon('#281C24', '#F28394', textGlyph('YML', '#F28394', 6.4, 14.5)),
  xml: badgeIcon('#271F17', '#F0A17E', `<path d="M8.8 9L6 12l2.8 3M15.2 9L18 12l-2.8 3M13.2 8l-2.4 8" stroke="#F0A17E" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/>`),
  toml: badgeIcon('#201D29', '#C990F2', textGlyph('TML', '#C990F2', 6.4, 14.5)),
  env: badgeIcon('#262318', '#EBC07A', `<path d="M12 7.5a3 3 0 0 0-3 3v1.2H8.2a1 1 0 0 0-1 1v4a1 1 0 0 0 1 1h7.6a1 1 0 0 0 1-1v-4a1 1 0 0 0-1-1H15v-1.2a3 3 0 0 0-3-3zm-1.5 4.2v-1.2a1.5 1.5 0 0 1 3 0v1.2h-3z" stroke="#EBC07A" stroke-width="1.25" stroke-linejoin="round"/>`),
  git: badgeIcon('#2B1D1B', '#F07178', `<circle cx="9" cy="8.2" r="1.4" stroke="#F28394" stroke-width="1.3"/><circle cx="9" cy="15.8" r="1.4" stroke="#F28394" stroke-width="1.3"/><circle cx="15.2" cy="12" r="1.4" stroke="#F28394" stroke-width="1.3"/><path d="M9 9.6v4.8M10.4 8.6l3.6 2.5" stroke="#F28394" stroke-width="1.3" stroke-linecap="round"/>`),
  eslint: badgeIcon('#1D1B32', '#9B8CF8', `<polygon points="12,6 17.2,9 17.2,15 12,18 6.8,15 6.8,9" stroke="#9B8CF8" stroke-width="1.4"/><polygon points="12,8.8 14.8,10.4 14.8,13.6 12,15.2 9.2,13.6 9.2,10.4" fill="#9B8CF838" stroke="#C990F2" stroke-width="1"/>`),
  tsconfig: badgeIcon('#162236', '#6CC4F8', `<circle cx="12" cy="12" r="6" stroke="#6CC4F8" stroke-width="1.1" stroke-dasharray="2.5 1.5"/>` + textGlyph('TS', '#6CC4F8', 6.5, 14.3)),
  npm: badgeIcon('#2B191B', '#F28394', `<rect x="6.5" y="9" width="11" height="6" rx="1" stroke="#F28394" stroke-width="1.3"/><path d="M10.2 9v6M13.8 9v4" stroke="#F28394" stroke-width="1.3"/>`),
  lock: badgeIcon('#22242F', '#9AA5B8', `<rect x="7.5" y="11" width="9" height="6.2" rx="1.4" stroke="#9AA5B8" stroke-width="1.35"/><path d="M9.5 11V9a2.5 2.5 0 0 1 5 0v2" stroke="#9AA5B8" stroke-width="1.35" stroke-linecap="round"/>`),
  pnpm: badgeIcon('#292116', '#EBC07A', `<rect x="6.8" y="6.8" width="3" height="3" rx=".4" fill="#EBC07A"/><rect x="10.5" y="6.8" width="3" height="3" rx=".4" fill="#EBC07A"/><rect x="14.2" y="6.8" width="3" height="3" rx=".4" fill="#EBC07A"/><rect x="10.5" y="10.5" width="3" height="3" rx=".4" fill="#F0A17E"/><rect x="14.2" y="10.5" width="3" height="3" rx=".4" fill="#F0A17E"/><rect x="6.8" y="14.2" width="3" height="3" rx=".4" fill="#9AA5B8"/><rect x="10.5" y="14.2" width="3" height="3" rx=".4" fill="#9AA5B8"/><rect x="14.2" y="14.2" width="3" height="3" rx=".4" fill="#9AA5B8"/>`),
  settings: badgeIcon('#1C212D', '#9AA5B8', `<circle cx="12" cy="12" r="2.6" stroke="#9AA5B8" stroke-width="1.4"/><circle cx="12" cy="12" r="5.4" stroke="#9AA5B8" stroke-width="1.5" stroke-dasharray="2.2 2"/>`),
};

for (const [name, svg] of Object.entries(configIcons)) {
  writeSvg(`icons/config/${name}.svg`, svg);
}

// ---------------------------------------------------------------------------
// 6. GENERIC FILES, DOCS, MEDIA, TESTING
// ---------------------------------------------------------------------------
const fileIcons = {
  file: docIcon('#6B758A', `<path d="M8 12h8M8 15.5h5.5" stroke="#6B758A" stroke-width="1.3" stroke-linecap="round"/>`),
  markdown: badgeIcon('#18212E', '#6CC4F8', `<path d="M6.8 15.2V8.8l2.5 3 2.5-3v6.4M16 9v5.2m0 0l-1.9-1.9M16 14.2l1.9-1.9" stroke="#6CC4F8" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/>`),
  readme: badgeIcon('#182230', '#9B8CF8', `<circle cx="12" cy="12" r="6" stroke="#9B8CF8" stroke-width="1.35"/><path d="M12 11.2v3.6M12 8.7h.01" stroke="#E6EAF2" stroke-width="1.7" stroke-linecap="round"/>`),
  license: badgeIcon('#262116', '#EBC07A', `<path d="M12 6.4l5.2 2v3.8c0 3.2-2.2 5.2-5.2 6.2-3-1-5.2-3-5.2-6.2V8.4L12 6.4z" stroke="#EBC07A" stroke-width="1.35" stroke-linejoin="round"/><path d="M9.8 12l1.6 1.6 3-3.2" stroke="#7AD9A8" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/>`),
  test: badgeIcon('#152620', '#7AD9A8', `<path d="M10 6.8h4M10.5 6.8v4.2l-3.3 5.3A1.2 1.2 0 0 0 8.2 18h7.6a1.2 1.2 0 0 0 1-1.7L13.5 11V6.8" stroke="#7AD9A8" stroke-width="1.35" stroke-linecap="round" stroke-linejoin="round"/><path d="M8.8 14.5h6.4" stroke="#59C9C0" stroke-width="1.2"/>`),
  image: badgeIcon('#1E1B30', '#C990F2', `<rect x="6.3" y="7" width="11.4" height="10" rx="1.6" stroke="#C990F2" stroke-width="1.3"/><circle cx="9.6" cy="10.2" r="1.2" fill="#EBC07A"/><path d="M6.8 15.6l3.3-3 2.5 2.2 2-1.8 2.6 2.6" stroke="#C990F2" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"/>`),
  video: badgeIcon('#2A1A20', '#F28394', `<rect x="6" y="7.8" width="12" height="8.4" rx="1.8" stroke="#F28394" stroke-width="1.3"/><path d="M10.6 10l3.6 2-3.6 2v-4z" fill="#F28394"/>`),
  audio: badgeIcon('#152427', '#59C9C0', `<path d="M10 15.6V8.5l6.2-1.4v7.1" stroke="#59C9C0" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/><circle cx="8.6" cy="15.8" r="1.8" stroke="#59C9C0" stroke-width="1.3"/><circle cx="14.8" cy="14.4" r="1.8" stroke="#59C9C0" stroke-width="1.3"/>`),
  pdf: badgeIcon('#2B181C', '#F28394', textGlyph('PDF', '#F28394', 6.4, 14.5)),
  font: badgeIcon('#211E2B', '#D8DEE9', textGlyph('Aa', '#D8DEE9', 8.8, 15.2)),
  archive: badgeIcon('#262016', '#EBC07A', `<rect x="7" y="6.8" width="10" height="10.4" rx="1.6" stroke="#EBC07A" stroke-width="1.3"/><path d="M12 6.8v10.4" stroke="#EBC07A" stroke-width="1.2" stroke-dasharray="1.4 1.4"/><rect x="10.6" y="11" width="2.8" height="2.4" rx=".5" fill="#EBC07A"/>`),
};

for (const [name, svg] of Object.entries(fileIcons)) {
  writeSvg(`icons/files/${name}.svg`, svg);
}

// ---------------------------------------------------------------------------
// 7. FOLDERS (Closed + Open pairs)
// ---------------------------------------------------------------------------
const folderSpecs = {
  folder: ['#262C3C', '#323A4F', '#6B758A', ''],
  src: ['#1E2A40', '#273854', '#6CC4F8', `<circle cx="16.8" cy="15" r="2.2" fill="#6CC4F8"/>`],
  app: ['#232040', '#2F2B56', '#9B8CF8', `<rect x="14.8" y="12.8" width="4.4" height="4.4" rx="1.1" fill="#9B8CF8"/>`],
  pages: ['#1D2D3B', '#253C4F', '#6CC4F8', `<path d="M14.5 13h4.6M14.5 15.5h3.2" stroke="#91D6FB" stroke-width="1.4" stroke-linecap="round"/>`],
  components: ['#182E33', '#1F3D44', '#59C9C0', `<path d="M17 12.2l2.6 2.8-2.6 2.8-2.6-2.8L17 12.2z" fill="#59C9C0"/>`],
  public: ['#1A2E26', '#213D32', '#7AD9A8', `<circle cx="17" cy="15" r="2.5" stroke="#7AD9A8" stroke-width="1.2"/>`],
  assets: ['#2D2038', '#3B294A', '#C990F2', `<polygon points="17,12.5 19.6,17 14.4,17" fill="#C990F2"/>`],
  images: ['#2C1E38', '#3A274A', '#C990F2', `<circle cx="17" cy="15" r="2" fill="#EBC07A"/>`],
  styles: ['#1A283E', '#233654', '#6CC4F8', `<circle cx="17" cy="15" r="2.2" fill="#E580B8"/>`],
  hooks: ['#251F3E', '#312954', '#9B8CF8', `<path d="M15.4 16.5a2 2 0 1 0 3.2-2l-1.6-2" stroke="#C990F2" stroke-width="1.4" stroke-linecap="round"/>`],
  utils: ['#2B261A', '#3B3422', '#EBC07A', `<circle cx="17" cy="15" r="2" stroke="#EBC07A" stroke-width="1.4"/>`],
  lib: ['#23273A', '#2E344E', '#95B7F5', `<rect x="14.6" y="13" width="1.6" height="4" rx=".4" fill="#95B7F5"/><rect x="17" y="12.2" width="1.6" height="4.8" rx=".4" fill="#6CC4F8"/>`],
  config: ['#262834', '#333647', '#9AA5B8', `<circle cx="17" cy="15" r="2.2" stroke="#9AA5B8" stroke-width="1.3" stroke-dasharray="1.4 1.2"/>`],
  tests: ['#182E25', '#1F3E31', '#7AD9A8', `<path d="M15.2 15.2l1.3 1.3 2.7-2.8" stroke="#7AD9A8" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>`],
  docs: ['#1D2B3D', '#263950', '#6CC4F8', `<path d="M14.8 13.4h4.4M14.8 15.8h4.4" stroke="#6CC4F8" stroke-width="1.3" stroke-linecap="round"/>`],
  database: ['#172838', '#1F364C', '#59C9C0', `<ellipse cx="17" cy="13.8" rx="2.4" ry="1.1" stroke="#59C9C0" stroke-width="1.1"/><path d="M14.6 13.8v2.6c0 .6 1.1 1.1 2.4 1.1s2.4-.5 2.4-1.1v-2.6" stroke="#59C9C0" stroke-width="1.1"/>`],
  migrations: ['#2D231A', '#3D2F22', '#F0A17E', `<path d="M14.5 15h4.8m0 0l-1.5-1.5m1.5 1.5l-1.5 1.5" stroke="#F0A17E" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"/>`],
  api: ['#192C2C', '#213B3B', '#59C9C0', `<circle cx="15.3" cy="15" r="1.1" fill="#59C9C0"/><circle cx="18.7" cy="15" r="1.1" fill="#7AD9A8"/><path d="M16.4 15h1.2" stroke="#59C9C0" stroke-width="1.1"/>`],
  backend: ['#22203A', '#2D2A4D', '#9B8CF8', `<rect x="14.5" y="13" width="5" height="1.8" rx=".4" fill="#9B8CF8"/><rect x="14.5" y="15.6" width="5" height="1.8" rx=".4" fill="#6CC4F8"/>`],
  frontend: ['#192A3D', '#223952', '#6CC4F8', `<rect x="14.5" y="12.8" width="5" height="4.4" rx=".8" stroke="#6CC4F8" stroke-width="1.2"/>`],
  node_modules: ['#242029', '#302A38', '#7A6F85', `<rect x="15" y="13.2" width="4" height="3.6" rx=".5" stroke="#9AA5B8" stroke-width="1.1"/>`],
  github: ['#202430', '#2B3040', '#C4CDDC', `<circle cx="17" cy="15" r="2.2" fill="#C4CDDC"/>`],
  vscode: ['#17253C', '#1F3352', '#6CC4F8', `<path d="M15.2 13.4l3.6 3.2m0-3.2l-3.6 3.2" stroke="#6CC4F8" stroke-width="1.4" stroke-linecap="round"/>`],
};

for (const [name, [base, tab, accent, badge]] of Object.entries(folderSpecs)) {
  const closedFile = name === 'folder' ? 'folder.svg' : `folder-${name}.svg`;
  const openFile = name === 'folder' ? 'folder-open.svg' : `folder-${name}-open.svg`;
  writeSvg(`icons/folders/${closedFile}`, folderSvg(base, tab, accent, badge, false));
  writeSvg(`icons/folders/${openFile}`, folderSvg(base, tab, accent, badge, true));
}

// ---------------------------------------------------------------------------
// 8. FILE-ICONS.JSON MANIFEST
// ---------------------------------------------------------------------------
const iconDefinitions = {
  // Generic files
  file: { iconPath: './files/file.svg' },
  markdown: { iconPath: './files/markdown.svg' },
  readme: { iconPath: './files/readme.svg' },
  license: { iconPath: './files/license.svg' },
  test: { iconPath: './files/test.svg' },
  image: { iconPath: './files/image.svg' },
  video: { iconPath: './files/video.svg' },
  audio: { iconPath: './files/audio.svg' },
  pdf: { iconPath: './files/pdf.svg' },
  font: { iconPath: './files/font.svg' },
  archive: { iconPath: './files/archive.svg' },

  // Languages
  html: { iconPath: './languages/html.svg' },
  css: { iconPath: './languages/css.svg' },
  scss: { iconPath: './languages/scss.svg' },
  javascript: { iconPath: './languages/javascript.svg' },
  typescript: { iconPath: './languages/typescript.svg' },
  python: { iconPath: './languages/python.svg' },
  java: { iconPath: './languages/java.svg' },
  c: { iconPath: './languages/c.svg' },
  cpp: { iconPath: './languages/cpp.svg' },
  php: { iconPath: './languages/php.svg' },
  go: { iconPath: './languages/go.svg' },
  rust: { iconPath: './languages/rust.svg' },
  shell: { iconPath: './languages/shell.svg' },
  ruby: { iconPath: './languages/ruby.svg' },
  swift: { iconPath: './languages/swift.svg' },
  kotlin: { iconPath: './languages/kotlin.svg' },
  graphql: { iconPath: './languages/graphql.svg' },

  // Frameworks
  react: { iconPath: './frameworks/react.svg' },
  react_ts: { iconPath: './frameworks/react_ts.svg' },
  nextjs: { iconPath: './frameworks/nextjs.svg' },
  nodejs: { iconPath: './frameworks/nodejs.svg' },
  vue: { iconPath: './frameworks/vue.svg' },
  vite: { iconPath: './frameworks/vite.svg' },
  tailwind: { iconPath: './frameworks/tailwind.svg' },

  // Databases & infra
  sql: { iconPath: './databases/sql.svg' },
  sqlite: { iconPath: './databases/sqlite.svg' },
  prisma: { iconPath: './databases/prisma.svg' },
  docker: { iconPath: './databases/docker.svg' },
  kubernetes: { iconPath: './databases/kubernetes.svg' },

  // Config & tooling
  json: { iconPath: './config/json.svg' },
  yaml: { iconPath: './config/yaml.svg' },
  xml: { iconPath: './config/xml.svg' },
  toml: { iconPath: './config/toml.svg' },
  env: { iconPath: './config/env.svg' },
  git: { iconPath: './config/git.svg' },
  eslint: { iconPath: './config/eslint.svg' },
  tsconfig: { iconPath: './config/tsconfig.svg' },
  npm: { iconPath: './config/npm.svg' },
  lock: { iconPath: './config/lock.svg' },
  pnpm: { iconPath: './config/pnpm.svg' },
  settings: { iconPath: './config/settings.svg' },
};

// Add folder icon definitions
for (const name of Object.keys(folderSpecs)) {
  const defKey = name === 'folder' ? 'folder' : `folder-${name}`;
  const closedFile = name === 'folder' ? 'folder.svg' : `folder-${name}.svg`;
  const openFile = name === 'folder' ? 'folder-open.svg' : `folder-${name}-open.svg`;
  iconDefinitions[defKey] = { iconPath: `./folders/${closedFile}` };
  iconDefinitions[`${defKey}-open`] = { iconPath: `./folders/${openFile}` };
}

const manifest = {
  iconDefinitions,
  file: 'file',
  folder: 'folder',
  folderExpanded: 'folder-open',
  rootFolder: 'folder',
  rootFolderExpanded: 'folder-open',
  hidesExplorerArrows: false,
  folderNames: {
    src: 'folder-src',
    source: 'folder-src',
    app: 'folder-app',
    pages: 'folder-pages',
    components: 'folder-components',
    component: 'folder-components',
    ui: 'folder-components',
    public: 'folder-public',
    static: 'folder-public',
    assets: 'folder-assets',
    images: 'folder-images',
    img: 'folder-images',
    icons: 'folder-images',
    styles: 'folder-styles',
    style: 'folder-styles',
    css: 'folder-styles',
    hooks: 'folder-hooks',
    utils: 'folder-utils',
    util: 'folder-utils',
    helpers: 'folder-utils',
    lib: 'folder-lib',
    libs: 'folder-lib',
    config: 'folder-config',
    configs: 'folder-config',
    settings: 'folder-config',
    test: 'folder-tests',
    tests: 'folder-tests',
    __tests__: 'folder-tests',
    spec: 'folder-tests',
    docs: 'folder-docs',
    doc: 'folder-docs',
    documentation: 'folder-docs',
    database: 'folder-database',
    db: 'folder-database',
    data: 'folder-database',
    migrations: 'folder-migrations',
    migration: 'folder-migrations',
    api: 'folder-api',
    routes: 'folder-api',
    backend: 'folder-backend',
    server: 'folder-backend',
    frontend: 'folder-frontend',
    client: 'folder-frontend',
    web: 'folder-frontend',
    node_modules: 'folder-node_modules',
    '.github': 'folder-github',
    '.vscode': 'folder-vscode',
  },
  folderNamesExpanded: {
    src: 'folder-src-open',
    source: 'folder-src-open',
    app: 'folder-app-open',
    pages: 'folder-pages-open',
    components: 'folder-components-open',
    component: 'folder-components-open',
    ui: 'folder-components-open',
    public: 'folder-public-open',
    static: 'folder-public-open',
    assets: 'folder-assets-open',
    images: 'folder-images-open',
    img: 'folder-images-open',
    icons: 'folder-images-open',
    styles: 'folder-styles-open',
    style: 'folder-styles-open',
    css: 'folder-styles-open',
    hooks: 'folder-hooks-open',
    utils: 'folder-utils-open',
    util: 'folder-utils-open',
    helpers: 'folder-utils-open',
    lib: 'folder-lib-open',
    libs: 'folder-lib-open',
    config: 'folder-config-open',
    configs: 'folder-config-open',
    settings: 'folder-config-open',
    test: 'folder-tests-open',
    tests: 'folder-tests-open',
    __tests__: 'folder-tests-open',
    spec: 'folder-tests-open',
    docs: 'folder-docs-open',
    doc: 'folder-docs-open',
    documentation: 'folder-docs-open',
    database: 'folder-database-open',
    db: 'folder-database-open',
    data: 'folder-database-open',
    migrations: 'folder-migrations-open',
    migration: 'folder-migrations-open',
    api: 'folder-api-open',
    routes: 'folder-api-open',
    backend: 'folder-backend-open',
    server: 'folder-backend-open',
    frontend: 'folder-frontend-open',
    client: 'folder-frontend-open',
    web: 'folder-frontend-open',
    node_modules: 'folder-node_modules-open',
    '.github': 'folder-github-open',
    '.vscode': 'folder-vscode-open',
  },
  fileNames: {
    'package.json': 'npm',
    'package-lock.json': 'lock',
    'pnpm-lock.yaml': 'pnpm',
    'pnpm-workspace.yaml': 'pnpm',
    'yarn.lock': 'lock',
    'tsconfig.json': 'tsconfig',
    'tsconfig.app.json': 'tsconfig',
    'tsconfig.node.json': 'tsconfig',
    'jsconfig.json': 'tsconfig',
    'vite.config.ts': 'vite',
    'vite.config.js': 'vite',
    'vite.config.mts': 'vite',
    'next.config.js': 'nextjs',
    'next.config.ts': 'nextjs',
    'next.config.mjs': 'nextjs',
    'tailwind.config.js': 'tailwind',
    'tailwind.config.ts': 'tailwind',
    'tailwind.config.cjs': 'tailwind',
    'eslint.config.js': 'eslint',
    'eslint.config.mjs': 'eslint',
    'eslint.config.ts': 'eslint',
    '.eslintrc': 'eslint',
    '.eslintrc.json': 'eslint',
    '.eslintrc.js': 'eslint',
    dockerfile: 'docker',
    'dockerfile.dev': 'docker',
    'docker-compose.yml': 'docker',
    'docker-compose.yaml': 'docker',
    'compose.yml': 'docker',
    '.dockerignore': 'docker',
    'readme.md': 'readme',
    'readme.txt': 'readme',
    license: 'license',
    'license.md': 'license',
    'license.txt': 'license',
    'changelog.md': 'markdown',
    '.gitignore': 'git',
    '.gitattributes': 'git',
    '.gitmodules': 'git',
    '.env': 'env',
    '.env.local': 'env',
    '.env.example': 'env',
    '.env.development': 'env',
    '.env.production': 'env',
    '.env.test': 'env',
    '.vscodeignore': 'settings',
    '.vsixignore': 'settings',
    '.editorconfig': 'settings',
    'settings.json': 'settings',
    'launch.json': 'settings',
    'tasks.json': 'settings',
    'schema.prisma': 'prisma',
    'drizzle.config.ts': 'sql',
    'drizzle.config.js': 'sql',
    'kubernetes.yml': 'kubernetes',
    'kubernetes.yaml': 'kubernetes',
    'k8s.yml': 'kubernetes',
    'k8s.yaml': 'kubernetes',
  },
  fileExtensions: {
    html: 'html',
    htm: 'html',
    css: 'css',
    scss: 'scss',
    sass: 'scss',
    less: 'css',
    js: 'javascript',
    mjs: 'javascript',
    cjs: 'javascript',
    ts: 'typescript',
    mts: 'typescript',
    cts: 'typescript',
    'd.ts': 'typescript',
    jsx: 'react',
    tsx: 'react_ts',
    vue: 'vue',
    py: 'python',
    pyw: 'python',
    pyi: 'python',
    java: 'java',
    jar: 'java',
    c: 'c',
    h: 'c',
    cpp: 'cpp',
    cc: 'cpp',
    cxx: 'cpp',
    hpp: 'cpp',
    php: 'php',
    go: 'go',
    rs: 'rust',
    sh: 'shell',
    bash: 'shell',
    zsh: 'shell',
    ps1: 'shell',
    rb: 'ruby',
    swift: 'swift',
    kt: 'kotlin',
    kts: 'kotlin',
    graphql: 'graphql',
    gql: 'graphql',
    json: 'json',
    jsonc: 'json',
    yml: 'yaml',
    yaml: 'yaml',
    xml: 'xml',
    toml: 'toml',
    ini: 'settings',
    conf: 'settings',
    md: 'markdown',
    mdx: 'markdown',
    sql: 'sql',
    sqlite: 'sqlite',
    sqlite3: 'sqlite',
    db: 'sqlite',
    prisma: 'prisma',
    'test.ts': 'test',
    'spec.ts': 'test',
    'test.tsx': 'test',
    'spec.tsx': 'test',
    'test.js': 'test',
    'spec.js': 'test',
    'test.jsx': 'test',
    'spec.jsx': 'test',
    png: 'image',
    jpg: 'image',
    jpeg: 'image',
    gif: 'image',
    svg: 'image',
    webp: 'image',
    ico: 'image',
    bmp: 'image',
    mp4: 'video',
    webm: 'video',
    mov: 'video',
    mkv: 'video',
    avi: 'video',
    mp3: 'audio',
    wav: 'audio',
    ogg: 'audio',
    flac: 'audio',
    m4a: 'audio',
    pdf: 'pdf',
    woff: 'font',
    woff2: 'font',
    ttf: 'font',
    otf: 'font',
    zip: 'archive',
    tar: 'archive',
    gz: 'archive',
    rar: 'archive',
    '7z': 'archive',
    env: 'env',
    lock: 'lock',
  },
  languageIds: {
    html: 'html',
    css: 'css',
    scss: 'scss',
    javascript: 'javascript',
    javascriptreact: 'react',
    typescript: 'typescript',
    typescriptreact: 'react_ts',
    python: 'python',
    java: 'java',
    c: 'c',
    cpp: 'cpp',
    php: 'php',
    go: 'go',
    rust: 'rust',
    shellscript: 'shell',
    powershell: 'shell',
    ruby: 'ruby',
    swift: 'swift',
    kotlin: 'kotlin',
    graphql: 'graphql',
    json: 'json',
    jsonc: 'json',
    yaml: 'yaml',
    xml: 'xml',
    toml: 'toml',
    markdown: 'markdown',
    sql: 'sql',
    dockerfile: 'docker',
    vue: 'vue',
    dotenv: 'env',
    ignore: 'git',
  },
};

writeSvg('icons/file-icons.json', JSON.stringify(manifest, null, 2));

const totalIcons = Object.keys(iconDefinitions).length;
console.log(`Generated ${totalIcons} icon definitions and icons/file-icons.json`);
