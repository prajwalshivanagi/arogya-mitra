import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import Icon from "./icons";
import LanguageToggle from "./LanguageToggle";
import Logo from "./Logo";
import { authCopy } from "../i18n/authCopy";
import { useLanguage } from "../i18n/LanguageContext";
import { welcomeCopy } from "../i18n/welcomeCopy";

export const primaryButtonClass =
  "inline-flex h-12 w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-brand px-6 text-[15px] font-semibold text-white shadow-[0_16px_28px_-14px_rgba(36,120,230,0.9)] transition hover:bg-brand-deep disabled:cursor-not-allowed disabled:opacity-70";

export const cardClass =
  "rounded-3xl border border-white bg-white/85 p-6 shadow-[0_24px_50px_-34px_rgba(30,90,180,0.5)] backdrop-blur-sm sm:p-8";

export const sectionHeadingClass =
  "mb-1 text-xs font-bold tracking-[0.12em] text-brand uppercase";

export default function AuthLayout({ children }: { children: ReactNode }) {
  const { lang } = useLanguage();
  const brand = welcomeCopy[lang].brand;
  const backHome = authCopy[lang].common.backHome;

  return (
    <div className="page-bg min-h-screen font-sans text-night">
      <header className="border-b border-white/70 bg-[#f7faff]/85 backdrop-blur-md">
        <div className="mx-auto flex h-[72px] max-w-6xl items-center justify-between gap-3 px-5">
          <Link to="/" className="flex items-center gap-2.5" aria-label={brand}>
            <Logo className="h-9 w-9" />
            <span className="text-xl font-extrabold tracking-tight text-night sm:text-2xl">
              {brand}
            </span>
          </Link>
          <div className="flex items-center gap-3">
            <Link
              to="/"
              className="hidden items-center gap-1.5 text-sm font-semibold text-ink transition-colors hover:text-brand sm:inline-flex"
            >
              <Icon name="arrowLeft" className="h-4 w-4" />
              {backHome}
            </Link>
            <LanguageToggle />
          </div>
        </div>
      </header>

      <main className="mx-auto w-full max-w-3xl px-5 py-10 sm:py-14">
        <Link
          to="/"
          className="mb-4 inline-flex items-center gap-1.5 text-sm font-semibold text-ink transition-colors hover:text-brand sm:hidden"
        >
          <Icon name="arrowLeft" className="h-4 w-4" />
          {backHome}
        </Link>
        {children}
      </main>
    </div>
  );
}
