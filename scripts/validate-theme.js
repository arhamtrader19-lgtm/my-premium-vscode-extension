const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const THEME_FILES = [
  'themes/my-premium-dark-color-theme.json',
  'themes/my-premium-light-color-theme.json',
];

const HEX_COLOR_RE = /^#([0-9a-fA-F]{3}|[0-9a-fA-F]{4}|[0-9a-fA-F]{6}|[0-9a-fA-F]{8})$/;

function fail(msg) {
  console.error(`[ERROR] ${msg}`);
  process.exitCode = 1;
}

function validateThemeFile(relPath) {
  const fullPath = path.join(ROOT, relPath);
  if (!fs.existsSync(fullPath)) {
    fail(`Missing theme file: ${relPath}`);
    return;
  }

  let theme;
  try {
    theme = JSON.parse(fs.readFileSync(fullPath, 'utf8'));
  } catch (err) {
    fail(`Invalid JSON in ${relPath}: ${err.message}`);
    return;
  }

  if (!theme.name || typeof theme.name !== 'string') {
    fail(`${relPath}: missing valid "name" field.`);
  }
  if (!['dark', 'light', 'hc', 'hcLight'].includes(theme.type)) {
    fail(`${relPath}: invalid "type" field "${theme.type}".`);
  }

  const colors = theme.colors || {};
  const colorEntries = Object.entries(colors);
  if (colorEntries.length < 30) {
    fail(`${relPath}: expected at least 30 UI color tokens, found ${colorEntries.length}.`);
  }

  for (const [token, value] of colorEntries) {
    if (typeof value !== 'string' || !HEX_COLOR_RE.test(value)) {
      fail(`${relPath}: invalid hex color "${value}" for token "${token}".`);
    }
  }

  const tokenColors = theme.tokenColors || [];
  if (!Array.isArray(tokenColors) || tokenColors.length < 15) {
    fail(`${relPath}: expected at least 15 tokenColors rules, found ${tokenColors.length}.`);
  }

  for (const [i, rule] of tokenColors.entries()) {
    if (!rule.scope) {
      fail(`${relPath}: tokenColors[${i}] is missing "scope".`);
    }
    if (!rule.settings || typeof rule.settings !== 'object') {
      fail(`${relPath}: tokenColors[${i}] is missing "settings".`);
      continue;
    }
    if (rule.settings.foreground && !HEX_COLOR_RE.test(rule.settings.foreground)) {
      fail(`${relPath}: invalid foreground hex "${rule.settings.foreground}" in tokenColors[${i}].`);
    }
  }

  console.log(
    `[OK] ${relPath}: ${colorEntries.length} UI colors, ${tokenColors.length} syntax rules.`
  );
}

// Validate package.json contribution paths as well
function validatePackageContributions() {
  const pkgPath = path.join(ROOT, 'package.json');
  const pkg = JSON.parse(fs.readFileSync(pkgPath, 'utf8'));

  for (const theme of pkg.contributes?.themes || []) {
    const resolved = path.join(ROOT, theme.path);
    if (!fs.existsSync(resolved)) {
      fail(`package.json theme "${theme.label}" path does not exist: ${theme.path}`);
    }
  }
  for (const iconTheme of pkg.contributes?.iconThemes || []) {
    const resolved = path.join(ROOT, iconTheme.path);
    if (!fs.existsSync(resolved)) {
      fail(`package.json iconTheme "${iconTheme.label}" path does not exist: ${iconTheme.path}`);
    }
  }
  if (pkg.icon && !fs.existsSync(path.join(ROOT, pkg.icon))) {
    fail(`package.json icon path does not exist: ${pkg.icon}`);
  }
}

for (const file of THEME_FILES) {
  validateThemeFile(file);
}
validatePackageContributions();
