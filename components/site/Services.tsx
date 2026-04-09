import Image from "next/image";

type Pillar = {
  num: string;
  title: string;
  body: string;
};

const PILLARS: Pillar[] = [
  {
    num: "01",
    title: "Exclusive Startup Investments",
    body: "Access to vetted, high-conviction deals not available on the open market.",
  },
  {
    num: "02",
    title: "Expert Due Diligence",
    body: "Independent evaluation, legal review, and structured documentation by our team.",
  },
  {
    num: "03",
    title: "Innovation to Market",
    body: "Helping innovative startups integrate with existing businesses and scale.",
  },
  {
    num: "04",
    title: "Global Market Access",
    body: "Investing in startups operating across international markets, not just locally.",
  },
  {
    num: "05",
    title: "Professional Management",
    body: "Active monitoring, hands-on support, and strategic guidance through every stage.",
  },
  {
    num: "06",
    title: "Successful Exit Strategy",
    body: "Structured paths to liquidity — from secondary sales to acquisitions and IPOs.",
  },
];

export function Services() {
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
            <span className="eyebrow">What we do</span>
            <span className="h-px w-8 bg-accent" />
          </div>
          <h2 className="mt-6 text-balance text-4xl font-semibold tracking-tight text-foreground sm:text-5xl">
            A complete venture <span className="text-gradient">playbook</span>
          </h2>
          <p className="mt-5 text-base leading-relaxed text-muted sm:text-lg">
            Six pillars that take a startup from first introduction all the way
            to a successful exit.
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
      </div>
    </section>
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
