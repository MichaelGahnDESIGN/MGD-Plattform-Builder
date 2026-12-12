import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import YAML from 'yaml';

const root = fileURLToPath(new URL('../', import.meta.url));
const skillDir = join(root, 'platform/skills/datenschutz');
const read = (rel) => readFileSync(join(root, rel), 'utf8');
const skill = read('platform/skills/datenschutz/SKILL.md');

function walk(dir) {
  return readdirSync(dir).flatMap((name) => {
    const p = join(dir, name);
    return statSync(p).isDirectory() ? walk(p) : [p];
  });
}

test('Datenschutz-Skill enthält die verpflichtenden Abschnitte und Begriffe', () => {
  for (const term of ['[fehlt:', 'juristisch prüfen', 'serverseitig', 'Art. 30', 'Art. 33', 'Art. 28', '§ 312k', '§ 356a', 'TDDDG', 'DDG', 'BFSG', 'JuSchG', 'DSA', 'Migrationstest', 'Symfony', 'WordPress', 'Flutter', 'Statische Seite', 'Bestandsaufnahme', 'privacy.erasure.execute', 'Freigabe']) {
    assert.ok(skill.includes(term), `Fehlt: ${term}`);
  }
});

test('Referenzdateien und agents/openai.yaml existieren', () => {
  const refs = new Set([...skill.matchAll(/references\/([A-Za-z0-9_-]+\.md)/g)].map((m) => m[1]));
  assert.ok(refs.size > 0);
  for (const name of refs) assert.ok(existsSync(join(skillDir, 'references', name)), `Fehlt: references/${name}`);
  assert.ok(existsSync(join(skillDir, 'agents/openai.yaml')));
});

test('Compliance-Vorlagen haben Kopfzeile und konsistente Beispielzeile', () => {
  for (const file of ['processing-activities.csv', 'breach-register.csv', 'privacy-requests.csv']) {
    const lines = read(`compliance/templates/${file}`).split(/\r?\n/).filter((l) => l.trim());
    assert.ok(lines.length >= 2, `${file}: Kopfzeile und Beispielzeile erwartet`);
    const columns = lines[0].split(',').length;
    for (const line of lines.slice(1)) assert.equal(line.split(',').length, columns, `${file}: Spaltenanzahl`);
  }
});

test('privacy.*-Rechte aus der SKILL.md-Tabelle stehen in registry/capabilities.yml', () => {
  const registry = YAML.parse(read('registry/capabilities.yml'));
  const caps = registry.capabilities || {};
  const named = new Set([...skill.matchAll(/`(privacy\.[a-z]+\.[a-z]+)`/g)].map((m) => m[1]));
  assert.ok(named.size > 0);
  for (const id of named) assert.ok(id in caps, `Fehlt in capabilities.yml: ${id}`);
});

test('Empfehlung und Plattform-Befehle kennen datenschutz', () => {
  assert.ok(read('registry/recommendations.yml').includes('id: "mgd-datenschutz"'));
  for (const file of ['.claude/commands/platform.md', '.codex/commands/platform.md']) assert.ok(read(file).includes('datenschutz'), file);
});

test('Skill-Dateien enthalten nur example.invalid-Adressen und keine http://-URLs', () => {
  for (const file of walk(skillDir)) {
    const text = readFileSync(file, 'utf8');
    assert.ok(!text.includes('http://'), `${file}: http://-URL`);
    for (const m of text.matchAll(/[A-Za-z0-9._%+-]+@([A-Za-z0-9.-]+)/g)) {
      assert.ok(m[1].endsWith('example.invalid'), `${file}: ${m[0]}`);
    }
  }
});
