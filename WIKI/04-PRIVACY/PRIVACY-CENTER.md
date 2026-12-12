# Privacy Center and Legal Pages

The optional `datenschutz` skill (`platform/skills/datenschutz/SKILL.md`) builds, in an existing project, a privacy area for admins and users, a searchable permission system and drafts of the legal pages. It builds only what the project needs. It is not legal advice; all drafts need legal review and owner approval before publishing.

## Blocks

- **A – Admin privacy area:** request inbox (Art. 15–22 GDPR) with deadlines, export, erasure and restriction, append-only audit log, registers (Art. 30, 33/34, 28, retention), answer templates.
- **B – Permissions:** roles × capabilities matrix, effective permissions per person, search and filters, migration test that proves no existing right is lost.
- **C – User privacy menu:** my data, self-service export, requests, consents, sessions and devices, account deletion (only for projects with accounts).
- **D – Legal page drafts:** imprint, privacy notice, cookie notice, terms, withdrawal notice and function (§ 356a BGB), cancellation button (§ 312k BGB), accessibility, youth protection, community rules; missing data is marked `[fehlt: …]`.

- **E – Game topics:** age rating (USK/IARC), in-app purchases and loot boxes, store privacy labels (Apple App Privacy, Google Play Data safety), children (Art. 8 GDPR, COPPA for US audiences), analytics and advertising IDs only with consent, chat with a reporting channel (DSA), in-app account deletion.

The skill starts by classifying the project – local/offline game without accounts (lean variant), online game or game with accounts, platform/web app, website/shop – which decides the candidate blocks.

## Capabilities

`privacy.request.read`, `privacy.request.manage`, `privacy.export.create`, `privacy.erasure.execute`, `privacy.restriction.manage`, `privacy.audit.read`, `privacy.register.manage`, `privacy.breach.manage`, `privacy.template.manage`, `permissions.read`, `permissions.manage` (see `registry/capabilities.yml`). New capabilities are granted to nobody automatically except an explicitly created privacy role.

## Checklist principle

1. Inventory first (read only), nothing is built twice.
2. A per-project checklist decides which pages and blocks are needed, with a reason each (`platform/skills/datenschutz/references/rechtsseiten-checkliste.md`). A free offline game without accounts needs no terms and no withdrawal notice.
3. Server-side checks only; every export, erasure and permission change is logged.
4. Publish only after explicit owner approval.

## Stack notes

- Symfony + Flutter: Voters per capability, Doctrine entities, Messenger jobs, step-up re-authentication on the server.
- WordPress/Divi: extend the core exporter/eraser filters, plugin capabilities, nonces and `permission_callback`.
- Flutter/Flame or Godot game: lean variant without accounts; consent before analytics/ads SDKs; account deletion in the app when accounts exist; accounts and permissions live on the server, not in the client.
- Static site: imprint and privacy notice only, no admin or user area.

## Links

- [Skill](../../platform/skills/datenschutz/SKILL.md)
- [Data Subject Rights](DATA-SUBJECT-RIGHTS.md)
- [Legal CMS pages](../18-CMS/LEGAL-CMS-PAGES.md)
- Templates: `compliance/templates/`
