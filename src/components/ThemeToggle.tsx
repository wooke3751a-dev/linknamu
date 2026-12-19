"use client";

import { useEffect, useState } from "react";

export default function ThemeToggle() {
  const [dark, setDark] = useState<boolean | null>(null);

  useEffect(() => {
    setDark(document.documentElement.classList.contains("dark"));
  }, []);

  const toggle = () => {
    const next = !dark;
    setDark(next);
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
