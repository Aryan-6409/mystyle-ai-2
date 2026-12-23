
const savedGrid = document.getElementById("savedGrid");
const savedMessage = document.getElementById("savedMessage");
const savedCount = document.getElementById("savedCount");

let savedImageURLs = [];

function clearSavedImages() {
    savedImageURLs.forEach(url => URL.revokeObjectURL(url));
    savedImageURLs = [];
}

function createSavedItem(item) {
    const itemBox = document.createElement("div");
    itemBox.className = "saved-item";

    if (item.image instanceof Blob) {
        const image = document.createElement("img");
        const imageURL = URL.createObjectURL(item.image);

        savedImageURLs.push(imageURL);
        image.src = imageURL;
        image.alt = item.name || "Clothing item";

        itemBox.appendChild(image);
    } else {
        const placeholder = document.createElement("p");
        placeholder.textContent = "Image unavailable";
        itemBox.appendChild(placeholder);
    }

    const name = document.createElement("p");
    name.textContent = item.name || "Unnamed item";

    itemBox.appendChild(name);

    return itemBox;
}

async function loadSavedLooks() {
    clearSavedImages();
    savedGrid.innerHTML = "";
    savedMessage.textContent = "Loading your saved looks...";

    try {
        const outfits = await getAllOutfits();
        const clothes = await getAllClothes();

        const clothingMap = new Map(
            clothes.map(item => [item.id, item])
        );

        savedCount.textContent =
            `${outfits.length} Saved Look${outfits.length === 1 ? "" : "s"}`;

        if (outfits.length === 0) {
            savedMessage.textContent =
                "You haven't saved any outfits yet. Visit Outfit Studio to create your first look!";
            return;
        }

        savedMessage.textContent = "";

        outfits.sort((a, b) =>
            (b.createdAt || 0) - (a.createdAt || 0)
        );

        outfits.forEach(outfit => {
            const card = document.createElement("article");
            card.className = "saved-card";

            const title = document.createElement("h3");
            title.textContent = outfit.name || "My Outfit";
            card.appendChild(title);

            const itemsContainer = document.createElement("div");
            itemsContainer.className = "saved-items";

            const itemIds = Array.isArray(outfit.itemIds)
                ? outfit.itemIds
                : [];

            itemIds.forEach(id => {
                const item = clothingMap.get(id);

                if (item) {
                    itemsContainer.appendChild(
                        createSavedItem(item)
                    );
                } else {
                    const missing = document.createElement("div");
                    missing.className = "saved-item";

                    const message = document.createElement("p");
                    message.textContent = "Item no longer in wardrobe";

                    missing.appendChild(message);
                    itemsContainer.appendChild(missing);
                }
            });

            card.appendChild(itemsContainer);

            const date = document.createElement("p");
            date.className = "saved-date";

            if (outfit.createdAt) {
                date.textContent =
                    "Saved: " +
                    new Date(outfit.createdAt).toLocaleDateString();
            }

            card.appendChild(date);

            const actions = document.createElement("div");
            actions.className = "saved-card-actions";

            const openButton = document.createElement("button");
            openButton.className = "open-look-button";
            openButton.textContent = "Open Outfit Studio";

            openButton.addEventListener("click", () => {
                window.location.href = "outfit.html";
            });

            const deleteButton = document.createElement("button");
            deleteButton.className = "delete-look-button";
            deleteButton.textContent = "Delete";

            deleteButton.addEventListener("click", async () => {
                const confirmed = window.confirm(
                    `Delete "${outfit.name || "My Outfit"}"?`
                );

                if (!confirmed) return;

                try {
                    await deleteOutfitRecord(outfit.id);
                    await loadSavedLooks();
                } catch (error) {
                    console.error(error);
                    savedMessage.textContent =
                        "Could not delete this outfit. Please try again.";
                }
            });

            actions.appendChild(openButton);
            actions.appendChild(deleteButton);
            card.appendChild(actions);

            savedGrid.appendChild(card);
        });

    } catch (error) {
        console.error(error);
        savedMessage.textContent =
            "Could not load your saved looks. Please refresh the page.";
    }
}

loadSavedLooks();
