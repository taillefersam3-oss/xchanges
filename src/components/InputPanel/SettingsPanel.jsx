import React from "react";

export default function SettingsPanel({ settings, setSettings, t }) {
  const set = (patch) => setSettings((s) => ({ ...s, ...patch }));

  return (
    <div>
      <h2 className="text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400 mb-2">
        {t.settings}
      </h2>
      <div className="grid grid-cols-2 gap-3 text-sm">
        <label className="flex flex-col gap-1">
          <span className="text-xs text-slate-500 dark:text-slate-400">{t.animSpeed}</span>
          <select
            value={settings.speed}
            onChange={(e) => set({ speed: e.target.value })}
            className="border border-slate-200 dark:border-slate-700 rounded px-2 py-1 bg-transparent outline-none"
          >
            <option value="slow">Slow</option>
            <option value="normal">Normal</option>
            <option value="fast">Fast</option>
            <option value="instant">Instant</option>
          </select>
        </label>

        <label className="flex flex-col gap-1">
          <span className="text-xs text-slate-500 dark:text-slate-400">{t.uiLanguage}</span>
          <select
            value={settings.lang}
            onChange={(e) => set({ lang: e.target.value })}
            className="border border-slate-200 dark:border-slate-700 rounded px-2 py-1 bg-transparent outline-none"
          >
            <option value="en">English</option>
            <option value="fr">Français</option>
          </select>
        </label>

        <label className="flex flex-col gap-1 col-span-2">
          <span className="text-xs text-slate-500 dark:text-slate-400">{t.chatDate}</span>
          <input
            type="datetime-local"
            value={settings.chatDate}
            onChange={(e) => set({ chatDate: e.target.value })}
            className="border border-slate-200 dark:border-slate-700 rounded px-2 py-1 bg-transparent outline-none"
          />
        </label>

        <label className="flex items-center gap-2 col-span-2">
          <input
            type="checkbox"
            checked={settings.sound}
            onChange={(e) => set({ sound: e.target.checked })}
          />
          <span>{t.sound}</span>
        </label>
      </div>
    </div>
  );
}
