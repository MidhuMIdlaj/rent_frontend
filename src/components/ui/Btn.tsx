import React from "react";
import { BtnProps } from "../../types";
import { T } from "../../theme";
import { cx } from "../../utils";

const SIZES = { sm: "px-3 py-1.5 text-xs", md: "px-4 py-2 text-sm", lg: "px-5 py-2.5 text-sm" };

export const Btn: React.FC<BtnProps> = ({
  children, variant = "primary", size = "md", icon: Icon, onClick, className = "",
}) => {
  const base = "inline-flex items-center gap-2 font-semibold rounded-xl transition-all duration-200 active:scale-95";

  if (variant === "primary") return (
    <button
      onClick={onClick}
      style={{ background: `linear-gradient(135deg, #4F8EFF, #3B6EE0)`, boxShadow: `0 4px 20px ${T.accentGlow}` }}
      className={cx(base, "text-white hover:opacity-90", SIZES[size], className)}
    >
      {Icon && <Icon className="w-4 h-4 flex-shrink-0" />}
      {children}
    </button>
  );

  if (variant === "secondary") return (
    <button
      onClick={onClick}
      style={{ background: T.bgOverlay, border: `1px solid ${T.border}` }}
      className={cx(base, "text-slate-300 hover:text-white", SIZES[size], className)}
    >
      {Icon && <Icon className="w-4 h-4 flex-shrink-0" />}
      {children}
    </button>
  );

  return (
    <button
      onClick={onClick}
      className={cx(base, "text-slate-400 hover:text-white", SIZES[size], className)}
    >
      {Icon && <Icon className="w-4 h-4 flex-shrink-0" />}
      {children}
    </button>
  );
};
