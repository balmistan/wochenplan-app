# Bedienungsanleitung – Wochenplan-Editor

Diese Anleitung beschreibt die Bedienung des Wochenplan-Editors. Sie richtet sich an Anwenderinnen und Anwender, die vorhandene Wochenplan-JSON-Dateien öffnen, anpassen, prüfen und wieder exportieren möchten.

## Inhaltsverzeichnis

1. [Editor öffnen und Überblick](#1-editor-öffnen-und-überblick)
2. [Datei öffnen und Beispieldaten laden](#2-datei-öffnen-und-beispieldaten-laden)
3. [Allgemeine Daten ändern](#3-allgemeine-daten-ändern)
4. [Wochentag und Tabelle auswählen](#4-wochentag-und-tabelle-auswählen)
5. [Tabelleninformationen verstehen](#5-tabelleninformationen-verstehen)
6. [Aufgaben anzeigen und bearbeiten](#6-aufgaben-anzeigen-und-bearbeiten)
7. [Zeilen hinzufügen und entfernen](#7-zeilen-hinzufügen-und-entfernen)
8. [Zielbilder bearbeiten](#8-zielbilder-bearbeiten)
9. [Speichern, Versionen und Export](#9-speichern-versionen-und-export)
10. [JSON direkt bearbeiten](#10-json-direkt-bearbeiten)
11. [Visualisierung und Druck](#11-visualisierung-und-druck)
12. [Datenspeicherung und Datensicherung](#12-datenspeicherung-und-datensicherung)
13. [Fehlerbehebung](#13-fehlerbehebung)
14. [Technischer Anhang: JSON-Struktur](#14-technischer-anhang-json-struktur)

---

## 1. Editor öffnen und Überblick

Der Editor wird über den URL-Parameter `?edit=1` aufgerufen. Beispiel:

```text
https://example.com/?edit=1
```

Die genaue Adresse hängt davon ab, unter welcher Domain die Anwendung bereitgestellt wird.

Der Editor ist in mehrere Arbeitsbereiche gegliedert:

- **Hilfe und Anleitung:** kurze Arbeitsschritte und ausführlichere Erläuterungen.
- **Dateiverwaltung:** JSON-Datei auswählen oder Beispieldaten laden.
- **Meine Dateien:** bereits lokal gespeicherte Versionen öffnen oder löschen.
- **Allgemeine Daten:** Angaben wie Version und Arbeitsort pflegen.
- **Wochentag und Tabelle:** den zu bearbeitenden Planabschnitt auswählen.
- **Tabellenansicht:** Aufgaben einer Tabelle anzeigen und eine Zeile zur Bearbeitung auswählen.
- **Bearbeitungsbereiche:** ausgewählte Aufgabe beziehungsweise Zielbild ändern.
- **JSON direkt bearbeiten:** Daten bei Bedarf auf Rohdatenebene anpassen.

Die Oberfläche ist für die Bedienung auf Desktop- und Mobilgeräten ausgelegt. Auf kleineren Bildschirmen können Bereiche untereinander angeordnet sein.

## 2. Datei öffnen und Beispieldaten laden

### Eigene JSON-Datei öffnen

1. Im Bereich **Datei öffnen** die Schaltfläche **JSON-Datei auswählen** betätigen.
2. Die gewünschte JSON-Datei auf dem Gerät auswählen.
3. Der Editor prüft die Datenstruktur und übernimmt gültige Daten.
4. Die geöffnete Datei wird im lokalen Versionsspeicher abgelegt und erscheint anschließend unter **Meine Dateien**.

Wenn die Datei nicht gelesen oder geprüft werden kann, zeigt der Statusbereich eine Fehlermeldung. Die bisher geöffneten Daten werden dadurch nicht absichtlich ersetzt.

### Beispieldaten laden

Mit **Beispiel laden** werden die im Projekt enthaltenen Beispieldaten geöffnet. Das ist sinnvoll, um Funktionen auszuprobieren, ohne eine eigene Datei zu verändern.

Das Laden des Beispiels legt noch keine neue gespeicherte Version an. Erst **Lokal speichern** legt einen neuen lokalen Versionsstand an.

## 3. Allgemeine Daten ändern

Im Bereich **Allgemeine Daten** können die allgemeinen Angaben des Plans bearbeitet werden, insbesondere:

- **Version:** Kennzeichnung beziehungsweise Versionsangabe des Wochenplans.
- **Arbeitsort:** allgemeine Bezeichnung des Arbeitsortes oder Einsatzbereichs.

Änderungen werden unmittelbar in den aktuell bearbeiteten Datenbestand übernommen. Sie sind damit noch nicht dauerhaft als neue lokale Version gesichert. Dazu anschließend **Lokal speichern** verwenden oder die Daten als JSON herunterladen.

Im JSON-Dokument lautet der Schlüssel für den Arbeitsort `arbeit-ort`. Ältere Dateien mit dem früheren Schlüssel `bahnhof_ort` werden beim Einlesen in das aktuelle Feld überführt.

## 4. Wochentag und Tabelle auswählen

Zuerst im Auswahlfeld **Wochentag** den gewünschten Tag wählen. Danach im Auswahlfeld **Tabelle** die passende Tabelle dieses Tages auswählen.

Der Editor unterstützt die sieben Tages-Schlüssel:

- Montag
- Dienstag
- Mittwoch
- Donnerstag
- Freitag
- Samstag
- Sonntag

Es werden nur Tage angeboten, für die im geöffneten Dokument Tabellendaten vorhanden sind.

### Tabelle hinzufügen

Mit **Tabelle hinzufügen** wird nach der aktuell ausgewählten Tabelle eine neue Tabelle eingefügt. Sie erhält eine vorbereitete Informationszeile und eine leere Aufgabenzeile.

### Tabelle löschen

Eine Tabelle kann entfernt werden, wenn für den ausgewählten Tag noch mindestens eine weitere Tabelle vorhanden ist. Beim Löschen gehen alle Aufgaben und Tabelleninformationen dieser Tabelle verloren. Deshalb wird der Vorgang vorher bestätigt.

Die letzte Tabelle eines Tages kann nicht gelöscht werden.

## 5. Tabelleninformationen verstehen

Eine Tabelle kann eine Informationszeile enthalten. Sie beginnt im JSON-Datensatz mit dem Text `INFO `.

Die Informationszeile enthält zwei Bestandteile, die durch einen Doppelpunkt getrennt werden:

- **Kommentar:** der Teil vor dem Doppelpunkt. Er dient der internen Kennzeichnung und wird nicht als Tabellenbeschreibung angezeigt.
- **Beschreibung:** der Teil nach dem Doppelpunkt. Er wird in der Tabellenansicht und in der Tabellenauswahl verwendet.

Beispiel:

```text
INFO MONTAG TABELLE 1 : Frühschicht
```

In diesem Beispiel ist `INFO MONTAG TABELLE 1` der Kommentar und `Frühschicht` die sichtbare Beschreibung.

Beim Bearbeiten darauf achten, den Doppelpunkt als Trennzeichen beizubehalten. Die Beschreibung sollte kurz und eindeutig sein, damit Tabellen in der Auswahl leicht unterschieden werden können.

## 6. Aufgaben anzeigen und bearbeiten

Die Tabellenansicht zeigt die Aufgaben des ausgewählten Tages und der ausgewählten Tabelle. Eine Zeile durch Anklicken auswählen. Anschließend wird das Bearbeitungsformular für diese Aufgabe geöffnet.

Die Felder haben folgende Bedeutung:

| Feld | Bedeutung |
| --- | --- |
| **Ort / Bereich** | Ort, Bereich oder Position, zu der die Aufgabe gehört. |
| **Aufgabe / Beschreibung** | Bezeichnung oder Beschreibung der auszuführenden Aufgabe. |
| **Uhrzeit** | Zeitfenster der Aufgabe, zum Beispiel `06:00-07:00`. |
| **Farbe** | Darstellungsfarbe des Zeitfensters. |
| **Schicht** | Zugehörige Schicht oder weitere Kennzeichnung. |
| **Aufgabencode** | Code, der der Aufgabe zugeordnet ist; kann mit Zielbild-Daten verknüpft sein. |

### Farben

Im Editor stehen diese Farbwerte zur Verfügung:

| Gespeicherter Wert | Anzeige |
| --- | --- |
| `blue` | Blau |
| `green` | Grün |
| `orange` | Orange |
| `violet` | Violett |
| `black` | Schwarz |

Die Farbwerte werden im JSON in englischer Schreibweise gespeichert. Die Benutzeroberfläche zeigt die deutschen Farbnamen.

### Zeitfenster

Die Uhrzeit wird als Text eingegeben. Ein Zeitbereich kann beispielsweise als `06:00-07:00` eingetragen werden. In der Tabellenansicht wird ein Bereich mit Trennstrich auf zwei Zeilen dargestellt.

Nach einer Änderung wird die Tabellenansicht aktualisiert. Der Statusbereich weist darauf hin, dass die Änderung noch nicht lokal gespeichert wurde.

## 7. Zeilen hinzufügen und entfernen

Eine Aufgabe auswählen, um die zugehörigen Zeilenaktionen zu verwenden.

- **Oberhalb einfügen:** erstellt eine neue leere Aufgabenzeile direkt vor der ausgewählten Zeile.
- **Unterhalb einfügen:** erstellt eine neue leere Aufgabenzeile direkt nach der ausgewählten Zeile.
- **Entfernen:** löscht die ausgewählte Aufgabe nach einer Bestätigung.

Neue Aufgabenzeilen werden mit leeren Textfeldern und der Standardfarbe Blau angelegt. Die Felder anschließend vollständig ausfüllen.

**Wichtig:** Die letzte verbleibende Aufgabe einer Tabelle kann nicht entfernt werden. Zuerst eine weitere Aufgabe hinzufügen, wenn die bisherige letzte Aufgabe ersetzt werden soll.

### Mehrzeilige Bereiche

Das Feld **Ort / Bereich** unterstützt im Datenformat einen Zeilenabstand-Marker. Ein Wert wie `Bereich A*2` bedeutet, dass die Orts-/Bereichszelle über zwei Aufgabenzeilen reicht. Entsprechend steht `*3` für drei Zeilen.

Der Marker gehört zur Datenstruktur. Beim normalen Bearbeiten sollte er nur geändert werden, wenn die Darstellung über mehrere Zeilen bewusst angepasst werden soll.

## 8. Zielbilder bearbeiten

Der Bereich **Zielbilder bearbeiten** enthält eine Übersicht der vorhandenen Zielbild-Codes. Die Tabelle dient als Vorschau.

### Eintrag auswählen und bearbeiten

1. In der Zielbild-Tabelle die gewünschte Zeile auswählen.
2. Das Bearbeitungsformular wird geöffnet.
3. Den Code oder die Beschreibungsfelder **BE1**, **BE2**, **BE3** und **BE4** bearbeiten.
4. Die Änderungen werden in den aktuellen Plan übernommen; anschließend lokal speichern oder exportieren.

Die vier BE-Felder sind getrennte Beschreibungsfelder eines Zielbild-Eintrags.

### Zielbild-Code suchen

Das Suchfeld filtert die Übersicht nach Zielbild-Code. So lassen sich Einträge auch in umfangreichen Listen schneller finden. Die Suche verändert die Daten nicht.

### Zielbild hinzufügen

Über die Hinzufügen-Funktion wird ein neuer Eintrag mit einem automatisch ermittelten freien numerischen Code und leeren BE-Feldern angelegt. Der neue Eintrag kann anschließend bearbeitet werden.

### Zielbild entfernen

Die Entfernen-Funktion löscht den ausgewählten Zielbild-Eintrag einschließlich seiner Beschreibungsfelder. Vor dem Entfernen prüfen, ob der Code noch von Aufgaben verwendet wird. Ein solcher Verweis sollte gegebenenfalls ebenfalls angepasst werden.

## 9. Speichern, Versionen und Export

Der Editor unterscheidet zwischen dem aktuellen Bearbeitungsstand, lokalen Versionen und einer exportierten JSON-Datei.

### Lokal speichern

**Lokal speichern** legt den aktuellen Datenbestand als neue Version im Browserspeicher an. Wenn keine Änderungen vorliegen, meldet der Editor, dass nichts zu speichern ist.

Nach erfolgreichem Speichern wird die neue Version in **Meine Dateien** angezeigt.

### Gespeicherte Version öffnen

Unter **Meine Dateien** eine Version auswählen und **Öffnen** betätigen. Der Editor lädt dann den zugehörigen Datenstand.

### Gespeicherte Version löschen

Mit **Löschen** kann eine lokale Version entfernt werden. Der Vorgang wird bestätigt. Das Löschen einer gespeicherten Version löscht nicht automatisch die aktuell geöffneten Daten im Editor.

### JSON herunterladen

**JSON herunterladen** exportiert den aktuellen Datenbestand als JSON-Datei. Der Export eignet sich als externe Sicherung oder zur Weitergabe an ein anderes Gerät.

Ein Download ist besonders wichtig, wenn die Daten langfristig erhalten bleiben sollen. Lokale Browserdaten sind kein Ersatz für ein separates Backup.

## 10. JSON direkt bearbeiten

Der JSON-Editor ist für fortgeschrittene Anwenderinnen und Anwender vorgesehen. Er erlaubt Änderungen direkt an der Datenstruktur.

1. Den JSON-Editor öffnen.
2. Den gewünschten Inhalt bearbeiten.
3. **JSON prüfen und übernehmen** betätigen.
4. Bei gültigen Daten übernimmt der Editor den geprüften Inhalt in die normale Bearbeitungsansicht.

Die Prüfung kontrolliert unter anderem, ob das Dokument ein JSON-Objekt ist, ob mindestens ein gültiger Wochentag vorhanden ist und ob Tageslisten, Tabellen, Zeilen und Aktivitätsfelder die erwartete Grundstruktur besitzen.

Bei ungültigem JSON oder einer nicht unterstützten Struktur wird eine Fehlermeldung angezeigt. Die Daten sollten vor größeren manuellen Änderungen extern gesichert werden.

## 11. Visualisierung und Druck

Mit **Visualisieren** wird der aktuelle Plan an die Wochenplan-Ansicht übergeben. So lässt sich das Ergebnis in der Darstellung des Viewers kontrollieren.

Vor dem Drucken empfiehlt sich eine Kontrolle der ausgewählten Tage, Tabellen, Zeitfenster, Farben und Zielbild-Codes. Die Druckfunktion und das endgültige Drucklayout hängen von der bereitgestellten Viewer-Version und dem verwendeten Browser ab. Vor dem produktiven Einsatz daher eine Testseite drucken und das A4-Ergebnis prüfen.

## 12. Datenspeicherung und Datensicherung

Die ausgewählte JSON-Datei wird im Browser verarbeitet. Die Anwendung lädt die ausgewählte Datei nicht als Arbeitsdatei auf einen App-Server hoch.

Lokal gespeicherte Versionen liegen im Browserspeicher (IndexedDB). Sie sind an den jeweiligen Browser und das jeweilige Gerät gebunden. Sie werden nicht automatisch auf andere Geräte übertragen.

**Wichtige Hinweise:**

- Browser- oder Website-Daten löschen kann auch lokal gespeicherte Versionen entfernen.
- Bei einem Geräte- oder Browserwechsel sind lokale Versionen nicht automatisch verfügbar.
- Vor dem Löschen von Browserdaten wichtige Pläne über **JSON herunterladen** exportieren.
- Externe Sicherungen getrennt vom Gerät aufbewahren.
- Nach dem Wiederherstellen einer JSON-Datei prüfen, ob die erwarteten Tage, Tabellen und Zielbild-Einträge vorhanden sind.

## 13. Fehlerbehebung

| Problem | Mögliche Ursache und Lösung |
| --- | --- |
| Eine JSON-Datei lässt sich nicht öffnen. | Prüfen, ob die Datei gültiges JSON enthält und die erwarteten Tages- und Tabellenstrukturen besitzt. |
| Es werden keine Tage zur Auswahl angeboten. | Prüfen, ob mindestens einer der unterstützten Tages-Schlüssel im JSON vorhanden ist und dessen Wert eine Tabellenliste ist. |
| Eine Tabelle erscheint nicht in der Auswahl. | Prüfen, ob der Tag eine nicht leere Tabellenliste enthält. Für eine eindeutige Auswahl eine Beschreibung in der INFO-Zeile ergänzen. |
| Die Beschreibung einer Tabelle ist leer. | In der Informationszeile den Text nach dem Doppelpunkt ergänzen. |
| Eine Aufgabe lässt sich nicht löschen. | Die letzte verbleibende Aufgabe einer Tabelle ist geschützt. Zuerst eine weitere Aufgabe anlegen. |
| Ein Zielbild-Code kann nicht übernommen werden. | Prüfen, ob der Code bereits vorhanden ist. Doppelte Zielbild-Codes sind nicht zulässig. |
| Eine Änderung ist nach erneutem Öffnen nicht mehr vorhanden. | Prüfen, ob nach der Änderung **Lokal speichern** verwendet wurde oder ob eine JSON-Datei heruntergeladen wurde. |
| Eine lokale Version fehlt. | Prüfen, ob derselbe Browser und dasselbe Gerät verwendet werden und ob Website-/Browserdaten gelöscht wurden. |

Wenn ein Fehler weiterhin auftritt, die betroffene JSON-Datei zunächst als Kopie sichern. Für eine gezielte Fehlersuche sind die genaue Fehlermeldung und ein anonymisierter Beispieldatensatz hilfreich.

## 14. Technischer Anhang: JSON-Struktur

Die Wurzel der Datei ist ein JSON-Objekt. Allgemeine Felder können unter anderem `version`, `arbeit-ort` und `zielbild` enthalten.

### Tages-Schlüssel

Jeder vorhandene Wochentag enthält eine Liste von Tabellen:

- `montagtabelle`
- `dienstagtabelle`
- `mittwochtabelle`
- `donnerstagtabelle`
- `freitagtabelle`
- `samstagtabelle`
- `sonntagtabelle`

Nicht jeder Tag muss zwingend vorhanden sein. Mindestens ein gültiger Tag mit einer nicht leeren Tabellenliste ist erforderlich.

### Aufbau einer Tabelle

Eine Tabelle ist eine Liste von Zeilen. Eine Informationszeile beginnt mit `INFO `. Eine Aktivitätszeile besitzt mindestens fünf Felder:

| Position | Inhalt |
| --- | --- |
| `row[0]` | Ort/Bereich; optional mit Zeilenabstand-Marker wie `*2`. |
| `row[1]` | Aufgabenbeschreibung. |
| `row[2]` | Array aus Zeitangabe und Farbwert, zum Beispiel `["06:00-07:00", "blue"]`. |
| `row[3]` | Schicht beziehungsweise zusätzliche Kennzeichnung. |
| `row[4]` | Aufgabencode. |

Beispiel einer Aktivitätszeile:

```json
[
  "Bereich A",
  "Arbeitsplatz vorbereiten",
  ["06:00-07:00", "blue"],
  "Frühschicht",
  "201"
]
```

### Zielbild-Daten

Das optionale Objekt `zielbild` ordnet einem Code die vier Beschreibungsfelder zu:

```json
{
  "zielbild": {
    "201": {
      "be1": "Beschreibung 1",
      "be2": "Beschreibung 2",
      "be3": "Beschreibung 3",
      "be4": "Beschreibung 4"
    }
  }
}
```

Die Feldnamen `be1` bis `be4` werden in Kleinbuchstaben gespeichert. Der Editor zeigt sie in der Oberfläche als BE1 bis BE4 an.

### Beispiel einer Informationszeile

```json
["INFO MONTAG TABELLE 1 : Frühschicht"]
```

Der Text vor dem Doppelpunkt ist die interne Kennzeichnung; der Text danach ist die Beschreibung der Tabelle.

---

**Hinweis zur Aktualität:** Diese Anleitung beschreibt die Funktionen und Datenstruktur der im Repository dokumentierten Editor-Version. Bezeichnungen und Abläufe können sich mit späteren Programmversionen ändern. Maßgeblich ist die tatsächlich bereitgestellte Version der Anwendung.
