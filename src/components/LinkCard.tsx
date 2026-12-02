"use client";

import type { LinkItem } from "@/data/profile";

// 반투명 흰색 + 배경 흐림으로 만든 유리 느낌 카드. 주소가 있든 없든 같은 모양입니다.
const cardClass =
  "relative flex w-full items-center justify-center rounded-3xl border border-white/70 bg-white/50 px-14 py-4.5 text-[15px] font-semibold shadow-[0_8px_24px_-14px_rgba(40,80,140,0.35)] backdrop-blur-xl";

export default function LinkCard({ id, title, emoji, url }: LinkItem) {
  const label = (
    <>
      <span aria-hidden="true" className="absolute left-5 text-xl leading-none">
        {emoji}
      </span>
      {title}
    </>
  );

  // 주소가 없으면 같은 모양의 칸만 보여주고, 클릭·호버 반응은 없습니다.
  if (!url) {
    return <div className={cardClass}>{label}</div>;
  }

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
      className={`${cardClass} transition duration-300 ease-out hover:-translate-y-1 hover:border-sky-500 hover:bg-white/85 hover:text-sky-600 hover:shadow-[0_20px_40px_-12px_rgba(14,116,184,0.6),0_6px_14px_-6px_rgba(14,116,184,0.35)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-400 active:translate-y-0`}
    >
      {label}
    </a>
  );
}
