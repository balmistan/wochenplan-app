export default function EditorHelp() {
  return (
    <section className="editor-help panel">
      <div className="editor-help-heading">
        <div>
          <p className="eyebrow">HILFE UND ANLEITUNG</p>
          <h2>Du brauchst Hilfe?</h2>
          <p className="editor-help-intro">
            Die Bedienungsanleitung erklärt alle Funktionen des Wochenplan-Editors Schritt für Schritt.
          </p>
        </div>
        <a className="button button-primary editor-help-toggle" href="/anleitung/">
          Bedienungsanleitung öffnen
        </a>
      </div>
    </section>
  );
}
