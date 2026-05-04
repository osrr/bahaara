import countryList from "react-select-country-list";
import type { SelectOption } from "./types";

export const languageLevelOptions: SelectOption[] = [
  { value: "BASIC", label: "Basic" },
  { value: "CONVERSATIONAL", label: "Conversational" },
  { value: "PROFESSIONAL", label: "Professional" },
  { value: "NATIVE", label: "Native" },
];

export const SkillLevel = {
  BEGINNER: "Beginner",
  INTERMEDIATE: "Intermediate",
  ADVANCED: "Advanced",
  EXPERT: "Expert",
};

export const COUNTRY_OPTIONS = countryList().getData();
