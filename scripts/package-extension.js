const fs = require('fs');
const path = require('path');
const JSZip = require('jszip');

const rootDir = path.resolve(__dirname, '..');
const extensionDir = path.join(rootDir, 'extension');
const distDir = path.join(rootDir, 'dist');
const publicDir = path.join(rootDir, 'public');
const downloadsDir = path.join(publicDir, 'downloads');

async function packageExtension() {
  console.log('📦 Validating and packaging Pomodoro Timer extension...');

  // Ensure directories exist
  if (!fs.existsSync(distDir)) {
    fs.mkdirSync(distDir, { recursive: true });
  }
  if (!fs.existsSync(downloadsDir)) {
    fs.mkdirSync(downloadsDir, { recursive: true });
  }

  // Validate manifest.json
  const manifestPath = path.join(extensionDir, 'manifest.json');
  if (!fs.existsSync(manifestPath)) {
    throw new Error('manifest.json not found in extension directory! Run `npm run build` first.');
  }

  const manifest = JSON.parse(fs.readFileSync(manifestPath, 'utf-8'));
  console.log(`✅ Manifest verified: ${manifest.name} (v${manifest.version})`);

  // Verify critical files
  const requiredFiles = ['manifest.json', 'background.js', 'popup.html', 'popup.js'];
  for (const file of requiredFiles) {
    const filePath = path.join(extensionDir, file);
    if (!fs.existsSync(filePath)) {
      throw new Error(`Missing required extension file: ${file}`);
    }
  }

  // Verify required icons
  const requiredIcons = [
    'assets/icon16.png',
    'assets/icon32.png',
    'assets/icon48.png',
    'assets/icon128.png',
  ];
  for (const icon of requiredIcons) {
    const iconPath = path.join(extensionDir, icon);
    if (!fs.existsSync(iconPath)) {
      throw new Error(`Missing required extension icon: ${icon}`);
    }
  }
  console.log('✅ Extension assets & icons verified.');

  // Create ZIP archive
  const zip = new JSZip();

  function addFolderToZip(folderPath, zipFolder) {
    const items = fs.readdirSync(folderPath);
    for (const item of items) {
      if (item === '.DS_Store' || item.endsWith('.map')) continue;
      const fullPath = path.join(folderPath, item);
      const stat = fs.statSync(fullPath);
      if (stat.isDirectory()) {
        const subZip = zipFolder.folder(item);
        addFolderToZip(fullPath, subZip);
      } else {
        const fileContent = fs.readFileSync(fullPath);
        zipFolder.file(item, fileContent);
      }
    }
  }

  addFolderToZip(extensionDir, zip);

  const zipBuffer = await zip.generateAsync({
    type: 'nodebuffer',
    compression: 'DEFLATE',
    compressionOptions: { level: 9 },
  });

  const distZipPath = path.join(distDir, 'pomodoro-timer.zip');
  const rootZipPath = path.join(rootDir, `pomodoro-timer-v${manifest.version}.zip`);
  const downloadsZipPath = path.join(downloadsDir, 'pomodoro-timer.zip');

  fs.writeFileSync(distZipPath, zipBuffer);
  fs.writeFileSync(rootZipPath, zipBuffer);
  fs.writeFileSync(downloadsZipPath, zipBuffer);

  const sizeKb = (zipBuffer.length / 1024).toFixed(1);
  console.log(`🎉 Extension packaged successfully into:`);
  console.log(`   - ${rootZipPath} (${sizeKb} KB)`);
  console.log(`   - ${distZipPath} (${sizeKb} KB)`);
  console.log(`   - ${downloadsZipPath} (${sizeKb} KB)`);
}

packageExtension().catch((err) => {
  console.error('❌ Failed to package extension:', err);
  process.exit(1);
});
