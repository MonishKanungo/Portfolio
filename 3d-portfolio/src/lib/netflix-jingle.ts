let audioInstance: HTMLAudioElement | null = null;
let played = false;
let cleanupFallback: (() => void) | null = null;

function getAudio(): HTMLAudioElement | null {
  if (typeof window === "undefined") return null;
  if (!audioInstance) {
    audioInstance = new Audio("/audio/nouveau-jingle-netflix.mp3");
    audioInstance.preload = "auto";
    audioInstance.volume = 0.85;
  }
  return audioInstance;
}

export function clearGestureFallback(): void {
  if (cleanupFallback) {
    cleanupFallback();
    cleanupFallback = null;
  }
}

function attachIntroGestureFallback(): void {
  if (typeof window === "undefined" || cleanupFallback || played) return;

  const events = ["pointerdown", "keydown", "touchstart", "click"] as const;
  const trigger = () => {
    clearGestureFallback();
    if (!played) {
      void tryPlayJingle(true);
    }
  };

  events.forEach((ev) =>
    window.addEventListener(ev, trigger, { capture: true, passive: true })
  );
  cleanupFallback = () => {
    events.forEach((ev) => window.removeEventListener(ev, trigger, true));
  };
}

export async function tryPlayJingle(forceRestart = false): Promise<boolean> {
  const audio = getAudio();
  if (!audio) return false;
  if (forceRestart) {
    audio.currentTime = 0;
  }
  try {
    await audio.play();
    played = true;
    clearGestureFallback();
    return true;
  } catch {
    attachIntroGestureFallback();
    return false;
  }
}

export function stopJingle(): void {
  clearGestureFallback();
  if (!audioInstance) return;
  audioInstance.pause();
  audioInstance.currentTime = 0;
}
