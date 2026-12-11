import { addDays, parseDate } from "../../../utils/dates";

export const RECEPTION_DAYS = 7;

export function earliestReceptionDate(today) {
  return addDays(parseDate(today), -(RECEPTION_DAYS - 1));
}
