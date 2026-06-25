import React from "react";
import ChatScreen from "./ChatScreen.jsx";

export default function MessengerScreen({ participants, otherName, otherColor, ...player }) {
  return (
    <ChatScreen
      frameClass="xc-fb"
      participants={participants}
      {...player}
      renderHeader={() => (
        <div className="xc-header">
          <div
            className="w-9 h-9 rounded-full flex items-center justify-center"
            style={{ backgroundColor: otherColor }}
          >
            🙂
          </div>
          <div>
            <div className="font-semibold text-[15px] leading-tight">{otherName}</div>
            <div className="text-[11px] opacity-80">
              {player.typingSender ? "typing…" : "Active now"}
            </div>
          </div>
        </div>
      )}
      renderMeta={(m, sender, isMe, status, formatTime) => (
        <div className="xc-meta" style={{ justifyContent: isMe ? "flex-end" : "flex-start" }}>
          <span>{m.timestamp || formatTime(m)}</span>
          {isMe && status === "read" && (
            <span
              className="xc-seen-avatar"
              style={{ backgroundColor: otherColor }}
              title="Seen"
            />
          )}
        </div>
      )}
      renderComposer={() => (
        <div className="xc-composer flex items-center gap-2 text-sm">
          <span>📷</span>
          <div className="flex-1 bg-[#2b2b30] rounded-full h-8 px-3 flex items-center text-[#9a9aac]">
            Aa
          </div>
          <span className="px-1">👍</span>
        </div>
      )}
    />
  );
}
