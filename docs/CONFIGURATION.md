# Configuration & Typography Guide

Vespera's Color Theme and File Icon Theme can be used together or independently.

## Recommended Editor Settings
A ready-to-use copy lives in `.vscode/settings.json`. You can apply these globally anytime by running:
```
Vespera: Apply Recommended Typography & Theme Settings
```

## Key Settings Explained
- `editor.fontFamily`: Lists fallback monospace fonts in priority order. Put your favorite installed font first.
- `editor.fontLigatures`: Set to `true` to turn multi-character operators (`=>`, `!==`, `>=`, `===`) into crisp typographic glyphs.
- `editor.lineHeight`: `1.6` gives generous vertical breathing room for code scanning.
- `editor.letterSpacing`: `0.2` slightly opens tracking on dense symbols.
- `editor.semanticHighlighting.enabled`: `true` enables Vespera's semantic token layer for exact TypeScript/Python/Rust symbol distinction.
- `editor.bracketPairColorization.enabled`: `true` activates Vespera's 6-level harmonious bracket colors.
- `terminal.integrated.fontFamily`: Matches your editor font so terminal output feels cohesive.

## Switching Between Dark and Light
```json
{
  "workbench.autoDetectColorScheme": true,
  "workbench.preferredDarkColorTheme": "Vespera Dark",
  "workbench.preferredLightColorTheme": "Vespera Light"
}
```
