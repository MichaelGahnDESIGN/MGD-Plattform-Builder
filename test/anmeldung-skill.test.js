import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../', import.meta.url));
const skillDir = join(root, 'platform/skills/anmeldung');
const read = (rel) => readFileSync(join(root, rel), 'utf8');
const skill = read('platform/skills/anmeldung/SKILL.md');

function walk(dir) {
  return readdirSync(dir).flatMap((name) => {
    const p = join(dir, name);
    return statSync(p).isDirectory() ? walk(p) : [p];
  });
}

test('Anmeldung-Skill nennt die Pflichtregeln des Bausteins', () => {
  for (const term of ['15 Minuten', 'nur einmal', '5 Versuche', 'HMAC', 'Nichts verraten', 'totp_required', 'Passwort', 'TOTP', 'Passkey', 'WebAuthn', 'Apple Passwörter', 'Bestandsaufnahme', 'Tests zuerst', 'serverseitig', 'example.invalid']) {
    assert.ok(skill.includes(term), `Fehlt: ${term}`);
  }
});

test('Referenzdateien und agents/openai.yaml existieren', () => {
  const refs = new Set([...skill.matchAll(/references\/([A-Za-z0-9_-]+\.md)/g)].map((m) => m[1]));
  assert.ok(refs.size > 0);
  for (const name of refs) assert.ok(existsSync(join(skillDir, 'references', name)), `Fehlt: references/${name}`);
  assert.ok(existsSync(join(skillDir, 'agents/openai.yaml')));
});

test('Plattform-Skill, Befehle und Empfehlung kennen anmeldung', () => {
  assert.ok(read('platform/SKILL.md').includes('skills/anmeldung/SKILL.md'));
  assert.ok(read('registry/recommendations.yml').includes('id: "mgd-anmeldung"'));
  for (const file of ['.claude/commands/platform.md', '.codex/commands/platform.md']) assert.ok(read(file).includes('anmeldung'), file);
});

test('Skill-Dateien enthalten keine echten Adressen und keine http://-URLs', () => {
  for (const file of walk(skillDir)) {
    const text = readFileSync(file, 'utf8');
    assert.ok(!text.includes('http://'), `${file}: http://-URL`);
    for (const m of text.matchAll(/[A-Za-z0-9._%+-]+@([A-Za-z0-9.-]+)/g)) {
      assert.ok(m[1].endsWith('example.invalid'), `${file}: ${m[0]}`);
    }
  }
});

test('Registrierung und Methodenwahl bewahren Identität und Zugriff', () => {
  for (const term of ['Registrierung ohne Passwort', 'Anmeldemethoden', 'letzte nutzbare Methode', 'Konto-ID', 'beide Wechselrichtungen', 'falschen Zweck']) {
    assert.ok(skill.includes(term), term);
  }
  assert.match(read('platform/SKILL.md'), /passwordless registration/);
  assert.match(read('wiki/32-Anmeldung-Einmalcode-und-Passkeys.md'), /Anmeldemethoden ändern/);
});
