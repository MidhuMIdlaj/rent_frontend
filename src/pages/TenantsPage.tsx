import React, { useState } from "react";
import { Plus, Search, Users, Shield, ShieldCheck, ShieldX } from "lucide-react";
import { RiskLevel } from "../types";
import { Card, Badge, Btn } from "../components/ui";
import { T } from "../theme";
import { cx, initials } from "../utils";
import { TENANTS } from "../data";

type RiskFilter = "all" | RiskLevel;

const riskIcon = (r: RiskLevel) =>
  r === "low"  ? <ShieldCheck className="w-4 h-4 text-emerald-400" /> :
  r === "high" ? <ShieldX     className="w-4 h-4 text-red-400"     /> :
                 <Shield      className="w-4 h-4 text-amber-400"   />;

export const TenantsPage: React.FC = () => {
  const [search, setSearch] = useState("");
  const [riskF,  setRiskF]  = useState<RiskFilter>("all");

  const filtered = TENANTS.filter((t) =>
    (riskF === "all" || t.risk === riskF) &&
    (t.name.toLowerCase().includes(search.toLowerCase()) ||
     t.email.toLowerCase().includes(search.toLowerCase()))
  );

  return (
    <div className="space-y-4 sm:space-y-5">
      <div className="flex items-start sm:items-center justify-between gap-3 flex-wrap">
        <div>
          <h1 className="text-lg sm:text-xl font-bold text-white">Tenants</h1>
          <p className="text-sm mt-0.5" style={{ color: T.textMuted }}>{TENANTS.length} registered tenants</p>
        </div>
        <Btn icon={Plus}>Add Tenant</Btn>
      </div>

      {/* Summary stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        {[
          { l: "Total",     v: TENANTS.length,                                    c: T.accent,  bg: T.accentMuted,           I: Users      },
          { l: "Verified",  v: TENANTS.filter((t) => t.police === "approved").length, c: T.emerald, bg: "rgba(14,210,163,0.1)",   I: ShieldCheck },
          { l: "Pending",   v: TENANTS.filter((t) => t.police === "pending").length,  c: T.amber,   bg: "rgba(245,166,35,0.1)",   I: Shield     },
          { l: "High Risk", v: TENANTS.filter((t) => t.risk === "high").length,       c: T.red,     bg: "rgba(255,92,122,0.1)",   I: ShieldX    },
        ].map((s) => (
          <div key={s.l} style={{ background: T.bgCard, border: `1px solid ${T.border}` }} className="rounded-2xl p-4 flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0" style={{ background: s.bg }}>
              <s.I className="w-4 h-4" style={{ color: s.c }} />
            </div>
            <div>
              <p className="text-xl font-bold text-white">{s.v}</p>
              <p className="text-xs font-medium" style={{ color: T.textFaint }}>{s.l}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Mobile cards */}
      <div className="block sm:hidden space-y-3">
        <div className="flex gap-2 flex-wrap">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4" style={{ color: T.textFaint }} />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search..."
              style={{ background: T.bgCard, border: `1px solid ${T.border}`, color: T.text }}
              className="w-full pl-9 pr-3 py-2.5 rounded-xl text-sm placeholder-slate-600 focus:outline-none"
            />
          </div>
        </div>
        {filtered.map((t) => (
          <div key={t.id} style={{ background: T.bgCard, border: `1px solid ${T.border}` }} className="rounded-2xl p-4">
            <div className="flex items-center gap-3 mb-3">
              <div
                className="w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0"
                style={{ background: `linear-gradient(135deg, ${T.accent}25, ${T.purple}20)`, color: T.accent }}
              >{initials(t.name)}</div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-bold text-white">{t.name}</p>
                <p className="text-xs truncate" style={{ color: T.textFaint }}>{t.email}</p>
              </div>
              {riskIcon(t.risk)}
            </div>
            <div className="grid grid-cols-2 gap-2 text-xs">
              <div style={{ background: T.bgOverlay }} className="rounded-lg p-2">
                <p style={{ color: T.textFaint }}>Occupation</p>
                <p className="font-medium text-white mt-0.5">{t.occupation}</p>
              </div>
              <div style={{ background: T.bgOverlay }} className="rounded-lg p-2">
                <p style={{ color: T.textFaint }}>Verification</p>
                <div className="mt-0.5"><Badge status={t.police} /></div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Desktop table */}
      <Card padding={false} className="hidden sm:block">
        <div style={{ borderBottom: `1px solid ${T.border}` }} className="flex flex-wrap items-center gap-3 p-5">
          <div className="relative flex-1 max-w-xs">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4" style={{ color: T.textFaint }} />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search tenants..."
              style={{ background: T.bg, border: `1px solid ${T.border}`, color: T.text }}
              className="w-full pl-9 pr-4 py-2 rounded-xl text-sm placeholder-slate-600 focus:outline-none"
            />
          </div>
          <div className="flex gap-1.5">
            {(["all", "low", "medium", "high"] as RiskFilter[]).map((r) => (
              <button
                key={r}
                onClick={() => setRiskF(r)}
                style={riskF === r
                  ? { background: T.accent, color: "white" }
                  : { background: T.bg, border: `1px solid ${T.border}`, color: T.textMuted }}
                className="px-3 py-1.5 rounded-xl text-xs font-semibold capitalize transition-all"
              >
                {r === "all" ? "All" : `${r} risk`}
              </button>
            ))}
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr style={{ borderBottom: `1px solid ${T.border}` }}>
                {["Tenant", "Phone", "Occupation", "Verification", "Risk Score"].map((h) => (
                  <th key={h} className="text-left text-xs font-bold uppercase tracking-wider py-3 px-4" style={{ color: T.textFaint }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.map((t) => (
                <tr key={t.id} style={{ borderBottom: `1px solid ${T.border}50` }} className="hover:bg-white/[0.02] transition-colors cursor-pointer">
                  <td className="py-3.5 px-4">
                    <div className="flex items-center gap-3">
                      <div
                        className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0"
                        style={{ background: `linear-gradient(135deg, ${T.accent}20, ${T.purple}15)`, color: T.accent }}
                      >{initials(t.name)}</div>
                      <div>
                        <p className="text-sm font-semibold text-white">{t.name}</p>
                        <p className="text-xs" style={{ color: T.textFaint }}>{t.email}</p>
                      </div>
                    </div>
                  </td>
                  <td className="py-3.5 px-4 text-sm font-mono" style={{ color: T.textMuted }}>{t.phone}</td>
                  <td className="py-3.5 px-4">
                    <p className="text-sm" style={{ color: T.textMuted }}>{t.occupation}</p>
                    <p className="text-xs" style={{ color: T.textFaint }}>{t.employer}</p>
                  </td>
                  <td className="py-3.5 px-4"><Badge status={t.police} /></td>
                  <td className="py-3.5 px-4">
                    <div className="flex items-center gap-2">
                      {riskIcon(t.risk)}
                      <span className="text-xs font-medium capitalize" style={{ color: T.textMuted }}>{t.risk}</span>
                      <span className="text-xs" style={{ color: T.textFaint }}>({t.score})</span>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
};
