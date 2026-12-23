
const topSelect = document.getElementById("topSelect");
const bottomSelect = document.getElementById("bottomSelect");
const shoesSelect = document.getElementById("shoesSelect");
const accessorySelect = document.getElementById("accessorySelect");

const outfitName = document.getElementById("outfitName");
const outfitPreview = document.getElementById("outfitPreview");
const saveOutfitButton = document.getElementById("saveOutfit");
const outfitMessage = document.getElementById("outfitMessage");
const savedOutfitsContainer = document.getElementById("savedOutfits");

let wardrobe = [];
let savedOutfits = [];

const outfitFields = [
    { element: topSelect, categories: ["T-Shirts", "Shirts"] },
    { element: bottomSelect, categories: ["Trousers", "Jeans"] },
    { element: shoesSelect, categories: ["Shoes"] },
    { element: accessorySelect, categories: ["Accessories"] }
];

function makeId() {
    return window.crypto?.randomUUID?.() ||
        Date.now().toString() + Math.random().toString(16).slice(2);
}

function showOutfitMessage(message) {
    outfitMessage.textContent = message;
}

function fillWardrobeOptions() {
    outfitFields.forEach(field => {
        const select = field.element;
        const firstOption = select.options[0].cloneNode(true);

        select.replaceChildren(firstOption);

        const availableItems = wardrobe.filter(item =>
            field.categories.includes(item.category)
        );

        availableItems.forEach(item => {
            const option = document.createElement("option");
            option.value = item.id;
            option.textContent = item.name;
            select.appendChild(option);
        });
    });
}

function getSelectedItems() {
    return outfitFields
        .map(field => wardrobe.find(item =>
            item.id === field.element.value
        ))
        .filter(Boolean);
}

function renderPreview() {
    const selectedItems = getSelectedItems();

    outfitPreview.replaceChildren();

    if (selectedItems.length === 0) {
        const empty = document.createElement("div");
        empty.className = "preview-empty";
        empty.textContent =
            "Choose clothes from your wardrobe to see your outfit.";
        outfitPreview.appendChild(empty);
        return;
    }

    selectedItems.forEach(item => {
        const card = document.createElement("div");
        card.className = "preview-item";

        const image = document.createElement("img");
        image.src = URL.createObjectURL(item.image);
        image.alt = item.name;

        const name = document.createElement("h3");
        name.textContent = item.name;

        const category = document.createElement("p");
        category.textContent = item.category;

        card.append(image, name, category);
        outfitPreview.appendChild(card);
    });
}

async function loadSavedOutfits() {
    try {
        savedOutfits = await getAllOutfits();
        renderSavedOutfits();
    } catch (error) {
        console.error(error);
        savedOutfitsContainer.textContent =
            "Could not load saved outfits.";
    }
}

function renderSavedOutfits() {
    savedOutfitsContainer.replaceChildren();

    if (savedOutfits.length === 0) {
        savedOutfitsContainer.textContent = "No outfits saved yet.";
        return;
    }

    savedOutfits.forEach(outfit => {
        const card = document.createElement("article");
        card.className = "saved-outfit-card";

        const heading = document.createElement("h3");
        heading.textContent = outfit.name;

        const images = document.createElement("div");
        images.className = "saved-outfit-images";

        (outfit.itemIds || []).forEach(id => {
            const item = wardrobe.find(clothing => clothing.id === id);

            if (!item) return;

            const image = document.createElement("img");
            image.src = URL.createObjectURL(item.image);
            image.alt = item.name;
            images.appendChild(image);
        });

        const restoreButton = document.createElement("button");
        restoreButton.type = "button";
        restoreButton.textContent = "Restore Outfit";

        restoreButton.addEventListener("click", () => {
            outfitFields.forEach(field => {
                const item = wardrobe.find(clothing =>
                    clothing.id === outfit.selections[field.element.id]
                );

                field.element.value = item ? item.id : "";
            });

            outfitName.value = outfit.name;
            renderPreview();
            showOutfitMessage("Outfit restored!");
            window.scrollTo({ top: 0, behavior: "smooth" });
        });

        const deleteButton = document.createElement("button");
        deleteButton.type = "button";
        deleteButton.textContent = "Delete";

        deleteButton.addEventListener("click", async () => {
            if (!confirm(`Delete "${outfit.name}"?`)) return;

            try {
                await deleteOutfitRecord(outfit.id);
                savedOutfits = savedOutfits.filter(
                    saved => saved.id !== outfit.id
                );
                renderSavedOutfits();
                showOutfitMessage("Outfit deleted.");
            } catch (error) {
                console.error(error);
                showOutfitMessage("Could not delete outfit.");
            }
        });

        card.append(heading, images, restoreButton, deleteButton);
        savedOutfitsContainer.appendChild(card);
    });
}

outfitFields.forEach(field => {
    field.element.addEventListener("change", renderPreview);
});

saveOutfitButton.addEventListener("click", async () => {
    const selectedItems = getSelectedItems();
    const name = outfitName.value.trim();

    if (!name) {
        showOutfitMessage("Please enter an outfit name.");
        return;
    }

    if (selectedItems.length === 0) {
        showOutfitMessage("Please select at least one clothing item.");
        return;
    }

    const outfit = {
        id: makeId(),
        name,
        itemIds: selectedItems.map(item => item.id),
        selections: Object.fromEntries(
            outfitFields.map(field => [
                field.element.id,
                field.element.value
            ])
        ),
        createdAt: Date.now()
    };

    try {
        await saveOutfitRecord(outfit);
        savedOutfits.unshift(outfit);
        renderSavedOutfits();
        showOutfitMessage("Your outfit has been saved!");
    } catch (error) {
        console.error(error);
        showOutfitMessage("Could not save this outfit.");
    }
});

async function initializeOutfitStudio() {
    try {
        wardrobe = await getAllClothes();
        fillWardrobeOptions();
        renderPreview();
        await loadSavedOutfits();
    } catch (error) {
        console.error(error);
        showOutfitMessage(
            "Could not load your wardrobe. Please refresh."
        );
    }
}

initializeOutfitStudio();
