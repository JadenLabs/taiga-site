import Link from "next/link";
import { getInviteUrl } from "@/app/lib/invite";

const LINKS = [
  { href: "/features", label: "Features" },
  { href: "/leaderboards", label: "Leaderboards" },
  { href: "/invite", label: "Invite" },
];

export default function Navbar() {
  const invite = getInviteUrl();
  return (
    <header className="sticky top-0 z-50 border-b border-base-content/5 bg-base-100/70 backdrop-blur-md">
      <div className="navbar mx-auto max-w-6xl px-4">
        <div className="navbar-start">
          <div className="dropdown">
            <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden" aria-label="Menu">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </div>
            <ul tabIndex={0} className="menu menu-sm dropdown-content z-[60] mt-3 w-52 gap-1 rounded-box bg-base-200 p-2 shadow-xl">
              {LINKS.map((l) => (
                <li key={l.href}>
                  <Link href={l.href}>{l.label}</Link>
                </li>
              ))}
            </ul>
          </div>
          <Link href="/" className="btn btn-ghost gap-2 text-xl font-extrabold">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/taiga-avatar.png" alt="Taiga" width={28} height={28} className="h-7 w-7 rounded-lg" />
            <span className="text-primary">Taiga</span>
          </Link>
        </div>
        <nav className="navbar-center hidden lg:flex">
          <ul className="menu menu-horizontal gap-1 px-1 font-medium">
            {LINKS.map((l) => (
              <li key={l.href}>
                <Link href={l.href}>{l.label}</Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="navbar-end">
          <a href={invite} target="_blank" rel="noopener noreferrer" className="btn btn-primary btn-sm sm:btn-md">
            Add to Discord
          </a>
        </div>
      </div>
    </header>
  );
}
