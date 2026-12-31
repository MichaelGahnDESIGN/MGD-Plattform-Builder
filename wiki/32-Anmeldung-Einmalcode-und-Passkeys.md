# 32 · Anmeldung: E-Mail-Einmalcode und Passkeys

Seit 0.16.0 ist die Anmeldung ein Standardbaustein für jedes Projekt mit Konten. Der Skill heißt `anmeldung`
(`platform/skills/anmeldung/SKILL.md`).

## Was der Nutzer sieht

1. Bei der Registrierung oder Anmeldung Passwort oder E-Mail-Code wählen. Für die Registrierung per Code brauchst du kein Passwort.
2. Darunter „Stattdessen Code per E-Mail bekommen“ (nur wenn Mailversand eingerichtet ist).
3. E-Mail eingeben, „Code senden“, sechsstelligen Code aus der Mail eintippen, fertig.
4. Ist ein zweiter Faktor eingerichtet, fragt die Seite danach: Code aus der App **oder** „Mit Passkey bestätigen“.
5. Kein Code angekommen? Spam-Ordner prüfen oder eine weitere aktivierte Methode verwenden.

## Anmeldemethoden ändern

Unter **Konto → Sicherheit → Anmeldemethoden** kannst du Passwort und E-Mail-Code einzeln aktivieren oder deaktivieren. Bestätige die Änderung und richte den neuen Weg ein, bevor du den bisherigen abschaltest. Mindestens eine Methode bleibt aktiv. Dieselbe Auswahl gilt in allen angeschlossenen Apps und Spielen. Der Wechsel erhält dein Konto und deine Daten. Ein bestehender zweiter Faktor bleibt erforderlich.

## Regeln in einem Satz

Code 15 Minuten gültig, nur einmal, höchstens 5 Versuche, nur als Hash gespeichert, und die Seite sagt nie,
ob es ein Konto gibt.

## Passkeys einrichten

Einstellungen > Konto & Sicherheit > Passkeys > „Passkey hinzufügen“. Der Browser fragt nach Face ID, Touch ID
oder dem Passwort-Manager. Gespeichert wird nur der öffentliche Schlüssel.

## Für Entwickler

- Ablauf, Endpunkte und Pflicht-Tests: Skill `anmeldung`.
- Serverprüfung für WebAuthn: `platform/skills/anmeldung/references/webauthn-pruefung.md`.
- Aufruf: `/anmeldung`, `$anmeldung` oder `/platform anmeldung`.
