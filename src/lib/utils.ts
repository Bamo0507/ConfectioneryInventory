import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/** Format a number as Guatemalan Quetzales */
export function formatCurrency(amount: number): string {
  return amount.toLocaleString("es-GT", {
    style: "currency",
    currency: "GTQ",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
}

/** Format a date string to DD/MM/YYYY */
export function formatDate(dateStr: string): string {
  return new Date(dateStr).toLocaleDateString("es-GT");
}

/** Format a date string to DD/MM/YYYY HH:MM */
export function formatDateTime(dateStr: string): string {
  return new Date(dateStr).toLocaleString("es-GT", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}
