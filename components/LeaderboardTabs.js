import Link from "next/link";
import { LEADERBOARDS } from "@/app/lib/leaderboards";

export default function LeaderboardTabs({ active }) {
  return (
    <div
      role="tablist"
      className="flex flex-wrap justify-center gap-2 rounded-box border border-base-300 bg-base-200 p-2"
    >
      {LEADERBOARDS.map((l) => {
        const isActive = l.slug === active;
        return (
          <Link
            key={l.slug}
            role="tab"
            aria-current={isActive ? "page" : undefined}
            href={`/leaderboards/${l.slug}`}
            className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-btn px-3 py-1.5 text-sm font-medium transition-colors ${
              isActive
                ? "bg-primary text-primary-content"
                : "text-base-content/70 hover:bg-base-300 hover:text-base-content"
            }`}
          >
            <span>{l.emoji}</span>
            <span>{l.label}</span>
          </Link>
        );
      })}
    </div>
  );
}
