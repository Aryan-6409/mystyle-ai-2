
/* =====================================
   MYSTYLE AI - BODY PROFILE
   Connects the form to IndexedDB
===================================== */

const bodyForm = document.getElementById("bodyProfileForm");
const profileMessage = document.getElementById("profileMessage");
const saveButton = document.getElementById("saveProfileButton");
const deleteButton = document.getElementById("deleteProfileButton");

const frontInput = document.getElementById("frontPhoto");
const sideInput = document.getElementById("sidePhoto");

const frontPreview = document.getElementById("frontPreview");
const sidePreview = document.getElementById("sidePreview");

let frontPhotoURL = null;
let sidePhotoURL = null;

function showMessage(message, isError = false) {
    if (!profileMessage) return;

    profileMessage.textContent = message;
    profileMessage.style.color = isError ? "#ff7777" : "#d9b45b";
}

function showPhoto(file, preview, side) {
    if (!file || !preview) return;

    if (!file.type.startsWith("image/")) {
        showMessage("Please select a valid image file.", true);
        return false;
    }

    if (file.size > 8 * 1024 * 1024) {
        showMessage("Each photo must be smaller than 8 MB.", true);
        return false;
    }

    if (side && sidePhotoURL) {
        URL.revokeObjectURL(sidePhotoURL);
    }

    if (!side && frontPhotoURL) {
        URL.revokeObjectURL(frontPhotoURL);
    }

    const url = URL.createObjectURL(file);

    if (side) {
        sidePhotoURL = url;
    } else {
        frontPhotoURL = url;
    }

    preview.src = url;
    preview.hidden = false;

    return true;
}

frontInput?.addEventListener("change", () => {
    const file = frontInput.files[0];
    if (file && !showPhoto(file, frontPreview, false)) {
        frontInput.value = "";
    }
});

sideInput?.addEventListener("change", () => {
    const file = sideInput.files[0];
    if (file && !showPhoto(file, sidePreview, true)) {
        sideInput.value = "";
    }
});

function getNumber(id) {
    const value = document.getElementById(id).value;
    return value === "" ? null : Number(value);
}

function getText(id) {
    return document.getElementById(id).value.trim();
}

function clearPhotoPreviews() {
    if (frontPhotoURL) URL.revokeObjectURL(frontPhotoURL);
    if (sidePhotoURL) URL.revokeObjectURL(sidePhotoURL);

    frontPhotoURL = null;
    sidePhotoURL = null;

    frontPreview.removeAttribute("src");
    sidePreview.removeAttribute("src");

    frontPreview.hidden = true;
    sidePreview.hidden = true;
}

function displaySavedPhoto(blob, preview, side) {
    if (!blob || !preview) return;

    showPhoto(blob, preview, side);
}

async function loadBodyProfile() {
    try {
        const profile = await getBodyProfile();

        if (!profile) return;

        const textFields = [
            "profileName",
            "gender",
            "skinTone",
            "undertone",
            "hairColor",
            "bodyShape",
            "fitPreference",
            "stylePreference"
        ];

        const numberFields = [
            "age",
            "height",
            "weight",
            "shoulders",
            "chest",
            "waist",
            "hips",
            "inseam",
            "neck"
        ];

        textFields.forEach(id => {
            const element = document.getElementById(id);
            if (element && profile[id] != null) {
                element.value = profile[id];
            }
        });

        numberFields.forEach(id => {
            const element = document.getElementById(id);
            if (element && profile[id] != null) {
                element.value = profile[id];
            }
        });

        displaySavedPhoto(profile.frontPhoto, frontPreview, false);
        displaySavedPhoto(profile.sidePhoto, sidePreview, true);

        showMessage("Your saved Body Profile has been loaded.");
    } catch (error) {
        console.error("Profile loading error:", error);
        showMessage("Could not load your profile.", true);
    }
}

bodyForm?.addEventListener("submit", async event => {
    event.preventDefault();

    saveButton.disabled = true;
    showMessage("Saving your Body Profile...");

    try {
        const existing = await getBodyProfile();

        const frontFile = frontInput.files[0];
        const sideFile = sideInput.files[0];

        if (frontFile && (
            !frontFile.type.startsWith("image/") ||
            frontFile.size > 8 * 1024 * 1024
        )) {
            throw new Error("Front photo must be an image smaller than 8 MB.");
        }

        if (sideFile && (
            !sideFile.type.startsWith("image/") ||
            sideFile.size > 8 * 1024 * 1024
        )) {
            throw new Error("Side photo must be an image smaller than 8 MB.");
        }

        const profile = {
            profileName: getText("profileName"),
            gender: getText("gender"),

            age: getNumber("age"),
            height: getNumber("height"),
            weight: getNumber("weight"),
            shoulders: getNumber("shoulders"),
            chest: getNumber("chest"),
            waist: getNumber("waist"),
            hips: getNumber("hips"),
            inseam: getNumber("inseam"),
            neck: getNumber("neck"),

            skinTone: getText("skinTone"),
            undertone: getText("undertone"),
            hairColor: getText("hairColor"),

            bodyShape: getText("bodyShape"),
            fitPreference: getText("fitPreference"),
            stylePreference: getText("stylePreference"),

            frontPhoto: frontFile || existing?.frontPhoto || null,
            sidePhoto: sideFile || existing?.sidePhoto || null
        };

        await saveBodyProfile(profile);

        showMessage("Your Body Profile has been saved successfully! 💜");

    } catch (error) {
        console.error("Profile saving error:", error);
        showMessage(error.message || "Could not save your profile.", true);
    } finally {
        saveButton.disabled = false;
    }
});

deleteButton?.addEventListener("click", async () => {
    const confirmed = confirm(
        "Delete your Body Profile and its saved photos?"
    );

    if (!confirmed) return;

    deleteButton.disabled = true;

    try {
        await deleteBodyProfile();

        bodyForm.reset();
        clearPhotoPreviews();

        showMessage("Your Body Profile has been deleted.");

    } catch (error) {
        console.error("Profile deletion error:", error);
        showMessage("Could not delete your profile.", true);
    } finally {
        deleteButton.disabled = false;
    }
});

loadBodyProfile();
