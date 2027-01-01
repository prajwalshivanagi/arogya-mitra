import type { Language } from "./LanguageContext";

// Text for the block 9-11 pages: reminders, health history, ASHA workers,
// health profile, health news and emergency help. English and Kannada only.

export type ModuleCopy = {
  common: {
    loading: string;
    retry: string;
    error: string;
    session: string;
    network: string;
    dbNotConfigured: string;
    back: string;
    cancel: string;
    delete: string;
    edit: string;
  };
  reminders: {
    tag: string;
    title: string;
    sub: string;
    addTitle: string;
    editTitle: string;
    titleLabel: string;
    titlePlaceholder: string;
    typeLabel: string;
    types: { medicine: string; checkup: string; vaccine: string; other: string };
    timeLabel: string;
    repeatLabel: string;
    repeats: { daily: string; weekly: string; monthly: string; once: string };
    noteLabel: string;
    notePlaceholder: string;
    add: string;
    update: string;
    empty: string;
    emptyHint: string;
    active: string;
    paused: string;
    markDone: string;
    doneAt: string;
    confirmDelete: string;
    loadError: string;
    saveError: string;
    note: string;
  };
  history: {
    tag: string;
    title: string;
    sub: string;
    empty: string;
    emptyHint: string;
    ask: string;
    clearAll: string;
    confirmClear: string;
    noAnswer: string;
    question: string;
    answer: string;
    loadError: string;
    deleteError: string;
    note: string;
  };
  asha: {
    tag: string;
    title: string;
    sub: string;
    districtLabel: string;
    talukLabel: string;
    queryLabel: string;
    districtPlaceholder: string;
    talukPlaceholder: string;
    queryPlaceholder: string;
    search: string;
    found: string;
    empty: string;
    emptyHint: string;
    noWorkers: string;
    call: string;
    sampleNumber: string;
    askHelp: string;
    requestTitle: string;
    requestFor: string;
    requestGeneral: string;
    reasonLabel: string;
    reasonPlaceholder: string;
    send: string;
    sending: string;
    sent: string;
    myRequests: string;
    requestsEmpty: string;
    status: { pending: string; contacted: string; done: string };
    loadError: string;
    requestError: string;
    note: string;
  };
  profile: {
    tag: string;
    title: string;
    sub: string;
    accountTitle: string;
    name: string;
    email: string;
    mobile: string;
    place: string;
    healthTitle: string;
    bloodGroup: string;
    bloodGroupSelect: string;
    allergies: string;
    allergiesPlaceholder: string;
    conditions: string;
    conditionsPlaceholder: string;
    medications: string;
    medicationsPlaceholder: string;
    contactTitle: string;
    contactName: string;
    contactNamePlaceholder: string;
    contactPhone: string;
    contactPhonePlaceholder: string;
    save: string;
    saving: string;
    saved: string;
    loadError: string;
    saveError: string;
    phoneInvalid: string;
    note: string;
  };
  news: {
    tag: string;
    title: string;
    sub: string;
    empty: string;
    emptyHint: string;
    aiNeeded: string;
    busy: string;
    unavailable: string;
    refresh: string;
    readMore: string;
    source: string;
    updated: string;
    note: string;
    loadError: string;
  };
  emergency: {
    tag: string;
    title: string;
    sub: string;
    call112: string;
    call108: string;
    label112: string;
    label108: string;
    strip: string;
    situationsTitle: string;
    situations: { id: string; label: string; what: string; contact: string }[];
    whenTitle: string;
    when: string[];
    doTitle: string;
    doList: string[];
    dontTitle: string;
    dontList: string[];
    note: string;
  };
};

