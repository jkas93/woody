const fs = require('fs');
let css = fs.readFileSync('src/index.css', 'utf8');
css = css.replace(/linear-gradient\(120deg,/g, 'linear-gradient(300deg,');
fs.writeFileSync('src/index.css', css);
console.log('Gradient updated');
