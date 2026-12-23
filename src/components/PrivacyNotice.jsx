export default function PrivacyNotice() {
  return (
    <section className="privacy-panel" aria-labelledby="privacy-title">
      <div>
        <p className="eyebrow">DATENSCHUTZ</p>
        <h2 id="privacy-title">Deine Daten bleiben lokal</h2>
        <p>Wochenplan verarbeitet geöffnete JSON-Dateien direkt im Browser. Die Anwendung lädt deine Wochenplan-Inhalte nicht auf einen Anwendungsserver hoch und bietet keine Cloud-Synchronisierung.</p>
        <p>Gespeicherte Versionen liegen in der IndexedDB des Browsers. Der Viewer verwendet zusätzlich localStorage für den geöffneten Plan und den ausgewählten Wochentag. Die Übergabe zwischen Viewer und Editor erfolgt lokal im selben Browser.</p>
        <p><strong>Wichtig:</strong> Die lokal gespeicherten Daten werden von Wochenplan nicht zusätzlich verschlüsselt. Personen mit Zugriff auf das Gerät oder Browser-Profil können unter Umständen darauf zugreifen. Browser- oder Website-Daten löschen kann gespeicherte Pläne und Versionen entfernen.</p>
        <p>Beim Aufruf der Website können unabhängig davon technische Verbindungsdaten durch den Webserver bzw. Hosting-Anbieter verarbeitet werden. Einzelheiten dazu müssen in der Datenschutzerklärung des Website-Betreibers stehen.</p>
        <p>Bei betrieblichen oder personenbezogenen Daten bitte vor der Nutzung die IT- und Datenschutzvorgaben des Unternehmens beachten. Wichtige Pläne regelmäßig über <strong>„JSON herunterladen“</strong> exportieren und an einem freigegebenen Ort sichern.</p>
        <p><a href="./docs/datenschutz.md" target="_blank" rel="noreferrer">Ausführliche Hinweise zu Datenschutz und Datensicherheit</a></p>
      </div>
    </section>
  );
}
