import { createContext, useContext } from "react";

export const ClinicDataContext = createContext(null);

export function useClinicData() {
  return useContext(ClinicDataContext);
}
