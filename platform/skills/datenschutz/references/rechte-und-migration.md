# Rechte einführen, ohne bestehende Rechte zu verlieren

## Ziel

Neue `privacy.*`- und `permissions.read`-Rechte kommen dazu. Jede Person und jede Rolle behält **alle**
Rechte, die sie vorher hatte. Neue Rechte bekommt nur, wer sie ausdrücklich bekommen soll.

## Vorgehen

1. **Bestand sichern:** vor der Migration die Zuordnung Rolle → Rechte und Person → wirksame Rechte
   als Schnappschuss (JSON) erzeugen – im Test aus Testdaten, im Betrieb aus Staging.
2. **Alte Rechte abbilden:** Gab es vorher grobe Rechte (z. B. `ROLE_ADMIN` darf „alles im Admin“), wird
   eine Abbildungstabelle angelegt: altes Recht → Menge neuer feiner Rechte. Die Abbildung darf nur
   erweitern oder gleich lassen, nie stillschweigend entziehen.
3. **Neue Rechte vergeben:** nur an eine neue, ausdrücklich angelegte Rolle (z. B. `privacy_officer`).
   Ob das Inhaber-Konto sie bekommt, entscheidet der Inhaber.
4. **Migration ausführen** (Datenbankmigration oder Seed), umkehrbar.
5. **Migrationstest** (Pflicht, siehe unten) muss grün sein, bevor die Migration auf Staging läuft.
6. **Rechteänderungen protokollieren**, auch die der Migration selbst (Akteur: `migration`).

## Migrationstest

Der Test prüft drei Regeln:

```text
Für jede Rolle r:    Rechte_vorher(r)  ⊆ Rechte_nachher(r)
Für jede Person p:   wirksam_vorher(p) ⊆ wirksam_nachher(p)
Für jedes neue Recht n:
                     Inhaber_nachher(n) ⊆ { ausdrücklich freigegebene Rollen }
```

Beispiel (sprachneutraler Pseudocode):

```text
before = snapshot(roles, users)            // aus Testdaten vor der Migration
run_migration()
after  = snapshot(roles, users)

for role in before.roles:
    assert before.roles[role] ⊆ after.roles[role], "Rolle verliert Rechte: " + role
for user in before.users:
    assert before.users[user] ⊆ after.users[user], "Person verliert Rechte: " + user
for cap in NEW_CAPABILITIES:
    holders = roles_with(after, cap)
    assert holders ⊆ ALLOWED_ROLES[cap], "Neues Recht zu breit vergeben: " + cap
```

Umsetzung je Stack:

- **Symfony:** PHPUnit-Test mit Testdatenbank (Fixtures → Migration → Vergleich); zusätzlich ein Test,
  der jede Route des Datenschutzbereichs ohne Recht mit 403 erwartet.
- **WordPress:** WP-PHPUnit-Test: Capabilities der Rollen vor/nach Plugin-Aktivierung vergleichen;
  `current_user_can` je neuer Capability für Standardrollen prüfen.
- **Andere Stacks:** Snapshot als JSON-Datei im Testordner, Vergleich mit dem Ergebnis nach der Migration.

## Übersicht „Wer darf was“

- Matrix Rollen × Rechte mit Suche und Filtern (Bereich, Risiko, erneute Anmeldung nötig, protokolliert).
- Ansicht je Person: wirksame Rechte und ihre Herkunft (Rolle oder direkte Vergabe mit Datum).
- Ansicht je Recht: wer hat es, seit wann, über welche Rolle.
- Export der Übersicht als CSV für Prüfungen.
- Die Übersicht selbst braucht `permissions.read`; Ändern braucht `permissions.manage` mit erneuter Anmeldung.
- Die Daten der Übersicht kommen vom Server; der Client errechnet keine Rechte selbst.
