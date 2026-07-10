const fs = require('fs');
const path = require('path');

const appFile = path.join(__dirname, 'src', 'App.jsx');

// We will read from the already jsx-converted src/App.jsx but before we run prettier it was on one line.
// Wait, to be safe, let's run convert_to_jsx.cjs first to regenerate unformatted one-liner App.jsx.
// I'll do that in bash.

let content = fs.readFileSync(appFile, 'utf8');

function extractTag(tag, html, id = '') {
  let startTag = id ? `<${tag} id="${id}"` : `<${tag}`;
  let startIndex = html.indexOf(startTag);
  if (startIndex === -1) {
    startTag = `<${tag}`;
    startIndex = html.indexOf(startTag);
    if (startIndex === -1) return { match: '', rest: html };
  }
  
  let depth = 0;
  let endIndex = -1;
  const openTag = `<${tag}`;
  const closeTag = `</${tag}>`;
  
  for (let i = startIndex; i < html.length; i++) {
    if (html.substr(i, openTag.length) === openTag) {
      depth++;
    } else if (html.substr(i, closeTag.length) === closeTag) {
      depth--;
      if (depth === 0) {
        endIndex = i + closeTag.length;
        break;
      }
    }
  }
  
  if (endIndex !== -1) {
    const match = html.substring(startIndex, endIndex);
    const rest = html.substring(0, startIndex) + html.substring(endIndex);
    return { match, rest };
  }
  return { match: '', rest: html };
}

// Extract parts sequentially
let current = content;

// 1. Header
let { match: header, rest: rest1 } = extractTag('header', current);
current = rest1;

// 2. Hero (inicio)
let { match: hero, rest: rest2 } = extractTag('section', current, 'inicio');
current = rest2;

// 3. Plan (plan)
let { match: plan, rest: rest3 } = extractTag('section', current, 'plan');
current = rest3;

// 4. Propuestas (propuestas)
let { match: propuestas, rest: rest4 } = extractTag('section', current, 'propuestas');
current = rest4;

// 5. Equipo (equipo)
let { match: equipo, rest: rest5 } = extractTag('section', current, 'equipo');
current = rest5;

// 6. Jovenes (jovenes)
let { match: jovenes, rest: rest6 } = extractTag('section', current, 'jovenes');
current = rest6;

// 7. Noticias (noticias)
let { match: noticias, rest: rest7 } = extractTag('section', current, 'noticias');
current = rest7;

// 8. Unete (unete)
let { match: unete, rest: rest8 } = extractTag('section', current, 'unete');
current = rest8;

// 9. Footer
let footer = '';
const footerStart = current.indexOf('<div className="mt-20 pt-16 border-t border-border">');
if (footerStart !== -1) {
  footer = current.substring(footerStart);
  // remove any radix portals at the very end
  const portalStart = footer.indexOf('<div role="region"');
  if (portalStart !== -1) {
    footer = footer.substring(0, portalStart);
  }
} else {
  let f = extractTag('footer', current);
  footer = f.match;
}

// Make components dir
const componentsDir = path.join(__dirname, 'src', 'components');
if (!fs.existsSync(componentsDir)) fs.mkdirSync(componentsDir);

// Header Modal
header = header.replace(/className="hidden lg:flex items-center gap-7"/, 'className={`lg:flex items-center gap-7 ${isMobileMenuOpen ? "flex flex-col absolute top-full left-0 w-full bg-background p-4 shadow-md" : "hidden"}`}');
header = header.replace(/<button className="lg:hidden text-white"/, '<button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} className="lg:hidden text-white"');
header = header.replace(/<button([^>]*?)>(\s*<svg[^>]*>.*?<\/svg>\s*DONA\s*)<\/button>/s, '<button$1 onClick={() => setIsDonateOpen(true)}>$2</button>');

const headerCode = `import React, { useState } from 'react';
import Modal from './Modal';

export default function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isDonateOpen, setIsDonateOpen] = useState(false);

  return (
    <>
      ${header}
      <Modal isOpen={isDonateOpen} onClose={() => setIsDonateOpen(false)} title="Donar a Fuerza Popular">
        <p className="mb-4">Tu aporte nos ayuda a seguir recorriendo el país y llevando nuestro mensaje de Orden y Futuro.</p>
        <div className="flex gap-2">
          <button className="flex-1 bg-primary text-white rounded-md py-3 font-bold hover:bg-primary-deep">S/ 20</button>
          <button className="flex-1 bg-primary text-white rounded-md py-3 font-bold hover:bg-primary-deep">S/ 50</button>
          <button className="flex-1 bg-primary text-white rounded-md py-3 font-bold hover:bg-primary-deep">S/ 100</button>
        </div>
        <button className="w-full mt-3 border-2 border-primary text-primary rounded-md py-3 font-bold hover:bg-primary hover:text-white transition-colors">Otro monto</button>
      </Modal>
    </>
  );
}
`;
fs.writeFileSync(path.join(componentsDir, 'Header.jsx'), headerCode);

