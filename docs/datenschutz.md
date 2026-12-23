# Datenschutz und Datensicherheit bei Wochenplan

## 1. Geltungsbereich

Diese Hinweise beschreiben die Datenverarbeitung durch die Anwendung **Wochenplan** (Viewer und Editor) in der hier veröffentlichten Version. Sie richten sich insbesondere an Personen und Unternehmen, die betriebliche Wochen- und Einsatzplandaten mit der Anwendung bearbeiten.

Diese Hinweise sind eine technische Beschreibung der Anwendung. Sie ersetzen keine vollständige Datenschutzerklärung des Website-Betreibers nach DSGVO. Angaben zum Verantwortlichen, zum Hosting-Anbieter, zu Server-Logfiles, Speicherdauern und Kontaktmöglichkeiten müssen vom Betreiber der Website anhand der tatsächlichen Hosting-Konfiguration ergänzt und geprüft werden.

## 2. Grundprinzip: lokale Verarbeitung

Wochenplan verarbeitet die geöffneten JSON-Daten im Browser des verwendeten Geräts. Die Anwendung enthält nach Prüfung des Quellcodes keine Funktion, die ausgewählte oder bearbeitete Wochenplan-JSON-Dateien an einen Anwendungsserver hochlädt.

Die Anwendung benötigt für die Nutzung:
- kein Benutzerkonto,
- keine Anmeldung,
- keine Übermittlung der Planinhalte an einen Wochenplan-Cloud-Dienst,
- keine automatische Cloud-Synchronisierung zwischen Geräten.

**Wichtig:** Das bedeutet nicht, dass beim Aufruf der Website keinerlei technische Daten übertragen werden. Beim Laden der Anwendung werden die benötigten Programmdateien vom Webserver abgerufen. Der Webserver und der Hosting-Anbieter können dabei technische Verbindungsdaten verarbeiten (siehe Abschnitt 7).

## 3. Welche Daten werden lokal verarbeitet und gespeichert?

Je nach Nutzung können folgende Daten im Browser gespeichert werden:

- **Wochenplan-Inhalte:** Aufgaben, Arbeitsbereiche, Zeitfenster, Schichten, Zielbild-Codes und Zielbild-Beschreibungen aus der geöffneten JSON-Datei.
- **Lokale Versionen im Editor:** Der Editor speichert Versionen in der IndexedDB-Datenbank des Browsers.
- **Viewer-Daten:** Der Viewer speichert den geöffneten Wochenplan sowie den ausgewählten Wochentag im localStorage.
- **Übergabe zwischen Viewer und Editor:** Die Datenübergabe erfolgt lokal über den Web Storage desselben Browser-Profils.

Die Speicherung ist an den jeweiligen Browser und dessen Website-Speicher auf dem jeweiligen Gerät gebunden. Sie wird durch die Anwendung nicht auf andere Geräte übertragen.

## 4. Keine Verschlüsselung durch die Anwendung

Die Anwendung verschlüsselt die gespeicherten Wochenplan-Daten nicht zusätzlich. IndexedDB und localStorage sind lokale Browser-Speicher, aber kein Tresor und keine Zugriffskontrolle für vertrauliche Unternehmensdaten.

Personen mit entsprechendem Zugriff auf das Gerät oder das Browser-Profil – beispielsweise Geräteadministratoren oder andere Nutzer eines gemeinsam verwendeten Benutzerkontos – können unter Umständen auf lokal gespeicherte Daten zugreifen.

Unternehmen sollten deshalb insbesondere:
- nur verwaltete und durch Gerätesperre geschützte Geräte verwenden,
- die geltenden Vorgaben für Geräteverschlüsselung und Benutzerkonten einhalten,
- Geräte nicht gemeinsam mit unberechtigten Personen verwenden,
- vor dem Einsatz prüfen, ob die Speicherung betrieblicher Daten im Browserprofil nach den internen IT-Richtlinien zulässig ist.

## 5. Export, Sicherung und Löschung

