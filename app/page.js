import Link from "next/link";
import { FEATURES, HIGHLIGHTS } from "@/app/lib/features";
import { getInviteUrl, SUPPORT_SERVER } from "@/app/lib/invite";

// Marketing home page - fully static, cached at the edge.
export const dynamic = "force-static";

export default function HomePage() {
    const invite = getInviteUrl();

    return (
        <div>
            {/* Hero */}
            <section className="mx-auto max-w-6xl px-4 pb-20 pt-16 sm:pt-24">
                <div className="grid items-center gap-12 lg:grid-cols-2">
                    <div>
                        <div className="inline-flex items-center gap-2 rounded-full border border-base-300 bg-base-200 px-3 py-1 text-sm text-base-content/70">
                            <span>🐾</span> The cutest cat on Discord
                        </div>
                        <h1 className="mt-5 text-4xl font-bold leading-tight tracking-tight sm:text-5xl">
                            Meet <span className="text-primary">Taiga</span>,
                            your bean-hoarding idle cat.
                        </h1>
                        <p className="mt-5 max-w-xl text-lg text-base-content/70">
                            Pet Taiga for beans, build generators that print
                            them while you sleep, go fishing, open mystery
                            boxes, and prestige your way to the top of the
                            global leaderboards.
                        </p>
                        <div className="mt-8 flex flex-wrap gap-3">
                            <a
                                href={invite}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="btn btn-primary"
                            >
                                Add to Discord
                            </a>
                            <Link href="/features" className="btn btn-ghost">
                                Explore features
                            </Link>
                        </div>
                        <dl className="mt-12 grid max-w-md grid-cols-4 gap-6">
                            {HIGHLIGHTS.map((h) => (
                                <div key={h.label}>
                                    <dt className="text-2xl font-bold text-base-content">
                                        {h.value}
                                    </dt>
                                    <dd className="mt-0.5 text-xs text-base-content/50">
                                        {h.label}
                                    </dd>
                                </div>
                            ))}
                        </dl>
                    </div>

                    {/* Photo of the real Taiga - demonstrates the /pet mechanic */}
                    <div className="mx-auto w-full max-w-sm">
                        <figure className="overflow-hidden rounded-box border border-base-300 bg-base-200">
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img
                                src="/taiga-photo.jpg"
                                alt="Taiga, a tuxedo cat, sitting at a patio table"
                                width={788}
                                height={1400}
                                className="aspect-[4/5] w-full object-cover object-center"
                            />
                            <figcaption className="border-t border-base-300 p-4">
                                <div className="flex items-center gap-3">
                                    {/* eslint-disable-next-line @next/next/no-img-element */}
                                    <img
                                        src="/taiga-avatar.png"
                                        alt=""
                                        width={40}
                                        height={40}
                                        className="h-10 w-10 rounded-full"
                                    />
                                    <div className="min-w-0">
                                        <div className="font-semibold">
                                            This is Taiga
                                        </div>
                                        <div className="text-sm text-base-content/60">
                                            Pet him for +1,150 beans
                                        </div>
                                    </div>
                                </div>
                                <div className="mt-4">
                                    <div className="text-xs font-medium uppercase tracking-wide text-base-content/40">
                                        A new photo every pet
                                    </div>
                                    <div className="mt-2 grid grid-cols-4 gap-2">
                                        {[1, 2, 3, 4].map((n) => (
                                            // eslint-disable-next-line @next/next/no-img-element
                                            <img
                                                key={n}
                                                src={`/taiga-pet-${n}.jpg`}
                                                alt={`Another photo of Taiga (${n})`}
                                                width={300}
                                                height={300}
                                                className="aspect-square w-full rounded-btn object-cover"
                                                loading="lazy"
                                            />
                                        ))}
                                    </div>
                                </div>
                            </figcaption>
                        </figure>
                    </div>
                </div>
            </section>

            {/* Feature preview */}
            <section className="border-t border-base-300 bg-base-200/30">
                <div className="mx-auto max-w-6xl px-4 py-16">
                    <div className="mb-10 flex items-end justify-between gap-4">
                        <div>
                            <h2 className="text-2xl font-bold sm:text-3xl">
                                Everything Taiga can do
                            </h2>
                            <p className="mt-2 text-base-content/60">
                                A deep idle economy, all in Discord.
                            </p>
                        </div>
                        <Link
                            href="/features"
                            className="link link-hover hidden shrink-0 text-sm text-primary sm:inline"
                        >
                            View all features →
                        </Link>
                    </div>
                    <div className="grid gap-px overflow-hidden rounded-box border border-base-300 bg-base-300 sm:grid-cols-2 lg:grid-cols-3">
                        {FEATURES.slice(0, 6).map((f) => (
                            <div key={f.title} className="bg-base-100 p-6">
                                <div className="text-2xl">{f.icon}</div>
                                <h3 className="mt-3 font-semibold">
                                    {f.title}
                                </h3>
                                <p className="mt-1.5 text-sm leading-relaxed text-base-content/65">
                                    {f.body}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className="mx-auto max-w-6xl px-4 py-16">
                <div className="rounded-box border border-base-300 bg-base-200 p-8 sm:p-10">
                    <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
                        <div>
                            <h2 className="text-xl font-bold sm:text-2xl">
                                Ready to start hoarding beans?
                            </h2>
                            <p className="mt-2 text-base-content/70">
                                Add Taiga to your server, or compare your stats
                                on the leaderboards.
                            </p>
                        </div>
                        <div className="flex flex-wrap gap-3">
                            <a
                                href={invite}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="btn btn-primary"
                            >
                                Add to Discord
                            </a>
                            <Link
                                href="/leaderboards"
                                className="btn btn-ghost"
                            >
                                Leaderboards
                            </Link>
                            <a
                                href={SUPPORT_SERVER}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="btn btn-ghost"
                            >
                                Support server
                            </a>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
}
