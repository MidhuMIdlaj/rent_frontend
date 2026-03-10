import React from "react";
import { TrendingUp, TrendingDown } from "lucide-react";
import { CardProps, CardHeaderProps, StatCardProps } from "../../types";
import { T } from "../../theme";
import { cx } from "../../utils";

export const Card: React.FC<CardProps> = ({ children, className = "", padding = true, glow = false }) => (
  <div
    style={{
      background: `linear-gradient(145deg, ${T.bgCard}, ${T.bgRaised})`,
      border: `1px solid ${T.border}`,
      boxShadow: glow
        ? `0 0 40px rgba(79,142,255,0.06), inset 0 1px 0 rgba(255,255,255,0.03)`
        : `inset 0 1px 0 rgba(255,255,255,0.03)`,
    }}
    className={cx("rounded-2xl", padding ? "p-5" : "", className)}
  >
    {children}
  </div>
);

export const CardHeader: React.FC<CardHeaderProps> = ({ title, subtitle, action }) => (
  <div className="flex items-start justify-between mb-5">
    <div>
      <h3 className="text-sm font-bold text-white tracking-tight">{title}</h3>
      {subtitle && <p className="text-xs mt-0.5" style={{ color: T.textMuted }}>{subtitle}</p>}
    </div>
    {action}
  </div>
);

export const StatCard: React.FC<StatCardProps> = ({
  title, value, subtitle, icon: Icon, trend, iconColor, iconBg,
}) => (
  <div
    style={{
      background: `linear-gradient(145deg, ${T.bgCard}, ${T.bgRaised})`,
      border: `1px solid ${T.border}`,
      boxShadow: `inset 0 1px 0 rgba(255,255,255,0.03)`,
    }}
    className="rounded-2xl p-4 sm:p-5 hover:border-blue-900/40 transition-all duration-300 group"
  >
    <div className="flex items-start justify-between">
      <div className="flex-1 min-w-0">
        <p className="text-xs font-semibold uppercase tracking-widest" style={{ color: T.textMuted }}>{title}</p>
        <p className="text-xl sm:text-2xl font-bold mt-1.5 truncate" style={{ color: T.text, fontVariantNumeric: "tabular-nums" }}>
          {value}
        </p>
        {subtitle && <p className="text-xs mt-0.5 truncate" style={{ color: T.textFaint }}>{subtitle}</p>}
        {trend && (
          <div className={cx("flex items-center gap-1 mt-1.5 text-xs font-semibold", trend.value >= 0 ? "text-emerald-400" : "text-red-400")}>
            {trend.value >= 0 ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
            {trend.value >= 0 ? "+" : ""}{trend.value}%
            {trend.label && <span className="font-normal ml-1" style={{ color: T.textFaint }}>{trend.label}</span>}
          </div>
        )}
      </div>
      <div
        className="w-10 h-10 sm:w-11 sm:h-11 rounded-xl flex items-center justify-center ml-3 flex-shrink-0 transition-transform duration-300 group-hover:scale-110"
        style={{ background: iconBg }}
      >
        <Icon className="w-4 h-4 sm:w-5 sm:h-5" style={{ color: iconColor }} />
      </div>
    </div>
  </div>
);
