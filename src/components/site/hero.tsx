import { ArrowDown } from "lucide-react";
import { Demo } from "@/components/demo/demo";
import { site } from "@/lib/site";
import { AppleLogo } from "./brand-icons";
import { KondoIcon } from "./logo";

export function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-[1100px] bg-[linear-gradient(180deg,#dfeaf7_0%,#eef2f6_28%,#f8efe6_52%,#fbf9f6_78%)]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-[320px] h-[520px] w-[900px] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(255,214,184,0.55),rgba(255,214,184,0))]"
      />

      <div className="relative mx-auto max-w-6xl px-5 pb-16 pt-10 sm:pt-14">
        <div className="mx-auto flex max-w-3xl flex-col items-center text-center">
          <div className="rise">
            <KondoIcon size={72} className="drop-shadow-[0_12px_24px_rgba(25,53,88,0.25)]" />
          </div>
          <p className="rise mt-4 text-[13px] font-medium text-black/55 [animation-delay:30ms]">
            Free and open source · for Mac
          </p>
          <h1 className="rise mt-3 text-[clamp(2.5rem,7vw,4.5rem)] font-semibold leading-[1.02] tracking-[-0.045em] text-balance [animation-delay:60ms]">
            A tidy Downloads folder. Without the tidying.
          </h1>
          <p className="rise mt-5 max-w-2xl text-[clamp(1.05rem,2vw,1.25rem)] leading-relaxed text-black/60 text-pretty [animation-delay:90ms]">
            Kondo automatically adds color tags to new downloads in Finder. It can also rename screenshots and suggest the
            right file when a website asks you to upload one. Everything runs on your Mac.
          </p>
          <div className="rise mt-8 flex flex-col items-center gap-3 sm:flex-row [animation-delay:120ms]">
            <a
              href={site.download}
              className="press inline-flex h-12 items-center gap-2 rounded-full bg-foreground px-6 text-[15px] font-medium text-white shadow-[0_8px_24px_-8px_rgba(29,29,31,0.6)] transition-[transform,background-color] duration-150 hover:bg-black"
            >
              <AppleLogo className="-mt-0.5 size-4" />
              Download for Mac
            </a>
            <a
              href="#demo"
              className="press inline-flex h-12 items-center gap-2 rounded-full border border-black/10 bg-white/70 px-6 text-[15px] font-medium text-black/80 backdrop-blur transition-[transform,background-color] duration-150 hover:bg-white"
            >
              Try the interactive demo
              <ArrowDown className="size-4" />
            </a>
          </div>
          <p className="rise mt-4 text-[12px] text-black/55 [animation-delay:120ms]">
            Version {site.version} · macOS 15 or later · Apple Silicon · {site.dmgSize}
          </p>
        </div>

        <div id="demo" className="rise mx-auto mt-12 max-w-5xl scroll-mt-20 [animation-delay:120ms]">
          <h2 className="text-center text-2xl font-semibold tracking-tight sm:text-3xl">Try Kondo in your browser</h2>
          <p className="mb-5 mt-2 text-center text-sm text-black/65">
            Sample files only. No installation or access to your files.
          </p>
          <Demo />
        </div>
      </div>
    </section>
  );
}
