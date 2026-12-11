import { useState } from "react";
import { useNavigate } from "react-router-dom";
import AppLayout from "../../../components/layout/AppLayout";
import TextField from "../../../components/TextField";
import PhoneField from "../../../components/PhoneField";
import ChoiceButtons from "../../../components/ChoiceButtons";
import MoreDetails from "./MoreDetails";
import DuplicateWarning from "./DuplicateWarning";
import { useClinicData } from "../../../store/clinicData";

function findDuplicate(patients, name, phone) {
  const cleanName = name.trim().toLowerCase();
  if (!cleanName || phone.length !== 7) return null;
  return patients.find(
    (p) => p.name.toLowerCase() === cleanName && p.phone.replace(/\D/g, "").endsWith(phone)
  );
}

export default function NewPatient() {
  const navigate = useNavigate();
  const { patients, addPatient, checkIn } = useClinicData();
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [sex, setSex] = useState("");
  const [age, setAge] = useState("");
  const [showMore, setShowMore] = useState(false);
  const [details, setDetails] = useState({ escort: "", area: "", nationality: "Gambia" });
  const [triedToSave, setTriedToSave] = useState(false);

  const nameError = triedToSave && !name.trim() ? "Enter the patient's name." : "";
  const phoneError = triedToSave && phone.length !== 7 ? "Enter the 7-digit phone number." : "";
  const duplicate = findDuplicate(patients, name, phone);

  function save(andCheckIn) {
    setTriedToSave(true);
    if (!name.trim() || phone.length !== 7) return;
    const patient = addPatient({
      name: name.trim(),
      phone: `+220 ${phone}`,
      sex,
      age: age === "" ? "" : Number(age),
      area: details.area.trim(),
      nationality: details.nationality,
      escort: details.escort.trim(),
    });
    if (andCheckIn) {
      checkIn(patient.id);
      navigate("/reception");
    } else {
      navigate(`/appointments?patient=${patient.id}`);
    }
  }

  return (
    <AppLayout active="patients">
      <header>
        <h1 className="m-0 text-[32px] font-bold">New patient</h1>
        <p className="mt-1 mb-0 text-base text-muted">First time at the clinic</p>
      </header>

      <form
        onSubmit={(e) => e.preventDefault()}
        className="flex w-full max-w-160 flex-col gap-5 rounded-2xl border border-line-soft bg-white p-6 sm:p-8"
      >
        <TextField
          id="name"
          label="Full name"
          autoComplete="off"
          value={name}
          onChange={setName}
          error={nameError}
        />
        <PhoneField id="phone" label="Phone" value={phone} onChange={setPhone} error={phoneError} />

        {duplicate && <DuplicateWarning patient={duplicate} />}

        <div className="flex flex-wrap gap-5">
          <ChoiceButtons label="Sex" options={["Female", "Male"]} value={sex} onChange={setSex} />
          <div className="w-32">
            <TextField
              id="age"
              label="Age"
              type="number"
              inputMode="numeric"
              min={0}
              max={120}
              value={age}
              onChange={setAge}
            />
          </div>
        </div>

        <button
          type="button"
          aria-expanded={showMore}
          onClick={() => setShowMore(!showMore)}
          className="flex min-h-11 w-fit cursor-pointer items-center gap-2 rounded-xl border-2 border-line bg-white px-4 text-base font-semibold text-teal hover:border-teal"
        >
          {showMore ? "Hide details" : "More details"}
          <span aria-hidden="true">{showMore ? "▲" : "▼"}</span>
        </button>

        {showMore && <MoreDetails details={details} onChange={setDetails} />}

        <div className="flex flex-wrap gap-3 pt-2">
          <button
            type="button"
            onClick={() => save(true)}
            className="min-h-14 flex-[1_1_220px] cursor-pointer rounded-xl bg-teal px-6 text-lg font-bold text-white hover:bg-teal-dark"
          >
            Save and check in
          </button>
          <button
            type="button"
            onClick={() => save(false)}
            className="min-h-14 flex-[1_1_220px] cursor-pointer rounded-xl border-2 border-line bg-white px-6 text-lg font-bold text-ink hover:border-teal"
          >
            Save and book later
          </button>
        </div>
      </form>
    </AppLayout>
  );
}
