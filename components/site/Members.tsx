// Real data sourced from the Nexus Capital Management investor deck.

import Image from "next/image";
import { useTranslations } from "next-intl";

type Member = {
  name: string;
  logo: string;
};

const MEMBERS: Member[] = [
  { name: "Shaffof", logo: "/assets/members/IMG_1408.JPG" },
  { name: "Space Coworking", logo: "/assets/members/IMG_1409.PNG" },
  { name: "Xorozman Oil", logo: "/assets/members/IMG_1411.JPG" },
  { name: "Royal Taxi", logo: "/assets/members/IMG_1414.PNG" },
  { name: "GDF", logo: "/assets/members/IMG_1415.JPG" },
  { name: "Sun-Hightech", logo: "/assets/members/IMG_1416.PNG" },
  { name: "Max Way", logo: "/assets/members/IMG_1417.PNG" },
  { name: "Rozmetov", logo: "/assets/members/IMG_1418.JPG" },
  { name: "UTax", logo: "/assets/members/IMG_1420.PNG" },
  { name: "ProCab", logo: "/assets/members/IMG_1421.JPG" },
  { name: "Orient Group", logo: "/assets/members/IMG_1422.JPG" },
  { name: "Alutex", logo: "/assets/members/alutex.jpg" },
  {
    name: "Founders Hub",
    logo: "/assets/members/foundershub-logo-inverted-rgb-1200px-w-72ppi.png",
  },
  { name: "Samexpress", logo: "/assets/members/samexpress.jpg" },
  { name: "Universalbank", logo: "/assets/members/tg_image_466448288.png" },
  { name: "Trustbank", logo: "/assets/members/trastbank.svg" },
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
      <div className="mt-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <p className="eyebrow text-center">
            {t("foundingMembers")}
          </p>
        </div>
        <div className="mt-8 space-y-5 marquee-mask">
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
      <div className={`flex shrink-0 gap-5 pr-5 ${animClass}`}>
        {doubled.map((member, i) => (
          <MemberMark key={`${member.name}-${i}`} member={member} />
        ))}
      </div>
    </div>
  );
}

function MemberMark({ member }: { member: Member }) {
  return (
    <div className="group flex h-20 w-64 shrink-0 items-center gap-4 rounded-xl border border-border bg-background-elevated/30 px-4 transition-all duration-300 hover:border-accent/40 hover:bg-background-elevated/60">
      <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-lg">
        <Image
          src={member.logo}
          alt={`${member.name} logo`}
          fill
          sizes="48px"
          className="object-contain"
        />
      </div>
      <span className="flex-1 truncate text-sm font-semibold tracking-tight text-muted transition-colors duration-300 group-hover:text-foreground">
        {member.name}
      </span>
    </div>
  );
}
