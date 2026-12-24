# Impressum und Datenschutzerklärung konfigurieren

Die Seiten für Impressum und Datenschutzerklärung sind statische HTML-Dateien. Sie funktionieren auf gewöhnlichem Webhosting und benötigen weder PHP noch eine zusätzliche Datei außerhalb des Webroots.

## Dateien

- `public/impressum/index.html` – Impressum
- `public/datenschutz/index.html` – Datenschutzerklärung

Vite übernimmt beide Seiten beim Build nach `dist/impressum/index.html` und `dist/datenschutz/index.html`. Die URLs bleiben:

- `/impressum/`
- `/datenschutz/`

## Persönliche Angaben und GitHub Actions

Die öffentliche Repository-Version enthält Platzhalter für die persönlichen Angaben. Für den Build der eigenen Website werden diese Angaben über GitHub Actions Repository Secrets eingesetzt. Die folgenden fünf Secrets sind für einen Produktions-Build auf `main` erforderlich:

- `LEGAL_NAME`
- `LEGAL_STREET`
- `LEGAL_POSTAL_CITY`
- `LEGAL_COUNTRY`
- `LEGAL_EMAIL`

Die Werte gehören ausschließlich in **Settings → Secrets and variables → Actions → Repository secrets**, nicht in HTML-Dateien, Quellcode, Commits oder Pull Requests. Wenn eines dieser Secrets bei einem Push auf `main` fehlt, schlägt der Build absichtlich fehl, statt eine Seite mit persönlichen Platzhaltern zu veröffentlichen.

## Hosting-Datenschutz

Diese Installation verwendet Theory7 als Hosting-Anbieter. Die Datenschutzerklärung verlinkt deshalb direkt auf die offiziellen, vom Anbieter gepflegten Informationen:

[Datenschutz und Sicherheit – Theory7](https://www.theory7.net/de/datenschutz-und-sicherheit/)

So werden Angaben zu Sicherheitsmaßnahmen, Unterauftragsverarbeitern und möglichen Datenübermittlungen nicht aus einer möglicherweise veralteten Kopie übernommen. Die konkrete Speicherdauer von Server-Protokollen wird in dieser Vorlage nicht behauptet; sie sollte bei Bedarf direkt anhand der für den eigenen Vertrag geltenden Angaben von Theory7 geklärt werden.

## Wichtig

Die Seiten sind Vorlagen und keine Rechtsberatung. Vor der Veröffentlichung müssen die Angaben und die rechtliche Anwendbarkeit anhand des konkreten Angebots und Hostings geprüft werden. Die Datenschutzerklärung muss außerdem aktualisiert werden, wenn sich die tatsächliche Verarbeitung durch die Anwendung ändert.
