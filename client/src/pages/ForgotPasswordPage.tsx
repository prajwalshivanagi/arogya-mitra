import { useState, type FormEvent } from "react";
import { Link } from "react-router-dom";
import AuthLayout, {
  cardClass,
  primaryButtonClass,
  sectionHeadingClass,
} from "../components/AuthLayout";
import Icon from "../components/icons";
import PasswordField from "../components/PasswordField";
import PasswordRules from "../components/PasswordRules";
import TextField from "../components/TextField";
import { useAuth } from "../context/AuthContext";
import { authCopy } from "../i18n/authCopy";
import { useLanguage } from "../i18n/LanguageContext";
import {
  describeAuthError,
  normalizeMobile,
  validateForgotPassword,
  type FieldErrors,
  type FieldKey,
} from "../lib/authClient";

const EMPTY_FORM = { email: "", mobile: "", password: "", confirmPassword: "" };

export default function ForgotPasswordPage() {
  const { lang } = useLanguage();
  const t = authCopy[lang];
  const { forgotPassword } = useAuth();

  const [form, setForm] = useState(EMPTY_FORM);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [formError, setFormError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [done, setDone] = useState(false);

  const setField = (key: keyof typeof EMPTY_FORM, value: string) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    setErrors((prev) => (prev[key as FieldKey] ? { ...prev, [key]: undefined } : prev));
    if (formError) setFormError(null);
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setFormError(null);

    const clientErrors = validateForgotPassword(form, t);
    setErrors(clientErrors);
    if (Object.keys(clientErrors).length > 0) return;

    setSubmitting(true);
    try {
      await forgotPassword({
        email: form.email,
        mobile: normalizeMobile(form.mobile),
        password: form.password,
        confirmPassword: form.confirmPassword,
      });
      setDone(true);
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

  if (done) {
    return (
      <AuthLayout>
        <section className={`mx-auto max-w-md text-center ${cardClass}`}>
          <span className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-emerald-100 text-emerald-600">
            <Icon name="check" className="h-7 w-7" strokeWidth={2.6} />
          </span>
          <h1 className="mt-4 text-2xl font-extrabold tracking-tight text-night sm:text-3xl">
            {t.forgot.successTitle}
          </h1>
          <p className="mx-auto mt-2 max-w-sm text-sm leading-relaxed text-ink">
            {t.forgot.successText}
          </p>
          <div className="mx-auto mt-6 max-w-xs">
            <Link to="/login" className={primaryButtonClass}>
              {t.forgot.goLogin}
            </Link>
          </div>
        </section>
      </AuthLayout>
    );
  }

  return (
    <AuthLayout>
      <section className={`mx-auto max-w-xl ${cardClass}`}>
        <div className="mb-5">
          <h1 className="text-2xl font-extrabold tracking-tight text-night sm:text-3xl">
            {t.forgot.title}
          </h1>
          <p className="mt-2 text-sm leading-relaxed text-ink">{t.forgot.sub}</p>
        </div>

        <p className="mb-6 rounded-2xl border border-line bg-mist/70 px-4 py-3 text-[13px] leading-relaxed text-ink">
          {t.forgot.note}
        </p>

        <form onSubmit={handleSubmit} noValidate className="space-y-5">
          {formError && (
            <div
              role="alert"
              className="rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-700"
            >
              {formError}
            </div>
          )}

          <div className="grid gap-4 sm:grid-cols-2">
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
            <TextField
              label={t.labels.mobile}
              type="tel"
              placeholder={t.labels.mobilePlaceholder}
              value={form.mobile}
              onChange={(event) => setField("mobile", event.target.value)}
              error={errors.mobile}
              autoComplete="tel"
              inputMode="tel"
              maxLength={16}
            />
          </div>

          <fieldset>
            <legend className={sectionHeadingClass}>{t.signup.sectionPassword}</legend>
            <div className="mt-3 grid gap-4 sm:grid-cols-2">
              <PasswordField
                label={t.labels.password}
                placeholder={t.labels.passwordPlaceholder}
                value={form.password}
                onChange={(value) => setField("password", value)}
                error={errors.password}
                autoComplete="new-password"
                showLabel={t.common.showPassword}
                hideLabel={t.common.hidePassword}
              />
              <PasswordField
                label={t.labels.confirmPassword}
                placeholder={t.labels.confirmPasswordPlaceholder}
                value={form.confirmPassword}
                onChange={(value) => setField("confirmPassword", value)}
                error={errors.confirmPassword}
                autoComplete="new-password"
                showLabel={t.common.showPassword}
                hideLabel={t.common.hidePassword}
              />
            </div>
            <PasswordRules password={form.password} copy={t} />
          </fieldset>

          <button type="submit" disabled={submitting} className={primaryButtonClass}>
            {submitting ? t.forgot.submitting : t.forgot.submit}
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-ink">
          <Link to="/login" className="font-bold text-brand transition-colors hover:text-brand-deep">
            {t.forgot.backToLogin}
          </Link>
        </p>
      </section>
    </AuthLayout>
  );
}
