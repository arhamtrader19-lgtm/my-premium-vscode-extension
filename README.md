<p align="center">
  <img src="./assets/branding/icon.png" alt="Vespera Logo" width="96" height="96" />
</p>

<h1 align="center">Vespera Theme &amp; Icons</h1>

<p align="center">
  A refined twilight dark &amp; crisp daylight VS Code color theme paired with original geometric file icons and curated typography.
</p>

<p align="center">
  <img src="./assets/branding/banner.png" alt="Vespera Banner" width="100%" />
</p>

---

## Features

- **Vespera Dark**: Deep obsidian-slate canvas (`#12151C`) with low-glare elevated chrome (`#0F1218`), accessible contrast, semantic token highlighting, rainbow bracket pairs, and a matched ANSI terminal palette.
- **Vespera Light**: Clean warm-porcelain daylight counterpart (`#F9FAFC`) engineered with WCAG-balanced accents.
- **Vespera Icons**: Original 24×24 geometric SVG icon pack covering languages, frameworks, databases, config files, lockfiles, tests, media, documentation, and 22+ folder icons (closed & open states).
- **Zero-Bloat Extension**: Lazy activation, zero runtime dependencies, and tiny VSIX footprint.
- **Built-in Commands**:
  - `Vespera: Apply Recommended Typography & Theme Settings`
  - `Vespera: Open Font & Typography Guide`
  - `Vespera: Open Design System Color Palette`

---

## Screenshots

> Preview graphics are stored in [`assets/branding/`](./assets/branding/) and [`assets/screenshots/`](./assets/screenshots/).

| Dark Theme & Icons | Design Token Palette |
| --- | --- |
| ![Vespera Banner](./assets/branding/banner.png) | Run `Vespera: Open Design System Color Palette` inside VS Code |

---

## Installation

### From a local `.vsix` file
```bash
code --install-extension vespera-theme-1.0.0.vsix
```

### Selecting Theme & Icons Independently
1. **Color Theme**: Open Command Palette (`Ctrl+Shift+P` / `Cmd+Shift+P`) → **Preferences: Color Theme** → select **Vespera Dark** or **Vespera Light**.
2. **File Icon Theme**: Open Command Palette → **Preferences: File Icon Theme** → select **Vespera Icons**.

---

## Recommended Fonts

VS Code extensions cannot silently install system fonts. Install any of these manually, restart VS Code, and enable ligatures:

| Font | License | Best For |
| --- | --- | --- |
| [Cascadia Code](https://github.com/microsoft/cascadia-code/releases) | Free (SIL OFL) | Crisp Windows/VS Code experience & italics |
| [JetBrains Mono](https://www.jetbrains.com/lp/mono/) | Free (SIL OFL) | High x-height readability for long sessions |
| [Fira Code](https://github.com/tonsky/FiraCode/releases) | Free (SIL OFL) | Extensive programming ligatures |
| [IBM Plex Mono](https://github.com/IBM/plex/releases) | Free (SIL OFL) | Editorial balance & clarity |
| [Berkeley Mono](https://berkeleygraphics.com/typefaces/berkeley-mono/) | Optional (Paid) | Minimalist terminal-inspired aesthetic |

---

## Recommended Settings Configuration

Run **`Vespera: Apply Recommended Typography & Theme Settings`** from the Command Palette, or copy this snippet into your `settings.json`:

```json
{
  "workbench.colorTheme": "Vespera Dark",
  "workbench.iconTheme": "Vespera Icons",
  "editor.fontFamily": "'JetBrains Mono', 'Cascadia Code', 'Fira Code', 'IBM Plex Mono', monospace",
  "editor.fontSize": 14,
  "editor.fontWeight": "400",
  "editor.lineHeight": 1.6,
  "editor.letterSpacing": 0.2,
  "editor.fontLigatures": true,
  "editor.cursorBlinking": "smooth",
  "editor.cursorSmoothCaretAnimation": "on",
  "editor.bracketPairColorization.enabled": true,
  "editor.guides.bracketPairs": "active",
  "editor.semanticHighlighting.enabled": true
}
```

---

## Supported Languages & Ecosystems

- **Web**: HTML, CSS, SCSS, JavaScript, TypeScript, React (JSX/TSX), Next.js, Vue, Tailwind CSS, Vite, GraphQL
- **Backend & Systems**: Python, Java, C, C++, PHP, Go, Rust, Ruby, Swift, Kotlin, Node.js, Shell/PowerShell
- **Data & Cloud**: SQL, SQLite, Prisma, Drizzle config, Docker, Kubernetes, JSON, YAML, XML, TOML
- **Tooling & Media**: Git/GitHub, ESLint, tsconfig, npm/pnpm/yarn lockfiles, `.env`, Markdown, PDF, Images, Video, Audio, Fonts, Archives

See [`docs/ICONS.md`](./docs/ICONS.md) for the complete file and folder mapping reference.

---

## Documentation

- [Installation Guide](./docs/INSTALLATION.md)
- [Configuration & Typography Guide](./docs/CONFIGURATION.md)
- [File & Folder Icon Reference](./docs/ICONS.md)
- [Marketplace Publishing Guide](./docs/PUBLISHING.md)

---

## Troubleshooting

- **Icons not showing**: Ensure `workbench.iconTheme` is set to `"Vespera Icons"` and reload the VS Code window.
- **Ligatures not rendering**: Verify the font is installed on your OS (restart VS Code after installing) and `"editor.fontLigatures": true` is enabled.
- **Colors look washed out**: Disable conflicting theme customizations under `workbench.colorCustomizations` in `settings.json`.

---

## Version History

See [`CHANGELOG.md`](./CHANGELOG.md) for release notes.

---

## License

Released under the [MIT License](./LICENSE). All icons, branding, and theme definitions are original works created for Vespera.
