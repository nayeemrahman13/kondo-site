import type { FileKind } from "./data";
import { cn } from "@/lib/utils";

const band: Record<FileKind, string> = {
  pdf: "#e5484d",
  doc: "#2f6fdf",
  csv: "#2f9e5a",
  dmg: "#8e8e93",
  zip: "#a07a4f",
  image: "#4b8edd",
};

const label: Record<FileKind, string> = {
  pdf: "PDF",
  doc: "DOC",
  csv: "CSV",
  dmg: "DMG",
  zip: "ZIP",
  image: "",
};

export function FileIcon({ kind, className }: { kind: FileKind; className?: string }) {
  if (kind === "image") {
    return (
      <svg viewBox="0 0 32 32" className={cn("size-8 shrink-0", className)} aria-hidden>
        <rect x="3" y="6" width="26" height="20" rx="3" fill="#fff" stroke="#d9d3cb" />
        <rect x="5" y="8" width="22" height="16" rx="1.5" fill="url(#img-sky)" />
        <circle cx="16" cy="16.5" r="2.6" fill="#fffdf8" />
        <rect x="5" y="17.5" width="22" height="6.5" fill="#335f8a" />
        <defs>
          <linearGradient id="img-sky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#4b8edd" />
            <stop offset="0.7" stopColor="#f6dfc9" />
          </linearGradient>
        </defs>
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 32 32" className={cn("size-8 shrink-0", className)} aria-hidden>
      <path d="M8 3h11l7 7v17a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2Z" fill="#fff" stroke="#d9d3cb" />
      <path d="M19 3v5a2 2 0 0 0 2 2h5" fill="#f2eee8" stroke="#d9d3cb" />
      <rect x="4" y="18" width="18" height="7" rx="1.5" fill={band[kind]} />
      <text x="13" y="23.4" textAnchor="middle" fontSize="5.4" fontWeight="700" fill="#fff" fontFamily="ui-sans-serif, system-ui">
        {label[kind]}
      </text>
    </svg>
  );
}