Über die Exportfunktion können Wochenplandaten als JSON-Datei auf das Gerät heruntergeladen werden. Diese Datei liegt anschließend außerhalb des lokalen Browser-Speichers und unterliegt den Speicher- und Sicherungsregeln des Geräts beziehungsweise des Unternehmens.

Das Löschen von Website- oder Browserdaten kann lokal gespeicherte Wochenpläne und Versionen entfernen. Auch das Entfernen der PWA oder Änderungen am Browser können den Zugriff auf lokale Daten beeinflussen. Eine Wiederherstellung durch den Betreiber ist nicht möglich, wenn keine separate Sicherung vorhanden ist.

Wichtige Daten sollten deshalb regelmäßig über **„JSON herunterladen“** exportiert und ausschließlich an einem vom Unternehmen freigegebenen Speicherort gesichert werden. JSON-Dateien können vertrauliche betriebliche Informationen enthalten und müssen entsprechend geschützt werden.

## 6. Offline-Nutzung und technische App-Dateien

Wochenplan verwendet einen Service Worker, um benötigte Anwendungsressourcen für die Offline-Nutzung zwischenzuspeichern. Der Service Worker verarbeitet nur GET-Anfragen derselben Herkunft (Origin). Die lokal geöffneten JSON-Dateien werden dadurch nicht als Anwendungsdaten an den Webserver übertragen.

Nach dem ersten erfolgreichen Laden kann die Anwendung grundlegende Funktionen auch ohne Internetverbindung bereitstellen. Die tatsächliche Verfügbarkeit hängt unter anderem vom Browser, dessen Speicherverwaltung und den Geräteeinstellungen ab.

## 7. Technische Daten beim Website-Aufruf

Unabhängig von der lokalen Datenverarbeitung stellt der Browser beim Aufruf von Balmistan eine Verbindung zum Webserver her. Dabei können – abhängig von der Konfiguration des Hosting-Anbieters – technische Daten wie IP-Adresse, Zeitpunkt der Anfrage, angeforderte Ressource, übertragene Datenmenge, Referrer und Informationen zum verwendeten Browser verarbeitet oder in Server-Logfiles gespeichert werden.

Ob, in welchem Umfang und wie lange solche Daten gespeichert werden, lässt sich nicht allein aus dem Anwendungscode ableiten. Dafür sind die tatsächlichen Einstellungen und Vertragsbedingungen des Hosting-Anbieters maßgeblich. Diese Angaben müssen in der vollständigen Datenschutzerklärung des Website-Betreibers ergänzt werden.

## 8. Einsatz mit betrieblichen oder personenbezogenen Daten

Ob Wochenplan in einem Unternehmen eingesetzt werden darf, entscheidet das jeweilige Unternehmen. Vor dem produktiven Einsatz sollte die zuständige IT- oder Datenschutzstelle insbesondere prüfen:

- ob die lokale Speicherung im Browser auf dem betreffenden Gerät erlaubt ist,
- ob die geplanten Inhalte vertrauliche oder personenbezogene Daten enthalten,
- ob Geräteschutz, Benutzerkonten und Backups den betrieblichen Vorgaben entsprechen,
- ob der Export von JSON-Dateien auf dem Gerät beziehungsweise in freigegebene Speicherorte zulässig ist.

Es sollten nur Daten eingetragen werden, deren Verarbeitung mit den internen Richtlinien und den geltenden Datenschutzvorgaben vereinbar ist. Für besonders schutzbedürftige Daten ist vorab eine ausdrückliche Freigabe des Unternehmens erforderlich.

## 9. Änderungen und Kontakt

Diese technischen Hinweise müssen aktualisiert werden, wenn sich die Datenverarbeitung der Anwendung oder die Hosting-Konfiguration ändert. Für Fragen zur Verarbeitung durch den Website-Betreiber sind dessen vollständige Datenschutzerklärung und die dort genannten Kontaktangaben maßgeblich.
