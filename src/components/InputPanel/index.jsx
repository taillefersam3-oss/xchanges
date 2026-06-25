import React, { useRef } from "react";
import PlatformSelector from "./PlatformSelector.jsx";
import ParticipantsManager from "./ParticipantsManager.jsx";
import MessageBuilder from "./MessageBuilder.jsx";
import SettingsPanel from "./SettingsPanel.jsx";

export default function InputPanel({
  platform,
  onPlatformChange,
  participants,
  setParticipants,
  messages,
  setMessages,
  settings,
  setSettings,
  t,
  onGenerate,
  onExportJson,
  onImportJson,
}) {
  const fileRef = useRef(null);

  return (
    <div className="flex flex-col gap-6 p-4 overflow-y-auto h-full">
      <PlatformSelector platform={platform} onChange={onPlatformChange} t={t} />
      <ParticipantsManager participants={participants} setParticipants={setParticipants} t={t} />
      <MessageBuilder
        messages={messages}
        setMessages={setMessages}
        participants={participants}
        t={t}
      />
      <SettingsPanel settings={settings} setSettings={setSettings} t={t} />

      <div className="sticky bottom-0 bg-inherit pt-2 flex flex-wrap gap-2 border-t border-slate-200 dark:border-slate-700">
        <button
          onClick={onGenerate}
          className="flex-1 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold rounded-lg py-2 px-4"
        >
          ▶ {t.generate}
        </button>
        <button
          onClick={onExportJson}
          className="text-sm font-medium rounded-lg py-2 px-3 border border-slate-300 dark:border-slate-600 hover:bg-slate-50 dark:hover:bg-slate-800"
        >
          {t.exportJson}
        </button>
        <button
          onClick={() => fileRef.current?.click()}
          className="text-sm font-medium rounded-lg py-2 px-3 border border-slate-300 dark:border-slate-600 hover:bg-slate-50 dark:hover:bg-slate-800"
        >
          {t.importJson}
        </button>
        <input
          ref={fileRef}
          type="file"
          accept="application/json"
          className="hidden"
          onChange={(e) => {
            const file = e.target.files?.[0];
            if (file) onImportJson(file);
            e.target.value = "";
          }}
        />
      </div>
    </div>
  );
}
