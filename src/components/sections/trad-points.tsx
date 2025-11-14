import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Zap, TestTube, Code } from "lucide-react";

export function TradPoints() {
  return (
    <section id="tradpoints" className="bg-muted/50">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center space-y-4 text-center">
          <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl">Earn Your Stake in the Ecosystem</h2>
          <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed font-body">
            Before the mainnet launch, you can accumulate TradPoints by engaging with our ecosystem. Every point earned is a step towards your future $TRAD allocation.
          </p>
        </div>
        <div className="mx-auto grid max-w-sm gap-6 py-12 sm:max-w-4xl sm:grid-cols-2 lg:max-w-none lg:grid-cols-3">
          <Card>
            <CardHeader className="text-center">
              <div className="mx-auto bg-primary/10 rounded-full p-3 w-fit">
                <TestTube className="w-8 h-8 text-primary" />
              </div>
              <CardTitle className="mt-4">Testnet Participation</CardTitle>
              <CardDescription className="font-body">Help Secure the Network</CardDescription>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2 text-sm text-muted-foreground font-body">
                <li className="flex items-start gap-2">
                  <Zap className="w-4 h-4 mt-1 text-primary flex-shrink-0" />
                  <span>Run a validator node on the public testnet.</span>
                </li>
                <li className="flex items-start gap-2">
                  <Zap className="w-4 h-4 mt-1 text-primary flex-shrink-0" />
                  <span>Deploy and test smart contracts.</span>
                </li>
                <li className="flex items-start gap-2">
                  <Zap className="w-4 h-4 mt-1 text-primary flex-shrink-0" />
                  <span>Report bugs and provide feedback on performance.</span>
                </li>
              </ul>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="text-center">
              <div className="mx-auto bg-primary/10 rounded-full p-3 w-fit">
                <Code className="w-8 h-8 text-primary" />
              </div>
              <CardTitle className="mt-4">Developer Contributions</CardTitle>
              <CardDescription className="font-body">Build the Future</CardDescription>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2 text-sm text-muted-foreground font-body">
                <li className="flex items-start gap-2">
                  <Zap className="w-4 h-4 mt-1 text-primary flex-shrink-0" />
                  <span>Contribute to the open-source core protocol.</span>
                </li>
                <li className="flex items-start gap-2">
                  <Zap className="w-4 h-4 mt-1 text-primary flex-shrink-0" />
                  <span>Create public goods and developer tooling.</span>
                </li>
                <li className="flex items-start gap-2">
                  <Zap className="w-4 h-4 mt-1 text-primary flex-shrink-0" />
                  <span>Write documentation and educational tutorials.</span>
                </li>
              </ul>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="text-center">
              <div className="mx-auto bg-primary/10 rounded-full p-3 w-fit">
                <Zap className="w-8 h-8 text-primary" />
              </div>
              <CardTitle className="mt-4">Community Engagement</CardTitle>
              <CardDescription className="font-body">Grow the Ecosystem</CardDescription>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2 text-sm text-muted-foreground font-body">
                <li className="flex items-start gap-2">
                  <Zap className="w-4 h-4 mt-1 text-primary flex-shrink-0" />
                  <span>Participate in governance discussions on Discord.</span>
                </li>
                <li className="flex items-start gap-2">
                  <Zap className="w-4 h-4 mt-1 text-primary flex-shrink-0" />
                  <span>Create and share content about TradCoin.</span>
                </li>
                <li className="flex items-start gap-2">
                  <Zap className="w-4 h-4 mt-1 text-primary flex-shrink-0" />
                  <span>Complete quests announced on Twitter & Telegram.</span>
                </li>
              </ul>
            </CardContent>
          </Card>
        </div>
        <div className="text-center">
          <p className="text-muted-foreground font-body">TradPoints will be converted to $TRAD tokens upon the mainnet launch. The more you contribute, the more you earn.</p>
        </div>
      </div>
    </section>
  );
}
