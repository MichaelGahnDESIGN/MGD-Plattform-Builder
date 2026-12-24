# Lizenzierung / Licensing

Der MGD-Plattform-Builder ist **dual lizenziert**. / The MGD-Plattform-Builder is **dual licensed**.

| Bereich / Area | Pfade / Paths | Lizenz / License |
|---|---|---|
| CLI, Validator, Schemas, Registries, Skripte / CLI, validator, schemas, registries, scripts | `bin/`, `src/`, `schema/`, `registry/`, `scripts/`, `test/`, `platform/`, `.github/` | [MIT](LICENSE) |
| Dokumentation / Documentation | `README*.md`, `WIKI/`, `wiki/`, `INSTALL.md`, `CHANGELOG.md`, `ROADMAP.md`, sonstige `*.md` im Root | [MIT](LICENSE) |
| Projektvorlagen / Project file templates | `templates/*.md`, `templates/*.yml`, `templates/*.json`, `examples/`, `compliance/` | [MIT](LICENSE) |
| Starter-Templates / Starter templates | `templates/php-mysql-starter/` und künftige `templates/<id>/` mit `template.json` | [MGD-Lizenz](MGD-Lizenz.md) (`LicenseRef-MGD`) |
| Referenzplattform / Reference platform | `reference/` | [MGD-Lizenz](MGD-Lizenz.md) (`LicenseRef-MGD`) |
| „powered by“-Label, Logos / label, logos | `*/assets/brand/`, `PoweredBy.php`, `powered-by.css` | [MGD-Lizenz](MGD-Lizenz.md); Marke nur im Label |
| Kostenpflichtige Module und Templates / Paid modules and templates | nicht in diesem Repository | eigene Kauflizenz / separate commercial license |

## Was bedeutet das? / What does this mean?

- Aus Starter-Templates erstellte Websites und Plattformen dürfen frei genutzt werden, auch gewerblich.
- Sie zeigen das Pflicht-Label **„powered by: Michael Gahn DESIGN“** (Footer, öffentliche und private
  Landingpages, Login, Backoffice-Footer, Einstellungen) und die Seite **Einstellungen › Lizenz**.
- Label und Lizenzseite entfallen nur mit einer **Whitelabel-Lizenz** (500 €, einmalig pro Projekt/Domain),
  nachgewiesen durch einen signierten Lizenzschlüssel.
- Versionen bis einschließlich 0.5.1 wurden vollständig unter MIT veröffentlicht und bleiben für diese Versionen MIT.

Websites built from starter templates may be used freely, including commercially, while showing the
mandatory "powered by: Michael Gahn DESIGN" label and the Settings › License page. Removal requires a
white-label license (EUR 500, one-time per project/domain). Versions up to 0.5.1 remain MIT.

Details: [WIKI/18-CMS/LICENSING.md](WIKI/18-CMS/LICENSING.md)

## Verweis auf den MGD-Lizenzvertrag (Entwurf)

Die Starter-Templates und die Referenzplattform (`LicenseRef-MGD`, Datei `MGD-Lizenz.md`) werden künftig auf den zentralen **MGD-Lizenzvertrag** (https://theme.michael-gahn.de/lizenzvertrag, ab Veröffentlichung) verwiesen. Neue Produkte aus Vorlagen und Generatoren bekommen automatisch Lizenzdatei, Header und Verweis; die Checkliste steht in `docs/LIZENZ-CHECKLISTE-NEUE-PRODUKTE.md`. Bestehende MIT-Versionen (bis 0.5.1) bleiben unverändert. _Entwurf, anwaltlich zu prüfen._
