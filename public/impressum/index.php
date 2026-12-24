<?php
declare(strict_types=1);
$configPath = dirname(__DIR__, 2) . '/private/impressum-data.php';
if (!is_file($configPath)) { http_response_code(503); header('Content-Type: text/plain; charset=utf-8'); exit('Das Impressum wird derzeit vorbereitet. Bitte versuchen Sie es später erneut.'); }
$data = require $configPath;
foreach (['name', 'address', 'email'] as $key) {
    if (!is_array($data) || !isset($data[$key]) || trim((string) $data[$key]) === '') {
        http_response_code(503); header('Content-Type: text/plain; charset=utf-8'); exit('Das Impressum ist noch nicht vollständig konfiguriert.');
    }
}
function legal_escape(string $value): string { return htmlspecialchars($value, ENT_QUOTES | ENT_SUBSTITUTE, 'UTF-8'); }
?>
<!doctype html>
<html lang="de"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex, nofollow"><meta name="theme-color" content="#315d9b">
<title>Impressum – Wochenplan</title>
<style>
:root{font-family:system-ui,-apple-system,"Segoe UI",sans-serif;color:#26364a;background:#f7f8fc}
*{box-sizing:border-box}body{margin:0;line-height:1.65}header{background:#e8eef8;border-bottom:1px solid #d5deeb}
.wrap{width:min(760px,calc(100% - 32px));margin:auto}.top{padding:18px 0;display:flex;justify-content:space-between;align-items:center;gap:12px}
a{color:#315d9b}.brand{font-weight:800;color:#1d3557;text-decoration:none}.back{padding:8px 14px;border:1px solid #b9c8dc;border-radius:10px;background:white;text-decoration:none;font-weight:650}
main{padding:34px 0 56px}h1{color:#172f50;line-height:1.2}section{background:white;border:1px solid #e0e6ef;border-radius:16px;padding:22px;margin:18px 0}
footer{text-align:center;color:#718096;font-size:13px;padding:18px}@media(max-width:560px){.top{align-items:flex-start;flex-direction:column}section{padding:17px}}
</style></head><body>
<header><div class="wrap top"><a class="brand" href="/">Wochenplan</a><a class="back" href="/?edit=1">Zurück zum Editor</a></div></header>
<main class="wrap"><h1>Impressum</h1>
<section><h2>Angaben zum Anbieter</h2><p><strong>Verantwortlich für dieses Angebot:</strong></p>
<p><?= legal_escape((string) $data['name']) ?><br><?= nl2br(legal_escape((string) $data['address']), false) ?></p>
<p><strong>Kontakt:</strong><br>E-Mail: <a href="mailto:<?= legal_escape((string) $data['email']) ?>"><?= legal_escape((string) $data['email']) ?></a></p></section>
<section><h2>Hinweis zum Projekt</h2><p>Wochenplan ist ein kostenloses Open-Source-Projekt. Die Anwendung dient der lokalen Erstellung, Bearbeitung und Anzeige von Wochenplandaten.</p></section>
</main><footer class="wrap"><a href="/datenschutz/">Datenschutzerklärung</a></footer></body></html>