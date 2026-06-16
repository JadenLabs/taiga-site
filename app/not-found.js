import Link from "next/link";

export default function NotFound() {
    return (
        <div className="mx-auto max-w-xl px-4 py-28 text-center">
            <div className="text-7xl">🙀</div>
            <h1 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl">
                404 - Taiga ran off
            </h1>
            <p className="mt-3 text-base-content/70">
                This page doesn&apos;t exist. Maybe it&apos;s napping somewhere
                else.
            </p>
            <div className="mt-8 flex justify-center gap-3">
                <Link href="/" className="btn btn-primary">
                    Go home
                </Link>
                <Link href="/leaderboards" className="btn btn-outline">
                    Leaderboards
                </Link>
            </div>
        </div>
    );
}
