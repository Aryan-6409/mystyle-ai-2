
const translations = {
  en: {
    language: "Language", home: "Home", wardrobe: "My Wardrobe",
    outfits: "Outfit Studio", saved: "Saved Looks",
    profile: "Body Profile", tryon: "AI Try-On",
    model: "AI Model"
  },
  hi: {
    language: "भाषा", home: "होम", wardrobe: "मेरी अलमारी",
    outfits: "आउटफिट स्टूडियो", saved: "सेव किए गए 
    profile: "बॉडी प्रोफाइल", tryon: "AI ट्राई-ऑन",
    model: "AI मॉडल"
  },
  hinglish: {
    language: "Language", home: "Home", wardrobe: "Meri Wardrobe",
    outfits: "Outfit Studio", saved: "Saved Looks",
    profile: "Body Profile", tryon: "AI Try-On",
    model: "AI Model"
  },
  fr: {
    language: "Langue", home: "Accueil", wardrobe: "Ma garde-robe",
    outfits: "Studio de tenues", saved: "Looks enregistrés",
    profile: "Profil corporel", tryon: "Essayage IA",
    model: "Modèle IA"
  },
  te: {
    language: "భాష", home: "హోమ్", wardrobe: "నా వార్డ్‌రోబ్",
    outfits: "అవుట్‌ఫిట్ స్టూడియో", saved: "సేవ్ చేసిన లుక్స్",
    profile: "బాడీ ప్రొఫైల్", tryon: "AI ట్రై-ఆన్",
    model: "AI మోడల్"
  }
};

function getSavedLanguage() {
  return localStorage.getItem("mystyle-language") || "en";
}

function applyLanguage() {
  const language = getSavedLanguage();
  const words = translations[language];

  document.querySelectorAll("[data-translate]").forEach(element => {
    const key = element.dataset.translate;
    if (words[key]) element.textContent = words[key];
  });

  document.documentElement.lang = language;
}

function setLanguage(language) {
  if (!translations[language]) return;
  localStorage.setItem("mystyle-language", language);
  applyLanguage();
}

function createLanguageSelector() {
  const header = document.querySelector("header");
  if (!header || document.getElementById("mystyle-language-selector")) return;

  const select = document.createElement("select");
  select.id = "mystyle-language-selector";
  select.setAttribute("aria-label", "Choose language");

  const languages = [
    ["en", "English"],
    ["hi", "हिन्दी"],
    ["hinglish", "Hinglish"],
    ["fr", "Français"],
    ["te", "తెలుగు"]
  ];

  languages.forEach(([value, label]) => {
    const option = document.createElement("option");
    option.value = value;
    option.textContent = label;
    select.appendChild(option);
  });

  select.value = getSavedLanguage();

  select.style.cssText =
    "padding:9px 12px;margin:8px;border-radius:8px;" +
    "background:#21152f;color:white;border:1px solid #b18aff;" +
    "font-size:14px;max-width:150px;";

  select.addEventListener("change", () => setLanguage(select.value));
  header.appendChild(select);
}

window.MyStyleLanguage = {
  translations,
  getSavedLanguage,
  setLanguage,
  applyLanguage
};

document.addEventListener("DOMContentLoaded", () => {
  createLanguageSelector();
  applyLanguage();
});
