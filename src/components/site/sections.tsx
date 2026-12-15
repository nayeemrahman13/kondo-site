import { Archive, CloudOff, Command, RotateCcw, Tags, Trash2, Type } from "lucide-react";
import { cn } from "@/lib/utils";
import { site } from "@/lib/site";
import { TagDot } from "@/components/demo/tag";
import type { Tag } from "@/components/demo/data";
import { AppleLogo, GitHubLogo } from "./brand-icons";
import { DemoVideo } from "./demo-video";
import { KondoIcon } from "./logo";

function SectionHeading({ eyebrow, title, body, className }: { eyebrow: string; title: string; body?: string; className?: string }) {
  return (
    <div className={cn("max-w-2xl", className)}>
      <p className="text-[13px] font-medium text-sea-2">{eyebrow}</p>
      <h2 className="mt-2 text-[clamp(1.85rem,4vw,2.75rem)] font-semibold leading-[1.08] tracking-[-0.035em] text-balance">{title}</h2>
      {body && <p className="mt-4 text-[17px] leading-relaxed text-black/60 text-pretty">{body}</p>}
    </div>
  );
}

/* ---------- Privacy ---------- */

const promises = [
  {
    icon: CloudOff,
    title: "Nothing is uploaded",
    body: "The AI model runs on your Mac’s own chip. No account, no cloud service, no file ever sent anywhere.",
  },
  {
    icon: Trash2,
    title: "Nothing is deleted",
    body: "Kondo adds tags. It only moves files when you approve a cleanup, and then into a folder right next to them.",
  },
  {
    icon: RotateCcw,
    title: "Everything can be undone",
    body: "Every tag, rename and move is written to a log on your Mac. One click puts any of it back.",
  },
];

