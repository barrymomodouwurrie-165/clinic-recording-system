import { useRef, useState } from "react";
import Card from "../../../components/Card";
import { useClinicData } from "../../../store/clinicData";
import { useSession } from "../../../store/session";
import { formatDalasi } from "../../../utils/money";
import { mainButton, plainButton } from "./styles";

const NEEDED = ["patients", "visits", "bookings", "payments", "expenses", "activity", "closedDays", "examList", "consultationFee", "categories"];

function describe(details) {
  if (!details) return "";
  return Object.entries(details)
    .filter(([, v]) => v !== "" && v !== undefined && v !== null)
    .map(([k, v]) => (k === "amount" || k === "price" ? formatDalasi(v) : typeof v === "object" ? "" : String(v)))
    .filter(Boolean)
    .join(" · ");
}

export default function BackupsTab() {
  const { backupData, restoreData, logActivity, activity, today } = useClinicData();
  const { accounts } = useSession();
  const fileInput = useRef(null);
  const [pending, setPending] = useState(null);
  const [message, setMessage] = useState(null);
  const [lastBackup, setLastBackup] = useState("");

  function backUp() {
    const data = { savedOn: today, ...backupData(), staff: accounts.map((a) => ({ ...a, password: "" })) };
    const blob = new Blob([JSON.stringify(data)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `IMI backup ${today.replace(/\//g, "-")}.json`;
    link.click();
    URL.revokeObjectURL(url);
    setLastBackup(today);
    logActivity("Made a backup", null, null);
    setMessage({ ok: true, text: "Backup saved to your Downloads folder. Keep a copy on a flash drive." });
  }

  function pickFile(e) {
    const file = e.target.files[0];
    e.target.value = "";
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const data = JSON.parse(reader.result);
        if (!NEEDED.every((k) => k in data)) throw new Error();
        setPending({ name: file.name, data });
        setMessage(null);
      } catch {
        setMessage({ ok: false, text: "This file is not an IMI backup. Choose a file made with Back up now." });
      }
    };
    reader.readAsText(file);
  }

  function restore() {
    restoreData(pending.data);
    logActivity("Restored a backup", null, { file: pending.name, savedOn: pending.data.savedOn });
    setMessage({ ok: true, text: `Restored the backup from ${pending.data.savedOn || pending.name}.` });
    setPending(null);
  }

  return (
    <div className="flex flex-col gap-5">
      <Card title="Backups">
        <p className="m-0 text-base text-muted">
          A backup is one file with all patients, visits, payments, expenses and settings.
          {lastBackup ? ` Last backup: ${lastBackup}.` : ""}
        </p>
        <div className="flex flex-wrap gap-3">
          <button type="button" onClick={backUp} className={mainButton}>
            Back up now
          </button>
          <button type="button" onClick={() => fileInput.current.click()} className={plainButton}>
            Restore
          </button>
          <input ref={fileInput} type="file" accept=".json,application/json" onChange={pickFile} className="hidden" aria-label="Choose a backup file" />
        </div>
        {pending && (
          <div className="flex flex-col gap-3 rounded-xl border-2 border-owed bg-owed-soft p-4">
            <strong className="text-[17px]">
              Restore {pending.name}{pending.data.savedOn ? `, saved on ${pending.data.savedOn}` : ""}?
            </strong>
            <span className="text-base">Everything entered after that backup will be replaced. This can't be undone.</span>
            <div className="flex flex-wrap gap-3">
              <button type="button" onClick={restore} className="min-h-13 cursor-pointer rounded-xl bg-owed px-5 text-[17px] font-bold text-white hover:opacity-90">
                Yes, restore
              </button>
              <button type="button" onClick={() => setPending(null)} className={plainButton}>
                Cancel
              </button>
            </div>
          </div>
        )}
        {message && (
          <div role="status" className={`rounded-xl px-4 py-3 text-base font-semibold ${message.ok ? "bg-teal-soft text-teal-dark" : "bg-owed-soft text-owed"}`}>
            {message.text}
          </div>
        )}
      </Card>

      <Card title="Audit log">
        <p className="m-0 text-base text-muted">Changes staff made: corrected or deleted expenses, prices, staff accounts and backups.</p>
        {activity.length === 0 ? (
          <div className="text-base text-muted">No changes yet.</div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-left text-base">
              <thead>
                <tr className="border-b-2 border-line-soft text-muted">
                  <th className="py-2 pr-4 font-semibold">When</th>
                  <th className="py-2 pr-4 font-semibold">Who</th>
                  <th className="py-2 pr-4 font-semibold">What</th>
                  <th className="py-2 pr-4 font-semibold">Before</th>
                  <th className="py-2 pr-4 font-semibold">After</th>
                </tr>
              </thead>
              <tbody>
                {activity.map((a) => (
                  <tr key={a.id} className="border-b border-line-soft align-top last:border-b-0">
                    <td className="py-2.5 pr-4 whitespace-nowrap">{a.date} {a.time}</td>
                    <td className="py-2.5 pr-4 font-semibold">{a.who}</td>
                    <td className="py-2.5 pr-4 font-semibold">{a.action}</td>
                    <td className="py-2.5 pr-4 text-muted">{describe(a.before)}</td>
                    <td className="py-2.5 pr-4">{describe(a.after)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </Card>
    </div>
  );
}
