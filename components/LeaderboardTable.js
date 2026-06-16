import { formatCompact } from "@/app/lib/format";

const MEDALS = { 1: "🥇", 2: "🥈", 3: "🥉" };

export default function LeaderboardTable({ rows, meta }) {
    if (!rows || rows.length === 0) {
        return (
            <div className="mt-10 rounded-box border border-base-content/5 bg-base-200/40 p-12 text-center text-base-content/60">
                <div className="text-4xl">🐱</div>
                <p className="mt-3">
                    No rankings yet - be the first to climb this board!
                </p>
            </div>
        );
    }

    const suffix = meta?.suffix || "";

    return (
        <div className="mt-8 overflow-hidden rounded-box border border-base-content/5">
            <table className="table">
                <thead>
                    <tr className="bg-base-200/60 text-base-content/60">
                        <th className="w-16">Rank</th>
                        <th>Player</th>
                        <th className="text-right">{meta?.label}</th>
                    </tr>
                </thead>
                <tbody>
                    {rows.map((r) => (
                        <tr
                            key={r.id}
                            className="border-base-content/5 hover:bg-base-200/40"
                        >
                            <td>
                                <span className="text-lg font-bold">
                                    {MEDALS[r.rank] || (
                                        <span className="text-base-content/50">
                                            #{r.rank}
                                        </span>
                                    )}
                                </span>
                            </td>
                            <td>
                                <div className="flex items-center gap-3">
                                    {/* Avatar resolved live from Discord, never stored */}
                                    {/* eslint-disable-next-line @next/next/no-img-element */}
                                    <img
                                        src={r.avatar}
                                        alt=""
                                        width={36}
                                        height={36}
                                        className="h-9 w-9 rounded-full bg-base-300"
                                        loading="lazy"
                                    />
                                    <span className="font-medium">
                                        {r.name}
                                    </span>
                                    {r.flair && (
                                        <span title="Cosmetic flair">
                                            {r.flair}
                                        </span>
                                    )}
                                </div>
                            </td>
                            <td className="text-right">
                                <span
                                    className="font-mono font-semibold text-secondary"
                                    title={r.value.toLocaleString("en-US")}
                                >
                                    {formatCompact(r.value)}
                                    {suffix}
                                </span>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}
