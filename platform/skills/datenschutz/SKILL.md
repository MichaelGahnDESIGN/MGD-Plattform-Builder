---
name: datenschutz
description: Baut in einem bestehenden Projekt ein Datenschutz-Center für Admins und Nutzer, ein durchsuchbares Rechtesystem und Entwürfe der Rechtsseiten – stack-unabhängig, mit Quellen und ohne erfundene Angaben.
---

# Datenschutz-Center und Rechtsseiten

Nutze diesen Skill, wenn ein Projekt einen Datenschutzbereich im Admin, einen Datenschutzbereich für
Nutzer, ein nachvollziehbares Rechtesystem oder Rechtsseiten (Impressum, Datenschutzerklärung, AGB,
Widerruf usw.) bekommen soll. Er funktioniert für alle Projektarten: Spiele (Flutter/Flame, Godot, Web,
App Store / Google Play), Plattformen und Web-Apps, WordPress-/Divi-Seiten, Shops und statische Seiten –
für rein lokale Offline-Spiele in einer schlanken Variante. Er baut nur, was das Projekt wirklich braucht.

Dieser Skill ist **keine Rechtsberatung**. Alle Texte sind Entwürfe. Vor Veröffentlichung juristisch
prüfen lassen. Live geschaltet wird erst nach ausdrücklicher Freigabe durch den Inhaber.

Aufruf: `/datenschutz` (Claude Code), `$datenschutz` (Codex) oder `/platform datenschutz`.

## Grundsätze

1. **Erst Bestandsaufnahme, nichts doppelt bauen.** Vorhandene Rollen, Rechte, Audit-Logs, Export-,
   Lösch- und Kontofunktionen, CMS-Seiten und Cookie-Lösungen werden erweitert, nicht ersetzt.
2. **Nur bauen, was nötig ist.** Die Seiten- und Funktionsliste ergibt sich aus der Projekt-Checkliste
   ([references/rechtsseiten-checkliste.md](references/rechtsseiten-checkliste.md)). Ein kostenloses
   Spiel ohne Konten braucht weder AGB noch Widerrufsbelehrung noch einen Nutzer-Datenschutzbereich.
3. **Sicherheit nur serverseitig.** Jede Rechteprüfung passiert auf dem Server (Controller, API,
   Policy/Voter, REST-Callback). Ausgeblendete Menüpunkte sind keine Berechtigung.
4. **Lückenloses Protokoll.** Jeder Export, jede Löschung, jede Einschränkung, jede Statusänderung einer
   Anfrage und jede Rechteänderung erzeugt einen unveränderbaren Protokolleintrag.
5. **Nie Daten erfinden.** Fehlende Angaben werden als `[fehlt: …]` geschrieben und farbig
   hervorgehoben – niemals durch geratene Namen, Adressen, Registernummern, Preise oder Fristen ersetzt.
6. **Quellen statt Kopien.** Rechtsstand mit Quelle, Prüfdatum und Status festhalten
   ([references/quellen.md](references/quellen.md)); Gesetzestexte verlinken, nicht abschreiben.
7. **Keine echten Daten in Beispiele, Tests oder Doku.** Nur erfundene Testdaten und `example.invalid`.

## Ablauf

### 0. Projekt-Einordnung (immer zuerst)

Der Skill gilt für **alle Projektarten**: Spiele, Plattformen, Web-Apps, Websites und Shops. Zuerst wird
das Projekt einer Art zugeordnet (Mehrfachzuordnung möglich). Die Art bestimmt, welche Bausteine (A–D)
und welche Rechtsseiten überhaupt in Frage kommen; die Checkliste entscheidet dann im Einzelnen.

