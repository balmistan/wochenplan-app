export default function PrivacyNotice({ isOpen, onToggle }) {
  return (
    <details className="compact-disclosure privacy-disclosure" open={isOpen}>
      <summary onClick={onToggle}>
        <span>
          <strong>Datenschutz und lokale Speicherung</strong>
          <small>Informationen zur Verarbeitung und Sicherung deiner Daten</small>
        </span>
      </summary>
      <section className="privacy-panel compact-disclosure-content" aria-labelledby="privacy-title">
        <div>
          <p className="eyebrow">DATENSCHUTZ</p>
          <h2 id="privacy-title">Deine Daten bleiben lokal</h2>
          <p>Deine JSON-Dateien werden direkt in deinem Browser verarbeitet. Die Anwendung überträgt die ausgewählten JSON-Dateien nicht an einen App-Server. Gespeicherte Versionen liegen im lokalen Browserspeicher (IndexedDB).</p>
          <p><strong>Wichtiger Hinweis:</strong> Wenn du Browserdaten bzw. Website-Daten löschst, können gespeicherte Daten und Versionen verloren gehen. Bei einem Browser- oder Gerätewechsel werden sie nicht automatisch übertragen.</p>
          <p>Weitere Informationen: <a href="/datenschutz/">Datenschutzerklärung</a> · <a href="/impressum/">Impressum</a>.</p>
          <p>Bitte lade wichtige Änderungen regelmäßig über <strong>„JSON herunterladen“</strong> herunter und bewahre eine Sicherungskopie auf.</p>
        </div>
      </section>
    </details>
  );
}
