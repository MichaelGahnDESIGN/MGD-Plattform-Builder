import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { loadRecommendationRegistry, recommend } from "../src/lib/recommendations.js";

const read = file => readFileSync(new URL("../" + file, import.meta.url), "utf8");
const reference = "../platform/skills/stripe-settings/references/feedback.mjs";

test("Briefing empfiehlt die Stripe-Hilfe gezielt und /platform bindet sie ein", async () => {
  const registry = await loadRecommendationRegistry();
  const matches = text => recommend(registry, {project: {description: text}})
    .some(entry => entry.id === "mgd-stripe-settings");
  assert.ok(matches("Shop mit Stripe"));
  assert.ok(!matches("Shop mit Rechnung"));
  for (const file of ["platform/SKILL.md", "platform/BRIEFING.md"]) {
    assert.match(read(file), /skills\/stripe-settings\/SKILL.md/);
  }
  assert.match(read("platform/skills/stripe-settings/SKILL.md"), /references\/feedback.mjs/);
});

const status = {
  mode: "sandbox", environment: "live", revision: 3,
  saved: {account: true, publishable: true, restricted: true, webhook: false},
  connection: {environment: "live", revision: 3, state: "verified", at: "2026-01-01T10:00:00Z"},
  webhook: "paused"
};

test("Gespeicherte Einzelwerte, Verbindung und pausierter Webhook sind unabhängig", async () => {
  const { feedback } = await import(reference);
  const state = feedback(status, "live");
  assert.equal(state.mode, "Sandbox");
  assert.equal(state.environment, "Live");
  assert.equal(state.saved.webhook, "Fehlt");
  assert.equal(state.saved.restricted, "Gespeichert");
  assert.equal(state.canTest, true);
  assert.match(state.connection, /bestätigt/);
  assert.ok(state.checkedAt);
  assert.equal(state.webhook, "Pausiert");
  for (const options of [{dirty: true}, {busy: true}]) {
    const next = feedback(status, "live", options);
    assert.ok(!next.canTest);
    assert.ok(next.message);
    assert.equal(next.checkedAt, null);
  }
  assert.equal(feedback(status, "live", {error: "timeout"}).checkedAt, null);
});

test("Alte Ergebnisse und fremde Umgebungen ergeben kein grünes Signal", async () => {
  const { feedback } = await import(reference);
  for (const patch of [{revision: 2}, {environment: "sandbox"}, {at: "kein Datum"}]) {
    const changed = feedback({...status, connection: {...status.connection, ...patch}}, "live");
    assert.equal(changed.checkedAt, null);
    assert.doesNotMatch(changed.connection, /bestätigt/);
  }
  assert.equal(feedback(status, "sandbox").canTest, false);
  assert.equal(feedback(null, "sandbox").saved.restricted, "Unbekannt");
  assert.equal(feedback({...status, saved: {}}, "live").canTest, false);
});

test("Sitzungsablauf, falsches Kennwort und unbekannte Fehler ohne interne Details", async () => {
  const { feedback } = await import(reference);
  const sample = "INTERNES_TESTDETAIL";
  const failed = feedback({...status, raw: sample, saved: {...status.saved, hidden: sample}},
    "live", {error: "unauthenticated", detail: sample});
  assert.equal(failed.canTest, false);
  assert.match(failed.message, /erneut an/);
  assert.doesNotMatch(JSON.stringify(failed), new RegExp(sample));
  assert.match(feedback(status, "live", {error: "reauth_required"}).message, /Kennwort/);
  assert.doesNotMatch(feedback(status, "live", {error: sample}).message, new RegExp(sample));
});
