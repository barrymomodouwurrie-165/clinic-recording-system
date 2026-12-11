import { useState } from "react";
import Card from "../../../components/Card";
import SelectField from "../../../components/SelectField";
import PatientPicker from "./PatientPicker";
import { exams } from "../../../data/exams";

export default function BookingForm({ dayLabel, time, startPatient, onBook, onCancel }) {
  const [patient, setPatient] = useState(startPatient);
  const [exam, setExam] = useState("");
  const [triedToBook, setTriedToBook] = useState(false);

  function book() {
    setTriedToBook(true);
    if (!patient || !exam) return;
    onBook({ patient, exam });
  }

  return (
    <Card title="Book appointment" border="border-2 border-teal">
      <div className="rounded-xl bg-teal-soft px-4 py-3 text-[17px] font-bold text-teal-dark">
        {dayLabel} at {time}
      </div>

      <PatientPicker
        patient={patient}
        onPick={setPatient}
        error={triedToBook && !patient ? "Choose a patient." : ""}
      />

      <div className="flex flex-col gap-1.5">
        <SelectField
          id="booking-exam"
          label="Exam"
          placeholder="Choose an exam"
          options={exams.map((e) => e.name)}
          value={exam}
          onChange={setExam}
        />
        {triedToBook && !exam && <div className="text-[15px] font-semibold text-owed">Choose an exam.</div>}
      </div>

      <div className="flex flex-wrap gap-3 pt-1">
        <button
          type="button"
          onClick={book}
          className="min-h-14 flex-[1_1_180px] cursor-pointer rounded-xl bg-teal px-5 text-lg font-bold text-white hover:bg-teal-dark"
        >
          Book appointment
        </button>
        <button
          type="button"
          onClick={onCancel}
          className="min-h-14 flex-[1_1_120px] cursor-pointer rounded-xl border-2 border-line bg-white px-5 text-lg font-bold text-ink hover:border-teal"
        >
          Cancel
        </button>
      </div>
    </Card>
  );
}
