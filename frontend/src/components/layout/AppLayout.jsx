import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import Sidebar from "./Sidebar";
import Icon from "../Icon";
import ClinicLogo from "../ClinicLogo";
import { useSession } from "../../store/session";
import { useClinicData } from "../../store/clinicData";

export default function AppLayout({ active, children }) {
  const { user } = useSession();
  const { waitingCount } = useClinicData();
  const badges = user.role === "doctor" ? {} : { home: waitingCount };
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();
  const [lastPath, setLastPath] = useState(location.pathname);
  const totalBadge = Object.values(badges).reduce((sum, n) => sum + (n || 0), 0);

  if (lastPath !== location.pathname) {
    setLastPath(location.pathname);
    setMenuOpen(false);
  }

  useEffect(() => {
    if (!menuOpen) return;
    function handleKey(e) {
      if (e.key === "Escape") setMenuOpen(false);
    }
    document.addEventListener("keydown", handleKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", handleKey);
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  return (
    <div className="flex min-h-screen flex-col bg-page lg:flex-row">
      <header className="sticky top-0 z-30 flex min-h-16 items-center justify-between gap-3 bg-menu px-4 py-2.5 shadow-md lg:hidden print:hidden">
        <ClinicLogo />
        <button
          type="button"
          onClick={() => setMenuOpen(true)}
          aria-label="Open menu"
          aria-expanded={menuOpen}
          aria-controls="main-menu"
          className="relative flex size-12 cursor-pointer items-center justify-center rounded-xl border border-menu-border bg-transparent text-white hover:bg-white/10"
        >
          <Icon name="menu" size={26} />
          {totalBadge > 0 && (
            <span className="absolute -top-1.5 -right-1.5 flex h-5.5 min-w-5.5 items-center justify-center rounded-full bg-badge px-1 text-xs font-bold text-white">
              {totalBadge}
            </span>
          )}
        </button>
      </header>

      <div
        onClick={() => setMenuOpen(false)}
        aria-hidden="true"
        className={`fixed inset-0 z-40 bg-black/50 transition-opacity lg:hidden print:hidden ${
          menuOpen ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
      />

      <aside
        id="main-menu"
        className={`fixed inset-y-0 left-0 z-50 w-72 max-w-[85vw] overflow-y-auto transition-transform duration-200 lg:static lg:z-auto lg:w-58 lg:max-w-none lg:shrink-0 lg:translate-x-0 lg:overflow-visible print:hidden ${
          menuOpen ? "translate-x-0 shadow-2xl" : "-translate-x-full"
        }`}
      >
        <button
          type="button"
          onClick={() => setMenuOpen(false)}
          aria-label="Close menu"
          className="absolute top-4 right-3 z-10 flex size-11 cursor-pointer items-center justify-center rounded-xl bg-transparent text-menu-text hover:bg-white/10 lg:hidden"
        >
          <Icon name="close" size={24} />
        </button>
        <Sidebar role={user.role} active={active} user={user.name} badges={badges} />
      </aside>

      <main className="flex min-w-0 flex-1 flex-col gap-5.5 px-5 py-6 sm:px-8 sm:py-7">
        {children}
      </main>
    </div>
  );
}
