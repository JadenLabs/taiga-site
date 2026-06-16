// Canonical legal text for both the website and the bot's /terms and /privacy
// commands. Keep this in sync with taiga/legal/*.md.

export const LEGAL_LAST_UPDATED = "15 June 2026";

export const TERMS_MD = `# Taiga - Terms of Service

**Last updated: ${LEGAL_LAST_UPDATED}**

Welcome to **Taiga**, a community Discord bot and its companion website. By adding Taiga to a server, using any of its commands, or using this website (the "Site"), you agree to these Terms of Service ("Terms"). If you do not agree, please stop using the bot and the Site.

## 1. The Service
Taiga is a free, hobby Discord bot that provides a cat-themed idle game - petting, fishing, virtual currency ("beans" and "golden beans"), generators, upgrades, prestige, and leaderboards. This website is an informational companion that lists features, provides an invite link, displays public leaderboards, and hosts these legal documents. Both are provided for entertainment only.

## 2. Eligibility
To use Taiga you must meet Discord's own [Terms of Service](https://discord.com/terms), including the minimum age requirement for your country (at least 13). You are responsible for complying with Discord's rules and your server's rules.

## 3. Virtual Items Have No Real-World Value
- Beans, golden beans, items, generators, upgrades, achievements, streaks, and all other in-game progress are **virtual goods with no monetary value**.
- They **cannot** be bought, sold, or exchanged for real money or anything of real-world value.
- They are not your property; they are a feature of the game and may be changed, reset, or removed at any time.

## 4. Fair Play
You agree **not** to:
- Abuse, exploit, or automate the bot (e.g. self-botting, scripts, or macros to farm rewards).
- Knowingly exploit bugs instead of reporting them.
- Attempt to disrupt, overload, reverse-engineer, or gain unauthorized access to the bot, the Site, or their data.
- Scrape, crawl, or place automated load on the Site or its leaderboards beyond normal personal use.
- Use the bot or Site to harass others or violate Discord's Terms or Community Guidelines.

We may reset progress, restrict, or permanently ban accounts that break these rules, at our discretion and without notice.

## 5. Leaderboards & Public Ranking
The bot and the Site display public leaderboards that rank players by in-game stats. If you play Taiga and rank highly, your **public Discord username and avatar** (read live from Discord) may appear on the Site's leaderboards alongside your in-game stats. This information is already public on Discord. If you do not want to appear, you may request data deletion (see the Privacy Policy) or stop playing.

## 6. Changes to the Game
Taiga is under active development. We may add, change, balance, reset, or remove features, items, economies, the Site, or the entire bot at any time, with or without notice. Game balance and rewards are not guaranteed to stay the same.

## 7. Availability
Taiga and the Site are provided **"as is" and "as available"**, with no guarantee of uptime, data preservation, or that they will be error-free. The bot or Site may go offline, lose data, or be discontinued at any time.

## 8. Limitation of Liability
To the maximum extent permitted by law, the developers and contributors of Taiga are **not liable** for any loss of in-game progress, data, or any direct or indirect damages arising from your use of (or inability to use) the bot or the Site.

## 9. Termination
You may stop using Taiga at any time by removing it from your server, no longer using its commands, or no longer visiting the Site. We may suspend or terminate your access at any time, particularly for breaches of these Terms.

## 10. Changes to These Terms
We may update these Terms from time to time. The "Last updated" date above reflects the latest version. Continued use of the bot or Site after changes means you accept the updated Terms.

## 11. Contact
Questions, bug reports, or data requests:
- Discord: the [Taiga Supremacy server](https://discord.gg/9F5npU4Jya) (message **@roc.py**)
- GitHub: [JadenLabs/Taiga](https://github.com/JadenLabs/Taiga)

See also the **Privacy Policy**.
`;

