import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Icon from "./icons";
import LanguageToggle from "./LanguageToggle";
import Logo from "./Logo";
import { useAuth } from "../context/AuthContext";
import { appCopy } from "../i18n/appCopy";
import { useLanguage } from "../i18n/LanguageContext";
import { welcomeCopy } from "../i18n/welcomeCopy";

export type AppSection = "dashboard" | "assistant" | "hospitals";

// Top bar for the logged-in pages (dashboard, voice assistant, nearby hospitals).
export default function AppHeader({ active }: { active?: AppSection }) {
  const { lang } = useLanguage();
  const t = appCopy[lang];
  const brand = welcomeCopy[lang].brand;
  const { logout } = useAuth();
  const navigate = useNavigate();
  const [busy, setBusy] = useState(false);

  const handleLogout = async () => {
    setBusy(true);
    // Leave the protected page first. Logging out clears the user, and the
    // page guard would otherwise send the browser to the login page.
    navigate("/", { replace: true });
    try {
      await logout();
    } catch {
      // The local user is cleared even when the server cannot be reached.
    }
  };

  const links: Array<{
    key: AppSection;
    to: string;
    label: string;
    shortLabel: string;
    icon: "dashboard" | "mic" | "hospital";
  }> = [
    { key: "dashboard", to: "/dashboard", label: t.nav.dashboard, shortLabel: t.nav.dashboard, icon: "dashboard" },
    { key: "assistant", to: "/assistant", label: t.nav.assistant, shortLabel: t.nav.assistantShort, icon: "mic" },
    { key: "hospitals", to: "/hospitals", label: t.nav.hospitals, shortLabel: t.nav.hospitalsShort, icon: "hospital" },
  ];

  const pillClass = (isActive: boolean, compact = false) =>
    `inline-flex shrink-0 items-center gap-1.5 rounded-full font-semibold transition-colors ${
      compact ? "px-3.5 py-1.5 text-[13px]" : "px-4 py-2 text-sm"
    } ${
      isActive
        ? "bg-brand text-white shadow-[0_8px_16px_-8px_rgba(36,120,230,0.9)]"
        : "text-ink hover:bg-mist hover:text-night"
    }`;

  return (
    <header className="sticky top-0 z-40 border-b border-white/70 bg-[#f7faff]/90 backdrop-blur-md">
      <div className="mx-auto flex h-[72px] max-w-6xl items-center justify-between gap-3 px-5">
        <Link to="/dashboard" className="flex items-center gap-2.5" aria-label={brand}>
          <Logo className="h-9 w-9" />
          <span className="hidden text-xl font-extrabold tracking-tight text-night sm:inline sm:text-2xl">
            {brand}
          </span>
        </Link>

        <nav
          className="hidden items-center gap-1 rounded-full border border-line bg-white/80 p-1 shadow-pill md:flex"
          aria-label={brand}
        >
          {links.map((link) => (
            <Link
              key={link.key}
              to={link.to}
              aria-current={active === link.key ? "page" : undefined}
              className={pillClass(active === link.key)}
            >
              <Icon name={link.icon} className="h-4 w-4" />
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <LanguageToggle />
          <button
            type="button"
            onClick={handleLogout}
            disabled={busy}
            aria-label={t.nav.logout}
            title={t.nav.logout}
            className="inline-flex h-10 cursor-pointer items-center justify-center gap-1.5 rounded-full border border-line bg-white px-3 text-sm font-semibold text-night shadow-pill transition hover:border-brand/40 hover:text-brand disabled:opacity-70 sm:px-4"
          >
            <Icon name="logOut" className="h-4 w-4" />
            <span className="hidden lg:inline">{busy ? t.nav.loggingOut : t.nav.logout}</span>
          </button>
        </div>
      </div>

      {/* Small screens: second row with the page links */}
      <nav
        className="flex gap-1.5 border-t border-line/70 px-5 py-2 md:hidden"
        aria-label={brand}
      >
        {links.map((link) => (
          <Link
            key={link.key}
            to={link.to}
            aria-current={active === link.key ? "page" : undefined}
            className={pillClass(active === link.key, true)}
          >
            <Icon name={link.icon} className="h-3.5 w-3.5" />
            {link.shortLabel}
          </Link>
        ))}
      </nav>
    </header>
  );
}
