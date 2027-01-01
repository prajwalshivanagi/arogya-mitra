import type { Language } from "./LanguageContext";

// Text for the dashboard, voice assistant, nearby hospitals and the
// "coming soon" pages. English and Kannada only.

export type ModuleId =
  | "mother"
  | "asha"
  | "nutrition"
  | "schemes"
  | "awareness"
  | "reminders"
  | "news"
  | "emergency"
  | "profile"
  | "history";

export type FeatureModuleId = "hospitals" | ModuleId;

// Order of the tiles on the dashboard. The voice assistant has its own big tile.
export const MODULE_ORDER: FeatureModuleId[] = [
  "hospitals",
  "mother",
  "asha",
  "nutrition",
  "schemes",
  "awareness",
  "reminders",
  "news",
  "emergency",
  "profile",
  "history",
];

export type AppCopy = {
  nav: {
    dashboard: string;
    assistant: string;
    assistantShort: string;
    hospitals: string;
    hospitalsShort: string;
    logout: string;
    loggingOut: string;
  };
  modules: Record<FeatureModuleId, { title: string; text: string }>;
  dashboard: {
    greeting: string;
    sub: string;
    place: string;
    heroTag: string;
    heroTitle: string;
    heroText: string;
    heroCta: string;
    heroNote: string;
    tilesTitle: string;
    tilesSub: string;
    emergencyTitle: string;
    emergencyText: string;
    call112: string;
    call108: string;
    label112: string;
    label108: string;
    note: string;
  };
  assistant: {
    tag: string;
    title: string;
    sub: string;
    speak: string;
    listening: string;
    thinking: string;
    speaking: string;
    stopVoice: string;
    newChat: string;
    voiceUses: string;
    voiceUnsupported: string;
    voiceInsecure: string;
    answersAloud: string;
    noVoice: string;
    greeting: string;
    you: string;
    bot: string;
    inputPlaceholder: string;
    send: string;
    replay: string;
    disclaimer: string;
    suggestions: string[];
    micDenied: string;
    noSpeech: string;
    micNetwork: string;
    micMissing: string;
    micLang: string;
    micError: string;
  };
  hospitals: {
    tag: string;
    title: string;
    sub: string;
    placeLabel: string;
    placePlaceholder: string;
    search: string;
    useMyLocation: string;
    locating: string;
    radiusLabel: string;
    radiusOption: string;
    yourLocation: string;
    filters: {
      all: string;
      hospital: string;
      clinic: string;
      health_post: string;
      government: string;
    };
    loading: string;
    count: string;
    empty: string;
    emptyHint: string;
    directions: string;
    call: string;
    map: string;
    government: string;
    private: string;
    hospital: string;
    clinic: string;
    health_post: string;
    kmAway: string;
    note: string;
    retry: string;
    errors: {
      placeRequired: string;
      placeNotFound: string;
      mapsUnavailable: string;
      gpsDenied: string;
      gpsUnsupported: string;
      gpsError: string;
    };
  };
  moduleSoon: {
    badge: string;
    title: string;
    text: string;
    back: string;
    emergencyTitle: string;
    emergencyText: string;
    call112: string;
    call108: string;
  };
  errors: {
    network: string;
    session: string;
    generic: string;
    aiNotConfigured: string;
    aiBusy: string;
    aiUnavailable: string;
    aiBlocked: string;
    aiEmpty: string;
    aiRateLimit: string;
    dbNotConfigured: string;
  };
};

