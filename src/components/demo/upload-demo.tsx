"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Check, ChevronLeft, ChevronRight, Lock, Paperclip, RotateCw, Sparkles, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { pickerFiles, uploadFields, type PickerFile, type UploadField } from "./data";
import { FileIcon } from "./file-icon";
import { MacWindow } from "./mac-window";
import { TagDot } from "./tag";

const ease = [0.23, 1, 0.32, 1] as const;

export function UploadDemo() {
  const [openField, setOpenField] = useState<UploadField | null>(null);
  const [attached, setAttached] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);
  const triggerRef = useRef<HTMLElement | null>(null);

  const allDone = uploadFields.every((f) => attached[f.id]);

  function open(f: UploadField, e: React.MouseEvent<HTMLButtonElement>) {
    triggerRef.current = e.currentTarget;
    setOpenField(f);
  }
  function close() {
    setOpenField(null);
    requestAnimationFrame(() => triggerRef.current?.focus());
  }
  function restart() {
    setAttached({});
    setSubmitted(false);
  }

  return (
    <div className="flex flex-col gap-4">
      <div className="flex min-h-10 flex-wrap items-center justify-between gap-3">
        <p className="text-sm text-black/60" aria-live="polite">
          {allDone
            ? "All three attached, without digging through folders."
            : "A job application wants three files. Click “Choose file…” and see which file Kondo puts on top."}
        </p>
        {Object.keys(attached).length > 0 && !submitted && (
          <Button variant="outline" size="lg" className="press h-10 rounded-full bg-white px-4" onClick={restart}>
            Start over
          </Button>
        )}
      </div>

      <MacWindow
        title={
          <span className="mx-auto flex h-7 max-w-[340px] items-center justify-center gap-1.5 rounded-md bg-black/[0.05] px-3 text-[12px] font-normal text-black/60">
            <Lock className="size-3" /> careers.acme.co/apply
          </span>
        }
        toolbar={
          <span className="hidden w-[52px] items-center justify-end gap-2 text-black/30 sm:flex" aria-hidden>
            <RotateCw className="size-3.5" />
          </span>
        }
      >
        <div className="relative min-h-[440px]">
          <div inert={!!openField} className="h-full">
            <div className="hidden items-center gap-3 px-4 pt-3 text-black/25 sm:flex" aria-hidden>
              <ChevronLeft className="size-4" />
              <ChevronRight className="size-4" />
            </div>
            <div className="mx-auto max-w-xl px-5 pb-8 pt-5 sm:px-8 sm:pt-4">
              <div className="flex items-center gap-2.5">
                <span className="grid size-7 place-items-center rounded-md bg-[#111] text-[13px] font-bold text-white">A</span>
                <span className="text-[13px] font-medium text-black/60">Acme Inc.</span>
              </div>
              {submitted ? (
                <motion.div
                  initial={{ opacity: 0, transform: "translateY(6px)" }}
                  animate={{ opacity: 1, transform: "translateY(0px)" }}
                  transition={{ duration: 0.25, ease }}
                  className="flex flex-col items-center py-14 text-center"
                >
                  <span className="grid size-12 place-items-center rounded-full bg-[#1f8a4c]/10 text-[#1f8a4c]">
                    <Check className="size-6" />
                  </span>
                  <h3 className="mt-4 text-lg font-semibold tracking-tight text-black/90">All three sample files attached</h3>
                  <p className="mt-1 text-[14px] text-black/60">This is a demo, so nothing was sent anywhere.</p>
                  <Button variant="outline" size="lg" className="press mt-6 h-10 rounded-full bg-white px-5" onClick={restart}>
                    Try again
                  </Button>
                </motion.div>
              ) : (
                <>
                  <h3 className="mt-4 text-xl font-semibold tracking-tight text-black/90">Apply: Product Designer</h3>
                  <p className="mt-1 text-[13px] text-black/55">Step 2 of 3 · Documents</p>

                  <div className="mt-6 flex flex-col gap-3">
                    {uploadFields.map((f) => (
                      <div key={f.id} className="flex items-center gap-4 rounded-xl border border-black/[0.08] bg-[#fcfbfa] px-4 py-3">
                        <div className="min-w-0 flex-1">
                          <p className="text-[14px] font-medium text-black/85">{f.label}</p>
                          {attached[f.id] ? (
                            <p className="mt-0.5 flex min-w-0 items-center gap-1.5 text-[12px] text-[#1f8a4c]">
                              <Check className="size-3.5 shrink-0" />
                              <span className="truncate">{attached[f.id]}</span>
                            </p>
                          ) : (
                            <p className="mt-0.5 text-[12px] text-black/55">{f.hint}</p>
                          )}
                        </div>
                        <button
                          onClick={(e) => open(f, e)}
                          className="press inline-flex min-h-11 shrink-0 items-center gap-1.5 rounded-lg border border-black/10 bg-white px-3 text-[13px] font-medium text-black/75 shadow-xs transition-colors duration-150 hover:bg-black/[0.03] sm:min-h-8"
                        >
                          <Paperclip className="size-3.5" />
                          {attached[f.id] ? "Change" : "Choose file…"}
                        </button>
                      </div>
                    ))}
                  </div>
                  <div className="mt-6 flex justify-end">
                    <button
                      onClick={() => setSubmitted(true)}
                      disabled={!allDone}
                      className={cn(
                        "press inline-flex min-h-10 items-center rounded-lg px-4 text-[13px] font-medium transition-colors duration-200",
                        allDone ? "bg-[#111] text-white" : "cursor-not-allowed bg-black/[0.06] text-black/40",
                      )}
                    >
                      Continue
                    </button>
                  </div>
                </>
              )}
            </div>
          </div>

          <AnimatePresence>
            {openField && (
              <FilePicker
                key={openField.id}
                field={openField}
                onClose={close}
                onPick={(name) => {
                  setAttached((a) => ({ ...a, [openField.id]: name }));
                  close();
                }}
              />
            )}
          </AnimatePresence>
        </div>
      </MacWindow>
      <p className="text-[13px] leading-relaxed text-black/60 text-pretty">
        Kondo reads the button you clicked and the hint next to it, such as “Accepted file types: PDF”, then puts the likely
        files on top. You still pick the file and click Open yourself. Nothing is uploaded for you.
      </p>
    </div>
  );
}

