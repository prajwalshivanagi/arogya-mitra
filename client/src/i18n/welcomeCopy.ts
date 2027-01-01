import type { IconName } from "../components/icons";
import type { Language } from "./LanguageContext";

export type FeatureCopy = {
  icon: IconName;
  title: string;
  sub: string;
  detail: string;
};

export type BenefitCopy = {
  icon: IconName;
  title: string;
  text: string;
};

export type WelcomeCopy = {
  brand: string;
  navLabel: string;
  menuOpen: string;
  menuClose: string;
  nav: { about: string; benefits: string; faq: string; privacy: string };
  login: string;
  dashboard: string;
  hero: {
    line1: string;
    line2: string;
    sub: string;
    askVoice: string;
    createAccount: string;
    robotLabel: string;
    featuresLabel: string;
  };
  features: FeatureCopy[];
  about: {
    tag: string;
    title: string;
    text: string;
    points: string[];
    emergencyTitle: string;
    emergencyText: string;
    emergencyNumbers: { number: string; label: string }[];
  };
  benefits: { tag: string; title: string; sub: string; items: BenefitCopy[] };
  steps: {
    tag: string;
    title: string;
    items: { step: string; title: string; text: string }[];
  };
  examples: { tag: string; title: string; note: string; chip: string; items: string[] };
  faq: { tag: string; title: string; items: { q: string; a: string }[] };
  privacy: { tag: string; title: string; text: string; points: string[] };
  footer: { tagline: string; disclaimer: string; copyright: string };
  soon: {
    assistant: { title: string; text: string };
    back: string;
  };
};

