import logoPng from "../assets/logo.png";

// App logo: heart and stethoscope, transparent PNG.
export default function Logo({ className = "" }: { className?: string }) {
  return (
    <img
      src={logoPng}
      alt=""
      aria-hidden="true"
      draggable={false}
      className={`shrink-0 object-contain ${className}`}
    />
  );
}