| Projektart | Beispiele | Typische Bausteine | Typische Zusatzthemen |
|---|---|---|---|
| **Lokales/Offline-Spiel ohne Konten** (schlanke Variante) | Flutter/Flame, Godot, Web-Spiel ohne Server | nur D (wenige Seiten) | Store-Datenschutzangaben, Altersfreigabe, Absturzberichte |
| **Online-Spiel / Spiel mit Konten** | Mehrspieler, Ranglisten, Cloud-Speicherstände, App Store / Google Play | A, B, C, D | Jugendschutz (USK/IARC), In-App-Käufe und Lootboxen, Kinder (Art. 8 DSGVO, COPPA bei US-Bezug), Analyse- und Werbe-IDs, Chat mit Meldeweg (DSA), Kontolöschung in der App |
| **Plattform / Web-App** | Konten, Zahlungen, Abos, Nutzerinhalte, Community | A, B, C, D | Widerrufsfunktion, Kündigungsbutton, DSA-Meldeweg, Barrierefreiheit |
| **Website / Shop** | WordPress/Divi, Shop-System, statische Seite | D; A/C nur bei Kundenkonten | Cookie-/Speicherhinweis, Shop-Pflichtseiten, Barrierefreiheit |

Ausgabe dieses Schritts: ein Absatz „Projektart und Begründung“ am Anfang von
`docs/datenschutz/checkliste.md`.

### 1. Bestandsaufnahme (nur lesen)

Lege im Projekt `docs/datenschutz/bestandsaufnahme.md` an und halte fest:

- Stack, Projektwurzel, Version, Deploy-Weg, Staging vorhanden?
- Gibt es Konten? Login-Arten? Minderjährige als Zielgruppe? Bezahlung, Abos, digitale Inhalte?
- Nutzerinhalte (Posts, Chat, Uploads, Profile)? Meldewege? Moderation?
- Welche personenbezogenen Daten liegen wo (Tabellen, Dateien, Logs, Backups, Analyse, Mail)?
- Vorhandene Rollen, Rechte, Audit-Logs, Export-/Löschfunktionen, Sitzungs-/Geräteverwaltung.
- Externe Dienste (Hosting, Mail, Zahlung, CDN, Fonts, Analyse, KI, Captcha) → Kandidaten für Art. 28.
- Was wird im Browser/Gerät gespeichert (Cookies, Local Storage, App-Speicher)? → TDDDG.
- Vorhandene Rechtsseiten, ihr Stand und wo sie gepflegt werden (CMS, Template, App-Store-Eintrag).

Ergebnis: eine Tabelle „vorhanden / fehlt / anpassen“. Ohne diese Tabelle wird nichts gebaut.

### 2. Projekt-Checkliste

Beantworte die Fragen aus [references/rechtsseiten-checkliste.md](references/rechtsseiten-checkliste.md)
und lege fest, welche Seiten und Bausteine (A–D unten) das Projekt braucht. Ergebnis ist eine Liste
**„nötig / nicht nötig mit Begründung“** („nicht nötig, weil keine Konten“). Unklare Fälle als `offen`
markieren und dem Inhaber vorlegen. Danach entstehen nur die passenden Entwürfe mit `[fehlt: …]`.

### 3. Plan und Freigabe

Plan mit Datenmodell, Rechten, Migrationen, Tests und Rückfallweg schreiben. Vor Änderungen am
Live-System: Backup, Staging, Freigabe durch den Inhaber.

### 4. Umsetzung in kleinen Schritten

Reihenfolge: Rechte (B) → Protokoll → Admin-Bereich (A) → Nutzerbereich (C) → Rechtsseiten (D),
bei Spielen zusätzlich die Zusatzthemen (E). Bei der schlanken Variante nur D und E.
Nach jedem Schritt Tests grün, Doku und Todo-Liste aktualisieren.

## A. Admin-Bereich „Datenschutz“

Ein eigener Menüpunkt im Backoffice, sichtbar nur mit passenden `privacy.*`-Rechten.

### A1. Anfragen-Eingang (Art. 15–22 DSGVO)

Arten: Auskunft (Art. 15), Berichtigung (16), Löschung (17), Einschränkung (18), Mitteilung an
Empfänger (19), Datenübertragbarkeit (20), Widerspruch (21), automatisierte Entscheidung (22),
Widerruf einer Einwilligung (Art. 7 Abs. 3).

