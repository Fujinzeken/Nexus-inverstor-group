import { setRequestLocale } from "next-intl/server";
import { Nav } from "@/components/site/Nav";
import { Hero } from "@/components/site/Hero";
import { Services } from "@/components/site/Services";
import { About } from "@/components/site/About";
import { Members } from "@/components/site/Members";
import { Portfolio } from "@/components/site/Portfolio";
import { Apply } from "@/components/site/Apply";

export default async function Home({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <>
      <Nav />
      <main className="flex-1">
        <Hero />
        <Services />
        <About />
        <Portfolio />
        <Members />
      </main>
      <Apply />
    </>
  );
}
