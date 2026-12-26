
const translations = {
  en: {
    home: "Home", wardrobe: "My Wardrobe",
    outfits: "Outfit Studio", saved: "Saved Looks",
    profile: "Body Profile", tryon: "AI Try-On",
    model: "AI Model"
  },
  hi: {
    home: "होम", wardrobe: "मेरी अलमारी",
    outfits: "आउटफिट स्टूडियो", saved: "सेव किए गए लुक",
    profile: "बॉडी प्रोफाइल", tryon: "AI ट्राई-ऑन",
    model: "AI मॉडल"
  },
  hinglish: {
    home: "Home", wardrobe: "Meri Wardrobe",
    outfits: "Outfit Studio", saved: "Saved Looks",
    profile: "Body Profile", tryon: "AI Try-On",
    model: "AI Model"
  },
  fr: {
    home: "Accueil", wardrobe: "Ma garde-robe",
    outfits: "Studio de tenues", saved: "Looks enregistrés",
    profile: "Profil corporel", tryon: "Essayage IA",
    model: "Modèle IA"
  },
  te: {
    home: "హోమ్", wardrobe: "నా వార్డ్‌రోబ్",
    outfits: "అవుట్‌ఫిట్ స్టూడియో", saved: "సేవ్ చేసిన లుక్స్",
    profile: "బాడీ ప్రొఫైల్", tryon: "AI ట్రై-ఆన్",
    model: "AI మోడల్"
  }
};

function getSavedLanguage() {
  return localStorage.getItem("mystyle-language") || "en";
}

function applyLanguage() {
  const words = translations[getSavedLanguage()];
  if (!words) return;

  document.querySelectorAll("[data-translate]").forEach(element => {
    const key = element.dataset.translate;
    if (words[key]) element.textContent = words[key];
  });

  document.documentElement.lang = getSavedLanguage();
}

function setLanguage(language) {
  if (!translations[language]) return;

  localStorage.setItem("mystyle-language", language);
  applyLanguage();
}

function createLanguageSelector() {
  const header = document.querySelector("header");
  if (!header) return;

  let select = document.getElementById("mystyle-language-selector");

  if (!select) {
    select = document.createElement("select");
    select.id = "mystyle-language-selector";

    [
      ["en", "English"],
      ["hi", "हिन्दी"],
      ["hinglish", "Hinglish"],
      ["fr", "Français"],
      ["te", "తెలుగు"]
    ].forEach(([value, label]) => {
      const option = document.createElement("option");
      option.value = value;
      option.textContent = label;
      select.appendChild(option);
    });

    header.appendChild(select);
  }

  select.value = getSavedLanguage();

  select.style.cssText =
    "display:inline-block!important;padding:10px;margin:10px;" +
    "background:#21152f;color:white;border:1px solid #b18aff;" +
    "border-radius:8px;position:relative;z-index:9999;";
  
  select.onchange = () => setLanguage(select.value);
}

window.MyStyleLanguage = {
  translations,
  getSavedLanguage,
  setLanguage,
  applyLanguage
};

createLanguageSelector();
applyLanguage();

document.addEventListener("DOMContentLoaded", () => {
  createLanguageSelector();
  applyLanguage();
});
