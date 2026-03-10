import React from "react";
import { Zap } from "lucide-react";
import { PlaceholderProps } from "../types";
import { T } from "../theme";

export const Placeholder: React.FC<PlaceholderProps> = ({ title }) => (
  <div className="flex items-center justify-center h-64">
    <div className="text-center">
      <div
        className="w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-4"
        style={{ background: T.accentMuted }}
      >
        <Zap className="w-7 h-7" style={{ color: T.accent }} />
      </div>
      <h2 className="text-lg font-bold text-white">{title}</h2>
      <p className="text-sm mt-1" style={{ color: T.textMuted }}>Coming soon</p>
    </div>
  </div>
);
