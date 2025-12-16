"use client";

import { useEffect } from "react";

type ZoomEvent = KeyboardEvent | WheelEvent;

const isKeyboardEvent = (e: ZoomEvent): e is KeyboardEvent => {
  return "key" in e;
};

export const PreventZoom = () => {
  useEffect(() => {
    const preventZoom = (e: ZoomEvent) => {
      // Check for Ctrl/Cmd + Plus, Minus, or 0 (keyboard events)
      if (isKeyboardEvent(e)) {
        if (
          (e.ctrlKey || e.metaKey) &&
          (e.key === "+" || e.key === "-" || e.key === "0" || e.key === "=")
        ) {
          e.preventDefault();
          return false;
        }
      }
      // Check for Ctrl/Cmd + Mouse wheel
      else if (e.ctrlKey) {
        e.preventDefault();
        return false;
      }
    };

    // Add event listeners
    window.addEventListener("keydown", preventZoom as EventListener, {
      passive: false,
    });
    window.addEventListener("wheel", preventZoom as EventListener, {
      passive: false,
      capture: true,
    });

    // Clean up
    return () => {
      window.removeEventListener("keydown", preventZoom as EventListener);
      window.removeEventListener("wheel", preventZoom as EventListener, {
        capture: true,
      });
    };
  }, []);

  return null; // This component doesn't render anything
};
