# Projekt-Checkliste: Welche Seiten und Bausteine braucht dieses Projekt?

Pro Projekt einmal ausfüllen und als `docs/datenschutz/checkliste.md` im Projekt ablegen. Jede Zeile
bekommt `ja`, `nein` oder `offen` und eine kurze Begründung. `offen` geht an den Inhaber bzw. an die
juristische Prüfung. Diese Liste ist eine Arbeitshilfe, keine Rechtsauskunft.

Die CMS-Profil-IDs (`imprint`, `privacy` …) stammen aus `WIKI/18-CMS/LEGAL-CMS-PAGES.md`. Ein dort
vorgesehener Seitenplatz bedeutet nicht, dass die Seite rechtlich nötig ist – und umgekehrt.

## 0. Projektart

Zuerst festhalten (Mehrfachnennung möglich), siehe Tabelle „Projekt-Einordnung“ in `SKILL.md`:
`offline-spiel` · `online-spiel` · `plattform` · `website` · `shop` – mit einem Satz Begründung.

## 1. Fragen zum Projekt

| Nr. | Frage | Antwort |
|---|---|---|
| F1 | Wird das Angebot geschäftsmäßig betrieben (Verkauf, Werbung, Auftrag, Firmenauftritt)? | |
| F2 | Werden personenbezogene Daten verarbeitet (auch Server-Logs, Kontaktformular, Absturzberichte)? | |
| F3 | Gibt es Benutzerkonten? | |
| F4 | Wird etwas auf dem Endgerät gespeichert oder ausgelesen (Cookies, Local Storage, App-Speicher, Geräte-IDs)? Was davon ist nicht unbedingt erforderlich (Analyse, Werbung, Komfort)? | |
| F5 | Werden Verträge mit Verbrauchern online geschlossen (Kauf, Abo, digitale Inhalte, In-App-Käufe außerhalb der Stores)? | |
| F6 | Gibt es Abos oder andere Dauerschuldverhältnisse mit Verbrauchern? | |
| F7 | Werden Preise gegenüber Verbrauchern angezeigt? | |
| F8 | Können Nutzer Inhalte veröffentlichen oder speichern (Posts, Chat, Uploads, Profile)? | |
| F9 | Richtet sich das Angebot an Minderjährige oder ist es für sie naheliegend (Spiel, Community)? | |
| F10 | Ist der Anbieter ein Kleinstunternehmen (unter 10 Beschäftigte **und** höchstens 2 Mio. € Jahresumsatz oder Bilanzsumme)? | |
| F11 | Gibt es externe Dienstleister, die Daten im Auftrag verarbeiten (Hosting, Mail, Zahlung, Support, KI)? | |
| F12 | Wird eine App über App Store / Google Play verteilt? | |
| F13 | Ist es ein Spiel? Engine und Plattform (Flutter/Flame, Godot, Web, iOS, Android, Desktop)? | |
| F14 | Gibt es In-App-Käufe, virtuelle Währung oder Zufallsinhalte (Lootboxen)? | |
| F15 | Sind Kinder unter 16 (EU) bzw. unter 13 mit US-Bezug Zielgruppe oder naheliegende Nutzer? | |
| F16 | Werden Analyse-, Werbe- oder Absturzbericht-SDKs bzw. Werbe-IDs genutzt? | |
| F17 | Gibt es Mehrspieler, Chat, Freundeslisten oder andere Kontaktfunktionen? | |
| F18 | Liegt eine Altersfreigabe vor (USK, IARC über die Stores)? | |

## 2. Seiten