function FilePicker({
  field,
  onClose,
  onPick,
}: {
  field: UploadField;
  onClose: () => void;
  onPick: (name: string) => void;
}) {
  const [withKondo, setWithKondo] = useState(true);
  const [filterOn, setFilterOn] = useState(true);
  const [choice, setChoice] = useState<string | null>(field.matches[0]);
  const dialogRef = useRef<HTMLDivElement>(null);
  const onCloseRef = useRef(onClose);
  useEffect(() => {
    onCloseRef.current = onClose;
  });

  useEffect(() => {
    dialogRef.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onCloseRef.current();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  function switchMode(v: boolean) {
    setWithKondo(v);
    setChoice(v ? field.matches[0] : null);
  }

  const best = field.matches.map((n) => pickerFiles.find((p) => p.name === n)!).filter(Boolean);
  const rest = pickerFiles.filter((p) => !field.matches.includes(p.name));
  const restShown = filterOn ? rest.filter((p) => field.accepts.includes(p.ext)) : rest;
  const hidden = rest.length - restShown.length;
  const plain = [...pickerFiles].sort((a, b) => a.name.localeCompare(b.name));
  const types = field.accepts.map((a) => a.toUpperCase()).join(" or ");

  return (
    <>
      <motion.div
        className="absolute inset-0 z-10 bg-black/10"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0, pointerEvents: "none", transition: { duration: 0.12 } }}
        transition={{ duration: 0.18 }}
        onClick={onClose}
      />
      <motion.div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-label={`Choose a file for ${field.label}`}
        tabIndex={-1}
        className="absolute inset-x-2 top-2 z-20 mx-auto flex max-h-[calc(100%-16px)] max-w-[560px] origin-top flex-col overflow-hidden rounded-xl border border-black/10 bg-white/95 shadow-[0_24px_60px_-12px_rgba(25,53,88,0.45)] outline-none backdrop-blur-xl sm:top-0 sm:rounded-t-none"
        initial={{ opacity: 0, transform: "translateY(-12px) scale(0.98)" }}
        animate={{ opacity: 1, transform: "translateY(0px) scale(1)" }}
        exit={{ opacity: 0, pointerEvents: "none", transform: "translateY(-8px) scale(0.98)", transition: { duration: 0.14 } }}
        transition={{ duration: 0.22, ease }}
      >
        <div className="flex items-center justify-between gap-2 border-b border-black/[0.06] px-3 py-2">
          <div className="flex rounded-md bg-black/[0.05] p-0.5 text-[12px] font-medium" role="group" aria-label="Compare">
            {[true, false].map((v) => (
              <button
                key={String(v)}
                onClick={() => switchMode(v)}
                aria-pressed={withKondo === v}
                className={cn(
                  "min-h-9 rounded-[5px] px-3 text-black/60 transition-colors duration-150 sm:min-h-0 sm:py-1",
                  withKondo === v && "bg-white text-black shadow-xs",
                )}
              >
                {v ? "With Kondo" : "Without Kondo"}
              </button>
            ))}
          </div>
          <span className="truncate text-[12px] text-black/55">Downloads</span>
        </div>

        <div className="min-h-0 flex-1 overflow-y-auto">
          {withKondo ? (
            <>
              <div className="flex flex-wrap items-center gap-2 px-3 pb-1 pt-3 text-[12px]">
                <span className="inline-flex items-center gap-1 font-medium text-sea-2">
                  <Sparkles className="size-3.5" /> Suggested for “{field.label}”
                </span>
                {filterOn ? (
                  <button
                    onClick={() => setFilterOn(false)}
                    aria-label={`Remove ${types} filter`}
                    className="inline-flex items-center gap-1 rounded-full bg-sky/10 py-0.5 pl-2 pr-1.5 font-medium text-sea-2 transition-colors duration-150 hover:bg-sky/15"
                  >
                    {types} only <X className="size-3" />
                  </button>
                ) : (
                  <button onClick={() => setFilterOn(true)} className="text-black/55 underline underline-offset-2">
                    Show {types} only
                  </button>
                )}
              </div>
              <PickerList files={best} choice={choice} onChoose={setChoice} onOpen={onPick} highlight />
              <p className="px-3 pb-1 pt-3 text-[11px] font-semibold text-black/50">Other files</p>
              <PickerList files={restShown} choice={choice} onChoose={setChoice} onOpen={onPick} />
              {hidden > 0 && (
                <p className="px-3 pb-3 pt-1 text-[12px] text-black/55">
                  {hidden} files hidden because the form only accepts {types}.
                </p>
              )}
            </>
          ) : (
            <>
              <p className="px-3 pb-1 pt-3 text-[12px] text-black/55">All downloads, sorted by name. Find the right one yourself.</p>
              <PickerList files={plain} choice={choice} onChoose={setChoice} onOpen={onPick} />
            </>
          )}
        </div>

        <div className="flex items-center justify-end gap-2 border-t border-black/[0.06] bg-[#f6f4f1]/80 px-3 py-2.5">
          <button
            onClick={onClose}
            className="press min-h-11 rounded-md border border-black/10 bg-white px-3 text-[13px] text-black/75 sm:min-h-7"
          >
            Cancel
          </button>
          <button
            onClick={() => choice && onPick(choice)}
            disabled={!choice}
            className="press min-h-11 rounded-md bg-[#0a84ff] px-4 text-[13px] font-medium text-white disabled:cursor-not-allowed disabled:opacity-40 sm:min-h-7"
          >
            Open
          </button>
        </div>
      </motion.div>
    </>
  );
}

