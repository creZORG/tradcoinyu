import { Hero } from "@/components/sections/hero";
import { Architecture } from "@/components/sections/architecture";
import { TradPoints } from "@/components/sections/trad-points";
import { Education } from "@/components/sections/education";
import { Roadmap } from "@/components/sections/roadmap";

export default function Home() {
  return (
    <>
      <Hero />
      <Architecture />
      <TradPoints />
      <Education />
      <Roadmap />
    </>
  );
}
