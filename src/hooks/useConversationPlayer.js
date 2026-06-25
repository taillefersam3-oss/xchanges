import { useState, useRef, useCallback } from "react";
import { ANIMATION_SPEEDS } from "../lib/constants.js";

const sleep = (ms) => new Promise((res) => (window.__xc_timeouts ||= [], window.__xc_timeouts.push(setTimeout(res, ms))));

function typingDuration(text, speedFactor) {
  const base = 450 + Math.min(text.length, 120) * 28;
  return Math.max(280, base) * speedFactor;
}

/**
 * Drives the play/typing/delivery-status sequence for a conversation.
 * Exposes per-message visibility + status so platform renderers stay dumb.
 */
export function useConversationPlayer({ messages, speed, soundKey, onSound }) {
  const [visible, setVisible] = useState([]); // array of message ids shown
  const [statuses, setStatuses] = useState({}); // id -> 'sent'|'delivered'|'read'
  const [typingSender, setTypingSender] = useState(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const tokenRef = useRef(0);

  const stop = useCallback(() => {
    tokenRef.current += 1;
    (window.__xc_timeouts || []).forEach(clearTimeout);
    window.__xc_timeouts = [];
    setIsPlaying(false);
    setTypingSender(null);
  }, []);

  const reset = useCallback(() => {
    stop();
    setVisible([]);
    setStatuses({});
  }, [stop]);

  const play = useCallback(async () => {
    stop();
    const myToken = ++tokenRef.current;
    setVisible([]);
    setStatuses({});
    setIsPlaying(true);

    const speedFactor = ANIMATION_SPEEDS[speed] ?? 1;

    for (const msg of messages) {
      if (tokenRef.current !== myToken) return;

      setTypingSender(msg.senderId);
      await sleep(typingDuration(msg.text || "", speedFactor));
      if (tokenRef.current !== myToken) return;
      setTypingSender(null);

      setVisible((v) => [...v, msg.id]);
      setStatuses((s) => ({ ...s, [msg.id]: "sent" }));
      onSound?.(soundKey);

      await sleep(260 * speedFactor);
      if (tokenRef.current !== myToken) return;
      setStatuses((s) => ({ ...s, [msg.id]: "delivered" }));

      await sleep(380 * speedFactor);
      if (tokenRef.current !== myToken) return;
      setStatuses((s) => ({ ...s, [msg.id]: "read" }));

      await sleep(180 * speedFactor);
    }

    if (tokenRef.current === myToken) setIsPlaying(false);
  }, [messages, speed, soundKey, onSound, stop]);

  return { visible, statuses, typingSender, isPlaying, play, reset, stop };
}
