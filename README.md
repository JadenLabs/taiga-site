# Taiga - Website

The companion website for **Taiga**, the cutest cat on Discord - a free,
cat-themed idle game bot. Built to deploy on Vercel.

## Stack

- **Next.js 14** (App Router) + **React 18**
- **Tailwind CSS 3** + **daisyUI 4** (custom `taiga` theme using the bot's palette)
- **Mongoose 8** - read-only access to the bot's MongoDB for leaderboards

## Pages

| Route                      | What it is                             |
| -------------------------- | -------------------------------------- |
| `/`                        | Marketing home (static)                |
| `/features`                | Full feature list (static)             |
| `/invite`                  | Add-to-Discord page (static)           |
| `/leaderboards/[category]` | 7 global leaderboards, ISR every 5 min |
| `/terms`, `/privacy`       | Legal docs (static)                    |

## Caching

- Marketing & legal pages are statically rendered (`force-static`).
- Leaderboard pages use ISR (`revalidate = 300`) **and** wrap the Mongo query +
  Discord lookups in `unstable_cache` (5 min) so the DB round-trip is reused.
- Discord username/avatar lookups are cached per-user for 1 hour.
- The Mongoose connection is cached on `global` for serverless reuse.

## Environment

Copy `.env.example` to `.env.local` and fill in:

| Var                                      | Purpose                                                    |
| ---------------------------------------- | ---------------------------------------------------------- |
| `MONGO_URI`                              | Same MongoDB cluster the bot uses (reads the `main` DB)    |
| `MONGO_DB_NAME`                          | Optional, defaults to `main`                               |
| `DISCORD_BOT_TOKEN`                      | Resolves player names/avatars for leaderboards (read-only) |
| `NEXT_PUBLIC_DISCORD_CLIENT_ID`          | Bot application ID - builds the invite link                |
| `NEXT_PUBLIC_DISCORD_INVITE_PERMISSIONS` | Optional OAuth permissions integer                         |

## Develop

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
```

## Deploy (Vercel)

1. Import the repo into Vercel (root = this directory).
2. Add the environment variables above in the project settings.
3. Deploy. ISR + the data-layer cache keep MongoDB load minimal.
