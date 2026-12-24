# Serverkonfiguration für Impressum und Datenschutzerklärung

Persönliche Angaben werden ausschließlich auf dem Hosting-Server gespeichert. Diese Datei wird nicht in GitHub eingecheckt.

## Serverstruktur

Lege den privaten Ordner neben public_html an:

- ~/private/impressum-data.php — persönliche Angaben
- ~/public_html/impressum/index.php — aus dem Build ausgelieferte PHP-Seite
- ~/public_html/datenschutz/index.php — aus dem Build ausgelieferte PHP-Seite

Die PHP-Seiten lesen die private Datei über dirname(__DIR__, 2) . '/private/impressum-data.php'.

## Private Datei auf Theory7

Erstelle ~/private/impressum-data.php direkt per SSH oder SFTP. Verwende folgendes Schema und ersetze die Beispielwerte lokal auf dem Server:

    <?php
    return [
        'name' => 'Vollständiger Name',
        'address' => "Straße Hausnummer\nPLZ Ort\nDeutschland",
        'email' => 'kontakt@example.org',
    ];

Schütze Ordner und Datei mit diesen Berechtigungen:

    mkdir -p ~/private
    chmod 700 ~/private
    chmod 600 ~/private/impressum-data.php

Der Ordner liegt außerhalb von public_html und wird daher nicht direkt über HTTP ausgeliefert. Die PHP-Seiten maskieren die Werte bei der HTML-Ausgabe.

## Vor dem Deployment

1. Prüfe, dass PHP für die Domain aktiviert ist. Theory7 unterstützt PHP im Webhosting.
2. Lege die private Datei an und prüfe die Dateiberechtigungen.
3. Erstelle und teste den Build.
4. Lade den Inhalt von dist/ auf den Server hoch.
5. Prüfe /impressum/ und /datenschutz/ im Browser.
6. Künftige Deployments dürfen ~/private/impressum-data.php nicht löschen oder überschreiben, da die Datei außerhalb von public_html liegt.

Die Datenschutzerklärung bleibt ein Entwurf, bis insbesondere die Speicherdauer der Server-Protokolle und die Hosting-Unterlagen geprüft und ergänzt wurden.
