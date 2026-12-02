"use client";

import type { LinkItem } from "@/data/profile";

export default function LinkCard({ id, title, url }: LinkItem) {
  // 페이지를 떠나도 전송되도록 sendBeacon으로 클릭을 기록합니다.
  function handleClick() {
    const body = new Blob([JSON.stringify({ linkId: id })], {
      type: "application/json",
    });
    navigator.sendBeacon("/api/clicks", body);
  }

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      onClick={handleClick}
      className="block w-full rounded-2xl border border-gray-200 bg-white px-5 py-4 text-center font-medium shadow-sm transition hover:-translate-y-0.5 hover:border-emerald-400 hover:shadow-md active:translate-y-0"
    >
      {title}
    </a>
  );
}