function splitName(name: string) {
  const dot = name.lastIndexOf(".");
  return dot > 0 ? [name.slice(0, dot), name.slice(dot)] : [name, ""];
}

function PickerList({
  files,
  choice,
  onChoose,
  onOpen,
  highlight,
}: {
  files: PickerFile[];
  choice: string | null;
  onChoose: (n: string) => void;
  onOpen: (n: string) => void;
  highlight?: boolean;
}) {
  return (
    <ul className="px-1.5">
      {files.map((p, i) => {
        const active = choice === p.name;
        const [base, ext] = splitName(p.name);
        return (
          <li key={p.name}>
            <button
              onClick={() => onChoose(p.name)}
              onDoubleClick={() => onOpen(p.name)}
              aria-pressed={active}
              className={cn(
                "flex min-h-11 w-full items-center gap-2.5 rounded-md px-2 py-1.5 text-left text-[13px] text-black/80 sm:min-h-0",
                active ? "bg-[#0a84ff] text-white" : "hover:bg-black/[0.04]",
              )}
            >
              <FileIcon kind={p.kind} className="size-6" />
              <span className="flex min-w-0 flex-1">
                <span className="truncate">{base}</span>
                <span className="shrink-0">{ext}</span>
              </span>
              {highlight && i === 0 && (
                <span
                  className={cn(
                    "hidden shrink-0 rounded-full px-1.5 py-px text-[10px] font-semibold sm:inline",
                    active ? "bg-white/20 text-white" : "bg-sky/10 text-sea-2",
                  )}
                >
                  Best match
                </span>
              )}
              {p.tag && <TagDot tag={p.tag} className="size-2" />}
              <span className={cn("hidden w-16 shrink-0 text-right text-[11px] sm:block", active ? "text-white/80" : "text-black/50")}>
                {p.added}
              </span>
            </button>
          </li>
        );
      })}
    </ul>
  );
}
