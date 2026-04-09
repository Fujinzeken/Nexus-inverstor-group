// Real content from the deck (slide 12):
// - Taqdimot TV show: 30+ startups pitched, 10 episodes aired, 40M views
// - Distribution: Instagram, Telegram, YouTube, ZOR TV
// - Media partners: ZOR TV, The Tech, Pivot, Spot

const TAQDIMOT_STATS = [
  { value: "10", label: "Episodes aired" },
  { value: "30+", label: "Startups pitched" },
  { value: "40M", label: "Total views" },
];

const CHANNELS = ["Instagram", "Telegram", "YouTube", "ZOR TV"];

const PRESS_PARTNERS = ["ZOR TV", "THE TECH", "PIVOT", "SPOT"];

// Placeholder press appearances — replace with real article URLs and dates
// when client provides them.
const PRESS_HIGHLIGHTS = [
  {
    source: "The Tech",
    date: "March 2026",
    title:
      "How Nexus Capital is changing the way Uzbek HNWIs back global startups",
  },
  {
    source: "Spot",
    date: "February 2026",
    title:
      "Inside Taqdimot: the TV show turning founders into funded companies",
  },
  {
    source: "Pivot",
    date: "January 2026",
    title:
      "From AloqaVentures to Nexus Club — building Uzbekistan's investor class",
  },
];

export function Media() {
  return (
    <section
      id="media"
      className="relative overflow-hidden border-t border-border py-24 lg:py-32"
    >
      {/* Ambient backdrop */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute left-1/3 top-0 h-96 w-96 rounded-full bg-[radial-gradient(circle_at_center,rgba(79,182,255,0.10),transparent_60%)] blur-3xl" />
        <div className="absolute right-1/4 bottom-0 h-96 w-96 rounded-full bg-[radial-gradient(circle_at_center,rgba(138,107,255,0.10),transparent_60%)] blur-3xl" />
      </div>

      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        {/* Header */}
        <div className="mx-auto max-w-2xl text-center">
          <div className="flex items-center justify-center gap-3">
            <span className="h-px w-8 bg-accent" />
            <span className="eyebrow">Media</span>
            <span className="h-px w-8 bg-accent" />
          </div>
          <h2 className="mt-6 text-balance text-4xl font-semibold tracking-tight text-foreground sm:text-5xl">
            Where founders meet{" "}
            <span className="text-gradient">capital, on air</span>
          </h2>
          <p className="mt-5 text-base leading-relaxed text-muted sm:text-lg">
            Nexus runs Uzbekistan&apos;s leading startup pitch show and partners
            with the country&apos;s top tech publications.
          </p>
        </div>

        {/* Featured: Taqdimot TV show */}
        <div className="mt-16">
          <div className="relative overflow-hidden rounded-3xl border border-accent/30 bg-background-elevated/60 p-8 backdrop-blur-sm sm:p-12 lg:p-16">
            {/* Glow */}
            <div
              aria-hidden
              className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full bg-[radial-gradient(circle_at_center,rgba(79,182,255,0.25),transparent_65%)] blur-3xl"
            />
            <div
              aria-hidden
              className="pointer-events-none absolute -left-32 -bottom-32 h-96 w-96 rounded-full bg-[radial-gradient(circle_at_center,rgba(138,107,255,0.20),transparent_65%)] blur-3xl"
            />

            <div className="relative grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-8">
              {/* Left: copy */}
              <div className="lg:col-span-7">
                <div className="flex items-center gap-3">
                  <span className="inline-flex items-center gap-2 rounded-full border border-accent/40 bg-accent/10 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-widest text-accent">
                    <span className="h-1.5 w-1.5 rounded-full bg-accent animate-pulse" />
                    On air
                  </span>
                  <span className="eyebrow">Flagship Show</span>
                </div>

                <h3 className="mt-6 text-balance text-4xl font-semibold tracking-tight text-foreground sm:text-5xl lg:text-6xl">
                  Taqdimot
                </h3>

                <p className="mt-5 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
                  A monthly televised pitch show where vetted founders present
                  to a live panel of Uzbekistan&apos;s most active investors.
                  Selected startups walk away with capital commitments — on
                  camera.
                </p>

                {/* Channels */}
                <div className="mt-8">
                  <div className="eyebrow">Watch on</div>
                  <ul className="mt-3 flex flex-wrap gap-2">
                    {CHANNELS.map((ch) => (
                      <li
                        key={ch}
                        className="rounded-full border border-border bg-background/60 px-3.5 py-1.5 text-xs font-medium text-foreground"
                      >
                        {ch}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Right: stats stack */}
              <div className="lg:col-span-5">
                <ul className="grid grid-cols-1 gap-4">
                  {TAQDIMOT_STATS.map((stat) => (
                    <li
                      key={stat.label}
                      className="flex items-baseline justify-between gap-6 rounded-2xl border border-border bg-background/40 p-6 backdrop-blur-sm"
                    >
                      <div className="text-5xl font-semibold tracking-tight text-foreground sm:text-6xl">
                        {stat.value}
                      </div>
                      <div className="text-right text-sm font-medium text-muted">
                        {stat.label}
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* Press highlights */}
        <div className="mt-20">
          <div className="mb-8 flex items-end justify-between">
            <h3 className="text-2xl font-semibold tracking-tight text-foreground">
              Press highlights
            </h3>
            <span className="eyebrow hidden sm:block">Recent coverage</span>
          </div>
          <ul className="grid grid-cols-1 gap-5 md:grid-cols-3">
            {PRESS_HIGHLIGHTS.map((article) => (
              <li key={article.title}>
                <a
                  href="#"
                  className="group flex h-full flex-col justify-between rounded-2xl border border-border bg-background-elevated/40 p-6 backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:border-accent/40 hover:bg-background-elevated/70"
                >
                  <div className="flex items-center justify-between">
                    <span className="eyebrow text-accent">{article.source}</span>
                    <span className="text-xs text-muted">{article.date}</span>
                  </div>
                  <p className="mt-6 text-balance text-base font-medium leading-relaxed text-foreground sm:text-lg">
                    {article.title}
                  </p>
                  <div className="mt-6 flex items-center gap-2 text-xs font-medium text-muted transition-colors duration-200 group-hover:text-foreground">
                    Read article
                    <span aria-hidden>→</span>
                  </div>
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Press partner logos */}
        <div className="mt-16">
          <p className="eyebrow text-center">Featured in</p>
          <ul className="mt-6 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-border bg-border/60 sm:grid-cols-4">
            {PRESS_PARTNERS.map((p) => (
              <li
                key={p}
                className="flex h-20 items-center justify-center bg-background transition-colors duration-300 hover:bg-background-elevated/60"
              >
                <span className="text-sm font-semibold tracking-[0.2em] text-muted transition-colors duration-300 hover:text-foreground">
                  {p}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
