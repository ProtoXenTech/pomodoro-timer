const test = require('node:test');
const assert = require('node:assert');
const fs = require('fs');
const path = require('path');

const rootDir = path.resolve(__dirname, '..');
const extensionDir = path.join(rootDir, 'extension');
const manifestPath = path.join(extensionDir, 'manifest.json');

test('Extension manifest exists and adheres to Manifest V3', () => {
  assert.ok(fs.existsSync(manifestPath), 'extension/manifest.json should exist');
  const manifest = JSON.parse(fs.readFileSync(manifestPath, 'utf8'));

  assert.strictEqual(manifest.manifest_version, 3, 'Must be Manifest V3');
  assert.strictEqual(manifest.name, 'Pomodoro Timer');
  assert.ok(manifest.version, 'Version must be defined');
  assert.strictEqual(manifest.author, 'ProtoXen');
  assert.strictEqual(manifest.background?.service_worker, 'background.js');
  assert.strictEqual(manifest.action?.default_popup, 'popup.html');
});

test('Extension icons exist across all standard sizes', () => {
  const iconSizes = [16, 32, 48, 128];
  for (const size of iconSizes) {
    const iconPath = path.join(extensionDir, `assets/icon${size}.png`);
    assert.ok(fs.existsSync(iconPath), `Missing icon at assets/icon${size}.png`);
  }
});

test('Core extension bundle files are present', () => {
  const required = ['background.js', 'popup.html', 'popup.js', 'offscreen.html', 'offscreen.js'];
  for (const file of required) {
    const filePath = path.join(extensionDir, file);
    assert.ok(fs.existsSync(filePath), `Missing required file: ${file}`);
  }
});
