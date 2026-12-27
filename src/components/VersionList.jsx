export default function VersionList({
  versions,
  currentVersionId,
  fileName,
  isBrowserStoredSource,
  hasUnsavedChanges,
  onOpen,
  onDelete,
}) {
  const hasCurrentBrowserFile = isBrowserStoredSource && !hasUnsavedChanges;
  if (versions.length === 0 && !hasUnsavedChanges && !hasCurrentBrowserFile) return null;

  return (
    <section className="panel versions-panel">
      <div className="section-heading">
        <div>
          <p className="eyebrow">LOKALER SPEICHER</p>
          <h2>Meine Dateien</h2>
        </div>
        <span className="count-badge">{versions.length} Versionen</span>
      </div>
      <div className="versions-list">
        {hasUnsavedChanges && (
          <div className="version-item version-item-draft">
            <div className="version-details">
              <strong>{fileName || 'daten.json'} – Aktuelle Bearbeitung</strong>
              <span className="current-version-label">Aktuell geöffnet · nicht gespeicherter Entwurf</span>
              {currentVersionId && <span>Ausgehend von Version #{currentVersionId}</span>}
              <span>Automatisch als Entwurf im Browser gesichert</span>
            </div>
          </div>
        )}
        {hasCurrentBrowserFile && (
          <div className="version-item version-item-current">
            <div className="version-details">
              <strong>Datei {fileName || 'daten.json'}</strong>
              <span className="current-version-label">Im Browser gespeichert</span>
              <span>Aktuell geöffnete Planung</span>
            </div>
          </div>
        )}
        {versions.map(version => (
          <div className="version-item" key={version.id}>
            <div className="version-details">
              <strong>{version.fileName || 'daten.json'} – Version #{version.id}</strong>
              <span>{version.updatedAt ? new Date(version.updatedAt).toLocaleString('de-DE') : 'Datum unbekannt'}</span>
              {currentVersionId === version.id && (
                <span className="current-version-label">
                  {hasUnsavedChanges ? 'Ausgangsversion – nicht gespeicherte Änderungen' : 'Aktuell geöffnet'}
                </span>
              )}
            </div>
            <div className="version-actions">
              <button className="button button-secondary" onClick={() => onOpen(version.id)}>
                Öffnen
              </button>
              <button className="button button-delete" onClick={() => onDelete(version.id, version.fileName)}>
                Löschen
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
