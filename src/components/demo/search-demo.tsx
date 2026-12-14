"use client";

import { useRef, useState } from "react";
import { ArrowLeft, CornerDownLeft, Search } from "lucide-react";
import { cn } from "@/lib/utils";
import { searchFiles, searchSuggestions, type SearchFile } from "./data";
import { FileIcon } from "./file-icon";
import { TagDot, TagPill } from "./tag";

const stopwords = new Set(["the", "a", "an", "that", "my", "from", "for", "of", "in", "with", "find", "me", "show"]);

function normalize(word: string) {
  return word.length > 4 && word.endsWith("s") ? word.slice(0, -1) : word;
}

function search(query: string): SearchFile[] {
  const tokens = query
    .toLowerCase()
    .split(/[^\p{L}\p{N}&@]+/u)
    .filter((t) => t && !stopwords.has(t))
    .map(normalize);
  if (tokens.length === 0) return searchFiles.slice(0, 5);
  return searchFiles.filter((f) => {
    const hay = `${f.name} ${f.tags.map((t) => t.name).join(" ")} ${f.excerpt} ${f.terms} ${f.folder}`.toLowerCase();
    return tokens.every((t) => hay.includes(t));
  });
}

export function SearchDemo() {
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const [opened, setOpened] = useState<SearchFile | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const results = search(query).slice(0, 6);
  const activeIndex = Math.min(active, Math.max(results.length - 1, 0));

  function update(q: string) {
    setQuery(q);
    setActive(0);
    setOpened(null);
  }

  function back() {
    setOpened(null);
    inputRef.current?.focus();
  }

  function onKeyDown(e: React.KeyboardEvent) {
    if (opened) {
      if (e.key === "Escape" || e.key === "Backspace") {
        e.preventDefault();
        back();
      }
      return;
    }
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActive((i) => Math.min(i + 1, results.length - 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActive((i) => Math.max(i - 1, 0));
    } else if (e.key === "Enter" && results[activeIndex]) {
      setOpened(results[activeIndex]);
    }
  }

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-wrap items-center gap-2 text-sm text-black/60">
        <span>Search the way you’d ask a friend. Try:</span>
        {searchSuggestions.map((s) => (
          <button
            key={s}
            onClick={() => {
              update(s);
              inputRef.current?.focus();
            }}
            className="press min-h-9 rounded-full border border-black/10 bg-white px-3 text-[13px] text-black/70 transition-colors duration-150 hover:bg-black/[0.03]"
          >
            {s}
          </button>
        ))}
      </div>

      <div className="relative overflow-hidden rounded-2xl border border-black/10 bg-[linear-gradient(180deg,#4b8edd_0%,#98bfe8_45%,#f6dfc9_78%,#ffccb0_100%)] px-3 py-10 shadow-[0_30px_80px_-20px_rgba(25,53,88,0.35)] sm:px-10 sm:py-16">
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[22%] bg-[linear-gradient(180deg,#597ca6,#193558)]" aria-hidden />
        <div className="pointer-events-none absolute left-1/2 top-[64%] size-24 -translate-x-1/2 rounded-full bg-[#fff4e0] opacity-70 blur-2xl" aria-hidden />

        <div className="relative mx-auto max-w-[620px] overflow-hidden rounded-2xl border border-white/50 bg-white/85 shadow-[0_24px_60px_-12px_rgba(25,53,88,0.5)] backdrop-blur-2xl">
          <label className="flex items-center gap-3 border-b border-black/[0.06] px-4">
            <Search className="size-5 shrink-0 text-black/45" />
            <input
              ref={inputRef}
              value={query}
              onChange={(e) => update(e.target.value)}
              onKeyDown={onKeyDown}
              placeholder="Find a file…"
              aria-label="Search demo files"
              className="h-14 w-full bg-transparent text-[17px] text-black/85 outline-none placeholder:text-black/40"
            />
          </label>

          <div className="h-[316px]">
            {opened ? (
              <Preview file={opened} onBack={back} />
            ) : (
              <>
                <p className="px-4 pb-1 pt-2.5 text-[11px] font-semibold text-black/50">
                  {query.trim() ? `${results.length} ${results.length === 1 ? "match" : "matches"}` : "Recent"}
                </p>
                <ul className="h-[284px] overflow-y-auto px-1.5 pb-1.5" role="listbox" aria-label="Results">
                  {results.map((f, i) => (
                    <li key={f.name} role="option" aria-selected={i === activeIndex}>
                      <button
                        onMouseMove={() => setActive(i)}
                        onClick={() => setOpened(f)}
                        className={cn(
                          "flex w-full items-center gap-3 rounded-lg px-2.5 py-2 text-left",
                          i === activeIndex && "bg-sky/[0.12]",
                        )}
                      >
                        <FileIcon kind={f.kind} />
                        <span className="min-w-0 flex-1">
                          <span className="flex items-center gap-2">
                            <span className="truncate text-[14px] text-black/85">{f.name}</span>
                            <span className="flex shrink-0 gap-1">
                              {f.tags.map((t) => (
                                <TagDot key={t.name} tag={t} className="size-2" />
                              ))}
                            </span>
                          </span>
                          <span className="block truncate text-[12px] text-black/60">{f.excerpt}</span>
                        </span>
                        <span className="hidden shrink-0 text-right text-[11px] text-black/50 sm:block">
                          {f.folder}
                          <br />
                          {f.added}
                        </span>
                        {i === activeIndex && <CornerDownLeft className="hidden size-4 shrink-0 text-black/40 sm:block" />}
                      </button>
                    </li>
                  ))}
                  {results.length === 0 && (
                    <li className="px-3 py-10 text-center text-[13px] text-black/55">
                      Nothing in this demo matches “{query}”. Try one of the suggestions above.
                    </li>
                  )}
                </ul>
              </>
            )}
          </div>

          <div className="flex items-center justify-between gap-3 border-t border-black/[0.06] bg-black/[0.02] px-4 py-2 text-[11px] text-black/55">
            <span className="truncate">
              <span className="sm:hidden">{opened ? "Tap Back to return" : "Tap a file to preview it"}</span>
              <span className="hidden font-keys sm:inline">
                {opened ? "esc to go back" : "↑ ↓ to move · ↩ to preview"}
              </span>
            </span>
            <span className="hidden shrink-0 font-keys sm:inline">
              <kbd className="rounded border border-black/10 bg-white px-1">⌥</kbd>{" "}
              <kbd className="rounded border border-black/10 bg-white px-1">Space</kbd> from anywhere
            </span>
          </div>
        </div>
      </div>
      <p className="text-[13px] leading-relaxed text-black/60 text-pretty">
        On your Mac, press Option–Space from any app. Kondo searches names, tags, dates and the text inside your documents. It
        understands phrases like “last month”.
      </p>
    </div>
  );
}

function Preview({ file, onBack }: { file: SearchFile; onBack: () => void }) {
  return (
    <div className="flex h-full flex-col px-4 py-3">
      <button
        onClick={onBack}
        className="press inline-flex min-h-9 w-fit items-center gap-1.5 rounded-md px-1.5 text-[13px] font-medium text-sea-2 hover:bg-sky/10"
      >
        <ArrowLeft className="size-4" /> Back to results
      </button>
      <div className="flex flex-1 flex-col items-center justify-center text-center">
        <FileIcon kind={file.kind} className="size-14" />
        <p className="mt-3 max-w-full truncate text-[15px] font-medium text-black/85">{file.name}</p>
        <p className="mt-1 text-[12px] text-black/55">
          {file.folder} · {file.added}
        </p>
        <div className="mt-3 flex flex-wrap justify-center gap-1.5">
          {file.tags.map((t) => (
            <TagPill key={t.name} tag={t} />
          ))}
        </div>
        <p className="mt-4 max-w-sm rounded-lg border border-black/[0.06] bg-white px-3 py-2 text-[13px] leading-relaxed text-black/70">
          {file.excerpt}
        </p>
        <p className="mt-2 text-[11px] text-black/50">On your Mac this opens the file, or Quick Look previews it.</p>
      </div>
    </div>
  );
}
