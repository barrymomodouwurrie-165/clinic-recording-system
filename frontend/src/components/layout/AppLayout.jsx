import Sidebar from "./Sidebar";
import { useSession } from "../../store/session";
import { useClinicData } from "../../store/clinicData";

export default function AppLayout({ active, children }) {
  const { user } = useSession();
  const { waitingCount } = useClinicData();
  const badges = user.role === "doctor" ? {} : { home: waitingCount };

  return (
    <div className="flex min-h-screen flex-col bg-page lg:flex-row">
      <aside className="w-full lg:w-[232px] lg:shrink-0 print:hidden">
        <Sidebar role={user.role} active={active} user={user.name} badges={badges} />
      </aside>
      <main className="flex min-w-0 flex-1 flex-col gap-[22px] px-5 py-6 sm:px-8 sm:py-7">
        {children}
      </main>
    </div>
  );
}
