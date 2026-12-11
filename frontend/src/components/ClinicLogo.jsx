import logo from "../assets/logo.jpeg";

export default function ClinicLogo({ textClass = "text-white" }) {
  return (
    <div className="flex items-center gap-3">
      <div className="flex size-[46px] shrink-0 items-center justify-center overflow-hidden rounded-[11px] bg-white p-0.5">
        <img src={logo} alt="" className="size-full object-contain" />
      </div>
      <div className={`text-lg font-bold ${textClass}`}>IMI Clinic</div>
    </div>
  );
}
