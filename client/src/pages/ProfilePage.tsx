import { useEffect, useState, type FormEvent } from "react";
import PageShell, {
  ALERT,
  INPUT,
  LABEL,
  NOTE,
  OK_ALERT,
  PANEL,
  PRIMARY_BTN,
  TEXTAREA_CLASS,
} from "../components/PageShell";
import { useLanguage } from "../i18n/LanguageContext";
import { moduleCopy } from "../i18n/moduleCopy";
import { ApiError, apiRequest } from "../lib/api";
import { serviceErrorText } from "../lib/errorText";

const BLOOD_GROUPS = ["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"];

type Profile = {
  bloodGroup: string | null;
  allergies: string | null;
  conditions: string | null;
  medications: string | null;
  emergencyContactName: string | null;
  emergencyContactPhone: string | null;
  updatedAt: string;
};

type AccountUser = {
  fullName: string;
  email: string;
  mobile: string;
  state: string;
  district: string;
  taluk: string;
  village: string;
  pincode: string;
};

// Block 10: My Health Profile. Saves blood group, allergies, conditions,
// current medicines and an emergency contact for the logged-in user.
export default function ProfilePage() {
  const { lang } = useLanguage();
  const t = moduleCopy[lang];
  const copy = t.profile;

  const [account, setAccount] = useState<AccountUser | null>(null);
  const [bloodGroup, setBloodGroup] = useState("");
  const [allergies, setAllergies] = useState("");
  const [conditions, setConditions] = useState("");
  const [medications, setMedications] = useState("");
  const [contactName, setContactName] = useState("");
  const [contactPhone, setContactPhone] = useState("");

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [saved, setSaved] = useState(false);

  const fill = (profile: Profile | null) => {
    setBloodGroup(profile?.bloodGroup ?? "");
    setAllergies(profile?.allergies ?? "");
    setConditions(profile?.conditions ?? "");
    setMedications(profile?.medications ?? "");
    setContactName(profile?.emergencyContactName ?? "");
    setContactPhone(profile?.emergencyContactPhone ?? "");
  };

  useEffect(() => {
    let active = true;
    (async () => {
      setLoading(true);
      setError(null);
      try {
        const reply = await apiRequest<{ profile: Profile | null; user: AccountUser | null }>(
          "/api/profile",
        );
        if (!active) return;
        setAccount(reply.user);
        fill(reply.profile);
      } catch (err) {
        if (active) setError(serviceErrorText(err, copy.loadError, t.common));
      } finally {
        if (active) setLoading(false);
      }
    })();
    return () => {
      active = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lang]);

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    setSaved(false);
    setError(null);
    const phone = contactPhone.trim();
    if (phone && !/^[6-9]\d{9}$/.test(phone)) {
      setError(copy.phoneInvalid);
      return;
    }
    setSaving(true);
    try {
      const reply = await apiRequest<{ profile: Profile }>("/api/profile", {
        method: "PUT",
        body: {
          bloodGroup: bloodGroup || null,
          allergies: allergies.trim() || null,
          conditions: conditions.trim() || null,
          medications: medications.trim() || null,
          emergencyContactName: contactName.trim() || null,
          emergencyContactPhone: phone || null,
        },
      });
      fill(reply.profile);
      setSaved(true);
    } catch (err) {
      if (err instanceof ApiError && err.code === "INVALID_PROFILE") {
        setError(err.field === "emergencyContactPhone" ? copy.phoneInvalid : err.message);
      } else {
        setError(serviceErrorText(err, copy.saveError, t.common));
      }
    } finally {
      setSaving(false);
    }
  };

  const rows: Array<[string, string]> = account
    ? [
        [copy.name, account.fullName],
        [copy.email, account.email],
        [copy.mobile, account.mobile],
        [copy.place, `${account.village}, ${account.taluk}, ${account.district}, ${account.state} - ${account.pincode}`],
      ]
    : [];

  return (
    <PageShell icon="user" tag={copy.tag} title={copy.title} sub={copy.sub}>
      {loading && <p className="py-8 text-center text-sm text-ink">{t.common.loading}</p>}

      {!loading && (
        <>
          {account && (
            <section className={PANEL}>
              <h2 className="text-lg font-extrabold tracking-tight text-night">{copy.accountTitle}</h2>
              <dl className="mt-3 grid gap-3 sm:grid-cols-2">
                {rows.map(([label, value]) => (
                  <div key={label} className="rounded-2xl bg-mist/60 px-4 py-3">
                    <dt className="text-xs font-bold tracking-wide text-brand-deep uppercase">{label}</dt>
                    <dd className="mt-0.5 text-[15px] font-semibold break-words text-night">{value}</dd>
                  </div>
                ))}
              </dl>
            </section>
          )}

          <form onSubmit={handleSubmit} className="mt-5 space-y-5">
            <section className={PANEL}>
              <h2 className="text-lg font-extrabold tracking-tight text-night">{copy.healthTitle}</h2>
              <div className="mt-4 grid gap-4 sm:grid-cols-2">
                <label className="block" htmlFor="profile-blood">
                  <span className={LABEL}>{copy.bloodGroup}</span>
                  <select
                    id="profile-blood"
                    className={INPUT}
                    value={bloodGroup}
                    onChange={(e) => setBloodGroup(e.target.value)}
                  >
                    <option value="">{copy.bloodGroupSelect}</option>
                    {BLOOD_GROUPS.map((group) => (
                      <option key={group} value={group}>
                        {group}
                      </option>
                    ))}
                  </select>
                </label>
                <label className="block sm:col-span-2" htmlFor="profile-allergies">
                  <span className={LABEL}>{copy.allergies}</span>
                  <textarea className={TEXTAREA_CLASS}
                    id="profile-allergies"
                    rows={2}
                    value={allergies}
                    onChange={(e) => setAllergies(e.target.value)}
                    placeholder={copy.allergiesPlaceholder}
                    maxLength={300}
                  />
                </label>
                <label className="block sm:col-span-2" htmlFor="profile-conditions">
                  <span className={LABEL}>{copy.conditions}</span>
                  <textarea className={TEXTAREA_CLASS}
                    id="profile-conditions"
                    rows={2}
                    value={conditions}
                    onChange={(e) => setConditions(e.target.value)}
                    placeholder={copy.conditionsPlaceholder}
                    maxLength={300}
                  />
                </label>
                <label className="block sm:col-span-2" htmlFor="profile-medications">
                  <span className={LABEL}>{copy.medications}</span>
                  <textarea className={TEXTAREA_CLASS}
                    id="profile-medications"
                    rows={2}
                    value={medications}
                    onChange={(e) => setMedications(e.target.value)}
                    placeholder={copy.medicationsPlaceholder}
                    maxLength={300}
                  />
                </label>
              </div>
            </section>

            <section className={PANEL}>
              <h2 className="text-lg font-extrabold tracking-tight text-night">{copy.contactTitle}</h2>
              <div className="mt-4 grid gap-4 sm:grid-cols-2">
                <label className="block" htmlFor="profile-contact-name">
                  <span className={LABEL}>{copy.contactName}</span>
                  <input
                    id="profile-contact-name"
                    className={INPUT}
                    value={contactName}
                    onChange={(e) => setContactName(e.target.value)}
                    placeholder={copy.contactNamePlaceholder}
                    maxLength={80}
                  />
                </label>
                <label className="block" htmlFor="profile-contact-phone">
                  <span className={LABEL}>{copy.contactPhone}</span>
                  <input
                    id="profile-contact-phone"
                    className={INPUT}
                    type="tel"
                    inputMode="numeric"
                    value={contactPhone}
                    onChange={(e) => setContactPhone(e.target.value.replace(/\D/g, "").slice(0, 10))}
                    placeholder={copy.contactPhonePlaceholder}
                    maxLength={10}
                  />
                </label>
              </div>
            </section>

            {error && (
              <div role="alert" className={ALERT}>
                {error}
              </div>
            )}
            {saved && (
              <div role="status" className={OK_ALERT}>
                {copy.saved}
              </div>
            )}

            <button type="submit" className={PRIMARY_BTN} disabled={saving}>
              {saving ? copy.saving : copy.save}
            </button>
          </form>
        </>
      )}

      <p className={NOTE}>{copy.note}</p>
    </PageShell>
  );
}
