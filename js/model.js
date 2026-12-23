const personalPhoto = document.getElementById("personalPhoto");
const personalPhotoPreview = document.getElementById("personalPhotoPreview");
const photoPlaceholder = document.getElementById("photoPlaceholder");

const skinTone = document.getElementById("skinTone");
const hairStyle = document.getElementById("hairStyle");
const outfitColor = document.getElementById("outfitColor");

const avatarHead = document.querySelector(".avatar-head");
const avatarHair = document.querySelector(".avatar-hair");
const avatarBody = document.querySelector(".avatar-body");
const avatarArms = document.querySelector(".avatar-arms");

const saveModelButton = document.getElementById("saveModel");
const modelMessage = document.getElementById("modelMessage");

let selectedPhoto = null;
let photoPreviewURL = null;

function showModelMessage(message) {
    modelMessage.textContent = message;
}

function updateAvatar() {
    avatarHead.style.backgroundColor = skinTone.value;
    avatarArms.style.borderLeftColor = skinTone.value;
    avatarArms.style.borderRightColor = skinTone.value;

    avatarBody.style.backgroundColor = outfitColor.value;

    const hairstyles = {
        short: {
            width: "73px",
            height: "42px",
            left: "53px",
            radius: "50% 50% 20% 20%"
        },
        long: {
            width: "78px",
            height: "95px",
            left: "51px",
            radius: "45% 45% 20% 20%"
        },
        curly: {
            width: "82px",
            height: "55px",
            left: "49px",
            radius: "50%"
        }
    };

    const selectedHair = hairstyles[hairStyle.value];

    avatarHair.style.width = selectedHair.width;
    avatarHair.style.height = selectedHair.height;
    avatarHair.style.left = selectedHair.left;
    avatarHair.style.borderRadius = selectedHair.radius;
}

function showPersonalPhoto(photo) {
    if (photoPreviewURL) {
        URL.revokeObjectURL(photoPreviewURL);
    }

    photoPreviewURL = URL.createObjectURL(photo);

    personalPhotoPreview.src = photoPreviewURL;
    personalPhotoPreview.hidden = false;
    photoPlaceholder.hidden = true;
}

personalPhoto.addEventListener("change", () => {
    const file = personalPhoto.files[0];

    if (!file) return;

    if (!file.type.startsWith("image/")) {
        showModelMessage("Please select a valid image.");
        personalPhoto.value = "";
        return;
    }

    if (file.size > 8 * 1024 * 1024) {
        showModelMessage("Please choose a photo smaller than 8 MB.");
        personalPhoto.value = "";
        return;
    }

    selectedPhoto = file;
    showPersonalPhoto(file);
    showModelMessage("Photo selected! Tap Save My Model.");
});

[skinTone, hairStyle, outfitColor].forEach(control => {
    control.addEventListener("change", updateAvatar);
});

saveModelButton.addEventListener("click", async () => {
    saveModelButton.disabled = true;

    try {
        const existingProfile = await getProfile();

        const profile = {
            photo: selectedPhoto || existingProfile?.photo || null,
            skinTone: skinTone.value,
            hairStyle: hairStyle.value,
            outfitColor: outfitColor.value,
            updatedAt: Date.now()
        };

        await saveProfile(profile);

        selectedPhoto = null;
        personalPhoto.value = "";

        showModelMessage("Your virtual model has been saved!");
    } catch (error) {
        console.error(error);
        showModelMessage("Could not save your model. Please try again.");
    } finally {
        saveModelButton.disabled = false;
    }
});

async function loadModel() {
    try {
        const profile = await getProfile();

        if (profile) {
            skinTone.value = profile.skinTone || "#f1c7a5";
            hairStyle.value = profile.hairStyle || "short";
            outfitColor.value = profile.outfitColor || "#8050c9";

            if (profile.photo) {
                showPersonalPhoto(profile.photo);
            }
        }

        updateAvatar();
    } catch (error) {
        console.error(error);
        showModelMessage("Could not load your saved model.");
    }
}

loadModel();
