const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const MANIFEST_PATH = path.join(ROOT, 'icons', 'file-icons.json');

function fail(msg) {
  console.error(`[ERROR] ${msg}`);
  process.exitCode = 1;
}

function validateIcons() {
  if (!fs.existsSync(MANIFEST_PATH)) {
    fail(`Missing icon manifest: ${MANIFEST_PATH}`);
    return;
  }

  let manifest;
  try {
    manifest = JSON.parse(fs.readFileSync(MANIFEST_PATH, 'utf8'));
  } catch (err) {
    fail(`Invalid JSON in file-icons.json: ${err.message}`);
    return;
  }

  const defs = manifest.iconDefinitions || {};
  const defKeys = new Set(Object.keys(defs));
  let checkedSvgs = 0;

  for (const [key, def] of Object.entries(defs)) {
    if (!def.iconPath) {
      fail(`Icon definition "${key}" is missing iconPath.`);
      continue;
    }

    const fullPath = path.resolve(path.dirname(MANIFEST_PATH), def.iconPath);
    if (!fs.existsSync(fullPath)) {
      fail(`Missing SVG file for "${key}": ${def.iconPath}`);
      continue;
    }

    const content = fs.readFileSync(fullPath, 'utf8');
    if (!content.includes('<svg') || !content.includes('</svg>')) {
      fail(`Malformed SVG in "${def.iconPath}" (missing <svg> wrapper).`);
    }
    if (!content.includes('viewBox=')) {
      fail(`SVG "${def.iconPath}" is missing a viewBox attribute.`);
    }
    checkedSvgs++;
  }

  // Validate default fallback references
  for (const field of ['file', 'folder', 'folderExpanded', 'rootFolder', 'rootFolderExpanded']) {
    if (manifest[field] && !defKeys.has(manifest[field])) {
      fail(`Manifest field "${field}" references unknown icon "${manifest[field]}".`);
    }
  }

  // Validate mappings
  const maps = ['folderNames', 'folderNamesExpanded', 'fileNames', 'fileExtensions', 'languageIds'];
  for (const mapName of maps) {
    const map = manifest[mapName] || {};
    for (const [pattern, targetIcon] of Object.entries(map)) {
      if (!defKeys.has(targetIcon)) {
        fail(`${mapName}["${pattern}"] references unknown icon "${targetIcon}".`);
      }
    }
  }

  if (!process.exitCode) {
    console.log(
      `[OK] Validated ${checkedSvgs} SVG icon files and ${maps.length} association maps in icons/file-icons.json.`
    );
  }
}

validateIcons();
