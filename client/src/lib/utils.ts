import { CERTIFICATES } from "@/data/certificates";
import { COC_LIST } from "@/data/coc_list";
import { POSITIONS } from "@/data/department_positions";
import { VESSEL_TYPES } from "@/data/ship_types";
import { TRADING_AREAS } from "@/data/trading_areas";
import type { SelectOption } from "@/types";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { getName } from "country-list";
import { ENGINE_TYPES } from "@/data/engine_types";

export const dispatchEscapeKey = (target = document) => {
  const escEvent = new KeyboardEvent("keydown", {
    key: "Escape",
    code: "Escape",
    keyCode: 27,
    which: 27,
    bubbles: true, // Allows the event to "climb up" the DOM tree
    cancelable: true, // Allows preventDefault() to work
  });

  target.dispatchEvent(escEvent);
};

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export const formatDate = (date: string | Date) => {
  return new Date(date).toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  });
};

export const getFullMonthsBetween = (
  startDate: Date | string,
  endDate: Date | string,
): number => {
  const start = new Date(startDate);
  const end = new Date(endDate);

  let months =
    (end.getFullYear() - start.getFullYear()) * 12 +
    (end.getMonth() - start.getMonth());

  if (end.getDate() < start.getDate()) {
    months--;
  }

  return months;
};

export const currentYear = new Date().getFullYear();

export const yearOptions = () => {
  return Array.from({ length: 100 }, (_, i) => {
    const year = currentYear - i;
    return { value: String(year), label: String(year) };
  });
};

export const groupBy = (list: SelectOption[], key: string) => {
  return list.reduce(
    (acc, item) => {
      const group = (item as any)[key] ?? "other";
      if (!acc[group]) acc[group] = [];
      acc[group].push(item);
      return acc;
    },
    {} as Record<string, SelectOption[]>,
  );
};

export const getLabel = (value: string, list: SelectOption[]) => {
  return list.find((o) => o.value === value)?.label ?? value;
};

export const getPositionLabel = (value: string) => getLabel(value, POSITIONS);
export const getVesselTypeLabel = (value: string) =>
  getLabel(value, VESSEL_TYPES);
export const getCocLabel = (value: string) => getLabel(value, COC_LIST);
export const getCertificateLabel = (value: string) =>
  getLabel(value, CERTIFICATES);
export const getTradingAreaLabel = (value: string) =>
  getLabel(value, TRADING_AREAS);
export const getEngineTypeLabel = (value: string) =>
  getLabel(value, ENGINE_TYPES);

export const getSkillLabel = (value: string) => {
  return value
    .split("_")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
    .join(" ");
};

export const positionGroups = Object.entries(
  groupBy(POSITIONS, "category"),
).map(([category, options]) => ({
  label: category.charAt(0).toUpperCase() + category.slice(1),
  options,
}));
export const vesselsGroups = Object.entries(
  groupBy(VESSEL_TYPES, "category"),
).map(([category, options]) => ({
  label: category.charAt(0).toUpperCase() + category.slice(1),
  options,
}));

export const getCountryLabel = (code: string) => getName(code);
