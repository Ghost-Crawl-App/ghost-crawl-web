"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { Locale } from "@/i18n/config";

type LanguageSwitcherProps = {
  locale: Locale;
};

export function LanguageSwitcher({ locale }: LanguageSwitcherProps) {
  const pathname = usePathname();
  const rest = pathname.replace(/^\/(en|es)/, "") || "";

  return (
    <div className="flex items-center rounded-full border border-white/[0.08] bg-white/[0.03] p-0.5 text-xs font-medium">
      <Link
        href={`/en${rest}`}
        className={`rounded-full px-3 py-1 transition ${
          locale === "en"
            ? "bg-[var(--gc-accent)] text-[#042018]"
            : "text-white/55 hover:text-white"
        }`}
        prefetch
      >
        EN
      </Link>
      <Link
        href={`/es${rest}`}
        className={`rounded-full px-3 py-1 transition ${
          locale === "es"
            ? "bg-[var(--gc-accent)] text-[#042018]"
            : "text-white/55 hover:text-white"
        }`}
        prefetch
      >
        ES
      </Link>
    </div>
  );
}
