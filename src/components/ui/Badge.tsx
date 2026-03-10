import React from "react";
import { BadgeProps } from "../../types";
import { STATUS_COLORS } from "../../theme";

export const Badge: React.FC<BadgeProps> = ({ status, label }) => {
  const color = STATUS_COLORS[status] ?? "#6B87A8";
  return (
    <span
      style={{ color, background: color + "15", border: `1px solid ${color}25` }}
      className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-semibold capitalize whitespace-nowrap"
    >
      <span className="w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ background: color }} />
      {(label ?? status).replace(/_/g, " ")}
    </span>
  );
};
