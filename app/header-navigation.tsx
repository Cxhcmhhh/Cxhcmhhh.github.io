"use client";

import { useEffect, useRef, type MouseEvent } from "react";

type NavigationItem = {
  href: `#${string}`;
  label: string;
};

type HeaderNavigationProps = {
  name: string;
  items: NavigationItem[];
};

const scrollKeys = new Set([
  "ArrowDown",
  "ArrowLeft",
  "ArrowRight",
  "ArrowUp",
  "End",
  "Home",
  "PageDown",
  "PageUp",
  " ",
]);

function easeInOutCubic(progress: number) {
  return progress < 0.5
    ? 4 * progress * progress * progress
    : 1 - Math.pow(-2 * progress + 2, 3) / 2;
}

export function HeaderNavigation({ name, items }: HeaderNavigationProps) {
  const animationFrame = useRef<number | null>(null);
  const removeInterruptListeners = useRef<(() => void) | null>(null);

  function cancelActiveScroll() {
    if (animationFrame.current !== null) {
      window.cancelAnimationFrame(animationFrame.current);
      animationFrame.current = null;
    }

    removeInterruptListeners.current?.();
    removeInterruptListeners.current = null;
  }

  useEffect(() => cancelActiveScroll, []);

  function handleAnchorClick(
    event: MouseEvent<HTMLAnchorElement>,
    href: `#${string}`,
  ) {
    if (
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey
    ) {
      return;
    }

    const target = document.getElementById(href.slice(1));
    if (!target) {
      return;
    }

    event.preventDefault();
    cancelActiveScroll();

    // replaceState updates the shareable hash without triggering Vinext's
    // asynchronous hash restoration, which caused the previous scroll snap.
    window.history.replaceState(window.history.state, "", href);

    const rootStyles = window.getComputedStyle(document.documentElement);
    const scrollOffset = Number.parseFloat(rootStyles.scrollPaddingTop) || 0;
    const startY = window.scrollY;
    const targetY = Math.max(
      0,
      startY + target.getBoundingClientRect().top - scrollOffset,
    );
    const distance = targetY - startY;

    if (
      Math.abs(distance) < 1 ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      window.scrollTo(0, targetY);
      return;
    }

    const duration = Math.min(650, Math.max(320, Math.abs(distance) * 0.35));
    const startedAt = window.performance.now();

    const onUserInput = (inputEvent: Event) => {
      if (
        inputEvent instanceof KeyboardEvent &&
        !scrollKeys.has(inputEvent.key)
      ) {
        return;
      }

      cancelActiveScroll();
    };

    const listenerOptions = { passive: true } as const;
    window.addEventListener("wheel", onUserInput, listenerOptions);
    window.addEventListener("touchstart", onUserInput, listenerOptions);
    window.addEventListener("pointerdown", onUserInput, listenerOptions);
    window.addEventListener("keydown", onUserInput);

    removeInterruptListeners.current = () => {
      window.removeEventListener("wheel", onUserInput);
      window.removeEventListener("touchstart", onUserInput);
      window.removeEventListener("pointerdown", onUserInput);
      window.removeEventListener("keydown", onUserInput);
    };

    const animate = (now: number) => {
      const progress = Math.min(1, (now - startedAt) / duration);
      window.scrollTo(0, startY + distance * easeInOutCubic(progress));

      if (progress < 1) {
        animationFrame.current = window.requestAnimationFrame(animate);
      } else {
        animationFrame.current = null;
        removeInterruptListeners.current?.();
        removeInterruptListeners.current = null;
      }
    };

    animationFrame.current = window.requestAnimationFrame(animate);
  }

  return (
    <>
      <a
        className="site-name"
        href="#about"
        onClick={(event) => handleAnchorClick(event, "#about")}
      >
        {name}
      </a>
      <nav aria-label="Primary navigation">
        {items.map((item) => (
          <a
            href={item.href}
            key={item.href}
            onClick={(event) => handleAnchorClick(event, item.href)}
          >
            {item.label}
          </a>
        ))}
      </nav>
    </>
  );
}