// PlanGobierno (Propuestas)
propuestas = propuestas.replace(/data-state="active"/g, 'data-state="placeholder_active"');
propuestas = propuestas.replace(/data-state="inactive"/g, 'data-state="placeholder_inactive"');

const tabs = ['seguridad', 'economia', 'educacion', 'anticorrupcion', 'salud', 'infraestructura'];
tabs.forEach(tab => {
  propuestas = propuestas.replace(new RegExp(`id="radix-[^"]+-trigger-${tab}"[^>]*>`, 'g'), (match) => {
    return match.replace(/data-state="[^"]+"/, `data-state={activeTab === '${tab}' ? 'active' : 'inactive'} onClick={() => setActiveTab('${tab}')}`);
  });
  
  propuestas = propuestas.replace(new RegExp(`id="radix-[^"]+-content-${tab}"[^>]*>`, 'g'), (match) => {
    return match.replace(/data-state="[^"]+"/, `data-state={activeTab === '${tab}' ? 'active' : 'inactive'} hidden={activeTab !== '${tab}'}`);
  });
});

propuestas = propuestas.replace(/data-state="placeholder_active"/g, 'data-state="active"');
propuestas = propuestas.replace(/data-state="placeholder_inactive"/g, 'data-state="inactive"');

const planCode = `import React, { useState } from 'react';\n\nexport default function PlanGobierno() {\n  const [activeTab, setActiveTab] = useState('seguridad');\n  return (\n    <>\n      ${propuestas}\n    </>\n  );\n}\n`;
fs.writeFileSync(path.join(componentsDir, 'PlanGobierno.jsx'), planCode);

// Unete (with Modal)
unete = unete.replace(/<button([^>]*?)>QUIERO SUMARME<\/button>/s, '<button$1 onClick={() => setIsSumarmeOpen(true)}>QUIERO SUMARME</button>');

const uneteCode = `import React, { useState } from 'react';
import Modal from './Modal';

export default function Unete() {
  const [isSumarmeOpen, setIsSumarmeOpen] = useState(false);
  
  return (
    <>
      ${unete}
      <Modal isOpen={isSumarmeOpen} onClose={() => setIsSumarmeOpen(false)} title="Quiero Sumarme">
        <p className="mb-4">Únete a Fuerza Popular y se parte del cambio. Por favor, déjanos tus datos y nos pondremos en contacto contigo.</p>
        <form className="flex flex-col gap-3">
          <input type="text" placeholder="Nombres" className="border border-border bg-background rounded-md p-3 w-full" />
          <input type="email" placeholder="Correo electrónico" className="border border-border bg-background rounded-md p-3 w-full" />
          <input type="tel" placeholder="Teléfono" className="border border-border bg-background rounded-md p-3 w-full" />
          <button type="button" onClick={() => setIsSumarmeOpen(false)} className="bg-primary text-white font-bold rounded-md py-3 mt-2 hover:bg-primary-deep transition-colors">
            Enviar Datos
          </button>
        </form>
      </Modal>
    </>
  );
}
`;
fs.writeFileSync(path.join(componentsDir, 'Unete.jsx'), uneteCode);

// Write simple components
fs.writeFileSync(path.join(componentsDir, 'Hero.jsx'), `import React from 'react';\nexport default function Hero() { return (${hero}); }\n`);
fs.writeFileSync(path.join(componentsDir, 'ResumenPlan.jsx'), `import React from 'react';\nexport default function ResumenPlan() { return (${plan}); }\n`);
fs.writeFileSync(path.join(componentsDir, 'Equipo.jsx'), `import React from 'react';\nexport default function Equipo() { return (${equipo}); }\n`);
fs.writeFileSync(path.join(componentsDir, 'Jovenes.jsx'), `import React from 'react';\nexport default function Jovenes() { return (${jovenes}); }\n`);
fs.writeFileSync(path.join(componentsDir, 'Noticias.jsx'), `import React from 'react';\nexport default function Noticias() { return (${noticias}); }\n`);
fs.writeFileSync(path.join(componentsDir, 'Footer.jsx'), `import React from 'react';\nexport default function Footer() { return (${footer}); }\n`);

// App.jsx
const appCode = `import React from 'react';
import './index.css';
import Header from './components/Header';
import Hero from './components/Hero';
import ResumenPlan from './components/ResumenPlan';
import PlanGobierno from './components/PlanGobierno';
import Equipo from './components/Equipo';
import Jovenes from './components/Jovenes';
import Noticias from './components/Noticias';
import Unete from './components/Unete';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <Hero />
      <ResumenPlan />
      <PlanGobierno />
      <Equipo />
      <Jovenes />
      <Noticias />
      <Unete />
      <Footer />
    </div>
  );
}

export default App;
`;
fs.writeFileSync(appFile, appCode);

console.log('Refactoring V2 complete!');
