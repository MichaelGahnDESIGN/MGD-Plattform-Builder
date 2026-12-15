# WebAuthn-Prüfung auf dem Server

Jede Antwort des Browsers ist fremde Eingabe. Jede Abweichung = ablehnen, ohne Details nach außen.

## Challenge

- Zufällig (32 Byte), base64url, 5 Minuten gültig, **einmalig**: atomar als benutzt markieren
  (`UPDATE … SET used_at = NOW() WHERE id = ? AND used_at IS NULL AND expires_at > NOW()`).
- Zweck trennen (`register` mit Konto, `login` ohne Konto). Auch bei fremdem Schlüssel verbrauchen.

## clientDataJSON

- `type` = `webauthn.create` (Registrierung) bzw. `webauthn.get` (Anmeldung).
- `challenge` = gespeicherte Challenge (zeitkonstanter Vergleich).
- `origin` = exakt `https://<host>[:port]` aus der App-URL; `crossOrigin` nicht `true`.

## authenticatorData

- Die ersten 32 Byte = SHA-256 der rpId (Host der App-URL).
- Flag UP (0x01) gesetzt; UV (0x04) bevorzugt, nicht Pflicht.
- Registrierung: Flag AT (0x40), Credential-ID-Länge 1–1023, Credential-ID = übermittelte ID, danach COSE-Schlüssel (CBOR).
- Zähler: Ist der gespeicherte Zähler > 0, muss der neue größer sein, sonst ablehnen und protokollieren (Klon-Verdacht).

## Schlüssel und Signatur

- Nur ES256 (kty 2, crv 1, x/y je 32 Byte) und RS256 (kty 3, n ≥ 2048 Bit) annehmen, als PEM speichern.
- Signatur über `authenticatorData || SHA-256(clientDataJSON)` mit SHA-256 prüfen (ES256-Signaturen sind DER).
- Credential-ID muss zum Konto passen, das sich gerade anmeldet.

## Eingaben begrenzen

- base64url-Felder mit Höchstlänge (z. B. 16 KiB), striktes Alphabet, CBOR mit Tiefen- und Längenprüfung.
- Name des Passkeys: Steuerzeichen entfernen, höchstens 100 Zeichen, Ausgabe nur als Text.
