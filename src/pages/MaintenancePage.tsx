import React, { useState } from "react";
import { Plus, CheckCircle2, Clock, Circle, Star } from "lucide-react";
import { TicketStatus } from "../types";
import { Card, Badge, Btn } from "../components/ui";
import { T } from "../theme";
import { TICKETS } from "../data";

type StatusFilter = "all" | TicketStatus;

export const MaintenancePage: React.FC = () => {
  const [stF, setStF] = useState<StatusFilter>("all");

  const filtered = TICKETS.filter((t) => stF === "all" || t.status === stF);

  return (
    <div className="space-y-4 sm:space-y-5">
      <div className="flex items-start sm:items-center justify-between gap-3 flex-wrap">
        <div>
          <h1 className="text-lg sm:text-xl font-bold text-white">Maintenance</h1>
          <p className="text-sm mt-0.5" style={{ color: T.textMuted }}>Tickets, vendors & work orders</p>
        </div>
        <Btn icon={Plus}>New Ticket</Btn>
      </div>

      {/* Summary stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        {[
          { l: "Open",        v: TICKETS.filter((t) => t.status === "open").length,        c: "#38D1F0", border: "#38D1F0" },
          { l: "In Progress", v: TICKETS.filter((t) => t.status === "in_progress").length, c: T.amber,   border: T.amber   },
          { l: "Resolved",    v: TICKETS.filter((t) => t.status === "resolved").length,    c: T.emerald, border: T.emerald },
          { l: "Urgent",      v: TICKETS.filter((t) => t.pri === "urgent").length,         c: T.red,     border: T.red     },
        ].map((s) => (
          <div
            key={s.l}
            style={{ background: T.bgCard, border: `1px solid ${T.border}`, borderLeft: `3px solid ${s.border}` }}
            className="rounded-2xl p-4"
          >
            <p className="text-2xl font-bold" style={{ color: s.c }}>{s.v}</p>
            <p className="text-xs font-semibold mt-0.5" style={{ color: T.textFaint }}>{s.l}</p>
          </div>
        ))}
      </div>

      {/* Mobile cards */}
      <div className="block sm:hidden space-y-3">
        <div className="flex gap-1.5 overflow-x-auto pb-1">
          {(["all", "open", "in_progress", "resolved"] as StatusFilter[]).map((s) => (
            <button
              key={s}
              onClick={() => setStF(s)}
              style={stF === s
                ? { background: T.accent, color: "white" }
                : { background: T.bgCard, border: `1px solid ${T.border}`, color: T.textMuted }}
              className="px-3 py-1.5 rounded-xl text-xs font-semibold capitalize whitespace-nowrap flex-shrink-0 transition-all"
            >{s.replace("_", " ")}</button>
          ))}
        </div>
        {filtered.map((t) => (
          <div key={t.id} style={{ background: T.bgCard, border: `1px solid ${T.border}` }} className="rounded-2xl p-4">
            <div className="flex items-start gap-3 mb-3">
              <div className="mt-0.5 flex-shrink-0">
                {t.status === "resolved"    ? <CheckCircle2 className="w-4 h-4 text-emerald-400"      /> :
                 t.status === "in_progress" ? <Clock        className="w-4 h-4 text-amber-400"        /> :
                                              <Circle       className="w-4 h-4" style={{ color: "#38D1F0" }} />}
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-bold text-white">{t.title}</p>
                <p className="text-xs mt-0.5" style={{ color: T.textFaint }}>{t.unit} · {t.prop}</p>
              </div>
            </div>
            <div className="flex items-center justify-between">
              <div className="flex gap-1.5">
                <Badge status={t.pri} />
                <span className="text-xs px-2 py-0.5 rounded-full font-medium" style={{ background: T.bgOverlay, color: T.textMuted }}>{t.cat}</span>
              </div>
              {t.rating != null && (
                <div className="flex items-center gap-1">
                  <Star className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
                  <span className="text-xs font-medium" style={{ color: T.textMuted }}>{t.rating}/5</span>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Desktop table */}
      <Card padding={false} className="hidden sm:block">
        <div style={{ borderBottom: `1px solid ${T.border}` }} className="flex flex-wrap items-center gap-2 p-5">
          {(["all", "open", "in_progress", "resolved"] as StatusFilter[]).map((s) => (
            <button
              key={s}
              onClick={() => setStF(s)}
              style={stF === s
                ? { background: T.accent, color: "white" }
                : { background: T.bg, border: `1px solid ${T.border}`, color: T.textMuted }}
              className="px-3 py-1.5 rounded-xl text-xs font-semibold capitalize transition-all"
            >{s.replace("_", " ")}</button>
          ))}
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr style={{ borderBottom: `1px solid ${T.border}` }}>
                {["Ticket", "Location", "Reported By", "Category", "Priority", "Status", "Rating"].map((h) => (
                  <th key={h} className="text-left text-xs font-bold uppercase tracking-wider py-3 px-4" style={{ color: T.textFaint }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.map((t) => (
                <tr key={t.id} style={{ borderBottom: `1px solid ${T.border}50` }} className="hover:bg-white/[0.02] transition-colors cursor-pointer">
                  <td className="py-3.5 px-4">
                    <div className="flex items-center gap-2">
                      {t.status === "resolved"    ? <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 flex-shrink-0"    /> :
                       t.status === "in_progress" ? <Clock        className="w-3.5 h-3.5 text-amber-400 flex-shrink-0"      /> :
                                                    <Circle       className="w-3.5 h-3.5 flex-shrink-0" style={{ color: "#38D1F0" }} />}
                      <div>
                        <p className="text-xs font-mono" style={{ color: T.accent }}>{t.num}</p>
                        <p className="text-sm font-semibold text-white">{t.title}</p>
                      </div>
                    </div>
                  </td>
                  <td className="py-3.5 px-4">
                    <p className="text-sm" style={{ color: T.textMuted }}>{t.unit}</p>
                    <p className="text-xs" style={{ color: T.textFaint }}>{t.prop}</p>
                  </td>
                  <td className="py-3.5 px-4 text-sm" style={{ color: T.textMuted }}>{t.by}</td>
                  <td className="py-3.5 px-4">
                    <span className="text-xs font-medium px-2 py-1 rounded-lg capitalize" style={{ background: T.bgOverlay, color: T.textMuted }}>{t.cat}</span>
                  </td>
                  <td className="py-3.5 px-4"><Badge status={t.pri}    /></td>
                  <td className="py-3.5 px-4"><Badge status={t.status} /></td>
                  <td className="py-3.5 px-4">
                    {t.rating != null ? (
                      <div className="flex items-center gap-1">
                        <Star className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
                        <span className="text-xs font-medium" style={{ color: T.textMuted }}>{t.rating}/5</span>
                      </div>
                    ) : <span className="text-xs" style={{ color: T.textFaint }}>—</span>}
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