Felder je Anfrage (siehe auch `WIKI/04-PRIVACY/DATA-SUBJECT-RIGHTS.md`):

```text
PrivacyRequest
  id, public_reference, type, channel(self_service|mail|form|letter|other),
  subject_account_id (nullable), contact (minimal), received_at,
  identity_status(pending|verified|failed|not_required), identity_method,
  due_at, extended_until (nullable), extension_reason, extension_notified_at,
  assignee_id, status(new|identity_check|in_progress|waiting_for_subject|
                      extended|completed|rejected|withdrawn),
  decision, decision_reason, completed_at, recipients_notified_at (Art. 19)
```

Fristen (Art. 12 Abs. 3 DSGVO): Antwort unverzüglich, spätestens **ein Monat** nach Eingang.
Verlängerung um **höchstens zwei weitere Monate**, wenn nötig – die betroffene Person muss innerhalb
des ersten Monats mit Begründung informiert werden. Das System berechnet `due_at`, warnt rechtzeitig
(z. B. 7 und 2 Tage vorher) und zeigt überfällige Anfragen oben an. Ablehnungen brauchen eine
Begründung und den Hinweis auf Beschwerde- und Rechtsbehelfsmöglichkeit (Art. 12 Abs. 4).

Identitätsprüfung: so wenig wie möglich. Angemeldete Nutzer im eigenen Konto gelten nach erneuter
Anmeldung als geprüft. Sonst Bestätigung über die bekannte Kontakt-Adresse. **Keine Ausweiskopien als
Standard.** Zusätzliche Nachweise nur bei begründeten Zweifeln (Art. 12 Abs. 6) und danach löschen.

### A2. Auskunft und Export

- Export als maschinenlesbares Paket (ZIP mit JSON je Datenbereich + `README` mit Zwecken, Empfängern,
  Speicherdauer, Herkunft, Rechten) – Inhalt nach Art. 15 Abs. 1 und Art. 20.
- Erzeugung serverseitig als Hintergrundjob; Download nur angemeldet, mit erneuter Anmeldung, nicht
  ratbarem Token, kurzer Gültigkeit (z. B. 7 Tage) und automatischer Löschung danach.
- Daten Dritter (z. B. Nachrichten anderer Personen) nur so weit, wie ihre Rechte nicht verletzt
  werden (Art. 15 Abs. 4); Geheimnisse (Passwort-Hashes, Tokens, interne Sicherheitsmerkmale) nie.
- Jeder Export wird protokolliert: wer, für wen, wann, welche Bereiche, Ergebnis, Download-Zeitpunkt.

### A3. Löschung und Einschränkung

- Löschung als nachvollziehbarer Ablauf: prüfen → Aufbewahrungspflichten abgleichen → löschen oder
  anonymisieren → Empfänger informieren (Art. 19) → Protokoll. Gesetzliche Aufbewahrung (z. B.
  Rechnungen) führt zu **Sperrung statt Löschung** mit Fristende.
- Einschränkung (Art. 18): Datensatz markieren; Verarbeitung außer Speicherung blockieren – auch in
  Hintergrundjobs, Mails, Suche und Auswertungen.
- Backups: nicht einzeln bereinigen, sondern dokumentieren, dass Daten mit der Backup-Rotation
  verschwinden und bei einer Wiederherstellung erneut gelöscht werden (Löschliste vorhalten).
- Löschen und Einschränken erfordert erneute Anmeldung und wird protokolliert.

### A4. Protokoll

Append-only: `actor_id, actor_type(user|service), action, target_type, target_id, request_id,
reason, result, occurred_at, ip_hash (optional)`. Kein Bearbeiten, kein Löschen über die Oberfläche;
Aufbewahrung des Protokolls selbst festlegen. Lesen nur mit `privacy.audit.read`.

### A5. Register

