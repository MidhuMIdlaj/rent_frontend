import { Theme } from "../types";

export const T: Theme = {
  bg: "#080F1E",
  bgRaised: "#0D1830",
  bgOverlay: "#132040",
  bgCard: "#0F1E35",
  border: "rgba(99,147,255,0.1)",
  borderHover: "rgba(99,147,255,0.2)",
  accent: "#4F8EFF",
  accentSoft: "#3B7BFF",
  accentGlow: "rgba(79,142,255,0.25)",
  accentMuted: "rgba(79,142,255,0.12)",
  emerald: "#0ED2A3",
  amber: "#F5A623",
  red: "#FF5C7A",
  purple: "#9B6DFF",
  text: "#E2EEFF",
  textMuted: "#6B87A8",
  textFaint: "#3A5270",
};

export const STATUS_COLORS: Record<string, string> = {
  vacant: "#0ED2A3", occupied: "#4F8EFF", maintenance: "#F5A623", reserved: "#9B6DFF",
  active: "#0ED2A3", expired: "#6B87A8", terminated: "#FF5C7A", pending: "#F5A623",
  paid: "#0ED2A3", overdue: "#FF5C7A", partial: "#F5A623", cancelled: "#6B87A8",
  open: "#38D1F0", in_progress: "#F5A623", resolved: "#0ED2A3", closed: "#6B87A8",
  low: "#6B87A8", medium: "#F5A623", high: "#F5793A", urgent: "#FF5C7A",
  approved: "#0ED2A3", submitted: "#4F8EFF", rejected: "#FF5C7A",
};
