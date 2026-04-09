// Real data sourced from the Nexus Capital Management investor deck.
// Member quote is still a placeholder — replace TESTIMONIAL.quote when the
// client provides a real one (the named member is real).

import Image from "next/image";

type Stat = {
  value: string;
  label: string;
  hint?: string;
};

const STATS: Stat[] = [
  { value: "$3.44M", label: "Investment Commitments", hint: "From members" },
  { value: "21", label: "Startups Funded", hint: "Through the club" },
  { value: "30+", label: "Startups Pitched", hint: "On Taqdimot TV" },
  { value: "40M", label: "Total Reach", hint: "Across all channels" },
];

type Member = {
  name: string;
  role: string;
  image?: string;
};

// The headline members from the deck — real names + headshots.
const FEATURED_MEMBERS: Member[] = [
  {
    name: "Jahongir Ortiqxo'jaev",
    role: "Founder · Artel & Akfa Group",
    image: "/assets/jahongir.jpg",
  },
  {
    name: "Zafar Hoshimov",
    role: "Founder · korzinka.uz · Angel Investor",
    image: "/assets/zafar.jpg",
  },
  {
    name: "Umidjon Ishmuhammedov",
    role: "Founder · Millat Umidi · Cambridge Int'l School",
    image: "/assets/umidjon.jpg",
  },
  {
    name: "Suxrob G'aybulloyev",
    role: "Director · AloqaVentures",
    image: "/assets/suxrob.jpg",
  },
  {
    name: "Kamron Gulyamov",
    role: "Rector · Central Asian University",
    image: "/assets/kamron.jpg",
  },
];

const TESTIMONIAL = {
  quote:
    "Nexus Club gives me access to global deals I'd never see on my own — with the diligence already done. It's the most efficient way I've found to deploy capital into early-stage tech.",
  name: "Jahongir Ortiqxo'jaev",
  role: "Founding Member · Artel & Akfa Group",
  image: "/assets/jahongir.jpg",
};

// Member organization wordmarks for the marquee. These are real names from
// the deck (member companies + ecosystem partners).
const MARQUEE_ROW_1 = [
  "ARTEL",
  "AKFA GROUP",
  "KORZINKA.UZ",
  "MILLAT UMIDI",
  "ALOQAVENTURES",
  "CENTRAL ASIAN UNI",
  "ALLIANCE BIZNES KLUB",
  "IDP",
  "CAMBRIDGE INT'L",
];

const MARQUEE_ROW_2 = [
  "IT PARK VENTURES",
  "UNITED VENTURES",
  "STURGEON CAPITAL",
  "SQB VENTURES",
  "UC VENTURES",
  "ASAKA VENTURES",
  "FINSIGHT VENTURES",
  "XANARA",
  "PRESIDENT TECH AWARD",
];

