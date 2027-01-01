import Icon from "./icons";

export type OrbState = "idle" | "listening" | "thinking" | "speaking";

// Glowing blue sphere used for the voice assistant. Pure CSS, no images.
export default function Orb({
  state = "idle",
  size = 200,
  className = "",
}: {
  state?: OrbState;
  size?: number;
  className?: string;
}) {
  return (
    <div
      className={`orb orb-${state} ${className}`}
      style={{ width: size, height: size }}
      aria-hidden="true"
    >
      <span className="orb-ring orb-ring-1" />
      <span className="orb-ring orb-ring-2" />
      <span className="orb-ring orb-ring-3" />
      <span className="orb-core">
        <span className="orb-grid" />
        <span className="orb-shine" />
      </span>
      <span className="orb-center">
        <Icon name="mic" className="h-1/2 w-1/2" strokeWidth={2.1} />
      </span>
    </div>
  );
}
