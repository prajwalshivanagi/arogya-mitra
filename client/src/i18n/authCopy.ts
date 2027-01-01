import type { Language } from "./LanguageContext";

export type AuthCopy = {
  common: {
    backHome: string;
    showPassword: string;
    hidePassword: string;
  };
  labels: {
    fullName: string;
    fullNamePlaceholder: string;
    email: string;
    emailPlaceholder: string;
    mobile: string;
    mobilePlaceholder: string;
    state: string;
    statePlaceholder: string;
    district: string;
    districtPlaceholder: string;
    taluk: string;
    talukPlaceholder: string;
    village: string;
    villagePlaceholder: string;
    pincode: string;
    pincodePlaceholder: string;
    password: string;
    passwordPlaceholder: string;
    confirmPassword: string;
    confirmPasswordPlaceholder: string;
  };
  signup: {
    title: string;
    sub: string;
    sectionAccount: string;
    sectionPlace: string;
    sectionPassword: string;
    gpsButton: string;
    gpsLocating: string;
    gpsAdded: string;
    gpsRemove: string;
    gpsDenied: string;
    gpsUnsupported: string;
    gpsError: string;
    gpsHint: string;
    submit: string;
    submitting: string;
    haveAccount: string;
    loginLink: string;
  };
  passwordRules: {
    length: string;
    upper: string;
    lower: string;
    number: string;
    special: string;
  };
  login: {
    title: string;
    sub: string;
    submit: string;
    submitting: string;
    forgot: string;
    noAccount: string;
    signupLink: string;
  };
  forgot: {
    title: string;
    sub: string;
    note: string;
    submit: string;
    submitting: string;
    successTitle: string;
    successText: string;
    goLogin: string;
    backToLogin: string;
  };
  errors: {
    required: string;
    name: string;
    email: string;
    mobile: string;
    place: string;
    pincode: string;
    password: string;
    confirm: string;
    emailTaken: string;
    mobileTaken: string;
    invalidCredentials: string;
    detailsMismatch: string;
    tooMany: string;
    dbNotConfigured: string;
    generic: string;
    network: string;
  };
  dashboard: {
    loading: string;
    welcome: string;
    note: string;
    email: string;
    mobile: string;
    place: string;
    logout: string;
    loggingOut: string;
  };
};

