import Image from "next/image";
import { useTranslations } from "next-intl";

type Startup = {
  name: string;
  sector: string;
  website: string;
  websiteLabel: string;
  description: string;
  logo: string;
};

export function Portfolio() {
  const t = useTranslations("Portfolio");
  const tServices = useTranslations("Services");

  const STARTUPS: Startup[] = [
    {
      name: "joymee",
      sector: tServices("sectorRealEstate"),
      website: "https://www.joymee.uz",
      websiteLabel: "www.joymee.uz",
      description: t("joymeeDescription"),
      logo: "/assets/joymee.svg",
    },
    {
      name: "AliPos",
      sector: tServices("sectorPosErp"),
      website: "https://www.alipos.uz",
      websiteLabel: "www.alipos.uz",
      description: t("aliposDescription"),
      logo: "/assets/alipos.webp",
    },
  ];

  return (
    <section
      id="portfolio"
      className="relative overflow-hidden border-t border-border py-24 lg:py-32"
    >
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute left-0 top-1/3 h-96 w-96 rounded-full bg-[radial-gradient(circle_at_center,rgba(79,182,255,0.10),transparent_60%)] blur-3xl" />
        <div className="absolute right-0 bottom-0 h-96 w-96 rounded-full bg-[radial-gradient(circle_at_center,rgba(138,107,255,0.10),transparent_60%)] blur-3xl" />
      </div>

      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div>
          <div className="flex items-center gap-3">
            <span className="h-px w-8 bg-accent" />
            <span className="eyebrow">{t("eyebrow")}</span>
          </div>
          <h2 className="mt-6 text-balance text-4xl font-semibold tracking-tight text-foreground sm:text-5xl">
            {t("headlineBefore")}{" "}
            <span className="text-gradient">{t("headlineHighlight")}</span>
          </h2>
        </div>

        <ul className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2">
          {STARTUPS.map((s) => (
            <PortfolioCard key={s.name} startup={s} />
          ))}
        </ul>
      </div>
    </section>
  );
}

function PortfolioCard({ startup }: { startup: Startup }) {
  const t = useTranslations("Portfolio");
  return (
    <li className="group relative flex flex-col overflow-hidden rounded-2xl border border-border bg-background-elevated/40 p-6 backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:border-accent/40 hover:bg-background-elevated/70 hover:shadow-[0_20px_60px_-20px_rgba(79,182,255,0.4)]">
      <div className="flex items-center gap-4">
        <div className="relative flex h-16 w-16 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-border bg-white">
          <Image
            src={startup.logo}
            alt={`${startup.name} logo`}
            fill
            sizes="64px"
            className="object-contain p-2"
          />
        </div>
        <div>
          <h3 className="text-xl font-semibold tracking-tight text-foreground">
            {startup.name}
          </h3>
          <p className="mt-1 text-sm text-muted">{startup.sector}</p>
        </div>
      </div>

      <p className="mt-6 text-sm leading-relaxed text-muted">
        {startup.description}
      </p>

      <div className="mt-6 h-px w-full bg-border" />

      <div className="mt-5">
        <div className="eyebrow">{t("website")}</div>
        <a
          href={startup.website}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-1.5 inline-flex items-center gap-1.5 text-base font-medium tracking-tight text-foreground transition-colors duration-200 hover:text-accent"
        >
          {startup.websiteLabel}
          <span aria-hidden className="text-accent">↗</span>
        </a>
      </div>
    </li>
  );
}
