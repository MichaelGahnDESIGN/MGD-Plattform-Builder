# Grundgerüste für Rechtsseiten (Entwürfe)

Diese Gerüste geben nur **Gliederung und Platzhalter** vor. Den Text formuliert der Agent je Projekt in
eigener, verständlicher Sprache auf Grundlage der aktuellen Quellen
([quellen.md](quellen.md)). Keine Gesetzestexte und keine Texte aus Generatoren oder fremden Seiten
übernehmen. Amtliche Muster (Muster-Widerrufsbelehrung, Muster-Widerrufsformular) nur aus der amtlichen
Quelle verwenden und dort verlinken.

## Regeln für alle Seiten

1. Erste Zeile: `Entwurf – vor Veröffentlichung juristisch prüfen.`
2. Jede unbekannte Angabe: `[fehlt: …]`, sichtbar hervorgehoben:
   - HTML/CMS: `<mark class="legal-missing">[fehlt: Anschrift des Anbieters]</mark>` mit auffälliger
     Farbe (z. B. Hintergrund Rot/Gelb, ausreichender Kontrast im hellen und dunklen Design)
   - Markdown: `**[fehlt: Anschrift des Anbieters]**`
   - Flutter: eigenes Widget, z. B. `LegalMissing('Anschrift des Anbieters')`, rot hinterlegt
3. Kopf mit Version, Gültig-ab-Datum (`[fehlt: Gültig ab]` bis zur Freigabe) und Änderungshistorie.
4. Status `draft`: nicht verlinkt, nicht in Sitemap, `noindex`, nur für Berechtigte sichtbar.
5. Prüfschritt vor Freigabe: Suche nach `[fehlt:` und nach `Entwurf –` muss 0 Treffer ergeben; sonst
   keine Veröffentlichung.

## Impressum (`imprint`)

- Anbieter: `[fehlt: Name bzw. Firma und Rechtsform]`
- Anschrift: `[fehlt: ladungsfähige Anschrift]`
- Kontakt: `[fehlt: E-Mail-Adresse]`, `[fehlt: zweiter schneller Kontaktweg, z. B. Telefon oder Formular]`
- Vertretungsberechtigte Person(en): `[fehlt: …]` (bei Gesellschaften)
- Register und Nummer: `[fehlt: Registergericht und Registernummer]` (falls eingetragen)
- Umsatzsteuer-ID: `[fehlt: USt-IdNr.]` (falls vorhanden)
- Weitere Angaben je nach Beruf/Aufsicht: `[fehlt: prüfen, ob zutreffend]`
- Verbraucherschlichtung (§ 36 VSBG): `[fehlt: Teilnahmebereitschaft ja/nein]` – kein Link zur
  eingestellten OS-Plattform.

## Datenschutzerklärung (`privacy`)

Gliederung nach Art. 13/14 DSGVO:

1. Verantwortlicher und Kontakt; Datenschutzbeauftragter `[fehlt: falls benannt]`
2. Je Verarbeitung (aus dem Verarbeitungsverzeichnis übernehmen): Zweck, Rechtsgrundlage, Datenkategorien,
   Empfänger/Auftragsverarbeiter, Drittlandübermittlung, Speicherdauer
3. Hosting und Server-Logs
4. Konten, Kontaktformular, Zahlungen, Nutzerinhalte – nur soweit vorhanden
5. Endgerätespeicherung und Einwilligungen (Verweis auf Cookie-/Speicherhinweis)
6. Rechte der betroffenen Personen und wie man sie im Datenschutzbereich ausübt
7. Widerruf von Einwilligungen, Widerspruchsrecht (hervorgehoben)
8. Beschwerderecht bei der Aufsichtsbehörde `[fehlt: zuständige Aufsichtsbehörde]`
9. Stand und Änderungen

## Cookie-/Speicherhinweis (`cookies`, `cookie_banner`)

