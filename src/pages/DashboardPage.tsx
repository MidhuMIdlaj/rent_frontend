import React from "react";
import {
  Building2, Users, CreditCard, Wrench, FileText,
  CheckCircle2, Clock, Circle,
} from "lucide-react";
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, BarChart, Bar,
} from "recharts";
import { Card, CardHeader, StatCard, ChartTip, Badge } from "../components/ui";
import { T } from "../theme";
import { fmt } from "../utils";
import { REVENUE_DATA, OCC_DATA, RECENT_PAYS, TICKETS_DASH } from "../data";

export const DashboardPage: React.FC = () => (
  <div className="space-y-4 sm:space-y-5">
    <div>
      <h1 className="text-lg sm:text-xl font-bold text-white">Good morning, Admin 👋</h1>
      <p className="text-sm mt-0.5" style={{ color: T.textMuted }}>Here's your portfolio overview for today.</p>
    </div>

    {/* Stat cards */}
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
      <StatCard title="Properties"   value="12"     subtitle="4 cities"        icon={Building2} trend={{ value: 8,   label: "vs last qtr"   }} iconColor={T.accent}  iconBg={T.accentMuted}             />
      <StatCard title="Tenants"      value="184"    subtitle="96% occupancy"   icon={Users}     trend={{ value: 3.2, label: "this month"     }} iconColor={T.emerald} iconBg="rgba(14,210,163,0.12)"     />
      <StatCard title="Revenue"      value="₹14.2L" subtitle="June collection" icon={CreditCard}trend={{ value: 12,  label: "vs last month"  }} iconColor={T.amber}   iconBg="rgba(245,166,35,0.12)"     />
      <StatCard title="Open Tickets" value="23"     subtitle="5 urgent"        icon={Wrench}    trend={{ value: -8,  label: "vs last week"   }} iconColor={T.red}     iconBg="rgba(255,92,122,0.12)"     />
    </div>

    {/* Charts */}
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
      <Card className="lg:col-span-2" glow>
        <CardHeader title="Revenue Overview" subtitle="Monthly collection vs outstanding" />
        <ResponsiveContainer width="100%" height={180}>
          <AreaChart data={REVENUE_DATA} margin={{ top: 0, right: 0, left: -20, bottom: 0 }}>
            <defs>
              <linearGradient id="g1" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%"  stopColor="#4F8EFF" stopOpacity={0.3} />
                <stop offset="95%" stopColor="#4F8EFF" stopOpacity={0}   />
              </linearGradient>
              <linearGradient id="g2" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%"  stopColor="#F5A623" stopOpacity={0.25} />
                <stop offset="95%" stopColor="#F5A623" stopOpacity={0}    />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(99,147,255,0.06)" />
            <XAxis dataKey="month" tick={{ fill: T.textFaint, fontSize: 10 }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fill: T.textFaint, fontSize: 10 }} axisLine={false} tickLine={false} tickFormatter={(v) => `₹${(v / 1000).toFixed(0)}K`} />
            <Tooltip content={<ChartTip />} />
            <Area type="monotone" dataKey="collected"   name="Collected"   stroke="#4F8EFF" strokeWidth={2.5} fill="url(#g1)" />
            <Area type="monotone" dataKey="outstanding" name="Outstanding" stroke="#F5A623" strokeWidth={2}   fill="url(#g2)" />
          </AreaChart>
        </ResponsiveContainer>
      </Card>

      <Card>
        <CardHeader title="Occupancy" />
        <ResponsiveContainer width="100%" height={180}>
          <BarChart data={OCC_DATA} layout="vertical" barSize={7} margin={{ left: 0, right: 10 }}>
            <XAxis type="number" tick={{ fill: T.textFaint, fontSize: 9 }} axisLine={false} tickLine={false} />
            <YAxis type="category" dataKey="name" tick={{ fill: T.textMuted, fontSize: 9 }} axisLine={false} tickLine={false} width={55} />
            <Tooltip content={<ChartTip />} />
            <Bar dataKey="occupied" name="Occupied" fill="#4F8EFF"               radius={[0, 4, 4, 0]} />
            <Bar dataKey="vacant"   name="Vacant"   fill="rgba(99,147,255,0.1)"  radius={[0, 4, 4, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </Card>
    </div>

    {/* Lists */}
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
      <Card padding={false}>
        <div className="p-4 sm:p-5 pb-3"><CardHeader title="Recent Payments" /></div>
        <div>
          {RECENT_PAYS.map((p) => (
            <div
              key={p.id}
              style={{ borderTop: `1px solid ${T.border}` }}
              className="flex items-center gap-3 px-4 sm:px-5 py-3 hover:bg-white/[0.02] transition-colors cursor-pointer"
            >
              <div
                className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0"
                style={{ background: `linear-gradient(135deg, ${T.accent}25, ${T.purple}20)`, color: T.accent }}
              >{p.tenant.charAt(0)}</div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-semibold text-white truncate">{p.tenant}</p>
                <p className="text-xs" style={{ color: T.textFaint }}>{p.unit} · {p.date}</p>
              </div>
              <div className="text-right flex-shrink-0">
                <p className="text-sm font-bold text-white mb-0.5">{fmt(p.amount)}</p>
                <Badge status={p.status} />
              </div>
            </div>
          ))}
        </div>
      </Card>

      <Card padding={false}>
        <div className="p-4 sm:p-5 pb-3"><CardHeader title="Maintenance Tickets" /></div>
        <div>
          {TICKETS_DASH.map((t) => (
            <div
              key={t.id}
              style={{ borderTop: `1px solid ${T.border}` }}
              className="flex items-start gap-3 px-4 sm:px-5 py-3 hover:bg-white/[0.02] transition-colors cursor-pointer"
            >
              <div className="mt-0.5 flex-shrink-0">
                {t.status === "resolved"    ? <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                 : t.status === "in_progress" ? <Clock        className="w-4 h-4 text-amber-400"   />
                 : <Circle className="w-4 h-4" style={{ color: T.textFaint }} />}
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-white">{t.title}</p>
                <p className="text-xs" style={{ color: T.textFaint }}>{t.unit}</p>
              </div>
              <div className="flex flex-col items-end gap-1 flex-shrink-0">
                <Badge status={t.priority} />
                <Badge status={t.status}   />
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>

    {/* Quick actions */}
    <Card>
      <CardHeader title="Quick Actions" />
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {[
          { icon: Building2,  label: "Add Property",  color: T.accent,  bg: T.accentMuted              },
          { icon: Users,      label: "Add Tenant",    color: T.emerald, bg: "rgba(14,210,163,0.1)"     },
          { icon: FileText,   label: "Create Lease",  color: T.purple,  bg: "rgba(155,109,255,0.1)"    },
          { icon: CreditCard, label: "New Invoice",   color: T.amber,   bg: "rgba(245,166,35,0.1)"     },
        ].map(({ icon: Icon, label, color, bg }) => (
          <button
            key={label}
            style={{ background: bg, border: `1px solid ${color}20` }}
            className="flex flex-col items-center gap-2.5 p-4 rounded-2xl hover:opacity-90 active:scale-95 transition-all group"
          >
            <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: color + "20" }}>
              <Icon className="w-5 h-5 transition-transform duration-200 group-hover:scale-110" style={{ color }} />
            </div>
            <span className="text-xs font-semibold text-center leading-tight" style={{ color: T.textMuted }}>{label}</span>
          </button>
        ))}
      </div>
    </Card>
  </div>
);
