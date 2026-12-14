import Image from "next/image";
import { cn } from "@/lib/utils";

export function KondoIcon({ size = 28, className }: { size?: number; className?: string }) {
  return (
    <Image
      src="/kondo-icon.svg"
      alt=""
      width={size}
      height={size}
      unoptimized
      priority
      className={cn("shrink-0 select-none", className)}
    />
  );
}

export function Logo() {
  return (
    <span className="inline-flex items-center gap-2">
      <KondoIcon size={28} className="-my-1" />
      <span className="text-[17px] font-semibold tracking-tight">Kondo</span>
    </span>
  );
}
