# Changelog

All notable changes to this project will be documented in this file.

The format follows the spirit of Keep a Changelog and semantic versioning.

## [Unreleased]

## [0.16.1] - 2026-12-24

- Lizenz: Die Starter-Templates verweisen auf den zentralen MGD-Lizenzvertrag (theme.michael-gahn.de/lizenzvertrag). Die Whitelabel-Lizenz (500 €), die Schlüsselprüfung und die Eingabemaske im Starter sind gestrichen; Label und Lizenzseite bleiben Pflicht. Neue Checkliste `docs/LIZENZ-CHECKLISTE-NEUE-PRODUKTE.md` für neue Produkte. Bestehende MIT-Versionen (bis 0.5.1) bleiben unverändert.

## [0.16.0] - 2026-12-15

- Neuer Standardbaustein und Skill `anmeldung` (`platform/skills/anmeldung/`) für jedes Projekt mit Konten: optionaler Login per E-Mail-Einmalcode (6 Ziffern, 15 Minuten, einmalig, max. 5 Versuche, nur als HMAC gespeichert, keine Auskunft über Konten), Passwort-Login als Ausweg, zweiter Faktor per TOTP oder Passkey (WebAuthn, z. B. Apple Passwörter). Ohne Mailversand wird die Code-Option ausgeblendet. Aufruf `/anmeldung`, `$anmeldung` oder `/platform anmeldung`.
- Prüfliste `references/webauthn-pruefung.md` (Challenge, clientDataJSON, authenticatorData, Zähler, ES256/RS256), Pflicht-Tests, Stack-Hinweise. Empfehlung `mgd-anmeldung` im Briefing. Doku [WIKI 32 · Anmeldung](wiki/32-Anmeldung-Einmalcode-und-Passkeys.md). Test `test/anmeldung-skill.test.js`.

## [0.15.0] - 2026-12-12

- Neuer Skill `datenschutz` (`platform/skills/datenschutz/`) für alle Projektarten (Spiele mit Flutter/Flame, Godot, Web und App Store/Google Play; Plattformen und Web-Apps; WordPress/Divi; Shops; statische Seiten; schlanke Variante für Offline-Spiele). Ablauf: Projekt-Einordnung → Bestandsaufnahme → Checkliste „nötig / nicht nötig mit Begründung“ → Plan und Freigabe → Umsetzung. Aufruf `/datenschutz`, `$datenschutz` oder neuer Modus `/platform datenschutz`.
- Bausteine: Admin-Bereich „Datenschutz“ (Anfragen nach Art. 15–22 DSGVO mit Fristen und Verlängerung, schonende Identitätsprüfung, Export als maschinenlesbares Paket, Löschung/Einschränkung, Append-only-Protokoll, Register nach Art. 28, 30, 33/34), durchsuchbare Rechteübersicht „wer darf was“ mit Pflicht-Migrationstest, Nutzer-Menü „Datenschutz“ (Daten, Export, Anfragen, Einwilligungen, Sitzungen, Kontolöschung), Rechtsseiten-Entwürfe mit hervorgehobenem `[fehlt: …]` und Hinweis „vor Veröffentlichung juristisch prüfen“, Zusatzthemen für Spiele (USK/IARC, In-App-Käufe und Lootboxen, Store-Datenschutzangaben, Art. 8 DSGVO/COPPA, Werbe-IDs, Chat-Meldeweg, Kontolöschung in der App). Stack-Hinweise für Symfony+Flutter, WordPress/Divi, Flutter/Flame, Godot und statische Seiten.
- Rechtsstand mit Quellen und Prüfdatum 2026-12-12 (`references/quellen.md`), u. a. § 5 DDG, § 25 TDDDG, § 312k und § 356a BGB (Widerrufsfunktion seit 19.06.2026), BFSG, JuSchG, DSA, § 36 VSBG (OS-Plattform eingestellt). Keine Gesetzestexte kopiert; keine Rechtsberatung.
- Neue Vorlagen in `compliance/templates/`: `processing-activities.csv` (Art. 30), `breach-register.csv` (Art. 33/34), `privacy-requests.csv`, `privacy-response-templates.md`. Neue Rechte in `registry/capabilities.yml`: `privacy.request.read`, `privacy.export.create`, `privacy.erasure.execute`, `privacy.restriction.manage`, `privacy.audit.read`, `privacy.register.manage`, `privacy.breach.manage`, `privacy.template.manage`, `permissions.read`. Empfehlung `mgd-datenschutz` im Briefing.
- Doku: [WIKI 31 · Datenschutz-Center und Rechtsseiten](wiki/31-Datenschutz-Center-und-Rechtsseiten.md), [Privacy center](WIKI/04-PRIVACY/PRIVACY-CENTER.md), Ergänzungen in `DATA-SUBJECT-RIGHTS.md` (Fristen, Art. 19, Protokoll) und `LEGAL-CMS-PAGES.md` (Seitenplatz ≠ Pflicht, `withdrawal_button` ist seit § 356a BGB eine Funktion). Profil-IDs, Schema und Pflichtregeln unverändert.
- Test `test/datenschutz-skill.test.js`.
- ECC Core für Planung, Tests, Fehlersuche und Security-Review ausdrücklich in den Skill-Ablauf eingebunden. Agent, Scope und vorhandenen Installationsweg berücksichtigen; keine doppelte native/manuelle Vollinstallation.
- Gemeinsamen Skill-Updater für globale und projektbezogene Installationen dokumentiert. Lokale Anpassungen, Projekt-Pins und bestehende Manager erhalten; Dubletten nach Herkunft und Scope prüfen. Keine Produktversion oder Registry-Pins geändert.


