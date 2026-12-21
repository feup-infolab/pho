// Shared: loads oxigraph (WASM SPARQL engine), user selector, TTL loading.
import init, * as ox from './lib/web.js';

export const PREFIXES = {
  'http://www.w3.org/1999/02/22-rdf-syntax-ns#': 'rdf:',
  'http://www.w3.org/2000/01/rdf-schema#': 'rdfs:',
  'http://www.w3.org/2001/XMLSchema#': 'xsd:',
  'http://www.w3.org/2002/07/owl#': 'owl:',
  'https://w3id.org/pho/': 'pho:',
  'https://w3id.org/pho/data/': 'pho_data:',
  'http://hl7.org/fhir/': 'fhir:',
  'http://www.w3.org/2006/time#': 'time:',
  'http://hl7.org/fhir/w5#': 'w5:',
  'http://www.w3.org/ns/prov#': 'prov:'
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
  sel.innerHTML = manifest.users.map(u => `<option value="${u.file}">${u.label}</option>`).join('');
  const load = async () => {
    try {
      status.textContent = 'Loading…';
      let text;
      text = await (await fetch(sel.value)).text();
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
