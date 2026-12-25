import { useState } from "react";
import Card from "../../../components/Card";
import TextField from "../../../components/TextField";
import PhoneField from "../../../components/PhoneField";
import ChoiceButtons from "../../../components/ChoiceButtons";
import { roles } from "../../../config/menus";
import { mainButton, plainButton } from "./styles";

const roleNames = Object.entries(roles).map(([id, r]) => ({ id, title: r.title }));
const MIN_PASSWORD = 6;

export default function StaffForm({ account, accounts, isSelf, onSave, onCancel }) {
  const [form, setForm] = useState({
    name: account?.name || "",
    username: account?.username || "",
    role: account?.role || "",
    phone: account?.phone ? account.phone.replace(/\D/g, "").slice(-7) : "",
    password: "",
  });
  const [tried, setTried] = useState(false);
  const [problem, setProblem] = useState("");
  const [busy, setBusy] = useState(false);
  const set = (field) => (value) => setForm({ ...form, [field]: value });

  const username = form.username.trim().toLowerCase();
  const taken = accounts.some((a) => a.username === username && a.id !== account?.id);
  const errors = {
    name: !form.name.trim() ? "Enter the staff member's name." : "",
    username: !username
      ? "Choose a username."
      : !/^[a-z0-9.]+$/.test(username)
        ? "Use only letters, numbers and dots, with no spaces."
        : taken
          ? "Another account already uses this username."
          : "",
    role: !form.role ? "Choose what they do." : "",
    phone: form.phone && form.phone.length !== 7 ? "Enter all 7 digits, or leave it empty." : "",
    password: !account && form.password.length < MIN_PASSWORD ? `Use at least ${MIN_PASSWORD} characters.` : "",
  };
  const shown = (field) => (tried ? errors[field] : "");

  async function save() {
    setTried(true);
    if (busy || Object.values(errors).some(Boolean)) return;
    const details = {
      name: form.name.trim(),
      username,
      role: form.role,
      phone: form.phone ? `+220 ${form.phone}` : "",
    };
    setBusy(true);
    try {
      await onSave(account ? details : { ...details, password: form.password });
    } catch (e) {
      setProblem(e.message);
      setBusy(false);
    }
  }

  const roleTitle = roleNames.find((r) => r.id === form.role)?.title || "";

  return (
    <Card title={account ? `Edit ${account.name}` : "Add staff"} border="border-2 border-role-admin">
      <TextField id="staff-name" label="Full name" value={form.name} onChange={set("name")} error={shown("name")} />
      <TextField
        id="staff-username"
        label="Username (used to sign in)"
        autoComplete="off"
        value={form.username}
        onChange={set("username")}
        error={shown("username")}
      />
      {isSelf ? (
        <div className="flex flex-col gap-1.5">
          <span className="text-base font-semibold">Role</span>
          <span className="text-[17px]">{roleTitle} — you can't change your own role.</span>
        </div>
      ) : (
        <div className="flex flex-col gap-1.5">
          <ChoiceButtons
            label="Role"
            options={roleNames.map((r) => r.title)}
            value={roleTitle}
            onChange={(title) => set("role")(roleNames.find((r) => r.title === title).id)}
          />
          {shown("role") && <div className="text-[15px] font-semibold text-owed">{errors.role}</div>}
        </div>
      )}
      <PhoneField id="staff-phone" label="Phone (optional)" value={form.phone} onChange={set("phone")} error={shown("phone")} />
      {!account && (
        <TextField
          id="staff-password"
          label="First password"
          type="password"
          autoComplete="new-password"
          value={form.password}
          onChange={set("password")}
          error={shown("password")}
        />
      )}
      {problem && (
        <div role="alert" className="rounded-xl bg-owed-soft px-4 py-3 text-base font-semibold text-owed">
          {problem}
        </div>
      )}
      <div className="flex flex-wrap gap-3">
        <button type="button" onClick={save} className={`${mainButton} flex-[1_1_160px]`}>
          {account ? "Save changes" : "Add staff"}
        </button>
        <button type="button" onClick={onCancel} className={`${plainButton} flex-[1_1_120px]`}>
          Cancel
        </button>
      </div>
    </Card>
  );
}
