import Link from "next/link";
import { notFound } from "next/navigation";
import { CopyInstallCommand } from "@/components/CopyInstallCommand";
import { GithubIcon } from "@/components/GithubIcon";
import { GhostMark } from "@/components/GhostMark";
import { GhostMarkHero } from "@/components/GhostMarkHero";
import { LanguageSwitcher } from "@/components/LanguageSwitcher";
import { MacWindow } from "@/components/MacWindow";
import { contactsSampleJson, ecommerceSampleJson } from "@/content/sample-outputs";
import { type Locale, locales } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";

const INSTALL_CMD =
  "curl -fsSL https://raw.githubusercontent.com/Ghost-Crawl-App/ghost-crawl/main/scripts/install.sh | bash";

const GITHUB_URL = "https://github.com/Ghost-Crawl-App/ghost-crawl";

type PageProps = {
  params: Promise<{ locale: string }>;
};

export default async function Home({ params }: PageProps) {
  const { locale: localeParam } = await params;
  if (!locales.includes(localeParam as Locale)) {
    notFound();
  }
  const locale = localeParam as Locale;
  const dict = await getDictionary(locale);

  return (
    <div className="relative isolate overflow-hidden">
      <div
        className="pointer-events-none absolute inset-x-0 top-[-18rem] h-[36rem] bg-[radial-gradient(ellipse_at_top,_rgba(62,207,142,0.22),_transparent_58%)]"
        aria-hidden
      />
      <header className="sticky top-0 z-20 border-b border-white/[0.06] bg-[color-mix(in_oklab,var(--background)_82%,transparent)] backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-4 sm:px-8">
          <Link href={`/${locale}`} className="flex items-center gap-2">
            <GhostMark className="size-9 shrink-0" />
            <span className="text-sm font-semibold tracking-tight">
              GhostCrawl
            </span>
          </Link>
          <nav className="hidden items-center gap-8 text-sm text-white/65 md:flex">
            <a className="hover:text-white" href="#quick-start">
              {dict.nav.quickStart}
            </a>
            <a className="hover:text-white" href="#features">
              {dict.nav.features}
            </a>
            <a className="hover:text-white" href="#use-cases">
              {dict.nav.useCases}
            </a>
            <a className="hover:text-white" href="#guidelines">
              {dict.nav.guidelines}
            </a>
          </nav>
          <div className="flex items-center gap-3">
            <LanguageSwitcher locale={locale} />
            <Link
              href={GITHUB_URL}
              target="_blank"
              rel="noreferrer"
              className="hidden items-center gap-2 rounded-full border border-white/[0.12] bg-white/[0.04] px-4 py-2 text-sm font-medium text-white/85 transition hover:border-[var(--gc-accent)]/45 hover:bg-[var(--gc-accent-soft)] sm:inline-flex"
            >
              <GithubIcon className="size-[18px] shrink-0 opacity-90" />
              {dict.nav.github}
            </Link>
          </div>
        </div>
      </header>

      <main>
        <section className="mx-auto grid max-w-6xl gap-12 px-5 pb-20 pt-14 sm:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] sm:items-center sm:gap-16 sm:px-8 sm:pb-28 sm:pt-20">
          <div>
            <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-[var(--gc-accent)]/25 bg-[var(--gc-accent-soft)] px-3 py-1 text-xs font-medium uppercase tracking-[0.18em] text-[var(--gc-accent)]">
              {dict.hero.badge}
            </p>
            <h1 className="text-balance text-4xl font-semibold tracking-tight sm:text-5xl lg:text-[3.35rem] lg:leading-[1.08]">
              {dict.hero.title}
            </h1>
            <p className="mt-3 max-w-xl text-lg text-white/78 sm:text-xl">
              {dict.hero.subtitle}
            </p>
            <p className="mt-5 max-w-xl text-pretty text-[15px] leading-relaxed text-[var(--gc-muted)] sm:text-base">
              {dict.hero.description}
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="#quick-start"
                className="inline-flex items-center justify-center rounded-full bg-[var(--gc-accent)] px-6 py-3 text-sm font-semibold text-[#042018] shadow-[0_14px_40px_-12px_rgba(62,207,142,0.55)] transition hover:brightness-110"
              >
                {dict.hero.ctaQuickStart}
              </a>
              <Link
                href={GITHUB_URL}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-white/[0.14] bg-white/[0.03] px-6 py-3 text-sm font-semibold text-white/88 transition hover:border-white/25 hover:bg-white/[0.06]"
              >
                <GithubIcon className="size-[18px] shrink-0 opacity-90" />
                {dict.hero.ctaGithub}
              </Link>
            </div>
          </div>
          <div className="relative flex justify-center sm:justify-end">
            <div className="relative w-full max-w-[340px]">
              <div className="absolute -inset-6 rounded-[2rem] bg-gradient-to-br from-[var(--gc-accent)]/20 via-transparent to-cyan-400/10 blur-2xl" />
              <GhostMarkHero className="relative mx-auto w-full max-w-[280px] drop-shadow-[0_20px_60px_rgba(62,207,142,0.25)]" />
            </div>
          </div>
        </section>

        <section
          id="quick-start"
          className="scroll-mt-24 border-t border-white/[0.06] bg-[color-mix(in_oklab,var(--gc-panel)_72%,var(--background))] py-16 sm:py-20"
        >
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
              {dict.quickStart.title}
            </h2>
            <div className="mt-8 max-w-3xl">
              <MacWindow title={dict.quickStart.step1Title}>
                <p className="mb-3 text-xs uppercase tracking-[0.16em] text-white/40">
                  {dict.quickStart.step1Label}
                </p>
                <div className="flex flex-wrap items-center gap-x-2 gap-y-2">
                  <span className="text-[var(--gc-accent)]">$</span>
                  <span className="min-w-0 flex-1 break-all text-white/92">
                    {INSTALL_CMD}
                  </span>
                  <CopyInstallCommand
                    text={INSTALL_CMD}
                    copyLabel={dict.quickStart.copyCommand}
                    copiedLabel={dict.quickStart.copiedCommand}
                  />
                </div>
                <div className="mt-6 space-y-4 border-t border-white/[0.06] pt-5">
                  <p>
                    <span className="text-white/45">{dict.quickStart.step2}</span>{" "}
                    <span className="font-semibold text-[var(--gc-accent)]">
                      {dict.quickStart.step2Command}
                    </span>
                  </p>
                  <p className="text-white/50">{dict.quickStart.step2Hint}</p>
                  <p>
                    <span className="text-white/45">{dict.quickStart.step3}</span>{" "}
                    <span className="font-semibold text-[var(--gc-accent)]">
                      {dict.quickStart.step3Command}
                    </span>
                  </p>
                  <p className="text-white/50">{dict.quickStart.step3Hint}</p>
                </div>
              </MacWindow>
            </div>
          </div>
        </section>

        <section id="features" className="scroll-mt-24 py-16 sm:py-20">
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
              {dict.features.title}
            </h2>
            <div className="mt-10 grid gap-6 sm:grid-cols-2">
              {dict.features.items.map((item) => (
                <article
                  key={item.title}
                  className="rounded-2xl border border-white/[0.08] bg-[var(--gc-panel)]/55 p-6 shadow-[0_12px_48px_-24px_rgba(0,0,0,0.65)]"
                >
                  <div className="mb-3 h-1 w-10 rounded-full bg-[var(--gc-accent)]/85" />
                  <h3 className="text-lg font-semibold">{item.title}</h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-[var(--gc-muted)]">
                    {item.body}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section
          id="use-cases"
          className="scroll-mt-24 border-t border-white/[0.06] bg-[color-mix(in_oklab,var(--gc-panel)_65%,var(--background))] py-16 sm:py-20"
        >
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
              {dict.useCases.title}
            </h2>

            <div className="mt-12 grid gap-14 lg:grid-cols-2 lg:gap-12">
              <div className="space-y-5">
                <h3 className="text-xl font-semibold">
                  {dict.useCases.ecommerce.title}
                </h3>
                <p className="max-w-xl text-[15px] leading-relaxed text-[var(--gc-muted)]">
                  {dict.useCases.ecommerce.body}
                </p>
                <MacWindow title={dict.useCases.ecommerce.windowTitle}>
                  <pre className="whitespace-pre-wrap break-words text-[12px] leading-relaxed text-emerald-100/90 sm:text-[13px]">
                    {ecommerceSampleJson}
                  </pre>
                </MacWindow>
              </div>

              <div className="space-y-5">
                <h3 className="text-xl font-semibold">
                  {dict.useCases.contacts.title}
                </h3>
                <p className="max-w-xl text-[15px] leading-relaxed text-[var(--gc-muted)]">
                  {dict.useCases.contacts.body}
                </p>
                <MacWindow title={dict.useCases.contacts.windowTitle}>
                  <pre className="whitespace-pre-wrap break-words text-[12px] leading-relaxed text-emerald-100/90 sm:text-[13px]">
                    {contactsSampleJson}
                  </pre>
                </MacWindow>
              </div>
            </div>
          </div>
        </section>

        <section id="guidelines" className="scroll-mt-24 py-16 sm:pb-24">
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
              {dict.guidelines.title}
            </h2>
            <p className="mt-4 max-w-3xl text-[15px] leading-relaxed text-[var(--gc-muted)]">
              {dict.guidelines.intro}
            </p>
            <ol className="mt-8 space-y-4">
              {dict.guidelines.rules.map((rule, i) => (
                <li
                  key={rule}
                  className="flex gap-4 rounded-2xl border border-white/[0.07] bg-white/[0.02] px-5 py-4"
                >
                  <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-[var(--gc-accent-soft)] text-xs font-bold text-[var(--gc-accent)]">
                    {i + 1}
                  </span>
                  <span className="text-[15px] leading-relaxed text-white/78">
                    {rule}
                  </span>
                </li>
              ))}
            </ol>
          </div>
        </section>
      </main>

      <footer className="border-t border-white/[0.06] py-10">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-5 text-center text-sm text-white/45 sm:flex-row sm:text-left sm:px-8">
          <p>{dict.footer.builtWith}</p>
          <Link
            href={GITHUB_URL}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 text-[var(--gc-accent)] hover:underline"
          >
            <GithubIcon className="size-4 shrink-0 opacity-90" />
            GitHub
          </Link>
        </div>
      </footer>
    </div>
  );
}
