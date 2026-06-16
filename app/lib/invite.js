// Build the Discord invite (OAuth2 authorize) URL from env config.
export function getInviteUrl() {
  const clientId = process.env.NEXT_PUBLIC_DISCORD_CLIENT_ID || "";
  // Default matches the permissions the bot declares in its install params.
  const permissions =
    process.env.NEXT_PUBLIC_DISCORD_INVITE_PERMISSIONS || "271360";

  const params = new URLSearchParams({
    client_id: clientId,
    permissions,
    scope: "bot applications.commands",
  });
  return `https://discord.com/oauth2/authorize?${params.toString()}`;
}

export function hasClientId() {
  return Boolean(process.env.NEXT_PUBLIC_DISCORD_CLIENT_ID);
}

export const SUPPORT_SERVER = "https://discord.gg/9F5npU4Jya";
export const GITHUB_REPO = "https://github.com/JadenLabs/Taiga";
