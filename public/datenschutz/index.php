<?php
declare(strict_types=1);
$configPath = dirname(__DIR__, 2) . '/private/impressum-data.php';
if (!is_file($configPath)) { http_response_code(503); header('Content-Type: text/plain; charset=utf-8'); exit('Die Datenschutzerklärung wird derzeit vorbereitet. Bitte versuchen Sie es später erneut.'); }
$data = require $configPath;
foreach (['name', 'address', 'email'] as $key) {
    if (!is_array($data) || !isset($data[$key]) || trim((string) $data[$key]) === '') {
        http_response_code(503); header('Content-Type: text/plain; charset=utf-8'); exit('Die Angaben zum Verantwortlichen sind noch nicht vollständig konfiguriert.');
    }
}
function privacy_escape(string $value): string { return htmlspecialchars($value, ENT_QUOTES | ENT_SUBSTITUTE, 'UTF-8'); }
?>
<!doctype html>
<html lang="de"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex, nofollow"><meta name="theme-color" content="#315d9b">
<title>Datenschutzerklärung – Wochenplan</title>
<style>
:root{font-family:system-ui,-apple-system,"Segoe UI",sans-serif;color:#26364a;background:#f7f8fc}
*{box-sizing:border-box}body{margin:0;line-height:1.65}header{background:#e8eef8;border-bottom:1px solid #d5deeb}
.wrap{width:min(820px,calc(100% - 32px));margin:auto}.top{padding:18px 0;display:flex;justify-content:space-between;align-items:center;gap:12px}
a{color:#315d9b}.brand{font-weight:800;color:#1d3557;text-decoration:none}.back{padding:8px 14px;border:1px solid #b9c8dc;border-radius:10px;background:white;text-decoration:none;font-weight:650}
main{padding:34px 0 56px}h1,h2{color:#172f50;line-height:1.25}section{background:white;border:1px solid #e0e6ef;border-radius:16px;padding:20px 22px;margin:16px 0}
footer{text-align:center;color:#718096;font-size:13px;padding:18px}@media(max-width:560px){.top{align-items:flex-start;flex-direction:column}section{padding:16px}}
</style></head><body>
<header><div class="wrap top"><a class="brand" href="/">Wochenplan</a><a class="back" href="/?edit=1">Zurück zum Editor</a></div></header>
<main class="wrap"><h1>Datenschutzerklärung</h1>
<section><h2>1. Verantwortlicher</h2><p><?= privacy_escape((string) $data['name']) ?><br><?= nl2br(privacy_escape((string) $data['address']), false) ?><br>E-Mail: <a href="mailto:<?= privacy_escape((string) $data['email']) ?>"><?= privacy_escape((string) $data['email']) ?></a></p></section>
<section><h2>2. Bereitstellung der Website und Server-Protokolle</h2>
<p>Beim Aufruf der Website werden technisch erforderliche Inhalte vom Webserver abgerufen. Dabei können in Server-Protokollen insbesondere IP-Adresse, Datum und Uhrzeit des Zugriffs, angeforderte Datei, übertragene Datenmenge, Referrer-URL, Browsertyp und Betriebssystem sowie Statusmeldungen verarbeitet werden.</p>
<p>Zweck ist die technische Bereitstellung, Stabilität und Sicherheit des Angebots. Rechtsgrundlage kann Art. 6 Abs. 1 lit. f DSGVO sein; das berechtigte Interesse liegt im sicheren und zuverlässigen Betrieb der Website.</p>
<p><strong>Hosting-Anbieter:</strong> Theory7 B.V., Buitenvaart 2110-11, 7905 SX Hoogeveen, Niederlande. Nach Angaben des Anbieters werden Websites und Hostingdaten auf eigenen Servern in den Niederlanden gespeichert; die Hardware befindet sich im BIT-Rechenzentrum in Ede. Weitere Informationen: <a href="https://www.theory7.net/de/datenschutz-und-sicherheit/" rel="noopener noreferrer">Datenschutz &amp; Sicherheit bei Theory7</a>.</p>
<p><strong>Speicherdauer der Server-Protokolle:</strong> Diese Angabe muss vor Veröffentlichung anhand einer Bestätigung des Hosting-Anbieters ergänzt werden. Die Backup-Aufbewahrung ist nicht mit der Speicherdauer von Server-Protokollen gleichzusetzen.</p>
<p>Theory7 gibt an, für Hostingdaten als Auftragsverarbeiter tätig zu sein und einen Auftragsverarbeitungsvertrag bereitzustellen. Einzelheiten zu Unterauftragsverarbeitern und möglichen Verarbeitungen außerhalb des EWR sind anhand der aktuellen Provider-Unterlagen zu prüfen.</p></section>
<section><h2>3. Verarbeitung von Wochenplandaten</h2>
<p>Die Anwendung verarbeitet die von Nutzenden ausgewählten oder eingegebenen JSON-Dateien grundsätzlich direkt im Browser. Die Anwendung überträgt diese JSON-Dateien nicht an einen Anwendungsserver.</p>
<p>Wenn eine lokale Speicherung verwendet wird, werden Arbeitsstände im Speicher des jeweiligen Browsers (IndexedDB) auf dem verwendeten Gerät abgelegt. Für die Übergabe von Planungsdaten zwischen Editor und Anzeige nutzt die Anwendung außerdem den lokalen Speicher (localStorage). Diese Daten werden nicht automatisch auf andere Geräte übertragen. Nutzende können Website- bzw. Browserdaten löschen; dadurch können lokale Arbeitsstände verloren gehen. Eine Sicherung kann über die Exportfunktion als JSON-Datei erstellt werden.</p></section>
<section><h2>4. Lokaler Speicher und technisch notwendige Funktionen</h2>
<p>Die Anwendung verwendet IndexedDB und localStorage, um ausdrücklich gewünschte Funktionen wie das Speichern von Arbeitsständen und die Übergabe von Planungsdaten zwischen Editor und Anzeige bereitzustellen. Ein Service Worker speichert außerdem gleichursprüngliche Anwendungsdateien für die Offline-Funktion im Cache des Browsers. Diese Speicherungen verbleiben auf dem jeweiligen Gerät und können über die Browser- bzw. Website-Dateneinstellungen entfernt werden.</p>
<p>Nach aktuellem Projektstand werden keine Analyse- oder Werbe-Tracker eingebunden. Die konkrete rechtliche Einordnung der einzelnen Speicherzugriffe, insbesondere nach § 25 TDDDG, ist vor Veröffentlichung zu prüfen.</p></section>
<section><h2>5. Empfänger und Drittlandübermittlung</h2>
<p>Die JSON-Dateien werden nicht an Dritte oder an einen Anwendungsserver übermittelt. Beim technischen Hosting verarbeitet der Hosting-Anbieter die für die Auslieferung der Website erforderlichen Verbindungsdaten. Angaben zu möglichen Unterauftragnehmern und Drittlandübermittlungen sind anhand der Provider-Unterlagen zu ergänzen.</p></section>
<section><h2>6. Rechte betroffener Personen</h2>
<p>Betroffene Personen haben im Rahmen der gesetzlichen Voraussetzungen insbesondere Rechte auf Auskunft, Berichtigung, Löschung, Einschränkung der Verarbeitung, Datenübertragbarkeit und Widerspruch. Außerdem besteht das Recht, sich bei einer Datenschutz-Aufsichtsbehörde zu beschweren.</p>
<p>Anfragen können an die oben genannte Kontaktadresse gerichtet werden.</p></section>
<section><h2>7. Aktualität</h2><p>Diese Datenschutzerklärung muss vor Veröffentlichung anhand der tatsächlich eingesetzten Hosting-, Speicher- und technischen Dienste überprüft und bei Änderungen aktualisiert werden.</p></section>
</main><footer class="wrap"><a href="/impressum/">Impressum</a></footer></body></html>