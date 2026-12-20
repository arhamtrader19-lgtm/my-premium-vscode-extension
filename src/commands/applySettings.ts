import * as vscode from 'vscode';

export const RECOMMENDED_TYPOGRAPHY_SETTINGS: Record<string, unknown> = {
  'editor.fontFamily':
    "'JetBrains Mono', 'Cascadia Code', 'Fira Code', 'IBM Plex Mono', monospace",
  'editor.fontSize': 14,
  'editor.fontWeight': '400',
  'editor.lineHeight': 1.6,
  'editor.letterSpacing': 0.2,
  'editor.fontLigatures': true,
  'editor.cursorBlinking': 'smooth',
  'editor.cursorSmoothCaretAnimation': 'on',
  'editor.cursorStyle': 'line',
  'editor.cursorWidth': 2,
  'editor.smoothScrolling': true,
  'editor.renderLineHighlight': 'all',
  'editor.bracketPairColorization.enabled': true,
  'editor.guides.bracketPairs': 'active',
  'editor.guides.indentation': true,
  'editor.inlayHints.enabled': 'on',
  'editor.semanticHighlighting.enabled': true,
  'editor.minimap.renderCharacters': false,
  'editor.padding.top': 12,
  'editor.padding.bottom': 12,
  'workbench.tree.indent': 16,
  'workbench.tree.renderIndentGuides': 'always',
  'terminal.integrated.fontFamily':
    "'JetBrains Mono', 'Cascadia Code', 'Fira Code', monospace",
  'terminal.integrated.fontSize': 13,
  'terminal.integrated.lineHeight': 1.35,
  'terminal.integrated.cursorBlinking': true,
  'terminal.integrated.cursorStyle': 'line',
};

export const RECOMMENDED_THEME_SETTINGS: Record<string, unknown> = {
  'workbench.colorTheme': 'Vespera Dark',
  'workbench.iconTheme': 'Vespera Icons',
};

interface PresetOption extends vscode.QuickPickItem {
  id: 'all' | 'typography' | 'preview';
}

export async function applyRecommendedSettings(): Promise<void> {
  const options: PresetOption[] = [
    {
      id: 'all',
      label: '$(sparkle) Apply Complete Vespera Experience',
      description: 'Theme + File Icons + Typography + Terminal',
      detail: 'Sets Vespera Dark, Vespera Icons, ligatures, smooth cursor, and balanced spacing globally.',
    },
    {
      id: 'typography',
      label: '$(text-size) Apply Typography Settings Only',
      description: 'Keep your current color & icon themes',
      detail: 'Applies recommended font stack, ligatures, line height, cursor, and bracket guides.',
    },
    {
      id: 'preview',
      label: '$(json) Preview Recommended settings.json',
      description: 'Inspect without changing anything',
      detail: 'Opens a read-only JSON preview you can copy selectively.',
    },
  ];

  const picked = await vscode.window.showQuickPick(options, {
    title: 'Vespera — Recommended Editor Settings',
    placeHolder: 'Choose which settings to apply to your User Settings',
  });

  if (!picked) {
    return;
  }

  if (picked.id === 'preview') {
    const combined = {
      ...RECOMMENDED_THEME_SETTINGS,
      ...RECOMMENDED_TYPOGRAPHY_SETTINGS,
    };
    const doc = await vscode.workspace.openTextDocument({
      language: 'jsonc',
      content: JSON.stringify(combined, null, 2),
    });
    await vscode.window.showTextDocument(doc, { preview: true });
    return;
  }

  const config = vscode.workspace.getConfiguration();
  const targetSettings =
    picked.id === 'all'
      ? { ...RECOMMENDED_THEME_SETTINGS, ...RECOMMENDED_TYPOGRAPHY_SETTINGS }
      : RECOMMENDED_TYPOGRAPHY_SETTINGS;

  for (const [key, value] of Object.entries(targetSettings)) {
    await config.update(key, value, vscode.ConfigurationTarget.Global);
  }

  const action = await vscode.window.showInformationMessage(
    picked.id === 'all'
      ? 'Vespera theme, icons, and typography settings have been applied.'
      : 'Vespera typography settings have been applied.',
    'Open Font Guide'
  );

  if (action === 'Open Font Guide') {
    await vscode.commands.executeCommand('vespera.openFontGuide');
  }
}