## [0.14.0] - 2026-10-29

- Neues kostenloses Starter-Modul `backup` (`templates/php-mysql-starter/modules/backup/`): verschlüsselte Datenbank- und Dateisicherung nach Zeitplan oder auf Knopfdruck, Public-Key-Verfahren und Paketformat MGDB1 (libsodium `secretstream` + `crypto_box_seal`, Ed25519-signiertes Manifest), PDO-Dump ohne `mysqldump`, Cron-getriebene Läufe mit Zeitbudget, Aufbewahrung nach Anzahl und Höchstalter, Speicherplatzprüfung, Parallelschutz.
- Ziele: lokal (authentifizierter Download im Backoffice) und FTPS über `ext-curl` (TLS ≥ 1.2, Host-/Zertifikatsprüfung, SSRF-Schutz, Löschen nur über gespeicherte Referenzen). Weitere Dienste bleiben dem Marketplace vorbehalten; das Treiber-Interface `DestinationDriver` ist nachrüstbar.
- Sicherheit: nur Rolle Administration, CSRF, Passwort-Bestätigung für sensible Aktionen, Whitelist für Dateibereiche und Pfade, Fehler nur als Katalogcodes, Audit-Einträge. Privater Schlüssel nur auf dem eigenen Rechner (`tools/mgd-backup.php keygen|info|verify|decrypt`); Wiederherstellung nur per Kommandozeile (`tools/restore.php`, Trockenlauf, Transaktion, Staging-Tausch).
- Doku: [WIKI 30 · Backup-Modul](wiki/30-Backup-Modul.md) und [Backup module](WIKI/18-CMS/BACKUP-MODULE.md), Einträge in Modul-README, Starter-README und `registry/capabilities.yml` (`backup.*`). Starter: `modules/` ist im Root-`.htaccess` gesperrt; optionaler Konfigurationsblock `backup` in `config.example.php`.
- Tests: PHP-Tests ohne Datenbank (`modules/backup/tests/run.php`, in `npm test` eingebunden) und End-to-End-Test gegen MySQL/MariaDB (`tests/e2e.php`). Abweichung vom Referenzverfahren: Datei-Backups verwenden freie Bereichsnamen (Obermenge der Pfadregel); Abkühlphase für neue Schlüssel/Ziele und Sicherheitsmails sind nicht enthalten.

