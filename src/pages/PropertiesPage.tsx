import React, { useState } from "react";
import { Plus, Search, Building2, MapPin } from "lucide-react";
import { PropertyType } from "../types";
import { Card, Btn } from "../components/ui";
import { T } from "../theme";
import { fmt, pct } from "../utils";
import { PROPERTIES } from "../data";

const TYPE_META: Record<PropertyType, { c: string; bg: string; label: string }> = {
  apartment:  { c: T.accent,  bg: T.accentMuted,               label: "Apartment"  },
  villa:      { c: T.purple,  bg: "rgba(155,109,255,0.12)",     label: "Villa"      },
  commercial: { c: T.amber,   bg: "rgba(245,166,35,0.12)",      label: "Commercial" },
};

const CARD_ACCENTS = [T.accent, T.purple, T.emerald, T.amber, T.red, "#38D1F0"];

type TypeFilter = "all" | PropertyType;

export const PropertiesPage: React.FC = () => {
  const [search, setSearch]  = useState("");
  const [typeF,  setTypeF]   = useState<TypeFilter>("all");

  const filtered = PROPERTIES.filter((p) =>
    (typeF === "all" || p.type === typeF) &&
    (p.name.toLowerCase().includes(search.toLowerCase()) ||
     p.city.toLowerCase().includes(search.toLowerCase()))
  );

  return (
    <div className="space-y-4 sm:space-y-5">
      <div className="flex items-start sm:items-center justify-between gap-3 flex-wrap">
        <div>
          <h1 className="text-lg sm:text-xl font-bold text-white">Properties</h1>
          <p className="text-sm mt-0.5" style={{ color: T.textMuted }}>
            {PROPERTIES.length} properties · {new Set(PROPERTIES.map((p) => p.city)).size} cities
          </p>
        </div>
        <Btn icon={Plus}>Add Property</Btn>
      </div>

      {/* Summary stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        {[
          { l: "Total",      v: "12",     c: T.accent  },
          { l: "Units",      v: "228",    c: T.emerald },
          { l: "Revenue/mo", v: "₹14.2L", c: T.amber   },
          { l: "Vacancy",    v: "4.2%",   c: T.red     },
        ].map((s) => (
          <div key={s.l} style={{ background: T.bgCard, border: `1px solid ${T.border}` }} className="rounded-2xl p-4">
            <p className="text-xs font-semibold uppercase tracking-wider" style={{ color: T.textFaint }}>{s.l}</p>
            <p className="text-xl font-bold mt-1" style={{ color: s.c }}>{s.v}</p>
          </div>
        ))}
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4" style={{ color: T.textFaint }} />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by name or city..."
            style={{ background: T.bgCard, border: `1px solid ${T.border}`, color: T.text }}
            className="w-full pl-9 pr-4 py-2.5 rounded-xl text-sm placeholder-slate-600 focus:outline-none"
          />
        </div>
        <div className="flex gap-1.5 flex-wrap">
          {(["all", "apartment", "villa", "commercial"] as TypeFilter[]).map((t) => (
            <button
              key={t}
              onClick={() => setTypeF(t)}
              style={typeF === t
                ? { background: T.accent, color: "white" }
                : { background: T.bgCard, border: `1px solid ${T.border}`, color: T.textMuted }}
              className="px-3 py-2 rounded-xl text-xs font-semibold capitalize transition-all hover:opacity-90"
            >
              {t === "all" ? "All" : t}
            </button>
          ))}
        </div>
      </div>

      {/* Property cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
        {filtered.map((p, i) => {
          const o      = pct(p.occupied, p.total);
          const tc     = TYPE_META[p.type] ?? TYPE_META.apartment;
          const accent = CARD_ACCENTS[i % CARD_ACCENTS.length];
          return (
            <div
              key={p.id}
              style={{ background: T.bgCard, border: `1px solid ${T.border}`, boxShadow: `inset 0 1px 0 rgba(255,255,255,0.03)` }}
              className="rounded-2xl overflow-hidden hover:border-blue-900/40 transition-all duration-300 cursor-pointer group"
            >
              <div className="h-1.5 w-full" style={{ background: `linear-gradient(90deg, ${accent}, ${accent}40)` }} />
              <div className="p-4 sm:p-5">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0" style={{ background: accent + "15" }}>
                      <Building2 className="w-4 h-4" style={{ color: accent }} />
                    </div>
                    <div>
                      <h3 className="text-sm font-bold text-white group-hover:text-blue-300 transition-colors leading-tight">{p.name}</h3>
                      <div className="flex items-center gap-1 text-xs mt-0.5" style={{ color: T.textFaint }}>
                        <MapPin className="w-3 h-3" />{p.city}, {p.state}
                      </div>
                    </div>
                  </div>
                  <span className="text-xs font-semibold px-2.5 py-1 rounded-full capitalize flex-shrink-0" style={{ background: tc.bg, color: tc.c }}>
                    {tc.label}
                  </span>
                </div>

                <div className="mb-4">
                  <div className="flex justify-between text-xs mb-1.5">
                    <span style={{ color: T.textMuted }}>Occupancy</span>
                    <span className="font-bold text-white">{p.occupied}/{p.total} · {o}%</span>
                  </div>
                  <div className="w-full h-1.5 rounded-full overflow-hidden" style={{ background: T.bgOverlay }}>
                    <div className="h-full rounded-full" style={{ width: `${o}%`, background: `linear-gradient(90deg, ${accent}, ${accent}90)` }} />
                  </div>
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-xs" style={{ color: T.textFaint }}>Monthly Revenue</p>
                    <p className="text-sm font-bold text-white">{fmt(p.revenue)}</p>
                  </div>
                  <div className="flex gap-1 flex-wrap justify-end">
                    {p.amenities.slice(0, 2).map((a) => (
                      <span key={a} className="text-[10px] font-medium px-1.5 py-0.5 rounded-lg" style={{ background: T.bgOverlay, color: T.textMuted }}>{a}</span>
                    ))}
                    {p.amenities.length > 2 && (
                      <span className="text-[10px] font-medium px-1.5 py-0.5 rounded-lg" style={{ background: T.bgOverlay, color: T.textFaint }}>
                        +{p.amenities.length - 2}
                      </span>
                    )}
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
