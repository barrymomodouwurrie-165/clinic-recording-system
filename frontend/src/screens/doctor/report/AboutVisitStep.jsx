import DatePicker from "../../../components/DatePicker";
import TextField from "../../../components/TextField";
import { addDays, formatDate, parseDate } from "../../../utils/dates";
import { pregnancyFromLmp } from "../../../utils/pregnancy";

export default function AboutVisitStep({ about, sex, today, referred, onChange }) {
  const set = (field) => (value) => onChange({ ...about, [field]: value });
  const pregnancy = about.lmp ? pregnancyFromLmp(about.lmp, today) : null;

  return (
    <div className="flex flex-col gap-4">
      {sex !== "Male" && (
        <div className="flex flex-col gap-2">
          <DatePicker
            id="report-lmp"
            label="First day of last period (LMP)"
            value={about.lmp || ""}
            min={formatDate(addDays(parseDate(today), -300))}
            max={today}
            onChange={set("lmp")}
          />
          {pregnancy && (
            <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl bg-doctor-soft px-4 py-3 text-doctor-dark">
              <span className="text-base font-semibold">
                {pregnancy.weeks} weeks {pregnancy.days} days pregnant · due {pregnancy.dueDate}
              </span>
              <button
                type="button"
                onClick={() => set("lmp")("")}
                className="min-h-11 cursor-pointer rounded-xl border-2 border-line bg-white px-4 text-[15px] font-semibold text-muted"
              >
                Clear date
              </button>
            </div>
          )}
        </div>
      )}

      {referred && (
        <TextField
          id="referring-doctor"
          label="Referring doctor or pharmacist (optional)"
          placeholder="e.g. Dr Jallow, Kanifing"
          value={about.referredBy || ""}
          onChange={set("referredBy")}
        />
      )}

      <div className="flex flex-col gap-1.5">
        <label htmlFor="visit-history" className="text-base font-semibold">
          History — why the patient came today
        </label>
        <textarea
          id="visit-history"
          rows={4}
          value={about.history || ""}
          onChange={(e) => set("history")(e.target.value)}
          placeholder="e.g. Lower belly pain for 3 days"
          className="rounded-xl border-2 border-line bg-white px-4 py-3 text-[17px] outline-none placeholder:text-muted focus:border-doctor"
        />
      </div>
    </div>
  );
}