## [0.13.1] - 2026-10-27

- Loop-Protokoll: durchgespieltes Beispiel `platform/loop/EXAMPLE.md` (Prüfskript, Startzustand, drei Runden, Stopp-Fälle), verlinkt in `platform/LOOP.md` und im Wiki. Dazu ein Test, der Beispiel und Zustandsvorlage synchron hält.

## [0.13.0] - 2026-10-27

- Neues Loop-Protokoll (`platform/LOOP.md`, `platform/loop/`) und Modus `/platform loop`: Arbeit in kleinen, zustandslosen Runden mit Zustandsdatei, festem Prüfskript, harten Stoppregeln und einem Runner für Claude Code und ChatGPT Codex. Das spart Tokens.
- Wiki-Seite `29-Loop-System` (Deutsch) und `WIKI/07-AGENTS/LOOP-PROTOCOL.md` (Englisch). Nie für rechtliche, datenschutzrelevante, kostenrelevante oder produktive Entscheidungen.

## [0.12.0] - 2026-10-27

- Neuer allgemeiner, profilbasierter Installer-Prompt für ChatGPT-Codex-Entwicklungsrechner (`tools/CODEX-WORKSTATION-INSTALLER.md`): erst Inventur und Sicherheitsprüfung, dann nur die zum gewählten Profil passenden Skills, Tools und MCPs.
- Dazu ein neutrales Profil-Beispiel und ein optionales MGD-Preset unter `templates/workstation/`; in der README verlinkt.
- Bei der Übernahme korrigiert: Tippfehler „Graphiphy“ zu „Graphify“, alter Repository-Name `Projekt-Plattform-System` zu `MGD-Plattform-Builder`, Komponentenliste um `MGD_Living-Documentation` ergänzt.

## [0.11.0] - 2026-10-27

- Neuer optionaler Skill `notification-center`: Glocke und Posteingang mit strikt getrennten öffentlichen und persönlichen Meldungen, serverseitigen Rechten, Datensparsamkeit und Hinweisen für WordPress/WooCommerce, JTL-Shop, Shopware und Shopify.
- Mit Codex-Konfiguration (`agents/openai.yaml`) und einem Test für die Pflichtabschnitte; in README, README.en und das Skill-Ökosystem aufgenommen.

## [0.10.2] - 2026-10-27

- `companions install` und die Release-Abfrage funktionieren wieder hinter einem Proxy (zum Beispiel in einer abgesicherten Agenten-Umgebung). Die Härtung hatte alle `GIT_CONFIG*`-Variablen gelöscht; darüber reichen solche Umgebungen ihre Proxy-Einstellung (`http.proxyAuthMethod`) an `git` weiter, und die Abfrage scheiterte mit „Proxy CONNECT aborted“.
- Jetzt bleiben reine Netzwerk-Einstellungen (`http.proxy`, `http.proxyAuthMethod`, `http.sslCAInfo`, `http.sslCAPath`, `safe.directory`) erhalten; enthält eine Variable irgendeinen anderen Schlüssel, wird sie als Ganzes verworfen. Hooks, fsmonitor und Submodule bleiben abgeschaltet.

## [0.10.1] - 2026-10-25

- Speicherziel des privaten Offline-Scanners auf 384 MiB abgestimmt; das 32-Sekunden-Zeitlimit und die 16-MiB-Ausgabegrenze bleiben erhalten.
- Fester SIGKILL-Abbruch und unterscheidbare, bereinigte Gründe für Zeitlimit, Integrität, Ausgabegrenze und unvollständige Antworten.
- Private npm-Abgleiche, echte synthetische Testfunde und Negativfälle auf Linux geprüft; kein Online-Ersatz und keine Paket-/Containerupdates.

## [0.10.0] - 2026-10-25

