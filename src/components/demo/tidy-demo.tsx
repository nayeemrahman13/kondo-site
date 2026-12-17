"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowDownToLine, Check, Loader2, Monitor, RotateCcw, Sparkles, FileText, MousePointerClick } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { cn } from "@/lib/utils";
import { useHydrated } from "@/lib/use-hydrated";
import { incomingFiles, messyFiles, type DemoFile } from "./data";
import { FileIcon } from "./file-icon";
import { MacWindow } from "./mac-window";
import { TagDot, TagPill } from "./tag";

type Status = "idle" | "working" | "done";
type Row = DemoFile & { status: Status };

const initialRows = (): Row[] => messyFiles.map((f) => ({ ...f, status: "idle" }));
const ease = [0.23, 1, 0.32, 1] as const;

function explain(row: Row, rename: boolean) {
  return rename && row.renameWhy ? `${row.why} ${row.renameWhy}` : row.why;
}

export function TidyDemo() {
  const [rows, setRows] = useState<Row[]>(initialRows);
  const [phase, setPhase] = useState<"messy" | "running" | "watching">("messy");
  const [rename, setRename] = useState(false);
  const [selected, setSelected] = useState<string | null>(null);
  const [filter, setFilter] = useState<string | null>(null);
  const [incoming, setIncoming] = useState(0);
  const [note, setNote] = useState<string | null>(null);
  const hydrated = useHydrated();
  const timers = useRef<number[]>([]);

  useEffect(() => () => timers.current.forEach(clearTimeout), []);

  const later = (ms: number, fn: () => void) => {
    timers.current.push(window.setTimeout(fn, ms));
  };
  const setStatus = (id: string, status: Status) =>
    setRows((rs) => rs.map((r) => (r.id === id ? { ...r, status } : r)));

  function tidy() {
    setPhase("running");
    setFilter(null);
    setNote(null);
    const step = 260;
    const pending = rows.filter((r) => r.status === "idle");
    pending.forEach((r, i) => {
      later(i * step, () => setStatus(r.id, "working"));
      later(i * step + 550, () => setStatus(r.id, "done"));
    });
    later(Math.max(pending.length - 1, 0) * step + 600, () => setPhase("watching"));
  }

  function processOne(id: string) {
    setNote(null);
    setSelected(id);
    setStatus(id, "working");
    later(600, () => setStatus(id, "done"));
  }

  function onRowClick(row: Row) {
    setNote(null);
    if (row.status === "idle") processOne(row.id);
    else if (row.status === "done") setSelected((s) => (s === row.id ? null : row.id));
  }

  function reset() {
    timers.current.forEach(clearTimeout);
    timers.current = [];
    setRows(initialRows());
    setPhase("messy");
    setSelected(null);
    setFilter(null);
    setIncoming(0);
    setNote(null);
  }

  function simulateDownload() {
    const watching = phase !== "messy" || rows.every((r) => r.status === "done");
    const next = incomingFiles[incoming % incomingFiles.length];
    const id = `${next.id}-${incoming}`;
    setIncoming((n) => n + 1);
    setFilter(null);
    setNote(null);
    setRows((rs) => [{ ...next, id, status: "idle" }, ...rs]);
    if (watching) {
      later(450, () => setStatus(id, "working"));
      later(1100, () => {
        setStatus(id, "done");
        setSelected(id);
      });
    }
  }

  // Tagging every file one by one finishes the demo just like pressing Tidy up.
  const view = phase === "messy" && rows.every((r) => r.status === "done") ? "watching" : phase;

  const doneTags = new Map<string, DemoFile["tags"][number]>();
  rows.forEach((r) => r.status === "done" && r.tags.forEach((t) => doneTags.set(t.name, t)));
  const visible = filter ? rows.filter((r) => r.status === "done" && r.tags.some((t) => t.name === filter)) : rows;
  const selectedRow = visible.find((r) => r.id === selected && r.status === "done");
  const doneCount = rows.filter((r) => r.status === "done").length;
  const renamedCount = rename ? rows.filter((r) => r.status === "done" && r.renamed).length : 0;
  const sensitiveCount = rows.filter((r) => r.status === "done" && r.tags.some((t) => t.name === "Sensitive")).length;

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="min-h-10 text-sm" aria-live="polite">
          {view === "messy" && (
            <p className="pt-2.5 text-black/60">
              Select a file to tag it, or use “Tidy up with Kondo” to tag them all.
            </p>
          )}
          {view === "running" && <p className="pt-2.5 text-black/60">Tagging the sample files…</p>}
          {view === "watching" && (
            <>
              <p className="flex items-center gap-1.5 font-medium text-black/85">
                <Check className="size-4 text-[#1f8a4c]" />
                {doneCount} tagged · {renamedCount} renamed · {sensitiveCount} marked Sensitive. Nothing moved.
              </p>
              <p className="mt-0.5 flex items-center gap-1.5 text-[13px] text-black/55">
                <MousePointerClick className="size-3.5" /> Select a file to see why it got its tag.
              </p>
            </>
          )}
        </div>
        <div className="flex flex-wrap items-center gap-2">
          {view === "messy" ? (
            <Button size="lg" className="press h-11 gap-2 rounded-full bg-[#0066cc] px-5 text-white hover:bg-[#005bb8]" onClick={tidy} disabled={!hydrated}>
              {hydrated ? (
                <>
                  <Sparkles className="size-4" /> Tidy up with Kondo
                </>
              ) : (
                <>
                  <Loader2 className="size-4 animate-spin motion-reduce:animate-none" /> Loading demo…
                </>
              )}
            </Button>
          ) : (
            <>
              <Button
                size="lg"
                variant="outline"
                className="press h-10 gap-2 rounded-full bg-white px-4"
                onClick={reset}
              >
                <RotateCcw className="size-4" /> Undo all
              </Button>
              <Button
                size="lg"
                className="press h-10 gap-2 rounded-full px-4"
                onClick={simulateDownload}
              >
                <ArrowDownToLine className="size-4" /> New download
              </Button>
            </>
          )}
        </div>
      </div>

      <MacWindow
        title={
          <span className="inline-flex items-center gap-1.5">
            <FileIcon kind="folder" className="size-5" /> Downloads
          </span>
        }
        toolbar={
          <span
            className={cn(
              "inline-flex w-[52px] justify-end text-[11px] font-medium transition-opacity duration-200",
              view === "watching" ? "opacity-100" : "opacity-0",
            )}
          >
            <span className="inline-flex items-center gap-1.5 text-black/55">
              <span className="inline-flex size-1.5 rounded-full bg-tag-green" />
              <span className="hidden sm:inline">Watching</span>
            </span>
          </span>
        }
      >
        <label className="flex cursor-pointer items-center justify-between gap-3 border-b border-black/[0.06] bg-white px-4 py-2.5 text-[13px]">
          <span className="min-w-0">
            <span className="font-medium text-black/80">Rename generic files</span>
            <span className="ml-2 hidden text-black/55 sm:inline">Optional · off by default · sensitive files are never renamed</span>
          </span>
          <Switch checked={rename} onCheckedChange={setRename} aria-label="Rename generic files" />
        </label>
        <div className="grid md:grid-cols-[176px_1fr]">
          <aside className="hidden border-r border-black/[0.06] bg-[#edf1f6] p-3 text-[13px] md:block">
            <SidebarLabel>Favorites</SidebarLabel>
            <SidebarItem active={!filter && !note} onClick={() => {
              setFilter(null);
              setSelected(null);
              setNote(null);
            }} icon={<ArrowDownToLine className="size-3.5" />}>Downloads</SidebarItem>
            <SidebarItem
              icon={<Monitor className="size-3.5" />}
              onClick={() => {
                setSelected(null);
                setNote("The real app can also watch your Desktop, where screenshots land. This demo only shows Downloads.");
              }}
            >
              Desktop
            </SidebarItem>
            <SidebarItem
              icon={<FileText className="size-3.5" />}
              onClick={() => {
                setSelected(null);
                setNote("You can add any folder you work out of in Settings › Working Set. This demo only shows Downloads.");
              }}
            >
              Documents
            </SidebarItem>
            <SidebarLabel className="mt-4">Tags</SidebarLabel>
            {doneTags.size === 0 && <p className="px-2 py-1 text-[12px] leading-snug text-black/50">No tags yet</p>}
            {[...doneTags.values()].map((t) => (
              <button
                key={t.name}
                onClick={() => setFilter((f) => (f === t.name ? null : t.name))}
                aria-pressed={filter === t.name}
                className={cn(
                  "flex w-full cursor-pointer items-center gap-2 rounded-md px-2 py-1 text-left text-black/70 transition-colors duration-150 hover:bg-black/[0.04]",
                  filter === t.name && "bg-black/[0.07] text-black",
                )}
              >
                <TagDot tag={t} />
                <span className="truncate">{t.name}</span>
              </button>
            ))}
          </aside>

          <div className="min-w-0">
            {doneTags.size > 0 && (
              <div className="flex gap-1.5 overflow-x-auto border-b border-black/[0.06] px-3 py-2 md:hidden">
                {[...doneTags.values()].map((t) => (
                  <button
                    key={t.name}
                    onClick={() => setFilter((f) => (f === t.name ? null : t.name))}
                    aria-pressed={filter === t.name}
                    className={cn(
                      "inline-flex min-h-9 shrink-0 items-center gap-1.5 rounded-full border border-black/[0.08] px-3 text-[12px] text-black/70",
                      filter === t.name && "border-black/20 bg-black/[0.06] text-black",
                    )}
                  >
                    <TagDot tag={t} className="size-2" /> {t.name}
                  </button>
                ))}
              </div>
            )}
            <div className="hidden grid-cols-[1fr_auto] gap-4 border-b border-black/[0.06] px-4 py-1.5 text-[11px] font-medium text-black/50 sm:grid">
              <span>Name</span>
              <span className="w-24 text-right">Date Added</span>
            </div>
            <ul className="relative h-[400px] overflow-y-auto overscroll-contain px-1.5 sm:h-[352px]">
              <AnimatePresence initial={false}>
                {visible.map((r) => (
                  <motion.li
                    key={r.id}
                    className="rounded-md even:bg-[#f5f5f7]"
                    layout="position"
                    initial={{ opacity: 0, transform: "translateY(-8px)" }}
                    animate={{ opacity: 1, transform: "translateY(0px)" }}
                    exit={{ opacity: 0, pointerEvents: "none", transition: { duration: 0.12 } }}
                    transition={{ duration: 0.25, ease }}
                  >
                    <FileRow row={r} rename={rename} selected={selected === r.id} onSelect={() => onRowClick(r)} />
                  </motion.li>
                ))}
              </AnimatePresence>
              {visible.length === 0 && (
                <li className="px-4 py-10 text-center text-[13px] text-black/55">No files with this tag.</li>
              )}
            </ul>
          </div>
        </div>

        <div className="hidden min-h-[92px] items-start gap-3 border-t border-black/[0.06] bg-[#f5f5f7] px-4 py-3 text-[13px] md:flex">
          <AnimatePresence mode="wait" initial={false}>
            {selectedRow ? (
              <motion.div
                key={selectedRow.id}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0, transition: { duration: 0.1 } }}
                transition={{ duration: 0.18, ease }}
                className="flex min-w-0 gap-3"
              >
                <FileIcon kind={selectedRow.kind} className="mt-0.5 size-9" />
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                    <span className="font-medium text-black/85">Why this tag?</span>
                    {selectedRow.tags.map((t) => (
                      <TagPill key={t.name} tag={t} />
                    ))}
                  </div>
                  <p className="mt-1 leading-relaxed text-black/65 text-pretty">{explain(selectedRow, rename)}</p>
                </div>
              </motion.div>
            ) : note ? (
              <motion.p
                key="note"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0, transition: { duration: 0.1 } }}
                className="self-center text-black/65"
              >
                {note}
              </motion.p>
            ) : (
              <motion.p
                key="hint"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0, transition: { duration: 0.1 } }}
                className="self-center text-black/55"
              >
                {doneCount === 0
                  ? `${rows.length} files, none tagged. Press Tidy up, or click a file to tag just that one.`
                  : "Select a file to see why it got its tag."}
              </motion.p>
            )}
          </AnimatePresence>
        </div>
      </MacWindow>
    </div>
  );
}

