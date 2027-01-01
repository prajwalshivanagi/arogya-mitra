import { useLanguage } from "../i18n/LanguageContext";

export default function LanguageToggle({ className = "" }: { className?: string }) {
  const { lang, setLang } = useLanguage();

  const base =
    "cursor-pointer rounded-full px-4 py-1.5 text-sm font-semibold transition-colors duration-200";
  const on = "bg-brand text-white shadow-[0_6px_14px_-6px_rgba(36,120,230,0.9)]";
  const off = "text-ink hover:text-night";

  return (
    <div
      className={`inline-flex items-center rounded-full border border-line bg-white p-1 shadow-pill ${className}`}
      role="group"
      aria-label="Language / ಭಾಷೆ"
    >
      <button
        type="button"
        onClick={() => setLang("en")}
        aria-pressed={lang === "en"}
        className={`${base} ${lang === "en" ? on : off}`}
      >
        English
      </button>
      <button
        type="button"
        lang="kn"
        onClick={() => setLang("kn")}
        aria-pressed={lang === "kn"}
        className={`${base} ${lang === "kn" ? on : off}`}
      >
        ಕನ್ನಡ
      </button>
    </div>
  );
}