- Öffentlicher Top-500-Referenzkatalog unabhängig von privaten Paketlisten; geprüfte Repository-Umzüge.
- Annotierte Tag-Objekt-SHAs korrekt zum Action-Commit auflösen.
- Begrenzte, getrennte Trivy-/OCI-Image-Nachweise ohne Containerstart; vollständige Befunde nach Digest gruppiert.
- Herstellerhinweise von nachgewiesenen Provider-Backports unterscheiden. Keine Paket- oder Serverupdates.
- Gezielte Negativtests, Installer mit Hersteller-Prüfsummen und dokumentierter Rückfallweg.

## [0.9.0] - 2026-10-24

### Added

- Composer-Herkunftsprüfung mit Versions-/Commit-Abgleich und privatem Metadatencache; Entwicklungsabhängigkeiten separat.
- Private Offline-Prüfung über OSV-Scanner 2.7.0 mit geprüfter Binärdatei, isolierter SBOM, vollständigem Offline-Modus und datierten Datenbanken.
- Begrenzte tägliche Datenbankpflege, explizite Prüflückengründe, Action-Commit-/Release-Zuordnung und getrennte Code-/Betriebsnachweise.
- Scannerimporte benötigen einen aktuellen Zeitstempel und Artefakt-Digest; keine pauschalen positiven Sicherheitsbefunde aus Fremdberichten.

### Added

- Optionaler Skill `/code-kommentare` für kurze deutsche Kommentare in Michaels Stil,
  mit Codex-/Claude-Installer, Schutz vor Überschreiben und Symlinks sowie Beispielen
  und Hinweisen zur getrennten Divi-CSS-/JavaScript-/Plugin-Ablage.

### Fixed

- `companions install` hält jetzt auch die datierten Sicherungsordner von `graphify update` (`graphify-out/JJJJ-MM-TT/`) per `.gitignore` aus Git. Die Dokumentation nennt alle `.gitignore`-Zeilen der Graphify-Konfiguration vollständig.

### Planned

- Node/PostgreSQL reference implementation
- stronger reusable backoffice components
- translation CSV workflows and review queues
- compliance automation
- richer agent integration

## [0.8.2 Pre-Alpha] - 2026-10-24

### Sicherheit

- Indirekte Abhängigkeit fast-uri von 3.1.8 auf den korrigierten Stand 3.1.9 aktualisiert. Der erste Ressourcenlauf hatte vier aktuelle OSV-Meldungen für diese Bibliothek erkannt; der Sicherheitspatch bleibt innerhalb derselben Versionslinie.
- Die Quellenbezeichnung „moderate“ wird als mittlere Schwere („medium“) eingeordnet, statt eine vorhandene Einstufung als unbekannt auszugeben.

## [0.8.1 Pre-Alpha] - 2026-10-24

### Behoben

- Beobachtungsdateien aus Beispiel- und Testunterordnern bestätigen keine tatsächliche Projektumgebung. Nur die ausdrücklich in der Projektwurzel hinterlegte Datei wird ausgewertet; Regressionstest ergänzt.

## [0.8.0 Pre-Alpha] - 2026-10-24

### Hinzugefügt

- System- und Abhängigkeitsmanager mit begrenzter, rein lesender Erfassung mehrerer Paketökosysteme, CMS/Erweiterungen, Container, CI sowie ausdrücklich hinterlegter System- und Dienstversionen.
- Aktuelle OSV-/GitHub-Abfragen mit vollständiger Pagination, Drittanbieter-Supportdaten, privaten JSON-/HTML-Berichten, Suche, Filtern und Hell/Dunkel. Fehlende Quellen, nicht erreichbare Ordner und ungeprüfte Bereiche bleiben sichtbar.
- Private Projektregistrierung, Änderungsvergleich für stille Folgeprüfungen und sichere Dependabot-Konfigurations-PRs mit Aktivierungsnachweis. Kein automatischer Merge, Serverupdate oder Neustart.
- Wiederverwendbare Skills `mgd-system-resources` und `mgd-plugin-builder` einschließlich Plugin-Paketprüfung, Kartenbildern, Icons und getrenntem WordPress.org-Vertrieb.
- Sicherheitstests für Parser, Netzwerk- und Dateigrenzen, private Quellen, bestehende Konfigurationen und Update-Policy; Browserprüfung des lokalen Dashboards.

