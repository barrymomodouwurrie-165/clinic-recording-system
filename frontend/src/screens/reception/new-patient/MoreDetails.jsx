import TextField from "../../../components/TextField";
import SelectField from "../../../components/SelectField";
import { countries } from "../../../data/countries";

export default function MoreDetails({ details, onChange }) {
  const set = (field) => (value) => onChange({ ...details, [field]: value });

  return (
    <div className="flex flex-col gap-4 rounded-2xl bg-grey-soft p-4">
      <TextField
        id="escort"
        label="Escort"
        placeholder="Who came with the patient"
        value={details.escort}
        onChange={set("escort")}
      />
      <TextField
        id="area"
        label="Area"
        placeholder="e.g. Serekunda"
        value={details.area}
        onChange={set("area")}
      />
      <SelectField
        id="nationality"
        label="Nationality"
        placeholder="Choose a country"
        options={countries}
        value={details.nationality}
        onChange={set("nationality")}
      />
    </div>
  );
}
