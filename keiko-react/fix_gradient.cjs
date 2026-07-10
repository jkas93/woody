const fs = require('fs');
let css = fs.readFileSync('src/index.css', 'utf8');
// Replace 300deg with 90deg to make it go strictly from Left to Right
// This puts the dark blue on the left (behind text) and fades to transparent/red on the right.
css = css.replace(/linear-gradient\(300deg,/g, 'linear-gradient(90deg,');
fs.writeFileSync('src/index.css', css);
console.log('Gradient updated to 90deg (Left to Right)');
