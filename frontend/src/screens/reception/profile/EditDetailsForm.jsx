import { useState } from "react";
import Card from "../../../components/Card";
import TextField from "../../../components/TextField";
import PhoneField from "../../../components/PhoneField";
import ChoiceButtons from "../../../components/ChoiceButtons";
import SelectField from "../../../components/SelectField";
import { countries } from "../../../data/countries";

export default function EditDetailsForm({ patient, onSave, onCancel }) {
  const [form, setForm] = useState({
    name: patient.name,
    phone: patient.phone.replace(/\D/g, "").slice(-7),
    sex: patient.sex,
    age: String(patient.age ?? ""),
    area: patient.area,
    nationality: patient.nationality,
    escort: patient.escort,
  });
  const [triedToSave, setTriedToSave] = useState(false);

  const set = (field) => (value) => setForm({ ...form, [field]: value });
  const nameError = triedToSave && !form.name.trim() ? "Enter the patient's name." : "";
  const phoneError = triedToSave && form.phone.length !== 7 ? "Enter the 7-digit phone number." : "";

  function save() {
    setTriedToSave(true);
    if (!form.name.trim() || form.phone.length !== 7) return;
    onSave({
      ...patient,
      ...form,
      name: form.name.trim(),
      phone: `+220 ${form.phone}`,
      age: form.age === "" ? "" : Number(form.age),
    });
  }

  return (
    <Card title="Edit details" border="border-2 border-teal">
      <form onSubmit={(e) => e.preventDefault()} className="flex flex-col gap-4">
        <TextField id="edit-name" label="Full name" value={form.name} onChange={set("name")} error={nameError} />
        <PhoneField id="edit-phone" label="Phone" value={form.phone} onChange={set("phone")} error={phoneError} />
        <ChoiceButtons label="Sex" options={["Female", "Male"]} value={form.sex} onChange={set("sex")} />
        <div className="w-32">
          <TextField
            id="edit-age"
            label="Age"
            type="number"
            inputMode="numeric"
            min={0}
            max={120}
            value={form.age}
            onChange={set("age")}
          />
        </div>
        <TextField id="edit-area" label="Area" value={form.area} onChange={set("area")} />
        <SelectField
          id="edit-nationality"
          label="Nationality"
          placeholder="Choose a country"
          options={countries}
          value={form.nationality}
          onChange={set("nationality")}
        />
        <TextField id="edit-escort" label="Escort" value={form.escort} onChange={set("escort")} />

        <div className="flex flex-wrap gap-3 pt-1">
          <button
            type="button"
            onClick={save}
            className="min-h-13 flex-[1_1_140px] cursor-pointer rounded-xl bg-teal px-5 text-base font-bold text-white hover:bg-teal-dark"
          >
            Save changes
          </button>
          <button
            type="button"
            onClick={onCancel}
            className="min-h-13 flex-[1_1_140px] cursor-pointer rounded-xl border-2 border-line bg-white px-5 text-base font-bold text-ink hover:border-teal"
          >
            Cancel
          </button>
        </div>
      </form>
    </Card>
  );
}
