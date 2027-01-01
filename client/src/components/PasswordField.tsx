import { useId, useState } from "react";
import Icon from "./icons";
import TextField from "./TextField";

type PasswordFieldProps = {
  label: string;
  value: string;
  onChange: (value: string) => void;
  error?: string;
  placeholder?: string;
  autoComplete: string;
  showLabel: string;
  hideLabel: string;
};

export default function PasswordField({
  label,
  value,
  onChange,
  error,
  placeholder,
  autoComplete,
  showLabel,
  hideLabel,
}: PasswordFieldProps) {
  const [visible, setVisible] = useState(false);
  const id = useId();

  return (
    <TextField
      id={id}
      label={label}
      type={visible ? "text" : "password"}
      value={value}
      onChange={(event) => onChange(event.target.value)}
      error={error}
      placeholder={placeholder}
      autoComplete={autoComplete}
      maxLength={72}
      trailing={
        <button
          type="button"
          onClick={() => setVisible((v) => !v)}
          aria-label={visible ? hideLabel : showLabel}
          aria-pressed={visible}
          title={visible ? hideLabel : showLabel}
          className="grid h-9 w-9 cursor-pointer place-items-center rounded-lg text-ink transition hover:bg-mist hover:text-brand"
        >
          <Icon name={visible ? "eyeOff" : "eye"} className="h-4.5 w-4.5" />
        </button>
      }
    />
  );
}
