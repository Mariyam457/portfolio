"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

function subscribePointerPrefs(callback: () => void) {
  const fineMql = window.matchMedia("(pointer: fine)");
  const motionMql = window.matchMedia("(prefers-reduced-motion: reduce)");
  fineMql.addEventListener("change", callback);
  motionMql.addEventListener("change", callback);
  return () => {
    fineMql.removeEventListener("change", callback);
    motionMql.removeEventListener("change", callback);
  };
}

function getPointerEnabled() {
  return (
    window.matchMedia("(pointer: fine)").matches &&
    !window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
}

/**
 * Minimal dot-only custom cursor (no MENU / VIEW / text pills).
 * Scales subtly on interactive hover and compresses on pointer press.
 */
export function CustomCursor() {
  const enabled = useSyncExternalStore(
    subscribePointerPrefs,
    getPointerEnabled,
    () => false
  );
  const [visible, setVisible] = useState(false);
  const [isInteractive, setIsInteractive] = useState(false);
  const [isPressed, setIsPressed] = useState(false);

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  const springConfig = { damping: 28, stiffness: 420, mass: 0.45 };
  const x = useSpring(mouseX, springConfig);
  const y = useSpring(mouseY, springConfig);

  useEffect(() => {
    if (!enabled) {
      document.body.classList.remove("custom-cursor-ready");
      return;
    }

    document.body.classList.add("custom-cursor-ready");

    const onMouseMove = (event: MouseEvent) => {
      mouseX.set(event.clientX);
      mouseY.set(event.clientY);
      setVisible(true);

      const target = event.target as HTMLElement | null;
      if (!target) return;

      const interactiveTarget = target.closest(
        "a, button, [role='button'], input, textarea, [data-cursor]"
      ) as HTMLElement | null;

      setIsInteractive(Boolean(interactiveTarget));
    };

    const onMouseLeave = () => {
      setVisible(false);
      setIsPressed(false);
    };

    const onPointerDown = () => setIsPressed(true);
    const onPointerUp = () => setIsPressed(false);

    window.addEventListener("mousemove", onMouseMove, { passive: true });
    window.addEventListener("pointerdown", onPointerDown, { passive: true });
    window.addEventListener("pointerup", onPointerUp, { passive: true });
    document.addEventListener("mouseleave", onMouseLeave);

    return () => {
      document.body.classList.remove("custom-cursor-ready");
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("pointerup", onPointerUp);
      document.removeEventListener("mouseleave", onMouseLeave);
    };
  }, [enabled, mouseX, mouseY]);

  if (!enabled) return null;

  return (
    <motion.div
      aria-hidden="true"
      style={{ x, y }}
      animate={{
        opacity: visible ? 1 : 0,
        scale: isPressed ? 0.78 : isInteractive ? 1.85 : 1,
      }}
      transition={{ duration: 0.16, ease: "easeOut" }}
      className="pointer-events-none fixed top-0 left-0 z-[9995] -translate-x-1/2 -translate-y-1/2"
    >
      <div
        className={`rounded-full border transition-colors duration-200 ${
          isInteractive
            ? "h-3.5 w-3.5 border-[#B43B12] bg-[#B43B12]/25"
            : "h-3 w-3 border-[#1C1C19] bg-[#1C1C19]"
        }`}
      />
    </motion.div>
  );
}