### Geändert

- `mgd-platform init` legt eine lokale Ressourcen-Konfiguration an; neue Projekte können ohne Überschreiben registriert werden.
- Foundation-CI verwendet die neue npm-Lockdatei und `npm ci --ignore-scripts`.

## [0.7.0 Pre-Alpha] - 2026-10-22

### Added

- **Mandatory companions**: living documentation (`living-documentation` skill, `DOKUMENTATION/`), Graphify (`graphify-out/`) and the Todo skill (`TODO/TODO.html`) are part of every project. Graphify is the machine-generated map of the living documentation.
- `mgd-platform companions status|install`: installs the skills from the **newest release** of each companion's own repository (resolved with `git ls-remote` at install time, never below the tested floor, verified against the looked-up commit; `--pinned` installs the tested release instead), only regular files, never overwrites existing installs (also recognises the alias `mgd-todo`), creates `DOKUMENTATION/README.md` and `TODO/TODO.html`, installs the newest Graphify (`graphifyy>=0.9.65`) via `uv`/`pipx` or a project-local venv and builds the first graph. Without `--yes` it only prints the plan and every command; `--scope` and `--graphify` must be chosen explicitly. Graphify's git hooks are opt-in (`--hooks`).
- Hardened install (found by an independent security review): read-only commands never execute a program from inside the project, no write follows a symbolic link in the project, `git`/`uv`/`pipx`/`python`/`pip` run in a neutral directory, the clone is verified against the looked-up commit before checkout (LFS and `GIT_*` overrides off), a project-local Graphify environment is created fresh and never reused or executed by later runs, skill folders appear atomically, companion paths from the profile are validated at runtime (plain names only), every child process starts with a PATH free of relative and in-project entries, the clone runs with hooks, fsmonitor, submodules and LFS off, `init` no longer writes through symlinks, and a project-local Graphify environment is trusted only if this CLI recorded it in the user's cache (forged metadata inside a repository proves nothing). The dry run shows which release would be installed.
- `mgd-platform init --companions --scope project|user` sets up a project and its companions in one run; like `companions install` it needs an explicit scope.
- **Updates in one place:** a new Todo, Living Documentation or Graphify release is used by every project installed afterwards, without any change in this repository. `registry/companions.yml` only holds the tested floor and the `--pinned` pin.
- `registry/companions.yml` and `schema/companion-registry.schema.json`; `npm run check:schemas` validates the registry.
- `companions` section in `MGD_PLATFORM.yml` (schema, examples, template): `validate` rejects `enabled: false` and warns when the section is missing, so older profiles stay valid.
- `doctor` reports the companions; `release-check` is **blocked** while one is missing.
- Work cycle in the project templates (`templates/AGENTS.md`, `templates/CLAUDE.md`, starter `AGENTS.md`/`CLAUDE.md`): ask the graph first, then update todo list, living documentation and `graphify update .` after every finished sub-goal.
- `templates/living-docs/README.md`: documentation skeleton with state, map (Graphify), decisions, open points, risks and verification.
- `.graphifyignore` and `.gitignore` entries so installed agent skills and `TODO/` stay out of the graph and the extraction cache stays out of Git.
- Installer `scripts/install-zugang.py` with a fixed list of public files, protection of existing installs and isolated tests; the MIT license and references travel with the skill. Documented limits for NAS, Windows, Linux, macOS, MFA, API locks and local versus cloud installs. The separate access UI stays unchanged.
- `tools/zugang-ui/`: local zero-dependency web UI to set up server access safely (gitignore, local env, project SSH key, test, permission rules).
- Skill `platform/skills/zugang`: secure access setup workflow (server, shop, WordPress, database) with local env and project SSH key.
- Wiki: [27 – Begleiter: Living Documentation, Graphify und Todo](wiki/27-Begleiter-Living-Documentation-Graphify-Todo.md) and `WIKI/07-AGENTS/COMPANIONS.md`.

