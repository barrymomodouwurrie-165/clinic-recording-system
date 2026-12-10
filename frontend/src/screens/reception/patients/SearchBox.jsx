import Icon from "../../../components/Icon";

export default function SearchBox({ value, onChange }) {
  return (
    <div className="relative">
      <label htmlFor="patient-search" className="sr-only">
        Search by name, phone or clinic number
      </label>
      <Icon
        name="search"
        size={26}
        className="pointer-events-none absolute top-1/2 left-5 -translate-y-1/2 text-muted"
      />
      <input
        id="patient-search"
        type="search"
        autoFocus
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Name, phone or clinic number"
        className="min-h-[68px] w-full rounded-2xl border-2 border-line bg-white pr-5 pl-15 text-xl text-ink outline-none placeholder:text-muted focus:border-teal"
      />
    </div>
  );
}