Tabelle je gespeichertem Element: Name, Anbieter, Zweck, Speicherdauer, unbedingt erforderlich ja/nein,
Einwilligung nötig ja/nein. Einwilligungsabfrage nur, wenn nicht unbedingt erforderliche Speicherung
stattfindet; Ablehnen genauso einfach wie Zustimmen; Widerruf jederzeit erreichbar.

## AGB / Nutzungsbedingungen (`terms`)

Geltungsbereich, Vertragspartner, Vertragsschluss, Leistungen, Preise und Zahlung (Verweis), Laufzeit und
Kündigung (Verweis auf Kündigungsbutton), Widerruf (Verweis), Pflichten der Nutzer, Nutzerinhalte und
Rechte daran, Moderation und Sperren (Verweis auf Community-Regeln), Haftung `[fehlt: juristisch
formulieren lassen]`, Änderungen der Bedingungen, anwendbares Recht.

## Widerrufsbelehrung mit Muster-Widerrufsformular (`withdrawal`)

- Belehrung auf Grundlage der amtlichen Muster-Widerrufsbelehrung (EGBGB, Anlage 1), passende Variante
  für Waren, Dienstleistungen oder digitale Inhalte wählen; Erlöschen des Widerrufsrechts bei digitalen
  Inhalten nur mit den gesetzlich verlangten Zustimmungen/Bestätigungen.
- Muster-Widerrufsformular (EGBGB, Anlage 2) beifügen.
- Hinweis auf die Widerrufsfunktion „Vertrag widerrufen“ (§ 356a BGB).
- Empfänger des Widerrufs: `[fehlt: Name, Anschrift, E-Mail]`

## Widerrufsfunktion (`withdrawal_button`)

Kein reiner Text, sondern eine Funktion: Schaltfläche „Vertrag widerrufen“ → Formular mit Name,
Vertragsangabe und Kontaktweg für die Eingangsbestätigung → Schaltfläche „Widerruf bestätigen“ →
sofortige Eingangsbestätigung mit Inhalt, Datum und Uhrzeit auf einem dauerhaften Datenträger (z. B. E-Mail).
Serverseitig speichern und protokollieren.

## Kündigungsbutton (§ 312k BGB)

Schaltfläche „Verträge hier kündigen“ → Bestätigungsseite mit den gesetzlich verlangten Angaben →
Schaltfläche „jetzt kündigen“ → Bestätigung. Ohne Anmeldung erreichbar. Wortlaut und Pflichtangaben an der
amtlichen Quelle prüfen.

## Zahlung / Preise (`payment`)

Gesamtpreise inkl. Steuern, Zahlungsarten `[fehlt: …]`, Abrechnungszeitraum bei Abos, Zusatzkosten,
Grundpreis wo nötig (PAngV).

## Barrierefreiheitserklärung (`accessibility`)

Gliederung nach BFSG, Anlage 3: Beschreibung der Dienstleistung in barrierefreiem Format, Erläuterung
wie sie die Anforderungen erfüllt, Stand der Vereinbarkeit `[fehlt: Prüfergebnis]`, Kontakt für Hinweise
`[fehlt: …]`, zuständige Marktüberwachungsbehörde `[fehlt: …]`. Bei Ausnahme als Kleinstunternehmen:
freiwillige Erklärung empfohlen, Ausnahme intern dokumentieren.

## Jugendschutz (`youth_protection`)

Altersfreigabe/Alterskennzeichnung `[fehlt: z. B. USK-/IARC-Einstufung]`, Schutzmaßnahmen
(Voreinstellungen, Melde- und Hilfefunktionen, Elternhinweise), Jugendschutzbeauftragter oder
Selbstkontrolleinrichtung `[fehlt: falls erforderlich]`, Kontakt.

## Community-Regeln mit Meldeweg (DSA)

Erlaubte und verbotene Inhalte, Moderationsverfahren (auch automatisiert), Sanktionen und Stufen,
Meldeweg für rechtswidrige Inhalte (elektronisch, ohne Hürden, mit Eingangsbestätigung), Begründung von
Entscheidungen, Beschwerdeweg, Kontaktstelle für Behörden und Nutzer `[fehlt: …]`.
