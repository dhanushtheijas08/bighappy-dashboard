import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";
import { compareAsc, isValid, parseISO } from "date-fns";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export const formatNumber = (value: number) =>
  new Intl.NumberFormat("en-US").format(value);

export const percentageFinder = (val1: number, val2: number) =>
  ((val1 / val2) * 100).toFixed(1);
export const formatCurrency = (value: number) =>
  new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(value);

export const sortDateRange = (
  from: string,
  to: string,
): { from: string; to: string } => {
  const fromDate = parseISO(from);
  const toDate = parseISO(to);

  if (isValid(fromDate) && isValid(toDate)) {
    if (compareAsc(fromDate, toDate) <= 0) {
      return { from, to };
    }
    return { from: to, to: from };
  }

  if (from <= to) {
    return { from, to };
  }
  return { from: to, to: from };
};
