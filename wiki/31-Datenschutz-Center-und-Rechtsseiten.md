# 31 · Datenschutz-Center und Rechtsseiten (Skill `datenschutz`)

Der Skill `datenschutz` baut in einem bestehenden Projekt einen Datenschutzbereich, ein nachvollziehbares Rechtesystem und Entwürfe der Rechtsseiten – **aber nur das, was das Projekt wirklich braucht**. Er funktioniert für Spiele (Flutter/Flame, Godot, Web, App Store/Google Play), Plattformen und Web-Apps, WordPress/Divi sowie statische Websites und Shops; für lokale Offline-Spiele gibt es eine schlanke Variante. Englische Fassung: [PRIVACY-CENTER](https://github.com/MichaelGahnDESIGN/MGD-Plattform-Builder/blob/main/WIKI/04-PRIVACY/PRIVACY-CENTER.md).

> [!IMPORTANT]
> Keine Rechtsberatung. Alle Texte sind Entwürfe und müssen vor Veröffentlichung juristisch geprüft werden. Live geschaltet wird erst nach Ihrer ausdrücklichen Freigabe.

## Was gebaut wird

| Baustein | Inhalt |
|---|---|
| **A · Admin-Bereich „Datenschutz“** | Eingang für Anfragen (Auskunft, Löschung, Berichtigung usw.) mit Fristen und Warnungen, Export und Löschung mit unveränderbarem Protokoll, Register (Verarbeitungsverzeichnis, Datenpannen, Auftragsverarbeiter, Aufbewahrungsfristen), Antwortvorlagen |
| **B · Rechte** | durchsuchbare Übersicht „wer darf was“ (Rollen und Personen), feine Datenschutz-Rechte, ein Migrationstest stellt sicher, dass bestehende Rechte erhalten bleiben |
| **C · Nutzer-Menü „Datenschutz“** | eigene Daten sehen, Export auslösen, Anfrage stellen, Einwilligungen widerrufen, Sitzungen beenden, Konto löschen (nur bei Projekten mit Konten) |
| **D · Rechtsseiten als Entwürfe** | Impressum, Datenschutzerklärung, Cookie-Hinweis, AGB, Widerruf samt Widerrufsfunktion (§ 356a BGB), Kündigungsbutton (§ 312k BGB), Barrierefreiheit, Jugendschutz und mehr – je nach Projekt |

| **E · Zusatzthemen für Spiele** | Altersfreigabe (USK/IARC), In-App-Käufe und Lootboxen, Store-Datenschutzangaben (Apple App Privacy, Google Play Data safety), Kinder (Art. 8 DSGVO, COPPA bei US-Bezug), Analyse- und Werbe-IDs nur nach Einwilligung, Chat mit Meldeweg (DSA), Kontolöschung in der App |

## Zuerst: Projekt-Einordnung

Am Anfang ordnet der Skill das Projekt ein: lokales/Offline-Spiel ohne Konten (schlanke Variante), Online-Spiel bzw. Spiel mit Konten, Plattform/Web-App oder Website/Shop. Daraus folgt, welche Bausteine überhaupt in Frage kommen.

## Die Checkliste: nur, was nötig ist

Der Skill prüft zuerst den Bestand (nur lesen) und beantwortet dann eine Checkliste mit „nötig / nicht nötig“ und Begründung. Beispiele:

| Projekt | Ergebnis (Kurzfassung) |
|---|---|
| Kostenloses Offline-Spiel ohne Konten | Impressum (falls geschäftsmäßig), Datenschutzerklärung, ggf. Jugendschutz-Hinweis; keine AGB, keine Widerrufsbelehrung |
| Spiel mit Konten und In-App-Käufen | zusätzlich Nutzungsbedingungen, Nutzerbereich, Kontolöschung in der App |
| Plattform mit Konten, Nutzerinhalten und Abo | alle Bausteine A–D, Kündigungs- und Widerrufsfunktion |
| WordPress-Firmenseite | Impressum, Datenschutzerklärung, ggf. Cookie-Hinweis; WordPress-Datenschutzwerkzeuge nutzen |
| Statische Visitenkarten-Seite | Impressum, Datenschutzerklärung |

## So rufen Sie ihn auf

- **Spiel (Beispiel Arcanex):** Im Arcanex-Projekt `/datenschutz` aufrufen – der Skill ordnet das Projekt zuerst ein (Spiel, Store-Vertrieb, Konten ja/nein, In-App-Käufe, Chat) und erstellt die Checkliste „nötig / nicht nötig mit Begründung“; ein kostenloses Offline-Spiel ohne Konten bekommt z. B. keine AGB und keine Widerrufsbelehrung.
- **Plattform:** In einer Plattform mit Konten, Abo und Nutzerinhalten `/platform datenschutz` aufrufen – dann entstehen Admin-Datenschutzbereich, Rechteübersicht mit Migrationstest, Nutzer-Menü „Datenschutz“ und alle nötigen Rechtsseiten als Entwürfe mit `[fehlt: …]`.

In Codex heißt der Aufruf `$datenschutz`. Installation: Ordner `platform/skills/datenschutz/` nach `~/.claude/skills/` (Claude Code) oder `~/.agents/skills/` (Codex) kopieren.

## Grundsätze

- **Erst Bestandsaufnahme**, nichts doppelt bauen.
- **Rechte nur serverseitig prüfen** – ausgeblendete Menüpunkte sind kein Schutz.
- **Alles wird protokolliert:** jeder Export, jede Löschung, jede Rechteänderung.
- **Nichts erfinden:** Fehlende Angaben stehen als `[fehlt: …]` im Text und müssen von Ihnen kommen.
- **Juristische Prüfung** vor jeder Veröffentlichung.
- **Freigabe durch den Inhaber** vor dem Live-Gang, mit Datum festgehalten.

## Dateien im Repository

- [Skill (SKILL.md)](https://github.com/MichaelGahnDESIGN/MGD-Plattform-Builder/blob/main/platform/skills/datenschutz/SKILL.md)
- [Rechtsseiten-Checkliste](https://github.com/MichaelGahnDESIGN/MGD-Plattform-Builder/blob/main/platform/skills/datenschutz/references/rechtsseiten-checkliste.md)
- [Rechtsseiten-Entwurf](https://github.com/MichaelGahnDESIGN/MGD-Plattform-Builder/blob/main/platform/skills/datenschutz/references/rechtsseiten-entwurf.md)
- [Rechte und Migration](https://github.com/MichaelGahnDESIGN/MGD-Plattform-Builder/blob/main/platform/skills/datenschutz/references/rechte-und-migration.md)
- [Quellen](https://github.com/MichaelGahnDESIGN/MGD-Plattform-Builder/blob/main/platform/skills/datenschutz/references/quellen.md)
- [Vorlagen für Register und Antworten](https://github.com/MichaelGahnDESIGN/MGD-Plattform-Builder/blob/main/compliance/templates)

Siehe auch: [Datenschutz und Compliance](07-Datenschutz-und-Compliance.md) · [Backup-Modul](30-Backup-Modul.md) · [Begleiter](27-Begleiter-Living-Documentation-Graphify-Todo.md)
