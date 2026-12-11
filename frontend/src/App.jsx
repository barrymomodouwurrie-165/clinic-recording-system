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
import MyPatients from "./screens/doctor/my-patients/MyPatients";
import PatientHistory from "./screens/doctor/history/PatientHistory";
import ScanReport from "./screens/doctor/report/ScanReport";
import NotBuiltYet from "./screens/NotBuiltYet";

const frontDesk = ["reception", "admin"];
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
            <Route path="/reception" element={only(frontDesk, <ReceptionHome />)} />
            <Route path="/patients" element={only(everyone, <FindPatient />)} />
            <Route path="/patients/new" element={only(frontDesk, <NewPatient />)} />
            <Route path="/patients/:id/report" element={only(["doctor"], <ScanReport />)} />
            <Route path="/patients/:id/history" element={only(everyone, <PatientHistory />)} />
            <Route path="/patients/:id" element={only(everyone, <PatientProfile />)} />
            <Route path="/payment/:id" element={only(frontDesk, <TakePayment />)} />
            <Route path="/money-today" element={only(frontDesk, <MoneyToday />)} />
            <Route path="/appointments" element={only(frontDesk, <Appointments />)} />
            <Route path="/doctor" element={only(["doctor"], <MyPatients />)} />
            <Route path="/reception/expenses" element={only(frontDesk, <ReceptionExpenses />)} />

            <Route path="*" element={only(everyone, <NotBuiltYet />)} />
          </Routes>
        </BrowserRouter>
      </ClinicDataProvider>
    </SessionProvider>
  );
}

export default App;
