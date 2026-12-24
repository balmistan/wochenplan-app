# Server-Konfiguration für Impressum und Datenschutzerklärung

Die persönlichen Angaben werden ausschließlich auf dem Hosting-Server gespeichert. Diese Datei wird nicht in GitHub eingecheckt.

## Serverstruktur

Lege den privaten Ordner neben public_html an:

- ~/private/impressum-data.php — private Angaben
- ~/public_html/impressum/index.php — aus dem Build ausgelieferte PHP-Seite
- ~/public_html/datenschutz/index.php — aus dem Build ausgelieferte PHP-Seite

Die PHP-Seiten lesen die private Datei über dirname(__DIR__, 2) . '/private/impressum-data.php'.

## Private Datei auf Theory7

Erstelle ~/private/impressum-data.php direkt per SSH/SFTP. Schema (Beispielwerte lokal ersetzen):

    <?php
    return [
        'name' => 'Vollständiger Name',
        'address' => "Straße Hausnummer\nPLZ Ort\nDeutschland",
        'email' => 'kontakt@example.org',
    ];

Proteggi cartella e file con:

    mkdir -p ~/private
    chmod 700 ~/private
    chmod 600 ~/private/impressum-data.php

La cartella è fuori da public_html e non viene servita via HTTP. Le pagine PHP applicano escaping HTML ai valori.

## Prima del deploy

1. Verifica che PHP sia attivo per il dominio (Theory7 supporta PHP nel webhosting).
2. Crea il file privato e verifica i permessi.
3. Crea e testa la build.
4. Carica il contenuto di dist/ sul server.
5. Verifica /impressum/ e /datenschutz/ nel browser.
6. I deploy futuri non devono eliminare o sovrascrivere ~/private/impressum-data.php, perché è fuori da public_html.

La Datenschutzerklärung resta una bozza finché non viene verificata e completata in particolare la durata di conservazione dei log del server e la documentazione del provider.
