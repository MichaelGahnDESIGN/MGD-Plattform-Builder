// Anzeige aus autorisierten Statusdaten. Die API prüft jede Aktion erneut.
const modes = new Map([["sandbox", "Sandbox"], ["live", "Live"]]);
const hooks = new Map([
  ["missing", "Fehlt"], ["paused", "Pausiert"], ["pending", "Zustellung offen"],
  ["verified", "Signatur und Zustellung bestätigt"], ["failed", "Zustellung prüfen"]
]);
const errors = new Map([
  ["unauthenticated", "Deine Sitzung ist abgelaufen. Melde dich erneut an."],
  ["csrf_failed", "Deine Sitzung hat sich geändert. Öffne die Einstellungen erneut."],
  ["reauth_required", "Prüfe dein aktuelles Admin-Kennwort."],
  ["forbidden", "Dir fehlt die Berechtigung für diese Aktion."],
  ["permission", "Prüfe die Leserechte des API-Schlüssels für das Konto."],
  ["account_mismatch", "Konto und Schlüssel passen nicht zusammen. Prüfe die Umgebung."],
  ["rate_limited", "Zu viele Versuche. Warte vor dem nächsten Versuch."],
  ["timeout", "Keine Bestätigung erhalten. Lade den gespeicherten Stand neu."]
]);

export function feedback(status, environment, {dirty = false, busy = false, error = null} = {}) {
  const blocked = ["unauthenticated", "csrf_failed", "forbidden"].includes(error);
  const current = !blocked && modes.has(environment) && status?.environment === environment
    ? status : null;
  const saved = {};
  for (const key of ["account", "publishable", "restricted", "webhook"]) {
    const value = current?.saved?.[key];
    saved[key] = value === true ? "Gespeichert" : value === false ? "Fehlt" : "Unbekannt";
  }

  // Nach einer Schlüsseländerung gilt die alte Kontoprüfung nicht mehr.
  const test = current?.connection;
  const ready = current?.saved?.account === true && current?.saved?.restricted === true;
  const valid = !busy && !dirty && error === null && ready && test?.environment === environment &&
    Number.isSafeInteger(current.revision) && test.revision === current.revision &&
    typeof test.at === "string" && Number.isFinite(Date.parse(test.at)) &&
    ["verified", "failed"].includes(test.state);
  const reason = !current ? "Status nicht verfügbar." :
    busy ? "Prüfung läuft." : dirty ? "Speichere zuerst deine Änderungen." :
    !ready ? "Speichere zuerst Konto-ID und eingeschränkten Schlüssel." : "";
  return {
    mode: modes.get(current?.mode) ?? "Unbekannt",
    environment: modes.get(environment) ?? "Unbekannt",
    saved,
    canTest: !reason,
    message: error !== null ? errors.get(error) ?? "Aktion nicht bestätigt. Prüfe den Status erneut." : reason,
    connection: !valid ? "Nicht geprüft" : test.state === "verified" ? "Konto bestätigt" : "Prüfung fehlgeschlagen",
    checkedAt: valid ? new Date(test.at).toISOString() : null,
    webhook: hooks.get(current?.webhook) ?? "Unbekannt"
  };
}
