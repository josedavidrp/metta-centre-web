// Tras compilar la demo: antepone el prefijo del repositorio (DEMO_BASE) a los enlaces
// internos escritos a mano («/cursos/…»). Los recursos que genera Astro ya lo llevan.
import { readdir, readFile, writeFile } from "node:fs/promises";
import { join } from "node:path";

const base = (process.env.DEMO_BASE ?? "").replace(/\/$/, "");
const dir = new URL("../dist/", import.meta.url).pathname;
if (!base) {
  console.log("Sin DEMO_BASE: no hay nada que prefijar.");
  process.exit(0);
}

const conBase = (ruta) => (ruta === base || ruta.startsWith(`${base}/`) || !ruta.startsWith("/") || ruta.startsWith("//") ? ruta : base + ruta);

let archivos = 0;
for (const nombre of await readdir(dir, { recursive: true })) {
  if (!nombre.endsWith(".html")) continue;
  const ruta = join(dir, nombre);
  const html = await readFile(ruta, "utf8");
  const nuevo = html
    .replace(/\b(href|src|action|poster)="(\/[^"]*)"/g, (_, attr, valor) => `${attr}="${conBase(valor)}"`)
    .replace(/\bsrcset="([^"]*)"/g, (_, valor) => `srcset="${valor.split(/,\s+/).map((c) => conBase(c.trim())).join(", ")}"`);
  if (nuevo !== html) {
    await writeFile(ruta, nuevo);
    archivos++;
  }
}
console.log(`Prefijo ${base} aplicado en ${archivos} páginas.`);