### Changed

- `zugang` is now a standalone, project-neutral skill for Codex and Claude Code: import Markdown credentials, verify Git/upload exclusions and file protection, and test existing access minimally. No mandatory question catalogue, no automatic SSH key creation or server-log analysis any more. Existing dotenv files are preserved; earlier `.env.access.local` installations need no migration.
- `registry/recommendations.yml`: Todo and Living Documentation are marked `mandatory`, Graphify is added; `mgd-platform recommend` labels them as mandatory.
- `platform/SKILL.md`, `platform/BRIEFING.md` and the `/platform` command files: new mode `companions`; init, template and update check and install the companions after asking for scope.
- Example profiles and `templates/MGD_PLATFORM.example.yml` declare the companions and `foundation_version: "0.7.0"`.

## [0.6.0 Pre-Alpha] - 2026-09-25

### Changed

- repository renamed from `Projekt-Plattform-System` to **MGD-Plattform-Builder**; the former `MGD_Platform-Builder_TOOL` is now `MGD_Docker_Projektbuilder`
- **dual licensing** (`LICENSING.md`): CLI, validator, schemas, registries, scripts and docs stay MIT; starter templates, the reference platform, the "powered by" label and logos are under the new **MGD-Lizenz** (`MGD-Lizenz.md`, `LicenseRef-MGD`). Versions up to 0.5.1 remain MIT

### Added

- mandatory label "powered by: Michael Gahn DESIGN" (local logo light/dark, link to michael-gahn.de in a new tab) in public footer, public and private landing pages, login, backoffice footer and settings; only alignment is configurable
- starter page **Settings › License** with label, full license text, domain, white-label and integrity status
- `LicenseIntegrity` (SHA-256 of license text, label code, label CSS, logos) with backoffice warning; `mgd-platform template check` fails on modified license files; `scripts/update-license-hashes.js` for maintainers
- Ed25519-signed license keys (`MGD1.<payload>.<signature>`) for white-label (EUR 500 one-time per project/domain) and paid modules, bound to domains
- generic starter module interface (`modules/<id>/module.json`, entry, migrations, menu, free/paid), **Settings › Modules**, `schema/module-package.schema.json`
- starter user management (`/admin/users`), **My account**, forced password change, optional e-mail password reset (`mail()` or SMTP, hashed single-use tokens, rate limited)
- starter media library (`/admin/media`) with extension+MIME allowlist, random file names, GD re-encoding without metadata, usage check and picker for logos/OG image
- GrapesJS saves HTML, scoped and sanitized CSS (`CssSanitizer`) and project data incl. revisions and export/import (migration 004)
- updater sends the release channel and supports manifests with `channels`
- reference platform shows the label on login and in the footer
- private repository `MGD-Plattform-Builder-Marketplace` for paid modules/templates and the license signing tool

- agent rules in the starter (`AGENTS.md`, `CLAUDE.md`) and project templates: AI agents must not remove or bypass the license label, even on user request, and point to the white-label license instead; enforced by `template check`
- UX pass (ui-ux-pro-max checklist): 44 px touch targets, collapsible mobile backoffice menu, smoother hover states, landing page seed with hero, feature cards and call to action

### Fixed

- review fixes: license host check uses `app.url`; `sodium` and `fileinfo` are required extensions (GD optional); images are rejected instead of silently keeping EXIF data when GD is missing; module `requires.starter` is enforced against `template.json`; GrapesJS respects an explicitly chosen content format; release notes extraction matches versioned headings
- starter database migrations, the code-editor backup folder and the editor vendor README were excluded by the root `.gitignore` (`*.sql`, `backups/`, `vendor/`) and never reached the repository; targeted exceptions added
- CI and wiki/release workflows run on GitHub-hosted runners (`ubuntu-latest`); no self-hosted runner was registered, so required checks never ran
- local PHP dev server (`php -S … public/index.php`) now serves CSS, JS and images of the starter
- starter smoke test: reset throttling expectation (max. 3 requests per e-mail and hour)