export const appCopy: Record<Language, AppCopy> = {
  en: {
    nav: {
      dashboard: "Dashboard",
      assistant: "Voice assistant",
      assistantShort: "Voice",
      hospitals: "Nearby hospitals",
      hospitalsShort: "Hospitals",
      logout: "Log out",
      loggingOut: "Logging out...",
    },
    modules: {
      hospitals: {
        title: "Nearby Hospitals",
        text: "Find hospitals, clinics and health centres near your village or town.",
      },
      mother: {
        title: "Mother and Child Care",
        text: "Information on pregnancy, childbirth and baby care.",
      },
      asha: {
        title: "ASHA Karyakarte",
        text: "Find the ASHA worker for your village and ask for help.",
      },
      nutrition: {
        title: "Food and Nutrition",
        text: "Healthy food and nutrition tips for the family.",
      },
      schemes: {
        title: "Government Schemes",
        text: "Health insurance and government health schemes you can use.",
      },
      awareness: {
        title: "Health Awareness",
        text: "How to prevent common diseases and stay healthy.",
      },
      reminders: {
        title: "Health Reminders",
        text: "Set reminders for medicines and doctor visits.",
      },
      news: {
        title: "Health News",
        text: "Recent health news and updates.",
      },
      emergency: {
        title: "Emergency Help",
        text: "Emergency numbers and what to do in an emergency.",
      },
      profile: {
        title: "My Health Profile",
        text: "Save your blood group, allergies and emergency contact.",
      },
      history: {
        title: "Health History",
        text: "Questions you asked and the answers you got.",
      },
    },
    dashboard: {
      greeting: "Namaskara, {name}",
      sub: "How can we help you today?",
      place: "{village}, {taluk}, {district}",
      heroTag: "Voice assistant",
      heroTitle: "Talk to Arogya Mitra",
      heroText:
        "Ask your health question by voice or by typing. Get a simple answer in Kannada or English.",
      heroCta: "Start talking",
      heroNote: "Free to use. Works with your voice.",
      tilesTitle: "Health services",
      tilesSub: "Tap a tile to open it.",
      emergencyTitle: "In an emergency, do not wait",
      emergencyText: "Call 112 or 108 now. Do not wait for the AI.",
      call112: "Call 112",
      call108: "Call 108",
      label112: "All emergencies",
      label108: "Ambulance",
      note: "Arogya Mitra gives general health information only. It is not a doctor. It does not give a diagnosis or a medicine dose.",
    },
    assistant: {
      tag: "Voice assistant",
      title: "Talk to Arogya Mitra",
      sub: "Ask a health question in your own language. Speak or type.",
      speak: "Speak with Arogya Mitra",
      listening: "Listening... tap to stop",
      thinking: "Arogya Mitra is thinking...",
      speaking: "Arogya Mitra is speaking...",
      stopVoice: "Stop voice",
      newChat: "New chat",
      voiceUses:
        "Voice input works in Kannada and English. Allow the microphone when the browser asks. Voice input needs the internet.",
      voiceUnsupported:
        "This browser cannot take voice input. Use Google Chrome or Microsoft Edge, or type your question below.",
      voiceInsecure:
        "Voice input works only on localhost or on a secure (https) site. Open the app at localhost, or type your question below.",
      answersAloud: "Read answers aloud",
      noVoice: "This device has no Kannada voice. The answer is shown on screen.",
      greeting: "Namaskara! Ask me a health question. For example:",
      you: "You",
      bot: "Arogya Mitra",
      inputPlaceholder: "Type your question here...",
      send: "Send",
      replay: "Read aloud",
      disclaimer:
        "Arogya Mitra gives general health information only. It does not diagnose or give medicine doses. In an emergency, call 112 or 108 and do not wait for the AI.",
      suggestions: [
        "What should I do for fever?",
        "How can I prevent dengue?",
        "What food is good during pregnancy?",
        "What are the signs of dehydration?",
      ],
      micDenied:
        "Microphone permission is blocked. Allow the microphone in the browser, or type your question below.",
      noSpeech: "I did not hear anything. Tap the button and speak again, or type your question.",
      micNetwork: "Voice input needs the internet. Check your connection, or type your question.",
      micMissing:
        "No microphone was found. Check that a microphone is connected, or type your question below.",
      micLang:
        "Voice input could not listen in Kannada on this browser. It switched to English (India). Speak again, or type your question.",
      micError: "Voice input stopped. Try again, or type your question.",
    },
    hospitals: {
      tag: "Nearby hospitals",
      title: "Hospitals and clinics near you",
      sub: "Find hospitals, clinics and health centres around your village or town. The list comes from OpenStreetMap.",
      placeLabel: "Village, town or PIN code",
      placePlaceholder: "e.g. Kalale, Nanjangud or 571301",
      search: "Search",
      useMyLocation: "Use my location",
      locating: "Getting your location...",
      radiusLabel: "Distance",
      radiusOption: "{n} km",
      yourLocation: "your location",
      filters: {
        all: "All",
        hospital: "Hospitals",
        clinic: "Clinics",
        health_post: "Health centres",
        government: "Government",
      },
      loading: "Finding health centres near you...",
      count: "{count} places found near {place}",
      empty: "No hospitals or clinics found here.",
      emptyHint: "Try a bigger distance, or search for a nearby town.",
      directions: "Directions",
      call: "Call",
      map: "Map",
      government: "Government",
      private: "Private",
      hospital: "Hospital",
      clinic: "Clinic",
      health_post: "Health centre",
      kmAway: "{n} km away",
      note: "This list comes from OpenStreetMap, a free map. Phone numbers and timings may be missing or old. Call before you go.",
      retry: "Try again",
      errors: {
        placeRequired: "Type a village, town or PIN code first.",
        placeNotFound: "We could not find this place. Check the spelling and try again.",
        mapsUnavailable:
          "The map service is not answering right now. Please try again in a minute.",
        gpsDenied:
          "Location permission was blocked. Allow location in the browser, or search by place name.",
        gpsUnsupported: "This browser cannot share your location. Search by place name instead.",
        gpsError: "Could not get your location. Try again, or search by place name.",
      },
    },
    moduleSoon: {
      badge: "Coming soon",
      title: "This page comes next",
      text: "This page is not ready yet. It will be added in a later block of the project. Please use the dashboard for now.",
      back: "Back to dashboard",
      emergencyTitle: "In an emergency, call now",
      emergencyText: "Do not wait for this page. Call 112 or 108.",
      call112: "Call 112",
      call108: "Call 108",
    },
    errors: {
      network: "Cannot reach the server. Check that the backend is running.",
      session: "Your login has expired. Log in again.",
      generic: "Something went wrong. Please try again.",
      aiNotConfigured:
        "The AI is not set up yet. Add GEMINI_API_KEY in server/.env and restart the server.",
      aiBusy: "The AI is busy right now. Please try again in a minute.",
      aiUnavailable: "The AI service did not answer. Check the internet and try again.",
      aiBlocked: "The AI could not answer this question. Try asking in another way.",
      aiEmpty: "The AI did not give an answer. Please try again.",
      aiRateLimit: "You asked many questions. Wait a few minutes and try again.",
      dbNotConfigured:
        "The server database is not set up yet. Add DATABASE_URL in server/.env.",
    },
  },

  kn: {
    nav: {
      dashboard: "ಡ್ಯಾಶ್‌ಬೋರ್ಡ್",
      assistant: "ಧ್ವನಿ ಸಹಾಯಕ",
      assistantShort: "ಧ್ವನಿ",
      hospitals: "ಹತ್ತಿರದ ಆಸ್ಪತ್ರೆಗಳು",
      hospitalsShort: "ಆಸ್ಪತ್ರೆಗಳು",
      logout: "ಲಾಗ್ ಔಟ್",
      loggingOut: "ಲಾಗ್ ಔಟ್ ಆಗುತ್ತಿದೆ...",
    },
    modules: {
      hospitals: {
        title: "ಹತ್ತಿರದ ಆಸ್ಪತ್ರೆಗಳು",
        text: "ನಿಮ್ಮ ಹಳ್ಳಿ ಅಥವಾ ಪಟ್ಟಣದ ಹತ್ತಿರದ ಆಸ್ಪತ್ರೆ, ಚಿಕಿತ್ಸಾಲಯ ಮತ್ತು ಆರೋಗ್ಯ ಕೇಂದ್ರಗಳನ್ನು ಹುಡುಕಿ.",
      },
      mother: {
        title: "ತಾಯಿ ಮತ್ತು ಮಗುವಿನ ಆರೈಕೆ",
        text: "ಗರ್ಭಾವಸ್ಥೆ, ಹೆರಿಗೆ ಮತ್ತು ಮಗುವಿನ ಆರೈಕೆಯ ಮಾಹಿತಿ.",
      },
      asha: {
        title: "ಆಶಾ ಕಾರ್ಯಕರ್ತೆಯರು",
        text: "ನಿಮ್ಮ ಹಳ್ಳಿಯ ಆಶಾ ಕಾರ್ಯಕರ್ತೆಯರ ವಿವರ ಮತ್ತು ಸಹಾಯ ವಿನಂತಿ.",
      },
      nutrition: {
        title: "ಆಹಾರ ಮತ್ತು ಪೋಷಣೆ",
        text: "ಆರೋಗ್ಯಕರ ಆಹಾರ ಮತ್ತು ಪೋಷಣೆಯ ಸಲಹೆ.",
      },
      schemes: {
        title: "ಸರ್ಕಾರಿ ಯೋಜನೆಗಳು",
        text: "ಆರೋಗ್ಯ ವಿಮೆ ಮತ್ತು ಸರ್ಕಾರಿ ಆರೋಗ್ಯ ಯೋಜನೆಗಳ ಮಾಹಿತಿ.",
      },
      awareness: {
        title: "ಆರೋಗ್ಯ ಅರಿವು",
        text: "ರೋಗಗಳ ತಡೆಗಟ್ಟುವಿಕೆ ಮತ್ತು ಆರೋಗ್ಯಕರ ಅಭ್ಯಾಸಗಳ ಮಾಹಿತಿ.",
      },
      reminders: {
        title: "ಆರೋಗ್ಯ ಜ್ಞಾಪನೆಗಳು",
        text: "ಔಷಧ ಮತ್ತು ವೈದ್ಯರ ಭೇಟಿಯ ಜ್ಞಾಪನೆಗಳನ್ನು ಇಟ್ಟುಕೊಳ್ಳಿ.",
      },
      news: {
        title: "ಆರೋಗ್ಯ ಸುದ್ದಿ",
        text: "ಇತ್ತೀಚಿನ ಆರೋಗ್ಯ ಸುದ್ದಿ ಮತ್ತು ಮಾಹಿತಿ.",
      },
      emergency: {
        title: "ತುರ್ತು ಸಹಾಯ",
        text: "ತುರ್ತು ಸಂಖ್ಯೆಗಳು ಮತ್ತು ತುರ್ತಿನಲ್ಲಿ ಏನು ಮಾಡಬೇಕು ಎಂಬ ಮಾಹಿತಿ.",
      },
      profile: {
        title: "ನನ್ನ ಆರೋಗ್ಯ ವಿವರ",
        text: "ರಕ್ತದ ಗುಂಪು, ಅಲರ್ಜಿ ಮತ್ತು ತುರ್ತು ಸಂಪರ್ಕ ವಿವರಗಳನ್ನು ಉಳಿಸಿ.",
      },
      history: {
        title: "ಆರೋಗ್ಯ ಇತಿಹಾಸ",
        text: "ನೀವು ಕೇಳಿದ ಪ್ರಶ್ನೆಗಳು ಮತ್ತು ಅವುಗಳ ಉತ್ತರಗಳು.",
      },
    },
    dashboard: {
      greeting: "ನಮಸ್ಕಾರ, {name}",
      sub: "ಇಂದು ನಿಮಗೆ ಹೇಗೆ ಸಹಾಯ ಮಾಡಬಹುದು?",
      place: "{village}, {taluk}, {district}",
      heroTag: "ಧ್ವನಿ ಸಹಾಯಕ",
      heroTitle: "ಆರೋಗ್ಯ ಮಿತ್ರನೊಂದಿಗೆ ಮಾತನಾಡಿ",
      heroText:
        "ನಿಮ್ಮ ಆರೋಗ್ಯ ಪ್ರಶ್ನೆಯನ್ನು ಧ್ವನಿಯಲ್ಲಿ ಅಥವಾ ಟೈಪ್ ಮಾಡಿ ಕೇಳಿ. ಸರಳ ಉತ್ತರ ಕನ್ನಡ ಅಥವಾ ಇಂಗ್ಲಿಷ್‌ನಲ್ಲಿ ಸಿಗುತ್ತದೆ.",
      heroCta: "ಈಗ ಮಾತನಾಡಿ",
      heroNote: "ಉಚಿತ. ಧ್ವನಿಯಲ್ಲೂ ಕೆಲಸ ಮಾಡುತ್ತದೆ.",
      tilesTitle: "ಆರೋಗ್ಯ ಸೇವೆಗಳು",
      tilesSub: "ತೆರೆಯಲು ಒಂದು ಟೈಲ್ ಒತ್ತಿ.",
      emergencyTitle: "ತುರ್ತು ಸಂದರ್ಭದಲ್ಲಿ ಕಾಯಬೇಡಿ",
      emergencyText: "ಈಗಲೇ 112 ಅಥವಾ 108 ಗೆ ಕರೆ ಮಾಡಿ. AI ಗಾಗಿ ಕಾಯಬೇಡಿ.",
      call112: "112 ಗೆ ಕರೆ ಮಾಡಿ",
      call108: "108 ಗೆ ಕರೆ ಮಾಡಿ",
      label112: "ಎಲ್ಲಾ ತುರ್ತುಗಳು",
      label108: "ಆಂಬ್ಯುಲೆನ್ಸ್",
      note: "ಆರೋಗ್ಯ ಮಿತ್ರ ಸಾಮಾನ್ಯ ಆರೋಗ್ಯ ಮಾಹಿತಿ ಮಾತ್ರ ಕೊಡುತ್ತದೆ. ಇದು ವೈದ್ಯರಲ್ಲ. ಇದು ರೋಗ ನಿರ್ಣಯ ಅಥವಾ ಔಷಧದ ಪ್ರಮಾಣ ಹೇಳುವುದಿಲ್ಲ.",
    },
    assistant: {
      tag: "ಧ್ವನಿ ಸಹಾಯಕ",
      title: "ಆರೋಗ್ಯ ಮಿತ್ರನೊಂದಿಗೆ ಮಾತನಾಡಿ",
      sub: "ನಿಮ್ಮ ಭಾಷೆಯಲ್ಲಿ ಆರೋಗ್ಯ ಪ್ರಶ್ನೆ ಕೇಳಿ. ಮಾತನಾಡಿ ಅಥವಾ ಟೈಪ್ ಮಾಡಿ.",
      speak: "ಆರೋಗ್ಯ ಮಿತ್ರನೊಂದಿಗೆ ಮಾತನಾಡಿ",
      listening: "ಕೇಳುತ್ತಿದ್ದೇನೆ... ನಿಲ್ಲಿಸಲು ಒತ್ತಿ",
      thinking: "ಆರೋಗ್ಯ ಮಿತ್ರ ಯೋಚಿಸುತ್ತಿದ್ದಾರೆ...",
      speaking: "ಆರೋಗ್ಯ ಮಿತ್ರ ಮಾತನಾಡುತ್ತಿದ್ದಾರೆ...",
      stopVoice: "ಧ್ವನಿ ನಿಲ್ಲಿಸಿ",
      newChat: "ಹೊಸ ಸಂಭಾಷಣೆ",
      voiceUses:
        "ಧ್ವನಿ ಇನ್‌ಪುಟ್ ಕನ್ನಡ ಮತ್ತು ಇಂಗ್ಲಿಷ್‌ನಲ್ಲಿ ಕೆಲಸ ಮಾಡುತ್ತದೆ. ಬ್ರೌಸರ್ ಕೇಳಿದಾಗ ಮೈಕ್ರೊಫೋನ್ ಅನುಮತಿ ಕೊಡಿ. ಧ್ವನಿ ಇನ್‌ಪುಟ್‌ಗೆ ಇಂಟರ್ನೆಟ್ ಬೇಕು.",
      voiceUnsupported:
        "ಈ ಬ್ರೌಸರ್‌ನಲ್ಲಿ ಧ್ವನಿ ಇನ್‌ಪುಟ್ ಇಲ್ಲ. Google Chrome ಅಥವಾ Microsoft Edge ಬಳಸಿ, ಅಥವಾ ಕೆಳಗೆ ಪ್ರಶ್ನೆ ಟೈಪ್ ಮಾಡಿ.",
      voiceInsecure:
        "ಧ್ವನಿ ಇನ್‌ಪುಟ್ localhost ಅಥವಾ ಸುರಕ್ಷಿತ (https) ಸೈಟ್‌ನಲ್ಲಿ ಮಾತ್ರ ಕೆಲಸ ಮಾಡುತ್ತದೆ. ಆ್ಯಪ್ ಅನ್ನು localhost ನಲ್ಲಿ ತೆರೆಯಿರಿ, ಅಥವಾ ಕೆಳಗೆ ಪ್ರಶ್ನೆ ಟೈಪ್ ಮಾಡಿ.",
      answersAloud: "ಉತ್ತರವನ್ನು ಓದಿ ಹೇಳಿ",
      noVoice: "ಈ ಸಾಧನದಲ್ಲಿ ಕನ್ನಡ ಧ್ವನಿ ಇಲ್ಲ. ಉತ್ತರ ಪರದೆಯಲ್ಲಿ ಕಾಣಿಸುತ್ತದೆ.",
      greeting: "ನಮಸ್ಕಾರ! ಆರೋಗ್ಯದ ಬಗ್ಗೆ ಒಂದು ಪ್ರಶ್ನೆ ಕೇಳಿ. ಉದಾಹರಣೆಗೆ:",
      you: "ನೀವು",
      bot: "ಆರೋಗ್ಯ ಮಿತ್ರ",
      inputPlaceholder: "ನಿಮ್ಮ ಪ್ರಶ್ನೆಯನ್ನು ಇಲ್ಲಿ ಟೈಪ್ ಮಾಡಿ...",
      send: "ಕಳುಹಿಸಿ",
      replay: "ಓದಿ ಹೇಳಿ",
      disclaimer:
        "ಆರೋಗ್ಯ ಮಿತ್ರ ಸಾಮಾನ್ಯ ಆರೋಗ್ಯ ಮಾಹಿತಿ ಮಾತ್ರ ಕೊಡುತ್ತದೆ. ಇದು ರೋಗ ನಿರ್ಣಯ ಅಥವಾ ಔಷಧದ ಪ್ರಮಾಣ ಹೇಳುವುದಿಲ್ಲ. ತುರ್ತಿನಲ್ಲಿ 112 ಅಥವಾ 108 ಗೆ ಕರೆ ಮಾಡಿ, AI ಗಾಗಿ ಕಾಯಬೇಡಿ.",
      suggestions: [
        "ಜ್ವರಕ್ಕೆ ಏನು ಮಾಡಬೇಕು?",
        "ಡೆಂಗ್ಯೂ ತಡೆಯುವುದು ಹೇಗೆ?",
        "ಗರ್ಭಾವಸ್ಥೆಯಲ್ಲಿ ಯಾವ ಆಹಾರ ಒಳ್ಳೆಯದು?",
        "ನಿರ್ಜಲೀಕರಣದ ಲಕ್ಷಣಗಳು ಏನು?",
      ],
      micDenied:
        "ಮೈಕ್ರೊಫೋನ್ ಅನುಮತಿ ಇಲ್ಲ. ಬ್ರೌಸರ್‌ನಲ್ಲಿ ಮೈಕ್ರೊಫೋನ್ ಅನುಮತಿ ಕೊಡಿ, ಅಥವಾ ಕೆಳಗೆ ಪ್ರಶ್ನೆ ಟೈಪ್ ಮಾಡಿ.",
      noSpeech: "ಏನೂ ಕೇಳಿಸಲಿಲ್ಲ. ಮತ್ತೆ ಬಟನ್ ಒತ್ತಿ ಮಾತನಾಡಿ, ಅಥವಾ ಪ್ರಶ್ನೆ ಟೈಪ್ ಮಾಡಿ.",
      micNetwork: "ಧ್ವನಿ ಇನ್‌ಪುಟ್‌ಗೆ ಇಂಟರ್ನೆಟ್ ಬೇಕು. ಸಂಪರ್ಕ ನೋಡಿ, ಅಥವಾ ಪ್ರಶ್ನೆ ಟೈಪ್ ಮಾಡಿ.",
      micMissing:
        "ಮೈಕ್ರೊಫೋನ್ ಸಿಗಲಿಲ್ಲ. ಮೈಕ್ರೊಫೋನ್ ಸಂಪರ್ಕ ಇದೆಯೇ ನೋಡಿ, ಅಥವಾ ಕೆಳಗೆ ಪ್ರಶ್ನೆ ಟೈಪ್ ಮಾಡಿ.",
      micLang:
        "ಈ ಬ್ರೌಸರ್‌ನಲ್ಲಿ ಕನ್ನಡಕ್ಕಾಗಿ ಧ್ವನಿ ಕೇಳಲು ಆಗಲಿಲ್ಲ. ಅದು English (India) ಗೆ ಬದಲಾಯಿತು. ಮತ್ತೆ ಮಾತನಾಡಿ, ಅಥವಾ ಪ್ರಶ್ನೆ ಟೈಪ್ ಮಾಡಿ.",
      micError: "ಧ್ವನಿ ಇನ್‌ಪುಟ್ ನಿಂತಿತು. ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ, ಅಥವಾ ಪ್ರಶ್ನೆ ಟೈಪ್ ಮಾಡಿ.",
    },
    hospitals: {
      tag: "ಹತ್ತಿರದ ಆಸ್ಪತ್ರೆಗಳು",
      title: "ನಿಮ್ಮ ಹತ್ತಿರದ ಆಸ್ಪತ್ರೆ ಮತ್ತು ಚಿಕಿತ್ಸಾಲಯಗಳು",
      sub: "ನಿಮ್ಮ ಹಳ್ಳಿ ಅಥವಾ ಪಟ್ಟಣದ ಸುತ್ತಲಿನ ಆಸ್ಪತ್ರೆ, ಚಿಕಿತ್ಸಾಲಯ ಮತ್ತು ಆರೋಗ್ಯ ಕೇಂದ್ರಗಳನ್ನು ಹುಡುಕಿ. ಪಟ್ಟಿ OpenStreetMap ನಿಂದ ಬರುತ್ತದೆ.",
      placeLabel: "ಗ್ರಾಮ, ಪಟ್ಟಣ ಅಥವಾ ಪಿನ್ ಕೋಡ್",
      placePlaceholder: "ಉದಾ. ಕಳಲೆ, ನಂಜನಗೂಡು ಅಥವಾ 571301",
      search: "ಹುಡುಕಿ",
      useMyLocation: "ನನ್ನ ಸ್ಥಳ ಬಳಸಿ",
      locating: "ನಿಮ್ಮ ಸ್ಥಳ ಪಡೆಯಲಾಗುತ್ತಿದೆ...",
      radiusLabel: "ದೂರ",
      radiusOption: "{n} ಕಿ.ಮೀ",
      yourLocation: "ನಿಮ್ಮ ಸ್ಥಳ",
      filters: {
        all: "ಎಲ್ಲಾ",
        hospital: "ಆಸ್ಪತ್ರೆಗಳು",
        clinic: "ಚಿಕಿತ್ಸಾಲಯಗಳು",
        health_post: "ಆರೋಗ್ಯ ಕೇಂದ್ರಗಳು",
        government: "ಸರ್ಕಾರಿ",
      },
      loading: "ಹತ್ತಿರದ ಆರೋಗ್ಯ ಕೇಂದ್ರಗಳನ್ನು ಹುಡುಕುತ್ತಿದ್ದೇವೆ...",
      count: "{place} ಸಮೀಪ {count} ಸ್ಥಳಗಳು ಸಿಕ್ಕಿವೆ",
      empty: "ಇಲ್ಲಿ ಯಾವುದೇ ಆಸ್ಪತ್ರೆ ಅಥವಾ ಚಿಕಿತ್ಸಾಲಯ ಸಿಗಲಿಲ್ಲ.",
      emptyHint: "ಹೆಚ್ಚಿನ ದೂರ ಆಯ್ಕೆ ಮಾಡಿ, ಅಥವಾ ಹತ್ತಿರದ ಪಟ್ಟಣ ಹುಡುಕಿ.",
      directions: "ದಾರಿ",
      call: "ಕರೆ ಮಾಡಿ",
      map: "ನಕ್ಷೆ",
      government: "ಸರ್ಕಾರಿ",
      private: "ಖಾಸಗಿ",
      hospital: "ಆಸ್ಪತ್ರೆ",
      clinic: "ಚಿಕಿತ್ಸಾಲಯ",
      health_post: "ಆರೋಗ್ಯ ಕೇಂದ್ರ",
      kmAway: "{n} ಕಿ.ಮೀ ದೂರ",
      note: "ಈ ಪಟ್ಟಿ OpenStreetMap ಎಂಬ ಉಚಿತ ನಕ್ಷೆಯಿಂದ ಬರುತ್ತದೆ. ದೂರವಾಣಿ ಸಂಖ್ಯೆ ಮತ್ತು ಸಮಯ ಇಲ್ಲದಿರಬಹುದು ಅಥವಾ ಹಳೆಯದಾಗಿರಬಹುದು. ಹೋಗುವ ಮೊದಲು ಕರೆ ಮಾಡಿ.",
      retry: "ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ",
      errors: {
        placeRequired: "ಮೊದಲು ಗ್ರಾಮ, ಪಟ್ಟಣ ಅಥವಾ ಪಿನ್ ಕೋಡ್ ಟೈಪ್ ಮಾಡಿ.",
        placeNotFound: "ಈ ಸ್ಥಳ ಸಿಗಲಿಲ್ಲ. ಕಾಗುಣಿತ ನೋಡಿ ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.",
        mapsUnavailable: "ನಕ್ಷೆ ಸೇವೆ ಈಗ ಉತ್ತರಿಸುತ್ತಿಲ್ಲ. ಒಂದು ನಿಮಿಷದ ನಂತರ ಪ್ರಯತ್ನಿಸಿ.",
        gpsDenied:
          "ಸ್ಥಳದ ಅನುಮತಿ ಇಲ್ಲ. ಬ್ರೌಸರ್‌ನಲ್ಲಿ ಸ್ಥಳ ಅನುಮತಿ ಕೊಡಿ, ಅಥವಾ ಸ್ಥಳದ ಹೆಸರಿನಿಂದ ಹುಡುಕಿ.",
        gpsUnsupported: "ಈ ಬ್ರೌಸರ್ ಸ್ಥಳ ಹಂಚಲಾರದು. ಸ್ಥಳದ ಹೆಸರಿನಿಂದ ಹುಡುಕಿ.",
        gpsError: "ಸ್ಥಳ ಸಿಗಲಿಲ್ಲ. ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ, ಅಥವಾ ಸ್ಥಳದ ಹೆಸರಿನಿಂದ ಹುಡುಕಿ.",
      },
    },
    moduleSoon: {
      badge: "ಶೀಘ್ರದಲ್ಲಿ",
      title: "ಈ ಪುಟ ಮುಂದಿನ ಹಂತದಲ್ಲಿ ಬರುತ್ತದೆ",
      text: "ಈ ಪುಟ ಇನ್ನೂ ಸಿದ್ಧವಾಗಿಲ್ಲ. ಯೋಜನೆಯ ಮುಂದಿನ ಹಂತದಲ್ಲಿ ಇದನ್ನು ಸೇರಿಸಲಾಗುತ್ತದೆ. ಸದ್ಯಕ್ಕೆ ಡ್ಯಾಶ್‌ಬೋರ್ಡ್ ಬಳಸಿ.",
      back: "ಡ್ಯಾಶ್‌ಬೋರ್ಡ್‌ಗೆ ಹಿಂತಿರುಗಿ",
      emergencyTitle: "ತುರ್ತಿನಲ್ಲಿ ಈಗಲೇ ಕರೆ ಮಾಡಿ",
      emergencyText: "ಈ ಪುಟಕ್ಕಾಗಿ ಕಾಯಬೇಡಿ. 112 ಅಥವಾ 108 ಗೆ ಕರೆ ಮಾಡಿ.",
      call112: "112 ಗೆ ಕರೆ ಮಾಡಿ",
      call108: "108 ಗೆ ಕರೆ ಮಾಡಿ",
    },
    errors: {
      network: "ಸರ್ವರ್ ಸಿಗುತ್ತಿಲ್ಲ. ಬ್ಯಾಕೆಂಡ್ ಚಾಲನೆಯಲ್ಲಿದೆಯೇ ನೋಡಿ.",
      session: "ನಿಮ್ಮ ಲಾಗಿನ್ ಮುಗಿದಿದೆ. ಮತ್ತೆ ಲಾಗಿನ್ ಮಾಡಿ.",
      generic: "ಏನೋ ತಪ್ಪಾಗಿದೆ. ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.",
      aiNotConfigured:
        "AI ಇನ್ನೂ ಸಿದ್ಧವಾಗಿಲ್ಲ. server/.env ನಲ್ಲಿ GEMINI_API_KEY ಸೇರಿಸಿ ಸರ್ವರ್ ಮತ್ತೆ ಶುರು ಮಾಡಿ.",
      aiBusy: "AI ಈಗ ಬ್ಯುಸಿಯಾಗಿದೆ. ಒಂದು ನಿಮಿಷದ ನಂತರ ಪ್ರಯತ್ನಿಸಿ.",
      aiUnavailable: "AI ಸೇವೆ ಉತ್ತರಿಸಲಿಲ್ಲ. ಇಂಟರ್ನೆಟ್ ನೋಡಿ ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.",
      aiBlocked: "ಈ ಪ್ರಶ್ನೆಗೆ AI ಉತ್ತರ ಕೊಡಲಾಗಿಲ್ಲ. ಬೇರೆ ರೀತಿಯಲ್ಲಿ ಕೇಳಿ ನೋಡಿ.",
      aiEmpty: "AI ಉತ್ತರ ಕೊಡಲಿಲ್ಲ. ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.",
      aiRateLimit: "ನೀವು ತುಂಬಾ ಪ್ರಶ್ನೆ ಕೇಳಿದ್ದೀರಿ. ಕೆಲವು ನಿಮಿಷ ಕಾದು ಪ್ರಯತ್ನಿಸಿ.",
      dbNotConfigured:
        "ಸರ್ವರ್ ಡೇಟಾಬೇಸ್ ಇನ್ನೂ ಸಿದ್ಧವಾಗಿಲ್ಲ. server/.env ನಲ್ಲಿ DATABASE_URL ಸೇರಿಸಿ.",
    },
  },
};
