import { Hero } from "@/components/sections/hero";
import { Architecture } from "@/components/sections/architecture";
import { TradPoints } from "@/components/sections/trad-points";
import { Education } from "@/components/sections/education";
import { UtilityTool } from "@/components/sections/utility-tool";

export default function Home() {
  return (
    <>
      <Hero />
      <Architecture />
      <TradPoints />
      <Education />
      <UtilityTool />
    </>
  );
}
