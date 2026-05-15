// Real data sourced from the Nexus Capital Management investor deck.

import Image from "next/image";
import { useTranslations } from "next-intl";

type Member = {
  name: string;
  logo: string;
  // Per-logo visual scale to compensate for inconsistent source crops/padding.
  // Default = scale-100. Use the Tailwind class string.
  scale?: string;
  // Skip the universal `brightness-0 invert` filter. Use when the asset is
  // already baked to opaque white on a transparent background (e.g. a logo
  // whose strokes are too thin/low-opacity to survive the filter cleanly).
  noFilter?: boolean;
  // Render the company name beside the logo in the marquee pill. Default:
  // false — most logos already include the name as part of the mark, so a
  // separate label would be redundant.
  showName?: boolean;
  // Use a wider logo box for banner-aspect wordmarks so the image renders at
  // natural pixel density instead of being CSS-scaled (which blurs the
  // Next/Image-optimized asset).
  //   true  → 96px box (default 256px tile)
  //   "xl"  → 128px box (default 256px tile)
  //   "xxl" → 176px box inside a widened 320px tile
  wide?: boolean | "xl" | "xxl";
};

const MEMBERS: Member[] = [
  {
    name: "Shaffof",
    logo: "/assets/members/shaffof.png",
    wide: true,
  },
  { name: "Space Coworking", logo: "/assets/members/IMG_1409.png" },
  { name: "Xorozman Oil", logo: "/assets/members/IMG_1411.png" },
  {
    name: "Royal Taxi",
    logo: "/assets/members/IMG_1414.png",
    scale: "scale-[1.7]",
  },
  { name: "GDF", logo: "/assets/members/IMG_1415.png" },
  {
    name: "Sun-Hightech",
    logo: "/assets/members/IMG_1416.png",
    scale: "scale-150",
  },
  { name: "Max Way", logo: "/assets/members/IMG_1417.png" },
  { name: "Rozmetov", logo: "/assets/members/IMG_1418.png" },
  {
    name: "UTax",
    logo: "/assets/members/IMG_1420.png",
    scale: "scale-150",
  },
  {
    name: "ProCab",
    logo: "/assets/members/IMG_1421.png",
    scale: "scale-150",
  },
  {
    name: "Orient Group",
    logo: "/assets/members/IMG_1422.png",
    // 4.55:1 banner aspect (icon + ORIENT wordmark + GROUP MANAGEMENT). The
    // 96px box renders the image at ~96×21px — small but visible thanks to
    // the asset prep below.
    wide: true,
    // Source asset was prepped to opaque white with preserved anti-aliasing
    // (original outlined strokes were too faint to survive the CSS filter
    // cleanly, and the earlier binary-threshold pass made edges blocky when
    // downscaled).
    noFilter: true,
  },
  {
    name: "Alutex",
    logo: "/assets/members/alutex.png",
    scale: "scale-150",
  },
  {
    name: "Founders Hub",
    logo: "/assets/members/foundershub-logo-inverted-rgb-1200px-w-72ppi.png",
    scale: "scale-150",
  },
  { name: "Sam Express", logo: "/assets/members/samexpress.png" },
  {
    name: "Universalbank",
    logo: "/assets/members/tg_image_466448288.png",
    wide: "xl",
  },
  {
    name: "Trustbank",
    logo: "/assets/members/trastbank.svg",
    scale: "scale-150",
  },
];

const ROW_A = MEMBERS.slice(0, 8);
const ROW_B = MEMBERS.slice(8, 16);

export function Members() {
  const t = useTranslations("Members");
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
      </div>

      {/* Members marquee */}
      <div className="mt-16">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <p className="eyebrow text-center">{t("foundingMembers")}</p>
        </div>
        <div className="mt-8 space-y-4 marquee-mask">
          <MarqueeRow items={ROW_A} direction="left" />
          <MarqueeRow items={ROW_B} direction="right" />
        </div>
      </div>

      {/* Become a member — investor-facing CTA grounded in slide 16 */}
      <div className="mx-auto mt-20 max-w-7xl px-6 lg:px-10">
        <BecomeAMember />
      </div>
    </section>
  );
}

