import { useState } from "react";
import PageShell, { NOTE, PANEL } from "../components/PageShell";
import Icon from "../components/icons";
import { appCopy } from "../i18n/appCopy";
import { gadagContent, type GadagContent } from "../i18n/gadag";
import { useLanguage } from "../i18n/LanguageContext";
import { MODULE_ICONS } from "../lib/moduleIcons";

// Interactive pages for the 4 information modules, using the Gadag District
// Health Resource Pack data (Block 10 content from healthContent.ts is
// replaced by this Gadag content).

type ContentId = "mother" | "nutrition" | "schemes" | "awareness";

const CHIP_BASE =
  "inline-flex h-9 cursor-pointer items-center rounded-full border px-3.5 text-[13px] font-semibold transition";
const CHIP_ON = "border-brand bg-brand text-white";
const CHIP_OFF = "border-line bg-white text-night hover:border-brand/40 hover:text-brand-deep";
const BTN =
  "inline-flex h-11 cursor-pointer items-center justify-center gap-2 rounded-full bg-brand px-5 text-sm font-bold text-white shadow-pill transition hover:bg-brand-deep disabled:cursor-not-allowed disabled:opacity-70";
const BTN_GHOST =
  "inline-flex h-11 cursor-pointer items-center justify-center rounded-full border border-line bg-white px-5 text-sm font-semibold text-night transition hover:border-brand/40 hover:text-brand-deep";

function chip(on: boolean) {
  return `${CHIP_BASE} ${on ? CHIP_ON : CHIP_OFF}`;
}

