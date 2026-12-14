import { tagClass, type Tag } from "./data";
import { cn } from "@/lib/utils";

export function TagDot({ tag, className }: { tag: Tag; className?: string }) {
  return <span className={cn("inline-block size-2.5 shrink-0 rounded-full ring-1 ring-black/10", tagClass[tag.color], className)} />;
}

export function TagPill({ tag }: { tag: Tag }) {
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full bg-black/[0.04] py-0.5 pl-1.5 pr-2 text-[11px] font-medium text-black/70">
      <TagDot tag={tag} className="size-2" />
      {tag.name}
    </span>
  );
}
