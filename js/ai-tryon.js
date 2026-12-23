const API_URL = "https://YOUR-RENDER-SERVICE.onrender.com";

const form = document.getElementById("tryonForm");
const personInput = document.getElementById("personImage");
const garmentInput = document.getElementById("garmentImage");
const personPreview = document.getElementById("personPreview");
const garmentPreview = document.getElementById("garmentPreview");
const message = document.getElementById("tryonMessage");
const button = document.getElementById("tryonButton");
const resultSection = document.getElementById("resultSection");
const resultContainer = document.getElementById("tryonResult");

const MAX_SIZE = 10 * 1024 * 1024;

function previewImage(input, preview) {
    const file = input.files[0];

    if (!file) return;

    if (file.size > MAX_SIZE) {
        alert("Image must be smaller than 10 MB.");
        input.value = "";
        preview.removeAttribute("src");
        preview.style.display = "none";
        return;
    }

    if (!["image/jpeg", "image/png", "image/webp"].includes(file.type)) {
        alert("Please select a JPG, PNG or WEBP image.");
        input.value = "";
        preview.removeAttribute("src");
        preview.style.display = "none";
        return;
    }

    preview.src = URL.createObjectURL(file);
    preview.style.display = "block";
}

personInput.addEventListener("change", () => {
    previewImage(personInput, personPreview);
});

garmentInput.addEventListener("change", () => {
    previewImage(garmentInput, garmentPreview);
});

form.addEventListener("submit", async (event) => {
    event.preventDefault();

    const person = personInput.files[0];
    const garment = garmentInput.files[0];

    if (!person || !garment) {
        message.textContent = "Please upload both images.";
        return;
    }

    const formData = new FormData();

    formData.append("person_image", person);
    formData.append("garment_image", garment);
    formData.append(
        "description",
        document.getElementById("garmentDescription").value
    );

    button.disabled = true;
    button.textContent = "Generating...";
    message.textContent = "Connecting to AI. Please wait...";
    resultSection.style.display = "none";
    resultContainer.replaceChildren();

    try {
        const response = await fetch(`${API_URL}/tryon`, {
            method: "POST",
            body: formData
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.detail || "AI try-on failed.");
        }

        message.textContent =
            "The request completed. Result display will be added after backend image handling is configured.";

    } catch (error) {
        message.textContent = error.message;
    } finally {
        button.disabled = false;
        button.textContent = "Generate AI Try-On";
    }
});
