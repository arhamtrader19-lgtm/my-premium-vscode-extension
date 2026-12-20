import * as vscode from 'vscode';
import { applyRecommendedSettings } from './commands/applySettings';
import { openFontGuide } from './commands/fontGuide';
import { openColorPalette } from './commands/colorPalette';

export function activate(context: vscode.ExtensionContext): void {
  const applySettingsCmd = vscode.commands.registerCommand(
    'vespera.applyRecommendedSettings',
    () => applyRecommendedSettings()
  );

  const fontGuideCmd = vscode.commands.registerCommand(
    'vespera.openFontGuide',
    () => openFontGuide(context)
  );

  const colorPaletteCmd = vscode.commands.registerCommand(
    'vespera.openColorPalette',
    () => openColorPalette(context)
  );

  context.subscriptions.push(applySettingsCmd, fontGuideCmd, colorPaletteCmd);
}

export function deactivate(): void {
  // No persistent resources or listeners to tear down.
}
