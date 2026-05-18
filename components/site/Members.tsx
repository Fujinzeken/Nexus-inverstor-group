// Member data comes from Sanity at runtime — see sanity/queries/members.ts.
// Edit additions / removals / logo swaps in Studio at /studio → Members.

import Image from "next/image";
import { useTranslations } from "next-intl";
import { getTranslations } from "next-intl/server";
import { fetchMembers, type MemberDoc } from "@/sanity/queries/members";

export async function Members() {
  // Async server component — must use getTranslations (awaited), not the
  // useTranslations hook, which is for sync server components / client.
  const t = await getTranslations("Members");
  const members = await fetchMembers();
  const half = Math.ceil(members.length / 2);
  const rowA = members.slice(0, half);
  const rowB = members.slice(half);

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
          <MarqueeRow items={rowA} direction="left" />
          <MarqueeRow items={rowB} direction="right" />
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
  items: MemberDoc[];
  direction: "left" | "right";
}) {
  const doubled = [...items, ...items];
  const animClass =
    direction === "left" ? "animate-marquee-left" : "animate-marquee-right";

  return (
    <div className="flex overflow-hidden">
      <div className={`flex shrink-0 gap-4 pr-4 ${animClass}`}>
        {doubled.map((member, i) => (
          <MemberMark key={`${member._id}-${i}`} member={member} />
        ))}
      </div>
    </div>
  );
}

function MemberMark({ member }: { member: MemberDoc }) {
  const logoFilter = member.noFilter ? "" : "brightness-0 invert";
  const tileWidth = member.wide === "xxl" ? "w-80" : "w-64";
  const boxClass =
    member.wide === "xxl"
      ? "h-12 w-44"
      : member.wide === "xl"
        ? "h-12 w-32"
        : member.wide === "true"
          ? "h-12 w-24"
          : "h-12 w-12";
  const sizes =
    member.wide === "xxl"
      ? "176px"
      : member.wide === "xl"
        ? "128px"
        : member.wide === "true"
          ? "96px"
          : "48px";

  return (
    <div
      className={`group flex h-20 ${tileWidth} shrink-0 items-center gap-4 rounded-xl border border-border bg-background-elevated/30 px-4 transition-all duration-300 hover:border-accent/40 hover:bg-background-elevated/60`}
      title={member.name}
    >
      <div className={`relative ${boxClass} shrink-0`}>
        <Image
          src={member.logoUrl}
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
