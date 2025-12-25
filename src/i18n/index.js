import i18n from "i18next";
import { initReactI18next } from "react-i18next";

i18n.use(initReactI18next).init({
  resources: {
    en: {
      translation: {
        unlimited: "Unlimited movies, shows, and more",
        price: "Starts at ₹149. Cancel anytime.",
        ready:
          "Ready to watch? Enter your email to create or restart your membership.",
        signin: "Sign In",
        getStarted: "Get Started",
      },
    },
    hi: {
      translation: {
        unlimited: "अनलिमिटेड फ़िल्में, शो और बहुत कुछ",
        price: "₹149 से शुरू। कभी भी कैंसल करें।",
        ready:
          "देखने के लिए तैयार? अपनी सदस्यता बनाने या फिर से शुरू करने के लिए ईमेल डालें।",
        signin: "साइन इन",
        getStarted: "शुरू करें",
      },
    },
  },
  lng: "en",
  fallbackLng: "en",
  interpolation: { escapeValue: false },
});

export default i18n;
