import SelectField from "../../../components/SelectField";
import { useClinicData } from "../../../store/clinicData";

export default function ExamChooser({ chosen, onChange, error }) {
  const { examList } = useClinicData();
  const options = examList.map((e) => e.name).filter((name) => !chosen.includes(name));

  return (
    <div className="flex flex-col gap-3 rounded-xl bg-white p-4 text-ink">
      <div className="flex flex-col">
        <strong className="text-[17px]">Walk-in patient — choose the exam</strong>
        <span className="text-[15px] text-muted">Reception will charge for the exams you choose.</span>
      </div>

      {chosen.length > 0 && (
        <ul className="m-0 flex list-none flex-col gap-2 p-0">
          {chosen.map((name) => (
            <li key={name} className="flex items-center justify-between gap-3 rounded-xl bg-doctor-soft px-4 py-2">
              <strong className="text-[17px] text-doctor-dark">{name}</strong>
              <button
                type="button"
                onClick={() => onChange(chosen.filter((n) => n !== name))}
                className="min-h-11 cursor-pointer rounded-xl border-2 border-line bg-white px-4 text-[15px] font-bold text-owed hover:border-owed"
              >
                Remove
              </button>
            </li>
          ))}
        </ul>
      )}

      <SelectField
        id="doctor-exam"
        label={chosen.length > 0 ? "Add another exam" : "Exam"}
        placeholder="Choose an exam"
        options={options}
        value=""
        onChange={(name) => name && onChange([...chosen, name])}
        error={error}
      />
    </div>
  );
}
