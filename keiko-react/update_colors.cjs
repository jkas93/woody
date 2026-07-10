const fs = require('fs');
let css = fs.readFileSync('src/index.css', 'utf8');

// Primary color (Red)
css = css.replace(/--primary: 22 100% 52%/g, '--primary: 4 81% 49%');
css = css.replace(/--primary-glow: 28 100% 62%/g, '--primary-glow: 4 90% 60%');
css = css.replace(/--primary-deep: 18 95% 45%/g, '--primary-deep: 4 85% 35%');
css = css.replace(/--ring: 22 100% 52%/g, '--ring: 4 81% 49%');
css = css.replace(/--accent: 22 100% 96%/g, '--accent: 4 100% 96%');
css = css.replace(/--accent-foreground: 22 100% 35%/g, '--accent-foreground: 4 100% 35%');

// Secondary color (Blue)
css = css.replace(/--secondary: 220 18% 14%/g, '--secondary: 208 93% 30%');

// Gradients
css = css.replace(/hsl\(220 25% 8% \/ \.92\)/g, 'hsl(208 93% 15% / .92)');
css = css.replace(/hsl\(220 20% 12% \/ \.7\)/g, 'hsl(208 93% 20% / .7)');
css = css.replace(/hsl\(22 100% 45% \/ \.55\)/g, 'hsl(4 81% 49% / .55)');

css = css.replace(/hsl\(220 22% 10%\)/g, 'hsl(208 93% 15%)');
css = css.replace(/hsl\(220 18% 14%\)/g, 'hsl(208 93% 25%)');

css = css.replace(/hsl\(22 100% 52%\)/g, 'hsl(4 81% 49%)');
css = css.replace(/hsl\(28 100% 60%\)/g, 'hsl(4 90% 60%)');

fs.writeFileSync('src/index.css', css);
console.log('Colors updated successfully!');