| Register | Grundlage | Vorlage |
|---|---|---|
| Verarbeitungsverzeichnis | Art. 30 DSGVO | `compliance/templates/processing-activities.csv` |
| Datenpannen-Register (72-Stunden-Uhr, Meldung an Aufsicht, Benachrichtigung Betroffener) | Art. 33/34 DSGVO | `compliance/templates/breach-register.csv` |
| Auftragsverarbeiter | Art. 28 DSGVO | `compliance/templates/processor-register.csv` |
| Aufbewahrungsfristen | Art. 5 Abs. 1 lit. e, Art. 17 | `compliance/templates/retention-matrix.csv` |
| Antwortvorlagen | Art. 12 | `compliance/templates/privacy-response-templates.md` |
| DSFA-Vorprüfung | Art. 35 | `compliance/templates/dpia-screening.md` |

Die Register können zunächst als CSV/Markdown im geschützten Projektbereich leben und später ins
Backoffice wandern. Inhalte mit echten Fällen nie in ein öffentliches Repository.

### A6. Feine Rechte für Admins und Mitarbeiter

Mindestens diese Rechte (Format `<bereich>.<ressource>.<aktion>`, siehe `registry/capabilities.yml`):

| Recht | Wofür | Risiko |
|---|---|---|
| `privacy.request.read` | Anfragen sehen | hoch |
| `privacy.request.manage` | Anfragen bearbeiten, zuweisen, Fristen verlängern | hoch |
| `privacy.export.create` | Export-Paket erzeugen | hoch |
| `privacy.erasure.execute` | Löschung/Anonymisierung ausführen | kritisch |
| `privacy.restriction.manage` | Einschränkung setzen/aufheben | hoch |
| `privacy.audit.read` | Datenschutz-Protokoll lesen | hoch |
| `privacy.register.manage` | Verarbeitungsverzeichnis, Auftragsverarbeiter, Fristen pflegen | mittel |
| `privacy.breach.manage` | Datenpannen erfassen und bewerten | kritisch |
| `privacy.template.manage` | Antwortvorlagen pflegen | niedrig |
| `permissions.read` | Rechteübersicht lesen | mittel |
| `permissions.manage` | Rechte vergeben (bereits vorhanden) | kritisch |

Neue Rechte bekommt bei der Migration **niemand automatisch** außer einer ausdrücklich angelegten
Datenschutz-Rolle (z. B. `privacy_officer`) und – nur nach Entscheidung des Inhabers – dem Inhaber-Konto.
Vier-Augen-Prinzip für `privacy.erasure.execute` empfohlen, wenn mehr als eine Person verfügbar ist.

## B. Rechtesystem: durchsuchbar, filterbar, „wer darf was“

- Eine Übersicht **Rollen × Rechte** (Matrix) und eine Liste **Person → wirksame Rechte** mit Herkunft
  („über Rolle Moderation“, „direkt vergeben am …“).
- Suche über Rechte-ID, Beschreibung, Bereich, Rolle und Person; Filter nach Bereich, Risiko,
  „erfordert erneute Anmeldung“, „protokolliert“, „ungenutzt“.
- Jede Rechteänderung wird protokolliert (wer, wem, was, warum).
- Bestehende Rechte bleiben erhalten. Pflicht: ein **Migrationstest**, der vorher/nachher vergleicht –
  Rezept in [references/rechte-und-migration.md](references/rechte-und-migration.md).
- Rollenansichten sind nur Darstellung; der Server prüft weiterhin jedes Recht.

## C. Nutzerbereich „Datenschutz“ im Menü

Nur für Projekte mit Konten. Ein eigener Menüpunkt (Konto → Datenschutz) mit:

- **Meine Daten:** verständliche Übersicht der Datenkategorien, Zwecke, Speicherdauer, Empfänger.
- **Export selbst auslösen:** startet denselben serverseitigen Export wie A2; Hinweis, wann er fertig
  ist; Download nur nach erneuter Anmeldung.
