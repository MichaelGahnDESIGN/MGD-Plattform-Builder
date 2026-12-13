<div align="center">

# MGD-Plattform-Builder

**A reusable, agent-friendly foundation for building and operating modern digital platforms.**

Privacy, security, compliance, modular backends, administration, moderation, Docker workflows, documentation and AI-agent collaboration in one project-neutral blueprint.

[![Version](https://img.shields.io/badge/version-0.10.1%20Pre--Alpha-orange?style=flat-square)](version.json)
[![License](https://img.shields.io/badge/license-MIT%20%2B%20MGD-blue?style=flat-square)](LICENSING.md)
[![Claude Code](https://img.shields.io/badge/Claude%20Code-compatible-6B5CE7?style=flat-square)](AGENTS.md)
[![ChatGPT Codex](https://img.shields.io/badge/ChatGPT%20Codex-compatible-10A37F?style=flat-square)](AGENTS.md)
[![Docker](https://img.shields.io/badge/Docker-ready-2496ED?style=flat-square)](WIKI/06-OPERATIONS/DOCKER-STAGING.md)

**Deutsch** · [English](README.en.md) · [Installation](INSTALL.md) · [GitHub Wiki](https://github.com/MichaelGahnDESIGN/MGD-Plattform-Builder/wiki) · [CLI-Dokumentation](https://github.com/MichaelGahnDESIGN/MGD-Plattform-Builder/wiki/18-CLI-Validator-und-Automatisierung) · [Roadmap](ROADMAP.md) · [Mitmachen](CONTRIBUTING.md)

</div>

---

## Neu in 0.9.0: Herkunft, Offline-Abgleich und klare Prüfnachweise

Der Ressourcenmanager bestätigt Composer-Paketursprünge, unterscheidet Anforderungen von Installationen und kann private Pakete über eine separate geprüfte OSV-Scanner-Laufzeit vollständig offline abgleichen. Action-Commits benötigen eine exakte Release-Zuordnung; fehlende Quellen und veraltete Datenbanken bleiben sichtbar. [Offline-Einrichtung und Sicherheitsgrenzen](WIKI/06-OPERATIONS/RESOURCE-MANAGER.md).

## System- und Abhängigkeitsmanager

Der Builder erfasst jetzt die technische Basis Deiner Projekte: Paketabhängigkeiten, CMS/Plugins/Themes, Laufzeiten, Container, Build-Werkzeuge sowie ausdrücklich hinterlegte Betriebssystem-, Datenbank-, Webserver- und API-Versionen. Aktuelle OSV-/GitHub-Meldungen und Supportdaten kommen in einen lokalen Bericht mit Suche, Filtern und sichtbaren Prüflücken.

```bash
mgd-platform resources register ./mein-projekt --owner example
mgd-platform resources scan --config ~/.config/mgd/resources.json --output ./private-reports --online --github --host --track
```

Neue Projekte unter registrierten Sammelordnern werden automatisch entdeckt. `mgd-platform init` legt die Projektkonfiguration an. Die Skills `mgd-system-resources` und `mgd-plugin-builder` verbinden neue Projekte mit der vorhandenen Prüfung und berücksichtigen Plugin-Icons, Hintergrundbilder, Dokumentation, Paketprüfung und plattformgerechte Updates. WordPress.org-Pakete bleiben vom externen GitHub-Katalog getrennt.

Die Prüfung führt keine Projektskripte aus und liest keine `.env`-Dateien. Private Paketdaten werden nicht an OSV übertragen. Die Updatevorbereitung erstellt Dependabot-Konfigurations-PRs und kann GitHub-Sicherheits-PRs einschalten; sie installiert keine Serverpakete und richtet keine automatischen Merges ein. Eine geplante Ausführung meldet über den Änderungsstatus nur relevante Änderungen. Fehlende Quellen bleiben als unbekannt sichtbar.

[Bedienung, unterstützte Formate und Sicherheitsgrenzen](WIKI/06-OPERATIONS/RESOURCE-MANAGER.md) · [Wiki](https://github.com/MichaelGahnDESIGN/MGD-Plattform-Builder/wiki/28-System-und-Abhaengigkeitsmanager)

---

## Seit 0.7.0 Pre-Alpha: Pflicht-Begleiter – Living Documentation, Graphify und Todo

Jedes Projekt, das mit dem Builder entsteht oder betreut wird, bringt jetzt **drei Begleiter** mit. Sie werden mit dem Projekt installiert und danach bei **jeder Änderung** gepflegt – von Menschen und von KI-Agenten.

| Begleiter | Verantwortet | Ort im Projekt | Skill / Werkzeug |
|---|---|---|---|
| [**Living Documentation**](https://github.com/MichaelGahnDESIGN/MGD_Living-Documentation) | den **Stand**: bestätigte Fakten, Entscheidungen, offene Punkte, Risiken, Nachweise | `DOKUMENTATION/` | `living-documentation` |
| [**Graphify**](https://github.com/Graphify-Labs/graphify) | die **Karte**: was existiert und wovon es abhängt (maschinell, lokal, ohne LLM) | `graphify-out/` | `graphify` |
| [**Todo**](https://github.com/MichaelGahnDESIGN/MGD_Todo_SKILL) | die **Arbeit**: Aufgaben und ihr Status | `TODO/TODO.html` | `todo` |

Graphify ist in die Living Documentation eingebunden: Der Graph ist ihre **Karte**. Die Dokumentation verweist auf `graphify-out/GRAPH_REPORT.md`, Architekturaussagen nennen ihren Beleg (`graphify explain`, `graphify path`), und `graphify update .` ist fester Teil jedes Arbeitszyklus.

```bash
mgd-platform companions status ./mein-projekt        # was ist installiert, was fehlt?
mgd-platform companions install ./mein-projekt       # Trockenlauf: zeigt den Plan, ändert nichts
mgd-platform companions install ./mein-projekt --scope project --graphify user --yes
```

| Bereich | Was ist neu |
|---|---|
| **Installation** | `mgd-platform companions install` holt die Skills aus dem **neuesten Release** des jeweiligen Repos (Standard; `--pinned` für das getestete Release, z. B. in CI), prüft den Clone gegen den abgefragten Commit, installiert sie für Claude Code (`.claude/skills`) und Codex (`.agents/skills`), legt `DOKUMENTATION/README.md` und `TODO/TODO.html` an, richtet Graphify ein und baut den ersten Graphen. Vorhandene Installationen (auch unter dem Alias `mgd-todo`) werden nie überschrieben |
| **Sicherheit** | Die CLI führt nie Programme aus dem Projektordner aus (auch nicht im Trockenlauf), folgt keinen Symlinks beim Schreiben und prüft den Clone gegen den abgefragten Commit, bevor sie ihn auscheckt. Graphifys Git-Hooks sind nur mit `--hooks` aktiv. Ein unabhängiger Security-Review hat das vor dem Release geprüft |
| **Updates an einer Stelle** | Neues Todo-, Living-Documentation- oder Graphify-Release im jeweiligen Repo veröffentlichen – jedes danach angelegte Projekt nutzt es. Im Builder muss nichts angepasst werden (die Registry hält nur den Mindeststand). Vorhandene Installationen werden nie überschrieben, ein lokal aktualisierter Skill wird also weiterverwendet |
| **Rückfrage statt Automatik** | Mit `--yes` müssen `--scope project\|user` (nur dieses Projekt oder alle Projekte) und, solange Graphify fehlt, `--graphify user\|project\|skip` angegeben werden. Der Agent fragt den Nutzer, nichts wird still installiert |
| **Arbeitszyklus** | `AGENTS.md`/`CLAUDE.md` der Templates schreiben ihn vor: zuerst den Graphen fragen, nach jedem Teilziel Todo, Living Documentation und `graphify update .` nachziehen |
| **Durchsetzung** | `doctor` zeigt die Begleiter, `validate` lehnt `enabled: false` ab, `release-check` ist **blockiert**, solange einer fehlt |
| **Sauberer Graph** | Installierte Agenten-Skills und `TODO/` landen per `.graphifyignore` nicht im Graphen; `graphify-out/cache/` bleibt aus Git |
| **Schnellweg** | `mgd-platform init --target ./mein-projekt --companions --scope project --graphify user` richtet Projekt und Begleiter in einem Lauf ein (auch hier ist `--scope` Pflicht) |

Mehr: [Begleiter: Living Documentation, Graphify und Todo](https://github.com/MichaelGahnDESIGN/MGD-Plattform-Builder/wiki/27-Begleiter-Living-Documentation-Graphify-Todo)

---

## Optionale Design- und Engineering-Skills

Bei einer beauftragten Einrichtung werden [Hallmark](https://github.com/nutlope/hallmark), [ECC Core](https://github.com/affaan-m/ECC) und [Superpowers](https://github.com/obra/superpowers) nach tatsächlichem Agenten, Scope und vorhandenem Installationsmanager eingerichtet. Hallmark ist nur für neue, ausdrücklich beauftragte Oberflächen gedacht; bestehende Themes und Markenrichtlinien bleiben maßgeblich. ECC und Superpowers ergänzen den Entwicklungsablauf. Updates verwenden denselben Manager und erhalten Nutzeranpassungen und Projekt-Pins. Die notwendigen Vertrauensentscheidungen bleiben beim jeweiligen Agenten.

---

## Seit 0.6.0: MGD-Plattform-Builder, Lizenz-Label, Benutzer, Medien und Module

Das Projekt heißt jetzt **MGD-Plattform-Builder**. Neu:

| Bereich | Was ist neu |
|---|---|
| **Lizenz** | Dual-Lizenz: CLI, Schemas und Doku bleiben MIT; Starter-Templates, Referenzplattform und Label stehen unter der [MGD-Lizenz](MGD-Lizenz.md). Details: [LICENSING.md](LICENSING.md) |
| **„powered by“-Label** | Pflicht-Label „powered by: Michael Gahn DESIGN“ mit Logo und Link (neuer Tab) im Footer, auf Landingpages, beim Login, im Backoffice und in den Einstellungen, dazu die Seite **Einstellungen › Lizenz** |
| **Whitelabel** | Label entfällt nur mit Whitelabel-Lizenz (500 €, einmalig pro Projekt/Domain), nachgewiesen durch einen signierten Schlüssel |
| **Benutzerverwaltung** | Benutzer anlegen, Rollen, sperren, löschen, Mein Konto, optionaler Passwort-Reset per E-Mail |
| **Medienbibliothek** | sichere Uploads (Bilder, PDF) mit MIME-Prüfung und Neukodierung ohne Metadaten |
| **GrapesJS** | speichert HTML, CSS und Projektdaten, inkl. Revisionen und Export/Import |
| **Updater** | Release-Kanäle (stable, beta, alpha, lts) im Manifest |
| **Module** | eigene und kostenpflichtige Module unter `modules/<id>/`, aktivierbar im Backoffice; mitgeliefert: **Backup** (verschlüsselt, cron-getrieben, lokal und FTPS) |

Mehr zum Backup-Modul: [WIKI 30 · Backup-Modul](https://github.com/MichaelGahnDESIGN/MGD-Plattform-Builder/wiki/30-Backup-Modul)

Mehr: [Lizenz, Label, Whitelabel und Module](https://github.com/MichaelGahnDESIGN/MGD-Plattform-Builder/wiki/25-Lizenz-Label-Whitelabel-und-Module)

---

## Seit 0.5.1: AI-generiertes CMS mit Pflichtfunktionen

Mit 0.5.1 wird die Foundation zu einem **AI-Agenten-gesteuerten CMS**. Claude Code, ChatGPT Codex und andere Agenten erstellen damit Websites für Spiele, Projekte und Plattformen – aus einem **Briefing**, einem **Starter-Template** und **Pflichtfunktionen**, die in jedem Projekt immer vorhanden sind.

| Pflichtfunktion | Kurz erklärt |
|---|---|
| **Versionierung** | `version.json` als einzige Quelle, Schema `MAJOR.MINOR.PATCH` + Status (Pre-Alpha … Stable). Start: `0.0.1 Pre-Alpha`. Anzeige unter Login und in den (Spiel-)Einstellungen, weitere Orte im Backoffice unter „Versionsnummern“ konfigurierbar |
| **Release Notes** | Timeline unter Einstellungen; Frontend sieht nur Frontend-Notes, Editor/Admin/Mod sehen alles |
| **Credits** | zuerst Personen und Rollen, dann alle KI-Systeme, Tools, Plugins, Bibliotheken, Schriften und Icons mit Logo, Anbieter, Links und Lizenz-Tags – alles lokal eingebettet |
| **Rechtstexte / CMS-Seiten** | Kontakt, Impressum, AGB, Datenschutz, Cookies, Cookie-Box, Zahlung, Versand, Widerruf, Widerrufs-Button, Jugendschutz, Barrierefreiheit, AI-Philosophie – bearbeiten, löschen, neu anlegen, Revisionen, Export/Import |
| **Einstellungen** | immer durchsuchbar und filterbar; Design-Farben, Light/Dark-Umschalter, Dateispeicherorte, optionale Code-Editoren |
| **Templates** | `templates/php-mysql-starter`: PHP + FTP + 1 MySQL-DB (Logins), optional 2. DB für personenbezogene Daten, immer Light **und** Dark |

```bash
mgd-platform template create php-mysql-starter --target ./mein-projekt
mgd-platform init --target ./mein-projekt
mgd-platform briefing ./mein-projekt --write     # Pflichtfragen: Editor lokal/CDN, Versionsanzeige, Updater, Ladebildschirm, SEO, ...
mgd-platform recommend ./mein-projekt            # passende MGD Skills, Tools, Plugins und MGD-DevOS
mgd-platform version ./mein-projekt --bump patch --note "Erster Deploy" --audience frontend
```

Mehr: [AI-CMS-Pflichtfunktionen](https://github.com/MichaelGahnDESIGN/MGD-Plattform-Builder/wiki/23-AI-CMS-Pflichtfunktionen) · [Briefing, Templates und Empfehlungen](https://github.com/MichaelGahnDESIGN/MGD-Plattform-Builder/wiki/24-Briefing-Templates-und-Empfehlungen) · [Technische Doku](WIKI/18-CMS/MANDATORY-FEATURES.md)

---

## Seit 0.5: Translation Review, Agenten-Historie und idempotente Jobs

Version 0.5 ergänzt echte Team- und Betriebsworkflows. Übersetzungen durchlaufen jetzt Draft, Review, Published beziehungsweise Rejected. JSON Exporte lassen sich wieder importieren, landen dabei absichtlich erneut im Draft. Service Principals besitzen eigene Detailseiten und eine Lebenszyklus-Historie. Hintergrundjobs können mit Idempotency Keys gegen doppelte Ausführung geschützt und über eine Handler Registry modular verarbeitet werden.

```text
Translation:
draft → review → published
              ↘ rejected

Agent:
created → token_rotated → revoked

Job:
request + idempotency key
→ genau ein Job
→ Handler Registry
→ done / retry / dead
```

Mehr: [0.5 Translation Review, Agenten-Historie und idempotente Jobs](https://github.com/MichaelGahnDESIGN/MGD-Plattform-Builder/wiki/22-Translation-Review-Agenten-Historie-und-Idempotente-Jobs)

---

## Seit 0.4: Migrationen, Übersetzungen, Agentenverwaltung und Dead Letter Jobs

Version 0.4 macht die Referenzplattform deutlich betriebstauglicher. Datenbankänderungen laufen jetzt über einen checksum-geprüften Migration Runner, Übersetzungen werden zentral mit Draft- und Published-Status verwaltet, Service Principals können im Backoffice erstellt, rotiert und widerrufen werden und Jobs unterstützen Claiming, Retry und Dead Letter States.

```bash
cd reference/php-mariadb
docker compose up -d db
composer install
cp config.example.php config.php
php scripts/migrate.php
php -S 127.0.0.1:8080 -t public
```

Mehr: [0.4 Migrationen, I18n, Agenten und Jobs](https://github.com/MichaelGahnDESIGN/MGD-Plattform-Builder/wiki/21-Migrationen-I18n-Agenten-und-Jobs)

---

## Seit 0.3: startbare PHP/MariaDB Referenzplattform

Version 0.3 ergänzt die ausführbare Foundation um eine **wirklich startbare Referenzplattform**. Sie zeigt Login, Sessions, Rollen, Capabilities, serverseitige Autorisierung, Adminbereich, Audit Log, Security Events, AI-Agenten-Zugänge und Hintergrundjobs in einer kleinen PHP/MariaDB Anwendung.

```bash
cd reference/php-mariadb
docker compose up -d db
composer install
cp config.example.php config.php
php -S 127.0.0.1:8080 -t public
```

Die Referenz wird in GitHub Actions gegen eine echte MariaDB getestet.

[PHP/MariaDB Referenz im Wiki](https://github.com/MichaelGahnDESIGN/MGD-Plattform-Builder/wiki/20-PHP-MariaDB-Referenzplattform)

---

## Seit 0.2: CLI, automatische Prüfungen und ausführbare Foundation

Die Foundation besitzt jetzt mit **`mgd-platform` eine eigene CLI**. Damit können Projekte nicht mehr nur anhand der Dokumentation geplant werden. Sie lassen sich initialisieren, validieren, auditieren und vor einem Release automatisch prüfen.

```bash
mgd-platform init --preset game --target ./mein-projekt
mgd-platform validate ./mein-projekt
mgd-platform doctor ./mein-projekt
mgd-platform audit ./mein-projekt --write
mgd-platform release-check ./mein-projekt
mgd-platform module create "Notifications" --target ./mein-projekt
mgd-platform update ./mein-projekt
```

Die wichtigsten Funktionen:

| Befehl | Aufgabe |
|---|---|
| `init` | Neues Projekt aus einem Preset vorbereiten |
| `validate` | `MGD_PLATFORM.yml` gegen Schema und Foundation-Regeln prüfen |
| `doctor` | Grundstruktur, Regeln und Evidence-Verzeichnis prüfen |
| `audit` | Gap Report mit priorisierten Findings erzeugen |
| `release-check` | Release-Gates gegen echte Evidence-Dateien prüfen |
| `module create` | Modulmanifest und Dokumentationsgerüst erzeugen |
| `update` | Foundation-Version vergleichen und Migration anstoßen |
| `version` | Versionsnummer anzeigen, erhöhen, Status setzen, Dateien synchronisieren, Release Note anlegen |
| `briefing` | offene Pflichtfragen des Agenten-Briefings anzeigen oder als `BRIEFING.md` schreiben |
| `recommend` | passende MGD Skills, Tools und Plugins (inkl. MGD-DevOS) empfehlen |
| `template` | Starter-Templates auflisten, prüfen (Light + Dark) und erzeugen |

Zusätzlich enthält das Projekt jetzt eine zentrale **Capability Registry**, maschinenlesbare **Release Evidence**, automatische **GitHub Foundation Checks**, eine **PHP/MariaDB Referenzimplementierung** und ein lokales **Backoffice-Demo**.

Ausführliche Erklärung: [CLI, Validator und Automatisierung](https://github.com/MichaelGahnDESIGN/MGD-Plattform-Builder/wiki/18-CLI-Validator-und-Automatisierung)

Referenzcode und Demos: [Referenzimplementierungen und Demos](https://github.com/MichaelGahnDESIGN/MGD-Plattform-Builder/wiki/19-Referenzimplementierungen-und-Demos)

---

## Was ist dieses Projekt?

Das **MGD-Plattform-Builder** ist eine Foundation für **AI-generierte CMS-Projekte** – kein SaaS und kein starres Framework.

Es ist eine **wiederverwendbare Plattform-Grundlage** für Projekte, die mehr benötigen als nur Frontend und Datenbank: Benutzerkonten, Rollen, Admin- und Moderatorbereiche, Datenschutz, Sicherheit, Compliance, Backups, Staging, Übersetzungen, Support, Dokumentation, AI-Agenten, Module und ein kontrollierter Entwicklungsprozess.

Die Foundation ist absichtlich **projektneutral**. Sie kennt keine konkrete Anwendung, Marke, Domain, Serveradresse oder kundenspezifische Infrastruktur. Stattdessen beschreibt sie robuste Muster, Datenmodelle, Governance-Regeln und Agenten-Workflows, die auf sehr unterschiedliche Projekte angewendet werden können.

Typische Einsatzbereiche:

- Webplattformen und SaaS-Produkte
- Online-Spiele und Game-Backends
- Community- und Social-Plattformen
- Creator- und Publishing-Plattformen
- Shops und Marktplätze
- interne Portale
- Content- und Datenplattformen
- Apps mit Admin-, Support- oder Moderationsbedarf

> [!IMPORTANT]
> Dieses Repository ist eine technische und organisatorische Grundlage. Es ist **keine Rechtsberatung**, keine Sicherheitszertifizierung und kein Ersatz für eine projektspezifische Prüfung.

---

## Warum gibt es das?

Viele Projekte bauen dieselben kritischen Bereiche immer wieder neu:

- Rollen und Berechtigungen
- Admin- und Moderatoroberflächen
- Datenschutzrechte
- Audit-Logs
- Security-Events
- Backups und Restore
- Staging und Deployment
- Support und Moderation
- Übersetzungen
- Datei- und Datenverwaltung
- Feature Flags
- Dokumentation
- AI-Agenten-Regeln
- rechtliche Prüf- und Release-Gates

Das kostet Zeit und führt dazu, dass Datenschutz, Security und Betrieb oft erst spät als „zusätzliche Aufgaben“ auftauchen.

Dieses Projekt dreht die Reihenfolge um:

**Produktidee → Foundation-Profil → Module und Risiken → technische Umsetzung → dokumentierte Release-Gates.**

---

## Leitprinzipien

1. **Privacy by Design**  
   Datenminimierung, Pseudonymisierung, Verschlüsselung, Löschbarkeit und Betroffenenrechte werden von Anfang an berücksichtigt.

2. **Security by Design**  
   Least Privilege, Defense in Depth, Auditierbarkeit, sichere Defaults, Backups und Incident Response gehören zur Architektur.

3. **Modular statt vorschnell verteilt**  
   Für kleine und mittlere Projekte ist ein modularer Monolith häufig effizienter als früh eingeführte Microservices.

4. **Eine nachvollziehbare Source of Truth**  
   Code, Entscheidungen, Todos und Dokumentation werden versioniert und verlinkt.

5. **Agent-friendly**  
   Claude Code, ChatGPT Codex und andere Agenten sollen schnell verstehen, wo Regeln, Entscheidungen, Risiken und offene Aufgaben stehen.

6. **Kein versteckter Superadmin**  
   Rollen werden durch Capabilities ergänzt. Sensible Datenzugriffe bleiben Need-to-know.

7. **Backup before risk**  
   Vor Migration, Deployment oder destruktiven Änderungen muss ein Rückweg existieren.

8. **Projektneutral**  
   Keine festen Hostinganbieter, Frameworks, Domains oder projektspezifischen Annahmen im Core.

---

## Was die Foundation abdeckt

| Bereich | Enthalten |
|---|---|
| Architektur | modularer Monolith, Module, Events, Jobs, API-Grenzen |
| Daten | relationale Modelle, IDs, private Daten, Audit, Retention |
| Backoffice | Admin, Moderation, CMS, CRM, PIM, Support |
| Berechtigungen | Roles + Capabilities + Policies |
| Datenschutz | Privacy by Design, Betroffenenrechte, Löschung, DSFA-Screening |
| Sicherheit | Threat Model, MFA, Sessions, Secrets, Incident Response |
| Compliance | DE/EU-orientierte Checklisten und Rechtsbibliothek-Modell |
| Betrieb | Docker, Staging, Monitoring, Backup, Restore, Deployment |
| Internationalisierung | Translation Keys, Freigaben, Import/Export |
| Erweiterungen | Module, Themes, Skins, Entitlements |
| Agenten | AGENTS.md, CLAUDE.md, Skill-Integration, Dokumentationsworkflow |
| Governance | Feature-Check, Entscheidungen, Roadmap, Releases |
| CLI & Validation | Init, Validator, Doctor, Audit, Module Generator, Release Check |
| Evidence | maschinenlesbare Release-Nachweise mit Ablaufdatum |
| Referenzen | PHP/MariaDB Architektur und lokales Backoffice-Demo |
| AI-CMS | Versionierung, Release Notes, Credits, Rechtstexte mit Revisionen, durchsuchbare Einstellungen, Design, Light/Dark |
| Briefing & Empfehlungen | Pflichtfragen für Agenten, Empfehlungen für MGD-DevOS und MGD Skills |
| Templates | FTP-fähiger PHP/MySQL-Starter mit Light- und Dark-Variante |

---

## Was die Foundation bewusst nicht ist

- kein monolithisches Fertig-CMS von der Stange – der PHP/MySQL-Starter ist ein Ausgangspunkt, den Agenten projektspezifisch ausbauen
- kein fertiges PHP-, Node-, Java- oder .NET-Framework
- kein Ersatz für Laravel, Symfony, Django, Spring, Directus oder ähnliche Systeme
- kein automatisch rechtssicheres Komplettpaket
- kein Grund, personenbezogene Daten unnötig zu sammeln
- kein Freibrief für ungeprüfte AI-Agenten-Aktionen
- kein Plugin-Marktplatz für beliebigen ausführbaren Fremdcode
- kein Zwang zu GitHub, Gitea, Docker oder einer bestimmten Datenbank

Die Foundation beschreibt **Schnittstellen, Prinzipien, Prüfpunkte und Templates**. Die konkrete Implementierung darf zum Projekt passen.

---

## Schnellstart

### 1. Repository klonen und CLI vorbereiten

```bash
git clone https://github.com/MichaelGahnDESIGN/MGD-Plattform-Builder.git
cd MGD-Plattform-Builder
npm install
npm link
```

Danach steht lokal der Befehl `mgd-platform` zur Verfügung.

### 2. Projekt mit der CLI initialisieren

```bash
mgd-platform init --preset general --target ../mein-projekt
cd ../mein-projekt
```

Alternativ kann das Projektprofil weiterhin manuell kopiert werden:

```bash
cp templates/MGD_PLATFORM.example.yml MGD_PLATFORM.yml
```

Beispiel:

```yaml
project:
  name: "Example Platform"
  type: "community"
  foundation_version: "0.7.0"

market:
  countries: ["DE"]

languages:
  default: "de"
  enabled: ["de"]
  prepared: ["en"]

features:
  accounts: true
  moderation: true
  support: true
  billing: false
  translations: true

infrastructure:
  docker: true
  staging: "local"
  git_source: "github"
```

### 3. Pflicht-Begleiter installieren

Living Documentation, Graphify und Todo gehören zu jedem Projekt. Vorher den Nutzer fragen: Skills nur für dieses Projekt (`--scope project`) oder für alle Projekte (`--scope user`)? Graphify für den Benutzer (`--graphify user`, über `uv` oder `pipx`) oder in einer projektlokalen Python-Umgebung (`--graphify project`)?

```bash
mgd-platform companions install . --scope project --graphify user --yes
mgd-platform companions status
```

Ohne `--yes` zeigt der Befehl nur den Plan. Details: [INSTALL.md](INSTALL.md#mandatory-companions-living-documentation-graphify-todo).

### 4. Agentenregeln übernehmen

`mgd-platform init` hat `AGENTS.md` und `CLAUDE.md` bereits angelegt. Manuell:

```bash
cp templates/AGENTS.md ./AGENTS.md
cp templates/CLAUDE.md ./CLAUDE.md
```

Darin steht der verbindliche Arbeitszyklus für die drei Begleiter.

### 5. Foundation automatisch prüfen

```bash
mgd-platform validate
mgd-platform doctor
mgd-platform audit --write
```

Vor einem Release:

```bash
mgd-platform release-check
```

### 6. Optionales Agenten-Audit

Mit installiertem Platform-Skill:

```text
/platform audit
```

Oder ohne Skill-System:

```text
Lies AGENTS.md, MGD_PLATFORM.yml und die Foundation-Dokumentation.
Erstelle einen Gap-Report für Architektur, Daten, Datenschutz, Sicherheit,
Betrieb, Dokumentation und Release-Gates. Ändere noch nichts.
```

---

## Zugänge sicher einrichten

Der allgemeine Skill `zugang` übernimmt eine lokale Zugangs-`.md` in eine geschützte dotenv-Datei,
prüft Git-/Upload-Ausschlüsse und Schreib-/Löschschutz und testet die Anmeldung ohne fachliche
Änderungen am Zielsystem. Für neue und vorhandene Projekte, unabhängig vom Hostinganbieter.

```sh
python3 scripts/install-zugang.py --agent both
```

- Claude Code: `/zugang private/zugaenge.md`
- ChatGPT Codex: `$zugang private/zugaenge.md`
- [Installation und Ablauf](WIKI/Zugaenge-einrichten.md) · [Skill](platform/skills/zugang/SKILL.md)
- Die separate [Zugang-UI](tools/zugang-ui/README.md) bleibt für den bisherigen SSH-Key-Workflow verfügbar.

## Code-Kommentare in Michaels Stil

Der optionale Skill `/code-kommentare` schreibt kurze, praktische deutsche Kommentare
wie „Glass-Effekt Header“ oder „Warenkorb Button“. Nötige Sicherheits- und
Funktionshinweise bleiben erhalten. Kleine Tippfehler sind nur in freien Kommentaren
zulässig; Code, Pfade, UI-Texte und Dokumentation bleiben korrekt.

```sh
python3 scripts/install-code-kommentare.py --agent codex
```

Claude Code: `/code-kommentare [Datei oder Bereich]`; Codex:
`$code-kommentare [Datei oder Bereich]`. Für Claude `--agent claude`, für beide
`--agent both`; bestehende Installationen werden nicht überschrieben.
[Installation, Beispiele und Divi-Ablageorte](WIKI/Code-Kommentare.md) ·
[Skill](platform/skills/code-kommentare/SKILL.md)

## Stripe im Backoffice

Bei Projekten mit Stripe nutzt `/platform` den Baustein
[Stripe-Einstellungen](platform/skills/stripe-settings/SKILL.md).
Unter **Einstellungen → Zahlungen → Stripe** sehen Administratoren pro Umgebung,
welche Felder gespeichert sind, wann die Kontoprüfung stattfand und ob der Webhook
bestätigt ist. Beim Bearbeiten des Live-Zugangs bleibt die Sandbox aktiv, sofern das
Projekt im Testbetrieb läuft. Der Skill liefert Vorgaben und ein getestetes Beispiel
für die Anzeige. Er verändert keine bestehenden Zahlungskonten.

## Notification Center: Glocke und Posteingang

Der optionale Skill `notification-center` hilft beim Bau einer Glocke oder eines
Posteingangs in Website, Shop oder Plattform. Öffentliche Meldungen und persönliche
Nachrichten sind strikt getrennt; persönliche Meldungen und ihr Lesestatus bleiben
auf dem Server. Der Skill enthält Hinweise für WordPress/WooCommerce, JTL-Shop,
Shopware und Shopify sowie eine Prüfliste vor dem Release.

Installation: den Ordner `platform/skills/notification-center/` aus dem Release-ZIP oder
einem Klon dieses Repositories nach `~/.claude/skills/` (Claude Code) oder `~/.agents/skills/`
(Codex) kopieren. Das npm-Paket der CLI enthält die Skills nicht. Aufruf: `/notification-center`
in Claude Code, `$notification-center` in Codex. Der Briefing-Agent empfiehlt den Skill bei
passenden Stichwörtern (`mgd-platform recommend`).
[Skill](platform/skills/notification-center/SKILL.md)

## Datenschutz-Center und Rechtsseiten

Der optionale Skill `datenschutz` baut in einem bestehenden Projekt einen Datenschutzbereich
im Admin (Anfragen nach DSGVO mit Fristen, Export und Löschung mit Protokoll, Register nach
Art. 30, 33/34 und 28), ein fein abgestuftes, durchsuchbares Rechtesystem, ein
Datenschutz-Menü für Nutzer und Entwürfe der Rechtsseiten, darunter Widerrufsfunktion
(§ 356a BGB) und Kündigungsbutton (§ 312k BGB). Er funktioniert für alle Projektarten:
Spiele (Flutter/Flame, Godot, Web, App Store/Google Play), Plattformen und Web-Apps,
WordPress/Divi sowie statische Websites und Shops, mit einer schlanken Variante für
lokale Offline-Spiele. Er baut nur die Seiten und Funktionen, die das Projekt braucht.

Beispiele:

- Im Arcanex-Projekt `/datenschutz` aufrufen – der Skill ordnet das Projekt zuerst ein
  (Spiel, Store-Vertrieb, Konten ja/nein, In-App-Käufe, Chat) und erstellt die Checkliste
  „nötig / nicht nötig mit Begründung“; ein kostenloses Offline-Spiel ohne Konten bekommt
  z. B. keine AGB und keine Widerrufsbelehrung.
- In einer Plattform mit Konten, Abo und Nutzerinhalten `/platform datenschutz` aufrufen –
  dann entstehen Admin-Datenschutzbereich, Rechteübersicht mit Migrationstest, Nutzer-Menü
  „Datenschutz“ und alle nötigen Rechtsseiten als Entwürfe mit `[fehlt: …]`.

**Keine Rechtsberatung – Entwürfe vor Veröffentlichung juristisch prüfen lassen.**

Installation: den Ordner `platform/skills/datenschutz/` aus dem Release-ZIP oder einem Klon
dieses Repositories nach `~/.claude/skills/` (Claude Code) oder `~/.agents/skills/` (Codex)
kopieren. Das npm-Paket der CLI enthält die Skills nicht. Aufruf: `/datenschutz` in
Claude Code, `$datenschutz` in Codex oder `/platform datenschutz`.
[Skill](platform/skills/datenschutz/SKILL.md)

## Projektprofil: `MGD_PLATFORM.yml`

Die Datei beschreibt die Eigenschaften eines konkreten Projekts, ohne die Foundation selbst projektspezifisch zu machen.

Sie kann enthalten:

- Projekttyp
- Zielmärkte
- Sprachen
- Tech-Stack
- aktivierte Module
- Datenschutzanforderungen
- Compliance-Bereiche
- Staging- und Backupmodell
- Repository-Strategie
- AI-Agenten-Nutzung
- Release-Gates

Schema: [`schema/mgd-platform.schema.json`](schema/mgd-platform.schema.json)

---

## Architekturmodell

Die Foundation empfiehlt als Ausgangspunkt einen **modularen Monolithen**:

```text
Application
├── Core
│   ├── Auth
│   ├── Permissions
│   ├── Security
│   ├── Audit
│   ├── Database
│   ├── Events
│   ├── Jobs
│   └── I18n
│
├── Modules
│   ├── Accounts
│   ├── Content
│   ├── Moderation
│   ├── Support
│   ├── Billing
│   ├── Privacy
│   ├── CMS
│   └── ...
│
├── Backoffice
└── Public/API
```

Nicht jedes Projekt braucht alle Module. Die Foundation trennt deshalb **Core**, **optionale Module** und **Domain Packs**.

Mehr:

- [Architekturprinzipien](WIKI/02-ARCHITECTURE/PRINCIPLES.md)
- [Modularer Monolith](WIKI/02-ARCHITECTURE/MODULAR-MONOLITH.md)
- [Datenarchitektur](WIKI/02-ARCHITECTURE/DATA-ARCHITECTURE.md)
- [Module und Plugins](WIKI/02-ARCHITECTURE/MODULES-PLUGINS.md)

---

## Backoffice: CMS + CRM + PIM

Die Foundation sieht einen gemeinsamen internen Backoffice-Kern vor:

```text
Dashboard
├── Inhalte / Daten
├── Benutzer / Organisationen
├── Moderation
├── Support
├── Billing
├── CMS
├── Übersetzungen
├── Datenschutz
├── Sicherheit
├── Module
└── Einstellungen
```

Admin, Moderator, Support, Datenschutz/Compliance, Übersetzung und Operations müssen dafür nicht als getrennte Anwendungen gebaut werden. Eine gemeinsame Shell kann je Rolle beziehungsweise Capability unterschiedliche Navigation, Dashboards, Filter, Tabellen und Aktionen zeigen.

### Rollenbasierte Backoffice-Ansichten

Die Foundation unterstützt ausdrücklich unterschiedliche interne Ansichten pro Rolle:

- Administration
- Moderation
- Support
- Datenschutz / Compliance
- Übersetzung / Redaktion
- Operations / Security
- AI Operations / AI-Moderationsaufsicht

Die Ansicht ist nur UX. Berechtigungen werden immer serverseitig über Capabilities und Policies geprüft. Auch die zurückgegebenen Datenfelder sollen je Rolle minimiert werden.

Mehr:
- [Backoffice-Konzept](WIKI/02-ARCHITECTURE/BACKOFFICE.md)
- [Rollenbasierte Backoffice-Ansichten](WIKI/02-ARCHITECTURE/ROLE-BASED-BACKOFFICE-VIEWS.md)

---

## Module, Plugins, Themes und Skins

Erweiterbarkeit ist vorgesehen, aber mit einer wichtigen Sicherheitsgrenze:

> [!WARNING]
> Die Foundation empfiehlt **keinen ungeprüften Upload beliebiger ausführbarer Plugins** in produktive Systeme.

Bevorzugt werden:

- geprüfte Module
- Manifeste
- Abhängigkeiten
- Capabilities
- Events
- definierte UI Extension Points
- Feature Flags
- Entitlements
- Themes und Skins ohne versteckte Businesslogik

Mehr: [Module und Plugins](WIKI/02-ARCHITECTURE/MODULES-PLUGINS.md)

---

## Datenschutz

Datenschutz wird nicht als Footer-Text behandelt, sondern als Produkt- und Architekturthema.

Vorgesehen sind:

- Dateninventar
- Verzeichnis von Verarbeitungstätigkeiten
- Rechtsgrundlagen-Matrix
- Betroffenenrechte
- Auskunft und Export
- Berichtigung und Löschung
- Einschränkung und Widerspruch
- Einwilligungsverwaltung
- Aufbewahrungs- und Löschregeln
- DSFA-Screening
- Auftragsverarbeiter-Register
- Privacy by Default

Mehr:

- [Privacy by Design](WIKI/04-PRIVACY/PRIVACY-BY-DESIGN.md)
- [Betroffenenrechte](WIKI/04-PRIVACY/DATA-SUBJECT-RIGHTS.md)

---

## Sicherheit

Die Security-Basis umfasst:

- Threat Modeling
- Least Privilege
- serverseitige Autorisierung
- sichere Sessions
- MFA für privilegierte Rollen
- Secret Management
- Audit-Logs
- Security Events
- Upload-Sicherheit
- Rate Limits
- Backup/Restore
- Incident Response
- Security Reviews
- sichere Fehlerzustände

Mehr:

- [Security Model](WIKI/03-SECURITY/SECURITY-MODEL.md)
- [Threat Model](WIKI/03-SECURITY/THREAT-MODEL.md)
- [Incident Response](WIKI/03-SECURITY/INCIDENT-RESPONSE.md)

---

## Compliance und Rechtsbibliothek

Die Foundation enthält ein Modell, um rechtliche Anforderungen **nachvollziehbar zu recherchieren und zu dokumentieren**.

Ein Eintrag kann enthalten:

- Primärquelle
- Rechtsraum
- Kategorie
- Anwendbarkeit
- Prüfdatum
- Relevanz
- abgeleitete Maßnahmen
- offene Rechtsfragen
- Review-Termin

> [!CAUTION]
> Ein Compliance-Pack ist keine Rechtsberatung und macht ein Produkt nicht automatisch rechtskonform.

Mehr:

- [DE/EU Compliance](WIKI/05-COMPLIANCE/DE-EU.md)
- [Rechtsbibliothek](WIKI/05-COMPLIANCE/LEGAL-LIBRARY.md)
- [Compliance-Datenmodell](compliance/README.md)

---

## Docker, Staging und Backups

Docker ist optional, aber für reproduzierbare Dev-/Staging-Umgebungen empfohlen.

```text
Local / Dev
    ↓
Staging
    ↓
Production
```

Produktivdaten sollen nicht ungeprüft in Staging kopiert werden. Backups werden getrennt von Git-Repositories behandelt. Git ist kein Datenbank-Backup.

Mehr:

- [Docker & Staging](WIKI/06-OPERATIONS/DOCKER-STAGING.md)
- [Backup & Restore](WIKI/06-OPERATIONS/BACKUP-RESTORE.md)
- [Monitoring](WIKI/06-OPERATIONS/MONITORING.md)

---

## AI-Agenten

Das Projekt ist ausdrücklich für Coding-Agenten ausgelegt.

Unterstützte Arbeitsweisen:

- Claude Code
- ChatGPT Codex
- andere Agenten, die Markdown-Regeln, Skills oder Repository-Instructions verstehen

Enthalten:

- `AGENTS.md`
- `CLAUDE.md`
- Templates
- optionaler Platform-Skill
- Source-of-Truth-Regeln
- Dokumentationspflicht
- Backup- und Deployment-Gates
- Feature-Governance

Mehr: [Agent Workflow](WIKI/07-AGENTS/AGENT-WORKFLOW.md)

---

## Codex Workstation Installer

Die Foundation enthält einen allgemeinen, profilbasierten Installer-Prompt für neue ChatGPT-Codex-Entwicklungsrechner:

[Codex Workstation Installer](tools/CODEX-WORKSTATION-INSTALLER.md)

Er ist nicht an Michael oder ein bestimmtes Projekt gebunden. Nutzer können kombinierbare Presets für UI/UX, WordPress, E-Commerce, PHP-Backend, Flutter, Godot, Game Development und weitere Bereiche verwenden.

Mitgeliefert werden:

- [generisches Profil-Beispiel](templates/workstation/workstation.example.yml)
- [optionales MGD Workstation Preset](templates/workstation/mgd-workstation.yml)

Das MGD Preset berücksichtigt ausdrücklich ui-ux-pro-max, Graphify, frontend-design sowie Flutter/Dart- und Godot-Toolchains und inventarisiert zusätzlich alle passenden MGD Skills dynamisch über GitHub.

---

## Zusammenspiel mit den MGD Skills

Die Foundation dupliziert vorhandene Skills nicht, sondern orchestriert sie. Drei davon sind Pflicht (siehe oben); die übrigen sind optionale Empfehlungen.

| Projekt | Rolle |
|---|---|
| [MGD DEV Skill](https://github.com/MichaelGahnDESIGN/MGD_DEV_SKILL) | Projektstatus, Tests, Release, Sync und Deployment Readiness |
| [MGD Todo Skill](https://github.com/MichaelGahnDESIGN/MGD_Todo_SKILL) | **Pflicht-Begleiter:** operative Aufgaben und Dokumentationsindex |
| [MGD Backup Skill](https://github.com/MichaelGahnDESIGN/MGD_Backup_SKILL) | Backup- und Restore-Workflows |
| [MGD Autopilot Skill](https://github.com/MichaelGahnDESIGN/MGD_Autopilot_SKILL) | kontrollierte autonome Arbeitsläufe |
| [MGD ProjectClean Skill](https://github.com/MichaelGahnDESIGN/MGD_ProjectClean_SKILL) | Abschluss und Cleanup |
| [MGD AI Thread](https://github.com/MichaelGahnDESIGN/MGD_AI-Thread) | Übergaben zwischen Kontextfenstern |
| [MGD AI PlayTest Skill](https://github.com/MichaelGahnDESIGN/MGD_AI-PlayTest_SKILL) | rollenbasierte Play-/Produkttests |
| [MGD Docker Projektbuilder](https://github.com/MichaelGahnDESIGN/MGD_Docker_Projektbuilder) | erzeugt technische Startgerüste; diese Foundation definiert Architektur, Betrieb und Governance |
| [MGD-DevOS](https://github.com/MichaelGahnDESIGN/MGD-DevOS) | Desktop-Projektzentrale mit Dashboards; wird im Briefing empfohlen, wenn mehrere Projekte oder Agenten betreut werden |
| [MGD Living Documentation](https://github.com/MichaelGahnDESIGN/MGD_Living-Documentation) | **Pflicht-Begleiter:** belegbare, versionierte Projektdokumentation |
| [Graphify](https://github.com/Graphify-Labs/graphify) | **Pflicht-Begleiter:** Wissensgraph des Projekts, die maschinell erzeugte Karte der Living Documentation |
| [MGD Software Updater Skill](https://github.com/MichaelGahnDESIGN/MGD_Software-Updater_SKILL) | Updater planen und umsetzen, wenn im Briefing gewünscht |
| [Fragenkatalog Skill](https://github.com/MichaelGahnDESIGN/Fragenkatalog-Skill) | vertieft das Briefing für Konzept- und Designfragen |

Die vollständige, maschinenlesbare Liste mit Empfehlungsregeln steht in [`registry/recommendations.yml`](registry/recommendations.yml) (`mgd-platform recommend`).

Weitere öffentliche Projekte:
[Michael Gahn DESIGN – eigene Projekte](https://michael-gahn.de/eigene-projekte/)

---

## Domain Packs

Domain Packs ergänzen die Foundation um typische Module, Datenobjekte, Risiken und Prüfpunkte.

Enthaltene Startpacks:

- Game
- Community
- Creator / Publishing
- E-Commerce
- General Platform

Siehe [Domain Packs](WIKI/10-DOMAIN-PACKS/README.md).

---

## Repository-Struktur

```text
MGD-Plattform-Builder/
├── README.md
├── README.en.md
├── LICENSE
├── AGENTS.md
├── CLAUDE.md
├── CONTRIBUTING.md
├── SECURITY.md
├── GOVERNANCE.md
├── ROADMAP.md
├── CHANGELOG.md
├── IMPRESSUM.md
│
├── bin/
│   └── mgd-platform.js
├── src/
│   ├── commands/
│   └── lib/
├── version.json              # Versionsnummer + Status (Single Source of Truth)
├── release-notes.json
├── registry/
│   ├── capabilities.yml
│   ├── briefing.yml           # Pflichtfragen des Agenten-Briefings
│   ├── companions.yml         # Pflicht-Begleiter: Living Documentation, Graphify, Todo (Mindeststand und --pinned-Pin)
│   └── recommendations.yml    # MGD Skills, Tools, Plugins, MGD-DevOS
├── reference/
│   ├── php-mariadb/
│   └── backoffice-demo/
├── platform/
│   ├── SKILL.md
│   └── BRIEFING.md
│
├── schema/
│   ├── mgd-platform.schema.json
│   ├── module-manifest.schema.json
│   ├── evidence.schema.json
│   ├── capability-registry.schema.json
│   ├── version.schema.json
│   ├── release-notes.schema.json
│   ├── template-manifest.schema.json
│   └── companion-registry.schema.json
│
├── templates/
│   ├── MGD_PLATFORM.example.yml
│   ├── AGENTS.md
│   ├── CLAUDE.md
│   ├── version.example.json
│   ├── release-notes.example.json
│   ├── living-docs/           # Dokumentations-Gerüst für DOKUMENTATION/README.md
│   └── php-mysql-starter/     # FTP-fähiges CMS, Light + Dark
│
├── compliance/
│   ├── README.md
│   ├── schema/
│   └── templates/
│
└── WIKI/
    └── ...
```

---

## Reifegrad

Aktueller Stand: **0.7.0 Pre-Alpha** (siehe [`version.json`](version.json) und [`release-notes.json`](release-notes.json))

Vor 1.0 können sich Schemas und Empfehlungen noch ändern. Beiträge aus realen Projekten sind ausdrücklich erwünscht.

Siehe [Roadmap](ROADMAP.md).

---

## Mitmachen

Beiträge sind willkommen, besonders:

- zusätzliche Tech-Stack-Adapter
- Security-Checks
- Compliance-Quellenmodelle
- neue Domain Packs
- bessere Templates
- Docker-/Staging-Beispiele
- Tests und Validatoren
- Agenten-Kompatibilität
- Übersetzungen
- Dokumentationsverbesserungen

Bitte [CONTRIBUTING.md](CONTRIBUTING.md) und [GOVERNANCE.md](GOVERNANCE.md) lesen.

---

## Security

Sicherheitslücken bitte **nicht mit Exploitdetails als öffentliches Issue** melden.

Siehe [SECURITY.md](SECURITY.md).

---

## 🔄 Skills und ECC aktuell halten

`/skill-update` aus [MGD Todo](https://github.com/MichaelGahnDESIGN/MGD_Todo_SKILL) prüft globale Skill-Ordner und ausdrücklich ausgewählte Projekte. Er erkennt identische oder abweichende Kopien und schützt lokale Anpassungen sowie festgelegte Projektversionen. Unveränderte registrierte Kopien lassen sich mit Sicherung aktualisieren. Git-Checkouts und native Plugins wie ECC bleiben bei ihrem eigenen Updateverfahren.

ECC Core ergänzt Planung, Tests, Fehlersuche und Security-Review. Vor Einrichtung und Updates Agent, Scope und vorhandenen Manager prüfen; keine native Plugin-Installation mit einer vollständigen manuellen Kopie überlagern. Laufende Sitzungen können alte Anweisungen behalten. Ein normaler Webchat ohne lokalen Zugriff kann Deinen Rechner nicht durchsuchen.

[Anleitung, Konfiguration, Dublettenprüfung und ECC-Updates](https://github.com/MichaelGahnDESIGN/MGD_Todo_SKILL/blob/main/docs/skill-update.md)

<!-- MGD-USAGE-SUPPORT:START -->
> [!CAUTION]
> **Nutzung auf eigene Gefahr**
>
> Die Nutzung dieses Projekts erfolgt auf eigene Verantwortung. Prüfe Funktionen, Anleitungen und Ergebnisse für deinen konkreten Einsatzzweck und sichere betroffene Daten vor Änderungen. Tests und Beispiele können nicht alle Systemumgebungen und Anwendungsfälle abdecken.

> [!TIP]
> **Support durch Michael Gahn DESIGN**
>
> Unterstützung bei Einrichtung, individuellen Anpassungen und Fehleranalyse erhältst du bei [Michael Gahn DESIGN](https://michael-gahn.de/kontakt/) oder per E-Mail an [Anfrage@Michael-Gahn.de](mailto:Anfrage@Michael-Gahn.de). Der Support kann kostenpflichtig sein; Umfang und Kosten werden vorab abgestimmt.
<!-- MGD-USAGE-SUPPORT:END -->

## Lizenz

Dual lizenziert, siehe [LICENSING.md](LICENSING.md):

- **MIT** ([LICENSE](LICENSE)): CLI, Validator, Schemas, Registries, Skripte, Dokumentation
- **MGD-Lizenz** ([MGD-Lizenz.md](MGD-Lizenz.md)): Starter-Templates, Referenzplattform, „powered by“-Label und daraus erstellte Projekte. Pflicht-Label „powered by: Michael Gahn DESIGN“; Entfernen nur mit Whitelabel-Lizenz (500 €, einmalig pro Projekt/Domain)

Versionen bis 0.5.1 bleiben MIT.

---

## Impressum / Legal notice

Dieses Repository enthält keine privaten Zugangsdaten, Serverpfade oder kundenspezifischen Informationen.

Öffentliche Anbieterinformationen des Maintainers: [IMPRESSUM.md](IMPRESSUM.md)

---

## Verwandte Projekte

- [MGD DEV Skill](https://github.com/MichaelGahnDESIGN/MGD_DEV_SKILL)
- [MGD Todo Skill](https://github.com/MichaelGahnDESIGN/MGD_Todo_SKILL)
- [MGD Backup Skill](https://github.com/MichaelGahnDESIGN/MGD_Backup_SKILL)
- [MGD Autopilot Skill](https://github.com/MichaelGahnDESIGN/MGD_Autopilot_SKILL)
- [MGD Docker Projektbuilder](https://github.com/MichaelGahnDESIGN/MGD_Docker_Projektbuilder)
- [Alle öffentlichen Repositories](https://github.com/MichaelGahnDESIGN)

---

<div align="center">

**Build platforms that remain understandable when they grow.**

</div>
