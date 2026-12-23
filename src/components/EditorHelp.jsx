import { useState } from 'react';

const topics = [
  {
    title: 'Datei öffnen und Beispiele verwenden',
    body: 'Über „JSON-Datei auswählen“ lässt sich eine vorhandene Wochenplan-Datei öffnen. Mit „Beispiel laden“ kann der Editor mit den mitgelieferten Beispieldaten ausprobiert werden. Eine geöffnete Datei und ihre lokalen Versionen werden im Bereich „Gespeicherte Versionen“ angezeigt.',
  },
  {
    title: 'Version und Arbeitsort',
    body: 'Im Bereich „Allgemeine Daten“ können die Angaben „Version“ und „Arbeitsort“ geändert werden. Änderungen werden zunächst im Editor übernommen und müssen anschließend lokal gespeichert werden.',
  },
  {
    title: 'Wochentag und Tabelle auswählen',
    body: 'Zuerst einen Wochentag auswählen. Danach kann die gewünschte Tabelle gewählt werden. Mit „Tabelle hinzufügen“ wird eine neue Tabelle für den ausgewählten Tag angelegt. Die letzte Tabelle eines Tages kann nicht gelöscht werden.',
  },
  {
    title: 'Tabelleninformationen',
    body: 'Der Kommentar dient der internen Kennzeichnung und wird nicht im Wochenplan angezeigt. Die Beschreibung wird dagegen in der Anzeige und in der Tabellenauswahl verwendet.',
  },
  {
    title: 'Aufgaben bearbeiten und Zeilen verwalten',
    body: 'Eine Aufgabe durch Anklicken ihrer Tabellenzeile auswählen. Danach erscheinen die Eingabefelder für Ort/Bereich, Aufgabe/Beschreibung, Uhrzeit, Farbe, Schicht und Aufgabencode. Über die Schaltflächen kann eine neue Zeile oberhalb oder unterhalb eingefügt werden. Die letzte verbleibende Aufgabe einer Tabelle kann nicht entfernt werden.',
  },
  {
    title: 'Zielbild bearbeiten',
    body: 'Im Bereich „Zielbild“ können Zielbild-Einträge und ihre Beschreibungen bearbeitet werden. Über die Übersicht lässt sich ein Eintrag auswählen; die Entfernen-Funktion bezieht sich auf den gesamten Eintrag einschließlich seiner Beschreibungen.',
  },
  {
    title: 'Speichern und herunterladen',
    body: '„Lokal speichern“ legt eine neue lokale Version an. „JSON herunterladen“ exportiert die aktuell geöffneten Daten als Datei. Der Download enthält auch noch nicht lokal gespeicherte Änderungen. Der Statusbereich informiert darüber, ob Änderungen noch offen sind.',
  },
  {
    title: 'JSON-Editor und Visualisierung',
    body: 'Der JSON-Editor ist für fortgeschrittene Änderungen gedacht. Nach einer direkten Änderung muss „JSON prüfen und übernehmen“ gewählt werden. Mit „Visualisieren“ wird der aktuelle Plan an die Wochenplan-Ansicht übergeben.',
  },
];

export default function EditorHelp() {
  const [open, setOpen] = useState(false);

  return (
    <section className="editor-help panel">
      <div className="editor-help-heading">
        <div>
          <p className="eyebrow">HILFE UND ANLEITUNG</p>
          <h2>So funktioniert der Editor</h2>
          <p className="editor-help-intro">
            Die wichtigsten Schritte für die Bearbeitung eines Wochenplans – kurz erklärt.
          </p>
        </div>
        <button
          className="button button-secondary editor-help-toggle"
          type="button"
          aria-expanded={open}
          onClick={() => setOpen(value => !value)}
        >
          {open ? 'Anleitung schließen' : 'Bedienungsanleitung öffnen'}
        </button>
      </div>

      <ol className="editor-help-steps">
        <li><strong>Plan laden:</strong> Eine JSON-Datei auswählen oder „Beispiel laden“ verwenden.</li>
        <li><strong>Bereich wählen:</strong> Wochentag und Tabelle auswählen.</li>
        <li><strong>Aufgabe wählen:</strong> Die gewünschte Zeile in der Tabelle anklicken.</li>
        <li><strong>Bearbeiten:</strong> Die Felder im Bereich „Aufgabe bearbeiten“ ändern.</li>
        <li><strong>Speichern:</strong> Änderungen mit „Lokal speichern“ sichern oder als JSON herunterladen.</li>
      </ol>

      {open && (
        <div className="editor-help-guide">
          <div className="editor-help-guide-title">
            <h3>Bedienungsanleitung</h3>
            <p>Ausführliche Hinweise zu allen Bereichen des Editors.</p>
          </div>
          {topics.map((topic, index) => (
            <details className="editor-help-topic" key={topic.title}>
              <summary>{index + 1}. {topic.title}</summary>
              <p>{topic.body}</p>
            </details>
          ))}
          <p className="editor-help-note">
            Hinweis: Änderungen werden erst durch „Lokal speichern“ als neue lokale Version gesichert.
            Ein JSON-Download speichert die Daten zusätzlich als Datei auf dem verwendeten Gerät.
          </p>
        </div>
      )}
    </section>
  );
}