- **Anfrage stellen:** Art auswählen, Freitext, Status und Frist sehen, Antworten lesen.
- **Einwilligungen:** jede Einwilligung einzeln sehen und so einfach widerrufen, wie sie erteilt wurde
  (Art. 7 Abs. 3); Historie mit Zeitpunkt und Version des Einwilligungstextes.
- **Sitzungen und Geräte:** aktive Sitzungen/Geräte sehen und einzeln oder alle abmelden.
- **Konto löschen:** klarer Ablauf mit erneuter Anmeldung, Bestätigung, Hinweis auf Folgen und
  gesetzliche Aufbewahrung; optional kurze Karenzzeit mit Abbruchmöglichkeit. Für Apps in den Stores
  muss die Kontolöschung in der App selbst erreichbar sein (Store-Regeln prüfen).

Alle Aktionen laufen über dieselben serverseitigen Dienste wie im Admin-Bereich und werden protokolliert.

## D. Rechtsseiten als Entwürfe

Welche Seiten nötig sind, entscheidet die Projekt-Checkliste. Grundgerüste mit Platzhaltern:
[references/rechtsseiten-entwurf.md](references/rechtsseiten-entwurf.md). Die CMS-Profil-IDs stehen in
`WIKI/18-CMS/LEGAL-CMS-PAGES.md`.

| Seite | Wann nötig (Kurzfassung – Details in der Checkliste) |
|---|---|
| Impressum (§ 5 DDG) | geschäftsmäßiges, in der Regel entgeltliches digitales Angebot |
| Datenschutzerklärung (Art. 13/14 DSGVO) | sobald personenbezogene Daten verarbeitet werden – praktisch immer (Server-Logs) |
| Cookie-/Speicherhinweis (§ 25 TDDDG) | sobald etwas auf dem Endgerät gespeichert oder ausgelesen wird; Einwilligung nur, wenn nicht unbedingt erforderlich |
| AGB / Nutzungsbedingungen | Konten, Bezahlung, Nutzerinhalte oder Community |
| Widerrufsbelehrung mit Muster-Widerrufsformular | Fernabsatzverträge mit Verbrauchern (Art. 246a EGBGB, Anlagen 1 und 2) |
| Widerrufsfunktion „Vertrag widerrufen“ mit Schritt „Widerruf bestätigen“ und Eingangsbestätigung (§ 356a BGB, seit 19.06.2026) | Fernabsatzverträge mit Verbrauchern über eine Online-Oberfläche; während der Widerrufsfrist ständig verfügbar |
| Kündigungsbutton „Verträge hier kündigen“ (§ 312k BGB) | Dauerschuldverhältnisse (Abos) mit Verbrauchern über eine Website |
| Zahlung/Preise (PAngV) | sobald Preise gegenüber Verbrauchern genannt werden |
| Barrierefreiheitserklärung (BFSG, Anlage 3) | Dienstleistungen im elektronischen Geschäftsverkehr an Verbraucher; Kleinstunternehmen bei Dienstleistungen ausgenommen |
| Jugendschutz (JuSchG § 24a, JMStV) | Angebote für oder mit Reichweite bei Minderjährigen, Nutzerinhalte, Spiele |
| Community-Regeln mit Meldeweg (DSA Art. 14, 16) | Speichern von Nutzerinhalten (Hosting) |
| Hinweis zur Verbraucherschlichtung (§ 36 VSBG) | je nach Unternehmensgröße; **kein Link mehr zur OS-Plattform** (eingestellt) |

Regeln für Entwürfe:

- Jede fehlende Angabe als `[fehlt: Beschreibung]` schreiben und hervorheben, z. B.
  `<mark class="legal-missing">[fehlt: Handelsregisternummer]</mark>` (Web), `**[fehlt: …]**` (Markdown)
  oder ein rotes Text-Widget (Flutter). Ein Prüfschritt meldet jede verbliebene `[fehlt:`-Stelle.
