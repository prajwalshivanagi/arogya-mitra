import { useEffect, useState, type ReactNode } from "react";
import { Link } from "react-router-dom";
import FeatureCard from "../components/FeatureCard";
import Icon from "../components/icons";
import LanguageToggle from "../components/LanguageToggle";
import Logo from "../components/Logo";
import Robot from "../components/Robot";
import { useAuth } from "../context/AuthContext";
import { useLanguage } from "../i18n/LanguageContext";
import { welcomeCopy } from "../i18n/welcomeCopy";

// Feature cards around the robot: 3 on the left, 3 on the right.
const LEFT_FEATURES = [0, 2, 4];
const RIGHT_FEATURES = [1, 3, 5];
const CYCLE_MS = 1700;

const CARD_SHADOW = "shadow-[0_18px_40px_-30px_rgba(30,90,180,0.55)]";

function Tag({ children }: { children: ReactNode }) {
  return (
    <span className="inline-flex items-center rounded-full border border-brand/15 bg-brand/5 px-3.5 py-1 text-[11px] font-bold tracking-[0.12em] text-brand uppercase">
      {children}
    </span>
  );
}

export default function WelcomePage() {
  const { lang } = useLanguage();
  const t = welcomeCopy[lang];
  const features = t.features;
  const { user } = useAuth();

  const [menuOpen, setMenuOpen] = useState(false);

  // The feature cards stay hidden until the pointer is on the robot (or the
  // robot is tapped / focused). While shown, the robot highlights them one by
  // one, and a card can be highlighted by hovering it.
  const [showFeatures, setShowFeatures] = useState(false);
  const [cycleIndex, setCycleIndex] = useState(0);
  const [cardHovered, setCardHovered] = useState<number | null>(null);

  useEffect(() => {
    if (!showFeatures || cardHovered !== null) return;
    const id = window.setInterval(() => {
      setCycleIndex((i) => (i + 1) % features.length);
    }, CYCLE_MS);
    return () => window.clearInterval(id);
  }, [showFeatures, cardHovered, features.length]);

  const activeIndex = showFeatures ? (cardHovered ?? cycleIndex % features.length) : null;

  const handleRobotEnter = () => {
    setCardHovered(null);
    setShowFeatures(true);
  };

  // Hide the cards when the pointer or focus leaves the robot and card area.
  const handleStageLeave = () => {
    setShowFeatures(false);
    setCardHovered(null);
  };

  // Tap or click on the robot: show the cards, then move to the next feature.
  const handleRobotActivate = () => {
    if (showFeatures) {
      setCycleIndex((i) => (i + 1) % features.length);
    } else {
      setCycleIndex(0);
      setShowFeatures(true);
    }
  };

  const handleCardEnter = (index: number) => setCardHovered(index);
  const handleCardLeave = () => setCardHovered(null);

  const navItems = [
    { href: "#about", label: t.nav.about },
    { href: "#benefits", label: t.nav.benefits },
    { href: "#faq", label: t.nav.faq },
    { href: "#privacy", label: t.nav.privacy },
  ];

  const renderCard = (index: number) => (
    <FeatureCard
      key={features[index].title}
      feature={features[index]}
      active={activeIndex === index}
      visible={showFeatures}
      onEnter={() => handleCardEnter(index)}
      onLeave={handleCardLeave}
    />
  );

  return (
    <div className="page-bg min-h-screen font-sans text-night">
      {/* ===== Header ===== */}
      <header className="sticky top-0 z-50 border-b border-white/70 bg-[#f7faff]/85 backdrop-blur-md">
        <div className="mx-auto flex h-[72px] max-w-6xl items-center justify-between gap-3 px-5">
          <Link
            to="/"
            className="flex items-center gap-2.5"
            aria-label={t.brand}
            onClick={() => setMenuOpen(false)}
          >
            <Logo className="h-9 w-9" />
            <span className="text-xl font-extrabold tracking-tight text-night sm:text-2xl">
              {t.brand}
            </span>
          </Link>

          <nav className="hidden items-center gap-7 lg:flex" aria-label={t.navLabel}>
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-sm font-semibold text-ink transition-colors hover:text-brand"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="hidden items-center gap-3 lg:flex">
            <Link
              to={user ? "/dashboard" : "/login"}
              className="rounded-xl border border-line bg-white px-5 py-2.5 text-sm font-semibold text-night shadow-[0_8px_18px_-12px_rgba(20,60,130,0.45)] transition hover:border-brand/40 hover:text-brand"
            >
              {user ? t.dashboard : t.login}
            </Link>
            <LanguageToggle />
          </div>

          <button
            type="button"
            className="grid h-11 w-11 place-items-center rounded-xl border border-line bg-white text-night lg:hidden"
            aria-label={menuOpen ? t.menuClose : t.menuOpen}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            onClick={() => setMenuOpen((open) => !open)}
          >
            <Icon name={menuOpen ? "close" : "menu"} className="h-5 w-5" />
          </button>
        </div>

        {menuOpen && (
          <div
            id="mobile-menu"
            className="border-t border-line bg-white/95 px-5 pt-2 pb-5 backdrop-blur-md lg:hidden"
          >
            <nav className="flex flex-col" aria-label={t.navLabel}>
              {navItems.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  className="border-b border-line/70 py-3 text-[15px] font-semibold text-night last:border-b-0 hover:text-brand"
                >
                  {item.label}
                </a>
              ))}
            </nav>
            <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
              <LanguageToggle />
              <Link
                to={user ? "/dashboard" : "/login"}
                onClick={() => setMenuOpen(false)}
                className="rounded-xl bg-night px-5 py-2.5 text-sm font-semibold text-white"
              >
                {user ? t.dashboard : t.login}
              </Link>
            </div>
          </div>
        )}
      </header>

      <main>
        {/* ===== Hero ===== */}
        <section className="mx-auto max-w-6xl px-5 pt-8 pb-0 text-center sm:pt-12">
          <h1 className="mx-auto max-w-4xl text-[2.3rem] leading-[1.1] font-extrabold tracking-tight text-night sm:text-6xl sm:leading-[1.06] lg:text-[4.05rem]">
            {t.hero.line1}
            <br />
            {t.hero.line2}
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-[15px] leading-relaxed text-ink sm:text-lg">
            {t.hero.sub}
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-2.5 sm:mt-7 sm:gap-4">
            <Link
              to="/assistant"
              className="inline-flex items-center gap-2 rounded-full bg-brand px-5 py-3 text-sm font-semibold text-white shadow-[0_18px_32px_-14px_rgba(36,120,230,0.95)] transition hover:-translate-y-0.5 hover:bg-brand-deep sm:gap-2.5 sm:px-7 sm:py-3.5 sm:text-base"
            >
              <Icon name="mic" className="h-4.5 w-4.5 sm:h-5 sm:w-5" />
              {t.hero.askVoice}
            </Link>
            <Link
              to="/signup"
              className="inline-flex items-center rounded-full border border-line bg-white px-5 py-3 text-sm font-semibold text-night shadow-[0_14px_26px_-14px_rgba(20,60,130,0.4)] transition hover:-translate-y-0.5 hover:border-brand/40 hover:text-brand sm:px-7 sm:py-3.5 sm:text-base"
            >
              {t.hero.createAccount}
            </Link>
          </div>
        </section>

        {/* ===== 3D robot + feature cards ===== */}
        <section
          className="mx-auto max-w-6xl px-5 pt-0 pb-8 sm:pb-12"
          aria-label={t.hero.featuresLabel}
          onMouseLeave={handleStageLeave}
        >
          <div className="grid justify-items-center gap-x-6 gap-y-4 lg:grid-cols-[1fr_auto_1fr] lg:items-center">
            <div className="order-2 grid w-full justify-items-center gap-3.5 sm:grid-cols-2 lg:order-1 lg:grid-cols-1 lg:justify-items-end lg:gap-5">
              {LEFT_FEATURES.map(renderCard)}
            </div>

            <div className="order-1 flex justify-center lg:order-2">
              <Robot
                label={t.hero.robotLabel}
                active={showFeatures}
                onEnter={handleRobotEnter}
                onLeave={handleStageLeave}
                onActivate={handleRobotActivate}
              />
            </div>

            <div className="order-3 grid w-full justify-items-center gap-3.5 sm:grid-cols-2 lg:order-3 lg:grid-cols-1 lg:justify-items-start lg:gap-5">
              {RIGHT_FEATURES.map(renderCard)}
            </div>
          </div>
        </section>

        {/* ===== About + emergency ===== */}
        <section id="about" className="scroll-mt-24 py-12 sm:py-16">
          <div className="mx-auto max-w-6xl px-5">
            <div className="grid gap-5 lg:grid-cols-[1.15fr_0.85fr]">
              <div
                className={`rounded-3xl border border-white bg-white/80 p-7 backdrop-blur-sm sm:p-10 ${CARD_SHADOW}`}
              >
                <Tag>{t.about.tag}</Tag>
                <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-night sm:text-4xl">
                  {t.about.title}
                </h2>
                <p className="mt-4 max-w-xl text-base leading-relaxed text-ink">{t.about.text}</p>
                <ul className="mt-6 space-y-3">
                  {t.about.points.map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-3 text-[15px] font-medium text-night"
                    >
                      <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-brand/10 text-brand">
                        <Icon name="check" className="h-3.5 w-3.5" strokeWidth={2.6} />
                      </span>
                      {point}
                    </li>
                  ))}
                </ul>
              </div>

              <aside className="flex flex-col justify-between rounded-3xl bg-linear-to-br from-brand to-brand-deep p-7 text-white shadow-[0_28px_50px_-24px_rgba(30,100,220,0.8)] sm:p-9">
                <div>
                  <span className="grid h-11 w-11 place-items-center rounded-2xl bg-white/15">
                    <Icon name="alert" className="h-5 w-5" />
                  </span>
                  <h3 className="mt-5 text-2xl font-extrabold tracking-tight">
                    {t.about.emergencyTitle}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-white/85">
                    {t.about.emergencyText}
                  </p>
                </div>
                <div className="mt-7 grid grid-cols-2 gap-3">
                  {t.about.emergencyNumbers.map((item) => (
                    <a
                      key={item.number}
                      href={`tel:${item.number}`}
                      className="rounded-2xl bg-white/12 px-4 py-4 ring-1 ring-white/25 transition hover:bg-white/20"
                    >
                      <span className="block text-3xl font-extrabold tracking-tight">
                        {item.number}
                      </span>
                      <span className="mt-1 block text-xs font-semibold text-white/85">
                        {item.label}
                      </span>
                    </a>
                  ))}
                </div>
              </aside>
            </div>
          </div>
        </section>

        {/* ===== Benefits ===== */}
        <section id="benefits" className="scroll-mt-24 py-12 sm:py-16">
          <div className="mx-auto max-w-6xl px-5">
            <div className="mx-auto max-w-2xl text-center">
              <Tag>{t.benefits.tag}</Tag>
              <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-night sm:text-4xl">
                {t.benefits.title}
              </h2>
              <p className="mt-3 text-base leading-relaxed text-ink">{t.benefits.sub}</p>
            </div>
            <div className="mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {t.benefits.items.map((item) => (
                <article
                  key={item.title}
                  className={`rounded-2xl border border-white bg-white/80 p-6 backdrop-blur-sm transition hover:-translate-y-1 hover:bg-white ${CARD_SHADOW}`}
                >
                  <span className="grid h-12 w-12 place-items-center rounded-2xl bg-mist text-brand">
                    <Icon name={item.icon} className="h-5.5 w-5.5" />
                  </span>
                  <h3 className="mt-4 text-lg font-bold text-night">{item.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-ink">{item.text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ===== How it works ===== */}
        <section className="py-12 sm:py-16">
          <div className="mx-auto max-w-6xl px-5">
            <div className="mx-auto max-w-2xl text-center">
              <Tag>{t.steps.tag}</Tag>
              <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-night sm:text-4xl">
                {t.steps.title}
              </h2>
            </div>
            <ol className="mt-9 grid gap-4 md:grid-cols-3">
              {t.steps.items.map((item) => (
                <li
                  key={item.step}
                  className={`rounded-2xl border border-white bg-white/80 p-6 backdrop-blur-sm ${CARD_SHADOW}`}
                >
                  <span className="text-4xl font-extrabold tracking-tight text-brand/35">
                    {item.step}
                  </span>
                  <h3 className="mt-2 text-lg font-bold text-night">{item.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-ink">{item.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* ===== Example feedback (clearly marked as examples) ===== */}
        <section className="py-12 sm:py-16">
          <div className="mx-auto max-w-6xl px-5">
            <div className="mx-auto max-w-2xl text-center">
              <Tag>{t.examples.tag}</Tag>
              <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-night sm:text-4xl">
                {t.examples.title}
              </h2>
              <p className="mt-3 inline-flex rounded-full border border-line bg-white/80 px-4 py-1.5 text-xs leading-relaxed font-medium text-ink">
                {t.examples.note}
              </p>
            </div>
            <div className="mt-9 grid gap-4 md:grid-cols-3">
              {t.examples.items.map((quote) => (
                <figure
                  key={quote}
                  className={`flex flex-col justify-between rounded-2xl border border-white bg-white/80 p-6 backdrop-blur-sm ${CARD_SHADOW}`}
                >
                  <blockquote className="text-[15px] leading-relaxed font-medium text-night">
                    “{quote}”
                  </blockquote>
                  <figcaption className="mt-5">
                    <span className="inline-flex rounded-full bg-mist px-3 py-1 text-[11px] font-bold tracking-wide text-brand uppercase">
                      {t.examples.chip}
                    </span>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        {/* ===== FAQ ===== */}
        <section id="faq" className="scroll-mt-24 py-12 sm:py-16">
          <div className="mx-auto max-w-3xl px-5">
            <div className="text-center">
              <Tag>{t.faq.tag}</Tag>
              <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-night sm:text-4xl">
                {t.faq.title}
              </h2>
            </div>
            <div className="mt-8 space-y-3">
              {t.faq.items.map((item) => (
                <details
                  key={item.q}
                  className={`group rounded-2xl border border-white bg-white/85 px-5 py-4 backdrop-blur-sm open:bg-white ${CARD_SHADOW}`}
                >
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-left text-base font-bold text-night [&::-webkit-details-marker]:hidden">
                    {item.q}
                    <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-mist text-brand transition-transform duration-300 group-open:rotate-45">
                      <Icon name="plus" className="h-3.5 w-3.5" strokeWidth={2.6} />
                    </span>
                  </summary>
                  <p className="mt-3 text-sm leading-relaxed text-ink">{item.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* ===== Privacy ===== */}
        <section id="privacy" className="scroll-mt-24 py-12 sm:py-16">
          <div className="mx-auto max-w-5xl px-5">
            <div
              className={`flex flex-col gap-6 rounded-3xl border border-white bg-white/80 p-7 backdrop-blur-sm sm:flex-row sm:items-start sm:p-10 ${CARD_SHADOW}`}
            >
              <span className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-brand/10 text-brand">
                <Icon name="shield" className="h-7 w-7" />
              </span>
              <div>
                <Tag>{t.privacy.tag}</Tag>
                <h2 className="mt-3 text-2xl font-extrabold tracking-tight text-night sm:text-3xl">
                  {t.privacy.title}
                </h2>
                <p className="mt-3 text-[15px] leading-relaxed text-ink">{t.privacy.text}</p>
                <ul className="mt-4 space-y-2">
                  {t.privacy.points.map((point) => (
                    <li key={point} className="flex items-start gap-2.5 text-sm font-medium text-night">
                      <Icon name="check" className="mt-0.5 h-4 w-4 shrink-0 text-brand" strokeWidth={2.6} />
                      {point}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* ===== Footer ===== */}
      <footer className="mt-4 border-t border-white bg-white/70 backdrop-blur-sm">
        <div className="mx-auto max-w-6xl px-5 py-10">
          <div className="flex flex-col gap-8 md:flex-row md:items-start md:justify-between">
            <div className="max-w-sm">
              <Link to="/" className="flex items-center gap-2.5">
                <Logo className="h-9 w-9" />
                <span className="text-xl font-extrabold tracking-tight text-night">{t.brand}</span>
              </Link>
              <p className="mt-3 text-sm leading-relaxed text-ink">{t.footer.tagline}</p>
            </div>
            <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:gap-10">
              <nav className="grid grid-cols-2 gap-x-8 gap-y-2.5" aria-label={t.navLabel}>
                {navItems.map((item) => (
                  <a
                    key={item.href}
                    href={item.href}
                    className="text-sm font-medium text-ink transition-colors hover:text-brand"
                  >
                    {item.label}
                  </a>
                ))}
                <Link
                  to={user ? "/dashboard" : "/login"}
                  className="text-sm font-medium text-ink transition-colors hover:text-brand"
                >
                  {user ? t.dashboard : t.login}
                </Link>
                <Link
                  to="/signup"
                  className="text-sm font-medium text-ink transition-colors hover:text-brand"
                >
                  {t.hero.createAccount}
                </Link>
              </nav>
              <LanguageToggle />
            </div>
          </div>

          <p className="mt-8 rounded-2xl border border-line bg-mist/70 px-5 py-4 text-sm leading-relaxed text-ink">
            {t.footer.disclaimer}
          </p>
          <p className="mt-5 text-center text-xs text-ink/80">{t.footer.copyright}</p>
        </div>
      </footer>
    </div>
  );
}
