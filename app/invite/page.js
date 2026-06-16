import Link from "next/link";
import {
    getInviteUrl,
    hasClientId,
    SUPPORT_SERVER,
    GITHUB_REPO,
} from "@/app/lib/invite";

export const dynamic = "force-static";

export const metadata = {
    title: "Invite",
    description:
        "Add Taiga, the cutest cat on Discord, to your server in a couple of clicks.",
};

const STEPS = [
    {
        n: 1,
        t: "Click invite",
        d: "Hit the button below and pick the server you want Taiga in.",
    },
    {
        n: 2,
        t: "Authorize",
        d: "Approve the requested permissions - Taiga only needs what it uses.",
    },
    {
        n: 3,
        t: "Run /pet",
        d: "Type a slash command and start hoarding beans right away.",
    },
];

export default function InvitePage() {
    const invite = getInviteUrl();
    const ready = hasClientId();

    return (
        <div className="mx-auto max-w-3xl px-4 py-20">
            <header className="text-center">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                    src="/taiga-avatar.png"
                    alt="Taiga"
                    width={80}
                    height={80}
                    className="mx-auto h-20 w-20 rounded-2xl border border-base-300"
                />
                <h1 className="mt-6 text-3xl font-bold tracking-tight sm:text-4xl">
                    Invite <span className="text-primary">Taiga</span>
                </h1>
                <p className="mx-auto mt-3 max-w-xl text-lg text-base-content/70">
                    Bring the cutest cat on Discord to your community. Taiga is
                    free, uses slash commands, and works out of the box.
                </p>

                <div className="mt-8">
                    {ready ? (
                        <a
                            href={invite}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn btn-primary btn-wide"
                        >
                            Add to Discord
                        </a>
                    ) : (
                        <div className="mx-auto max-w-md">
                            <button
                                className="btn btn-primary btn-wide btn-disabled"
                                aria-disabled="true"
                            >
                                Add to Discord
                            </button>
                            <div
                                role="alert"
                                className="alert alert-warning mt-4 text-left text-sm"
                            >
                                <span>
                                    Invite link not configured yet. Set{" "}
                                    <code className="font-mono">
                                        NEXT_PUBLIC_DISCORD_CLIENT_ID
                                    </code>{" "}
                                    to the bot&apos;s application ID to enable
                                    this button.
                                </span>
                            </div>
                        </div>
                    )}
                </div>
            </header>

            <ol className="mt-14 grid gap-px overflow-hidden rounded-box border border-base-300 bg-base-300 sm:grid-cols-3">
                {STEPS.map((s) => (
                    <li key={s.n} className="bg-base-100 p-6">
                        <div className="grid h-8 w-8 place-items-center rounded-full border border-base-300 text-sm font-semibold text-base-content/70">
                            {s.n}
                        </div>
                        <h3 className="mt-3 font-semibold">{s.t}</h3>
                        <p className="mt-1 text-sm text-base-content/65">
                            {s.d}
                        </p>
                    </li>
                ))}
            </ol>

            <div className="mt-10 flex flex-wrap justify-center gap-6 text-sm">
                <a
                    href={SUPPORT_SERVER}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="link link-hover text-primary"
                >
                    Support server
                </a>
                <a
                    href={GITHUB_REPO}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="link link-hover text-primary"
                >
                    GitHub
                </a>
                <Link href="/features" className="link link-hover text-primary">
                    See features
                </Link>
            </div>
        </div>
    );
}
