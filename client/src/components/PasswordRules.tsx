import Icon from "./icons";
import type { AuthCopy } from "../i18n/authCopy";
import { checkPassword, PASSWORD_RULES } from "../lib/authClient";

// Live checklist of the password rules. Each rule turns green when it is met.
export default function PasswordRules({ password, copy }: { password: string; copy: AuthCopy }) {
  const rules = checkPassword(password);

  return (
    <ul className="mt-2.5 grid gap-1.5 sm:grid-cols-2">
      {PASSWORD_RULES.map((rule) => (
        <li
          key={rule}
          className={`flex items-center gap-2 text-xs font-medium ${
            rules[rule] ? "text-emerald-600" : "text-ink"
          }`}
        >
          <span
            className={`grid h-4 w-4 shrink-0 place-items-center rounded-full border transition-colors ${
              rules[rule]
                ? "border-emerald-500 bg-emerald-500 text-white"
                : "border-line bg-mist text-transparent"
            }`}
          >
            <Icon name="check" className="h-2.5 w-2.5" strokeWidth={3} />
          </span>
          {copy.passwordRules[rule]}
        </li>
      ))}
    </ul>
  );
}
