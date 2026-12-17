import { addDays, formatDate, parseDate } from "../../../utils/dates";
import { PAID_FROM, totalsByPaidFrom } from "../expenses/expenseRules";

const sum = (list, f) => list.reduce((total, x) => total + f(x), 0);

const WORK_DAYS_AFTER_SATURDAY = [0, 2, 3, 4, 5, 6];

export function weekStart(date) {
  const d = parseDate(date);
  return addDays(d, -((d.getUTCDay() + 1) % 7));
}

export function weekDates(start) {
  return WORK_DAYS_AFTER_SATURDAY.map((days) => formatDate(addDays(start, days)));
}

export function dayTotals(payments, expenses) {
  const collected = sum(payments, (p) => p.amount);
  const doctorFees = sum(payments, (p) => p.consultation);
  const spent = sum(expenses, (e) => e.amount);
  return { collected, doctorFees, income: collected - doctorFees, expenses: spent, leftOver: collected - doctorFees - spent };
}

export function methodTotals(payments, expenses) {
  const spent = totalsByPaidFrom(expenses);
  const doctorFees = sum(payments, (p) => p.consultation);
  return PAID_FROM.map((method) => {
    const cameIn = sum(payments.filter((p) => p.method === method), (p) => p.amount);
    const fees = method === "Cash" ? doctorFees : 0;
    return { method, cameIn, doctorFees: fees, expenses: spent[method], left: cameIn - fees - spent[method] };
  });
}
