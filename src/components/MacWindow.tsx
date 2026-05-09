type MacWindowProps = {
  title: string;
  children: React.ReactNode;
  className?: string;
};

export function MacWindow({ title, children, className }: MacWindowProps) {
  return (
    <div
      className={`overflow-hidden rounded-xl border border-white/[0.08] bg-[#1c1c1e] shadow-[0_24px_80px_-12px_rgba(0,0,0,0.65)] ring-1 ring-white/[0.04] ${className ?? ""}`}
    >
      <div className="flex items-center gap-2 border-b border-white/[0.06] bg-[#2b2b2d] px-3 py-2.5">
        <span className="flex gap-1.5 pl-1">
          <span
            className="size-3 rounded-full bg-[#ff5f57] shadow-inner"
            aria-hidden
          />
          <span
            className="size-3 rounded-full bg-[#febc2e] shadow-inner"
            aria-hidden
          />
          <span
            className="size-3 rounded-full bg-[#28c840] shadow-inner"
            aria-hidden
          />
        </span>
        <span className="flex-1 truncate px-2 text-center text-[13px] font-medium tracking-wide text-white/55">
          {title}
        </span>
        <span className="w-10 shrink-0" aria-hidden />
      </div>
      <div className="p-4 font-mono text-[13px] leading-relaxed text-zinc-100 sm:p-5 sm:text-sm">
        {children}
      </div>
    </div>
  );
}
