"use client";

import { useSyncExternalStore } from "react";

const eventName = "aurashelf:theme";
function savedTheme() {
  try { return localStorage.getItem("theme"); } catch { return null; }
}
function applyTheme(dark: boolean) {
  document.documentElement.classList.toggle("dark", dark);
  document.documentElement.style.colorScheme = dark ? "dark" : "light";
}
function subscribe(onChange: () => void) {
  const media = window.matchMedia("(prefers-color-scheme: dark)");
  function sync() {
    const stored = savedTheme();
    applyTheme(stored === "dark" || (stored !== "light" && media.matches));
    onChange();
  }
  function storage(e: StorageEvent) { if (e.key === "theme" || e.key === null) sync(); }
  function system() { if (!["light", "dark"].includes(savedTheme() ?? "")) sync(); }
  window.addEventListener(eventName, onChange);
  window.addEventListener("storage", storage);
  media.addEventListener("change", system);
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
  return () => {
    window.removeEventListener(eventName, onChange);
    window.removeEventListener("storage", storage);
    media.removeEventListener("change", system);
    observer.disconnect();
  };
}
function snapshot() { return document.documentElement.classList.contains("dark"); }
function serverSnapshot() { return false; }

export function ThemeToggle() {
  const dark = useSyncExternalStore(subscribe, snapshot, serverSnapshot);
  function toggle() {
    const next = !snapshot();
    applyTheme(next);
    try { localStorage.setItem("theme", next ? "dark" : "light"); } catch { /* switching still works without storage */ }
    window.dispatchEvent(new Event(eventName));
  }
  return <button type="button" onClick={toggle} aria-label={dark ? "Switch to light mode" : "Switch to dark mode"} title={dark ? "Switch to light mode" : "Switch to dark mode"} className="lotus-theme-toggle">
    <svg className="theme-sun" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M4.93 4.93l1.41 1.41m11.32 11.32 1.41 1.41M2 12h2m16 0h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41"/></svg>
    <svg className="theme-moon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg>
  </button>;
}
