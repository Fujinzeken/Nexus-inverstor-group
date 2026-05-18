import Image from "next/image";
import { useTranslations } from "next-intl";
import { getTranslations } from "next-intl/server";
import { fetchStats } from "@/sanity/queries/stats";

type Pillar = {
  num: string;
  title: string;
  body: string;
};

export function Services() {
  const t = useTranslations("Services");
  const PILLARS: Pillar[] = [
    {
      num: "01",
      title: t("pillars.exclusiveTitle"),
      body: t("pillars.exclusiveBody"),
    },
    {
      num: "02",
      title: t("pillars.diligenceTitle"),
      body: t("pillars.diligenceBody"),
    },
    {
      num: "03",
      title: t("pillars.innovationTitle"),
      body: t("pillars.innovationBody"),
    },
    {
      num: "04",
      title: t("pillars.globalTitle"),
      body: t("pillars.globalBody"),
    },
    {
      num: "05",
      title: t("pillars.managementTitle"),
      body: t("pillars.managementBody"),
    },
    {
      num: "06",
      title: t("pillars.exitTitle"),
      body: t("pillars.exitBody"),
    },
  ];
  const left = PILLARS.slice(0, 3);
  const right = PILLARS.slice(3, 6);

  return (
    <section
      id="services"
      className="relative overflow-hidden border-t border-border py-24 lg:py-32"
    >
      {/* Ambient background */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute left-1/2 top-1/2 h-175 w-175 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle_at_center,rgba(79,182,255,0.08),transparent_60%)] blur-2xl" />
      </div>

      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        {/* Header */}
        <div className="mx-auto max-w-2xl text-center">
          <div className="flex items-center justify-center gap-3">
            <span className="h-px w-8 bg-accent" />
            <span className="eyebrow">{t("eyebrow")}</span>
            <span className="h-px w-8 bg-accent" />
          </div>
          <h2 className="mt-6 text-balance text-4xl font-semibold tracking-tight text-foreground sm:text-5xl">
            {t("headlineBefore")}{" "}
            <span className="text-gradient">{t("headlineHighlight")}</span>
          </h2>
          <p className="mt-5 text-base leading-relaxed text-muted sm:text-lg">
            {t("description")}
          </p>
        </div>

        {/* Radial layout — desktop */}
        <div className="mt-20 hidden lg:block">
          <div className="relative grid grid-cols-[1fr_auto_1fr] items-center gap-x-16">
            {/* Left column */}
            <ul className="flex flex-col gap-8">
              {left.map((p, i) => (
                <PillarCard key={p.num} pillar={p} side="left" delay={i * 80} />
              ))}
            </ul>

            {/* Center logo */}
            <div className="relative flex h-105 w-70 items-center justify-center">
              {/* Concentric rings */}
              <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 aspect-square rounded-full border border-border" />
              <div className="absolute inset-x-[10%] top-1/2 -translate-y-1/2 aspect-square rounded-full border border-border/60" />
              <div className="absolute inset-x-[22%] top-1/2 -translate-y-1/2 aspect-square rounded-full border border-border/40" />

              {/* Glow */}
              <div className="absolute inset-x-[5%] top-1/2 -translate-y-1/2 aspect-square rounded-full bg-[radial-gradient(circle_at_center,rgba(79,182,255,0.25),rgba(138,107,255,0.06)_55%,transparent_75%)] blur-xl" />

              {/* Logo */}
              <div className="relative animate-float">
                <Image
                  src="/assets/nexus.svg"
                  alt=""
                  width={140}
                  height={140}
                  className="animate-spin-slow drop-shadow-[0_20px_60px_rgba(79,182,255,0.4)]"
                />
              </div>

              {/* Connecting line stubs */}
              <div className="absolute left-0 top-1/2 h-px w-6 -translate-x-full bg-linear-to-l from-border to-transparent" />
              <div className="absolute right-0 top-1/2 h-px w-6 translate-x-full bg-linear-to-r from-border to-transparent" />
            </div>

            {/* Right column */}
            <ul className="flex flex-col gap-8">
              {right.map((p, i) => (
                <PillarCard key={p.num} pillar={p} side="right" delay={i * 80} />
              ))}
            </ul>
          </div>
        </div>

        {/* Mobile / tablet — stacked grid */}
        <div className="mt-16 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:hidden">
          {PILLARS.map((p) => (
            <PillarCard key={p.num} pillar={p} side="left" delay={0} />
          ))}
        </div>

        {/* Proof — capital deployed + portfolio count */}
        <PortfolioProof />
      </div>
    </section>
  );
}

