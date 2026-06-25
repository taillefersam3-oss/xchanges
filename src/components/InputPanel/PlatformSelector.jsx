import React from "react";
import { PLATFORMS } from "../../lib/constants.js";

export default function PlatformSelector({ platform, onChange, t }) {
  return (
    <div>
      <h2 className="text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400 mb-2">
        {t.platform}
      </h2>
      <div className="grid grid-cols-5 gap-2">
        {PLATFORMS.map((p) => (
          <button
            key={p.id}
            onClick={() => onChange(p.id)}
            className={
              "flex flex-col items-center gap-1 rounded-xl px-2 py-2 text-xs font-medium border transition " +
              (platform === p.id
                ? "border-indigo-500 bg-indigo-50 dark:bg-indigo-500/10 text-indigo-600 dark:text-indigo-300"
                : "border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-300")
            }
          >
            <span className="text-lg">{p.icon}</span>
            <span className="leading-none">{p.label}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