function SidebarLabel({ children, className }: { children: React.ReactNode; className?: string }) {
  return <p className={cn("px-2 pb-1 text-[11px] font-semibold text-black/45", className)}>{children}</p>;
}

function SidebarItem({
  children,
  icon,
  active,
  onClick,
}: {
  children: React.ReactNode;
  icon: React.ReactNode;
  active?: boolean;
  onClick?: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-current={active ? "page" : undefined}
      className={cn(
        "flex w-full cursor-pointer items-center gap-2 rounded-md px-2 py-1 text-left text-black/70 transition-colors duration-150",
        active ? "bg-black/[0.07] text-black" : "hover:bg-black/[0.04]",
      )}
    >
      <span className="text-[#007aff]">{icon}</span>
      {children}
    </button>
  );
}

function FileRow({
  row,
  rename,
  selected,
  onSelect,
}: {
  row: Row;
  rename: boolean;
  selected: boolean;
  onSelect: () => void;
}) {
  const done = row.status === "done";
  const isRenamed = done && rename && !!row.renamed;
  const name = isRenamed ? row.renamed! : row.name;
  return (
    <>
      <button
        type="button"
        onClick={onSelect}
        aria-pressed={selected}
        aria-busy={row.status === "working"}
        className={cn(
          "relative grid w-full cursor-pointer grid-cols-[1fr_auto] items-center gap-4 rounded-md px-2.5 py-2 sm:py-1 text-left transition-colors duration-150 hover:bg-black/[0.025]",
          selected && "bg-sky/[0.09] hover:bg-sky/[0.12]",
        )}
      >
        {row.status === "working" && <span className="shimmer pointer-events-none absolute inset-0" aria-hidden />}
        <span className="flex min-w-0 items-center gap-2">
          <FileIcon kind={row.kind} className="size-7" />
          <span className="min-w-0 flex-1">
            <span className="flex min-w-0 items-center gap-2">
              <AnimatePresence mode="popLayout" initial={false}>
                <motion.span
                  key={name}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.18, ease }}
                  className="truncate text-[13px] text-black/85"
                >
                  {name}
                </motion.span>
              </AnimatePresence>
              <span className="flex shrink-0 gap-1">
                {done &&
                  row.tags.map((t, i) => (
                    <motion.span
                      key={t.name}
                      initial={{ opacity: 0, transform: "scale(0.6)" }}
                      animate={{ opacity: 1, transform: "scale(1)" }}
                      transition={{ duration: 0.22, delay: i * 0.05, ease }}
                      className="inline-flex"
                    >
                      <TagDot tag={t} />
                    </motion.span>
                  ))}
              </span>
            </span>
            <span className="block h-4 truncate text-[12px] text-black/55">
              {row.status === "working" && "Reading…"}
              {isRenamed && `was ${row.name}`}
              {done && !isRenamed && row.tags.map((t) => t.name).join(", ")}
              {row.status === "idle" && row.size}
            </span>
          </span>
        </span>
        <span className="hidden w-24 text-right text-[12px] text-black/50 sm:block">{row.added}</span>
      </button>
      {selected && done && (
        <div className="border-b border-black/[0.04] bg-sky/[0.05] px-4 py-3 text-[13px] leading-relaxed text-black/70 md:hidden">
          <span className="font-medium text-black/85">Why this tag? </span>
          {explain(row, rename)}
        </div>
      )}
    </>
  );
}
