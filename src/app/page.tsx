import { Hero } from "@/components/sections/hero";
import { About } from "@/components/sections/about";
import { TradPoints } from "@/components/sections/trad-points";
import { Education } from "@/components/sections/education";
import { UtilityTool } from "@/components/sections/utility-tool";

export default function Home() {
  return (
    <>
      <Hero />
      <About />
      <TradPoints />
      <Education />
      <UtilityTool />
    </>
  );
}
