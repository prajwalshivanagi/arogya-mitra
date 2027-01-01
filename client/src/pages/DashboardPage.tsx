import { Link } from "react-router-dom";
import AppHeader from "../components/AppHeader";
import Icon from "../components/icons";
import Orb from "../components/Orb";
import { useAuth } from "../context/AuthContext";
import { appCopy, MODULE_ORDER } from "../i18n/appCopy";
import { useLanguage } from "../i18n/LanguageContext";
import { MODULE_ICONS } from "../lib/moduleIcons";
import { MODULE_ROUTES } from "../lib/moduleRoutes";

const TILE_SHADOW = "shadow-[0_18px_40px_-32px_rgba(30,90,180,0.55)]";

const EMERGENCY_NUMBERS = [
  { number: "112", callKey: "call112", labelKey: "label112" },
  { number: "108", callKey: "call108", labelKey: "label108" },
] as const;

// Main dashboard: a big voice assistant tile, 11 health service tiles and the
// emergency numbers.
export default function DashboardPage() {
  const { lang } = useLanguage();
  const t = appCopy[lang];
  const d = t.dashboard;
  const { user } = useAuth();

  if (!user) return null;

  const firstName = user.fullName.trim().split(/\s+/)[0] || user.fullName;
  const placeLine = d.place
    .replace("{village}", user.village)
    .replace("{taluk}", user.taluk)
    .replace("{district}", user.district);

  return (
    <div className="page-bg min-h-screen font-sans text-night">
      <AppHeader active="dashboard" />

      <main className="mx-auto w-full max-w-6xl px-5 py-7 sm:py-10">
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight text-night sm:text-4xl">
            {d.greeting.replace("{name}", firstName)}
          </h1>
          <p className="mt-1.5 text-[15px] text-ink">
            {d.sub} <span className="text-ink/50">·</span> {placeLine}
          </p>
        </div>

        {/* ===== Voice assistant: big tile ===== */}
        <Link
          to="/assistant"
          className="group relative mt-6 flex items-center justify-between gap-4 overflow-hidden rounded-[2rem] border border-white bg-linear-to-br from-[#eef7ff] via-[#d4eaff] to-[#aed7ff] p-6 shadow-[0_30px_60px_-36px_rgba(30,100,210,0.6)] transition hover:-translate-y-0.5 hover:shadow-[0_34px_64px_-34px_rgba(30,100,210,0.7)] sm:p-8"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 -right-16 h-72 w-72 rounded-full bg-[radial-gradient(closest-side,rgba(255,255,255,0.85),transparent)]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-28 left-1/3 h-64 w-[70%] rounded-[50%] bg-[radial-gradient(closest-side,rgba(140,200,255,0.55),transparent)] blur-2xl"
          />

          <div className="relative min-w-0 flex-1">
            <span className="inline-flex items-center gap-2 rounded-full border border-white bg-white/80 px-3.5 py-1.5 text-xs font-bold tracking-wide text-brand-deep">
              <Icon name="mic" className="h-3.5 w-3.5" />
              {d.heroTag}
            </span>
            <h2 className="mt-3 text-2xl font-extrabold tracking-tight text-night sm:text-4xl">
              {d.heroTitle}
            </h2>
            <p className="mt-2 max-w-lg text-sm leading-relaxed text-ink sm:text-base">
              {d.heroText}
            </p>
            <span className="mt-5 inline-flex h-12 items-center gap-2 rounded-full bg-brand px-6 text-[15px] font-bold text-white shadow-[0_18px_34px_-12px_rgba(36,120,230,0.95)] transition group-hover:bg-brand-deep">
              <Icon name="mic" className="h-4.5 w-4.5" />
              {d.heroCta}
              <Icon
                name="arrowRight"
                className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
              />
            </span>
            <p className="mt-2.5 text-xs font-medium text-ink">{d.heroNote}</p>
          </div>

          <div className="relative hidden shrink-0 sm:block">
            <Orb state="idle" size={168} />
          </div>
        </Link>

        {/* ===== Health service tiles ===== */}
        <section className="mt-9" aria-labelledby="services-title">
          <h2
            id="services-title"
            className="text-xl font-extrabold tracking-tight text-night sm:text-2xl"
          >
            {d.tilesTitle}
          </h2>
          <p className="mt-0.5 text-sm text-ink">{d.tilesSub}</p>

          <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {MODULE_ORDER.map((id) => {
              const info = t.modules[id];
              const to = MODULE_ROUTES[id];
              const emergency = id === "emergency";
              return (
                <Link
                  key={id}
                  to={to}
                  className={`group flex items-start gap-4 rounded-3xl border border-white p-5 backdrop-blur-sm transition hover:-translate-y-1 hover:bg-white ${TILE_SHADOW} ${
                    emergency
                      ? "bg-rose-50/90 hover:shadow-[0_22px_44px_-28px_rgba(200,60,60,0.45)]"
                      : "bg-white/85"
                  }`}
                >
                  <span
                    className={`grid h-14 w-14 shrink-0 place-items-center rounded-2xl transition ${
                      emergency
                        ? "bg-rose-100 text-rose-600"
                        : "bg-mist text-brand group-hover:bg-brand group-hover:text-white"
                    }`}
                  >
                    <Icon name={MODULE_ICONS[id]} className="h-7 w-7" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="flex items-center justify-between gap-2">
                      <span
                        className={`text-[17px] leading-snug font-bold ${
                          emergency ? "text-rose-700" : "text-night"
                        }`}
                      >
                        {info.title}
                      </span>
                      <Icon
                        name="chevronRight"
                        className={`h-4.5 w-4.5 shrink-0 transition-transform group-hover:translate-x-0.5 ${
                          emergency ? "text-rose-500" : "text-ink/60 group-hover:text-brand"
                        }`}
                      />
                    </span>
                    <span className="mt-1 block text-sm leading-relaxed text-ink">
                      {info.text}
                    </span>
                  </span>
                </Link>
              );
            })}
          </div>
        </section>

        {/* ===== Emergency strip ===== */}
        <section className="mt-9 overflow-hidden rounded-[2rem] bg-linear-to-br from-brand to-brand-deep p-6 text-white shadow-[0_28px_50px_-24px_rgba(30,100,220,0.8)] sm:p-8">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex items-start gap-4">
              <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-white/15">
                <Icon name="siren" className="h-6 w-6" />
              </span>
              <div>
                <h2 className="text-xl font-extrabold tracking-tight sm:text-2xl">
                  {d.emergencyTitle}
                </h2>
                <p className="mt-1 text-sm leading-relaxed text-white/85">{d.emergencyText}</p>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3">
              {EMERGENCY_NUMBERS.map((item) => (
                <a
                  key={item.number}
                  href={`tel:${item.number}`}
                  className="flex items-center gap-3 rounded-2xl bg-white/12 px-4 py-3 ring-1 ring-white/25 transition hover:bg-white/20"
                >
                  <span className="text-3xl font-extrabold tracking-tight">{item.number}</span>
                  <span className="text-xs leading-tight font-semibold text-white/85">
                    <span className="block text-[13px] font-bold text-white">
                      {d[item.callKey]}
                    </span>
                    {d[item.labelKey]}
                  </span>
                </a>
              ))}
            </div>
          </div>
        </section>

        <p className="mt-6 rounded-2xl border border-line bg-white/70 px-5 py-4 text-sm leading-relaxed text-ink">
          {d.note}
        </p>
      </main>
    </div>
  );
}
