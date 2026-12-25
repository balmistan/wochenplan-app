# Impressum und Datenschutzerklärung konfigurieren

Die Seiten für Impressum und Datenschutzerklärung sind statische HTML-Dateien. Sie funktionieren auf gewöhnlichem Webhosting und benötigen weder PHP noch eine zusätzliche Datei außerhalb des Webroots.

## Dateien

- `public/impressum/index.html` – Impressum
- `public/datenschutz/index.html` – Datenschutzerklärung

Vite übernimmt beide Seiten beim Build nach `dist/impressum/index.html` und `dist/datenschutz/index.html`. In der offiziellen Installation unter `balmistan.de/editor/` sind sie erreichbar unter:

- `/editor/impressum/`
- `/editor/datenschutz/`

## Persönliche Angaben und GitHub Actions

Die öffentliche Repository-Version enthält Platzhalter für die persönlichen Angaben. Für den Build der eigenen Website werden diese Angaben über GitHub Actions Repository Secrets eingesetzt. Die folgenden fünf Secrets sind für einen Produktions-Build auf `main` erforderlich:

- `LEGAL_NAME`
- `LEGAL_STREET`
- `LEGAL_POSTAL_CITY`
- `LEGAL_COUNTRY`
- `LEGAL_EMAIL`

Die Werte gehören ausschließlich in **Settings → Secrets and variables → Actions → Repository secrets**, nicht in HTML-Dateien, Quellcode, Commits oder Pull Requests. Wenn eines dieser Secrets bei einem Push auf `main` fehlt, schlägt der Build absichtlich fehl, statt eine Seite mit persönlichen Platzhaltern zu veröffentlichen.

## Hosting-Datenschutz

Die Repository-Vorlage enthält Platzhalter für den Namen des Hosting-Anbieters und den Link zu dessen Datenschutzerklärung. Wer die Anwendung selbst hostet, ersetzt diese Angaben in `public/datenschutz/index.html` durch die Daten des tatsächlich verwendeten Anbieters.

Für die offizielle Installation auf `balmistan.de` setzt der GitHub-Actions-Build auf `main` automatisch **Theory7 B.V.** und den Link zu den offiziellen Datenschutzinformationen ein. Diese Angaben werden nicht in die öffentliche Repository-Vorlage übernommen.

Die Speicherdauer von Server-Protokollen muss anhand der Angaben und Vereinbarungen mit dem jeweils eingesetzten Hosting-Anbieter geprüft werden; es wird keine pauschale Frist vorgegeben.

## Wichtig

Die Seiten sind Vorlagen und keine Rechtsberatung. Vor der Veröffentlichung müssen die Angaben und die rechtliche Anwendbarkeit anhand des konkreten Angebots und Hostings geprüft werden. Die Datenschutzerklärung muss außerdem aktualisiert werden, wenn sich die tatsächliche Verarbeitung durch die Anwendung ändert.
