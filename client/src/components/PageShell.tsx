import type { ReactNode } from "react";
import AppHeader from "./AppHeader";
import Icon, { type IconName } from "./icons";

// Shared look for the health service pages: header with icon, tag, title and
// the page content below.
export default function PageShell({
  icon,
  tag,
  title,
  sub,
  children,
}: {
  icon: IconName;
  tag: string;
  title: string;
  sub: string;
  children: ReactNode;
}) {
  return (
    <div className="page-bg min-h-screen font-sans text-night">
      <AppHeader />
      <main className="mx-auto w-full max-w-4xl px-5 py-7 sm:py-10">
        <div className="flex items-start gap-3.5">
          <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-mist text-brand">
            <Icon name={icon} className="h-6 w-6" />
          </span>
          <div className="min-w-0">
            <p className="text-xs font-bold tracking-[0.12em] text-brand uppercase">{tag}</p>
            <h1 className="mt-1 text-2xl font-extrabold tracking-tight text-night sm:text-3xl">
              {title}
            </h1>
            <p className="mt-1.5 max-w-2xl text-sm leading-relaxed text-ink sm:text-[15px]">
              {sub}
            </p>
          </div>
        </div>
        <div className="mt-6">{children}</div>
      </main>
    </div>
  );
}

// Shared style strings for the service pages.
export const PANEL =
  "rounded-3xl border border-white bg-white/85 p-5 shadow-[0_18px_40px_-32px_rgba(30,90,180,0.55)] backdrop-blur-sm sm:p-6";
export const INPUT =
  "h-12 w-full rounded-2xl border border-line bg-white px-4 text-[15px] text-night outline-none transition placeholder:text-ink/50 focus:border-brand focus:ring-2 focus:ring-brand/20";
export const TEXTAREA_CLASS =
  "w-full rounded-2xl border border-line bg-white px-4 py-3 text-[15px] text-night outline-none transition placeholder:text-ink/50 focus:border-brand focus:ring-2 focus:ring-brand/20";
export const LABEL = "mb-1.5 block text-sm font-semibold text-night";
export const PRIMARY_BTN =
  "inline-flex h-11 cursor-pointer items-center justify-center gap-2 rounded-full bg-brand px-5 text-sm font-bold text-white shadow-pill transition hover:bg-brand-deep disabled:cursor-not-allowed disabled:opacity-70";
export const GHOST_BTN =
  "inline-flex h-11 cursor-pointer items-center justify-center gap-2 rounded-full border border-line bg-white px-5 text-sm font-semibold text-night transition hover:border-brand/40 hover:text-brand-deep disabled:cursor-not-allowed disabled:opacity-70";
export const SMALL_BTN =
  "inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-full border border-line bg-white px-3.5 text-[13px] font-semibold text-night transition hover:border-brand/40 hover:text-brand-deep disabled:cursor-not-allowed disabled:opacity-60";
export const ALERT =
  "rounded-2xl border border-red-200 bg-red-50/90 px-4 py-3 text-sm font-medium text-red-700";
export const OK_ALERT =
  "rounded-2xl border border-emerald-200 bg-emerald-50/90 px-4 py-3 text-sm font-medium text-emerald-700";
export const NOTE =
  "mt-6 rounded-2xl border border-line bg-white/70 px-5 py-4 text-sm leading-relaxed text-ink";