| Seite (CMS-ID) | nötig, wenn | Antwort | Begründung |
|---|---|---|---|
| Impressum (`imprint`) | F1 = ja | | |
| Datenschutzerklärung (`privacy`) | F2 = ja – praktisch immer | | |
| Cookie-/Speicherhinweis (`cookies`, `cookie_banner`) | F4 = ja; Einwilligungsabfrage nur bei nicht unbedingt erforderlicher Speicherung | | |
| AGB / Nutzungsbedingungen (`terms`) | F3, F5 oder F8 = ja | | |
| Widerrufsbelehrung + Muster-Widerrufsformular (`withdrawal`) | F5 = ja | | |
| Widerrufsfunktion „Vertrag widerrufen“ (`withdrawal_button`) | F5 = ja; seit 19.06.2026 eine echte Funktion mit Bestätigungsschritt, nicht nur ein Text | | |
| Kündigungsbutton „Verträge hier kündigen“ (§ 312k BGB) | F6 = ja | | |
| Zahlung / Preise (`payment`) | F5 oder F7 = ja | | |
| Versand (`shipping`) | physische Waren | | |
| Barrierefreiheitserklärung (`accessibility`) | F5 = ja und F10 = nein (Pflicht nach BFSG); sonst freiwillig empfohlen | | |
| Jugendschutz (`youth_protection`) | F9 = ja oder F8 = ja | | |
| Community-Regeln mit Meldeweg (DSA) | F8 = ja | | |
| Hinweis Verbraucherschlichtung (§ 36 VSBG) | F5 = ja; Ausnahme für Unternehmen mit höchstens 10 Beschäftigten prüfen | | |

## 3. Bausteine

| Baustein | nötig, wenn | Antwort |
|---|---|---|
| A Admin-Datenschutz (Anfragen, Export, Löschung, Protokoll) | F3 = ja oder nennenswerte Datenbestände | |
| A5 Register (Verarbeitungsverzeichnis, Pannen, Auftragsverarbeiter, Fristen) | F2 = ja (Umfang an Projektgröße anpassen) | |
| B Rechtesystem mit Übersicht und Migrationstest | mehr als eine Admin-/Mitarbeiterrolle | |
| C Nutzerbereich „Datenschutz“ | F3 = ja | |
| Kontolöschung in der App | F3 = ja und F12 = ja | |
| Store-Datenschutzangaben (Apple App Privacy, Google Play Data safety) | F12 = ja | |
| Altersfreigabe dokumentieren (USK/IARC) | F13 = ja | |
| Preis- und Wahrscheinlichkeitsangaben für Käufe/Lootboxen | F14 = ja | |
| Eltern-Einwilligung bzw. Kindermodus (Art. 8 DSGVO, ggf. COPPA) | F15 = ja | |
| Einwilligungsabfrage für Analyse/Werbe-IDs (TDDDG, ATT) | F16 = ja | |
| Meldeweg, Blockieren, Stummschalten im Spiel (DSA) | F17 = ja | |

## 4. Beispiele

| Projekt | Ergebnis |
|---|---|
| Kostenloses Offline-Spiel ohne Konten, Store-Vertrieb, ohne Werbung/Analyse | Impressum (falls geschäftsmäßig), Datenschutzerklärung (Store, Absturzberichte), ggf. Jugendschutz-Hinweis. **Keine** AGB, **keine** Widerrufsbelehrung, kein Admin-/Nutzer-Datenschutzbereich. |
| Godot- oder Web-Spiel ohne Konten mit Werbung/Analyse | wie oben + Einwilligungsabfrage vor dem Laden der SDKs, Cookie-/Speicherhinweis, Store-Datenschutzangaben; Spiel bleibt ohne Zustimmung spielbar. |
| Spiel mit Online-Konten und In-App-Käufen über die Stores | wie oben + AGB/Nutzungsbedingungen, Nutzerbereich C, Kontolöschung in der App, Admin A, Rechte B, Altersfreigabe, Preis-/Wahrscheinlichkeitsangaben, bei Chat Meldeweg und Community-Regeln; Widerruf/Preise prüfen, soweit Verträge nicht ausschließlich über den Store laufen. |
| Community-Plattform mit Konten, Nutzerinhalten und Abo | alle Seiten außer Versand; alle Bausteine A–D; Kündigungs- und Widerrufsfunktion. |
| Firmen-Website mit WordPress/Divi und Kontaktformular | Impressum, Datenschutzerklärung, ggf. Cookie-Hinweis; WordPress-Datenschutzwerkzeuge nutzen; kein eigener Admin-Bereich nötig. |
| Statische Visitenkarten-Seite ohne Formular und ohne externe Inhalte | Impressum (falls geschäftsmäßig), Datenschutzerklärung (Hosting-Logs). |
