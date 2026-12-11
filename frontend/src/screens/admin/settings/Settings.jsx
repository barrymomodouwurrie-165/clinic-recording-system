import { useState } from "react";
import AppLayout from "../../../components/layout/AppLayout";
import PriceListTab from "./PriceListTab";
import StaffTab from "./StaffTab";
import ListsTab from "./ListsTab";
import BackupsTab from "./BackupsTab";
import { today } from "../../../data/sampleData";

const tabs = [
  { id: "prices", label: "Exam price list", screen: PriceListTab },
  { id: "staff", label: "Staff accounts", screen: StaffTab },
  { id: "lists", label: "Lists and local settings", screen: ListsTab },
  { id: "backups", label: "Backups and audit log", screen: BackupsTab },
];

export default function Settings() {
  const [tab, setTab] = useState("prices");
  const Screen = tabs.find((t) => t.id === tab).screen;

  return (
    <AppLayout active="settings">
      <header>
        <div className="text-base text-muted">{today}</div>
        <h1 className="mt-1 mb-0 text-[32px] font-bold">Settings</h1>
      </header>
      <div role="tablist" aria-label="Settings" className="flex flex-wrap gap-2">
        {tabs.map((t) => {
          const active = t.id === tab;
          return (
            <button
              key={t.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setTab(t.id)}
              className={`min-h-12 cursor-pointer rounded-xl border-2 px-4 text-base font-bold ${
                active ? "border-role-admin bg-role-admin text-white" : "border-line bg-white text-role-admin hover:border-role-admin"
              }`}
            >
              {t.label}
            </button>
          );
        })}
      </div>
      <Screen />
    </AppLayout>
  );
}
