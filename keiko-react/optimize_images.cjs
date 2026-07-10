const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');
const sharp = require('sharp');

const srcDir = path.join(__dirname, 'src');
const publicAssetsDir = path.join(__dirname, 'public', 'assets');
const rootHtml = path.join(__dirname, 'index.html');

// 1. Find all referenced images
let referencedImages = new Set();
const regex = /([a-zA-Z0-9_.-]+\.(png|webp|jpg|jpeg))/g;

function scanDir(dir) {
  const files = fs.readdirSync(dir);
  for (const file of files) {
    const fullPath = path.join(dir, file);
    const stat = fs.statSync(fullPath);
    if (stat.isDirectory()) {
      scanDir(fullPath);
    } else if (['.jsx', '.js', '.css', '.html'].includes(path.extname(file))) {
      const content = fs.readFileSync(fullPath, 'utf8');
      let match;
      while ((match = regex.exec(content)) !== null) {
        referencedImages.add(match[1]);
      }
    }
  }
}

scanDir(srcDir);
// Scan index.html
const htmlContent = fs.readFileSync(rootHtml, 'utf8');
let match;
while ((match = regex.exec(htmlContent)) !== null) {
  referencedImages.add(match[1]);
}

console.log('Referenced images:', Array.from(referencedImages));

// 2. Delete unreferenced images in public/assets
if (fs.existsSync(publicAssetsDir)) {
  const publicFiles = fs.readdirSync(publicAssetsDir);
  for (const file of publicFiles) {
    if (['.png', '.webp', '.jpg', '.jpeg'].includes(path.extname(file))) {
      if (!referencedImages.has(file)) {
        console.log(`Deleting unused image: ${file}`);
        fs.unlinkSync(path.join(publicAssetsDir, file));
      }
    }
  }
}

// 3. Convert and rename specific images to WebP
const conversionMap = {
  'perla.png': 'perla-espinoza-alcaldesa-la-molina.webp',
  'banner.png': 'perla-espinoza-mitin-la-molina.webp',
  'voces-naranjas-1.jpg': 'voces-molinenses-edicion-1.webp',
  'voces-naranjas-2.jpg': 'voces-molinenses-edicion-2.webp',
  'voces-naranjas-3.jpg': 'voces-molinenses-edicion-3.webp',
  'voces-naranjas-4.jpg': 'voces-molinenses-edicion-4.webp',
  'voces-naranjas-5.jpg': 'voces-molinenses-edicion-5.webp',
  'voces-naranjas-6.jpg': 'voces-molinenses-edicion-6.webp',
};

async function processImages() {
  for (const [oldName, newName] of Object.entries(conversionMap)) {
    const oldPath = path.join(publicAssetsDir, oldName);
    const newPath = path.join(publicAssetsDir, newName);
    if (fs.existsSync(oldPath)) {
      console.log(`Converting ${oldName} to ${newName}`);
      await sharp(oldPath)
        .webp({ quality: 80 })
        .toFile(newPath);
      // Delete original
      fs.unlinkSync(oldPath);
    } else {
      console.log(`Could not find ${oldName} to convert.`);
    }
  }
  console.log('Image processing completed.');
}

processImages().catch(console.error);
