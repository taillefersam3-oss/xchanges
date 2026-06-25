import React from "react";
import ChatScreen from "./ChatScreen.jsx";

export default function IMessageScreen({ participants, otherName, ...player }) {
  return (
    <ChatScreen
      frameClass="xc-im"
      participants={participants}
      {...player}
      renderHeader={() => (
        <div className="xc-header flex-col items-center !flex !flex-col">
          <div className="w-9 h-9 rounded-full bg-slate-300 flex items-center justify-center">🙂</div>
          <div className="font-semibold text-[12px] mt-1">{otherName}</div>
          {player.typingSender && <div className="text-[10px] text-slate-400">typing…</div>}
        </div>
      )}
      renderMeta={(m, sender, isMe, status, formatTime) => (
        <div className={"xc-meta " + (isMe ? "me" : "")}>
          {isMe
            ? status === "read"
              ? "Read"
              : status === "delivered"
              ? "Delivered"
              : "Sent"
            : m.timestamp || formatTime(m)}
        </div>
      )}
      renderComposer={() => (
        <div className="xc-composer flex items-center gap-2 text-sm">
          <span>＋</span>
          <div className="flex-1 border border-[#d8d8dc] rounded-full h-8 px-3 flex items-center text-[#8e8e93]">
            iMessage
          </div>
          <span className="text-blue-500">⬆️</span>
        </div>
      )}
    />
  );
}
