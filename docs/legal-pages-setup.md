# Impressum und Datenschutzerklärung konfigurieren

Die Seiten für Impressum und Datenschutzerklärung sind statische HTML-Dateien. Sie funktionieren auf gewöhnlichem Webhosting und benötigen weder PHP noch eine zusätzliche Datei außerhalb des Webroots.

## Dateien

- `public/impressum/index.html` – Impressum
- `public/datenschutz/index.html` – Datenschutzerklärung

Vite übernimmt beide Seiten beim Build nach `dist/impressum/index.html` und `dist/datenschutz/index.html`. Die URLs bleiben:

- `/impressum/`
- `/datenschutz/`

## Eigene Installation vorbereiten

Vor der Veröffentlichung müssen die Platzhalter in beiden HTML-Dateien ersetzt werden:

- vollständiger Name und ladungsfähige Anschrift der verantwortlichen Person bzw. des Anbieters
- Kontakt-E-Mail-Adresse
- Name und Anschrift des tatsächlich verwendeten Hosting-Anbieters
- Link zu dessen Datenschutzhinweisen
- tatsächliche Speicherdauer der Server-Protokolle
- Angaben zur Auftragsverarbeitung, zu Unterauftragnehmern und zu möglichen Drittlandübermittlungen anhand der Provider-Unterlagen

Die Angaben sind installationsabhängig. Theory7 ist nur ein mögliches Hosting-Unternehmen und darf nicht als allgemeiner Standard für andere Installationen übernommen werden.

## Persönliche Daten und GitHub

Die Platzhalter werden für die öffentliche Open-Source-Version im Repository belassen. Betreiber einer eigenen Installation tragen ihre Daten in ihrer lokalen Arbeitskopie ein und veröffentlichen die fertigen Seiten mit ihrem eigenen Deployment. Persönliche Angaben sollten nicht in öffentliche Commits oder Pull Requests aufgenommen werden.

Für die eigene Website kann die lokale Änderung vor dem Build vorgenommen werden. Wer Änderungen am Projektcode einreichen möchte, muss die Platzhalter-Version ohne persönliche Angaben committen.

## Wichtig

Die Seiten sind Vorlagen und keine Rechtsberatung. Vor der Veröffentlichung müssen die Angaben und die rechtliche Anwendbarkeit anhand des konkreten Angebots und Hostings geprüft werden. Die Datenschutzerklärung darf insbesondere keine pauschalen Aussagen enthalten, die beim tatsächlich verwendeten Hosting nicht zutreffen.
