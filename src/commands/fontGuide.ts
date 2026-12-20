import * as vscode from 'vscode';

interface FontRecommendation {
  name: string;
  license: string;
  ligatures: string;
  weights: string;
  url: string;
  note: string;
  sample: string;
}

const RECOMMENDED_FONTS: FontRecommendation[] = [
  {
    name: 'Cascadia Code',
    license: 'Free · SIL OFL',
    ligatures: 'Yes (native)',
    weights: '200–700 + Italic',
    url: 'https://github.com/microsoft/cascadia-code/releases',
    note: 'Designed by Microsoft for Windows Terminal and VS Code with crisp italics and balanced spacing.',
    sample: 'const render = (x: number) => x >= 0 ? x !== 42 : null;',
  },
  {
    name: 'JetBrains Mono',
    license: 'Free · SIL OFL',
    ligatures: 'Yes (code-focused)',
    weights: '100–800 + Italic',
    url: 'https://www.jetbrains.com/lp/mono/',
    note: 'Increased x-height keeps lowercase identifiers effortless to scan across long sessions.',
    sample: 'export async function fetchUser(id: string): Promise<User> { ... }',
  },
  {
    name: 'Fira Code',
    license: 'Free · SIL OFL',
    ligatures: 'Yes (extensive)',
    weights: '300–700',
    url: 'https://github.com/tonsky/FiraCode/releases',
    note: 'The pioneer of programming ligatures with unmistakable arrows, comparisons, and operators.',
    sample: 'items.filter(item => item.score >= 90 && item.active !== false);',
  },
  {
    name: 'IBM Plex Mono',
    license: 'Free · SIL OFL',
    ligatures: 'Optional',
    weights: '100–700 + Italic',
    url: 'https://github.com/IBM/plex/releases',
    note: 'Editorial precision with engineered curves and extraordinary readability in both dark and light modes.',
    sample: 'type Result<T> = { ok: true; data: T } | { ok: false; error: string };',
  },
  {
    name: 'Berkeley Mono',
    license: 'Optional · Paid',
    ligatures: 'Optional',
    weights: '400–700 + Italic',
    url: 'https://berkeleygraphics.com/typefaces/berkeley-mono/',
    note: 'A boutique neo-grotesque monospace inspired by classic computing terminals for minimalists.',
    sample: 'SELECT id, email FROM users WHERE status = \'active\' LIMIT 25;',
  },
];

function getFontGuideHtml(): string {
  const cards = RECOMMENDED_FONTS.map(
    (font) => `
      <div class="card">
        <div class="card-header">
          <div>
            <h2>${font.name}</h2>
            <span class="meta">${font.license} · Weights: ${font.weights} · Ligatures: ${font.ligatures}</span>
          </div>
          <a class="btn" href="${font.url}">Download</a>
        </div>
        <p class="note">${font.note}</p>
        <pre class="sample" style="font-family: '${font.name}', monospace;">${font.sample}</pre>
      </div>`
  ).join('\n');

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Vespera Font & Typography Guide</title>
  <style>
    :root {
      color-scheme: dark light;
      --bg: #12151C;
      --surface: #181C26;
      --border: #282F40;
      --text: #D8DEE9;
      --muted: #8B95A8;
      --accent: #9B8CF8;
      --accent-soft: #9B8CF81F;
      --code: #7AD9A8;
    }
    body {
      font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
      background: var(--bg);
      color: var(--text);
      margin: 0;
      padding: 28px 32px 48px;
      line-height: 1.55;
      max-width: 900px;
    }
    h1 {
      font-size: 26px;
      margin: 0 0 6px;
      letter-spacing: -0.02em;
    }
    .subtitle {
      color: var(--muted);
      margin: 0 0 22px;
      font-size: 14px;
    }
    .callout {
      background: var(--accent-soft);
      border: 1px solid #9B8CF855;
      border-radius: 10px;
      padding: 14px 16px;
      margin-bottom: 24px;
      font-size: 13px;
    }
    .card {
      background: var(--surface);
      border: 1px solid var(--border);
      border-radius: 12px;
      padding: 16px 18px;
      margin-bottom: 14px;
    }
    .card-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 12px;
    }
    .card h2 {
      margin: 0;
      font-size: 17px;
      color: #E6EAF2;
    }
    .meta {
      font-size: 12px;
      color: var(--muted);
    }
    .note {
      margin: 10px 0 12px;
      color: #B4BDCE;
      font-size: 13.5px;
    }
    .sample {
      margin: 0;
      padding: 12px 14px;
      background: #0F1218;
      border: 1px solid #1E2330;
      border-radius: 8px;
      color: var(--code);
      font-size: 13px;
      overflow-x: auto;
    }
    .btn {
      display: inline-block;
      padding: 6px 12px;
      border-radius: 7px;
      background: var(--accent);
      color: #0F1218;
      text-decoration: none;
      font-size: 12px;
      font-weight: 600;
      white-space: nowrap;
    }
    .btn:hover { opacity: 0.9; }
    .snippet {
      margin-top: 24px;
      background: #0F1218;
      border: 1px solid var(--border);
      border-radius: 12px;
      padding: 16px 18px;
    }
    .snippet h3 {
      margin: 0 0 10px;
      font-size: 15px;
    }
    .snippet pre {
      margin: 0;
      font-size: 12.5px;
      color: #6CC4F8;
      overflow-x: auto;
    }
  </style>
</head>
<body>
  <h1>Vespera Font &amp; Typography Guide</h1>
  <p class="subtitle">Curated monospace fonts tuned for long coding sessions, balanced ligatures, and crisp contrast.</p>

  <div class="callout">
    <strong>Note:</strong> VS Code extensions cannot silently install fonts onto your operating system. Download and install any font below manually, restart VS Code, then run <code>Vespera: Apply Recommended Typography &amp; Theme Settings</code>.
  </div>

  ${cards}

  <div class="snippet">
    <h3>Recommended settings.json Snippet</h3>
    <pre>{
  "editor.fontFamily": "'JetBrains Mono', 'Cascadia Code', 'Fira Code', 'IBM Plex Mono', monospace",
  "editor.fontSize": 14,
  "editor.lineHeight": 1.6,
  "editor.letterSpacing": 0.2,
  "editor.fontLigatures": true,
  "editor.fontWeight": "400"
}</pre>
  </div>
</body>
</html>`;
}

export function openFontGuide(_context: vscode.ExtensionContext): void {
  const panel = vscode.window.createWebviewPanel(
    'vesperaFontGuide',
    'Vespera: Font & Typography Guide',
    vscode.ViewColumn.One,
    { enableScripts: false }
  );

  panel.webview.html = getFontGuideHtml();
}
