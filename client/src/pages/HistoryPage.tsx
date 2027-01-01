import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import PageShell, { ALERT, NOTE, PANEL, SMALL_BTN } from "../components/PageShell";
import Icon from "../components/icons";
import { useLanguage } from "../i18n/LanguageContext";
import { moduleCopy } from "../i18n/moduleCopy";
import { apiRequest } from "../lib/api";
import { serviceErrorText } from "../lib/errorText";
import { formatDateTime } from "../lib/format";

type HistoryItem = {
  id: string;
  question: string;
  language: string;
  createdAt: string;
  answer: string | null;
  answeredAt: string | null;
};

// Block 9: health history. Lists the questions asked to the voice assistant
// with their answers. The user can delete one item or clear all.
export default function HistoryPage() {
  const { lang } = useLanguage();
  const t = moduleCopy[lang];
  const copy = t.history;

  const [items, setItems] = useState<HistoryItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [busyId, setBusyId] = useState<string | null>(null);
  const [clearing, setClearing] = useState(false);

  const load = async () => {
    setLoading(true);
    setError(null);
    try {
      const reply = await apiRequest<{ items: HistoryItem[] }>("/api/history");
      setItems(reply.items);
    } catch (err) {
      setError(serviceErrorText(err, copy.loadError, t.common));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    void load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lang]);

  const removeOne = async (id: string) => {
    setBusyId(id);
    setError(null);
    try {
      await apiRequest<{ ok: boolean }>(`/api/history/${id}`, { method: "DELETE" });
      setItems((list) => list.filter((item) => item.id !== id));
    } catch (err) {
      setError(serviceErrorText(err, copy.deleteError, t.common));
    } finally {
      setBusyId(null);
    }
  };

  const clearAll = async () => {
    if (!window.confirm(copy.confirmClear)) return;
    setClearing(true);
    setError(null);
    try {
      await apiRequest<{ deleted: number }>("/api/history", { method: "DELETE" });
      setItems([]);
    } catch (err) {
      setError(serviceErrorText(err, copy.deleteError, t.common));
    } finally {
      setClearing(false);
    }
  };

  return (
    <PageShell icon="clock" tag={copy.tag} title={copy.title} sub={copy.sub}>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Link
          to="/assistant"
          className="inline-flex h-11 items-center gap-2 rounded-full bg-brand px-5 text-sm font-bold text-white shadow-pill transition hover:bg-brand-deep"
        >
          <Icon name="mic" className="h-4 w-4" />
          {copy.ask}
        </Link>
        {items.length > 0 && (
          <button
            type="button"
            className={SMALL_BTN}
            disabled={clearing}
            onClick={() => void clearAll()}
          >
            <Icon name="trash" className="h-4 w-4" />
            {copy.clearAll}
          </button>
        )}
      </div>

      {error && (
        <div role="alert" className={`mt-4 ${ALERT}`}>
          {error}
        </div>
      )}

      {loading && <p className="py-10 text-center text-sm text-ink">{t.common.loading}</p>}

      {!loading && items.length === 0 && (
        <div className={`${PANEL} mt-5 py-10 text-center`}>
          <span className="mx-auto grid h-14 w-14 place-items-center rounded-2xl bg-mist text-brand">
            <Icon name="clock" className="h-7 w-7" />
          </span>
          <p className="mt-3 text-lg font-bold text-night">{copy.empty}</p>
          <p className="mt-1 text-sm text-ink">{copy.emptyHint}</p>
        </div>
      )}

      {!loading && items.length > 0 && (
        <ul className="mt-5 space-y-4">
          {items.map((item) => (
            <li key={item.id} className={PANEL}>
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <p className="text-[11px] font-bold tracking-wide text-brand uppercase">
                    {copy.question}
                  </p>
                  <h2 className="mt-1 text-[17px] leading-snug font-bold text-night break-words">
                    {item.question}
                  </h2>
                  <p className="mt-1 text-xs text-ink">
                    {formatDateTime(item.createdAt, lang)}
                  </p>
                </div>
                <button
                  type="button"
                  aria-label={t.common.delete}
                  title={t.common.delete}
                  disabled={busyId === item.id}
                  onClick={() => void removeOne(item.id)}
                  className="grid h-10 w-10 shrink-0 cursor-pointer place-items-center rounded-full border border-line bg-white text-ink transition hover:border-red-300 hover:text-red-600 disabled:opacity-60"
                >
                  <Icon name="trash" className="h-4.5 w-4.5" />
                </button>
              </div>
              <div className="mt-3 rounded-2xl bg-mist/70 px-4 py-3">
                <p className="text-[11px] font-bold tracking-wide text-brand-deep uppercase">
                  {copy.answer}
                </p>
                <p className="mt-1 text-[15px] leading-relaxed whitespace-pre-line text-night">
                  {item.answer ?? copy.noAnswer}
                </p>
              </div>
            </li>
          ))}
        </ul>
      )}

      <p className={NOTE}>{copy.note}</p>
    </PageShell>
  );
}
