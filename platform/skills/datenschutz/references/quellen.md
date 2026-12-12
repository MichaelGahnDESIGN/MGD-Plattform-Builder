# Quellen und Rechtsstand

Stand der Recherche: **2026-12-12**. Nur Verweise, keine Gesetzestexte. Vor jeder Verwendung den
aktuellen Stand an der amtlichen Quelle prüfen und das Prüfdatum im Projekt nachtragen
(`compliance/templates/legal-sources.example.json`, Schema `compliance/schema/legal-source.schema.json`).

Status: `verified` = amtlicher Link am 2026-12-12 erreichbar und die hier genannte Kernaussage durch
den amtlichen Text oder mehrere übereinstimmende Kammer-/Fachquellen gedeckt; `review-required` =
Quellen widersprechen sich, Schwellenwerte nicht im Detail geprüft oder nur Sekundärquellen gelesen.
`verified` ersetzt keine juristische Prüfung.

| ID | Thema | Amtliche Quelle | Status | Projektrelevanz |
|---|---|---|---|---|
| `eu-dsgvo` | DSGVO, insb. Art. 7, 12–22, 28, 30, 33, 34, 35 | https://eur-lex.europa.eu/eli/reg/2016/679/oj | verified | Anfragen, Fristen, Register, Pannen |
| `de-bdsg` | BDSG (Ergänzungen, z. B. Einschränkungen des Auskunftsrechts) | https://www.gesetze-im-internet.de/bdsg_2018/ | review-required | Ausnahmen prüfen |
| `de-ddg-5` | Impressum, § 5 DDG (Nachfolger von § 5 TMG) | https://www.gesetze-im-internet.de/ddg/__5.html | verified | Impressum |
| `de-tdddg-25` | Speichern/Auslesen auf Endgeräten, § 25 TDDDG (vormals TTDSG) | https://www.gesetze-im-internet.de/ttdsg/__25.html | verified (amtliche Seite läuft weiter unter der alten Kennung `ttdsg`) | Cookie-/Speicherhinweis |
| `de-bgb-312k` | Kündigungsbutton, § 312k BGB | https://www.gesetze-im-internet.de/bgb/__312k.html | verified | Abos |
| `de-bgb-356a` | Elektronische Widerrufsfunktion, § 356a BGB n. F., in Kraft seit 19.06.2026 (Umsetzung RL (EU) 2023/2673) | https://www.gesetze-im-internet.de/bgb/__356a.html | verified (Wortlaut „Vertrag widerrufen“ und „Widerruf bestätigen“ am amtlichen Text geprüft; Verkündungsdatum in Sekundärquellen uneinheitlich: 3. bzw. 5. Februar 2026) | Widerrufsfunktion |
| `de-egbgb-246a` | Informationspflichten Fernabsatz, Muster-Widerrufsbelehrung (Anlage 1) und Muster-Widerrufsformular (Anlage 2) | https://www.gesetze-im-internet.de/bgbeg/art_246a__1.html (Anlagen 1 und 2 über https://www.gesetze-im-internet.de/bgbeg/) | verified | Widerrufsbelehrung |
| `de-bgb-327` | Verträge über digitale Produkte, §§ 327 ff. BGB | https://www.gesetze-im-internet.de/bgb/__327.html | verified | Spiele, digitale Inhalte |
| `de-pangv` | Preisangabenverordnung | https://www.gesetze-im-internet.de/pangv_2022/ | verified | Preise |
| `de-bfsg` | Barrierefreiheitsstärkungsgesetz, in Kraft seit 28.06.2025; Anlage 3 (Informationen zur Barrierefreiheit von Dienstleistungen); Ausnahme für Kleinstunternehmen bei Dienstleistungen | https://www.gesetze-im-internet.de/bfsg/ | verified | Barrierefreiheitserklärung |
| `de-juschg-24a` | Vorsorgemaßnahmen von Diensteanbietern, § 24a JuSchG (Anwendungsbereich und Ausnahmen prüfen) | https://www.gesetze-im-internet.de/juschg/__24a.html | review-required | Jugendschutz |
| `de-juschg-10b` | Berücksichtigung von Nutzungsrisiken bei der Altersbewertung, u. a. Kauffunktionen, glücksspielähnliche Mechanismen, Kontaktfunktionen, Datenweitergabe (§ 10b JuSchG) | https://www.gesetze-im-internet.de/juschg/__10b.html | verified | Spiele, Lootboxen, Chat |
| `usk` | Unterhaltungssoftware Selbstkontrolle (Altersfreigaben) | https://usk.de/ | verified | Spiele |
| `iarc` | International Age Rating Coalition (Altersfreigaben über Stores) | https://www.globalratings.com/ | verified | Mobile Spiele |
| `us-coppa` | Children's Online Privacy Protection Rule, 16 CFR Part 312 | https://www.ecfr.gov/current/title-16/chapter-I/subchapter-C/part-312 | review-required (nur bei US-Bezug) | Kinder in den USA |
| `apple-privacy-labels` | Apple App Privacy Details | https://developer.apple.com/app-store/app-privacy-details/ | verified | Store-Datenschutzangaben |
| `apple-att` | Apple App Tracking Transparency | https://developer.apple.com/documentation/apptrackingtransparency | verified | Werbe-ID iOS |
| `apple-account-deletion` | Apple: Kontolöschung in der App anbieten | https://developer.apple.com/support/offering-account-deletion-in-your-app/ | verified | Kontolöschung |
| `apple-review-guidelines` | App Store Review Guidelines (u. a. In-App-Käufe, Lootbox-Wahrscheinlichkeiten) | https://developer.apple.com/app-store/review/guidelines/ | review-required | Käufe, Lootboxen |
| `gplay-data-safety` | Google Play Data safety | https://support.google.com/googleplay/android-developer/answer/10787469 | verified | Store-Datenschutzangaben |
| `gplay-account-deletion` | Google Play: Kontolöschung (in der App und per Web-Link) | https://support.google.com/googleplay/android-developer/answer/13327111 | verified | Kontolöschung |
| `gplay-families` | Google Play: Richtlinien für Apps mit Kindern als Zielgruppe | https://support.google.com/googleplay/android-developer/answer/9893335 | review-required | Kinder |
| `de-jmstv` | Jugendmedienschutz-Staatsvertrag; Aufsicht KJM | https://www.kjm-online.de/ | review-required | Jugendschutz, Jugendschutzbeauftragter |
| `eu-dsa` | Digital Services Act, insb. Art. 11, 12, 14, 16, 17; Erleichterungen für Klein- und Kleinstunternehmen (Art. 19) | https://eur-lex.europa.eu/eli/reg/2022/2065/oj | verified | Community-Regeln, Meldeweg |
| `de-vsbg-36` | Information über Teilnahme an Verbraucherschlichtung, § 36 VSBG | https://www.gesetze-im-internet.de/vsbg/__36.html | verified | Impressum/AGB |
| `eu-odr-aufhebung` | Aufhebung der ODR-Verordnung, OS-Plattform eingestellt zum 20.07.2025 – Link-Pflicht entfallen | https://eur-lex.europa.eu/eli/reg/2024/3228/oj | verified | alten OS-Link entfernen |
| `eu-ai-act-50` | KI-Verordnung, Transparenzpflichten Art. 50 | https://eur-lex.europa.eu/eli/reg/2024/1689/oj | review-required (Geltungsbeginn und Änderungen prüfen) | KI-Hinweise |
| `edpb-access` | EDPB-Leitlinien 01/2022 zum Auskunftsrecht | https://www.edpb.europa.eu/our-work-tools/our-documents/guidelines/guidelines-012022-data-subject-rights-right-access_en | verified | Auskunft, Identitätsprüfung |
| `dsk-oh` | Orientierungshilfen der Datenschutzkonferenz (u. a. für digitale Dienste) | https://www.datenschutzkonferenz-online.de/orientierungshilfen.html | review-required | Cookie-Hinweis, Einwilligung |
| `wp-privacy` | WordPress: Export-/Lösch-Werkzeuge und Filter für Plugins | https://developer.wordpress.org/plugins/privacy/ | review-required | WordPress-Adapter |

