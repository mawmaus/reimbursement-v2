'use strict';
// One-off: rename "Showroom" → "Experience Center" in the portal's own names.
//   node scripts/rename-showroom.js          (dry run — shows what would change)
//   node scripts/rename-showroom.js --apply  (writes, in one transaction)
//
// Changes: expense-type catalog names, the expense_type copied onto past claims
// and claim lines (so filters/reports match the catalog), Bases names and the
// base_name mirrored onto accounts.
// Leaves alone: text people typed (descriptions, comments, job categories),
// receipt file names, drafts, and customer-site names (customers' own names).
const fs = require('fs');
const path = require('path');
const { neon } = require('@neondatabase/serverless');

try {
  for (const raw of fs.readFileSync(path.join(__dirname, '..', '.env.local'), 'utf8').split(/\r?\n/)) {
    const line = raw.trim();
    if (!line || line.startsWith('#')) continue;
    const eq = line.indexOf('=');
    if (eq === -1) continue;
    const key = line.slice(0, eq).trim();
    let val = line.slice(eq + 1).trim();
    if ((val.startsWith('"') && val.endsWith('"')) || (val.startsWith("'") && val.endsWith("'"))) val = val.slice(1, -1);
    if (!(key in process.env)) process.env[key] = val;
  }
} catch { /* rely on real env */ }

const TARGETS = [
  ['expense_types', 'name'],
  ['claims', 'expense_type'],
  ['claim_lines', 'expense_type'],
  ['bases', 'name'],
  ['users', 'base_name'],
];
const NEW = "regexp_replace(%c, 'show\\s*room', 'Experience Center', 'gi')";

async function main() {
  if (!process.env.DATABASE_URL) { console.error('Set DATABASE_URL first.'); process.exit(1); }
  const sql = neon(process.env.DATABASE_URL);
  const apply = process.argv.includes('--apply');

  for (const [t, c] of TARGETS) {
    const rows = await sql.query(
      `SELECT "${c}" AS old, ${NEW.replace('%c', `"${c}"`)} AS new, count(*)::int AS n
         FROM "${t}" WHERE "${c}" ~* 'show\\s*room' GROUP BY 1, 2 ORDER BY 1`);
    for (const r of rows) console.log(`${t}.${c}: "${r.old}" → "${r.new}" (${r.n} rows)`);
  }

  if (!apply) { console.log('\nDry run. Re-run with --apply to write.'); return; }

  const res = await sql.transaction(TARGETS.map(([t, c]) => sql.query(
    `UPDATE "${t}" SET "${c}" = ${NEW.replace('%c', `"${c}"`)} WHERE "${c}" ~* 'show\\s*room'`)));
  console.log('\nApplied.', res.length, 'statements committed.');
}

main().catch(e => { console.error(e.message); process.exit(1); });
