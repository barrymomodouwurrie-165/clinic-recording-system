import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import SignIn from "./screens/signin/SignIn";
import ReceptionHome from "./screens/reception/home/ReceptionHome";
import FindPatient from "./screens/reception/patients/FindPatient";
import NewPatient from "./screens/reception/new-patient/NewPatient";
import PatientProfile from "./screens/reception/profile/PatientProfile";
import TakePayment from "./screens/reception/payment/TakePayment";
import MoneyToday from "./screens/reception/money/MoneyToday";
import Appointments from "./screens/reception/appointments/Appointments";
import ReceptionExpenses from "./screens/reception/expenses/ReceptionExpenses";
import NotBuiltYet from "./screens/NotBuiltYet";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to="/sign-in" replace />} />
        <Route path="/sign-in" element={<SignIn />} />
        <Route path="/reception" element={<ReceptionHome />} />
        <Route path="/patients" element={<FindPatient />} />
        <Route path="/patients/new" element={<NewPatient />} />
        <Route path="/patients/:id" element={<PatientProfile />} />
        <Route path="/payment/:id" element={<TakePayment />} />
        <Route path="/money-today" element={<MoneyToday />} />
        <Route path="/appointments" element={<Appointments />} />
        <Route path="/reception/expenses" element={<ReceptionExpenses />} />

        <Route path="*" element={<NotBuiltYet />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
