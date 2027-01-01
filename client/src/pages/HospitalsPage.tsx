import { useCallback, useEffect, useRef, useState, type FormEvent } from "react";
import AppHeader from "../components/AppHeader";
import Icon from "../components/icons";
import { useAuth } from "../context/AuthContext";
import { appCopy } from "../i18n/appCopy";
import { useLanguage } from "../i18n/LanguageContext";
import { ApiError, apiRequest } from "../lib/api";

type HealthPlaceType = "hospital" | "clinic" | "health_post";

type Hospital = {
  id: string;
  name: string;
  type: HealthPlaceType;
  government: boolean;
  address: string | null;
  phone: string | null;
  openingHours: string | null;
  latitude: number;
  longitude: number;
  distanceKm: number;
  mapUrl: string;
  directionsUrl: string;
};

type NearbyReply = {
  place: { label: string; latitude: number; longitude: number; fromGps: boolean };
  radiusKm: number;
  count: number;
  results: Hospital[];
};

type Filter = "all" | HealthPlaceType | "government";
type SearchParams = { q?: string; lat?: number; lng?: number; radiusKm: number };

const RADIUS_OPTIONS = [5, 8, 10, 15, 20, 30];
const FILTERS: Filter[] = ["all", "hospital", "clinic", "health_post", "government"];

const CARD_SHADOW = "shadow-[0_18px_40px_-32px_rgba(30,90,180,0.55)]";

function telHref(phone: string): string {
  return `tel:${phone.replace(/[^\d+]/g, "")}`;
}

