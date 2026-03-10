import React, { useState } from "react";
import { Building, Mail, Lock, Eye, EyeOff, ArrowRight } from "lucide-react";
import { LoginPageProps } from "../types";
import { T } from "../theme";

export const LoginPage: React.FC<LoginPageProps> = ({ onLogin }) => {
  const [form,   setForm]   = useState({ email: "admin@propsaas.com", password: "password" });
  const [showPw, setShowPw] = useState(false);

  return (
    <div className="min-h-screen flex flex-col lg:flex-row" style={{ background: T.bg, fontFamily: "system-ui" }}>
      {/* Left branding panel */}
      <div
        className="hidden lg:flex lg:w-[55%] flex-col justify-between p-12 relative overflow-hidden"
        style={{ background: T.bgRaised, borderRight: `1px solid ${T.border}` }}
      >
        <div className="absolute top-1/3 left-1/4 w-96 h-96 rounded-full blur-3xl pointer-events-none" style={{ background: `${T.accent}08` }} />
        <div className="absolute bottom-1/4 right-1/4 w-72 h-72 rounded-full blur-3xl pointer-events-none" style={{ background: `${T.purple}08` }} />

        <div className="relative z-10 flex items-center gap-3">
          <div
            className="w-10 h-10 rounded-xl flex items-center justify-center"
            style={{ background: `linear-gradient(135deg, ${T.accent}, #3B6EE0)`, boxShadow: `0 4px 24px ${T.accentGlow}` }}
          >
            <Building className="w-5 h-5 text-white" />
          </div>
          <div>
            <p className="text-lg font-bold text-white">PropSaaS</p>
            <p className="text-xs" style={{ color: T.textFaint }}>Property Management</p>
          </div>
        </div>

        <div className="relative z-10">
          <h2 className="text-4xl font-bold text-white leading-tight mb-4">
            Manage your<br />
            <span style={{ color: T.accent }}>entire portfolio</span><br />
            in one place.
          </h2>
          <p className="text-sm leading-relaxed max-w-sm" style={{ color: T.textMuted }}>
            From rent collection to maintenance tracking — PropSaaS gives you complete control over your properties.
          </p>
          <div className="mt-8 grid grid-cols-3 gap-4">
            {[{ v: "2,400+", l: "Properties" }, { v: "₹12Cr+", l: "Collected" }, { v: "98%", l: "Satisfaction" }].map((s) => (
              <div key={s.l} style={{ background: T.bg, border: `1px solid ${T.border}` }} className="rounded-2xl p-4">
                <p className="text-xl font-bold text-white">{s.v}</p>
                <p className="text-xs mt-0.5" style={{ color: T.textFaint }}>{s.l}</p>
              </div>
            ))}
          </div>
        </div>

        <p className="text-xs relative z-10" style={{ color: T.textFaint }}>© 2025 PropSaaS. All rights reserved.</p>
      </div>

      {/* Right form panel */}
      <div className="flex-1 flex items-center justify-center p-6 sm:p-8">
        <div className="w-full max-w-sm">
          <div className="mb-8">
            {/* Mobile logo */}
            <div className="flex items-center gap-2 mb-8 lg:hidden">
              <div
                className="w-8 h-8 rounded-xl flex items-center justify-center"
                style={{ background: `linear-gradient(135deg, ${T.accent}, #3B6EE0)` }}
              ><Building className="w-4 h-4 text-white" /></div>
              <span className="font-bold text-white">PropSaaS</span>
            </div>
            <h1 className="text-2xl font-bold text-white">Welcome back</h1>
            <p className="text-sm mt-1" style={{ color: T.textMuted }}>Sign in to your account to continue</p>
          </div>

          <div className="space-y-4">
            <div>
              <label className="block text-xs font-semibold mb-1.5" style={{ color: T.textMuted }}>Email address</label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4" style={{ color: T.textFaint }} />
                <input
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  style={{ background: T.bgCard, border: `1px solid ${T.border}`, color: T.text }}
                  className="w-full pl-10 pr-4 py-3 rounded-xl text-sm focus:outline-none focus:border-blue-800/50 transition-colors"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold mb-1.5" style={{ color: T.textMuted }}>Password</label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4" style={{ color: T.textFaint }} />
                <input
                  type={showPw ? "text" : "password"}
                  value={form.password}
                  onChange={(e) => setForm({ ...form, password: e.target.value })}
                  style={{ background: T.bgCard, border: `1px solid ${T.border}`, color: T.text }}
                  className="w-full pl-10 pr-10 py-3 rounded-xl text-sm focus:outline-none focus:border-blue-800/50 transition-colors"
                />
                <button
                  onClick={() => setShowPw(!showPw)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 transition-colors"
                  style={{ color: T.textFaint }}
                >
                  {showPw ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <button
              onClick={onLogin}
              style={{ background: `linear-gradient(135deg, ${T.accent}, #3B6EE0)`, boxShadow: `0 4px 24px ${T.accentGlow}` }}
              className="w-full flex items-center justify-center gap-2 py-3 rounded-xl text-sm font-bold text-white hover:opacity-90 active:scale-[0.98] transition-all"
            >
              Sign In <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <p className="text-center text-xs mt-6" style={{ color: T.textFaint }}>Demo credentials pre-filled. Click Sign In.</p>
        </div>
      </div>
    </div>
  );
};
