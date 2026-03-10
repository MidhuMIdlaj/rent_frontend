import React from "react";
import { Home, Building2, Users, CreditCard, Wrench } from "lucide-react";
import { BottomNavProps, NavItem } from "../../types";
import { T } from "../../theme";

const BOTTOM_NAV_ITEMS: NavItem[] = [
  { id: "dashboard",   icon: Home,      label: "Home"       },
  { id: "properties",  icon: Building2, label: "Properties" },
  { id: "tenants",     icon: Users,     label: "Tenants"    },
  { id: "payments",    icon: CreditCard,label: "Payments"   },
  { id: "maintenance", icon: Wrench,    label: "Tickets"    },
];

export const BottomNav: React.FC<BottomNavProps> = ({ page, setPage }) => (
  <nav
    style={{ background: "rgba(8,15,30,0.95)", borderTop: `1px solid ${T.border}`, backdropFilter: "blur(16px)" }}
    className="fixed bottom-0 left-0 right-0 z-30 lg:hidden flex items-center justify-around px-2 py-1.5"
  >
    {BOTTOM_NAV_ITEMS.map(({ id, icon: Icon, label }) => {
      const active = page === id;
      return (
        <button
          key={id}
          onClick={() => setPage(id)}
          className="flex flex-col items-center gap-0.5 px-3 py-1.5 rounded-xl transition-all duration-200 min-w-0 flex-1"
          style={active ? { color: T.accent } : { color: T.textFaint }}
        >
          <div className="relative">
            {active && (
              <div className="absolute inset-0 rounded-full blur-sm" style={{ background: T.accentGlow }} />
            )}
            <Icon className="w-5 h-5 relative z-10" />
          </div>
          <span className="text-[10px] font-semibold">{label}</span>
        </button>
      );
    })}
  </nav>
);
