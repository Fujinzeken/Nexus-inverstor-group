// Real portfolio data sourced from the deck (slide 11). These are the
// founders' team track record via AloqaVentures — presented as the team's
// proven investment history. Sectors are best-guess from company names;
// client should confirm and we'll swap to real logos in public/assets/portfolio/.

type Status = "active" | "exited";

type Startup = {
  name: string;
  sector: string;
  invested: string;
  status: Status;
  detail?: string;
  initials: string;
};

const STARTUPS: Startup[] = [
  // Active portfolio with return multiples
  {
    name: "zypl.ai",
    sector: "Artificial Intelligence",
    invested: "$150K",
    status: "active",
    detail: "6.67× return",
    initials: "ZA",
  },
  {
    name: "Didox",
    sector: "FinTech · E-invoicing",
    invested: "$175K",
    status: "active",
    detail: "6× return",
    initials: "DX",
  },
  {
    name: "Cradle",
    sector: "HealthTech",
    invested: "$50K",
    status: "active",
    detail: "5.25× return",
    initials: "CR",
  },
  {
    name: "Geomotive",
    sector: "Mobility · Geospatial",
    invested: "$150K",
    status: "active",
    detail: "4× return",
    initials: "GM",
  },
  {
    name: "datatruck",
    sector: "Logistics · Data",
    invested: "$300K",
    status: "active",
    detail: "3.6× return",
    initials: "DT",
  },
  {
    name: "Romchi",
    sector: "Consumer",
    invested: "$50K",
    status: "active",
    detail: "3× return",
    initials: "RC",
  },
  {
    name: "royaltaxi",
    sector: "Mobility",
    invested: "$200K",
    status: "active",
    detail: "2.88× return",
    initials: "RT",
  },
  {
    name: "smartcast",
    sector: "Media · Streaming",
    invested: "$70K",
    status: "active",
    detail: "2.7× return",
    initials: "SC",
  },
  {
    name: "Tilmoch",
    sector: "AI · Translation",
    invested: "$60K",
    status: "active",
    detail: "2.5× return",
    initials: "TM",
  },
  {
    name: "Delever",
    sector: "Logistics · Delivery",
    invested: "$100K",
    status: "active",
    detail: "2× return",
    initials: "DL",
  },
  // Exited
  {
    name: "BILLZ",
    sector: "Retail · POS",
    invested: "—",
    status: "exited",
    detail: "Acquired",
    initials: "BZ",
  },
  {
    name: "Sello",
    sector: "E-commerce",
    invested: "—",
    status: "exited",
    detail: "Acquired",
    initials: "SE",
  },
];

const SECTORS = [
  "All",
  "AI",
  "FinTech",
  "Mobility",
  "Logistics",
  "HealthTech",
  "Consumer",
];

export function Portfolio() {
  return (
    <section
      id="portfolio"
      className="relative overflow-hidden border-t border-border py-24 lg:py-32"
    >
      {/* Ambient backdrop */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute left-0 top-1/3 h-96 w-96 rounded-full bg-[radial-gradient(circle_at_center,rgba(79,182,255,0.10),transparent_60%)] blur-3xl" />
        <div className="absolute right-0 bottom-0 h-96 w-96 rounded-full bg-[radial-gradient(circle_at_center,rgba(138,107,255,0.10),transparent_60%)] blur-3xl" />
      </div>

      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        {/* Header row */}
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <div className="flex items-center gap-3">
              <span className="h-px w-8 bg-accent" />
              <span className="eyebrow">Track Record</span>
            </div>
            <h2 className="mt-6 text-balance text-4xl font-semibold tracking-tight text-foreground sm:text-5xl">
              Investments by{" "}
              <span className="text-gradient">our team</span>
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="text-base leading-relaxed text-muted sm:text-lg">
              A snapshot of recent deals led by our founding team across
              AloqaVentures and partner funds — including active positions and
              successful exits.
            </p>
          </div>
        </div>

        {/* Sector filter chips (visual placeholder) */}
        <div className="mt-12 flex flex-wrap gap-2">
          {SECTORS.map((sector, i) => (
            <button
              key={sector}
              type="button"
              className={`rounded-full border px-4 py-2 text-xs font-medium tracking-wide transition-all duration-200 ${
                i === 0
                  ? "border-foreground bg-foreground text-background"
                  : "border-border text-muted hover:border-foreground/30 hover:text-foreground"
              }`}
            >
              {sector}
            </button>
          ))}
        </div>

        {/* Card grid */}
        <ul className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {STARTUPS.map((s) => (
            <PortfolioCard key={s.name} startup={s} />
          ))}
        </ul>

        {/* Footer link */}
        <div className="mt-16 flex justify-center">
          <a
            href="#apply"
            className="text-sm text-muted hover:text-foreground transition-colors duration-200"
          >
            View full portfolio →
          </a>
        </div>
      </div>
    </section>
  );
}

function PortfolioCard({ startup }: { startup: Startup }) {
  const isExited = startup.status === "exited";

  return (
    <li className="group relative flex flex-col overflow-hidden rounded-2xl border border-border bg-background-elevated/40 p-6 backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:border-accent/40 hover:bg-background-elevated/70 hover:shadow-[0_20px_60px_-20px_rgba(79,182,255,0.4)]">
      <div className="flex items-start justify-between">
        <LogoMark initials={startup.initials} />
        <StatusBadge status={startup.status} />
      </div>

      <div className="mt-6">
        <h3 className="text-xl font-semibold tracking-tight text-foreground">
          {startup.name}
        </h3>
        <p className="mt-1 text-sm text-muted">{startup.sector}</p>
      </div>

      <div className="mt-6 h-px w-full bg-border" />

      <div className="mt-5 flex items-end justify-between">
        <div>
          <div className="eyebrow">Invested</div>
          <div className="mt-1.5 text-2xl font-semibold tracking-tight text-foreground">
            {startup.invested}
          </div>
        </div>
        {startup.detail && (
          <div
            className={`text-right text-xs font-semibold tracking-wide ${
              isExited ? "text-accent" : "text-accent"
            }`}
          >
            {startup.detail}
          </div>
        )}
      </div>
    </li>
  );
}

function LogoMark({ initials }: { initials: string }) {
  return (
    <div className="relative flex h-14 w-14 items-center justify-center rounded-xl border border-border bg-background overflow-hidden">
      <div
        aria-hidden
        className="absolute inset-0 bg-[radial-gradient(circle_at_30%_30%,rgba(79,182,255,0.18),transparent_65%)]"
      />
      <span className="relative font-mono text-sm font-semibold tracking-wider text-foreground">
        {initials}
      </span>
    </div>
  );
}

function StatusBadge({ status }: { status: Status }) {
  if (status === "exited") {
    return (
      <span className="inline-flex items-center gap-1.5 rounded-full border border-accent/30 bg-accent/10 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-widest text-accent">
        <span className="h-1.5 w-1.5 rounded-full bg-accent" />
        Exited
      </span>
    );
  }
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-background px-2.5 py-1 text-[10px] font-semibold uppercase tracking-widest text-muted">
      <span className="h-1.5 w-1.5 rounded-full bg-muted animate-pulse" />
      Active
    </span>
  );
}
