import React, { useState, useRef, useEffect, useMemo } from "react";
import InputPanel from "./components/InputPanel/index.jsx";
import PreviewPanel from "./components/PreviewPanel/index.jsx";
import { useAudio } from "./hooks/useAudio.js";
import { useConversationPlayer } from "./hooks/useConversationPlayer.js";
import { useExport } from "./hooks/useExport.js";
import { STRINGS, AVATAR_COLORS, AVATAR_EMOJIS, uid } from "./lib/constants.js";

const SOUND_KEY = {
  whatsapp: "whatsapp",
  messenger: "messenger",
  imessage: "imessage_receive",
  instagram: "instagram",
  telegram: "telegram",
};

function defaultParticipants() {
  return [
    { id: uid(), name: "You", color: AVATAR_COLORS[0], emoji: AVATAR_EMOJIS[0], isMe: true },
    { id: uid(), name: "Alex", color: AVATAR_COLORS[1], emoji: AVATAR_EMOJIS[1], isMe: false },
  ];
}

function defaultMessages(participants) {
  const [me, them] = participants;
  return [
    { id: uid(), senderId: them.id, text: "Hey! Are we still on for tonight?", type: "text", timestamp: "" },
    { id: uid(), senderId: me.id, text: "Yes! 8pm works great 🙌", type: "text", timestamp: "" },
    { id: uid(), senderId: them.id, text: "Perfect, see you then!", type: "text", timestamp: "" },
  ];
}

export default function App() {
  const [platform, setPlatform] = useState("whatsapp");
  const [participants, setParticipants] = useState(defaultParticipants);
  const [messages, setMessages] = useState(() => defaultMessages(participants));
  const [settings, setSettings] = useState({
    speed: "normal",
    sound: true,
    lang: "en",
    chatDate: "",
  });
  const [darkMode, setDarkMode] = useState(true);
  const [pendingPlatform, setPendingPlatform] = useState(null);

  const t = STRINGS[settings.lang];
  const captureRef = useRef(null);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", darkMode);
  }, [darkMode]);

  const { play: playSound } = useAudio(settings.sound);

  const player = useConversationPlayer({
    messages,
    speed: settings.speed,
    soundKey: SOUND_KEY[platform],
    onSound: playSound,
  });

  const { screenshot, exportJson, importJson } = useExport();

  const handlePlatformChange = (next) => {
    if (next === platform) return;
    if (messages.length > 0) {
      setPendingPlatform(next);
    } else {
      setPlatform(next);
    }
  };

  const confirmPlatformChange = () => {
    setPlatform(pendingPlatform);
    setMessages([]);
    player.reset();
    setPendingPlatform(null);
  };

  const handleGenerate = () => player.play();

  const handleScreenshot = () => screenshot(captureRef.current, `xchanges-${platform}.png`);

  const handleExportJson = () =>
    exportJson({ platform, participants, messages, settings }, `xchanges-${platform}.json`);

  const handleImportJson = async (file) => {
    try {
      const data = await importJson(file);
      if (data.platform) setPlatform(data.platform);
      if (data.participants) setParticipants(data.participants);
      if (data.messages) setMessages(data.messages);
      if (data.settings) setSettings((s) => ({ ...s, ...data.settings }));
      player.reset();
    } catch (e) {
      alert("Invalid JSON file.");
    }
  };

  const playerProps = useMemo(
    () => ({
      messages,
      visible: player.visible,
      statuses: player.statuses,
      typingSender: player.typingSender,
    }),
    [messages, player.visible, player.statuses, player.typingSender]
  );

  return (
    <div className="min-h-screen flex flex-col">
      <header className="flex items-center justify-between px-5 py-3 border-b border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800">
        <div className="flex items-baseline gap-2">
          <h1 className="text-xl font-extrabold text-indigo-600 dark:text-indigo-400">Xchanges</h1>
          <span className="text-xs text-slate-500 dark:text-slate-400">{t.tagline}</span>
        </div>
        <div className="flex items-center gap-3">
          <button
            onClick={handleScreenshot}
            className="text-sm font-medium rounded-lg py-1.5 px-3 border border-slate-300 dark:border-slate-600 hover:bg-slate-50 dark:hover:bg-slate-700"
          >
            📸 {t.screenshot}
          </button>
          <label className="flex items-center gap-1 text-sm text-slate-600 dark:text-slate-300">
            <input
              type="checkbox"
              checked={darkMode}
              onChange={(e) => setDarkMode(e.target.checked)}
            />
            {t.darkMode}
          </label>
        </div>
      </header>

      <main className="flex-1 grid grid-cols-1 lg:grid-cols-2 gap-0 overflow-hidden">
        <section className="border-r border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 overflow-hidden">
          <InputPanel
            platform={platform}
            onPlatformChange={handlePlatformChange}
            participants={participants}
            setParticipants={setParticipants}
            messages={messages}
            setMessages={setMessages}
            settings={settings}
            setSettings={setSettings}
            t={t}
            onGenerate={handleGenerate}
            onExportJson={handleExportJson}
            onImportJson={handleImportJson}
          />
        </section>

        <section className="p-6 overflow-y-auto bg-slate-100 dark:bg-slate-900">
          <PreviewPanel
            platform={platform}
            participants={participants}
            player={playerProps}
            captureRef={captureRef}
          />
        </section>
      </main>

      {pendingPlatform && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white dark:bg-slate-800 rounded-xl p-6 max-w-sm shadow-xl">
            <p className="text-sm text-slate-700 dark:text-slate-200 mb-4">{t.confirmReset}</p>
            <div className="flex justify-end gap-2">
              <button
                onClick={() => setPendingPlatform(null)}
                className="text-sm px-3 py-1.5 rounded-lg border border-slate-300 dark:border-slate-600"
              >
                Cancel
              </button>
              <button
                onClick={confirmPlatformChange}
                className="text-sm px-3 py-1.5 rounded-lg bg-indigo-600 text-white"
              >
                {t.reset}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
