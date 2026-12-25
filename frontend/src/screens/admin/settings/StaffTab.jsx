import { useState } from "react";
import Card from "../../../components/Card";
import TextField from "../../../components/TextField";
import StaffForm from "./StaffForm";
import { roles } from "../../../config/menus";
import { useSession } from "../../../store/session";
import { useClinicData } from "../../../store/clinicData";
import { mainButton, plainButton, smallButton } from "./styles";

const MIN_PASSWORD = 6;
const publicDetails = (a) => ({ name: a.name, username: a.username, role: roles[a.role].title, phone: a.phone });

function PasswordReset({ account, onSave, onCancel }) {
  const [password, setPassword] = useState("");
  const [tried, setTried] = useState(false);
  const [problem, setProblem] = useState("");
  const [busy, setBusy] = useState(false);
  const error = tried && password.length < MIN_PASSWORD ? `Use at least ${MIN_PASSWORD} characters.` : problem;

  async function save() {
    setTried(true);
    if (busy || password.length < MIN_PASSWORD) return;
    setBusy(true);
    try {
      await onSave(password);
    } catch (e) {
      setProblem(e.message);
      setBusy(false);
    }
  }

  return (
    <div className="flex flex-col gap-3 rounded-xl bg-grey-soft p-4">
      <TextField
        id={`reset-${account.id}`}
        label={`New password for ${account.name}`}
        type="password"
        autoComplete="new-password"
        value={password}
        onChange={setPassword}
        error={error}
      />
      <span className="text-sm text-muted">Tell {account.name} the new password in person.</span>
      <div className="flex flex-wrap gap-3">
        <button type="button" onClick={save} className={mainButton}>
          Save new password
        </button>
        <button type="button" onClick={onCancel} className={plainButton}>
          Cancel
        </button>
      </div>
    </div>
  );
}

export default function StaffTab() {
  const { user, accounts, addAccount, updateAccount } = useSession();
  const { logActivity } = useClinicData();
  const [editing, setEditing] = useState(null);
  const [resetting, setResetting] = useState(null);
  const [message, setMessage] = useState("");

  async function save(details) {
    if (editing === "new") {
      await addAccount(details);
      logActivity("Added a staff account", null, publicDetails(details));
      setMessage(`${details.name} can now sign in as "${details.username}".`);
    } else {
      const before = accounts.find((a) => a.id === editing);
      await updateAccount(editing, details);
      logActivity("Changed staff details", publicDetails(before), publicDetails({ ...before, ...details }));
      setMessage(`Changes saved for ${details.name}.`);
    }
    setEditing(null);
  }

  async function savePassword(account, password) {
    await updateAccount(account.id, { password });
    logActivity("Reset a password", { name: account.name }, null);
    setMessage(`New password saved for ${account.name}.`);
    setResetting(null);
  }

  const editingAccount = typeof editing === "number" ? accounts.find((a) => a.id === editing) : null;

  return (
    <div className="flex flex-wrap items-start gap-5">
      <div className="min-w-0 flex-[3_1_420px]">
        <Card
          title={`Staff accounts (${accounts.length})`}
          action={
            editing === null && (
              <button type="button" onClick={() => { setEditing("new"); setMessage(""); }} className={mainButton}>
                Add staff
              </button>
            )
          }
        >
          {message && (
            <div role="status" className="rounded-xl bg-teal-soft px-4 py-3 text-base font-semibold text-teal-dark">
              {message}
            </div>
          )}
          <ul className="m-0 flex list-none flex-col p-0">
            {accounts.map((a) => (
              <li key={a.id} className="flex flex-col gap-3 border-b border-line-soft py-3.5 last:border-b-0">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <span className="flex flex-col">
                    <span className="flex flex-wrap items-center gap-2">
                      <strong className="text-[17px]">{a.name}</strong>
                      <span className={`rounded-md px-2 py-0.5 text-xs font-bold text-white ${roles[a.role].color}`}>
                        {roles[a.role].title}
                      </span>
                      {a.id === user.id && <span className="text-sm text-muted">(you)</span>}
                    </span>
                    <span className="text-[15px] text-muted">
                      Signs in as "{a.username}"{a.phone && ` · ${a.phone}`}
                    </span>
                  </span>
                  <span className="flex flex-wrap gap-2">
                    <button type="button" onClick={() => { setEditing(a.id); setResetting(null); setMessage(""); }} className={smallButton}>
                      Edit details
                    </button>
                    <button type="button" onClick={() => { setResetting(a.id); setEditing(null); setMessage(""); }} className={smallButton}>
                      Reset password
                    </button>
                  </span>
                </div>
                {resetting === a.id && (
                  <PasswordReset account={a} onSave={(p) => savePassword(a, p)} onCancel={() => setResetting(null)} />
                )}
              </li>
            ))}
          </ul>
        </Card>
      </div>
      {editing !== null && (
        <div className="min-w-0 flex-[2_1_320px]">
          <StaffForm
            key={editing}
            account={editingAccount}
            accounts={accounts}
            isSelf={editingAccount?.id === user.id}
            onSave={save}
            onCancel={() => setEditing(null)}
          />
        </div>
      )}
    </div>
  );
}
