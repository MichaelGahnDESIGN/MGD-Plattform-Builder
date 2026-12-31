---
name: anmeldung
description: Standardbaustein Anmeldung für jedes Projekt mit Konten – Registrierung und Login per E-Mail-Einmalcode, wählbare Anmeldemethoden im Konto, Passwort sowie zweiter Faktor per TOTP oder Passkey (WebAuthn, z. B. Apple Passwörter). Stack-unabhängig, mit Testliste.
---

# Anmeldung: E-Mail-Einmalcode, Passwort, TOTP und Passkeys

Grundfunktion für **jedes Projekt mit Konten** (Plattformen, Web-Apps, Shops, Spiele mit Online-Konto).
Nutze diesen Skill beim Bau oder Audit der Anmeldung. Er ergänzt vorhandene Logins, ersetzt sie nicht.

Aufruf: `/anmeldung` (Claude Code), `$anmeldung` (Codex) oder `/platform anmeldung`.

## Grundsätze

1. **Erst Bestandsaufnahme.** Sitzungen/Tokens, Passwort-Login, Passwort-Reset, 2FA (TOTP), Mailversand,
   Rate-Limits und Audit-Log suchen und weiterverwenden. Nichts doppelt bauen.
2. **Nichts verraten.** Ob ein Konto existiert, ob die Mail rausging oder der Versand scheiterte, ist nach
   außen nie erkennbar: gleiche Antwort, gleicher Status, gleiche Meldung.
3. **Sicherheit nur serverseitig.** Codes, Challenges, Zähler und Sperren prüft der Server.
4. **Zweiter Faktor bleibt Pflicht, wo eingerichtet.** Der Einmalcode ersetzt nur das Passwort.
5. **Immer ein Ausweg.** Bei einem Mailausfall bleiben aktivierte Alternativen nutzbar. Deaktivierte Wege bleiben gesperrt. Plane die Wiederherstellung vor dem Start.
6. **Keine Geheimnisse im Klartext.** Codes nur als HMAC, Passkeys nur als öffentlicher Schlüssel, nie in
   Logs, Tests, Doku oder Chat. Testadressen nur `example.invalid`.

## Registrierung ohne Passwort und Anmeldemethoden

- Biete Registrierung und Login per E-Mail-Einmalcode in Web, Spiel und App über denselben Kontodienst an. Verwende getrennte Zwecke für Registrierung, Login und Methodenwechsel. Binde den Code an die normalisierte Adresse und bei bestehenden Konten an die Konto-ID. Antworte beim Anfordern neutral und begrenze Versand und Prüfung über alle Clients hinweg.
- Lege ein Konto erst nach gültigem Nachweis an. Prüfe dieselben Pflichtfelder, Altersregeln und Einwilligungen wie beim Passwortweg. Speichere Identität, Einwilligungen und erste Methode atomar. Eine bereits vergebene Adresse darf kein zweites Konto erzeugen. Behalte die Konto-ID, Rollen, Käufe und Spielstände bei jedem Methodenwechsel.
- Zeige unter **Konto → Sicherheit → Anmeldemethoden** getrennte Schalter für Passwort und E-Mail-Code. Bestehende Konten behalten ihre bisherige Auswahl. Neue Code-Konten benötigen kein Passwort. Richte beim ersten Aktivieren ein neues Passwort ein und bestätige den Mailzugriff vor der Freischaltung.
- Fordere vor Änderungen einen frischen Nachweis und eingerichtete zweite Faktoren. E-Mail ist kein unabhängiger zweiter Faktor zum E-Mail-Code. Die letzte nutzbare Methode muss serverseitig auch bei konkurrierenden Änderungen erhalten bleiben. Sperre deaktivierte Wege in allen Clients, widerrufe betroffene Sitzungen und offene Codes. Kein stilles Reaktivieren durch Passwort-Reset.
- Tests zuerst für parallele Einlösung, falschen Zweck, erneuten Versand, Ablauf, Fehlversuche, fehlenden Mailversand, beide Wechselrichtungen, Sperren, zweite Faktoren und unveränderte Identität. Prüfe die Migration mit Bestandskonten und dokumentiere die Wiederherstellung bei Mailausfall.

## Baustein 1: Login per E-Mail-Einmalcode (optional)

- Nutzer gibt nur die E-Mail ein und bekommt einen **6-stelligen Code** per Mail.
- **15 Minuten gültig**, **nur einmal** nutzbar, **höchstens 5 Versuche** je Code, danach verbraucht.
- Ein neuer Code macht den alten ungültig. Alte Einträge nach einem Tag löschen.
- Speichern nur als HMAC mit Server-Schlüssel und Konto-ID (`hash_hmac('sha256', 'login-code|' . $id . '|' . $code, $key)`).
- Endpunkte (Vorschlag): `GET login-options` (global: `password`, `email_code`, `passkey`),
  `POST email-code-request` (Antwort immer gleich), `POST email-code-login` (`email`, `code`, ggf. Faktor).
