"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/Button";
import { LocaleSwitcher } from "@/components/site/LocaleSwitcher";

export function Nav() {
  const t = useTranslations("Nav");
  const NAV_LINKS = [
    { href: "#about", label: t("about") },
    { href: "#portfolio", label: t("portfolio") },
    { href: "#members", label: t("members") },
  ];
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-background/70 backdrop-blur-xl border-b border-border"
          : "bg-transparent border-b border-transparent"
      }`}
    >
      <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6 lg:px-10">
        <Link
          href="/"
          className="flex items-center gap-2.5 group"
          onClick={() => setOpen(false)}
        >
          <Image
            src="/assets/nexus.svg"
            alt="Nexus Club"
            width={28}
            height={28}
            priority
            className="transition-transform duration-300 group-hover:rotate-12"
          />
          <span className="text-sm font-semibold tracking-[0.18em] text-foreground">
            NEXUS CLUB
          </span>
        </Link>

        <ul className="hidden lg:flex items-center gap-9">
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                className="text-sm text-muted hover:text-foreground transition-colors duration-200"
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>

        <div className="hidden lg:flex items-center gap-3">
          <LocaleSwitcher />
          <Link
            href="#login"
            className="text-sm text-muted hover:text-foreground transition-colors duration-200"
          >
            {t("login")}
          </Link>
          <Button href="#apply" variant="primary" size="md">
            {t("applyAsStartup")}
          </Button>
        </div>

        <button
          type="button"
          aria-label={t("toggleMenu")}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
          className="lg:hidden flex flex-col gap-1.5 p-2 -mr-2"
        >
          <span
            className={`block h-px w-6 bg-foreground transition-transform duration-300 ${
              open ? "translate-y-[6px] rotate-45" : ""
            }`}
          />
          <span
            className={`block h-px w-6 bg-foreground transition-opacity duration-200 ${
              open ? "opacity-0" : "opacity-100"
            }`}
          />
          <span
            className={`block h-px w-6 bg-foreground transition-transform duration-300 ${
              open ? "-translate-y-[6px] -rotate-45" : ""
            }`}
          />
        </button>
      </nav>

      <div
        className={`lg:hidden overflow-hidden transition-all duration-300 ${
          open ? "max-h-[80vh] border-t border-border" : "max-h-0"
        }`}
      >
        <div className="bg-background/95 backdrop-blur-xl px-6 py-8 flex flex-col gap-6">
          <ul className="flex flex-col gap-5">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="text-2xl font-medium text-foreground"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
          <div className="flex flex-col gap-3 pt-2">
            <Button href="#apply" variant="primary" size="lg">
              {t("applyAsStartup")}
            </Button>
            <Link
              href="#login"
              onClick={() => setOpen(false)}
              className="text-center text-sm text-muted py-2"
            >
              {t("login")}
            </Link>
            <div className="flex justify-center pt-2">
              <LocaleSwitcher />
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
