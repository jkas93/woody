import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";

const root = process.cwd();
const read = (file) => readFileSync(join(root, file), "utf8");
const failures = [];
const expect = (condition, message) => { if (!condition) failures.push(message); };

const html = read("index.html");
expect(html.includes('lang="es-PE"'), "El documento debe declarar idioma es-PE.");
for (const marker of ["name=\"description\"", "name=\"robots\"", "rel=\"canonical\"", "property=\"og:title\"", "name=\"twitter:card\""]) expect(html.includes(marker), `Falta metadato SEO: ${marker}`);
expect(existsSync(join(root, "public/robots.txt")), "Falta public/robots.txt.");
expect(existsSync(join(root, "public/sitemap.xml")), "Falta public/sitemap.xml.");
expect(existsSync(join(root, "vercel.json")), "Falta la reescritura de rutas para SPA.");

const files = readdirSync(join(root, "src"), { recursive: true }).filter((file) => file.endsWith(".jsx"));
const assetReferences = new Set();
for (const file of files) {
  const source = read(join("src", file));
  for (const match of source.matchAll(/\/assets\/([^"'`\s}]+)/g)) assetReferences.add(match[1]);
}
for (const asset of assetReferences) {
  const path = join(root, "public", "assets", asset);
  expect(existsSync(path), `Recurso inexistente: /assets/${asset}`);
  if (existsSync(path)) expect(statSync(path).size < 250_000, `Recurso demasiado pesado: ${asset}`);
}

expect(existsSync(join(root, "dist/index.html")), "No existe build de producción; ejecuta npm run build.");
const builtAssets = existsSync(join(root, "dist/assets")) ? readdirSync(join(root, "dist/assets")) : [];
expect(builtAssets.some((file) => file.endsWith(".js")), "El build no produjo JavaScript.");
expect(builtAssets.some((file) => file.endsWith(".css")), "El build no produjo CSS.");

if (failures.length) { console.error(`Auditoría falló:\n- ${failures.join("\n- ")}`); process.exit(1); }
console.log(`Auditoría aprobada: ${assetReferences.size} recursos verificados y build SEO listo.`);