function BecomeAMember() {
  const t = useTranslations("Members");
  return (
    <div className="relative overflow-hidden rounded-3xl border border-accent/30 bg-background-elevated/60 p-8 backdrop-blur-sm sm:p-12 lg:p-16">
      <div
        aria-hidden
        className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full bg-[radial-gradient(circle_at_center,rgba(79,182,255,0.22),transparent_65%)] blur-3xl"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -left-32 -bottom-32 h-96 w-96 rounded-full bg-[radial-gradient(circle_at_center,rgba(138,107,255,0.18),transparent_65%)] blur-3xl"
      />

      <div className="relative mx-auto flex max-w-2xl flex-col items-center text-center">
        <div className="flex items-center gap-3">
          <span className="h-px w-8 bg-accent" />
          <span className="eyebrow">{t("joinEyebrow")}</span>
          <span className="h-px w-8 bg-accent" />
        </div>
        <h3 className="mt-6 text-balance text-3xl font-semibold tracking-tight text-foreground sm:text-4xl lg:text-[42px] lg:leading-[1.1]">
          {t("joinHeadlineBefore")}{" "}
          <span className="text-gradient">{t("joinHeadlineHighlight")}</span>
        </h3>
        <p className="mt-5 text-base leading-relaxed text-muted sm:text-lg">
          {t("joinDescription")}
        </p>

        <div className="mt-8">
          <a
            href="mailto:hello@nexusclub.uz?subject=Membership%20inquiry"
            className="inline-flex items-center gap-2 rounded-full bg-foreground px-7 py-3 text-[15px] font-medium tracking-tight text-background transition-all duration-200 hover:bg-accent hover:shadow-[0_0_40px_-8px_rgba(79,182,255,0.6)]"
          >
            {t("joinCta")}
            <span aria-hidden>→</span>
          </a>
        </div>
      </div>
    </div>
  );
}

function MarqueeRow({
  items,
  direction,
}: {
  items: Member[];
  direction: "left" | "right";
}) {
  const doubled = [...items, ...items];
  const animClass =
    direction === "left" ? "animate-marquee-left" : "animate-marquee-right";

  return (
    <div className="flex overflow-hidden">
      <div className={`flex shrink-0 gap-4 pr-4 ${animClass}`}>
        {doubled.map((member, i) => (
          <MemberMark key={`${member.name}-${i}`} member={member} />
        ))}
      </div>
    </div>
  );
}

function MemberMark({ member }: { member: Member }) {
  const logoFilter = member.noFilter ? "" : "brightness-0 invert";
  const tileWidth = member.wide === "xxl" ? "w-80" : "w-64";
  const boxClass =
    member.wide === "xxl"
      ? "h-12 w-44"
      : member.wide === "xl"
        ? "h-12 w-32"
        : member.wide
          ? "h-12 w-24"
          : "h-12 w-12";
  const sizes =
    member.wide === "xxl"
      ? "176px"
      : member.wide === "xl"
        ? "128px"
        : member.wide
          ? "96px"
          : "48px";

  return (
    <div
      className={`group flex h-20 ${tileWidth} shrink-0 items-center gap-4 rounded-xl border border-border bg-background-elevated/30 px-4 transition-all duration-300 hover:border-accent/40 hover:bg-background-elevated/60`}
      title={member.name}
    >
      <div className={`relative ${boxClass} shrink-0`}>
        <Image
          src={member.logo}
          alt={`${member.name} logo`}
          fill
          sizes={sizes}
          className={`object-contain ${logoFilter} ${member.scale ?? ""}`}
        />
      </div>
      <span className="flex-1 truncate text-sm font-semibold tracking-tight text-muted transition-colors duration-300 group-hover:text-foreground">
        {member.name}
      </span>
    </div>
  );
}
