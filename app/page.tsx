import { Nav } from "@/components/site/Nav";
import { Hero } from "@/components/site/Hero";
import { Services } from "@/components/site/Services";
import { About } from "@/components/site/About";
import { PlugAndPlay } from "@/components/site/PlugAndPlay";
import { Members } from "@/components/site/Members";
import { Portfolio } from "@/components/site/Portfolio";
import { Media } from "@/components/site/Media";
import { Apply } from "@/components/site/Apply";

export default function Home() {
  return (
    <>
      <Nav />
      <main className="flex-1">
        <Hero />
        <Services />
        <About />
        <PlugAndPlay />
        <Portfolio />
        <Members />
        <Media />
        <Apply />
      </main>
    </>
  );
}
