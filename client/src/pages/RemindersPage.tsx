import { useEffect, useState, type FormEvent } from "react";
import PageShell, {
  ALERT,
  GHOST_BTN,
  INPUT,
  LABEL,
  NOTE,
  PANEL,
  PRIMARY_BTN,
  SMALL_BTN,
} from "../components/PageShell";
import Icon from "../components/icons";
import { useLanguage } from "../i18n/LanguageContext";
import { moduleCopy } from "../i18n/moduleCopy";
import { apiRequest } from "../lib/api";
import { serviceErrorText } from "../lib/errorText";
import { formatDateTime } from "../lib/format";

type ReminderType = "medicine" | "checkup" | "vaccine" | "other";
type Repeat = "daily" | "weekly" | "monthly" | "once";

type Reminder = {
  id: string;
  title: string;
  type: ReminderType;
  note: string | null;
  time: string;
  repeat: Repeat;
  active: boolean;
  lastDoneAt: string | null;
  createdAt: string;
};

const TYPES: ReminderType[] = ["medicine", "checkup", "vaccine", "other"];
const REPEATS: Repeat[] = ["daily", "weekly", "monthly", "once"];

function sortReminders(list: Reminder[]): Reminder[] {
  return [...list].sort((a, b) => {
    if (a.active !== b.active) return a.active ? -1 : 1;
    return a.time.localeCompare(b.time);
  });
}

