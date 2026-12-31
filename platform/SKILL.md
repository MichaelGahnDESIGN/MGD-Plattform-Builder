---
name: platform
description: >-
  Audits, plans and bootstraps projects against the MGD-Plattform-Builder.
  Covers architecture, data, admin/mod backoffice, privacy, security, compliance,
  operations, Docker, backups, i18n, documentation and agent governance.
---

# /platform

Use the MGD-Plattform-Builder as a project-neutral foundation.

## Mandatory features (every project)

Versioning (`version.json`, MAJOR.MINOR.PATCH + status, default `0.0.1 Pre-Alpha`), release-notes
timeline, credits (people + components), editable legal/CMS pages with revisions, trash,
export/import, searchable and filterable settings, light **and** dark variants, editable design
tokens. Never ask whether to build them – only how to configure them.

## Login building block (every project with accounts)

Every project with accounts gets the standard login from [anmeldung](skills/anmeldung/SKILL.md):
passwordless registration and sign-in by email one-time code (6 digits, 15 minutes, single use,
max. 5 attempts, HMAC only, neutral request responses). In account settings let people enable
or disable password and email code separately. Require fresh proof and keep at least one usable
method. Preserve the same account ID across web, games and apps. Existing users retain their
methods until they opt in. Keep TOTP or passkeys as independent second factors. Hide code setup
without working delivery. Inventory existing sessions, 2FA and mail first and extend them. Never ask whether to build it – only how.

## Stripe settings when Stripe is selected

During briefing, init, template generation, updates and audits, check which payment provider
the project uses. If Stripe is selected, follow [stripe-settings](skills/stripe-settings/SKILL.md).
Implement searchable settings with per-field storage status, visible save and connection results,
session recovery and independent webhook status. Editing Live must never switch the operating mode.
For audits, report gaps without changing production. Do not introduce Stripe for other providers.

## Mandatory companions (every project)

Living documentation (`living-documentation` skill, folder `DOKUMENTATION/`), Graphify (`graphify`,
folder `graphify-out/`) and the Todo skill (`todo`, file `TODO/TODO.html`) are installed with every
project and maintained with every change. Graphify is the machine-generated map of the living
documentation. Never ask whether to use them – only where to install them.

- **Install** (every `/platform init`, `/platform template` and `/platform update`): run
  `mgd-platform companions status`. If anything is missing, ask the user two questions – install the
  skills for this project only or for all projects (`--scope project|user`), and install the Graphify
  CLI for the user or in a project-local venv (`--graphify user|project|skip`) – then run
  `mgd-platform companions install <path> --scope ... --graphify ... --yes`. Never install silently.
- **Use**: follow the work cycle in the project's `AGENTS.md` – ask the graph first, update todo list,
  living documentation and graph (`graphify update .`) after every finished sub-goal.
- **Verify**: `mgd-platform doctor` reports them, `validate` rejects disabling them, and
  `release-check` is blocked while one is missing.

## Modes

### /platform briefing

Run the interview from `platform/BRIEFING.md` and `registry/briefing.yml` before building.
Ask mandatory questions in small groups, write answers into `MGD_PLATFORM.yml`, then run
`mgd-platform recommend` and suggest matching public MGD skills, tools and plugins – including
**MGD-DevOS** when several projects, dashboards or agents are managed. Close with
`briefing.completed: true`.

### /platform template

Create a project from `templates/<id>/` (`mgd-platform template create php-mysql-starter`).
Every template must ship a light and a dark variant.

### /platform release

Bump the version (`mgd-platform version --bump patch|minor|major [--status beta]`), add a release
note with audience (`--note "..." --audience frontend,backoffice`) and sync targets
(`mgd-platform version --check`).

### /platform audit

Read-only first.

Inspect the project and report:

- mandatory features (versioning, release notes, credits, legal pages, settings search, light/dark, design)
- current architecture
- role-specific backoffice views and capability boundaries
- project profile
- missing foundation areas
- privacy gaps
- security gaps
- operations gaps
- documentation gaps
- recommended next step

Do not change production systems.

### /platform init

Create or complete:

- `MGD_PLATFORM.yml`
- `AGENTS.md`
- `CLAUDE.md`
- documentation structure
- initial governance checklist

Do not overwrite existing project rules blindly.

### /platform module <name>

Plan a module using:

- purpose
- entities
- permissions
- events
- UI extension points
- privacy
- security
- audit
- retention
- tests
- migration

### /platform backoffice

Audit or design the internal backoffice with role-based views.

Check:

