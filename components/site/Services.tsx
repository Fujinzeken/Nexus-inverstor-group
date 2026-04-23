import Image from "next/image";
import { useTranslations } from "next-intl";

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

        {/* Proof — club portfolio timeline */}
        <PortfolioTimeline />
      </div>
    </section>
  );
}

type TimelineNodeData = {
  name: string;
  sector: string;
  logo: string;
  caption: string;
};

function PortfolioTimeline() {
  const t = useTranslations("Services");
  const TIMELINE_NODES: TimelineNodeData[] = [
    {
      name: "joymee",
      sector: t("sectorRealEstate"),
      logo: "/assets/joymee.svg",
      caption: t("proofFirstInvestment"),
    },
    {
      name: "AliPos",
      sector: t("sectorPosErp"),
      logo: "/assets/alipos.webp",
      caption: t("proofSecondInvestment"),
    },
  ];

  return (
    <div className="relative mt-24 overflow-hidden rounded-3xl border border-accent/25 bg-background-elevated/50 p-8 backdrop-blur-sm sm:p-12 lg:mt-28 lg:p-16">
      <div
        aria-hidden
        className="pointer-events-none absolute -left-24 top-1/2 -translate-y-1/2 h-96 w-96 rounded-full bg-[radial-gradient(circle_at_center,rgba(79,182,255,0.28),transparent_65%)] blur-3xl"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -right-24 top-1/2 -translate-y-1/2 h-96 w-96 rounded-full bg-[radial-gradient(circle_at_center,rgba(138,107,255,0.22),transparent_65%)] blur-3xl"
      />

      {/* Hero stat */}
      <div className="relative flex flex-col items-center text-center">
        <div className="flex items-center gap-3">
          <span className="h-px w-8 bg-accent" />
          <span className="eyebrow">{t("proofEyebrow")}</span>
          <span className="h-px w-8 bg-accent" />
        </div>
        <div className="mt-6 text-[72px] font-semibold leading-none tracking-tight sm:text-[96px] lg:text-[120px]">
          <span className="text-gradient drop-shadow-[0_10px_40px_rgba(79,182,255,0.35)]">
            $170K
          </span>
        </div>
        <div className="mt-4 text-base text-muted sm:text-lg">
          {t("proofSubtitle")}
        </div>
      </div>

      {/* Desktop horizontal timeline */}
      <div className="relative mt-16 hidden md:block lg:mt-20">
        <div
          aria-hidden
          className="absolute left-[16.66%] right-[16.66%] top-3 h-px bg-linear-to-r from-accent via-accent to-accent/0"
        />
        <div className="relative grid grid-cols-3">
          {TIMELINE_NODES.map((node) => (
            <TimelineNode key={node.name} node={node} />
          ))}
          <div className="flex flex-col items-center">
            <span className="relative flex h-6 w-6 items-center justify-center rounded-full border border-dashed border-accent/50 bg-background" />
            <span aria-hidden className="mt-2 h-10 w-px bg-border/40" />
            <div className="h-20 w-20" aria-hidden />
            <div className="mt-4 text-[11px] font-semibold uppercase tracking-widest text-muted">
              {t("proofAndCounting")}
            </div>
          </div>
        </div>
      </div>

      {/* Mobile vertical timeline */}
      <div className="relative mt-12 md:hidden">
        <div
          aria-hidden
          className="absolute left-3 top-3 bottom-8 w-px bg-linear-to-b from-accent via-accent to-accent/0"
        />
        <ul className="relative space-y-8">
          {TIMELINE_NODES.map((node) => (
            <li key={node.name} className="flex items-start gap-5">
              <span className="relative mt-1 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border-2 border-accent bg-background shadow-[0_0_16px_rgba(79,182,255,0.5)]">
                <span className="absolute inset-0 rounded-full bg-accent/30 animate-pulse" />
                <span className="relative h-1.5 w-1.5 rounded-full bg-accent" />
              </span>
              <div className="flex items-center gap-4">
                <div className="relative flex h-14 w-14 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-border bg-white">
                  <Image
                    src={node.logo}
                    alt={`${node.name} logo`}
                    fill
                    sizes="56px"
                    className="object-contain p-1.5"
                  />
                </div>
                <div>
                  <div className="text-base font-semibold text-foreground">
                    {node.name}
                  </div>
                  <div className="text-xs text-muted">{node.sector}</div>
                  <div className="mt-1 text-[11px] font-semibold uppercase tracking-widest text-accent/80">
                    {node.caption}
                  </div>
                </div>
              </div>
            </li>
          ))}
          <li className="flex items-center gap-5">
            <span className="relative flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-dashed border-accent/50 bg-background" />
            <div className="text-[11px] font-semibold uppercase tracking-widest text-muted">
              {t("proofAndCounting")}
            </div>
          </li>
        </ul>
      </div>
    </div>
  );
}

function TimelineNode({ node }: { node: TimelineNodeData }) {
  return (
    <div className="flex flex-col items-center">
      <span className="relative flex h-6 w-6 items-center justify-center rounded-full border-2 border-accent bg-background shadow-[0_0_24px_rgba(79,182,255,0.6)]">
        <span className="absolute inset-0 rounded-full bg-accent/30 animate-pulse" />
        <span className="relative h-2 w-2 rounded-full bg-accent" />
      </span>
      <span
        aria-hidden
        className="mt-2 h-10 w-px bg-linear-to-b from-accent/60 to-border"
      />
      <div className="relative flex h-20 w-20 items-center justify-center overflow-hidden rounded-2xl border border-border bg-white">
        <Image
          src={node.logo}
          alt={`${node.name} logo`}
          fill
          sizes="80px"
          className="object-contain p-3"
        />
      </div>
      <div className="mt-4 text-base font-semibold text-foreground">
        {node.name}
      </div>
      <div className="mt-1 text-xs text-muted">{node.sector}</div>
      <div className="mt-2 text-[11px] font-semibold uppercase tracking-widest text-accent/80">
        {node.caption}
      </div>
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
