"use client";

import { useEffect, useState } from "react";
import type { LinkItem } from "@/data/profile";
import LinkCard from "./LinkCard";

type Props = {
  links: LinkItem[];
};

export default function LinkList({ links }: Props) {
  // 서버 값을 받기 전에는 모든 링크가 0회로 보입니다.
  const [counts, setCounts] = useState<Record<string, number>>({});

  // 페이지가 열릴 때 모든 링크의 클릭 수를 한 번에 가져옵니다.
  useEffect(() => {
    fetch("/api/clicks", { cache: "no-store" })
      .then((res) => res.json())
      .then((data: { counts?: Record<string, number> }) => {
        if (data.counts) setCounts(data.counts);
      })
      .catch(() => {}); // 실패하면 0회 그대로 둡니다.
  }, []);

  const handleClick = (id: string) => {
    // 새 탭으로 이동하는 중에도 요청이 끊기지 않도록 sendBeacon으로 기록합니다.
    // text/plain으로 보내야 모든 브라우저에서 sendBeacon이 거부되지 않습니다 (서버는 본문을 JSON으로 읽습니다).
    const body = JSON.stringify({ id });
    const sent = navigator.sendBeacon?.("/api/clicks", new Blob([body], { type: "text/plain" }));
    if (!sent) {
      fetch("/api/clicks", { method: "POST", body, keepalive: true }).catch(() => {});
    }
    // 화면에는 바로 +1을 보여 줍니다.
    setCounts((prev) => ({ ...prev, [id]: (prev[id] ?? 0) + 1 }));
  };

  return (
    <ul className="mt-11 flex w-full flex-col gap-4">
      {links.map((link) => (
        <li key={link.id}>
          <LinkCard link={link} count={counts[link.id] ?? 0} onClick={() => handleClick(link.id)} />
        </li>
      ))}
    </ul>
  );
}
