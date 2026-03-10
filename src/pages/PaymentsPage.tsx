import React, { useState } from "react";
import { Plus, Download, CheckCircle2, Clock, AlertCircle, TrendingUp } from "lucide-react";
import { InvoiceStatus } from "../types";
import { Card, Badge, Btn } from "../components/ui";
import { T } from "../theme";
import { fmt } from "../utils";
import { INVOICES } from "../data";

type StatusFilter = "all" | InvoiceStatus;

export const PaymentsPage: React.FC = () => {
  const [stF, setStF] = useState<StatusFilter>("all");

  const filtered    = INVOICES.filter((i) => stF === "all" || i.status === stF);
  const collected   = INVOICES.filter((i) => i.status === "paid").reduce((s, i) => s + i.paid, 0);
  const outstanding = INVOICES.filter((i) => i.status !== "paid").reduce((s, i) => s + i.balance, 0);

  return (
    <div className="space-y-4 sm:space-y-5">
      <div className="flex items-start sm:items-center justify-between gap-3 flex-wrap">
        <div>
          <h1 className="text-lg sm:text-xl font-bold text-white">Payments</h1>
          <p className="text-sm mt-0.5" style={{ color: T.textMuted }}>Invoices, collections & history</p>
        </div>
        <div className="flex gap-2">
          <Btn variant="secondary" icon={Download} size="md">Export</Btn>
          <Btn icon={Plus}>Invoice</Btn>
        </div>
      </div>

      {/* Summary stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        {[
          { l: "Collected",       v: fmt(collected),                                              c: T.emerald, bg: "rgba(14,210,163,0.1)",  I: CheckCircle2 },
          { l: "Outstanding",     v: fmt(outstanding),                                            c: T.amber,   bg: "rgba(245,166,35,0.1)",  I: Clock        },
          { l: "Overdue",         v: `${INVOICES.filter((i) => i.status === "overdue").length} inv`, c: T.red,     bg: "rgba(255,92,122,0.1)", I: AlertCircle  },
          { l: "Collection Rate", v: "78%",                                                       c: T.accent,  bg: T.accentMuted,           I: TrendingUp   },
        ].map((s) => (
          <div key={s.l} style={{ background: T.bgCard, border: `1px solid ${T.border}` }} className="rounded-2xl p-4 flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0" style={{ background: s.bg }}>
              <s.I className="w-4 h-4" style={{ color: s.c }} />
            </div>
            <div className="min-w-0">
              <p className="text-sm font-bold text-white truncate">{s.v}</p>
              <p className="text-xs font-medium" style={{ color: T.textFaint }}>{s.l}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Mobile invoice cards */}
      <div className="block sm:hidden space-y-2">
        <div className="flex gap-1.5 pb-1 overflow-x-auto">
          {(["all", "pending", "paid", "overdue", "partial"] as StatusFilter[]).map((s) => (
            <button
              key={s}
              onClick={() => setStF(s)}
              style={stF === s
                ? { background: T.accent, color: "white" }
                : { background: T.bgCard, border: `1px solid ${T.border}`, color: T.textMuted }}
              className="px-3 py-1.5 rounded-xl text-xs font-semibold capitalize transition-all whitespace-nowrap flex-shrink-0"
            >{s}</button>
          ))}
        </div>
        {filtered.map((inv) => (
          <div key={inv.id} style={{ background: T.bgCard, border: `1px solid ${T.border}` }} className="rounded-2xl p-4">
            <div className="flex items-start justify-between mb-2">
              <div>
                <p className="text-xs font-mono font-semibold" style={{ color: T.accent }}>{inv.num}</p>
                <p className="text-sm font-bold text-white mt-0.5">{inv.tenant}</p>
                <p className="text-xs" style={{ color: T.textFaint }}>{inv.unit} · {inv.prop}</p>
              </div>
              <Badge status={inv.status} />
            </div>
            <div className="flex items-center justify-between mt-3 pt-3" style={{ borderTop: `1px solid ${T.border}` }}>
              <div>
                <p className="text-xs" style={{ color: T.textFaint }}>Due {inv.due}</p>
                {inv.balance > 0 && inv.balance < inv.total && (
                  <p className="text-xs font-medium text-amber-400">Balance: {fmt(inv.balance)}</p>
                )}
              </div>
              <p className="text-base font-bold text-white">{fmt(inv.total)}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Desktop table */}
      <Card padding={false} className="hidden sm:block">
        <div style={{ borderBottom: `1px solid ${T.border}` }} className="flex flex-wrap items-center gap-2 p-5">
          <span className="text-sm font-bold text-white">Invoices</span>
          <div className="flex gap-1 ml-auto flex-wrap">
            {(["all", "pending", "paid", "overdue", "partial"] as StatusFilter[]).map((s) => (
              <button
                key={s}
                onClick={() => setStF(s)}
                style={stF === s
                  ? { background: T.accentMuted, color: T.accent, border: `1px solid rgba(79,142,255,0.3)` }
                  : { color: T.textFaint }}
                className="px-2.5 py-1.5 rounded-xl text-xs font-semibold capitalize transition-all hover:text-white"
              >{s}</button>
            ))}
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr style={{ borderBottom: `1px solid ${T.border}` }}>
                {["Invoice", "Tenant / Unit", "Due Date", "Amount", "Status", ""].map((h) => (
                  <th key={h} className="text-left text-xs font-bold uppercase tracking-wider py-3 px-4" style={{ color: T.textFaint }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.map((inv) => (
                <tr key={inv.id} style={{ borderBottom: `1px solid ${T.border}50` }} className="hover:bg-white/[0.02] transition-colors cursor-pointer">
                  <td className="py-3.5 px-4">
                    <p className="text-xs font-mono font-semibold" style={{ color: T.accent }}>{inv.num}</p>
                    <p className="text-xs mt-0.5" style={{ color: T.textFaint }}>{inv.month}</p>
                  </td>
                  <td className="py-3.5 px-4">
                    <p className="text-sm font-semibold text-white">{inv.tenant}</p>
                    <p className="text-xs" style={{ color: T.textFaint }}>{inv.unit} · {inv.prop}</p>
                  </td>
                  <td className="py-3.5 px-4 text-sm" style={{ color: T.textMuted }}>{inv.due}</td>
                  <td className="py-3.5 px-4">
                    <p className="text-sm font-bold text-white">{fmt(inv.total)}</p>
                    {inv.balance > 0 && inv.balance < inv.total && (
                      <p className="text-xs text-amber-400">Due: {fmt(inv.balance)}</p>
                    )}
                  </td>
                  <td className="py-3.5 px-4"><Badge status={inv.status} /></td>
                  <td className="py-3.5 px-4">
                    <div className="flex items-center gap-1">
                      <button className="text-xs px-2 py-1 rounded-lg hover:bg-white/5 transition-colors font-medium" style={{ color: T.accent }}>View</button>
                      <button className="hover:text-white p-1 transition-colors" style={{ color: T.textFaint }}><Download className="w-3.5 h-3.5" /></button>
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
