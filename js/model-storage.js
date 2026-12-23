async function saveProfile(profile) {
    const db = await openMyStyleDB();

    return new Promise((resolve, reject) => {
        const transaction = db.transaction("profile", "readwrite");

        transaction.objectStore("profile").put({
            id: "main",
            ...profile
        });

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

async function getProfile() {
    const db = await openMyStyleDB();

    return new Promise((resolve, reject) => {
        const transaction = db.transaction("profile", "readonly");
        const request = transaction.objectStore("profile").get("main");

        request.onsuccess = () => {
            const profile = request.result || null;
            db.close();
            resolve(profile);
        };

        request.onerror = () => {
            db.close();
            reject(request.error);
        };
    });
}
