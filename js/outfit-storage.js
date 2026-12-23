
async function saveOutfitRecord(outfit) {
    const db = await openMyStyleDB();

    return new Promise((resolve, reject) => {
        const transaction = db.transaction("outfits", "readwrite");
        transaction.objectStore("outfits").put(outfit);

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

async function getAllOutfits() {
    const db = await openMyStyleDB();

    return new Promise((resolve, reject) => {
        const transaction = db.transaction("outfits", "readonly");
        const request = transaction.objectStore("outfits").getAll();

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

async function deleteOutfitRecord(id) {
    const db = await openMyStyleDB();

    return new Promise((resolve, reject) => {
        const transaction = db.transaction("outfits", "readwrite");
        transaction.objectStore("outfits").delete(id);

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
