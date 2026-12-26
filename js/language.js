
const translations = {
  en: {
    language: "Language",
    home: "Home",
    wardrobe: "My Wardrobe",
    outfits: "Outfit Studio",
    saved: "Saved Looks",
    profile: "Body Profile",
    tryon: "AI Try-On"
  },
  hi: {
    language: "भाषा",
    home: "होम",
    wardrobe: "मेरी अलमारी",
    outfits: "आउटफिट स्टूडियो",
    saved: "सेव किए गए लुक",
    profile: "बॉडी प्रोफाइल",
    tryon: "AI ट्राई-ऑन"
  },
  hinglish: {
    language: "Language",
    home: "Home",
    wardrobe: "Meri Wardrobe",
    outfits: "Outfit Studio",
    saved: "Saved Looks",
    profile: "Body Profile",
    tryon: "AI Try-On"
  },
  fr: {
    language: "Langue",
    home: "Accueil",
    wardrobe: "Ma garde-robe",
    outfits: "Studio de tenues",
    saved: "Looks enregistrés",
    profile: "Profil corporel",
    tryon: "Essayage IA"
  },
  te: {
    language: "భాష",
    home: "హోమ్",
    wardrobe: "నా వార్డ్‌రోబ్",
    outfits: "అవుట్‌ఫిట్ స్టూడియో",
    saved: "సేవ్ చేసిన లుక్స్",
    profile: "బాడీ ప్రొఫైల్",
    tryon: "AI ట్రై-ఆన్"
  }
};

function getSavedLanguage() {
  return localStorage.getItem("mystyle-language") || "en";
}

function setLanguage(language) {
  if (!translations[language]) return;

  localStorage.setItem("mystyle-language", language);
  applyLanguage();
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

window.MyStyleLanguage = {
  translations,
  getSavedLanguage,
  setLanguage,
  applyLanguage
};

document.addEventListener("DOMContentLoaded", applyLanguage);
