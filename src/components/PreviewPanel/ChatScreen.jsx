import React from "react";
import { AnimatePresence } from "framer-motion";
import MessageBubble from "./MessageBubble.jsx";
import TypingIndicator from "./TypingIndicator.jsx";

/**
 * Generic chat-screen shell shared by every platform renderer.
 * Platform-specific look comes from `frameClass` (scoped CSS in platforms.css)
 * and the `renderHeader` / `renderComposer` / `renderMeta` render-prop slots.
 */
export default function ChatScreen({
  frameClass,
  participants,
  messages,
  visible,
  statuses,
  typingSender,
  renderHeader,
  renderComposer,
  renderMeta,
  formatTime,
}) {
  const byId = Object.fromEntries(participants.map((p) => [p.id, p]));
  const shown = messages.filter((m) => visible.includes(m.id));
  const typingPerson = typingSender ? byId[typingSender] : null;

  return (
    <div className={`xc-phone ${frameClass}`} id="xc-capture-target">
      {renderHeader()}
      <div className="xc-msgs">
        <AnimatePresence initial={false}>
          {shown.map((m) => {
            const sender = byId[m.senderId];
            const isMe = !!sender?.isMe;
            return (
              <MessageBubble
                key={m.id}
                message={m}
                isMe={isMe}
                avatar={
                  !isMe ? (
                    <div
                      className="w-6 h-6 rounded-full flex items-center justify-center text-[11px] mr-1 shrink-0 self-end"
                      style={{ backgroundColor: sender?.color }}
                    >
                      {sender?.emoji}
                    </div>
                  ) : null
                }
                status={statuses[m.id]}
                renderMeta={(status) =>
                  renderMeta(m, sender, isMe, status, formatTime)
                }
              />
            );
          })}
          {typingPerson && <TypingIndicator key="typing" label={`${typingPerson.name} is typing`} />}
        </AnimatePresence>
      </div>
      {renderComposer()}
    </div>
  );
}
