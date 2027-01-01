import { useCallback, useEffect, useState } from "react";
import PageShell, { ALERT, NOTE, PANEL, SMALL_BTN } from "../components/PageShell";
import Icon from "../components/icons";
import { useLanguage } from "../i18n/LanguageContext";
import { moduleCopy } from "../i18n/moduleCopy";
import { ApiError, apiRequest } from "../lib/api";
import { formatDate, formatDateTime } from "../lib/format";

type NewsItem = {
  id: string;
  title: string;
  summary: string;
  sourceName: string | null;
  sourceUrl: string;
  publishedAt: string | null;
  fetchedAt: string;
};

type NewsReply = { items: NewsItem[]; cached: boolean; fetchedAt: string };

// Block 11: health news. The server asks Gemini (with Google Search) for fresh
// health news and caches it. If Gemini is not set up, the page shows a clear note.
export default function NewsPage() {
  const { lang } = useLanguage();
  const t = moduleCopy[lang];
  const copy = t.news;

  const [items, setItems] = useState<NewsItem[]>([]);
  const [fetchedAt, setFetchedAt] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const errorText = useCallback(
    (err: unknown): string => {
      const current = moduleCopy[lang];
      if (err instanceof ApiError) {
        if (err.code === "AI_NOT_CONFIGURED") return current.news.aiNeeded;
        if (err.code === "AI_BUSY") return current.news.busy;
        if (err.code === "AI_UNAVAILABLE" || err.code === "AI_EMPTY") return current.news.unavailable;
        if (err.code === "NOT_LOGGED_IN") return current.common.session;
        if (err.code === "NETWORK") return current.common.network;
        if (err.code === "DB_NOT_CONFIGURED") return current.common.dbNotConfigured;
      }
      return current.news.loadError;
    },
    [lang],
  );

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const reply = await apiRequest<NewsReply>(`/api/news?language=${lang}`);
      setItems(reply.items);
      setFetchedAt(reply.fetchedAt);
    } catch (err) {
      setItems([]);
      setError(errorText(err));
    } finally {
      setLoading(false);
    }
  }, [lang, errorText]);

  useEffect(() => {
    void load();
  }, [load]);

  return (
    <PageShell icon="news" tag={copy.tag} title={copy.title} sub={copy.sub}>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm text-ink">
          {fetchedAt && !loading && !error
            ? copy.updated.replace("{time}", formatDateTime(fetchedAt, lang))
            : ""}
        </p>
        <button type="button" className={SMALL_BTN} disabled={loading} onClick={() => void load()}>
          <Icon name="refresh" className="h-4 w-4" />
          {copy.refresh}
        </button>
      </div>

      {loading && <p className="py-10 text-center text-sm text-ink">{t.common.loading}</p>}

      {!loading && error && (
        <div role="alert" className={`mt-4 ${ALERT}`}>
          {error}
          <div>
            <button type="button" className={`${SMALL_BTN} mt-3`} onClick={() => void load()}>
              <Icon name="refresh" className="h-4 w-4" />
              {t.common.retry}
            </button>
          </div>
        </div>
      )}

      {!loading && !error && items.length === 0 && (
        <div className={`${PANEL} mt-4 py-10 text-center`}>
          <span className="mx-auto grid h-14 w-14 place-items-center rounded-2xl bg-mist text-brand">
            <Icon name="news" className="h-7 w-7" />
          </span>
          <p className="mt-3 text-lg font-bold text-night">{copy.empty}</p>
          <p className="mt-1 text-sm text-ink">{copy.emptyHint}</p>
        </div>
      )}

      {!loading && !error && items.length > 0 && (
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          {items.map((item) => (
            <article key={item.id} className={`${PANEL} flex flex-col`}>
              <h2 className="text-[18px] leading-snug font-bold text-night">{item.title}</h2>
              <p className="mt-2 flex-1 text-[15px] leading-relaxed text-ink">{item.summary}</p>
              <p className="mt-3 text-xs font-medium text-ink">
                {item.sourceName && (
                  <>
                    <span className="font-bold text-brand-deep">{copy.source}:</span> {item.sourceName}
                  </>
                )}
                {item.sourceName && item.publishedAt && <span className="text-ink/50"> · </span>}
                {item.publishedAt && formatDate(item.publishedAt, lang)}
              </p>
              <a
                href={item.sourceUrl}
                target="_blank"
                rel="noreferrer noopener"
                className="mt-3 inline-flex h-10 w-fit items-center gap-1.5 rounded-full border border-line bg-white px-4 text-[13px] font-semibold text-night transition hover:border-brand/40 hover:text-brand-deep"
              >
                {copy.readMore}
                <Icon name="arrowRight" className="h-4 w-4" />
              </a>
            </article>
          ))}
        </div>
      )}

      <p className={NOTE}>{copy.note}</p>
    </PageShell>
  );
}
