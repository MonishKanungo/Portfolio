"use client";

import { memo, useCallback, useEffect, useMemo, useRef, useState, type CSSProperties } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { ChibiScene, type ChibiSceneApi, type ScenePointerEvent, type RuntimeEvent } from "@chibi3d/runtime";
import { SKILLS } from "@/data/constants";
import { setSceneStatus } from "@/lib/scene-health";
import { usePreloader } from "../preloader";
import { createKeyboardScene, resolveKeyboardAsset, type KeyboardKey, type KeyboardSkill } from "./scene";
import { createKeyInput, isTypingTarget } from "./input";
import { createKeyboardMotion, type KeyboardSection } from "./motion";
import { useKeyboardSounds } from "./use-keyboard-sounds";
import { useAdaptiveGraphics } from "./use-adaptive-graphics";
import { useKeyboardCounts } from "./use-keyboard-counts";
import { keyWear } from "./wear";
import { createCounterMotion } from "./counter-motion";

const SceneCanvas = memo(ChibiScene);
const SCENE_STYLE: CSSProperties = {
  position: "fixed",
  inset: 0,
  width: "100vw",
  height: "100dvh",
};

export default function KeyboardScene({ maxDpr }: { maxDpr: number }) {
  const { isLoading, bypassLoading } = usePreloader();
  const api = useRef<ChibiSceneApi>(null);
  const failed = useRef(false);
  const motion = useRef<ReturnType<typeof createKeyboardMotion> | null>(null);
  const counterMotion = useRef<ReturnType<typeof createCounterMotion> | null>(null);
  const [loadVersion, setLoadVersion] = useState(0);
  const ready = loadVersion > 0;
  const [section, setSection] = useState<KeyboardSection>("hero");
  const [selected, setSelected] = useState<KeyboardSkill | null>(null);
  const [pinnedSkill, setPinnedSkill] = useState<KeyboardSkill | null>(null);
  const touchPulseTimer = useRef<number | null>(null);
  const playSound = useKeyboardSounds();
  const scene = useMemo(() => createKeyboardScene(Object.values(SKILLS).map((skill) => ({
    ...skill, icon: skill.keyboardIcon ?? skill.icon,
  })), 10), []);
  const { settings: graphics, markActive } = useAdaptiveGraphics(ready && !isLoading);
  const { shadows, softShadows, ao, bloom, lighting } = graphics;
  const environment = useMemo(() => ({
    ...scene.document.environment,
    shadows, softShadows, ao, bloom,
    contactShadows: false,
    vignette: false,
    preset: lighting ? scene.document.environment.preset : null,
  }), [scene, shadows, softShadows, ao, bloom, lighting]);
  const dpr = useMemo<[number, number]>(() =>
    [0.5, Math.min(graphics.dpr, maxDpr)], [maxDpr, graphics.dpr]);
  const visibleLabel = useRef<string | null>(null);
  const heldKeys = useRef<KeyboardKey[]>([]);
  const input = useMemo(() => createKeyInput(scene.keys, scene.columns), [scene]);
  const { counts, total, available, recordPress } = useKeyboardCounts();
  useEffect(() => {
    if (!ready || !api.current) return;
    const controller = createCounterMotion(api.current, scene.counter, markActive);
    counterMotion.current = controller;
    return () => { controller.dispose(); counterMotion.current = null; };
  }, [ready, loadVersion, scene, markActive]);
  useEffect(() => {
    counterMotion.current?.update(total, available);
  }, [total, available, ready, loadVersion, scene]);
  useEffect(() => {
    if (!ready) return;
    for (const key of scene.keys) {
      api.current?.setMaterial(key.materialId, keyWear(counts[key.skill.name] ?? 0));
    }
    markActive();
  }, [counts, ready, loadVersion, scene, markActive]);
  useEffect(() => input.subscribe((key, pressed) => {
    markActive();
    api.current?.transitionNodeTo(key.nodeId, pressed ? key.pressedStateId : "base", { duration: 0.1, ease: "easeInOut" });
    api.current?.setMaterial(key.materialId, {
      emissive: scene.document.materials[key.materialId].color,
      emissiveIntensity: pressed ? 0.7 : 0,
    });
    heldKeys.current = heldKeys.current.filter((held) => held !== key);
    if (pressed) {
      if (ready && !isLoading && !document.hidden) recordPress(key.skill.name);
      heldKeys.current.push(key);
    }
    // latest still-held key wins; none held -> back to default prompt
    const shown = heldKeys.current.at(-1) ?? null;
    const labelId = shown?.labelId ?? scene.defaultLabelId;
    if (labelId !== (visibleLabel.current ?? scene.defaultLabelId)) {
      api.current?.setNodeVisible(visibleLabel.current ?? scene.defaultLabelId, false);
      api.current?.setNodeVisible(labelId, true);
    }
    visibleLabel.current = shown?.labelId ?? null;
    setSelected(shown?.skill ?? null);
    if (shown?.skill) setPinnedSkill(shown.skill);
    playSound(pressed);
  }), [input, scene, playSound, markActive, ready, isLoading, recordPress]);

  const pulseKey = useCallback((nodeId: string) => {
    if (touchPulseTimer.current) window.clearTimeout(touchPulseTimer.current);
    input.release("mobile-pulse");
    input.press("mobile-pulse", nodeId);
    touchPulseTimer.current = window.setTimeout(() => {
      input.release("mobile-pulse");
    }, 550);
  }, [input]);

  const stepMobileSkill = useCallback((delta: -1 | 1) => {
    const active = selected ?? pinnedSkill;
    const currentIndex = active ? scene.keys.findIndex((k) => k.skill.name === active.name) : -1;
    const nextIndex =
      currentIndex < 0
        ? delta > 0
          ? 0
          : scene.keys.length - 1
        : (currentIndex + delta + scene.keys.length) % scene.keys.length;
    const nextKey = scene.keys[nextIndex];
    if (nextKey) {
      setPinnedSkill(nextKey.skill);
      pulseKey(nextKey.nodeId);
    }
  }, [selected, pinnedSkill, scene.keys, pulseKey]);

  const onPointerEvent = useCallback((event: ScenePointerEvent) => {
    const pointer = `pointer:${event.pointerId}`;
    switch (event.type) {
      case "hoverEnter":
        if (event.pointerType === "mouse") input.press("hover", event.nodeId);
        break;
      case "hoverExit": input.release("hover", event.nodeId); break;
      case "pointerDown":
        if (event.pointerType !== "mouse") {
          pulseKey(event.nodeId);
        } else {
          input.press(pointer, event.nodeId);
        }
        break;
      case "pointerUp":
      case "pointerCancel":
        if (event.pointerType === "mouse") input.release(pointer);
        break;
    }
  }, [input, pulseKey]);
  const onLoad = useCallback(() => {
    if (failed.current) return;
    setLoadVersion((version) => version + 1);
    setSceneStatus("ready");
  }, []);
  const onError = useCallback((error: Error) => {
    failed.current = true;
    console.warn("Keyboard scene unavailable", error);
    setSceneStatus("failed");
    bypassLoading();
  }, [bypassLoading]);
  const onEvent = useCallback((event: RuntimeEvent) => {
    if (event.type === "contextLost") onError(new Error("WebGL context lost"));
  }, [onError]);

  useEffect(() => {
    if (!ready || !api.current) return;
    const controller = createKeyboardMotion(api.current, scene, (next) => {
      setSection(next);
      input.releaseAll();
      const hash = next === "hero" ? "" : `#${next}`;
      window.history.replaceState(window.history.state, "", window.location.pathname + window.location.search + hash);
    }, markActive);
    motion.current = controller;
    return () => { controller.dispose(); motion.current = null; };
  }, [ready, loadVersion, scene, input, markActive]);
  useEffect(() => {
    motion.current?.setCounterEnabled(available);
  }, [available, ready, loadVersion, scene, input, markActive]);
  // Rebind after each runtime load, once the replacement scene's nodes are mounted.
  useEffect(() => {
    if (ready && !isLoading) motion.current?.reveal();
  }, [ready, loadVersion, isLoading, scene, input]);

  useEffect(() => {
    if (!ready) return;
    // Restore the selected label if the runtime remounts.
    const active = visibleLabel.current ?? scene.defaultLabelId;
    for (const id of [scene.defaultLabelId, ...scene.keys.map((key) => key.labelId)]) {
      api.current?.setNodeVisible(id, id === active);
    }
  }, [ready, loadVersion, scene]);

  useEffect(() => {
    const down = (event: KeyboardEvent) => {
      if (event.defaultPrevented || event.repeat || event.ctrlKey || event.metaKey || event.altKey || isTypingTarget(event.target)) return;
      const key = input.shortcuts.get(event.code);
      if (key) input.press(`key:${event.code}`, key.nodeId);
    };
    const up = (event: KeyboardEvent) => input.release(`key:${event.code}`);
    const release = () => input.releaseAll();
    const visibility = () => { if (document.hidden) release(); };
    window.addEventListener("keydown", down);
    window.addEventListener("keyup", up);
    window.addEventListener("blur", release);
    document.addEventListener("visibilitychange", visibility);
    return () => {
      window.removeEventListener("keydown", down);
      window.removeEventListener("keyup", up);
      window.removeEventListener("blur", release);
      document.removeEventListener("visibilitychange", visibility);
      release();
    };
  }, [input]);

  return (
    <>
      <SceneCanvas
        document={scene.document}
        environment={environment}
        resolveAsset={resolveKeyboardAsset}
        api={api}
        style={SCENE_STYLE}
        dpr={dpr}
        transparent
        orbit={false}
        orthographic
        pointerTargets={scene.pointerTargets}
        onPointerEvent={onPointerEvent}
        onLoad={onLoad}
        onError={onError}
        onEvent={onEvent}
      />
      {section === "skills" && ready && (
        <div className="pointer-events-none fixed inset-x-4 bottom-4 md:bottom-8 z-20 flex flex-col items-center gap-2 text-center text-foreground">
          <p className="sr-only">{available ? `${total.toLocaleString("en-US")} keyboard presses by all visitors` : "Shared keyboard count unavailable"}</p>
          <div aria-live="polite" className="sr-only">
            <p className="text-xl font-semibold">{selected?.label ?? "Explore my skills"}</p>
            <p className="mt-1 text-sm text-muted-foreground">
              {selected?.shortDescription ?? "Hover, tap, or press a key"}
            </p>
          </div>

          {/* Mobile touch skill inspector HUD (lets phone visitors tap 3D keys or cycle skills) */}
          <div className="md:hidden pointer-events-auto w-full max-w-sm rounded-xl border border-white/15 bg-[#0d0d0d]/90 backdrop-blur-md p-3 shadow-2xl flex items-center gap-2.5 text-left">
            <button
              type="button"
              onClick={() => stepMobileSkill(-1)}
              aria-label="Previous skill key"
              className="shrink-0 w-9 h-9 rounded-lg border border-white/15 bg-white/5 hover:border-[#e50914] grid place-items-center text-white"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-2">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={(selected ?? pinnedSkill ?? scene.keys[0].skill).icon}
                  alt=""
                  className="w-4 h-4 object-contain shrink-0"
                />
                <span className="font-display text-base tracking-wide text-white truncate">
                  {(selected ?? pinnedSkill)?.label ?? "Tap any 3D keycap"}
                </span>
              </div>
              <p className="text-[11px] text-zinc-400 line-clamp-2 mt-0.5 leading-snug">
                {(selected ?? pinnedSkill)?.shortDescription ?? "Tap a 3D key above or use arrows to press keys."}
              </p>
            </div>
            <button
              type="button"
              onClick={() => stepMobileSkill(1)}
              aria-label="Next skill key"
              className="shrink-0 w-9 h-9 rounded-lg border border-white/15 bg-white/5 hover:border-[#e50914] grid place-items-center text-white"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          {/* Crisp HTML Skill Writeup HUD on desktop when hovering/clicking any 3D key */}
          {(selected ?? pinnedSkill) && (
            <div className="hidden md:flex items-center gap-3.5 max-w-xl rounded-xl border border-white/15 bg-[#0d0d0d]/90 backdrop-blur-md px-5 py-3 shadow-2xl text-left">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={(selected ?? pinnedSkill)!.icon}
                alt=""
                className="w-7 h-7 object-contain shrink-0"
              />
              <div className="min-w-0">
                <div className="font-display text-xl tracking-wide text-white leading-none">
                  {(selected ?? pinnedSkill)!.label}
                </div>
                <p className="text-sm text-zinc-200 mt-1 leading-snug">
                  {(selected ?? pinnedSkill)!.shortDescription}
                </p>
              </div>
            </div>
          )}

          <a
            href="https://www.npmjs.com/package/@chibi3d/runtime"
            target="_blank"
            rel="noreferrer"
            className="hidden md:inline-block pointer-events-auto text-xs text-muted-foreground underline underline-offset-4"
          >
            Rendered with Chibi
          </a>
        </div>
      )}
    </>
  );
}
