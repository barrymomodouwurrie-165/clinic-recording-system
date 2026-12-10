import { Link } from "react-router-dom";
import Icon from "../../../components/Icon";

const actions = [
  { label: "Patient arrived", hint: "Find them and check in", icon: "check", to: "/patients", main: true },
  { label: "New patient", hint: "First time at the clinic", icon: "addPerson", to: "/patients/new" },
  { label: "Book appointment", hint: "For another day or time", icon: "addAppointment", to: "/appointments" },
];

export default function QuickActions() {
  return (
    <section
      aria-label="Quick actions"
      className="grid grid-cols-[repeat(auto-fit,minmax(220px,1fr))] gap-3.5"
    >
      {actions.map((a) => (
        <Link
          key={a.label}
          to={a.to}
          className={`flex min-h-24 items-center gap-4 rounded-2xl px-[22px] no-underline ${
            a.main
              ? "bg-teal text-white hover:bg-teal-dark"
              : "border-2 border-line bg-white text-ink hover:border-teal"
          }`}
        >
          <Icon name={a.icon} size={34} className={a.main ? "" : "text-teal"} />
          <span>
            <span className="block text-xl font-bold">{a.label}</span>
            <span className={`text-sm ${a.main ? "text-[#d3ece6]" : "text-muted"}`}>{a.hint}</span>
          </span>
        </Link>
      ))}
    </section>
  );
}