- Kein Code für Demo-, deaktivierte, gesperrte Konten oder abgelehnte Firmen, ohne andere Antwort.
- Fehlt ein eingerichteter zweiter Faktor, antwortet der Server `401 totp_required` mit `methods`, und der
  Code wird **nicht** verbraucht. Erst nach erfolgreichem Faktor atomar verbrauchen (`UPDATE … WHERE used_at IS NULL`).
- Muss das Startpasswort noch geändert werden, kein Login per Code (sonst bleibt das schwache Passwort).
- Der Code bestätigt nebenbei die E-Mail-Adresse.
- Rate-Limits: Anfordern je IP und je E-Mail-Hash (z. B. 10 bzw. 5 je Stunde), Anmelden je IP und je E-Mail-Hash.
- Mailtext editierbar (Vorlage mit Platzhaltern `{code}`, `{minuten}`), Hinweis „Niemand fragt nach diesem Code“.

## Baustein 2: Ausweichen, wenn die Mail nicht ankommt

- **Kein Mailversand eingerichtet** (nur Protokoll-Mailer): Code-Option gar nicht anzeigen.
- **Versand scheitert** oder Mail kommt nicht an: Die Seite zeigt immer „Kein Code da? Spam-Ordner prüfen
  oder einen weiteren aktivierten Anmeldeweg nutzen.“ – ohne zu verraten, was passiert ist.
- Ausweg 1: normaler Login **E-Mail + Passwort** (nur wenn aktiviert, Passwort-Reset bleibt getrennt).
- Zusätzlich erforderlicher zweiter Faktor per **TOTP** (Code-Apps, auch Apple Passwörter) oder **Passkey**.

## Baustein 3: Passkeys (WebAuthn) als zweiter Faktor

- Einrichten nur angemeldet (voller Scope) unter Einstellungen > Konto & Sicherheit > Passkeys; Liste und Entfernen.
- Registrierung: `attestation: 'none'`, Algorithmen ES256 (-7) und RS256 (-257), `user.id` undurchsichtig
  (Hash, keine E-Mail), `excludeCredentials` mit vorhandenen Schlüsseln, höchstens 10 je Konto.
- Anmeldung: Challenge **ohne Kontobezug** holen (verrät nichts), Antwort als `passkey`-Feld an Passwort-
  oder Code-Login hängen. `totp_required` nennt `methods: ["totp","passkey"]`, die Oberfläche zeigt passende Knöpfe.
- Prüfliste für den Server: [references/webauthn-pruefung.md](references/webauthn-pruefung.md).
- Ohne Bibliothek machbar (kleiner CBOR-Leser + COSE→PEM + `openssl_verify`); vorhandene, gepflegte
  Bibliotheken des Stacks sind ebenso gut. Keine neuen Kosten oder Fremddienste.
- Personal mit TOTP-Pflicht: Pflicht bleibt, Passkey kommt zusätzlich.

## Ablauf

1. Bestandsaufnahme (nur lesen), Lücken auflisten.
2. **Tests zuerst** (siehe unten), dann Migration (nächste freie Nummer), Dienste, Controller, Oberfläche.
3. Audit-Einträge: `login_code_requested`, `login_code_failed`, `login_code_success`, `passkey_registered`,
   `passkey_deleted`, `passkey_counter_regression`.
4. Doku (API, 2FA-Ablauf), Release-Notes, Version.
5. Sicherung, Deploy, Live-Prüfung (Anmeldeseite, `login-options`, gleiche Antwort für unbekannte Adresse).

## Pflicht-Tests

- Code wird gesendet und nur als Hash gespeichert; Antwort für bekannt/unbekannt/Versandfehler identisch.
- Richtiger Code meldet an, zweite Nutzung scheitert; abgelaufen scheitert; nach 5 Fehlversuchen verbraucht.
- Neuer Code ersetzt alten; Demo/deaktiviert bekommt keinen Code; ohne Mailversand `email_code: false`.
- Mit TOTP: erst `totp_required`, Code bleibt gültig, mit Faktor Erfolg.
- Passkey: Registrierung nur angemeldet, falsche Herkunft/Typ abgelehnt, Passwort + Passkey meldet an,
  Challenge nur einmal, fremder Schlüssel, kaputte Signatur, falsche rpId und zurückgesetzter Zähler abgelehnt,
  Löschen nur eigener Passkeys. Für Tests einen echten P-256-Schlüssel erzeugen und die Browser-Antwort nachbauen.

## Stack-Hinweise

- **PHP/MariaDB-Starter:** Tabellen `login_codes`, `passkeys`, `webauthn_challenges`; Dienste
  `EmailCodeLoginService`, `PasskeyService`, gemeinsamer letzter Schritt `completeLogin()` für alle Wege.
- **Symfony:** eigener Authenticator je Weg, Rate-Limiter-Komponente, `web-auth/webauthn-framework` möglich.
- **WordPress:** Einmalcode als eigener Login-Weg mit Nonces und Transients, Passkeys über gepflegtes Plugin.
- **Flutter/Apps:** Passkeys über die Plattform-APIs (Associated Domains / Digital Asset Links).
