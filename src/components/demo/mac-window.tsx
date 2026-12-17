import { cn } from "@/lib/utils";

export function TrafficLights() {
  return (
    <div className="flex gap-2" aria-hidden>
      <span className="size-3 rounded-full bg-[#ff5f57] ring-1 ring-black/10" />
      <span className="size-3 rounded-full bg-[#febc2e] ring-1 ring-black/10" />
      <span className="size-3 rounded-full bg-[#28c840] ring-1 ring-black/10" />
    </div>
  );
}

export function MacWindow({
  title,
  toolbar,
  children,
  className,
}: {
  title?: React.ReactNode;
  toolbar?: React.ReactNode;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "font-keys overflow-hidden rounded-[20px] border border-black/10 bg-white shadow-[0_1px_0_rgba(255,255,255,0.6)_inset,0_30px_80px_-20px_rgba(25,53,88,0.35),0_10px_24px_-12px_rgba(25,53,88,0.25)]",
        className,
      )}
    >
      <div className="flex h-11 items-center gap-3 border-b border-black/[0.06] bg-[#f5f5f7] px-4">
        <TrafficLights />
        {title && <div className="min-w-0 flex-1 truncate text-center text-[13px] font-semibold text-black/85">{title}</div>}
        {toolbar ?? <div className="w-[52px]" />}
      </div>
      {children}
    </div>
  );
}
