# Installation Guide

## Local Development (Extension Development Host)
1. Open `my-premium-vscode-extension` in VS Code.
2. Run `npm install`.
3. Press `F5` to launch a new **Extension Development Host** window with Vespera loaded.

## Installing from a Packaged `.vsix`
Generate the package (or use the prebuilt one):
```bash
npm run package
```
Install it into VS Code:
```bash
code --install-extension vespera-theme-1.0.0.vsix
```

You can also install via the VS Code UI:
1. Open the **Extensions** view (`Ctrl+Shift+X` / `Cmd+Shift+X`).
2. Click the `...` menu in the top-right corner.
3. Choose **Install from VSIX...** and select `vespera-theme-1.0.0.vsix`.

## Activating Theme & Icons Independently
- Color Theme: **Command Palette** → `Preferences: Color Theme` → **Vespera Dark** or **Vespera Light**
- File Icon Theme: **Command Palette** → `Preferences: File Icon Theme` → **Vespera Icons**

## Manual Font Installation
Because VS Code extensions cannot modify system font directories:
1. Download your preferred font (e.g., JetBrains Mono, Cascadia Code, Fira Code, IBM Plex Mono, or Berkeley Mono).
2. Install the `.ttf` / `.otf` files (on Windows: right-click → **Install for all users**; on macOS: double-click → **Install Font**).
3. Restart VS Code.
4. Run `Vespera: Apply Recommended Typography & Theme Settings`.
