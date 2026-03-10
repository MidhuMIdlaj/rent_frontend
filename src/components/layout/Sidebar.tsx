import React from "react";
import { Building, Settings, LogOut, X } from "lucide-react";
import { SidebarProps } from "../../types";
import { T } from "../../theme";
import { NAV } from "../../data/nav";
import { cx } from "../../utils";

export const Sidebar: React.FC<SidebarProps> = ({ page, setPage, open, setOpen }) => {
  const content = (
    <div className="flex flex-col h-full">
      {/* Logo */}
      <div style={{ borderBottom: `1px solid ${T.border}` }} className="flex items-center justify-between px-5 py-4 flex-shrink-0">
        <div className="flex items-center gap-3">
          <div
            className="w-8 h-8 rounded-xl flex items-center justify-center flex-shrink-0"
            style={{ background: `linear-gradient(135deg, #4F8EFF, #3B6EE0)`, boxShadow: `0 4px 16px ${T.accentGlow}` }}
          >
            <Building className="w-4 h-4 text-white" />
          </div>
          <div>
            <p className="text-sm font-bold text-white leading-tight">PropSaaS</p>
            <p className="text-[10px]" style={{ color: T.textFaint }}>Management Platform</p>
          </div>
        </div>
        <button onClick={() => setOpen(false)} className="lg:hidden text-slate-400 hover:text-white p-1">
          <X className="w-4 h-4" />
        </button>
      </div>

      {/* Nav */}
      <nav
        className="flex-1 overflow-y-auto px-3 py-4 space-y-5"
        style={{ scrollbarWidth: "none", msOverflowStyle: "none" } as React.CSSProperties}
      >
        {NAV.map(({ group, items }) => (
          <div key={group}>
            <p className="text-[10px] font-bold uppercase tracking-widest px-2 mb-2" style={{ color: T.textFaint }}>
              {group}
            </p>
            <div className="space-y-0.5">
              {items.map(({ id, icon: Icon, label }) => {
                const active = page === id;
                return (
                  <button
                    key={id}
                    onClick={() => { setPage(id); setOpen(false); }}
                    style={active ? { background: T.accentMuted, border: `1px solid rgba(79,142,255,0.2)`, color: T.accent } : {}}
                    className={cx(
                      "w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-150",
                      active ? "" : "border border-transparent hover:bg-white/[0.04] hover:border-white/5 text-slate-400 hover:text-white"
                    )}
                  >
                    <Icon className="w-4 h-4 flex-shrink-0" />
                    <span className="flex-1 text-left">{label}</span>
                    {active && <div className="w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ background: T.accent }} />}
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </nav>

      {/* Bottom */}
      <div style={{ borderTop: `1px solid ${T.border}` }} className="p-3 space-y-1 flex-shrink-0">
        <button
          onClick={() => { setPage("settings"); setOpen(false); }}
          style={page === "settings" ? { background: T.accentMuted, color: T.accent } : {}}
          className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-slate-400 hover:text-white hover:bg-white/[0.04] transition-all"
        >
          <Settings className="w-4 h-4" />Settings
        </button>
        <div
          style={{ background: T.bgOverlay, border: `1px solid ${T.border}` }}
          className="flex items-center gap-3 px-3 py-2.5 rounded-xl mt-2"
        >
          <div
            className="w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0"
            style={{ background: `linear-gradient(135deg, ${T.accent}, #9B6DFF)`, color: "white" }}
          >AP</div>
          <div className="flex-1 min-w-0">
            <p className="text-xs font-bold text-white truncate">Admin User</p>
            <p className="text-[10px]" style={{ color: T.textFaint }}>Owner</p>
          </div>
          <LogOut className="w-3.5 h-3.5 flex-shrink-0 cursor-pointer transition-colors" style={{ color: T.textFaint }} />
        </div>
      </div>
    </div>
  );

  return (
    <>
      {/* Mobile overlay */}
      {open && (
        <div
          className="fixed inset-0 z-40 lg:hidden"
          style={{ background: "rgba(8,15,30,0.8)", backdropFilter: "blur(4px)" }}
          onClick={() => setOpen(false)}
        />
      )}

      {/* Desktop sidebar */}
      <aside
        style={{ background: T.bg, borderRight: `1px solid ${T.border}` }}
        className="hidden lg:flex flex-col fixed left-0 top-0 h-full w-56 z-30"
      >
        {content}
      </aside>

      {/* Mobile drawer */}
      <aside
        style={{
          background: T.bg,
          borderRight: `1px solid ${T.border}`,
          transform: open ? "translateX(0)" : "translateX(-100%)",
          transition: "transform 0.3s cubic-bezier(0.4,0,0.2,1)",
        }}
        className="flex flex-col fixed left-0 top-0 h-full w-64 z-50 lg:hidden"
      >
        {content}
      </aside>
    </>
  );
};
