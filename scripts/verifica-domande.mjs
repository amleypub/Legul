// Controlla un file della banca domande da solo, senza passare dal resto
// dell'app.
//
//   node scripts/verifica-domande.mjs src/data/questions/civile-l1.ts [altri file…]
//
// Serve a chi modifica le domande: `npm test` controlla l'intera banca, e
// basta un errore di sintassi in un file qualunque perché fallisca tutto,
// anche per chi stava lavorando su un altro. Questo script legge solo i
// file indicati e verifica le stesse regole dei test — quattro opzioni
// distinte, una risposta valida, una spiegazione, identificativi unici —
// più la distribuzione delle risposte esatte fra le quattro posizioni.

import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const ts = require('typescript');
// `index.ts` raccoglie gli altri file e non contiene domande proprie.
const file = process.argv
  .slice(2)
  .filter((f) => !f.startsWith('--') && !f.endsWith('/index.ts'));
if (!file.length) {
  console.error('Uso: node scripts/verifica-domande.mjs <file.ts> [altri file…]');
  process.exit(2);
}

let errori = 0;
/** Oltre questa quota la lunghezza della risposta esatta diventa un indizio. */
const SOGLIA_LUNGA = 35;
/**
 * Lo stesso indizio rovesciato: riscrivendo i distrattori si finisce
 * facilmente per rendere la risposta esatta quasi sempre la più corta. Il
 * caso puro, con quattro opzioni, è il 25%.
 */
const SOGLIA_CORTA = 30;
// `--lunghezza` rende bloccante anche la quota della risposta più lunga:
// lo usano i revisori, che riscrivono i distrattori.
const lunghezzaBloccante = process.argv.includes('--lunghezza');
for (const percorso of file) {
  const sorgente = readFileSync(percorso, 'utf8');
  const { outputText, diagnostics } = ts.transpileModule(sorgente, {
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020 },
    reportDiagnostics: true,
    fileName: percorso,
  });
  if (diagnostics?.length) {
    for (const d of diagnostics) {
      console.log(`${percorso}: ERRORE DI SINTASSI — ${ts.flattenDiagnosticMessageText(d.messageText, '\n')}`);
    }
    errori += diagnostics.length;
    continue;
  }
  const modulo = { exports: {} };
  // I file importano solo tipi: ogni `require` può restituire un oggetto vuoto.
  try {
    new Function('module', 'exports', 'require', outputText)(modulo, modulo.exports, (n) =>
      n.startsWith('.') ? {} : require(n)
    );
  } catch (e) {
    console.log(`${percorso}: non si può leggere da solo (${e.message})`);
    errori++;
    continue;
  }
  // Solo gli elenchi di domande: un file può esportare anche altro (le
  // materie, per esempio).
  const elenchi = Object.values(modulo.exports).filter(
    (v) => Array.isArray(v) && v.length && v.every((d) => d && typeof d === 'object' && 'domanda' in d)
  );
  if (!elenchi.length) {
    console.log(`${percorso}: nessun elenco di domande esportato`);
    errori++;
    continue;
  }
  const domande = elenchi.flat();
  const visti = new Set();
  const posizioni = [0, 0, 0, 0];
  const problemi = [];
  for (const d of domande) {
    const id = d?.id ?? '(senza id)';
    if (visti.has(id)) problemi.push(`${id}: identificativo duplicato`);
    visti.add(id);
    if (!Array.isArray(d.opzioni) || d.opzioni.length !== 4) problemi.push(`${id}: non ha quattro opzioni`);
    else {
      if (d.opzioni.some((o) => typeof o !== 'string' || !o.trim())) problemi.push(`${id}: opzione vuota`);
      if (new Set(d.opzioni).size !== 4) problemi.push(`${id}: opzioni ripetute`);
    }
    if (!Number.isInteger(d.rispostaCorretta) || d.rispostaCorretta < 0 || d.rispostaCorretta > 3) {
      problemi.push(`${id}: rispostaCorretta non valida`);
    } else posizioni[d.rispostaCorretta]++;
    if (typeof d.domanda !== 'string' || !d.domanda.trim()) problemi.push(`${id}: domanda vuota`);
    if (typeof d.spiegazione !== 'string' || d.spiegazione.trim().length < 20) {
      problemi.push(`${id}: spiegazione assente o troppo breve`);
    }
    if (![1, 2, 3, 4].includes(d.difficolta)) problemi.push(`${id}: difficoltà non prevista`);
  }
  // La risposta esatta non deve tradirsi con la lunghezza: se è quasi
  // sempre l'unica opzione più lunga, chi sceglie la più lunga indovina
  // senza sapere nulla.
  const piuLunga = domande.filter((d) => {
    if (!Array.isArray(d.opzioni) || d.opzioni.length !== 4) return false;
    const giusta = d.opzioni[d.rispostaCorretta]?.length ?? 0;
    return d.opzioni.every((o, i) => i === d.rispostaCorretta || o.length < giusta);
  }).length;
  const quotaLunga = Math.round((piuLunga / domande.length) * 100);
  const piuCorta = domande.filter((d) => {
    if (!Array.isArray(d.opzioni) || d.opzioni.length !== 4) return false;
    const giusta = d.opzioni[d.rispostaCorretta]?.length ?? 0;
    return d.opzioni.every((o, i) => i === d.rispostaCorretta || o.length > giusta);
  }).length;
  const quotaCorta = Math.round((piuCorta / domande.length) * 100);
  const quote = posizioni.map((c) => `${Math.round((c / domande.length) * 100)}%`).join(' ');
  const squilibrio = posizioni.some((c) => c / domande.length < 0.12 || c / domande.length > 0.4);
  for (const p of problemi) console.log(`${percorso}: ${p}`);
  errori += problemi.length;
  console.log(
    `${percorso}: ${domande.length} domande, risposte esatte per posizione A-D ${quote}` +
      (squilibrio ? '  ← SQUILIBRATA (serve fra 12% e 40% per posizione)' : '') +
      `; esatta più lunga delle altre ${quotaLunga}%` +
      (quotaLunga > SOGLIA_LUNGA ? `  ← TROPPO ALTA (massimo ${SOGLIA_LUNGA}%)` : '') +
      `; più corta ${quotaCorta}%` +
      (quotaCorta > SOGLIA_CORTA ? `  ← TROPPO ALTA (massimo ${SOGLIA_CORTA}%)` : '') +
      (problemi.length ? `, ${problemi.length} problemi` : ', nessun problema')
  );
  if (squilibrio) errori++;
  if (lunghezzaBloccante && (quotaLunga > SOGLIA_LUNGA || quotaCorta > SOGLIA_CORTA)) errori++;
}
process.exit(errori ? 1 : 0);
