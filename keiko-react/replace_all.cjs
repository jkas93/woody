const fs = require('fs');
const path = require('path');

const srcDir = path.join(__dirname, 'src', 'components');

const replacements = [
  { regex: /KEIKO FUJIMORI/g, replace: 'PERLA ESPINOZA' },
  { regex: /Keiko Fujimori/g, replace: 'Perla Espinoza' },
  { regex: /KEIKO/g, replace: 'PERLA' },
  { regex: /Keiko/g, replace: 'Perla' },
  { regex: /FUJIMORI/g, replace: 'ESPINOZA' },
  { regex: /Fujimori/g, replace: 'Espinoza' },
  { regex: /FUERZA POPULAR/g, replace: 'MOVIMIENTO MOLINENSE' },
  { regex: /Fuerza Popular/g, replace: 'Movimiento Molinense' },
  { regex: /el Perú/gi, replace: 'La Molina' },
  { regex: /al Perú/gi, replace: 'a La Molina' },
  { regex: /del Perú/gi, replace: 'de La Molina' },
  { regex: /Perú/g, replace: 'La Molina' },
  { regex: /PERÚ/g, replace: 'LA MOLINA' },
];

function scanAndReplace(dir) {
  const files = fs.readdirSync(dir);
  for (const file of files) {
    const fullPath = path.join(dir, file);
    if (fs.statSync(fullPath).isDirectory()) {
      scanAndReplace(fullPath);
    } else if (file.endsWith('.jsx')) {
      let content = fs.readFileSync(fullPath, 'utf8');
      let original = content;
      
      for (const { regex, replace } of replacements) {
        content = content.replace(regex, replace);
      }
      
      // Some grammar fixes due to the "el Perú" -> "La Molina" change
      // Example: "La Molina necesita..." -> if it was "el La Molina", fix it.
      content = content.replace(/el La Molina/gi, 'La Molina');
      content = content.replace(/al La Molina/gi, 'a La Molina');
      content = content.replace(/del La Molina/gi, 'de La Molina');
      content = content.replace(/un La Molina/gi, 'una La Molina');

      if (content !== original) {
        fs.writeFileSync(fullPath, content);
        console.log(`Updated ${file}`);
      }
    }
  }
}

scanAndReplace(srcDir);
