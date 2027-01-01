import { useCallback, useEffect, useState, type FormEvent } from "react";
import PageShell, {
  ALERT,
  GHOST_BTN,
  INPUT,
  LABEL,
  NOTE,
  OK_ALERT,
  PANEL,
  PRIMARY_BTN,
  SMALL_BTN,
  TEXTAREA_CLASS,
} from "../components/PageShell";
import Icon from "../components/icons";
import { useAuth } from "../context/AuthContext";
import { useLanguage } from "../i18n/LanguageContext";
import { moduleCopy } from "../i18n/moduleCopy";
import { ApiError, apiRequest } from "../lib/api";
import { serviceErrorText } from "../lib/errorText";
import { formatDateTime } from "../lib/format";

type Worker = {
  id: string;
  name: string;
  phone: string | null;
  role: string;
  village: string;
  taluk: string;
  district: string;
};

type HelpRequest = {
  id: string;
  reason: string;
  status: string;
  createdAt: string;
  worker: { name: string; phone: string | null; village: string; taluk: string; district: string } | null;
};

function telHref(phone: string): string {
  return `tel:${phone.replace(/[^\d+]/g, "")}`;
}

// The Gadag resource pack uses placeholder numbers like "+91 00000 00001".
function isPlaceholderPhone(phone: string): boolean {
  return /^(91)?0{5}/.test(phone.replace(/\D/g, ""));
}

