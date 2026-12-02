"use client";

import { useEffect, useRef, useState } from "react";
import type { LinkItem } from "@/data/profile";
import LinkCard from "@/components/LinkCard";

type Counts = Record<string, number>;

export default function LinkList({ links }: { links: LinkItem[] }) {
  // 서버 값을 받기 전에는 비어 있어서 모든 카드가 0회로 보입니다.
  const [counts, setCounts] = useState<Counts>({});
  // 서버 응답이 오기 전에 누른 클릭. 응답 값에 더해서 화면에서 사라지지 않게 합니다.
  const pendingClicks = useRef<Counts>({});
  const loaded = useRef(false);

  useEffect(() => {
    const controller = new AbortController();

    fetch("/api/clicks", { signal: controller.signal, cache: "no-store" })
      .then((res) => (res.ok ? res.json() : Promise.reject(res.status)))
      .then(({ counts: server }: { counts: Counts }) => {
        const merged = { ...server };
        for (const [id, n] of Object.entries(pendingClicks.current)) {
          merged[id] = (merged[id] ?? 0) + n;
        }
        pendingClicks.current = {};
        loaded.current = true;
        setCounts(merged);
      })
      .catch((error) => {
        // 불러오지 못하면 0회 그대로 둡니다.
        if (controller.signal.aborted) return;
        console.warn("클릭 수를 불러오지 못했습니다:", error);
      });

    return () => controller.abort();
  }, []);

  function handleClick(id: string) {
    // 페이지를 떠나도 전송되도록 sendBeacon으로 기록합니다.
    const body = new Blob([JSON.stringify({ linkId: id })], {
      type: "application/json",
    });
    navigator.sendBeacon("/api/clicks", body);

    // 화면에는 바로 1을 더해 보여줍니다.
    if (!loaded.current) {
      pendingClicks.current[id] = (pendingClicks.current[id] ?? 0) + 1;
    }
    setCounts((prev) => ({ ...prev, [id]: (prev[id] ?? 0) + 1 }));
  }

  return (
    <ul className="mt-12 flex flex-col gap-4 sm:gap-5">
      {links.map((link) => (
        <li key={link.id}>
          <LinkCard
            {...link}
            count={counts[link.id] ?? 0}
            onClick={() => handleClick(link.id)}
          />
        </li>
      ))}
    </ul>
  );
}
