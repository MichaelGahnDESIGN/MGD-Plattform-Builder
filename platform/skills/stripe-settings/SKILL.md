---
name: stripe-settings
description: Erstellt oder prüft die Stripe-Einstellungen einer Plattform. Für Backoffice, Sandbox, Live, Zugangsdaten, Webhook und Verbindungsprüfung. Keine automatische Zahlungsfreigabe.
---

# Stripe im Backoffice

Bei ausgewähltem Stripe-Anbieter unter **Einstellungen → Zahlungen → Stripe** umsetzen.
Bei Bestandsprojekten vorhandene Zugangsdaten, Rechte und Betriebsmodus erhalten.
Zuerst den bestehenden Zahlungsweg, die Rollen und die verfügbaren API-Antworten prüfen.
Keine Zugangsdaten im Chat anfordern. Für die Interface-Texte die Projektsprache verwenden.

## So sieht eine eindeutige Rückmeldung aus

Beispiel mit fiktiven Statusdaten nach dem Speichern im Live-Formular:

> **Zahlungen laufen in der Sandbox.**
>
> Du bearbeitest Live. Speichern ändert den Betriebsmodus nicht.
>
> | Live-Zugang | Status |
> |---|---|
> | Stripe-Konto-ID | Gespeichert |
> | Veröffentlichbarer Schlüssel | Gespeichert |
> | Eingeschränkter Schlüssel | Gespeichert |
> | Webhook-Signaturgeheimnis | Fehlt |
>
> **Live-Zugang gespeichert.** Die Sandbox bleibt aktiv.
>
> **Verbindung** · Konto bestätigt am 12. Mai um 14:32 Uhr MESZ.
>
> **Webhook** · Pausiert. Hinterlege das Signaturgeheimnis und prüfe die Zustellung.

## Umsetzung

1. **Betriebsmodus** oben dauerhaft sichtbar halten. Separat die bearbeitete Umgebung mit
   Sandbox und Live wählen. Moduswechsel nur über eine eigene, ausdrücklich bestätigte
   Aktion mit erneuter Authentifizierung. Neue Projekte beginnen in Sandbox.
2. **Zugangsdaten** je Feld mit dauerhaftem Textstatus anzeigen. Auch nach Neuladen und bei
   leeren Eingaben sichtbar. Eine fehlende Serverantwort bedeutet „Unbekannt“. Einen
   ungespeicherten Entwurf als Änderung markieren. Bei Umgebungswechsel vor dem Verwerfen
   warnen. Eingaben niemals in die andere Umgebung übernehmen. Leer lassen erhält gespeicherte
   Werte. Löschen erfordert eine getrennte Bestätigung.
3. **Speichern** mit Fortschrittsanzeige, Schutz vor Doppelklick und dauerhaftem Ergebnis
   unmittelbar an der Aktion. Erst nach bestätigtem Schreiben den Serverstand anzeigen.
   Bei Zeitüberschreitung bleibt das Ergebnis offen. Status neu laden, keinen Schreibvorgang
   automatisch wiederholen. Keine alte Erfolgsmeldung bei einem neuen Fehler.
4. **Verbindung testen** mit der gespeicherten Konfiguration serverseitig und rein lesend
   gegen das erwartete Konto. Keine Zahlung, kein Checkout, kein Moduswechsel. Fehlende
   Voraussetzungen neben dem deaktivierten Button konkret nennen. Eine reine Kontoprüfung
   benötigt Konto und Serverzugang. Wenn ein bestehender Adapter mehr verlangt, alle
   fehlenden Felder nennen. Bei ungespeicherten Änderungen zuerst speichern lassen.
   Pro Umgebung letztes Ergebnis, Uhrzeit mit Zeitzone und nächste Handlung anzeigen.
   Nur Antworten zur aktuellen Umgebung, Anfrage und gespeicherten Revision übernehmen.
   Änderungen entwerten frühere Prüfergebnisse.
5. **Webhook** separat mit Zieladresse, Ereignissen, API-Version, Aktivität und letzter
   signierter Zustellung anzeigen. Ein gespeichertes Geheimnis oder ein API-Erfolg
   bestätigt keine Zustellung. Signatur am unveränderten Body prüfen, Umgebung und
   Kontozuordnung prüfen und wiederholte Ereignisse idempotent verarbeiten.
   Ein Moduswechsel für neue Käufe darf bestehende Live-Abos nicht von Ereignissen abschneiden.
6. **Live-Freigabe** getrennt von der Verbindung. Blockierende Punkte aus dem Backend
   konkret auflisten, etwa ausstehende Preise, Portal, Webhook oder Betreiberfreigabe.
   Kein automatischer Wechsel nach einem erfolgreichen Test.

## Fehler und Sicherheit

- Eine abgelaufene Sitzung verlangt eine neue Anmeldung. Eine geänderte Sitzung verlangt
  ein frisches Formular. Ein falsches Admin-Kennwort getrennt erklären. Fehlende Rechte,
  falsches Konto, fehlende Feldwerte, ungültige Schlüssel, Netzfehler und Wartezeiten
  jeweils mit einer konkreten Handlung beantworten. Keine technischen Rohantworten ausgeben.
- Hinweise neben der auslösenden Aktion in den sichtbaren Bereich bringen. Für Screenreader
  Statusmeldungen ankündigen, Fehler mit dem betroffenen Feld verknüpfen. Kein reiner Toast
  und keine alleinige Farbcodierung. Tastaturfokus erhalten.
- Status, Test, Speichern und Umschalten serverseitig je Rolle und Mandant autorisieren.
  CSRF-Schutz, erneute Bestätigung für Änderungen und begrenzte Versuche vorsehen.
  Geheimnisse serverseitig geschützt verwalten, Schreibfelder nach Erfolg leeren.
  Keine geheimen Werte oder Fragmente in Statusantworten, Logs, URLs, Browser-Speichern,
  Exporten oder Screenshots. Im Audit nur Aktion, Zeitpunkt, Umgebung und Ergebnis erfassen.

## Referenz und Abnahme

[Anzeige aus Statusdaten](references/feedback.mjs) ist ein portables Beispiel für die
Kontoprüfung. Das Backend liefert ausschließlich freigegebene Metadaten.
Die Revision umfasst die geprüften Zugangsdaten. Die UI entscheidet nie über Berechtigungen.
Ein fehlgeschlagener Test ersetzt das letzte Ergebnis. Bei einem Verbindungsabbruch das
vorherige Ergebnis ausdrücklich als historischen Stand kennzeichnen.

Mit synthetischen Daten beide Umgebungen, Wechsel mit offenen Änderungen, Neuladen,
verspätete Antworten, Sitzungsablauf, falsche Berechtigung, Timeout und pausiertes Ziel testen.
Bei 390 Pixel Breite sowie am Desktop in Hell und Dunkel prüfen, dass nach dem Bestätigen
die Rückmeldung ohne manuelles Scrollen lesbar ist. Keine realen Schlüssel in Testbelegen.
Prüfbericht trennt UI-Tests, autorisierten Kontotest, signierte Zustellung und Verkaufsfreigabe.

Für den konkreten Adapter die aktuelle Stripe-Dokumentation zu
[Schlüsseln](https://docs.stripe.com/keys-best-practices) und
[Webhook-Signaturen](https://docs.stripe.com/webhooks/signature) prüfen.
