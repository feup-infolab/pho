// Shared: loads oxigraph (WASM SPARQL engine), user selector, TTL loading.
import init, * as ox from './lib/web.js';

export const PREFIXES = {
  'http://www.w3.org/1999/02/22-rdf-syntax-ns#': 'rdf:',
  'http://www.w3.org/2000/01/rdf-schema#': 'rdfs:',
  'http://www.w3.org/2001/XMLSchema#': 'xsd:',
  'http://www.w3.org/2002/07/owl#': 'owl:',
  'http://example.org/phkg#': 'ex:',   // add your own namespaces here
};
export const short = (iri) => {
  for (const [ns, p] of Object.entries(PREFIXES)) if (iri.startsWith(ns)) return p + iri.slice(ns.length);
  return iri;
};

let ready;
export const store = async () => { ready ??= init().then(() => new ox.Store()); return ready; };

async function loadTtl(text) {
  const s = await store();
  s.update('CLEAR ALL');
  s.load(text, { format: 'text/turtle' });
  return s;
}

// Sets up the USER dropdown (from data/manifest.json) + optional local .ttl upload.
export async function setupUser(onLoaded) {
  const sel = document.getElementById('user');
  const status = document.getElementById('status');
  let manifest = { users: [] };
  try { manifest = await (await fetch('data/manifest.json')).json(); } catch (e) { status.textContent = 'Could not read data/manifest.json'; }
  sel.innerHTML = manifest.users.map(u => `<option value="${u.file}">${u.label}</option>`).join('')
    + '<option value="__local">Load local .ttl…</option>';
  const load = async () => {
    try {
      status.textContent = 'Loading…';
      let text;
      if (sel.value === '__local') {
        const f = document.getElementById('file'); f.click();
        text = await new Promise(r => f.onchange = () => r(f.files[0].text()));
      } else text = await (await fetch(sel.value)).text();
      const s = await loadTtl(text);
      status.textContent = `${s.size} triples loaded`;
      onLoaded(s);
    } catch (e) { status.textContent = 'Error: ' + e.message; }
  };
  sel.onchange = load;
  if (manifest.users.length) load(); else status.textContent = 'No users in data/manifest.json';
}

export const header = (active) => `
<header><h1>Personal Health Knowledge Graph Explorer</h1>
  <div class="user"><label for="user">Individual</label><select id="user"></select>
  <input type="file" id="file" accept=".ttl" hidden></div></header>
<nav class="tabs"><a href="index.html" class="${active==='graph'?'active':''}">Graph</a>
<a href="sparql.html" class="${active==='sparql'?'active':''}">SPARQL</a></nav>`;
