# Checkliste für neue Themes und Plugins (Lizenz) – Entwurf

Regel (Michael, 24.12.2026): **Jedes** neue Produkt bekommt Lizenzdatei, Header und Verweis auf den MGD-Lizenzvertrag. Vorlagen/Generatoren erzeugen das automatisch.

1. **Lizenzart wählen** (Matrix-Regel):
   - WordPress, WooCommerce, Divi → `GPL-2.0-or-later` (Gruppe B).
   - Shopware, JTL, Shopify, eigene Dienste → `MGD-Lizenzvertrag` (proprietär, Gruppe A), außer Michael entscheidet ausdrücklich GPL.
2. **Dateien im Produkt**
   - GPL: `LICENSE` (voller GPL-Text) + `MGD-HINWEISE.md` (aus Vorlage 05).
   - Proprietär: `LICENSE` (Vorlage 06) + `THIRD-PARTY.md`, wenn Fremdcode enthalten ist.
3. **Header/Metadaten**: `License:`/`License URI:` (WP), `license` in `composer.json`/`package.json` (`proprietary` bzw. SPDX), `SPDX-License-Identifier` in neuen Quelldateien.
4. **README**: Abschnitt "Lizenz" mit Link auf https://theme.michael-gahn.de/lizenzvertrag und /nutzungsbedingungen (ab Veröffentlichung).
5. **Admin-Hinweis** nur dezent (Einstellungsseite, Fußzeile der Lizenz-Karte), kein Frontend-Link-Zwang.
6. **Fremdcode**: Lizenz prüfen (kompatibel?), Datei `LICENSE-<name>.txt` beilegen, in `THIRD-PARTY.md` auflisten.
7. **Release-ZIP**: enthält `LICENSE` (+ `MGD-HINWEISE.md`), keine Zugangsdaten, kein `.env`.
8. **Matrix** `LIZENZ-MATRIX.md` um die Zeile ergänzen.
9. Kein Kill-Switch, keine Telemetrie, Free läuft offline.
10. Vor Release: Rechtstexte freigegeben? (bis dahin nur Draft-PR).