## Einordnung aus der Recherche (ohne Gewähr)

- **Impressum:** Rechtsgrundlage ist § 5 DDG; Verweise auf das TMG gelten als veraltet.
- **OS-Plattform:** eingestellt, Link entfernen. Die Pflicht zur Information über die (Nicht-)Teilnahme
  an Verbraucherschlichtung nach § 36 VSBG besteht nach übereinstimmenden Kammer-Hinweisen fort.
- **Widerruf:** Seit 19.06.2026 braucht es bei online geschlossenen Verbraucherverträgen eine ständig
  verfügbare Widerrufsfunktion („Vertrag widerrufen“) mit Bestätigungsschritt („Widerruf bestätigen“)
  und unverzüglicher Eingangsbestätigung auf einem dauerhaften Datenträger (§ 356a Abs. 1–4 BGB).
  Das ist etwas anderes als der Kündigungsbutton nach § 312k BGB für Abos – beide getrennt planen.
- **BFSG:** Kleinstunternehmen, die Dienstleistungen erbringen, sind von den Dienstleistungspflichten
  ausgenommen; beide Schwellen (unter 10 Beschäftigte, höchstens 2 Mio. €) müssen erfüllt sein.
  Reine B2B-Angebote fallen in der Regel nicht darunter.
- **Fristen DSGVO:** ein Monat, Verlängerung um bis zu zwei Monate mit Begründung innerhalb des ersten
  Monats (Art. 12 Abs. 3).

Sekundärquellen, die bei der Recherche gelesen wurden (nur Orientierung): Kammer-Merkblätter der IHKs
zu OS-Plattform und BFSG, Kanzlei-Beiträge zu § 356a BGB, Bitkom-Praxisleitfaden Widerrufsbutton (2026).
