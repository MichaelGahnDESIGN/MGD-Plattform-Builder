# Licensing, "powered by" Label and Modules

Since 0.6.0 the MGD-Plattform-Builder is **dual licensed** (see [`LICENSING.md`](../../LICENSING.md)):

- **MIT:** CLI, validator, schemas, registries, scripts, documentation, profile templates.
- **MGD License** ([`MGD-Lizenz.md`](../../MGD-Lizenz.md), `LicenseRef-MGD`): starter templates, the reference
  platform, the "powered by" label and its logos, and every project built from them.

Versions up to 0.5.1 were released under MIT and remain MIT.

## Mandatory label

Every installation shows **"powered by: Michael Gahn DESIGN"** with the local logo (light and dark variant),
linking to `https://michael-gahn.de` in a new tab (`rel="noopener"`), at:

| Location | Starter implementation |
|---|---|
| public footer | `SiteLayout::footer()` |
| public landing page | `SiteLayout::render(landing: true)` |
| private landing page (backoffice dashboard) | `DashboardController` |
| login pages (incl. installer) | `AdminLayout::bare()` |
| backoffice footer | `AdminLayout::render()` |
| settings | `SettingsController` |
| Settings › License | `LicenseController` |

The only design option is the alignment (`license.powered_by_align`: left, center, right). Light/dark switching is
automatic. The label is rendered by `src/Core/License/PoweredBy.php` and styled by `public/assets/css/powered-by.css`.

## License page

**Backoffice › Settings › License** (`/admin/license`) shows the label, the complete `MGD-Lizenz.md`, the current
domain, and the integrity status.

## Integrity check

`LicenseIntegrity` compares SHA-256 hashes of `MGD-Lizenz.md`, `PoweredBy.php`, `powered-by.css` and both logos. If
something was changed, admins see a warning on every backoffice page.
`mgd-platform template check` (CI) fails if a template's license copy differs from the root license or a hash does
not match. Maintainers refresh hashes with `node scripts/update-license-hashes.js`.

Open source code can always be modified – the check provides transparency and evidence, the license provides the rule.

## No white-label license

There is no white-label license. The label, the license page and notices for Michael Gahn DESIGN, michael-gahn.de and theme.michael-gahn.de must not be removed or altered.

## Modules (free and paid)

Modules live in `modules/<id>/` with a `module.json` ([schema](../../schema/module-package.schema.json)), an entry
file returning `function (Router $router, App $app, ModuleManifest $module)`, optional migrations (scope
`module/<id>`) and optional backoffice menu entries. They are deployed via FTP/Git – uploading executable code
through the web is intentionally not supported.

- `license: "free"` – can be enabled by admins under **Settings › Modules**.
- `license: "paid"` – requires a signed module key (`type: "module"`, `module_id`, domains).
- A broken module is logged and skipped; the site keeps running.

**Bundled module:** `backup` (free) – encrypted database and file backup with download and an FTPS destination, cron-driven, restore on the command line. Setup, cron, security and limits: [Backup module](BACKUP-MODULE.md).

Paid modules and templates are maintained in a private repository and are not part of this repository.
