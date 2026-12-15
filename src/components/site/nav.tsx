import Link from "next/link";
import { site } from "@/lib/site";
import { Logo } from "./logo";
import { AppleLogo, GitHubLogo } from "./brand-icons";

const links = [
  { href: "#demo", label: "Demo" },
  { href: "#features", label: "Features" },
  { href: "#how-it-works", label: "How it works" },
  { href: "#privacy", label: "Privacy" },
  { href: "#faq", label: "FAQ" },
];

export function Nav() {
  return (
    <header className="sticky top-0 z-50 border-b border-black/[0.05] bg-background/75 backdrop-blur-xl supports-[backdrop-filter]:bg-background/60">
      <nav className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-4 px-5">
        <Link href="/" aria-label="Kondo home" className="rounded-md">
          <Logo />
        </Link>
        <ul className="hidden items-center gap-1 text-[14px] text-black/65 md:flex">
          {links.map((l) => (
            <li key={l.href}>
              <a href={l.href} className="rounded-md px-3 py-1.5 transition-colors duration-150 hover:text-black">
                {l.label}
              </a>
            </li>
          ))}
        </ul>
        <div className="flex items-center gap-2">
          <a
            href={site.repo}
            aria-label="Kondo on GitHub"
            className="inline-flex h-9 items-center gap-1.5 rounded-full px-2.5 text-[14px] text-black/65 transition-colors duration-150 hover:bg-black/[0.04] hover:text-black"
          >
            <GitHubLogo className="size-[18px]" />
            <span className="hidden md:inline">GitHub</span>
          </a>
          <a
            href={site.download}
            className="press inline-flex h-9 items-center gap-1.5 rounded-full bg-foreground px-4 text-[14px] font-medium text-white transition-[transform,background-color] duration-150 hover:bg-black"
          >
            <AppleLogo className="-mt-0.5 size-3.5" />
            Download
          </a>
        </div>
      </nav>
    </header>
  );
}
