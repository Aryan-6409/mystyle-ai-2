
const DB_NAME = "mystyleAI2";
const DB_VERSION = 1;

function openMyStyleDB() {
    return new Promise((resolve, reject) => {
        const request = indexedDB.open(DB_NAME, DB_VERSION);

        request.onupgradeneeded = () => {
            const db = request.result;

            if (!db.objectStoreNames.contains("clothes")) {
                db.createObjectStore("clothes", {
                    keyPath: "id"
                });
            }

            if (!db.objectStoreNames.contains("outfits")) {
                db.createObjectStore("outfits", {
                    keyPath: "id"
                });
            }

            if (!db.objectStoreNames.contains("profile")) {
                db.createObjectStore("profile", {
                    keyPath: "id"
                });
            }
        };

        request.onsuccess = () => resolve(request.result);
        request.onerror = () => reject(request.error);
    });
}

async function saveClothing(item) {
    const db = await openMyStyleDB();

    return new Promise((resolve, reject) => {
        const transaction = db.transaction("clothes", "readwrite");
        transaction.objectStore("clothes").put(item);

        transaction.oncomplete = () => {
            db.close();
            resolve();
        };

        transaction.onerror = () => {
            db.close();
            reject(transaction.error);
        };
    });
}

async function getAllClothes() {
    const db = await openMyStyleDB();

    return new Promise((resolve, reject) => {
        const transaction = db.transaction("clothes", "readonly");
        const request = transaction.objectStore("clothes").getAll();

        request.onsuccess = () => {
            resolve(request.result);
            db.close();
        };

        request.onerror = () => {
            db.close();
            reject(request.error);
        };
    });
}

async function deleteClothing(id) {
    const db = await openMyStyleDB();

    return new Promise((resolve, reject) => {
        const transaction = db.transaction("clothes", "readwrite");
        transaction.objectStore("clothes").delete(id);

        transaction.oncomplete = () => {
            db.close();
            resolve();
        };

        transaction.onerror = () => {
            db.close();
            reject(transaction.error);
        };
    });
}
