const DB_NAME = 'AppEditorDB';
const STORE_NAME = 'versionen';

function openDatabase() {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open(DB_NAME, 1);

    request.onupgradeneeded = () => {
      const db = request.result;

      if (!db.objectStoreNames.contains(STORE_NAME)) {
        db.createObjectStore(STORE_NAME, {
          keyPath: 'id',
          autoIncrement: true
        });
      }
    };

    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}

export async function saveVersion(fileName, data) {
  const db = await openDatabase();

  return new Promise((resolve, reject) => {
    let settled = false;
    const transaction = db.transaction(STORE_NAME, 'readwrite');
    const request = transaction.objectStore(STORE_NAME).add({
      fileName,
      data,
      updatedAt: new Date().toISOString()
    });

    const finish = (callback, value) => {
      if (settled) return;
      settled = true;
      db.close();
      callback(value);
    };

    request.onerror = () => {
      finish(reject, request.error || new Error('Die neue Version konnte nicht gespeichert werden.'));
    };

    transaction.oncomplete = () => {
      const versionId = request.result;
      if (versionId === undefined) {
        finish(reject, new Error('Für die gespeicherte Version wurde keine Versionsnummer zurückgegeben.'));
        return;
      }
      finish(resolve, versionId);
    };

    transaction.onerror = () => {
      finish(reject, transaction.error || new Error('Fehler beim Speichern im lokalen Speicher.'));
    };

    transaction.onabort = () => {
      finish(reject, transaction.error || new Error('Der Speichervorgang wurde abgebrochen.'));
    };
  });
}

export async function loadLatestVersion() {
  const db = await openDatabase();

  return new Promise((resolve, reject) => {
    const transaction = db.transaction(STORE_NAME, 'readonly');
    const request = transaction.objectStore(STORE_NAME).openCursor(null, 'prev');

    request.onsuccess = () => {
      const cursor = request.result;

      if (cursor) {
        resolve(cursor.value);
      } else {
        resolve(null);
      }

      db.close();
    };

    request.onerror = () => {
      db.close();
      reject(request.error);
    };
  });
}


export async function loadVersions() {
  const db = await openDatabase();

  return new Promise((resolve, reject) => {
    const transaction = db.transaction(STORE_NAME, 'readonly');
    const request = transaction.objectStore(STORE_NAME).getAll();

    request.onsuccess = () => {
      const versions = request.result.sort((a, b) => b.id - a.id);
      resolve(versions);
      db.close();
    };

    request.onerror = () => {
      db.close();
      reject(request.error);
    };
  });
}


export async function clearVersions() {
  const db = await openDatabase();

  return new Promise((resolve, reject) => {
    const transaction = db.transaction(STORE_NAME, 'readwrite');
    transaction.objectStore(STORE_NAME).clear();

    transaction.oncomplete = () => {
      db.close();
      resolve();
    };

    transaction.onerror = () => {
      db.close();
      reject(transaction.error || new Error('Die lokal gespeicherten Versionen konnten nicht gelöscht werden.'));
    };

    transaction.onabort = () => {
      db.close();
      reject(transaction.error || new Error('Das Löschen wurde abgebrochen.'));
    };
  });
}


export async function deleteVersion(id) {
  const db = await openDatabase();

  return new Promise((resolve, reject) => {
    const transaction = db.transaction(STORE_NAME, 'readwrite');
    transaction.objectStore(STORE_NAME).delete(Number(id));

    transaction.oncomplete = () => {
      db.close();
      resolve();
    };

    transaction.onerror = () => {
      db.close();
      reject(transaction.error);
    };

    transaction.onabort = () => {
      db.close();
      reject(transaction.error || new Error('Die Löschung wurde abgebrochen.'));
    };
  });
}

export async function loadVersion(id) {
  const db = await openDatabase();

  return new Promise((resolve, reject) => {
    const transaction = db.transaction(STORE_NAME, 'readonly');
    const request = transaction.objectStore(STORE_NAME).get(Number(id));

    request.onsuccess = () => {
      resolve(request.result ?? null);
      db.close();
    };

    request.onerror = () => {
      db.close();
      reject(request.error);
    };
  });
}
