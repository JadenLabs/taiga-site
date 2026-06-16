import Link from "next/link";
import { FEATURES, HIGHLIGHTS } from "@/app/lib/features";
import { getInviteUrl } from "@/app/lib/invite";

export const dynamic = "force-static";

export const metadata = {
    title: "Features",
    description:
        "Everything Taiga can do: petting & streaks, idle generators, fishing, the shop, mystery boxes, prestige, permanent upgrades, achievements, profiles, and leaderboards.",
};

export default function FeaturesPage() {
    const invite = getInviteUrl();
    return (
        <div className="mx-auto max-w-5xl px-4 py-16">
            <header className="max-w-2xl">
                <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
                    Features of <span className="text-primary">Taiga</span>
                </h1>
                <p className="mt-3 text-lg text-base-content/70">
                    A surprisingly deep cat-themed idle game - every mechanic
                    lives a slash command away.
                </p>
            </header>

            <dl className="mt-10 grid grid-cols-2 gap-px overflow-hidden rounded-box border border-base-300 bg-base-300 sm:grid-cols-4">
                {HIGHLIGHTS.map((h) => (
                    <div key={h.label} className="bg-base-100 px-5 py-4">
                        <dt className="text-2xl font-bold text-base-content">
                            {h.value}
                        </dt>
                        <dd className="mt-0.5 text-xs text-base-content/50">
                            {h.label}
                        </dd>
                    </div>
                ))}
            </dl>

            <div className="mt-6 grid gap-px overflow-hidden rounded-box border border-base-300 bg-base-300 sm:grid-cols-2">
                {FEATURES.map((f) => (
                    <article key={f.title} className="bg-base-100 p-6">
                        <div className="flex items-start gap-4">
                            <div className="grid h-11 w-11 shrink-0 place-items-center rounded-btn bg-base-200 text-xl">
                                {f.icon}
                            </div>
                            <div>
                                <h2 className="font-semibold">{f.title}</h2>
                                <p className="text-xs uppercase tracking-wide text-base-content/40">
                                    {f.tagline}
                                </p>
                                <p className="mt-2 text-sm leading-relaxed text-base-content/70">
                                    {f.body}
                                </p>
                            </div>
                        </div>
                    </article>
                ))}
            </div>

            <div className="mt-12 flex flex-wrap items-center gap-4">
                <a
                    href={invite}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-primary"
                >
                    Add Taiga to your server
                </a>
                <Link
                    href="/leaderboards"
                    className="link link-hover text-sm text-primary"
                >
                    Or peek at the leaderboards →
                </Link>
            </div>
        </div>
    );
}