export function Members() {
  return (
    <section
      id="members"
      className="relative overflow-hidden border-t border-border py-24 lg:py-32"
    >
      {/* Ambient backdrop */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute right-1/4 top-0 h-96 w-96 rounded-full bg-[radial-gradient(circle_at_center,rgba(138,107,255,0.10),transparent_60%)] blur-3xl" />
        <div className="absolute left-1/4 bottom-0 h-96 w-96 rounded-full bg-[radial-gradient(circle_at_center,rgba(79,182,255,0.10),transparent_60%)] blur-3xl" />
      </div>

      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        {/* Header */}
        <div className="mx-auto max-w-2xl text-center">
          <div className="flex items-center justify-center gap-3">
            <span className="h-px w-8 bg-accent" />
            <span className="eyebrow">Our Members</span>
            <span className="h-px w-8 bg-accent" />
          </div>
          <h2 className="mt-6 text-balance text-4xl font-semibold tracking-tight text-foreground sm:text-5xl">
            A community of{" "}
            <span className="text-gradient">serious investors</span>
          </h2>
          <p className="mt-5 text-base leading-relaxed text-muted sm:text-lg">
            Founders and operators from finance, industry, and education —
            pooling capital and conviction to back the next generation of
            companies.
          </p>
        </div>

        {/* Big stat row */}
        <div className="mt-16 grid grid-cols-2 gap-px rounded-3xl border border-border bg-border/60 overflow-hidden lg:grid-cols-4">
          {STATS.map((stat) => (
            <div
              key={stat.label}
              className="bg-background p-8 lg:p-10 transition-colors duration-300 hover:bg-background-elevated/40"
            >
              <div className="text-5xl font-semibold tracking-tight text-foreground sm:text-6xl">
                {stat.value}
              </div>
              <div className="mt-3 text-sm font-medium text-foreground">
                {stat.label}
              </div>
              {stat.hint && (
                <div className="mt-1 text-xs text-muted">{stat.hint}</div>
              )}
            </div>
          ))}
        </div>

        {/* Featured members grid */}
        <div className="mt-20">
          <div className="mb-8 flex items-center justify-between">
            <h3 className="text-xl font-semibold tracking-tight text-foreground sm:text-2xl">
              Featured members
            </h3>
            <span className="eyebrow hidden sm:block">
              Industry · Retail · Finance · Education
            </span>
          </div>
          <ul className="grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-3 lg:grid-cols-5">
            {FEATURED_MEMBERS.map((member) => (
              <FeaturedMemberCard key={member.name} member={member} />
            ))}
          </ul>
        </div>

        {/* Featured testimonial */}
        <div className="mt-20">
          <figure className="relative mx-auto max-w-4xl rounded-3xl border border-border bg-background-elevated/40 p-8 sm:p-12 lg:p-16 backdrop-blur-sm">
            <div
              aria-hidden
              className="absolute left-8 top-6 text-7xl leading-none font-serif text-accent/30 sm:left-12 sm:top-8 sm:text-8xl"
            >
              &ldquo;
            </div>

            <blockquote className="relative">
              <p className="text-balance text-xl font-medium leading-relaxed text-foreground sm:text-2xl lg:text-[28px] lg:leading-[1.4]">
                {TESTIMONIAL.quote}
              </p>
            </blockquote>

            <figcaption className="mt-8 flex items-center gap-4">
              <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-full ring-1 ring-border">
                {TESTIMONIAL.image ? (
                  <Image
                    src={TESTIMONIAL.image}
                    alt={TESTIMONIAL.name}
                    fill
                    sizes="48px"
                    className="object-cover object-top"
                  />
                ) : (
                  <div className="absolute inset-0 bg-linear-to-br from-accent/40 to-accent-strong/40" />
                )}
              </div>
              <div>
                <div className="text-sm font-semibold text-foreground">
                  {TESTIMONIAL.name}
                </div>
                <div className="text-sm text-muted">{TESTIMONIAL.role}</div>
              </div>
            </figcaption>
          </figure>
        </div>
      </div>

      {/* Wordmark marquee — member companies & ecosystem partners */}
      <div className="mt-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <p className="eyebrow text-center">
            Member companies & ecosystem partners
          </p>
        </div>
        <div className="mt-8 space-y-5 marquee-mask">
          <MarqueeRow items={MARQUEE_ROW_1} direction="left" />
          <MarqueeRow items={MARQUEE_ROW_2} direction="right" />
        </div>
      </div>

      {/* Become a member — investor-facing CTA grounded in slide 16 */}
      <div className="mx-auto mt-20 max-w-7xl px-6 lg:px-10">
        <BecomeAMember />
      </div>
    </section>
  );
}

// Membership economics from slide 16 (Ishlash mexanizmi). All five items
// reproduced literally — three dollar tiles + two pill badges — even where
// values overlap, because the slide treats them as conceptually distinct.

const ECON_TILES = [
  { value: "$50,000", label: "Club's minimum capital" },
  { value: "$50,000", label: "Annual minimum capital" },
  { value: "$10,000", label: "Investor's minimum capital" },
];

const ECON_PILLS = ["Annual membership fee", "15 / 85 working formula"];

function BecomeAMember() {
  return (
    <div className="relative overflow-hidden rounded-3xl border border-accent/30 bg-background-elevated/60 p-8 backdrop-blur-sm sm:p-12 lg:p-14">
      {/* Glow */}
      <div
        aria-hidden
        className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full bg-[radial-gradient(circle_at_center,rgba(79,182,255,0.22),transparent_65%)] blur-3xl"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -left-32 -bottom-32 h-96 w-96 rounded-full bg-[radial-gradient(circle_at_center,rgba(138,107,255,0.18),transparent_65%)] blur-3xl"
      />

      <div className="relative grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
        {/* Copy + CTA */}
        <div className="lg:col-span-6">
          <div className="flex items-center gap-3">
            <span className="h-px w-8 bg-accent" />
            <span className="eyebrow">Become a member</span>
          </div>
          <h3 className="mt-6 text-balance text-3xl font-semibold tracking-tight text-foreground sm:text-4xl lg:text-[42px] lg:leading-[1.1]">
            Join the <span className="text-gradient">Nexus Club</span>
          </h3>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
            Pool capital with serious operators, see vetted global deals before
            they hit the market, and back the founders building the next decade.
          </p>
          <div className="mt-8">
            <a
              href="mailto:hello@nexusclub.uz?subject=Membership%20inquiry"
              className="inline-flex items-center gap-2 rounded-full bg-foreground px-7 py-3 text-[15px] font-medium tracking-tight text-background transition-all duration-200 hover:bg-accent hover:shadow-[0_0_40px_-8px_rgba(79,182,255,0.6)]"
            >
              Inquire about membership
              <span aria-hidden>→</span>
            </a>
          </div>
        </div>

        {/* Membership economics — slide 16 verbatim */}
        <div className="lg:col-span-6">
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
            {ECON_TILES.map((tile) => (
              <div
                key={tile.label}
                className="rounded-2xl border border-border bg-background/40 p-5 backdrop-blur-sm"
              >
                <div className="text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
                  {tile.value}
                </div>
                <div className="mt-2 text-[11px] font-medium uppercase tracking-wider text-muted">
                  {tile.label}
                </div>
              </div>
            ))}
          </div>
          <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
            {ECON_PILLS.map((pill) => (
              <div
                key={pill}
                className="flex items-center gap-3 rounded-2xl border border-accent/30 bg-accent/5 px-5 py-4 text-sm font-medium text-foreground"
              >
                <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                {pill}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function FeaturedMemberCard({ member }: { member: Member }) {
  const initials = member.name
    .split(" ")
    .slice(0, 2)
    .map((p) => p[0])
    .join("");

  return (
    <li className="group flex flex-col items-center text-center">
      <div className="relative h-32 w-32 overflow-hidden rounded-full ring-1 ring-border transition-all duration-300 group-hover:ring-accent/50 group-hover:ring-2 sm:h-36 sm:w-36">
        {member.image ? (
          <Image
            src={member.image}
            alt={member.name}
            fill
            sizes="(min-width: 1024px) 144px, 128px"
            className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.04]"
          />
        ) : (
          <>
            <div className="absolute inset-0 bg-linear-to-br from-accent/40 to-accent-strong/40" />
            <div className="absolute inset-0 flex items-center justify-center text-xl font-semibold tracking-widest text-foreground">
              {initials}
            </div>
          </>
        )}
      </div>
      <div className="mt-5 text-sm font-semibold text-foreground">
        {member.name}
      </div>
      <div className="mt-1 text-xs leading-relaxed text-muted">
        {member.role}
      </div>
    </li>
  );
}

function MarqueeRow({
  items,
  direction,
}: {
  items: string[];
  direction: "left" | "right";
}) {
  const doubled = [...items, ...items];
  const animClass =
    direction === "left" ? "animate-marquee-left" : "animate-marquee-right";

  return (
    <div className="flex overflow-hidden">
      <div className={`flex shrink-0 gap-5 pr-5 ${animClass}`}>
        {doubled.map((name, i) => (
          <MemberMark key={`${name}-${i}`} name={name} />
        ))}
      </div>
    </div>
  );
}

function MemberMark({ name }: { name: string }) {
  return (
    <div className="group flex h-20 w-56 shrink-0 items-center justify-center rounded-xl border border-border bg-background-elevated/30 px-4 transition-all duration-300 hover:border-accent/40 hover:bg-background-elevated/60">
      <span className="text-center text-sm font-semibold tracking-[0.18em] text-muted transition-colors duration-300 group-hover:text-foreground">
        {name}
      </span>
    </div>
  );
}
