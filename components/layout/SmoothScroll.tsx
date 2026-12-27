"use client";

import { useEffect } from "react";
import Lenis from "lenis";

const scrollKeys = new Set([
  "ArrowUp",
  "ArrowDown",
  "PageUp",
  "PageDown",
  "Home",
  "End",
  " ",
]);

export function SmoothScroll() {
  useEffect(() => {
    const motionPreference = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    );
    let lenis: Lenis | undefined;

    function updateMotion() {
      lenis?.destroy();
      lenis = undefined;
      if (!motionPreference.matches) {
        lenis = new Lenis({
          autoRaf: true,
          smoothWheel: true,
          lerp: 0.12,
          syncTouch: false,
          smoothKeyboard: false,
          allowNestedScroll: true,
          stopInertiaOnNavigate: true,
          respectReducedMotion: true,
        });
      }
    }

    // Native links, keyboard navigation and history restoration take precedence
    // over any wheel momentum left over from the previous scroll.
    function resetOnLink(event: MouseEvent) {
      if (event.target instanceof Element && event.target.closest("a[href]"))
        lenis?.reset();
    }
    function resetOnKey(event: KeyboardEvent) {
      if (scrollKeys.has(event.key)) lenis?.reset();
    }
    function resetOnNavigation() {
      lenis?.reset();
    }

    updateMotion();
    motionPreference.addEventListener("change", updateMotion);
    document.addEventListener("click", resetOnLink, true);
    document.addEventListener("keydown", resetOnKey, true);
    window.addEventListener("popstate", resetOnNavigation);
    window.addEventListener("hashchange", resetOnNavigation);

    return () => {
      lenis?.destroy();
      motionPreference.removeEventListener("change", updateMotion);
      document.removeEventListener("click", resetOnLink, true);
      document.removeEventListener("keydown", resetOnKey, true);
      window.removeEventListener("popstate", resetOnNavigation);
      window.removeEventListener("hashchange", resetOnNavigation);
    };
  }, []);

  return null;
}
