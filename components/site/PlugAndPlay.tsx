import Image from "next/image";

// Centerpiece photo: Nexus team with Saeed Amidi (founder & CEO of Plug and
// Play Tech Center). Sourced from slide 6 of the client deck.
// Stat chips below are Nexus's own AloqaVentures numbers from slide 11 — they
// substantiate the "global ecosystem" framing without borrowing Plug and Play's
// marketing claims.

const STAT_CHIPS = [
  { value: "35", label: "Countries served" },
  { value: "20", label: "Foreign portfolio startups" },
  { value: "$41M", label: "Foreign capital attracted" },
];

export function PlugAndPlay() {
  return (
    <section
      id="global"
      className="relative overflow-hidden border-t border-border py-24 lg:py-32"
    >
      {/* Ambient backdrop */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute left-1/4 top-0 h-96 w-96 rounded-full bg-[radial-gradient(circle_at_center,rgba(79,182,255,0.10),transparent_60%)] blur-3xl" />
        <div className="absolute right-1/4 bottom-0 h-96 w-96 rounded-full bg-[radial-gradient(circle_at_center,rgba(138,107,255,0.10),transparent_60%)] blur-3xl" />
      </div>

      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="relative overflow-hidden rounded-3xl border border-accent/30 bg-background-elevated/60 p-6 backdrop-blur-sm sm:p-10 lg:p-14">
          {/* Glow */}
          <div
            aria-hidden
            className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full bg-[radial-gradient(circle_at_center,rgba(79,182,255,0.22),transparent_65%)] blur-3xl"
          />
          <div
            aria-hidden
            className="pointer-events-none absolute -left-32 -bottom-32 h-96 w-96 rounded-full bg-[radial-gradient(circle_at_center,rgba(138,107,255,0.18),transparent_65%)] blur-3xl"
          />

          <div className="relative grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center lg:gap-12">
            {/* Photo */}
            <div className="lg:col-span-5">
              <figure>
                <div className="relative overflow-hidden rounded-2xl border border-border bg-background shadow-[0_30px_80px_-30px_rgba(79,182,255,0.4)]">
                  <Image
                    src="/assets/plug-n-play.jpg"
                    alt="Nexus team with Saeed Amidi, founder of Plug and Play Tech Center"
                    width={1200}
                    height={900}
                    className="h-auto w-full object-cover"
                  />
                </div>
                <figcaption className="mt-4 text-xs leading-relaxed text-muted">
                  Nexus team with{" "}
                  <span className="font-semibold text-foreground">
                    Saeed Amidi
                  </span>
                  , founder & CEO of Plug and Play Tech Center.
                </figcaption>
              </figure>
            </div>

            {/* Copy */}
            <div className="lg:col-span-7">
              <div className="flex items-center gap-3">
                <span className="h-px w-8 bg-accent" />
                <span className="eyebrow">Global ecosystem</span>
              </div>

              <h2 className="mt-6 text-balance text-3xl font-semibold tracking-tight text-foreground sm:text-4xl lg:text-[44px] lg:leading-[1.1]">
                Plugged into the world&apos;s{" "}
                <span className="text-gradient">biggest startup network</span>
              </h2>

              <p className="mt-6 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
                Nexus partners directly with Plug and Play Tech Center — the
                Silicon Valley accelerator that has helped scale founders
                across the globe. That relationship is one of the channels
                behind our team&apos;s reach into 35 countries and the foreign
                capital flowing into our portfolio.
              </p>

              {/* Stat chips */}
              <ul className="mt-8 grid grid-cols-3 gap-3 sm:gap-4">
                {STAT_CHIPS.map((chip) => (
                  <li
                    key={chip.label}
                    className="rounded-2xl border border-border bg-background/40 p-4 backdrop-blur-sm sm:p-5"
                  >
                    <div className="text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
                      {chip.value}
                    </div>
                    <div className="mt-1 text-[11px] font-medium uppercase tracking-wider text-muted">
                      {chip.label}
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