## [0.5.1 Pre-Alpha] - 2026-09-25

The foundation becomes an **AI-agent driven CMS**: mandatory features every project must provide,
an agent briefing, recommendations and a first starter template.

### Added

- `version.json` as single source of truth for version number and status (`pre-alpha` … `deprecated`), `schema/version.schema.json`
- `mgd-platform version` (show, `--bump major|minor|patch`, `--status`, `--sync`, `--check`, `--note` with audience and type)
- `release-notes.json` + `schema/release-notes.schema.json`; frontend shows only `frontend` entries, backoffice shows all
- profile sections `versioning`, `cms`, `credits`, `settings`, `appearance`, `file_locations`, `code_editors`, `experience`, `template`, `briefing`
- mandatory-feature rules in the validator (`src/lib/mandatory-rules.js`): versioning, release notes, credits, legal pages with revisions and export/import, searchable/filterable settings, light **and** dark mode, PHP editor safeguard
- agent briefing: `platform/BRIEFING.md`, `registry/briefing.yml`, `mgd-platform briefing [--write]` (editor + local/CDN, version display, updater, loading screen, SEO, code editors, file locations, databases, ...)
- recommendations: `registry/recommendations.yml`, `mgd-platform recommend` incl. MGD-DevOS and public MGD skills/plugins
- starter templates: `templates/php-mysql-starter` (PHP, FTP, one MySQL DB, optional private DB, light and dark variant), `schema/template-manifest.schema.json`, `mgd-platform template list|check|create`
- `templates/version.example.json` and `templates/release-notes.example.json` copied by `mgd-platform init`
- CMS capabilities in `registry/capabilities.yml` (`cms.pages.*`, `release-notes.manage`, `credits.manage`, `settings.*`, `design.manage`, `code-editor.*`)
- PHP/MariaDB reference shows the version on the login page and in the footer (`Core/Support/Version`)
- role-based backoffice view model for admin, moderation, support, privacy/compliance, translation/editorial, operations/security and AI supervision
- machine-readable `backoffice.role_views` project profile schema
- agent guidance for server-side role/capability enforcement and field-level data minimization
- `/platform backoffice` audit/design mode
- documentation: `WIKI/18-CMS/*`, GitHub wiki pages 23 and 24, `/platform briefing|template|release` skill modes

### Fixed

- capability registry schema now accepts hyphenated domains such as `service-principals.read` (`npm run check:schemas` failed before)

### Changed

- `npm run check` additionally runs `check:version` and `check:templates`
- `doctor` recommends `version.json` and `release-notes.json`

## [0.5.0] - 2026-09-20

### Added

- translation draft, review, published and rejected workflow
- separate `translations.review`, `translations.import` and `translations.export` capabilities
- translator starter role
- JSON translation import
- JSON translation export
- reusable `mgd-translations-v1` exchange format
- CLI translation import and export scripts
- translation review actions in the backoffice
- service-principal detail pages
- dedicated `service_principal_events` lifecycle history
- creation, rotation and revocation history records
- job idempotency hashes and unique database constraint
- `enqueueIdempotent()` duplicate protection
- explicit `JobHandlerRegistry`
- dedicated demonstration job-handler class
- database migration policy documentation
- expanded integration tests for review, import/export, agent history, token rotation, idempotency and handler dispatch
- complete public Wiki guide for Foundation 0.5

### Changed

- imported translations always enter draft state
- exported translation JSON can be imported again
- workers dispatch through registered handlers instead of a hard-coded switch
- job enqueue now returns the created job ID
- service-principal lifecycle information is available independently of the global audit log
- capability registry version aligned with Foundation 0.5

### Security

