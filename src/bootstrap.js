// Tiny in-browser JSX module loader.
// Babel Standalone only strips JSX; it does not resolve relative imports
// across separate files when modules are evaluated from blob: URLs (blob
// URLs resolve relative specifiers against themselves, not the page).
// This loader fetches each local .jsx/.js file, transforms it with Babel,
// rewrites its relative import specifiers to point at already-built blob
// URLs (building the dependency graph depth-first), and only leaves bare
// specifiers (react, framer-motion, html2canvas) for the browser's native
// import map to resolve.

const cache = new Map(); // absolute URL -> blob URL

function resolve(spec, baseUrl) {
  if (spec.startsWith(".") || spec.startsWith("/")) {
    return new URL(spec, baseUrl).href;
  }
  return null; // bare specifier, leave to import map
}

async function loadModule(absUrl) {
  if (cache.has(absUrl)) return cache.get(absUrl);

  const res = await fetch(absUrl, { cache: "no-store" });
  if (!res.ok) throw new Error(`Failed to fetch ${absUrl}: ${res.status}`);
  const source = await res.text();

  const { code } = Babel.transform(source, {
    presets: [["react", { runtime: "classic" }]],
    filename: absUrl,
    sourceType: "module",
  });

  // Rewrite import/export-from specifiers found in single or double quotes.
  const importRe = /(\bimport\s+(?:[^'"]+?\s+from\s+)?|\bexport\s+(?:\*\s+(?:as\s+\w+\s+)?from\s+|\{[^}]*\}\s+from\s+)?)(['"])([^'"]+)\2/g;

  const specs = [];
  let m;
  while ((m = importRe.exec(code))) {
    const spec = m[3];
    const target = resolve(spec, absUrl);
    if (target) specs.push(target);
  }

  // Load dependencies first (depth-first) so their blob URLs exist.
  const depBlobUrls = {};
  for (const dep of specs) {
    depBlobUrls[dep] = await loadModule(dep);
  }

  const rewritten = code.replace(importRe, (full, prefix, quote, spec) => {
    const target = resolve(spec, absUrl);
    if (!target) return full; // bare specifier, leave as-is
    return `${prefix}${quote}${depBlobUrls[target]}${quote}`;
  });

  const blob = new Blob([rewritten], { type: "application/javascript" });
  const blobUrl = URL.createObjectURL(blob);
  cache.set(absUrl, blobUrl);
  return blobUrl;
}

async function main() {
  try {
    const entry = new URL("./main.jsx", import.meta.url).href;
    const blobUrl = await loadModule(entry);
    await import(blobUrl);
  } catch (err) {
    console.error("Xchanges failed to load:", err);
    const root = document.getElementById("root");
    if (root) {
      root.innerHTML =
        '<pre style="color:red;padding:2rem;white-space:pre-wrap;">' +
        String(err && err.stack || err) +
        "</pre>";
    }
  }
}

main();
