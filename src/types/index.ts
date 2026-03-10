import { LucideIcon } from "lucide-react";

// ─── Theme ────────────────────────────────────────────────────────────────────
export interface Theme {
  bg: string;
  bgRaised: string;
  bgOverlay: string;
  bgCard: string;
  border: string;
  borderHover: string;
  accent: string;
  accentSoft: string;
  accentGlow: string;
  accentMuted: string;
  emerald: string;
  amber: string;
  red: string;
  purple: string;
  text: string;
  textMuted: string;
  textFaint: string;
}

// ─── Navigation ───────────────────────────────────────────────────────────────
export type PageId =
  | "dashboard" | "analytics"
  | "properties" | "tenants" | "leases"
  | "payments"
  | "maintenance" | "parking" | "inventory" | "documents"
  | "ai" | "settings";

export interface NavItem {
  id: PageId;
  icon: LucideIcon;
  label: string;
}

export interface NavGroup {
  group: string;
  items: NavItem[];
}

// ─── Domain models ────────────────────────────────────────────────────────────
export type PropertyType = "apartment" | "villa" | "commercial";

export interface Property {
  id: string;
  name: string;
  city: string;
  state: string;
  type: PropertyType;
  total: number;
  occupied: number;
  revenue: number;
  amenities: string[];
}

export type RiskLevel = "low" | "medium" | "high";
export type PoliceStatus = "approved" | "pending" | "submitted" | "rejected";

export interface Tenant {
  id: string;
  name: string;
  email: string;
  phone: string;
  occupation: string;
  employer: string;
  police: PoliceStatus;
  risk: RiskLevel;
  score: number;
}

export type InvoiceStatus = "paid" | "overdue" | "pending" | "partial" | "cancelled";

export interface Invoice {
  id: string;
  num: string;
  tenant: string;
  unit: string;
  prop: string;
  month: string;
  due: string;
  total: number;
  paid: number;
  balance: number;
  status: InvoiceStatus;
}

export type TicketPriority = "low" | "medium" | "high" | "urgent";
export type TicketStatus = "open" | "in_progress" | "resolved" | "closed";

export interface Ticket {
  id: string;
  num: string;
  prop: string;
  unit: string;
  by: string;
  title: string;
  cat: string;
  pri: TicketPriority;
  status: TicketStatus;
  date: string;
  vendor?: string;
  rating?: number;
}

// ─── Chart data ───────────────────────────────────────────────────────────────
export interface RevenueDataPoint {
  month: string;
  collected: number;
  outstanding: number;
}

export interface OccupancyDataPoint {
  name: string;
  occupied: number;
  vacant: number;
}

export interface RecentPayment {
  id: string;
  tenant: string;
  unit: string;
  amount: number;
  date: string;
  status: InvoiceStatus;
}

export interface DashboardTicket {
  id: string;
  title: string;
  unit: string;
  priority: TicketPriority;
  status: TicketStatus;
}

// ─── Component prop types ─────────────────────────────────────────────────────
export type StatusKey = string;

export type BtnVariant = "primary" | "secondary" | "ghost";
export type BtnSize = "sm" | "md" | "lg";

export interface BtnProps {
  children: React.ReactNode;
  variant?: BtnVariant;
  size?: BtnSize;
  icon?: LucideIcon;
  onClick?: () => void;
  className?: string;
}

export interface BadgeProps {
  status: StatusKey;
  label?: string;
}

export interface CardProps {
  children: React.ReactNode;
  className?: string;
  padding?: boolean;
  glow?: boolean;
}

export interface CardHeaderProps {
  title: string;
  subtitle?: string;
  action?: React.ReactNode;
}

export interface StatCardProps {
  title: string;
  value: string;
  subtitle?: string;
  icon: LucideIcon;
  trend?: { value: number; label?: string };
  iconColor: string;
  iconBg: string;
}

export interface SidebarProps {
  page: PageId;
  setPage: (page: PageId) => void;
  open: boolean;
  setOpen: (open: boolean) => void;
}

export interface HeaderProps {
  setOpen: (open: boolean) => void;
  page: PageId;
}

export interface BottomNavProps {
  page: PageId;
  setPage: (page: PageId) => void;
}

export interface LoginPageProps {
  onLogin: () => void;
}

export interface PlaceholderProps {
  title: string;
}
