import * as vscode from 'vscode';

interface TokenGroup {
  title: string;
  tokens: Array<{ name: string; hex: string; role: string }>;
}

const DARK_TOKENS: TokenGroup[] = [
  {
    title: 'Surfaces & Borders',
    tokens: [
      { name: 'bg-surface', hex: '#0F1218', role: 'Sidebar, Activity Bar, Panel, Terminal' },
      { name: 'bg-canvas', hex: '#12151C', role: 'Primary Editor Background' },
      { name: 'bg-elevated', hex: '#1A1E28', role: 'Menus, Hover, Suggest Widget' },
      { name: 'bg-selection', hex: '#2C3554', role: 'Editor Text Selection' },
      { name: 'border-subtle', hex: '#1E2330', role: 'Layout Dividers & Tab Borders' },
    ],
  },
  {
    title: 'Typography Foregrounds',
    tokens: [
      { name: 'fg-primary', hex: '#D8DEE9', role: 'Primary Code & Variables' },
      { name: 'fg-secondary', hex: '#9AA5B8', role: 'UI Labels & Secondary Text' },
      { name: 'fg-comment', hex: '#6B758A', role: 'Comments (Italic)' },
      { name: 'fg-muted', hex: '#616B7E', role: 'Disabled & Subtle Icons' },
    ],
  },
  {
    title: 'Syntax Accents',
    tokens: [
      { name: 'iris', hex: '#9B8CF8', role: 'Keywords, Cursor, Active Indicators' },
      { name: 'orchid', hex: '#C990F2', role: 'Storage Types, Decorators, Modifiers' },
      { name: 'sky', hex: '#6CC4F8', role: 'Functions, Methods, Links' },
      { name: 'teal', hex: '#59C9C0', role: 'Operators, Regex, Escapes' },
      { name: 'mint', hex: '#7AD9A8', role: 'Strings, Git Added, Success' },
      { name: 'amber', hex: '#EBC07A', role: 'Classes, Types, Warnings' },
      { name: 'peach', hex: '#F0A17E', role: 'Numbers, Constants, Booleans' },
      { name: 'coral', hex: '#F28394', role: 'HTML/JSX Tags, Errors, Deleted' },
    ],
  },
];

const LIGHT_TOKENS: TokenGroup[] = [
  {
    title: 'Surfaces & Foregrounds',
    tokens: [
      { name: 'bg-canvas', hex: '#F9FAFC', role: 'Primary Light Editor Background' },
      { name: 'bg-surface', hex: '#F1F3F7', role: 'Sidebar, Panel, Status Bar' },
      { name: 'bg-selection', hex: '#DCE1F7', role: 'Selection Highlight' },
      { name: 'fg-primary', hex: '#222736', role: 'Primary Ink Text' },
    ],
  },
  {
    title: 'Light Syntax Accents',
    tokens: [
      { name: 'iris', hex: '#5B46C6', role: 'Keywords & Focus' },
      { name: 'orchid', hex: '#8E3BB5', role: 'Storage & Decorators' },
      { name: 'sky', hex: '#1B72B8', role: 'Functions & Methods' },
      { name: 'teal', hex: '#127A76', role: 'Operators' },
      { name: 'mint', hex: '#1F7F53', role: 'Strings' },
      { name: 'amber', hex: '#9E670E', role: 'Classes & Types' },
      { name: 'peach', hex: '#B85124', role: 'Numbers & Constants' },
      { name: 'coral', hex: '#C43B54', role: 'Tags & Errors' },
    ],
  },
];

function renderGroups(groups: TokenGroup[]): string {
  return groups
    .map(
      (group) => `
      <h3>${group.title}</h3>
      <div class="grid">
        ${group.tokens
          .map(
            (token) => `
          <div class="swatch">
            <div class="chip" style="background: ${token.hex};"></div>
            <div class="info">
              <div class="name">${token.name} <span>${token.hex}</span></div>
              <div class="role">${token.role}</div>
            </div>
          </div>`
          )
          .join('')}
      </div>`
    )
    .join('\n');
}

export function openColorPalette(_context: vscode.ExtensionContext): void {
  const panel = vscode.window.createWebviewPanel(
    'vesperaColorPalette',
    'Vespera: Design System Color Palette',
    vscode.ViewColumn.One,
    { enableScripts: false }
  );

  panel.webview.html = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Vespera Design System Color Palette</title>
  <style>
    body {
      font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
      background: #12151C;
      color: #D8DEE9;
      margin: 0;
      padding: 28px 32px 48px;
      max-width: 960px;
    }
    h1 { font-size: 26px; margin: 0 0 6px; letter-spacing: -0.02em; }
    h2 { font-size: 19px; margin: 28px 0 8px; color: #9B8CF8; border-bottom: 1px solid #1E2330; padding-bottom: 6px; }
    h3 { font-size: 14px; margin: 18px 0 10px; color: #9AA5B8; text-transform: uppercase; letter-spacing: 0.06em; }
    .subtitle { color: #8B95A8; margin: 0 0 16px; font-size: 14px; }
    .grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
      gap: 10px;
    }
    .swatch {
      background: #181C26;
      border: 1px solid #252B3B;
      border-radius: 10px;
      padding: 10px;
      display: flex;
      gap: 10px;
      align-items: center;
    }
    .chip {
      width: 34px;
      height: 34px;
      border-radius: 8px;
      border: 1px solid rgba(255,255,255,0.14);
      flex-shrink: 0;
    }
    .name { font-weight: 600; font-size: 13px; color: #E6EAF2; }
    .name span { font-family: monospace; color: #9AA5B8; font-weight: 400; font-size: 12px; margin-left: 4px; }
    .role { font-size: 11.5px; color: #8B95A8; margin-top: 2px; }
  </style>
</head>
<body>
  <h1>Vespera Design System</h1>
  <p class="subtitle">Balanced color tokens engineered for high contrast, low eye strain, and crisp semantic hierarchy.</p>

  <h2>Vespera Dark</h2>
  ${renderGroups(DARK_TOKENS)}

  <h2>Vespera Light</h2>
  ${renderGroups(LIGHT_TOKENS)}
</body>
</html>`;
}
