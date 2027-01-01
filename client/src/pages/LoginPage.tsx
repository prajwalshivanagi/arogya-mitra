import { useState, type FormEvent } from "react";
import { Link, Navigate } from "react-router-dom";
import AuthLayout, { cardClass, primaryButtonClass } from "../components/AuthLayout";
import PasswordField from "../components/PasswordField";
import TextField from "../components/TextField";
import { useAuth } from "../context/AuthContext";
import { authCopy } from "../i18n/authCopy";
import { useLanguage } from "../i18n/LanguageContext";
import {
  describeAuthError,
  validateLogin,
  type FieldErrors,
  type FieldKey,
} from "../lib/authClient";

const EMPTY_FORM = { email: "", password: "" };

export default function LoginPage() {
  const { lang } = useLanguage();
  const t = authCopy[lang];
  const { user, login } = useAuth();

  const [form, setForm] = useState(EMPTY_FORM);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [formError, setFormError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  // Already logged in: go to the dashboard.
  if (user) {
    return <Navigate to="/dashboard" replace />;
  }

  const setField = (key: "email" | "password", value: string) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    setErrors((prev) => (prev[key] ? { ...prev, [key]: undefined } : prev));
    if (formError) setFormError(null);
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setFormError(null);

    const clientErrors = validateLogin(form, t);
    setErrors(clientErrors);
    if (Object.keys(clientErrors).length > 0) return;

    setSubmitting(true);
    try {
      await login({ email: form.email, password: form.password });
    } catch (error) {
      const info = describeAuthError(error, t);
      if (info.field && info.message) {
        setErrors((prev) => ({ ...prev, [info.field as FieldKey]: info.message }));
      }
      if (info.fields) {
        setErrors((prev) => ({ ...prev, ...info.fields }));
      }
      if (info.formError) {
        setFormError(info.formError);
      }
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <AuthLayout>
      <section className={`mx-auto max-w-md ${cardClass}`}>
        <div className="mb-6">
          <h1 className="text-2xl font-extrabold tracking-tight text-night sm:text-3xl">
            {t.login.title}
          </h1>
          <p className="mt-2 text-sm leading-relaxed text-ink">{t.login.sub}</p>
        </div>

        <form onSubmit={handleSubmit} noValidate className="space-y-5">
          {formError && (
            <div
              role="alert"
              className="rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-700"
            >
              {formError}
            </div>
          )}

          <TextField
            label={t.labels.email}
            type="email"
            placeholder={t.labels.emailPlaceholder}
            value={form.email}
            onChange={(event) => setField("email", event.target.value)}
            error={errors.email}
            autoComplete="email"
            inputMode="email"
          />

          <div>
            <PasswordField
              label={t.labels.password}
              placeholder={t.labels.passwordPlaceholder}
              value={form.password}
              onChange={(value) => setField("password", value)}
              error={errors.password}
              autoComplete="current-password"
              showLabel={t.common.showPassword}
              hideLabel={t.common.hidePassword}
            />
            <div className="mt-2 text-right">
              <Link
                to="/forgot-password"
                className="text-[13px] font-semibold text-brand transition-colors hover:text-brand-deep"
              >
                {t.login.forgot}
              </Link>
            </div>
          </div>

          <button type="submit" disabled={submitting} className={primaryButtonClass}>
            {submitting ? t.login.submitting : t.login.submit}
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-ink">
          {t.login.noAccount}{" "}
          <Link to="/signup" className="font-bold text-brand transition-colors hover:text-brand-deep">
            {t.login.signupLink}
          </Link>
        </p>
      </section>
    </AuthLayout>
  );
}
