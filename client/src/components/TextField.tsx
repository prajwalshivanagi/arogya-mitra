import { useId, type InputHTMLAttributes, type ReactNode } from "react";
import Icon, { type IconName } from "./icons";

type TextFieldProps = {
  label: string;
  error?: string;
  hint?: string;
  icon?: IconName;
  trailing?: ReactNode;
  className?: string;
} & InputHTMLAttributes<HTMLInputElement>;

export default function TextField({
  label,
  error,
  hint,
  icon,
  trailing,
  className = "",
  id,
  ...inputProps
}: TextFieldProps) {
  const autoId = useId();
  const inputId = id ?? autoId;
  const errorId = `${inputId}-error`;
  const hintId = `${inputId}-hint`;

  return (
    <div className={className}>
      <label htmlFor={inputId} className="mb-1.5 block text-sm font-semibold text-night">
        {label}
      </label>
      <div className="relative">
        {icon && (
          <span className="pointer-events-none absolute top-1/2 left-3.5 -translate-y-1/2 text-ink/70">
            <Icon name={icon} className="h-4.5 w-4.5" />
          </span>
        )}
        <input
          id={inputId}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? errorId : hint ? hintId : undefined}
          className={`h-12 w-full rounded-xl border bg-white px-4 text-[15px] text-night shadow-[inset_0_1px_2px_rgba(20,60,130,0.05)] transition outline-none placeholder:text-ink/45 focus:ring-4 ${
            icon ? "pl-11" : ""
          } ${trailing ? "pr-12" : ""} ${
            error
              ? "border-red-400 focus:border-red-400 focus:ring-red-100"
              : "border-line focus:border-brand focus:ring-brand/15"
          }`}
          {...inputProps}
        />
        {trailing && <span className="absolute top-1/2 right-2 -translate-y-1/2">{trailing}</span>}
      </div>
      {error ? (
        <p id={errorId} className="mt-1.5 text-[13px] font-medium text-red-600">
          {error}
        </p>
      ) : hint ? (
        <p id={hintId} className="mt-1.5 text-[13px] text-ink">
          {hint}
        </p>
      ) : null}
    </div>
  );
}