export function Privacy() {
  return (
    <section id="privacy" className="scroll-mt-16 bg-sea text-white">
      <div className="relative mx-auto max-w-6xl overflow-hidden px-5 py-24 sm:py-28">
        <div
          aria-hidden
          className="pointer-events-none absolute -top-40 left-1/2 h-80 w-[720px] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(255,231,204,0.28),rgba(255,231,204,0))]"
        />
        <div className="relative max-w-2xl">
          <p className="text-[13px] font-medium text-apricot">Private by design</p>
          <h2 className="mt-2 text-[clamp(1.85rem,4vw,2.75rem)] font-semibold leading-[1.08] tracking-[-0.035em] text-balance">
            Your tax forms are none of our business. Literally.
          </h2>
          <p className="mt-4 text-[17px] leading-relaxed text-white/70 text-pretty">
            Kondo has no servers to send your files to. After a one-time model download, it keeps working with Wi-Fi turned
            off.
          </p>
        </div>
        <div className="relative mt-14 grid gap-px overflow-hidden rounded-2xl bg-white/10 sm:grid-cols-3">
          {promises.map(({ icon: Icon, title, body }) => (
            <div key={title} className="bg-sea p-7">
              <Icon className="size-5 text-apricot" />
              <h3 className="mt-5 text-[17px] font-semibold tracking-tight">{title}</h3>
              <p className="mt-2 text-[15px] leading-relaxed text-white/70 text-pretty">{body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- Features ---------- */

const sampleTags: Tag[] = [
  { name: "Receipts & Bills", color: "orange" },
  { name: "Finance & Legal", color: "blue" },
  { name: "Sensitive", color: "red" },
  { name: "Resumes", color: "yellow" },
  { name: "Screenshots", color: "purple" },
  { name: "Photos", color: "green" },
];

function Card({ className, icon: Icon, title, body, children }: {
  className?: string;
  icon: React.ComponentType<{ className?: string }>;
  title: string;
  body: string;
  children?: React.ReactNode;
}) {
  return (
    <div className={cn("flex flex-col overflow-hidden rounded-2xl border border-black/[0.07] bg-white p-7", className)}>
      <Icon className="size-5 text-sky" />
      <h3 className="mt-5 text-[18px] font-semibold tracking-tight">{title}</h3>
      <p className="mt-2 text-[15px] leading-relaxed text-black/60 text-pretty">{body}</p>
      {children && <div className="mt-6 flex flex-1 items-end">{children}</div>}
    </div>
  );
}

export function Features() {
  return (
    <section id="features" className="scroll-mt-16">
      <div className="mx-auto max-w-6xl px-5 py-24 sm:py-32">
        <SectionHeading
          eyebrow="What it does"
          title="Small helpers that add up to a calmer Mac."
          body="Kondo works quietly in the background and uses things your Mac already has, like Finder tags and Spotlight. There’s nothing new to learn."
        />
        <div className="mt-14 grid gap-4 md:grid-cols-6">
          <Card
            className="md:col-span-4"
            icon={Tags}
            title="Color tags Finder already understands"
            body="New downloads get Finder tags the moment they land. They show up in the Finder sidebar, in Spotlight and in every Open dialog. Tax and banking files get a red Sensitive tag."
          >
            <div className="flex flex-wrap gap-1.5">
              {sampleTags.map((t) => (
                <span key={t.name} className="inline-flex items-center gap-1.5 rounded-full border border-black/[0.07] bg-[#fbf9f6] px-2.5 py-1 text-[12px] text-black/70">
                  <TagDot tag={t} className="size-2" /> {t.name}
                </span>
              ))}
              <span className="inline-flex items-center rounded-full px-2.5 py-1 text-[12px] text-black/55">+9 more</span>
            </div>
          </Card>
          <Card
            className="md:col-span-2"
            icon={Command}
            title="Find a file from anywhere"
            body="Press Option–Space and type “stripe invoices last month”. Kondo checks names, tags, dates and the text inside your documents."
          >
            <div className="flex w-full items-center justify-center gap-2 py-2" aria-hidden>
              <kbd className="grid h-14 min-w-14 place-items-center rounded-xl border border-black/10 bg-[#fbf9f6] px-3 font-keys text-xl text-black/70 shadow-[0_2px_0_rgba(0,0,0,0.08)]">⌥</kbd>
              <span className="text-black/40">+</span>
              <kbd className="grid h-14 min-w-32 place-items-center rounded-xl border border-black/10 bg-[#fbf9f6] px-3 font-keys text-[15px] text-black/70 shadow-[0_2px_0_rgba(0,0,0,0.08)]">Space</kbd>
            </div>
          </Card>
          <Card
            className="md:col-span-3"
            icon={Type}
            title="Optional: screenshots with real names"
            body="Off unless you turn it on. Kondo only renames generic names like IMG_4821.jpg, using what’s on screen. Your own filenames stay yours, and sensitive files are never renamed."
          >
            <div className="w-full space-y-1.5 font-mono text-[12px]">
              <p className="truncate text-black/50 line-through decoration-black/30">Screenshot 2026-12-11 at 9.41.22 AM.png</p>
              <p className="truncate text-black/80">Figma – Pricing page redesign.png</p>
            </div>
          </Card>
          <Card
            className="md:col-span-3"
            icon={Archive}
            title="Cleanup you approve"
            body="Once a day Kondo can suggest old installers, outdated versions and expired tickets to archive. Nothing moves until you say so, and nothing is deleted."
          >
            <div className="flex w-full items-center justify-between rounded-lg border border-black/[0.07] bg-[#fbf9f6] px-3 py-2 text-[12px]">
              <span className="text-black/65">7 files archived</span>
              <span className="font-medium text-sea-2">Undo batch</span>
            </div>
          </Card>
        </div>
      </div>
    </section>
  );
}

/* ---------- How it works ---------- */

const steps = [
  { n: "1", title: "Download and open Kondo", body: "Drag it to Applications. On first launch it downloads its AI model once." },
  { n: "2", title: "Choose what it watches", body: "Downloads by default. Add your Desktop or any folder you work out of." },
  { n: "3", title: "Get on with your day", body: "New files are tagged as they arrive, with no pop-ups or menu bar clutter. Press Option–Space whenever you need something." },
];

export function HowItWorks() {
  return (
    <section id="how-it-works" className="scroll-mt-16 border-y border-black/[0.06] bg-white">
      <div className="mx-auto max-w-6xl px-5 py-24 sm:py-28">
        <SectionHeading
          eyebrow="How it works"
          title="See Kondo work in 30 seconds."
          body="New files get tagged, a website’s upload button gets the right file, and anything you’ve downloaded is one search away."
        />
        <div className="mt-12">
          <DemoVideo
            src="/video/kondo-demo.mp4"
            poster="/video/kondo-demo-poster.jpg"
            label="A 30-second walkthrough: Kondo tags a messy Downloads folder, suggests the right file for a job application, and finds an invoice by searching for it."
          />
        </div>
        <h3 className="mt-20 text-[clamp(1.4rem,2.6vw,1.75rem)] font-semibold tracking-[-0.03em]">
          Two minutes to set up. Then you can forget it’s there.
        </h3>
        <ol className="mt-10 grid gap-10 sm:grid-cols-3">
          {steps.map((s) => (
            <li key={s.n}>
              <span className="grid size-9 place-items-center rounded-full bg-sea text-[14px] font-semibold text-white">{s.n}</span>
              <h4 className="mt-5 text-[18px] font-semibold tracking-tight">{s.title}</h4>
              <p className="mt-2 text-[15px] leading-relaxed text-black/60 text-pretty">{s.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
/* ---------- Open source ---------- */

export function OpenSource() {
  return (
    <section>
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-5 pt-24 sm:flex-row sm:items-center">
        <div className="max-w-xl">
          <p className="text-[13px] font-medium text-sea-2">Open source</p>
          <h2 className="mt-2 text-[clamp(1.5rem,3vw,2rem)] font-semibold tracking-[-0.03em]">Free and open source</h2>
          <p className="mt-2 text-[16px] leading-relaxed text-black/60 text-pretty">
            Kondo runs Liquid AI’s d1 model on your Mac. Anyone can inspect the code.
          </p>
        </div>
        <a
          href={site.repo}
          className="press inline-flex h-11 shrink-0 items-center gap-2 rounded-full border border-black/10 bg-white px-5 text-[15px] font-medium text-black/80 transition-[transform,background-color] duration-150 hover:bg-black/[0.02]"
        >
          <GitHubLogo className="size-4" /> View on GitHub
        </a>
      </div>
    </section>
  );
}

/* ---------- Final CTA + footer ---------- */

export function FinalCta() {
  return (
    <section className="px-5 pb-24">
      <div className="relative mx-auto max-w-6xl overflow-hidden rounded-3xl bg-[linear-gradient(180deg,#4b8edd_0%,#98bfe8_42%,#f6dfc9_72%,#ffccb0_100%)] px-6 pb-44 pt-20 text-center sm:pb-52">
        <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-[linear-gradient(180deg,#597ca6,#193558)] sm:h-36" />
        <div aria-hidden className="pointer-events-none absolute bottom-28 left-1/2 size-28 -translate-x-1/2 translate-y-1/2 rounded-full bg-[#fffdf8] shadow-[0_0_80px_40px_rgba(255,244,224,0.7)] sm:bottom-36" />
        <div className="relative">
          <h2 className="mx-auto max-w-2xl text-[clamp(2rem,5vw,3.25rem)] font-semibold leading-[1.05] tracking-[-0.04em] text-sea text-balance">
            Give your Downloads folder a fresh start.
          </h2>
          <p className="mx-auto mt-4 max-w-md text-[17px] text-sea/85">Free. No account required. Nothing deleted.</p>
          <a
            href={site.download}
            className="press mt-9 inline-flex h-12 items-center gap-2 rounded-full bg-foreground px-6 text-[15px] font-medium text-white shadow-[0_10px_30px_-10px_rgba(25,53,88,0.6)] transition-[transform,background-color] duration-150 hover:bg-black"
          >
            <AppleLogo className="-mt-0.5 size-4" />
            Download for Mac
          </a>
          <p className="mt-3 text-[12px] text-sea/85">macOS 15 or later · Apple Silicon</p>
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="border-t border-black/[0.06]">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-5 py-10 text-[13px] text-black/55 sm:flex-row sm:items-center">
        <div className="flex items-center gap-2.5">
          <KondoIcon size={22} />
          <span>Kondo · Made for Mac · Runs on-device with Liquid AI d1</span>
        </div>
        <ul className="flex gap-5">
          <li><a className="transition-colors duration-150 hover:text-black" href={site.repo}>GitHub</a></li>
          <li><a className="transition-colors duration-150 hover:text-black" href={site.releases}>Releases</a></li>
          <li><a className="transition-colors duration-150 hover:text-black" href={`${site.repo}/issues`}>Report an issue</a></li>
        </ul>
      </div>
    </footer>
  );
}
