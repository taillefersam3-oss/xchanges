import React, { useState } from "react";
import WhatsAppScreen from "./WhatsAppScreen.jsx";
import MessengerScreen from "./MessengerScreen.jsx";
import IMessageScreen from "./IMessageScreen.jsx";
import InstagramScreen from "./InstagramScreen.jsx";
import TelegramScreen from "./TelegramScreen.jsx";

const RENDERERS = {
  whatsapp: WhatsAppScreen,
  messenger: MessengerScreen,
  imessage: IMessageScreen,
  instagram: InstagramScreen,
  telegram: TelegramScreen,
};

export default function PreviewPanel({ platform, participants, player, captureRef }) {
  const [tgTheme, setTgTheme] = useState("dark");
  const Renderer = RENDERERS[platform] || WhatsAppScreen;
  const other = participants.find((p) => !p.isMe) || participants[0];

  const formatTime = (m) => {
    const d = new Date();
    return d.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
  };

  return (
    <div className="flex flex-col items-center gap-3 h-full justify-center">
      {platform === "telegram" && (
        <button
          onClick={() => setTgTheme((t) => (t === "dark" ? "light" : "dark"))}
          className="text-xs px-3 py-1 rounded-full border border-slate-300 dark:border-slate-600 text-slate-500 dark:text-slate-300"
        >
          Toggle {tgTheme === "dark" ? "light" : "dark"} theme
        </button>
      )}
      <div ref={captureRef} className="w-full flex justify-center">
        <Renderer
          participants={participants}
          otherName={other?.name}
          otherColor={other?.color}
          theme={tgTheme}
          messages={player.messages}
          visible={player.visible}
          statuses={player.statuses}
          typingSender={player.typingSender}
          formatTime={formatTime}
        />
      </div>
    </div>
  );
}
