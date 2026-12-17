import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import SessionProvider from "./store/SessionProvider";
import ClinicDataProvider from "./store/ClinicDataProvider";
import RequireRole from "./components/layout/RequireRole";
import SignIn from "./screens/signin/SignIn";
import ReceptionHome from "./screens/reception/home/ReceptionHome";
import FindPatient from "./screens/reception/patients/FindPatient";
import NewPatient from "./screens/reception/new-patient/NewPatient";
import PatientProfile from "./screens/reception/profile/PatientProfile";
import TakePayment from "./screens/reception/payment/TakePayment";
import MoneyToday from "./screens/reception/money/MoneyToday";
import Appointments from "./screens/reception/appointments/Appointments";
import ReceptionExpenses from "./screens/reception/expenses/ReceptionExpenses";
import WeeklyRecord from "./screens/reception/week/WeeklyRecord";
import MyPatients from "./screens/doctor/my-patients/MyPatients";
import PatientHistory from "./screens/doctor/history/PatientHistory";
import ScanReport from "./screens/doctor/report/ScanReport";
import PrintReport from "./screens/doctor/report/print/PrintReport";
import AdminExpenses from "./screens/admin/expenses/AdminExpenses";
import Reports from "./screens/admin/reports/Reports";
import Settings from "./screens/admin/settings/Settings";
import ImportExcel from "./screens/admin/import/ImportExcel";
import NotBuiltYet from "./screens/NotBuiltYet";

const frontDesk = ["reception"];
const clinicStaff = ["reception", "doctor"];
const everyone = ["reception", "doctor", "admin"];

function only(roles, screen) {
  return <RequireRole roles={roles}>{screen}</RequireRole>;
}

function App() {
  return (
    <SessionProvider>
      <ClinicDataProvider>
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Navigate to="/sign-in" replace />} />
            <Route path="/sign-in" element={<SignIn />} />
            <Route path="/reception" element={only(["reception", "admin"], <ReceptionHome />)} />
            <Route path="/patients" element={only(clinicStaff, <FindPatient />)} />
            <Route path="/patients/new" element={only(frontDesk, <NewPatient />)} />
            <Route path="/patients/:id/report" element={only(["doctor"], <ScanReport />)} />
            <Route path="/patients/:id/report/print" element={only(["doctor"], <PrintReport />)} />
            <Route path="/patients/:id/history" element={only(clinicStaff, <PatientHistory />)} />
            <Route path="/patients/:id" element={only(frontDesk, <PatientProfile />)} />
            <Route path="/payment/:id" element={only(frontDesk, <TakePayment />)} />
            <Route path="/money-today" element={only(frontDesk, <MoneyToday />)} />
            <Route path="/appointments" element={only(frontDesk, <Appointments />)} />
            <Route path="/doctor" element={only(["doctor"], <MyPatients />)} />
            <Route path="/expenses" element={only(["admin"], <AdminExpenses />)} />
            <Route path="/reports" element={only(["admin"], <Reports />)} />
            <Route path="/settings" element={only(["admin"], <Settings />)} />
            <Route path="/import" element={only(["admin"], <ImportExcel />)} />
            <Route path="/reception/expenses" element={only(frontDesk, <ReceptionExpenses />)} />
            <Route path="/weekly-record" element={only(frontDesk, <WeeklyRecord />)} />

            <Route path="*" element={only(everyone, <NotBuiltYet />)} />
          </Routes>
        </BrowserRouter>
      </ClinicDataProvider>
    </SessionProvider>
  );
}

export default App;