// Stats are sourced from the Sanity "Portfolio stats" singleton — the
// client edits them in Studio and changes show up here within ~60 sec.
// fetchStats returns sensible fallbacks if Sanity is unreachable.
async function PortfolioProof() {
  // Async server component — must use getTranslations (awaited), not the
  // useTranslations hook, which is only valid in sync server components.
  const t = await getTranslations("Services");
  const { deployedAmount, startupCount } = await fetchStats();
  const paddedCount = String(startupCount).padStart(2, "0");

  return (
    <div className="relative mt-24 overflow-hidden rounded-3xl border border-accent/25 bg-background-elevated/50 px-8 py-12 backdrop-blur-sm sm:px-12 sm:py-14 lg:mt-28 lg:px-16 lg:py-16">
      {/* Ambient gradient backdrops */}
      <div
        aria-hidden
        className="pointer-events-none absolute -left-24 top-1/4 h-96 w-96 rounded-full bg-[radial-gradient(circle_at_center,rgba(79,182,255,0.3),transparent_65%)] blur-3xl"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -right-24 bottom-1/4 h-96 w-96 rounded-full bg-[radial-gradient(circle_at_center,rgba(138,107,255,0.24),transparent_65%)] blur-3xl"
      />

      {/* Faint corner ticks — anchor the composition like a tearsheet */}
      <CornerTicks />

      <div className="relative flex flex-col items-center text-center">
        {/* Eyebrow */}
        <div className="flex items-center gap-3">
          <span className="h-px w-8 bg-accent" />
          <span className="eyebrow">{t("proofEyebrow")}</span>
          <span className="h-px w-8 bg-accent" />
        </div>

        {/* Hero — capital deployed */}
        <div className="mt-8 text-[64px] font-semibold leading-[0.9] tracking-tight sm:text-[96px] lg:text-[128px]">
          <span className="text-gradient drop-shadow-[0_15px_60px_rgba(79,182,255,0.45)]">
            {deployedAmount}
          </span>
        </div>
        <div className="mt-2 text-[10px] font-semibold uppercase tracking-[0.35em] text-accent/70 sm:text-xs">
          {t("proofDeployedLabel")}
        </div>

        {/* Flow connector — capital moves into portfolio companies. The
            pulse dot at the midpoint signals an active, live pipeline. */}
        <div
          aria-hidden
          className="relative my-7 flex h-16 w-px items-center justify-center sm:h-20 lg:h-24"
        >
          <span className="absolute inset-0 bg-linear-to-b from-accent/0 via-accent/70 to-accent/0" />
          <span className="absolute inset-x-[-3px] top-0 h-px bg-accent/60" />
          <span className="absolute inset-x-[-3px] bottom-0 h-px bg-accent/60" />
          <span className="relative h-2.5 w-2.5 rounded-full bg-accent shadow-[0_0_20px_rgba(79,182,255,0.9)]">
            <span className="absolute inset-[-6px] rounded-full bg-accent/30 animate-ping" />
          </span>
        </div>

        {/* Count — framed in brackets, leading-zero formatted to read as a
            precision metric (no matter the size: 02, 14, 99). */}
        <div className="flex items-baseline gap-2 sm:gap-3">
          <span className="text-2xl font-light text-accent/50 sm:text-3xl lg:text-4xl">
            [
          </span>
          <span className="text-[48px] font-semibold leading-none tracking-tight text-foreground sm:text-[68px] lg:text-[88px]">
            {paddedCount}
          </span>
          <span className="text-2xl font-light text-accent/50 sm:text-3xl lg:text-4xl">
            ]
          </span>
        </div>
        <div className="mt-2 text-[10px] font-semibold uppercase tracking-[0.35em] text-accent/70 sm:text-xs">
          {t("proofStartupsLabel", { count: startupCount })}
        </div>

        {/* And counting — live-indicator pill: the tiny ping dot makes it
            feel like the number could tick up at any moment. */}
        <div className="mt-8 inline-flex items-center gap-2.5 rounded-full border border-accent/30 bg-background/40 px-4 py-1.5 backdrop-blur-sm">
          <span className="relative flex h-1.5 w-1.5">
            <span className="absolute inset-0 rounded-full bg-accent opacity-70 animate-ping" />
            <span className="relative h-1.5 w-1.5 rounded-full bg-accent" />
          </span>
          <span className="text-[10px] font-semibold uppercase tracking-[0.3em] text-accent/90 sm:text-[11px]">
            {t("proofAndCounting")}
          </span>
        </div>
      </div>
    </div>
  );
}

function CornerTicks() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-6 sm:inset-8 lg:inset-10">
      {/* Each corner gets a tiny L-shaped tick — subtle but adds a
          financial-tearsheet feel to the panel. */}
      <span className="absolute left-0 top-0 h-3 w-px bg-accent/40" />
      <span className="absolute left-0 top-0 h-px w-3 bg-accent/40" />
      <span className="absolute right-0 top-0 h-3 w-px bg-accent/40" />
      <span className="absolute right-0 top-0 h-px w-3 bg-accent/40" />
      <span className="absolute left-0 bottom-0 h-3 w-px bg-accent/40" />
      <span className="absolute left-0 bottom-0 h-px w-3 bg-accent/40" />
      <span className="absolute right-0 bottom-0 h-3 w-px bg-accent/40" />
      <span className="absolute right-0 bottom-0 h-px w-3 bg-accent/40" />
    </div>
  );
}

function PillarCard({
  pillar,
  side,
  delay,
}: {
  pillar: Pillar;
  side: "left" | "right";
  delay: number;
}) {
  return (
    <li
      className={`group relative rounded-2xl border border-border bg-background-elevated/40 p-6 backdrop-blur-sm transition-all duration-300 hover:border-accent/40 hover:bg-background-elevated/70 hover:-translate-y-0.5 ${
        side === "right" ? "lg:text-right" : ""
      }`}
      style={{ animationDelay: `${delay}ms` }}
    >
      <div
        className={`flex items-center gap-3 ${
          side === "right" ? "lg:flex-row-reverse" : ""
        }`}
      >
        <span className="font-mono text-xs tracking-widest text-accent">
          {pillar.num}
        </span>
        <span className="h-px flex-1 bg-border" />
      </div>
      <h3 className="mt-4 text-lg font-semibold tracking-tight text-foreground">
        {pillar.title}
      </h3>
      <p className="mt-2 text-sm leading-relaxed text-muted">{pillar.body}</p>
    </li>
  );
}
