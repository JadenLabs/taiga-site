import { notFound } from "next/navigation";
import LeaderboardTabs from "@/components/LeaderboardTabs";
import LeaderboardTable from "@/components/LeaderboardTable";
import {
    LEADERBOARDS,
    getLeaderboardMeta,
    getLeaderboard,
} from "@/app/lib/leaderboards";

// Re-rendered at most every 5 minutes (ISR) - leaderboard data is also cached
// at the data layer with the same window. Cheap, fresh enough.
export const revalidate = 300;

export function generateStaticParams() {
    return LEADERBOARDS.map((l) => ({ category: l.slug }));
}

export function generateMetadata({ params }) {
    const meta = getLeaderboardMeta(params.category);
    if (!meta) return { title: "Leaderboards" };
    return {
        title: `${meta.label} Leaderboard`,
        description: `Top Taiga players ranked by ${meta.label.toLowerCase()} - ${meta.blurb}`,
    };
}

export default async function LeaderboardCategoryPage({ params }) {
    const meta = getLeaderboardMeta(params.category);
    if (!meta) notFound();

    let rows = [];
    let errored = false;
    try {
        rows = await getLeaderboard(meta.slug, 25);
    } catch (e) {
        errored = true;
    }

    return (
        <div className="mx-auto max-w-3xl px-4 py-16">
            <header className="text-center">
                <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
                    Leaderboards
                </h1>
                <p className="mt-3 text-base-content/70">
                    {meta.emoji} {meta.blurb}
                </p>
            </header>

            <div className="mt-8">
                <LeaderboardTabs active={meta.slug} />
            </div>

            {errored ? (
                <div role="alert" className="alert alert-error mt-10">
                    <span>
                        Couldn&apos;t load the leaderboard right now. Please try
                        again shortly.
                    </span>
                </div>
            ) : (
                <LeaderboardTable rows={rows} meta={meta} />
            )}

            <p className="mt-6 text-center text-xs text-base-content/40">
                Names &amp; avatars are read live from Discord and are not
                stored. Updates every few minutes.
            </p>
        </div>
    );
}