export const moduleCopy: Record<Language, ModuleCopy> = {
  en: {
    common: {
      loading: "Loading...",
      retry: "Try again",
      error: "Something went wrong. Please try again.",
      session: "Your login has expired. Log in again.",
      network: "Cannot reach the server. Check that the backend is running.",
      dbNotConfigured:
        "The server database is not set up yet. Add DATABASE_URL in server/.env and restart the server.",
      back: "Back to dashboard",
      cancel: "Cancel",
      delete: "Delete",
      edit: "Edit",
    },
    reminders: {
      tag: "Health reminders",
      title: "Medicine and check-up reminders",
      sub: "Keep a list of your medicines, check-ups and vaccines. You can mark one as done and see it here.",
      addTitle: "Add a reminder",
      editTitle: "Edit this reminder",
      titleLabel: "What is it for?",
      titlePlaceholder: "e.g. BP tablet after breakfast",
      typeLabel: "Type",
      types: { medicine: "Medicine", checkup: "Check-up", vaccine: "Vaccine", other: "Other" },
      timeLabel: "Time",
      repeatLabel: "Repeat",
      repeats: { daily: "Every day", weekly: "Every week", monthly: "Every month", once: "Only once" },
      noteLabel: "Note (optional)",
      notePlaceholder: "e.g. Take with water",
      add: "Add reminder",
      update: "Save changes",
      empty: "No reminders yet.",
      emptyHint: "Add your first reminder using the form above.",
      active: "On",
      paused: "Paused",
      markDone: "Mark as done",
      doneAt: "Last done: {time}",
      confirmDelete: "Delete this reminder?",
      loadError: "Could not load your reminders. Please try again.",
      saveError: "Could not save the reminder. Please try again.",
      note: "This page keeps your list. It does not send phone notifications or alarm sounds. Always follow your doctor's advice on medicines.",
    },
    history: {
      tag: "Health history",
      title: "Your questions and answers",
      sub: "Every question you asked the voice assistant is saved here with its answer.",
      empty: "No questions yet.",
      emptyHint: "Ask a health question to the voice assistant. It will show up here.",
      ask: "Ask a question",
      clearAll: "Clear all history",
      confirmClear: "Delete all your questions and answers? This cannot be undone.",
      noAnswer: "No answer was saved for this question.",
      question: "You asked",
      answer: "Arogya Mitra said",
      loadError: "Could not load your history. Please try again.",
      deleteError: "Could not delete this item. Please try again.",
      note: "Answers are general health information only. They are not a diagnosis or a medicine dose.",
    },
    asha: {
      tag: "ASHA Karyakarte",
      title: "Find an ASHA worker near you",
      sub: "Search by district and taluk. You can call an ASHA worker or send a help request.",
      districtLabel: "District",
      talukLabel: "Taluk",
      queryLabel: "Name or village",
      districtPlaceholder: "e.g. Gadag",
      talukPlaceholder: "e.g. Mundargi",
      queryPlaceholder: "e.g. Patil or Hulkoti",
      search: "Search",
      found: "{count} workers found",
      empty: "No ASHA worker found for this area.",
      emptyHint: "Try your district only, or clear the taluk and search again.",
      noWorkers:
        "The ASHA worker list is empty. Run `npm run db:seed` inside the server folder to add sample workers.",
      call: "Call",
      sampleNumber: "Sample number. Not for calling.",
      askHelp: "Ask for help",
      requestTitle: "Send a help request",
      requestFor: "For: {name}",
      requestGeneral: "For: any ASHA worker",
      reasonLabel: "What help do you need?",
      reasonPlaceholder: "e.g. My mother needs a check-up. Please call me.",
      send: "Send request",
      sending: "Sending...",
      sent: "Your request was saved. The ASHA worker or health team can see it.",
      myRequests: "My requests",
      requestsEmpty: "You have not sent any request yet.",
      status: { pending: "Pending", contacted: "Contacted", done: "Done" },
      loadError: "Could not load the ASHA worker list. Please try again.",
      requestError: "Could not send your request. Please try again.",
      note: "This list is sample data from the Gadag district resource pack. The 200 records are sample entries. Phone numbers are placeholders and cannot be called. Replace them with verified official data before real use. In an emergency, call 112 or 108.",
    },
    profile: {
      tag: "My Health Profile",
      title: "My health profile",
      sub: "Save your blood group, allergies and an emergency contact. Only you can see this.",
      accountTitle: "Account details",
      name: "Full name",
      email: "Email",
      mobile: "Mobile",
      place: "Village, taluk, district",
      healthTitle: "Health details",
      bloodGroup: "Blood group",
      bloodGroupSelect: "Select blood group",
      allergies: "Allergies",
      allergiesPlaceholder: "e.g. Dust, penicillin",
      conditions: "Long-term conditions",
      conditionsPlaceholder: "e.g. Diabetes, high blood pressure",
      medications: "Medicines you take now",
      medicationsPlaceholder: "e.g. BP tablet in the morning",
      contactTitle: "Emergency contact",
      contactName: "Contact name",
      contactNamePlaceholder: "e.g. Ravi (son)",
      contactPhone: "Contact mobile number",
      contactPhonePlaceholder: "10-digit mobile number",
      save: "Save profile",
      saving: "Saving...",
      saved: "Your profile was saved.",
      loadError: "Could not load your profile. Please try again.",
      saveError: "Could not save your profile. Please try again.",
      phoneInvalid: "Enter a 10-digit mobile number that starts with 6, 7, 8 or 9.",
      note: "This profile is for your own record and for your family. It is not sent to the AI, and it is not shared with anyone else.",
    },
    news: {
      tag: "Health news",
      title: "Recent health news",
      sub: "Health news and updates from the web. The list is refreshed every few hours.",
      empty: "No health news right now.",
      emptyHint: "Please try again in a little while.",
      aiNeeded: "Health news needs the AI. Add GEMINI_API_KEY in server/.env and restart the server.",
      busy: "The AI is busy right now. Please try again in a minute.",
      unavailable: "The AI service did not answer. Check the internet and try again.",
      refresh: "Refresh",
      readMore: "Read full story",
      source: "Source",
      updated: "Updated {time}",
      note: "News comes from Google Search through Gemini. Check the source before you trust it. This is not medical advice.",
      loadError: "Could not load health news. Please try again.",
    },
    emergency: {
      tag: "Emergency help",
      title: "In an emergency, call now",
      sub: "Do not wait for the AI or for this page. Call 112 or 108 and go to the nearest hospital.",
      call112: "Call 112",
      call108: "Call 108",
      label112: "All emergencies",
      label108: "Ambulance",
      strip: "Tap a number to call from your phone. These calls are free.",
      situationsTitle: "Choose the situation",
      situations: [
        {
          id: "danger",
          label: "Police, fire or medical emergency",
          what: "Move to safety if you can. Call the national emergency number.",
          contact: "Call 112.",
        },
        {
          id: "ambulance",
          label: "Ambulance needed",
          what: "Ask for an ambulance. Tell the location, a callback number and what the emergency is.",
          contact: "108 is commonly used for ambulances in Karnataka. Availability may vary.",
        },
        {
          id: "pregnancy",
          label: "Pregnancy or newborn emergency",
          what: "Go to the nearest hospital with emergency care for mothers and newborns. Do not wait for clinic hours.",
          contact: "Call 112 or 108 as needed, and contact the nearest government hospital.",
        },
        {
          id: "poison",
          label: "Poisoning or swallowed something",
          what: "Get urgent medical help. Do not make the person vomit. Do not give home remedies unless a doctor says so.",
          contact: "Call 112 or go to the emergency department. Carry the bottle or packet if it is safe.",
        },
        {
          id: "child",
          label: "A child is in danger",
          what: "If a child is in immediate danger, call emergency services and local child-protection authorities.",
          contact: "Call 112 for immediate danger. Check current child helpline numbers from official sources.",
        },
      ],
      whenTitle: "Call 112 or 108 at once for:",
      when: [
        "Chest pain, or pain spreading to the arm or jaw",
        "Trouble breathing or blue lips",
        "Heavy bleeding that does not stop",
        "Fainting, fits or sudden weakness on one side of the body",
        "Snake bite, electric shock or severe burns",
        "Labour pain, or a baby who is very ill",
      ],
      doTitle: "What to do while you wait",
      doList: [
        "Stay calm and stay with the person.",
        "Call 112 or 108 and tell them your village and the nearest landmark.",
        "If the person is not breathing, ask the 108 team what to do.",
        "Keep the person warm and lying on their side if they are vomiting.",
        "Send someone to show the way to the road or the school or temple gate.",
      ],
      dontTitle: "Do not",
      dontList: [
        "Do not give food or water to a person who is unconscious.",
        "Do not cut or suck a snake bite.",
        "Do not wait for an AI answer before you call for help.",
      ],
      note: "Arogya Mitra gives general health information only. It is not a doctor and cannot treat anyone.",
    },
  },

  kn: {
    common: {
      loading: "ತುಂಬುತ್ತಿದೆ...",
      retry: "ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ",
      error: "ಏನೋ ತಪ್ಪಾಗಿದೆ. ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.",
      session: "ನಿಮ್ಮ ಲಾಗಿನ್ ಮುಗಿದಿದೆ. ಮತ್ತೆ ಲಾಗಿನ್ ಮಾಡಿ.",
      network: "ಸರ್ವರ್ ಸಿಗುತ್ತಿಲ್ಲ. ಬ್ಯಾಕೆಂಡ್ ಚಾಲನೆಯಲ್ಲಿದೆಯೇ ನೋಡಿ.",
      dbNotConfigured:
        "ಸರ್ವರ್ ಡೇಟಾಬೇಸ್ ಇನ್ನೂ ಸಿದ್ಧವಾಗಿಲ್ಲ. server/.env ನಲ್ಲಿ DATABASE_URL ಸೇರಿಸಿ ಸರ್ವರ್ ಮತ್ತೆ ಶುರು ಮಾಡಿ.",
      back: "ಡ್ಯಾಶ್‌ಬೋರ್ಡ್‌ಗೆ ಹಿಂತಿರುಗಿ",
      cancel: "ರದ್ದುಮಾಡಿ",
      delete: "ಅಳಿಸಿ",
      edit: "ಬದಲಾಯಿಸಿ",
    },
    reminders: {
      tag: "ಆರೋಗ್ಯ ಜ್ಞಾಪನೆಗಳು",
      title: "ಔಷಧ ಮತ್ತು ತಪಾಸಣೆ ಜ್ಞಾಪನೆಗಳು",
      sub: "ನಿಮ್ಮ ಔಷಧ, ತಪಾಸಣೆ ಮತ್ತು ಲಸಿಕೆಗಳ ಪಟ್ಟಿ ಇಟ್ಟುಕೊಳ್ಳಿ. ಮುಗಿದ ಮೇಲೆ ಗುರುತು ಮಾಡಿ ಇಲ್ಲಿ ನೋಡಿ.",
      addTitle: "ಹೊಸ ಜ್ಞಾಪನೆ ಸೇರಿಸಿ",
      editTitle: "ಈ ಜ್ಞಾಪನೆ ಬದಲಾಯಿಸಿ",
      titleLabel: "ಯಾವುದಕ್ಕಾಗಿ?",
      titlePlaceholder: "ಉದಾ. ತಿಂಡಿ ನಂತರ ಬಿಪಿ ಮಾತ್ರೆ",
      typeLabel: "ಬಗೆ",
      types: { medicine: "ಔಷಧ", checkup: "ತಪಾಸಣೆ", vaccine: "ಲಸಿಕೆ", other: "ಬೇರೆ" },
      timeLabel: "ಸಮಯ",
      repeatLabel: "ಪುನರಾವರ್ತನೆ",
      repeats: { daily: "ಪ್ರತಿದಿನ", weekly: "ಪ್ರತಿ ವಾರ", monthly: "ಪ್ರತಿ ತಿಂಗಳು", once: "ಒಮ್ಮೆ ಮಾತ್ರ" },
      noteLabel: "ಟಿಪ್ಪಣಿ (ಐಚ್ಛಿಕ)",
      notePlaceholder: "ಉದಾ. ನೀರಿನೊಂದಿಗೆ ತೆಗೆದುಕೊಳ್ಳಿ",
      add: "ಜ್ಞಾಪನೆ ಸೇರಿಸಿ",
      update: "ಬದಲಾವಣೆ ಉಳಿಸಿ",
      empty: "ಇನ್ನೂ ಯಾವುದೇ ಜ್ಞಾಪನೆ ಇಲ್ಲ.",
      emptyHint: "ಮೇಲಿನ ಫಾರ್ಮ್ ಬಳಸಿ ಮೊದಲ ಜ್ಞಾಪನೆ ಸೇರಿಸಿ.",
      active: "ಚಾಲು",
      paused: "ನಿಂತಿದೆ",
      markDone: "ಮುಗಿಯಿತು ಎಂದು ಗುರುತು ಮಾಡಿ",
      doneAt: "ಕೊನೆಯ ಬಾರಿ ಮುಗಿದಿದೆ: {time}",
      confirmDelete: "ಈ ಜ್ಞಾಪನೆ ಅಳಿಸಬೇಕೇ?",
      loadError: "ಜ್ಞಾಪನೆಗಳು ಸಿಗಲಿಲ್ಲ. ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.",
      saveError: "ಜ್ಞಾಪನೆ ಉಳಿಸಲಾಗಿಲ್ಲ. ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.",
      note: "ಈ ಪುಟ ನಿಮ್ಮ ಪಟ್ಟಿ ಇಟ್ಟುಕೊಳ್ಳುತ್ತದೆ. ಇದು ಫೋನ್ ನೋಟಿಫಿಕೇಶನ್ ಅಥವಾ ಗಂಟೆ ಶಬ್ದ ಕಳುಹಿಸುವುದಿಲ್ಲ. ಔಷಧದ ಬಗ್ಗೆ ವೈದ್ಯರ ಸಲಹೆ ಪಾಲಿಸಿ.",
    },
    history: {
      tag: "ಆರೋಗ್ಯ ಇತಿಹಾಸ",
      title: "ನಿಮ್ಮ ಪ್ರಶ್ನೆಗಳು ಮತ್ತು ಉತ್ತರಗಳು",
      sub: "ಧ್ವನಿ ಸಹಾಯಕನಿಗೆ ಕೇಳಿದ ಪ್ರತಿ ಪ್ರಶ್ನೆ ಮತ್ತು ಅದರ ಉತ್ತರ ಇಲ್ಲಿ ಉಳಿಯುತ್ತದೆ.",
      empty: "ಇನ್ನೂ ಯಾವುದೇ ಪ್ರಶ್ನೆ ಇಲ್ಲ.",
      emptyHint: "ಧ್ವನಿ ಸಹಾಯಕನಿಗೆ ಆರೋಗ್ಯ ಪ್ರಶ್ನೆ ಕೇಳಿ. ಅದು ಇಲ್ಲಿ ಕಾಣಿಸುತ್ತದೆ.",
      ask: "ಪ್ರಶ್ನೆ ಕೇಳಿ",
      clearAll: "ಎಲ್ಲಾ ಇತಿಹಾಸ ಅಳಿಸಿ",
      confirmClear: "ನಿಮ್ಮ ಎಲ್ಲಾ ಪ್ರಶ್ನೆ ಮತ್ತು ಉತ್ತರ ಅಳಿಸಬೇಕೇ? ಇದನ್ನು ಹಿಂತಿರುಗಿಸಲಾಗದು.",
      noAnswer: "ಈ ಪ್ರಶ್ನೆಗೆ ಉತ್ತರ ಉಳಿಸಲಾಗಿಲ್ಲ.",
      question: "ನೀವು ಕೇಳಿದ್ದು",
      answer: "ಆರೋಗ್ಯ ಮಿತ್ರ ಹೇಳಿದ್ದು",
      loadError: "ಇತಿಹಾಸ ಸಿಗಲಿಲ್ಲ. ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.",
      deleteError: "ಇದನ್ನು ಅಳಿಸಲಾಗಿಲ್ಲ. ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.",
      note: "ಉತ್ತರಗಳು ಸಾಮಾನ್ಯ ಆರೋಗ್ಯ ಮಾಹಿತಿ ಮಾತ್ರ. ಅವು ರೋಗ ನಿರ್ಣಯ ಅಥವಾ ಔಷಧದ ಪ್ರಮಾಣವಲ್ಲ.",
    },
    asha: {
      tag: "ಆಶಾ ಕಾರ್ಯಕರ್ತೆಯರು",
      title: "ಹತ್ತಿರದ ಆಶಾ ಕಾರ್ಯಕರ್ತೆಯರನ್ನು ಹುಡುಕಿ",
      sub: "ಜಿಲ್ಲೆ ಮತ್ತು ತಾಲೂಕಿನಿಂದ ಹುಡುಕಿ. ಆಶಾ ಕಾರ್ಯಕರ್ತೆಗೆ ಕರೆ ಮಾಡಬಹುದು ಅಥವಾ ಸಹಾಯ ವಿನಂತಿ ಕಳುಹಿಸಬಹುದು.",
      districtLabel: "ಜಿಲ್ಲೆ",
      talukLabel: "ತಾಲೂಕು",
      queryLabel: "ಹೆಸರು ಅಥವಾ ಹಳ್ಳಿ",
      districtPlaceholder: "ಉದಾ. ಗಡಗ",
      talukPlaceholder: "ಉದಾ. ಮುಂಡರಗಿ",
      queryPlaceholder: "ಉದಾ. ಪಾಟೀಲ್ ಅಥವಾ ಹುಲಕೋಟಿ",
      search: "ಹುಡುಕಿ",
      found: "{count} ಕಾರ್ಯಕರ್ತೆಯರು ಸಿಕ್ಕಿದ್ದಾರೆ",
      empty: "ಈ ಪ್ರದೇಶಕ್ಕೆ ಆಶಾ ಕಾರ್ಯಕರ್ತೆಯರು ಸಿಗಲಿಲ್ಲ.",
      emptyHint: "ಜಿಲ್ಲೆ ಮಾತ್ರ ಹಾಕಿ ಹುಡುಕಿ, ಅಥವಾ ತಾಲೂಕು ತೆಗೆದು ಮತ್ತೆ ಹುಡುಕಿ.",
      noWorkers:
        "ಆಶಾ ಕಾರ್ಯಕರ್ತೆಯರ ಪಟ್ಟಿ ಖಾಲಿ ಇದೆ. ಉದಾಹರಣೆ ಕಾರ್ಯಕರ್ತೆಯರನ್ನು ಸೇರಿಸಲು server ಫೋಲ್ಡರ್‌ನಲ್ಲಿ `npm run db:seed` ಚಲಾಯಿಸಿ.",
      call: "ಕರೆ ಮಾಡಿ",
      sampleNumber: "ಉದಾಹರಣೆ ಸಂಖ್ಯೆ. ಕರೆ ಮಾಡಲು ಅಲ್ಲ.",
      askHelp: "ಸಹಾಯ ಕೇಳಿ",
      requestTitle: "ಸಹಾಯ ವಿನಂತಿ ಕಳುಹಿಸಿ",
      requestFor: "ಇವರಿಗೆ: {name}",
      requestGeneral: "ಯಾರಾದರೂ ಆಶಾ ಕಾರ್ಯಕರ್ತೆಗೆ",
      reasonLabel: "ನಿಮಗೆ ಏನು ಸಹಾಯ ಬೇಕು?",
      reasonPlaceholder: "ಉದಾ. ಅಮ್ಮನಿಗೆ ತಪಾಸಣೆ ಬೇಕು. ದಯವಿಟ್ಟು ಕರೆ ಮಾಡಿ.",
      send: "ವಿನಂತಿ ಕಳುಹಿಸಿ",
      sending: "ಕಳುಹಿಸುತ್ತಿದೆ...",
      sent: "ನಿಮ್ಮ ವಿನಂತಿ ಉಳಿಯಿತು. ಆಶಾ ಕಾರ್ಯಕರ್ತೆ ಅಥವಾ ಆರೋಗ್ಯ ತಂಡ ಇದನ್ನು ನೋಡಬಹುದು.",
      myRequests: "ನನ್ನ ವಿನಂತಿಗಳು",
      requestsEmpty: "ಇನ್ನೂ ಯಾವುದೇ ವಿನಂತಿ ಕಳುಹಿಸಿಲ್ಲ.",
      status: { pending: "ಬಾಕಿ", contacted: "ಸಂಪರ್ಕಿಸಲಾಗಿದೆ", done: "ಮುಗಿದಿದೆ" },
      loadError: "ಆಶಾ ಕಾರ್ಯಕರ್ತೆಯರ ಪಟ್ಟಿ ಸಿಗಲಿಲ್ಲ. ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.",
      requestError: "ವಿನಂತಿ ಕಳುಹಿಸಲಾಗಿಲ್ಲ. ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.",
      note: "ಈ ಪಟ್ಟಿ ಗಡಗ ಜಿಲ್ಲೆಯ ಆರೋಗ್ಯ ಮಾಹಿತಿ ಪುಸ್ತಕದ ಉದಾಹರಣೆ ಮಾಹಿತಿ. 200 ದಾಖಲೆಗಳು ಉದಾಹರಣೆ ಮಾತ್ರ. ದೂರವಾಣಿ ಸಂಖ್ಯೆಗಳು ಕರೆ ಮಾಡಲಾಗದ ಜಾಗ ತುಂಬುವ ಸಂಖ್ಯೆ. ನಿಜ ಬಳಕೆಗೆ ಮೊದಲು ಪರಿಶೀಲಿಸಿದ ಅಧಿಕೃತ ಮಾಹಿತಿ ಹಾಕಿ. ತುರ್ತಿನಲ್ಲಿ 112 ಅಥವಾ 108 ಗೆ ಕರೆ ಮಾಡಿ.",
    },
    profile: {
      tag: "ನನ್ನ ಆರೋಗ್ಯ ವಿವರ",
      title: "ನನ್ನ ಆರೋಗ್ಯ ವಿವರ",
      sub: "ರಕ್ತದ ಗುಂಪು, ಅಲರ್ಜಿ ಮತ್ತು ತುರ್ತು ಸಂಪರ್ಕ ಉಳಿಸಿ. ಇದನ್ನು ನೀವು ಮಾತ್ರ ನೋಡಬಹುದು.",
      accountTitle: "ಖಾತೆ ವಿವರ",
      name: "ಪೂರ್ಣ ಹೆಸರು",
      email: "ಇಮೇಲ್",
      mobile: "ಮೊಬೈಲ್",
      place: "ಗ್ರಾಮ, ತಾಲೂಕು, ಜಿಲ್ಲೆ",
      healthTitle: "ಆರೋಗ್ಯ ವಿವರ",
      bloodGroup: "ರಕ್ತದ ಗುಂಪು",
      bloodGroupSelect: "ರಕ್ತದ ಗುಂಪು ಆಯ್ಕೆ ಮಾಡಿ",
      allergies: "ಅಲರ್ಜಿ",
      allergiesPlaceholder: "ಉದಾ. ಧೂಳು, ಪೆನಿಸಿಲಿನ್",
      conditions: "ದೀರ್ಘಕಾಲದ ಕಾಯಿಲೆ",
      conditionsPlaceholder: "ಉದಾ. ಮಧುಮೇಹ, ಅಧಿಕ ರಕ್ತದೊತ್ತಡ",
      medications: "ಈಗ ತೆಗೆದುಕೊಳ್ಳುವ ಔಷಧ",
      medicationsPlaceholder: "ಉದಾ. ಬೆಳಿಗ್ಗೆ ಬಿಪಿ ಮಾತ್ರೆ",
      contactTitle: "ತುರ್ತು ಸಂಪರ್ಕ",
      contactName: "ಸಂಪರ್ಕ ವ್ಯಕ್ತಿಯ ಹೆಸರು",
      contactNamePlaceholder: "ಉದಾ. ರವಿ (ಮಗ)",
      contactPhone: "ಸಂಪರ್ಕ ಮೊಬೈಲ್ ಸಂಖ್ಯೆ",
      contactPhonePlaceholder: "10 ಅಂಕಿಯ ಮೊಬೈಲ್ ಸಂಖ್ಯೆ",
      save: "ವಿವರ ಉಳಿಸಿ",
      saving: "ಉಳಿಸುತ್ತಿದೆ...",
      saved: "ನಿಮ್ಮ ವಿವರ ಉಳಿಯಿತು.",
      loadError: "ವಿವರ ಸಿಗಲಿಲ್ಲ. ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.",
      saveError: "ವಿವರ ಉಳಿಸಲಾಗಿಲ್ಲ. ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.",
      phoneInvalid: "6, 7, 8 ಅಥವಾ 9 ರಿಂದ ಶುರುವಾಗುವ 10 ಅಂಕಿಯ ಮೊಬೈಲ್ ಸಂಖ್ಯೆ ಹಾಕಿ.",
      note: "ಈ ವಿವರ ನಿಮ್ಮ ಮತ್ತು ಕುಟುಂಬದ ದಾಖಲೆಗೆ ಮಾತ್ರ. ಇದನ್ನು AI ಗೆ ಕಳುಹಿಸುವುದಿಲ್ಲ, ಬೇರೆಯವರಿಗೆ ಹಂಚುವುದೂ ಇಲ್ಲ.",
    },
    news: {
      tag: "ಆರೋಗ್ಯ ಸುದ್ದಿ",
      title: "ಇತ್ತೀಚಿನ ಆರೋಗ್ಯ ಸುದ್ದಿ",
      sub: "ಇಂಟರ್ನೆಟ್‌ನಿಂದ ಆರೋಗ್ಯ ಸುದ್ದಿ ಮತ್ತು ಮಾಹಿತಿ. ಪಟ್ಟಿ ಕೆಲವು ಗಂಟೆಗೊಮ್ಮೆ ಹೊಸದಾಗುತ್ತದೆ.",
      empty: "ಈಗ ಯಾವುದೇ ಆರೋಗ್ಯ ಸುದ್ದಿ ಇಲ್ಲ.",
      emptyHint: "ಸ್ವಲ್ಪ ಸಮಯದ ನಂತರ ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.",
      aiNeeded: "ಆರೋಗ್ಯ ಸುದ್ದಿಗೆ AI ಬೇಕು. server/.env ನಲ್ಲಿ GEMINI_API_KEY ಸೇರಿಸಿ ಸರ್ವರ್ ಮತ್ತೆ ಶುರು ಮಾಡಿ.",
      busy: "AI ಈಗ ಬ್ಯುಸಿಯಾಗಿದೆ. ಒಂದು ನಿಮಿಷದ ನಂತರ ಪ್ರಯತ್ನಿಸಿ.",
      unavailable: "AI ಸೇವೆ ಉತ್ತರಿಸಿಲ್ಲ. ಇಂಟರ್ನೆಟ್ ನೋಡಿ ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.",
      refresh: "ಹೊಸದಾಗಿಸಿ",
      readMore: "ಪೂರ್ಣ ಸುದ್ದಿ ಓದಿ",
      source: "ಮೂಲ",
      updated: "ಹೊಸದಾದದ್ದು: {time}",
      note: "ಸುದ್ದಿ Gemini ಮೂಲಕ Google Search ನಿಂದ ಬರುತ್ತದೆ. ನಂಬುವ ಮೊದಲು ಮೂಲ ಪರಿಶೀಲಿಸಿ. ಇದು ವೈದ್ಯಕೀಯ ಸಲಹೆಯಲ್ಲ.",
      loadError: "ಆರೋಗ್ಯ ಸುದ್ದಿ ಸಿಗಲಿಲ್ಲ. ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.",
    },
    emergency: {
      tag: "ತುರ್ತು ಸಹಾಯ",
      title: "ತುರ್ತಿನಲ್ಲಿ ಈಗಲೇ ಕರೆ ಮಾಡಿ",
      sub: "AI ಅಥವಾ ಈ ಪುಟಕ್ಕಾಗಿ ಕಾಯಬೇಡಿ. 112 ಅಥವಾ 108 ಗೆ ಕರೆ ಮಾಡಿ ಹತ್ತಿರದ ಆಸ್ಪತ್ರೆಗೆ ಹೋಗಿ.",
      call112: "112 ಗೆ ಕರೆ ಮಾಡಿ",
      call108: "108 ಗೆ ಕರೆ ಮಾಡಿ",
      label112: "ಎಲ್ಲಾ ತುರ್ತುಗಳು",
      label108: "ಆಂಬ್ಯುಲೆನ್ಸ್",
      strip: "ಫೋನ್‌ನಿಂದ ಕರೆ ಮಾಡಲು ಸಂಖ್ಯೆ ಒತ್ತಿ. ಈ ಕರೆಗಳು ಉಚಿತ.",
      situationsTitle: "ಸಂದರ್ಭ ಆಯ್ಕೆ ಮಾಡಿ",
      situations: [
        {
          id: "danger",
          label: "ಪೊಲೀಸ್, ಅಗ್ನಿಶಾಮಕ ಅಥವಾ ವೈದ್ಯಕೀಯ ತುರ್ತು",
          what: "ಸಾಧ್ಯವಾದರೆ ಸುರಕ್ಷಿತ ಜಾಗಕ್ಕೆ ಹೋಗಿ. ರಾಷ್ಟ್ರೀಯ ತುರ್ತು ಸಂಖ್ಯೆಗೆ ಕರೆ ಮಾಡಿ.",
          contact: "112 ಗೆ ಕರೆ ಮಾಡಿ.",
        },
        {
          id: "ambulance",
          label: "ಆಂಬ್ಯುಲೆನ್ಸ್ ಬೇಕು",
          what: "ಆಂಬ್ಯುಲೆನ್ಸ್ ಕೇಳಿ. ಸ್ಥಳ, ಕರೆ ಮಾಡುವ ಸಂಖ್ಯೆ ಮತ್ತು ತುರ್ತು ಏನು ಎಂದು ಹೇಳಿ.",
          contact: "ಕರ್ನಾಟಕದಲ್ಲಿ ಆಂಬ್ಯುಲೆನ್ಸ್‌ಗೆ ಸಾಮಾನ್ಯವಾಗಿ 108 ಬಳಸುತ್ತಾರೆ. ಸಿಗುತ್ತದೆಯೇ ಎಂದು ಬದಲಾಗಬಹುದು.",
        },
        {
          id: "pregnancy",
          label: "ಗರ್ಭಿಣಿ ಅಥವಾ ಹೊಸ ಹುಟ್ಟಿದ ಮಗುವಿನ ತುರ್ತು",
          what: "ತಾಯಿ ಮತ್ತು ಮಗುವಿನ ತುರ್ತು ಆರೈಕೆ ಇರುವ ಹತ್ತಿರದ ಆಸ್ಪತ್ರೆಗೆ ಹೋಗಿ. ಸಾಮಾನ್ಯ ಕ್ಲಿನಿಕ್ ಸಮಯಕ್ಕೆ ಕಾಯಬೇಡಿ.",
          contact: "ಅಗತ್ಯವಿದ್ದರೆ 112 ಅಥವಾ 108 ಗೆ ಕರೆ ಮಾಡಿ ಮತ್ತು ಹತ್ತಿರದ ಸರ್ಕಾರಿ ಆಸ್ಪತ್ರೆ ಸಂಪರ್ಕಿಸಿ.",
        },
        {
          id: "poison",
          label: "ವಿಷ ಸೇವನೆ ಅಥವಾ ಏನಾದರೂ ನುಂಗುವುದು",
          what: "ತಕ್ಷಣ ವೈದ್ಯಕೀಯ ಸಹಾಯ ಪಡೆಯಿರಿ. ವೈದ್ಯರು ಹೇಳದ ಹೊರತು ವಾಂತಿ ಮಾಡಿಸಬೇಡಿ. ಮನೆ ಮದ್ದು ಕೊಡಬೇಡಿ.",
          contact: "112 ಗೆ ಕರೆ ಮಾಡಿ ಅಥವಾ ತುರ್ತು ವಿಭಾಗಕ್ಕೆ ಹೋಗಿ. ಸುರಕ್ಷಿತವಾದರೆ ಬಾಟಲಿ ಅಥವಾ ಪ್ಯಾಕೆಟ್ ಒಯ್ಯಿರಿ.",
        },
        {
          id: "child",
          label: "ಮಗು ಅಪಾಯದಲ್ಲಿದೆ",
          what: "ಮಗು ತಕ್ಷಣದ ಅಪಾಯದಲ್ಲಿದ್ದರೆ ತುರ್ತು ಸೇವೆ ಮತ್ತು ಸ್ಥಳೀಯ ಮಕ್ಕಳ ರಕ್ಷಣಾ ಅಧಿಕಾರಿಗಳನ್ನು ಸಂಪರ್ಕಿಸಿ.",
          contact: "ತಕ್ಷಣದ ಅಪಾಯಕ್ಕೆ 112 ಗೆ ಕರೆ ಮಾಡಿ. ಈಗಿನ ಮಕ್ಕಳ ಸಹಾಯವಾಣಿ ಸಂಖ್ಯೆಗಳನ್ನು ಅಧಿಕೃತ ಮೂಲಗಳಲ್ಲಿ ಪರಿಶೀಲಿಸಿ.",
        },
      ],
      whenTitle: "ಈ ಸಂದರ್ಭದಲ್ಲಿ ತಕ್ಷಣ 112 ಅಥವಾ 108 ಗೆ ಕರೆ ಮಾಡಿ:",
      when: [
        "ಎದೆ ನೋವು, ಅಥವಾ ಕೈ ಅಥವಾ ದವಡೆಗೆ ಹರಡುವ ನೋವು",
        "ಉಸಿರಾಟಕ್ಕೆ ತೊಂದರೆ ಅಥವಾ ತುಟಿ ನೀಲಿಯಾಗುವುದು",
        "ನಿಲ್ಲದ ಹೆಚ್ಚಿನ ರಕ್ತಸ್ರಾವ",
        "ಮೂರ್ಛೆ, ಫಿಟ್ಸ್ ಅಥವಾ ದೇಹದ ಒಂದು ಬದಿ ದಿಢೀರ್ ದುರ್ಬಲವಾಗುವುದು",
        "ಹಾವು ಕಚ್ಚುವುದು, ವಿದ್ಯುತ್ ಶಾಕ್ ಅಥವಾ ತೀವ್ರ ಸುಟ್ಟಗಾಯ",
        "ಹೆರಿಗೆ ನೋವು, ಅಥವಾ ತೀವ್ರ ಅಸ್ವಸ್ಥ ಮಗು",
      ],
      doTitle: "ಕರೆ ಮಾಡಿ ಕಾಯುತ್ತಿರುವಾಗ ಏನು ಮಾಡಬೇಕು",
      doList: [
        "ಶಾಂತವಾಗಿರಿ ಮತ್ತು ವ್ಯಕ್ತಿಯ ಜೊತೆ ಇರಿ.",
        "112 ಅಥವಾ 108 ಗೆ ಕರೆ ಮಾಡಿ ನಿಮ್ಮ ಹಳ್ಳಿ ಮತ್ತು ಹತ್ತಿರದ ಗುರುತು ಹೇಳಿ.",
        "ವ್ಯಕ್ತಿ ಉಸಿರಾಡದಿದ್ದರೆ, 108 ತಂಡ ಏನು ಮಾಡಬೇಕು ಎಂದು ಕೇಳಿ.",
        "ವ್ಯಕ್ತಿಯನ್ನು ಬೆಚ್ಚಗೆ ಇರಿಸಿ, ವಾಂತಿ ಆಗುತ್ತಿದ್ದರೆ ಒಂದು ಬದಿಗೆ ಮಲಗಿಸಿ.",
        "ರಸ್ತೆ ಅಥವಾ ಶಾಲೆ, ದೇವಸ್ಥಾನದ ಗೇಟಿಗೆ ದಾರಿ ತೋರಿಸಲು ಯಾರನ್ನಾದರೂ ಕಳುಹಿಸಿ.",
      ],
      dontTitle: "ಇವನ್ನು ಮಾಡಬೇಡಿ",
      dontList: [
        "ಪ್ರಜ್ಞೆ ಇಲ್ಲದ ವ್ಯಕ್ತಿಗೆ ಆಹಾರ ಅಥವಾ ನೀರು ಕೊಡಬೇಡಿ.",
        "ಹಾವು ಕಚ್ಚಿದ ಜಾಗವನ್ನು ಕತ್ತರಿಸಬೇಡಿ ಅಥವಾ ಹೀರಬೇಡಿ.",
        "ಸಹಾಯಕ್ಕಾಗಿ ಕರೆ ಮಾಡುವ ಮೊದಲು AI ಉತ್ತರಕ್ಕಾಗಿ ಕಾಯಬೇಡಿ.",
      ],
      note: "ಆರೋಗ್ಯ ಮಿತ್ರ ಸಾಮಾನ್ಯ ಆರೋಗ್ಯ ಮಾಹಿತಿ ಮಾತ್ರ ಕೊಡುತ್ತದೆ. ಇದು ವೈದ್ಯರಲ್ಲ ಮತ್ತು ಯಾರಿಗೂ ಚಿಕಿತ್ಸೆ ಕೊಡುವುದಿಲ್ಲ.",
    },
  },
};
