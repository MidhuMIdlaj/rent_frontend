import React from "react";
import { Bell, Plus, Search, Menu } from "lucide-react";
import { HeaderProps } from "../../types";
import { T } from "../../theme";
import { NAV } from "../../data/nav";
import { Btn } from "../ui";

export const Header: React.FC<HeaderProps> = ({ setOpen, page }) => {
  const pageLabel = NAV.flatMap((g) => g.items).find((i) => i.id === page)?.label ?? page;

  return (
    <header
      style={{ background: "rgba(8,15,30,0.9)", borderBottom: `1px solid ${T.border}`, backdropFilter: "blur(16px)" }}
      className="fixed top-0 left-0 lg:left-56 right-0 h-14 z-20 flex items-center px-4 sm:px-6 gap-3"
    >
      {/* Mobile hamburger */}
      <button
        onClick={() => setOpen(true)}
        className="lg:hidden flex-shrink-0 w-8 h-8 rounded-lg flex items-center justify-center hover:bg-white/5 transition-colors"
        style={{ color: T.textMuted }}
      >
        <Menu className="w-5 h-5" />
      </button>

      {/* Desktop search */}
      <div className="hidden sm:block flex-1 max-w-xs relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4" style={{ color: T.textFaint }} />
        <input
          placeholder="Search..."
          style={{ background: T.bgRaised, border: `1px solid ${T.border}`, color: T.text }}
          className="w-full pl-9 pr-3 py-2 rounded-xl text-sm placeholder-slate-600 focus:outline-none focus:border-blue-800/50 transition-colors"
        />
      </div>

      {/* Mobile page title */}
      <span className="text-sm font-bold text-white sm:hidden flex-1 capitalize">{pageLabel}</span>

      {/* Right actions */}
      <div className="flex items-center gap-2 ml-auto">
        <Btn size="sm" icon={Plus} className="hidden sm:inline-flex">Add</Btn>
        <button
          style={{ background: T.bgRaised, border: `1px solid ${T.border}` }}
          className="relative w-8 h-8 rounded-xl flex items-center justify-center transition-colors hover:border-blue-900/50"
        >
          <Bell className="w-4 h-4" style={{ color: T.textMuted }} />
          <span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 rounded-full" style={{ background: T.red }} />
        </button>
        <div
          className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold"
          style={{ background: `linear-gradient(135deg, ${T.accent}, ${T.purple})`, color: "white" }}
        >A</div>
      </div>
    </header>
  );
};
