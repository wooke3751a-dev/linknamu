"use client";

import { useEffect, useState } from "react";
import type { LinkItem } from "@/data/profile";
import LinkCard from "./LinkCard";

type Props = {
  links: LinkItem[];
};

export default function LinkList({ links }: Props) {
  const [counts, setCounts] = useState<Record<string, number>>({});
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    fetch("/api/clicks")
      .then((res) => res.json())
      .then((data) => {
        setCounts(data.counts ?? {});
        setEnabled(Boolean(data.enabled));
      })
      .catch(() => setEnabled(false));
  }, []);

  const handleClick = (id: string) => {
    // 페이지 이동을 막지 않도록 sendBeacon으로 기록합니다.
    const body = new Blob([JSON.stringify({ id })], { type: "application/json" });
    if (!navigator.sendBeacon?.("/api/clicks", body)) {
      fetch("/api/clicks", { method: "POST", body, keepalive: true }).catch(() => {});
    }
    setCounts((prev) => ({ ...prev, [id]: (prev[id] ?? 0) + 1 }));
  };

  return (
    <ul className="mt-11 flex w-full flex-col gap-4">
      {links.map((link) => (
        <li key={link.id}>
          <LinkCard
            link={link}
            count={enabled ? counts[link.id] ?? 0 : undefined}
            onClick={() => handleClick(link.id)}
          />
        </li>
      ))}
    </ul>
  );
}
