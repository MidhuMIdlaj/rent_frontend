import {
  LayoutDashboard, BarChart3,
  Building2, Users, FileText,
  CreditCard,
  Wrench, ParkingSquare, Package, FolderOpen,
  Bot,
} from "lucide-react";
import { NavGroup } from "../types";

export const NAV: NavGroup[] = [
  {
    group: "Overview",
    items: [
      { id: "dashboard", icon: LayoutDashboard, label: "Dashboard" },
      { id: "analytics", icon: BarChart3,        label: "Analytics"  },
    ],
  },
  {
    group: "Property",
    items: [
      { id: "properties", icon: Building2, label: "Properties" },
      { id: "tenants",    icon: Users,     label: "Tenants"    },
      { id: "leases",     icon: FileText,  label: "Leases"     },
    ],
  },
  {
    group: "Finance",
    items: [
      { id: "payments", icon: CreditCard, label: "Payments" },
    ],
  },
  {
    group: "Operations",
    items: [
      { id: "maintenance", icon: Wrench,       label: "Maintenance" },
      { id: "parking",     icon: ParkingSquare, label: "Parking"     },
      { id: "inventory",   icon: Package,       label: "Inventory"   },
      { id: "documents",   icon: FolderOpen,    label: "Documents"   },
    ],
  },
  {
    group: "Smart",
    items: [
      { id: "ai", icon: Bot, label: "AI Features" },
    ],
  },
];
