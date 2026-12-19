import type { LinkItem } from "@/data/profile";

type Props = {
  link: LinkItem;
  /** 클릭 수 집계가 꺼져 있으면 undefined */
  count?: number;
  onClick: () => void;
};

export default function LinkCard({ link, count, onClick }: Props) {
  return (
    <a
      href={link.url}
      target="_blank"
      rel="noopener noreferrer"
      onClick={onClick}
      className="relative flex min-h-14 w-full items-center justify-center rounded-2xl border border-gray-300 bg-white px-12 py-4 font-medium shadow-sm transition hover:-translate-y-0.5 hover:shadow-md active:translate-y-0 dark:border-gray-700 dark:bg-gray-800"
    >
      {link.title}
      {count !== undefined && (
        <span className="absolute right-4 text-xs text-gray-500 dark:text-gray-400">
          {count.toLocaleString()}회
        </span>
      )}
    </a>
  );
}