- shared shell vs duplicated role-specific applications
- roles, capabilities and policies
- role-specific navigation and dashboards
- server-side field projection / data minimization
- admin, moderation, support, privacy, translation and operations views
- AI/service-principal separation
- direct URL/API authorization
- multi-role view switching
- audit and re-authentication for sensitive actions

Do not treat hidden navigation as authorization.

### /platform compliance

Build a source-based compliance inventory for the declared market/jurisdiction.

Never claim automatic legal compliance.

### /platform datenschutz

Run the `datenschutz` skill (`platform/skills/datenschutz/SKILL.md`):

- Inventory the existing project first (roles, rights, audit log, export/erasure, legal pages); read only.
- Derive a per-project checklist of the pages and functions that are actually needed, with a reason each.
- Build the admin privacy area, searchable permissions with a migration test, and the user privacy area where accounts exist.
- Draft legal pages with `[fehlt: …]` markers for missing data; never invent owner data.
- Publish only after explicit owner approval, and never claim legal compliance.

### /platform anmeldung

Run the `anmeldung` skill (`platform/skills/anmeldung/SKILL.md`): inventory sessions, 2FA and mail,
write the mandatory tests first, then add e-mail one-time code, password fallback and passkeys.

### /platform security

Run a project-level security gap review using the foundation's threat and control model.

### /platform companions

Check or install the mandatory companions (`mgd-platform companions status|install`). Report which are
installed (per agent and scope), which project artifacts exist, and what the install plan would change.
Skills are fetched from the newest release of each companion's repository (`--pinned` for the tested release); existing installs are never overwritten.

### /platform loop

Run repeatable work as small, stateless iterations to save tokens. Follow `platform/LOOP.md`:
state in `.loop/STATE.md`, one small step per iteration, deterministic check, hard stop rules.
Never loop over legal, privacy, cost or production decisions.

### /platform update

Compare the project's declared foundation version with the repository version and produce a migration plan before changing files.
Also run `mgd-platform companions status`; projects created before 0.7.0 need the `companions` section in `MGD_PLATFORM.yml`.

## Interaction with other skills

Mandatory (see above): /todo for task tracking, /living-documentation for the canonical documentation,
/graphify (CLI `graphify update .`) for the project map.

Prefer, when installed:

- /dev for release/readiness
- /hallmark for new, explicitly commissioned website or interface designs; existing themes,
  brands and a locked `design.md` take precedence, and Hallmark may redesign only on explicit request
- ECC Core for architecture, test and verification workflows, and Superpowers for planning and review
- /backup before risky changes
- /autopilot only with explicit safe goals (same limits as the loop protocol)
- /thread for handoff
- /projectclean after completion

## ECC Core and skill updates

Use [ECC Core](https://github.com/affaan-m/ECC) as a focused companion for planning, tests,
systematic debugging, security review and evidence before completion. Load only relevant
components. Foundation governance, project rules and current vendor documentation take precedence.
During an authorized setup, configure missing ECC Core through the official installer for the actual
agent and scope. Inspect existing plugin/manual installations first; do not stack both installation
methods. Do not silently enable new hooks, MCP connections, paid services or plugin trust.

For authorized updates, route global and explicitly selected project skill directories through
`/skill-update` from MGD Todo. Inspect origin, commit, full content, local modifications, scope and
pins; use each plugin's actual manager for ECC and other native plugins. Compare duplicates by
source and real path, not name alone. Keep the companion registry, tested floors, project locks and
`--pinned` installations intact. This is separate from application/plugin updates and never edits
the generated platform's production system.
See [shared updater and ECC instructions](https://github.com/MichaelGahnDESIGN/MGD_Todo_SKILL/blob/main/docs/skill-update.md)
and [companion ownership](../WIKI/07-AGENTS/COMPANIONS.md). Verify the installed target version;
running sessions may retain old instructions until a documented reload or new session.

## Public safety

Never place secrets, personal data, private server information or production dumps in this repository or generated public documentation.

## Optional comment style

When the user requests Michael's German comment style, use `/code-kommentare`
(Codex: `$code-kommentare`) if installed. Its portable source lives in
`platform/skills/code-kommentare/` in the foundation; installation and examples
are documented in `WIKI/Code-Kommentare.md`. Keep safety explanations and valid
syntax. The style does not change runtime behavior or authorize live changes.

## Risikobasierte Prüfungen
Bei risikoreichen Features den bestehenden [Feature-Governance-Vertrag](../WIKI/09-GOVERNANCE/FEATURE-GOVERNANCE.md) einschließlich risikobasierter Nachweise beachten. Keine verpflichtende Prüfung durch optionale Studio-/KI-Workflows ersetzen; kein Release ohne Freigabe. Fehlende Tests transparent als nicht geprüft ausweisen.
