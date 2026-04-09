import Image from "next/image";
import { Button } from "@/components/ui/Button";

export function Hero() {
  return (
    <section className="relative overflow-hidden">
      {/* Ambient background glow */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10"
      >
        <div className="absolute left-1/2 top-0 h-[600px] w-[1100px] -translate-x-1/2 -translate-y-1/3 rounded-full bg-[radial-gradient(circle_at_center,rgba(79,182,255,0.12),transparent_60%)] blur-2xl" />
        <div className="absolute right-0 top-1/4 h-[500px] w-[500px] rounded-full bg-[radial-gradient(circle_at_center,rgba(138,107,255,0.10),transparent_60%)] blur-3xl" />
        <div
          className="absolute inset-0 opacity-[0.025]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,1) 1px, transparent 1px)",
            backgroundSize: "60px 60px",
          }}
        />
      </div>

      <div className="mx-auto grid min-h-[calc(100svh-4rem)] max-w-7xl grid-cols-1 items-center gap-12 px-6 pt-28 pb-16 lg:grid-cols-12 lg:gap-8 lg:px-10 lg:pt-32 lg:pb-24">
        {/* Left: copy */}
        <div className="lg:col-span-7 animate-fade-up">
          <div className="flex items-center gap-3">
            <span className="h-px w-8 bg-accent" />
            <span className="eyebrow">Venture Investments · Uzbekistan</span>
          </div>

          <h1 className="mt-6 text-balance font-semibold tracking-tight text-foreground text-[clamp(2.5rem,5vw+1rem,5.25rem)] leading-[1.02]">
            Investing in the{" "}
            <span className="text-gradient">founders</span>
            <br className="hidden sm:block" /> building tomorrow.
          </h1>

          <p className="mt-7 max-w-xl text-base leading-relaxed text-muted sm:text-[17px]">
            Nexus Club connects vetted Uzbek investors with high-conviction
            global startups — from due diligence to successful exit.
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-3">
            <Button href="#apply" variant="primary" size="lg">
              Apply as a Startup
              <span aria-hidden className="text-base">→</span>
            </Button>
            <Button href="#portfolio" variant="ghost" size="lg">
              View Portfolio
            </Button>
          </div>

          <div className="mt-12 flex items-center gap-4">
            <div className="flex -space-x-2">
              {[0, 1, 2, 3].map((i) => (
                <div
                  key={i}
                  className="h-7 w-7 rounded-full border border-background bg-gradient-to-br from-accent/40 to-accent-strong/40"
                />
              ))}
            </div>
            <span className="eyebrow">Backed by 20+ active members</span>
          </div>
        </div>

        {/* Right: brand visual */}
        <div className="lg:col-span-5 animate-fade-up [animation-delay:120ms]">
          <div className="relative mx-auto aspect-square w-full max-w-[460px]">
            {/* Outer rings */}
            <div className="absolute inset-0 rounded-full border border-border" />
            <div className="absolute inset-[8%] rounded-full border border-border/60" />
            <div className="absolute inset-[18%] rounded-full border border-border/40" />

            {/* Glow orb */}
            <div className="absolute inset-[12%] rounded-full bg-[radial-gradient(circle_at_50%_45%,rgba(79,182,255,0.28),rgba(138,107,255,0.08)_55%,transparent_75%)] blur-xl" />

            {/* Grid texture inside circle */}
            <div
              aria-hidden
              className="absolute inset-[18%] rounded-full opacity-[0.06]"
              style={{
                backgroundImage:
                  "linear-gradient(rgba(255,255,255,1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,1) 1px, transparent 1px)",
                backgroundSize: "24px 24px",
              }}
            />

            {/* Logo mark — floats and slowly rotates */}
            <div className="absolute inset-0 flex items-center justify-center animate-float">
              <Image
                src="/assets/nexus.svg"
                alt=""
                width={260}
                height={260}
                priority
                className="h-[55%] w-[55%] animate-tick-rotate drop-shadow-[0_20px_60px_rgba(79,182,255,0.35)]"
              />
            </div>

            {/* Orbiting dots */}
            <div className="absolute left-1/2 top-0 h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent shadow-[0_0_20px_rgba(79,182,255,0.8)]" />
            <div className="absolute right-[8%] top-[22%] h-1.5 w-1.5 rounded-full bg-accent-strong shadow-[0_0_15px_rgba(138,107,255,0.8)]" />
            <div className="absolute bottom-[15%] left-[10%] h-1.5 w-1.5 rounded-full bg-accent/80" />
          </div>
        </div>
      </div>
    </section>
  );
}