// Nearby hospitals and clinics from OpenStreetMap. The browser asks our server,
// and the server asks Overpass and Nominatim.
export default function HospitalsPage() {
  const { user } = useAuth();
  const { lang } = useLanguage();
  const all = appCopy[lang];
  const copy = all.hospitals;

  // First search: the user's own village and taluk (from the sign-up form).
  const initialQuery = user ? `${user.village}, ${user.taluk}` : "";
  const initialSearch = user
    ? `${user.village}, ${user.taluk}, ${user.district}, Karnataka`
    : "";

  const [query, setQuery] = useState(initialQuery);
  const [radius, setRadius] = useState(8);
  const [filter, setFilter] = useState<Filter>("all");
  const [data, setData] = useState<NearbyReply | null>(null);
  const [loading, setLoading] = useState(false);
  const [locating, setLocating] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const requestSeq = useRef(0);
  const lastRequest = useRef<SearchParams | null>(null);
  const startedRef = useRef(false);

  const runSearch = useCallback(
    async (params: SearchParams) => {
      lastRequest.current = params;
      const seq = ++requestSeq.current;
      setLoading(true);
      setError(null);
      try {
        const search = new URLSearchParams();
        if (params.q) search.set("q", params.q);
        if (params.lat !== undefined && params.lng !== undefined) {
          search.set("lat", String(params.lat));
          search.set("lng", String(params.lng));
        }
        search.set("radius", String(params.radiusKm));

        const reply = await apiRequest<NearbyReply>(`/api/hospitals/nearby?${search.toString()}`);
        if (seq !== requestSeq.current) return;
        setData(reply);
        setFilter("all");
      } catch (err) {
        if (seq !== requestSeq.current) return;
        setData(null);
        const current = appCopy[lang].hospitals;
        if (err instanceof ApiError) {
          switch (err.code) {
            case "PLACE_NOT_FOUND":
              setError(current.errors.placeNotFound);
              break;
            case "LOCATION_REQUIRED":
              setError(current.errors.placeRequired);
              break;
            case "NOT_LOGGED_IN":
              setError(appCopy[lang].errors.session);
              break;
            case "NETWORK":
              setError(appCopy[lang].errors.network);
              break;
            default:
              setError(current.errors.mapsUnavailable);
          }
        } else {
          setError(current.errors.mapsUnavailable);
        }
      } finally {
        if (seq === requestSeq.current) {
          setLoading(false);
          setLocating(false);
        }
      }
    },
    [lang],
  );

  // Search once when the page opens.
  useEffect(() => {
    if (startedRef.current) return;
    startedRef.current = true;
    if (initialSearch) {
      void runSearch({ q: initialSearch, radiusKm: 8 });
    }
  }, [initialSearch, runSearch]);

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    const place = query.trim();
    if (place.length < 2) {
      setError(copy.errors.placeRequired);
      return;
    }
    void runSearch({ q: place, radiusKm: radius });
  };

  const handleRadius = (next: number) => {
    setRadius(next);
    const place = query.trim();
    if (data?.place.fromGps) {
      void runSearch({
        lat: data.place.latitude,
        lng: data.place.longitude,
        radiusKm: next,
      });
    } else if (place.length >= 2) {
      void runSearch({ q: place, radiusKm: next });
    }
  };

  const useMyLocation = () => {
    if (!("geolocation" in navigator)) {
      setError(copy.errors.gpsUnsupported);
      return;
    }
    setError(null);
    setLocating(true);
    navigator.geolocation.getCurrentPosition(
      (position) => {
        void runSearch({
          lat: position.coords.latitude,
          lng: position.coords.longitude,
          radiusKm: radius,
        });
      },
      (geoError) => {
        setLocating(false);
        setError(
          geoError.code === geoError.PERMISSION_DENIED
            ? copy.errors.gpsDenied
            : copy.errors.gpsError,
        );
      },
      { enableHighAccuracy: false, timeout: 12000, maximumAge: 5 * 60 * 1000 },
    );
  };

  const retry = () => {
    if (lastRequest.current) {
      void runSearch(lastRequest.current);
    } else if (initialSearch) {
      void runSearch({ q: initialSearch, radiusKm: radius });
    }
  };

  const visible = (data?.results ?? []).filter((item) => {
    if (filter === "all") return true;
    if (filter === "government") return item.government;
    return item.type === filter;
  });

  const displayPlace = data ? data.place.label || copy.yourLocation : "";
  const busy = loading || locating;

  return (
    <div className="page-bg min-h-screen font-sans text-night">
      <AppHeader active="hospitals" />

      <main className="mx-auto w-full max-w-5xl px-5 py-7 sm:py-10">
        <div className="max-w-2xl">
          <span className="inline-flex items-center gap-2 rounded-full border border-brand/15 bg-white/80 px-3.5 py-1.5 text-xs font-bold tracking-wide text-brand-deep">
            <Icon name="hospital" className="h-3.5 w-3.5" />
            {copy.tag}
          </span>
          <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-night sm:text-4xl">
            {copy.title}
          </h1>
          <p className="mt-3 text-[15px] leading-relaxed text-ink">{copy.sub}</p>
        </div>

        {/* ===== Search box ===== */}
        <section className="mt-6 rounded-3xl border border-white bg-white/85 p-5 shadow-[0_24px_50px_-34px_rgba(30,90,180,0.5)] backdrop-blur-sm sm:p-6">
          <form onSubmit={handleSubmit} className="flex flex-col gap-2.5 sm:flex-row">
            <div className="relative min-w-0 flex-1">
              <label htmlFor="place-query" className="sr-only">
                {copy.placeLabel}
              </label>
              <span className="pointer-events-none absolute top-1/2 left-4 -translate-y-1/2 text-ink/70">
                <Icon name="search" className="h-4.5 w-4.5" />
              </span>
              <input
                id="place-query"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder={copy.placePlaceholder}
                autoComplete="off"
                className="h-12 w-full rounded-full border border-line bg-white pr-4 pl-11 text-[15px] text-night outline-none placeholder:text-ink/45 focus:border-brand focus:ring-4 focus:ring-brand/15"
              />
            </div>
            <button
              type="submit"
              disabled={busy}
              className="inline-flex h-12 shrink-0 cursor-pointer items-center justify-center gap-2 rounded-full bg-brand px-6 text-sm font-bold text-white shadow-pill transition hover:bg-brand-deep disabled:opacity-60"
            >
              <Icon name="search" className="h-4 w-4" />
              {copy.search}
            </button>
          </form>

          <div className="mt-3 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <button
              type="button"
              onClick={useMyLocation}
              disabled={busy}
              className="inline-flex h-11 cursor-pointer items-center justify-center gap-2 rounded-full border border-line bg-white px-5 text-sm font-semibold text-night shadow-pill transition hover:border-brand/40 hover:text-brand-deep disabled:cursor-not-allowed disabled:opacity-60"
            >
              <Icon name="navigation" className="h-4 w-4 text-brand" />
              {locating ? copy.locating : copy.useMyLocation}
            </button>

            <div className="flex items-center gap-2">
              <label htmlFor="radius" className="text-sm font-semibold text-ink">
                {copy.radiusLabel}
              </label>
              <select
                id="radius"
                value={radius}
                onChange={(event) => handleRadius(Number(event.target.value))}
                className="h-11 cursor-pointer rounded-full border border-line bg-white px-4 text-sm font-semibold text-night outline-none focus:border-brand focus:ring-4 focus:ring-brand/15"
              >
                {RADIUS_OPTIONS.map((km) => (
                  <option key={km} value={km}>
                    {copy.radiusOption.replace("{n}", String(km))}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </section>

        {/* ===== Result count + filters ===== */}
        {data && !error && !loading && (
          <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-sm font-semibold text-night">
              {copy.count
                .replace("{count}", String(visible.length))
                .replace("{place}", displayPlace)}
            </p>
            <div className="flex gap-2 overflow-x-auto pb-1" role="group" aria-label={copy.tag}>
              {FILTERS.map((key) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => setFilter(key)}
                  aria-pressed={filter === key}
                  className={`shrink-0 cursor-pointer rounded-full px-4 py-1.5 text-[13px] font-semibold transition ${
                    filter === key
                      ? "bg-night text-white"
                      : "border border-line bg-white text-ink hover:text-night"
                  }`}
                >
                  {copy.filters[key]}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* ===== Loading ===== */}
        {loading && (
          <div className="mt-5 grid gap-4 sm:grid-cols-2" aria-live="polite">
            <p className="sr-only">{copy.loading}</p>
            {[0, 1, 2, 3].map((item) => (
              <div
                key={item}
                className="h-44 animate-pulse rounded-3xl border border-white bg-white/60"
              />
            ))}
          </div>
        )}

        {/* ===== Error ===== */}
        {!loading && error && (
          <div
            role="alert"
            className="mt-5 rounded-3xl border border-red-200 bg-red-50/90 px-5 py-4 text-sm font-medium text-red-700"
          >
            {error}
            <div>
              <button
                type="button"
                onClick={retry}
                className="mt-3 inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-red-200 bg-white px-4 py-2 text-sm font-semibold text-red-700 transition hover:border-red-300"
              >
                <Icon name="refresh" className="h-4 w-4" />
                {copy.retry}
              </button>
            </div>
          </div>
        )}

        {/* ===== Empty ===== */}
        {!loading && !error && data && visible.length === 0 && (
          <div className="mt-5 rounded-3xl border border-white bg-white/85 px-6 py-10 text-center">
            <span className="mx-auto grid h-14 w-14 place-items-center rounded-2xl bg-mist text-brand">
              <Icon name="hospital" className="h-7 w-7" />
            </span>
            <p className="mt-4 text-lg font-bold text-night">{copy.empty}</p>
            <p className="mt-1 text-sm text-ink">{copy.emptyHint}</p>
          </div>
        )}

        {/* ===== Results ===== */}
        {!loading && !error && data && visible.length > 0 && (
          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            {visible.map((item) => (
              <article
                key={item.id}
                className={`flex flex-col rounded-3xl border border-white bg-white/90 p-5 backdrop-blur-sm ${CARD_SHADOW}`}
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <h2 className="text-lg leading-snug font-bold text-night">{item.name}</h2>
                    <div className="mt-2 flex flex-wrap items-center gap-1.5">
                      <span className="rounded-full bg-mist px-2.5 py-0.5 text-[11px] font-bold tracking-wide text-brand-deep uppercase">
                        {copy[item.type]}
                      </span>
                      <span
                        className={`rounded-full px-2.5 py-0.5 text-[11px] font-bold tracking-wide uppercase ${
                          item.government
                            ? "bg-emerald-50 text-emerald-700"
                            : "bg-slate-100 text-slate-600"
                        }`}
                      >
                        {item.government ? copy.government : copy.private}
                      </span>
                    </div>
                  </div>
                  <span className="shrink-0 rounded-full bg-brand/10 px-3 py-1 text-xs font-bold text-brand-deep">
                    {copy.kmAway.replace("{n}", String(item.distanceKm))}
                  </span>
                </div>

                <div className="mt-3 space-y-1.5 text-sm text-ink">
                  {item.address && (
                    <p className="flex items-start gap-2">
                      <Icon name="mapPin" className="mt-0.5 h-4 w-4 shrink-0 text-brand" />
                      <span>{item.address}</span>
                    </p>
                  )}
                  {item.phone && (
                    <p className="flex items-start gap-2">
                      <Icon name="phone" className="mt-0.5 h-4 w-4 shrink-0 text-brand" />
                      <a
                        href={telHref(item.phone)}
                        className="font-semibold text-night hover:text-brand-deep"
                      >
                        {item.phone}
                      </a>
                    </p>
                  )}
                  {item.openingHours && (
                    <p className="flex items-start gap-2">
                      <Icon name="clock" className="mt-0.5 h-4 w-4 shrink-0 text-brand" />
                      <span>{item.openingHours}</span>
                    </p>
                  )}
                </div>

                <div className="mt-4 flex flex-wrap gap-2 pt-1">
                  <a
                    href={item.directionsUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex h-10 items-center gap-1.5 rounded-full bg-brand px-4 text-[13px] font-bold text-white shadow-pill transition hover:bg-brand-deep"
                  >
                    <Icon name="navigation" className="h-4 w-4" />
                    {copy.directions}
                  </a>
                  <a
                    href={item.mapUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex h-10 items-center gap-1.5 rounded-full border border-line bg-white px-4 text-[13px] font-semibold text-night transition hover:border-brand/40 hover:text-brand-deep"
                  >
                    <Icon name="mapPin" className="h-4 w-4" />
                    {copy.map}
                  </a>
                  {item.phone && (
                    <a
                      href={telHref(item.phone)}
                      className="inline-flex h-10 items-center gap-1.5 rounded-full border border-line bg-white px-4 text-[13px] font-semibold text-night transition hover:border-brand/40 hover:text-brand-deep"
                    >
                      <Icon name="phone" className="h-4 w-4" />
                      {copy.call}
                    </a>
                  )}
                </div>
              </article>
            ))}
          </div>
        )}

        <p className="mt-6 rounded-2xl border border-line bg-white/70 px-5 py-4 text-sm leading-relaxed text-ink">
          {copy.note}
        </p>
      </main>
    </div>
  );
}