- Oben auf jeder Seite: `Entwurf – vor Veröffentlichung juristisch prüfen.` Dieser Hinweis wird erst
  mit der Freigabe entfernt.
- Seiten bekommen Version, Gültig-ab-Datum und Änderungshistorie (`WIKI/05-COMPLIANCE/PUBLIC-TRANSPARENCY.md`).
- Entwürfe werden **nicht veröffentlicht**: Status `draft`, nicht verlinkt, nicht im Sitemap, `noindex`.
  Veröffentlichen erst nach ausdrücklicher Freigabe durch den Inhaber; die Freigabe mit Datum festhalten.
- Keine Formulierungen aus fremden Rechtstexten oder Generatoren übernehmen; eigene, verständliche Sprache.

## E. Zusatzthemen für Spiele

Gilt für Flutter/Flame, Godot, Web-Spiele und mobile Spiele in App Store bzw. Google Play.

- **Altersfreigabe:** USK- bzw. IARC-Einstufung festhalten (IARC läuft über die Store-Fragebögen).
  Kauf- und Kontaktfunktionen, glücksspielähnliche Mechanismen und Datenweitergabe fließen in die
  Bewertung nach dem JuSchG ein (§ 10b JuSchG) – im Konzept offenlegen, nicht verstecken.
- **In-App-Käufe und Lootboxen:** Preise in Euro sichtbar, Wahrscheinlichkeiten bei Zufallsinhalten
  offenlegen (Store-Regeln verlangen das), keine Kaufappelle an Kinder, Ausgabenlimits/Elternhinweise
  erwägen. Laufen Käufe ausschließlich über den Store, prüfen, welche Pflichtangaben trotzdem beim
  Anbieter liegen.
- **Store-Datenschutzangaben:** Apple „App Privacy“ und Google Play „Data safety“ müssen zur
  Datenschutzerklärung und zum tatsächlichen Verhalten passen – auch für eingebundene SDKs (Analyse,
  Werbung, Absturzberichte). Die Angaben als Teil der Checkliste pflegen.
- **Kinder:** Einwilligung bei Diensten der Informationsgesellschaft für Kinder unter 16 nur durch die
  Eltern (Art. 8 DSGVO; in Deutschland gilt die Altersgrenze 16). Bei Ausrichtung auf US-Kinder unter 13
  zusätzlich COPPA prüfen. Kinderkonten: keine personalisierte Werbung, Datensparsamkeit als Standard.
- **Analyse und Werbe-IDs:** Werbe-ID (iOS: App Tracking Transparency; Android: Werbe-ID-Berechtigung)
  nur nach Einwilligung; ohne Einwilligung nichts davon auslesen (TDDDG). Spiel muss ohne Zustimmung
  voll spielbar bleiben.
- **Mehrspieler und Chat:** Meldeweg für rechtswidrige Inhalte direkt im Spiel (DSA Art. 16), Blockieren
  und Stummschalten, Moderationsprotokoll, Voreinstellungen für Minderjährige (Chat aus oder begrenzt).
- **Kontolöschung:** Wenn Konten im Spiel angelegt werden können, muss die Löschung in der App erreichbar
  sein (Apple) und zusätzlich über einen Web-Link angeboten werden (Google Play).

## Stack-Hinweise

### Symfony (Backend) + Flutter (Web/App)

- Rechte als Symfony-Voter je `privacy.*`-Recht; Rollen nur als Bündel. Controller und API-Plattform-
  Operationen mit `security`-Ausdrücken bzw. `#[IsGranted]` absichern – nie nur im Flutter-Menü.
- Anfragen, Protokoll und Register als Doctrine-Entitäten mit Migrationen; Export/Löschung als
  Messenger-Nachrichten (Hintergrundjob), Fristwarnungen über den Scheduler.
- Erneute Anmeldung für Export/Löschung serverseitig erzwingen (kurzlebiges Step-up-Token).
- Flutter zeigt nur, was die API für den aktuellen Nutzer liefert; Rechteliste über einen Endpunkt
  `GET /me/capabilities`, nicht aus dem Token geraten.
