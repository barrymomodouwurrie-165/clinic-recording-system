export const roleHomes = {
  reception: "/reception",
  doctor: "/doctor",
  admin: "/reception",
};

export const roles = {
  reception: { title: "Reception", color: "bg-role-reception" },
  doctor: { title: "Doctor", color: "bg-role-doctor" },
  admin: { title: "Admin", color: "bg-role-admin" },
};

export const menus = {
  reception: [
    { id: "home", label: "Home", icon: "home", to: "/reception" },
    { id: "patients", label: "Patients", icon: "patients", to: "/patients" },
    { id: "appointments", label: "Appointments", icon: "appointments", to: "/appointments" },
    { id: "money", label: "Money today", icon: "payments", to: "/money-today" },
    { id: "expenses", label: "Expenses", icon: "expenses", to: "/reception/expenses" },
    { id: "week", label: "Weekly record", icon: "reports", to: "/weekly-record" },
  ],
  doctor: [
    { id: "home", label: "My patients", icon: "home", to: "/doctor" },
    { id: "patients", label: "Find a patient", icon: "patients", to: "/patients" },
  ],
  admin: [
    { id: "home", label: "Clinic today", icon: "home", to: "/reception" },
    { id: "expenses", label: "Expenses", icon: "expenses", to: "/expenses" },
    { id: "reports", label: "Reports", icon: "reports", to: "/reports" },
    { id: "import", label: "Import Excel", icon: "import", to: "/import" },
    { id: "settings", label: "Settings", icon: "settings", to: "/settings" },
  ],
};