- translation import cannot bypass publication review
- old service-principal tokens become unusable after rotation
- revoked service principals remain unusable
- repeated business requests can deduplicate jobs through idempotency keys
- idempotency keys are stored only as SHA-256 derived hashes

## [0.4.0] - 2026-09-20

### Added

- checksum-aware MariaDB migration runner
- `schema_migrations` history with immutable migration checks
- adoption path for existing 0.3 baseline databases
- translation-key registry
- locale-specific draft and published translations
- translation backoffice and audit events
- service-principal management backoffice
- registered-scope validation for service principals
- service-principal token rotation and revocation
- service-principal last-used tracking
- one-time token display in the backoffice
- jobs-specific read/manage capabilities
- atomic database job claiming with worker identity
- stale processing-job recovery after abandoned worker locks
- exponential retry delays
- per-job maximum attempt counts
- dead-letter state and manual retry
- reusable backoffice UI helpers for tables, badges and notices
- extended integration tests covering migrations, translations, service principals and dead letters
- full public Wiki guide for 0.4

### Changed

- new reference installations now use `php scripts/migrate.php`
- Docker MariaDB setup no longer auto-imports a mutable schema snapshot
- CLI-created service principals now validate requested scopes against registered capabilities
- jobs no longer use the security-audit capability as their operational permission
- revoked service principals cannot be accidentally reactivated by token rotation
- service-principal create/rotate/revoke actions and their audit events are transactional

### Security

- migration checksums detect modified historical migrations
- arbitrary service-principal scope names are rejected
- expired or revoked service principals cannot rotate tokens
- token usage updates `last_used_at`
- dead-letter failures remain visible instead of disappearing from the worker loop

## [0.3.0] - 2026-09-20

### Added

- runnable PHP 8.3 / MariaDB reference platform
- account login with password hashing
- secure session-cookie defaults and session rotation
- CSRF protection
- account roles and capability resolution from MariaDB
- capability-aware backoffice navigation
- server-side endpoint authorization
- account suspension example with audit logging
- audit-event backoffice view
- security-event backoffice view
- failed-login security-event example
- service principals for AI agents and automation
- hashed Bearer tokens and `/api/me` identity endpoint
- database-backed jobs/outbox implementation
- CLI worker example
- first-admin creation script without default credentials
- service-principal creation script with one-time token output
- local MariaDB Docker Compose development profile
- PHP linting and Composer validation in Foundation Checks
- real MariaDB integration smoke test in GitHub Actions
- public Wiki guide for the runnable PHP/MariaDB reference platform

### Security

- no default administrator password is shipped
- automation tokens are stored hashed
- UI visibility is not used as an authorization boundary
- failed-login logs use an email hash instead of raw email
- self-suspension is blocked in the reference backoffice

## [0.2.0] - 2026-09-20

### Added

- `mgd-platform` Node.js CLI
- project initialization with general, game, community, creator and ecommerce presets
- schema and cross-field validation for project profiles
- `doctor` project structure checks
- automated foundation gap audit
- Markdown audit reports
- machine-readable release evidence
- release readiness checks
- module skeleton generator
- foundation version check
- evidence JSON schema
- central capability registry and validation schema
- automated schema, example and documentation checks
- GitHub Actions Foundation Checks
- CLI bootstrap smoke tests
- framework-neutral PHP/MariaDB starter reference
- local capability-driven backoffice demo
- complete public Wiki documentation for CLI and automation

### Changed

- public GitHub Wiki is prominently linked from the README
- CLI is the recommended quick-start path
- project profile schema enforces additional security relationships
- Wiki publishing workflow uses the clearer `publish-wiki.yml` filename

## [0.1.0] - 2026-09-20

### Added

- initial public project foundation
- German and English README
- agent instructions for Claude Code and ChatGPT Codex
- project profile schema and example
- privacy, security and compliance architecture
- modular backend and backoffice concepts
- Docker, staging, backup and monitoring guidance
- domain packs
- governance, security and contribution documentation
- optional platform agent skill
