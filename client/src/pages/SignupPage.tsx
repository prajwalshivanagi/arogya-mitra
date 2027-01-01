import { useState, type FormEvent } from "react";
import { Link, Navigate } from "react-router-dom";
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
  validateSignup,
  type FieldErrors,
  type FieldKey,
} from "../lib/authClient";

type Coords = { latitude: number; longitude: number };
type GpsState = "idle" | "locating" | "added" | "denied" | "unsupported" | "error";

const EMPTY_FORM = {
  fullName: "",
  email: "",
  mobile: "",
  state: "",
  district: "",
  taluk: "",
  village: "",
  pincode: "",
  password: "",
  confirmPassword: "",
};

export default function SignupPage() {
  const { lang } = useLanguage();
  const t = authCopy[lang];
  const { user, register } = useAuth();

  const [form, setForm] = useState(EMPTY_FORM);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [formError, setFormError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  // GPS is optional. Permission is requested only when the user clicks the button.
  const [coords, setCoords] = useState<Coords | null>(null);
  const [gps, setGps] = useState<GpsState>("idle");

  // Already logged in: go to the dashboard.
  if (user) {
    return <Navigate to="/dashboard" replace />;
  }

  const setField = (key: FieldKey, value: string) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    setErrors((prev) => (prev[key] ? { ...prev, [key]: undefined } : prev));
    if (formError) setFormError(null);
  };

  const handleGps = () => {
    if (!("geolocation" in navigator)) {
      setGps("unsupported");
      return;
    }
    setGps("locating");
    navigator.geolocation.getCurrentPosition(
      (position) => {
        setCoords({
          latitude: Number(position.coords.latitude.toFixed(6)),
          longitude: Number(position.coords.longitude.toFixed(6)),
        });
        setGps("added");
      },
      (error) => {
        setGps(error.code === error.PERMISSION_DENIED ? "denied" : "error");
      },
      { enableHighAccuracy: false, timeout: 10000, maximumAge: 300000 },
    );
  };

  const removeLocation = () => {
    setCoords(null);
    setGps("idle");
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setFormError(null);

    const clientErrors = validateSignup(form, t);
    setErrors(clientErrors);
    if (Object.keys(clientErrors).length > 0) return;

    setSubmitting(true);
    try {
      await register({
        fullName: form.fullName,
        email: form.email,
        mobile: normalizeMobile(form.mobile),
        state: form.state,
        district: form.district,
        taluk: form.taluk,
        village: form.village,
        pincode: form.pincode.trim(),
        password: form.password,
        confirmPassword: form.confirmPassword,
        latitude: coords?.latitude ?? null,
        longitude: coords?.longitude ?? null,
      });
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

  const gpsText =
    gps === "denied"
      ? t.signup.gpsDenied
      : gps === "unsupported"
        ? t.signup.gpsUnsupported
        : gps === "error"
          ? t.signup.gpsError
          : t.signup.gpsHint;

  return (
    <AuthLayout>
      <section className={cardClass}>
        <div className="mb-6">
          <h1 className="text-2xl font-extrabold tracking-tight text-night sm:text-3xl">
            {t.signup.title}
          </h1>
          <p className="mt-2 text-sm leading-relaxed text-ink">{t.signup.sub}</p>
        </div>

        <form onSubmit={handleSubmit} noValidate className="space-y-7">
          {formError && (
            <div
              role="alert"
              className="rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-700"
            >
              {formError}
            </div>
          )}

          {/* Your details */}
          <fieldset>
            <legend className={sectionHeadingClass}>{t.signup.sectionAccount}</legend>
            <div className="mt-3 grid gap-4 sm:grid-cols-2">
              <TextField
                className="sm:col-span-2"
                label={t.labels.fullName}
                placeholder={t.labels.fullNamePlaceholder}
                value={form.fullName}
                onChange={(event) => setField("fullName", event.target.value)}
                error={errors.fullName}
                autoComplete="name"
                maxLength={80}
              />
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
          </fieldset>

          {/* Your place */}
          <fieldset>
            <legend className={sectionHeadingClass}>{t.signup.sectionPlace}</legend>
            <div className="mt-3 grid gap-4 sm:grid-cols-2">
              <TextField
                label={t.labels.state}
                placeholder={t.labels.statePlaceholder}
                value={form.state}
                onChange={(event) => setField("state", event.target.value)}
                error={errors.state}
                autoComplete="address-level1"
                maxLength={80}
              />
              <TextField
                label={t.labels.district}
                placeholder={t.labels.districtPlaceholder}
                value={form.district}
                onChange={(event) => setField("district", event.target.value)}
                error={errors.district}
                autoComplete="address-level2"
                maxLength={80}
              />
              <TextField
                label={t.labels.taluk}
                placeholder={t.labels.talukPlaceholder}
                value={form.taluk}
                onChange={(event) => setField("taluk", event.target.value)}
                error={errors.taluk}
                autoComplete="address-level3"
                maxLength={80}
              />
              <TextField
                label={t.labels.village}
                placeholder={t.labels.villagePlaceholder}
                value={form.village}
                onChange={(event) => setField("village", event.target.value)}
                error={errors.village}
                autoComplete="address-level4"
                maxLength={80}
              />
              <TextField
                label={t.labels.pincode}
                placeholder={t.labels.pincodePlaceholder}
                value={form.pincode}
                onChange={(event) => setField("pincode", event.target.value)}
                error={errors.pincode}
                autoComplete="postal-code"
                inputMode="numeric"
                maxLength={6}
              />
            </div>

            {/* Optional GPS */}
            <div className="mt-4 rounded-2xl border border-dashed border-line bg-mist/60 p-4">
              <div className="flex flex-wrap items-center gap-3">
                {coords ? (
                  <>
                    <span className="inline-flex items-center gap-2 rounded-full bg-white px-3.5 py-2 text-sm font-semibold text-night shadow-sm ring-1 ring-line">
                      <Icon name="mapPin" className="h-4 w-4 text-brand" />
                      {t.signup.gpsAdded}: {coords.latitude.toFixed(4)},{" "}
                      {coords.longitude.toFixed(4)}
                    </span>
                    <button
                      type="button"
                      onClick={removeLocation}
                      className="cursor-pointer text-sm font-semibold text-ink underline-offset-4 hover:text-brand hover:underline"
                    >
                      {t.signup.gpsRemove}
                    </button>
                  </>
                ) : (
                  <button
                    type="button"
                    onClick={handleGps}
                    disabled={gps === "locating"}
                    className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-brand/25 bg-white px-4 py-2.5 text-sm font-semibold text-brand shadow-[0_10px_20px_-14px_rgba(36,120,230,0.8)] transition hover:border-brand/50 hover:bg-brand hover:text-white disabled:cursor-wait disabled:opacity-70"
                  >
                    <Icon name="mapPin" className="h-4.5 w-4.5" />
                    {gps === "locating" ? t.signup.gpsLocating : t.signup.gpsButton}
                  </button>
                )}
              </div>
              <p className="mt-2.5 text-[13px] leading-relaxed text-ink">{gpsText}</p>
            </div>
          </fieldset>

          {/* Password */}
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
            {submitting ? t.signup.submitting : t.signup.submit}
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-ink">
          {t.signup.haveAccount}{" "}
          <Link to="/login" className="font-bold text-brand transition-colors hover:text-brand-deep">
            {t.signup.loginLink}
          </Link>
        </p>
      </section>
    </AuthLayout>
  );
}
