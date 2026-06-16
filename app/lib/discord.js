import { unstable_cache } from "next/cache";

const API = "https://discord.com/api/v10";

// Resolve a Discord user's display name + avatar from their ID.
// Cached for an hour per user so leaderboard renders don't hammer the API.
// Privacy: only public profile fields are read live, never stored (matches
// the bot's Privacy Policy).
async function fetchDiscordUser(id) {
  const token = process.env.DISCORD_BOT_TOKEN;
  if (!token) return null;

  try {
    const res = await fetch(`${API}/users/${id}`, {
      headers: { Authorization: `Bot ${token}` },
      // Let Next cache the underlying request too.
      next: { revalidate: 3600 },
    });
    if (!res.ok) return null;
    const u = await res.json();

    const name = u.global_name || u.username || "Unknown Cat";
    let avatar;
    if (u.avatar) {
      const ext = u.avatar.startsWith("a_") ? "gif" : "png";
      avatar = `https://cdn.discordapp.com/avatars/${u.id}/${u.avatar}.${ext}?size=64`;
    } else {
      const idx = (BigInt(u.id) >> 22n) % 6n;
      avatar = `https://cdn.discordapp.com/embed/avatars/${idx}.png`;
    }
    return { id: u.id, name, avatar };
  } catch {
    return null;
  }
}

export const resolveDiscordUser = unstable_cache(
  fetchDiscordUser,
  ["discord-user"],
  { revalidate: 3600 }
);

export function fallbackUser(id) {
  const idx = Number(BigInt(id) % 6n);
  return {
    id,
    name: `Player ${String(id).slice(-4)}`,
    avatar: `https://cdn.discordapp.com/embed/avatars/${idx}.png`,
  };
}