- Migrationstest als PHPUnit-Test gegen eine Testdatenbank (siehe Referenz).

### WordPress / Divi

- WordPress hat bereits Werkzeuge für Datenexport und -löschung (Werkzeuge → Personenbezogene Daten
  exportieren/löschen) und eine Seite für die Datenschutzerklärung. **Erweitern statt nachbauen:** eigene
  Plugin-Daten über die Filter `wp_privacy_personal_data_exporters` und
  `wp_privacy_personal_data_erasers` anbinden.
- Feine Rechte als eigene Capabilities eines Plugins (`add_cap`), geprüft mit `current_user_can` in
  jedem Admin- und REST-Callback; REST-Routen mit `permission_callback`, Formulare mit Nonce.
- Divi/Theme nur für Darstellung; Logik, Tabellen und Rechte gehören in ein Plugin.
- Rechtsseiten als normale Seiten im Status „Entwurf“; Cookie-Hinweis nur mit einer Lösung, die vor der
  Einwilligung wirklich nichts Optionales lädt.

### Flutter/Flame-Spiel

- Ohne Konten und ohne Server: meist nur Impressum (falls geschäftsmäßig), Datenschutzerklärung
  (Store, Absturzberichte, Werbung, Analyse prüfen) und Jugendschutz-Hinweise; kein Admin- oder
  Nutzer-Datenschutzbereich nötig.
- Mit Konten/Online-Funktionen: Nutzerbereich C im Einstellungsmenü des Spiels, Kontolöschung in der App.
- Lokale Speicherstände sind Gerätespeicherung (TDDDG): unbedingt erforderliche Speicherung braucht keine
  Einwilligung, Analyse/Werbung schon.
- In-App-Käufe laufen meist über die Stores; deren Bedingungen ersetzen nicht die eigenen Pflichtangaben.

### Godot-Spiel

- Wie Flutter/Flame: lokale Speicherstände (`user://`) sind Gerätespeicherung; Analyse-/Werbe-Plugins
  nur nach Einwilligung initialisieren.
- Rechtsseiten im Spiel als eigene Szene (Einstellungen → Rechtliches) oder als Link auf die Website;
  `[fehlt: …]` rot darstellen (z. B. `RichTextLabel` mit BBCode-Farbe).
- Bei Online-Funktionen gehören Konten, Rechte und Datenschutzbereich auf den Server, nicht in den Client.

### Statische Seite

- Kein Admin- und kein Nutzerbereich. Impressum, Datenschutzerklärung (Hosting-Logs, eingebundene
  Schriften/Karten/Videos) und ggf. Cookie-Hinweis.
- Externe Inhalte (Fonts, Karten, Videos) lokal ausliefern oder erst nach Klick laden.

## Tests und Prüfungen

- Rechte: jede Route/Operation des Datenschutzbereichs ohne Recht → 403; mit Recht → erlaubt.
- Migrationstest für Rechte (vorher ⊆ nachher, neue Rechte nur bei der Datenschutz-Rolle).
- Export: enthält eigene Daten, keine fremden Geheimnisse, Link läuft ab, Protokolleintrag vorhanden.
- Löschung/Einschränkung: Daten weg bzw. gesperrt, Aufbewahrungsfälle gesperrt statt gelöscht,
  Protokolleintrag vorhanden.
- Fristen: Berechnung, Verlängerung, Warnung, Überfällig-Anzeige.
- Rechtsseiten: Prüfschritt findet alle `[fehlt:`-Stellen; Entwürfe sind nicht öffentlich erreichbar.

## Abschluss

Bericht an den Inhaber in einfacher Sprache: was gebaut wurde, welche Seiten als Entwurf vorliegen,
welche `[fehlt: …]`-Angaben er liefern muss, welche Punkte juristisch zu prüfen sind und was offen bleibt.
Nichts live schalten ohne seine Freigabe.