function MotherView({ c }: { c: GadagContent["mother"] }) {
  const [stageId, setStageId] = useState(c.stages[0].id);
  const active = c.stages.find((s) => s.id === stageId) ?? c.stages[0];
  return (
    <>
      <div className="flex flex-wrap gap-2" role="tablist">
        {c.stages.map((stage) => (
          <button
            key={stage.id}
            type="button"
            role="tab"
            aria-selected={stage.id === active.id}
            className={chip(stage.id === active.id)}
            onClick={() => setStageId(stage.id)}
          >
            {stage.label}
          </button>
        ))}
      </div>
      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        {active.blocks.map((block) => (
          <section
            key={block.heading}
            className={`${PANEL} ${block.urgent ? "border-rose-100 bg-rose-50/80" : ""}`}
          >
            <h2
              className={`text-[17px] font-extrabold tracking-tight ${
                block.urgent ? "text-rose-700" : "text-night"
              }`}
            >
              {block.heading}
            </h2>
            <ul className="mt-3 space-y-2">
              {block.points.map((point) => (
                <li key={point} className="flex items-start gap-2.5 text-[15px] leading-relaxed text-night">
                  <Icon
                    name={block.urgent ? "alert" : "check"}
                    className={`mt-1 h-4 w-4 shrink-0 ${block.urgent ? "text-rose-600" : "text-brand"}`}
                  />
                  {point}
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </>
  );
}

function NutritionView({
  c,
  ui,
}: {
  c: GadagContent["nutrition"];
  ui: GadagContent["ui"];
}) {
  const [picked, setPicked] = useState<string[]>([]);
  const toggle = (id: string) =>
    setPicked((list) => (list.includes(id) ? list.filter((x) => x !== id) : [...list, id]));

  const covered = new Set(c.foods.filter((f) => picked.includes(f.id)).map((f) => f.group));
  const missing = c.groups.filter((g) => !covered.has(g.id));

  return (
    <>
      <section className={PANEL}>
        <h2 className="text-lg font-extrabold tracking-tight text-night">{ui.plateTitle}</h2>
        <p className="mt-1 text-sm text-ink">{ui.plateHint}</p>

        <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {c.groups.map((group) => (
            <div key={group.id} className="rounded-2xl border border-line bg-white/70 p-3">
              <p className="text-sm font-bold text-night">{group.label}</p>
              <p className="text-xs text-ink">{group.hint}</p>
              <div className="mt-2 flex flex-wrap gap-2">
                {c.foods
                  .filter((food) => food.group === group.id)
                  .map((food) => (
                    <button
                      key={food.id}
                      type="button"
                      aria-pressed={picked.includes(food.id)}
                      className={chip(picked.includes(food.id))}
                      onClick={() => toggle(food.id)}
                    >
                      {food.name}
                    </button>
                  ))}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-4 rounded-2xl bg-mist px-4 py-3 text-sm text-night">
          {picked.length === 0 ? (
            <p className="text-ink">{ui.plateHint}</p>
          ) : (
            <>
              <p>
                <span className="font-bold">{ui.plateCovered}: </span>
                {c.groups
                  .filter((g) => covered.has(g.id))
                  .map((g) => g.label)
                  .join(", ")}
              </p>
              <p className="mt-1">
                {missing.length === 0 ? (
                  <span className="font-semibold text-emerald-700">{ui.plateAll}</span>
                ) : (
                  <>
                    <span className="font-bold">{ui.plateMissing}: </span>
                    {missing.map((g) => `${g.label} (${g.hint})`).join(", ")}
                  </>
                )}
              </p>
            </>
          )}
          {picked.length > 0 && (
            <button type="button" className={`${BTN_GHOST} mt-3`} onClick={() => setPicked([])}>
              {ui.plateClear}
            </button>
          )}
        </div>
      </section>

      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        {c.foods.map((food) => (
          <section key={food.id} className={PANEL}>
            <h2 className="text-[17px] font-extrabold tracking-tight text-night">{food.name}</h2>
            <p className="mt-2 text-sm leading-relaxed text-night">
              <span className="font-semibold text-brand-deep">{ui.why}: </span>
              {food.contributes}
            </p>
            <p className="mt-1.5 text-sm leading-relaxed text-night">
              <span className="font-semibold text-brand-deep">{ui.how}: </span>
              {food.prep}
            </p>
          </section>
        ))}
      </div>

      <div className="mt-4 grid gap-4 sm:grid-cols-3">
        {c.tips.map((tip) => (
          <section key={tip.heading} className={PANEL}>
            <h2 className="text-base font-extrabold tracking-tight text-night">{tip.heading}</h2>
            <ul className="mt-2 space-y-2">
              {tip.points.map((point) => (
                <li key={point} className="flex items-start gap-2.5 text-sm leading-relaxed text-night">
                  <Icon name="check" className="mt-1 h-4 w-4 shrink-0 text-brand" />
                  {point}
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </>
  );
}

function SchemesView({
  c,
  ui,
}: {
  c: GadagContent["schemes"];
  ui: GadagContent["ui"];
}) {
  const [cat, setCat] = useState<string>("all");
  const list = cat === "all" ? c.schemes : c.schemes.filter((s) => s.category === cat);
  const catLabel = (id: string) => c.categories.find((x) => x.id === id)?.label ?? id;

  return (
    <>
      <div className="flex flex-wrap gap-2">
        {c.categories.map((category) => (
          <button
            key={category.id}
            type="button"
            aria-pressed={cat === category.id}
            className={chip(cat === category.id)}
            onClick={() => setCat(category.id)}
          >
            {category.label}
          </button>
        ))}
      </div>
      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        {list.map((scheme) => (
          <section key={scheme.id} className={PANEL}>
            <div className="flex items-start justify-between gap-3">
              <h2 className="text-[17px] leading-snug font-extrabold tracking-tight text-night">
                {scheme.name}
              </h2>
              <span className="shrink-0 rounded-full bg-mist px-2.5 py-0.5 text-[11px] font-bold tracking-wide text-brand-deep uppercase">
                {catLabel(scheme.category)}
              </span>
            </div>
            <p className="mt-2 text-sm leading-relaxed text-night">{scheme.purpose}</p>
            <p className="mt-2 text-sm leading-relaxed text-night">
              <span className="font-semibold text-brand-deep">{ui.schemeHow}: </span>
              {scheme.how}
            </p>
          </section>
        ))}
      </div>
    </>
  );
}

function AwarenessView({
  c,
  ui,
}: {
  c: GadagContent["awareness"];
  ui: GadagContent["ui"];
}) {
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [checked, setChecked] = useState(false);
  const answeredAll = c.quiz.every((_, i) => answers[i] !== undefined);
  const right = c.quiz.reduce((n, q, i) => (answers[i] === q.answer ? n + 1 : n), 0);

  return (
    <>
      <div className="grid gap-4 sm:grid-cols-2">
        {c.topics.map((topic) => (
          <section key={topic.id} className={PANEL}>
            <h2 className="text-[17px] font-extrabold tracking-tight text-night">{topic.name}</h2>
            <p className="mt-2 text-sm leading-relaxed text-night">{topic.key}</p>
            <p className="mt-2 flex items-start gap-2 text-sm leading-relaxed text-brand-deep">
              <Icon name="check" className="mt-1 h-4 w-4 shrink-0" />
              {topic.action}
            </p>
          </section>
        ))}
      </div>

      <section className={`${PANEL} mt-5`}>
        <h2 className="text-lg font-extrabold tracking-tight text-night">{ui.quizTitle}</h2>
        <p className="mt-1 text-sm text-ink">{ui.quizHint}</p>

        <ol className="mt-4 space-y-4">
          {c.quiz.map((q, qi) => (
            <li key={q.q} className="rounded-2xl border border-line bg-white/70 p-4">
              <p className="text-[15px] font-bold text-night">
                {qi + 1}. {q.q}
              </p>
              <div className="mt-2.5 grid gap-2">
                {q.options.map((opt, oi) => {
                  const selected = answers[qi] === oi;
                  const isRight = oi === q.answer;
                  let cls = "border-line bg-white text-night hover:border-brand/40";
                  if (selected) cls = "border-brand bg-mist text-night";
                  if (checked && isRight) cls = "border-emerald-400 bg-emerald-50 text-emerald-800";
                  if (checked && selected && !isRight) cls = "border-rose-300 bg-rose-50 text-rose-700";
                  return (
                    <button
                      key={opt}
                      type="button"
                      aria-pressed={selected}
                      className={`flex cursor-pointer items-start gap-2.5 rounded-xl border px-3.5 py-2.5 text-left text-sm transition ${cls}`}
                      onClick={() => setAnswers((a) => ({ ...a, [qi]: oi }))}
                    >
                      <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full border border-current text-[11px] font-bold">
                        {String.fromCharCode(65 + oi)}
                      </span>
                      {opt}
                    </button>
                  );
                })}
              </div>
              {checked && (
                <p className="mt-2.5 text-sm leading-relaxed text-ink">
                  <span
                    className={`font-bold ${
                      answers[qi] === q.answer ? "text-emerald-700" : "text-rose-700"
                    }`}
                  >
                    {answers[qi] === q.answer ? ui.quizRight : ui.quizWrong}:{" "}
                  </span>
                  {q.why}
                </p>
              )}
            </li>
          ))}
        </ol>

        <div className="mt-4 flex flex-wrap items-center gap-3">
          <button type="button" className={BTN} disabled={!answeredAll} onClick={() => setChecked(true)}>
            {ui.quizCheck}
          </button>
          {checked && (
            <>
              <span className="text-sm font-bold text-night">
                {ui.quizScore.replace("{right}", String(right)).replace("{total}", String(c.quiz.length))}
              </span>
              <button
                type="button"
                className={BTN_GHOST}
                onClick={() => {
                  setAnswers({});
                  setChecked(false);
                }}
              >
                {ui.quizReset}
              </button>
            </>
          )}
        </div>
      </section>
    </>
  );
}

export default function GadagInfoPage({ id }: { id: ContentId }) {
  const { lang } = useLanguage();
  const t = appCopy[lang];
  const content = gadagContent[lang];
  const topic = content[id];

  return (
    <PageShell icon={MODULE_ICONS[id]} tag={t.dashboard.tilesTitle} title={topic.title} sub={topic.intro}>
      {id === "mother" && <MotherView c={content.mother} />}
      {id === "nutrition" && <NutritionView c={content.nutrition} ui={content.ui} />}
      {id === "schemes" && <SchemesView c={content.schemes} ui={content.ui} />}
      {id === "awareness" && <AwarenessView c={content.awareness} ui={content.ui} />}
      <p className={NOTE}>{topic.note}</p>
    </PageShell>
  );
}
