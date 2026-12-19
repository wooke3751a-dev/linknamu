import type { LinkItem } from "@/data/profile";

type Props = {
  link: LinkItem;
  /** 클릭 수 집계가 꺼져 있으면 undefined */
  count?: number;
  onClick: () => void;
};

// 글래스모피즘 카드: 반투명 흰 면 + 배경 흐림 + 얇은 흰 테두리 + 따뜻한 그림자.
// 호버는 살짝 밝아지고 1px 떠오르는 정도로만.
export default function LinkCard({ link, count, onClick }: Props) {
  return (
    <a
      href={link.url}
      target="_blank"
      rel="noopener noreferrer"
      onClick={onClick}
      className="relative flex min-h-[3.75rem] w-full items-center justify-center rounded-[1.25rem] border border-white/70 bg-white/45 px-14 py-4 text-[0.9375rem] font-medium tracking-[-0.01em] shadow-[0_1px_2px_rgb(120_70_40/0.04),0_10px_28px_-14px_rgb(120_70_40/0.22)] backdrop-blur-xl transition duration-300 ease-out hover:-translate-y-px hover:bg-white/65 hover:shadow-[0_1px_2px_rgb(120_70_40/0.05),0_14px_32px_-14px_rgb(120_70_40/0.28)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-300/80 active:translate-y-0 active:bg-white/55 dark:border-white/10 dark:bg-white/[0.06] dark:shadow-[0_10px_28px_-14px_rgb(0_0_0/0.6)] dark:hover:bg-white/[0.1]"
    >
      {link.title}
      {count !== undefined && (
        <span className="absolute right-5 text-xs tabular-nums text-stone-400 dark:text-stone-500">
          {count.toLocaleString()}회
        </span>
      )}
    </a>
  );
}
