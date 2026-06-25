import { useRef, useCallback } from "react";

let sharedCtx = null;
function getCtx() {
  if (!sharedCtx) {
    const AC = window.AudioContext || window.webkitAudioContext;
    sharedCtx = new AC();
  }
  if (sharedCtx.state === "suspended") sharedCtx.resume();
  return sharedCtx;
}

function tone(ctx, { freq, start, duration, type = "sine", gain = 0.15, sweepTo }) {
  const osc = ctx.createOscillator();
  const g = ctx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, start);
  if (sweepTo) osc.frequency.exponentialRampToValueAtTime(sweepTo, start + duration);
  g.gain.setValueAtTime(0, start);
  g.gain.linearRampToValueAtTime(gain, start + 0.01);
  g.gain.exponentialRampToValueAtTime(0.0001, start + duration);
  osc.connect(g);
  g.connect(ctx.destination);
  osc.start(start);
  osc.stop(start + duration + 0.02);
}

const RECIPES = {
  whatsapp: (ctx, t) => {
    tone(ctx, { freq: 1200, start: t, duration: 0.09, gain: 0.18 });
    tone(ctx, { freq: 1500, start: t + 0.09, duration: 0.12, gain: 0.16 });
  },
  messenger: (ctx, t) => {
    tone(ctx, { freq: 900, start: t, duration: 0.08, type: "triangle", gain: 0.2 });
    tone(ctx, { freq: 1400, start: t + 0.06, duration: 0.14, type: "triangle", gain: 0.15 });
  },
  imessage_send: (ctx, t) => {
    tone(ctx, { freq: 600, start: t, duration: 0.12, type: "sine", gain: 0.12, sweepTo: 1100 });
  },
  imessage_receive: (ctx, t) => {
    tone(ctx, { freq: 1300, start: t, duration: 0.1, type: "sine", gain: 0.15, sweepTo: 1000 });
  },
  instagram: (ctx, t) => {
    tone(ctx, { freq: 700, start: t, duration: 0.08, type: "sine", gain: 0.18, sweepTo: 950 });
  },
  telegram: (ctx, t) => {
    tone(ctx, { freq: 1000, start: t, duration: 0.06, type: "sine", gain: 0.18 });
    tone(ctx, { freq: 1300, start: t + 0.05, duration: 0.08, type: "sine", gain: 0.14 });
  },
};

export function useAudio(enabled) {
  const enabledRef = useRef(enabled);
  enabledRef.current = enabled;

  const play = useCallback((key) => {
    if (!enabledRef.current) return;
    try {
      const ctx = getCtx();
      const recipe = RECIPES[key] || RECIPES.whatsapp;
      recipe(ctx, ctx.currentTime);
    } catch (e) {
      // audio not available; fail silently
    }
  }, []);

  return { play };
}
