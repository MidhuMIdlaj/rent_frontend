import React from "react";
import { T } from "../../theme";
import { fmt } from "../../utils";

interface ChartTipProps {
  active?: boolean;
  payload?: { name: string; value: number }[];
  label?: string;
}

export const ChartTip: React.FC<ChartTipProps> = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;
  return (
    <div
      style={{ background: T.bgOverlay, border: `1px solid ${T.border}` }}
      className="rounded-xl p-3 text-xs shadow-2xl"
    >
      <p className="font-semibold mb-2" style={{ color: T.text }}>{label}</p>
      {payload.map((p) => (
        <p key={p.name} style={{ color: T.textMuted }}>
          {p.name}: <span className="font-bold" style={{ color: T.text }}>{fmt(p.value)}</span>
        </p>
      ))}
    </div>
  );
};
