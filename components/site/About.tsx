// Real content sourced from the Nexus Capital Management deck:
// - Thesis numbers from slide 3 (S&P 500 1995 vs 2025)
// - Founder bios and headshots from slide 2

import Image from "next/image";

type Founder = {
  name: string;
  role: string;
  bio: string;
  initials: string;
  image?: string;
};

const FOUNDERS: Founder[] = [
  {
    name: "Suxrob G'aybulloyev",
    role: "Director · AloqaVentures",
    bio: "12 years of leadership across banking, finance, and venture capital. Architect of the AloqaVentures portfolio.",
    initials: "SG",
    image: "/assets/suxrob.jpg",
  },
  {
    name: "Doniyor Turdimetov",
    role: "Co-founder · Alliance Business Club",
    bio: "20-year entrepreneur and Mastermind founder. Bridges the operator community with capital.",
    initials: "DT",
    image: "/assets/doniyor.jpg",
  },
  {
    name: "Davron Parmonov",
    role: "Deputy Director · AloqaVentures",
    bio: "9 years in finance and venture, advisor to IT Park Ventures, focused on deal sourcing and diligence.",
    initials: "DP",
    image: "/assets/davron.jpg",
  },
];

export function About() {
  return (
    <section
      id="about"
      className="relative overflow-hidden border-t border-border py-24 lg:py-32"
    >
      {/* Ambient backdrop */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute right-0 top-1/4 h-96 w-96 rounded-full bg-[radial-gradient(circle_at_center,rgba(79,182,255,0.10),transparent_60%)] blur-3xl" />
        <div className="absolute left-0 bottom-1/4 h-96 w-96 rounded-full bg-[radial-gradient(circle_at_center,rgba(138,107,255,0.10),transparent_60%)] blur-3xl" />
      </div>

      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        {/* Header */}
        <div className="mx-auto max-w-2xl text-center">
          <div className="flex items-center justify-center gap-3">
            <span className="h-px w-8 bg-accent" />
            <span className="eyebrow">About · Why Now</span>
            <span className="h-px w-8 bg-accent" />
          </div>
          <h2 className="mt-6 text-balance text-4xl font-semibold tracking-tight text-foreground sm:text-5xl">
            The next trillion dollars is{" "}
            <span className="text-gradient">venture-backed</span>
          </h2>
        </div>

        {/* Thesis: 1995 vs 2025 stat blocks */}
        <div className="mt-16 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-8">
          {/* 1995 block */}
          <div className="lg:col-span-4">
            <div className="relative h-full rounded-3xl border border-border bg-background-elevated/40 p-8 backdrop-blur-sm">
              <div className="eyebrow">S&P 500 Top 10 · 1995</div>
              <div className="mt-6 text-5xl font-semibold tracking-tight text-foreground sm:text-6xl">
                $461B
              </div>
              <div className="mt-2 text-sm text-muted">Combined market cap</div>
              <div className="mt-8 h-px w-full bg-border" />
              <div className="mt-6 flex items-end justify-between gap-4">
                <div>
                  <div className="text-3xl font-semibold text-foreground">
                    16.6%
                  </div>
                  <div className="mt-1 text-xs text-muted">Technology</div>
                </div>
                <div className="text-right">
                  <div className="text-3xl font-semibold text-muted">
                    83.4%
                  </div>
                  <div className="mt-1 text-xs text-muted">Other industries</div>
                </div>
              </div>
            </div>
          </div>

          {/* 2025 block — visually emphasized */}
          <div className="lg:col-span-4">
            <div className="relative h-full overflow-hidden rounded-3xl border border-accent/30 bg-background-elevated/60 p-8 backdrop-blur-sm">
              {/* glow */}
              <div
                aria-hidden
                className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-[radial-gradient(circle_at_center,rgba(79,182,255,0.25),transparent_65%)] blur-2xl"
              />
              <div className="relative">
                <div className="eyebrow text-accent">S&P 500 Top 10 · 2025</div>
                <div className="mt-6 text-5xl font-semibold tracking-tight text-foreground sm:text-6xl">
                  $25.5T
                </div>
                <div className="mt-2 text-sm text-muted">
                  Combined market cap · 55× growth
                </div>
                <div className="mt-8 h-px w-full bg-border" />
                <div className="mt-6 flex items-end justify-between gap-4">
                  <div>
                    <div className="text-3xl font-semibold text-gradient">
                      91.6%
                    </div>
                    <div className="mt-1 text-xs text-muted">Technology</div>
                  </div>
                  <div className="text-right">
                    <div className="text-3xl font-semibold text-muted">
                      8.4%
                    </div>
                    <div className="mt-1 text-xs text-muted">
                      Other industries
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Punchline */}
          <div className="lg:col-span-4">
            <div className="flex h-full flex-col justify-between rounded-3xl border border-border bg-background-elevated/40 p-8 backdrop-blur-sm">
              <div>
                <div className="eyebrow">The shift</div>
                <p className="mt-6 text-balance text-xl font-medium leading-relaxed text-foreground sm:text-2xl">
                  In 30 years, technology went from a sliver to nearly all of
                  the world&apos;s most valuable companies.
                </p>
              </div>
              <div className="mt-8 rounded-2xl border border-accent/30 bg-accent/5 p-5">
                <div className="text-4xl font-semibold text-gradient">75%</div>
                <p className="mt-2 text-sm leading-relaxed text-foreground">
                  of today&apos;s top tech companies are{" "}
                  <span className="font-semibold">venture-backed</span> — and
                  the next generation is being funded right now.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Mission statement */}
        <div className="mt-20 mx-auto max-w-3xl text-center">
          <p className="text-balance text-xl leading-relaxed text-muted sm:text-2xl">
            Nexus Club exists to give serious Uzbek investors a seat at that
            table — pooling capital, expertise, and conviction to back the
            founders building the next decade.
          </p>
        </div>

        {/* Leadership */}
        <div className="mt-24">
          <div className="mb-10 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <div className="flex items-center gap-3">
                <span className="h-px w-8 bg-accent" />
                <span className="eyebrow">Leadership</span>
              </div>
              <h3 className="mt-4 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
                The team behind Nexus
              </h3>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-muted">
              Founders and operators with decades of combined experience across
              banking, venture, and Uzbekistan&apos;s startup ecosystem.
            </p>
          </div>

          <ul className="grid grid-cols-1 gap-5 md:grid-cols-3">
            {FOUNDERS.map((f) => (
              <FounderCard key={f.name} founder={f} />
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

function FounderCard({ founder }: { founder: Founder }) {
  return (
    <li className="group relative flex flex-col overflow-hidden rounded-3xl border border-border bg-background-elevated/40 backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:border-accent/40 hover:bg-background-elevated/70">
      {/* Portrait */}
      <div className="relative aspect-4/5 w-full overflow-hidden">
        {founder.image ? (
          <>
            <Image
              src={founder.image}
              alt={founder.name}
              fill
              sizes="(min-width: 768px) 33vw, 100vw"
              className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
            />
            {/* Bottom fade so the white photo background blends into the dark card */}
            <div
              aria-hidden
              className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3 bg-linear-to-b from-transparent to-background-elevated"
            />
          </>
        ) : (
          <>
            <div className="absolute inset-0 bg-linear-to-br from-accent/40 to-accent-strong/40" />
            <div
              aria-hidden
              className="absolute inset-0 bg-[radial-gradient(circle_at_30%_30%,rgba(255,255,255,0.15),transparent_65%)]"
            />
            <div className="absolute inset-0 flex items-center justify-center text-5xl font-semibold tracking-widest text-foreground">
              {founder.initials}
            </div>
          </>
        )}
      </div>

      {/* Body */}
      <div className="flex flex-1 flex-col p-8">
        <h4 className="text-xl font-semibold tracking-tight text-foreground">
          {founder.name}
        </h4>
        <p className="mt-1 text-sm font-medium text-accent">{founder.role}</p>
        <p className="mt-4 text-sm leading-relaxed text-muted">{founder.bio}</p>
      </div>
    </li>
  );
}
