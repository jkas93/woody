const fs = require('fs');

let html = fs.readFileSync('rendered_html.txt', 'utf8');

// Clean up some wrappers that were added by the render (like radix portals at the end if any)
// Extract just the inner part of <div id="root">...</div>
const rootMatch = html.match(/<div id="root">(.*)<\/div>\s*$/is);
if (rootMatch) {
  html = rootMatch[1];
} else if (html.includes('<div id="root">')) {
  html = html.substring(html.indexOf('<div id="root">') + 15);
  const lastDiv = html.lastIndexOf('</div>');
  if (lastDiv !== -1) html = html.substring(0, lastDiv);
}

// Convert class= to className=
html = html.replace(/class=/g, 'className=');

// Convert for= to htmlFor=
html = html.replace(/ for=/g, ' htmlFor=');

// Fix self-closing tags (img, input, hr, br, polyline, circle, path, line, rect)
const selfClosingTags = ['img', 'input', 'hr', 'br'];
selfClosingTags.forEach(tag => {
  const regex = new RegExp(`<${tag}([^>]*?)(?<!/)>`, 'g');
  html = html.replace(regex, `<${tag}$1 />`);
});

// SVG camelCase attributes
const svgAttrs = {
  'stroke-width': 'strokeWidth',
  'stroke-linecap': 'strokeLinecap',
  'stroke-linejoin': 'strokeLinejoin',
  'fill-rule': 'fillRule',
  'clip-rule': 'clipRule',
  'stroke-miterlimit': 'strokeMiterlimit',
  'stroke-dasharray': 'strokeDasharray',
  'stroke-dashoffset': 'strokeDashoffset'
};
for (const [k, v] of Object.entries(svgAttrs)) {
  html = html.replace(new RegExp(k + '=', 'g'), v + '=');
}

// Simple style converter for standard styles found in the text
// e.g. style="pointer-events: none;" -> style={{pointerEvents: 'none'}}
// e.g. style="animation-duration: 0s;" -> style={{animationDuration: '0s'}}
// e.g. style="outline: none;" -> style={{outline: 'none'}}
html = html.replace(/style="([^"]*)"/g, (match, p1) => {
  const styles = p1.split(';').filter(s => s.trim() !== '');
  let styleObj = '{';
  styles.forEach((s, idx) => {
    let [key, val] = s.split(':');
    if (!key || !val) return;
    key = key.trim().replace(/-([a-z])/g, (g) => g[1].toUpperCase());
    styleObj += `${key}: '${val.trim()}'${idx < styles.length - 1 ? ', ' : ''}`;
  });
  styleObj += '}';
  return `style={{${styleObj.slice(1, -1)}}}`; // Wait, the braces... let's just do style={{...}}
});
// Fix style object syntax
html = html.replace(/style=\{\{([^}]*)\}\}/g, (match, p1) => {
  return `style={{${p1}}}`;
});


const jsx = `import React from 'react';
import './index.css';

function App() {
  return (
    <>
      ${html}
    </>
  );
}

export default App;
`;

fs.writeFileSync('src/App.jsx', jsx);
console.log('App.jsx generated successfully.');
