import { unstable_cache } from "next/cache";
import { connectToDatabase } from "@/app/lib/mongodb";
import { User } from "@/app/lib/models/User";
import { resolveDiscordUser, fallbackUser } from "@/app/lib/discord";

// Categories mirror the bot's /lb command (src/bot/cogs/lb.py).
export const LEADERBOARDS = [
    {
        slug: "beans",
        field: "beans",
        label: "Beans",
        emoji: "🫘",
        blurb: "Most beans banked right now.",
    },
    {
        slug: "golden-beans",
        field: "goldenBeans",
        label: "Golden Beans",
        emoji: "✨",
        blurb: "Prestige currency hoarders.",
    },
    {
        slug: "production",
        field: "generatorRate",
        label: "Production",
        emoji: "🏭",
        blurb: "Highest beans per hour from generators.",
        suffix: "/hr",
    },
    {
        slug: "pets",
        field: "pets",
        label: "Pets",
        emoji: "🐾",
        blurb: "Most times Taiga has been pet.",
    },
    {
        slug: "streaks",
        field: "streak",
        label: "Streak",
        emoji: "⚡",
        blurb: "Longest active daily streak.",
        suffix: " days",
    },
    {
        slug: "highest-streaks",
        field: "highestStreak",
        label: "Best Streak",
        emoji: "🔥",
        blurb: "All-time peak streak.",
        suffix: " days",
    },
    {
        slug: "prestiges",
        field: "prestiges",
        label: "Prestiges",
        emoji: "🐱",
        blurb: "Most lifetimes lived.",
    },
];

export function getLeaderboardMeta(slug) {
    return LEADERBOARDS.find((l) => l.slug === slug) || null;
}

// Query the top N users for a field. Wrapped in unstable_cache so the Mongo
// round-trip + Discord resolution is reused for 5 minutes across requests.
function buildLeaderboard(slug, limit) {
    return unstable_cache(
        async () => {
            const meta = getLeaderboardMeta(slug);
            if (!meta) return [];

            await connectToDatabase();
            const docs = await User.find({ [meta.field]: { $gt: 0 } })
                .sort({ [meta.field]: -1 })
                .limit(limit)
                .select({ _id: 1, [meta.field]: 1, inventory: 1 })
                .lean();

            const rows = await Promise.all(
                docs.map(async (doc, i) => {
                    const id = String(doc._id);
                    const profile =
                        (await resolveDiscordUser(id)) || fallbackUser(id);
                    return {
                        rank: i + 1,
                        id,
                        name: profile.name,
                        avatar: profile.avatar,
                        value: Number(doc[meta.field]) || 0,
                        flair: pickFlair(doc.inventory),
                    };
                }),
            );
            return rows;
        },
        ["leaderboard", slug, String(limit)],
        { revalidate: 300, tags: ["leaderboard", `leaderboard:${slug}`] },
    )();
}

// Cosmetics survive prestige and show on /profile - surface them as a badge.
function pickFlair(inventory) {
    if (!inventory) return null;
    if (inventory.flair_crown) return "👑";
    if (inventory.flair_star) return "🌟";
    if (inventory.flair_ribbon) return "🎀";
    return null;
}

export function getLeaderboard(slug, limit = 25) {
    return buildLeaderboard(slug, limit);
}
