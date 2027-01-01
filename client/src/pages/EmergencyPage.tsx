import { useState } from "react";
import PageShell, { NOTE, PANEL } from "../components/PageShell";
import Icon from "../components/icons";
import { useLanguage } from "../i18n/LanguageContext";
import { moduleCopy } from "../i18n/moduleCopy";

const NUMBERS = [
  { number: "112", labelKey: "label112", callKey: "call112" },
  { number: "108", labelKey: "label108", callKey: "call108" },
] as const;

// Block 10: Emergency help. The numbers must be visible and tappable at once.
export default function EmergencyPage() {
  const { lang } = useLanguage();
  const copy = moduleCopy[lang].emergency;
  const [situationId, setSituationId] = useState(copy.situations[0].id);
  const situation = copy.situations.find((s) => s.id === situationId) ?? copy.situations[0];

  return (
    <PageShell icon="siren" tag={copy.tag} title={copy.title} sub={copy.sub}>
      <section className="overflow-hidden rounded-[2rem] bg-linear-to-br from-brand to-brand-deep p-6 text-white shadow-[0_28px_50px_-24px_rgba(30,100,220,0.8)] sm:p-8">
        <div className="grid gap-3 sm:grid-cols-2">
          {NUMBERS.map((item) => (
            <a
              key={item.number}
              href={`tel:${item.number}`}
              className="flex items-center justify-between gap-3 rounded-2xl bg-white/12 px-5 py-4 ring-1 ring-white/25 transition hover:bg-white/20"
            >
              <span>
                <span className="block text-4xl font-extrabold tracking-tight">{item.number}</span>
                <span className="mt-0.5 block text-sm font-semibold text-white/85">{copy[item.callKey]}</span>
              </span>
              <span className="text-right">
                <Icon name="phone" className="ml-auto h-6 w-6" />
                <span className="mt-1 block text-xs font-bold text-white/85">{copy[item.labelKey]}</span>
              </span>
            </a>
          ))}
        </div>
        <p className="mt-4 text-sm font-medium text-white/85">{copy.strip}</p>
      </section>

      <section className={`${PANEL} mt-5`}>
        <h2 className="text-lg font-extrabold tracking-tight text-night">{copy.situationsTitle}</h2>
        <div className="mt-3 flex flex-wrap gap-2">
          {copy.situations.map((item) => {
            const on = item.id === situation.id;
            return (
              <button
                key={item.id}
                type="button"
                aria-pressed={on}
                className={`inline-flex min-h-9 cursor-pointer items-center rounded-full border px-3.5 py-1.5 text-[13px] font-semibold transition ${
                  on
                    ? "border-brand bg-brand text-white"
                    : "border-line bg-white text-night hover:border-brand/40 hover:text-brand-deep"
                }`}
                onClick={() => setSituationId(item.id)}
              >
                {item.label}
              </button>
            );
          })}
        </div>
        <div className="mt-4 rounded-2xl bg-mist px-4 py-3.5">
          <p className="text-[15px] leading-relaxed font-semibold text-night">{situation.what}</p>
          <p className="mt-1.5 flex items-start gap-2 text-sm leading-relaxed text-rose-700">
            <Icon name="phone" className="mt-1 h-4 w-4 shrink-0" />
            {situation.contact}
          </p>
        </div>
      </section>

      <div className="mt-5 grid gap-4 sm:grid-cols-2">
        <section className={`${PANEL} border-rose-100 bg-rose-50/80`}>
          <h2 className="flex items-start gap-2 text-lg font-extrabold tracking-tight text-rose-700">
            <Icon name="siren" className="mt-0.5 h-5 w-5 shrink-0" />
            {copy.whenTitle}
          </h2>
          <ul className="mt-3 space-y-2">
            {copy.when.map((line) => (
              <li key={line} className="flex items-start gap-2 text-[15px] leading-relaxed text-night">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-rose-500" />
                {line}
              </li>
            ))}
          </ul>
        </section>

        <section className={PANEL}>
          <h2 className="text-lg font-extrabold tracking-tight text-night">{copy.doTitle}</h2>
          <ul className="mt-3 space-y-2">
            {copy.doList.map((line, index) => (
              <li key={line} className="flex items-start gap-2.5 text-[15px] leading-relaxed text-night">
                <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-mist text-[11px] font-extrabold text-brand-deep">
                  {index + 1}
                </span>
                {line}
              </li>
            ))}
          </ul>
        </section>

        <section className={`${PANEL} sm:col-span-2`}>
          <h2 className="text-lg font-extrabold tracking-tight text-night">{copy.dontTitle}</h2>
          <ul className="mt-3 space-y-2">
            {copy.dontList.map((line) => (
              <li key={line} className="flex items-start gap-2.5 text-[15px] leading-relaxed text-night">
                <Icon name="close" className="mt-1 h-4 w-4 shrink-0 text-rose-600" />
                {line}
              </li>
            ))}
          </ul>
        </section>
      </div>

      <p className={NOTE}>{copy.note}</p>
    </PageShell>
  );
}
