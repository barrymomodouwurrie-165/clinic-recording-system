import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Icon from "../Icon";
import ClinicLogo from "../ClinicLogo";
import { menus, roles } from "../../config/menus";
import { useSession } from "../../store/session";

export default function Sidebar({ role, active, user, badges = {} }) {
  const roleInfo = roles[role];
  const { signOut } = useSession();
  const navigate = useNavigate();

  const [error, setError] = useState("");

  async function handleSignOut() {
    try {
      await signOut();
      navigate("/sign-in");
    } catch {
      setError("You are still signed in. Check the internet and try again.");
    }
  }

  return (
    <nav
      aria-label="Main"
      className="flex min-h-full flex-col lg:h-full gap-6 bg-menu px-3.5 py-5 text-menu-text lg:min-h-screen"
    >
      <div className="px-2">
        <ClinicLogo />
      </div>

      <div className={`rounded-xl px-3.5 py-3 ${roleInfo.color}`}>
        <div className="text-xs font-bold uppercase tracking-widest text-[#cfe0db]">
          {roleInfo.title}
        </div>
        <div className="mt-0.5 text-[17px] font-bold text-white">{user}</div>
      </div>

      <ul className="flex flex-col gap-1.5">
        {menus[role].map((item) => {
          const isActive = item.id === active;
          const badge = badges[item.id];
          return (
            <li key={item.id}>
              <Link
                to={item.to}
                aria-current={isActive ? "page" : undefined}
                className={`flex min-h-13.5 items-center gap-3.5 rounded-xl px-3.5 text-[17px] no-underline ${
                  isActive
                    ? "bg-white font-bold text-menu"
                    : "font-medium text-menu-text hover:bg-white/10"
                }`}
              >
                <Icon name={item.icon} />
                <span className="flex-1">{item.label}</span>
                {badge > 0 && (
                  <span className="flex h-6.5 min-w-6.5 items-center justify-center rounded-full bg-badge px-1.5 text-sm font-bold text-white">
                    {badge}
                  </span>
                )}
              </Link>
            </li>
          );
        })}
      </ul>

      <div className="mt-auto flex flex-col gap-2.5">
        <div className="flex items-center gap-2 px-3 text-[13px] text-[#b9d0ca]">
          <span className="size-2.25 shrink-0 rounded-full bg-[#4ade80]" />
          Everything is saved
        </div>
        {error && (
          <div role="alert" className="rounded-xl bg-owed-soft px-3 py-2 text-sm font-semibold text-owed">
            {error}
          </div>
        )}
        <button
          type="button"
          onClick={handleSignOut}
          className="flex min-h-12.5 cursor-pointer items-center gap-3 rounded-xl border border-menu-border bg-transparent px-3.5 text-base font-semibold text-menu-text hover:bg-white/10"
        >
          <Icon name="signOut" size={20} />
          Sign out
        </button>
      </div>
    </nav>
  );
}
