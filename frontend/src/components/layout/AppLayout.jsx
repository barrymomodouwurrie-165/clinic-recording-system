import Sidebar from "./Sidebar";

export default function AppLayout({ role, active, user, badges, children }) {
  return (
    <div className="flex min-h-screen flex-col bg-page lg:flex-row">
      <aside className="w-full lg:w-[232px] lg:shrink-0">
        <Sidebar role={role} active={active} user={user} badges={badges} />
      </aside>
      <main className="flex min-w-0 flex-1 flex-col gap-[22px] px-5 py-6 sm:px-8 sm:py-7">
        {children}
      </main>
    </div>
  );
}
