"use client";

import { useSyncExternalStore } from "react";

// <html>의 class 변화를 구독해 현재 테마를 읽습니다.
function subscribe(onChange: () => void) {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
  return () => observer.disconnect();
}
const getSnapshot = () => document.documentElement.classList.contains("dark");
// 서버에서는 테마를 알 수 없으므로 null
const getServerSnapshot = () => null;

export default function ThemeToggle() {
  const dark = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  const toggle = () => {
    const next = !dark;
    document.documentElement.classList.toggle("dark", next);
    localStorage.setItem("theme", next ? "dark" : "light");
  };

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={dark ? "밝은 화면으로 전환" : "어두운 화면으로 전환"}
      className="fixed right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full border border-gray-300 bg-white text-lg shadow-sm transition hover:scale-105 dark:border-gray-700 dark:bg-gray-800"
    >
      {/* 첫 렌더에서는 테마를 모르므로 비워 둡니다 (하이드레이션 불일치 방지) */}
      {dark === null ? null : dark ? "☀️" : "🌙"}
    </button>
  );
}