// Block 10: ASHA Karyakarte. Search the worker list and send a help request.
export default function AshaPage() {
  const { user } = useAuth();
  const { lang } = useLanguage();
  const t = moduleCopy[lang];
  const copy = t.asha;

  const [district, setDistrict] = useState(user?.district ?? "");
  const [taluk, setTaluk] = useState(user?.taluk ?? "");
  const [query, setQuery] = useState("");
  const [workers, setWorkers] = useState<Worker[]>([]);
  const [total, setTotal] = useState(0);
  const [matched, setMatched] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [requests, setRequests] = useState<HelpRequest[]>([]);
  // null = request panel is closed. "general" = no specific worker.
  const [target, setTarget] = useState<Worker | "general" | null>(null);
  const [reason, setReason] = useState("");
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);
  const [requestError, setRequestError] = useState<string | null>(null);

  const search = useCallback(
    async (districtValue: string, talukValue: string, queryValue: string) => {
      setLoading(true);
      setError(null);
      try {
        const params = new URLSearchParams();
        if (districtValue.trim()) params.set("district", districtValue.trim());
        if (talukValue.trim()) params.set("taluk", talukValue.trim());
        if (queryValue.trim()) params.set("q", queryValue.trim());
        const reply = await apiRequest<{ workers: Worker[]; total: number; matched: number }>(
          `/api/asha/workers?${params.toString()}`,
        );
        setWorkers(reply.workers);
        setTotal(reply.total);
        setMatched(reply.matched);
      } catch (err) {
        setError(serviceErrorText(err, copy.loadError, t.common));
      } finally {
        setLoading(false);
      }
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [lang],
  );

  const loadRequests = useCallback(async () => {
    try {
      const reply = await apiRequest<{ requests: HelpRequest[] }>("/api/asha/requests");
      setRequests(reply.requests);
    } catch {
      // The worker list already shows an error when the server is down.
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lang]);

  useEffect(() => {
    void search(user?.district ?? "", user?.taluk ?? "", "");
    void loadRequests();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lang]);

  const handleSearch = (event: FormEvent) => {
    event.preventDefault();
    void search(district, taluk, query);
  };

  const openRequest = (worker: Worker | "general") => {
    setTarget(worker);
    setReason("");
    setSent(false);
    setRequestError(null);
  };

  const sendRequest = async (event: FormEvent) => {
    event.preventDefault();
    if (!target || reason.trim().length < 3) return;
    setSending(true);
    setRequestError(null);
    setSent(false);
    try {
      const body: { reason: string; workerId?: string } = { reason: reason.trim() };
      if (target !== "general") body.workerId = target.id;
      const reply = await apiRequest<{ request: HelpRequest }>("/api/asha/requests", {
        method: "POST",
        body,
      });
      setRequests((list) => [reply.request, ...list]);
      setSent(true);
      setReason("");
      setTarget(null);
    } catch (err) {
      if (err instanceof ApiError && err.code === "ASHA_RATE_LIMIT") {
        setRequestError(err.message);
      } else {
        setRequestError(serviceErrorText(err, copy.requestError, t.common));
      }
    } finally {
      setSending(false);
    }
  };

  const statusLabel = (status: string) =>
    copy.status[status as keyof typeof copy.status] ?? status;

  return (
    <PageShell icon="users" tag={copy.tag} title={copy.title} sub={copy.sub}>
      <form onSubmit={handleSearch} className={PANEL}>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-[1fr_1fr_1fr_auto] lg:items-end">
          <label className="block" htmlFor="asha-district">
            <span className={LABEL}>{copy.districtLabel}</span>
            <input
              id="asha-district"
              className={INPUT}
              value={district}
              onChange={(e) => setDistrict(e.target.value)}
              placeholder={copy.districtPlaceholder}
              maxLength={60}
            />
          </label>
          <label className="block" htmlFor="asha-taluk">
            <span className={LABEL}>{copy.talukLabel}</span>
            <input
              id="asha-taluk"
              className={INPUT}
              value={taluk}
              onChange={(e) => setTaluk(e.target.value)}
              placeholder={copy.talukPlaceholder}
              maxLength={60}
            />
          </label>
          <label className="block" htmlFor="asha-query">
            <span className={LABEL}>{copy.queryLabel}</span>
            <input
              id="asha-query"
              className={INPUT}
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={copy.queryPlaceholder}
              maxLength={60}
            />
          </label>
          <button type="submit" className={PRIMARY_BTN} disabled={loading}>
            <Icon name="search" className="h-4 w-4" />
            {copy.search}
          </button>
        </div>
        <div className="mt-4 flex flex-wrap items-center justify-between gap-2">
          {!loading && !error && (
            <p className="text-sm font-medium text-ink">{copy.found.replace("{count}", String(matched))}</p>
          )}
          <button type="button" className={SMALL_BTN} onClick={() => openRequest("general")}>
            <Icon name="users" className="h-4 w-4" />
            {copy.askHelp}
          </button>
        </div>
      </form>

      {error && (
        <div role="alert" className={`mt-4 ${ALERT}`}>
          {error}
          <div>
            <button type="button" className={`${SMALL_BTN} mt-3`} onClick={() => void search(district, taluk, query)}>
              <Icon name="refresh" className="h-4 w-4" />
              {t.common.retry}
            </button>
          </div>
        </div>
      )}

      {sent && (
        <div role="status" className={`mt-4 ${OK_ALERT}`}>
          {copy.sent}
        </div>
      )}

      {target !== null && (
        <form onSubmit={sendRequest} className={`${PANEL} mt-4`}>
          <h2 className="text-lg font-extrabold tracking-tight text-night">{copy.requestTitle}</h2>
          <p className="mt-0.5 text-sm font-medium text-brand-deep">
            {target === "general"
              ? copy.requestGeneral
              : copy.requestFor.replace("{name}", `${target.name} (${target.village})`)}
          </p>
          <label className="mt-3 block" htmlFor="asha-reason">
            <span className={LABEL}>{copy.reasonLabel}</span>
            <textarea
              id="asha-reason"
              className={TEXTAREA_CLASS}
              rows={3}
              value={reason}
              onChange={(e) => setReason(e.target.value)}
              placeholder={copy.reasonPlaceholder}
              maxLength={300}
              required
            />
          </label>
          {requestError && (
            <div role="alert" className={`mt-3 ${ALERT}`}>
              {requestError}
            </div>
          )}
          <div className="mt-3 flex flex-wrap gap-2.5">
            <button type="submit" className={PRIMARY_BTN} disabled={sending || reason.trim().length < 3}>
              <Icon name="send" className="h-4 w-4" />
              {sending ? copy.sending : copy.send}
            </button>
            <button type="button" className={GHOST_BTN} onClick={() => setTarget(null)}>
              {t.common.cancel}
            </button>
          </div>
        </form>
      )}

      <section className="mt-5">
        {loading && <p className="py-8 text-center text-sm text-ink">{t.common.loading}</p>}

        {!loading && !error && workers.length === 0 && (
          <div className={`${PANEL} py-9 text-center`}>
            <span className="mx-auto grid h-14 w-14 place-items-center rounded-2xl bg-mist text-brand">
              <Icon name="users" className="h-7 w-7" />
            </span>
            <p className="mt-3 text-lg font-bold text-night">
              {total === 0 ? copy.noWorkers : copy.empty}
            </p>
            {total > 0 && <p className="mt-1 text-sm text-ink">{copy.emptyHint}</p>}
          </div>
        )}

        {!loading && workers.length > 0 && (
          <div className="grid gap-4 sm:grid-cols-2">
            {workers.map((worker) => (
              <article key={worker.id} className={PANEL}>
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <h2 className="text-lg leading-snug font-bold text-night">{worker.name}</h2>
                    <p className="mt-0.5 text-sm text-ink">
                      {worker.village}, {worker.taluk}
                    </p>
                    <p className="text-sm text-ink">{worker.district}</p>
                  </div>
                  <span className="rounded-full bg-mist px-2.5 py-0.5 text-[11px] font-bold tracking-wide text-brand-deep uppercase">
                    {worker.role}
                  </span>
                </div>
                <div className="mt-3.5 flex flex-wrap gap-2">
                  {worker.phone && !isPlaceholderPhone(worker.phone) && (
                    <a href={telHref(worker.phone)} className={PRIMARY_BTN}>
                      <Icon name="phone" className="h-4 w-4" />
                      {copy.call}
                    </a>
                  )}
                  {worker.phone && isPlaceholderPhone(worker.phone) && (
                    <span className="inline-flex items-center rounded-full bg-mist px-3 py-1.5 text-xs font-semibold text-ink">
                      {copy.sampleNumber}
                    </span>
                  )}
                  <button type="button" className={GHOST_BTN} onClick={() => openRequest(worker)}>
                    <Icon name="send" className="h-4 w-4" />
                    {copy.askHelp}
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>

      <section className="mt-8">
        <h2 className="text-lg font-extrabold tracking-tight text-night">{copy.myRequests}</h2>
        {requests.length === 0 ? (
          <p className={`${PANEL} mt-3 text-sm text-ink`}>{copy.requestsEmpty}</p>
        ) : (
          <ul className="mt-3 space-y-3">
            {requests.map((item) => (
              <li key={item.id} className={PANEL}>
                <div className="flex items-start justify-between gap-3">
                  <p className="min-w-0 text-[15px] leading-relaxed text-night break-words">
                    {item.reason}
                  </p>
                  <span className="shrink-0 rounded-full bg-mist px-2.5 py-0.5 text-[11px] font-bold tracking-wide text-brand-deep uppercase">
                    {statusLabel(item.status)}
                  </span>
                </div>
                <p className="mt-1.5 text-xs text-ink">
                  {item.worker ? `${item.worker.name} · ${item.worker.village} · ` : ""}
                  {formatDateTime(item.createdAt, lang)}
                </p>
              </li>
            ))}
          </ul>
        )}
      </section>

      <p className={NOTE}>{copy.note}</p>
    </PageShell>
  );
}
