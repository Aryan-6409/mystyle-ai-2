
/* =====================================
   MYSTYLE AI - BODY PROFILE STORAGE
   Uses the existing IndexedDB database
===================================== */

async function saveBodyProfile(profile) {
    const db = await openMyStyleDB();

    return new Promise((resolve, reject) => {
        const transaction = db.transaction("profile", "readwrite");
        const store = transaction.objectStore("profile");

        store.put({
            id: "body",
            ...profile,
            updatedAt: Date.now()
        });

        transaction.oncomplete = () => {
            db.close();
            resolve(true);
        };

        transaction.onerror = () => {
            db.close();
            reject(transaction.error);
        };

        transaction.onabort = () => {
            db.close();
            reject(transaction.error);
        };
    });
}

async function getBodyProfile() {
    const db = await openMyStyleDB();

    return new Promise((resolve, reject) => {
        const transaction = db.transaction("profile", "readonly");
        const store = transaction.objectStore("profile");
        const request = store.get("body");

        request.onsuccess = () => {
            resolve(request.result || null);
        };

        request.onerror = () => {
            reject(request.error);
        };

        transaction.oncomplete = () => {
            db.close();
        };

        transaction.onerror = () => {
            db.close();
            reject(transaction.error);
        };
    });
}

async function deleteBodyProfile() {
    const db = await openMyStyleDB();

    return new Promise((resolve, reject) => {
        const transaction = db.transaction("profile", "readwrite");
        const store = transaction.objectStore("profile");

        store.delete("body");

        transaction.oncomplete = () => {
            db.close();
            resolve(true);
        };

        transaction.onerror = () => {
            db.close();
            reject(transaction.error);
        };

        transaction.onabort = () => {
            db.close();
            reject(transaction.error);
        };
    });
}
