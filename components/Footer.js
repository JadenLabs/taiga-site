import Link from "next/link";
import { SUPPORT_SERVER, GITHUB_REPO } from "@/app/lib/invite";

export default function Footer() {
    return (
        <footer className="mt-24 border-t border-base-content/5 bg-base-200/40">
            <div className="mx-auto max-w-6xl px-4 py-10">
                <div className="flex flex-col gap-8 sm:flex-row sm:justify-between">
                    <div className="max-w-xs">
                        <div className="flex items-center gap-2 text-lg font-extrabold">
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img
                                src="/taiga-avatar.png"
                                alt="Taiga"
                                width={24}
                                height={24}
                                className="h-6 w-6 rounded-md"
                            />
                            <span className="text-primary">Taiga</span>
                        </div>
                        <p className="mt-2 text-sm text-base-content/60">
                            The cutest cat on Discord. A free, cat-themed idle
                            game - pet, fish, prestige, and climb the
                            leaderboards.
                        </p>
                    </div>
                    <div className="grid grid-cols-2 gap-8 text-sm sm:grid-cols-3">
                        <div>
                            <h4 className="mb-2 font-semibold text-base-content/80">
                                Explore
                            </h4>
                            <ul className="space-y-1.5 text-base-content/60">
                                <li>
                                    <Link
                                        href="/features"
                                        className="hover:text-primary"
                                    >
                                        Features
                                    </Link>
                                </li>
                                <li>
                                    <Link
                                        href="/leaderboards"
                                        className="hover:text-primary"
                                    >
                                        Leaderboards
                                    </Link>
                                </li>
                                <li>
                                    <Link
                                        href="/invite"
                                        className="hover:text-primary"
                                    >
                                        Invite
                                    </Link>
                                </li>
                            </ul>
                        </div>
                        <div>
                            <h4 className="mb-2 font-semibold text-base-content/80">
                                Legal
                            </h4>
                            <ul className="space-y-1.5 text-base-content/60">
                                <li>
                                    <Link
                                        href="/terms"
                                        className="hover:text-primary"
                                    >
                                        Terms of Service
                                    </Link>
                                </li>
                                <li>
                                    <Link
                                        href="/privacy"
                                        className="hover:text-primary"
                                    >
                                        Privacy Policy
                                    </Link>
                                </li>
                            </ul>
                        </div>
                        <div>
                            <h4 className="mb-2 font-semibold text-base-content/80">
                                Community
                            </h4>
                            <ul className="space-y-1.5 text-base-content/60">
                                <li>
                                    <a
                                        href={SUPPORT_SERVER}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="hover:text-primary"
                                    >
                                        Discord
                                    </a>
                                </li>
                                <li>
                                    <a
                                        href={GITHUB_REPO}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="hover:text-primary"
                                    >
                                        GitHub
                                    </a>
                                </li>
                            </ul>
                        </div>
                    </div>
                </div>
                <div className="mt-8 border-t border-base-content/5 pt-6 text-xs text-base-content/40">
                    © {new Date().getFullYear()} Taiga · JadenLabs &amp;
                    Community. Not affiliated with Discord.
                </div>
            </div>
        </footer>
    );
}
