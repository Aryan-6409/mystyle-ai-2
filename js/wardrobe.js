
const clothingForm = document.getElementById("clothingForm");
const itemNameInput = document.getElementById("itemName");
const categoryInput = document.getElementById("category");
const clothingImageInput = document.getElementById("clothingImage");
const wardrobeItems = document.getElementById("wardrobeItems");
const itemCount = document.getElementById("itemCount");
const searchInput = document.getElementById("searchClothes");
const uploadMessage = document.getElementById("uploadMessage");
const filterButtons = document.querySelectorAll(".filter-btn");

let clothes = [];
let selectedCategory = "All";

function createId() {
    return window.crypto?.randomUUID?.() ||
        Date.now().toString() + Math.random().toString(16).slice(2);
}

function showMessage(message) {
    uploadMessage.textContent = message;
}

async function loadClothes() {
    try {
        clothes = await getAllClothes();
        renderClothes();
    } catch (error) {
        console.error(error);
        showMessage("Could not load your wardrobe. Please refresh.");
    }
}

function renderClothes() {
    const searchText = searchInput.value.trim().toLowerCase();

    const filteredClothes = clothes.filter(item => {
        const matchesSearch =
            item.name.toLowerCase().includes(searchText);

        const matchesCategory =
            selectedCategory === "All" ||
            item.category === selectedCategory;

        return matchesSearch && matchesCategory;
    });

    itemCount.textContent =
        `${clothes.length} item${clothes.length === 1 ? "" : "s"} in your wardrobe`;

    wardrobeItems.replaceChildren();

    if (filteredClothes.length === 0) {
        const empty = document.createElement("div");
        empty.className = "empty-wardrobe";

        const heading = document.createElement("h3");
        const paragraph = document.createElement("p");

        if (clothes.length === 0) {
            heading.textContent = "Your wardrobe is waiting.";
            paragraph.textContent =
                "Upload your first clothing item to get started.";
        } else {
            heading.textContent = "No clothes found.";
            paragraph.textContent =
                "Try another search or category.";
        }

        empty.append(heading, paragraph);
        wardrobeItems.appendChild(empty);
        return;
    }

    filteredClothes.forEach(item => {
        const card = document.createElement("article");
        card.className = "clothing-card";

        const image = document.createElement("img");
        image.alt = item.name;
        image.loading = "lazy";
        image.src = URL.createObjectURL(item.image);

        image.addEventListener("error", () => {
            image.alt = "Image unavailable";
        });

        const heading = document.createElement("h3");
        heading.textContent = item.name;

        const category = document.createElement("p");
        category.textContent = item.category;

        const deleteButton = document.createElement("button");
        deleteButton.type = "button";
        deleteButton.textContent = "Delete";

        deleteButton.addEventListener("click", async () => {
            const confirmed = confirm(
                `Delete "${item.name}" from your wardrobe?`
            );

            if (!confirmed) return;

            try {
                await deleteClothing(item.id);
                clothes = clothes.filter(
                    clothing => clothing.id !== item.id
                );
                renderClothes();
                showMessage("Clothing item deleted.");
            } catch (error) {
                console.error(error);
                showMessage("Could not delete this item.");
            }
        });

        card.append(image, heading, category, deleteButton);
        wardrobeItems.appendChild(card);
    });
}

clothingForm.addEventListener("submit", async event => {
    event.preventDefault();

    const name = itemNameInput.value.trim();
    const category = categoryInput.value;
    const file = clothingImageInput.files[0];

    if (!name || !category || !file) {
        showMessage("Please complete all fields.");
        return;
    }

    if (!file.type.startsWith("image/")) {
        showMessage("Please select a valid image.");
        return;
    }

    if (file.size > 8 * 1024 * 1024) {
        showMessage("Please choose an image smaller than 8 MB.");
        return;
    }

    const item = {
        id: createId(),
        name,
        category,
        image: file,
        createdAt: Date.now()
    };

    try {
        await saveClothing(item);
        clothes.unshift(item);

        clothingForm.reset();
        renderClothes();
        showMessage("Your clothing item was added successfully!");
    } catch (error) {
        console.error(error);
        showMessage("Could not save the item. Check browser storage.");
    }
});

searchInput.addEventListener("input", renderClothes);

filterButtons.forEach(button => {
    button.addEventListener("click", () => {
        selectedCategory = button.dataset.category;

        filterButtons.forEach(filter => {
            filter.classList.remove("active");
        });

        button.classList.add("active");
        renderClothes();
    });
});

loadClothes();