export const PRIVACY_MD = `# Taiga - Privacy Policy

**Last updated: ${LEGAL_LAST_UPDATED}**

This Privacy Policy explains what data **Taiga** (the "bot") and its companion website (the "Site") collect, why, and how it is handled. By using the bot or the Site you agree to this policy. It applies only to Taiga, not to Discord itself or any other service.

## 1. What We Collect (Bot)
Taiga stores the minimum needed to run the game. For each player we keep:
- Your **Discord user ID** (a numeric identifier - not your username, email, or real name).
- **Gameplay data** tied to that ID: pets, beans, golden beans, streaks and highest streak, inventory and items, generators, permanent upgrades, prestige count, achievements, lifetime beans earned, and your passive-income rate.
- **Activity timestamps** used for cooldowns and idle income: when you last pet, fished, and collected, and whether reminder messages have been sent.

We also keep a single anonymous, server-wide counter of how many commands the bot has run. It is not linked to individual users.

## 2. The Website
The Site is informational and **has no accounts, logins, or sign-ups** - you cannot create an account on the Site, and we do not ask you for any personal information.
- The Site reads the same game database **read-only** to display public leaderboards.
- For leaderboard entries, the Site fetches the player's **public Discord username and avatar live from Discord** to show next to their rank. These are displayed only and are **not stored** by the Site.
- The Site uses **caching** to stay fast; cached leaderboard data is public game stats only.
- The Site does not set advertising or tracking cookies.

## 3. What We Do **Not** Collect
- ❌ Message content - the bot does not read or store your messages.
- ❌ Your real name, email address, phone number, or payment information.
- ❌ Site accounts, passwords, or form submissions (there are none).
- ❌ Any data from servers or channels beyond the commands you choose to run.

Your Discord display name and avatar may appear in command responses and on the Site (e.g. profiles and leaderboards), but these are read live from Discord and are **not stored** by us.

## 4. How We Use Your Data
Your data is used only to:
- Run the game (track progress, currency, cooldowns, and idle generation).
- Show profiles, stats, inventories, and leaderboards - in Discord and on the Site.
- Send you **direct messages** *only if* you have opted in by buying reminder items (e.g. the Alarm Clock or Streak Alarm), or for one-time achievement notifications.

We do not use your data for advertising or profiling, and we do not sell it.

## 5. Hosting & Logs
The Site is hosted on **Vercel**. Like any web host, Vercel may automatically process standard technical request data (such as IP address and browser user-agent) to deliver and secure the Site. This is handled by Vercel under its own privacy terms; we do not use it to identify or profile you.

## 6. Direct Messages
The bot may DM you for pet-cooldown reminders or streak warnings if you own the relevant items, and occasionally for achievement notices. If your DMs are closed, these simply fail and nothing happens. You can avoid all DMs by not buying the reminder items and/or closing DMs from server members.

## 7. Storage & Security
Game data is stored in a private database (MongoDB) accessible only to the bot, the Site (read-only), and their operators. We take reasonable steps to protect it, but no system is perfectly secure, and we cannot guarantee absolute security.

## 8. Sharing
We do **not** sell, rent, or share your data with third parties. Your interactions are processed by Discord under [Discord's Privacy Policy](https://discord.com/privacy) and the Site is delivered by Vercel. Data may be disclosed if required by law.

## 9. Data Retention & Deletion
We keep your game data while you use the bot. You may request to **view or delete** all data associated with your Discord ID at any time - see Contact below. Deleting your data erases your game progress, removes you from leaderboards, and is irreversible.

## 10. Children's Privacy
Taiga is not directed at children under the minimum age required by Discord in their country (at least 13). We do not knowingly collect data from anyone below that age.

## 11. Changes to This Policy
We may update this policy from time to time. The "Last updated" date above reflects the latest version. Continued use of the bot or Site after changes means you accept the updated policy.

## 12. Contact
To request your data, ask for deletion, or ask a question:
- Discord: the [Taiga Supremacy server](https://discord.gg/9F5npU4Jya) (message **@roc.py**)
- GitHub: [JadenLabs/Taiga](https://github.com/JadenLabs/Taiga)

See also the **Terms of Service**.
`;