// Block 9: health reminders. Add, edit, pause, mark as done and delete.
export default function RemindersPage() {
  const { lang } = useLanguage();
  const t = moduleCopy[lang];
  const copy = t.reminders;

  const [reminders, setReminders] = useState<Reminder[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const [busyId, setBusyId] = useState<string | null>(null);

  const [editingId, setEditingId] = useState<string | null>(null);
  const [title, setTitle] = useState("");
  const [type, setType] = useState<ReminderType>("medicine");
  const [time, setTime] = useState("08:00");
  const [repeat, setRepeat] = useState<Repeat>("daily");
  const [note, setNote] = useState("");

  const load = async () => {
    setLoading(true);
    setError(null);
    try {
      const reply = await apiRequest<{ reminders: Reminder[] }>("/api/reminders");
      setReminders(reply.reminders);
    } catch (err) {
      setError(serviceErrorText(err, copy.loadError, t.common));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    void load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lang]);

  const resetForm = () => {
    setEditingId(null);
    setTitle("");
    setType("medicine");
    setTime("08:00");
    setRepeat("daily");
    setNote("");
  };

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    if (!title.trim() || !time) return;
    setSaving(true);
    setError(null);
    const body = {
      title: title.trim(),
      type,
      time,
      repeat,
      note: note.trim() ? note.trim() : null,
    };
    try {
      if (editingId) {
        const reply = await apiRequest<{ reminder: Reminder }>(`/api/reminders/${editingId}`, {
          method: "PATCH",
          body,
        });
        setReminders((list) =>
          sortReminders(list.map((item) => (item.id === editingId ? reply.reminder : item))),
        );
      } else {
        const reply = await apiRequest<{ reminder: Reminder }>("/api/reminders", {
          method: "POST",
          body,
        });
        setReminders((list) => sortReminders([...list, reply.reminder]));
      }
      resetForm();
    } catch (err) {
      setError(serviceErrorText(err, copy.saveError, t.common));
    } finally {
      setSaving(false);
    }
  };

  const startEdit = (item: Reminder) => {
    setEditingId(item.id);
    setTitle(item.title);
    setType(item.type);
    setTime(item.time);
    setRepeat(item.repeat);
    setNote(item.note ?? "");
    setError(null);
    if (typeof window !== "undefined") window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const patch = async (item: Reminder, body: Record<string, unknown>) => {
    setBusyId(item.id);
    setError(null);
    try {
      const reply = await apiRequest<{ reminder: Reminder }>(`/api/reminders/${item.id}`, {
        method: "PATCH",
        body,
      });
      setReminders((list) =>
        sortReminders(list.map((row) => (row.id === item.id ? reply.reminder : row))),
      );
    } catch (err) {
      setError(serviceErrorText(err, copy.saveError, t.common));
    } finally {
      setBusyId(null);
    }
  };

  const remove = async (item: Reminder) => {
    if (!window.confirm(copy.confirmDelete)) return;
    setBusyId(item.id);
    setError(null);
    try {
      await apiRequest<{ ok: boolean }>(`/api/reminders/${item.id}`, { method: "DELETE" });
      setReminders((list) => list.filter((row) => row.id !== item.id));
      if (editingId === item.id) resetForm();
    } catch (err) {
      setError(serviceErrorText(err, copy.saveError, t.common));
    } finally {
      setBusyId(null);
    }
  };

  return (
    <PageShell icon="bell" tag={copy.tag} title={copy.title} sub={copy.sub}>
      <form onSubmit={handleSubmit} className={PANEL}>
        <h2 className="text-lg font-extrabold tracking-tight text-night">
          {editingId ? copy.editTitle : copy.addTitle}
        </h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          <div className="sm:col-span-2">
            <label className="block" htmlFor="reminder-title">
              <span className={LABEL}>{copy.titleLabel}</span>
              <input
                id="reminder-title"
                className={INPUT}
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder={copy.titlePlaceholder}
                maxLength={80}
                required
              />
            </label>
          </div>
          <label className="block" htmlFor="reminder-type">
            <span className={LABEL}>{copy.typeLabel}</span>
            <select
              id="reminder-type"
              className={INPUT}
              value={type}
              onChange={(e) => setType(e.target.value as ReminderType)}
            >
              {TYPES.map((value) => (
                <option key={value} value={value}>
                  {copy.types[value]}
                </option>
              ))}
            </select>
          </label>
          <label className="block" htmlFor="reminder-time">
            <span className={LABEL}>{copy.timeLabel}</span>
            <input
              id="reminder-time"
              type="time"
              className={INPUT}
              value={time}
              onChange={(e) => setTime(e.target.value)}
              required
            />
          </label>
          <label className="block" htmlFor="reminder-repeat">
            <span className={LABEL}>{copy.repeatLabel}</span>
            <select
              id="reminder-repeat"
              className={INPUT}
              value={repeat}
              onChange={(e) => setRepeat(e.target.value as Repeat)}
            >
              {REPEATS.map((value) => (
                <option key={value} value={value}>
                  {copy.repeats[value]}
                </option>
              ))}
            </select>
          </label>
          <label className="block" htmlFor="reminder-note">
            <span className={LABEL}>{copy.noteLabel}</span>
            <input
              id="reminder-note"
              className={INPUT}
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder={copy.notePlaceholder}
              maxLength={200}
            />
          </label>
        </div>
        <div className="mt-4 flex flex-wrap gap-2.5">
          <button type="submit" className={PRIMARY_BTN} disabled={saving || !title.trim()}>
            <Icon name={editingId ? "check" : "plus"} className="h-4 w-4" />
            {saving ? t.common.loading : editingId ? copy.update : copy.add}
          </button>
          {editingId && (
            <button type="button" className={GHOST_BTN} onClick={resetForm}>
              {t.common.cancel}
            </button>
          )}
        </div>
      </form>

      {error && (
        <div role="alert" className={`mt-4 ${ALERT}`}>
          {error}
        </div>
      )}

      <section className="mt-6">
        {loading && <p className="py-8 text-center text-sm text-ink">{t.common.loading}</p>}

        {!loading && reminders.length === 0 && (
          <div className={`${PANEL} py-10 text-center`}>
            <span className="mx-auto grid h-14 w-14 place-items-center rounded-2xl bg-mist text-brand">
              <Icon name="bell" className="h-7 w-7" />
            </span>
            <p className="mt-3 text-lg font-bold text-night">{copy.empty}</p>
            <p className="mt-1 text-sm text-ink">{copy.emptyHint}</p>
          </div>
        )}

        {!loading && reminders.length > 0 && (
          <ul className="space-y-3">
            {reminders.map((item) => (
              <li
                key={item.id}
                className={`${PANEL} ${item.active ? "" : "opacity-75"}`}
              >
                <div className="flex items-start gap-3.5">
                  <span
                    className={`grid h-11 w-11 shrink-0 place-items-center rounded-xl ${
                      item.active ? "bg-mist text-brand" : "bg-slate-100 text-slate-500"
                    }`}
                  >
                    <Icon name={item.type === "medicine" ? "bell" : item.type === "vaccine" ? "shield" : "clock"} className="h-5 w-5" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="text-[17px] leading-snug font-bold text-night break-words">
                        {item.title}
                      </h3>
                      <span
                        className={`rounded-full px-2.5 py-0.5 text-[11px] font-bold tracking-wide uppercase ${
                          item.active
                            ? "bg-emerald-50 text-emerald-700"
                            : "bg-slate-100 text-slate-600"
                        }`}
                      >
                        {item.active ? copy.active : copy.paused}
                      </span>
                    </div>
                    <p className="mt-1 text-sm text-ink">
                      <span className="font-semibold text-night">{item.time}</span>
                      <span className="text-ink/50"> · </span>
                      {copy.types[item.type]}
                      <span className="text-ink/50"> · </span>
                      {copy.repeats[item.repeat]}
                    </p>
                    {item.note && <p className="mt-1 text-sm text-ink">{item.note}</p>}
                    {item.lastDoneAt && (
                      <p className="mt-1 text-xs font-medium text-emerald-700">
                        {copy.doneAt.replace("{time}", formatDateTime(item.lastDoneAt, lang))}
                      </p>
                    )}
                  </div>
                </div>

                <div className="mt-3.5 flex flex-wrap gap-2">
                  <button
                    type="button"
                    className={SMALL_BTN}
                    disabled={busyId === item.id}
                    onClick={() => void patch(item, { markDone: true })}
                  >
                    <Icon name="check" className="h-4 w-4" />
                    {copy.markDone}
                  </button>
                  <button
                    type="button"
                    className={SMALL_BTN}
                    disabled={busyId === item.id}
                    onClick={() => void patch(item, { active: !item.active })}
                  >
                    {item.active ? copy.paused : copy.active}
                  </button>
                  <button type="button" className={SMALL_BTN} onClick={() => startEdit(item)}>
                    {t.common.edit}
                  </button>
                  <button
                    type="button"
                    className={`${SMALL_BTN} hover:border-red-300 hover:text-red-600`}
                    disabled={busyId === item.id}
                    onClick={() => void remove(item)}
                  >
                    <Icon name="trash" className="h-4 w-4" />
                    {t.common.delete}
                  </button>
                </div>
              </li>
            ))}
          </ul>
        )}
      </section>

      <p className={NOTE}>{copy.note}</p>
    </PageShell>
  );
}
