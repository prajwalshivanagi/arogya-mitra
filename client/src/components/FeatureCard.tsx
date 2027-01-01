import Icon from "./icons";
import type { FeatureCopy } from "../i18n/welcomeCopy";

type FeatureCardProps = {
  feature: FeatureCopy;
  active: boolean;
  /** Hidden cards stay in place but cannot be clicked or focused. */
  visible: boolean;
  onEnter: () => void;
  onLeave: () => void;
};

export default function FeatureCard({
  feature,
  active,
  visible,
  onEnter,
  onLeave,
}: FeatureCardProps) {
  const activeNow = visible && active;

  return (
    <button
      type="button"
      tabIndex={visible ? 0 : -1}
      aria-hidden={!visible}
      onMouseEnter={onEnter}
      onMouseLeave={onLeave}
      onFocus={(event) => {
        // Only keyboard focus (not a mouse click) should switch the robot to this feature.
        if (event.currentTarget.matches(":focus-visible")) onEnter();
      }}
      onBlur={(event) => {
        if (event.currentTarget.matches(":focus-visible")) onLeave();
      }}
      onClick={onEnter}
      className={`flex w-full max-w-[280px] items-center gap-3.5 rounded-2xl border px-4 py-3.5 text-left backdrop-blur-sm transition-all duration-300 lg:max-w-[270px] ${
        visible ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-3 opacity-0"
      } ${
        activeNow
          ? "-translate-y-1 border-brand/50 bg-white shadow-[0_20px_36px_-18px_rgba(36,120,230,0.6)] ring-2 ring-brand/25"
          : "border-white/90 bg-white/80 shadow-[0_16px_32px_-22px_rgba(30,90,180,0.55)] hover:-translate-y-1 hover:bg-white"
      }`}
    >
      <span
        className={`grid h-11 w-11 shrink-0 place-items-center rounded-xl transition-all duration-300 ${
          activeNow
            ? "scale-105 bg-brand text-white shadow-[0_10px_18px_-10px_rgba(36,120,230,0.95)]"
            : "bg-mist text-brand"
        }`}
      >
        <Icon name={feature.icon} className="h-5 w-5" />
      </span>
      <span className="min-w-0">
        <span className="block text-[15px] leading-snug font-bold text-night">{feature.title}</span>
        <span className="mt-0.5 block text-[13px] leading-snug text-ink">{feature.sub}</span>
      </span>
    </button>
  );
}
