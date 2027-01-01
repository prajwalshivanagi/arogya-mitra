import { Link } from "react-router-dom";
import Logo from "../components/Logo";
import { useLanguage } from "../i18n/LanguageContext";
import { welcomeCopy } from "../i18n/welcomeCopy";

// Small placeholder page for links that will get real pages in later blocks.
export default function ComingSoonPage() {
  const { lang } = useLanguage();
  const copy = welcomeCopy[lang];
  const text = copy.soon.assistant;

  return (
    <main className="page-bg flex min-h-screen flex-col items-center justify-center px-5 py-10 font-sans text-night">
      <div className="w-full max-w-md rounded-3xl border border-white bg-white/85 p-8 text-center shadow-pill backdrop-blur-sm">
        <Logo className="mx-auto h-14 w-14" />
        <p className="mt-4 text-sm font-bold tracking-wide text-brand">{copy.brand}</p>
        <h1 className="mt-2 text-3xl font-extrabold tracking-tight">{text.title}</h1>
        <p className="mt-3 text-sm leading-relaxed text-ink">{text.text}</p>
        <Link
          to="/"
          className="mt-6 inline-flex items-center rounded-full bg-brand px-6 py-3 text-sm font-semibold text-white shadow-pill transition hover:bg-brand-deep"
        >
          {copy.soon.back}
        </Link>
      </div>
    </main>
  );
}
