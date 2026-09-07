"use client";

import { useEffect } from "react";

function isLikelyTrackpad(event: WheelEvent) {
  return (
    event.deltaMode === WheelEvent.DOM_DELTA_PIXEL &&
    (Math.abs(event.deltaY) < 40 || !Number.isInteger(event.deltaY))
  );
}

export function SmoothWheelScroll() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    let animationFrame: number | null = null;
    let targetY = window.scrollY;

    const cancelAnimation = () => {
      if (animationFrame !== null) {
        window.cancelAnimationFrame(animationFrame);
        animationFrame = null;
      }

      targetY = window.scrollY;
    };

    const animate = () => {
      const currentY = window.scrollY;
      const distance = targetY - currentY;

      if (Math.abs(distance) < 0.5) {
        window.scrollTo(0, targetY);
        animationFrame = null;
        return;
      }

      window.scrollTo(0, currentY + distance * 0.16);
      animationFrame = window.requestAnimationFrame(animate);
    };

    const onWheel = (event: WheelEvent) => {
      if (event.ctrlKey) {
        return;
      }

      // Trackpads already provide high-quality native inertia. Keeping their
      // events native avoids adding lag to small, high-frequency gestures.
      if (isLikelyTrackpad(event)) {
        cancelAnimation();
        return;
      }

      event.preventDefault();

      const multiplier =
        event.deltaMode === WheelEvent.DOM_DELTA_LINE
          ? 18
          : event.deltaMode === WheelEvent.DOM_DELTA_PAGE
            ? window.innerHeight
            : 1;
      const maximumY = Math.max(
        0,
        document.documentElement.scrollHeight - window.innerHeight,
      );

      if (animationFrame === null) {
        targetY = window.scrollY;
      }

      targetY = Math.min(
        maximumY,
        Math.max(0, targetY + event.deltaY * multiplier),
      );

      if (animationFrame === null) {
        animationFrame = window.requestAnimationFrame(animate);
      }
    };

    const wheelOptions = { passive: false } as const;
    window.addEventListener("wheel", onWheel, wheelOptions);
    window.addEventListener("touchstart", cancelAnimation, { passive: true });
    window.addEventListener("pointerdown", cancelAnimation, { passive: true });
    window.addEventListener("keydown", cancelAnimation);
    window.addEventListener("resize", cancelAnimation);

    return () => {
      cancelAnimation();
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("touchstart", cancelAnimation);
      window.removeEventListener("pointerdown", cancelAnimation);
      window.removeEventListener("keydown", cancelAnimation);
      window.removeEventListener("resize", cancelAnimation);
    };
  }, []);

  return null;
}
