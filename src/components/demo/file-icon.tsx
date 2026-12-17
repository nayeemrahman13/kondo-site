import Image from "next/image";
import type { FileKind } from "./data";
import { cn } from "@/lib/utils";

export function FileIcon({ kind, className }: { kind: FileKind | "folder"; className?: string }) {
  return (
    <Image
      src={`/finder/${kind}.png`}
      alt=""
      width={32}
      height={32}
      className={cn("size-8 shrink-0", className)}
      unoptimized
    />
  );
}