// Note on languages: the app supports Kannada and English only.
// The design image showed "Hindi" too, but we do not offer Hindi.
export const welcomeCopy: Record<Language, WelcomeCopy> = {
  en: {
    brand: "Arogya Mitra",
    navLabel: "Main menu",
    menuOpen: "Open menu",
    menuClose: "Close menu",
    nav: { about: "About", benefits: "Benefits", faq: "FAQ", privacy: "Privacy" },
    login: "Log in",
    dashboard: "Dashboard",
    hero: {
      line1: "Ask about your health in",
      line2: "the language you speak.",
      sub: "Speak or type in Kannada or English. Mitra gives you simple, general guidance and tells you when it is time to see a doctor.",
      askVoice: "Ask by voice",
      createAccount: "Create account",
      robotLabel: "Mitra robot. Hover or tap to see the features.",
      featuresLabel: "Main features",
    },
    features: [
      {
        icon: "mic",
        title: "Voice and text",
        sub: "Ask the way you speak",
        detail: "Speak or type your question. Mitra replies in simple words and reads the answer aloud.",
      },
      {
        icon: "bowl",
        title: "Food and nutrition",
        sub: "Simple Indian meals",
        detail: "Learn what to eat for a healthy day, with simple Indian food examples.",
      },
      {
        icon: "globe",
        title: "Two languages",
        sub: "Kannada and English",
        detail: "Ask in Kannada or English. Change the language any time.",
      },
      {
        icon: "moon",
        title: "Yoga and sleep",
        sub: "Easy daily habits",
        detail: "Small daily habits for better sleep, less stress and calm.",
      },
      {
        icon: "alert",
        title: "Emergency alerts",
        sub: "Shows 112 and 108",
        detail: "Emergency help is one tap away. Do not wait for an app in an emergency.",
      },
      {
        icon: "news",
        title: "Health news",
        sub: "With source links",
        detail: "Read simple health news. Each item shows where the news comes from.",
      },
    ],
    about: {
      tag: "About",
      title: "What is Arogya Mitra?",
      text: "Arogya Mitra is a voice-first health helper for villages and towns. Ask a health question by voice or text. Mitra gives simple, general information in Kannada or English. It does not replace a doctor.",
      points: [
        "Simple health information in Kannada and English.",
        "Voice and text, so you can ask your way.",
        "Tells you when it is time to see a doctor.",
      ],
      emergencyTitle: "In an emergency, do not wait.",
      emergencyText: "Do not wait for an answer from the app. Call or go to the nearest hospital now.",
      emergencyNumbers: [
        { number: "112", label: "All emergencies" },
        { number: "108", label: "Ambulance" },
      ],
    },
    benefits: {
      tag: "Benefits",
      title: "What you can do here",
      sub: "All tools in one place. Simple to use, even on a small phone.",
      items: [
        { icon: "mic", title: "Voice Assistant", text: "Ask health questions by voice or text." },
        {
          icon: "hospital",
          title: "Nearby Hospitals",
          text: "Find PHC, CHC, government and private hospitals near you.",
        },
        { icon: "bell", title: "Health Reminders", text: "Set reminders for medicine and checkups." },
        {
          icon: "mother",
          title: "Mother and Child Care",
          text: "Simple guidance for mothers and children.",
        },
        {
          icon: "scheme",
          title: "Government Schemes",
          text: "Learn about health schemes you can use.",
        },
        { icon: "siren", title: "Emergency Help", text: "Call 112 or 108 with one tap." },
      ],
    },
    steps: {
      tag: "How it works",
      title: "Three simple steps",
      items: [
        {
          step: "01",
          title: "Create your account",
          text: "Add your name, place and mobile number.",
        },
        { step: "02", title: "Ask in your voice", text: "Speak or type your health question." },
        {
          step: "03",
          title: "Get clear guidance",
          text: "Hear a simple answer and know when to see a doctor.",
        },
      ],
    },
    examples: {
      tag: "Examples",
      title: "Example feedback",
      note: "These are sample quotes to show how the app can help. They are not from real users.",
      chip: "Example",
      items: [
        "I asked about fever for my child in Kannada. The answer was simple and clear.",
        "I set a reminder for my tablets. Now I do not forget them.",
        "I checked the emergency page. It shows 112 and 108 clearly.",
      ],
    },
    faq: {
      tag: "FAQ",
      title: "Common questions",
      items: [
        {
          q: "Is Arogya Mitra a doctor?",
          a: "No. It gives general health information only. It does not diagnose or give medicine doses. Always see a doctor for treatment.",
        },
        { q: "Is it free to use?", a: "Yes. You can ask questions without paying." },
        { q: "Which languages can I use?", a: "Kannada and English." },
        {
          q: "What if I have an emergency?",
          a: "Do not wait for the app. Call 112 or 108 now, or go to the nearest hospital.",
        },
        {
          q: "Who can see my health details?",
          a: "Only you can see your saved details. Keep your password private.",
        },
      ],
    },
    privacy: {
      tag: "Privacy",
      title: "Your privacy",
      text: "Your account details, place and health questions are saved only to run Arogya Mitra. We do not sell your data or share it with others.",
      points: [
        "Your health profile belongs to your account only.",
        "Keep your password private. Do not share your login.",
      ],
    },
    footer: {
      tagline: "Simple health information, in the language you speak.",
      disclaimer:
        "Arogya Mitra gives general health information only. It is not a doctor and does not give a diagnosis or medicine doses. In an emergency, call 112 or 108.",
      copyright: "© 2026 Arogya Mitra · College project.",
    },
    soon: {
      assistant: {
        title: "Voice assistant",
        text: "Coming soon. The voice assistant is not ready yet.",
      },
      back: "Back to home",
    },
  },

  kn: {
    brand: "ಆರೋಗ್ಯ ಮಿತ್ರ",
    navLabel: "ಮುಖ್ಯ ಮೆನು",
    menuOpen: "ಮೆನು ತೆರೆಯಿರಿ",
    menuClose: "ಮೆನು ಮುಚ್ಚಿ",
    nav: { about: "ನಮ್ಮ ಬಗ್ಗೆ", benefits: "ಪ್ರಯೋಜನಗಳು", faq: "ಪ್ರಶ್ನೆಗಳು", privacy: "ಗೌಪ್ಯತೆ" },
    login: "ಲಾಗಿನ್",
    dashboard: "ಡ್ಯಾಶ್‌ಬೋರ್ಡ್",
    hero: {
      line1: "ನೀವು ಮಾತನಾಡುವ ಭಾಷೆಯಲ್ಲಿ",
      line2: "ನಿಮ್ಮ ಆರೋಗ್ಯದ ಬಗ್ಗೆ ಕೇಳಿ.",
      sub: "ಕನ್ನಡ ಅಥವಾ ಇಂಗ್ಲಿಷ್‌ನಲ್ಲಿ ಮಾತನಾಡಿ ಅಥವಾ ಟೈಪ್ ಮಾಡಿ. ಮಿತ್ರ ನಿಮಗೆ ಸರಳವಾದ ಸಾಮಾನ್ಯ ಮಾಹಿತಿ ನೀಡುತ್ತದೆ ಮತ್ತು ವೈದ್ಯರನ್ನು ಯಾವಾಗ ನೋಡಬೇಕು ಎಂದು ಹೇಳುತ್ತದೆ.",
      askVoice: "ಧ್ವನಿಯಲ್ಲಿ ಕೇಳಿ",
      createAccount: "ಖಾತೆ ತೆರೆಯಿರಿ",
      robotLabel: "ಮಿತ್ರ ರೋಬೋಟ್. ವೈಶಿಷ್ಟ್ಯಗಳನ್ನು ನೋಡಲು ಮೇಲೆ ಸುಳಿದಾಡಿ ಅಥವಾ ಟ್ಯಾಪ್ ಮಾಡಿ.",
      featuresLabel: "ಮುಖ್ಯ ವೈಶಿಷ್ಟ್ಯಗಳು",
    },
    features: [
      {
        icon: "mic",
        title: "ಧ್ವನಿ ಮತ್ತು ಪಠ್ಯ",
        sub: "ನೀವು ಮಾತನಾಡುವ ರೀತಿಯಲ್ಲಿ ಕೇಳಿ",
        detail: "ನಿಮ್ಮ ಪ್ರಶ್ನೆಯನ್ನು ಮಾತನಾಡಿ ಅಥವಾ ಟೈಪ್ ಮಾಡಿ. ಮಿತ್ರ ಸರಳ ಮಾತುಗಳಲ್ಲಿ ಉತ್ತರ ನೀಡಿ ಅದನ್ನು ಓದಿ ಹೇಳುತ್ತದೆ.",
      },
      {
        icon: "bowl",
        title: "ಆಹಾರ ಮತ್ತು ಪೋಷಣೆ",
        sub: "ಸರಳ ಭಾರತೀಯ ಆಹಾರ",
        detail: "ಆರೋಗ್ಯಕರ ದಿನಕ್ಕಾಗಿ ಏನು ತಿನ್ನಬೇಕು ಎಂದು ಸರಳ ಭಾರತೀಯ ಆಹಾರದ ಉದಾಹರಣೆಗಳೊಂದಿಗೆ ತಿಳಿಯಿರಿ.",
      },
      {
        icon: "globe",
        title: "ಎರಡು ಭಾಷೆಗಳು",
        sub: "ಕನ್ನಡ ಮತ್ತು ಇಂಗ್ಲಿಷ್",
        detail: "ಕನ್ನಡ ಅಥವಾ ಇಂಗ್ಲಿಷ್‌ನಲ್ಲಿ ಕೇಳಿ. ಯಾವಾಗ ಬೇಕಾದರೂ ಭಾಷೆ ಬದಲಾಯಿಸಿ.",
      },
      {
        icon: "moon",
        title: "ಯೋಗ ಮತ್ತು ನಿದ್ರೆ",
        sub: "ಸುಲಭ ದಿನನಿತ್ಯದ ಅಭ್ಯಾಸಗಳು",
        detail: "ಒಳ್ಳೆಯ ನಿದ್ರೆ, ಕಡಿಮೆ ಒತ್ತಡ ಮತ್ತು ಶಾಂತಿಗಾಗಿ ಸಣ್ಣ ದಿನನಿತ್ಯದ ಅಭ್ಯಾಸಗಳು.",
      },
      {
        icon: "alert",
        title: "ತುರ್ತು ಎಚ್ಚರಿಕೆ",
        sub: "112 ಮತ್ತು 108 ತೋರಿಸುತ್ತದೆ",
        detail: "ತುರ್ತು ಸಹಾಯ ಒಂದೇ ಟ್ಯಾಪ್‌ನಲ್ಲಿ. ತುರ್ತಿನಲ್ಲಿ ಆ್ಯಪ್‌ಗಾಗಿ ಕಾಯಬೇಡಿ.",
      },
      {
        icon: "news",
        title: "ಆರೋಗ್ಯ ಸುದ್ದಿ",
        sub: "ಮೂಲ ಲಿಂಕ್‌ಗಳೊಂದಿಗೆ",
        detail: "ಸರಳ ಆರೋಗ್ಯ ಸುದ್ದಿ ಓದಿ. ಪ್ರತಿ ಸುದ್ದಿಯ ಮೂಲ ಎಲ್ಲಿಂದ ಬಂತು ಎಂದು ತೋರಿಸುತ್ತದೆ.",
      },
    ],
    about: {
      tag: "ನಮ್ಮ ಬಗ್ಗೆ",
      title: "ಆರೋಗ್ಯ ಮಿತ್ರ ಎಂದರೇನು?",
      text: "ಆರೋಗ್ಯ ಮಿತ್ರ ಹಳ್ಳಿ ಮತ್ತು ಪಟ್ಟಣಗಳಿಗಾಗಿ ಧ್ವನಿ ಆಧಾರಿತ ಆರೋಗ್ಯ ಸಹಾಯಕ. ಆರೋಗ್ಯ ಪ್ರಶ್ನೆಯನ್ನು ಧ್ವನಿ ಅಥವಾ ಪಠ್ಯದಲ್ಲಿ ಕೇಳಿ. ಮಿತ್ರ ಕನ್ನಡ ಅಥವಾ ಇಂಗ್ಲಿಷ್‌ನಲ್ಲಿ ಸರಳವಾದ ಸಾಮಾನ್ಯ ಮಾಹಿತಿ ನೀಡುತ್ತದೆ. ಇದು ವೈದ್ಯರ ಬದಲಿ ಅಲ್ಲ.",
      points: [
        "ಕನ್ನಡ ಮತ್ತು ಇಂಗ್ಲಿಷ್‌ನಲ್ಲಿ ಸರಳ ಆರೋಗ್ಯ ಮಾಹಿತಿ.",
        "ಧ್ವನಿ ಮತ್ತು ಪಠ್ಯ, ನಿಮ್ಮ ಇಷ್ಟದ ರೀತಿಯಲ್ಲಿ ಕೇಳಿ.",
        "ವೈದ್ಯರನ್ನು ಯಾವಾಗ ನೋಡಬೇಕು ಎಂದು ಹೇಳುತ್ತದೆ.",
      ],
      emergencyTitle: "ತುರ್ತಿನಲ್ಲಿ ಕಾಯಬೇಡಿ.",
      emergencyText: "ಆ್ಯಪ್‌ನ ಉತ್ತರಕ್ಕಾಗಿ ಕಾಯಬೇಡಿ. ಈಗಲೇ ಕರೆ ಮಾಡಿ ಅಥವಾ ಹತ್ತಿರದ ಆಸ್ಪತ್ರೆಗೆ ಹೋಗಿ.",
      emergencyNumbers: [
        { number: "112", label: "ಎಲ್ಲಾ ತುರ್ತುಗಳು" },
        { number: "108", label: "ಆಂಬ್ಯುಲೆನ್ಸ್" },
      ],
    },
    benefits: {
      tag: "ಪ್ರಯೋಜನಗಳು",
      title: "ಇಲ್ಲಿ ನೀವು ಏನು ಮಾಡಬಹುದು",
      sub: "ಎಲ್ಲಾ ಸೌಲಭ್ಯಗಳು ಒಂದೇ ಜಾಗದಲ್ಲಿ. ಸಣ್ಣ ಫೋನ್‌ನಲ್ಲೂ ಸುಲಭ.",
      items: [
        { icon: "mic", title: "ಧ್ವನಿ ಸಹಾಯಕ", text: "ಧ್ವನಿ ಅಥವಾ ಪಠ್ಯದಲ್ಲಿ ಆರೋಗ್ಯ ಪ್ರಶ್ನೆ ಕೇಳಿ." },
        {
          icon: "hospital",
          title: "ಹತ್ತಿರದ ಆಸ್ಪತ್ರೆಗಳು",
          text: "ನಿಮ್ಮ ಹತ್ತಿರದ PHC, CHC, ಸರ್ಕಾರಿ ಮತ್ತು ಖಾಸಗಿ ಆಸ್ಪತ್ರೆಗಳನ್ನು ಹುಡುಕಿ.",
        },
        {
          icon: "bell",
          title: "ಆರೋಗ್ಯ ಜ್ಞಾಪನೆಗಳು",
          text: "ಔಷಧಿ ಮತ್ತು ತಪಾಸಣೆಗೆ ಜ್ಞಾಪನೆ ಇಡಿ.",
        },
        {
          icon: "mother",
          title: "ತಾಯಿ ಮತ್ತು ಮಗುವಿನ ಆರೈಕೆ",
          text: "ತಾಯಂದಿರು ಮತ್ತು ಮಕ್ಕಳಿಗೆ ಸರಳ ಮಾಹಿತಿ.",
        },
        {
          icon: "scheme",
          title: "ಸರ್ಕಾರಿ ಯೋಜನೆಗಳು",
          text: "ನೀವು ಬಳಸಬಹುದಾದ ಆರೋಗ್ಯ ಯೋಜನೆಗಳ ಬಗ್ಗೆ ತಿಳಿಯಿರಿ.",
        },
        { icon: "siren", title: "ತುರ್ತು ಸಹಾಯ", text: "ಒಂದೇ ಟ್ಯಾಪ್‌ನಲ್ಲಿ 112 ಅಥವಾ 108 ಗೆ ಕರೆ ಮಾಡಿ." },
      ],
    },
    steps: {
      tag: "ಹೇಗೆ ಕೆಲಸ ಮಾಡುತ್ತದೆ",
      title: "ಮೂರು ಸರಳ ಹೆಜ್ಜೆಗಳು",
      items: [
        {
          step: "01",
          title: "ಖಾತೆ ತೆರೆಯಿರಿ",
          text: "ನಿಮ್ಮ ಹೆಸರು, ಸ್ಥಳ ಮತ್ತು ಮೊಬೈಲ್ ಸಂಖ್ಯೆ ಸೇರಿಸಿ.",
        },
        {
          step: "02",
          title: "ನಿಮ್ಮ ಧ್ವನಿಯಲ್ಲಿ ಕೇಳಿ",
          text: "ನಿಮ್ಮ ಆರೋಗ್ಯ ಪ್ರಶ್ನೆ ಮಾತನಾಡಿ ಅಥವಾ ಟೈಪ್ ಮಾಡಿ.",
        },
        {
          step: "03",
          title: "ಸ್ಪಷ್ಟ ಮಾಹಿತಿ ಪಡೆಯಿರಿ",
          text: "ಸರಳ ಉತ್ತರ ಕೇಳಿ ಮತ್ತು ವೈದ್ಯರನ್ನು ಯಾವಾಗ ನೋಡಬೇಕು ಎಂದು ತಿಳಿಯಿರಿ.",
        },
      ],
    },
    examples: {
      tag: "ಉದಾಹರಣೆಗಳು",
      title: "ಉದಾಹರಣೆ ಪ್ರತಿಕ್ರಿಯೆ",
      note: "ಆ್ಯಪ್ ಹೇಗೆ ಸಹಾಯ ಮಾಡುತ್ತದೆ ಎಂದು ತೋರಿಸಲು ಇವು ಉದಾಹರಣೆ ಮಾತುಗಳು. ಇವು ನಿಜವಾದ ಬಳಕೆದಾರರ ಮಾತುಗಳಲ್ಲ.",
      chip: "ಉದಾಹರಣೆ",
      items: [
        "ಮಗುವಿನ ಜ್ವರದ ಬಗ್ಗೆ ಕನ್ನಡದಲ್ಲಿ ಕೇಳಿದೆ. ಉತ್ತರ ಸರಳ ಮತ್ತು ಸ್ಪಷ್ಟವಾಗಿತ್ತು.",
        "ನನ್ನ ಮಾತ್ರೆಗಳಿಗೆ ಜ್ಞಾಪನೆ ಇಟ್ಟೆ. ಈಗ ಮರೆಯುವುದಿಲ್ಲ.",
        "ತುರ್ತು ಪುಟ ನೋಡಿದೆ. ಅದು 112 ಮತ್ತು 108 ಸ್ಪಷ್ಟವಾಗಿ ತೋರಿಸುತ್ತದೆ.",
      ],
    },
    faq: {
      tag: "ಪ್ರಶ್ನೆಗಳು",
      title: "ಸಾಮಾನ್ಯ ಪ್ರಶ್ನೆಗಳು",
      items: [
        {
          q: "ಆರೋಗ್ಯ ಮಿತ್ರ ವೈದ್ಯರೇ?",
          a: "ಇಲ್ಲ. ಇದು ಸಾಮಾನ್ಯ ಆರೋಗ್ಯ ಮಾಹಿತಿ ಮಾತ್ರ ನೀಡುತ್ತದೆ. ಇದು ರೋಗ ನಿರ್ಣಯ ಅಥವಾ ಔಷಧದ ಪ್ರಮಾಣ ಹೇಳುವುದಿಲ್ಲ. ಚಿಕಿತ್ಸೆಗಾಗಿ ಯಾವಾಗಲೂ ವೈದ್ಯರನ್ನು ನೋಡಿ.",
        },
        { q: "ಇದು ಬಳಸಲು ಉಚಿತವೇ?", a: "ಹೌದು. ಹಣ ಕೊಡದೆ ಪ್ರಶ್ನೆ ಕೇಳಬಹುದು." },
        { q: "ನಾನು ಯಾವ ಭಾಷೆಗಳನ್ನು ಬಳಸಬಹುದು?", a: "ಕನ್ನಡ ಮತ್ತು ಇಂಗ್ಲಿಷ್." },
        {
          q: "ನನಗೆ ತುರ್ತು ಆದರೆ ಏನು ಮಾಡಬೇಕು?",
          a: "ಆ್ಯಪ್‌ಗಾಗಿ ಕಾಯಬೇಡಿ. ಈಗಲೇ 112 ಅಥವಾ 108 ಗೆ ಕರೆ ಮಾಡಿ, ಅಥವಾ ಹತ್ತಿರದ ಆಸ್ಪತ್ರೆಗೆ ಹೋಗಿ.",
        },
        {
          q: "ನನ್ನ ಆರೋಗ್ಯ ವಿವರಗಳನ್ನು ಯಾರು ನೋಡಬಹುದು?",
          a: "ನಿಮ್ಮ ಉಳಿಸಿದ ವಿವರಗಳನ್ನು ನೀವು ಮಾತ್ರ ನೋಡಬಹುದು. ನಿಮ್ಮ ಪಾಸ್‌ವರ್ಡ್ ಗುಪ್ತವಾಗಿ ಇಡಿ.",
        },
      ],
    },
    privacy: {
      tag: "ಗೌಪ್ಯತೆ",
      title: "ನಿಮ್ಮ ಗೌಪ್ಯತೆ",
      text: "ಆರೋಗ್ಯ ಮಿತ್ರ ನಡೆಸಲು ಮಾತ್ರ ನಿಮ್ಮ ಖಾತೆ ವಿವರ, ಸ್ಥಳ ಮತ್ತು ಆರೋಗ್ಯ ಪ್ರಶ್ನೆಗಳನ್ನು ಉಳಿಸಲಾಗುತ್ತದೆ. ನಾವು ನಿಮ್ಮ ಮಾಹಿತಿಯನ್ನು ಮಾರಾಟ ಮಾಡುವುದಿಲ್ಲ ಅಥವಾ ಬೇರೆಯವರಿಗೆ ಹಂಚುವುದಿಲ್ಲ.",
      points: [
        "ನಿಮ್ಮ ಆರೋಗ್ಯ ಪ್ರೊಫೈಲ್ ನಿಮ್ಮ ಖಾತೆಗೆ ಮಾತ್ರ ಸೇರಿದೆ.",
        "ನಿಮ್ಮ ಪಾಸ್‌ವರ್ಡ್ ಗುಪ್ತವಾಗಿ ಇಡಿ. ಲಾಗಿನ್ ವಿವರ ಯಾರಿಗೂ ಹೇಳಬೇಡಿ.",
      ],
    },
    footer: {
      tagline: "ನಿಮ್ಮ ಭಾಷೆಯಲ್ಲಿ ಸರಳ ಆರೋಗ್ಯ ಮಾಹಿತಿ.",
      disclaimer:
        "ಆರೋಗ್ಯ ಮಿತ್ರ ಸಾಮಾನ್ಯ ಆರೋಗ್ಯ ಮಾಹಿತಿ ಮಾತ್ರ ನೀಡುತ್ತದೆ. ಇದು ವೈದ್ಯರಲ್ಲ ಮತ್ತು ರೋಗ ನಿರ್ಣಯ ಅಥವಾ ಔಷಧದ ಪ್ರಮಾಣ ಹೇಳುವುದಿಲ್ಲ. ತುರ್ತಿನಲ್ಲಿ 112 ಅಥವಾ 108 ಗೆ ಕರೆ ಮಾಡಿ.",
      copyright: "© 2026 ಆರೋಗ್ಯ ಮಿತ್ರ · ಕಾಲೇಜು ಯೋಜನೆ.",
    },
    soon: {
      assistant: {
        title: "ಧ್ವನಿ ಸಹಾಯಕ",
        text: "ಶೀಘ್ರದಲ್ಲಿ ಬರಲಿದೆ. ಧ್ವನಿ ಸಹಾಯಕ ಇನ್ನೂ ಸಿದ್ಧವಾಗಿಲ್ಲ.",
      },
      back: "ಮುಖಪುಟಕ್ಕೆ ಹಿಂತಿರುಗಿ",
    },
  },
};
