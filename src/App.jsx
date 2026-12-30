import { useEffect, useMemo, useRef, useState } from 'react';

// These effects hydrate local data and reconcile selections after data changes.
/* eslint-disable react-hooks/set-state-in-effect */
import './App.css';

import DaySelector from './components/DaySelector';
import TableSelector from './components/TableSelector';
import ActivityTable from './components/ActivityTable';
import ActivityEditor from './components/ActivityEditor';
import ZielbildEditor from './components/ZielbildEditor';
import FileActions from './components/FileActions';
import VersionList from './components/VersionList';
import JsonEditorPanel from './components/JsonEditorPanel';
import PrivacyNotice from './components/PrivacyNotice';
import EditorHelp from './components/EditorHelp';

import {
  DAYS,
  cloneData,
  isInfoRow,
  getTableLabel,
  getInfoText,
  getColorLabel,
  normalizePlanData,
  validatePlanData,
} from './services/planService';
import { saveVersion, loadLatestVersion, loadVersions, loadVersion, deleteVersion, clearVersions } from './database/versionDatabase';
import { readJsonFile } from './services/jsonService';
import warehousePlanData from './data/Beispiel.json';

const DRAFT_STORAGE_KEY = 'wochenplan-editor-draft-v1';

function App() {
  const [data, setData] = useState(null);
  const [fileName, setFileName] = useState('');
  const [isBrowserStoredSource, setIsBrowserStoredSource] = useState(false);
  const [status, setStatus] = useState('Bitte eine JSON-Datei laden oder die Beispieldaten öffnen.');
  const [selectedDay, setSelectedDay] = useState('montagtabelle');
  const [showDayMenu, setShowDayMenu] = useState(false);
  const [selectedTable, setSelectedTable] = useState(0);
  const [showTableMenu, setShowTableMenu] = useState(false);
  const [selectedRow, setSelectedRow] = useState(null);
  const [editorText, setEditorText] = useState('');
  const [showJsonEditor, setShowJsonEditor] = useState(false);
  const [savedVersions, setSavedVersions] = useState([]);
  const [currentVersionId, setCurrentVersionId] = useState(null);
  const [hasUnsavedChanges, setHasUnsavedChanges] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [saveFeedback, setSaveFeedback] = useState('');

  useEffect(() => {
    if (!saveFeedback) return undefined;
    const timeoutId = window.setTimeout(() => setSaveFeedback(''), 6000);
    return () => window.clearTimeout(timeoutId);
  }, [saveFeedback]);
  const saveInProgress = useRef(false);
  const [dialog, setDialog] = useState(null);
  const [showQuickMenu, setShowQuickMenu] = useState(false);
  const [activeDisclosure, setActiveDisclosure] = useState(null);

  function toggleDisclosure(section, event) {
    event.preventDefault();
    setActiveDisclosure(current => current === section ? null : section);
  }

  useEffect(() => {
    let openedFromViewer = false;
    let savedDraft = null;

    try {
      const draftText = window.localStorage.getItem(DRAFT_STORAGE_KEY);
      if (draftText) {
        const parsedDraft = JSON.parse(draftText);
        validatePlanData(parsedDraft.data);
        savedDraft = parsedDraft;
      }
    } catch (error) {
      console.error('Die automatische Entwurfsicherung konnte nicht gelesen werden:', error);
      window.localStorage.removeItem(DRAFT_STORAGE_KEY);
    }

    if (new URLSearchParams(window.location.search).get('from') === 'wochenplan') {
      try {
        const savedData = window.localStorage.getItem('wochenplanDatenV1');

        if (savedData) {
          const parsed = JSON.parse(savedData);
          validatePlanData(parsed);

          const normalized = normalizePlanData(parsed);
          window.localStorage.removeItem(DRAFT_STORAGE_KEY);
          setData(normalized);
          setFileName('wochenplan-daten.json');
          setIsBrowserStoredSource(true);
          setCurrentVersionId(null);
          setHasUnsavedChanges(false);
          setEditorText(JSON.stringify(normalized, null, 2));
          setStatus('Die Daten aus dem Wochenplan-Viewer wurden geöffnet.');
          openedFromViewer = true;
        }
      } catch (error) {
        console.error(error);
        setStatus('Die Daten aus dem Wochenplan-Viewer konnten nicht gelesen werden.');
      }
    }

    Promise.all([loadLatestVersion(), loadVersions()])
      .then(([version, versions]) => {
        setSavedVersions(versions);

        if (openedFromViewer) return;

        const draftTime = savedDraft ? Date.parse(savedDraft.updatedAt || '') : NaN;
        const latestTime = version ? Date.parse(version.updatedAt || '') : NaN;
        const draftIsNewer = Boolean(
          savedDraft && (
            !version ||
            !Number.isFinite(latestTime) ||
            (Number.isFinite(draftTime) && draftTime > latestTime)
          )
        );

        if (draftIsNewer) {
          const normalizedDraft = normalizePlanData(savedDraft.data);
          setData(normalizedDraft);
          setFileName(savedDraft.fileName || 'daten.json');
          setIsBrowserStoredSource(false);
          setCurrentVersionId(savedDraft.currentVersionId ?? null);
          setHasUnsavedChanges(true);
          setSelectedDay(
            DAYS.some(day => day.key === savedDraft.selectedDay && Array.isArray(normalizedDraft[day.key]))
              ? savedDraft.selectedDay
              : (DAYS.find(day => Array.isArray(normalizedDraft[day.key]))?.key ?? 'montagtabelle')
          );
          setSelectedTable(Number.isInteger(savedDraft.selectedTable) ? savedDraft.selectedTable : 0);
          setSelectedRow(null);
          setEditorText(JSON.stringify(normalizedDraft, null, 2));
          setStatus('Nicht gespeicherte Änderungen wurden aus dem automatischen Entwurf wiederhergestellt.');
          return;
        }

        if (!version) {
          setStatus('Keine lokal gespeicherten Daten vorhanden.');
          return;
        }

        const normalized = normalizePlanData(version.data);
        setData(normalized);
        setFileName(version.fileName || 'daten.json');
        setIsBrowserStoredSource(false);
        setCurrentVersionId(version.id);
        setHasUnsavedChanges(false);
        setEditorText(JSON.stringify(normalized, null, 2));
        setStatus(`Letzte lokale Version #${version.id} wurde geladen.`);
      })
      .catch(error => {
        console.error(error);
        if (!openedFromViewer) {
          setStatus('Lokaler Speicher konnte nicht geöffnet werden.');
        }
      });
  }, []);

  const availableDays = useMemo(
    () => DAYS.filter(day => Array.isArray(data?.[day.key])),
    [data]
  );

  const tables = data?.[selectedDay] ?? [];
  const currentTable = tables[selectedTable] ?? [];

  const activities = useMemo(() => {
    return currentTable
      .map((row, index) => ({ row, index }))
      .filter(item => Array.isArray(item.row) && !isInfoRow(item.row) && item.row.length >= 5);
  }, [currentTable]);

  const infoRow = currentTable.find(isInfoRow);
  const infoRowValue = infoRow
    ? (Array.isArray(infoRow[0]) ? infoRow[0][0] : infoRow[0])
    : `INFO ${selectedDay.replace('tabelle', '').toUpperCase()} TABELLE ${selectedTable + 1} : `;
  const infoSeparator = infoRowValue.indexOf(':');
  const infoParts = {
    comment: infoSeparator >= 0 ? infoRowValue.slice(0, infoSeparator).trim() : infoRowValue.trim(),
    description: infoSeparator >= 0 ? infoRowValue.slice(infoSeparator + 1).trim() : '',
  };

  const selectedActivity = selectedRow === null
    ? null
    : activities.find(item => item.index === selectedRow) ?? null;

  useEffect(() => {
    if (!data || availableDays.length === 0) return;

    if (!availableDays.some(day => day.key === selectedDay)) {
      setSelectedDay(availableDays[0].key);
      setSelectedTable(0);
      setSelectedRow(null);
    }
  }, [data, availableDays, selectedDay]);

  useEffect(() => {
    if (selectedTable >= tables.length) {
      setSelectedTable(0);
      setSelectedRow(null);
    }
  }, [selectedTable, tables.length]);

  useEffect(() => {
    if (!data || !hasUnsavedChanges) return;

    try {
      window.localStorage.setItem(DRAFT_STORAGE_KEY, JSON.stringify({
        data,
        fileName,
        currentVersionId,
        selectedDay,
        selectedTable,
        updatedAt: new Date().toISOString(),
      }));
    } catch (error) {
      console.error('Der automatische Entwurf konnte nicht gespeichert werden:', error);
    }
  }, [data, fileName, currentVersionId, selectedDay, selectedTable, hasUnsavedChanges]);

  function clearAutomaticDraft() {
    try {
      window.localStorage.removeItem(DRAFT_STORAGE_KEY);
    } catch (error) {
      console.error('Der automatische Entwurf konnte nicht gelöscht werden:', error);
    }
  }

  function persistAutomaticDraft(nextData, selection = {}) {
    try {
      window.localStorage.setItem(DRAFT_STORAGE_KEY, JSON.stringify({
        data: nextData,
        fileName,
        currentVersionId,
        selectedDay,
        selectedTable,
        ...selection,
        updatedAt: new Date().toISOString(),
      }));
    } catch (error) {
      console.error('Der automatische Entwurf konnte nicht sofort gesichert werden:', error);
    }
  }

  function updateJsonText(nextData) {
    setEditorText(JSON.stringify(nextData, null, 2));
  }

  async function refreshSavedVersions() {
    setSavedVersions(await loadVersions());
  }

  async function handleOpenVersion(id) {
    try {
      const version = await loadVersion(id);
      if (!version) {
        setStatus('Diese lokale Version wurde nicht gefunden.');
        return;
      }

      const normalized = normalizePlanData(version.data);
      clearAutomaticDraft();
      setData(normalized);
      setFileName(version.fileName || 'daten.json');
      setIsBrowserStoredSource(false);
      setCurrentVersionId(version.id);
      setHasUnsavedChanges(false);
      setSelectedDay(DAYS.find(day => Array.isArray(normalized[day.key]))?.key ?? 'montagtabelle');
      setSelectedTable(0);
      setSelectedRow(null);
      updateJsonText(normalized);
      setShowJsonEditor(false);
      setStatus(`Version #${version.id} – „${version.fileName || 'daten.json'}“ wurde geöffnet.`);
    } catch (error) {
      console.error(error);
      setStatus('Die lokale Version konnte nicht geöffnet werden.');
    }
  }


  function handleClearBrowserData() {
    setShowQuickMenu(false);
    setDialog({
      title: 'Lokal gespeicherte Daten löschen?',
      message: 'Alle im Browser gespeicherten Wochenplan-Versionen werden dauerhaft gelöscht. Die aktuell geöffnete Planung bleibt bis zum Neuladen geöffnet, ist danach aber nicht mehr gespeichert. Heruntergeladene JSON-Dateien werden nicht gelöscht.',
      confirmLabel: 'Daten löschen',
      onConfirm: async () => {
        try {
          await clearVersions();
          setSavedVersions([]);
          setCurrentVersionId(null);
          if (data) setHasUnsavedChanges(true);
          setStatus('Alle lokal gespeicherten Versionen wurden aus diesem Browser gelöscht. Die aktuell geöffnete Planung ist nicht gespeichert.');
        } catch (error) {
          console.error(error);
          setStatus('Die lokal gespeicherten Versionen konnten nicht gelöscht werden.');
        }
      },
    });
  }


  async function handleDeleteVersion(id, fileName) {
    setDialog({
      title: 'Version löschen?',
      message: `Möchtest du die gespeicherte Version „${fileName || 'daten.json'}“ wirklich löschen? Dieser Vorgang kann nicht rückgängig gemacht werden.`,
      confirmLabel: 'Version löschen',
      onConfirm: async () => {
        try {
          await deleteVersion(id);
          await refreshSavedVersions();
          if (Number(id) === Number(currentVersionId)) {
            setCurrentVersionId(null);
            setHasUnsavedChanges(true);
          }
          setStatus(`Die gespeicherte Version „${fileName || 'daten.json'}“ wurde gelöscht. Die aktuell geöffneten Daten bleiben unverändert und sind jetzt nicht gespeichert.`);
        } catch (error) {
          console.error(error);
          setStatus('Die gespeicherte Version konnte nicht gelöscht werden.');
        }
      },
    });
    return;
  }


  async function handleExampleLoad() {
    const exampleData = warehousePlanData;
    const exampleFileName = 'Beispiel.json';
    const exampleLabel = 'Lagerplan';

    try {
      const normalized = normalizePlanData(exampleData);
      validatePlanData(normalized);
      clearAutomaticDraft();
      setData(normalized);
      setFileName(exampleFileName);
      setIsBrowserStoredSource(false);
      setCurrentVersionId(null);
      setHasUnsavedChanges(false);
      setSelectedDay('montagtabelle');
      setSelectedTable(0);
      setSelectedRow(null);
      setShowJsonEditor(false);
      updateJsonText(normalized);
      setStatus(`${exampleLabel} wurde geladen. Änderungen werden erst mit „Lokal speichern“ als neue Version gespeichert.`);
    } catch (error) {
      console.error(error);
      setStatus(`${exampleLabel} konnte nicht geladen werden.`);
    }
  }

  async function handleFileChange(event) {
    const file = event.target.files?.[0];
    if (!file) return;

    try {
      const parsed = await readJsonFile(file);
      validatePlanData(parsed);
      const normalized = normalizePlanData(parsed);

      const versionId = await saveVersion(file.name, normalized);
      await refreshSavedVersions();
      clearAutomaticDraft();

      setData(normalized);
      setFileName(file.name);
      setIsBrowserStoredSource(false);
      setCurrentVersionId(versionId);
      setHasUnsavedChanges(false);
      setSelectedDay(DAYS.find(day => Array.isArray(normalized[day.key]))?.key ?? 'montagtabelle');
      setSelectedTable(0);
      setSelectedRow(null);
      updateJsonText(normalized);
      setStatus(`„${file.name}“ wurde als Version #${versionId} erfolgreich gespeichert.`);
    } catch (error) {
      console.error(error);
      setStatus(`Fehler beim Laden: ${error.message || 'Ungültige JSON-Datei.'}`);
    }

    event.target.value = '';
  }

  function updateGeneralData(field, value) {
    if (!data) return;

    const nextData = cloneData(data);
    nextData[field] = String(value ?? '');
    persistAutomaticDraft(nextData);
    setData(nextData);
    updateJsonText(nextData);
    setHasUnsavedChanges(true);
    setStatus('Allgemeine Daten geändert. Noch nicht gespeichert.');
  }

  function updateInfoPart(part, value) {
    if (!data) return;

    const nextData = cloneData(data);
    const table = nextData[selectedDay][selectedTable];
    const currentInfoIndex = table.findIndex(isInfoRow);
    const currentInfoRow = currentInfoIndex >= 0 ? table[currentInfoIndex] : null;
    const currentValue = currentInfoRow
      ? (Array.isArray(currentInfoRow[0]) ? currentInfoRow[0][0] : currentInfoRow[0])
      : infoRowValue;
    const separator = currentValue.indexOf(':');
    const parts = {
      comment: separator >= 0 ? currentValue.slice(0, separator).trim() : currentValue.trim(),
      description: separator >= 0 ? currentValue.slice(separator + 1).trim() : '',
    };

    parts[part] = value;
    const updatedValue = `${parts.comment} : ${parts.description}`;

    if (currentInfoRow) {
      if (Array.isArray(currentInfoRow[0])) {
        currentInfoRow[0][0] = updatedValue;
      } else {
        currentInfoRow[0] = updatedValue;
      }
    } else {
      table.unshift([updatedValue]);
    }

    persistAutomaticDraft(nextData);
    setData(nextData);
    updateJsonText(nextData);
    setHasUnsavedChanges(true);
    setStatus('Tabelleninformationen geändert. Noch nicht gespeichert.');
  }

  function updateSelectedActivity(fieldIndex, value) {
    if (!selectedActivity || !data) return;

    const nextData = cloneData(data);
    const row = nextData[selectedDay][selectedTable][selectedActivity.index];

    if (fieldIndex === 2) {
      row[2] = [String(value.time ?? ''), String(value.color ?? '')];
    } else {
      row[fieldIndex] = String(value ?? '');
    }

    persistAutomaticDraft(nextData);
    setData(nextData);
    updateJsonText(nextData);
    setHasUnsavedChanges(true);
    setStatus('Änderung übernommen. Noch nicht gespeichert.');
  }

  function updateZielbild(nextZielbild) {
    if (!data) return;

    const nextData = cloneData(data);
    nextData.zielbild = nextZielbild;
    persistAutomaticDraft(nextData);
    setData(nextData);
    updateJsonText(nextData);
    setHasUnsavedChanges(true);
    setStatus('Zielbild geändert. Noch nicht gespeichert.');
  }

  async function handleSave() {
    if (!data || isSaving || saveInProgress.current) return;
    if (!hasUnsavedChanges) {
      const message = 'Keine Änderung zu speichern.';
      setStatus(message);
      setSaveFeedback(message);
      return;
    }

    saveInProgress.current = true;
    setIsSaving(true);
    setSaveFeedback('Speichern läuft …');
    setStatus('Die neue Version wird im lokalen Speicher abgelegt.');

    try {
      const normalized = normalizePlanData(data);
      validatePlanData(normalized);
      const versionId = await saveVersion(fileName || 'daten.json', normalized);
      const savedVersion = await loadVersion(versionId);

      if (!savedVersion) {
        throw new Error('Die gespeicherte Version konnte nicht wiedergefunden werden.');
      }

      clearAutomaticDraft();
      setData(normalized);
      setCurrentVersionId(versionId);
      setHasUnsavedChanges(false);
      updateJsonText(normalized);

      let viewerSyncFailed = false;
      try {
        window.localStorage.setItem('wochenplanDatenV1', JSON.stringify(normalized));
      } catch (storageError) {
        viewerSyncFailed = true;
        console.error('Die Visualisieren-Daten konnten nicht aktualisiert werden:', storageError);
      }

      const successMessage = viewerSyncFailed
        ? `✓ Lokal gespeichert: ${fileName || 'daten.json'} – Version #${versionId}. Visualisieren konnte nicht synchronisiert werden.`
        : `✓ Erfolgreich gespeichert: ${fileName || 'daten.json'} – Version #${versionId}. Auch Visualisieren wurde aktualisiert.`;
      setStatus(successMessage);
      setSaveFeedback(successMessage);

      try {
        await refreshSavedVersions();
      } catch (refreshError) {
        console.error('Version list refresh failed after successful save:', refreshError);
        setStatus(`${successMessage} Die Versionsliste konnte nicht aktualisiert werden.`);
        setSaveFeedback(successMessage);
      }
    } catch (error) {
      console.error(error);
      const errorMessage = `Fehler beim Speichern: ${error.message || 'Lokaler Speicher nicht verfügbar.'}`;
      setStatus(errorMessage);
      setSaveFeedback(errorMessage);
    } finally {
      saveInProgress.current = false;
      setIsSaving(false);
    }
  }

  function handleDeleteSelectedActivity() {
    if (!selectedActivity || !data) return;

    if (activities.length <= 1) {
      setDialog({
        title: 'Aufgabe kann nicht entfernt werden',
        message: 'Die letzte verbleibende Aufgabe einer Tabelle kann nicht gelöscht werden. Zuerst eine weitere Aufgabe hinzufügen.',
        alertOnly: true,
      });
      return;
    }

    setDialog({
      title: 'Aufgabe entfernen?',
      message: 'Möchtest du die ausgewählte Aufgabe wirklich löschen?',
      confirmLabel: 'Entfernen',
      onConfirm: () => {
        const nextData = cloneData(data);
        nextData[selectedDay][selectedTable].splice(selectedActivity.index, 1);
        persistAutomaticDraft(nextData);
    setData(nextData);
        updateJsonText(nextData);
        setSelectedRow(null);
        setHasUnsavedChanges(true);
        setStatus('Aufgabe gelöscht. Änderung noch nicht lokal gespeichert.');
      },
    });
    return;
  }

  function handleAddActivityBeforeSelected() {
    if (!selectedActivity || !data) return;

    const nextData = cloneData(data);
    const newRow = ['', '', ['', 'blue'], '', ''];
    const newIndex = selectedActivity.index;

    nextData[selectedDay][selectedTable].splice(newIndex, 0, newRow);

    persistAutomaticDraft(nextData, { selectedTable: newIndex });
    setData(nextData);
    updateJsonText(nextData);
    setSelectedRow(newIndex);
    setHasUnsavedChanges(true);
    setStatus('Neue Aufgabe wurde direkt über der ausgewählten Zeile eingefügt. Bitte ausfüllen und lokal speichern.');
  }

  function handleAddActivityAfterSelected() {
    if (!selectedActivity || !data) return;

    const nextData = cloneData(data);
    const newRow = ['', '', ['', 'blue'], '', ''];
    const newIndex = selectedActivity.index + 1;

    nextData[selectedDay][selectedTable].splice(newIndex, 0, newRow);

    persistAutomaticDraft(nextData, { selectedTable: newIndex });
    setData(nextData);
    updateJsonText(nextData);
    setSelectedRow(newIndex);
    setHasUnsavedChanges(true);
    setStatus('Neue Aufgabe wurde direkt unter der ausgewählten Zeile eingefügt. Bitte ausfüllen und lokal speichern.');
  }

  function handleAddTable() {
    if (!data) return;

    const nextData = cloneData(data);
    const insertIndex = selectedTable + 1;
    const dayLabel = DAYS.find(day => day.key === selectedDay)?.label ?? selectedDay;
    const infoRow = ['INFO ' + dayLabel.toUpperCase() + ' TABELLE ' + (insertIndex + 1) + ' : '];
    const newTable = [infoRow, ['', '', ['', 'blue'], '', '']];

    nextData[selectedDay].splice(insertIndex, 0, newTable);
    persistAutomaticDraft(nextData, { selectedTable: insertIndex });
    setData(nextData);
    updateJsonText(nextData);
    setSelectedTable(insertIndex);
    setSelectedRow(1);
    setHasUnsavedChanges(true);
    setStatus('Neue Tabelle wurde erstellt. Sie ist jetzt in der Tabellenauswahl verfügbar.');
  }

  function handleDeleteTable() {
    if (!data) return;

    const currentTables = data[selectedDay];
    if (currentTables.length <= 1) {
      setStatus('Die letzte Tabelle eines Tages kann nicht gelöscht werden.');
      return;
    }

    setDialog({
      title: 'Tabelle löschen?',
      message: 'Möchtest du die ausgewählte Tabelle wirklich löschen? Alle enthaltenen Aufgaben gehen dabei verloren.',
      confirmLabel: 'Tabelle löschen',
      onConfirm: () => {
        const nextData = cloneData(data);
        nextData[selectedDay].splice(selectedTable, 1);
        const nextIndex = Math.min(selectedTable, nextData[selectedDay].length - 1);
        persistAutomaticDraft(nextData, { selectedTable: nextIndex });
        setData(nextData);
        updateJsonText(nextData);
        setSelectedTable(nextIndex);
        setSelectedRow(null);
        setHasUnsavedChanges(true);
        setStatus('Tabelle wurde gelöscht. Änderung noch nicht lokal gespeichert.');
      },
    });
    return;
  }

  function handleJsonSave() {
    try {
      const parsed = JSON.parse(editorText);
      validatePlanData(parsed);
      const normalized = normalizePlanData(parsed);

      setData(normalized);
      updateJsonText(normalized);
      setSelectedRow(null);
      setSelectedTable(0);
      setHasUnsavedChanges(true);
      setStatus('JSON geprüft und übernommen. Noch nicht lokal gespeichert.');
    } catch (error) {
      setStatus(`JSON-Fehler: ${error.message || 'Bitte Inhalt überprüfen.'}`);
    }
  }

  function handleOpenViewer() {
    if (!data) return;

    try {
      window.localStorage.setItem('wochenplanDatenV1', JSON.stringify(data));
      window.location.href = './';
    } catch (error) {
      console.error(error);
      setStatus('Die Daten konnten nicht an den Wochenplan-Viewer übergeben werden.');
    }
  }

  function handleOpenFilePicker() {
    document.getElementById('plan-json-file')?.click();
    setShowQuickMenu(false);
  }

  function handlePrint() {
    window.print();
    setShowQuickMenu(false);
  }

  function handleDownload() {
    if (!data) return;

    try {
      const normalized = normalizePlanData(data);
      const blob = new Blob(
        [JSON.stringify(normalized, null, 2)],
        { type: 'application/json;charset=utf-8' }
      );
      const url = URL.createObjectURL(blob);
      const originalName = (fileName || 'daten.json').replace(/\.json$/i, '');
      const versionSuffix = currentVersionId
        ? `_v${currentVersionId}${hasUnsavedChanges ? '_ungespeichert' : ''}`
        : '_ungespeichert';
      const downloadName = `${originalName}${versionSuffix}.json`;
      const link = document.createElement('a');

      link.href = url;
      link.download = downloadName;
      document.body.appendChild(link);
      link.click();
      link.remove();

      // Delay revocation so the browser can start the download.
      window.setTimeout(() => URL.revokeObjectURL(url), 1000);
      setStatus(`Download vorbereitet: ${downloadName}${hasUnsavedChanges ? ' (enthält nicht gespeicherte Änderungen)' : ''}.`);
    } catch (error) {
      console.error(error);
      setStatus('Fehler beim Erstellen des JSON-Downloads.');
    }
  }

  return (
    <main className="app">
      <header className="app-header">
        <div>
          <h1>Wochenplan</h1>
          <p className="subtitle">Wochenpläne erstellen, verwalten und bearbeiten</p>
        </div>
      </header>

      <div className="editor-page-actions">
        <span className="page-label">BEARBEITEN</span>
        <button
          className="button button-secondary"
          type="button"
          onClick={handleOpenViewer}
          disabled={!data}
        >
          Visualisieren
        </button>
      </div>

      <div className="status-bar" role="status">{status}</div>

      <EditorHelp />

      <FileActions
        onFileChange={handleFileChange}
        onExampleLoad={handleExampleLoad}
      />

      <VersionList
        versions={savedVersions}
        currentVersionId={currentVersionId}
        fileName={fileName}
        isBrowserStoredSource={isBrowserStoredSource}
        hasUnsavedChanges={hasUnsavedChanges}
        onOpen={handleOpenVersion}
        onDelete={handleDeleteVersion}
      />

      <PrivacyNotice
        isOpen={activeDisclosure === "privacy"}
        onToggle={event => toggleDisclosure("privacy", event)}
      />


      {data && (
        <>
          <details className="compact-disclosure" open={activeDisclosure === "general"}>
            <summary onClick={event => toggleDisclosure("general", event)}>
              <span>
                <strong>Version und Arbeitsort</strong>
                <small>Selten benötigte allgemeine Angaben</small>
              </span>
            </summary>
            <section className="panel info-editor-panel compact-disclosure-content">
            <div className="edit-grid">
              <div className="field">
                <label htmlFor="plan-version">Version</label>
                <input
                  id="plan-version"
                  type="text"
                  value={String(data.version ?? '')}
                  onChange={event => updateGeneralData('version', event.target.value)}
                />
              </div>
              <div className="field">
                <label htmlFor="plan-arbeitsort">Arbeitsort</label>
                <input
                  id="plan-arbeitsort"
                  type="text"
                  value={String(data['arbeit-ort'] ?? '')}
                  onChange={event => updateGeneralData('arbeit-ort', event.target.value)}
                />
              </div>
            </div>
            </section>
          </details>

          <details className="compact-disclosure table-disclosure" open={activeDisclosure === "tables"}>
            <summary onClick={event => toggleDisclosure("tables", event)}>
              <span>
                <strong>Tabellen bearbeiten</strong>
                <small>Tagesauswahl, Tabelleninformationen und Aufgaben bearbeiten</small>
              </span>
            </summary>
            <div className="compact-disclosure-content">
          <section className="toolbar panel">
            <DaySelector
              availableDays={availableDays}
              selectedDay={selectedDay}
              onChange={{
                isOpen: showDayMenu,
                toggle: () => setShowDayMenu(value => !value),
                select: dayKey => {
                  setSelectedDay(dayKey);
                  setSelectedTable(0);
                  setSelectedRow(null);
                  setShowDayMenu(false);
                },
              }}
            />

            <TableSelector
              tables={tables}
              selectedTable={selectedTable}
              getTableLabel={getTableLabel}
              onChange={{
                isOpen: showTableMenu,
                toggle: () => setShowTableMenu(value => !value),
                select: index => {
                  setSelectedTable(index);
                  setSelectedRow(null);
                  setShowTableMenu(false);
                },
              }}
            />

            <div className="table-actions">
              <button className="button button-secondary" type="button" onClick={handleAddTable}>
                + Tabelle hinzufügen
              </button>
              <button className="button button-delete" type="button" onClick={handleDeleteTable} disabled={tables.length <= 1}>
                Tabelle löschen
              </button>
            </div>

            <div className="file-indicator">
              <span className="muted-label">Datei</span>
              <strong>{fileName}</strong>
              <span className="version-state">
                {currentVersionId ? `Version #${currentVersionId}` : isBrowserStoredSource ? 'Im Browser gespeichert' : 'Noch nicht gespeichert'}
                {hasUnsavedChanges ? ' · Änderungen nicht gespeichert' : ''}
              </span>
            </div>
          </section>

          <section className="panel info-editor-panel">
            <div className="section-heading">
              <div>
                <p className="eyebrow">TABELLENINFORMATIONEN</p>
                <h2>Kommentar und Beschreibung</h2>
              </div>
            </div>
            <div className="edit-grid">
              <div className="field">
                <label htmlFor="table-info-comment">Kommentar (nicht angezeigt)</label>
                <input
                  id="table-info-comment"
                  type="text"
                  value={infoParts.comment}
                  onChange={event => updateInfoPart('comment', event.target.value)}
                />
              </div>
              <div className="field">
                <label htmlFor="table-info-description">Beschreibung (Anzeige und Auswahl)</label>
                <input
                  id="table-info-description"
                  type="text"
                  value={infoParts.description}
                  onChange={event => updateInfoPart('description', event.target.value)}
                />
              </div>
            </div>
          </section>

          <ActivityTable
            availableDays={availableDays}
            selectedDay={selectedDay}
            selectedTable={selectedTable}
            infoRow={infoRow}
            activities={activities}
            selectedRow={selectedRow}
            onSelectRow={setSelectedRow}
            getInfoText={getInfoText}
            getColorLabel={getColorLabel}
          />

          <section className="panel edit-panel">
            <div className="section-heading">
              <div>
                <p className="eyebrow">BEARBEITUNG</p>
                <h2>Aufgabe bearbeiten</h2>
              </div>
              {selectedActivity && <span className="selected-indicator">Zeile ausgewählt</span>}
            </div>

            {selectedActivity && (
              <div className="row-edit-actions">
                <button className="button button-secondary" type="button" onClick={handleAddActivityBeforeSelected}>
                  ↑ Neue Zeile darüber einfügen
                </button>
                <button className="button button-secondary" type="button" onClick={handleAddActivityAfterSelected}>
                  ↓ Neue Zeile darunter einfügen
                </button>
                <button className="button button-delete" type="button" onClick={handleDeleteSelectedActivity}>
                  Zeile entfernen
                </button>
              </div>
            )}

            {!selectedActivity ? (
              <p className="empty-editor">Oben eine Aufgabe auswählen, um sie zu bearbeiten.</p>
            ) : (
              <ActivityEditor
                key={`${selectedDay}-${selectedTable}-${selectedActivity.index}`}
                row={selectedActivity.row}
                onChange={updateSelectedActivity}
              />
            )}
          </section>
            </div>
          </details>

          <details className="compact-disclosure" open={activeDisclosure === "zielbild"}>
            <summary onClick={event => toggleDisclosure("zielbild", event)}>
              <span>
                <strong>Zielbilder bearbeiten</strong>
                <small>{Object.keys(data.zielbild ?? {}).length} Einträge</small>
              </span>
            </summary>
            <div className="compact-disclosure-content">
              <ZielbildEditor
                zielbild={data.zielbild ?? {}}
                onChange={updateZielbild}
              />
            </div>
          </details>

          <section className="bottom-actions">
            <button className="button button-secondary" onClick={() => setShowJsonEditor(value => !value)}>
              {showJsonEditor ? 'JSON-Editor schließen' : 'JSON-Editor anzeigen'}
            </button>
          </section>

          {showJsonEditor && (
            <JsonEditorPanel
              value={editorText}
              onChange={setEditorText}
              onSave={handleJsonSave}
            />
          )}
        </>
      )}

      {!data && (
        <section className="welcome-panel panel">
          <div className="welcome-icon">JSON</div>
          <h2>Planungsdaten laden</h2>
          <p>Nutze oben die Dateiverwaltung, um eine eigene JSON-Datei zu öffnen oder die Beispieldaten auszuprobieren.</p>
        </section>
      )}
      <div className="editor-page-actions">
        <span className="page-label">BEARBEITEN</span>
        <button
          className="button button-secondary"
          type="button"
          onClick={handleOpenViewer}
          disabled={!data}
        >
          Visualisieren
        </button>
      </div>

      {dialog && (
        <div className="dialog-backdrop" onMouseDown={event => {
          if (event.target === event.currentTarget) setDialog(null);
        }}>
          <section className="app-dialog" role="alertdialog" aria-modal="true" aria-labelledby="dialog-title" aria-describedby="dialog-message">
            <div className={`dialog-icon ${dialog.alertOnly ? 'dialog-icon-info' : 'dialog-icon-warning'}`} aria-hidden="true">
              {dialog.alertOnly ? '!' : '?'}
            </div>
            <div className="dialog-content">
              <h2 id="dialog-title">{dialog.title}</h2>
              <p id="dialog-message">{dialog.message}</p>
            </div>
            <div className="dialog-actions">
              {dialog.alertOnly ? (
                <button className="button button-primary" type="button" onClick={() => setDialog(null)}>Verstanden</button>
              ) : (
                <>
                  <button className="button button-secondary" type="button" onClick={() => setDialog(null)}>Abbrechen</button>
                  <button className="button button-delete" type="button" onClick={() => {
                    const action = dialog.onConfirm;
                    setDialog(null);
                    action?.();
                  }}>{dialog.confirmLabel || 'Bestätigen'}</button>
                </>
              )}
            </div>
          </section>
        </div>
      )}

      <footer className="github-footer">
        <nav className="legal-links" aria-label="Rechtliche Informationen">
          <a href={`${import.meta.env.BASE_URL}impressum/`}>Impressum</a>
          <a href={`${import.meta.env.BASE_URL}datenschutz/`}>Datenschutzerklärung</a>
        </nav>
        <a href="https://github.com/balmistan/wochenplan-app/issues/new" target="_blank" rel="noopener noreferrer">
          Verbesserung vorschlagen oder Fehler melden
        </a>
      </footer>

      {saveFeedback && (
        <div className="save-toast" role="status" aria-live="polite">
          {saveFeedback}
        </div>
      )}

      <nav className="quick-action-bar" aria-label="Hauptmenü">
        <button
          className="quick-action"
          type="button"
          onClick={handleSave}
          disabled={!data || isSaving}
          aria-label="Lokal speichern"
        >
          <span className="quick-action-icon" aria-hidden="true">↧</span>
          <span>{isSaving ? 'Speichern …' : 'Speichern'}</span>
        </button>
        <button
          className="quick-action"
          type="button"
          onClick={handleOpenViewer}
          disabled={!data}
        >
          <span className="quick-action-icon" aria-hidden="true">◉</span>
          <span>Visualisieren</span>
        </button>
        <button
          className="quick-action"
          type="button"
          onClick={handlePrint}
          disabled={!data}
        >
          <span className="quick-action-icon" aria-hidden="true">▤</span>
          <span>Drucken</span>
        </button>
        <button
          className="quick-action"
          type="button"
          aria-expanded={showQuickMenu}
          aria-controls="quick-more-menu"
          onClick={() => setShowQuickMenu(value => !value)}
        >
          <span className="quick-action-icon" aria-hidden="true">⋯</span>
          <span>Mehr</span>
        </button>
        {showQuickMenu && (
          <div className="quick-more-menu" id="quick-more-menu">
            <button type="button" onClick={handleOpenFilePicker}>Datei öffnen</button>
            <button type="button" onClick={() => { handleExampleLoad(); setShowQuickMenu(false); }}>Beispiel laden</button>
            <button type="button" onClick={() => { handleDownload(); setShowQuickMenu(false); }} disabled={!data}>JSON herunterladen</button>
            <button type="button" onClick={() => { setShowJsonEditor(value => !value); setShowQuickMenu(false); }} disabled={!data}>
              {showJsonEditor ? 'JSON-Editor schließen' : 'JSON-Editor anzeigen'}
            </button>
            <button type="button" className="quick-menu-danger" onClick={handleClearBrowserData} disabled={savedVersions.length === 0}>
              Browserdaten löschen
            </button>
          </div>
        )}
      </nav>

    </main>
  );
}

export default App;
