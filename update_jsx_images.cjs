const fs = require('fs');
const path = require('path');

const srcDir = path.join(__dirname, 'src', 'components');

const replacements = {
  'voces-naranjas-1.jpg': 'voces-molinenses-edicion-1.webp',
  'voces-naranjas-2.jpg': 'voces-molinenses-edicion-2.webp',
  'voces-naranjas-3.jpg': 'voces-molinenses-edicion-3.webp',
  'voces-naranjas-4.jpg': 'voces-molinenses-edicion-4.webp',
  'voces-naranjas-5.jpg': 'voces-molinenses-edicion-5.webp',
  'voces-naranjas-6.jpg': 'voces-molinenses-edicion-6.webp'
};

const filesToUpdate = ['Noticias.jsx', 'Secciones.jsx'];

for (const file of filesToUpdate) {
  const filePath = path.join(srcDir, file);
  if (fs.existsSync(filePath)) {
    let content = fs.readFileSync(filePath, 'utf8');
    for (const [oldVal, newVal] of Object.entries(replacements)) {
      content = content.replace(new RegExp(oldVal, 'g'), newVal);
    }
    
    // Check missing alt tags in Noticias and Secciones
    // We can manually review but regex replace is done here.
    
    fs.writeFileSync(filePath, content);
    console.log(`Updated images in ${file}`);
  }
}