export const authCopy: Record<Language, AuthCopy> = {
  en: {
    common: {
      backHome: "Back to home",
      showPassword: "Show password",
      hidePassword: "Hide password",
    },
    labels: {
      fullName: "Full name",
      fullNamePlaceholder: "e.g. Lakshmi Devi",
      email: "Email",
      emailPlaceholder: "you@example.com",
      mobile: "Mobile number",
      mobilePlaceholder: "10-digit number",
      state: "State",
      statePlaceholder: "e.g. Karnataka",
      district: "District",
      districtPlaceholder: "e.g. Mysuru",
      taluk: "Taluk",
      talukPlaceholder: "e.g. Nanjangud",
      village: "Village or town",
      villagePlaceholder: "e.g. Kalale",
      pincode: "PIN code",
      pincodePlaceholder: "6 digits",
      password: "Password",
      passwordPlaceholder: "Create a password",
      confirmPassword: "Confirm password",
      confirmPasswordPlaceholder: "Type it again",
    },
    signup: {
      title: "Create your account",
      sub: "It takes a minute. You need an account to save your health details, reminders and history.",
      sectionAccount: "Your details",
      sectionPlace: "Your place",
      sectionPassword: "Password",
      gpsButton: "Use My Current Location",
      gpsLocating: "Getting your location...",
      gpsAdded: "Location added",
      gpsRemove: "Remove",
      gpsDenied: "Location permission was blocked. You can still create an account.",
      gpsUnsupported: "This browser cannot share your location. You can still create an account.",
      gpsError: "Could not get your location. Try again or skip it.",
      gpsHint:
        "Optional. Select the button to share your location. The app asks for permission only after you select it.",
      submit: "Create account",
      submitting: "Creating account...",
      haveAccount: "Already have an account?",
      loginLink: "Log in",
    },
    passwordRules: {
      length: "At least 8 characters",
      upper: "One uppercase letter (A-Z)",
      lower: "One lowercase letter (a-z)",
      number: "One number (0-9)",
      special: "One special character (like @ or #)",
    },
    login: {
      title: "Welcome back",
      sub: "Log in with your email and password.",
      submit: "Log in",
      submitting: "Logging in...",
      forgot: "Forgot password?",
      noAccount: "New to Arogya Mitra?",
      signupLink: "Create account",
    },
    forgot: {
      title: "Forgot your password?",
      sub: "Set a new password for your account.",
      note: "Arogya Mitra does not send OTP codes yet. To confirm it is you, enter the email and the mobile number you used to create the account.",
      submit: "Change password",
      submitting: "Changing password...",
      successTitle: "Password changed",
      successText: "Your new password is ready. Log in with the new password now.",
      goLogin: "Go to log in",
      backToLogin: "Back to log in",
    },
    errors: {
      required: "This field is required.",
      name: "Use letters and spaces only.",
      email: "Enter a valid email address.",
      mobile: "Enter a valid 10-digit mobile number.",
      place: "Use letters and spaces only.",
      pincode: "Enter a valid 6-digit PIN code.",
      password: "Password does not meet all the rules below.",
      confirm: "Passwords do not match.",
      emailTaken: "An account with this email already exists. Try logging in.",
      mobileTaken: "An account with this mobile number already exists. Try logging in.",
      invalidCredentials: "Email or password is wrong.",
      detailsMismatch: "The email and mobile number do not match an account.",
      tooMany: "Too many attempts. Wait 15 minutes and try again.",
      dbNotConfigured: "The server database is not set up yet. Add DATABASE_URL in server/.env.",
      generic: "Something went wrong. Please try again.",
      network: "Cannot reach the server. Check that the backend is running.",
    },
    dashboard: {
      loading: "Checking your login...",
      welcome: "Welcome, {name}",
      note: "This is your account page. The full dashboard with 12 health tiles comes next.",
      email: "Email",
      mobile: "Mobile",
      place: "Place",
      logout: "Log out",
      loggingOut: "Logging out...",
    },
  },

  kn: {
    common: {
      backHome: "ಮುಖಪುಟಕ್ಕೆ ಹಿಂತಿರುಗಿ",
      showPassword: "ಪಾಸ್‌ವರ್ಡ್ ತೋರಿಸಿ",
      hidePassword: "ಪಾಸ್‌ವರ್ಡ್ ಮುಚ್ಚಿ",
    },
    labels: {
      fullName: "ಪೂರ್ಣ ಹೆಸರು",
      fullNamePlaceholder: "ಉದಾ. ಲಕ್ಷ್ಮಿ ದೇವಿ",
      email: "ಇಮೇಲ್",
      emailPlaceholder: "you@example.com",
      mobile: "ಮೊಬೈಲ್ ಸಂಖ್ಯೆ",
      mobilePlaceholder: "10 ಅಂಕಿಯ ಸಂಖ್ಯೆ",
      state: "ರಾಜ್ಯ",
      statePlaceholder: "ಉದಾ. ಕರ್ನಾಟಕ",
      district: "ಜಿಲ್ಲೆ",
      districtPlaceholder: "ಉದಾ. ಮೈಸೂರು",
      taluk: "ತಾಲೂಕು",
      talukPlaceholder: "ಉದಾ. ನಂಜನಗೂಡು",
      village: "ಗ್ರಾಮ ಅಥವಾ ಪಟ್ಟಣ",
      villagePlaceholder: "ಉದಾ. ಕಳಲೆ",
      pincode: "ಪಿನ್ ಕೋಡ್",
      pincodePlaceholder: "6 ಅಂಕಿ",
      password: "ಪಾಸ್‌ವರ್ಡ್",
      passwordPlaceholder: "ಪಾಸ್‌ವರ್ಡ್ ರಚಿಸಿ",
      confirmPassword: "ಪಾಸ್‌ವರ್ಡ್ ದೃಢೀಕರಿಸಿ",
      confirmPasswordPlaceholder: "ಮತ್ತೆ ಟೈಪ್ ಮಾಡಿ",
    },
    signup: {
      title: "ನಿಮ್ಮ ಖಾತೆ ತೆರೆಯಿರಿ",
      sub: "ಒಂದೇ ನಿಮಿಷ ಸಾಕು. ನಿಮ್ಮ ಆರೋಗ್ಯ ವಿವರ, ಜ್ಞಾಪನೆ ಮತ್ತು ಇತಿಹಾಸ ಉಳಿಸಲು ಖಾತೆ ಬೇಕು.",
      sectionAccount: "ನಿಮ್ಮ ವಿವರ",
      sectionPlace: "ನಿಮ್ಮ ಸ್ಥಳ",
      sectionPassword: "ಪಾಸ್‌ವರ್ಡ್",
      gpsButton: "ನನ್ನ ಪ್ರಸ್ತುತ ಸ್ಥಳ ಬಳಸಿ",
      gpsLocating: "ನಿಮ್ಮ ಸ್ಥಳ ಪಡೆಯಲಾಗುತ್ತಿದೆ...",
      gpsAdded: "ಸ್ಥಳ ಸೇರಿಸಲಾಗಿದೆ",
      gpsRemove: "ತೆಗೆದುಹಾಕಿ",
      gpsDenied: "ಸ್ಥಳದ ಅನುಮತಿ ನಿರಾಕರಿಸಲಾಗಿದೆ. ಆದರೂ ಖಾತೆ ತೆರೆಯಬಹುದು.",
      gpsUnsupported: "ಈ ಬ್ರೌಸರ್ ಸ್ಥಳ ಹಂಚಲಾರದು. ಆದರೂ ಖಾತೆ ತೆರೆಯಬಹುದು.",
      gpsError: "ಸ್ಥಳ ಸಿಗಲಿಲ್ಲ. ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ ಅಥವಾ ಬಿಡಿ.",
      gpsHint:
        "ಐಚ್ಛಿಕ. ನಿಮ್ಮ ಸ್ಥಳ ಹಂಚಲು ಬಟನ್ ಒತ್ತಿ. ನೀವು ಒತ್ತಿದ ನಂತರವೇ ಆ್ಯಪ್ ಅನುಮತಿ ಕೇಳುತ್ತದೆ.",
      submit: "ಖಾತೆ ತೆರೆಯಿರಿ",
      submitting: "ಖಾತೆ ತೆರೆಯಲಾಗುತ್ತಿದೆ...",
      haveAccount: "ಈಗಾಗಲೇ ಖಾತೆ ಇದೆಯೇ?",
      loginLink: "ಲಾಗಿನ್",
    },
    passwordRules: {
      length: "ಕನಿಷ್ಠ 8 ಅಕ್ಷರಗಳು",
      upper: "ಒಂದು ದೊಡ್ಡ ಇಂಗ್ಲಿಷ್ ಅಕ್ಷರ (A-Z)",
      lower: "ಒಂದು ಸಣ್ಣ ಇಂಗ್ಲಿಷ್ ಅಕ್ಷರ (a-z)",
      number: "ಒಂದು ಸಂಖ್ಯೆ (0-9)",
      special: "ಒಂದು ವಿಶೇಷ ಚಿಹ್ನೆ (@ ಅಥವಾ # ತರಹ)",
    },
    login: {
      title: "ಮತ್ತೆ ಸ್ವಾಗತ",
      sub: "ನಿಮ್ಮ ಇಮೇಲ್ ಮತ್ತು ಪಾಸ್‌ವರ್ಡ್‌ನೊಂದಿಗೆ ಲಾಗಿನ್ ಮಾಡಿ.",
      submit: "ಲಾಗಿನ್",
      submitting: "ಲಾಗಿನ್ ಆಗುತ್ತಿದೆ...",
      forgot: "ಪಾಸ್‌ವರ್ಡ್ ಮರೆತಿರಾ?",
      noAccount: "ಆರೋಗ್ಯ ಮಿತ್ರಕ್ಕೆ ಹೊಸಬರೇ?",
      signupLink: "ಖಾತೆ ತೆರೆಯಿರಿ",
    },
    forgot: {
      title: "ಪಾಸ್‌ವರ್ಡ್ ಮರೆತಿರಾ?",
      sub: "ನಿಮ್ಮ ಖಾತೆಗೆ ಹೊಸ ಪಾಸ್‌ವರ್ಡ್ ಇಡಿ.",
      note: "ಆರೋಗ್ಯ ಮಿತ್ರ ಇನ್ನೂ OTP ಕಳುಹಿಸುವುದಿಲ್ಲ. ನೀವೇ ಎಂದು ಖಚಿತಪಡಿಸಲು, ಖಾತೆ ತೆರೆಯಲು ಬಳಸಿದ ಇಮೇಲ್ ಮತ್ತು ಮೊಬೈಲ್ ಸಂಖ್ಯೆ ನಮೂದಿಸಿ.",
      submit: "ಪಾಸ್‌ವರ್ಡ್ ಬದಲಾಯಿಸಿ",
      submitting: "ಪಾಸ್‌ವರ್ಡ್ ಬದಲಾಗುತ್ತಿದೆ...",
      successTitle: "ಪಾಸ್‌ವರ್ಡ್ ಬದಲಾಗಿದೆ",
      successText: "ನಿಮ್ಮ ಹೊಸ ಪಾಸ್‌ವರ್ಡ್ ಸಿದ್ಧ. ಈಗ ಹೊಸ ಪಾಸ್‌ವರ್ಡ್‌ನೊಂದಿಗೆ ಲಾಗಿನ್ ಮಾಡಿ.",
      goLogin: "ಲಾಗಿನ್ ಪುಟಕ್ಕೆ ಹೋಗಿ",
      backToLogin: "ಲಾಗಿನ್‌ಗೆ ಹಿಂತಿರುಗಿ",
    },
    errors: {
      required: "ಈ ಮಾಹಿತಿ ಅಗತ್ಯ.",
      name: "ಅಕ್ಷರಗಳು ಮತ್ತು ಜಾಗ ಮಾತ್ರ ಬಳಸಿ.",
      email: "ಸರಿಯಾದ ಇಮೇಲ್ ವಿಳಾಸ ನಮೂದಿಸಿ.",
      mobile: "ಸರಿಯಾದ 10-ಅಂಕಿಯ ಮೊಬೈಲ್ ಸಂಖ್ಯೆ ನಮೂದಿಸಿ.",
      place: "ಅಕ್ಷರಗಳು ಮತ್ತು ಜಾಗ ಮಾತ್ರ ಬಳಸಿ.",
      pincode: "ಸರಿಯಾದ 6-ಅಂಕಿಯ ಪಿನ್ ಕೋಡ್ ನಮೂದಿಸಿ.",
      password: "ಪಾಸ್‌ವರ್ಡ್ ಕೆಳಗಿನ ಎಲ್ಲಾ ನಿಯಮಗಳನ್ನು ಪೂರೈಸಿಲ್ಲ.",
      confirm: "ಪಾಸ್‌ವರ್ಡ್‌ಗಳು ಹೊಂದಿಕೆಯಾಗಿಲ್ಲ.",
      emailTaken: "ಈ ಇಮೇಲ್‌ನಲ್ಲಿ ಖಾತೆ ಈಗಾಗಲೇ ಇದೆ. ಲಾಗಿನ್ ಮಾಡಿ ನೋಡಿ.",
      mobileTaken: "ಈ ಮೊಬೈಲ್ ಸಂಖ್ಯೆಯಲ್ಲಿ ಖಾತೆ ಈಗಾಗಲೇ ಇದೆ. ಲಾಗಿನ್ ಮಾಡಿ ನೋಡಿ.",
      invalidCredentials: "ಇಮೇಲ್ ಅಥವಾ ಪಾಸ್‌ವರ್ಡ್ ತಪ್ಪಾಗಿದೆ.",
      detailsMismatch: "ಇಮೇಲ್ ಮತ್ತು ಮೊಬೈಲ್ ಸಂಖ್ಯೆ ಯಾವುದೇ ಖಾತೆಗೆ ಹೊಂದಿಕೆಯಾಗಿಲ್ಲ.",
      tooMany: "ತುಂಬಾ ಪ್ರಯತ್ನಗಳು. 15 ನಿಮಿಷ ಕಾಯಿ, ನಂತರ ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.",
      dbNotConfigured: "ಸರ್ವರ್ ಡೇಟಾಬೇಸ್ ಇನ್ನೂ ಸಿದ್ಧವಾಗಿಲ್ಲ. server/.env ನಲ್ಲಿ DATABASE_URL ಸೇರಿಸಿ.",
      generic: "ಏನೋ ತಪ್ಪಾಗಿದೆ. ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.",
      network: "ಸರ್ವರ್ ಸಿಗುತ್ತಿಲ್ಲ. ಬ್ಯಾಕೆಂಡ್ ಚಾಲನೆಯಲ್ಲಿದೆಯೇ ನೋಡಿ.",
    },
    dashboard: {
      loading: "ನಿಮ್ಮ ಲಾಗಿನ್ ಪರಿಶೀಲಿಸಲಾಗುತ್ತಿದೆ...",
      welcome: "ಸ್ವಾಗತ, {name}",
      note: "ಇದು ನಿಮ್ಮ ಖಾತೆ ಪುಟ. 12 ಆರೋಗ್ಯ ಟೈಲ್‌ಗಳ ಪೂರ್ಣ ಡ್ಯಾಶ್‌ಬೋರ್ಡ್ ಮುಂದಿನ ಹಂತದಲ್ಲಿ ಬರುತ್ತದೆ.",
      email: "ಇಮೇಲ್",
      mobile: "ಮೊಬೈಲ್",
      place: "ಸ್ಥಳ",
      logout: "ಲಾಗ್ ಔಟ್",
      loggingOut: "ಲಾಗ್ ಔಟ್ ಆಗುತ್ತಿದೆ...",
    },
  },
};
