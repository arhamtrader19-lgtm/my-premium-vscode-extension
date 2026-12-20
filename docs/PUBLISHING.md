# VS Code Marketplace Publishing Guide

Follow these steps when you are ready to publish **Vespera Theme & Icons** to the Visual Studio Marketplace.

## 1. Update Placeholder Metadata in `package.json`
Replace:
- `"publisher": "your-publisher-id"` with your real VS Marketplace Publisher ID.
- `"repository"`, `"bugs"`, and `"homepage"` URLs with your actual GitHub repository URL.

## 2. Create a Publisher Account & Personal Access Token (PAT)
1. Go to [Visual Studio Marketplace Manage](https://marketplace.visualstudio.com/manage).
2. Sign in with a Microsoft account and create a publisher ID matching `package.json`.
3. In Azure DevOps, create a **Personal Access Token (PAT)**:
   - Organization: **All accessible organizations**
   - Scopes: **Marketplace → Manage**
   - Copy and store the token securely (never commit it to git).

## 3. Run Local Checks & Generate VSIX
```bash
cd my-premium-vscode-extension
npm install
npm run check
npm run package
```
This creates `vespera-theme-1.0.0.vsix`.

## 4. Test the Package Locally
```bash
code --install-extension vespera-theme-1.0.0.vsix
```
Verify:
- `Vespera Dark` and `Vespera Light` render cleanly across multiple languages.
- `Vespera Icons` displays crisp file and folder icons.
- All three `Vespera:` commands open properly from the Command Palette.

## 5. Authenticate & Publish
```bash
npx @vscode/vsce login <your-publisher-id>
npm run publish
```
For future updates, bump the version automatically:
```bash
npx @vscode/vsce publish patch   # or minor / major
```
